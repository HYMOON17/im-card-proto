/*
 * engine/engine.js — iM 카드 프로토타입 계산 엔진
 * 규격: docs/interfaces.md 2장 (schema_version 1.0)
 *
 * 절대 규칙 (CLAUDE.md 5장)
 * - 순수 함수: DOM·window·localStorage를 읽지 않고, 입력 객체를 바꾸지 않으며, Date.now()·Math.random()을 쓰지 않는다.
 *   기준일은 ctx.asof, 규칙·가정값은 ctx.rules로만 받는다.
 * - 카드별 if-else 없음: 모든 카드는 공통 6단계 파이프라인을 탄다.
 *   (정규화 → 전월 실적·구간 → 거래별 조건·certainty → 할인·적립 → 한도: 횟수→영역→그룹→카드 전체 → 결과·basis)
 *   별도 모듈은 연간 바우처(annual_benefits)와 마일 특별 적립 한도 초과(special) 두 가지뿐.
 * - 엔진은 문장을 만들지 않는다. 상태 코드와 basis(code + value + params)만 돌려준다.
 * - 숫자(공제율·한도·가정값)를 코드에 쓰지 않는다. 금액은 원 단위 정수.
 *
 * 브라우저: window.Engine (= window.ENGINE, questions.md Q2) / Node: module.exports
 */
(function (root) {
  "use strict";

  var SCHEMA_VERSION = "1.0";
  var CERT_RANK = { confirmed: 2, assumed: 1, unknown: 0 };

  // ====================================================================
  // 공통 도구
  // ====================================================================
  function weakest() {
    var best = "confirmed";
    for (var i = 0; i < arguments.length; i++) {
      var c = arguments[i];
      if (c && CERT_RANK[c] < CERT_RANK[best]) best = c;
    }
    return best;
  }

  function amt(c, a) {
    return { confirmed: c || 0, assumed: a || 0 };
  }
  function amtAdd(x, y) {
    return { confirmed: (x.confirmed || 0) + (y.confirmed || 0), assumed: (x.assumed || 0) + (y.assumed || 0) };
  }
  function amtSub(x, y) {
    return { confirmed: (x.confirmed || 0) - (y.confirmed || 0), assumed: (x.assumed || 0) - (y.assumed || 0) };
  }
  function amtTotal(x) {
    return (x.confirmed || 0) + (x.assumed || 0);
  }
  function amtOf(value, certainty) {
    return certainty === "confirmed" ? amt(value, 0) : amt(0, value);
  }

  function basis(code, value, certainty, params, refs) {
    return { code: code, value: value === undefined ? null : value, certainty: certainty || "confirmed", params: params || {}, refs: refs || [] };
  }

  function err(code, params) {
    return { ok: false, error_code: code, params: params || {} };
  }

  function find(list, key, val) {
    if (!list) return null;
    for (var i = 0; i < list.length; i++) if (list[i][key] === val) return list[i];
    return null;
  }

  function squash(s) {
    return String(s || "").replace(/\s+/g, "");
  }
  function contains(name, pattern) {
    if (!name) return false;
    return squash(name).indexOf(squash(pattern)) >= 0;
  }

  function monthOf(dtime) {
    return dtime ? dtime.slice(0, 7) : null;
  }
  function addMonths(month, n) {
    var y = Number(month.slice(0, 4));
    var m = Number(month.slice(5, 7)) - 1 + n;
    y += Math.floor(m / 12);
    m = ((m % 12) + 12) % 12;
    return y + "-" + (m < 9 ? "0" : "") + (m + 1);
  }
  function daysInMonth(month) {
    var y = Number(month.slice(0, 4));
    var m = Number(month.slice(5, 7));
    return [31, (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  }

  // 정수화 (assumptions.rounding)
  function roundWith(mode, v) {
    if (mode === "round") return Math.round(v);
    if (mode === "ceil") return Math.ceil(v - 1e-9);
    return Math.floor(v + 1e-9);
  }

  // ---------------------------------------------------------------- 가정값
  // 고객 입력(ctx.inputs, recommend/checkout이 Customer.profile.inputs로 채움) → ASSUMPTIONS.value
  function assumption(ctx, key) {
    var inputs = ctx.inputs || {};
    if (inputs[key] !== undefined && inputs[key] !== null && inputs[key] !== "") {
      return { key: key, value: inputs[key], source: "customer", temporary: true };
    }
    var a = ctx.rules && ctx.rules.assumptions;
    var item = a && find(a.assumptions, "key", key);
    if (!item) return { key: key, value: null, source: "default", temporary: true, missing: true };
    return { key: key, value: item.value, source: ctx.planner_modified ? "planner" : "default", temporary: item.status !== "confirmed" };
  }
  function aval(ctx, key) {
    return assumption(ctx, key).value;
  }

  function Used() {
    this.list = [];
    this.seen = {};
  }
  Used.prototype.add = function (ctx, key) {
    if (this.seen[key]) return this.seen[key].value;
    var a = assumption(ctx, key);
    var u = { key: key, value: a.value, source: a.source, temporary: a.temporary };
    this.seen[key] = u;
    this.list.push(u);
    return a.value;
  };

  function withInputs(ctx, inputs) {
    var c = {};
    Object.keys(ctx).forEach(function (k) {
      c[k] = ctx[k];
    });
    c.inputs = inputs || null;
    return c;
  }

  // ---------------------------------------------------------------- schema_version
  var RULE_FILES = { cards: "CARD_RULES", categories: "CATEGORIES", assumptions: "ASSUMPTIONS", tax: "TAX_RULES", tax_categories: "TAX_CATEGORIES" };
  function schemaWarnings(ctx) {
    var w = [];
    var rules = (ctx && ctx.rules) || {};
    Object.keys(RULE_FILES).forEach(function (k) {
      var f = rules[k];
      if (f && f.schema_version !== SCHEMA_VERSION) {
        w.push({ code: "SCHEMA_MISMATCH", params: { file: RULE_FILES[k], expected: SCHEMA_VERSION, actual: f.schema_version || null } });
      }
    });
    if (ctx && ctx.ai && ctx.ai.schema_version !== SCHEMA_VERSION) {
      w.push({ code: "SCHEMA_MISMATCH", params: { file: "AI_OUTPUTS", expected: SCHEMA_VERSION, actual: ctx.ai.schema_version || null } });
    }
    return w;
  }

  function ruleOf(ctx, product) {
    var cards = ctx.rules && ctx.rules.cards && ctx.rules.cards.cards;
    return product ? find(cards, "product_code", product) : null;
  }

  // ====================================================================
  // 1) categorize — AI 결과 → 키워드 규칙 → 미분류
  // ====================================================================
  var UNCLASSIFIED = "UNCLASSIFIED";

  function categorize(merchantName, ctx) {
    if (!merchantName) return { code: UNCLASSIFIED, source: "none", confidence: null, certainty: "unknown" };
    var cats = (ctx.rules && ctx.rules.categories) || {};
    var codes = {};
    (cats.categories || []).forEach(function (c) {
      codes[c.code] = true;
    });
    var ai = ctx.ai && ctx.ai.merchant_category;
    var hit = ai && find(ai, "merchant_name", merchantName);
    if (hit) {
      var min = aval(ctx, "category_confidence_min");
      if (codes[hit.category] && hit.category !== UNCLASSIFIED && (hit.confidence === null || hit.confidence === undefined || hit.confidence >= min)) {
        // AI 분류는 사람이 정한 키워드 규칙보다 약하게 본다 (questions.md Q6)
        return { code: hit.category, source: "ai", confidence: hit.confidence, certainty: "assumed" };
      }
      return { code: UNCLASSIFIED, source: "ai", confidence: hit.confidence, certainty: "unknown" };
    }
    var rules = cats.keyword_rules || [];
    for (var i = 0; i < rules.length; i++) {
      if (contains(merchantName, rules[i].pattern) && codes[rules[i].code]) {
        return { code: rules[i].code, source: "keyword", confidence: null, certainty: "confirmed" };
      }
    }
    return { code: UNCLASSIFIED, source: "none", confidence: null, certainty: "unknown" };
  }

  // ====================================================================
  // 1) normalize — Customer.approvals → Txn[] (interfaces 2-2)
  // ====================================================================
  function txnOf(a, cardType, ctx, isScenario) {
    var status = a.status || "approved";
    var approved = a.approved_amt || 0;
    var amount = approved;
    if (status === "cancelled") amount = 0;
    else if (status === "modified" && a.modified_amt !== null && a.modified_amt !== undefined) amount = a.modified_amt;

    var cat = categorize(a.merchant_name, ctx);
    var flags = { NO_APPROVAL: null, AUTOPAY: null, EASY_PAY_PG: null, INSTALLMENT_INTEREST: null, INSTALLMENT_FREE: null, CANCELLED: null, MODIFIED: null };
    if (status === "no_approval") flags.NO_APPROVAL = "confirmed";
    if (status === "cancelled") flags.CANCELLED = "confirmed";
    if (status === "modified") flags.MODIFIED = "confirmed";

    var auto = aval(ctx, "autopay_inference");
    if (auto && (auto.categories || []).indexOf(cat.code) >= 0) {
      var when = auto.when_status === "no_approval" ? "no_approval" : auto.when_status;
      if (!when || status === when) flags.AUTOPAY = "assumed";
    }
    var easy = aval(ctx, "easy_pay_merchant_names") || [];
    for (var i = 0; i < easy.length; i++) {
      if (contains(a.merchant_name, easy[i])) {
        flags.EASY_PAY_PG = "confirmed";
        break;
      }
    }
    if (a.install_cnt && a.install_cnt >= 2) {
      var inst = aval(ctx, "installment_default");
      if (inst === "free") flags.INSTALLMENT_FREE = "assumed";
      else if (inst === "unknown") flags.INSTALLMENT_FREE = "unknown";
      else flags.INSTALLMENT_INTEREST = "assumed";
    }

    var month = monthOf(a.approved_dtime);
    var events = [{ month: month, amount: approved, kind: "original" }];
    var changeMonth = monthOf(a.trans_dtime) || month;
    if (status === "cancelled") events.push({ month: changeMonth, amount: -approved, kind: "cancel" });
    else if (status === "modified" && amount !== approved) events.push({ month: changeMonth, amount: amount - approved, kind: "modify" });

    return {
      approval_id: a.approval_id,
      card_id: a.card_id,
      pay_type: a.pay_type || cardType || null,
      dtime: a.approved_dtime,
      month: month,
      merchant_name: a.merchant_name || null,
      amount: amount,
      original_amt: approved,
      status: status,
      install_cnt: a.install_cnt || null,
      category: cat,
      flags: flags,
      // 결제 채널은 마이데이터 승인내역에 없고, 추정 패턴도 규칙 파일에 없다 → 항상 null (questions.md Q3)
      channel: { value: null, certainty: "unknown" },
      perf_events: events,
      is_scenario: !!isScenario
    };
  }

  function cardTypes(customer) {
    var m = {};
    (customer.cards || []).forEach(function (c) {
      m[c.card_id] = c.type;
    });
    return m;
  }

  function normalize(customer, ctx) {
    var types = cardTypes(customer);
    var txns = (customer.approvals || []).map(function (a) {
      return txnOf(a, types[a.card_id], ctx, false);
    });
    txns.sort(byDtime);
    return { ok: true, txns: txns, warnings: schemaWarnings(ctx) };
  }

  function normalizeScenario(customer, scenario, ctx) {
    var types = cardTypes(customer);
    return (scenario.approvals || []).map(function (a) {
      return txnOf(a, types[a.card_id] || a.pay_type, ctx, true);
    });
  }

  function byDtime(x, y) {
    if (x.dtime < y.dtime) return -1;
    if (x.dtime > y.dtime) return 1;
    return x.approval_id < y.approval_id ? -1 : x.approval_id > y.approval_id ? 1 : 0;
  }

  // 관측 거래는 기준일까지만, 시나리오 거래는 그대로
  function observable(t, ctx) {
    return t.is_scenario || !ctx.asof || t.dtime <= ctx.asof;
  }

  // ====================================================================
  // 3) calcNetGain — 실질 이득 = 당월 변화 + 익월 변화 − 추가 소비(확정분에서 차감)
  // ====================================================================
  function calcNetGain(parts) {
    var t = parts.this_month_delta || amt();
    var n = parts.next_month_delta || amt();
    var x = parts.extra_spend || 0;
    return { confirmed: (t.confirmed || 0) + (n.confirmed || 0) - x, assumed: (t.assumed || 0) + (n.assumed || 0) };
  }

  function notImpl(name) {
    return function () {
      throw new Error("NOT_IMPLEMENTED: " + name);
    };
  }

  // ====================================================================
  // 내보내기
  // ====================================================================
  var Engine = {
    schema_version: SCHEMA_VERSION,
    normalize: normalize,
    categorize: categorize,
    calcPerformance: notImpl("calcPerformance"),
    forecastMonthEnd: notImpl("forecastMonthEnd"),
    calcBenefit: notImpl("calcBenefit"),
    calcNetGain: calcNetGain,
    compareAtCheckout: notImpl("compareAtCheckout"),
    simulateCard: notImpl("simulateCard"),
    recommendCards: notImpl("recommendCards"),
    calcYearEndTax: notImpl("calcYearEndTax"),
    taxScenarios: notImpl("taxScenarios"),
    _internal: { weakest: weakest, addMonths: addMonths, normalizeScenario: normalizeScenario }
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Engine;
  if (root) {
    root.Engine = Engine;
    root.ENGINE = Engine; // questions.md Q2
  }
})(typeof window !== "undefined" ? window : null);

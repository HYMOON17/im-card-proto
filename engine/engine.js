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
      // 결제 채널은 마이데이터 승인내역에 없다 → 가정값 channel_inference(가맹점명 패턴)로 추정, 못 하면 null (cards_rules_spec 1-2, questions.md Q3)
      channel: channelOf(a.merchant_name, ctx),
      perf_events: events,
      is_scenario: !!isScenario
    };
  }

  // 가맹점명으로 결제 채널 추정 (cards_rules_spec 1-2: "GS25 동성로점" → 오프라인, "쿠팡" → 온라인)
  function channelOf(name, ctx) {
    var cfg = aval(ctx, "channel_inference");
    var none = { value: null, certainty: "unknown" };
    if (!name || !cfg || cfg.method !== "merchant_name") return none;
    var cert = cfg.certainty || "confirmed";
    var on = cfg.online_merchants || [];
    for (var i = 0; i < on.length; i++) {
      if (contains(name, on[i])) return { value: "online", certainty: cert };
    }
    var trimmed = String(name).replace(/\s+$/, "");
    var off = cfg.offline_suffixes || [];
    for (var j = 0; j < off.length; j++) {
      var suf = off[j];
      if (trimmed.length > suf.length && trimmed.slice(-suf.length) === suf && /\s/.test(trimmed)) return { value: "offline", certainty: cert };
    }
    return none;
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
  // 2) calcPerformance — 파이프라인 2단계: 인정 실적·구간 (interfaces 2-3)
  // ====================================================================
  function tiersAsc(rule) {
    return (rule.tiers || []).slice().sort(function (a, b) {
      return a.min_prev_month - b.min_prev_month;
    });
  }
  function firstRequirement(rule) {
    var ts = tiersAsc(rule).filter(function (t) {
      return t.min_prev_month > 0;
    });
    return ts.length ? ts[0] : null;
  }

  // 취소·정정 이벤트를 카드의 cancel_basis로 다시 묶는다
  function perfEvents(t, rule) {
    var cb = rule.performance && rule.performance.cancel_basis;
    if (cb !== "original_month" || t.perf_events.length < 2) return { events: t.perf_events, moved: null };
    var total = 0;
    t.perf_events.forEach(function (e) {
      total += e.amount;
    });
    var other = t.perf_events[1];
    return {
      events: [{ month: t.month, amount: total, kind: "original" }],
      moved: other.month !== t.month ? { from_month: other.month, to_month: t.month } : null
    };
  }

  function perfCore(rule, cardId, txns, month, ctx) {
    var perf = rule.performance || {};
    var exCats = perf.excluded_categories || [];
    var exFlags = perf.excluded_flags || [];
    var out = {
      approved_total: 0, count: 0,
      recognized: amt(), recognized_count: 0,
      excluded: { amount: 0, by_reason: [] },
      pending: { count: 0, amount: 0 },
      unclassified: { count: 0, amount: 0, refs: [] },
      moved: [],
      trace: []
    };
    var reasons = {};
    function addReason(key, code, field, val, amount, id) {
      if (!reasons[key]) {
        reasons[key] = { code: code, amount: 0, count: 0, refs: [] };
        reasons[key][field] = val;
        out.excluded.by_reason.push(reasons[key]);
      }
      reasons[key].amount += amount;
      reasons[key].count += 1;
      reasons[key].refs.push(id);
    }
    txns.forEach(function (t) {
      if (t.card_id !== cardId || !observable(t, ctx)) return;
      var pe = perfEvents(t, rule);
      var a = 0, hit = false;
      pe.events.forEach(function (e) {
        if (e.month === month) {
          a += e.amount;
          hit = true;
        }
      });
      if (!hit) return;
      if (pe.moved) out.moved.push({ from_month: pe.moved.from_month, to_month: pe.moved.to_month, id: t.approval_id, amount: t.original_amt - t.amount });
      out.approved_total += a;
      out.count += 1;
      var cat = t.category;
      if (exCats.indexOf(cat.code) >= 0) {
        out.excluded.amount += a;
        addReason("C:" + cat.code, "CATEGORY", "category", cat.code, a, t.approval_id);
        out.trace.push({ approval_id: t.approval_id, amount: a, recognized: false, reason_code: "PERF_EXCLUDED_CATEGORY", certainty: cat.certainty });
        return;
      }
      for (var i = 0; i < exFlags.length; i++) {
        var fv = t.flags[exFlags[i]];
        if (!fv) continue;
        if (fv === "unknown") {
          out.pending.count += 1;
          out.pending.amount += a;
          out.trace.push({ approval_id: t.approval_id, amount: a, recognized: null, reason_code: "PENDING_EXISTS", certainty: "unknown" });
        } else {
          out.excluded.amount += a;
          addReason("F:" + exFlags[i], "FLAG", "flag", exFlags[i], a, t.approval_id);
          out.trace.push({ approval_id: t.approval_id, amount: a, recognized: false, reason_code: "PERF_EXCLUDED_FLAG", certainty: fv });
        }
        return;
      }
      // 혜택 대상 매출 실적 제외 (12-17, iM 대표님 카드 "사업경비 5% 혜택 받은 매출 전체 제외"):
      // performance.excluded_benefits의 혜택과 일치하는 결제는 실적에서 뺀다. 적립 여부(한도 초과 등)는 보지 않는다(보수적).
      var exBen = perf.excluded_benefits || [];
      if (exBen.length && cat.certainty !== "unknown") {
        var hitB = matchBenefits(rule, t).filter(function (b) { return exBen.indexOf(b.id) >= 0; })[0];
        if (hitB) {
          out.excluded.amount += a;
          addReason("B:" + hitB.id, "BENEFIT_TARGET", "benefit_id", hitB.id, a, t.approval_id);
          out.trace.push({ approval_id: t.approval_id, amount: a, recognized: false, reason_code: "PERF_EXCLUDED_BENEFIT_TARGET", certainty: cat.certainty });
          return;
        }
      }
      // 미분류는 실적에 인정하되 assumed (decisions.md 12/07)
      var cert = cat.certainty === "unknown" ? "assumed" : cat.certainty;
      // 무이자할부 제외 규칙이 있는 카드에서 할부 거래는 "유이자 가정"에 기대어 인정된다
      if (exFlags.indexOf("INSTALLMENT_FREE") >= 0 && t.flags.INSTALLMENT_INTEREST) cert = weakest(cert, t.flags.INSTALLMENT_INTEREST);
      if (cat.certainty === "unknown") {
        out.unclassified.count += 1;
        out.unclassified.amount += a;
        out.unclassified.refs.push(t.approval_id);
      }
      out.recognized = amtAdd(out.recognized, amtOf(a, cert));
      out.recognized_count += 1;
      out.trace.push({ approval_id: t.approval_id, amount: a, recognized: true, reason_code: cat.certainty === "unknown" ? "PERF_UNCLASSIFIED_ASSUMED" : "PERF_RECOGNIZED", certainty: cert });
    });
    return out;
  }

  function tierFor(rule, rec) {
    var total = amtTotal(rec);
    var ts = tiersAsc(rule);
    var tier = null;
    for (var i = 0; i < ts.length; i++) if (ts[i].min_prev_month <= total) tier = ts[i];
    if (!tier) return { tier: null, certainty: "confirmed" };
    return { tier: tier, certainty: rec.confirmed >= tier.min_prev_month ? "confirmed" : "assumed" };
  }

  // 하루 필요 금액 (피그마 C1 앤디 "하루 1,600원이면 돼요", 12-16): 월말 예상 부족액 ÷ 남은 일수, daily_need_round 단위 올림
  function dailyNeed(ctx, f) {
    var unit = aval(ctx, "daily_need_round") || 1;
    f.daily_need = f.shortfall > 0 && f.days_left > 0 ? Math.ceil(f.shortfall / f.days_left / unit) * unit : 0;
    // 12-16 UI팀: "남은 결제 3만 원만 바꾸면 채워요" — 더 쓰는 금액이 아니라 다른 카드에서 옮길 결제 금액 (부족액을 shift_round_unit으로 올림)
    var su = aval(ctx, "shift_round_unit") || 1;
    f.shift_amount = f.shortfall > 0 ? Math.ceil(f.shortfall / su) * su : 0;
    f.after_shift = f.shift_amount > 0 ? f.month_end_recognized + f.shift_amount : null;
    return f;
  }

  function forecastFromCore(core, rule, card, txns, month, ctx) {
    var recNow = amtTotal(core.recognized);
    var dim = daysInMonth(month);
    var elapsed = Number(ctx.asof.slice(8, 10));
    var daysLeft = dim - elapsed;
    var ai = ctx.ai && ctx.ai.forecast;
    var hit = ai && (ai.filter(function (f) {
      return f.card_id === card.card_id && f.month === month;
    })[0]);
    var value, method;
    if (hit && typeof hit.expected_total === "number") {
      // AI는 승인액 기준 예측 → 남은 승인액에 현재 인정 비율을 곱해 인정 실적으로 바꾼다 (questions.md Q9)
      var ratio = core.approved_total > 0 ? recNow / core.approved_total : 1;
      value = recNow + Math.max(0, hit.expected_total - core.approved_total) * ratio;
      method = hit.method || "ai";
    } else {
      value = elapsed > 0 ? (recNow / elapsed) * dim : recNow;
      method = "daily_avg";
    }
    value = Math.floor(value + 1e-9);
    return {
      ok: true,
      month_end_recognized: value,
      method: method,
      certainty: "assumed",
      days_left: daysLeft,
      simple_estimate: method === "daily_avg",
      basis: [basis("FORECAST_METHOD", value, "assumed", { method: method, days_left: daysLeft })]
    };
  }

  function forecastMonthEnd(card, txns, ctx) {
    try {
      var rule = ruleOf(ctx, card.product_code);
      if (!rule) return err("NO_RULE_FOR_PRODUCT", { card_id: card.card_id, product_code: card.product_code });
      var month = monthOf(ctx.asof);
      var core = perfCore(rule, card.card_id, txns, month, ctx);
      return forecastFromCore(core, rule, card, txns, month, ctx);
    } catch (e) {
      return err("CALC_ERROR", { card_id: card && card.card_id, message: String(e && e.message) });
    }
  }

  function calcPerformance(card, txns, month, ctx) {
    try {
      var rule = ruleOf(ctx, card.product_code);
      if (!rule) return err("NO_RULE_FOR_PRODUCT", { card_id: card.card_id, product_code: card.product_code });
      var core = perfCore(rule, card.card_id, txns, month, ctx);
      var total = amtTotal(core.recognized);
      var ts = tiersAsc(rule);
      var cur = null, next = null;
      for (var i = 0; i < ts.length; i++) {
        if (ts[i].min_prev_month <= total) cur = ts[i];
        else if (!next) next = ts[i];
      }
      var forecast = null;
      if (ctx.asof && month === monthOf(ctx.asof)) forecast = forecastFromCore(core, rule, card, txns, month, ctx);
      var req = firstRequirement(rule);
      var state;
      if (!req) state = "no_requirement";
      else if (total >= req.min_prev_month) state = "met";
      else if (forecast && forecast.month_end_recognized >= req.min_prev_month) state = "on_track";
      else state = "short_expected";

      var b = [basis("PERF_APPROVED_TOTAL", core.approved_total, "confirmed", { count: core.count })];
      b.push(basis("PERF_RECOGNIZED", total, core.recognized.assumed ? "assumed" : "confirmed", { count: core.recognized_count }));
      core.excluded.by_reason.forEach(function (r) {
        if (r.code === "CATEGORY") b.push(basis("PERF_EXCLUDED_CATEGORY", r.amount, "confirmed", { category: r.category, count: r.count }, r.refs));
        else b.push(basis("PERF_EXCLUDED_FLAG", r.amount, "assumed", { flag: r.flag, count: r.count }, r.refs));
      });
      if (core.unclassified.count) b.push(basis("PERF_UNCLASSIFIED_ASSUMED", core.unclassified.amount, "assumed", { count: core.unclassified.count }, core.unclassified.refs));
      core.moved.forEach(function (m) {
        b.push(basis("PERF_CANCEL_MOVED", m.amount, "confirmed", { from_month: m.from_month, to_month: m.to_month }, [m.id]));
      });
      if (forecast) b = b.concat(forecast.basis);

      return {
        ok: true, feature: "performance",
        card_id: card.card_id, product_code: card.product_code, month: month, asof: ctx.asof,
        approved_total: core.approved_total,
        recognized: core.recognized,
        excluded: { amount: core.excluded.amount, by_reason: core.excluded.by_reason.map(function (r) {
          var o = { code: r.code, amount: r.amount, count: r.count };
          if (r.category) o.category = r.category;
          if (r.flag) o.flag = r.flag;
          return o;
        }) },
        pending: core.pending,
        tier: { current_id: cur ? cur.id : null, current_min: cur ? cur.min_prev_month : null, next_id: next ? next.id : null, next_min: next ? next.min_prev_month : null, shortfall: next ? Math.max(0, next.min_prev_month - total) : 0 },
        forecast: forecast ? dailyNeed(ctx, { month_end_recognized: forecast.month_end_recognized, shortfall: next ? Math.max(0, next.min_prev_month - forecast.month_end_recognized) : 0, method: forecast.method, certainty: forecast.certainty, days_left: forecast.days_left }) : null, // shortfall: 월말 예상으로 본 부족액 (피그마 D-5, 12-16)
        state: state,
        basis: b,
        txn_trace: core.trace,
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { card_id: card && card.card_id, message: String(e && e.message) });
    }
  }

  // ====================================================================
  // 2) calcBenefit — 파이프라인 3~6단계 (interfaces 2-4)
  // ====================================================================
  var SUPPORTED_TYPES = { discount: 1, cashback: 1, point: 1, mileage: 1, flat: 1, per_liter: 1 };
  var APPLIED_CODE = { discount: "BENEFIT_APPLIED", cashback: "BENEFIT_APPLIED", flat: "BENEFIT_FLAT_APPLIED", per_liter: "BENEFIT_PER_LITER_APPLIED", point: "POINT_APPLIED" };

  // 업종·가맹점이 지정된 혜택(첫 일치 1개)과 업종·가맹점이 비어 있는 혜택(전 가맹점 적립)을 찾는다 (questions.md Q8)
  // 둘 다 맞으면 함께 적용하되, 같은 종류(예: 특별 마일과 기본 마일)는 중복하지 않고 지정 혜택만 적용한다.
  function matchBenefits(rule, t) {
    var list = rule.benefits || [];
    var specific = null, generic = null;
    for (var i = 0; i < list.length; i++) {
      var b = list[i];
      var anyCat = !b.category;
      var anyMer = !b.merchants || !b.merchants.length;
      if (!anyCat && b.category !== t.category.code) continue;
      if (!anyMer && !b.merchants.some(function (m) { return contains(t.merchant_name, m); })) continue;
      if ((b.merchant_excludes || []).some(function (m) { return contains(t.merchant_name, m); })) continue;
      if (anyCat && anyMer) {
        if (!generic) generic = b;
      } else if (!specific) {
        specific = b;
      }
    }
    if (specific && generic) return specific.benefit_type === generic.benefit_type ? [specific] : [specific, generic];
    return specific ? [specific] : generic ? [generic] : [];
  }

  function hm(dtime) {
    return dtime.slice(11, 16);
  }

  function channelOk(b, t) {
    if (!b.channel || b.channel === "any") return true;
    var v = t.channel.value;
    if (b.channel === "offline") return v === "offline";
    if (b.channel === "online_official") return v === "online";
    return v === "offline" || v === "online";
  }

  function rateOf(b, tierId) {
    if (b.rate_by_tier) return b.rate_by_tier[tierId] || 0;
    return b.rate || 0;
  }

  function capOf(capObj, tierId) {
    if (!capObj) return null;
    var v = capObj[tierId];
    return v === undefined || v === null ? null : v;
  }

  function benefitCore(rule, cardId, txns, month, prevRec, ctx, used) {
    var rounding = used.add(ctx, "rounding");
    var ts = tierFor(rule, prevRec);
    var tier = ts.tier;
    var tierId = tier ? tier.id : null;
    var groups = {};
    (rule.cap_groups || []).forEach(function (g) {
      groups[g.id] = g;
    });
    var exList = rule.discount_excluded || [];

    var res = {
      tier_id: tierId, tier_certainty: ts.certainty,
      total: amt(), pending: { count: 0, amount: 0 },
      by_benefit: {}, by_group: {}, card_used: 0, card_hit: false,
      trace: [], basis: [], unmodeled: [], miles: 0, mile_amt: amt(), points: 0
    };
    var counts = {}; // 횟수 사용량
    var mileAcc = {}; // 마일 혜택별 결제금액 합계 (finishMileage)
    var capUsed = { benefit: {}, group: {}, special_miles: {} };
    var agg = {}; // basis 집계: code|benefit → {count, value, refs}

    function note(code, bid, value, cert, params, id) {
      var k = code + "|" + (bid || "");
      if (!agg[k]) {
        agg[k] = { code: code, value: 0, cert: cert, params: params || {}, refs: [], count: 0 };
        res.basis.push(agg[k]);
      }
      agg[k].value += value || 0;
      agg[k].count += 1;
      agg[k].cert = weakest(agg[k].cert, cert);
      if (id) agg[k].refs.push(id);
    }
    function bb(b) {
      if (!res.by_benefit[b.id]) res.by_benefit[b.id] = { benefit_id: b.id, amount: amt(), cap: capOf(b.cap, tierId), cap_hit: false, count_used: 0, miles: null, points: null };
      return res.by_benefit[b.id];
    }
    var pended = {};
    function pend(t, why) {
      if (pended[t.approval_id]) return;
      pended[t.approval_id] = true;
      res.pending.count += 1;
      res.pending.amount += t.amount;
      res.trace.push({ approval_id: t.approval_id, benefit_id: null, base_amt: t.amount, raw_amount: 0, applied_amount: 0, certainty: "unknown", reason_code: "PENDING_EXISTS", pending_reason: why });
    }

    if (!tier) {
      res.basis.push({ code: "TIER_SELECTED", value: amtTotal(prevRec), cert: "confirmed", params: { tier_id: null, prev_month: amtTotal(prevRec), month: addMonths(month, -1) }, refs: [], count: 1 });
    } else {
      res.basis.push({ code: "TIER_SELECTED", value: amtTotal(prevRec), cert: ts.certainty, params: { tier_id: tierId, prev_month: amtTotal(prevRec), month: addMonths(month, -1) }, refs: [], count: 1 });
    }

    var list = txns.filter(function (t) {
      return t.card_id === cardId && t.month === month && observable(t, ctx);
    }).slice().sort(byDtime);

    list.forEach(function (t) {
      if (t.amount <= 0) return;
      if (t.category.certainty === "unknown") {
        pend(t, "category");
        return;
      }
      var cands = matchBenefits(rule, t);
      if (!cands.length) {
        if (t.flags.EASY_PAY_PG && exList.indexOf("EASY_PAY_PG") >= 0) {
          res.trace.push({ approval_id: t.approval_id, benefit_id: null, base_amt: t.amount, raw_amount: 0, applied_amount: 0, certainty: t.flags.EASY_PAY_PG, reason_code: "BENEFIT_EASY_PAY_EXCLUDED" });
          note("BENEFIT_EASY_PAY_EXCLUDED", null, t.amount, "confirmed", {}, t.approval_id);
        }
        return;
      }
      if (!tier) return;
      cands.forEach(function (b) {
        applyOne(t, b);
      });
    });
    finishMileage();

    // 마일: 상품안내장 "결제금액 합계(적립 제외 항목 제외) ÷ 단위금액, 소수점 첫째 자리 반올림" → 혜택별 월 합계로 한 번만 반올림
    function finishMileage() {
      Object.keys(mileAcc).forEach(function (bid) {
        var m = mileAcc[bid];
        var b = m.benefit;
        var miles = Math.round((m.base / b.per_amount) * b.miles);
        var krw = roundWith(rounding, miles * (aval(ctx, b.point_value_key || "mile_value_krw") || 0));
        var applied = krw;
        var cCap = tier.total_cap === undefined ? null : tier.total_cap;
        if (applied > 0 && cCap !== null && res.card_used + applied > cCap) {
          applied = Math.max(0, cCap - res.card_used);
          res.card_hit = true;
          note("CAP_CARD", null, 0, "confirmed", { cap: cCap }, null);
        }
        if (applied < krw && krw > 0) miles = Math.floor((miles * applied) / krw);
        res.card_used += applied;
        var a = amtOf(applied, m.cert);
        var pb = bb(b);
        pb.miles = (pb.miles || 0) + miles;
        pb.amount = amtAdd(pb.amount, a);
        if (applied > 0) pb.count_used += m.count;
        res.miles += miles;
        res.mile_amt = amtAdd(res.mile_amt, a);
        res.total = amtAdd(res.total, a);
        res.basis.push({ code: "MILEAGE_APPLIED", value: applied, cert: m.cert, params: { benefit_id: b.id, base_amt: m.base, per_amount: b.per_amount, miles_per_unit: b.miles, miles: miles, mile_value: aval(ctx, b.point_value_key || "mile_value_krw") || 0 }, refs: m.refs, count: m.count });
      });
    }

    function applyOne(t, b) {
      function fail(code, params, cert) {
        res.trace.push({ approval_id: t.approval_id, benefit_id: b.id, base_amt: t.amount, raw_amount: 0, applied_amount: 0, certainty: cert || "confirmed", reason_code: code });
        note(code, b.id, t.amount, cert || "confirmed", params, t.approval_id);
      }
      // 3단계: 할인 제외 (업종·거래 플래그)
      if (exList.indexOf(t.category.code) >= 0) return fail("BENEFIT_EXCLUDED_CATEGORY", { benefit_id: b.id, category: t.category.code });
      var cert = weakest(t.category.certainty, ts.certainty);
      for (var i = 0; i < exList.length; i++) {
        var fv = t.flags[exList[i]];
        if (!fv) continue;
        if (fv === "unknown") return pend(t, "flag:" + exList[i]);
        if (exList[i] === "EASY_PAY_PG") return fail("BENEFIT_EASY_PAY_EXCLUDED", {}, fv);
        return fail("BENEFIT_EXCLUDED_FLAG", { benefit_id: b.id, flag: exList[i] }, fv);
      }
      if (exList.indexOf("INSTALLMENT_FREE") >= 0 && t.flags.INSTALLMENT_INTEREST) cert = weakest(cert, t.flags.INSTALLMENT_INTEREST);
      // 3단계: 거래별 조건
      if (b.min_txn && t.amount < b.min_txn) return fail("BENEFIT_MIN_TXN_FAIL", { benefit_id: b.id, min_txn: b.min_txn });
      if (b.time_window) {
        var h = hm(t.dtime);
        if (!(h >= b.time_window.from && h < b.time_window.to)) return fail("BENEFIT_TIME_WINDOW_FAIL", { benefit_id: b.id, from: b.time_window.from, to: b.time_window.to });
      }
      if (b.requires_autopay) {
        if (!t.flags.AUTOPAY) return fail("BENEFIT_AUTOPAY_REQUIRED", { benefit_id: b.id });
        used.add(ctx, "autopay_inference");
        cert = weakest(cert, t.flags.AUTOPAY);
      }
      if (b.channel && b.channel !== "any") {
        if (t.channel.value === null) {
          var pol = used.add(ctx, "channel_unknown_policy");
          if (pol === "unknown") return pend(t, "channel");
          cert = weakest(cert, "assumed");
          note("BENEFIT_CHANNEL_ASSUMED", b.id, t.amount, "assumed", { benefit_id: b.id, channel: b.channel }, t.approval_id);
        } else if (!channelOk(b, t)) {
          return fail("BENEFIT_CHANNEL_FAIL", { benefit_id: b.id, channel: b.channel });
        } else cert = weakest(cert, t.channel.certainty);
      }
      if (!SUPPORTED_TYPES[b.benefit_type]) {
        if (res.unmodeled.indexOf(b.id) < 0) res.unmodeled.push(b.id);
        return fail("RULE_UNSUPPORTED", { benefit_id: b.id, benefit_type: b.benefit_type });
      }
      // 4단계: 할인·적립액
      var base = b.max_txn_base ? Math.min(t.amount, b.max_txn_base) : t.amount;
      if (b.benefit_type === "mileage") {
        // 마일은 거래마다 반올림하지 않고 혜택별 결제금액을 모아 월말에 한 번 계산 (finishMileage)
        used.add(ctx, b.point_value_key || "mile_value_krw");
        cert = weakest(cert, "assumed");
        mileageParts(rule, b, base, capUsed).forEach(function (p) {
          var acc = mileAcc[p.benefit.id] || (mileAcc[p.benefit.id] = { benefit: p.benefit, base: 0, cert: cert, refs: [], count: 0 });
          acc.base += p.base;
          acc.cert = weakest(acc.cert, cert);
          acc.refs.push(t.approval_id);
          acc.count += 1;
          if (p.benefit !== b) note("MILEAGE_OVERFLOW", b.id, p.base, "assumed", { from: b.id, to: p.benefit.id, base_amt: p.base }, t.approval_id);
          res.trace.push({ approval_id: t.approval_id, benefit_id: p.benefit.id, base_amt: p.base, raw_amount: 0, applied_amount: 0, certainty: cert, reason_code: "MILEAGE_ACCRUED" });
        });
        return;
      }
      var raw = 0, points = 0;
      if (b.benefit_type === "point") {
        points = base * rateOf(b, tierId);
        raw = roundWith(rounding, points * (used.add(ctx, b.point_value_key) || 0));
        cert = weakest(cert, "assumed");
      } else if (b.benefit_type === "flat") {
        raw = b.amount || 0;
      } else if (b.benefit_type === "per_liter") {
        var price = used.add(ctx, "fuel_price_krw_per_liter");
        raw = price ? roundWith(rounding, (base / price) * (b.per_liter || 0)) : 0;
        cert = weakest(cert, "assumed");
      } else if (b.benefit_type === "discount" || b.benefit_type === "cashback") {
        raw = roundWith(rounding, base * rateOf(b, tierId));
      }
      // 5단계: 한도 — 횟수 → 영역 → 그룹 → 카드 전체 (승인일시 순)
      var day = t.dtime.slice(0, 10);
      var limits = [];
      if (b.count_limit) {
        var sc = b.count_limit.scope || "benefit";
        var skey = sc === "card" ? "card" : sc === "group" ? "g:" + b.cap_group : "b:" + b.id;
        limits.push({ key: skey + "|" + (b.count_limit.per === "day" ? day : month), max: b.count_limit.max, code: sc === "card" && b.count_limit.per === "day" ? "CAP_CARD_DAILY_COUNT" : "CAP_COUNT", per: b.count_limit.per });
      }
      var g = b.cap_group ? groups[b.cap_group] : null;
      if (g && g.count_limit) limits.push({ key: "g:" + g.id + "|" + (g.count_limit.per === "day" ? day : month), max: g.count_limit.max, code: "CAP_COUNT", per: g.count_limit.per });
      var ccl = rule.card_count_limit;
      if (ccl && (!ccl.applies_to || ccl.applies_to.indexOf(b.id) >= 0)) {
        limits.push({ key: "card|" + (ccl.per === "day" ? day : month), max: ccl.max, code: ccl.per === "day" ? "CAP_CARD_DAILY_COUNT" : "CAP_COUNT", per: ccl.per });
      }
      var reason = "BENEFIT_APPLIED";
      var applied = raw;
      for (var li = 0; li < limits.length; li++) {
        if ((counts[limits[li].key] || 0) >= limits[li].max) {
          applied = 0;
          reason = limits[li].code;
          note(reason, b.id, raw, "confirmed", { per: limits[li].per, max: limits[li].max }, t.approval_id);
          break;
        }
      }
      var bCap = capOf(b.cap, tierId);
      var gCap = g ? capOf(g.cap, tierId) : null;
      var cCap = tier.total_cap === undefined ? null : tier.total_cap;
      var bUsed = capUsed.benefit[b.id] || 0;
      var gUsed = g ? capUsed.group[g.id] || 0 : 0;
      if (applied > 0 && bCap !== null && bUsed + applied > bCap) {
        applied = Math.max(0, bCap - bUsed);
        reason = "CAP_BENEFIT";
        bb(b).cap_hit = true;
        note("CAP_BENEFIT", b.id, raw - applied, "confirmed", { benefit_id: b.id, cap: bCap }, t.approval_id);
      }
      if (applied > 0 && gCap !== null && gUsed + applied > gCap) {
        applied = Math.max(0, gCap - gUsed);
        reason = "CAP_GROUP";
        res.by_group[g.id] = res.by_group[g.id] || { group_id: g.id, amount: amt(), cap: gCap, cap_hit: false };
        res.by_group[g.id].cap_hit = true;
        note("CAP_GROUP", g.id, 0, "confirmed", { group_id: g.id, cap: gCap }, t.approval_id);
      }
      if (applied > 0 && cCap !== null && res.card_used + applied > cCap) {
        applied = Math.max(0, cCap - res.card_used);
        reason = "CAP_CARD";
        res.card_hit = true;
        note("CAP_CARD", null, 0, "confirmed", { cap: cCap }, t.approval_id);
      }
      if (applied > 0 && raw > 0 && applied < raw && reason !== "BENEFIT_APPLIED") {
        // 한도에 걸린 경우 위에서 기록
      }
      if (applied > 0) {
        limits.forEach(function (l) {
          counts[l.key] = (counts[l.key] || 0) + 1;
        });
        capUsed.benefit[b.id] = bUsed + applied;
        if (g) capUsed.group[g.id] = gUsed + applied;
        res.card_used += applied;
        if (applied === raw) reason = "BENEFIT_APPLIED";
      }
      // 6단계: 결과 누적 (마일은 특별·기본으로 나눠 기록)
      var a = amtOf(applied, cert);
      res.total = amtAdd(res.total, a);
      var target = bb(b);
      if (applied > 0) target.count_used += 1;
      target.amount = amtAdd(target.amount, a);
      if (b.benefit_type === "point") target.points = (target.points || 0) + Math.round(points * (raw ? applied / raw : 0));
      if (g) {
        res.by_group[g.id] = res.by_group[g.id] || { group_id: g.id, amount: amt(), cap: gCap, cap_hit: false };
        res.by_group[g.id].amount = amtAdd(res.by_group[g.id].amount, a);
      }
      if (applied > 0) {
        // 근거 코드는 혜택 형태별로 (문장은 copy.js)
        var ac = APPLIED_CODE[b.benefit_type] || "BENEFIT_APPLIED";
        var ap = { benefit_id: b.id, base_amt: 0 };
        if (ac === "BENEFIT_FLAT_APPLIED") ap = { benefit_id: b.id, amount: b.amount || 0, count: 0 };
        else if (ac === "BENEFIT_PER_LITER_APPLIED") ap = { benefit_id: b.id, base_amt: 0, fuel_price: aval(ctx, "fuel_price_krw_per_liter") || 0, per_liter: b.per_liter || 0 };
        else if (ac === "POINT_APPLIED") ap = { benefit_id: b.id, base_amt: 0, rate: rateOf(b, tierId), point_value: aval(ctx, b.point_value_key) || 0 };
        else ap.rate = rateOf(b, tierId);
        note(ac, b.id, applied, cert, ap, t.approval_id);
        var ag = agg[ac + "|" + b.id].params;
        if (ac === "BENEFIT_FLAT_APPLIED") ag.count += 1;
        else ag.base_amt += base;
      }
      res.trace.push({ approval_id: t.approval_id, benefit_id: b.id, base_amt: base, raw_amount: raw, applied_amount: applied, certainty: cert, reason_code: reason });
    }

    // 가정분이 있어야만 구간에 닿으면 이번 달 혜택 전체를 assumed로 (interfaces 2-4)
    if (tier && ts.certainty === "assumed") {
      res.total = amt(0, amtTotal(res.total));
      Object.keys(res.by_benefit).forEach(function (k) {
        res.by_benefit[k].amount = amt(0, amtTotal(res.by_benefit[k].amount));
      });
      Object.keys(res.by_group).forEach(function (k) {
        res.by_group[k].amount = amt(0, amtTotal(res.by_group[k].amount));
      });
      res.mile_amt = amt(0, amtTotal(res.mile_amt));
    }
    return res;
  }

  // 마일 특별 적립: 월 한도(cap_miles_per_month)를 넘는 결제금액은 overflow_to(기본 적립)로 (별도 모듈)
  // 반환: [{benefit, base}] — 결제금액을 특별·기본 적립 대상으로 나눈 것. 마일 계산·반올림은 finishMileage에서 월 합계로
  function mileageParts(rule, b, base, capUsed) {
    if (!b.special || !b.special.cap_miles_per_month) return [{ benefit: b, base: base }];
    var capBase = (b.special.cap_miles_per_month / b.miles) * b.per_amount; // 특별 한도에 해당하는 결제금액
    var usedB = capUsed.special_miles[b.id] || 0;
    var room = Math.max(0, capBase - usedB);
    if (base <= room) {
      capUsed.special_miles[b.id] = usedB + base;
      return [{ benefit: b, base: base }];
    }
    capUsed.special_miles[b.id] = usedB + room;
    var out = [];
    if (room > 0) out.push({ benefit: b, base: room });
    var ob = find(rule.benefits, "id", b.special.overflow_to);
    if (ob) out.push({ benefit: ob, base: base - room });
    return out;
  }

  function finishBasis(list) {
    return list.map(function (x) {
      var p = {};
      Object.keys(x.params || {}).forEach(function (k) {
        p[k] = x.params[k];
      });
      if (x.count > 1 || p.count !== undefined) p.count = x.count;
      return { code: x.code, value: x.value, certainty: x.cert, params: p, refs: x.refs };
    });
  }

  function calcBenefit(card, txns, month, ctx, opts) {
    try {
      var rule = ruleOf(ctx, card.product_code);
      if (!rule) return err("NO_RULE_FOR_PRODUCT", { card_id: card.card_id, product_code: card.product_code });
      var used = new Used();
      var prev = opts && opts.prev_recognized ? opts.prev_recognized : perfCore(rule, card.card_id, txns, addMonths(month, -1), ctx).recognized;
      var core = benefitCore(rule, card.card_id, txns, month, prev, ctx, used);
      var byBenefit = (rule.benefits || []).map(function (b) {
        return core.by_benefit[b.id] || { benefit_id: b.id, amount: amt(), cap: capOf(b.cap, core.tier_id), cap_hit: false, count_used: 0, miles: null, points: null };
      });
      var byGroup = (rule.cap_groups || []).map(function (g) {
        return core.by_group[g.id] || { group_id: g.id, amount: amt(), cap: capOf(g.cap, core.tier_id), cap_hit: false };
      });
      var tier = find(rule.tiers, "id", core.tier_id);
      return {
        ok: true, feature: "benefit",
        card_id: card.card_id, product_code: card.product_code, month: month,
        prev_month_recognized: prev, tier_id: core.tier_id, tier_certainty: core.tier_certainty,
        total: core.total,
        pending: core.pending,
        by_benefit: byBenefit,
        by_group: byGroup,
        card_cap: { cap: tier && tier.total_cap !== undefined ? tier.total_cap : null, hit: core.card_hit },
        miles: core.miles,
        mileage_amount: core.mile_amt,
        unmodeled: (rule.unmodeled || []).concat(core.unmodeled),
        assumptions_used: used.list,
        basis: finishBasis(core.basis),
        txn_trace: core.trace,
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { card_id: card && card.card_id, message: String(e && e.message) });
    }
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

  // ====================================================================
  // 3) compareAtCheckout — 결제 전 비교·실질 이득 (interfaces 2-5)
  //    보유 iM 카드만 비교. delta는 보유 카드 전체 혜택 합계 차이(이 결제를 기준 카드로 했을 때 대비).
  //    익월 효과: 이번 달 월말 예상 실적(일평균) + 이 결제의 인정분 → 다음 달 구간.
  //    다음 달 소비는 최근 3개월 같은 카드 거래를 그대로 다시 쓴 평균(avg_3m) → 항상 assumed.
  // ====================================================================
  function purchaseTxn(purchase, card, ctx) {
    return txnOf({
      approval_id: "PURCHASE-" + card.card_id,
      card_id: card.card_id,
      approved_num: "PURCHASE",
      approved_dtime: purchase.dtime,
      approved_amt: purchase.amount,
      merchant_name: purchase.merchant_name || null,
      status: "approved",
      pay_type: card.type,
      trans_dtime: null,
      modified_amt: null,
      install_cnt: purchase.install_cnt || null
    }, card.type, ctx, true);
  }

  function projectedRecognized(rule, card, txnsWithout, txnsWith, month, ctx) {
    var without = perfCore(rule, card.card_id, txnsWithout, month, ctx);
    var withP = perfCore(rule, card.card_id, txnsWith, month, ctx);
    var delta = amtTotal(withP.recognized) - amtTotal(without.recognized);
    var baseVal = ctx.asof && month === monthOf(ctx.asof)
      ? forecastFromCore(without, rule, card, txnsWithout, month, ctx).month_end_recognized
      : amtTotal(without.recognized);
    return baseVal + delta;
  }

  function nextMonthBenefit(rule, card, txns, month, prevRecTotal, ctx) {
    var months = [addMonths(month, -3), addMonths(month, -2), addMonths(month, -1)];
    var s = 0;
    months.forEach(function (m) {
      var core = benefitCore(rule, card.card_id, txns, m, amt(0, prevRecTotal), ctx, new Used());
      s += amtTotal(core.total);
    });
    return Math.floor(s / months.length + 1e-9);
  }

  function compareAtCheckout(customer, purchase, ctx) {
    try {
      ctx = withInputs(ctx, customer.profile && customer.profile.inputs);
      var base = normalize(customer, ctx).txns;
      var month = monthOf(purchase.dtime);
      var nextM = addMonths(month, 1);
      var cards = (customer.cards || []).filter(function (c) {
        return c.issuer === "IM" && c.product_code;
      });
      var valid = [];
      var options = [];
      cards.forEach(function (c) {
        var rule = ruleOf(ctx, c.product_code);
        if (!rule) options.push({ card_id: c.card_id, ok: false, error_code: "NO_RULE_FOR_PRODUCT", params: { product_code: c.product_code } });
        else valid.push({ card: c, rule: rule });
      });

      // 결제를 assignId 카드로 했을 때(없으면 결제 안 함) 보유 카드 전체의 이번 달·다음 달 혜택
      function evaluate(assignId) {
        var txns = base;
        if (assignId) {
          var ac = find(customer.cards, "card_id", assignId);
          txns = base.concat([purchaseTxn(purchase, ac, ctx)]).sort(byDtime);
        }
        var thisTotal = amt(), nextTotal = 0, perCard = {};
        valid.forEach(function (v) {
          var used = new Used();
          var prev = perfCore(v.rule, v.card.card_id, txns, addMonths(month, -1), ctx).recognized;
          var cur = benefitCore(v.rule, v.card.card_id, txns, month, prev, ctx, used);
          thisTotal = amtAdd(thisTotal, cur.total);
          var proj = projectedRecognized(v.rule, v.card, base, txns, month, ctx);
          var nb = nextMonthBenefit(v.rule, v.card, txns, month, proj, ctx);
          nextTotal += nb;
          var tf = tierFor(v.rule, amt(0, proj));
          var req = firstRequirement(v.rule);
          perCard[v.card.card_id] = {
            month_end_recognized: proj,
            tier_id: tf.tier ? tf.tier.id : null,
            state: !req ? "no_requirement" : proj >= req.min_prev_month ? "met" : "short_expected",
            next_month_benefit: nb
          };
        });
        return { this_total: thisTotal, next_total: nextTotal, per_card: perCard };
      }

      var isShift = purchase.mode !== "extra";
      var baseline = evaluate(isShift ? purchase.baseline_card_id : null);
      var extra = isShift ? 0 : purchase.amount;
      valid.forEach(function (v) {
        try {
          var ev = v.card.card_id === (isShift ? purchase.baseline_card_id : "__none__") ? baseline : evaluate(v.card.card_id);
          var thisD = amtSub(ev.this_total, baseline.this_total);
          var nextD = amt(0, ev.next_total - baseline.next_total);
          var net = calcNetGain({ this_month_delta: thisD, next_month_delta: nextD, extra_spend: extra });
          var pc = ev.per_card[v.card.card_id];
          options.push({
            card_id: v.card.card_id,
            product_code: v.card.product_code,
            this_month_delta: thisD,
            next_month_delta: nextD,
            extra_spend: extra,
            net_gain: net,
            perf_after: { state: pc.state, tier_id: pc.tier_id, month_end_recognized: pc.month_end_recognized },
            next_month: nextM,
            next_month_method: "avg_3m",
            basis: [basis("NET_GAIN_PARTS", amtTotal(net), net.assumed ? "assumed" : "confirmed", { this_month: amtTotal(thisD), next_month: amtTotal(nextD), extra: extra })],
            ok: true
          });
        } catch (e) {
          options.push({ card_id: v.card.card_id, ok: false, error_code: "CALC_ERROR", params: { message: String(e && e.message) } });
        }
      });
      var ranked = options.filter(function (o) {
        return o.ok;
      }).sort(function (a, b) {
        return amtTotal(b.net_gain) - amtTotal(a.net_gain);
      });
      ranked.forEach(function (o, i) {
        o.rank = i + 1;
      });
      var best = ranked[0] || null;
      return {
        ok: true, feature: "checkout_compare",
        purchase: { merchant_name: purchase.merchant_name, amount: purchase.amount, dtime: purchase.dtime, mode: isShift ? "shift" : "extra", baseline_card_id: purchase.baseline_card_id || null },
        month: month,
        options: options,
        best_card_id: best ? best.card_id : null,
        simple_estimate: true,
        basis: best ? best.basis.concat([basis("FORECAST_NEXT_MONTH", null, "assumed", { method: "avg_3m" })]) : [],
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  // ====================================================================
  // 4) calcYearEndTax · taxScenarios — 신용카드 등 소득공제 (interfaces 2-7)
  //    공제율·한도·문턱 순서는 모두 ctx.rules.tax(귀속연도별)에서 읽는다.
  //    카드 혜택 분류(categories)와 공제 분류(tax_categories)는 섞지 않는다:
  //    판정 순서 tax_merchant_table(가맹점명 일치) → category_map(카드 업종 → 공제 분류) → default_class.
  // ====================================================================
  // tax.js의 threshold_order 키 → 사용액 분류 (키 이름 해석만, 숫자 없음)
  var TAX_POOLS = { credit: ["credit"], check_cash: ["check", "cash_receipt"], culture: ["culture"], market_transit: ["market", "transit"] };
  var CLASS_KEY = { MARKET: "market", TRANSIT: "transit", CULTURE: "culture", EXCLUDED: "excluded", UNDETERMINED: "undetermined" };

  function taxYear(ctx) {
    var year = ctx.asof ? ctx.asof.slice(0, 4) : null;
    var tr = ctx.rules && ctx.rules.tax && ctx.rules.tax.years;
    return { year: year, rules: tr ? tr[year] : null };
  }

  function taxClassOf(t, ctx, income, yr) {
    var tc = (ctx.rules && ctx.rules.tax_categories) || {};
    var cls = null;
    if (t.merchant_name) {
      var row = find(tc.tax_merchant_table, "merchant_name", t.merchant_name);
      if (row && row.verified !== false) cls = row.tax_class;
    }
    if (!cls) cls = (tc.category_map || {})[t.category.code] || tc.default_class || "GENERAL";
    if (cls === "CULTURE" && yr.culture_income_max && income > yr.culture_income_max) cls = "GENERAL";
    return cls;
  }

  function emptyUsage() {
    return { credit: 0, check: 0, cash_receipt: 0, culture: 0, market: 0, transit: 0, excluded: 0, undetermined: 0 };
  }

  // items(선택): 판단 보류 거래 목록을 모을 배열 (12-08 보완, calcYearEndTax.pending_items)
  // timeline(선택): 공제 대상 사용액 거래 { dtime, amount } (12-12, 6단계 N1·N2 문턱 도달일·도달 예상)
  // assign(선택, 12-16 피그마 B3 시트 "분류하지 못한 결제"): 고객이 고른 값 { approval_id: 값 }.
  //   결제수단을 모르는 결제(TAX_PAY_TYPE_UNKNOWN) → "credit" | "check"
  //   공제 분류를 모르는 결제(TAX_CLASS_UNDETERMINED) → "market"(전통시장) | "general"(일반 결제, 결제수단은 카드 종류대로)
  //   고른 결제는 판단 보류에서 빠지고 그 분류로 계산한다. items에는 assigned와 함께 계속 남겨 시트가 고른 값을 보여 줄 수 있게 한다.
  //   assigned(선택): 고른 결제 { count, amount }를 모을 객체 (근거용)
  function addTaxUsage(usage, pending, txns, year, ctx, income, yr, items, timeline, assign, assigned) {
    assign = assign || {};
    function item(t, reason, val) {
      if (items) items.push({ approval_id: t.approval_id, card_id: t.card_id, dtime: t.dtime, merchant_name: t.merchant_name || null, amount: t.amount, reason_code: reason, pay_type: t.pay_type || null, assigned: val || null });
    }
    function hold(t, reason) {
      pending.count += 1;
      pending.amount += t.amount;
      item(t, reason, null);
    }
    function put(t, key, reason, val) {
      usage[key] += t.amount;
      if (timeline) timeline.push({ dtime: t.dtime, amount: t.amount });
      if (assigned) { assigned.count += 1; assigned.amount += t.amount; }
      item(t, reason, val);
    }
    function general(t, reason) { // 일반 결제: 결제수단대로. 모르면 고른 값(credit/check), 그것도 없으면 보류
      var pt = t.pay_type === "credit" || t.pay_type === "check" ? t.pay_type : null;
      var a = assign[t.approval_id];
      if (pt) {
        usage[pt] += t.amount;
        if (timeline) timeline.push({ dtime: t.dtime, amount: t.amount });
        return true;
      }
      if (a === "credit" || a === "check") { put(t, a, reason || "TAX_PAY_TYPE_UNKNOWN", a); return true; }
      return false;
    }
    txns.forEach(function (t) {
      if (!t.dtime || t.dtime.slice(0, 4) !== year || t.amount <= 0 || !observable(t, ctx)) return;
      var cls = taxClassOf(t, ctx, income, yr);
      if (cls === "GENERAL") {
        if (general(t, null)) return;
        usage.undetermined += t.amount;
        hold(t, "TAX_PAY_TYPE_UNKNOWN");
        return;
      }
      var key = CLASS_KEY[cls] || "undetermined";
      if (key === "undetermined") {
        var a = assign[t.approval_id];
        if (a === "market") { put(t, "market", "TAX_CLASS_UNDETERMINED", a); return; }
        if (a === "general" && (t.pay_type === "credit" || t.pay_type === "check")) { put(t, t.pay_type, "TAX_CLASS_UNDETERMINED", a); return; }
        usage.undetermined += t.amount;
        hold(t, "TAX_CLASS_UNDETERMINED");
        return;
      }
      usage[key] += t.amount;
      if (key !== "excluded" && timeline) timeline.push({ dtime: t.dtime, amount: t.amount });
    });
  }

  function taxCompute(usage, income, children, yr) {
    var threshold = Math.floor(income * yr.threshold_rate + 1e-9);
    var rates = yr.rates;
    var remaining = threshold;
    var fill = [];
    var rawBy = {};
    var eligible = 0; // 공제 대상 사용액 합계 (문턱 게이지용)
    (yr.threshold_order || []).forEach(function (poolKey) {
      var classes = TAX_POOLS[poolKey] || [poolKey];
      var poolAmt = 0;
      classes.forEach(function (c) {
        poolAmt += usage[c] || 0;
      });
      eligible += poolAmt;
      var usedTh = Math.min(remaining, poolAmt);
      remaining -= usedTh;
      fill.push({ class: poolKey, used: usedTh });
      var over = poolAmt - usedTh;
      classes.forEach(function (c) {
        var share = poolAmt > 0 ? (usage[c] || 0) / poolAmt : 0;
        rawBy[c] = over * share * (rates[c] || 0);
      });
    });
    var raw = 0;
    Object.keys(rawBy).forEach(function (c) {
      raw += rawBy[c];
    });
    var baseRow = (yr.base_limit || []).filter(function (r) {
      return r.income_max === null || income <= r.income_max;
    })[0];
    var baseLimit = baseRow ? baseRow.by_children[Math.min(children || 0, baseRow.by_children.length - 1)] : 0;
    var extraRow = (yr.extra_limit || []).filter(function (r) {
      return r.income_max === null || income <= r.income_max;
    })[0];
    var extraLimit = extraRow ? extraRow.amount : 0;
    var rawPref = 0;
    ((extraRow && extraRow.classes) || []).forEach(function (c) {
      rawPref += rawBy[c] || 0;
    });
    var baseF = Math.min(raw, baseLimit);
    var extraF = Math.min(Math.max(0, raw - baseLimit), rawPref, extraLimit);
    var total = Math.floor(baseF + extraF + 1e-9);
    var base = Math.floor(baseF + 1e-9);
    return {
      threshold: threshold,
      threshold_fill: fill,
      usage_eligible: eligible,
      raw_by_class: rawBy,
      deduction: { base: base, extra: total - base, total: total },
      limits: { base_limit: baseLimit, base_hit: raw > baseLimit, extra_limit: extraLimit, extra_hit: raw - baseLimit > 0 && Math.min(raw - baseLimit, rawPref) > extraLimit }
    };
  }

  // 총급여: opts.annual_income(12-12, N4 총급여 슬라이더)이 양의 정수면 그 값, 아니면 profile 값
  function taxIncome(customer, opts) {
    var v = opts && opts.annual_income;
    if (typeof v === "number" && v > 0) return Math.floor(v);
    return customer.profile.annual_income;
  }

  // 날짜 계산 (기준일 문자열만 씀, 현재 시각 쓰지 않음)
  function dayNum(ymd) {
    return Math.floor(Date.UTC(+ymd.slice(0, 4), +ymd.slice(5, 7) - 1, +ymd.slice(8, 10)) / 86400000);
  }
  function ymdOf(n) {
    var d = new Date(n * 86400000);
    var m = d.getUTCMonth() + 1, dd = d.getUTCDate();
    return d.getUTCFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (dd < 10 ? "0" : "") + dd;
  }
  function daysInMonth(ym) {
    return dayNum(addMonths(ym, 1) + "-01") - dayNum(ym + "-01");
  }

  // 공제 단계 (12-12, 6단계 N1~N3): before_threshold / over_threshold / base_limit_hit
  // - reached_date: 공제 대상 사용액 누적이 문턱을 처음 넘은 날 (관측)
  // - forecast: 문턱 전이면 최근 N개월(기준월 제외) 일평균으로 남은 금액을 채우는 날짜 (가정). 올해를 넘기면 within_year=false
  // - base_limit_left: 기본 한도까지 남은 공제액 (사용액이 아니라 공제액 기준)
  function taxStage(r, timeline, ctx, used, year) {
    var code = r.limits.base_hit ? "base_limit_hit" : r.usage_eligible >= r.threshold ? "over_threshold" : "before_threshold";
    var reached = null;
    if (r.usage_eligible >= r.threshold && r.threshold >= 0) {
      var cum = 0;
      var tl = timeline.slice().sort(byDtime);
      for (var i = 0; i < tl.length; i++) {
        cum += tl[i].amount;
        if (cum >= r.threshold) {
          reached = tl[i].dtime.slice(0, 10);
          break;
        }
      }
    }
    var forecast = null;
    if (code === "before_threshold") {
      var n = used.add(ctx, "tax_reach_avg_months") || 3;
      var asofM = monthOf(ctx.asof);
      var months = [];
      for (var k = n; k >= 1; k--) months.push(addMonths(asofM, -k));
      var sum = 0, days = 0;
      months.forEach(function (m) {
        days += daysInMonth(m);
      });
      timeline.forEach(function (t) {
        if (months.indexOf(t.dtime.slice(0, 7)) >= 0) sum += t.amount;
      });
      var left = r.threshold - r.usage_eligible;
      var date = null, within = false;
      if (sum > 0 && days > 0) {
        var need = Math.ceil((left * days) / sum - 1e-9);
        date = ymdOf(dayNum(ctx.asof.slice(0, 10)) + need);
        within = date.slice(0, 4) === year;
      }
      forecast = {
        date: date, within_year: within,
        monthly_avg: Math.floor(sum / months.length + 1e-9),
        basis_months: months, method: "avg_recent_months", certainty: "assumed"
      };
    }
    return {
      code: code,
      to_threshold: Math.max(0, r.threshold - r.usage_eligible),
      over_threshold: Math.max(0, r.usage_eligible - r.threshold),
      reached_date: reached,
      forecast: forecast,
      base_limit_left: Math.max(0, r.limits.base_limit - r.deduction.base)
    };
  }

  // opts(선택, 12-12): { annual_income } — 총급여를 바꿔 다시 계산 (N4)
  // 월별 카드 사용금액 (12-14 피드백, 실제 앱 "월별 카드 사용금액"): 공제 대상 사용액 거래를 월별로 더한다.
  // 1월 ~ 기준일이 속한 달(귀속연도가 기준일보다 앞이면 12월까지). 평균은 다 지난 달만으로(기준일이 속한 달 제외), 버림.
  function taxMonthly(timeline, year, asof) {
    var lastM = asof && asof.slice(0, 4) === year ? +asof.slice(5, 7) : 12;
    var list = [];
    for (var m = 1; m <= lastM; m++) list.push({ month: year + "-" + (m < 10 ? "0" : "") + m, amount: 0, partial: false });
    (timeline || []).forEach(function (t) {
      var i = +t.dtime.slice(5, 7) - 1;
      if (i >= 0 && i < list.length) list[i].amount += t.amount;
    });
    var full = list.length;
    if (asof && asof.slice(0, 4) === year && list.length) {
      var lastDay = new Date(Date.UTC(+year, lastM, 0)).getUTCDate();
      if (+asof.slice(8, 10) < lastDay) { list[list.length - 1].partial = true; full -= 1; }
    }
    var sum = 0;
    for (var k = 0; k < full; k++) sum += list[k].amount;
    return { list: list, avg: full > 0 ? Math.floor(sum / full) : 0 };
  }

  function calcYearEndTax(customer, ctx, opts) {
    try {
      ctx = withInputs(ctx, customer.profile && customer.profile.inputs);
      var ty = taxYear(ctx);
      if (!ty.rules) return err("RULE_UNSUPPORTED", { year: ty.year, file: "TAX_RULES" });
      var yr = ty.rules;
      var income = taxIncome(customer, opts);
      // 근로소득이 없으면(개인사업자만 등) 신용카드 등 소득공제 대상이 아니다 (12-17, 사업소득은 5월 종합소득세 → 화면 B-2)
      if (!(income > 0)) return err("NO_WAGE_INCOME", { persona_id: customer.persona_id });
      var children = customer.profile.children || 0;
      var usage = emptyUsage();
      var pending = { count: 0, amount: 0 };
      var pendingItems = [];
      var timeline = [];
      var used = new Used();
      var assigned = { count: 0, amount: 0 };
      addTaxUsage(usage, pending, normalize(customer, ctx).txns, ty.year, ctx, income, yr, pendingItems, timeline, opts && opts.pending_assign, assigned);
      pendingItems.sort(byDtime);
      var r = taxCompute(usage, income, children, yr);
      var stage = taxStage(r, timeline, ctx, used, ty.year);
      var monthly = taxMonthly(timeline, ty.year, ctx.asof);
      // 세율 가정 절세액 (N5): 예상 소득공제액 × 한계세율(가정). 근거 창에만 보임. 환급액이 아님
      var mtr = used.add(ctx, "marginal_tax_rate") || 0;
      var saving = Math.floor(r.deduction.total * mtr + 1e-9);
      var b = [basis("TAX_THRESHOLD", r.threshold, "confirmed", { income: income, rate: yr.threshold_rate })];
      Object.keys(r.raw_by_class).forEach(function (c) {
        if (usage[c]) b.push(basis("TAX_CLASS_SUM", Math.floor(r.raw_by_class[c] + 1e-9), "confirmed", { class: c, amount: usage[c], rate: yr.rates[c] }));
      });
      b.push(basis("TAX_LIMIT", r.deduction.total, "confirmed", { limit: r.limits.base_limit, hit: r.limits.base_hit }));
      if (assigned.count) b.push(basis("TAX_PENDING_ASSIGNED", assigned.amount, "assumed", { count: assigned.count }));
      if (stage.reached_date) b.push(basis("TAX_REACHED", stage.reached_date, "confirmed", { threshold: r.threshold }));
      if (stage.forecast) b.push(basis("TAX_REACH_FORECAST", stage.forecast.date, "assumed", { left: stage.to_threshold, monthly_avg: stage.forecast.monthly_avg, months: stage.forecast.basis_months.length }));
      b.push(basis("TAX_SAVING", saving, "assumed", { deduction: r.deduction.total, rate: mtr }));
      return {
        ok: true, feature: "tax", persona_id: customer.persona_id, year: ty.year, asof: ctx.asof,
        income: income, children: children,
        threshold: r.threshold,
        usage: usage,
        usage_eligible: r.usage_eligible,
        threshold_passed: r.usage_eligible >= r.threshold,
        threshold_fill: r.threshold_fill,
        deduction: r.deduction,
        limits: r.limits,
        pending: pending,
        pending_items: pendingItems,
        pending_assigned: assigned,
        stage: stage,
        monthly_usage: monthly.list,
        monthly_avg: monthly.avg,
        tax_saving: { confirmed: 0, assumed: saving, rate: mtr },
        income_source: opts && typeof opts.annual_income === "number" && opts.annual_income > 0 ? "input" : "profile",
        rules_status: yr.status || null,
        assumptions_used: used.list,
        basis: b,
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  // opts.remaining_amount(선택, 12-08 보완): 각 시나리오 결제 합계를 이 금액으로 비례 조정 (가맹점 구성은 그대로).
  // 거래별 금액은 버림하고 남는 원은 마지막 거래에 더해 합계를 정확히 맞춘다.
  function scaleScenario(s, total) {
    var list = s.approvals || [];
    var sum = 0;
    list.forEach(function (a) {
      sum += a.approved_amt || 0;
    });
    var out = { scenario_id: s.scenario_id, approvals: [] };
    if (!list.length || sum <= 0 || total <= 0) return out;
    var given = 0;
    list.forEach(function (a, i) {
      var c = {};
      Object.keys(a).forEach(function (k) {
        c[k] = a[k];
      });
      c.approved_amt = i === list.length - 1 ? total - given : Math.floor(((a.approved_amt || 0) * total) / sum);
      given += c.approved_amt;
      if (c.approved_amt > 0) out.approvals.push(c);
    });
    return out;
  }

  function taxScenarios(customer, ctx, opts) {
    try {
      ctx = withInputs(ctx, customer.profile && customer.profile.inputs);
      var ty = taxYear(ctx);
      if (!ty.rules) return err("RULE_UNSUPPORTED", { year: ty.year, file: "TAX_RULES" });
      var yr = ty.rules;
      var income = taxIncome(customer, opts);
      var children = customer.profile.children || 0;
      var baseUsage = emptyUsage();
      var basePending = { count: 0, amount: 0 };
      addTaxUsage(baseUsage, basePending, normalize(customer, ctx).txns, ty.year, ctx, income, yr, null, null, opts && opts.pending_assign);
      var baseR = taxCompute(baseUsage, income, children, yr);
      var first = null;
      var used = new Used();
      var mtr = used.add(ctx, "marginal_tax_rate") || 0; // 세율 가정 절세액 차이 (피그마 B3-s "세금 약 ○원", 12-16). 환급액이 아님
      var remaining = opts && typeof opts.remaining_amount === "number" ? Math.max(0, Math.floor(opts.remaining_amount)) : null;
      // 카드 혜택 차이 (피그마 B4 "카드 혜택까지 합치면", 12-16): 시나리오 결제를 보유 카드에 넣었을 때 그 달 혜택이 얼마 늘어나는지.
      // 규칙이 있는 iM 카드는 카드 엔진(benefitCore)으로 계산(넣기 전·후 차이), 규칙이 없는 카드(타사)는 결제액 × other_card_benefit_rate(가정).
      var baseTxns = normalize(customer, ctx).txns;
      var ruleCards = (customer.cards || []).map(function (c) {
        return { card: c, rule: c.product_code ? ruleOf(ctx, c.product_code) : null };
      });
      var otherRate = null;
      var benefitMemo = {};
      function cardBenefitIn(rc, txns, month) {
        var u2 = new Used();
        var prev = perfCore(rc.rule, rc.card.card_id, txns, addMonths(month, -1), ctx).recognized;
        return benefitCore(rc.rule, rc.card.card_id, txns, month, prev, ctx, u2).total;
      }
      function cardBenefitDelta(sTxns) {
        var byCard = {}, byType = {}, total = amt();
        var spent = {};
        sTxns.forEach(function (t) {
          spent[t.card_id] = (spent[t.card_id] || 0) + t.amount;
        });
        var months = {};
        sTxns.forEach(function (t) {
          months[t.month] = true;
        });
        var withTxns = baseTxns.concat(sTxns).sort(byDtime);
        ruleCards.forEach(function (rc) {
          if (!spent[rc.card.card_id]) return;
          var d;
          if (rc.rule) {
            d = amt();
            Object.keys(months).forEach(function (m) {
              var key = rc.card.card_id + "|" + m;
              if (!benefitMemo[key]) benefitMemo[key] = cardBenefitIn(rc, baseTxns, m);
              d = amtAdd(d, amtSub(cardBenefitIn(rc, withTxns, m), benefitMemo[key]));
            });
          } else {
            if (otherRate === null) otherRate = used.add(ctx, "other_card_benefit_rate") || 0;
            d = amt(0, Math.floor(spent[rc.card.card_id] * otherRate + 1e-9));
          }
          byCard[rc.card.card_id] = d;
          var ty2 = rc.card.type || "credit";
          byType[ty2] = amtAdd(byType[ty2] || amt(), d);
          total = amtAdd(total, d);
        });
        return { total: total, by_card: byCard, by_type: byType };
      }
      var firstBen = null;
      var list = (customer.scenarios || []).map(function (s0) {
        var s = remaining === null ? s0 : scaleScenario(s0, remaining);
        var u = {};
        Object.keys(baseUsage).forEach(function (k) {
          u[k] = baseUsage[k];
        });
        var p = { count: basePending.count, amount: basePending.amount };
        var sTxns = normalizeScenario(customer, s, ctx);
        addTaxUsage(u, p, sTxns, ty.year, ctx, income, yr);
        var r = taxCompute(u, income, children, yr);
        if (first === null) first = r.deduction.total;
        var ben = cardBenefitDelta(sTxns);
        if (firstBen === null) firstBen = ben;
        var benVs = amtSub(ben.total, firstBen.total);
        var byTypeVs = {};
        Object.keys(ben.by_type).concat(Object.keys(firstBen.by_type)).forEach(function (k) {
          byTypeVs[k] = amtSub(ben.by_type[k] || amt(), firstBen.by_type[k] || amt());
        });
        var taxSave = { confirmed: 0, assumed: Math.floor((r.deduction.total - first) * mtr + 1e-9) };
        var added = {};
        Object.keys(u).forEach(function (k) {
          if (u[k] !== baseUsage[k]) added[k] = u[k] - baseUsage[k];
        });
        return {
          scenario_id: s.scenario_id,
          deduction_total: r.deduction.total,
          deduction: r.deduction,
          delta_vs_base: r.deduction.total - baseR.deduction.total,
          delta_vs_first: r.deduction.total - first,
          tax_saving_vs_first: { confirmed: taxSave.confirmed, assumed: taxSave.assumed, rate: mtr },
          card_benefit: ben.total,
          card_benefit_by_card: ben.by_card,
          card_benefit_vs_first: benVs,
          card_benefit_vs_first_by_type: byTypeVs,
          net_vs_first: amtAdd(taxSave, benVs),
          base_hit: r.limits.base_hit,
          usage_added: added
        };
      });
      return { ok: true, feature: "tax_scenarios", persona_id: customer.persona_id, year: ty.year, base_total: baseR.deduction.total, remaining_amount: remaining, scenarios: list, assumptions_used: used.list, basis: [], warnings: schemaWarnings(ctx) };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  // ====================================================================
  // 5) simulateCard · recommendCards — iM 카드 추천 (interfaces 2-6)
  //    "현재 카드 조건을 지난 6개월 소비에 적용한 가상 계산". 모든 기존 소비를 후보 카드 한 장으로 옮긴다고 가정.
  //    연간 항목: 월 혜택(6개월 합 × 12/개월수) / 마일(마일 수 × 12/개월수 × 마일 가치, assumed)
  //              / 바우처(연 1회) / 라운지(min(고객 횟수, 제공 횟수) × 1회 가치 × 실적 충족 월 비율) / 연회비(연 1회)
  // ====================================================================
  function pickBrand(rule, ctx, used) {
    var brands = rule.brand || Object.keys(rule.annual_fee || {});
    var policy = used.add(ctx, "card_brand_policy");
    var visits = used.add(ctx, "lounge_visits_per_year") || 0;
    var domestic = brands.indexOf("BC_DOMESTIC") >= 0 ? "BC_DOMESTIC" : brands[0];
    var intl = brands.filter(function (b) {
      return b !== "BC_DOMESTIC";
    })[0] || domestic;
    if (policy === "international") return intl;
    if (policy === "domestic") return domestic;
    return visits >= 1 ? intl : domestic;
  }

  function annualFee(rule, brand) {
    var fee = rule.annual_fee;
    if (typeof fee === "number") return fee;
    if (!fee) return 0;
    if (fee[brand] !== undefined) return fee[brand];
    var ks = Object.keys(fee);
    return ks.length ? fee[ks[0]] : 0;
  }

  function simulateCard(productCode, txns, months, ctx) {
    try {
      var rule = ruleOf(ctx, productCode);
      if (!rule) return err("NO_RULE_FOR_PRODUCT", { product_code: productCode });
      var used = new Used();
      var simId = "SIM:" + productCode;
      var first = months[0];
      var last = months[months.length - 1];
      var prep = addMonths(first, -1);
      var notT = { count: 0, amount: 0, refs: [] };
      // 교통 기능 없는 카드: cards.js에 transit_payable: false가 있으면 후불교통은 옮기지 않는다 (questions.md Q13)
      var noTransit = rule.transit_payable === false;
      var sim = [];
      txns.forEach(function (t) {
        if (t.is_scenario || !observable(t, ctx)) return;
        if (t.month < prep || t.month > last) return;
        if (noTransit && t.flags.NO_APPROVAL && t.category.code === "TRANSIT") {
          if (t.month >= first) {
            notT.count += 1;
            notT.amount += t.amount;
            notT.refs.push(t.approval_id);
          }
          return;
        }
        var c = {};
        Object.keys(t).forEach(function (k) {
          c[k] = t[k];
        });
        c.card_id = simId;
        c.pay_type = rule.type;
        sim.push(c);
      });
      sim.sort(byDtime);

      var monthly = [];
      var benefitSum = amt(), milesSum = 0, recSum = 0, metMonths = 0;
      // 업종별 혜택 (12-08 보완): 혜택 영역(benefit)의 category로 묶음. 마일은 items.mileage로 따로
      var catSum = {}, catOrder = [];
      var benefitCat = {};
      (rule.benefits || []).forEach(function (bn) {
        if (bn.benefit_type !== "mileage") benefitCat[bn.id] = bn.category || "ALL";
      });
      var lounge = rule.lounge || null;
      var unmodeled = (rule.unmodeled || []).slice();
      months.forEach(function (m) {
        var prev = perfCore(rule, simId, sim, addMonths(m, -1), ctx).recognized;
        var core = benefitCore(rule, simId, sim, m, prev, ctx, used);
        var cur = perfCore(rule, simId, sim, m, ctx);
        recSum += amtTotal(cur.recognized);
        var nonMile = amtSub(core.total, core.mile_amt);
        benefitSum = amtAdd(benefitSum, nonMile);
        milesSum += core.miles;
        if (lounge && amtTotal(prev) >= (lounge.min_prev_month || 0)) metMonths += 1;
        core.unmodeled.forEach(function (u) {
          if (unmodeled.indexOf(u) < 0) unmodeled.push(u);
        });
        var hits = [];
        Object.keys(core.by_benefit).forEach(function (k) {
          if (core.by_benefit[k].cap_hit) hits.push(k);
          var cat = benefitCat[k];
          if (!cat) return;
          if (!catSum[cat]) {
            catSum[cat] = amt();
            catOrder.push(cat);
          }
          catSum[cat] = amtAdd(catSum[cat], core.by_benefit[k].amount);
        });
        Object.keys(core.by_group).forEach(function (k) {
          if (core.by_group[k].cap_hit) hits.push(k);
        });
        if (core.card_hit) hits.push("CARD");
        monthly.push({
          month: m, tier_id: core.tier_id, tier_certainty: core.tier_certainty,
          prev_month_recognized: prev, recognized: cur.recognized,
          benefit: nonMile, miles: core.miles, mileage: core.mile_amt,
          pending: core.pending, cap_hits: hits
        });
      });

      var factor = 12 / months.length;
      var items = {};
      items.monthly_benefit = { confirmed: Math.floor(benefitSum.confirmed * factor + 1e-9), assumed: Math.floor(benefitSum.assumed * factor + 1e-9) };
      var byCategory = catOrder.map(function (cat) {
        return { category: cat, amount: { confirmed: Math.floor(catSum[cat].confirmed * factor + 1e-9), assumed: Math.floor(catSum[cat].assumed * factor + 1e-9) } };
      }).filter(function (x) {
        return amtTotal(x.amount) > 0;
      }).sort(function (x, y) {
        return amtTotal(y.amount) - amtTotal(x.amount) || (x.category < y.category ? -1 : 1);
      });
      var mileValue = 0;
      if (milesSum || (rule.benefits || []).some(function (b) { return b.benefit_type === "mileage"; })) mileValue = used.add(ctx, "mile_value_krw") || 0;
      items.mileage = amt(0, Math.floor(milesSum * factor * mileValue + 1e-9));
      items.mileage_miles = Math.floor(milesSum * factor + 1e-9); // 1년 환산 마일 (12-17 추천 근거 "1년 ○마일 × 1마일 ○원")
      // 바우처 (별도 모듈: annual_benefits)
      var voucher = 0;
      (rule.annual_benefits || []).forEach(function (ab) {
        if (ab.type !== "voucher") {
          if (unmodeled.indexOf(ab.id) < 0) unmodeled.push(ab.id);
          return;
        }
        var include = used.add(ctx, ab.include_key);
        if (include === false || include === "N") return;
        var yearV = ab.condition && ab.condition.year_key ? used.add(ctx, ab.condition.year_key) : 1;
        if (yearV !== 1) {
          if (unmodeled.indexOf(ab.id) < 0) unmodeled.push(ab.id);
          return;
        }
        var min = (ab.condition && ab.condition.cumulative_min) || 0;
        if (recSum >= min) voucher += used.add(ctx, ab.value_key) || 0;
      });
      items.voucher = amt(0, voucher);
      var brand = pickBrand(rule, ctx, used);
      var loungeV = 0;
      if (lounge && (!lounge.brands || lounge.brands.indexOf(brand) >= 0)) {
        var visits = used.add(ctx, "lounge_visits_per_year") || 0;
        var per = used.add(ctx, "lounge_value_krw_per_visit") || 0;
        loungeV = Math.floor(Math.min(visits, lounge.visits_per_year || 0) * per * (metMonths / months.length) + 1e-9);
      }
      items.lounge = amt(0, loungeV);
      var fee = annualFee(rule, brand);
      items.annual_fee = -fee;
      // 다음 달 예상 혜택 (12-08 회의, step5_plan E2): 최근 N개월 월 혜택(마일 환산 포함) 평균.
      // 이 카드로 계속 결제한다고 가정한 값이라 전부 assumed. 연회비·바우처·라운지(연 단위)는 넣지 않는다.
      var nAvg = used.add(ctx, "next_month_avg_months") || months.length;
      var recent = monthly.slice(-Math.min(nAvg, monthly.length));
      var recentSum = recent.reduce(function (a, m) {
        return a + amtTotal(m.benefit) + amtTotal(m.mileage);
      }, 0);
      var nextMonth = {
        month: addMonths(ctx.asof ? monthOf(ctx.asof) : last, 1),
        amount: amt(0, recent.length ? Math.floor(recentSum / recent.length + 1e-9) : 0),
        basis_months: recent.map(function (m) {
          return m.month;
        }),
        method: "avg_recent_months"
      };
      var gross = amtAdd(amtAdd(items.monthly_benefit, items.mileage), amtAdd(items.voucher, items.lounge));
      var net = { confirmed: gross.confirmed - fee, assumed: gross.assumed };
      var ratio = amtTotal(gross) > 0 ? gross.assumed / amtTotal(gross) : 0;
      var hi = used.add(ctx, "high_assumption_ratio");
      var b = [
        basis("ANNUAL_ITEM", amtTotal(items.monthly_benefit), items.monthly_benefit.assumed ? "assumed" : "confirmed", { item: "monthly_benefit", value: amtTotal(items.monthly_benefit), months: months.length }),
        basis("ANNUAL_ITEM", items.mileage.assumed, "assumed", { item: "mileage", value: items.mileage.assumed, miles: milesSum, mile_value_krw: mileValue }),
        basis("ANNUAL_ITEM", voucher, "assumed", { item: "voucher", value: voucher }),
        basis("ANNUAL_ITEM", loungeV, "assumed", { item: "lounge", value: loungeV }),
        basis("ANNUAL_ITEM", -fee, "confirmed", { item: "annual_fee", value: -fee, brand: brand })
      ];
      if (notT.count) b.push(basis("NOT_TRANSFERRED", notT.amount, "confirmed", { reason_code: "NO_TRANSIT_FUNCTION", count: notT.count }, notT.refs));
      used.list.forEach(function (u) {
        b.push(basis("ASSUMPTION_USED", u.value, "assumed", { key: u.key, value: u.value, source: u.source }));
      });
      return {
        ok: true, feature: "simulation",
        product_code: productCode, name: rule.name || null, type: rule.type,
        period: { from: first, to: last, prep_month: prep },
        brand_used: brand,
        annual_net: net,
        items: items,
        by_category: byCategory,
        next_month: nextMonth,
        assumption_ratio: Math.round(ratio * 100) / 100,
        high_assumption: ratio >= hi,
        monthly: monthly,
        not_transferred: { count: notT.count, amount: notT.amount, reason_code: notT.count ? "NO_TRANSIT_FUNCTION" : null },
        service_start: rule.service_start || null,
        unmodeled: unmodeled,
        assumptions_used: used.list,
        basis: b,
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { product_code: productCode, message: String(e && e.message) });
    }
  }

  function recommendCards(customer, ctx) {
    try {
      ctx = withInputs(ctx, customer.profile && customer.profile.inputs);
      var txns = normalize(customer, ctx).txns;
      var n = aval(ctx, "simulation_basis_months") || 6;
      var to = addMonths(monthOf(ctx.asof), -1);
      var months = [];
      for (var i = n - 1; i >= 0; i--) months.push(addMonths(to, -i));
      var pool = aval(ctx, "recommend_pool") || [];
      // 발급 대상 (12-17, iM 대표님 카드 = 개인사업자): rule.eligibility.profile_flag가 고객 profile에서 참이 아니면 후보에서 뺀다
      var prof = customer.profile || {};
      var notEligible = [];
      pool = pool.filter(function (code) {
        var rl = ruleOf(ctx, code);
        var el = rl && rl.eligibility;
        if (el && el.profile_flag && !prof[el.profile_flag]) {
          notEligible.push({ product_code: code, reason_code: "NOT_ELIGIBLE", params: { profile_flag: el.profile_flag } });
          return false;
        }
        return true;
      });
      var ranking = pool.map(function (code) {
        var r = simulateCard(code, txns, months, ctx);
        if (!r.ok) return { product_code: code, rank: null, ok: false, error_code: r.error_code, params: r.params };
        r.rank = null;
        return r;
      });
      var okList = ranking.filter(function (r) {
        return r.ok;
      }).sort(function (a, b) {
        var d = amtTotal(b.annual_net) - amtTotal(a.annual_net);
        return d !== 0 ? d : b.annual_net.confirmed - a.annual_net.confirmed;
      });
      // held(12-12, N6): 고객이 이미 가진 카드인지 (연말정산 "앞으로 이렇게 쓰면"에서 새 카드 발급이 필요한지 구분)
      var heldCodes = (customer.cards || []).map(function (c) {
        return c.product_code;
      });
      okList.forEach(function (r, idx) {
        r.rank = idx + 1;
        r.held = heldCodes.indexOf(r.product_code) >= 0;
      });
      var failed = ranking.filter(function (r) {
        return !r.ok;
      });
      // 유형별 맞춤 추천 (12-08 회의, step5_plan E1): 묶음 기준은 assumptions.recommend_groups. 순서는 ranking과 같다.
      var groupDefs = aval(ctx, "recommend_groups") || [];
      var groups = groupDefs.map(function (g) {
        var codes = okList.filter(function (r) {
          return (g.types || []).indexOf(r.type) >= 0;
        }).map(function (r) {
          return r.product_code;
        });
        return { group_id: g.id, product_codes: codes, best: codes.length ? codes[0] : null };
      });
      // 추천 근거 (12-17 피그마 V3-3): 유형별 1위마다 2위와 차이·계산에 넣은 조건·조건을 빼면 유리한 카드
      groups.forEach(function (g) {
        g.explain = explainGroup(g, okList, customer, ctx, txns, months);
      });
      return {
        ok: true, feature: "recommend", persona_id: customer.persona_id,
        period: { from: months[0], to: to, prep_month: addMonths(months[0], -1) },
        ranking: okList.concat(failed),
        groups: groups,
        excluded_products: failed.map(function (r) {
          return { product_code: r.product_code, error_code: r.error_code };
        }),
        not_eligible: notEligible,
        basis: [],
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  function netOf(r) {
    return r && r.ok ? amtTotal(r.annual_net) : null;
  }
  // 조건 하나를 뺀 ctx (가정값 off를 고객 입력보다 앞에 둠)
  function ctxWithout(ctx, cond) {
    var inp = {};
    Object.keys(ctx.inputs || {}).forEach(function (k) {
      inp[k] = ctx.inputs[k];
    });
    Object.keys(cond.off || {}).forEach(function (k) {
      inp[k] = cond.off[k];
    });
    return withInputs(ctx, inp);
  }
  function explainGroup(g, okList, customer, ctx, txns, months) {
    var list = okList.filter(function (r) {
      return g.product_codes.indexOf(r.product_code) >= 0;
    });
    if (!list.length) return null;
    var best = list[0], second = list[1] || null;
    var bestNet = netOf(best);
    var conds = aval(ctx, "recommend_explain_conditions") || [];
    var conditions = [], without = null, named = 0;
    conds.forEach(function (cond) {
      var cx = ctxWithout(ctx, cond);
      var off = simulateCard(best.product_code, normalize(customer, cx).txns, months, cx);
      if (!off.ok) return;
      var part = bestNet - netOf(off);
      if (part <= 0) return;
      named += part;
      conditions.push({ code: cond.id, amount: part, params: {} });
      if (without) return;
      // 같은 유형 카드를 모두 조건 없이 다시 계산해 1위가 바뀌는지
      var tx = normalize(customer, cx).txns;
      var top = null;
      list.forEach(function (r) {
        var x = r === best ? off : simulateCard(r.product_code, tx, months, cx);
        if (x.ok && (!top || netOf(x) > netOf(top))) top = x;
      });
      if (top && top.product_code !== best.product_code) {
        without = { code: cond.id, best_net: netOf(off), winner: top.product_code, winner_net: netOf(top), margin: netOf(top) - netOf(off) };
      }
    });
    if (best.items.mileage && best.items.mileage.assumed > 0) {
      conditions.unshift({ code: "REC_MILEAGE", amount: best.items.mileage.assumed, params: { miles: best.items.mileage_miles, mile_value_krw: aval(ctx, "mile_value_krw") } });
      named += best.items.mileage.assumed;
    }
    // 나머지 가정분: 업종 추정(AI 결과가 있을 때) 또는 업종 모르는 결제를 실적에 넣음
    var rest = best.annual_net.assumed - named - (best.items.lounge ? best.items.lounge.assumed : 0);
    if (rest > 0) conditions.push({ code: "REC_ASSUMED_OTHER", amount: rest, params: { ai_used: !!(ctx.ai && ctx.ai.merchant_category) } });
    return {
      best: best.product_code, best_net: bestNet,
      runner_up: second ? { product_code: second.product_code, net: netOf(second), diff: bestNet - netOf(second) } : null,
      conditions: conditions,
      without: without,
      close_call: second ? closeCall(best, second, ctx) : null
    };
  }

  // 차이가 작은 1·2위 (12-17, 멘토 "카드별 혜택 차이가 크지 않은데 왜 이 카드?"):
  // 순위는 연간 예상 순혜택 그대로 두고, 차이가 recommend_close_margin 안이면 함께 볼 기준을 돌려준다.
  // 기준: 확정분(가정 없이도 받는 금액), 연회비, 첫 혜택 구간의 전월 실적 조건. 각 기준이 어느 카드 편인지(favors).
  function closeCall(best, second, ctx) {
    var m = aval(ctx, "recommend_close_margin") || {};
    var bestNet = netOf(best), diff = bestNet - netOf(second);
    var lim = Math.max(m.krw || 0, Math.floor(Math.max(0, bestNet) * (m.ratio || 0)));
    if (diff > lim) return null;
    function req(r) {
      var rule = ruleOf(ctx, r.product_code);
      var t = rule ? firstRequirement(rule) : null;
      return t ? t.min_prev_month : 0;
    }
    function fav(a, b, higherBetter) {
      if (a === b) return "same";
      return (higherBetter ? a > b : a < b) ? "best" : "runner_up";
    }
    var fb = -(best.items.annual_fee || 0), fs = -(second.items.annual_fee || 0);
    var factors = [
      { code: "CLOSE_CONFIRMED", best: best.annual_net.confirmed, runner_up: second.annual_net.confirmed, favors: fav(best.annual_net.confirmed, second.annual_net.confirmed, true) },
      { code: "CLOSE_ANNUAL_FEE", best: fb, runner_up: fs, favors: fav(fb, fs, false) },
      { code: "CLOSE_REQUIREMENT", best: req(best), runner_up: req(second), favors: fav(req(best), req(second), false) }
    ];
    var nb = factors.filter(function (f) { return f.favors === "best"; }).length;
    var nr = factors.filter(function (f) { return f.favors === "runner_up"; }).length;
    return { margin: lim, diff: diff, factors: factors, leans: nb > nr ? "best" : nr > nb ? "runner_up" : "even" };
  }

  function notImpl(name) {
    return function () {
      throw new Error("NOT_IMPLEMENTED: " + name);
    };
  }

  // ====================================================================
  // 내보내기
  // ====================================================================
  // ====================================================================
  // 7) frequentMerchants — 결제 전 비교 입력의 가맹점 추천 칩 (12-08 보완)
  //    기준일까지 관측된 승인 거래를 가맹점별로 세어 건수 → 금액 → 이름 순. 제외 업종·개수는 assumptions.
  // ====================================================================
  function frequentMerchants(customer, ctx) {
    try {
      ctx = withInputs(ctx, customer.profile && customer.profile.inputs);
      var exclude = aval(ctx, "checkout_suggest_exclude_categories") || [];
      var limit = aval(ctx, "checkout_suggest_count") || 0;
      var by = {}, order = [];
      normalize(customer, ctx).txns.forEach(function (t) {
        if (t.is_scenario || !observable(t, ctx) || !t.merchant_name || t.amount <= 0) return;
        if (exclude.indexOf(t.category.code) >= 0) return;
        if (!by[t.merchant_name]) {
          by[t.merchant_name] = { merchant_name: t.merchant_name, category: t.category.code, count: 0, amount: 0, last_amount: 0, last_dtime: "" };
          order.push(t.merchant_name);
        }
        var m = by[t.merchant_name];
        m.count += 1;
        m.amount += t.amount;
        if (t.dtime >= m.last_dtime) {
          m.last_dtime = t.dtime;
          m.last_amount = t.amount;
        }
      });
      var list = order.map(function (k) {
        return by[k];
      }).sort(function (x, y) {
        return y.count - x.count || y.amount - x.amount || (x.merchant_name < y.merchant_name ? -1 : 1);
      }).slice(0, limit);
      return { ok: true, feature: "frequent_merchants", persona_id: customer.persona_id, merchants: list, warnings: schemaWarnings(ctx) };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  // ====================================================================
  // 8) summarizeSpending — 소비 분석 (12-12 6단계 N8, D8). 카드 규칙과 별개.
  //    기준월을 뺀 최근 spending_basis_months개월(완료된 달) 관측 결제를 업종(categories.js 코드)별로 묶는다.
  //    분류 못 한 결제(UNCLASSIFIED)는 순위에 넣지 않고 따로. 상위 spending_top_n개 밖은 others 한 묶음.
  //    비중(share_pct)은 정수 %, 최대 나머지 방식으로 합계 100. 이번 달(기준일까지) 합계는 홈 요약 카드용.
  // ====================================================================
  function sharePcts(amounts, total) {
    if (!(total > 0)) return amounts.map(function () { return 0; });
    var raw = amounts.map(function (a) { return (a * 100) / total; });
    var out = raw.map(function (r) { return Math.floor(r + 1e-9); });
    var left = 100 - out.reduce(function (a, b) { return a + b; }, 0);
    var order = raw.map(function (r, i) { return { i: i, f: r - Math.floor(r + 1e-9) }; }).sort(function (x, y) {
      return y.f - x.f || x.i - y.i;
    });
    for (var k = 0; k < order.length && left > 0; k++, left--) out[order[k].i] += 1;
    return out;
  }

  function summarizeSpending(customer, ctx) {
    try {
      ctx = withInputs(ctx, customer.profile && customer.profile.inputs);
      var used = new Used();
      var n = used.add(ctx, "spending_basis_months") || 6;
      var topN = used.add(ctx, "spending_top_n") || 4;
      var cur = monthOf(ctx.asof);
      var to = addMonths(cur, -1);
      var win = [];
      for (var i = n - 1; i >= 0; i--) win.push(addMonths(to, -i));
      var all = normalize(customer, ctx).txns;
      var txns = all.filter(function (t) {
        return !t.is_scenario && observable(t, ctx) && t.amount > 0;
      });
      var cancelled = { count: 0, amount: 0 };
      all.forEach(function (t) {
        if (t.is_scenario || !observable(t, ctx) || t.status !== "cancelled") return;
        if (win.indexOf(t.month) < 0) return;
        cancelled.count += 1;
        cancelled.amount += t.original_amt || 0;
      });
      // 데이터가 시작된 달부터만 센다 (가입 전 달을 0원으로 평균에 넣지 않음)
      var first = null;
      txns.forEach(function (t) {
        if (win.indexOf(t.month) >= 0 && (first === null || t.month < first)) first = t.month;
      });
      var months = first === null ? [] : win.filter(function (m) { return m >= first; });
      var monthly = {}, by = {}, order = [];
      months.forEach(function (m) { monthly[m] = { month: m, amount: 0, count: 0 }; });
      var total = 0, count = 0, unc = { count: 0, amount: 0, refs: [] };
      var thisMonth = { month: cur, amount: 0, count: 0, asof_date: String(ctx.asof).slice(0, 10) };
      txns.forEach(function (t) {
        if (t.month === cur) {
          thisMonth.amount += t.amount;
          thisMonth.count += 1;
          return;
        }
        if (!monthly[t.month]) return;
        monthly[t.month].amount += t.amount;
        monthly[t.month].count += 1;
        total += t.amount;
        count += 1;
        var code = t.category.code;
        if (code === "UNCLASSIFIED" || t.category.certainty === "unknown") {
          unc.count += 1;
          unc.amount += t.amount;
          unc.refs.push(t.approval_id);
          return;
        }
        if (!by[code]) {
          by[code] = { category: code, amount: 0, count: 0 };
          order.push(code);
        }
        by[code].amount += t.amount;
        by[code].count += 1;
      });
      var nm = months.length;
      function avg(a) { return nm ? Math.floor(a / nm + 1e-9) : 0; }
      var cats = order.map(function (k) { return by[k]; }).sort(function (x, y) {
        return y.amount - x.amount || (x.category < y.category ? -1 : 1);
      });
      var top = cats.slice(0, topN), rest = cats.slice(topN);
      var others = { category_count: rest.length, amount: 0, count: 0 };
      rest.forEach(function (c) {
        others.amount += c.amount;
        others.count += c.count;
      });
      // 비중: 상위 업종 + 그 밖 + 분류 못 함 = 100
      var parts = top.map(function (c) { return c.amount; }).concat([others.amount, unc.amount]);
      var pcts = sharePcts(parts, total);
      var byCategory = cats.map(function (c, idx) {
        return { category: c.category, rank: idx + 1, amount: c.amount, count: c.count, monthly_avg: avg(c.amount), share_pct: idx < topN ? pcts[idx] : null };
      });
      others.monthly_avg = avg(others.amount);
      others.share_pct = pcts[top.length];
      var unclassified = { count: unc.count, amount: unc.amount, monthly_avg: avg(unc.amount), share_pct: pcts[top.length + 1], certainty: "unknown" };
      // 12-16 UI팀 (08): 화면에 '분류 못 한 결제'를 따로 두지 않고 기타에 합친 줄 (비중은 상위 업종 + 합친 기타 = 100으로 다시 나눔)
      var pm = sharePcts(top.map(function (c) { return c.amount; }).concat([others.amount + unc.amount]), total);
      var others_merged = { amount: others.amount + unc.amount, count: others.count + unc.count, monthly_avg: avg(others.amount + unc.amount), share_pct: pm[top.length], top_share_pcts: pm.slice(0, top.length) };
      var b = [
        basis("SPEND_PERIOD", nm, "confirmed", { from: months[0] || null, to: months[nm - 1] || null, months: nm }),
        basis("SPEND_TOTAL", total, "confirmed", { count: count, monthly_avg: avg(total) })
      ];
      if (unc.count) b.push(basis("SPEND_UNCLASSIFIED", unc.amount, "unknown", { count: unc.count }, unc.refs));
      if (cancelled.count) b.push(basis("SPEND_CANCELLED", cancelled.amount, "confirmed", { count: cancelled.count }));
      used.list.forEach(function (u) {
        b.push(basis("ASSUMPTION_USED", u.value, "assumed", { key: u.key, value: u.value, source: u.source }));
      });
      return {
        ok: true, feature: "spending", persona_id: customer.persona_id, asof: ctx.asof,
        period: { from: months[0] || null, to: months[nm - 1] || null, months: nm },
        others_merged: others_merged,
        total: total, count: count, monthly_avg: avg(total),
        monthly: months.map(function (m) { return monthly[m]; }),
        by_category: byCategory,
        top: byCategory.slice(0, topN),
        others: others,
        unclassified: unclassified,
        cancelled: { count: cancelled.count, amount: cancelled.amount },
        this_month: thisMonth,
        assumptions_used: used.list,
        basis: b,
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  // ====================================================================
  // 9) calcFillBenefit — 실적 화면 "채우면 받는 혜택" (12-12 6단계 N10, B15)
  //    이번 달 인정 실적이 다음 구간 기준을 채우면 다음 달 구간이 바뀐다.
  //    다음 달 소비 = 기준월 직전 next_month_avg_months개월 이 카드 거래를 그대로 다시 쓴 월평균(전부 assumed).
  //    if_met: 다음 구간 기준만큼 채웠을 때 / if_trend: 월말 예상 인정 실적(지금 추세) 그대로일 때 / delta = 차이.
  // ====================================================================
  function calcFillBenefit(card, txns, month, ctx) {
    try {
      var rule = ruleOf(ctx, card.product_code);
      if (!rule) return err("NO_RULE_FOR_PRODUCT", { card_id: card.card_id, product_code: card.product_code });
      var used = new Used();
      var core = perfCore(rule, card.card_id, txns, month, ctx);
      var recNow = amtTotal(core.recognized);
      var next = null;
      tiersAsc(rule).forEach(function (tr) {
        if (!next && tr.min_prev_month > recNow) next = tr;
      });
      if (!next) {
        return { ok: true, feature: "fill_benefit", card_id: card.card_id, product_code: card.product_code, month: month, state: "no_next_tier", target_tier_id: null, basis: [], assumptions_used: [], warnings: schemaWarnings(ctx) };
      }
      var trend = ctx.asof && month === monthOf(ctx.asof) ? forecastFromCore(core, rule, card, txns, month, ctx).month_end_recognized : recNow;
      var nAvg = used.add(ctx, "next_month_avg_months") || 3;
      var months = [];
      for (var i = nAvg; i >= 1; i--) months.push(addMonths(month, -i));
      function replay(prevTotal) {
        var s = 0;
        months.forEach(function (m) {
          var c = benefitCore(rule, card.card_id, txns, m, amt(0, prevTotal), ctx, used);
          s += amtTotal(c.total);
        });
        return months.length ? Math.floor(s / months.length + 1e-9) : 0;
      }
      var ifMet = replay(next.min_prev_month);
      var ifTrend = replay(trend);
      var trendTier = tierFor(rule, amt(0, trend)).tier;
      var state = trend >= next.min_prev_month ? "on_track" : "fill_needed";
      var b = [
        basis("FILL_TARGET", next.min_prev_month, "confirmed", { tier_id: next.id, shortfall: Math.max(0, next.min_prev_month - recNow) }),
        basis("FILL_TREND", trend, "assumed", { tier_id: trendTier ? trendTier.id : null }),
        basis("FILL_NEXT_MONTH", ifMet - ifTrend, "assumed", { method: "avg_recent_months", months: months.length, if_met: ifMet, if_trend: ifTrend })
      ];
      used.list.forEach(function (u) {
        b.push(basis("ASSUMPTION_USED", u.value, "assumed", { key: u.key, value: u.value, source: u.source }));
      });
      return {
        ok: true, feature: "fill_benefit", card_id: card.card_id, product_code: card.product_code, month: month,
        state: state,
        target_tier_id: next.id, target: next.min_prev_month,
        recognized: recNow, shortfall: Math.max(0, next.min_prev_month - recNow),
        trend_recognized: trend, trend_tier_id: trendTier ? trendTier.id : null,
        next_month: addMonths(month, 1),
        if_met: amt(0, ifMet), if_trend: amt(0, ifTrend), delta: amt(0, Math.max(0, ifMet - ifTrend)),
        basis_months: months, method: "avg_recent_months",
        assumptions_used: used.list,
        basis: b,
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { card_id: card && card.card_id, message: String(e && e.message) });
    }
  }

  // ====================================================================
  // 10) homeNotices — 홈 배너 개인화·알림 3종 (6단계 N7·N9, 12-12)
  //     이미 있는 계산(calcYearEndTax·calcPerformance·recommendCards)의 결과를 상태 코드로 모은다. 문장은 copy.js.
  //     알림: TAX_THRESHOLD_PASSED(공제 기준금액 넘음) / PERF_MET(카드 실적 다 채움) / TAX_LIMIT_NEAR(기본 공제 한도 거의 참)
  // ====================================================================
  function homeNotices(customer, ctx) {
    try {
      var used = new Used();
      var alerts = [];
      var taxBanner = null;
      var tax = calcYearEndTax(customer, ctx);
      if (tax && tax.ok) {
        var st = tax.stage;
        var limit = tax.limits.base_limit;
        var base = tax.deduction.base;
        var ratio = used.add(ctx, "tax_limit_near_ratio");
        var near = !tax.limits.base_hit && limit > 0 && typeof ratio === "number" && base >= limit * ratio;
        var code = near ? "limit_near" : st.code;
        taxBanner = { code: code, year: tax.year, threshold: tax.threshold, to_threshold: st.to_threshold, over_threshold: st.over_threshold, base_limit_left: st.base_limit_left, base_limit: limit, forecast_date: st.forecast ? st.forecast.date : null };
        if (st.reached_date) alerts.push({ code: "TAX_THRESHOLD_PASSED", target: "tax", date: st.reached_date, certainty: "confirmed", params: { threshold: tax.threshold, over: st.over_threshold } });
        if (near) alerts.push({ code: "TAX_LIMIT_NEAR", target: "tax", date: null, certainty: "confirmed", params: { limit: limit, left: st.base_limit_left, ratio: ratio } });
      }
      var month = monthOf(ctx.asof);
      var txns = null;
      (customer.cards || []).forEach(function (card) {
        if (!card.product_code || !ruleOf(ctx, card.product_code)) return;
        if (!txns) txns = normalize(customer, ctx).txns;
        var p = calcPerformance(card, txns, month, ctx);
        if (p && p.ok && p.state === "met") {
          alerts.push({ code: "PERF_MET", target: "my", card_id: card.card_id, product_code: card.product_code, date: null, certainty: p.recognized.assumed ? "assumed" : "confirmed", params: { target: p.tier.current_min, recognized: amtTotal(p.recognized), month: month } });
        }
      });
      // 홈 추천 배너 (B10): 아직 없는 iM 카드 중 연간 예상 순혜택이 가장 큰 카드
      //   12-12 형석 결정: 가정 비중(assumption_ratio)이 home_banner_assumption_max 이상인 카드는 배너에서 뺀다. 상품 화면 추천에는 그대로 남음
      var recBanner = null;
      var rec = recommendCards(customer, ctx);
      if (rec && rec.ok) {
        var maxA = used.add(ctx, "home_banner_assumption_max");
        var best = (rec.ranking || []).filter(function (r) {
          return r.ok !== false && !r.held && !(typeof maxA === "number" && r.assumption_ratio >= maxA) && amtTotal(r.annual_net) > 0;
        })[0];
        if (best) recBanner = { product_code: best.product_code, name: best.name || null, type: best.type, annual_net: best.annual_net, period: rec.period };
      }
      return {
        ok: true, feature: "home_notices", persona_id: customer.persona_id, asof: ctx.asof,
        tax_banner: taxBanner,
        rec_banner: recBanner,
        alerts: alerts,
        assumptions_used: used.list,
        basis: used.list.map(function (u) {
          return basis("ASSUMPTION_USED", u.value, "assumed", { key: u.key, value: u.value, source: u.source });
        }),
        warnings: schemaWarnings(ctx)
      };
    } catch (e) {
      return err("CALC_ERROR", { message: String(e && e.message) });
    }
  }

  var Engine = {
    schema_version: SCHEMA_VERSION,
    normalize: normalize,
    categorize: categorize,
    calcPerformance: calcPerformance,
    forecastMonthEnd: forecastMonthEnd,
    calcBenefit: calcBenefit,
    calcNetGain: calcNetGain,
    compareAtCheckout: compareAtCheckout,
    simulateCard: simulateCard,
    recommendCards: recommendCards,
    calcYearEndTax: calcYearEndTax,
    taxScenarios: taxScenarios,
    frequentMerchants: frequentMerchants,
    summarizeSpending: summarizeSpending,
    calcFillBenefit: calcFillBenefit,
    homeNotices: homeNotices,
    _internal: { weakest: weakest, addMonths: addMonths, normalizeScenario: normalizeScenario }
  };

  if (typeof module !== "undefined" && module.exports) module.exports = Engine;
  if (root) {
    root.Engine = Engine;
    root.ENGINE = Engine; // questions.md Q2
  }
})(typeof window !== "undefined" ? window : null);

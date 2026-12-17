/*
 * tests/cases.js — 테스트 정의 (브라우저 tests.html과 node tools/validate.js가 같이 쓴다)
 *
 * 탭(tab): formula(계산식) / rule(규칙 단위·세법) / integration(통합, expected_results.csv)
 * 규칙 단위 기대값은 모두 손 검산값이다. 엔진 결과에 맞춰 고치지 않는다.
 * 카드 규칙(rules/cards.js)에 없는 카드의 테스트는 자동으로 skip된다.
 *
 * 브라우저: window.TEST_CASES / Node: module.exports
 */
(function (root) {
  "use strict";

  var SUITE = [];
  function test(tab, section, id, title, fn) {
    SUITE.push({ tab: tab, section: section, id: id, title: title, fn: fn });
  }

  function Skip(reason) {
    this.reason = reason;
  }

  // ---------------------------------------------------------------- 공통 도구
  function clone(o) {
    return JSON.parse(JSON.stringify(o));
  }
  function sum(a) {
    return a ? (a.confirmed || 0) + (a.assumed || 0) : NaN;
  }
  function deepFreeze(o) {
    if (o && typeof o === "object" && !Object.isFrozen(o)) {
      Object.freeze(o);
      Object.keys(o).forEach(function (k) {
        deepFreeze(o[k]);
      });
    }
    return o;
  }
  function byId(list, key, val) {
    return (list || []).filter(function (x) {
      return x[key] === val;
    })[0];
  }

  var ASOF = "2026-12-15T23:59:59";

  function makeTool(env, results) {
    var t = {
      E: env.Engine,
      env: env,
      checks: results,
      eq: function (label, actual, expected) {
        var pass = JSON.stringify(actual) === JSON.stringify(expected);
        results.push({ label: label, actual: actual, expected: expected, pass: pass });
        return pass;
      },
      range: function (label, actual, lo, hi) {
        var pass = typeof actual === "number" && !isNaN(actual) && (lo === null || actual >= lo) && (hi === null || actual <= hi);
        results.push({ label: label, actual: actual, expected: (lo === null ? "" : "≥" + lo) + (hi === null ? "" : " ≤" + hi), pass: pass });
        return pass;
      },
      ok: function (label, cond, actual) {
        results.push({ label: label, actual: actual === undefined ? !!cond : actual, expected: true, pass: !!cond });
        return !!cond;
      },
      skip: function (reason) {
        throw new Skip(reason);
      },
      ctx: function (over) {
        var c = {
          rules: env.rules,
          ai: env.ai || null,
          asof: ASOF,
          planner_modified: false
        };
        if (over) Object.keys(over).forEach(function (k) { c[k] = over[k]; });
        return c;
      },
      withA: function (ctx, key, value) {
        var rules = {};
        Object.keys(ctx.rules).forEach(function (k) { rules[k] = ctx.rules[k]; });
        var a = clone(ctx.rules.assumptions);
        var item = byId(a.assumptions, "key", key);
        if (!item) throw new Error("가정값 없음: " + key);
        item.value = value;
        rules.assumptions = a;
        var c = {};
        Object.keys(ctx).forEach(function (k) { c[k] = ctx[k]; });
        c.rules = rules;
        return c;
      },
      needRule: function (product) {
        var cards = (env.rules.cards && env.rules.cards.cards) || [];
        if (!byId(cards, "product_code", product)) throw new Skip("rules/cards.js에 " + product + " 규칙이 아직 없음 (questions.md Q1)");
      },
      // 테스트용 고객 (interfaces.md 1-2 Customer 형식)
      card: function (id, product, type, extra) {
        var c = {
          card_id: id, org_code: "ORG_IM", card_name: product, product_code: product, issuer: "IM",
          type: type, member: "self", brand: "BC_DOMESTIC", issue_date: "2025-01-01",
          is_trans_payable: true, annual_fee: 0, merchant_consent: true
        };
        if (extra) Object.keys(extra).forEach(function (k) { c[k] = extra[k]; });
        return c;
      },
      cust: function (cards, approvals, profile, scenarios) {
        var types = {};
        cards.forEach(function (c) { types[c.card_id] = c.type; });
        var seq = 0;
        var aps = approvals.map(function (a) {
          seq += 1;
          var row = {
            approval_id: a[0] + "-T" + seq, card_id: a[0], approved_num: "T" + seq,
            approved_dtime: a[1], approved_amt: a[2], merchant_name: a[3] === undefined ? null : a[3],
            merchant_regno: null, status: "approved", pay_type: types[a[0]] || null,
            trans_dtime: null, modified_amt: null, install_cnt: null
          };
          var ex = a[4] || {};
          Object.keys(ex).forEach(function (k) { row[k] = ex[k]; });
          return row;
        });
        return {
          persona_id: "t", name: "테스트",
          profile: {
            annual_income: (profile && profile.annual_income) || 40000000,
            children: (profile && profile.children) || 0,
            inputs: (profile && profile.inputs) || { mile_value_krw: null, zenith_voucher_include: null, lounge_visits_per_year: null, lounge_value_krw_per_visit: null }
          },
          cards: cards, approvals: aps, bills: [], scenarios: scenarios || []
        };
      },
      txns: function (customer, ctx) {
        var r = env.Engine.normalize(customer, ctx);
        if (!r || !r.ok) throw new Error("normalize 실패");
        return r.txns;
      },
      benefit: function (customer, cardId, month, ctx) {
        ctx = ctx || t.ctx();
        var card = byId(customer.cards, "card_id", cardId);
        return env.Engine.calcBenefit(card, t.txns(customer, ctx), month, ctx);
      },
      perf: function (customer, cardId, month, ctx) {
        ctx = ctx || t.ctx();
        var card = byId(customer.cards, "card_id", cardId);
        return env.Engine.calcPerformance(card, t.txns(customer, ctx), month, ctx);
      },
      ben: function (res, benefitId) {
        var b = byId(res && res.by_benefit, "benefit_id", benefitId);
        return b ? sum(b.amount) : NaN;
      }
    };
    return t;
  }

  // ======================================================================
  // 1. 계산식 (카드 규칙과 무관)
  // ======================================================================
  test("formula", "실질 이득", "T1", "기존 소비 이동: −1,800 + 9,000 − 0 = +7,200", function (t) {
    var r = t.E.calcNetGain({
      this_month_delta: { confirmed: -1800, assumed: 0 },
      next_month_delta: { confirmed: 0, assumed: 9000 },
      extra_spend: 0
    });
    t.eq("합계", sum(r), 7200);
    t.eq("확정/가정 분리", r, { confirmed: -1800, assumed: 9000 });
  });

  test("formula", "실질 이득", "T2", "실적용 추가 소비: 0 + 8,000 − 40,000 = −32,000", function (t) {
    var r = t.E.calcNetGain({
      this_month_delta: { confirmed: 0, assumed: 0 },
      next_month_delta: { confirmed: 0, assumed: 8000 },
      extra_spend: 40000
    });
    t.eq("합계", sum(r), -32000);
    t.eq("추가 소비는 확정분에서 차감", r, { confirmed: -40000, assumed: 8000 });
  });

  // ======================================================================
  // 2. 규칙 단위 — iM A 체크 (IM_A_CHECK)
  //    전월(11월) 한식당 35만 원 → T30. 채널 조건은 데이터로 알 수 없어 기본 정책상 assumed.
  // ======================================================================
  var NOV_T30_A = ["C1", "2026-11-10T12:00:00", 350000, "한식당 범어점"];

  test("rule", "A 체크", "A1", "통합 1일 1회: 같은 날 커피+올리브영 → 첫 건만, 스트리밍은 예외", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-03T10:00:00", 12000, "스타벅스 동성로점"],
      ["C1", "2026-12-03T15:00:00", 15000, "올리브영 동성로점"],
      ["C1", "2026-12-03T20:00:00", 13500, "넷플릭스"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("COFFEE 12,000×10%", t.ben(r, "COFFEE"), 1200);
    t.eq("BEAUTY 두 번째 건 → 0", t.ben(r, "BEAUTY"), 0);
    t.eq("STREAMING 13,500×10% (1일 1회 예외)", t.ben(r, "STREAMING"), 1350);
    t.eq("합계", sum(r.total), 2550);
    var tr = (r.txn_trace || []).filter(function (x) { return x.benefit_id === "BEAUTY"; })[0];
    t.eq("근거 코드", tr && tr.reason_code, "CAP_CARD_DAILY_COUNT");
  });

  test("rule", "A 체크", "A2", "건당 최소 2만 원: 쿠팡 19,000 → 0, 25,000 → 1,250", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-05T21:00:00", 19000, "쿠팡"],
      ["C1", "2026-12-06T21:00:00", 25000, "쿠팡"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("ONLINE", t.ben(r, "ONLINE"), 1250);
    var tr = (r.txn_trace || []).filter(function (x) { return x.base_amt === 19000; })[0];
    t.eq("19,000원 근거 코드", tr && tr.reason_code, "BENEFIT_MIN_TXN_FAIL");
  });

  test("rule", "A 체크", "A3", "영역 한도 2,000원: 커피 1,500 + 1,200(→500) + 1,100(→0)", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-01T09:00:00", 15000, "스타벅스 범어점"],
      ["C1", "2026-12-02T09:00:00", 12000, "스타벅스 범어점"],
      ["C1", "2026-12-04T09:00:00", 11000, "스타벅스 범어점"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("COFFEE", t.ben(r, "COFFEE"), 2000);
    var b = byId(r.by_benefit, "benefit_id", "COFFEE");
    t.eq("cap_hit", b && b.cap_hit, true);
  });

  test("rule", "A 체크", "A4", "카드 전체 한도 1만 원: 7개 영역 각 2,000원(합 14,000) → 10,000", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-01T12:00:00", 40000, "쿠팡"],
      ["C1", "2026-12-02T12:00:00", 40000, "배달의민족"],
      ["C1", "2026-12-03T12:00:00", 40000, "GS25 동성로점"],
      ["C1", "2026-12-04T12:00:00", 40000, "맥도날드 동성로점"],
      ["C1", "2026-12-05T12:00:00", 40000, "올리브영 동성로점"],
      ["C1", "2026-12-06T12:00:00", 20000, "스타벅스 동성로점"],
      ["C1", "2026-12-07T12:00:00", 20000, "넷플릭스"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("합계", sum(r.total), 10000);
    t.eq("카드 한도 도달", r.card_cap && r.card_cap.hit, true);
    t.eq("한도 도달 후 커피 → 0", t.ben(r, "COFFEE"), 0);
  });

  test("rule", "A 체크", "A5", "전월 인정 실적 25만(국세 10만 제외) → 구간 없음, 혜택 0", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      ["C1", "2026-11-10T12:00:00", 250000, "한식당 범어점"],
      ["C1", "2026-11-20T12:00:00", 100000, "국세 납부"],
      ["C1", "2026-12-01T09:00:00", 15000, "스타벅스 범어점"]
    ]);
    var p = t.perf(c, "C1", "2026-11");
    t.eq("11월 인정 실적", sum(p.recognized), 250000);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("구간", r.tier_id, null);
    t.eq("합계", sum(r.total), 0);
  });

  // ======================================================================
  // 규칙 단위 — iM K-패스 신용 (IM_KPASS_CREDIT)
  // ======================================================================
  var NOV_T30_K = ["C2", "2026-11-10T12:00:00", 320000, "한식당 범어점"];

  test("rule", "K-패스 신용", "K1", "후불교통: 실적 제외 + 할인 10% (확정)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      NOV_T30_K,
      ["C2", "2026-12-02T12:00:00", 100000, "한식당 범어점"],
      ["C2", "2026-12-05T00:00:00", 30000, "후불교통(지하철)", { status: "no_approval" }]
    ]);
    var p = t.perf(c, "C2", "2026-12");
    t.eq("12월 인정 실적", p.recognized, { confirmed: 100000, assumed: 0 });
    t.eq("12월 제외 실적", p.excluded && p.excluded.amount, 30000);
    var r = t.benefit(c, "C2", "2026-12");
    var b = byId(r.by_benefit, "benefit_id", "TRANSIT");
    t.eq("TRANSIT 30,000×10% 확정", b && b.amount, { confirmed: 3000, assumed: 0 });
  });

  test("rule", "K-패스 신용", "K2", "교통 할인 한도: 30만 구간 5,000 / 60만 구간 10,000", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var rows = [];
    for (var d = 1; d <= 8; d++) rows.push(["C2", "2026-12-0" + d + "T00:00:00", 10000, "후불교통(버스)", { status: "no_approval" }]);
    var c30 = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [NOV_T30_K].concat(rows));
    var c60 = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [["C2", "2026-11-10T12:00:00", 650000, "한식당 범어점"]].concat(rows));
    var r30 = t.benefit(c30, "C2", "2026-12");
    var r60 = t.benefit(c60, "C2", "2026-12");
    t.eq("T30 구간", r30.tier_id, "T30");
    t.eq("T30: 8,000 → 한도 5,000", t.ben(r30, "TRANSIT"), 5000);
    t.eq("T60 구간", r60.tier_id, "T60");
    t.eq("T60: 8,000 (한도 10,000 미도달)", t.ben(r60, "TRANSIT"), 8000);
  });

  test("rule", "K-패스 신용", "K3", "생활 그룹(LIFE) 한도 5,000: 배달 3,000 + 커피 2,000 + 올리브영(→0)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      NOV_T30_K,
      ["C2", "2026-12-02T19:00:00", 60000, "배달의민족"],
      ["C2", "2026-12-03T09:00:00", 40000, "스타벅스 범어점"],
      ["C2", "2026-12-04T18:00:00", 40000, "올리브영 범어점"]
    ]);
    var r = t.benefit(c, "C2", "2026-12");
    var g = byId(r.by_group, "group_id", "LIFE");
    t.eq("LIFE 합계", g && sum(g.amount), 5000);
    t.eq("LIFE cap_hit", g && g.cap_hit, true);
    t.eq("LIVING → 0", t.ben(r, "LIVING"), 0);
  });

  test("rule", "K-패스 신용", "K4", "통신: 무승인 매입이면 자동납부 가정(assumed), 일반 승인은 제외", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      NOV_T30_K,
      ["C2", "2026-12-05T00:00:00", 55000, "SKT", { status: "no_approval" }],
      ["C2", "2026-12-06T10:00:00", 55000, "SKT"]
    ]);
    var r = t.benefit(c, "C2", "2026-12");
    var b = byId(r.by_benefit, "benefit_id", "TELECOM");
    t.eq("TELECOM 55,000×5% (가정)", b && b.amount, { confirmed: 0, assumed: 2750 });
  });

  test("rule", "K-패스 신용", "K5", "할부: 유이자 가정이면 실적 가정분 인정, 무이자로 바꾸면 실적 제외", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C2", "2026-11-05T12:00:00", 200000, "한식당 범어점"],
      ["C2", "2026-11-12T21:00:00", 150000, "쿠팡", { install_cnt: 3 }],
      ["C2", "2026-12-05T00:00:00", 10000, "후불교통(지하철)", { status: "no_approval" }]
    ]);
    var ctx = t.ctx();
    var p = t.perf(c, "C2", "2026-11", ctx);
    t.eq("11월 인정 실적 (유이자 가정)", p.recognized, { confirmed: 200000, assumed: 150000 });
    var r = t.benefit(c, "C2", "2026-12", ctx);
    t.eq("가정분이 있어야 구간 도달 → 12월 혜택 전체 assumed", r.total, { confirmed: 0, assumed: 1000 });
    var ctxFree = t.withA(ctx, "installment_default", "free");
    var r2 = t.benefit(c, "C2", "2026-12", ctxFree);
    t.eq("무이자 가정 → 11월 20만, 구간 없음", r2.tier_id, null);
    t.eq("무이자 가정 → 혜택 0", sum(r2.total), 0);
  });

  // ======================================================================
  // 규칙 단위 — iM K-패스 체크 (IM_KPASS_CHECK)
  // ======================================================================
  test("rule", "K-패스 체크", "KC1", "전월 20만 구간: 배달 2% 600(가정), 후불교통 10% 1,500(확정)", function (t) {
    t.needRule("IM_KPASS_CHECK");
    var c = t.cust([t.card("C3", "IM_KPASS_CHECK", "check")], [
      ["C3", "2026-11-10T12:00:00", 210000, "한식당 범어점"],
      ["C3", "2026-12-02T19:00:00", 30000, "배달의민족"],
      ["C3", "2026-12-03T00:00:00", 15000, "후불교통(버스)", { status: "no_approval" }]
    ]);
    // 채널 추정을 끈 상태(전제: 채널 미상 → 가정)로 검사. 추정이 켜지면 배달의민족은 온라인(확정) — G11 참고
    var r = t.benefit(c, "C3", "2026-12", t.withA(t.ctx(), "channel_inference", { method: "none" }));
    t.eq("구간", r.tier_id, "T20");
    t.eq("DELIVERY", byId(r.by_benefit, "benefit_id", "DELIVERY").amount, { confirmed: 0, assumed: 600 });
    t.eq("TRANSIT", byId(r.by_benefit, "benefit_id", "TRANSIT").amount, { confirmed: 1500, assumed: 0 });
  });

  test("rule", "K-패스 체크", "KC2", "생활 그룹 한도 2,000: 배달 1,000 ×3 → 2,000", function (t) {
    t.needRule("IM_KPASS_CHECK");
    var c = t.cust([t.card("C3", "IM_KPASS_CHECK", "check")], [
      ["C3", "2026-11-10T12:00:00", 210000, "한식당 범어점"],
      ["C3", "2026-12-02T19:00:00", 50000, "배달의민족"],
      ["C3", "2026-12-03T19:00:00", 50000, "배달의민족"],
      ["C3", "2026-12-04T19:00:00", 50000, "배달의민족"]
    ]);
    var r = t.benefit(c, "C3", "2026-12");
    var g = byId(r.by_group, "group_id", "LIFE");
    t.eq("LIFE 합계", g && sum(g.amount), 2000);
    t.eq("LIFE cap_hit", g && g.cap_hit, true);
  });

  test("rule", "K-패스 체크", "KC3", "후불교통은 실적 제외: 한식당 19만 + 후불교통 5만 → 19만, 구간 없음", function (t) {
    t.needRule("IM_KPASS_CHECK");
    var c = t.cust([t.card("C3", "IM_KPASS_CHECK", "check")], [
      ["C3", "2026-11-10T12:00:00", 190000, "한식당 범어점"],
      ["C3", "2026-11-11T00:00:00", 50000, "후불교통(지하철)", { status: "no_approval" }],
      ["C3", "2026-12-03T00:00:00", 15000, "후불교통(버스)", { status: "no_approval" }]
    ]);
    var p = t.perf(c, "C3", "2026-11");
    t.eq("11월 인정 실적", sum(p.recognized), 190000);
    var r = t.benefit(c, "C3", "2026-12");
    t.eq("구간", r.tier_id, null);
    t.eq("혜택", sum(r.total), 0);
  });

  // ======================================================================
  // 규칙 단위 — 공통 처리 (카드와 무관한 파이프라인 단계)
  // ======================================================================
  test("rule", "공통", "G1", "전월 승인·당월 취소: 취소월(12월) 실적에서 차감 (cancel_month)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C2", "2026-11-05T12:00:00", 250000, "한식당 범어점"],
      ["C2", "2026-11-10T12:00:00", 100000, "한식당 범어점", { status: "cancelled", trans_dtime: "2026-12-02T10:00:00" }],
      ["C2", "2026-12-03T12:00:00", 150000, "한식당 범어점"]
    ]);
    t.eq("11월 인정 실적 (취소 전 금액 포함)", sum(t.perf(c, "C2", "2026-11").recognized), 350000);
    t.eq("12월 인정 실적 (15만 − 10만)", sum(t.perf(c, "C2", "2026-12").recognized), 50000);
  });

  test("rule", "공통", "G2", "정정: 10만 → 8만, 실적·할인 기준액 모두 8만", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      NOV_T30_K,
      ["C2", "2026-12-03T19:00:00", 100000, "배달의민족", { status: "modified", modified_amt: 80000, trans_dtime: "2026-12-05T10:00:00" }]
    ]);
    t.eq("12월 인정 실적", sum(t.perf(c, "C2", "2026-12").recognized), 80000);
    var r = t.benefit(c, "C2", "2026-12");
    t.eq("DELIVERY 80,000×5%", t.ben(r, "DELIVERY"), 4000);
  });

  test("rule", "공통", "G3", "미분류·가맹점명 미제공: 실적은 가정 인정, 할인은 판단 보류", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      NOV_T30_K,
      ["C2", "2026-12-03T12:00:00", 50000, "행복상회"],
      ["C2", "2026-12-04T12:00:00", 20000, null]
    ]);
    var p = t.perf(c, "C2", "2026-12");
    t.eq("12월 인정 실적", p.recognized, { confirmed: 0, assumed: 70000 });
    var r = t.benefit(c, "C2", "2026-12");
    t.eq("판단 보류", r.pending, { count: 2, amount: 70000 });
    t.eq("혜택", sum(r.total), 0);
  });

  test("rule", "공통", "G4", "간편결제 가맹점명(네이버페이) → 할인 제외, 실적은 인정", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-03T12:00:00", 30000, "네이버페이"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("혜택", sum(r.total), 0);
    var tr = (r.txn_trace || [])[0];
    t.eq("근거 코드", tr && tr.reason_code, "BENEFIT_EASY_PAY_EXCLUDED");
    t.eq("12월 인정 실적", sum(t.perf(c, "C1", "2026-12").recognized), 30000);
  });

  test("rule", "공통", "G5", "channel_unknown_policy = unknown → 채널 조건 거래는 판단 보류", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-03T10:00:00", 15000, "스타벅스 동성로점"]
    ]);
    // 채널 미상 정책을 보는 테스트라 채널 추정은 끈다 (추정이 켜지면 "스타벅스 동성로점"은 오프라인 확정 — G11)
    var noInf = t.withA(t.ctx(), "channel_inference", { method: "none" });
    var ctx = t.withA(noInf, "channel_unknown_policy", "unknown");
    var r = t.benefit(c, "C1", "2026-12", ctx);
    t.eq("혜택", sum(r.total), 0);
    t.eq("판단 보류", r.pending, { count: 1, amount: 15000 });
    var r2 = t.benefit(c, "C1", "2026-12", noInf);
    t.eq("기본 정책(assumed) → 가정분 1,500", r2.total, { confirmed: 0, assumed: 1500 });
  });

  test("rule", "공통", "G6", "원 단위 버림: 쿠팡 20,550×5% = 1,027.5 → 1,027", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-03T21:00:00", 20550, "쿠팡"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("ONLINE", t.ben(r, "ONLINE"), 1027);
  });

  test("rule", "공통", "G7", "규칙 없는 상품 → 그 카드만 NO_RULE_FOR_PRODUCT", function (t) {
    var c = t.cust([t.card("C9", "IM_NOT_EXIST", "check")], [["C9", "2026-12-03T10:00:00", 15000, "스타벅스"]]);
    var r = t.benefit(c, "C9", "2026-12");
    t.eq("ok", r.ok, false);
    t.eq("error_code", r.error_code, "NO_RULE_FOR_PRODUCT");
  });

  test("rule", "공통", "G8", "순수 함수: 입력(고객·규칙)을 바꾸지 않음", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-03T10:00:00", 15000, "스타벅스 동성로점"]
    ]);
    var ctx = t.ctx({ rules: deepFreeze(clone(t.env.rules)) });
    deepFreeze(c);
    var before = JSON.stringify(c);
    var r = t.benefit(c, "C1", "2026-12", ctx);
    t.eq("결과 정상", r.ok, true);
    t.eq("고객 객체 그대로", JSON.stringify(c) === before, true);
  });

  test("rule", "공통", "G9", "월말 예측 (일평균): 12/15 인정 15만 → 15만÷15×31 = 310,000", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C2", "2026-12-03T12:00:00", 150000, "한식당 범어점"],
      ["C2", "2026-12-04T00:00:00", 20000, "후불교통(버스)", { status: "no_approval" }]
    ]);
    var ctx = t.ctx({ ai: null });
    var f = t.E.forecastMonthEnd(c.cards[0], t.txns(c, ctx), ctx);
    t.eq("월말 예상 인정 실적", f.month_end_recognized, 310000);
    t.eq("방법", f.method, "daily_avg");
    t.eq("확실성", f.certainty, "assumed");
  });

  test("rule", "공통", "G9b", "월말 예상 부족액: forecast.shortfall = 다음 구간 목표 − 월말 예상 (0 이상, 12-16)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C2", "2026-12-03T12:00:00", 60000, "한식당 범어점"]
    ]);
    var ctx = t.ctx({ ai: null });
    var p = t.E.calcPerformance(c.cards[0], t.txns(c, ctx), "2026-12", ctx);
    var need = p.tier.next_min - p.forecast.month_end_recognized;
    t.ok("목표보다 월말 예상이 적음", need > 0, need);
    t.eq("부족액 = 목표 − 월말 예상", p.forecast.shortfall, need);
    t.ok("남은 금액(지금 기준)보다 작음", p.forecast.shortfall < p.tier.shortfall, [p.forecast.shortfall, p.tier.shortfall]);
  });

  test("rule", "공통", "G9c", "하루 필요 금액: forecast.daily_need = 부족액 ÷ 남은 일수, 100원 단위 올림 (피그마 C1, 12-16)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C2", "2026-12-03T12:00:00", 60000, "한식당 범어점"]
    ]);
    var ctx = t.ctx({ ai: null });
    var p = t.E.calcPerformance(c.cards[0], t.txns(c, ctx), "2026-12", ctx);
    t.eq("남은 일수 = 31 − 15", p.forecast.days_left, 16);
    t.eq("하루 필요 = ceil(부족액/16/100)×100", p.forecast.daily_need, Math.ceil(p.forecast.shortfall / 16 / 100) * 100);
    var full = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [["C2", "2026-12-03T12:00:00", 400000, "한식당 범어점"]]);
    var q = t.E.calcPerformance(full.cards[0], t.txns(full, ctx), "2026-12", ctx);
    t.eq("부족 없으면 0", q.forecast.daily_need, 0);
  });
  test("rule", "공통", "G9d", "옮길 결제 금액: forecast.shift_amount = 부족액을 1만 원 단위로 올림, after_shift = 월말 예상 + 옮길 금액 (UI팀 12-16 C3)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C2", "2026-12-03T12:00:00", 60000, "한식당 범어점"]
    ]);
    var ctx = t.ctx({ ai: null });
    var f = t.E.calcPerformance(c.cards[0], t.txns(c, ctx), "2026-12", ctx).forecast;
    t.eq("옮길 금액 = ceil(부족액/10000)×10000", f.shift_amount, Math.ceil(f.shortfall / 10000) * 10000);
    t.eq("옮기면 = 월말 예상 + 옮길 금액", f.after_shift, f.month_end_recognized + f.shift_amount);
    t.ok("옮기면 목표 이상", f.after_shift >= 300000);
    var full = t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], [["C2", "2026-12-03T12:00:00", 400000, "한식당 범어점"]]);
    var q = t.E.calcPerformance(full.cards[0], t.txns(full, ctx), "2026-12", ctx).forecast;
    t.eq("부족 없으면 0", q.shift_amount, 0);
    t.eq("부족 없으면 null", q.after_shift, null);
  });

  test("rule", "공통", "G10", "결제 전 비교: A 체크 배달 36,000을 K-패스(구간 없음)로 옮기면 당월 −1,800(가정)", function (t) {
    t.needRule("IM_A_CHECK");
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check"), t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      NOV_T30_A,
      ["C2", "2026-11-10T12:00:00", 100000, "한식당 범어점"]
    ]);
    var r = t.E.compareAtCheckout(c, { merchant_name: "배달의민족", amount: 36000, dtime: "2026-12-16T19:00:00", mode: "shift", baseline_card_id: "C1" }, t.withA(t.ctx(), "channel_inference", { method: "none" }));
    var o2 = byId(r.options, "card_id", "C2");
    var o1 = byId(r.options, "card_id", "C1");
    t.eq("K-패스 당월 변화", o2 && o2.this_month_delta, { confirmed: 0, assumed: -1800 });
    t.eq("추가 소비 0 (기존 소비 이동)", o2 && o2.extra_spend, 0);
    t.eq("기준 카드 당월 변화 0", o1 && sum(o1.this_month_delta), 0);
  });

  test("rule", "공통", "G11", "채널 추정(channel_inference, spec 1-2): 'GS25 동성로점' 오프라인 확정, '쿠팡' 온라인 확정, 지점명 없는 '스타벅스'는 추정 불가 → 가정", function (t) {
    t.needRule("IM_A_CHECK");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      NOV_T30_A,
      ["C1", "2026-12-03T10:00:00", 12000, "GS25 동성로점"],
      ["C1", "2026-12-04T21:00:00", 20000, "쿠팡"],
      ["C1", "2026-12-05T10:00:00", 15000, "스타벅스"]
    ]);
    var r = t.benefit(c, "C1", "2026-12");
    t.eq("편의점 12,000×5% = 600 (오프라인 확정)", byId(r.by_benefit, "benefit_id", "CVS").amount, { confirmed: 600, assumed: 0 });
    t.eq("온라인 20,000×5% = 1,000 (온라인 확정)", byId(r.by_benefit, "benefit_id", "ONLINE").amount, { confirmed: 1000, assumed: 0 });
    t.eq("커피 15,000×10% = 1,500 (채널 가정)", byId(r.by_benefit, "benefit_id", "COFFEE").amount, { confirmed: 0, assumed: 1500 });
  });

  // ======================================================================
  // 규칙 단위 — 세법 (TAX_RULES 2026, 손 검산)
  // ======================================================================
  function parkHand(t, extra, scenarios) {
    var cards = [t.card("CR", null, "credit", { issuer: "OTHER", org_code: "ORG_OTHER_A" }), t.card("CK", "IM_A_CHECK", "check")];
    var rows = [
      ["CR", "2026-06-10T12:00:00", 12350000, "한식당 범어점"],
      ["CR", "2026-06-11T12:00:00", 530000, "SKT"],
      ["CK", "2026-06-12T12:00:00", 215000, "김밥천국 범어점"],
      ["CK", "2026-06-13T00:00:00", 805000, "후불교통(지하철)", { status: "no_approval" }],
      ["CK", "2026-06-14T12:00:00", 150000, "누리전통시장 청과상회"]
    ].concat(extra || []);
    return t.cust(cards, rows, { annual_income: 48000000, children: 0 }, scenarios);
  }

  test("rule", "세법", "X1", "박연말 손 입력: 문턱 1,200만, 공제액 499,000", function (t) {
    var r = t.E.calcYearEndTax(parkHand(t), t.ctx());
    t.eq("문턱", r.threshold, 12000000);
    t.eq("신용 일반", r.usage && r.usage.credit, 12350000);
    t.eq("대중교통", r.usage && r.usage.transit, 805000);
    t.eq("전통시장", r.usage && r.usage.market, 150000);
    t.eq("제외", r.usage && r.usage.excluded, 530000);
    t.eq("공제액", r.deduction && r.deduction.total, 499000);
    t.eq("한도 미도달", r.limits && r.limits.base_hit, false);
  });

  test("rule", "세법", "X2", "시나리오 A(신용 60만) 589,000 / B(체크 60만) 679,000 / 차이 +90,000", function (t) {
    var sc = [
      { scenario_id: "A", approvals: [{ approval_id: "SA1", card_id: "CR", approved_num: "SA1", approved_dtime: "2026-12-20T12:00:00", approved_amt: 600000, merchant_name: "한식당 범어점", merchant_regno: null, status: "approved", pay_type: "credit", trans_dtime: null, modified_amt: null, install_cnt: null }] },
      { scenario_id: "B", approvals: [{ approval_id: "SB1", card_id: "CK", approved_num: "SB1", approved_dtime: "2026-12-20T12:00:00", approved_amt: 600000, merchant_name: "한식당 범어점", merchant_regno: null, status: "approved", pay_type: "check", trans_dtime: null, modified_amt: null, install_cnt: null }] }
    ];
    var r = t.E.taxScenarios(parkHand(t, [], sc), t.ctx());
    var a = byId(r.scenarios, "scenario_id", "A");
    var b = byId(r.scenarios, "scenario_id", "B");
    t.eq("기준", r.base_total, 499000);
    t.eq("A", a && a.deduction_total, 589000);
    t.eq("B", b && b.deduction_total, 679000);
    t.eq("B − A", b && b.delta_vs_first, 90000);
  });

  function limitCust(t, withCheck) {
    var rows = [["CR", "2026-06-10T12:00:00", 35000000, "한식당 범어점"]];
    if (withCheck) rows.push(["CK", "2026-06-12T12:00:00", 600000, "김밥천국 범어점"]);
    return t.cust([t.card("CR", null, "credit", { issuer: "OTHER" }), t.card("CK", null, "check", { issuer: "OTHER" })], rows, { annual_income: 48000000, children: 0 });
  }

  test("rule", "세법", "X3", "한도 도달 A: 신용 일반 3,500만 → (3,500−1,200)만×15% = 345만 → 기본 한도 300만", function (t) {
    var r = t.E.calcYearEndTax(limitCust(t, false), t.ctx());
    t.eq("공제액", r.deduction && r.deduction.total, 3000000);
    t.eq("기본 한도 도달", r.limits && r.limits.base_hit, true);
  });

  test("rule", "세법", "X4", "한도 도달 B: 위 + 체크 60만 → 결제수단을 바꿔도 300만 동일", function (t) {
    var r = t.E.calcYearEndTax(limitCust(t, true), t.ctx());
    t.eq("공제액", r.deduction && r.deduction.total, 3000000);
  });

  test("rule", "세법", "X5", "추가공제: 신용 3,500만 + 대중교통 200만 → 기본 300만 + 추가 80만 = 380만", function (t) {
    var c = t.cust([t.card("CR", null, "credit", { issuer: "OTHER" })], [
      ["CR", "2026-06-10T12:00:00", 35000000, "한식당 범어점"],
      ["CR", "2026-06-11T00:00:00", 2000000, "후불교통(지하철)", { status: "no_approval" }]
    ], { annual_income: 48000000, children: 0 });
    var r = t.E.calcYearEndTax(c, t.ctx());
    t.eq("기본", r.deduction && r.deduction.base, 3000000);
    t.eq("추가", r.deduction && r.deduction.extra, 800000);
    t.eq("합계", r.deduction && r.deduction.total, 3800000);
  });

  test("rule", "세법", "X6", "미확정(분류표·키워드 없는 상호)은 공제에서 빼고 판단 보류로", function (t) {
    var r = t.E.calcYearEndTax(parkHand(t, [["CR", "2026-04-11T10:20:00", 15000, "효자청과"]]), t.ctx());
    t.eq("미확정 사용액", r.usage && r.usage.undetermined, 15000);
    t.eq("판단 보류", r.pending, { count: 1, amount: 15000 });
    t.eq("공제액 변화 없음", r.deduction && r.deduction.total, 499000);
  });

  // 12-16 피그마 B3 시트 "분류하지 못한 결제": 고객이 고른 값(opts.pending_assign)으로 다시 계산
  test("rule", "세법", "X6b", "분류 못한 결제를 전통시장으로 고르면 전통시장 40%로 계산, 판단 보류에서 빠짐", function (t) {
    var c = parkHand(t, [["CR", "2026-04-11T10:20:00", 15000, "효자청과"]]);
    var base = t.E.calcYearEndTax(c, t.ctx());
    var id = base.pending_items[0].approval_id;
    var a = {}; a[id] = "market";
    var r = t.E.calcYearEndTax(c, t.ctx(), { pending_assign: a });
    t.eq("판단 보류 0", r.pending, { count: 0, amount: 0 });
    t.eq("전통시장 사용액 +15,000", r.usage.market - base.usage.market, 15000);
    t.eq("미확정 0", r.usage.undetermined, 0);
    t.eq("공제액 +6,000 (15,000 × 40%)", r.deduction.total - base.deduction.total, 6000);
    t.eq("목록에는 고른 값과 함께 남음", r.pending_items.length === 1 && r.pending_items[0].assigned, "market");
    t.eq("고른 결제", r.pending_assigned, { count: 1, amount: 15000 });
    t.ok("근거 TAX_PENDING_ASSIGNED", (r.basis || []).some(function (b) { return b.code === "TAX_PENDING_ASSIGNED" && b.value === 15000; }), "");
  });

  test("rule", "세법", "X6c", "일반 가게로 고르면 카드 종류대로(신용 15%), 고르기 취소하면 원래대로", function (t) {
    var c = parkHand(t, [["CR", "2026-04-11T10:20:00", 15000, "효자청과"]]);
    var base = t.E.calcYearEndTax(c, t.ctx());
    var a = {}; a[base.pending_items[0].approval_id] = "general";
    var r = t.E.calcYearEndTax(c, t.ctx(), { pending_assign: a });
    t.eq("신용카드 사용액 +15,000", r.usage.credit - base.usage.credit, 15000);
    t.eq("공제액 +2,250", r.deduction.total - base.deduction.total, 2250);
    var r0 = t.E.calcYearEndTax(c, t.ctx(), { pending_assign: {} });
    t.eq("빈 값이면 원래대로", r0.deduction.total, base.deduction.total);
    t.eq("판단 보류 그대로", r0.pending, { count: 1, amount: 15000 });
  });

  test("rule", "세법", "X6d", "결제수단을 모르는 결제는 신용·체크 중 고른 대로 (피그마 원문 칩)", function (t) {
    var cards = [t.card("CR", null, "credit", { issuer: "OTHER", org_code: "ORG_OTHER_A" }), t.card("PY", null, null, { issuer: "OTHER", org_code: "ORG_OTHER_B" })];
    var c = t.cust(cards, [["CR", "2026-06-10T12:00:00", 12350000, "한식당 범어점"], ["PY", "2026-05-03T12:00:00", 100000, "한식당 범어점"]], { annual_income: 48000000, children: 0 });
    var base = t.E.calcYearEndTax(c, t.ctx());
    t.eq("결제수단 미상 → 보류", base.pending_items[0] && base.pending_items[0].reason_code, "TAX_PAY_TYPE_UNKNOWN");
    var a = {}; a[base.pending_items[0].approval_id] = "check";
    var r = t.E.calcYearEndTax(c, t.ctx(), { pending_assign: a });
    t.eq("체크카드 사용액 +100,000", r.usage.check - base.usage.check, 100000);
    t.eq("판단 보류 0", r.pending.count, 0);
    var sc = t.E.taxScenarios(c, t.ctx(), { pending_assign: a });
    t.ok("시나리오도 같은 선택으로 계산", sc && sc.ok !== false, JSON.stringify(sc && sc.error));
  });

  // 6단계 N1~N5 (12-12): 공제 단계·문턱 도달일·도달 예상·기본 한도까지 남은 공제액·세율 가정 절세액·총급여 바꾸기
  test("rule", "세법", "X7", "공제 단계(N1·N3): 박연말 손 입력은 문턱을 넘은 상태, 넘은 금액 1,352만−1,200만 = 152만, 6/10 신용 결제로 문턱 도달, 기본 한도까지 남은 공제액 300만−49.9만 = 250.1만", function (t) {
    var r = t.E.calcYearEndTax(parkHand(t), t.ctx());
    var st = r.stage || {};
    t.eq("단계", st.code, "over_threshold");
    t.eq("넘은 금액", st.over_threshold, 1520000);
    t.eq("남은 문턱", st.to_threshold, 0);
    t.eq("문턱 도달일(관측)", st.reached_date, "2026-06-10");
    t.eq("기본 한도까지 남은 공제액", st.base_limit_left, 2501000);
    t.eq("도달 예상 없음", st.forecast, null);
  });

  function reachCust(t, juneAmt) {
    return t.cust([t.card("CR", null, "credit", { issuer: "OTHER" })], [
      ["CR", "2026-06-10T12:00:00", juneAmt, "한식당 범어점"],
      ["CR", "2026-09-10T12:00:00", 1000000, "한식당 범어점"],
      ["CR", "2026-10-10T12:00:00", 1000000, "한식당 범어점"],
      ["CR", "2026-11-10T12:00:00", 1000000, "한식당 범어점"]
    ], { annual_income: 48000000, children: 0 });
  }

  test("rule", "세법", "X8", "도달 예상(N2): 문턱까지 50만 남음, 9~11월 300만/91일 → ceil(50만×91/300만)=16일 → 12/15+16일 = 12/31(올해 안). 남은 금액 100만이면 31일 → 2027-01-15(올해 넘김)", function (t) {
    var r = t.E.calcYearEndTax(reachCust(t, 8500000), t.ctx());
    var st = r.stage || {};
    t.eq("단계", st.code, "before_threshold");
    t.eq("남은 문턱", st.to_threshold, 500000);
    t.eq("월평균", st.forecast && st.forecast.monthly_avg, 1000000);
    t.eq("예상일", st.forecast && st.forecast.date, "2026-12-31");
    t.eq("올해 안", st.forecast && st.forecast.within_year, true);
    t.eq("가정", st.forecast && st.forecast.certainty, "assumed");
    var r2 = t.E.calcYearEndTax(reachCust(t, 8000000), t.ctx());
    t.eq("예상일(100만 남음)", r2.stage && r2.stage.forecast && r2.stage.forecast.date, "2027-01-15");
    t.eq("올해 넘김", r2.stage && r2.stage.forecast && r2.stage.forecast.within_year, false);
  });

  test("rule", "세법", "X8M", "월별 카드 사용금액(12-14): 6월 850만·9~11월 100만씩 → 1~12월 12칸, 12월은 15일까지라 평균에서 빼고 1~11월 1,150만/11 = 1,045,454(버림)", function (t) {
    var r = t.E.calcYearEndTax(reachCust(t, 8500000), t.ctx());
    var m = r.monthly_usage || [];
    t.eq("달 수", m.length, 12);
    t.eq("1월·6월·11월", [m[0].amount, m[5].amount, m[10].amount], [0, 8500000, 1000000]);
    t.eq("12월 진행 중", [m[11].month, m[11].amount, m[11].partial], ["2026-12", 0, true]);
    t.eq("평균(다 지난 달)", r.monthly_avg, 1045454);
  });

  test("rule", "세법", "X8N", "월별 카드 사용금액: 공제 대상이 아닌 사용액·판단 보류는 월별 합계에 넣지 않음 (합계 = 공제 대상 사용액)", function (t) {
    var r = t.E.calcYearEndTax(reachCust(t, 8500000), t.ctx());
    var sum = (r.monthly_usage || []).reduce(function (a, x) { return a + x.amount; }, 0);
    t.eq("월별 합 = 공제 대상 사용액", sum, r.usage_eligible);
  });

  test("rule", "세법", "X8O", "월별 카드 사용금액: 기준일이 달의 마지막 날이면 그 달도 평균에 넣음 (11-30 기준 → 1~11월 11칸, 평균 1,150만/11)", function (t) {
    var ctx = t.ctx();
    var c2 = {}; Object.keys(ctx).forEach(function (k) { c2[k] = ctx[k]; }); c2.asof = "2026-11-30T23:59:59";
    var r = t.E.calcYearEndTax(reachCust(t, 8500000), c2);
    t.eq("달 수", (r.monthly_usage || []).length, 11);
    t.eq("마지막 달 완료", r.monthly_usage[10].partial, false);
    t.eq("평균", r.monthly_avg, 1045454);
  });

  test("rule", "세법", "X9", "기본 한도 도달 단계: 신용 3,500만이면 base_limit_hit, 남은 공제액 0", function (t) {
    var r = t.E.calcYearEndTax(limitCust(t, false), t.ctx());
    t.eq("단계", r.stage && r.stage.code, "base_limit_hit");
    t.eq("남은 공제액", r.stage && r.stage.base_limit_left, 0);
  });

  test("rule", "세법", "X10", "세율 가정 절세액(N5): 499,000 × 16.5% = 82,335 (가정분). 고객 입력 6.6%면 32,934", function (t) {
    var r = t.E.calcYearEndTax(parkHand(t), t.ctx());
    t.eq("절세액", r.tax_saving, { confirmed: 0, assumed: 82335, rate: 0.165 });
    t.ok("가정값 기록", (r.assumptions_used || []).some(function (u) { return u.key === "marginal_tax_rate"; }), JSON.stringify(r.assumptions_used));
    var c = parkHand(t);
    c.profile.inputs = { marginal_tax_rate: 0.066 };
    t.eq("고객 입력 세율", t.E.calcYearEndTax(c, t.ctx()).tax_saving.assumed, 32934);
  });

  test("rule", "세법", "X11", "총급여 바꾸기(N4, opts.annual_income): 6,000만이면 문턱 1,500만 → 공제 0, 문턱 전, 시나리오 기준도 0. 입력 객체는 그대로", function (t) {
    var c = parkHand(t);
    var r = t.E.calcYearEndTax(c, t.ctx(), { annual_income: 60000000 });
    t.eq("문턱", r.threshold, 15000000);
    t.eq("공제액", r.deduction && r.deduction.total, 0);
    t.eq("단계", r.stage && r.stage.code, "before_threshold");
    t.eq("총급여 출처", r.income_source, "input");
    t.eq("시나리오 기준", t.E.taxScenarios(c, t.ctx(), { annual_income: 60000000 }).base_total, 0);
    t.eq("profile 그대로", c.profile.annual_income, 48000000);
  });

  // ======================================================================
  // 6단계 N8·N10 (12-12): 소비 분석(summarizeSpending)·채우면 받는 혜택(calcFillBenefit)
  // ======================================================================
  function spendCust(t) {
    return t.cust([t.card("C1", "IM_A_CHECK", "check")], [
      ["C1", "2026-10-05T12:00:00", 30000, "스타벅스 범어점"],
      ["C1", "2026-10-20T12:00:00", 20000, "효자청과"],
      ["C1", "2026-11-10T12:00:00", 100000, "한식당 범어점"],
      ["C1", "2026-11-12T12:00:00", 50000, "한식당 범어점", { status: "cancelled", trans_dtime: "2026-11-13T09:00:00" }],
      ["C1", "2026-12-03T12:00:00", 40000, "한식당 범어점"],
      ["C1", "2026-12-20T12:00:00", 99000, "한식당 범어점"]
    ]);
  }

  test("rule", "소비 분석", "SP1b", "others_merged = 그 밖 + 미분류 (UI팀 12-16 A2 4줄): 2만, 월 1만, 비중 67/20/13 = 100", function (t) {
    var r = t.E.summarizeSpending(spendCust(t), t.ctx());
    t.eq("합친 기타", r.others_merged && [r.others_merged.amount, r.others_merged.monthly_avg, r.others_merged.share_pct], [20000, 10000, 13]);
    t.eq("상위 비중", r.others_merged && r.others_merged.top_share_pcts, [67, 20]);
  });

  test("rule", "소비 분석", "SP1", "6개월 창(6~11월) 중 데이터가 시작된 10월부터 2개월: 합계 15만(취소 5만 제외), 월평균 7.5만, 식당 10만(월 5만)·카페 3만, 미분류 2만은 따로, 비중 67/20/0/13 = 100, 이번 달은 기준일까지 4만(12/20 결제 제외)", function (t) {
    var r = t.E.summarizeSpending(spendCust(t), t.ctx());
    t.eq("기간", r.period, { from: "2026-10", to: "2026-11", months: 2 });
    t.eq("합계", r.total, 150000);
    t.eq("월평균", r.monthly_avg, 75000);
    t.eq("1위", r.top && r.top[0] && [r.top[0].category, r.top[0].amount, r.top[0].monthly_avg, r.top[0].share_pct], ["RESTAURANT", 100000, 50000, 67]);
    t.eq("2위", r.top && r.top[1] && [r.top[1].category, r.top[1].amount, r.top[1].share_pct], ["CAFE", 30000, 20]);
    t.eq("미분류", r.unclassified && [r.unclassified.count, r.unclassified.amount, r.unclassified.share_pct, r.unclassified.certainty], [1, 20000, 13, "unknown"]);
    t.eq("그 밖", r.others && [r.others.category_count, r.others.amount, r.others.share_pct], [0, 0, 0]);
    t.eq("취소", r.cancelled, { count: 1, amount: 50000 });
    t.eq("이번 달", r.this_month && [r.this_month.amount, r.this_month.count], [40000, 1]);
    t.eq("월별", (r.monthly || []).map(function (m) { return m.amount; }), [50000, 100000]);
  });

  test("rule", "소비 분석", "SP2", "상위 업종 수 1(spending_top_n): 카페 3만은 '그 밖' 1개 업종·20%, 가정값 기록", function (t) {
    var r = t.E.summarizeSpending(spendCust(t), t.withA(t.ctx(), "spending_top_n", 1));
    t.eq("상위", (r.top || []).map(function (x) { return x.category; }), ["RESTAURANT"]);
    t.eq("그 밖", r.others && [r.others.category_count, r.others.amount, r.others.monthly_avg, r.others.share_pct], [1, 30000, 15000, 20]);
    t.eq("전체 목록은 그대로", (r.by_category || []).length, 2);
    t.ok("가정값 기록", (r.assumptions_used || []).some(function (u) { return u.key === "spending_top_n" && u.value === 1; }), JSON.stringify(r.assumptions_used));
  });

  test("rule", "소비 분석", "SP3", "결제가 없으면 0원·0개월, 오류 없음", function (t) {
    var r = t.E.summarizeSpending(t.cust([t.card("C1", "IM_A_CHECK", "check")], []), t.ctx());
    t.eq("ok", r.ok, true);
    t.eq("합계·월평균", [r.total, r.monthly_avg, r.period.months], [0, 0, 0]);
    t.eq("비중", r.unclassified.share_pct, 0);
  });

  function fillCust(t, decAmt) {
    var rows = [];
    ["09", "10", "11"].forEach(function (m) { rows.push(["C2", "2026-" + m + "-05T00:00:00", 30000, "후불교통(버스)", { status: "no_approval" }]); });
    rows.push(["C2", "2026-12-02T12:00:00", decAmt, "한식당 범어점"]);
    return t.cust([t.card("C2", "IM_KPASS_CREDIT", "credit")], rows);
  }

  test("rule", "채우면 받는 혜택", "F1", "K-패스 신용: 12/15까지 10만 → 월말 예상 floor(10만/15×31) = 206,666 < 30만(부족 20만). 채우면 다음 달 = 9~11월 교통 3만×10% = 3,000 평균, 지금 추세면 구간 없음 0 → 차이 3,000(가정)", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = fillCust(t, 100000);
    var ctx = t.withA(t.ctx({ ai: null }), "next_month_avg_months", 3); // 손 검산은 3개월 기준 (기본값은 12-14 피드백으로 6개월)
    var r = t.E.calcFillBenefit(c.cards[0], t.txns(c, ctx), "2026-12", ctx);
    t.eq("상태", r.state, "fill_needed");
    t.eq("목표 구간", [r.target_tier_id, r.target, r.shortfall], ["T30", 300000, 200000]);
    t.eq("월말 예상", r.trend_recognized, 206666);
    t.eq("채우면", r.if_met, { confirmed: 0, assumed: 3000 });
    t.eq("지금 추세", r.if_trend, { confirmed: 0, assumed: 0 });
    t.eq("차이", r.delta, { confirmed: 0, assumed: 3000 });
    t.eq("다음 달", r.next_month, "2027-01");
    t.eq("평균 달", r.basis_months, ["2026-09", "2026-10", "2026-11"]);
  });

  test("rule", "채우면 받는 혜택", "F2", "월말 예상이 기준을 넘으면 on_track: 12/15까지 20만 → floor(20만/15×31) = 413,333 ≥ 30만, 두 경우 모두 T30이라 차이 0", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = fillCust(t, 200000);
    var ctx = t.ctx({ ai: null });
    var r = t.E.calcFillBenefit(c.cards[0], t.txns(c, ctx), "2026-12", ctx);
    t.eq("상태", r.state, "on_track");
    t.eq("추세 구간", r.trend_tier_id, "T30");
    t.eq("차이", r.delta, { confirmed: 0, assumed: 0 });
  });

  test("rule", "채우면 받는 혜택", "F3", "A 체크(구간 T30 하나): 이번 달 35만이면 더 올라갈 구간이 없어 no_next_tier", function (t) {
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [["C1", "2026-12-02T12:00:00", 350000, "한식당 범어점"]]);
    var ctx = t.ctx({ ai: null });
    var r = t.E.calcFillBenefit(c.cards[0], t.txns(c, ctx), "2026-12", ctx);
    t.eq("상태", r.state, "no_next_tier");
    t.eq("목표 없음", r.target_tier_id, null);
  });

  // ======================================================================
  // 6단계 N7·N9 (12-12): 홈 배너·알림 3종 (homeNotices)
  // ======================================================================
  function noticeCust(t, creditAmt) {
    return t.cust([t.card("CR", null, "credit", { issuer: "OTHER" })], [["CR", "2026-06-10T12:00:00", creditAmt, "한식당 범어점"]], { annual_income: 48000000, children: 0 });
  }
  function alertOf(r, code) { return (r.alerts || []).filter(function (a) { return a.code === code; }); }

  test("rule", "홈 알림", "NT1", "공제 한도 거의 참: 신용 3,100만 → (3,100−1,200)만×15% = 285만 ≥ 300만×0.9 → limit_near, 남은 15만. 2,900만이면 255만 < 270만 → over_threshold, 한도 알림 없음. 두 경우 모두 6/10 기준금액 넘음 알림", function (t) {
    var r = t.E.homeNotices(noticeCust(t, 31000000), t.ctx());
    t.eq("배너", r.tax_banner && r.tax_banner.code, "limit_near");
    var near = alertOf(r, "TAX_LIMIT_NEAR")[0];
    t.eq("한도 알림", near && [near.params.limit, near.params.left, near.target], [3000000, 150000, "tax"]);
    var passed = alertOf(r, "TAX_THRESHOLD_PASSED")[0];
    t.eq("기준금액 넘음", passed && [passed.date, passed.params.over], ["2026-06-10", 19000000]);
    var r2 = t.E.homeNotices(noticeCust(t, 29000000), t.ctx());
    t.eq("배너(2,900만)", r2.tax_banner && r2.tax_banner.code, "over_threshold");
    t.eq("한도 알림 없음", alertOf(r2, "TAX_LIMIT_NEAR").length, 0);
  });

  test("rule", "홈 알림", "NT2", "기준 비율은 가정값: tax_limit_near_ratio 0.8이면 2,900만(255만 ≥ 240만)도 limit_near, 가정값 기록. 기본 한도를 넘으면(3,500만) base_limit_hit 배너, 한도 알림 없음", function (t) {
    var r = t.E.homeNotices(noticeCust(t, 29000000), t.withA(t.ctx(), "tax_limit_near_ratio", 0.8));
    t.eq("배너", r.tax_banner && r.tax_banner.code, "limit_near");
    t.ok("가정값 기록", (r.assumptions_used || []).some(function (u) { return u.key === "tax_limit_near_ratio" && u.value === 0.8; }), JSON.stringify(r.assumptions_used));
    var r2 = t.E.homeNotices(noticeCust(t, 35000000), t.ctx());
    t.eq("배너(한도 넘음)", r2.tax_banner && r2.tax_banner.code, "base_limit_hit");
    t.eq("한도 알림 없음", alertOf(r2, "TAX_LIMIT_NEAR").length, 0);
  });

  test("rule", "홈 알림", "NT3", "실적 다 채움: A 체크 12월 35만 ≥ 30만 → PERF_MET(목표 30만, 인정 35만). K-패스 신용 10만은 알림 없음. 문턱 전(1,200만 미만)이면 기준금액 알림 없음", function (t) {
    t.needRule("IM_KPASS_CREDIT");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check"), t.card("C2", "IM_KPASS_CREDIT", "credit")], [
      ["C1", "2026-12-02T12:00:00", 350000, "한식당 범어점"],
      ["C2", "2026-12-03T12:00:00", 100000, "한식당 범어점"]
    ], { annual_income: 48000000, children: 0 });
    var r = t.E.homeNotices(c, t.ctx({ ai: null }));
    var met = alertOf(r, "PERF_MET");
    t.eq("다 채운 카드", met.map(function (a) { return a.card_id; }), ["C1"]);
    t.eq("목표·인정", met[0] && [met[0].params.target, met[0].params.recognized, met[0].target], [300000, 350000, "my"]);
    t.eq("기준금액 알림 없음", alertOf(r, "TAX_THRESHOLD_PASSED").length, 0);
    t.eq("배너", r.tax_banner && r.tax_banner.code, "before_threshold");
  });

  test("rule", "홈 알림", "NT4", "추천 배너는 아직 없는 카드만: 가진 카드는 rec_banner에 오지 않고, 연간 예상 순혜택은 recommendCards 값 그대로", function (t) {
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [["C1", "2026-10-05T12:00:00", 300000, "한식당 범어점"], ["C1", "2026-11-05T12:00:00", 300000, "한식당 범어점"]]);
    var ctx = t.ctx({ ai: null });
    var r = t.E.homeNotices(c, ctx);
    var rec = t.E.recommendCards(c, ctx);
    var best = (rec.ranking || []).filter(function (x) { return x.ok !== false && !x.held && x.annual_net.confirmed + x.annual_net.assumed > 0; })[0];
    t.ok("가진 카드 아님", !r.rec_banner || r.rec_banner.product_code !== "IM_A_CHECK", r.rec_banner && r.rec_banner.product_code);
    t.eq("같은 카드·금액", r.rec_banner && [r.rec_banner.product_code, r.rec_banner.annual_net], best ? [best.product_code, best.annual_net] : null);
  });

  test("rule", "홈 알림", "NT5", "추천 배너는 가정 비중이 home_banner_assumption_max(0.6) 이상인 카드를 뺀다(12-12 형석 결정): 기준 1.01이면 NT4와 같은 1위, 0.6이면 비중 0.6 미만 중 1위, 0이면 배너 없음. 가정값 기록", function (t) {
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [["C1", "2026-09-05T12:00:00", 400000, "한식당 범어점"], ["C1", "2026-10-05T12:00:00", 400000, "대한항공"], ["C1", "2026-11-05T12:00:00", 400000, "스타벅스 동성로점"]]);
    var ctx = t.ctx({ ai: null });
    var rec = t.E.recommendCards(c, ctx);
    function pick(maxA) {
      return (rec.ranking || []).filter(function (x) { return x.ok !== false && !x.held && x.assumption_ratio < maxA && x.annual_net.confirmed + x.annual_net.assumed > 0; })[0] || null;
    }
    [1.01, 0.6, 0].forEach(function (m) {
      var r = t.E.homeNotices(c, t.withA(ctx, "home_banner_assumption_max", m));
      var best = pick(m);
      t.eq("기준 " + m, r.rec_banner && r.rec_banner.product_code, best ? best.product_code : null);
      t.ok("기준 " + m + " 가정값 기록", (r.assumptions_used || []).some(function (u) { return u.key === "home_banner_assumption_max" && u.value === m; }), JSON.stringify(r.assumptions_used));
    });
    var r6 = t.E.homeNotices(c, ctx);
    var hit = (rec.ranking || []).filter(function (x) { return r6.rec_banner && x.product_code === r6.rec_banner.product_code; })[0];
    t.ok("기본 0.6: 배너 카드 비중 < 0.6", !hit || hit.assumption_ratio < 0.6, hit && hit.assumption_ratio);
  });

  // ======================================================================
  // 규칙 단위 — P1/P2 카드 8종 (cards.js에 규칙이 생기면 자동 실행)
  // ======================================================================
  //    → tests/cases_cards.js 에서 TEST_CASES.add(...)로 등록

  // ======================================================================
  // 3. 통합 (expected_results.csv)
  // ======================================================================
  function custOf(env, cache, pid) {
    if (!cache[pid]) cache[pid] = env.Adapter.toCustomer(env.personas, pid);
    return cache[pid];
  }

  function checkRow(t, row, actual) {
    var label = row.item;
    if (row.expected !== "" && row.expected !== undefined) {
      var exp = isNaN(Number(row.expected)) ? row.expected : Number(row.expected);
      return t.eq(label, actual, exp);
    }
    var lo = row.expected_min === "" ? null : Number(row.expected_min);
    var hi = row.expected_max === "" ? null : Number(row.expected_max);
    return t.range(label, actual, lo, hi);
  }

  function rankingString(res) {
    return (res.ranking || []).filter(function (x) { return x.ok; }).map(function (x) { return x.product_code; }).join(" > ");
  }

  var INTEGRATION = {
    tax: function (t, row, cache) {
      var c = custOf(t.env, cache, "p3");
      if (!cache.__tax) cache.__tax = t.E.calcYearEndTax(c, t.ctx());
      if (!cache.__taxsc) cache.__taxsc = t.E.taxScenarios(c, t.ctx());
      var r = cache.__tax, s = cache.__taxsc;
      var A = byId(s.scenarios, "scenario_id", "A"), B = byId(s.scenarios, "scenario_id", "B");
      var map = {
        "P3-01": r.threshold,
        "P3-U-credit_general": r.usage.credit,
        "P3-U-check_general": r.usage.check,
        "P3-U-transit": r.usage.transit,
        "P3-U-market": r.usage.market,
        "P3-U-excluded": r.usage.excluded,
        "P3-U-undetermined": r.usage.undetermined,
        "P3-02": r.deduction.total,
        "P3-03": A && A.deduction_total,
        "P3-04": B && B.deduction_total,
        "P3-05": A && B ? B.deduction_total - A.deduction_total : NaN,
        "P3-06": B ? (B.base_hit ? "Y" : "N") : NaN
      };
      checkRow(t, row, map[row.test_id]);
    },
    taxLimit: function (t, row) {
      checkRow(t, row, t.E.calcYearEndTax(limitCust(t, row.test_id === "TAX-LIMIT-B"), t.ctx()).deduction.total);
    },
    formula: function (t, row) {
      var parts = row.test_id === "T1"
        ? { this_month_delta: { confirmed: -1800, assumed: 0 }, next_month_delta: { confirmed: 0, assumed: 9000 }, extra_spend: 0 }
        : { this_month_delta: { confirmed: 0, assumed: 0 }, next_month_delta: { confirmed: 0, assumed: 8000 }, extra_spend: 40000 };
      checkRow(t, row, sum(t.E.calcNetGain(parts)));
    },
    kim: function (t, row, cache) {
      var c = custOf(t.env, cache, "p1");
      var ctx = t.ctx({ ai: null });
      var txns = t.txns(c, ctx);
      var A = byId(c.cards, "card_id", "C001"), K = byId(c.cards, "card_id", "C002");
      var v;
      if (row.test_id === "P1-01") v = sum(t.E.calcPerformance(A, txns, "2026-12", ctx).recognized);
      else if (row.test_id === "P1-02") v = sum(t.E.calcPerformance(K, txns, "2026-12", ctx).recognized);
      else if (row.test_id === "P1-03") v = t.E.calcPerformance(K, txns, "2026-12", ctx).excluded.amount;
      else if (row.test_id === "P1-04") v = t.E.forecastMonthEnd(K, txns, ctx).month_end_recognized;
      else if (row.test_id === "P1-05") v = sum(t.E.calcPerformance(K, txns, "2026-11", ctx).recognized);
      else if (row.test_id === "P1-06") {
        v = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10"].filter(function (m) {
          var p = t.E.calcPerformance(K, txns, m, ctx);
          return p.state !== "met";
        }).length;
      }
      checkRow(t, row, v);
    },
    rank: function (t, row, cache) {
      var mv = Number(row.test_id.split("-").pop());
      var c = clone(custOf(t.env, cache, "p2"));
      c.profile.inputs.mile_value_krw = mv;
      var r = t.E.recommendCards(c, t.ctx());
      t.ok("추천 결과 생성", r && r.ok && (r.ranking || []).length > 0, r && r.ok);
      var s = rankingString(r);
      if (row.expected !== "" && row.expected !== undefined) t.eq(row.item, s, row.expected);
      else t.ok(row.item + " (기록 대상: validate.js --write)", s.length > 0, s);
    }
  };

  function handlerFor(id) {
    if (/^P3-/.test(id)) return INTEGRATION.tax;
    if (/^TAX-LIMIT-/.test(id)) return INTEGRATION.taxLimit;
    if (id === "T1" || id === "T2") return INTEGRATION.formula;
    if (/^P1-/.test(id)) return INTEGRATION.kim;
    if (/^P2-RANK-/.test(id)) return INTEGRATION.rank;
    return null;
  }

  // CSV에 없는 통합 확인 (시연 장면 성립 여부)
  var EXTRA_INTEGRATION = [
    { id: "INT-COPY-COVERAGE", title: "화면 준비: 세 고객 전체 계산에서 나온 근거·상태 코드가 모두 copy.js에 있고, 문구의 {이름}이 params로 채워짐 (interfaces 2-9)", fn: function (t, cache) {
      var copy = t.env.copy;
      if (!copy) return t.skip("copy/copy.js 없음");
      var seen = {};
      function walk(o) {
        if (!o || typeof o !== "object") return;
        if (Array.isArray(o)) return o.forEach(walk);
        if (typeof o.code === "string" && "params" in o) {
          var e = seen[o.code] || (seen[o.code] = { params: {} });
          Object.keys(o.params || {}).forEach(function (k) { e.params[k] = 1; });
        }
        ["reason_code", "error_code"].forEach(function (k) {
          if (typeof o[k] === "string" && /^[A-Z_]+$/.test(o[k])) seen[o[k]] = seen[o[k]] || { params: null };
        });
        Object.keys(o).forEach(function (k) { walk(o[k]); });
      }
      var ctx = t.ctx({ ai: null });
      var out = [];
      ["p1", "p2", "p3"].forEach(function (pid) {
        var c = custOf(t.env, cache, pid);
        var txns = t.E.normalize(c, ctx).txns;
        (c.cards || []).filter(function (k) { return k.product_code; }).forEach(function (card) {
          ["2026-10", "2026-11", "2026-12"].forEach(function (m) {
            out.push(t.E.calcPerformance(card, txns, m, ctx), t.E.calcBenefit(card, txns, m, ctx));
          });
          out.push(t.E.forecastMonthEnd(card, txns, ctx), t.E.calcFillBenefit(card, txns, "2026-12", ctx));
        });
        out.push(t.E.recommendCards(c, ctx), t.E.calcYearEndTax(c, ctx), t.E.summarizeSpending(c, ctx));
      });
      out.push(t.E.compareAtCheckout(custOf(t.env, cache, "p1"), { merchant_name: "배달의민족", amount: 36000, dtime: "2026-12-16T19:00:00", mode: "shift", baseline_card_id: "C001" }, ctx));
      walk(out);
      var missing = [], unresolved = [];
      Object.keys(seen).sort().forEach(function (code) {
        var e = (copy.basis && copy.basis[code]) || (copy.state && copy.state[code]);
        if (!e) return missing.push(code);
        if (!seen[code].params) return;
        (e.text.match(/\{(\w+)\}/g) || []).forEach(function (ph) {
          var k = ph.slice(1, -1);
          if (k !== "value" && !seen[code].params[k]) unresolved.push(code + "." + k);
        });
      });
      t.eq("copy.js에 없는 코드", missing.join(", "), "");
      t.eq("채워지지 않는 {이름}", unresolved.join(", "), "");
      t.ok("확인한 코드 수 ≥ 15", Object.keys(seen).length >= 15, Object.keys(seen).length);
    } },
    { id: "INT-P1-CHECKOUT", title: "김실적 결제 전 비교가 보유 iM 카드 2장 모두 결과를 냄", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p1");
      var r = t.E.compareAtCheckout(c, { merchant_name: "배달의민족", amount: 36000, dtime: "2026-12-16T19:00:00", mode: "shift", baseline_card_id: "C001" }, t.ctx({ ai: null }));
      t.eq("ok", r.ok, true);
      t.eq("선택지 수", (r.options || []).length, 2);
      t.ok("best_card_id 있음", !!r.best_card_id, r.best_card_id);
    } },
    { id: "INT-P1-FREQ-MERCHANTS", title: "결제 전 비교 가맹점 칩(frequentMerchants, 12-08): 김실적 상위 5개, 후불교통·공과금 제외, 건수 순", fn: function (t, cache) {
      if (typeof t.E.frequentMerchants !== "function") return t.skip("frequentMerchants 없음");
      var r = t.E.frequentMerchants(custOf(t.env, cache, "p1"), t.ctx({ ai: null }));
      var names = (r.merchants || []).map(function (m) { return m.merchant_name; });
      t.eq("개수", names.length, 5);
      t.ok("후불교통 없음", names.every(function (n) { return n.indexOf("후불교통") < 0; }), names.join(","));
      t.ok("건수 내림차순", (r.merchants || []).every(function (m, i, a) { return i === 0 || a[i - 1].count >= m.count; }), JSON.stringify(r.merchants));
    } },
    { id: "INT-P3-REMAINING", title: "남은 12월 결제액 조정(taxScenarios opts.remaining_amount, 12-08): 100만 원이면 체크−신용 차이 = 100만 × (30%−15%) = 150,000, 0원이면 차이 0", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p3");
      var ctx = t.ctx({ ai: null });
      var r = t.E.taxScenarios(c, ctx, { remaining_amount: 1000000 });
      t.eq("100만 차이", r.scenarios[1].delta_vs_first, 150000);
      t.eq("A 신용 추가", r.scenarios[0].usage_added.credit, 1000000);
      t.eq("0원 차이", t.E.taxScenarios(c, ctx, { remaining_amount: 0 }).scenarios[1].delta_vs_first, 0);
      t.eq("옵션 없음 = 기본 시나리오(+9만)", t.E.taxScenarios(c, ctx).scenarios[1].delta_vs_first, 90000);
    } },
    { id: "INT-P3-TAX-SAVING-DELTA", title: "시나리오 세율 가정 절세액 차이(taxScenarios tax_saving_vs_first, 12-16 피그마 B3-s): 9만 × 한계세율 16.5%(가정) = 14,850, 첫 시나리오는 0", fn: function (t, cache) {
      var r = t.E.taxScenarios(custOf(t.env, cache, "p3"), t.ctx({ ai: null }));
      t.eq("B 절세액 차이(가정)", r.scenarios[1].tax_saving_vs_first.assumed, 14850);
      t.eq("확정분 0", r.scenarios[1].tax_saving_vs_first.confirmed, 0);
      t.eq("A 차이 0", r.scenarios[0].tax_saving_vs_first.assumed, 0);
      t.ok("가정값 기록", (r.assumptions_used || []).some(function (u) { return u.key === "marginal_tax_rate"; }), JSON.stringify(r.assumptions_used));
    } },
    { id: "INT-P3-CARD-BENEFIT-DELTA", title: "시나리오 카드 혜택 차이(taxScenarios card_benefit_vs_first, 12-16 피그마 B4 \"카드 혜택까지 합치면\"): 타사 신용카드(규칙 없음)는 결제액 × 1%(가정), iM A 체크는 카드 규칙으로 계산, 합치면 = 절세액 + 카드 혜택 차이", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p3");
      var r = t.E.taxScenarios(c, t.ctx({ ai: null }), { remaining_amount: 600000 });
      var A = r.scenarios[0], B = r.scenarios[1];
      t.eq("A 신용 혜택 = 60만 × 1%", A.card_benefit.confirmed + A.card_benefit.assumed, 6000);
      t.eq("A 신용 혜택은 가정분", A.card_benefit.assumed, 6000);
      t.eq("줄어드는 신용카드 할인", B.card_benefit_vs_first_by_type.credit.confirmed + B.card_benefit_vs_first_by_type.credit.assumed, -6000);
      var chk = B.card_benefit_vs_first_by_type.check;
      var tax = B.tax_saving_vs_first.confirmed + B.tax_saving_vs_first.assumed;
      var ben = B.card_benefit_vs_first.confirmed + B.card_benefit_vs_first.assumed;
      t.eq("합치면 = 절세액 + 혜택 차이", B.net_vs_first.confirmed + B.net_vs_first.assumed, tax + ben);
      t.eq("A 합치면 0", A.net_vs_first.confirmed + A.net_vs_first.assumed, 0);
      t.ok("가정값 기록", (r.assumptions_used || []).some(function (u) { return u.key === "other_card_benefit_rate"; }), JSON.stringify(r.assumptions_used));
      // 박연말 A 체크는 11월 인정 실적 9.3만으로 12월 혜택 구간 미달 → 12월에 옮겨도 체크 혜택 0 (다음 달 구간 변화는 계산하지 않음)
      t.eq("체크 혜택 차이 0 (12월 구간 미달)", chk.confirmed + chk.assumed, 0);
    } },
    { id: "INT-P3-CARD-BENEFIT-RATE", title: "카드 혜택 차이 가정값(other_card_benefit_rate): 0이면 신용 쪽 차이 0, 2%면 60만 → 12,000", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p3");
      var r0 = t.E.taxScenarios(c, t.withA(t.ctx({ ai: null }), "other_card_benefit_rate", 0), { remaining_amount: 600000 });
      t.eq("0%", r0.scenarios[0].card_benefit.assumed, 0);
      var r2 = t.E.taxScenarios(c, t.withA(t.ctx({ ai: null }), "other_card_benefit_rate", 0.02), { remaining_amount: 600000 });
      t.eq("2%", r2.scenarios[0].card_benefit.assumed, 12000);
    } },
    { id: "INT-P3-CARD-BENEFIT-ZERO", title: "남은 결제 0원이면 카드 혜택 차이·합치면 모두 0", fn: function (t, cache) {
      var r = t.E.taxScenarios(custOf(t.env, cache, "p3"), t.ctx({ ai: null }), { remaining_amount: 0 });
      var B = r.scenarios[1];
      t.eq("혜택 차이 0", B.card_benefit_vs_first.confirmed + B.card_benefit_vs_first.assumed, 0);
      t.eq("합치면 0", B.net_vs_first.confirmed + B.net_vs_first.assumed, 0);
    } },
    { id: "INT-P3-PENDING-ITEMS", title: "연말정산 판단 보류 목록(calcYearEndTax.pending_items, 12-08): 건수·금액이 pending과 같고 문턱 통과 표시", fn: function (t, cache) {
      var r = t.E.calcYearEndTax(custOf(t.env, cache, "p3"), t.ctx({ ai: null }));
      var items = r.pending_items || [];
      t.eq("건수", items.length, r.pending.count);
      t.eq("금액", items.reduce(function (a, x) { return a + x.amount; }, 0), r.pending.amount);
      t.eq("문턱 통과", r.threshold_passed, true);
    } },
    { id: "INT-P3-STAGE", title: "박연말 공제 단계(12-12 N1·N6): 문턱 넘음, 도달일 관측, 체크 유형 추천 1위가 이미 가진 iM A 체크(held)", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p3");
      var r = t.E.calcYearEndTax(c, t.ctx({ ai: null }));
      t.eq("단계", r.stage && r.stage.code, "over_threshold");
      t.ok("도달일 있음", !!(r.stage && r.stage.reached_date), r.stage && r.stage.reached_date);
      var rec = t.E.recommendCards(c, t.ctx());
      var g = (rec.groups || []).filter(function (x) { return x.group_id === "check"; })[0];
      var best = g && (rec.ranking || []).filter(function (x) { return x.product_code === g.best; })[0];
      t.eq("체크 1위", g && g.best, "IM_A_CHECK");
      t.eq("이미 가진 카드", best && best.held, true);
    } },
    { id: "INT-SPEND", title: "소비 분석(12-12 N8): 세 고객 모두 6개월, 비중 합 100, 월별 합 = 합계, 상위 5개 이하. 김실적 1위 식당·이번 달 결제 있음, 이소비 이번 달 0원(데이터 11월까지)", fn: function (t, cache) {
      ["p1", "p2", "p3"].forEach(function (pid) {
        var r = t.E.summarizeSpending(custOf(t.env, cache, pid), t.ctx({ ai: null }));
        var pct = (r.top || []).reduce(function (a, x) { return a + x.share_pct; }, 0) + r.others.share_pct + r.unclassified.share_pct;
        t.eq(pid + " 기간", r.period && r.period.months, 6);
        t.eq(pid + " 비중 합", pct, 100);
        t.eq(pid + " 월별 합", (r.monthly || []).reduce(function (a, m) { return a + m.amount; }, 0), r.total);
        t.ok(pid + " 상위 5개 이하", (r.top || []).length <= 5, (r.top || []).length);
      });
      var p1 = t.E.summarizeSpending(custOf(t.env, cache, "p1"), t.ctx({ ai: null }));
      t.eq("김실적 1위", p1.top[0].category, "RESTAURANT");
      t.ok("김실적 이번 달 결제", p1.this_month.amount > 0, p1.this_month.amount);
      t.eq("이소비 이번 달", t.E.summarizeSpending(custOf(t.env, cache, "p2"), t.ctx({ ai: null })).this_month.amount, 0);
    } },
    { id: "INT-HOME-NOTICES", title: "홈 배너·알림(12-12 N7·N9): 김실적 A 체크 실적 다 채움 알림·문턱 전, 이소비 알림 없음·추천 배너 트래블, 박연말 11/5 기준금액 넘음 알림·넘은 단계·추천 배너 트래블(ZENITH는 가정 비중 기준으로 빠짐). 공제 한도 거의 참은 세 고객 모두 없음", fn: function (t, cache) {
      var ctx = t.ctx({ ai: null });
      var r1 = t.E.homeNotices(custOf(t.env, cache, "p1"), ctx);
      t.eq("김실적 알림", (r1.alerts || []).map(function (a) { return a.code + ":" + (a.product_code || ""); }), ["PERF_MET:IM_A_CHECK"]);
      t.eq("김실적 배너", r1.tax_banner && r1.tax_banner.code, "before_threshold");
      var r2 = t.E.homeNotices(custOf(t.env, cache, "p2"), ctx);
      t.eq("이소비 알림", (r2.alerts || []).length, 0);
      t.eq("이소비 추천 배너", r2.rec_banner && r2.rec_banner.product_code, "IM_TRAVEL");
      var r3 = t.E.homeNotices(custOf(t.env, cache, "p3"), ctx);
      t.eq("박연말 알림", (r3.alerts || []).map(function (a) { return a.code + ":" + (a.date || ""); }), ["TAX_THRESHOLD_PASSED:2026-11-05"]);
      t.eq("박연말 배너", r3.tax_banner && r3.tax_banner.code, "over_threshold");
      t.eq("박연말 추천 배너(ZENITH 바우처 가정 67%라 빠짐)", r3.rec_banner && r3.rec_banner.product_code, "IM_TRAVEL");
      [r1, r2, r3].forEach(function (r, i) {
        var held = (custOf(t.env, cache, "p" + (i + 1)).cards || []).map(function (k) { return k.product_code; });
        t.ok("p" + (i + 1) + " 추천 배너는 없는 카드", !r.rec_banner || held.indexOf(r.rec_banner.product_code) < 0, r.rec_banner && r.rec_banner.product_code);
      });
    } },
    { id: "INT-P1-FILL", title: "김실적 K-패스(12-12 N10): 월말 예상 25~28만 < 30만이라 fill_needed, 채우면 다음 달 예상 혜택 > 0, 지금 추세면 0. A 체크는 올라갈 구간 없음", fn: function (t, cache) {
      t.needRule("IM_KPASS_CREDIT");
      var c = custOf(t.env, cache, "p1");
      var ctx = t.ctx({ ai: null });
      var txns = t.txns(c, ctx);
      var r = t.E.calcFillBenefit(byId(c.cards, "product_code", "IM_KPASS_CREDIT"), txns, "2026-12", ctx);
      t.eq("상태", r.state, "fill_needed");
      t.range("월말 예상", r.trend_recognized, 250000, 280000);
      t.ok("채우면 > 0", r.if_met.assumed > 0, r.if_met.assumed);
      t.eq("지금 추세", r.if_trend.assumed, 0);
      t.eq("A 체크", t.E.calcFillBenefit(byId(c.cards, "product_code", "IM_A_CHECK"), txns, "2026-12", ctx).state, "no_next_tier");
    } },
    { id: "INT-AI-FORECAST", title: "AI 결과(tools/ai_build.js) 월말 예측: 김실적 K-패스는 정기결제·요일·월급일 방식, 21일 SKT 통신요금을 정기결제로 찾음, 월말 예상 25~28만이라 그대로 부족 예상(fill_needed)", fn: function (t, cache) {
      t.needRule("IM_KPASS_CREDIT");
      if (!t.env.ai || !t.env.ai.forecast) t.skip("ai/outputs.js 없음 (node tools/ai_build.js)");
      var c = custOf(t.env, cache, "p1");
      var ctx = t.ctx();
      var card = byId(c.cards, "product_code", "IM_KPASS_CREDIT");
      var f = t.E.forecastMonthEnd(card, t.txns(c, ctx), ctx);
      t.eq("방식", f.method, "recurring+weekday+payday");
      t.eq("단순 추정 아님", f.simple_estimate, false);
      t.range("월말 예상", f.month_end_recognized, 250000, 280000);
      var row = t.env.ai.forecast.filter(function (x) { return x.card_id === card.card_id; })[0];
      var perf = t.E.calcPerformance(card, t.txns(c, ctx), "2026-12", ctx);
      t.ok("남은 정기결제·패턴만큼 승인 예상이 지금보다 큼", row && row.expected_total > perf.approved_total, row && row.expected_total);
      t.eq("채우기 상태", t.E.calcFillBenefit(card, t.txns(c, ctx), "2026-12", ctx).state, "fill_needed");
    } },
    { id: "INT-AI-CATEGORY", title: "AI 가맹점 분류: 키워드에 없는 노브랜드버거 → 패스트푸드(가정), 신뢰도 0.6인 효자청과는 미분류 유지, 키워드로 분류되는 가맹점은 AI 결과에 없음", fn: function (t, cache) {
      if (!t.env.ai || !t.env.ai.merchant_category) t.skip("ai/outputs.js 없음 (node tools/ai_build.js)");
      var ctx = t.ctx();
      var a = t.E.categorize("노브랜드버거 수성못점", ctx);
      t.eq("노브랜드버거", [a.code, a.source, a.certainty], ["FASTFOOD", "ai", "assumed"]);
      var b = t.E.categorize("효자청과", ctx);
      t.eq("효자청과", [b.code, b.certainty], ["UNCLASSIFIED", "unknown"]);
      var kw = t.env.ai.merchant_category.filter(function (m) { return t.E.categorize(m.merchant_name, t.ctx({ ai: null })).source === "keyword"; });
      t.eq("키워드 가맹점 덮어쓰기 없음", kw.length, 0);
    } },
    { id: "INT-AI-SCENES", title: "AI 결과를 켜도 핵심 장면 그대로: 이소비 트래블 269,150원 1위, 박연말 분류 못한 결제 2건(효자청과 등)·소득공제 결과는 AI 없을 때와 같음", fn: function (t, cache) {
      if (!t.env.ai) t.skip("ai/outputs.js 없음 (node tools/ai_build.js)");
      var on = t.ctx(), off = t.ctx({ ai: null });
      var r = t.E.recommendCards(custOf(t.env, cache, "p2"), on);
      var top = (r.ranking || [])[0];
      t.eq("이소비 1위", top && [top.product_code, top.annual_net.confirmed + top.annual_net.assumed], ["IM_TRAVEL", 269150]);
      var p3 = custOf(t.env, cache, "p3");
      var y1 = t.E.calcYearEndTax(p3, on), y0 = t.E.calcYearEndTax(p3, off);
      t.eq("박연말 판단 보류", y1.pending && [y1.pending.count, y1.pending.amount], y0.pending && [y0.pending.count, y0.pending.amount]);
      t.eq("박연말 판단 보류 건수", y1.pending && y1.pending.count, 2);
      t.eq("박연말 공제 결과 같음", JSON.stringify(y1.deduction || y1.result || null), JSON.stringify(y0.deduction || y0.result || null));
    } },
    { id: "INT-P4-CEO", title: "최대표(개인사업자, 12-17): 대표님 카드가 신용 후보에 들고(발급 대상), ZENITH와 차이가 3만 원 이내라 close_call이 생김. 근로소득이 없어 카드 소득공제 계산은 NO_WAGE_INCOME, 홈 연말정산 배너 없음", fn: function (t, cache) {
      t.needRule("IM_CEO");
      var c = custOf(t.env, cache, "p4");
      var ctx = t.ctx();
      var r = t.E.recommendCards(c, ctx);
      var credit = byId(r.groups, "group_id", "credit");
      t.ok("대표님 카드 신용 후보", credit.product_codes.indexOf("IM_CEO") >= 0 && credit.product_codes.indexOf("IM_CEO") <= 1, credit.product_codes.slice(0, 3));
      t.eq("not_eligible 없음", (r.not_eligible || []).length, 0);
      t.ok("1·2위 차이 작음 → close_call", !!credit.explain.close_call, credit.explain.runner_up && credit.explain.runner_up.diff);
      t.eq("기준 3개", credit.explain.close_call && credit.explain.close_call.factors.map(function (f) { return f.code; }), ["CLOSE_CONFIRMED", "CLOSE_ANNUAL_FEE", "CLOSE_REQUIREMENT"]);
      var y = t.E.calcYearEndTax(c, ctx);
      t.eq("소득공제", [y.ok, y.error_code], [false, "NO_WAGE_INCOME"]);
      t.eq("홈 연말정산 배너", t.E.homeNotices(c, ctx).tax_banner, null);
    } },
    { id: "INT-P5-STUDENT", title: "정새내(차 없는 대학생, 12-17): 신용 1위 어디로든 그린(공유 모빌리티·버스·고속버스·커피). 대표님 카드는 발급 대상 아님(not_eligible). 체크 1·2위(A 체크·똑디) 차이가 작아 close_call, 연회비·실적 조건은 같고 확정분은 1위 편", fn: function (t, cache) {
      t.needRule("IM_GREEN_ANYWHERE");
      var c = custOf(t.env, cache, "p5");
      var r = t.E.recommendCards(c, t.ctx());
      t.eq("신용 1위", byId(r.groups, "group_id", "credit").best, "IM_GREEN_ANYWHERE");
      t.eq("not_eligible", (r.not_eligible || []).map(function (x) { return x.product_code; }), ["IM_CEO"]);
      var check = byId(r.groups, "group_id", "check");
      var cc = check.explain.close_call;
      t.ok("체크 close_call", !!cc, check.explain.runner_up && check.explain.runner_up.diff);
      t.eq("기준 편", cc && cc.factors.map(function (f) { return f.code + ":" + f.favors; }), ["CLOSE_CONFIRMED:best", "CLOSE_ANNUAL_FEE:same", "CLOSE_REQUIREMENT:same"]);
    } },
    { id: "INT-P6-EV", title: "한충전(전기차 직장인, 12-17): 신용 1위 어디로든 그린이고 2위와 차이가 커서 close_call 없음. 혜택 중 전기차 충전 영역이 가장 큼. 근로소득이 있어 연말정산 계산됨", fn: function (t, cache) {
      t.needRule("IM_GREEN_ANYWHERE");
      var c = custOf(t.env, cache, "p6");
      var ctx = t.ctx();
      var r = t.E.recommendCards(c, ctx);
      var credit = byId(r.groups, "group_id", "credit");
      t.eq("신용 1위·close_call", [credit.best, credit.explain.close_call], ["IM_GREEN_ANYWHERE", null]);
      var g = byId(r.ranking, "product_code", "IM_GREEN_ANYWHERE");
      t.eq("가장 큰 혜택 영역", g.by_category && g.by_category[0] && g.by_category[0].category, "EV_CHARGING");
      t.ok("연말정산 계산", t.E.calcYearEndTax(c, ctx).ok === true);
    } },
    { id: "INT-P7-SHOPPER", title: "오쇼핑(백화점 단골·체크카드만, 12-17): 체크 1위 현대백화점 체크이고 가장 큰 혜택 영역은 백화점. 판매 확인 전 카드라 규칙 status draft", fn: function (t, cache) {
      t.needRule("IM_HYUNDAI_DEPT_CHECK");
      var c = custOf(t.env, cache, "p7");
      var r = t.E.recommendCards(c, t.ctx());
      t.eq("체크 1위", byId(r.groups, "group_id", "check").best, "IM_HYUNDAI_DEPT_CHECK");
      var h = byId(r.ranking, "product_code", "IM_HYUNDAI_DEPT_CHECK");
      t.eq("가장 큰 혜택 영역", h.by_category && h.by_category[0] && h.by_category[0].category, "DEPARTMENT");
    } },
    { id: "INT-CLOSE-CALL-SCENES", title: "차이 작을 때 기준(12-17)은 순위를 바꾸지 않음: 이소비 신용 트래블 1위(차이 35,090 → close_call 없음), 박연말 신용 ZENITH 1위 그대로이고 close_call 3개 기준은 모두 트래블 편(leans runner_up)", fn: function (t, cache) {
      var ctx = t.ctx();
      var p2 = byId(t.E.recommendCards(custOf(t.env, cache, "p2"), ctx).groups, "group_id", "credit").explain;
      t.eq("이소비", [p2.best, p2.close_call], ["IM_TRAVEL", null]);
      var p3 = byId(t.E.recommendCards(custOf(t.env, cache, "p3"), ctx).groups, "group_id", "credit").explain;
      t.eq("박연말 1위", p3.best, "IM_ZENITH");
      t.eq("박연말 기준", p3.close_call && p3.close_call.leans, "runner_up");
    } },
    { id: "INT-P2-OCT-TIER", title: "이소비 9월 고액 소비 → K-패스 신용 10월 60만 구간 (V3 2-4 C)", fn: function (t, cache) {
      t.needRule("IM_KPASS_CREDIT");
      var c = custOf(t.env, cache, "p2");
      var ctx = t.ctx();
      var s = t.E.simulateCard("IM_KPASS_CREDIT", t.txns(c, ctx), ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"], ctx);
      var oct = byId(s.monthly, "month", "2026-10");
      t.eq("10월 구간", oct && oct.tier_id, "T60");
    } },
    { id: "INT-P1-DAILY-ONCE", title: "김실적 A 체크 12/9 통합 1일 1회: 스타벅스는 할인, 같은 날 GS25는 제외 (V3 1-4)", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p1");
      var ctx = t.ctx({ ai: null });
      var r = t.E.calcBenefit(byId(c.cards, "card_id", "C001"), t.txns(c, ctx), "2026-12", ctx);
      t.eq("12월 A 체크 구간", r.tier_id, "T30");
      var day = (r.txn_trace || []).filter(function (x) { return /^C001-.*-20261209/.test(x.approval_id) && x.benefit_id; });
      // 생성기가 고정으로 넣은 두 건(V3 1-4 예: 스타벅스 12,000 + GS25 11,000)만 본다
      var first = day.filter(function (x) { return x.benefit_id === "COFFEE" && x.base_amt === 12000; })[0];
      var second = day.filter(function (x) { return x.benefit_id === "CVS" && x.base_amt === 11000; })[0];
      t.ok("12/9 스타벅스 할인 > 0", first && first.applied_amount > 0, first && first.applied_amount);
      t.eq("12/9 GS25 근거 코드", second && second.reason_code, "CAP_CARD_DAILY_COUNT");
    } },
    { id: "INT-P1-ACHECK-NOV", title: "김실적 A 체크 11월 인정 실적 30만 이상 (12월 혜택 구간 유지, V3 1-3·1-5 C)", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p1");
      var ctx = t.ctx({ ai: null });
      t.range("11월 인정 실적", sum(t.E.calcPerformance(byId(c.cards, "card_id", "C001"), t.txns(c, ctx), "2026-11", ctx).recognized), 300000, null);
    } },
    { id: "INT-P2-SHORT-CAP", title: "이소비: 실적 미달(하위 구간) 달과 한도 도달 달이 모두 있음 (V3 2-4 C)", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p2");
      var ctx = t.ctx();
      var r = t.E.recommendCards(c, ctx);
      var short = 0, cap = 0;
      (r.ranking || []).filter(function (x) { return x.ok; }).forEach(function (x) {
        var top = (t.env.rules.cards.cards.filter(function (k) { return k.product_code === x.product_code; })[0].tiers || []).length;
        x.monthly.forEach(function (m) {
          var idx = (t.env.rules.cards.cards.filter(function (k) { return k.product_code === x.product_code; })[0].tiers || []).map(function (tt) { return tt.id; }).indexOf(m.tier_id);
          if (idx < top - 1) short += 1;
          if (m.cap_hits.length) cap += 1;
        });
      });
      t.ok("하위 구간(최상위 미달) 달 수 ≥ 1", short >= 1, short);
      t.ok("한도 도달 달 수 ≥ 1", cap >= 1, cap);
    } },
    { id: "INT-P2-GROUPS", title: "유형별 추천(recommendCards.groups, 12-08 회의 E1): 신용 best = 트래블, 체크 best = A 체크, 묶음 합 = 추천 결과 수, 묶음 안 순서 = 전체 순서", fn: function (t, cache) {
      var r = t.E.recommendCards(custOf(t.env, cache, "p2"), t.ctx());
      var g = r.groups || [];
      var credit = byId(g, "group_id", "credit"), check = byId(g, "group_id", "check");
      t.eq("신용 best", credit && credit.best, "IM_TRAVEL");
      t.eq("체크 best", check && check.best, "IM_A_CHECK");
      var okCodes = (r.ranking || []).filter(function (x) { return x.ok; }).map(function (x) { return x.product_code; });
      t.eq("묶음 합", (credit ? credit.product_codes.length : 0) + (check ? check.product_codes.length : 0), okCodes.length);
      t.eq("신용 묶음 순서 = 전체 순서", credit && credit.product_codes, okCodes.filter(function (c) { return credit.product_codes.indexOf(c) >= 0; }));
    } },
    { id: "INT-P2-GROUPS-CONFIG", title: "유형 묶음은 가정값 recommend_groups로만 정함: 하나로 묶으면 best = 전체 1위, 체크만 두면 묶음 1개", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p2");
      var ctxAll = t.withA(t.ctx(), "recommend_groups", [{ id: "all", types: ["credit", "check"] }]);
      var r = t.E.recommendCards(c, ctxAll);
      t.eq("묶음 수", (r.groups || []).length, 1);
      t.eq("best = 전체 1위", r.groups[0].best, r.ranking[0].product_code);
      var r2 = t.E.recommendCards(c, t.withA(t.ctx(), "recommend_groups", [{ id: "check", types: ["check"] }]));
      t.eq("체크만", (r2.groups || []).map(function (x) { return x.group_id + ":" + x.best; }).join(","), "check:IM_A_CHECK");
    } },
    { id: "INT-EXPLAIN-P1", title: "추천 근거(12-17 피그마 V3-3) 김실적 신용: 트래블 − UntacT = 40,800, 통신비 자동이체 가정 45,000, 자동이체를 빼면 UntacT가 4,200 앞섬", fn: function (t, cache) {
      var r = t.E.recommendCards(custOf(t.env, cache, "p1"), t.ctx());
      var ex = byId(r.groups, "group_id", "credit").explain;
      t.eq("1위", ex.best, "IM_TRAVEL");
      t.eq("2위·차이", [ex.runner_up.product_code, ex.runner_up.diff], ["IM_UNTACT", 40800]);
      t.eq("조건", ex.conditions.map(function (c) { return c.code + ":" + c.amount; }), ["REC_AUTOPAY:45000"]);
      t.eq("빼면", [ex.without.code, ex.without.best_net, ex.without.winner, ex.without.margin], ["REC_AUTOPAY", 153580, "IM_UNTACT", 4200]);
      var ck = byId(r.groups, "group_id", "check").explain;
      t.eq("체크 2위·차이", [ck.runner_up.product_code, ck.runner_up.diff], ["IM_KPASS_CHECK", 43982]);
      t.eq("체크 빼면 없음", ck.without, null);
    } },
    { id: "INT-EXPLAIN-P2", title: "추천 근거 이소비 신용: 트래블 269,150 − UntacT 234,060 = 35,090, 가정 = 자동이체 58,300 + 나머지 64,980(합 = 가정분 123,280), 자동이체 빼면 210,850 → UntacT +23,210", fn: function (t, cache) {
      var r = t.E.recommendCards(custOf(t.env, cache, "p2"), t.ctx());
      var ex = byId(r.groups, "group_id", "credit").explain;
      var tr = byId(r.ranking, "product_code", "IM_TRAVEL");
      t.eq("2위·차이", [ex.runner_up.product_code, ex.runner_up.diff], ["IM_UNTACT", 35090]);
      t.eq("조건", ex.conditions.map(function (c) { return c.code + ":" + c.amount; }), ["REC_AUTOPAY:58300", "REC_ASSUMED_OTHER:64980"]);
      t.eq("조건 합 = 가정분", ex.conditions.reduce(function (a, c) { return a + c.amount; }, 0), tr.annual_net.assumed);
      t.eq("빼면", [ex.without.best_net, ex.without.winner, ex.without.margin], [210850, "IM_UNTACT", 23210]);
      t.eq("체크 A체크 − 똑디", byId(r.groups, "group_id", "check").explain.runner_up.diff, 13938);
    } },
    { id: "INT-EXPLAIN-P3", title: "추천 근거 박연말 신용: ZENITH 240,710 − 트래블 233,540 = 7,170, 마일 138,030(9,202마일 × 15원)·바우처 100,000, 바우처 빼면 140,710 → 트래블 +92,830. 조건 목록이 비면 빼 보기 없음. AI 결과(ai/outputs.js)를 켜면 새로 분류된 가맹점 마일로 ZENITH 242,060·차이 8,520·마일 139,380(9,292마일)·빼면 142,060 → 트래블 +91,480 (AI 줄 12-17)", fn: function (t, cache) {
      var c = custOf(t.env, cache, "p3");
      var cases = [{ name: "AI 없음 ", ctx: t.ctx({ ai: null }), v: [7170, 138030, 9202, 140710, 92830] }];
      if (t.env.ai && t.env.ai.merchant_category) cases.push({ name: "AI 켬 ", ctx: t.ctx(), v: [8520, 139380, 9292, 142060, 91480] });
      cases.forEach(function (k) {
        var r = t.E.recommendCards(c, k.ctx);
        var ex = byId(r.groups, "group_id", "credit").explain;
        t.eq(k.name + "2위·차이", [ex.runner_up.product_code, ex.runner_up.diff], ["IM_TRAVEL", k.v[0]]);
        t.eq(k.name + "조건", ex.conditions.map(function (x) { return x.code + ":" + x.amount; }), ["REC_MILEAGE:" + k.v[1], "REC_VOUCHER:100000"]);
        t.eq(k.name + "마일", [ex.conditions[0].params.miles, ex.conditions[0].params.mile_value_krw], [k.v[2], 15]);
        t.eq(k.name + "빼면", [ex.without.code, ex.without.best_net, ex.without.winner, ex.without.margin], ["REC_VOUCHER", k.v[3], "IM_TRAVEL", k.v[4]]);
        t.eq(k.name + "체크 A체크 − 똑디", byId(r.groups, "group_id", "check").explain.runner_up.diff, 39750);
      });
      var r2 = t.E.recommendCards(c, t.withA(t.ctx(), "recommend_explain_conditions", []));
      t.eq("조건 없음 → 빼 보기 없음", byId(r2.groups, "group_id", "credit").explain.without, null);
    } },
    { id: "INT-P2-NEXT-MONTH", title: "이소비 다음 달 예상 혜택(E2): 대상 2027-01, 근거 6~11월, 값 = 6개월 (월 혜택 + 마일 환산) 평균 버림, 전부 가정분 (12-14 피드백: 3 → 6개월)", fn: function (t, cache) {
      var r = t.E.recommendCards(custOf(t.env, cache, "p2"), t.ctx());
      var tr = byId(r.ranking, "product_code", "IM_TRAVEL");
      var nm = tr && tr.next_month;
      t.eq("대상 월", nm && nm.month, "2027-01");
      t.eq("근거 월", nm && nm.basis_months, ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"]);
      var last6 = tr.monthly.slice(-6);
      var expect = Math.floor(last6.reduce(function (a, m) { return a + sum(m.benefit) + sum(m.mileage); }, 0) / 6);
      t.eq("금액", nm && nm.amount, { confirmed: 0, assumed: expect });
      t.ok("모든 추천 카드에 next_month", (r.ranking || []).filter(function (x) { return x.ok; }).every(function (x) { return x.next_month && x.next_month.amount.confirmed === 0; }));
    } },
    { id: "INT-P3-PENDING", title: "박연말 미확정 1.5만 원이 판단 보류로 따로 잡힘", fn: function (t, cache) {
      var r = cache.__tax || t.E.calcYearEndTax(custOf(t.env, cache, "p3"), t.ctx());
      t.eq("판단 보류 금액", r.pending && r.pending.amount, 15000);
    } }
  ];

  // ---------------------------------------------------------------- 실행
  function runOne(env, def, fn) {
    var checks = [];
    var t = makeTool(env, checks);
    var res = { tab: def.tab, section: def.section, id: def.id, title: def.title, checks: checks };
    try {
      fn(t);
      if (!checks.length) {
        res.status = "fail";
        res.error = "검사 항목 없음";
      } else {
        res.status = checks.every(function (c) { return c.pass; }) ? "pass" : "fail";
      }
    } catch (e) {
      if (e instanceof Skip) {
        res.status = "skip";
        res.error = e.reason;
      } else {
        res.status = "fail";
        res.error = (e && e.message) || String(e);
      }
    }
    return res;
  }

  function run(env) {
    var out = [];
    var skipIds = env.skip || {};
    SUITE.forEach(function (def) {
      if (skipIds[def.id]) {
        out.push({ tab: def.tab, section: def.section, id: def.id, title: def.title, checks: [], status: "skip", error: skipIds[def.id] });
        return;
      }
      out.push(runOne(env, def, def.fn));
    });
    var cache = {};
    (env.expected || []).forEach(function (row) {
      var def = { tab: "integration", section: "expected_results.csv", id: row.test_id, title: row.item };
      if (skipIds[row.test_id]) {
        out.push({ tab: def.tab, section: def.section, id: def.id, title: def.title, checks: [], status: "skip", error: skipIds[row.test_id] });
        return;
      }
      var h = handlerFor(row.test_id);
      if (!h) {
        out.push({ tab: def.tab, section: def.section, id: def.id, title: def.title, checks: [], status: "skip", error: "통합 테스트 처리기 없음" });
        return;
      }
      out.push(runOne(env, def, function (t) { h(t, row, cache); }));
    });
    if (!env.expected || !env.expected.length) {
      out.push({ tab: "integration", section: "expected_results.csv", id: "INT-CSV", title: "expected_results 읽기", checks: [], status: "fail", error: "expected_results가 없음 (node tools/validate.js 로 tests/expected_results.js 생성)" });
    }
    EXTRA_INTEGRATION.forEach(function (x) {
      var def = { tab: "integration", section: "시연 장면", id: x.id, title: x.title };
      if (skipIds[x.id]) {
        out.push({ tab: def.tab, section: def.section, id: def.id, title: def.title, checks: [], status: "skip", error: skipIds[x.id] });
        return;
      }
      out.push(runOne(env, def, function (t) { x.fn(t, cache); }));
    });
    return out;
  }

  var TEST_CASES = { run: run, suite: SUITE, add: test, util: { sum: sum, byId: byId, clone: clone }, rankingString: rankingString };
  if (typeof module !== "undefined" && module.exports) module.exports = TEST_CASES;
  if (root) root.TEST_CASES = TEST_CASES;
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null));

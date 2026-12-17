/*
 * tests/cases_cards.js — P1·P2 카드 8종 규칙 단위 테스트 (손 검산, docs/cards_rules_spec.md 2부 기준)
 *
 * rules/cards.js에 해당 카드 규칙이 없으면 자동 skip (questions.md Q1).
 * 혜택 id·구간 id는 cards.js를 쓸 때 정해지므로, 가능한 한 합계(total)·마일 수·연간 항목만 검사한다.
 * 기대값은 상품안내장 요약(SP 2부)으로 손 검산한 값이다. 엔진 결과에 맞춰 고치지 않는다.
 * 전제: 채널 정보가 없으므로 기본 정책(assumed)상 채널 조건 할인은 가정분으로 계산된다. 합계는 확정+가정.
 */
(function (root) {
  "use strict";
  var TC = root && root.TEST_CASES;
  if (!TC) return;
  var test = TC.add;
  var sum = TC.util.sum;

  function nov(card, amount) {
    return [card, "2026-11-10T12:00:00", amount, "한식당 범어점"];
  }
  function discountOnly(r) {
    return sum(r.total) - (r.mileage_amount ? sum(r.mileage_amount) : 0);
  }

  // ------------------------------------------------------------ ④ iM 트래블 (신용, 30만/60만, 영역별 1일 1회)
  test("rule", "트래블", "TR1", "영역별 1일 1회 + 일상A 그룹 한도 5,000: 쿠팡 3,000 / 같은 날 쿠팡 0 / 배민 3,000→2,000", function (t) {
    t.needRule("IM_TRAVEL");
    var c = t.cust([t.card("C4", "IM_TRAVEL", "credit")], [
      nov("C4", 350000),
      ["C4", "2026-12-02T12:00:00", 30000, "쿠팡"],
      ["C4", "2026-12-02T20:00:00", 25000, "쿠팡"],
      ["C4", "2026-12-03T19:00:00", 30000, "배달의민족"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C4", "2026-12").total), 5000);
  });
  test("rule", "트래블", "TR2", "요기요는 비대상, 스타벅스 15,000×10% = 1,500", function (t) {
    t.needRule("IM_TRAVEL");
    var c = t.cust([t.card("C4", "IM_TRAVEL", "credit")], [
      nov("C4", 350000),
      ["C4", "2026-12-02T19:00:00", 30000, "요기요"],
      ["C4", "2026-12-03T09:00:00", 15000, "스타벅스 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C4", "2026-12").total), 1500);
  });
  test("rule", "트래블", "TR3", "후불교통은 실적 인정(25만+6만=31만 → 30만 구간), 여행 NOL 10만×5% = 5,000(한도)", function (t) {
    t.needRule("IM_TRAVEL");
    var c = t.cust([t.card("C4", "IM_TRAVEL", "credit")], [
      ["C4", "2026-11-05T12:00:00", 250000, "한식당 범어점"],
      ["C4", "2026-11-06T00:00:00", 60000, "후불교통(지하철)", { status: "no_approval" }],
      ["C4", "2026-12-04T21:00:00", 100000, "NOL"]
    ]);
    t.eq("11월 인정 실적", sum(t.perf(c, "C4", "2026-11").recognized), 310000);
    t.eq("합계", sum(t.benefit(c, "C4", "2026-12").total), 5000);
  });

  // ------------------------------------------------------------ ⑤ iM LIVING (신용, 30만/60만)
  test("rule", "LIVING", "LV1", "통신 자동납부 SKT 55,000×10% = 5,500 → 공과금·통신 한도 5,000", function (t) {
    t.needRule("IM_LIVING");
    var c = t.cust([t.card("C5", "IM_LIVING", "credit")], [
      nov("C5", 350000),
      ["C5", "2026-12-05T00:00:00", 55000, "SKT", { status: "no_approval" }]
    ]);
    t.eq("합계", sum(t.benefit(c, "C5", "2026-12").total), 5000);
  });
  test("rule", "LIVING", "LV2", "스트리밍 넷플릭스 17,000×30% = 5,100 → 한도 3,000", function (t) {
    t.needRule("IM_LIVING");
    var c = t.cust([t.card("C5", "IM_LIVING", "credit")], [
      nov("C5", 350000),
      ["C5", "2026-12-05T03:00:00", 17000, "넷플릭스"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C5", "2026-12").total), 3000);
  });
  test("rule", "LIVING", "LV3", "대형마트 건당 3만: 이마트 29,000 → 0, 40,000×5% = 2,000", function (t) {
    t.needRule("IM_LIVING");
    var c = t.cust([t.card("C5", "IM_LIVING", "credit")], [
      nov("C5", 350000),
      ["C5", "2026-12-05T15:00:00", 29000, "이마트 성서점"],
      ["C5", "2026-12-06T15:00:00", 40000, "이마트 성서점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C5", "2026-12").total), 2000);
  });

  // ------------------------------------------------------------ ⑥ iM UntacT (신용, 30만/60만, 간편결제·배달 통합 1일 1회)
  test("rule", "UntacT", "UT1", "간편결제 가맹점명(네이버페이) 30,000×10% = 3,000 (다른 카드와 달리 할인 대상)", function (t) {
    t.needRule("IM_UNTACT");
    var c = t.cust([t.card("C6", "IM_UNTACT", "credit")], [
      nov("C6", 350000),
      ["C6", "2026-12-05T12:00:00", 30000, "네이버페이"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C6", "2026-12").total), 3000);
  });
  // 12-08 PDF 6쪽 확인: "대상 간편결제 서비스 통합 1일 1회", "대상 배달 앱 통합 1일 1회" = 영역별(영역 안 가맹점끼리 통합) 1일 1회.
  // 어젯밤 초안의 카드 전체 1일 1회 해석(기대 3,000)은 원문과 달라 고침 (questions.md Q18)
  test("rule", "UntacT", "UT2", "영역별 통합 1일 1회: 같은 날 네이버페이 + 카카오페이 + 배달의민족 → 간편결제 첫 건 3,000 + 배달 3,000 = 6,000", function (t) {
    t.needRule("IM_UNTACT");
    var c = t.cust([t.card("C6", "IM_UNTACT", "credit")], [
      nov("C6", 350000),
      ["C6", "2026-12-05T10:00:00", 30000, "네이버페이"],
      ["C6", "2026-12-05T12:00:00", 30000, "카카오페이"],
      ["C6", "2026-12-05T19:00:00", 30000, "배달의민족"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C6", "2026-12").total), 6000);
  });
  test("rule", "UntacT", "UT3", "스트리밍 30%: 멜론 3,270 + 넷플릭스 5,100 → 영역 한도 5,000", function (t) {
    t.needRule("IM_UNTACT");
    var c = t.cust([t.card("C6", "IM_UNTACT", "credit")], [
      nov("C6", 350000),
      ["C6", "2026-12-05T03:00:00", 10900, "멜론"],
      ["C6", "2026-12-06T03:00:00", 17000, "넷플릭스"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C6", "2026-12").total), 5000);
  });

  test("rule", "UntacT", "UT4", "업종별 연간 혜택(simulateCard.by_category, 12-08): UT2 거래를 12월 한 달로 시뮬레이션 → 배달 3,000×12 = 36,000, 간편결제 3,000×12 = 36,000, 합계 = 월 혜택 연간 환산", function (t) {
    t.needRule("IM_UNTACT");
    var c = t.cust([t.card("C6", "IM_UNTACT", "credit")], [
      nov("C6", 350000),
      ["C6", "2026-12-05T10:00:00", 30000, "네이버페이"],
      ["C6", "2026-12-05T12:00:00", 30000, "카카오페이"],
      ["C6", "2026-12-05T19:00:00", 30000, "배달의민족"]
    ]);
    var ctx = t.ctx();
    var r = t.E.simulateCard("IM_UNTACT", t.txns(c, ctx), ["2026-12"], ctx);
    var cats = (r.by_category || []).map(function (x) { return x.category + ":" + sum(x.amount); }).join(", ");
    t.eq("업종별", cats, "DELIVERY:36000, EASY_PAY_PG:36000");
    var total = (r.by_category || []).reduce(function (a, x) { return a + sum(x.amount); }, 0);
    t.eq("업종별 합계 = 월 혜택 연간", total, sum(r.items.monthly_benefit));
  });

  // 다음 달 예상 혜택 (simulateCard.next_month, 12-08 회의 · step5_plan E2): 최근 N개월(next_month_avg_months) 월 혜택 평균, 전부 가정분
  test("rule", "UntacT", "NM1", "다음 달 예상 혜택: UT2 거래를 12월 한 달로 시뮬레이션 → 12월 혜택 6,000 ÷ 1 = 6,000(가정), 대상 월 = 기준일 다음 달 2027-01", function (t) {
    t.needRule("IM_UNTACT");
    var c = t.cust([t.card("C6", "IM_UNTACT", "credit")], [
      nov("C6", 350000),
      ["C6", "2026-12-05T10:00:00", 30000, "네이버페이"],
      ["C6", "2026-12-05T12:00:00", 30000, "카카오페이"],
      ["C6", "2026-12-05T19:00:00", 30000, "배달의민족"]
    ]);
    var ctx = t.ctx();
    var r = t.E.simulateCard("IM_UNTACT", t.txns(c, ctx), ["2026-12"], ctx);
    t.eq("금액", r.next_month && r.next_month.amount, { confirmed: 0, assumed: 6000 });
    t.eq("대상 월", r.next_month && r.next_month.month, "2027-01");
    t.eq("근거 월", r.next_month && r.next_month.basis_months, ["2026-12"]);
  });
  test("rule", "UntacT", "NM2", "다음 달 예상 혜택 평균 개월 수: 11월(전월 10월 실적 0 → 구간 없음 → 0원) + 12월 6,000 → 2개월 평균 3,000 / 1개월로 바꾸면 6,000", function (t) {
    t.needRule("IM_UNTACT");
    var c = t.cust([t.card("C6", "IM_UNTACT", "credit")], [
      nov("C6", 350000),
      ["C6", "2026-12-05T10:00:00", 30000, "네이버페이"],
      ["C6", "2026-12-05T12:00:00", 30000, "카카오페이"],
      ["C6", "2026-12-05T19:00:00", 30000, "배달의민족"]
    ]);
    var ctx = t.ctx();
    var r = t.E.simulateCard("IM_UNTACT", t.txns(c, ctx), ["2026-11", "2026-12"], ctx);
    t.eq("11월 혜택", sum(r.monthly[0].benefit), 0);
    t.eq("2개월 평균", r.next_month && r.next_month.amount, { confirmed: 0, assumed: 3000 });
    var ctx1 = t.withA(ctx, "next_month_avg_months", 1);
    var r1 = t.E.simulateCard("IM_UNTACT", t.txns(c, ctx1), ["2026-11", "2026-12"], ctx1);
    t.eq("1개월", r1.next_month && r1.next_month.amount, { confirmed: 0, assumed: 6000 });
  });

  // ------------------------------------------------------------ ⑦ 똑디 체크 (체크, 30만/50만, 통합 월 한도 7천/1.2만, 비교통)
  test("rule", "똑디 체크", "DD1", "영화 정액 3,000 월 1회(두 번째 0) + 커피 6,000×5% = 300", function (t) {
    t.needRule("IM_DDOKDI_CHECK");
    var c = t.cust([t.card("C7", "IM_DDOKDI_CHECK", "check")], [
      nov("C7", 350000),
      ["C7", "2026-12-05T19:00:00", 12000, "CGV 대구점"],
      ["C7", "2026-12-12T19:00:00", 15000, "CGV 대구점"],
      ["C7", "2026-12-06T09:00:00", 6000, "스타벅스 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C7", "2026-12").total), 3300);
  });
  test("rule", "똑디 체크", "DD2", "통합 월 한도 7,000: 영화 3,000 + 통신 3,000 + 잡화 3,000 → 7,000", function (t) {
    t.needRule("IM_DDOKDI_CHECK");
    var c = t.cust([t.card("C7", "IM_DDOKDI_CHECK", "check")], [
      nov("C7", 350000),
      ["C7", "2026-12-03T19:00:00", 12000, "CGV 대구점"],
      ["C7", "2026-12-04T00:00:00", 60000, "SKT", { status: "no_approval" }],
      ["C7", "2026-12-05T15:00:00", 60000, "올리브영 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C7", "2026-12").total), 7000);
  });
  test("rule", "똑디 체크", "DD3", "후불교통: 실적 제외(28만 → 구간 없음) + 추천 시 이전 대상에서 제외(transit_payable: false)", function (t) {
    t.needRule("IM_DDOKDI_CHECK");
    var c = t.cust([t.card("C7", "IM_DDOKDI_CHECK", "check")], [
      ["C7", "2026-11-05T12:00:00", 280000, "한식당 범어점"],
      ["C7", "2026-11-06T00:00:00", 50000, "후불교통(지하철)", { status: "no_approval" }],
      ["C7", "2026-12-03T00:00:00", 30000, "후불교통(버스)", { status: "no_approval" }]
    ]);
    t.eq("11월 인정 실적", sum(t.perf(c, "C7", "2026-11").recognized), 280000);
    var ctx = t.ctx();
    var s = t.E.simulateCard("IM_DDOKDI_CHECK", t.txns(c, ctx), ["2026-12"], ctx);
    t.eq("이전 제외 건수", s.not_transferred && s.not_transferred.count, 1);
    t.eq("이전 제외 금액", s.not_transferred && s.not_transferred.amount, 30000);
  });

  // ------------------------------------------------------------ ⑧ iM Z 체크 (체크, 조건 없음, 0.2% 캐시백)
  test("rule", "Z 체크", "Z1", "실적 조건 없음: 한식당 100,000×0.2% = 200 (확정)", function (t) {
    t.needRule("IM_Z_CHECK");
    var c = t.cust([t.card("C8", "IM_Z_CHECK", "check")], [["C8", "2026-12-03T12:00:00", 100000, "한식당 범어점"]]);
    t.eq("합계", t.benefit(c, "C8", "2026-12").total, { confirmed: 200, assumed: 0 });
    t.eq("실적 상태", t.perf(c, "C8", "2026-12").state, "no_requirement");
  });
  test("rule", "Z 체크", "Z2", "캐시백 제외: 후불교통 30,000·모바일상품권 50,000 → 0", function (t) {
    t.needRule("IM_Z_CHECK");
    var c = t.cust([t.card("C8", "IM_Z_CHECK", "check")], [
      ["C8", "2026-12-03T00:00:00", 30000, "후불교통(버스)", { status: "no_approval" }],
      ["C8", "2026-12-04T12:00:00", 50000, "모바일상품권 선물하기"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C8", "2026-12").total), 0);
  });
  test("rule", "Z 체크", "Z3", "원 단위 버림: 12,345×0.2% = 24.69 → 24", function (t) {
    t.needRule("IM_Z_CHECK");
    var c = t.cust([t.card("C8", "IM_Z_CHECK", "check")], [["C8", "2026-12-03T12:00:00", 12345, "한식당 범어점"]]);
    t.eq("합계", sum(t.benefit(c, "C8", "2026-12").total), 24);
  });

  // ------------------------------------------------------------ ⑨ iM 스카이패스 v2 Gold (신용, 30만, 1,000원당 1마일)
  test("rule", "스카이패스", "SK1", "123,456원 → 123.456마일 → 반올림 123마일 × 15원 = 1,845 (가정)", function (t) {
    t.needRule("IM_SKYPASS_V2_GOLD");
    var c = t.cust([t.card("C10", "IM_SKYPASS_V2_GOLD", "credit")], [nov("C10", 350000), ["C10", "2026-12-03T12:00:00", 123456, "한식당 범어점"]]);
    var r = t.benefit(c, "C10", "2026-12");
    t.eq("마일", r.miles, 123);
    t.eq("합계", r.total, { confirmed: 0, assumed: 1845 });
  });
  // PDF 6쪽 "카드 이용대금 결제일의 총 결제금액 중 적립 제외 항목을 제외한 금액을 1천원으로 나누고 … 소수점 첫째자리에서 반올림" → 월 합계로 한 번 반올림
  test("rule", "스카이패스", "SK4", "마일은 월 합계로 반올림: 1,500원 × 3건 = 4,500원 → 4.5 → 5마일 (거래마다 반올림하면 2×3 = 6마일) × 15원 = 75", function (t) {
    t.needRule("IM_SKYPASS_V2_GOLD");
    var c = t.cust([t.card("C10", "IM_SKYPASS_V2_GOLD", "credit")], [
      nov("C10", 350000),
      ["C10", "2026-12-03T12:00:00", 1500, "김밥나라 범어점"],
      ["C10", "2026-12-04T12:00:00", 1500, "김밥나라 범어점"],
      ["C10", "2026-12-05T12:00:00", 1500, "김밥나라 범어점"]
    ]);
    var r = t.benefit(c, "C10", "2026-12");
    t.eq("마일", r.miles, 5);
    t.eq("합계", r.total, { confirmed: 0, assumed: 75 });
  });
  test("rule", "스카이패스", "SK2", "후불교통: 실적은 인정(28만+3만 → 30만 구간), 적립은 제외", function (t) {
    t.needRule("IM_SKYPASS_V2_GOLD");
    var c = t.cust([t.card("C10", "IM_SKYPASS_V2_GOLD", "credit")], [
      ["C10", "2026-11-05T12:00:00", 280000, "한식당 범어점"],
      ["C10", "2026-11-06T00:00:00", 30000, "후불교통(지하철)", { status: "no_approval" }],
      ["C10", "2026-12-03T00:00:00", 30000, "후불교통(지하철)", { status: "no_approval" }],
      ["C10", "2026-12-04T12:00:00", 10000, "한식당 범어점"]
    ]);
    t.eq("11월 인정 실적", sum(t.perf(c, "C10", "2026-11").recognized), 310000);
    t.eq("12월 마일 (한식당 10마일만)", t.benefit(c, "C10", "2026-12").miles, 10);
  });
  test("rule", "스카이패스", "SK3", "연간 환산: 12월 1,000마일 × 12 × 15원 = 180,000(가정), 연회비 −35,000 / 마일 가치 0원이면 0", function (t) {
    t.needRule("IM_SKYPASS_V2_GOLD");
    var c = t.cust([t.card("C10", "IM_SKYPASS_V2_GOLD", "credit")], [nov("C10", 350000), ["C10", "2026-12-03T12:00:00", 1000000, "한식당 범어점"]]);
    var ctx = t.ctx();
    var s = t.E.simulateCard("IM_SKYPASS_V2_GOLD", t.txns(c, ctx), ["2026-12"], ctx);
    t.eq("마일 항목", s.items && s.items.mileage, { confirmed: 0, assumed: 180000 });
    t.eq("연회비", s.items && s.items.annual_fee, -35000);
    var ctx0 = t.withA(ctx, "mile_value_krw", 0);
    var s0 = t.E.simulateCard("IM_SKYPASS_V2_GOLD", t.txns(c, ctx0), ["2026-12"], ctx0);
    t.eq("마일 가치 0원", s0.items && sum(s0.items.mileage), 0);
  });

  test("rule", "스카이패스", "NM3", "다음 달 예상 혜택에 마일 환산 포함: 12월 1,000마일 × 15원 = 15,000(가정) / 마일 가치 0원이면 0", function (t) {
    t.needRule("IM_SKYPASS_V2_GOLD");
    var c = t.cust([t.card("C10", "IM_SKYPASS_V2_GOLD", "credit")], [nov("C10", 350000), ["C10", "2026-12-03T12:00:00", 1000000, "한식당 범어점"]]);
    var ctx = t.ctx();
    var s = t.E.simulateCard("IM_SKYPASS_V2_GOLD", t.txns(c, ctx), ["2026-12"], ctx);
    t.eq("금액", s.next_month && s.next_month.amount, { confirmed: 0, assumed: 15000 });
    var ctx0 = t.withA(ctx, "mile_value_krw", 0);
    var s0 = t.E.simulateCard("IM_SKYPASS_V2_GOLD", t.txns(c, ctx0), ["2026-12"], ctx0);
    t.eq("마일 가치 0원", s0.next_month && sum(s0.next_month.amount), 0);
  });

  // ------------------------------------------------------------ ⑩ 모두의그린 (신용, 30/60/90만, 에코머니 × 1원)
  test("rule", "모두의그린", "GR1", "대중교통 30만 구간 10%: 후불교통 50,000 → 5,000P × 1원 = 5,000 (가정)", function (t) {
    t.needRule("IM_MODU_GREEN");
    var c = t.cust([t.card("C11", "IM_MODU_GREEN", "credit")], [nov("C11", 350000), ["C11", "2026-12-03T00:00:00", 50000, "후불교통(버스)", { status: "no_approval" }]]);
    t.eq("합계", t.benefit(c, "C11", "2026-12").total, { confirmed: 0, assumed: 5000 });
  });
  test("rule", "모두의그린", "GR2", "시간대: 커피 07:55 → 0, 08:10 → 1,500, 점심 13:50 2,000 → 통합 한도 2,000P", function (t) {
    t.needRule("IM_MODU_GREEN");
    var c = t.cust([t.card("C11", "IM_MODU_GREEN", "credit")], [
      nov("C11", 350000),
      ["C11", "2026-12-03T07:55:00", 15000, "스타벅스 범어점"],
      ["C11", "2026-12-04T08:10:00", 15000, "스타벅스 범어점"],
      ["C11", "2026-12-05T13:50:00", 20000, "한식당 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C11", "2026-12").total), 2000);
  });
  test("rule", "모두의그린", "GR3", "아침커피·점심음식 통합 월 2회(60만 구간 한도 3,000P): 3건 중 2건 2,000", function (t) {
    t.needRule("IM_MODU_GREEN");
    var c = t.cust([t.card("C11", "IM_MODU_GREEN", "credit")], [
      nov("C11", 650000),
      ["C11", "2026-12-01T08:30:00", 10000, "스타벅스 범어점"],
      ["C11", "2026-12-02T08:30:00", 10000, "스타벅스 범어점"],
      ["C11", "2026-12-03T08:30:00", 10000, "스타벅스 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C11", "2026-12").total), 2000);
  });

  // ------------------------------------------------------------ ⑪ ZENITH (신용, 50만/100만, 할인 + 마일 + 바우처)
  test("rule", "ZENITH", "ZN1", "라이프 할인 통합 한도 5,000(쿠팡 3,000 + 스타벅스 3,000) + 기본 마일 20+20 = 40마일", function (t) {
    t.needRule("IM_ZENITH");
    var c = t.cust([t.card("C12", "IM_ZENITH", "credit")], [
      nov("C12", 550000),
      ["C12", "2026-12-02T21:00:00", 30000, "쿠팡"],
      ["C12", "2026-12-03T09:00:00", 30000, "스타벅스 범어점"]
    ]);
    var r = t.benefit(c, "C12", "2026-12");
    t.eq("할인분", discountOnly(r), 5000);
    t.eq("마일", r.miles, 40);
  });
  test("rule", "ZENITH", "ZN2", "백화점 특별 마일 월 2,000 한도 초과 → 기본 적립 전환: 160만 → 2,000 + 67 = 2,067마일", function (t) {
    t.needRule("IM_ZENITH");
    var c = t.cust([t.card("C12", "IM_ZENITH", "credit")], [nov("C12", 550000), ["C12", "2026-12-05T15:00:00", 1600000, "현대백화점 대구점"]]);
    t.eq("마일", t.benefit(c, "C12", "2026-12").miles, 2067);
  });
  test("rule", "ZENITH", "ZN3", "바우처: 누적 60만 ≥ 50만 → 100,000(가정), 미포함 선택 시 0 / 연회비 BC 117,000", function (t) {
    t.needRule("IM_ZENITH");
    var c = t.cust([t.card("C12", "IM_ZENITH", "credit")], [["C12", "2026-11-05T12:00:00", 600000, "한식당 범어점"]]);
    var ctx = t.ctx();
    var s = t.E.simulateCard("IM_ZENITH", t.txns(c, ctx), ["2026-11"], ctx);
    t.eq("바우처", s.items && s.items.voucher, { confirmed: 0, assumed: 100000 });
    t.eq("연회비", s.items && s.items.annual_fee, -117000);
    var ctxN = t.withA(ctx, "zenith_voucher_include", false);
    var sN = t.E.simulateCard("IM_ZENITH", t.txns(c, ctxN), ["2026-11"], ctxN);
    t.eq("미포함", sN.items && sum(sN.items.voucher), 0);
  });
  test("rule", "ZENITH", "ZN4", "주유 ℓ당 70원: 1회 10만까지 → 100,000 ÷ 1,700 × 70 = 4,117 (가정)", function (t) {
    t.needRule("IM_ZENITH");
    var c = t.cust([t.card("C12", "IM_ZENITH", "credit")], [nov("C12", 550000), ["C12", "2026-12-05T18:00:00", 120000, "SK에너지 성서주유소"]]);
    t.eq("할인분", discountOnly(t.benefit(c, "C12", "2026-12")), 4117);
  });

  // ------------------------------------------------------------ ⑫ iM 대표님 카드 (신용, 개인사업자, 12-17 추가, docs/source/iM 대표님 카드.pdf 5·6쪽)
  // 전월 50만/100만/150만 구간, 사업경비 5% 포인트(월 한도 1만/2만/3만), 그 외 국내 1%(건당 1만 원 이상, 한도 없음), 1포인트 = 1원 가정
  function nov6(card) {
    return [card, "2026-11-10T12:00:00", 600000, "한식당 범어점"];
  }
  test("rule", "대표님", "CEO1", "사업경비 5% 월 한도: 전월 60만(T50) → 국민연금 300,000×5% = 15,000 → 한도 10,000, 한식당 50,000×1% = 500 → 합계 10,500", function (t) {
    t.needRule("IM_CEO");
    var c = t.cust([t.card("C20", "IM_CEO", "credit")], [
      nov6("C20"),
      ["C20", "2026-12-10T09:00:00", 300000, "국민연금공단"],
      ["C20", "2026-12-11T12:00:00", 50000, "한식당 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C20", "2026-12").total), 10500);
  });
  test("rule", "대표님", "CEO2", "5% 대상은 1%와 겹치지 않고, 1%는 건당 1만 원 이상: 쿠팡 100,000×5% = 5,000, GS25 8,000 → 0, 한식당 20,000×1% = 200 → 5,200", function (t) {
    t.needRule("IM_CEO");
    var c = t.cust([t.card("C20", "IM_CEO", "credit")], [
      nov6("C20"),
      ["C20", "2026-12-05T10:00:00", 100000, "쿠팡"],
      ["C20", "2026-12-05T12:00:00", 8000, "GS25 범어점"],
      ["C20", "2026-12-06T12:00:00", 20000, "한식당 범어점"]
    ]);
    t.eq("합계", sum(t.benefit(c, "C20", "2026-12").total), 5200);
  });
  test("rule", "대표님", "CEO3", "전월 실적에서 5% 대상 매출·4대보험 제외: 11월 한식당 40만 + 쿠팡 20만 + 국민연금 30만 → 인정 40만 → 12월 구간 없음(50만 미만) → 한식당 100,000 적립 0", function (t) {
    t.needRule("IM_CEO");
    var c = t.cust([t.card("C20", "IM_CEO", "credit")], [
      ["C20", "2026-11-03T12:00:00", 400000, "한식당 범어점"],
      ["C20", "2026-11-04T10:00:00", 200000, "쿠팡"],
      ["C20", "2026-11-05T09:00:00", 300000, "국민연금공단"],
      ["C20", "2026-12-03T12:00:00", 100000, "한식당 범어점"]
    ]);
    var p = t.perf(c, "C20", "2026-11");
    t.eq("11월 인정 실적", p.recognized.confirmed + p.recognized.assumed, 400000);
    t.eq("12월 적립", sum(t.benefit(c, "C20", "2026-12").total), 0);
  });
  test("rule", "대표님", "CEO4", "통신요금은 자동납부만 5%: SKT 무승인 매입(자동납부 가정) 55,000×5% = 2,750, 상하수도 요금은 1%에서도 제외 → 2,750", function (t) {
    t.needRule("IM_CEO");
    var c = t.cust([t.card("C20", "IM_CEO", "credit")], [
      nov6("C20"),
      ["C20", "2026-12-11T06:00:00", 55000, "SKT 통신요금", { status: "no_approval" }],
      ["C20", "2026-12-12T06:00:00", 30000, "대구 상하수도 요금", { status: "no_approval" }]
    ]);
    t.eq("합계", sum(t.benefit(c, "C20", "2026-12").total), 2750);
  });
  test("rule", "대표님", "CEO5", "발급 대상: 개인사업자가 아니면 추천 후보에서 빠지고(not_eligible), 개인사업자면 순위에 들어감", function (t) {
    t.needRule("IM_CEO");
    var c = t.cust([t.card("C1", "IM_A_CHECK", "check")], [["C1", "2026-10-05T12:00:00", 300000, "한식당 범어점"], ["C1", "2026-11-05T12:00:00", 300000, "한식당 범어점"]]);
    var r0 = t.E.recommendCards(c, t.ctx({ ai: null }));
    t.ok("일반 고객: 순위에 없음", !(r0.ranking || []).some(function (x) { return x.product_code === "IM_CEO"; }));
    t.eq("일반 고객: not_eligible", (r0.not_eligible || []).map(function (x) { return x.product_code + ":" + x.reason_code; }), ["IM_CEO:NOT_ELIGIBLE"]);
    c.profile.business_owner = true;
    var r1 = t.E.recommendCards(c, t.ctx({ ai: null }));
    t.ok("개인사업자: 순위에 있음", (r1.ranking || []).some(function (x) { return x.product_code === "IM_CEO" && x.ok; }));
  });
})(typeof window !== "undefined" ? window : (typeof globalThis !== "undefined" ? globalThis : null));

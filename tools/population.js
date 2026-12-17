#!/usr/bin/env node
/*
 * tools/population.js — 가상 고객 여러 명으로 추천 분포 보기 (node tools/population.js [--n 12] [--seed 20261217])
 *
 * 목적 (12-16 멘토 회의 "카드별 혜택 차이가 크지 않은데 왜 이 카드?", 12-17 형석):
 *   시연 고객 몇 명이 아니라 소비 성향이 다른 여러 고객에서 추천 1위가 어떻게 갈리는지,
 *   1·2위 차이가 작은 경우가 얼마나 되는지, 그때 확정분·연회비·실적 조건이 어느 쪽 편인지 본다.
 *
 * - 고객은 메모리에서만 만든다 (data/generated CSV·시연 고객은 건드리지 않음).
 * - 업종 비중의 출발점은 공개 통계(국가데이터처 2025 가계동향조사 연간 소비지출 구성비, docs/data_composition.md 2장)이고,
 *   고객 유형별로 성향을 더한 뒤 사람마다 흔든다. 카드 규칙을 보고 맞추지 않는다.
 * - 계산은 실제 engine.js recommendCards 그대로. 결과: docs/population_report.md
 * 패키지 없음. 난수는 도구 안 시드 고정(mulberry32)이라 다시 돌려도 같다.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const argOf = (k, d) => (args.indexOf(k) >= 0 ? Number(args[args.indexOf(k) + 1]) : d);
const N_PER = argOf("--n", 12);
const SEED = argOf("--seed", 20261217);

// ---------------------------------------------------------------- 엔진 읽기
const W = {};
["rules/cards.js", "rules/categories.js", "rules/assumptions.js", "rules/tax.js", "rules/tax_categories.js", "ai/outputs.js"].forEach((f) => {
  const file = path.join(ROOT, f);
  if (!fs.existsSync(file)) return;
  const t = fs.readFileSync(file, "utf8").replace(/^\uFEFF/, "").trim();
  const m = t.match(/^window\.(\w+)\s*=\s*([\s\S]*?);?\s*$/);
  W[m[1]] = JSON.parse(m[2]);
});
const sb = vm.createContext({ window: W, console });
vm.runInContext(fs.readFileSync(path.join(ROOT, "engine/engine.js"), "utf8"), sb);
const E = W.Engine;
const ASOF = "2026-12-15T23:59:59";
const ctx = { rules: { cards: W.CARD_RULES, categories: W.CATEGORIES, assumptions: W.ASSUMPTIONS, tax: W.TAX_RULES, tax_categories: W.TAX_CATEGORIES }, ai: null, asof: ASOF, planner_modified: false };

// ---------------------------------------------------------------- 난수
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const rnd = mulberry32(SEED);
const uni = (a, b) => a + (b - a) * rnd();
const pick = (arr) => arr[Math.floor(rnd() * arr.length)];
function gamma(k) { // Marsaglia-Tsang (k >= 1), k < 1은 보정
  if (k < 1) return gamma(k + 1) * Math.pow(rnd(), 1 / k);
  const d = k - 1 / 3, c = 1 / Math.sqrt(9 * d);
  for (;;) {
    let x, v;
    do { const u1 = rnd(), u2 = rnd(); x = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2); v = 1 + c * x; } while (v <= 0);
    v = v * v * v;
    const u = rnd();
    if (u < 1 - 0.0331 * x * x * x * x || Math.log(u) < 0.5 * x * x + d * (1 - v + Math.log(v))) return d * v;
  }
}

// ---------------------------------------------------------------- 업종 비중 (출발점: 2025 가계동향 연간 구성비, data_composition.md 2장)
// 음식·숙박 15.8 / 식료품 15.3 / 주거·수도·광열 12.3 / 교통·운송 11.5 / 보건 약 7.8 / 오락·문화 약 6.0 / 정보통신 약 5.7 / 의류·신발 약 4.0 (뒤 넷은 3분기 금액으로 나눈 근사)
// 카드로 잘 안 내는 월세·교육비 등은 빼고, 남은 항목을 카드 업종으로 나눴다.
const BASE = {
  RESTAURANT: 9.5, CAFE: 2.5, DELIVERY: 3.8,          // 음식·숙박 15.8
  MART: 11.0, CVS: 2.3, ONLINE_FOOD: 2.0,              // 식료품 15.3 (온라인 장보기는 ONLINE_SHOPPING)
  APT_MGMT: 5.0, UTILITY: 3.0,                         // 주거·수도·광열 중 카드 결제 가능분
  TRANSIT: 3.5, FUEL: 6.0, TAXI: 1.0,                  // 교통·운송 11.5 (차량 구입 제외)
  ETC_HEALTH: 7.8,                                     // 보건 (약국·병원)
  MOVIE: 1.0, ONLINE_LEISURE: 3.0, OTT: 1.0, TRAVEL: 1.0, // 오락·문화 6.0
  TELECOM: 4.5, MUSIC: 0.5,                            // 정보통신 5.7 (기기 구입 제외)
  ONLINE_CLOTH: 2.5, ETC_CLOTH: 1.5,                   // 의류·신발 4.0
  BEAUTY: 1.5
};
// 고객 유형: 소득·월 결제액·성향(배수). 성향 배수는 통계에 없는 가정 → 보고서에 그대로 적는다
const TYPES = [
  { id: "student", label: "대학생", income: [0, 8000000], month: [350000, 600000], tilt: { CVS: 2.5, CAFE: 1.8, DELIVERY: 2, ONLINE_CLOTH: 2, TRANSIT: 2, FUEL: 0, APT_MGMT: 0, UTILITY: 0, MART: 0.3, ETC_HEALTH: 0.3, TRAVEL: 0.3 } },
  { id: "single", label: "사회초년생 1인 가구", income: [28000000, 38000000], month: [900000, 1500000], tilt: { DELIVERY: 2.2, ONLINE_FOOD: 2, ONLINE_CLOTH: 1.5, OTT: 2, CAFE: 1.5, FUEL: 0.2, APT_MGMT: 0.6, MART: 0.5 } },
  { id: "driver", label: "자차 출퇴근 직장인", income: [40000000, 60000000], month: [1500000, 2300000], tilt: { FUEL: 2.2, TRANSIT: 0.2, RESTAURANT: 1.2, CAFE: 1.2 } },
  { id: "family", label: "맞벌이 가족", income: [50000000, 80000000], month: [2500000, 3500000], tilt: { MART: 1.6, APT_MGMT: 1.6, UTILITY: 1.4, ETC_HEALTH: 1.2, DELIVERY: 0.8, CAFE: 0.6, CVS: 0.5 } },
  { id: "traveler", label: "해외여행 잦은 직장인", income: [45000000, 70000000], month: [1800000, 2800000], tilt: { TRAVEL: 9, ONLINE_LEISURE: 1.5, RESTAURANT: 1.2, MART: 0.6 } },
  { id: "biz", label: "개인사업자", income: [0, 0], month: [2500000, 4000000], business: true, tilt: { FUEL: 1.3, MART: 1.6 }, biz: { SOCIAL_INS: 22, BIZ_UTILITY: 9, BIZ_ONLINE: 11, RENTAL: 3, BIZ_TELECOM: 2.5, INSURANCE: 2 } }
];
// 가맹점 (키워드 규칙에 걸리는 이름만. 미분류 영향은 이 보고서 대상이 아님)
const MER = {
  RESTAURANT: [["명가 한식당 범어점", 8000, 30000], ["돼지국밥 맛집 동성로점", 9000, 25000], ["만리장성 중식 칠곡점", 8000, 40000]],
  CAFE: [["스타벅스 범어점", 4500, 14000], ["메가MGC커피 동성로점", 2000, 6000], ["투썸플레이스 수성못점", 5000, 15000]],
  DELIVERY: [["배달의민족", 15000, 40000], ["쿠팡이츠", 15000, 35000], ["요기요", 14000, 32000]],
  MART: [["이마트 칠곡점", 25000, 120000], ["홈플러스 범어점", 25000, 110000], ["롯데마트 대구역점", 20000, 90000]],
  CVS: [["GS25 범어점", 2000, 15000], ["CU 동성로점", 2000, 15000], ["세븐일레븐 칠곡점", 2000, 12000]],
  ONLINE_FOOD: [["마켓컬리", 25000, 80000], ["쿠팡", 15000, 70000]],
  ONLINE_CLOTH: [["무신사", 30000, 120000], ["11번가", 15000, 60000]],
  ONLINE_LEISURE: [["G마켓", 15000, 80000], ["네이버쇼핑", 10000, 60000]],
  APT_MGMT: [["아파트 관리비", 150000, 300000, "no_approval"]],
  UTILITY: [["한국전력공사 전기요금", 30000, 90000, "no_approval"], ["대성에너지 도시가스", 20000, 120000, "no_approval"]],
  TRANSIT: [["후불교통(버스)", 3000, 9000, "no_approval"], ["후불교통(지하철)", 3000, 9000, "no_approval"]],
  FUEL: [["SK에너지 범어주유소", 40000, 90000], ["GS칼텍스 수성주유소", 40000, 90000]],
  TAXI: [["카카오T 택시", 6000, 25000]],
  ETC_HEALTH: [["온누리약국 범어점", 5000, 30000], ["미래정형외과의원 동성로점", 8000, 60000]],
  ETC_CLOTH: [["유니클로 동성로점", 20000, 80000]],
  MOVIE: [["CGV 동성로점", 12000, 30000], ["메가박스 칠곡점", 12000, 30000]],
  OTT: [["넷플릭스", 13500, 17000], ["티빙", 9500, 13500]],
  MUSIC: [["멜론", 10900, 10900]],
  TRAVEL: [["대한항공", 150000, 600000], ["NOL 여행", 50000, 300000], ["면세점 인천공항", 50000, 300000]],
  TELECOM: [["SKT 통신요금", 45000, 90000, "no_approval"]],
  BEAUTY: [["올리브영 동성로점", 8000, 50000], ["다이소 범어점", 3000, 20000]],
  SOCIAL_INS: [["국민연금공단", 200000, 400000], ["국민건강보험공단", 150000, 300000]],
  BIZ_UTILITY: [["한국전력공사 전기요금", 120000, 300000, "no_approval"], ["대성에너지 도시가스", 40000, 160000, "no_approval"]],
  BIZ_ONLINE: [["쿠팡", 20000, 150000], ["네이버플러스 스토어", 20000, 150000]],
  RENTAL: [["코웨이 정수기 렌탈", 39900, 39900], ["세스코 방역", 66000, 66000]],
  BIZ_TELECOM: [["KT 통신요금", 60000, 90000, "no_approval"]],
  INSURANCE: [["삼성화재 화재보험", 30000, 60000]]
};
const FIXED = new Set(["APT_MGMT", "UTILITY", "TELECOM", "OTT", "MUSIC", "SOCIAL_INS", "BIZ_UTILITY", "RENTAL", "BIZ_TELECOM", "INSURANCE"]); // 한 달 1건
const MONTHS = ["2026-05", "2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"];

function shares(type) {
  const base = Object.assign({}, BASE);
  Object.keys(type.tilt || {}).forEach((k) => { base[k] = (base[k] || 0) * type.tilt[k]; });
  Object.keys(type.biz || {}).forEach((k) => { base[k] = type.biz[k]; });
  // 사람마다 흔들기: 감마 분포로 비중을 다시 뽑는다 (집중도 8 → 업종 비중이 대략 ±35% 흔들림)
  const out = {};
  let s = 0;
  Object.keys(base).forEach((k) => { if (base[k] > 0) { out[k] = gamma(base[k] * 8 / 10 + 0.2) * (base[k] > 0 ? 1 : 0); s += out[k]; } });
  Object.keys(out).forEach((k) => { out[k] /= s; });
  return out;
}

let seq = 0;
function makeCustomer(type, i) {
  const sh = shares(type);
  const monthTotal = uni(type.month[0], type.month[1]);
  const approvals = [];
  MONTHS.forEach((m) => {
    Object.keys(sh).forEach((k) => {
      let amt = monthTotal * sh[k];
      if (k === "TRAVEL" && rnd() < 0.7) return; // 여행은 몇 달에 한 번 몰아서
      if (k === "TRAVEL") amt *= 3;
      if (amt < 1000) return;
      const list = MER[k];
      if (FIXED.has(k)) {
        const [name, lo, hi, st] = pick(list);
        const a = Math.round(Math.min(Math.max(amt, lo), hi * 1.5) / 10) * 10;
        approvals.push(row(m, 5 + Math.floor(rnd() * 20), a, name, st));
        return;
      }
      while (amt > 500) {
        const [name, lo, hi, st] = pick(list);
        let a = Math.round(uni(lo, hi) / 100) * 100;
        if (a > amt || amt - a < lo / 2) a = Math.round(amt / 100) * 100;
        if (a <= 0) break;
        approvals.push(row(m, 1 + Math.floor(rnd() * 28), a, name, st));
        amt -= a;
      }
    });
  });
  function row(m, d, a, name, st) {
    seq += 1;
    return { approval_id: "X-" + seq, card_id: "X1", approved_num: String(seq), approved_dtime: m + "-" + String(d).padStart(2, "0") + "T" + String(9 + Math.floor(rnd() * 12)).padStart(2, "0") + ":00:00",
      approved_amt: a, merchant_name: name, merchant_regno: null, status: st || "approved", pay_type: "credit", trans_dtime: null, modified_amt: null, install_cnt: null };
  }
  const income = Math.round(uni(type.income[0], type.income[1]) / 100000) * 100000;
  return {
    persona_id: type.id + "-" + i, name: type.label + " " + i, type: type.id, month_total: Math.round(monthTotal),
    profile: { annual_income: income, children: 0, business_owner: !!type.business, inputs: { mile_value_krw: null, zenith_voucher_include: null, lounge_visits_per_year: null, lounge_value_krw_per_visit: null } },
    cards: [{ card_id: "X1", org_code: "ORG_OTHER_A", card_name: "타사 신용카드", product_code: null, issuer: "OTHER", type: "credit", member: "self", brand: "VISA", issue_date: "2024-01-01", is_trans_payable: true, annual_fee: 0, merchant_consent: true }],
    approvals, bills: [], scenarios: []
  };
}

// ---------------------------------------------------------------- 실행
const rows = [];
TYPES.forEach((type) => {
  for (let i = 1; i <= N_PER; i++) {
    const c = makeCustomer(type, i);
    const r = E.recommendCards(c, ctx);
    if (!r.ok) { rows.push({ type: type.id, err: r.error_code }); continue; }
    const g = {};
    (r.groups || []).forEach((x) => { g[x.group_id] = x; });
    function info(gid) {
      const x = g[gid];
      if (!x || !x.explain) return null;
      const e = x.explain;
      const best = r.ranking.find((y) => y.product_code === e.best);
      return { best: e.best, net: e.best_net, second: e.runner_up && e.runner_up.product_code, diff: e.runner_up ? e.runner_up.diff : null,
        ratio: best ? best.assumption_ratio : null, close: e.close_call ? e.close_call.leans : null,
        factors: e.close_call ? e.close_call.factors.map((f) => f.code + ":" + f.favors) : [] };
    }
    rows.push({ type: type.id, month_total: c.month_total, credit: info("credit"), check: info("check") });
  }
});

// ---------------------------------------------------------------- 보고서
const short = (p) => (p || "-").replace("IM_", "");
const won = (v) => (v === null || v === undefined ? "-" : Math.round(v).toLocaleString("en-US"));
function count(list, f) {
  const m = {};
  list.forEach((x) => { const k = f(x); if (k) m[k] = (m[k] || 0) + 1; });
  return Object.keys(m).sort((a, b) => m[b] - m[a]).map((k) => short(k) + " " + m[k]).join(", ");
}
const L = [];
L.push("# 가상 고객 여러 명으로 본 추천 분포 (tools/population.js 자동 생성, 손으로 고치지 않음)", "");
L.push(`- 고객 유형 ${TYPES.length}개 × ${N_PER}명 = ${rows.length}명, 기간 ${MONTHS[0]}~${MONTHS[MONTHS.length - 1]}(추천 계산은 엔진 기본 6개월), 난수 시드 ${SEED}. AI 결과 파일은 쓰지 않음(키워드 분류만).`);
L.push("- 업종 비중 출발점: 2025 가계동향조사 연간 소비지출 구성비(data_composition.md 2장). 유형별 성향 배수와 사람별 흔들림은 가정이다.");
L.push("- 모든 결제를 한 카드로 냈다고 다시 계산하는 엔진 추천 그대로(지금 카드 대비 증가분 아님). 시연 고객 데이터와 무관.");
L.push("- 가상 시나리오 기반 기능 검증 결과이며 실제 고객 분포가 아니다.", "");
L.push("## 1. 유형별 1위", "", "| 유형 | 월 결제액(평균) | 신용 1위 | 체크 1위 | 신용 1·2위 차이 작음 | 체크 1·2위 차이 작음 |", "|---|---|---|---|---|---|");
TYPES.forEach((type) => {
  const rs = rows.filter((r) => r.type === type.id && !r.err);
  const avg = rs.reduce((a, r) => a + r.month_total, 0) / (rs.length || 1);
  const cc = (k) => rs.filter((r) => r[k] && r[k].close).length + "/" + rs.length;
  L.push(`| ${type.label} | ${won(avg)} | ${count(rs, (r) => r.credit && r.credit.best)} | ${count(rs, (r) => r.check && r.check.best)} | ${cc("credit")} | ${cc("check")} |`);
});
const all = rows.filter((r) => !r.err);
L.push("", "## 2. 전체", "");
L.push(`- 신용 1위: ${count(all, (r) => r.credit && r.credit.best)}`);
L.push(`- 체크 1위: ${count(all, (r) => r.check && r.check.best)}`);
L.push(`- 신용 2위: ${count(all, (r) => r.credit && r.credit.second)}`);
L.push(`- 체크 2위: ${count(all, (r) => r.check && r.check.second)}`);
["credit", "check"].forEach((k) => {
  const cl = all.filter((r) => r[k] && r[k].close);
  L.push(`- ${k === "credit" ? "신용" : "체크"} 1·2위 차이가 작은 고객(assumptions recommend_close_margin): ${cl.length}/${all.length}명. 세 기준(확정분·연회비·실적 조건)이 기운 쪽: ${count(cl, (r) => ({ best: "1위 편", runner_up: "2위 편", even: "비김" })[r[k].close])}`);
  const f = {};
  cl.forEach((r) => r[k].factors.forEach((x) => { f[x] = (f[x] || 0) + 1; }));
  L.push(`  - 기준별: ${Object.keys(f).sort().map((x) => x.replace("CLOSE_", "") + " " + f[x]).join(", ")}`);
});
L.push("", "## 3. 고객별 (앞 30명)", "", "| 고객 | 월 결제액 | 신용 1위 → 2위 (차이) | 체크 1위 → 2위 (차이) | 신용 가정 비중 |", "|---|---|---|---|---|");
all.slice(0, 30).forEach((r, i) => {
  const c = r.credit || {}, h = r.check || {};
  L.push(`| ${r.type} ${i + 1} | ${won(r.month_total)} | ${short(c.best)} → ${short(c.second)} (${won(c.diff)})${c.close ? " *" : ""} | ${short(h.best)} → ${short(h.second)} (${won(h.diff)})${h.close ? " *" : ""} | ${c.ratio === null || c.ratio === undefined ? "-" : c.ratio.toFixed(2)} |`);
});
L.push("", "\\* = 1·2위 차이가 작음(close_call).", "");
fs.writeFileSync(path.join(ROOT, "docs/population_report.md"), L.join("\n"), "utf8");
console.log(L.slice(0, 22).join("\n"));

#!/usr/bin/env node
/*
 * tools/ai_build.js — AI 결과 파일 만들기 (node tools/ai_build.js)
 *
 * 가상 고객의 관측 거래(기준일까지)만 읽어 ai/outputs.js(window.AI_OUTPUTS)와
 * ai/ai_report.md(사람이 읽는 근거)를 만든다. npm·패키지 없음.
 *
 *  1) 정기결제 찾기   같은 카드·가맹점, 비슷한 금액, 매달 비슷한 날 → 이번 달 아직 안 나간 건을 날짜대로 더함
 *  2) 요일·월급일 패턴 지난 달들의 요일별 하루 소비 × 월급일 뒤 배수 × 이번 달 속도 보정 → 남은 날 채움
 *  3) 가맹점 분류     키워드에 안 걸린 가맹점만, 언어 모델이 미리 붙인 라벨(ai/llm_labels.json)을 신뢰도와 함께 넣음
 *                     (엔진이 0.7 미만은 미분류로 돌림). 비교용으로 글자 조각 나이브 베이즈도 학습해
 *                     보고서에만 적는다(처음 보는 브랜드는 잘 못 맞혀 결과 파일에는 쓰지 않음).
 *
 * 엔진 규격(docs/interfaces.md 1-8) 그대로: merchant_category[], forecast[](승인액 기준 expected_total).
 * 엔진은 이 파일이 없으면 키워드·일평균으로 대신 계산한다. 카드 규칙은 여기서 구현하지 않는다
 * (인정 실적 비율은 엔진이 적용).
 *
 * --check: 파일을 쓰지 않고 결과만 출력
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

// ---------------------------------------------------------------- 설정 (도구 설정값, 엔진 규칙 아님)
const CFG = {
  lookback_months: 6,          // 패턴·정기결제를 찾는 지난 달 수 (기준월 제외)
  recurring_min_months: 3,     // 정기결제로 보려면 최소 몇 달 나와야 하는지
  recurring_amount_tol: 0.1,   // 금액 차이 허용 (중앙값 대비 ±10%)
  recurring_day_tol: 3,        // 결제일 차이 허용 (±3일)
  payday_default: 25,          // 고객 입력이 없을 때 월급일 (profile.payday로 바꿀 수 있음)
  payday_window_days: 5,       // 월급일부터 며칠을 "월급일 뒤"로 보는지
  payday_factor_clip: [0.8, 1.5],
  pace_clip: [0.7, 1.3],       // 이번 달 속도 보정 범위
  nb_alpha: 1,                 // 나이브 베이즈 평활
  nb_ngrams: [2, 3]
};

const ROOT = path.resolve(__dirname, "..");
const CHECK = process.argv.includes("--check");

function loadWindowFile(rel) {
  const text = fs.readFileSync(path.join(ROOT, rel), "utf8").replace(/^﻿/, "").trim();
  const m = text.match(/^window\.(\w+)\s*=\s*([\s\S]*?);?\s*$/);
  if (!m) throw new Error(rel + ": `window.X = …;` 형식이 아님");
  return { name: m[1], value: JSON.parse(m[2]) };
}

const W = {};
["rules/cards.js", "rules/categories.js", "rules/assumptions.js", "rules/tax.js", "rules/tax_categories.js", "data/personas.js"].forEach((f) => {
  const r = loadWindowFile(f);
  W[r.name] = r.value;
});
const sandbox = vm.createContext({ window: W, console });
["engine/engine.js", "data/adapter.js"].forEach((f) => vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox, { filename: f }));
const E = W.Engine, A = W.Adapter;
const ASOF = W.PERSONAS.asof || "2026-12-15T23:59:59";
const ctx = {
  rules: { cards: W.CARD_RULES, categories: W.CATEGORIES, assumptions: W.ASSUMPTIONS, tax: W.TAX_RULES, tax_categories: W.TAX_CATEGORIES },
  ai: null, asof: ASOF, planner_modified: false
};

// ---------------------------------------------------------------- 날짜 도구
const MONTH = ASOF.slice(0, 7);
const ASOF_DAY = Number(ASOF.slice(8, 10));
function addMonths(m, k) {
  let y = Number(m.slice(0, 4)), mo = Number(m.slice(5, 7)) + k;
  while (mo < 1) { mo += 12; y--; }
  while (mo > 12) { mo -= 12; y++; }
  return y + "-" + String(mo).padStart(2, "0");
}
function dim(m) {
  return new Date(Date.UTC(Number(m.slice(0, 4)), Number(m.slice(5, 7)), 0)).getUTCDate();
}
function weekday(m, d) {
  return new Date(Date.UTC(Number(m.slice(0, 4)), Number(m.slice(5, 7)) - 1, d)).getUTCDay();
}
function median(a) {
  const s = a.slice().sort((x, y) => x - y);
  const n = s.length;
  return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
}
const PAST = [];
for (let k = CFG.lookback_months; k >= 1; k--) PAST.push(addMonths(MONTH, -k));

// ---------------------------------------------------------------- 고객 거래 읽기
const personaIds = (W.PERSONAS.profiles || []).map((p) => p.persona_id);
const customers = [];
personaIds.forEach((pid) => {
  const c = A.toCustomer(W.PERSONAS, pid);
  if (!c) return;
  const txns = E.normalize(c, ctx).txns.filter((t) => !t.is_scenario && t.dtime <= ASOF && t.amount > 0);
  customers.push({ pid, name: c.name || (c.profile && c.profile.name) || pid, customer: c, txns });
});

// ---------------------------------------------------------------- 1) 정기결제 찾기
function findRecurring(txns, cardId) {
  const by = {};
  txns.forEach((t) => {
    if (t.card_id !== cardId || !t.merchant_name) return;
    (by[t.merchant_name] = by[t.merchant_name] || []).push(t);
  });
  const out = [];
  Object.keys(by).forEach((name) => {
    const past = by[name].filter((t) => PAST.indexOf(t.month) >= 0);
    const months = {};
    past.forEach((t) => { (months[t.month] = months[t.month] || []).push(t); });
    const ms = Object.keys(months);
    if (ms.length < CFG.recurring_min_months) return;
    if (ms.some((m) => months[m].length !== 1)) return; // 한 달에 한 번만 나가야 정기결제
    const one = ms.map((m) => months[m][0]);
    const amts = one.map((t) => t.amount), days = one.map((t) => Number(t.dtime.slice(8, 10)));
    const ma = median(amts), md = Math.round(median(days));
    if (amts.some((a) => Math.abs(a - ma) > ma * CFG.recurring_amount_tol)) return;
    if (days.some((d) => Math.abs(d - md) > CFG.recurring_day_tol)) return;
    const thisMonth = by[name].filter((t) => t.month === MONTH);
    const pending = thisMonth.length === 0 && md > ASOF_DAY - CFG.recurring_day_tol;
    out.push({
      merchant_name: name, months: ms.length, amount: Math.round(ma), day: md,
      category: one[0].category.code, paid_this_month: thisMonth.length > 0,
      expected_day: pending ? Math.max(md, ASOF_DAY + 1) : null, pending
    });
  });
  return out.sort((a, b) => a.day - b.day);
}

// ---------------------------------------------------------------- 2) 요일·월급일 패턴
function paydayOf(c) {
  const p = c.customer.profile || {};
  const v = Number((p.inputs && p.inputs.payday) || p.payday);
  return v >= 1 && v <= 28 ? v : CFG.payday_default;
}
function inPayWindow(d, payday) {
  return d >= payday && d < payday + CFG.payday_window_days;
}
function clip(v, r) {
  return Math.min(r[1], Math.max(r[0], v));
}

function patternModel(txns, cardId, recurringNames, payday) {
  const daily = {}; // "YYYY-MM-DD" → 합계 (정기결제 제외)
  txns.forEach((t) => {
    if (t.card_id !== cardId || recurringNames[t.merchant_name]) return;
    const k = t.dtime.slice(0, 10);
    daily[k] = (daily[k] || 0) + t.amount;
  });
  const wdSum = [0, 0, 0, 0, 0, 0, 0], wdN = [0, 0, 0, 0, 0, 0, 0];
  let paySum = 0, payN = 0, restSum = 0, restN = 0;
  PAST.forEach((m) => {
    for (let d = 1; d <= dim(m); d++) {
      const v = daily[m + "-" + String(d).padStart(2, "0")] || 0;
      const w = weekday(m, d);
      wdSum[w] += v; wdN[w]++;
      if (inPayWindow(d, payday)) { paySum += v; payN++; } else { restSum += v; restN++; }
    }
  });
  const wdAvg = wdSum.map((s, i) => (wdN[i] ? s / wdN[i] : 0));
  const restAvg = restN ? restSum / restN : 0;
  const payRaw = restAvg > 0 && payN ? paySum / payN / restAvg : 1;
  const payFactor = clip(payRaw, CFG.payday_factor_clip);
  function expectDay(m, d) {
    return wdAvg[weekday(m, d)] * (inPayWindow(d, payday) ? payFactor : 1);
  }
  let expElapsed = 0, obsElapsed = 0;
  for (let d = 1; d <= ASOF_DAY; d++) {
    expElapsed += expectDay(MONTH, d);
    obsElapsed += daily[MONTH + "-" + String(d).padStart(2, "0")] || 0;
  }
  const paceRaw = expElapsed > 0 ? obsElapsed / expElapsed : 1;
  const pace = clip(paceRaw, CFG.pace_clip);
  let remaining = 0;
  for (let d = ASOF_DAY + 1; d <= dim(MONTH); d++) remaining += expectDay(MONTH, d) * pace;
  return {
    weekday_avg: wdAvg.map(Math.round), payday, payday_factor_raw: payRaw, payday_factor: payFactor,
    pace_raw: paceRaw, pace, observed_so_far: obsElapsed, remaining: Math.round(remaining)
  };
}

// ---------------------------------------------------------------- 3) 가맹점 분류 모델 (글자 조각 나이브 베이즈)
function stem(name) {
  return name.replace(/\s+\S*점$/, "").replace(/\(주\)|㈜/g, "").replace(/\s+/g, "");
}
function grams(name) {
  const s = "^" + stem(name) + "$";
  const g = [];
  CFG.nb_ngrams.forEach((n) => {
    for (let i = 0; i + n <= s.length; i++) g.push(s.slice(i, i + n));
  });
  return g;
}
function trainNB(rows) {
  const m = { classes: {}, vocab: {}, total: 0 };
  rows.forEach((r) => {
    const c = (m.classes[r.code] = m.classes[r.code] || { docs: 0, words: 0, counts: {} });
    c.docs++; m.total++;
    grams(r.name).forEach((g) => { c.counts[g] = (c.counts[g] || 0) + 1; c.words++; m.vocab[g] = true; });
  });
  m.V = Object.keys(m.vocab).length;
  return m;
}
function predictNB(m, name) {
  const g = grams(name);
  const scores = Object.keys(m.classes).map((code) => {
    const c = m.classes[code];
    let s = Math.log(c.docs / m.total);
    g.forEach((x) => { s += Math.log(((c.counts[x] || 0) + CFG.nb_alpha) / (c.words + CFG.nb_alpha * m.V)); });
    return { code, s };
  }).sort((a, b) => b.s - a.s);
  const mx = scores[0].s;
  const z = scores.reduce((acc, x) => acc + Math.exp(x.s - mx), 0);
  return { code: scores[0].code, confidence: Math.round((1 / z) * 100) / 100, second: scores[1] && scores[1].code };
}

const kwMerchants = {}, unMerchants = {};
customers.forEach((c) => c.txns.forEach((t) => {
  if (!t.merchant_name) return;
  if (t.category.source === "keyword") kwMerchants[t.merchant_name] = t.category.code;
  else if (t.category.source === "none") unMerchants[t.merchant_name] = (unMerchants[t.merchant_name] || 0) + 1;
}));
const trainRows = Object.keys(kwMerchants).map((name) => ({ name, code: kwMerchants[name] }));
const nb = trainNB(trainRows);

// 검증: 같은 브랜드(지점명 뺀 이름)를 통째로 빼고 학습해 맞히는지 (브랜드 단위 교차 검증)
const brands = {};
trainRows.forEach((r) => { (brands[stem(r.name)] = brands[stem(r.name)] || []).push(r); });
let cvRight = 0, cvN = 0, cvConf = 0, cvConfRight = 0;
Object.keys(brands).forEach((b) => {
  const m = trainNB(trainRows.filter((r) => stem(r.name) !== b));
  brands[b].forEach((r) => {
    const p = predictNB(m, r.name);
    cvN++;
    if (p.code === r.code) cvRight++;
    if (p.confidence >= ctxMin()) { cvConf++; if (p.code === r.code) cvConfRight++; }
  });
});
function ctxMin() {
  const a = (W.ASSUMPTIONS.assumptions || []).find((x) => x.key === "category_confidence_min");
  return a ? a.value : 0.7;
}

const LLM = JSON.parse(fs.readFileSync(path.join(ROOT, "ai/llm_labels.json"), "utf8"));
const catCodes = {};
(W.CATEGORIES.categories || []).forEach((c) => { catCodes[c.code] = true; });
function llmLabel(name) {
  const st = stem(name);
  return LLM.labels.find((l) => l.merchant_name === name) || LLM.labels.find((l) => stem(l.merchant_name) === st) || null;
}
const nbOnly = [];
const merchantCategory = [];
Object.keys(unMerchants).sort().forEach((name) => {
  const l = llmLabel(name);
  const p = predictNB(nb, name);
  if (!l) { nbOnly.push({ name, p }); return; }
  if (!catCodes[l.category]) throw new Error("llm_labels.json: 없는 업종 코드 " + l.category);
  merchantCategory.push({ merchant_name: name, category: l.category, confidence: l.confidence, method: "llm",
    _reason: l.reason, _nb: p });
});

// ---------------------------------------------------------------- 월말 예측 조립
const forecast = [], reportCards = [];
customers.forEach((c) => {
  const payday = paydayOf(c);
  (c.customer.cards || []).filter((cd) => cd.issuer === "IM" && cd.product_code).forEach((cd) => {
    const rec = findRecurring(c.txns, cd.card_id);
    const recNames = {};
    rec.forEach((r) => { recNames[r.merchant_name] = true; });
    const pat = patternModel(c.txns, cd.card_id, recNames, payday);
    const perf = E.calcPerformance(cd, E.normalize(c.customer, ctx).txns, MONTH, ctx);
    const approvedSoFar = perf.approved_total || 0;
    const recRemaining = rec.filter((r) => r.pending).reduce((s, r) => s + r.amount, 0);
    const expected = Math.round(approvedSoFar + recRemaining + pat.remaining);
    forecast.push({ persona_id: c.pid, card_id: cd.card_id, month: MONTH, expected_total: expected, method: "recurring+weekday+payday" });
    const daily = E.forecastMonthEnd(cd, E.normalize(c.customer, ctx).txns, ctx);
    const withAi = E.forecastMonthEnd(cd, E.normalize(c.customer, ctx).txns, Object.assign({}, ctx, { ai: { forecast: forecast.slice(-1) } }));
    reportCards.push({ c, cd, rec, pat, approvedSoFar, recRemaining, expected, daily: daily.month_end_recognized, ai: withAi.month_end_recognized });
  });
});

const out = {
  schema_version: "1.0",
  generated_at: ASOF.slice(0, 10) + "T23:59:59",
  generated_by: "tools/ai_build.js",
  merchant_category: merchantCategory.map((m) => ({ merchant_name: m.merchant_name, category: m.category, confidence: m.confidence, method: m.method })),
  forecast: forecast
};

// ---------------------------------------------------------------- 보고서
const won = (v) => Math.round(v).toLocaleString("en-US");
const WD = ["일", "월", "화", "수", "목", "금", "토"];
const L = [];
L.push("# AI 결과 근거 (tools/ai_build.js 자동 생성, 손으로 고치지 않음)", "");
L.push(`기준일 ${ASOF}. 관측 거래(기준일까지)만 사용, 시나리오 거래 제외. 지난 ${CFG.lookback_months}개월(${PAST[0]}~${PAST[PAST.length - 1]}) 기준.`, "");
L.push("## 1. 월말 예상 실적 (카드별)", "");
L.push("| 고객 | 카드 | 이번 달 승인(지금까지) | 남은 정기결제 | 남은 날 패턴 | 월말 승인 예상 | 인정 실적 월말 예상: 일평균 → AI |", "|---|---|---|---|---|---|---|");
reportCards.forEach((r) => {
  L.push(`| ${r.c.pid} | ${r.cd.card_id} ${r.cd.product_code} | ${won(r.approvedSoFar)} | ${won(r.recRemaining)} | ${won(r.pat.remaining)} | ${won(r.expected)} | ${won(r.daily)} → ${won(r.ai)} |`);
});
L.push("", "인정 실적 = 엔진이 남은 승인 예상에 이번 달 인정 비율(실적 제외 업종 뺀 비율)을 곱해 더한 값.", "");
reportCards.forEach((r) => {
  L.push(`### ${r.c.pid} ${r.cd.card_id} ${r.cd.product_code}`, "");
  L.push(`- 요일별 하루 평균(정기결제 제외): ${r.pat.weekday_avg.map((v, i) => WD[i] + " " + won(v)).join(", ")}`);
  L.push(`- 월급일 ${r.pat.payday}일 뒤 ${CFG.payday_window_days}일 소비 배수: 실제 ${r.pat.payday_factor_raw.toFixed(2)} → 적용 ${r.pat.payday_factor.toFixed(2)}`);
  L.push(`- 이번 달 속도: 지금까지 ${won(r.pat.observed_so_far)}원, 패턴 대비 ${r.pat.pace_raw.toFixed(2)}배 → 적용 ${r.pat.pace.toFixed(2)}`);
  if (r.rec.length) {
    L.push("- 정기결제:");
    r.rec.forEach((x) => L.push(`  - ${x.merchant_name} 매달 ${x.day}일 무렵 ${won(x.amount)}원 (${x.months}개월, ${x.category}) — ${x.paid_this_month ? "이번 달 결제됨" : x.pending ? x.expected_day + "일 예정, 월말 예상에 더함" : "이번 달 안 나옴"}`));
  } else L.push("- 정기결제: 없음");
  L.push("");
});
L.push("## 2. 가맹점 분류", "");
L.push(`- 키워드 규칙에 안 걸린 가맹점 ${Object.keys(unMerchants).length}곳만 대상. 키워드로 분류된 가맹점은 그대로 둔다(엔진은 AI 분류를 키워드보다 약한 '가정'으로 봄).`);
L.push(`- 라벨: ${LLM.model}, ${LLM.labeled_at}, ${LLM.review_status}. 기준: ${LLM.prompt}`);
L.push(`- 엔진은 신뢰도 ${ctxMin()} 미만을 미분류로 둔다.`);
L.push("", "| 가맹점 | 결제 건수 | 언어 모델 분류 | 신뢰도 | 엔진 처리 | 이유 | 비교: 글자 모델 |", "|---|---|---|---|---|---|---|");
merchantCategory.forEach((m) => L.push(`| ${m.merchant_name} | ${unMerchants[m.merchant_name]} | ${m.category} | ${m.confidence} | ${m.confidence >= ctxMin() ? "분류(가정)" : "미분류 유지"} | ${m._reason} | ${m._nb.code} ${m._nb.confidence} |`));
if (nbOnly.length) {
  L.push("", "라벨 없는 가맹점 (미분류 유지, 라벨 추가 필요):", "");
  nbOnly.forEach((x) => L.push(`- ${x.name} (글자 모델: ${x.p.code} ${x.p.confidence})`));
}
L.push("", "### 비교용 글자 조각 모델", "");
L.push(`- 키워드로 분류된 가맹점 ${trainRows.length}곳 이름의 ${CFG.nb_ngrams.join("·")}글자 조각으로 나이브 베이즈 학습(지점명 뺌).`);
L.push(`- 브랜드 단위 교차 검증(같은 브랜드를 통째로 빼고 학습): ${cvN}곳 중 ${cvRight}곳 맞힘. 신뢰도 ${ctxMin()} 이상 ${cvConf}곳 중 ${cvConfRight}곳 맞힘.`);
L.push("- 처음 보는 브랜드는 잘 못 맞히고(예: ABC마트 → 대형마트로 높은 신뢰도), 그래서 결과 파일에는 언어 모델 라벨만 쓴다.");
L.push("- 가상 데이터 기준 기능 검증 결과이고 실제 성능이 아니다. 화면에 정확도 숫자를 쓰지 않는다.", "");

const report = L.join("\n");
if (CHECK) {
  console.log(report);
} else {
  fs.mkdirSync(path.join(ROOT, "ai"), { recursive: true });
  fs.writeFileSync(path.join(ROOT, "ai/outputs.js"), "window.AI_OUTPUTS = " + JSON.stringify(out, null, 1) + ";\n", "utf8");
  fs.writeFileSync(path.join(ROOT, "ai/ai_report.md"), report, "utf8");
  console.log("ai/outputs.js, ai/ai_report.md 작성");
  reportCards.forEach((r) => console.log(`${r.c.pid} ${r.cd.card_id}: 인정 실적 월말 예상 ${won(r.daily)} → ${won(r.ai)}`));
  console.log(`가맹점 분류 ${merchantCategory.length}곳 중 신뢰도 ${ctxMin()} 이상 ${merchantCategory.filter((m) => m.confidence >= ctxMin()).length}곳`);
}

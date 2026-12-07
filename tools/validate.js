#!/usr/bin/env node
/*
 * tools/validate.js — 2단계 검증 러너 (node tools/validate.js)
 *
 * - rules/·data/·copy/의 `window.X = {…};` 파일을 가짜 window로 읽는다 (npm·패키지 없음).
 * - 실제 engine/engine.js, data/adapter.js로 tests/cases.js(+cases_cards.js)의 테스트를 돌린다.
 * - expected_results.csv → tests/expected_results.js (브라우저 tests.html용, 매 실행 갱신)
 * - --write: 엔진 결과를 생성 CSV의 "2단계가 채우는 칸"에 기록
 *     · data/generated/expected_results.csv 의 P2-RANK-* expected 칸 (이소비 추천 순위)
 *     · data/generated/summary_monthly.csv 의 recognized_perf 칸 (iM 카드 인정 실적)
 *   사람이 손으로 고치는 것이 아니라 엔진 결과를 기계적으로 기록한다 (decisions.md).
 * - --json <파일>: 결과를 JSON으로 저장 (morning_report 작성용)
 * - --with-draft-cards: tests/fixtures/cards_p1p2_draft.js(검수 전 8종 초안)를 cards.js 뒤에 붙여 돌린다.
 *   엔진이 8종 규칙 형식을 처리하는지 보는 확인용. --write와 같이 쓰지 않는다. (questions.md Q1)
 * 실패가 하나라도 있으면 종료 코드 1.
 */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const WRITE = args.includes("--write");
const QUIET = args.includes("--quiet");
const DRAFT = args.includes("--with-draft-cards");
const jsonIdx = args.indexOf("--json");
const JSON_OUT = jsonIdx >= 0 ? args[jsonIdx + 1] : null;

// ---------------------------------------------------------------- 로더
function loadWindowFile(rel, optional) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    if (optional) return null;
    throw new Error("파일 없음: " + rel);
  }
  const text = fs.readFileSync(file, "utf8").replace(/^﻿/, "").trim();
  const m = text.match(/^window\.(\w+)\s*=\s*([\s\S]*?);?\s*$/);
  if (!m) throw new Error(rel + ": `window.X = …;` 형식이 아님");
  try {
    return { name: m[1], value: JSON.parse(m[2]) };
  } catch (e) {
    throw new Error(rel + ": `=` 뒤가 순수 JSON이 아님 (" + e.message + ")");
  }
}

// 브라우저 전역 스크립트(엔진·어댑터·테스트)를 가짜 window에서 실행
function loadScript(rel, sandbox) {
  const file = path.join(ROOT, rel);
  const code = fs.readFileSync(file, "utf8");
  vm.runInContext(code, sandbox, { filename: rel });
}

function parseCsv(text) {
  text = text.replace(/^﻿/, "");
  const rows = [];
  let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (q) {
      if (ch === '"') {
        if (text[i + 1] === '"') { cur += '"'; i++; } else q = false;
      } else cur += ch;
    } else if (ch === '"') q = true;
    else if (ch === ",") { row.push(cur); cur = ""; }
    else if (ch === "\n" || ch === "\r") {
      if (ch === "\r" && text[i + 1] === "\n") i++;
      row.push(cur); rows.push(row); row = []; cur = "";
    } else cur += ch;
  }
  if (cur !== "" || row.length) { row.push(cur); rows.push(row); }
  const head = rows.shift();
  return { head, rows: rows.filter((r) => r.length > 1 || r[0] !== "").map((r) => Object.fromEntries(head.map((h, i) => [h, r[i] === undefined ? "" : r[i]]))) };
}

function toCsv(head, rows) {
  const esc = (v) => {
    v = v === null || v === undefined ? "" : String(v);
    return /[",\n\r]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v;
  };
  return "﻿" + [head.join(",")].concat(rows.map((r) => head.map((h) => esc(r[h])).join(","))).join("\r\n") + "\r\n";
}

// ---------------------------------------------------------------- 준비
const WINDOW_FILES = [
  ["rules/cards.js", "CARD_RULES"],
  ["rules/categories.js", "CATEGORIES"],
  ["rules/assumptions.js", "ASSUMPTIONS"],
  ["rules/tax.js", "TAX_RULES"],
  ["rules/tax_categories.js", "TAX_CATEGORIES"],
  ["data/personas.js", "PERSONAS"],
  ["copy/copy.js", "COPY"],
  ["ai/outputs.js", "AI_OUTPUTS", true],
  ["tests/skips.js", "TEST_SKIPS", true]
];

const fakeWindow = {};
const loadErrors = [];
for (const [rel, expectName, optional] of WINDOW_FILES) {
  try {
    const r = loadWindowFile(rel, optional);
    if (!r) continue;
    if (r.name !== expectName) loadErrors.push(rel + ": 전역 이름 " + r.name + " (기대 " + expectName + ")");
    fakeWindow[r.name] = r.value;
  } catch (e) {
    loadErrors.push(e.message);
  }
}

const EXPECTED_CSV = path.join(ROOT, "data/generated/expected_results.csv");
const expected = fs.existsSync(EXPECTED_CSV) ? parseCsv(fs.readFileSync(EXPECTED_CSV, "utf8")) : { head: [], rows: [] };

const sandbox = vm.createContext({ window: fakeWindow, console, JSON, Math, Object, Array, Number, String, Date, Error, isNaN, isFinite });
fakeWindow.window = fakeWindow;
for (const rel of ["engine/engine.js", "data/adapter.js", "tests/cases.js", "tests/cases_cards.js"]) {
  if (!fs.existsSync(path.join(ROOT, rel))) {
    if (rel === "tests/cases_cards.js") continue;
    loadErrors.push("파일 없음: " + rel);
    continue;
  }
  try {
    loadScript(rel, sandbox);
  } catch (e) {
    loadErrors.push(rel + ": " + e.message);
  }
}

// node require로도 같은 엔진이 읽히는지 확인 (module.exports)
try {
  const E = require(path.join(ROOT, "engine/engine.js"));
  if (typeof E.calcBenefit !== "function") loadErrors.push("engine/engine.js: module.exports에 calcBenefit 없음");
} catch (e) {
  loadErrors.push("engine/engine.js require 실패: " + e.message);
}

// 브라우저용 기대값 파일 (CSV에서 자동 생성)
function writeExpectedJs() {
  const out = path.join(ROOT, "tests/expected_results.js");
  const body = { schema_version: "1.0", generated_by: "tools/validate.js (data/generated/expected_results.csv 변환)", rows: expected.rows };
  fs.writeFileSync(out, "window.EXPECTED_RESULTS = " + JSON.stringify(body) + ";\n", "utf8");
}

// ---------------------------------------------------------------- 실행
if (DRAFT) {
  if (WRITE) {
    console.error("--with-draft-cards와 --write는 같이 쓸 수 없음 (검수 전 초안 결과를 CSV에 기록하지 않음)");
    process.exit(2);
  }
  const d = loadWindowFile("tests/fixtures/cards_p1p2_draft.js");
  const have = new Set(fakeWindow.CARD_RULES.cards.map((c) => c.product_code));
  fakeWindow.CARD_RULES = { schema_version: fakeWindow.CARD_RULES.schema_version, cards: fakeWindow.CARD_RULES.cards.concat(d.value.cards.filter((c) => !have.has(c.product_code))) };
  console.log("※ 검수 전 8종 초안(tests/fixtures/cards_p1p2_draft.js)을 붙여 실행 — 확인용, 결과를 기록하지 않음");
}
const env = {
  Engine: fakeWindow.Engine,
  Adapter: fakeWindow.Adapter,
  rules: {
    cards: fakeWindow.CARD_RULES,
    categories: fakeWindow.CATEGORIES,
    assumptions: fakeWindow.ASSUMPTIONS,
    tax: fakeWindow.TAX_RULES,
    tax_categories: fakeWindow.TAX_CATEGORIES
  },
  ai: fakeWindow.AI_OUTPUTS || null,
  personas: fakeWindow.PERSONAS,
  expected: expected.rows,
  skip: (fakeWindow.TEST_SKIPS && fakeWindow.TEST_SKIPS.skip) || {}
};

if (loadErrors.length) {
  console.error("로드 오류:");
  loadErrors.forEach((e) => console.error("  - " + e));
}
if (!fakeWindow.TEST_CASES || !env.Engine) {
  console.error("테스트 또는 엔진을 읽지 못해 중단");
  process.exit(2);
}

const results = fakeWindow.TEST_CASES.run(env);

const TAB_NAME = { formula: "계산식", rule: "규칙", integration: "통합" };
const ICON = { pass: "PASS", fail: "FAIL", skip: "SKIP" };
const count = { pass: 0, fail: 0, skip: 0 };
const byTab = {};
for (const r of results) {
  count[r.status]++;
  byTab[r.tab] = byTab[r.tab] || { pass: 0, fail: 0, skip: 0 };
  byTab[r.tab][r.status]++;
}

function fmt(v) {
  if (typeof v === "number") return v.toLocaleString("en-US");
  if (typeof v === "string") return v;
  return JSON.stringify(v);
}

if (!QUIET) {
  let lastTab = null;
  for (const r of results) {
    if (r.tab !== lastTab) {
      console.log("\n=== " + (TAB_NAME[r.tab] || r.tab) + " ===");
      lastTab = r.tab;
    }
    console.log(`[${ICON[r.status]}] ${r.id.padEnd(20)} ${r.section} · ${r.title}`);
    if (r.status !== "pass") {
      if (r.error) console.log("        └ " + r.error);
      for (const c of r.checks.filter((c) => !c.pass)) console.log(`        └ ${c.label}: 결과 ${fmt(c.actual)} / 기대 ${fmt(c.expected)}`);
    }
  }
}

console.log("\n--- 요약 ---");
for (const tab of Object.keys(byTab)) {
  const b = byTab[tab];
  console.log(`${(TAB_NAME[tab] || tab).padEnd(4)} 통과 ${b.pass} · 실패 ${b.fail} · skip ${b.skip}`);
}
console.log(`전체 통과 ${count.pass} · 실패 ${count.fail} · skip ${count.skip} (총 ${results.length})`);

// ---------------------------------------------------------------- --write
function writeStage2() {
  const E = env.Engine;
  const ctxBase = { rules: env.rules, ai: env.ai, asof: "2026-12-15T23:59:59", planner_modified: false };
  // 1) 이소비 추천 순위
  const lee = env.Adapter.toCustomer(env.personas, "p2");
  for (const row of expected.rows) {
    const m = /^P2-RANK-(\d+)$/.exec(row.test_id);
    if (!m) continue;
    const c = JSON.parse(JSON.stringify(lee));
    c.profile.inputs.mile_value_krw = Number(m[1]);
    const r = E.recommendCards(c, ctxBase);
    row.expected = fakeWindow.TEST_CASES.rankingString(r);
    const top = (r.ranking || []).filter((x) => x.ok).slice(0, 3).map((x) => `${x.product_code} ${(x.annual_net.confirmed + x.annual_net.assumed).toLocaleString("en-US")}원`);
    row.note = `임시값 기준(15원)과 0·30원 비교. 연간 순혜택: ${top.join(", ")}. 엔진 결과 기록(validate.js --write), 손으로 고치지 않음`;
  }
  fs.writeFileSync(EXPECTED_CSV, toCsv(expected.head, expected.rows), "utf8");

  // 2) summary_monthly 인정 실적 (iM 카드만)
  const SM = path.join(ROOT, "data/generated/summary_monthly.csv");
  if (fs.existsSync(SM)) {
    const sm = parseCsv(fs.readFileSync(SM, "utf8"));
    const custCache = {};
    for (const row of sm.rows) {
      const cust = custCache[row.persona_id] || (custCache[row.persona_id] = env.Adapter.toCustomer(env.personas, row.persona_id));
      const card = cust && cust.cards.find((c) => c.card_id === row.card_id);
      if (!card || !card.product_code) { row.recognized_perf = ""; continue; }
      const txns = E.normalize(cust, ctxBase).txns;
      const p = E.calcPerformance(card, txns, row.month, ctxBase);
      row.recognized_perf = p.ok ? p.recognized.confirmed + p.recognized.assumed : "";
    }
    fs.writeFileSync(SM, toCsv(sm.head, sm.rows), "utf8");
  }
  console.log("\n--write: expected_results.csv(P2-RANK), summary_monthly.csv(recognized_perf) 기록 완료");
}

if (WRITE) {
  try {
    writeStage2();
  } catch (e) {
    console.error("--write 실패: " + e.message);
  }
}
writeExpectedJs();

if (JSON_OUT) {
  fs.writeFileSync(path.resolve(JSON_OUT), JSON.stringify({ count, byTab, results }, null, 1), "utf8");
}

process.exit(count.fail > 0 || loadErrors.length ? 1 : 0);

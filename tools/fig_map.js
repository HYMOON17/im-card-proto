// 피그마 Screens v2 화면 ↔ 지금 앱 화면 대응표: docs/step7_map.md
// 화면 목록·부품·연결 수는 assets/figma/(fig_extract.js 결과)에서 읽고, 지금 앱 대응·결정은 아래 MAP에 손으로 적음.
// 사용: node tools/fig_map.js  (fig_extract.js 다음에)
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const FIG = path.join(ROOT, 'assets', 'figma');
const SV2 = path.join(FIG, 'screens_v2');

// 피그마 화면 → [지금 앱 화면(렌더 함수 · 캡처), 반영 묶음, 상태]
// 상태: 피그마대로 / 지금 유지(형석) / 바뀔 수 있음 / 시안(하나 고르기) / 새 화면 / 설명용(화면 아님)
const MAP = {
  'H0 iM뱅크 홈': ['홈 renderHome · H-home', 'V2', '피그마대로 (우리 것은 실적 카드·연말정산 배너 2개만)'],
  'H1 상품 탭': ['상품 renderProduct · H-product', 'V3', '피그마대로 (거의 같음)'],
  'H2 카드 상품몰': ['카드 목록 renderCards · cards', 'V3', '피그마대로'],
  '시트 · 기존 화면': ['비활성 메뉴 안내', 'V1', '피그마대로'],
  'A1 AI 소비 분석 중': ['로딩 .loading (12-15)', 'V3', '피그마대로 (3.5초 뒤 A2)'],
  'A1 로딩 · 프로토타입 재생용': ['(A1과 같음)', 'V3', '설명용 — 피그마 재생용'],
  'A2 내 소비에 맞는 카드': ['추천 renderRec · S2-2', 'V3', '피그마대로'],
  'A3 추천 카드 상세': ['카드 상세 renderS23 · S2-3', 'V3', '피그마대로 + 도넛·"어떻게 계산했나요" 유지(형석)'],
  '시트 · 혜택 자세히 보기': ['카드 상세 안 혜택 목록', 'V3', '피그마대로 (접어서 시트로)'],
  '시트 · 예상 혜택 계산': ['카드 상세 "어떻게 계산했나요"', 'V3', '피그마대로 (시트로)'],
  'B1 정보 제공 동의': ['연말정산 동의 renderConsent · S3-consent', 'V5', '피그마대로'],
  'B1-1 소득 유형 확인': ['없음', 'V5', '바뀔 수 있음 (지율·지은 논의)'],
  'B1-1a 근로 + 사업소득 선택': ['없음', 'V5', '바뀔 수 있음'],
  'B1-1b 사업소득자 안내': ['없음', 'V5', '바뀔 수 있음'],
  'B1-2 직접 입력': ['없음', 'V5', '바뀔 수 있음'],
  'B2 연말정산 · 기준금액 전': ['없음 (세 고객 모두 기준금액 넘음)', 'V4', '새 화면'],
  'B2-s 연말정산 · 기준금액 전 (심플)': ['없음', 'V4', '시안 — B2와 둘 중 하나?'],
  'B3 연말정산 · 기준금액 넘은 뒤': ['연말정산 renderS31 · S3-1', 'V4', '피그마대로 (형석: 길게 나온 구성 전체)'],
  'B3-s 연말정산 · 기준금액 넘은 뒤 (심플)': ['없음', 'V4', '시안 — B3와 둘 중 하나?'],
  'B4 남은 12월 결제': ['연말정산 시나리오 renderS32 · S3-2', 'V4', '피그마대로 (새 계산값 있음)'],
  '시트 · 결제 금액 선택': ['없음', 'V4', '피그마대로'],
  '시트 · 기준금액 안내': ['ⓘ 계산 기준 시트', 'V4', '피그마대로'],
  '시트 · 분류 못한 결제': ['없음', 'V4', '피그마대로'],
  '시트 · 안내사항': ['계산 기준 시트 일부', 'V4', '피그마대로'],
  'C1 내 카드 실적': ['내 카드 renderMy·renderS11 · S1-1', 'V2', '피그마대로'],
  'C1-a 내 카드 실적 · 가로 카드': ['없음', 'V2', '시안 — C1과 a·b·c 중 하나?'],
  'C1-a 내 카드 실적 · 가로 카드 · 카드 뒷면': ['없음', 'V2', '시안 (뒤집은 모습)'],
  'C1-b 내 카드 실적 · 세로 카드': ['없음', 'V2', '시안'],
  'C1-b 내 카드 실적 · 세로 카드 · 카드 뒷면': ['없음', 'V2', '시안 (뒤집은 모습)'],
  'C1-c 내 카드 실적 · 심플': ['없음', 'V2', '시안'],
  'C2 카드 실적 상세': ['카드 상세 renderS12 · S1-2', 'V2', '피그마대로'],
  '시트 · 실적에서 빠진 결제': ['카드 상세 안 접힌 목록', 'V2', '피그마대로 (시트로)'],
  '시트 · 혜택 영역별 한도': ['카드 상세 안 한도 접기', 'V2', '피그마대로 (시트로)'],
};
// 지금 앱에만 있는 화면 (피그마에 없음 → 지금대로, 바꿀 땐 형석에게)
const ONLY_APP = [
  ['소비 분석 renderSpend', 'Batch 4. 홈에서 가는 길만 숨기는 안(기본안)'],
  ['알림함 (종 아이콘 시트)', 'Batch 5'],
  ['홈 추천 배너', 'Batch 5·6. 피그마 홈엔 없음'],
  ['결제 전 비교 renderS13·S14', '12-08 회의: 축소·삭제 검토. 피그마 "이번 버전에서 뺀 것"'],
  ['"시연 고객" 전환', '발표자용으로 유지 (12-14 피드백)'],
];

const readme = f => fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
const sections = fs.readdirSync(SV2).filter(d => fs.statSync(path.join(SV2, d)).isDirectory());
// 부품 → 쓰는 화면 (components/*/README.md "## 쓰는 화면")
const compDir = path.join(FIG, 'components');
const byScreen = new Map();
for (const d of fs.readdirSync(compDir).filter(d => fs.statSync(path.join(compDir, d)).isDirectory())) {
  const t = readme(path.join(compDir, d, 'README.md')); const name = (t.match(/^# (.+)$/m) || [])[1] || d;
  const part = t.split('## 쓰는 화면')[1]; if (!part) continue;
  for (const line of part.split('\n## ')[0].split('\n')) {
    const m = line.match(/^- Screens v2 › [^›]+ › (.+?)( \(\d+번\))?$/); if (!m) continue;
    if (!byScreen.has(m[1])) byScreen.set(m[1], new Set()); byScreen.get(m[1]).add(name);
  }
}
const flows = JSON.parse(readme(path.join(SV2, 'flows.json')) || '[]');
const L = ['# 피그마 Screens v2 ↔ 지금 앱 화면 대응표', '',
  '- `node tools/fig_map.js`로 만듦 (화면·부품·연결 수는 assets/figma에서 읽고, 지금 앱 대응·상태는 tools/fig_map.js 안 MAP).',
  '- 상태: **피그마대로** = 피그마 모양·구성 그대로 옮김 / **시안** = 같은 화면의 다른 안, 하나 고르기(UI팀 질문) / **바뀔 수 있음** = 논의 중이라 맨 뒤 / **새 화면** = 지금 앱에 없음.',
  '- 피그마에 말이 없는 내용 = 지금 앱이 맞음. 바꿀 때 형석에게 먼저 묻기 (12-15).',
  '- 반영 묶음 V0~V6 = docs/step7_plan.md 5절. 화면 구성(블록·부품·위치·색·글자) = 각 화면 폴더 README. 움직임 = assets/figma/screens_v2/motion.md.', ''];
let n = 0;
for (const s of sections.sort()) {
  const dir = path.join(SV2, s);
  const screens = fs.readdirSync(dir).filter(d => fs.statSync(path.join(dir, d)).isDirectory() && MAP[d]);
  if (!screens.length) continue;
  L.push(`## ${s}`, '', '| 피그마 화면 | 구성표 | 지금 앱 | 묶음 | 상태 | 쓰는 부품 | 나가는 연결 |', '|---|---|---|---|---|---|---|');
  for (const sc of screens.sort()) {
    const [app, v, st] = MAP[sc]; n++;
    const parts = [...(byScreen.get(sc) || [])].filter(p => !/^Element\/(StatusBar|HomeIndicator)$/.test(p)).sort();
    const out = flows.filter(f => f.screen === sc).length;
    L.push(`| ${sc} | [구성](<../assets/figma/screens_v2/${s}/${sc}/README.md>) | ${app} | ${v} | ${st} | ${parts.join(', ') || '-'} | ${out} |`);
  }
  L.push('');
}
const missing = []; for (const s of sections) for (const d of fs.readdirSync(path.join(SV2, s))) if (fs.statSync(path.join(SV2, s, d)).isDirectory() && !MAP[d] && /^(A|B|C|H)\d|^시트/.test(d)) missing.push(`${s} › ${d}`);
if (missing.length) L.push('## 표에 아직 없는 피그마 화면', '', ...missing.map(m => `- ${m}`), '');
L.push('## 지금 앱에만 있는 화면 (피그마에 없음 → 지금대로)', '', '| 화면 | 메모 |', '|---|---|', ...ONLY_APP.map(r => `| ${r[0]} | ${r[1]} |`), '');
fs.writeFileSync(path.join(ROOT, 'docs', 'step7_map.md'), L.join('\n'));
console.log('화면', n, '빠짐', missing);

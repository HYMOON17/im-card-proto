// fig_extract.js가 쓰는 움직임 정리: 페이지 하나 → <폴더>/motion.md
// 피그마 프로토타입 설정(트리거·동작·전환·시간·곡선)을 개발용으로 옮김: CSS 곡선, 시트 모양, 자동 넘김, 시작점별 흐름, 스크롤, 같은 이름 레이어 움직임.
'use strict';
const fs = require('fs');
const path = require('path');

const gid = g => g ? `${g.sessionID}:${g.localID}` : null;
// 피그마 곡선 → CSS (피그마 도움말의 값. *_CUBIC은 easings.net 값)
const EASE = {
  LINEAR: 'linear', EASE_IN: 'cubic-bezier(0.42, 0, 1, 1)', EASE_OUT: 'cubic-bezier(0, 0, 0.58, 1)', EASE_IN_AND_OUT: 'cubic-bezier(0.42, 0, 0.58, 1)',
  EASE_IN_BACK: 'cubic-bezier(0.3, -0.05, 0.7, -0.5)', EASE_OUT_BACK: 'cubic-bezier(0.45, 1.45, 0.8, 1)', EASE_IN_AND_OUT_BACK: 'cubic-bezier(0.7, -0.4, 0.4, 1.4)',
  IN_CUBIC: 'cubic-bezier(0.32, 0, 0.67, 0)', OUT_CUBIC: 'cubic-bezier(0.33, 1, 0.68, 1)', INOUT_CUBIC: 'cubic-bezier(0.65, 0, 0.35, 1)',
};
const TR = { DISSOLVE: '페이드(겹쳐 사라지며 나타남)', SMART_ANIMATE: '스마트 애니메이트(같은 이름 레이어가 위치·크기·색을 이어서 바꿈)', INSTANT_TRANSITION: '바로' };
const NAV = { NAVIGATE: '화면 이동', OVERLAY: '겹쳐 띄우기(시트)', SWAP: '띄운 창 바꾸기', SWAP_STATE: '부품 모양 바꾸기(변형)' };
const sec = v => `${+(+v).toFixed(2)}초`;

function buildMotion(doc, ctx) {
  const { page, allScreens, base, safe } = ctx;
  const par = n => n && n.parentIndex && doc.by.get(gid(n.parentIndex.guid));
  const screenIds = new Set(allScreens.map(s => s.node.id));
  const screenOf = n => { let c = n; for (let i = 0; c && i < 60; i++) { if (screenIds.has(c.id)) return c; c = par(c); } return null; };
  const inPage = n => { let c = n; for (let i = 0; c && i < 60; i++) { if (c === page) return true; c = par(c); } return false; };
  const setName = n => { const p = par(n); return p && p.isStateGroup ? p.name : null; };
  const nodes = [...doc.by.values()].filter(inPage);
  // 부품 원본 안 연결은 화면에 놓인 곳마다 생기므로, 원본(부품 정의)에서 한 번만 셈
  const rows = [];
  const addRows = (n, where) => {
    for (const it of n.prototypeInteractions || []) {
      if (it.isDeleted) continue;
      const ev = it.event || {};
      for (const a of it.actions || []) rows.push({ n, where, ev: ev.interactionType, delay: ev.transitionTimeout, a, dest: doc.by.get(gid(a.transitionNodeID)) });
    }
  };
  for (const n of nodes) addRows(n, screenOf(n));
  // 이 페이지 화면에 놓인 부품의 원본 안 연결 (다른 페이지에 있는 부품 포함)
  const masters = new Set();
  const walkInst = n => { for (const c of doc.children(n)) { if (c.type === 'INSTANCE') { const m = doc.by.get(gid(c.symbolData && c.symbolData.symbolID)); const s = m && par(m); const top = s && s.isStateGroup ? s : m; if (top && !masters.has(top.id) && !inPage(top)) { masters.add(top.id); (top.isStateGroup ? doc.children(top) : [top]).forEach(v => { const st = [v]; while (st.length) { const x = st.pop(); addRows(x, null); st.push(...doc.children(x)); } }); } } walkInst(c); } };
  for (const s of allScreens) walkInst(s.node);

  const L = [`# 움직임·화면 전환 정리 — ${page.name}`, '',
    '- 피그마 프로토타입 설정을 개발용으로 옮긴 것. 화살표 하나하나는 [flows.md](flows.md), 여기는 "어떻게 움직이나" 기준으로 묶음.',
    '- 곡선은 CSS `transition-timing-function` 값으로 같이 적음 (피그마 도움말 값, *_CUBIC은 easings.net 값).', ''];

  // 1) 움직임 종류
  const kinds = new Map();
  for (const r of rows) {
    const a = r.a; const nav = a.connectionType === 'BACK' ? '뒤로' : a.connectionType === 'CLOSE' ? '창 닫기' : (NAV[a.navigationType] || a.navigationType || '');
    const k = [r.ev === 'AFTER_TIMEOUT' ? `자동 ${sec(r.delay || 0)} 뒤` : '누르기', nav, a.transitionType ? (TR[a.transitionType] || a.transitionType) : '', a.transitionDuration ? sec(a.transitionDuration) : '', a.easingType || ''].join('|');
    kinds.set(k, (kinds.get(k) || 0) + 1);
  }
  L.push('## 1. 움직임 종류 (전부)', '', '| 트리거 | 동작 | 전환 | 시간 | 곡선 | CSS 곡선 | 개수 |', '|---|---|---|---|---|---|---|');
  for (const [k, c] of [...kinds].sort((x, y) => y[1] - x[1])) { const [t, n, tr, d, e] = k.split('|'); L.push(`| ${t} | ${n} | ${tr || '-'} | ${d || '-'} | ${e || '-'} | ${e ? '`' + (EASE[e] || '?') + '`' : '-'} | ${c} |`); }
  L.push('', '- 뒤로·창 닫기에는 피그마가 전환을 따로 두지 않음 → 열 때 움직임을 거꾸로 (피그마 기본 동작).', '');
  // 한눈에 (개발에서 상수로 둘 값)
  const top = (pred) => { const m = new Map(); for (const r of rows) if (pred(r)) { const k = `${r.a.transitionDuration ? sec(r.a.transitionDuration) : ''} ${r.a.easingType || ''}`.trim(); m.set(k, (m.get(k) || 0) + 1); } return [...m].sort((a, b) => b[1] - a[1]).map(x => x[0])[0] || '-'; };
  L.push('### 한눈에 (개발 상수 후보)', '',
    `- 화면 이동: 스마트 애니메이트 ${top(r => r.a.navigationType === 'NAVIGATE' && r.ev === 'ON_CLICK')} — 같은 블록은 이어서 움직이고 나머지는 페이드`,
    `- 시트 열기: 페이드 ${top(r => r.a.navigationType === 'OVERLAY')} — 딤 포함 한꺼번에`,
    `- 부품 누르기(모양 바꾸기): ${top(r => r.a.navigationType === 'SWAP_STATE' && r.ev === 'ON_CLICK')}`,
    `- 자동 이어짐·반복: ${[...new Set(rows.filter(r => r.ev === 'AFTER_TIMEOUT').map(r => `${sec(r.delay || 0)} 뒤 ${sec(r.a.transitionDuration || 0)} ${r.a.easingType || ''}`.trim()))].join(' / ') || '-'}`, '');

  // 2) 시트(겹쳐 띄우기)
  const sheets = new Map();
  for (const r of rows) if ((r.a.navigationType === 'OVERLAY' || r.a.navigationType === 'SWAP') && r.dest) {
    if (!sheets.has(r.dest.id)) sheets.set(r.dest.id, { d: r.dest, from: new Set(), motion: new Set() });
    const s = sheets.get(r.dest.id); s.from.add(`${r.where ? r.where.name : '(부품 안)'} › ${r.n.name}`);
    s.motion.add(`${TR[r.a.transitionType] || r.a.transitionType} ${sec(r.a.transitionDuration || 0)} ${r.a.easingType || ''}`.trim());
  }
  if (sheets.size) {
    L.push('## 2. 시트 (겹쳐 띄우는 창)', '',
      '- 시트 프레임 = 375×812 전체 화면. 바탕에 검정 투명 배경(딤)이 프레임 채우기로 들어 있고, 그 위 "Dim (닫기)" 레이어를 누르면 닫힘. 흰 "Bottom Sheet"는 화면 아래에 붙음.',
      '- 피그마 전환은 시트 전체가 **페이드**로 나타남(아래에서 밀려 올라오지 않음). 개발에서 올라오는 움직임을 쓸지는 UI팀 질문 목록에.', '',
      '| 시트 | 섹션 | 딤 | 흰 시트 높이 (위치 y) | 닫는 곳 | 여는 곳 | 움직임 |', '|---|---|---|---|---|---|---|');
    for (const { d, from, motion } of sheets.values()) {
      const p = doc.pos(d); const kids = doc.children(d);
      const bs = kids.find(k => /Bottom Sheet/i.test(k.name)); const bp = bs && doc.pos(bs);
      const dim = (d.fillPaints || []).filter(f => f.visible !== false && f.type === 'SOLID').map(f => `#${[f.color.r, f.color.g, f.color.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase()} ${Math.round((f.opacity ?? 1) * (f.color.a ?? 1) * 100)}%`).join(', ');
      const closers = new Set();
      for (const r of rows) if (r.a.connectionType === 'CLOSE' && screenOf(r.n) === d) closers.add(r.n.name);
      for (const r of rows) if (r.a.connectionType === 'CLOSE' && !screenOf(r.n)) { let c = r.n; for (let i = 0; c && i < 30; i++) { if (c === d) { closers.add(r.n.name); break; } c = par(c); } }
      // 부품 안 닫기 버튼
      const st = [d]; while (st.length) { const x = st.pop(); for (const it of x.prototypeInteractions || []) if (!it.isDeleted && (it.actions || []).some(a => a.connectionType === 'CLOSE')) closers.add(x.name); st.push(...doc.children(x)); }
      const secName = (par(d) || {}).name || '';
      L.push(`| ${d.name} | ${secName} | ${dim || '-'} | ${bp ? `${Math.round(bp.h)} (y ${Math.round(bp.y - p.y)})` : '-'} | ${[...closers].join(', ') || '-'} | ${[...from].slice(0, 6).join('<br>')}${from.size > 6 ? `<br>외 ${from.size - 6}곳` : ''} | ${[...motion].join(', ')} |`);
    }
    L.push('');
  }

  // 3) 자동 넘김
  const auto = rows.filter(r => r.ev === 'AFTER_TIMEOUT');
  if (auto.length) {
    L.push('## 3. 자동으로 넘어가는 것', '', '| 어디 | 몇 초 뒤 | 동작 | 가는 곳 | 움직임 |', '|---|---|---|---|---|');
    for (const r of auto) {
      const who = r.where ? r.where.name : (setName(r.n) ? `${setName(r.n)} · ${r.n.name}` : r.n.name);
      const dest = r.dest ? (setName(r.dest) ? `${setName(r.dest)} · ${r.dest.name}` : r.dest.name) : '';
      L.push(`| ${who} | ${sec(r.delay || 0)} | ${NAV[r.a.navigationType] || r.a.navigationType} | ${dest} | ${TR[r.a.transitionType] || r.a.transitionType} ${sec(r.a.transitionDuration || 0)} ${r.a.easingType || ''} |`);
    }
    L.push('', '- 0.01초 뒤 = "바로 이어서". 변형끼리 0.01초 자동 연결이 고리를 이루면 무한 반복(로딩 애니메이션).',
      '- 카드 뒤집기 = 누르면 "Flip to …" 중간 모양(카드 폭이 가운데로 2pt까지 줄어듦)으로 0.15초(EASE_IN), 이어서 0.01초 뒤 반대 면이 다시 넓어지며 0.18초(OUT_CUBIC). 두 단계 합 약 0.34초 = 3D 회전이 아니라 가로로 접혔다 펴지는 2D 뒤집기.', '');
  }

  // 4) 누르면 모양만 바뀌는 부품 (SWAP_STATE)
  const sw = rows.filter(r => r.a.navigationType === 'SWAP_STATE' && r.ev !== 'AFTER_TIMEOUT');
  if (sw.length) {
    const g = new Map();
    for (const r of sw) { const k = setName(r.n) || (r.where ? r.where.name + ' › ' + r.n.name : r.n.name); if (!g.has(k)) g.set(k, new Set()); g.get(k).add(`${r.n.name} → ${r.dest ? r.dest.name : '?'} (${TR[r.a.transitionType] || r.a.transitionType} ${sec(r.a.transitionDuration || 0)} ${r.a.easingType || ''})`); }
    L.push('## 4. 누르면 모양만 바뀌는 부품 (화면은 그대로)', '');
    for (const [k, v] of g) L.push(`- **${k}**`, ...[...v].map(x => `  - ${x}`));
    L.push('');
  }

  // 5) 시작점별 흐름
  const starts = nodes.filter(n => n.prototypeStartingPoint).sort((a, b) => (a.prototypeStartingPoint.position < b.prototypeStartingPoint.position ? -1 : 1));
  if (starts.length) {
    L.push('## 5. 프로토타입 시작점과 이어지는 화면', '', '- 피그마 "플로우 시작점" 순서. 누르기로 갈 수 있는 화면을 가까운 순서로 (시트는 [시트], 홈·뒤로 공통 버튼은 뺌).', '');
    const nextOf = s => { const out = []; for (const r of rows) if (r.where === s && r.dest && (r.a.navigationType === 'NAVIGATE' || r.a.navigationType === 'OVERLAY')) { const d = screenIds.has(r.dest.id) ? r.dest : screenOf(r.dest) || r.dest; if (d === s) continue; if (/^Icon\/(Home|Chatbot|Search|Menu)$/.test(r.n.name)) continue; out.push({ d, sheet: r.a.navigationType === 'OVERLAY', by: r.n.name, auto: r.ev === 'AFTER_TIMEOUT' }); } return out; };
    for (const s of starts) {
      L.push(`### ${s.prototypeStartingPoint.name}`, '', `- 시작 화면: **${s.name}**`);
      const seen = new Set([s.id]); let q = [s]; let depth = 0;
      while (q.length && depth < 6) {
        const nx = []; const line = [];
        for (const x of q) for (const e of nextOf(x)) { if (seen.has(e.d.id)) continue; seen.add(e.d.id); if (!e.sheet) nx.push(e.d); line.push(`${e.sheet ? '[시트] ' : ''}${e.d.name} ← ${x.name}의 "${e.by}"${e.auto ? ' (자동)' : ''}`); }
        if (line.length) L.push(`- ${++depth}단계: ${line.join(' · ')}`); else break;
        q = nx;
      }
      L.push('');
    }
  }

  // 6) 스크롤
  const isSB = c => c.type === 'INSTANCE' && /Element\/StatusBar/.test((doc.by.get(gid(c.symbolData && c.symbolData.symbolID)) || {}).name || '');
  const isPhone = n => doc.children(n).some(c => isSB(c) || doc.children(c).some(isSB)) || doc.pos(n).w === 375;
  const tall = allScreens.filter(s => doc.pos(s.node).h > 812 + 1 && s.node.type === 'FRAME' && isPhone(s.node));
  const hor = nodes.filter(n => n.scrollDirection && n.scrollDirection !== 'NONE');
  L.push('## 6. 스크롤', '', '- 피그마 화면 높이가 812보다 크면 세로 스크롤 화면 (첫 화면 = 위 812).',
    '- 피그마에 "스크롤해도 고정" 설정은 없음 → 아래 버튼(Bottom CTA)·상단 바가 스크롤 때 고정인지는 지금 앱 방식을 따르고 UI팀에 확인.', '');
  if (tall.length) L.push('| 화면 | 높이 | 스크롤 길이 |', '|---|---|---|', ...tall.map(s => `| ${s.node.name} | ${Math.round(doc.pos(s.node).h)} | ${Math.round(doc.pos(s.node).h - 812)} |`), '');
  if (hor.length) L.push('옆으로 넘기는 영역:', '', ...hor.map(n => `- ${screenOf(n) ? screenOf(n).name + ' › ' : ''}${n.name} — ${n.scrollDirection === 'HORIZONTAL' ? '가로' : n.scrollDirection === 'VERTICAL' ? '세로' : '가로·세로'} 스크롤, 보이는 폭 ${Math.round(doc.pos(n).w)} · 안쪽 내용 폭 ${Math.round(Math.max(0, ...doc.children(n).map(c => doc.pos(c).x + doc.pos(c).w - doc.pos(n).x)))}`), '');

  // 7) 스마트 애니메이트 화면 이동: 같은 이름 레이어
  const pairs = new Map();
  for (const r of rows) if (r.a.navigationType === 'NAVIGATE' && r.a.transitionType === 'SMART_ANIMATE' && r.where && r.dest && screenIds.has(r.dest.id) && !/^Icon\/Home$/.test(r.n.name)) pairs.set(r.where.id + '>' + r.dest.id, [r.where, r.dest]);
  if (pairs.size) {
    const map = s => { const m = new Map(); const sp = doc.pos(s); const rec = (n, pre, d) => { for (const c of doc.children(n)) { if (c.visible === false) continue; const k = pre + '/' + c.name; if (!m.has(k)) { const p = doc.pos(c); m.set(k, { x: p.x - sp.x, y: p.y - sp.y, w: p.w, h: p.h }); } if (d < 3 && c.type !== 'INSTANCE') rec(c, k, d + 1); } }; rec(s, '', 0); return m; };
    L.push('## 7. 스마트 애니메이트 화면 이동에서 움직이는 레이어', '',
      '- 스마트 애니메이트는 두 화면에서 **이름(경로)이 같은 레이어**를 이어서 움직이고, 없는 것은 페이드로 나타나거나 사라짐.',
      '- 홈 버튼 이동은 뺌. 위치·크기가 2pt 넘게 바뀐 레이어만 적음 (상태바·홈 인디케이터 제외).', '');
    for (const [a, b] of pairs.values()) {
      const ma = map(a), mb = map(b); const moved = [];
      let same = 0;
      for (const [k, p] of ma) { const q = mb.get(k); if (!q) continue; if (/StatusBar|HomeIndicator/.test(k)) continue; const dx = q.x - p.x, dy = q.y - p.y, dw = q.w - p.w, dh = q.h - p.h; if (Math.max(Math.abs(dx), Math.abs(dy), Math.abs(dw), Math.abs(dh)) > 2) moved.push(`${k.slice(1)} (${dx || dy ? `이동 ${Math.round(dx)},${Math.round(dy)}` : ''}${(dx || dy) && (dw || dh) ? ' · ' : ''}${dw || dh ? `크기 ${Math.round(dw) >= 0 ? '+' : ''}${Math.round(dw)},${Math.round(dh) >= 0 ? '+' : ''}${Math.round(dh)}` : ''})`); else same++; }
      const gone = [...ma.keys()].filter(k => !mb.has(k) && k.split('/').length === 2).length, come = [...mb.keys()].filter(k => !ma.has(k) && k.split('/').length === 2).length;
      L.push(`- **${a.name} → ${b.name}**: 그대로 ${same} · 움직임 ${moved.length} · 사라짐 ${gone} · 새로 나타남 ${come} (맨 위 블록 기준)`);
      for (const m of moved.slice(0, 8)) L.push(`  - ${m}`);
      if (moved.length > 8) L.push(`  - 외 ${moved.length - 8}개`);
    }
    L.push('');
  }

  fs.writeFileSync(path.join(base, 'motion.md'), L.join('\n'));
  return { rows: rows.length, sheets: sheets.size, auto: auto.length, starts: starts.length, tall: tall.length, pairs: pairs.size };
}

module.exports = { buildMotion, EASE };

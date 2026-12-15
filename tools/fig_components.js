// fig_extract.js가 쓰는 부품 목록: Screens v2(+Prototype)에서 쓰는 부품 → assets/figma/components/
// 부품(컴포넌트 세트)마다 폴더 하나: 변형별 그림(2배) + 변형별 구성표 + 속성 + 부품 안 움직임 + 쓰는 화면.
// 그림 출처: 같은 .fig에서 내보낸 섹션 PNG(--png) 또는 12-12에 받아 둔 docs/design_system/figma/components/*.png.
'use strict';
const fs = require('fs');
const path = require('path');

const gid = g => g ? `${g.sessionID}:${g.localID}` : null;
// 섹션·프레임 이름 → 12-12에 받아 둔 영역 그림 (12-12 내보내기: 2배, 3 Component 섹션은 사방 40pt 여백)
const AREA_PNG = {
  '3 Component/1 Layout': '1_layout.png', '3 Component/2 Action': '2_action.png', '3 Component/3 Selection and Input': '3_selection_input.png',
  '3 Component/4 Content': '4_content.png', '3 Component/5 Loading': '5_loading.png', '3 Component/6 Navigation': '6_navigation.png',
  '3 Component/7 Feedback': '7_feedback.png', '3 Component/8 Presentation': '8_presentation.png',
  '2 Element/Element': '0_element.png', 'Resource/Resource': '0_resource.png',
};
const isIconNode = (chainOf, n) => { const pg = chainOf(n).find(x => x.type === 'CANVAS'); return !!pg && pg.name === '1 Theme'; };

function buildComponents(doc, pages, H, opt) {
  const { safe, pngRead, pngWrite, flatten, textOf, describeInter, spec } = H;
  const OUT = opt.out; const rootRel = opt.rootRel;
  const par = n => n && n.parentIndex && doc.by.get(gid(n.parentIndex.guid));
  const chain = n => { const a = []; let c = n; while (c) { a.unshift(c); c = par(c); } return a; };
  const masterOf = inst => doc.by.get(gid(inst.symbolData && inst.symbolData.symbolID));
  const setOf = m => { const p = par(m); return p && p.isStateGroup ? p : null; };

  // 1) 쓰는 곳: 페이지 → 화면 이름 (부품 안 부품도 셈)
  const uses = new Map(); // master id → Map(화면 표시 이름 → 횟수)
  const add = (mid, where) => { if (!uses.has(mid)) uses.set(mid, new Map()); const u = uses.get(mid); u.set(where, (u.get(where) || 0) + 1); };
  const walk = (n, where, stack) => {
    for (const c of doc.children(n)) {
      if (c.visible === false) continue;
      if (c.type === 'INSTANCE') {
        const m = masterOf(c);
        if (m) {
          add(m.id, where);
          // 덮어쓰기로 바뀐 안쪽 부품
          for (const ov of (c.symbolData && c.symbolData.symbolOverrides) || []) if (ov.overriddenSymbolID) { const om = doc.by.get(gid(ov.overriddenSymbolID)); if (om) add(om.id, where); }
          if (!stack.has(m.id)) walk(m, where, new Set([...stack, m.id]));
        }
      }
      walk(c, where, stack);
    }
  };
  for (const pg of opt.usePages) {
    const page = pages.find(p => p.name === pg.name); if (!page) continue;
    for (const s of doc.children(page)) {
      const list = s.type === 'SECTION' ? doc.children(s) : [s];
      for (const c of list) walk(c, `${pg.label} › ${s.type === 'SECTION' ? s.name + ' › ' : ''}${c.name}`, new Set());
    }
  }

  // 2) 부품 묶기: 세트(변형 묶음) 또는 단독 부품
  const groups = new Map(); // key → { node, variants:[master], isSet }
  for (const mid of uses.keys()) {
    const m = doc.by.get(mid); if (!m) continue;
    const s = setOf(m);
    const key = s ? s.id : m.id;
    if (!groups.has(key)) groups.set(key, { node: s || m, isSet: !!s, used: new Set() });
    groups.get(key).used.add(m.id);
  }
  // 세트는 쓰지 않는 변형도 함께 (움직임 상태 등)
  for (const g of groups.values()) g.variants = g.isSet ? doc.children(g.node).filter(v => v.type === 'SYMBOL') : [g.node];

  // 3) 그림 출처 찾기
  const pngCache = new Map();
  const loadPng = f => { if (!pngCache.has(f)) pngCache.set(f, pngRead(fs.readFileSync(f))); return pngCache.get(f); };
  const sectionPngs = [];
  for (const d of opt.pngDirs || []) for (const f of fs.readdirSync(d).filter(f => /\.png$/i.test(f))) sectionPngs.push({ f, full: path.join(d, f) });
  function sourceFor(m) {
    const ch = chain(m); const page = ch.find(x => x.type === 'CANVAS');
    // (가) 지금 .fig와 같은 날 내보낸 섹션 PNG
    for (const x of ch) {
      if (x.type !== 'SECTION' && !(x.type === 'FRAME' && par(x) && par(x).type === 'CANVAS')) continue;
      const want = safe(x.name);
      const hit = sectionPngs.find(p => p.f.replace(/(@\dx)?\.png$/i, '').trim() === want);
      if (hit) { const img = loadPng(hit.full); const r = doc.pos(x); return { img, r, sc: img.w / r.w, pad: 0, label: `${page.name} › ${x.name} (섹션 PNG, 12-15)` }; }
    }
    // (나) 12-12에 받아 둔 영역 그림
    for (const x of ch) {
      if (x.type === 'CANVAS') continue;
      const k = `${page.name}/${x.name}`;
      if (!AREA_PNG[k]) continue;
      const full = path.join(opt.areaDir, AREA_PNG[k]);
      if (!fs.existsSync(full)) continue;
      const img = loadPng(full); const r = doc.pos(x);
      const sc = Math.round(img.w / r.w) || 1; // 2배 또는 1배
      const pad = (img.w - r.w * sc) / 2 / sc;
      if (Math.abs((img.h - r.h * sc) / 2 / sc - pad) > 2) continue; // 크기가 안 맞으면 버림 (그 뒤 피그마가 바뀜)
      return { img, r, sc, pad, label: `${page.name} › ${x.name} (12-12에 받은 ${AREA_PNG[k]}, 지금과 다를 수 있음)` };
    }
    return null;
  }
  const crop = (src, n, file) => {
    const q = doc.pos(n); const x = (q.x - src.r.x + src.pad) * src.sc, y = (q.y - src.r.y + src.pad) * src.sc;
    if (![x, y, q.w, q.h, src.sc].every(Number.isFinite)) { console.error("자르기 값 이상", n.name, q, src.label, src.sc, src.pad); return false; }
    if (x < 0 || y < 0 || x + q.w * src.sc > src.img.w + 1 || y + q.h * src.sc > src.img.h + 1) return false;
    // 2배가 아니면 2배로 맞추지 않고 그대로 (1배 그림은 README에 적음)
    // 내보낸 PNG에 안 그려진 부분(거의 흰색만)은 버림 → "다시 내보내기 필요"
    const X0 = Math.max(0, Math.round(x)), Y0 = Math.max(0, Math.round(y)), W = Math.round(q.w * src.sc), Hh = Math.round(q.h * src.sc), b = src.img.bpp;
    let ink = 0, tot = 0;
    for (let yy = Y0; yy < Math.min(src.img.h, Y0 + Hh); yy += 2) for (let xx = X0; xx < Math.min(src.img.w, X0 + W); xx += 2) {
      const i = (yy * src.img.w + xx) * b; tot++;
      if ((b === 4 ? src.img.px[i + 3] > 40 : true) && (src.img.px[i] < 250 || src.img.px[i + 1] < 250 || src.img.px[i + 2] < 250)) ink++;
    }
    if (tot && q.h >= 16 && ink / tot < 0.01) return "blank";
    fs.writeFileSync(file, pngWrite(src.img, x, y, q.w * src.sc, q.h * src.sc)); return true;
  };

  // 4) 쓰기
  fs.mkdirSync(OUT, { recursive: true });
  const ICONQ = g => isIconNode(chain, g.node) ? 1 : 0;
  const ordered = [...groups.values()].sort((a, b) => (ICONQ(a) - ICONQ(b)) || a.node.name.localeCompare(b.node.name));
  const index = ['# 부품 (컴포넌트) 목록', '',
    '- Screens v2와 Screens – Prototype 화면에서 쓰는 부품만. 부품 안에 든 부품도 셈.',
    '- 부품마다 폴더: 변형별 그림(2배) · 구성표(크기·쌓기·간격·여백·색 토큰·모서리·글자 스타일) · 속성 · 부품 안 움직임 · 쓰는 화면.',
    '- "그림 없음" = 그 부품이 있는 영역을 아직 PNG로 못 받음 → UI팀 요청 목록(docs/step7_plan.md)에 넣음.',
    '- 아이콘(1 Theme 페이지)은 아래 표 맨 끝. SVG 대응은 4단계(assets/figma/icons)에서.', '',
    '| 부품 | 원본 위치 | 변형 (쓰는 것/전체) | 쓰는 화면 | 그림 |', '|---|---|---|---|---|'];
  const need = new Set(); const blank = new Set();
  let cropped = 0;
  for (const g of ordered) {
    const name = g.node.name; const isIcon = !!ICONQ(g);
    const page = chain(g.node).find(x => x.type === 'CANVAS');
    const home = chain(g.node).filter(x => x.type === 'SECTION' || (x.type === 'FRAME' && par(x) && par(x).type === 'CANVAS' && x !== g.node)).map(x => x.name).join(' › ');
    const where = new Map();
    for (const v of g.variants) for (const [w, c] of uses.get(v.id) || []) where.set(w, (where.get(w) || 0) + c);
    const src = sourceFor(g.node);
    if (!src && !isIcon) need.add(`${page.name}${home ? ' › ' + home : ''}`);
    const folder = safe(name.replace(/\//g, ' - '));
    if (isIcon) { index.push(`| ${name} | ${page.name}${home ? ' › ' + home : ''} | ${g.used.size}/${g.variants.length} | ${where.size} | 4단계 |`); continue; }
    const dir = path.join(OUT, folder); fs.mkdirSync(dir, { recursive: true });
    const L = [`# ${name}`, '', `- 원본: ${page.name}${home ? ' › ' + home : ''} · 노드 \`${g.node.id}\``, `- 그림 출처: ${src ? src.label : '없음 (이 영역 PNG 필요)'}`];
    // 속성
    const defs = g.node.componentPropDefs || [];
    const orders = g.node.stateGroupPropertyValueOrders || [];
    if (orders.length) L.push(`- 변형 축: ${orders.map(o => `**${o.property}** = ${o.values.join(' / ')}`).join(' · ')}`);
    const other = defs.filter(d => d.type !== 'VARIANT');
    for (const v of g.variants) for (const d of v.componentPropDefs || []) if (d.type !== 'VARIANT' && !other.find(o => o.name === d.name)) other.push(d);
    if (other.length) L.push(`- 켜고 끄는·바꾸는 속성: ${other.map(d => `**${d.name}** (${d.type === 'BOOL' ? '켜기/끄기, 기본 ' + ((d.initialValue && d.initialValue.boolValue) ? '켬' : '끔') : d.type === 'TEXT' ? '글, 기본 "' + ((d.initialValue && d.initialValue.textValue && d.initialValue.textValue.characters) || '') + '"' : d.type === 'INSTANCE_SWAP' ? '안쪽 부품 바꾸기' : d.type})`).join(' · ')}`);
    if (src && src.sc < 2) L.push(`- 그림 배율: ${src.sc}배 (12-12 내보내기가 ${src.sc}배라 다른 부품보다 작음)`);
    L.push(`- 쓰는 변형 ${g.used.size}개 / 전체 ${g.variants.length}개`, '');
    // 부품 안 움직임 (변형끼리 바뀜 등)
    const motion = [];
    for (const v of g.variants) for (const it of flatten(doc, v)) for (const inter of it.interactions || []) {
      if (inter.isDeleted) continue;
      for (const d of describeInter(doc, inter)) motion.push(`- ${v.name}${it.id !== v.id ? ` 안 "${it.name}"` : ''}: ${d.trig} · ${d.act}${d.motion ? ` (${d.motion})` : ''} → **${d.dest}**`);
    }
    if (motion.length) L.push('## 부품 안 움직임', '', '- 화면에 놓인 뒤에도 부품 스스로 하는 동작 (변형끼리 바뀜)', ...[...new Set(motion)], '');
    L.push('## 쓰는 화면', '', ...[...where].sort().map(([w, c]) => `- ${w}${c > 1 ? ` (${c}번)` : ''}`), '');
    L.push('## 변형', '');
    let i = 0;
    for (const v of g.variants) {
      const num = String(++i).padStart(2, '0');
      const file = `${num} ${safe(v.name)}.png`;
      const res = src && crop(src, v, path.join(dir, file));
      const ok = res === true; if (ok) cropped++;
      if (res === 'blank') { blank.add(`${name} (${page.name}${home ? ' › ' + home : ''})`); try { fs.unlinkSync(path.join(dir, file)); } catch (e) {} }
      const vp = doc.pos(v);
      L.push(`### ${num} ${v.name}${g.used.has(v.id) ? '' : '  (화면에선 안 씀)'}`, '');
      if (ok) L.push(`![${v.name}](<${file}>)`, '');
      else if (res === 'blank') L.push('- 그림: 섹션 PNG에 이 변형이 안 그려져 있음 → 다시 내보내기 필요 (화면에 놓인 모습은 아래 "쓰는 화면"의 화면 그림에 있음)', '');
      L.push(`- ${spec.describe(v, vp)}`);
      const sub = []; spec.tree(v, vp, 0, 3, sub);
      if (sub.length) L.push('- 안쪽 구성:', ...sub.map(s => '  ' + s));
      L.push('');
    }
    fs.writeFileSync(path.join(dir, 'README.md'), L.join('\n'));
    index.push(`| [${name}](<${folder}/README.md>) | ${page.name}${home ? ' › ' + home : ''} | ${g.used.size}/${g.variants.length} | ${where.size} | ${src ? (src.pad ? '12-12 그림' : '있음') : '**없음**'} |`);
  }
  if (blank.size) index.push('', '## PNG에 안 그려진 부품 (다시 내보내기 필요)', '', '- 섹션 PNG에는 자리만 있고 그림이 비어 있음. 부품 세트만 따로 선택해 PNG 2배로 내보내 주면 됨.', ...[...blank].sort().map(n => `- ${n}`));
  if (need.size) index.push('', '## 그림이 없는 영역 (PNG 2배 내보내기 필요)', '', ...[...need].sort().map(n => `- ${n}`));
  fs.writeFileSync(path.join(OUT, 'README.md'), index.join('\n') + '\n');
  const iconUse = {}; for (const g of ordered) if (ICONQ(g)) { const w = new Set(); for (const v of g.variants) for (const k of (uses.get(v.id) || new Map()).keys()) w.add(k); iconUse[g.node.name] = w.size; }
  return { iconUse, groups: groups.size, icons: ordered.filter(g => ICONQ(g)).length, cropped, need: [...need], blank: [...blank] };
}

module.exports = { buildComponents };

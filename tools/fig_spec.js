// fig_extract.js가 쓰는 화면 세분화: 화면 하나 → 블록 그림(2배) + 화면 구성표(README.md)
// 블록 = 화면 바로 아래 레이어 (화면 대부분을 감싸기만 하는 틀은 한 단계 안으로).
// 구성표 = 블록마다 부품(컴포넌트·변형)·위치·크기·정렬·간격·여백·색(토큰 이름)·모서리·글자 모양·글 원문.
'use strict';
const fs = require('fs');
const path = require('path');

const gid = g => g ? `${g.sessionID}:${g.localID}` : null;
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase() + (c.a !== undefined && c.a < 1 ? ` ${Math.round(c.a * 100)}%` : '');
const r1 = v => Math.round(v * 10) / 10;
const SKIP_BLOCK = /^Element\/(StatusBar|HomeIndicator)$/;

function makeSpec(doc, helpers) {
  const { safe, pngRead, pngWrite, flatten, textOf } = helpers;
  const nameOf = id => { const n = id && doc.by.get(id); return n ? n.name : null; };
  const token = paint => paint && paint.colorVar && paint.colorVar.value && paint.colorVar.value.alias ? nameOf(gid(paint.colorVar.value.alias.guid)) : null;
  const paints = list => (list || []).filter(p => p.visible !== false).map(p => {
    if (p.type === 'SOLID') { const t = token(p); return (t ? t + ' ' : '') + hex(Object.assign({}, p.color, { a: (p.color.a ?? 1) * (p.opacity ?? 1) })); }
    if (p.type === 'IMAGE') return '그림';
    if (/GRADIENT/.test(p.type)) return '그라데이션 ' + (p.stops || []).map(s => hex(s.color)).join('→');
    return p.type;
  }).join(', ');
  const varName = (n, field) => {
    const e = n.variableConsumptionMap && (n.variableConsumptionMap.entries || []).find(x => x.variableField === field);
    return e && e.variableData && e.variableData.value && e.variableData.value.alias ? nameOf(gid(e.variableData.value.alias.guid)) : null;
  };
  const componentOf = n => {
    if (n.type !== 'INSTANCE') return null;
    const m = doc.by.get(gid(n.symbolData && n.symbolData.symbolID));
    if (!m) return null;
    const p = m.parentIndex && doc.by.get(gid(m.parentIndex.guid));
    return p && p.isStateGroup ? `${p.name} · ${m.name}` : m.name;
  };
  const styleName = n => { const s = n.styleIdForText && n.styleIdForText.guid && doc.by.get(gid(n.styleIdForText.guid)); return s ? s.name : null; };

  function describe(n, origin) {
    const p = doc.pos(n); const bits = [];
    const comp = componentOf(n);
    if (comp) bits.push(`부품 \`${comp}\``);
    else if (n.type === 'SYMBOL') bits.push('부품 원본');
    bits.push(`${Math.round(p.x - origin.x)},${Math.round(p.y - origin.y)} · ${Math.round(p.w)}×${Math.round(p.h)}`);
    if (n.stackMode && n.stackMode !== 'NONE') {
      const pad = [n.stackVerticalPadding, n.stackPaddingRight ?? n.stackHorizontalPadding, n.stackPaddingBottom ?? n.stackVerticalPadding, n.stackHorizontalPadding].map(v => v || 0);
      bits.push(`${n.stackMode === 'VERTICAL' ? '세로' : '가로'} 쌓기${n.stackSpacing ? ` 간격 ${r1(n.stackSpacing)}` : ''}${pad.some(Boolean) ? ` 여백 ${pad.map(r1).join('/')}` : ''}${n.stackPrimaryAlignItems && n.stackPrimaryAlignItems !== 'MIN' ? ` 정렬 ${n.stackPrimaryAlignItems}` : ''}${n.stackCounterAlignItems && n.stackCounterAlignItems !== 'MIN' ? `/${n.stackCounterAlignItems}` : ''}`);
    }
    const fill = paints(n.fillPaints); if (fill && n.type !== 'TEXT') bits.push(`배경 ${fill}`);
    const stroke = paints(n.strokePaints); if (stroke && n.strokeWeight) bits.push(`테두리 ${r1(n.strokeWeight)} ${stroke}`);
    const rad = n.cornerRadius || n.rectangleTopLeftCornerRadius;
    if (rad) bits.push(`모서리 ${r1(rad)}${varName(n, 'RECTANGLE_TOP_LEFT_CORNER_RADIUS') ? ` (${varName(n, 'RECTANGLE_TOP_LEFT_CORNER_RADIUS')})` : ''}`);
    for (const e of n.effects || []) if (e.visible !== false) bits.push(`${e.type === 'DROP_SHADOW' ? '그림자' : e.type} ${r1((e.offset || {}).x || 0)},${r1((e.offset || {}).y || 0)} 번짐 ${r1(e.radius || 0)} ${e.color ? hex(e.color) : ''}`);
    if (n.opacity !== undefined && n.opacity < 1) bits.push(`투명도 ${Math.round(n.opacity * 100)}%`);
    if (n.type === 'TEXT') {
      const st = styleName(n);
      const lh = n.lineHeight ? (n.lineHeight.units === 'RAW' ? `×${r1(n.lineHeight.value)}` : n.lineHeight.units === 'PIXELS' ? `${r1(n.lineHeight.value)}px` : `${r1(n.lineHeight.value)}%`) : '';
      bits.push(`글자 ${st ? st + ' = ' : ''}${n.fontName ? n.fontName.family + ' ' + n.fontName.style : ''} ${r1(n.fontSize || 0)}${lh ? '/' + lh : ''}${n.letterSpacing && n.letterSpacing.value ? ` 자간 ${r1(n.letterSpacing.value)}${n.letterSpacing.units === 'PERCENT' ? '%' : 'px'}` : ''} ${paints(n.fillPaints)}`.replace(/\s+/g, ' ').trim());
      if (n.textAlignHorizontal && n.textAlignHorizontal !== 'LEFT') bits.push(`정렬 ${n.textAlignHorizontal}`);
    }
    if (n.prototypeInteractions && n.prototypeInteractions.some(i => !i.isDeleted)) bits.push('누르면 동작 있음(화면 전환 표)');
    return bits.join(' · ');
  }

  function tree(n, origin, depth, maxDepth, out) {
    const kids = doc.children(n).filter(c => c.visible !== false);
    let icons = 0;
    for (const c of kids) {
      if (c.type === 'VECTOR' || c.type === 'BOOLEAN_OPERATION' || c.type === 'ELLIPSE' || c.type === 'LINE' || c.type === 'STAR' || c.type === 'REGULAR_POLYGON') { icons++; continue; }
      const t = textOf(c);
      out.push(`${'  '.repeat(depth)}- **${c.name}**${t ? ` "${t.trim().replace(/\n+/g, ' / ')}"` : ''} — ${describe(c, origin)}`);
      if (c.type === 'INSTANCE') {
        const ts = flatten(doc, c).filter(i => i.text && i.text.trim() && i.id !== c.id).map(i => i.text.trim().replace(/\n+/g, ' / '));
        if (ts.length) out.push(`${'  '.repeat(depth + 1)}- 부품 안 글: ${[...new Set(ts)].map(t => `"${t}"`).join(' · ')}`);
      } else if (depth < maxDepth) tree(c, origin, depth + 1, maxDepth, out);
      else if (doc.children(c).length) {
        const ts = flatten(doc, c).filter(i => i.text && i.text.trim() && i.id !== c.id).map(i => i.text.trim().replace(/\n+/g, ' / '));
        if (ts.length) out.push(`${'  '.repeat(depth + 1)}- 안쪽 글: ${ts.map(t => `"${t}"`).join(' · ')}`);
      }
    }
    if (icons) out.push(`${'  '.repeat(depth)}- (선·도형 ${icons}개)`);
  }

  function blocksOf(screen) {
    const sp = doc.pos(screen);
    let list = doc.children(screen).filter(c => c.visible !== false);
    // 화면 대부분을 감싸기만 하는 틀(Content 등)은 한 단계 안으로
    for (let guard = 0; guard < 3; guard++) {
      const next = [];
      let changed = false;
      for (const c of list) {
        const p = doc.pos(c);
        if (c.type === 'FRAME' && p.h > sp.h * 0.45 && doc.children(c).filter(k => k.visible !== false).length > 1 && !SKIP_BLOCK.test(c.name) && (guard === 0 || /^(Content|Body|Scroll|Container|Wrap|Main)/i.test(c.name))) {
          next.push(...doc.children(c).filter(k => k.visible !== false).map(k => Object.assign(k, { _wrap: (c._wrap ? c._wrap + ' › ' : '') + c.name })));
          changed = true;
        } else next.push(c);
      }
      list = next; if (!changed) break;
    }
    return list;
  }

  // 화면 하나: 블록 그림 + README
  const api = { describe, tree, componentOf };
  api.screenSpec = function screenSpec(screen, screenPng, outDir, relFromSection, flowsOut) {
    const sp = doc.pos(screen);
    fs.mkdirSync(outDir, { recursive: true });
    const img = screenPng && fs.existsSync(screenPng) ? pngRead(fs.readFileSync(screenPng)) : null;
    const sc = img ? img.w / sp.w : 2;
    const blocks = blocksOf(screen);
    const L = [`# ${screen.name} — 화면 구성`, '', `- 노드 \`${screen.id}\` · ${Math.round(sp.w)}×${Math.round(sp.h)}${sp.h > 812 ? ` (세로 ${Math.round(sp.h)} = 스크롤 화면, 첫 화면 812)` : ''}`,
      `- 화면 자체: ${describe(screen, sp)}`, '- 위치는 화면 왼쪽 위 기준 x,y (pt). 색은 "토큰 이름 #HEX"(토큰이 없으면 #HEX만). 글자 = 글자 스타일 = 글꼴 굵기 크기/줄 높이',
      img ? `- 화면 그림: [${path.basename(screenPng)}](<../${path.basename(screenPng)}>)` : '- 화면 그림: 없음 (섹션 PNG 필요)', '', '## 블록 (위 → 아래)', ''];
    let i = 0;
    for (const b of blocks) {
      const bp = doc.pos(b);
      const num = String(++i).padStart(2, '0');
      const GENERIC = /^(Frame|Group|Rectangle|Container|Auto Layout)( \d+)?$/;
      const hint = GENERIC.test(b.name) ? ((flatten(doc, b).find(x => x.text && x.text.trim()) || {}).text || '').trim().replace(/\s+/g, ' ').slice(0, 18) : '';
      const label = hint ? `${b.name} (${hint})` : b.name;
      const fname = `${num} ${safe(label)}.png`;
      const skip = SKIP_BLOCK.test(b.name) || bp.w < 4 || bp.h < 4;
      if (img && !skip) fs.writeFileSync(path.join(outDir, fname), pngWrite(img, (bp.x - sp.x) * sc, (bp.y - sp.y) * sc, bp.w * sc, bp.h * sc));
      const t = textOf(b);
      L.push(`### ${num} ${label}${b._wrap ? `  (틀: ${b._wrap})` : ''}`, '');
      if (img && !skip) L.push(`![${b.name}](<${fname}>)`, '');
      if (/^추가 · /.test(b.name)) L.push('- 보라색 "추가" = 기존 iM뱅크 화면에 우리 서비스가 더한 블록');
      L.push(`- ${t ? `"${t.trim().replace(/\n+/g, ' / ')}" — ` : ''}${describe(b, sp)}`);
      if (b.type === 'INSTANCE') {
        const ts = flatten(doc, b).filter(x => x.text && x.text.trim() && x.id !== b.id).map(x => x.text.trim().replace(/\n+/g, ' / '));
        if (ts.length) L.push(`- 부품 안 글: ${[...new Set(ts)].map(x => `"${x}"`).join(' · ')}`);
      } else { const sub = []; tree(b, sp, 0, 3, sub); if (sub.length) L.push('- 안쪽 구성:', ...sub.map(s => '  ' + s)); }
      const fl = (flowsOut || []).filter(f => { const n = doc.by.get(f.layerId); if (!n) return false; let c = n; for (let k = 0; c && k < 40; k++) { if (c.id === b.id) return true; c = c.parentIndex && doc.by.get(gid(c.parentIndex.guid)); } return false; });
      if (fl.length) { L.push('- 누르면:'); const seen = new Set(); for (const f of fl) { const k = f.layer + f.act + f.dest; if (seen.has(k)) continue; seen.add(k); L.push(`  - ${f.layer} → ${f.trig} · ${f.act}${f.motion ? ` (${f.motion})` : ''} → **${f.dest}**`); } }
      L.push('');
    }
    fs.writeFileSync(path.join(outDir, 'README.md'), L.join('\n'));
    return { blocks: blocks.length, dir: relFromSection };
  };
  return api;
}

module.exports = { makeSpec };

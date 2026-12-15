// fig_extract.js가 쓰는 아이콘 정리: 1 Theme › Theme / Icon 부품 → 외곽선 SVG(assets/figma/icons/fig_1215/)
// .fig 안 fillGeometry·strokeGeometry(이미 외곽선으로 바뀐 모양)를 그대로 path로 옮김 → 피그마 모양과 같음.
// 화면에서 쓰는 선(stroke) SVG(assets/figma/icons/*.svg, 12-12 Batch 1)와 비교는 tools/fig_icons_check.js(Playwright 있을 때).
'use strict';
const fs = require('fs');
const path = require('path');

const gid = g => g ? `${g.sessionID}:${g.localID}` : null;
const kebab = s => s.replace(/^Icon\//, '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const hex = c => '#' + [c.r, c.g, c.b].map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('').toUpperCase();
const n4 = v => +v.toFixed(3);

function pathFromBlob(buf, m) {
  const pt = (x, y) => `${n4(m[0] * x + m[1] * y + m[2])} ${n4(m[3] * x + m[4] * y + m[5])}`;
  let i = 0; const out = [];
  const f = () => { const v = buf.readFloatLE(i); i += 4; return v; };
  while (i < buf.length) {
    const c = buf[i++];
    if (c === 0) out.push('Z');
    else if (c === 1) { const x = f(), y = f(); out.push('M' + pt(x, y)); }
    else if (c === 2) { const x = f(), y = f(); out.push('L' + pt(x, y)); }
    else if (c === 3) { const a = f(), b = f(), x = f(), y = f(); out.push('Q' + pt(a, b) + ' ' + pt(x, y)); }
    else if (c === 4) { const a = f(), b = f(), c2 = f(), d = f(), x = f(), y = f(); out.push('C' + pt(a, b) + ' ' + pt(c2, d) + ' ' + pt(x, y)); }
    else break;
  }
  return out.join('');
}

function buildIcons(doc, msg, opt) {
  const par = n => n && n.parentIndex && doc.by.get(gid(n.parentIndex.guid));
  const theme = [...doc.by.values()].find(n => n.type === 'CANVAS' && n.name === '1 Theme');
  const area = theme && doc.children(theme).find(n => n.name === 'Theme / Icon');
  if (!area) return null;
  const syms = []; const st = [area];
  while (st.length) { const x = st.pop(); for (const c of doc.children(x)) { if (c.type === 'SYMBOL') syms.push(c); else st.push(c); } }
  const outDir = opt.out; fs.mkdirSync(outDir, { recursive: true });
  const mul = (a, b) => [a[0] * b[0] + a[1] * b[3], a[0] * b[1] + a[1] * b[4], a[0] * b[2] + a[1] * b[5] + a[2], a[3] * b[0] + a[4] * b[3], a[3] * b[1] + a[4] * b[4], a[3] * b[2] + a[4] * b[5] + a[5]];
  const mat = n => { const t = n.transform || {}; return [t.m00 ?? 1, t.m01 ?? 0, t.m02 ?? 0, t.m10 ?? 0, t.m11 ?? 1, t.m12 ?? 0]; };
  const rows = [];
  for (const s of syms) {
    const w = (s.size || {}).x || 24, h = (s.size || {}).y || 24;
    const parts = []; const colors = new Set();
    const rec = (n, m) => {
      for (const c of doc.children(n)) {
        if (c.visible === false) continue;
        const cm = mul(m, mat(c));
        const op = c.opacity ?? 1;
        const paint = list => (list || []).find(p => p.visible !== false && p.type === 'SOLID');
        const fp = paint(c.fillPaints), sp = paint(c.strokePaints);
        if (fp) for (const g of c.fillGeometry || []) { const b = msg.blobs[g.commandsBlob]; if (b && b.bytes && b.bytes.buf) { colors.add(hex(fp.color)); parts.push(`<path d="${pathFromBlob(b.bytes.buf, cm)}" fill="${hex(fp.color)}"${g.windingRule === 'ODD' ? ' fill-rule="evenodd"' : ''}${op * (fp.opacity ?? 1) < 1 ? ` fill-opacity="${n4(op * (fp.opacity ?? 1))}"` : ''}/>`); } }
        if (sp && c.strokeWeight) for (const g of c.strokeGeometry || []) { const b = msg.blobs[g.commandsBlob]; if (b && b.bytes && b.bytes.buf) { colors.add(hex(sp.color)); parts.push(`<path d="${pathFromBlob(b.bytes.buf, cm)}" fill="${hex(sp.color)}"${op * (sp.opacity ?? 1) < 1 ? ` fill-opacity="${n4(op * (sp.opacity ?? 1))}"` : ''}/>`); } }
        rec(c, cm);
      }
    };
    rec(s, [1, 0, 0, 0, 1, 0]);
    const name = kebab(s.name) || s.id.replace(':', '-');
    // 색이 하나면 currentColor로 (화면에서 글자색 따라가게)
    let svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${n4(w)}" height="${n4(h)}" viewBox="0 0 ${n4(w)} ${n4(h)}">${parts.join('')}</svg>`;
    if (colors.size === 1) svg = svg.split(`fill="${[...colors][0]}"`).join('fill="currentColor"');
    fs.writeFileSync(path.join(outDir, name + '.svg'), svg);
    rows.push({ name, fig: s.name, id: s.id, w, h, colors: [...colors], parts: parts.length });
  }
  rows.sort((a, b) => a.name.localeCompare(b.name));
  fs.writeFileSync(path.join(outDir, 'list.json'), JSON.stringify(rows, null, 1));
  return rows;
}

module.exports = { buildIcons, kebab };

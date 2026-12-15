// 아이콘 비교: .fig에서 뽑은 외곽선 SVG(assets/figma/icons/fig_1215) ↔ 화면에서 쓰는 SVG(assets/figma/icons/*.svg = ui/icons.js)
// 이미 설치된 Playwright로 둘 다 96px로 그려 픽셀 차이를 셈. 없으면 건너뜀. 결과: assets/figma/icons/fig_1215/README.md
// 사용: node tools/fig_icons_check.js
'use strict';
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const A = path.join(ROOT, 'assets', 'figma', 'icons');
const B = path.join(A, 'fig_1215');

(async () => {
  let pw; try { pw = require('playwright'); } catch (e) { console.log('Playwright 없음 → 건너뜀'); return; }
  const list = JSON.parse(fs.readFileSync(path.join(B, 'list.json'), 'utf8'));
  const used = fs.existsSync(path.join(B, 'used.json')) ? JSON.parse(fs.readFileSync(path.join(B, 'used.json'), 'utf8')) : {};
  const browser = await pw.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 200, height: 100 }, deviceScaleFactor: 1 });
  const S = 96;
  const toData = async svg => page.evaluate(async ({ svg, S }) => {
    const c = document.createElement('canvas'); c.width = S; c.height = S; const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, S, S);
    const s = svg.replace(/currentColor/g, '#000').replace(/#1A1A1A/gi, '#000').replace(/<svg([^>]*)>/, (m, a) => '<svg' + a.replace(/\s(width|height)="[^"]*"/g, '') + ` width="${S}" height="${S}">`).replace(/<svg (?![^>]*xmlns)/, '<svg xmlns="http://www.w3.org/2000/svg" ');
    const img = new Image(); img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s);
    await img.decode(); g.drawImage(img, 0, 0, S, S);
    return Array.from(g.getImageData(0, 0, S, S).data.filter((_, i) => i % 4 === 1));
  }, { svg, S });
  const rows = [];
  for (const r of list) {
    const fa = path.join(A, r.name + '.svg'), fb = path.join(B, r.name + '.svg');
    if (!fs.existsSync(fa)) { rows.push({ ...r, diff: null }); continue; }
    const a = await toData(fs.readFileSync(fa, 'utf8')), b = await toData(fs.readFileSync(fb, 'utf8'));
    let ink = 0, bad = 0;
    for (let i = 0; i < a.length; i++) { if (a[i] < 128 || b[i] < 128) ink++; if (Math.abs(a[i] - b[i]) > 96) bad++; }
    rows.push({ ...r, diff: ink ? bad / ink : 0, ink });
  }
  await browser.close();
  const L = ['# 아이콘 — .fig(12-15)에서 뽑은 외곽선 SVG와 비교', '',
    '- 이 폴더 SVG = .fig 안 모양(선은 이미 외곽선으로 바뀐 면)을 그대로 옮긴 것. 색이 하나면 `currentColor`.',
    '- 화면(ui/icons.js)은 위 폴더의 선(stroke) SVG를 씀. 둘을 96px로 그려 다른 픽셀 비율을 셈 (잉크 픽셀 기준). 5% 미만 = 같음.',
    '- "화면에서 씀" = Screens v2·Prototype 화면에 놓인 아이콘 (부품 안 포함).', '',
    '| 아이콘 | 피그마 이름 | 크기 | 색 | 화면에서 씀 | 지금 SVG와 차이 | 판정 |', '|---|---|---|---|---|---|---|'];
  for (const r of rows) {
    const d = r.diff == null ? '지금 SVG 없음' : `${(r.diff * 100).toFixed(1)}%`;
    const ok = r.diff == null ? '**새로 필요**' : r.diff < 0.05 ? '같음' : '**다름 — 확인**';
    L.push(`| ![](<${r.name}.svg>) ${r.name} | ${r.fig} | ${r.w}×${r.h} | ${r.colors.join(', ')} | ${used[r.fig] ? used[r.fig] + '곳' : '-'} | ${d} | ${ok} |`);
  }
  fs.writeFileSync(path.join(B, 'README.md'), L.join('\n') + '\n');
  console.log(rows.map(r => `${r.name} ${r.diff == null ? 'none' : (r.diff * 100).toFixed(1) + '%'} ink ${r.ink}`).join('\n'));
})();

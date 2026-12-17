// 피그마 .fig 파일 → 저장소 UI 자료 (assets/figma/<페이지>/)
//
//   node tools/fig_extract.js "<파일>.fig"                    글·구조·연결·원본 그림
//   node tools/fig_extract.js "<파일>.fig" --png <폴더>       + 피그마에서 PNG 2x로 내보낸 섹션 그림을 화면별로 잘라 넣기
//   ... --out assets/figma_MMDD                              새 버전을 따로 저장 (없으면 assets/figma에 덮어씀)
//   ... --only "Screens v3"                                  그 페이지 하나만 (부품·아이콘 건너뜀)
//   섹션 그림이 없으면(8000px 넘는 큰 섹션) 화면 이름과 같은 화면별 PNG를 그대로 쓴다.
//
// - 피그마를 다시 열지 않아도 되게: 섹션 설명문·화면 위 메모·화면 안 글(원문)·화면 전환(화살표)·펜슬 메모 위치·"추가" 표시.
// - 파일·폴더 이름 = 피그마 레이어 이름 그대로 (파일 이름에 못 쓰는 \ / : * ? " < > | 만 _).
// - .fig = zip(canvas.fig + images/). canvas.fig = fig-kiwi(스키마 + 데이터, deflate/zstd). Node 내장 zlib만 쓴다(패키지 없음).
// - 화면 전체 그림은 .fig만으로 그릴 수 없어서, 섹션을 피그마에서 PNG 2x로 내보내 --png로 넘긴다.
'use strict';
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');
const { makeSpec } = require('./fig_spec');
const { buildComponents } = require('./fig_components');
const { buildMotion } = require('./fig_motion');
const { buildIcons } = require('./fig_icons');

const ROOT = path.dirname(__dirname);
const OUT = (() => { const i = process.argv.indexOf('--out'); return i >= 0 ? path.resolve(process.argv[i + 1]) : path.join(ROOT, 'assets', 'figma'); })();

// 받는 페이지: 피그마 페이지 이름 → 저장 폴더, 원본 그림을 넣을지
const PAGES = [
  { name: 'Screens v2', folder: 'screens_v2', images: true },
  { name: '플로우차트 및 IA(스크린샷 기반_아이디어 관련 탭 중심)', folder: 'flowchart_ia', images: false }, // 실제 앱 캡처 → 공개 저장소에 그림 안 올림
  { name: 'Screens – Prototype', folder: 'screens_prototype_1208', images: true },
  { name: 'page1', folder: 'video_page1', images: false }, // 영상 참고(힉스필드) → 그림 안 올림, 글만
  { name: 'Updates', folder: 'updates', images: false },
  { name: 'Screens v3', folder: 'screens_v3', images: true, onlyOpt: true }, // 12-17 UI팀 V3 (--only "Screens v3"로만)
];
const SCREEN_TYPES = new Set(['FRAME', 'SYMBOL', 'INSTANCE', 'GROUP']);
const MEMO_NAMES = new Set(['col']);
const BAD = /[\\/:*?"<>|]/g;
// 파일 이름 255바이트 제한: 긴 글(수정 메모 문장 등)은 60자에서 자름 (12-17)
const safe = s => { const t = (s || '').replace(BAD, '_').trim() || '이름없음'; return t.length > 60 ? t.slice(0, 60).trim() + '…' : t; };

// ---------------- zip ----------------
function unzip(buf) {
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error('zip 아님');
  const cnt = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const files = {};
  for (let i = 0; i < cnt; i++) {
    const method = buf.readUInt16LE(p + 10), csize = buf.readUInt32LE(p + 20);
    const nlen = buf.readUInt16LE(p + 28), elen = buf.readUInt16LE(p + 30), clen = buf.readUInt16LE(p + 32);
    const lho = buf.readUInt32LE(p + 42);
    const name = buf.toString('utf8', p + 46, p + 46 + nlen);
    const lnlen = buf.readUInt16LE(lho + 26), lelen = buf.readUInt16LE(lho + 28);
    const data = buf.subarray(lho + 30 + lnlen + lelen, lho + 30 + lnlen + lelen + csize);
    if (!name.endsWith('/')) files[name] = { method, data };
    p += 46 + nlen + elen + clen;
  }
  return name => {
    const f = files[name];
    if (!f) return null;
    return f.method === 0 ? f.data : zlib.inflateRawSync(f.data);
  };
}

// ---------------- fig-kiwi ----------------
function decodeKiwi(canvas) {
  if (canvas.toString('latin1', 0, 8) !== 'fig-kiwi') throw new Error('fig-kiwi 아님');
  let o = 12; const chunks = [];
  while (o < canvas.length) { const n = canvas.readUInt32LE(o); chunks.push(canvas.subarray(o + 4, o + 4 + n)); o += 4 + n; }
  const un = b => (b[0] === 0x28 && b[1] === 0xb5 && b[2] === 0x2f && b[3] === 0xfd) ? zlib.zstdDecompressSync(b) : zlib.inflateRawSync(b);
  class R {
    constructor(b) { this.b = b; this.i = 0; }
    byte() { return this.b[this.i++]; }
    vu() { let s = 0, r = 0, c; do { c = this.byte(); r |= (c & 127) << s; s += 7; } while (c & 128 && s < 35); return r >>> 0; }
    vi() { const v = this.vu(); return (v & 1) ? ~(v >>> 1) : (v >>> 1); }
    vu64() { let s = 0n, r = 0n, c; do { c = this.byte(); r |= BigInt(c & 127) << s; s += 7n; } while (c & 128 && s < 70n); return r; }
    f() { const b0 = this.byte(); if (b0 === 0) return 0; let bits = b0 | (this.byte() << 8) | (this.byte() << 16) | (this.byte() << 24); bits = (bits << 23) | (bits >>> 9); const t = Buffer.alloc(4); t.writeInt32LE(bits | 0); return t.readFloatLE(0); }
    str() { const s = this.i; while (this.b[this.i] !== 0) this.i++; const t = this.b.toString('utf8', s, this.i); this.i++; return t; }
  }
  const rs = new R(un(chunks[0])); const defs = []; const nd = rs.vu();
  for (let k = 0; k < nd; k++) {
    const name = rs.str(), kind = rs.byte(), fc = rs.vu(); const fields = [];
    for (let j = 0; j < fc; j++) fields.push({ name: rs.str(), type: rs.vi(), arr: rs.byte(), val: rs.vu() });
    defs.push({ name, kind, fields, byVal: null });
  }
  defs.forEach(d => { d.byVal = new Map(d.fields.map(f => [f.val, f])); });
  const val = (t, r) => {
    switch (t) {
      case -1: return r.byte() !== 0; case -2: return r.byte(); case -3: return r.vi(); case -4: return r.vu();
      case -5: return r.f(); case -6: return r.str(); case -7: { const v = r.vu64(); return ((v & 1n) ? ~(v >> 1n) : (v >> 1n)).toString(); }
      case -8: return r.vu64().toString(); default: return dec(defs[t], r);
    }
  };
  const one = (f, r) => {
    if (!f.arr) return val(f.type, r);
    const n = r.vu();
    if (f.type === -2) { const s = r.i; r.i += n; return n <= 32 ? r.b.toString("hex", s, s + n) : { len: n, buf: r.b.subarray(s, s + n) }; }
    const a = new Array(n); for (let i = 0; i < n; i++) a[i] = val(f.type, r); return a;
  };
  function dec(def, r) {
    if (def.kind === 0) { const v = r.vu(); const f = def.byVal.get(v); return f ? f.name : v; }
    const o = {};
    if (def.kind === 1) { for (const f of def.fields) o[f.name] = one(f, r); return o; }
    for (;;) { const id = r.vu(); if (id === 0) return o; const f = def.byVal.get(id); if (!f) throw new Error('알 수 없는 필드 ' + id + ' / ' + def.name); o[f.name] = one(f, r); }
  }
  return dec(defs.find(d => d.name === 'Message'), new R(un(chunks[1])));
}

// ---------------- 문서 ----------------
const gid = g => g ? `${g.sessionID}:${g.localID}` : null;

function buildDoc(msg) {
  const by = new Map(); const kids = new Map();
  for (const n of msg.nodeChanges) { n.id = gid(n.guid); by.set(n.id, n); }
  for (const n of msg.nodeChanges) {
    const p = n.parentIndex && gid(n.parentIndex.guid);
    if (!p) continue;
    if (!kids.has(p)) kids.set(p, []);
    kids.get(p).push(n);
  }
  for (const a of kids.values()) a.sort((x, y) => (x.parentIndex.position < y.parentIndex.position ? -1 : x.parentIndex.position > y.parentIndex.position ? 1 : 0));
  const children = n => (kids.get(n.id) || []).filter(c => c.phase !== 'REMOVED');
  // 절대 위치 (회전 무시)
  const abs = new Map();
  const pos = n => {
    if (abs.has(n.id)) return abs.get(n.id);
    const p = n.parentIndex && by.get(gid(n.parentIndex.guid));
    let x = (n.transform && n.transform.m02) || 0, y = (n.transform && n.transform.m12) || 0;
    if (p && p.type !== 'CANVAS' && p.type !== 'DOCUMENT') { const q = pos(p); x += q.x; y += q.y; }
    const r = { x, y, w: (n.size && n.size.x) || 0, h: (n.size && n.size.y) || 0 };
    abs.set(n.id, r); return r;
  };
  return { by, children, pos };
}

const textOf = n => (n.textData && n.textData.characters) || null;

// 부품(인스턴스) 안 글·연결을 원본 부품 + 덮어쓰기로 풀어냄
function expandInstance(doc, inst, base, out, depth = 0, ovMap = null, prefix = '', extraProps = null) {
  if (depth > 6) return;
  const sid = gid(inst.symbolData && inst.symbolData.symbolID);
  let master = sid && doc.by.get(sid);
  const key0 = prefix ? prefix : null;
  if (ovMap && key0 && ovMap.get(key0) && ovMap.get(key0).overriddenSymbolID) master = doc.by.get(gid(ovMap.get(key0).overriddenSymbolID)) || master;
  if (!master) return;
  const map = ovMap || new Map();
  for (const o of (inst.symbolData && inst.symbolData.symbolOverrides) || []) {
    const k = (prefix ? prefix + '>' : '') + o.guidPath.guids.map(gid).join('>');
    map.set(k, Object.assign({}, map.get(k) || {}, o));
  }
  const pmap = new Map();
  for (const a of inst.componentPropAssignments || []) pmap.set(gid(a.defID), a.value);
  for (const a of extraProps || []) pmap.set(gid(a.defID), a.value); // 바깥 부품이 덮어쓴 속성값이 이김
  const mpos = doc.pos(master);
  const walk = (n, inMaster) => {
    for (const c of doc.children(n)) {
      const k = (prefix ? prefix + '>' : '') + c.id;
      const ov = map.get(k) || {};
      let visible = c.visible !== false; let text = textOf(c);
      for (const ref of c.componentPropRefs || []) {
        const v = pmap.get(gid(ref.defID));
        if (!v) continue;
        if (ref.componentPropNodeField === 'VISIBLE' && typeof v.boolValue === 'boolean') visible = v.boolValue;
        if (ref.componentPropNodeField === 'TEXT_DATA' && v.textValue) text = v.textValue.characters;
      }
      if (typeof ov.visible === 'boolean') visible = ov.visible;
      if (!visible) continue;
      if (ov.textData) text = ov.textData.characters;
      const cp = doc.pos(c);
      const x = base.x + (cp.x - mpos.x), y = base.y + (cp.y - mpos.y);
      const inter = ov.prototypeInteractions || c.prototypeInteractions;
      out.push({ id: c.id, name: c.name, type: c.type, text, x, y, w: cp.w, h: cp.h, interactions: inter, via: inst.name });
      if (c.type === 'INSTANCE') expandInstance(doc, c, { x, y }, out, depth + 1, map, k, ov.componentPropAssignments);
      else walk(c, inMaster);
    }
  };
  walk(master, true);
}

// 화면 안 모든 요소(부품 안까지 펼침)
function flatten(doc, node) {
  const out = [];
  const rec = n => {
    for (const c of doc.children(n)) {
      if (c.visible === false) continue;
      const p = doc.pos(c);
      out.push({ id: c.id, name: c.name, type: c.type, text: textOf(c), x: p.x, y: p.y, w: p.w, h: p.h, interactions: c.prototypeInteractions, rootId: c.id });
      if (c.type === 'INSTANCE') { const k = out.length; expandInstance(doc, c, p, out); for (let j = k; j < out.length; j++) out[j].rootId = c.id; } else rec(c);
    }
  };
  const p = doc.pos(node);
  out.push({ id: node.id, name: node.name, type: node.type, text: textOf(node), x: p.x, y: p.y, w: p.w, h: p.h, interactions: node.prototypeInteractions });
  if (node.type === 'INSTANCE') expandInstance(doc, node, p, out); else rec(node);
  return out;
}

const readOrder = items => items.filter(i => i.text && i.text.trim()).sort((a, b) => (Math.round(a.y) - Math.round(b.y)) || (a.x - b.x)).map(i => i.text.trim().replace(/\n+/g, ' / '));

// ---------------- 화면 전환 ----------------
const TRANS = { DISSOLVE: '페이드', SMART_ANIMATE: '스마트 애니메이트(같은 이름 레이어끼리 움직임)', INSTANT_TRANSITION: '바로', MOVE_FROM_RIGHT: '오른쪽에서 밀려 들어옴', MOVE_FROM_LEFT: '왼쪽에서 들어옴', MOVE_FROM_BOTTOM: '아래에서 올라옴', MOVE_FROM_TOP: '위에서 내려옴', SLIDE_FROM_RIGHT: '오른쪽에서 슬라이드', SLIDE_FROM_LEFT: '왼쪽에서 슬라이드', SLIDE_FROM_BOTTOM: '아래에서 슬라이드', SLIDE_FROM_TOP: '위에서 슬라이드', PUSH_FROM_RIGHT: '오른쪽에서 밀어냄', PUSH_FROM_LEFT: '왼쪽에서 밀어냄', PUSH_FROM_BOTTOM: '아래에서 밀어냄', PUSH_FROM_TOP: '위에서 밀어냄' };
const motionOf = a => !a.transitionType ? '' : (TRANS[a.transitionType] || a.transitionType) + (a.transitionType !== 'INSTANT_TRANSITION' && a.transitionDuration ? ` ${+a.transitionDuration.toFixed(2)}초` : '') + (a.easingType && a.transitionType !== 'INSTANT_TRANSITION' ? ` ${a.easingType}` : '');
const ACT = { NAVIGATE: '화면 이동', OVERLAY: '겹쳐 띄우기(시트)', SWAP: '창 바꾸기', SWAP_STATE: '모양 바꾸기(변형)', SCROLL_TO: '스크롤' };
function describe(doc, inter) {
  const ev = inter.event || {};
  const trig = ev.interactionType === 'AFTER_TIMEOUT' ? `자동(${+(ev.transitionTimeout || 0).toFixed(2)}초 뒤)` : ev.interactionType === 'ON_CLICK' ? '누르기' : (ev.interactionType || '');
  return (inter.actions || []).map(a => {
    if (a.connectionType === 'BACK') return { trig, act: '뒤로', dest: '(이전 화면)' };
    if (a.connectionType === 'CLOSE') return { trig, act: '창 닫기', dest: '(시트 닫힘)' };
    if (a.connectionType === 'URL') return { trig, act: '링크', dest: a.connectionURL || '' };
    const d = doc.by.get(gid(a.transitionNodeID));
    let dest = d ? d.name : (gid(a.transitionNodeID) || '');
    if (d) { const p = d.parentIndex && doc.by.get(gid(d.parentIndex.guid)); if (p && p.isStateGroup) dest = `${p.name} / ${d.name}`; }
    return { trig, act: ACT[a.navigationType] || a.navigationType || '', dest, motion: motionOf(a) };
  });
}

// ---------------- PNG (자르기) ----------------
function pngRead(buf) {
  let p = 8, w, h, bd, ct; const idat = [];
  while (p < buf.length) {
    const len = buf.readUInt32BE(p), type = buf.toString('latin1', p + 4, p + 8), d = buf.subarray(p + 8, p + 8 + len);
    if (type === 'IHDR') { w = d.readUInt32BE(0); h = d.readUInt32BE(4); bd = d[8]; ct = d[9]; if (d[12]) throw new Error('interlace PNG 미지원'); }
    else if (type === 'IDAT') idat.push(d); else if (type === 'IEND') break;
    p += 12 + len;
  }
  if (bd !== 8 || (ct !== 6 && ct !== 2)) throw new Error(`PNG 형식 미지원 (bit ${bd}, color ${ct})`);
  const bpp = ct === 6 ? 4 : 3, stride = w * bpp, raw = zlib.inflateSync(Buffer.concat(idat)), px = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = y * (stride + 1) + 1, dst = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[dst + x - bpp] : 0, b = y ? px[dst - stride + x] : 0, c = (x >= bpp && y) ? px[dst - stride + x - bpp] : 0;
      let v = raw[src + x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const pp = a + b - c, pa = Math.abs(pp - a), pb = Math.abs(pp - b), pc = Math.abs(pp - c); v += (pa <= pb && pa <= pc) ? a : (pb <= pc ? b : c); }
      px[dst + x] = v & 255;
    }
  }
  return { w, h, bpp, px };
}
const CRC = (() => { const t = new Int32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; t[n] = c; } return b => { let c = -1; for (const x of b) c = t[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; }; })();
function pngWrite(img, x0, y0, w, h) {
  x0 = Math.max(0, Math.round(x0)); y0 = Math.max(0, Math.round(y0));
  w = Math.min(Math.round(w), img.w - x0); h = Math.min(Math.round(h), img.h - y0);
  const stride = w * img.bpp, raw = Buffer.alloc((stride + 1) * h);
  for (let y = 0; y < h; y++) img.px.copy(raw, y * (stride + 1) + 1, ((y0 + y) * img.w + x0) * img.bpp, ((y0 + y) * img.w + x0) * img.bpp + stride);
  const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t, 'latin1'), d]); const c = Buffer.alloc(4); c.writeUInt32BE(CRC(td)); return Buffer.concat([l, td, c]); };
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = img.bpp === 4 ? 6 : 2;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

// ---------------- 페이지 하나 ----------------
function imgExt(b) { if (!b) return 'bin'; if (b[0] === 0x89 && b[1] === 0x50) return 'png'; if (b[0] === 0xff && b[1] === 0xd8) return 'jpg'; if (b.toString('latin1', 0, 4) === 'GIF8') return 'gif'; if (b.toString('latin1', 8, 12) === 'WEBP') return 'webp'; return 'bin'; }

// 실제 앱 캡처(공개 저장소에 안 올림): Reference 페이지·그림을 안 올리는 페이지에 쓰인 그림 + 휴대폰 화면 크기 캡처(1125×2436 등)
function privateHashes(doc, pages) {
  const set = new Set();
  const priv = pages.filter(p => p.name === 'Reference – iM App Capture' || PAGES.some(c => c.name === p.name && !c.images));
  const rec = n => { for (const c of doc.children(n)) { for (const f of c.fillPaints || []) if (f.type === 'IMAGE' && f.image && typeof f.image.hash === 'string') set.add(f.image.hash); rec(c); } };
  priv.forEach(rec);
  return set;
}
function pngSize(b) { return (b && b[0] === 0x89 && b[1] === 0x50) ? [b.readUInt32BE(16), b.readUInt32BE(20)] : null; }
const isPhoneCapture = b => { const s = pngSize(b); return !!s && s[0] >= 1000 && Math.abs(s[1] / s[0] - 2436 / 1125) < 0.05; };

function doPage(doc, page, cfg, getFile, pngDir, meta) {
  const base = path.join(OUT, cfg.folder);
  fs.mkdirSync(base, { recursive: true });
  const tops = doc.children(page);
  const sections = tops.filter(n => n.type === 'SECTION');
  const loose = tops.filter(n => n.type !== 'SECTION');
  const screensOf = sec => doc.children(sec).filter(c => SCREEN_TYPES.has(c.type) && !MEMO_NAMES.has(c.name) && c.visible !== false && doc.pos(c).w >= 120 && doc.pos(c).h >= 60);
  // 화면 = 섹션 바로 아래 화면들 + 섹션 밖 큰 프레임
  const allScreens = [];
  for (const s of sections) for (const c of screensOf(s)) allScreens.push({ node: c, sec: s });
  for (const c of loose) if (SCREEN_TYPES.has(c.type) && doc.pos(c).w >= 120) allScreens.push({ node: c, sec: null });
  const screenName = new Map(allScreens.map(s => [s.node.id, s.node.name]));

  // 연결
  const flows = [];
  const flat = new Map();
  for (const s of allScreens) {
    const items = flatten(doc, s.node); flat.set(s.node.id, items);
    for (const it of items) for (const inter of it.interactions || []) {
      if (inter.isDeleted) continue;
      for (const d of describe(doc, inter)) flows.push({ screen: s.node.name, layer: it.name + (it.via ? ` (${it.via} 안)` : ''), layerId: it.rootId || it.id, ...d });
    }
  }
  // 펜슬 메모(페이지 바로 아래 선) · "추가" 표시
  const pencil = new Map();
  for (const v of loose.filter(n => n.type === 'VECTOR')) {
    const b = doc.pos(v), cx = b.x + b.w / 2, cy = b.y + b.h / 2; let best = null;
    for (const s of allScreens) { const r = doc.pos(s.node); const d = Math.max(0, r.x - cx, cx - r.x - r.w) + Math.max(0, r.y - cy, cy - r.y - r.h); if (!best || d < best.d) best = { d, name: s.node.name }; }
    const k = best && best.d < 120 ? best.name : '(화면 밖)';
    pencil.set(k, (pencil.get(k) || 0) + 1);
  }
  const added = new Map(); // 화면 이름 → [y범위 글]
  for (const s of sections) for (const g of doc.children(s).filter(c => c.name === '우리 서비스 추가 표시')) {
    const gb = doc.pos(g);
    const host = screensOf(s).map(c => ({ c, r: doc.pos(c) })).filter(o => o.r.x + o.r.w <= gb.x + 2 && gb.x - (o.r.x + o.r.w) < 60 && gb.y < o.r.y + o.r.h && gb.y + gb.h > o.r.y)[0];
    if (!host) continue;
    const ts = readOrder((flat.get(host.c.id) || []).filter(i => i.y >= gb.y - 4 && i.y < gb.y + gb.h));
    if (!added.has(host.c.name)) added.set(host.c.name, []);
    added.get(host.c.name).push({ top: Math.round(gb.y - host.r.y), h: Math.round(gb.h), texts: ts.slice(0, 6) });
  }

  // PNG 자르기
  const shots = new Map(); // 화면 id → 상대 경로
  const specs = [];
  if (pngDir && cfg.images) {
    const dirs = pngDir.split(',');
    const pngs = []; const where = new Map();
    for (const d of dirs) for (const f of fs.readdirSync(d).filter(f => /\.png$/i.test(f))) { if (!where.has(f)) { pngs.push(f); where.set(f, d); } }
    const pencilV = loose.filter(n => n.type === 'VECTOR');
    const used = new Map();
    for (const s of sections.concat(loose.filter(n => SCREEN_TYPES.has(n.type)))) {
      const want = safe(s.name);
      const f = pngs.find(p => p.replace(/(@\dx)?\.png$/i, '').trim() === want) || pngs.find(p => p.startsWith(want));
      // 섹션 그림이 없으면 화면(프레임)별로 따로 내보낸 PNG를 그대로 쓴다 (섹션이 커서 8000px 제한에 걸릴 때)
      const perFrame = new Map();
      if (!f && s.type === 'SECTION') for (const c of screensOf(s)) { const pf = safe(c.name) + '.png'; if (where.has(pf) && !perFrame.has(c.name)) perFrame.set(c.name, path.join(where.get(pf), pf)); }
      if (!f && !perFrame.size) continue;
      const img = f ? pngRead(fs.readFileSync(path.join(where.get(f), f))) : null;
      const r = doc.pos(s), sc = img ? img.w / r.w : 2;
      const dir = path.join(base, s.type === 'SECTION' ? want : '_섹션 밖');
      fs.mkdirSync(dir, { recursive: true });
      if (f) fs.copyFileSync(path.join(where.get(f), f), path.join(dir, `_${want} (섹션 전체).png`));
      const list = s.type === 'SECTION' ? screensOf(s) : [s];
      for (const c of list) {
        if (!img && !perFrame.has(c.name)) continue;
        let nm = safe(c.name); const key = dir + '|' + nm;
        if (used.has(key)) nm += ` (${c.id.replace(':', '-')})`; used.set(key, 1);
        const q = doc.pos(c);
        if (img) fs.writeFileSync(path.join(dir, nm + '.png'), pngWrite(img, (q.x - r.x) * sc, (q.y - r.y) * sc, q.w * sc, q.h * sc));
        else fs.copyFileSync(perFrame.get(c.name), path.join(dir, nm + '.png'));
        shots.set(c.id, path.relative(base, path.join(dir, nm + '.png')));
        if (s.type === 'SECTION' && (c.type === 'FRAME' || c.type === 'INSTANCE') && !/^Note/.test(c.name)) {
          specs.push({ c, png: path.join(dir, nm + '.png'), out: path.join(dir, nm), rel: nm });
        }
        // 펜슬 선(따로 내보낸 Vector N.png)을 이 화면 그림 위에 겹친 사본
        const mine = pencilV.filter(v => { const b = doc.pos(v), cx = b.x + b.w / 2, cy = b.y + b.h / 2; return cx > q.x - 60 && cx < q.x + q.w + 60 && cy > q.y - 60 && cy < q.y + q.h + 60; });
        const avail = img ? mine.filter(v => where.has(v.name + '.png')) : [];
        if (avail.length) {
          const ox = Math.round((q.x - r.x) * sc) - 120, oy = Math.round((q.y - r.y) * sc) - 120;
          const W = Math.round(q.w * sc) + 240, H = Math.round(q.h * sc) + 240;
          const canvas = { w: W, h: H, bpp: 4, px: Buffer.alloc(W * H * 4, 255) };
          for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const sx = ox + x, sy = oy + y; if (sx < 0 || sy < 0 || sx >= img.w || sy >= img.h) continue; const si = (sy * img.w + sx) * img.bpp, di = (y * W + x) * 4; canvas.px[di] = img.px[si]; canvas.px[di + 1] = img.px[si + 1]; canvas.px[di + 2] = img.px[si + 2]; canvas.px[di + 3] = 255; }
          for (const v of avail) {
            const vi = pngRead(fs.readFileSync(path.join(where.get(v.name + '.png'), v.name + '.png'))); const vb = doc.pos(v);
            const vsx = vi.w / Math.max(1, vb.w * sc) ; // 내보낸 배율 보정
            const bx = Math.round((vb.x - r.x) * sc) - ox, by = Math.round((vb.y - r.y) * sc) - oy;
            for (let y = 0; y < vi.h; y++) for (let x = 0; x < vi.w; x++) {
              const tx = bx + Math.round(x / (vsx || 1)), ty = by + Math.round(y / (vsx || 1)); if (tx < 0 || ty < 0 || tx >= W || ty >= H) continue;
              const si = (y * vi.w + x) * vi.bpp, a = vi.bpp === 4 ? vi.px[si + 3] / 255 : 1, di = (ty * W + tx) * 4;
              for (let k = 0; k < 3; k++) canvas.px[di + k] = Math.round(vi.px[si + k] * a + canvas.px[di + k] * (1 - a));
            }
          }
          fs.writeFileSync(path.join(dir, nm + ' (펜슬 메모).png'), pngWrite(canvas, 0, 0, W, H));
          shots.set(c.id + '#pencil', path.relative(base, path.join(dir, nm + ' (펜슬 메모).png')));
        }
      }
      meta.png.push(img ? `${cfg.folder}/${want}: ${f} (${img.w}×${img.h}, ${sc.toFixed(2)}배)` : `${cfg.folder}/${want}: 화면별 PNG ${perFrame.size}장 (섹션 그림 없음)`);
    }
  }

  // 화면 세분화 (블록 그림 + 화면 구성표)
  const specDirs = new Map();
  if (specs.length) {
    const { screenSpec } = makeSpec(doc, { safe, pngRead, pngWrite, flatten, textOf });
    for (const sp of specs) { const r = screenSpec(sp.c, sp.png, sp.out, sp.rel, flows.filter(f => f.screen === sp.c.name)); specDirs.set(sp.c.id, { rel: sp.rel, n: r.blocks }); }
  }

  // 원본 그림
  const imgRows = [];
  if (cfg.images) {
    const GENERIC = /^(Rectangle|image \d+|icon|Card\/Card Photo|Frame|Image)( \d+)?$/;
    const seen = new Map(); const walkImg = (n, scr, sym) => {
      for (const c of doc.children(n)) {
        const scrName = screenName.get(c.id) || scr;
        const symName = c.type === 'SYMBOL' ? c.name : sym;
        for (const f of c.fillPaints || []) if (f.type === 'IMAGE' && f.image && typeof f.image.hash === 'string') {
          const label = GENERIC.test(c.name) && (symName || scrName) ? `${symName || scrName} — ${c.name}` : c.name;
          if (!seen.has(f.image.hash)) seen.set(f.image.hash, { layer: label, where: new Set() });
          seen.get(f.image.hash).where.add(scrName || n.name);
        }
        walkImg(c, scrName, symName);
      }
    };
    walkImg(page, null, null);
    // 부품 원본(심볼)에 든 그림도: 화면이 쓰는 인스턴스의 원본
    const dir = path.join(OUT, 'images', cfg.folder); fs.mkdirSync(dir, { recursive: true });
    const names = new Map();
    for (const [hash, info] of seen) {
      const b = getFile('images/' + hash);
      if (!b) { imgRows.push(`| (파일 없음) | ${info.layer} | ${[...info.where].join(', ')} | \`${hash}\` |`); continue; }
      if (meta.priv.has(hash) || isPhoneCapture(b)) { imgRows.push(`| (실제 앱 캡처라 저장소에 안 올림) | ${info.layer} | ${[...info.where].join(', ')} | \`${hash.slice(0, 12)}\` |`); continue; }
      let nm = safe(info.layer); if (names.has(nm)) nm += '_' + hash.slice(0, 6); names.set(nm, 1);
      const fn = `${nm}.${imgExt(b)}`; fs.writeFileSync(path.join(dir, fn), b);
      imgRows.push(`| ![](<${fn}>) \`${fn}\` | ${info.layer} | ${[...info.where].join(', ')} | \`${hash.slice(0, 12)}\` |`);
    }
    fs.writeFileSync(path.join(dir, 'README.md'), [`# 원본 그림 — ${page.name}`, '', `- .fig 안 images/ 에서 꺼낸 원본 (피그마가 받은 그대로). 파일 이름 = 그 그림을 채운 레이어 이름`, `- ${imgRows.length}장`, '', '| 그림 | 레이어 | 쓰는 화면 | 해시 |', '|---|---|---|---|', ...imgRows, ''].join('\n'));
  }

  // 화면 전환 표
  const sig = new Map(); for (const f of flows) { const k = [f.layer, f.trig, f.act, f.dest].join('|'); sig.set(k, (sig.get(k) || new Set()).add(f.screen)); }
  const common = [...sig].filter(([, v]) => v.size >= 5);
  const commonK = new Set(common.map(([k]) => k));
  const L = [`# 화면 전환 표 — ${page.name}`, '', '- 피그마 프로토타입 연결(화살표)을 그대로 옮긴 표. 누르는 곳 = 피그마 레이어 이름', '- "(… 안)" = 부품(인스턴스) 안에 있는 연결', `- 연결 ${flows.length}개 (화면 ${new Set(flows.map(f => f.screen)).size}개)`, ''];
  if (common.length) {
    L.push('## 공통 (5개 이상 화면에 같은 연결)', '', '| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 | 화면 수 |', '|---|---|---|---|---|---|');
    for (const [k, v] of common.sort((a, b) => b[1].size - a[1].size)) { const [l, t, a, d] = k.split('|'); const m = (flows.find(f => [f.layer, f.trig, f.act, f.dest].join('|') === k) || {}).motion || ''; L.push(`| ${l} | ${t} | ${a} | ${d} | ${m} | ${v.size} |`); }
    L.push('');
  }
  L.push('## 화면별', '', '- 움직임 = 피그마 프로토타입 전환 방식 · 시간 · 속도 곡선', '');
  const byScreen = new Map(); for (const f of flows) { if (commonK.has([f.layer, f.trig, f.act, f.dest].join('|'))) continue; if (!byScreen.has(f.screen)) byScreen.set(f.screen, []); byScreen.get(f.screen).push(f); }
  for (const [s, fs_] of byScreen) {
    L.push(`### ${s}`, '', '| 누르는 곳 | 트리거 | 동작 | 가는 곳 | 움직임 |', '|---|---|---|---|---|');
    const seen = new Set(); for (const f of fs_) { const k = [f.layer, f.trig, f.act, f.dest].join('|'); if (seen.has(k)) continue; seen.add(k); L.push(`| ${f.layer} | ${f.trig} | ${f.act} | ${f.dest} | ${f.motion || ''} |`); }
    L.push('');
  }
  fs.writeFileSync(path.join(base, 'flows.md'), L.join('\n'));
  fs.writeFileSync(path.join(base, 'flows.json'), JSON.stringify(flows, null, 1));
  const mo = cfg.images ? buildMotion(doc, { page, allScreens, base, safe }) : null;
  if (mo) console.log('움직임', cfg.folder, mo);

  // 섹션 README
  const secRows = [];
  for (const s of sections) {
    const dir = path.join(base, safe(s.name)); fs.mkdirSync(dir, { recursive: true });
    const sp = doc.pos(s);
    const kidsAll = doc.children(s);
    const head = kidsAll.filter(c => c.type === 'TEXT' && c.visible !== false);
    const memos = kidsAll.filter(c => MEMO_NAMES.has(c.name) || /^Note/.test(c.name));
    const scr = screensOf(s);
    const R = [`# ${s.name}`, '', `- 피그마 페이지 "${page.name}" · 섹션 노드 \`${s.id}\` · ${Math.round(sp.w)}×${Math.round(sp.h)}`];
    const whole = `_${safe(s.name)} (섹션 전체).png`;
    if (fs.existsSync(path.join(dir, whole))) R.push('', `![섹션 전체](<${whole}>)`);
    if (head.length) { R.push('', '## 섹션 글 (원문)', ''); for (const t of head.sort((a, b) => doc.pos(a).y - doc.pos(b).y || doc.pos(a).x - doc.pos(b).x)) R.push(`- ${textOf(t).trim().replace(/\n+/g, ' / ')}`); }
    R.push('', '## 화면', '');
    for (const c of scr) {
      const q = doc.pos(c), items = flat.get(c.id) || [];
      R.push(`### ${c.name}`, '');
      if (shots.get(c.id)) R.push(`![${c.name}](<${path.relative(safe(s.name), shots.get(c.id))}>)`, '');
      R.push(`- 노드 \`${c.id}\` · ${c.type === 'SYMBOL' ? '부품(컴포넌트)' : c.type} · ${Math.round(q.w)}×${Math.round(q.h)}`);
      if (specDirs.get(c.id)) R.push(`- **화면 구성 (블록 ${specDirs.get(c.id).n}개 그림 + 부품·간격·색·글자)**: [${specDirs.get(c.id).rel}/](<${specDirs.get(c.id).rel}/README.md>)`);
      // 위쪽 메모 칸
      for (const m of memos) {
        const mq = doc.pos(m); const ov = Math.max(0, Math.min(mq.x + mq.w, q.x + q.w) - Math.max(mq.x, q.x)) / Math.min(mq.w, q.w);
        if (m.id === c.id || ov < 0.5 || mq.y > q.y + 2) continue;
        const ts = readOrder(flatten(doc, m).filter(i => i.y < q.y));
        if (ts.length) { R.push('- 화면 위 메모 (원문):'); ts.forEach(t => R.push(`  - ${t}`)); }
      }
      for (const t of head) { const tq = doc.pos(t); const ov = Math.max(0, Math.min(tq.x + tq.w, q.x + q.w) - Math.max(tq.x, q.x)); if (ov > 20 && q.y - (tq.y + tq.h) >= 0 && q.y - (tq.y + tq.h) <= 80) R.push(`- 이름표: ${textOf(t).trim()}`); }
      if (added.get(c.name)) for (const a of added.get(c.name)) R.push(`- 보라색 "추가" 표시 (위에서 ${a.top}px, 높이 ${a.h}px) = 기존 앱 화면에 우리 서비스가 더한 부분: ${a.texts.join(' · ') || '(글 없음)'}`);
      if (pencil.get(c.name)) R.push(`- 펜슬 손글씨 메모 ${pencil.get(c.name)}획 → 추후 의논 사항, 작업 우선순위 하` + (shots.get(c.id + '#pencil') ? ` · [펜슬 메모 겹친 그림](<${path.relative(safe(s.name), shots.get(c.id + '#pencil'))}>)` : ' (섹션 그림에는 안 나옴)'));
      const out = flows.filter(f => f.screen === c.name && !commonK.has([f.layer, f.trig, f.act, f.dest].join('|')));
      const seen = new Set(); const outs = out.filter(f => { const k = f.layer + f.act + f.dest; if (seen.has(k)) return false; seen.add(k); return true; });
      if (outs.length) { R.push('- 이 화면에서 나가는 곳:'); outs.forEach(f => R.push(`  - ${f.layer} → ${f.trig} · ${f.act} → **${f.dest}**`)); }
      const ts = readOrder(items);
      if (ts.length) { R.push('', '<details><summary>화면 안 글 (원문, 위→아래)</summary>', ''); ts.forEach(t => R.push(`- ${t}`)); R.push('', '</details>'); }
      R.push('');
    }
    fs.writeFileSync(path.join(dir, 'README.md'), R.join('\n'));
    secRows.push(`| [${s.name}](<${safe(s.name)}/README.md>) | \`${s.id}\` | ${scr.length} | ${fs.existsSync(path.join(dir, whole)) ? '있음' : '**PNG 2x 내보내기 필요**'} |`);
  }

  // 섹션 밖 프레임 + 트리(도형·연결선)
  const LO = [];
  for (const c of loose.filter(n => SCREEN_TYPES.has(n.type) && doc.pos(n).w >= 120)) {
    LO.push(`## ${c.name} (\`${c.id}\`)`, '');
    if (shots.get(c.id)) LO.push(`![${c.name}](<${shots.get(c.id)}>)`, '');
    const items = flat.get(c.id) || [];
    const ids = new Map(items.map(i => [i.id, (i.text || i.name || '').trim()]));
    const conns = items.filter(i => i.type === 'CONNECTOR');
    if (conns.length) {
      LO.push('### 연결선 (도형 → 도형 〔선 글〕)', '');
      for (const k of conns) {
        const n = doc.by.get(k.id); const a = gid(n.connectorStart && n.connectorStart.endpointNodeID), b = gid(n.connectorEnd && n.connectorEnd.endpointNodeID);
        const label = textOf(n) || (n.name !== 'Connector line' ? n.name : '');
        LO.push(`- ${ids.get(a) || a} → ${ids.get(b) || b}${label ? `  〔${label}〕` : ''}`);
      }
      LO.push('');
    }
    const ts = readOrder(items.filter(i => i.type !== 'CONNECTOR').map(i => i.type === 'SHAPE_WITH_TEXT' ? Object.assign({}, i, { text: i.name }) : i));
    if (ts.length) { LO.push('<details><summary>글 (원문, 위→아래)</summary>', ''); ts.forEach(t => LO.push(`- ${t}`)); LO.push('', '</details>', ''); }
  }
  if (LO.length) fs.writeFileSync(path.join(base, 'frames.md'), [`# ${page.name} — 섹션 밖 프레임`, '', ...LO].join('\n'));

  const P = [`# ${page.name}`, '', `- 피그마 페이지 노드 \`${page.id}\` · .fig에서 뽑음 (${meta.date})`, `- 화면 전환: [flows.md](flows.md) · 연결 ${flows.length}개`, ...(mo ? ['- 움직임 정리(시트·자동 넘김·시작점 흐름·스크롤·CSS 곡선): [motion.md](motion.md)'] : [])];
  if (LO.length) P.push('- 섹션 밖 프레임: [frames.md](frames.md)');
  if (cfg.images) P.push(`- 원본 그림: [../images/${cfg.folder}/](<../images/${cfg.folder}/README.md>)`); else P.push('- 원본 그림: 저장소에 안 올림 (실제 앱 캡처·영상 참고 그림)');
  if (pencil.size) P.push(`- 펜슬 손글씨 메모: ${[...pencil].map(([k, v]) => `${k} ${v}획`).join(', ')} → 추후 의논, 우선순위 하`);
  if (secRows.length) P.push('', '| 섹션 | 노드 | 화면 수 | 그림 |', '|---|---|---|---|', ...secRows);
  fs.writeFileSync(path.join(base, 'README.md'), P.join('\n') + '\n');
  return { folder: cfg.folder, sections: sections.length, screens: allScreens.length, flows: flows.length, images: imgRows.length, pencil: [...pencil.values()].reduce((a, b) => a + b, 0) };
}

// ---------------- 실행 ----------------
function main() {
  const args = process.argv.slice(2);
  const fig = args.find(a => a.endsWith('.fig'));
  if (!fig) { console.error('사용: node tools/fig_extract.js <파일.fig> [--png <폴더>]'); process.exit(1); }
  const pi = args.indexOf('--png'); const pngDir = pi >= 0 ? args[pi + 1] : null;
  const get = unzip(fs.readFileSync(fig));
  const msg = decodeKiwi(get('canvas.fig'));
  const doc = buildDoc(msg);
  const pages = [...doc.by.values()].filter(n => n.type === 'CANVAS');
  const metaJson = JSON.parse((get('meta.json') || Buffer.from('{}')).toString('utf8'));
  const meta = { date: new Date().toISOString().slice(0, 10), png: [], priv: privateHashes(doc, pages) };
  const res = [];
  // --only "<페이지 이름>": 그 페이지만 뽑고 부품·아이콘은 건너뜀 (12-17 Screens v3)
  const oi = args.indexOf('--only'); const only = oi >= 0 ? args[oi + 1] : null;
  const use = only ? PAGES.filter(c => c.name === only) : PAGES.filter(c => !c.onlyOpt);
  if (only && !use.length) { console.error('--only: PAGES에 없는 페이지', only); process.exit(1); }
  for (const cfg of use) {
    const page = pages.find(p => p.name === cfg.name);
    if (!page) { console.error('페이지 없음:', cfg.name); continue; }
    res.push(doPage(doc, page, cfg, get, pngDir, meta));
  }
  if (only) {
    const log = ['# .fig에서 뽑은 기록', '', `- 파일: ${path.basename(fig)} (피그마 이름 "${metaJson.file_name || ''}")`, `- 뽑은 날: ${meta.date}`, `- --only "${only}": 이 페이지만 뽑음 (부품·아이콘 건너뜀)`, '',
      '| 폴더 | 섹션 | 화면 | 연결 | 원본 그림 | 펜슬 획 |', '|---|---|---|---|---|---|', ...res.map(r => `| ${r.folder} | ${r.sections} | ${r.screens} | ${r.flows} | ${r.images} | ${r.pencil} |`), ''];
    if (meta.png.length) log.push('## 잘라 넣은 PNG', '', ...meta.png.map(s => `- ${s}`), '');
    fs.writeFileSync(path.join(OUT, 'extract_log.md'), log.join('\n'));
    console.log(res); return;
  }
  // 부품 목록 (변형별 그림·구성표·쓰는 화면)
  const spec = makeSpec(doc, { safe, pngRead, pngWrite, flatten, textOf });
  const comp = buildComponents(doc, pages, { safe, pngRead, pngWrite, flatten, textOf, describeInter: describe, spec }, {
    out: path.join(OUT, 'components'), areaDir: path.join(ROOT, 'docs', 'design_system', 'figma', 'components'), pngDirs: pngDir ? pngDir.split(',') : [],
    usePages: [{ name: 'Screens v2', label: 'Screens v2' }, { name: 'Screens – Prototype', label: 'Prototype(12-08)' }] });
  console.log('부품', Object.assign({}, comp, { iconUse: undefined }));
  // 아이콘: .fig 모양 그대로 외곽선 SVG (비교 표는 node tools/fig_icons_check.js)
  const icons = buildIcons(doc, msg, { out: path.join(OUT, 'icons', 'fig_1215') });
  if (icons) fs.writeFileSync(path.join(OUT, 'icons', 'fig_1215', 'used.json'), JSON.stringify(comp.iconUse, null, 1));
  const log = ['# .fig에서 뽑은 기록', '', `- 파일: ${path.basename(fig)} (피그마 이름 "${metaJson.file_name || ''}")`, `- 뽑은 날: ${meta.date}`, `- 페이지 ${pages.length}개 중 아래만 뽑음`, '',
    `- 부품 ${comp.groups}개(아이콘 ${comp.icons}) · 변형 그림 ${comp.cropped}장 → components/`, '',
    '| 폴더 | 섹션 | 화면 | 연결 | 원본 그림 | 펜슬 획 |', '|---|---|---|---|---|---|', ...res.map(r => `| ${r.folder} | ${r.sections} | ${r.screens} | ${r.flows} | ${r.images} | ${r.pencil} |`), ''];
  if (meta.png.length) log.push('## 잘라 넣은 PNG', '', ...meta.png.map(s => `- ${s}`), '');
  fs.writeFileSync(path.join(OUT, 'extract_log.md'), log.join('\n'));
  console.log(res);
}
if (require.main === module) main();
module.exports = { unzip, decodeKiwi, buildDoc, flatten, describe, pngRead, pngWrite, safe, textOf };

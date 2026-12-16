// 피그마 추출 두 벌 비교: 섹션·화면 추가/삭제, 화면 안 글·이동 차이, 부품·원본 그림 차이 → Markdown(표준 출력)
//   node tools/fig_compare.js assets/figma assets/figma_1216 > 차이.md
'use strict';
const fs=require('fs'),path=require('path');
const ROOTA=path.resolve(process.argv[2]||'assets/figma'),ROOTB=path.resolve(process.argv[3]||'assets/figma_1216');const A=path.join(ROOTA,'screens_v2'),B=path.join(ROOTB,'screens_v2');
const secs=d=>fs.readdirSync(d).filter(f=>fs.statSync(path.join(d,f)).isDirectory());
function screens(dir){const t=fs.readFileSync(path.join(dir,'README.md'),'utf8');const m=new Map();const parts=t.split(/^### /m).slice(1);for(const p of parts){const name=p.split('\n')[0].trim();const node=(p.match(/노드 `([^`]+)`/)||[])[1];const txt=[...(p.match(/<summary>화면 안 글[\s\S]*?<\/details>/)||[''])[0].matchAll(/^- (.*)$/gm)].map(x=>x[1]);const outs=[...p.matchAll(/→ \*\*(.+?)\*\*/g)].map(x=>x[1]);m.set(name,{node,txt,outs});}return m;}
const sa=secs(A),sb=secs(B);const out=[];
out.push('## 섹션');out.push('- 새로 생김: '+(sb.filter(s=>!sa.includes(s)).join(' / ')||'없음'));out.push('- 없어짐: '+(sa.filter(s=>!sb.includes(s)).join(' / ')||'없음'));
for(const s of sb){const nb=screens(path.join(B,s));const na=sa.includes(s)?screens(path.join(A,s)):new Map();
 const add=[...nb.keys()].filter(k=>!na.has(k)),del=[...na.keys()].filter(k=>!nb.has(k));const ch=[];
 for(const k of nb.keys())if(na.has(k)){const a=na.get(k),b=nb.get(k);const ta=new Set(a.txt),tb=new Set(b.txt);const plus=b.txt.filter(x=>!ta.has(x)),minus=a.txt.filter(x=>!tb.has(x));const oa=new Set(a.outs),ob=new Set(b.outs);const op=[...ob].filter(x=>!oa.has(x)),om=[...oa].filter(x=>!ob.has(x));if(plus.length||minus.length||op.length||om.length)ch.push({k,plus,minus,op,om});}
 out.push('\n## '+s+(sa.includes(s)?'':' (새 섹션)'));out.push(`- 화면 ${na.size} → ${nb.size}`);
 if(add.length)out.push('- 새 화면: '+add.join(' / '));if(del.length)out.push('- 빠진 화면: '+del.join(' / '));
 for(const c of ch){out.push(`- 바뀐 화면 **${c.k}**`);const lim=a=>a.slice(0,12).map(x=>x.length>60?x.slice(0,60)+'…':x).join(' / ')+(a.length>12?` …외 ${a.length-12}줄`:'');if(c.plus.length)out.push('  - 글 추가: '+lim(c.plus));if(c.minus.length)out.push('  - 글 삭제: '+lim(c.minus));if(c.op.length)out.push('  - 새 이동: '+c.op.join(' / '));if(c.om.length)out.push('  - 없어진 이동: '+c.om.join(' / '));}
}
for(const s of sa.filter(s=>!sb.includes(s))){out.push('\n## '+s+' (없어진 섹션)');out.push('- 화면: '+[...screens(path.join(A,s)).keys()].join(' / '));}
// 부품
const ca=path.join(ROOTA,'components'),cb=path.join(ROOTB,'components');
if(fs.existsSync(ca)&&fs.existsSync(cb)){const la=secs(ca),lb=secs(cb);out.push('\n## 부품 (components/)');
 out.push('- 새 부품: '+(lb.filter(x=>!la.includes(x)).join(' / ')||'없음'));out.push('- 빠진 부품 (새 화면에서 안 씀): '+(la.filter(x=>!lb.includes(x)).join(' / ')||'없음'));
 const ch=[];for(const c of lb.filter(x=>la.includes(x))){const fa=fs.readdirSync(path.join(ca,c)),fb=fs.readdirSync(path.join(cb,c));let png=0;for(const f of fb.filter(f=>f.endsWith('.png')))if(!fa.includes(f)||!fs.readFileSync(path.join(ca,c,f)).equals(fs.readFileSync(path.join(cb,c,f))))png++;
 const ra=fs.existsSync(path.join(ca,c,'README.md'))?fs.readFileSync(path.join(ca,c,'README.md'),'utf8'):'',rb=fs.existsSync(path.join(cb,c,'README.md'))?fs.readFileSync(path.join(cb,c,'README.md'),'utf8'):'';
 const va=(ra.match(/쓰는 변형 \d+개 \/ 전체 \d+개/)||[''])[0],vb=(rb.match(/쓰는 변형 \d+개 \/ 전체 \d+개/)||[''])[0];
 if(png||ra!==rb)ch.push(`- ${c}: ${png?`그림 ${png}장 바뀜`:'그림 같음'}${va!==vb?` · ${va} → ${vb}`:''}${ra!==rb?' · 설명(쓰는 화면·치수) 바뀜':''}`);}
 out.push(...ch);}
// 원본 그림
const ia=path.join(ROOTA,'images','screens_v2'),ib=path.join(ROOTB,'images','screens_v2');
if(fs.existsSync(ia)&&fs.existsSync(ib)){const la=fs.readdirSync(ia).filter(f=>f.endsWith('.png')),lb=fs.readdirSync(ib).filter(f=>f.endsWith('.png'));out.push('\n## 원본 그림 (images/screens_v2/)');
 out.push('- 새 그림: '+(lb.filter(x=>!la.includes(x)).join(' / ')||'없음'));out.push('- 없어진 그림: '+(la.filter(x=>!lb.includes(x)).join(' / ')||'없음'));
 out.push('- 같은 이름인데 바뀐 그림: '+(lb.filter(x=>la.includes(x)&&!fs.readFileSync(path.join(ia,x)).equals(fs.readFileSync(path.join(ib,x)))).join(' / ')||'없음'));}
process.stdout.write(out.join('\n')+'\n');

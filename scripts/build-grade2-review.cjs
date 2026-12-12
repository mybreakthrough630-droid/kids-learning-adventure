"use strict";
// Build a local review pack from the *actual* question generator and SVG renderer.
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'..'),api=require(path.join(root,'grade2-olympiad-core.js'));
const out=process.argv[2];if(!out)throw Error('Provide an output directory');fs.mkdirSync(out,{recursive:true});
let last,seed=20261213;Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const nodes=new Map();function el(){return{innerHTML:'',textContent:'',hidden:false,classList:{add(){}},setAttribute(){},replaceChildren(){},addEventListener(e,f){this[e]=f;},querySelectorAll(){return[];}};}
const ctx={window:{Grade2Math:{topics:api.topics,make:(...args)=>(last=api.make(...args))}},localStorage:{getItem:()=>null,setItem(){}},document:{getElementById:id=>{if(!nodes.has(id))nodes.set(id,el());return nodes.get(id);}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'grade2-olympiad.js'),'utf8'),ctx);
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const click=(id,dataset)=>nodes.get(id).click({target:{closest:()=>({dataset})}});
const all=[];
for(const [index,t] of api.topics.entries()){
  click('topics',{topic:t.id});let cards=[];
  for(let l=1;l<=5;l++){
    click('levels',{level:String(l)});const q=last;all.push(q);const answer=q.format==='time'?`${Math.floor(q.answer/60)} 時 ${q.answer%60} 分`:q.answer+q.unit;
    cards.push(`<article><h2>${'★'.repeat(l)} · ${l} 星</h2><h3>${esc(q.question)}</h3><div class="art">${nodes.get('art').innerHTML}</div><p class="note">${esc(nodes.get('diagramNote').textContent)}</p><p><b>答案：${esc(answer)}</b></p><p class="hint">提示：${esc(q.hint)}</p><ol>${q.steps.map(s=>`<li>${esc(s)}</li>`).join('')}</ol></article>`);
  }
  const nav=api.topics.map((x,i)=>`<a href="${x.id}.html">${i+1} ${x.title}</a>`).join('');
  const page=`<!doctype html><html lang="zh-Hant"><meta charset="utf-8"><title>${index+1} ${t.title} · 五級校對</title><style>${fs.readFileSync(path.join(root,'grade2-olympiad.css'),'utf8')}
  body{padding:14px;background:#f2f5f3}nav{display:flex;gap:5px;flex-wrap:wrap}nav a{color:#276871;background:white;padding:5px 9px;font-size:12px;text-decoration:none;border-radius:5px}h1{font-size:24px;margin:13px 0}section{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}article{background:white;border:1px solid #cfdcd7;border-radius:10px;padding:14px;min-width:0}article h2{font-size:16px;color:#8c6c22;margin:0 0 9px}article h3{font-size:16px;line-height:1.8;min-height:115px;margin:0 0 10px}article p,li{font-size:13px;line-height:1.8}ol{padding-left:20px}li{margin-bottom:6px}.art{min-height:150px;padding:6px}.art svg.diagram{max-height:210px}.art .token{min-width:27px;min-height:35px;padding:4px;font-size:17px;border-radius:6px}.note{color:#7b8b8b;font-size:11px!important;min-height:36px}.hint{color:#597777}b{color:#236e50}</style><nav>${nav}</nav><h1>${String(index+1).padStart(2,'0')}｜${t.title}：一至五星完整樣本</h1><section>${cards.join('')}</section></html>`;
  fs.writeFileSync(path.join(out,`${t.id}.html`),page);
}
fs.writeFileSync(path.join(out,'samples.json'),JSON.stringify(all,null,2));
console.log(`Review pack: ${all.length} question/diagram/solution samples in ${out}`);
console.log(all.map(q=>`${q.topic}/${q.level}: ${q.question} | ${JSON.stringify(q.art)} | 答案 ${q.answer}${q.unit} | ${q.steps.join(' / ')}`).join('\n'));

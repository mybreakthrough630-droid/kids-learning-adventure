"use strict";
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const api=require(path.join(root,'grade2-olympiad-core.js'));
const island={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'island.js'),'utf8'),island);
const nums=s=>(s.match(/\d+/g)||[]).map(Number);
const arithmetic=s=>Function(`return (${s.replace(/＋/g,'+').replace(/－|−/g,'-').replace(/×/g,'*').replace(/÷/g,'/').replace(/（/g,'(').replace(/）/g,')')})`)();
function expected(q){
  const n=nums(q.question),l=q.level,a=q.art;
  if(q.topic==='clever')return arithmetic(q.question.split('＝')[0]);
  if(q.topic==='reverse'){const [lhs,rhs]=a.text.split('＝');let found=[];for(let x=0;x<150;x++)if(arithmetic(lhs.replace('□',x))===Number(rhs))found.push(x);assert.equal(found.length,1);return found[0];}
  if(q.topic==='patterns'){let v=a.values.slice(0,-1);if(l===1)return v.at(-1)+v[1]-v[0];if(l===2)return v.at(-1)-(v[0]-v[1]);if(l===3)return v.at(-1)+v[1]-v[0];if(l===4)return v.at(-1)+(v.at(-1)-v.at(-2))+1;return v[3]+(v[3]-v[1]);}
  if(q.topic==='algebra'){const answers=new Set();for(let x=1;x<=30;x++)for(let y=1;y<=30;y++)if(a.rows.every(([cx,cy,t])=>cx*x+cy*y===t))answers.add(a.target[0]*x+a.target[1]*y);assert.equal(answers.size,1);return [...answers][0];}
  if(q.topic==='sumdiff'){if(l===1)return n[0]+n[1];if(l===2)return(n[0]-n[1])/2;if(l===3)return(n[0]+n[1])/2;if(l===4)return n[0]/2-n[1];return n[0]+n[1]-n[2];}
  if(q.topic==='ages'){if(l===1)return n[0]+n[1];if(l===2)return n[0]-n[1];if(l===3)return n[0]+n[1]+n[2];if(l===4)return n[0]+n[1]+2*n[2];return(n[0]-n[1])/2+n[2];}
  if(q.topic==='ranks'){if(l===1)return n[0]-n[1]+1;if(l===2)return n[0]+n[1]-1;if(l===3)return n[1]-n[0]-1;if(l===4)return n[0]-n[2]-n[1];return n[0]-n[1]+1-n[2];}
  if(q.topic==='sharing'){if(l===1)return n[0]/n[1];if(l===2)return n[0]*n[1]+n[2];if(l===3)return Math.floor(n[0]/n[1]);if(l===4)return Math.ceil(n[0]/n[1]);return(n[0]-n[1])/n[2];}
  if(q.topic==='animals'){if(l===1)return n[0]*2+n[1]*4;if(l===2)return n[0]*2+(n[0]+n[1])*4;if(l<=4){let matches=[];for(let r=0;r<=n[0];r++)if(r*4+(n[0]-r)*2===n[1])matches.push(l===3?r:n[0]-r);assert.equal(matches.length,1);return matches[0];}let matches=[];for(let f=0;f<=n[2];f++)if(5*f+2*(n[2]-f)===n[3])matches.push(f);assert.equal(matches.length,1);return matches[0];}
  if(q.topic==='geometry'){if(l===1){const edges=new Set();for(let x=0;x<a.cols;x++){edges.add(`v${x}`);edges.add(`v${x+1}`);edges.add(`top${x}`);edges.add(`bottom${x}`);}return edges.size;}let count=0;for(let x1=0;x1<a.cols;x1++)for(let x2=x1+1;x2<=a.cols;x2++)for(let y1=0;y1<a.rows;y1++)for(let y2=y1+1;y2<=a.rows;y2++)if(l!==3||x2-x1===y2-y1)count++;return count;}
  if(q.topic==='routes'){if(l===1||l===3)return n[0]*n[1];if(l===2)return n[0]*n[1]-n[2];if(l===4)return n.length*(n.length-1);return(n[0]*n[1])**2;}
  if(q.topic==='daily'){if(l===1)return n[0]*60+n[1]+n[2];if(l===2)return(n[2]-n[0])*60+n[3]-n[1];if(l===3)return n[0]-n[1]-n[2];if(l===4)return n[2]-2*n[0]-n[1];return(n[0]-n[2])/n[1];}
  throw Error('Unknown topic');
}
let checked=0,equalities=0;
// Fixed seed makes failures reproducible, while two extremes cover boundary values.
let seed=20261212;const originalRandom=Math.random;
Math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
function checkSteps(q){
  const [ask,answer]=island.window.Island.extra(q);
  assert(ask && answer && !/undefined|NaN|Infinity/.test(ask+answer));
  for(const line of [...q.steps,answer.replaceAll('−','－')]){
    const remainder=line.match(/(\d+) ÷ (\d+) ＝ (\d+)，餘 (\d+)/);
    if(remainder){const [,a,b,c,r]=remainder.map(Number);assert.equal(Math.floor(a/b),c);assert.equal(a%b,r);equalities++;continue;}
    for(const m of line.matchAll(/([\d\s＋－×÷（）]+) ＝ (\d+)/g)){assert.equal(arithmetic(m[1]),Number(m[2]),`${q.topic}/${q.level}: ${line}`);equalities++;}
  }
}
function checkArt(q){const a=q.art,n=nums(q.question),l=q.level;
  if(q.topic==='clever'&&l<=3){assert.equal(a.operation,'+');assert.equal(a.values.reduce((x,y)=>x+y,0),q.answer);}
  if(q.topic==='sumdiff'&&l===1){assert.equal(a.total,null);assert.equal(a.small,n[0]);assert.equal(a.difference,n[1]);}
  if(q.topic==='sumdiff'&&l===4){assert.equal(a.difference,null);assert.equal(a.transfer,n[1]);assert.equal(a.total,n[0]);}
  if(q.topic==='sharing'){
    if(l===1||l===5){assert.equal(a.mode,'people');assert.equal(a.groups,n[l===1?1:2]);assert.equal(a.each,null);assert.equal(a.total,n[0]);if(l===5)assert.equal(a.reserve,n[1]);}
    if(l===2){assert.equal(a.groups,n[0]);assert.equal(a.each,n[1]);assert.equal(a.left,n[2]);}
    if(l===3||l===4){assert.equal(a.type,'packing');assert.equal(a.capacity,n[1]);assert.equal(a.total,n[0]);assert(!('groups' in a));assert.equal(a.all,l===4);}
  }
  if(q.topic==='animals'&&l===2){assert.equal(a.counts[0],n[0]);assert.equal(a.counts[1],null);assert.equal(a.extra,n[1]);}
  if(q.topic==='daily'&&l<=2){assert.equal(a.start,n[0]*60+n[1]);if(l===1){assert.equal(a.end,null);assert.equal(a.duration,n[2]);}else assert.equal(a.end,n[2]*60+n[3]);}
  if(q.topic==='ages'){assert(a.facts.length);if(l===5){assert.equal(a.facts[0][1],`${n[0]} 歲`);assert.equal(a.facts[1][1],`${n[1]} 歲`);}}
  if(q.topic==='ranks')assert(a.facts.length>=2);
}
for(const t of api.topics)for(let l=1;l<=5;l++){
  const signatures=new Set();
  for(let i=0;i<600;i++){
    const q=api.make(t.id,l);assert.equal(q.answer,expected(q),`${t.id}/${l}: ${q.question}`);
    assert(Number.isInteger(q.answer)&&q.answer>=0);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));
    assert(q.hint&&q.steps.length>=2);assert(!/undefined|NaN|null/.test(q.question+q.steps.join('')));
    checkSteps(q);checkArt(q);signatures.add(q.question+JSON.stringify(q.art));checked++;
  }
  assert(signatures.size>=3,`${t.id}/${l}: insufficient variation`);
}
for(const random of [()=>0,()=>.999999]){Math.random=random;for(const t of api.topics)for(let l=1;l<=5;l++){const q=api.make(t.id,l);assert.equal(q.answer,expected(q));checkSteps(q);checkArt(q);checked++;}}
Math.random=originalRandom;
// Execute the actual UI script against a minimal DOM; exercise all 60 routes.
function element(){return{innerHTML:'',textContent:'',hidden:false,dataset:{},className:'',classList:{add(){}},setAttribute(){},replaceChildren(){this.innerHTML='';},addEventListener(name,fn){this[name]=fn;},querySelectorAll(){return[];}};}
const nodes=new Map(),store={};
const ctx={window:{Grade2Math:api},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},document:{getElementById:id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id);}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'grade2-olympiad.js'),'utf8'),ctx);
nodes.get('sound').click();
function click(id,dataset){nodes.get(id).click({target:{closest:()=>({dataset})}});}
for(const t of api.topics){click('topics',{topic:t.id});for(let l=1;l<=5;l++){
  click('levels',{level:String(l)});assert(nodes.get('question').textContent.length>5);assert(nodes.get('art').innerHTML.length>10);assert.equal((nodes.get('answers').innerHTML.match(/data-value=/g)||[]).length,4);
  assert(!/undefined|NaN/.test(nodes.get('art').innerHTML));
  if(t.id==='algebra')assert((nodes.get('art').innerHTML.match(/>\+<\/text>/g)||[]).length>=2);
  if(t.id==='sumdiff'&&l===4){const widths=[...nodes.get('art').innerHTML.matchAll(/height="34"/g)];assert.equal(widths.length,2);assert.equal((nodes.get('art').innerHTML.match(/width="300"/g)||[]).length,2);}
  if(t.id==='daily'&&l===2)assert.equal((nodes.get('art').innerHTML.match(/r="88"/g)||[]).length,2);
  nodes.get('hint').click();nodes.get('explain').click();assert.equal(nodes.get('solution').hidden,false);nodes.get('next').click();assert.equal(nodes.get('solution').hidden,true);
}}
console.log(`PASS: ${checked} questions, ${equalities} explanation equalities; diagram data, boundaries and all 60 topic/level UI routes verified.`);

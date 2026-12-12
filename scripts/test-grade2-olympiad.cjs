"use strict";
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const root=path.join(__dirname,'..');
const api=require(path.join(root,'grade2-olympiad-core.js'));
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
let checked=0;
for(const t of api.topics)for(let l=1;l<=5;l++){
  const signatures=new Set();
  for(let i=0;i<160;i++){
    const q=api.make(t.id,l);assert.equal(q.answer,expected(q),`${t.id}/${l}: ${q.question}`);
    assert(Number.isInteger(q.answer)&&q.answer>=0);assert.equal(q.options.length,4);assert.equal(new Set(q.options).size,4);assert(q.options.includes(q.answer));
    assert(q.hint&&q.steps.length>=2);assert(!/undefined|NaN|null/.test(q.question+q.steps.join('')));
    signatures.add(q.question+JSON.stringify(q.art));checked++;
  }
  assert(signatures.size>=3,`${t.id}/${l}: insufficient variation`);
}
// Execute the actual UI script against a minimal DOM; exercise all 60 routes.
function element(){return{innerHTML:'',textContent:'',hidden:false,dataset:{},className:'',classList:{add(){}},setAttribute(){},replaceChildren(){this.innerHTML='';},addEventListener(name,fn){this[name]=fn;},querySelectorAll(){return[];}};}
const nodes=new Map(),store={};
const ctx={window:{Grade2Math:api},localStorage:{getItem:k=>store[k]||null,setItem:(k,v)=>store[k]=v},document:{getElementById:id=>{if(!nodes.has(id))nodes.set(id,element());return nodes.get(id);}}};
vm.runInNewContext(fs.readFileSync(path.join(root,'grade2-olympiad.js'),'utf8'),ctx);
nodes.get('sound').click();
function click(id,dataset){nodes.get(id).click({target:{closest:()=>({dataset})}});}
for(const t of api.topics){click('topics',{topic:t.id});for(let l=1;l<=5;l++){
  click('levels',{level:String(l)});assert(nodes.get('question').textContent.length>5);assert(nodes.get('art').innerHTML.length>10);assert.equal((nodes.get('answers').innerHTML.match(/data-value=/g)||[]).length,4);
  assert(!/undefined|NaN/.test(nodes.get('art').innerHTML));nodes.get('hint').click();nodes.get('explain').click();assert.equal(nodes.get('solution').hidden,false);nodes.get('next').click();assert.equal(nodes.get('solution').hidden,true);
}}
console.log(`PASS: ${checked} questions checked independently, all 60 topic/level UI routes render with hints, solutions and next-question.`);

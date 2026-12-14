(()=>{
'use strict';
const $=id=>document.getElementById(id);
const games={
 trail:['狐狸尋寶徑','睇清楚狐狸行過邊幾格，再由第一步開始，順序點出腳印。'],
 music:['兔仔音樂盒','聽旋律，留意邊啲琴鍵亮起，再跟住敲一次。'],
 post:['小熊速遞員','記低每位朋友訂咗邊款甜點。訂單收起後，按新次序送貨。']
};
const choice=new URLSearchParams(location.search).get('game');
const game=Object.hasOwn(games,choice)?choice:'trail',post=game==='post',music=game==='music';
const {animals,candies}=window.AdventureData;
const keys=['Do','Re','Mi','Fa','Sol','La','Si'],hz=[262,294,330,349,392,440,494];
const colors=['#ff9083','#ffb569','#ffe680','#9fde80','#75d8ed','#91acff','#d6a8ff'];
document.body.classList.add(game);
$('portrait').classList.add(game);
document.title=$('name').textContent=games[game][0];$('intro').textContent=games[game][1];
let level,n,width,delay,round=1,phase,solution,guests,order,input,epoch=0,sound=true,ctx;
const range=m=>Array.from({length:m},(_,i)=>i);
const pick=m=>Math.floor(Math.random()*m);
function shuffled(list){
 const out=list.slice();
 for(let i=out.length-1;i>0;i--){const j=pick(i+1);[out[i],out[j]]=[out[j],out[i]];}
 return out;
}
function wake(){
 if(!sound||!window.AudioContext)return;
 ctx??=new AudioContext();
 if(ctx.state==='suspended')ctx.resume();
}
function note(freq,duration=.37){
 if(!ctx||!sound)return;
 const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime;
 osc.frequency.value=freq;
 gain.gain.setValueAtTime(.001,t);
 gain.gain.exponentialRampToValueAtTime(.18,t+.018);
 gain.gain.exponentialRampToValueAtTime(.001,t+duration);
 osc.connect(gain).connect(ctx.destination);osc.start();osc.stop(t+duration+.01);
}
function after(time,fn){
 const id=epoch;setTimeout(()=>{if(id===epoch)fn();},time);
}
$('sound').onclick=()=>{
 sound=!sound;$('sound').textContent=sound?'♫ 聲效開':'♫ 聲效關';
 $('sound').setAttribute('aria-pressed',String(sound));wake();note(523);
};
function buildPath(path){
 if(path.length===n)return path;
 const pos=path.at(-1),r=Math.floor(pos/width),c=pos%width;
 for(const [y,x] of shuffled([[r-1,c],[r+1,c],[r,c-1],[r,c+1]])){
  const v=y*width+x;
  if(x>=0&&y>=0&&x<width&&y<width&&!path.includes(v)){
   const result=buildPath([...path,v]);if(result)return result;
  }
 }
}
function generate(){
 if(post){
  guests=shuffled(range(8)).slice(0,n);
  order=shuffled(range(n));
  if(order.every((x,i)=>x===i))order.reverse();
  solution=shuffled(range(8)).slice(0,n);
 }else if(music){
  solution=range(n).map(()=>pick(width));
  if(solution.every(x=>x===solution[0]))solution[n-1]=(solution[0]+1)%width;
 }else solution=buildPath([pick(width*width)]);
}
const label=v=>post?candies[v].name:music?keys[v]:('第 '+(1+Math.floor(v/width))+' 行第 '+(1+v%width)+' 格');
function ui(mode,msg){
 phase=mode;$('status').textContent=msg;
 $('round').textContent='第 '+round+' 關';
 $('start').hidden=mode!=='idle';
 $('undo').hidden=$('submit').hidden=mode!=='answer';
 $('undo').disabled=!input.length;$('submit').disabled=input.length!==n;
 $('replay').hidden=mode==='idle'||mode==='show'||mode==='won';
 $('replay').textContent=mode==='miss'?'再試同一題':music?'重播旋律':'再睇一次';
 $('next').hidden=mode!=='won'&&mode!=='miss';
 $('next').textContent=mode==='miss'?'換一題':'下一關 →';
}
function paint(){
 const active=phase==='answer'&&input.length<n,disabled=active?'':'disabled';
 if(post){
  if(phase==='show'){
   $('field').innerHTML='<div class="orders" style="--cols:'+Math.min(n,3)+'">'+order.map(i=>'<div>'+animals[guests[i]].art+animals[guests[i]].name+candies[solution[i]].art+candies[solution[i]].name+'</div>').join('')+'</div>';
  }else if(active){
   const guest=animals[guests[input.length]];
   $('field').innerHTML='<div class="target">'+guest.art+guest.name+' 訂咗邊款甜點？</div><div class="row">'+solution.slice().sort((a,b)=>a-b).map(v=>'<button data-v="'+v+'">'+candies[v].art+candies[v].name+'</button>').join('')+'</div>';
  }else $('field').innerHTML='<div class="row">'+(phase==='idle'?range(n):guests).map(i=>animals[i].art).join('')+'</div>';
 }else if(music){
  $('field').innerHTML='<div class="keypad">'+range(width).map(i=>`<button ${disabled} data-v="${i}" style="--key:${colors[i]};--h:${174-i*12}px">${keys[i]}</button>`).join('')+'</div>';
 }else{
  $('field').innerHTML='<div class="path" style="--n:'+width+'">'+range(width*width).map(i=>{
   const j=input.indexOf(i);
   return `<button ${disabled} aria-label="${label(i)}" data-v="${i}" class="${j>=0?'chosen':''}">${j>=0?j+1:phase==='idle'&&i===0?'🐾':'·'}</button>`;
  }).join('')+'</div>';
 }
 $('record').innerHTML=phase==='answer'?range(n).map((_,j)=>'<span>'+(j>=input.length?'？':post?animals[guests[j]].name+' → '+label(input[j]):music?label(input[j]):'✓')+'</span>').join(''):'';
}
const artwork=['animals','candies'].map(name=>{
 const image=new Image();
 image.src='assets/fairytale/'+name+'-atlas.png';
 return image.decode().catch(()=>null);
});
function init(){
 ++epoch;round=1;level=$('level').selectedIndex;
 n=post?level+2:level+3;width=music?level+3:level<2?3:level<4?4:5;
 delay=post?[9000,8000,7000,6000,5000][level]:[1250,1050,850,680,510][level];
 $('rule').textContent=post?n+' 份訂單 · 觀察 '+delay/1000+' 秒':music?n+' 個音 · '+width+' 個琴鍵':width+' × '+width+' 格 · '+n+' 步';
 input=[];$('report').replaceChildren();ui('idle','準備好就開始啦！');paint();
}
function answer(){
 ui('answer',input.length===n?'完成喇！按「核對答案」睇結果。':(post?'送出第 ':music?'敲出第 ':'點出第 ')+(input.length+1)+(post?' 份甜點':music?' 個音':' 步')+'（共 '+n+(post?' 份':music?' 個音':' 步')+'）');
 paint();
}
function play(fresh){
 wake();++epoch;input=[];$('report').replaceChildren();
 if(fresh)generate();
 ui('show',post?'記住訂單，準備送貨！':music?'聽一聽，睇清楚琴鍵！':'睇清楚狐狸嘅腳印！');paint();
 if(post){
  function count(s){
   if(!s){answer();return;}
   $('status').textContent='記住每份訂單，仲有 '+s+' 秒';after(1000,()=>count(s-1));
  }
  const session=epoch;
  Promise.all(artwork).then(()=>{if(epoch===session)count(delay/1000);});
  return;
 }
 function show(i){
  if(i===n){answer();return;}
  const v=solution[i],b=$('field').querySelector('[data-v="'+v+'"]');
  $('status').textContent=(music?'留心聽':'記住腳印')+'　'+(i+1)+' / '+n;
  b.classList.add('lit');if(!music)b.textContent='🐾';note(music?hz[v]:523,music?Math.min(.76,delay*.00083):.14);
  after(delay*.78,()=>{b.classList.remove('lit');if(!music)b.textContent='·';});
  after(delay,()=>show(i+1));
 }
 after(520,()=>show(0));
}
$('field').onclick=e=>{
 const button=e.target.closest('[data-v]');if(!button||phase!=='answer'||input.length>=n)return;
 wake();const v=+button.dataset.v;
 if(!post&&!music&&input.includes(v)){$('status').textContent='呢格已經行過，可以按「退一步」。';return;}
 note(music?hz[v]:660);input.push(v);answer();
 if(music){
  const key=$('field').querySelector('[data-v="'+v+'"]');key.classList.add('lit');after(210,()=>key.classList.remove('lit'));
 }
};
$('submit').onclick=()=>{
 if(phase!=='answer'||input.length!==n)return;
 const hits=input.map((v,i)=>v===solution[i]),score=hits.filter(Boolean).length,win=score===n;
 ui(win?'won':'miss',win?'🎉 全部記啱，成功過關！':'記啱 '+score+' / '+n+'，睇下邊度唔同。');
 paint();$('report').innerHTML=input.map((v,i)=>{
  const tag=post?animals[guests[i]].name:'第 '+(i+1)+(music?' 個音':' 步');
  return '<div class="result '+(hits[i]?'good':'bad')+'">'+(hits[i]?'✓ ':'✗ ')+tag+'　'+label(v)+(hits[i]?'':'　應該係 '+label(solution[i]))+'</div>';
 }).join('');
 (win?[523,659,784,1047,1319]:[392,330]).forEach((f,j)=>after(130*j,()=>note(f)));
};
$('undo').onclick=()=>{if(phase==='answer'){input.pop();answer();}};
$('start').onclick=()=>play(true);$('replay').onclick=()=>play(false);
$('next').onclick=()=>{round++;play(true);};$('level').onchange=init;
init();
})();

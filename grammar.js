(()=>{
const $=id=>document.getElementById(id);
const mix=list=>{
 const a=list.slice();
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];
 }
 return a;
};
const key='grammar-stars-v1';
let level=0,stars={},audio,sound=true,saved=true;
try{stars=JSON.parse(localStorage.getItem(key))||{};}catch{saved=false;}
function chime(win){
 if(!sound||!window.AudioContext)return;
 audio??=new AudioContext();audio.resume();
 (win?[523,659,784,1047]:[523,659]).forEach((f,i)=>{
  const t=audio.currentTime+i*.115,o=audio.createOscillator(),g=audio.createGain();
  o.frequency.value=f;g.gain.setValueAtTime(.09,t);g.gain.exponentialRampToValueAtTime(.0001,t+.33);
  o.connect(g).connect(audio.destination);o.start(t);o.stop(t+.34);
 });
}
$('sound').onclick=()=>{sound=!sound;$('sound').textContent=sound?'♫ 聲效開':'♫ 聲效關';$('sound').setAttribute('aria-pressed',String(sound));chime(false);};
const ids=()=>Array.from({length:8},(_,j)=>level*8+j);
const badge=i=>'★'.repeat(stars[i]||0)+'☆'.repeat(3-(stars[i]||0));
function picture(i,id=''){
 const n=[4,1,10,6,9,0,11,8,3,5,7,2,0,4,6,9][i];
 return '<span id="'+id+'" class="tilepic tale" style="--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*50+'%"></span>';
}
function render(html){$('app').innerHTML=html;window.scrollTo(0,0);}
function menu(){
 render(`<header class="shelfhead"><span class="tilepic" style="--x:50%;--y:50%"></span><div><h1>英語文法</h1><p>Grammar Club · 跟小狗偵探找線索，學會自己造句！</p></div></header>
 <div class="row"><button id="one" class="${level?'':'on'}">小一 P1</button><button id="two" class="${level?'on':''}">小二 P2</button><b>⭐ ${ids().reduce((n,i)=>n+(stars[i]||0),0)} / 24</b></div>
 <h2 class="group">第一站　學文法 · 每課兩個例句</h2>
 <div id="tiles">${ids().map(i=>`<button data-id="${i}"><span class="crop">${picture(i)}</span><small>第 ${i%8+1} 課　${badge(i)}</small><b lang="en">${lessons[i][0]}</b><small>${lessons[i][1]}</small></button>`).join('')}</div>
 <h2 class="group">第二站　練習場</h2><section class="panel"><label>想練習邊課？ <select id="topic" style="max-width:100%;font:inherit;padding:8px;border-radius:12px"><option value="-1">全年級混合挑戰</option>${ids().map(i=>'<option value="'+i+'">'+lessons[i][0]+'</option>').join('')}</select></label>
 <div class="row"><button id="train" class="go">開始練習 →</button></div><p>單課 6 題，混合挑戰每課抽 1 題。每課首次答對 1、4、6 題可分別獲得 1、2、3 星。</p><small>${saved?'最佳星數保存在這個瀏覽器。':'目前只能暫存本次進度。'}</small></section>`);
 $('one').onclick=()=>{level=0;menu();};$('two').onclick=()=>{level=1;menu();};
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>lesson(+b.dataset.id));
 $('train').onclick=()=>practice(+$('topic').value);
}
const filled=s=>s.replace(/\[(.*?)\]/,'<mark>$1</mark>');
const header='<div class="row"><button id="back">← 課程目錄</button><b>小';
function lesson(i){
 const [title,name,rule,a,az,b,bz]=lessons[i];
 render(header+(level?'二':'一')+' · 第 '+(i%8+1)+' 課</b></div>'+
 `<section class="panel">${picture(i,'lessonpic')}<h2>${title}</h2><h3>${name}</h3><p>${rule}</p><div class="clear"></div>
 <div class="example"><span class="line" lang="en">${filled(a)}</span>${az}</div>
 <div class="example"><span class="line" lang="en">${filled(b)}</span>${bz}</div>
 <h3>小試身手 · 依次點選，砌出第一個例子</h3><div id="slots" class="line" lang="en"></div>
 <div class="row" id="choices"></div><div id="reply" role="status"></div>
 <div class="row"><button id="again">重新砌句</button><button class="go" id="try">課後練習 →</button></div></section>`);
 $('back').onclick=menu;$('try').onclick=()=>practice(i);$('again').onclick=()=>lesson(i);
 const model=a.split(' — ')[0];
 const words=model.replace(/[\[\]]/g,'').split(' '),order=mix(words);
 if(order.join(' ')===words.join(' '))order.push(order.shift());
 let n=0;
 for(const w of order){
  const btn=document.createElement('button');btn.textContent=w;
  btn.onclick=()=>{
   if(w!==words[n]){$('reply').className='wrong';$('reply').textContent='再望一望第一句，下一個字係邊個？';return;}
   btn.disabled=true;n++;$('slots').textContent=words.slice(0,n).join(' ');
   $('reply').className='';$('reply').textContent=n===words.length?'砌啱喇！試下自己揀答案。':'';
   if(n===words.length)chime(false);
  };
  $('choices').append(btn);
 }
}
function parse(i,row){
 const [sentence,why,...extra]=row.split('|'),answer=sentence.match(/\[(.+?)\]/)[1];
 const hint=extra[0]?.startsWith('@')?extra.shift().slice(1):'';
 return {i,sentence,why,answer,hint,options:extra.length?[answer,...extra]:lessons[i][7].split('|')};
}
function practice(topic,repeat){
 const mixed=topic<0;
 const pool=repeat?mix(repeat):mixed?mix(ids()).map(i=>parse(i,mix(lessons[i].slice(8))[0])):mix(lessons[topic].slice(8)).map(row=>parse(topic,row));
 let index=0,misses=[];
 function show(){
  const q=pool[index],lessonData=lessons[q.i];
  render(header+(level?'二':'一')+' · '+(repeat?'錯題重溫':mixed?'混合挑戰':lessonData[1])+'</b></div>'+
   `<section class="panel"><h2>第 ${index+1} / ${pool.length} 題　·　揀出正確答案</h2><progress max="${pool.length}" value="${index}"></progress>
   <div class="example"><p>${q.hint}</p><span class="line" lang="en">${q.sentence.replace(/\[.*?\]/,'_____')}</span></div><div id="choices" class="row" lang="en"></div>
   <div id="reply" role="status"></div><details><summary>💡 重溫文法提示</summary>${lessonData[2]}</details>
   <div class="row"><button class="go" hidden id="next">${index+1===pool.length?'睇成績':'下一題 →'}</button></div></section>`);
  $('back').onclick=menu;
  let first=true;
  for(const opt of mix(q.options)){
   const button=document.createElement('button');button.textContent=opt;
   button.onclick=()=>{
    button.disabled=true;
    if(opt!==q.answer){
     if(first)misses.push(q);first=false;button.className='miss';
     $('reply').className='wrong';$('reply').textContent='再試一次。'+q.why;return;
    }
    button.className='right';$('reply').className='';
    $('reply').innerHTML='✓ '+(first?'一次答啱！':'今次啱喇！')+q.why;
    document.querySelector('.line').innerHTML=filled(q.sentence);
    $('choices').querySelectorAll('button').forEach(b=>b.disabled=true);
    $('next').hidden=false;document.querySelector('progress').value=index+1;chime(index+1===pool.length);
   };
   $('choices').append(button);
  }
  $('next').onclick=()=>{index++;if(index<pool.length)show();else finish();};
 }
 function finish(){
  const score=pool.length-misses.length;
  if(!mixed&&!repeat){
   stars[topic]=Math.max(stars[topic]||0,score===6?3:score>=4?2:score?1:0);
   try{localStorage.setItem(key,JSON.stringify(stars));}catch{saved=false;}
  }
  render(`<section class="panel"><h2>完成喇！首次答啱 ${score} / ${pool.length} 題</h2>
  ${!mixed&&!repeat?'<h3>本課最佳　'+badge(topic)+'</h3>':''}
  ${misses.length?'<h3>一齊重溫</h3>'+misses.map(q=>'<div class="example"><span class="line" lang="en">'+filled(q.sentence)+'</span>'+q.why+'</div>').join(''):'每一題都一次答啱！'}
  <div class="row"><button id="back">課程目錄</button><button id="more">再玩一次</button>${misses.length?'<button class="go" id="retry">重練錯題</button>':''}
  ${!mixed&&topic%8<7?'<button id="forward" class="go">下一課 →</button>':'<button id="all" class="go">混合挑戰</button>'}</div></section>`);
  $('back').onclick=menu;$('more').onclick=()=>practice(topic);
  if($('retry'))$('retry').onclick=()=>practice(topic,misses);
  if($('forward'))$('forward').onclick=()=>lesson(topic+1);
  if($('all'))$('all').onclick=()=>practice(-1);
 }
 show();
}
menu();
})();

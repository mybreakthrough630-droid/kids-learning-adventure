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
let difficulty=1,level=0,stars={},audio,sound=true,saved=true;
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
 const n=[4,1,10,6,9,0,11,8,3,5,7,2,0,4,6,9,5,7,4,9,1,2,6,8][i];
 return '<span id="'+id+'" class="tilepic tale" style="--x:'+n%4*100/3+'%;--y:'+Math.floor(n/4)*50+'%"></span>';
}
function render(html){$('app').innerHTML=html;window.scrollTo(0,0);}
const modes=['有提示 · 兩個選項','獨立選詞 · 不預先顯示提示','進階選詞 · 留意詞形和句意','雙句配對 · 同一課兩個空格','綜合闖關 · 本課配另一課'];
function picker(){
 return '<h3>選擇難度</h3><div id="difficulty">'+modes.map((m,j)=>'<button data-d="'+(j+1)+'" aria-label="'+(j+1)+'星">'+ '★'.repeat(j+1)+'</button>').join('')+'</div><p id="mode"></p>';
}
function bindPicker(){
 function change(d){
  difficulty=d;
  document.querySelectorAll('[data-d]').forEach(b=>{b.classList.toggle('on',+b.dataset.d===d);b.setAttribute('aria-pressed',+b.dataset.d===d);});
  $('mode').textContent=modes[d-1];
 }
 document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>change(+b.dataset.d));
 change(difficulty);
}
function menu(){
 render(`<header class="shelfhead"><span class="tilepic" style="--x:50%;--y:50%"></span><div><h1>英語文法</h1><p>Grammar Club · 跟小狗偵探找線索，學會自己造句！</p></div></header>
 <div class="row"><button id="one" class="${level===0?'on':''}">小一 P1</button><button id="two" class="${level===1?'on':''}">小二 P2</button><button id="three" class="${level===2?'on':''}">小三 P3</button><b>⭐ ${ids().reduce((n,i)=>n+(stars[i]||0),0)} / 24</b></div>
 <button id="jump">直接去練習場 ↓</button><h2 class="group">第一站　學文法 · 例句和砌句遊戲</h2>
 <div id="tiles">${ids().map(i=>`<button data-id="${i}"><span class="crop">${picture(i)}</span><small>第 ${i%8+1} 課　${badge(i)}</small><b lang="en">${lessons[i][0]}</b><small>${lessons[i][1]}</small></button>`).join('')}</div>
 <h2 class="group">第二站　練習場</h2><section class="panel"><label>想練習邊課？ <select id="topic" style="max-width:100%;font:inherit;padding:8px;border-radius:12px"><option value="-1">全年級混合挑戰</option>${ids().map(i=>'<option value="'+i+'">'+lessons[i][0]+'</option>').join('')}</select></label>
 ${picker()}<div class="row"><button id="train" class="go">開始練習 →</button></div><p>單課每輪 12 題，混合挑戰每課抽 2 題。單課首次答對 1、8、12 題可分別獲得 1、2、3 粒獎勵星。</p><small>${saved?'最佳星數保存在這個瀏覽器。':'目前只能暫存本次進度。'}</small></section>`);
 bindPicker();
 $('jump').onclick=()=>$('topic').scrollIntoView({block:'center'});
 $('three').onclick=()=>{level=2;menu();};
 $('one').onclick=()=>{level=0;menu();};$('two').onclick=()=>{level=1;menu();};
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>lesson(+b.dataset.id));
 $('train').onclick=()=>practice(+$('topic').value);
}
const filled=s=>s.replace(/\[(.*?)\]/,'<mark>$1</mark>');
const header='<div class="row"><button id="back">← 課程目錄</button><b>小';
function lesson(i){
 const [title,name,rule,a,az,b,bz]=lessons[i];
 render(header+'一二三'[level]+' · 第 '+(i%8+1)+' 課</b></div>'+
 `<section class="panel">${picture(i,'lessonpic')}<h2>${title}</h2><h3>${name}</h3><p>${rule}</p><div class="clear"></div>
 <div class="example"><span class="line" lang="en">${filled(a)}</span>${az}</div>
 <div class="example"><span class="line" lang="en">${filled(b)}</span>${bz}</div>
 <details><summary>🔎 進階小教室</summary><p>${tips[i]}</p></details><h3>小試身手 · 依次點選，砌出第一個例子</h3><div id="slots" class="line" lang="en"></div>
 <div class="row" id="choices"></div><div id="reply" role="status"></div>
 <div class="row"><button id="again">重新砌句</button></div>${picker()}<div class="row"><button class="go" id="try">課後練習 →</button></div></section>`);
 bindPicker();$('back').onclick=menu;$('try').onclick=()=>practice(i);$('again').onclick=()=>lesson(i);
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
const banks=new Map(),historyByTopic={};
const usedPatterns=new Set();
function draw(i){
 const id=i+'-'+(difficulty>=3?'high':'low');
 if(!banks.has(id))banks.set(id,makeRows(i,difficulty));
 const list=banks.get(id);
 if(!historyByTopic[id]){
  try{historyByTopic[id]=JSON.parse(localStorage.getItem('recent-'+id))||[];}catch{historyByTopic[id]=[];}
 }
 const recent=historyByTopic[id];
 while(recent.length>=list.length)recent.shift();
 const choices=list.filter(q=>!recent.includes(q.sentence));
 const fresh=choices.filter(q=>!usedPatterns.has(q.pattern));
 const available=fresh.length?fresh:choices;
 const q=available[Math.floor(Math.random()*available.length)];
 usedPatterns.add(q.pattern);
 recent.push(q.sentence);
 if(recent.length>Math.min(48,list.length-1))recent.shift();
 return q;
}
function challenge(i){
 const a=draw(i);
 if(difficulty<=3){
  const options=difficulty===1?[a.answer,mix(a.options.filter(x=>x!==a.answer))[0]]:a.options;
  return {...a,options,parts:[a]};
 }
 const b=draw(difficulty===4?i:mix(ids().filter(x=>x!==i))[0]);
 const wrong=q=>mix(q.options.filter(x=>x!==q.answer))[0];
 const x=wrong(a),y=wrong(b),join=(p,r)=>p+' / '+r;
 return {i,parts:[a,b],answer:join(a.answer,b.answer),options:[join(a.answer,b.answer),join(x,b.answer),join(a.answer,y),join(x,y)],why:'① '+a.why+' ② '+b.why};
}
const lines=(q,done)=>q.parts.map((p,j)=>'<div class="example"><p>'+(q.parts.length>1?['① ','② '][j]:'')+p.hint+'</p><span class="line" lang="en">'+(done?filled(p.sentence):p.sentence.replace(/\[.*?\]/,'_____'))+'</span></div>').join('');
function practice(topic,repeat){
 usedPatterns.clear();
 const mixed=topic<0;
 const pool=repeat?mix(repeat):(mixed?mix([...ids(),...ids()]):Array(12).fill(topic)).map(challenge);
 try{for(const [id,recent] of Object.entries(historyByTopic))localStorage.setItem('recent-'+id,JSON.stringify(recent));}catch{saved=false;}
 let index=0,misses=[];
 function show(){
  const q=pool[index],lessonData=lessons[q.i];
  render(header+'一二三'[level]+' · '+(repeat?'錯題重溫':mixed?'混合挑戰':lessonData[1])+' · '+difficulty+' 星</b></div>'+
   `<section class="panel"><h2>第 ${index+1} / ${pool.length} 題　·　${q.parts.length===1?"揀出正確答案":"依次填入兩個空格"}</h2><progress max="${pool.length}" value="${index}"></progress>
   <div id="questions">${lines(q,false)}</div><div id="choices" class="row" lang="en"></div>
   <div id="reply" role="status"></div><details ${difficulty===1?'open':''}><summary>💡 重溫文法提示</summary>${[...new Set(q.parts.map(p=>p.i))].map(id=>'<p>'+lessons[id][2]+'</p>'+(difficulty>=3?'<p>'+tips[id]+'</p>':'')).join('')}</details>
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
    $('questions').innerHTML=lines(q,true);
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
   stars[topic]=Math.max(stars[topic]||0,score===12?3:score>=8?2:score?1:0);
   try{localStorage.setItem(key,JSON.stringify(stars));}catch{saved=false;}
  }
  render(`<section class="panel"><h2>完成喇！首次答啱 ${score} / ${pool.length} 題</h2>
  ${!mixed&&!repeat?'<h3>本課最佳　'+badge(topic)+'</h3>':''}
  ${misses.length?'<h3>一齊重溫</h3>'+misses.map(q=>lines(q,true)+'<p>'+q.why+'</p>').join(''):'每一題都一次答啱！'}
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

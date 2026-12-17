(()=>{
// Keep examples, quiz choices and scoring keys intact. Introduce each term
// in English on first use in the lesson, and again in standalone feedback.
for(let i=0;i<lessons.length;i++){
 const seen=new Set();
 const teach=(row,fields)=>fields.forEach(k=>{row[k]=bilingual(row[k],seen);});
 guides[i][1]=guides[i][1].replace('「起點」','時間起點').replace('「規則」動詞','規則動詞').replace('「不規則」動詞','不規則動詞')
  .replace('「主動」','主動語態').replace('「被動」','被動語態');
 teach(guides[i],[0,1,3,4]);
 guides[i][7]=bilingual(guides[i][7]);
 teach(lessons[i],[2,4,6]);
 teach(sceneNotes[i],i<24?[0,4,8,9,11]:[4,8,9,11]);
 tips[i]=bilingual(tips[i]);
}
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
 if(i>=24)return '<span id="'+id+'" class="tilepic moment" style="background-image:url(assets/fairytale/tenses'+(i>=36?'2':'')+'.png);background-size:405% 304%;background-position:'+i%4*100/3+'% '+Math.floor(i%12/4)*50+'%"></span>';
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
const timelineSets=[
 ['澆花','May','she','water','watered','waters','watering','the plant','阿美','給植物澆水','花盆旁的水壺已經放下，泥土濕了。','水正從壺口流出。','water 是規則動詞，過去式加 ed。'],
 ['畫船','Ben','he','paint','painted','paints','painting','a boat','阿斌','畫一艘船','他把完成的畫舉起來給大家看。','畫筆正在紙上塗顏色。','paint 加 ed 變成 painted。結尾的 t 後面，ed 讀 /ɪd/。'],
 ['踩單車','Lily','she','ride','rode','rides','riding','her bike','莉莉','騎單車','她已經停下來休息，單車停在旁邊。','她正在踏着腳踏向前走。','ride 的過去式是 rode。加 ing 時則去掉 e，變成 riding。']
,['焗曲奇','Tom','he','make','made','makes','making','biscuits','湯姆','做曲奇','曲奇已經焗好，放在盤上。','他正在攪拌麵糰。','make 的過去式是 made。加 ing 時去掉 e。'],
 ['幫小狗洗澡','Amy','she','wash','washed','washes','washing','her dog','艾美','幫小狗洗澡','她拿着毛巾，小狗已洗乾淨。','小狗身上還有泡泡。','wash 的過去式是 washed。'],
 ['踢足球','Leo','he','play','played','plays','playing','football','里奧','踢足球','他踢完足球在球場旁休息。','他正在射門。','play 直接加 ed 變 played。']
];
const timeTitles=['過去 · 昨天','現在 · 平時','現在 · 此刻','未來 · 明天'];
const timeNames=[topicName(15),topicName(8),topicName(10),topicName(21)];
const timeCues=['yesterday','every week','right now','tomorrow'];
function timePic(r,c,alt){
 return `<span class="moment" role="img" aria-label="${alt}" style="background-image:url(assets/fairytale/tenses${r>=3?2:''}.png);background-position:${c*100/3}% ${r%3*50}%"></span>`;
}
function timeTexts(r){
 const [,name,pron,v,past,habit,ing,obj,zh,act,end,now,rule]=timelineSets[r];
 const he=pron==='she'?'She':'He';
 return [
 [past,'did not '+v,'Did',v,zh+'昨天'+['給植物澆了水','畫了一艘船','騎了單車','做了曲奇','幫小狗洗了澡','踢了足球'][r]+'。',end+' '+rule,'Did 表示過去，動詞改回 '+v+'。'],
 [habit,'does not '+v,'Does',v,zh+'每星期都'+act+'。','日曆上有幾個剔號，表示這件事重複發生。'+name+' 是第三人稱單數，所以 '+v+' 變成 '+habit+'。','Does 已配合第三人稱單數，後面的動詞用原形。'],
 ['is '+ing,'is not '+ing,'Is',ing,zh+'正在'+act+'。',now+' 動作還在進行，用 is 和 '+ing+'。','把 Is 移到最前面，保留 ing。主語換成 I 用 am，換成 they 用 are。'],
 ['is going to '+v,'is not going to '+v,'Is','going to '+v,zh+'打算明天'+act+'。','看看想像泡泡。事情還未發生，已經有計劃，用 is going to 加原形 '+v+'。','將 Is 移到主語前面，going to 後保留動詞原形。']
 ].map(([verb,negative,aux,ask,cn,why,explain],c)=>({
  cn,why,explain,verb,positive:name+' ['+verb+'] '+obj+' '+timeCues[c]+'.',
  negative:he+' ['+negative+'] '+obj+' '+timeCues[c]+'.',
  question:'['+aux+'] '+pron+' ['+ask+'] '+obj+' '+timeCues[c]+'?'
 }));
}
function timeLesson(r=0,c=0,origin=-1){
 const [activity,name,pron,v,past,habit,ing,obj]=timelineSets[r];
 const lines=timeTexts(r),line=lines[c];
 render(`<div class="row"><button id="back">← ${origin<0?'課程目錄':'返回本課'}</button><button id="playTime" class="go">看圖挑戰 →</button></div>
 <div class="panel"><h2>Tense Theatre（時式小劇場）</h2><p>先選一個故事，再點四幅圖。留意同一個動作，時間變了，英文怎樣變？</p>
 <div class="row">${timelineSets.map(([label],j)=>`<button data-scene="${j}" aria-pressed="${r===j}" class="${r===j?'on':''}">${label}</button>`).join('')}</div>
 <div class="moments">${lines.map((l,j)=>`<button class="snapshot" data-time="${j}" aria-pressed="${c===j}">${timePic(r,j,l.cn)}<strong>${timeTitles[j]}</strong><span lang="en">${timeCues[j]}</span><b lang="en">${l.verb}</b></button>`).join('')}</div>
 <div class="example" id="focusTime" tabindex="-1"><h3>${timeNames[c]}</h3><span class="line" lang="en">${filled(line.positive)}</span><p>${line.cn}</p><p>${bilingual(line.why)}</p>
 <h4>Questions（疑問句）</h4><span class="line" lang="en">${filled(line.question)}</span><p>${bilingual(line.explain)}</p>
 <h4>Negative Sentences（否定句）· 如果沒有做呢？</h4><span class="line" lang="en">${filled(line.negative)}</span><p>把 not 放在 ${['did','does','is','is'][c]} 後面。${c<2?'後面用 Base Form（動詞原形）'+v+'。':'其餘部分保留。'}${c===1?'這裏的 not ... every week 表示「並非每星期都做」，仍可能有些日子會做。':''}</p></div>
 <div class="row"><button id="moreTime">下一幅圖 →</button><button id="switchTime">換故事比較</button></div>
 <h3>同樣講未來，will 和 going to 怎樣用？</h3>
 <p>已經有打算，可以用 be going to。表示承諾、臨時決定或預測，也常用 will。兩者有時都合適，要看說話的情境。</p>
 <div class="example">已安排好<span class="line" lang="en">${name} [is going to ${v}] ${obj} tomorrow.</span>作出承諾<span class="line" lang="en">“I [will ${v}] ${obj.replace('her ','my ')} tomorrow. I promise!”</span></div>
 <p>will 後用 Base Form（動詞原形），換 Subject（主語）也不用加 s。提問時把 Will 放到前面，否定用 will not，Contraction（縮寫）是 won’t。</p>
 <div class="example"><span class="line" lang="en">[Will] ${name} ${v} ${obj} tomorrow?</span><span class="line" lang="en">No, ${pron} [won’t].</span></div>
 <div class="row"><button id="quizTime" class="go">看圖挑戰 · 一至五星</button><button id="backEnd">返回</button></div></div>`);
 $('back').onclick=$('backEnd').onclick=()=>origin<0?menu():lesson(origin);
 $('playTime').onclick=$('quizTime').onclick=()=>timeSetup(r,c,origin);
 const swap=(a,b)=>{timeLesson(a,b,origin);document.querySelector('[data-time="'+b+'"]').focus({preventScroll:true});document.querySelector('.moments').scrollIntoView({block:'start'});};
 document.querySelectorAll('[data-scene]').forEach(el=>el.onclick=()=>swap(+el.dataset.scene,c));
 document.querySelectorAll('[data-time]').forEach(el=>el.onclick=()=>swap(r,+el.dataset.time));
 $('moreTime').onclick=()=>swap(r,(c+1)%4);
 $('switchTime').onclick=()=>swap((r+1)%6,c);
}
let timeLevel=1;
const timeModes=['看圖認時間 · 二選一','時間線索 · 四選一','變換時間詞 · 認清時態','句式偵探 · 問句和否定句','雙圖挑戰 · 比較兩個時間'];
function timeSetup(r,c,origin){
 render('<div class="row"><button id="leave">← 時式小劇場</button></div><section class="panel"><h2>看圖挑戰 · 選擇難度</h2>'+timeModes.map((m,j)=>'<div class="row"><button data-rank="'+(j+1)+'">'+ '★'.repeat(j+1)+'　'+m+'</button></div>').join('')+'<p>每輪 20 題。選答案後，先看時間線索和解釋，再試下一題。</p></section>');
 $('leave').onclick=()=>timeLesson(r,c,origin);
 document.querySelectorAll('[data-rank]').forEach(b=>b.onclick=()=>{timeLevel=+b.dataset.rank;timeQuiz(r,c,origin);});
}
function timePart(k,d){
 const r=Math.floor(k/4),c=k%4;
 const [,name,pron,v,past,habit,ing,obj]=timelineSets[r];
 const cues=mix([
 ['yesterday','last Sunday','two days ago','last weekend','last Tuesday'],
 ['every week','on Saturdays','every Sunday','once a week','every Friday'],
 ['right now','at the moment','at this very moment','now'],
 ['tomorrow','next Sunday','next week','in two days','next Saturday']
 ][c].slice(0,d<3?2:5));
 const id='time-cue-'+k;
 let cue=cues[0];
 try{cue=cues.find(x=>x!==localStorage.getItem(id));localStorage.setItem(id,cue);}catch{}
 const forms=[past,habit,'is '+ing,'is going to '+v];
 const negative=d===4&&Math.random()<0.5;
 const question=d===4&&!negative;
 const aux=['Did','Does','Is','Is'],acts=[v,v,ing,'going to '+v];
 const neg=['did not '+v,'does not '+v,'is not '+ing,'is not going to '+v];
 const answers=negative?neg:question?acts.map((x,j)=>aux[j]+' / '+x):forms;
 const lead=c===1?'平常的習慣，':'';
 const text=question?'_ '+name+' _ '+obj+' '+cue+'?':name+' _ '+obj+' '+cue+'.';
 const final=question?'['+aux[c]+'] '+name+' ['+acts[c]+'] '+obj+' '+cue+'?':name+' ['+answers[c]+'] '+obj+' '+cue+'.';
 const why=cue+' '+['表示事情已過去，要用一般過去式。','表示重複的習慣，要用一般現在式。','表示此刻正在進行，用現在進行式。','表示還未發生。圖中是已想好的計劃，用 be going to。'][c]+(negative?'把 not 放在 '+['did','does','is','is'][c]+' 後面，'+(c<2?'動詞用原形 '+v+'。':'保留後面的動詞結構。'):question?timeTexts(r)[c].explain:[v+' 的過去式是 '+past+'。',name+' 是第三人稱單數，用 '+habit+'。',name+' 配 is，再接 '+ing+'。','to 後保留原形 '+v+'。'][c]);
 return {r,c,text,final,why,answers,answer:answers[c],hint:(negative?'改寫圖意 · 用否定句。':question?'依次選兩個空格。':'')+(c===3?'用 going to 表達計劃':d===1?timeTitles[c]:c===2?'正描述眼前動作':lead.slice(0,-1))};
}
function timeQuiz(r,c,origin,repeat){
 const d=timeLevel;
 const deck=repeat||mix(Array.from({length:24},(_,k)=>k)).slice(0,20).map(k=>{
  const second=(k+mix([5,6,7,9,10,11,13,14,15])[0])%24;
  return (d===5?[k,second]:[k]).map(x=>timePart(x,d));
 });
 let n=0,miss=[];
 const review=p=>'<div class="example"><span class="line" lang="en">'+filled(p.final)+'</span><p>'+bilingual(p.why)+'</p></div>';
 function show(){
  const parts=deck[n],a=parts[0],b=parts[1];
  const wrong=p=>mix(p.answers.filter(x=>x!==p.answer))[0];
  const answer=parts.map(p=>p.answer).join(' / ');
  const x=wrong(a),y=b&&wrong(b);
  const options=b?[answer,x+' / '+b.answer,a.answer+' / '+y,x+' / '+y]:d===1?[answer,x]:a.answers;
  render(`<div class="row"><button id="leave">← 轉難度</button>${d} 星 · 第 ${n+1} / ${deck.length} 題</div><section class="panel"><h2>${timeModes[d-1]}</h2><progress max="${deck.length}" value="${n}"></progress>
  <div class="${b?'twinsTime':''}">${parts.map((p,j)=>'<div class="quizScene">'+timePic(p.r,p.c,timelineSets[p.r][0]+' · '+timeTitles[p.c])+'<div>'+(b?['① ','② '][j]:'')+p.hint+'<span class="line" lang="en">'+p.text.replaceAll('_','_____')+'</span></div></div>').join('')}</div>
  <div class="row" id="timeOptions"></div><div id="reply" role="status"></div><button id="advance" class="go" hidden>${n===deck.length-1?'看成績':'下一題 →'}</button></section>`);
  $('leave').onclick=()=>timeSetup(r,c,origin);
  for(const opt of mix(options)){
   const btn=document.createElement('button');btn.textContent=opt;
   btn.onclick=()=>{
    const correct=opt===answer;
    if(!correct)miss.push(parts);else chime(n===deck.length-1);
    for(const el of $('timeOptions').children){el.disabled=true;if(el.textContent===answer)el.className='on';}
    $('reply').className=correct?'':'wrong';
    $('reply').innerHTML=(correct?'✓ 答啱喇！':'你揀了 '+opt+'。正確答案是 '+answer+'。')+parts.map(review).join('');
    $('advance').hidden=false;document.querySelector('progress').value=n+1;
    $('reply').scrollIntoView({block:'nearest'});
   };
   $('timeOptions').append(btn);
  }
  $('advance').onclick=()=>{
   if(++n<deck.length){show();return;}
   render('<section class="panel"><h2>答啱 '+(deck.length-miss.length)+' / '+deck.length+' 題</h2><div class="row">'+(miss.length?'<button id="retry">重練錯題</button>':'')+'<button class="go" id="again">新一輪</button><button id="leave">選難度</button><button id="homeTime">返回教學</button></div>'+miss.flat().map(review).join('')+'</section>');
   if(miss.length)$('retry').onclick=()=>timeQuiz(r,c,origin,mix(miss));
   $('again').onclick=()=>timeQuiz(r,c,origin);
   $('leave').onclick=()=>timeSetup(r,c,origin);
   $('homeTime').onclick=()=>timeLesson(r,c,origin);
  };
 }
 show();
}

function deeper(i){
 const [rule,l,a,b,why,m,x,y,reason,ask,answer,explain]=sceneNotes[i];
 const pair=(label,first,second,note)=>`<section class="example"><h3>${label}</h3><span class="line" lang="en">${filled(first)}</span><span class="line" lang="en">${filled(second)}</span><p>${note}</p></section>`;
 return `<section class="deep">${i<24?'<h3>怎樣判斷？</h3><p>'+rule+'</p>':''}
 ${pair('場景一 · '+l,a,b,why)}${pair('場景二 · '+m,x,y,reason)}
 <div class="coach"><h3>容易混淆的地方</h3><p>${tips[i]}</p></div>
 <h3>輪到你開口說</h3><p>${ask}</p><details><summary>想好後，看看示範答案</summary><span lang="en" class="line">${filled(answer)}</span><p>${explain}</p></details></section>`;
}

function menu(){
 render(`<header class="shelfhead"><span class="tilepic" style="--x:50%;--y:50%"></span><div><h1>英語文法</h1><p>Grammar Club · 跟小狗偵探找線索，學會自己造句！</p></div></header>
 <div class="row"><button id="one" class="${level===0?'on':''}">小一 P1</button><button id="two" class="${level===1?'on':''}">小二 P2</button><button id="three" class="${level===2?'on':''}">小三 P3</button><button id="four" class="${level===3?'on':''}">小四 P4</button><button id="five" class="${level===4?'on':''}">小五 P5</button><button id="six" class="${level===5?'on':''}">小六 P6</button><b>⭐ ${ids().reduce((n,i)=>n+(stars[i]||0),0)} / 24</b></div>
 <button class="timeDoor" id="timeline">${timePic(0,2,'澆花')}<span><strong>Tense Theatre<br>時式小劇場 →</strong>昨天、平時、此刻、明天<br>六個故事 · 24 幅圖 · 五星挑戰</span></button>
 <button id="jump">直接去練習場 ↓</button><h2 class="group">第一站　學文法 · 例句和砌句遊戲</h2>
 <div id="tiles">${ids().map(i=>`<button data-id="${i}"><span class="crop">${picture(i)}</span><small>第 ${i%8+1} 課　${badge(i)}</small><b lang="en">${grammarTopics[i][0]}</b><small class="meaning">（${grammarTopics[i][1]}）</small><small class="sample" lang="en">${grammarTopics[i][2]}</small></button>`).join('')}</div>
 <h2 class="group">第二站　練習場</h2><section class="panel"><label>想練習邊課？ <select id="topic" style="max-width:100%;font:inherit;padding:8px;border-radius:12px"><option value="-1">全年級混合挑戰</option>${ids().map(i=>'<option value="'+i+'">'+topicName(i)+' · '+grammarTopics[i][2]+'</option>').join('')}</select></label>
 ${picker()}<div class="row"><button id="train" class="go">開始練習 →</button></div><p>單課每輪 12 題，混合挑戰每課抽 2 題。單課首次答對 1、8、12 題可分別獲得 1、2、3 粒獎勵星。</p><small>${saved?'最佳星數保存在這個瀏覽器。':'目前只能暫存本次進度。'}</small></section>`);
 bindPicker();
 $('timeline').onclick=()=>timeLesson();
 $('jump').onclick=()=>$('topic').scrollIntoView({block:'center'});
 ['four','five','six'].forEach((w,j)=>$(w).onclick=()=>{level=j+3;menu();});
 $('three').onclick=()=>{level=2;menu();};
 $('one').onclick=()=>{level=0;menu();};$('two').onclick=()=>{level=1;menu();};
 document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>lesson(+b.dataset.id));
 $('train').onclick=()=>practice(+$('topic').value);
}
const filled=s=>s.replace(/\[(.*?)\]/g,'<mark>$1</mark>');
const header='<div class="row"><button id="back">← 課程目錄</button><b>小';
function guideView(i){
 const [situation,term,model,why,prompt]=guides[i];
 const vowels=[['A a','apple','蘋果'],['E e','egg','雞蛋'],['I i','insect','昆蟲'],['O o','orange','橙'],['U u','umbrella','雨傘']];
 return `<section class="guide"><h3>甚麼時候用？</h3><p>${situation}</p><div class="coach">
 <h3>${i===0?'Vowel Letters（元音字母）':'先弄懂這些字'}</h3>
 ${i===0?'<strong>A、E、I、O、U</strong><div class="vowels">'+vowels.map(([letter,word,cn])=>'<div><b>'+letter+'</b><br><span lang="en"><mark>an</mark> '+word+'</span><br>'+cn+'</div>').join('')+'</div>':''}
 <p>${term}</p>${i===0?'<p>先讀出下一個字，聽第一個音。像 apple 就用 <b>an</b>，像 ball 就用 <b>a</b>。字母是寫出來的，聲音是讀出來的。比較 <b>an umbrella</b> 和 <b>a unicorn</b>，兩字都以 U 開頭，但 unicorn 的開頭聽起來像 yes 的 y。</p>':''}</div>
 <h3>跟着想一想</h3><div class="example"><span class="line" lang="en">${filled(model)}</span><p>${why}</p></div>
 <div class="checkpoint"><h3>換個情況，你會怎樣選？</h3><p>${prompt}</p><div class="row" id="mini"></div><p role="status" id="miniNote"></p></div>
 <h3>記住這個用法</h3><p>${lessons[i][2]}</p></section>`;
}
function guideBind(i){
 const [,,,,prompt,answer,other,why]=guides[i];
 for(const opt of mix([answer,other])){
  const b=document.createElement('button');b.textContent=opt;b.lang='en';
  b.onclick=()=>{
   const good=opt===answer;
   $('miniNote').textContent=(good?'✓ 答對了！':'再試一次。')+why;
   b.disabled=true;
   if(good){
    $('mini').previousElementSibling.textContent=prompt.replace('___',answer);
    b.className='on';chime(false);
    for(const btn of $('mini').children)btn.disabled=true;
   }
  };
  $('mini').append(b);
 }
}

function lesson(i){
 const [,,,a,az,b,bz]=lessons[i];
 const [title,name,sample]=grammarTopics[i];
 render(header+'一二三四五六'[level]+' · 第 '+(i%8+1)+' 課</b></div>'+
 `<section class="panel">${picture(i,'lessonpic')}<h2 class="topicTitle"><span lang="en">${title}</span><small>（${name}）</small></h2><p class="sample" lang="en">${sample}</p><div class="quick"><button id="toDrill">直接去課後練習 ↓</button><button id="seeTime">看圖學時式 →</button></div><div class="clear"></div>
 ${guideView(i)}
 <div class="example"><span class="line" lang="en">${filled(a)}</span>${az}</div>
 <div class="example"><span class="line" lang="en">${filled(b)}</span>${bz}</div>
 ${deeper(i)}<h3>小試身手 · 依次點選，砌出這一句</h3><p lang="en">${filled(a.split(' — ')[0])}</p><div id="slots" class="line" lang="en"></div>
 <div class="row" id="choices"></div><div id="reply" role="status"></div>
 <div class="row"><button id="again">重新砌句</button></div>${picker()}<div class="row"><button class="go" id="try">課後練習 →</button></div></section>`);
 guideBind(i);$('toDrill').onclick=()=>$('difficulty').scrollIntoView({block:'center'});
 $('seeTime').onclick=()=>timeLesson(i%6,({8:1,10:2,15:0,20:0,21:3,23:2})[i]??0,i);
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
 if(!banks.has(id)){
  const rows=i<24?makeRows(i,difficulty):upperRows(i,difficulty);
  for(const row of rows)row.why=bilingual(row.why);
  banks.set(id,rows);
 }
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
  const q=pool[index];
  render(header+'一二三四五六'[level]+' · '+(repeat?'錯題重溫':mixed?'混合挑戰':topicName(q.i))+' · '+difficulty+' 星</b></div>'+
   `<section class="panel"><h2>第 ${index+1} / ${pool.length} 題　·　${q.parts.length===1?"揀出正確答案":"依次填入兩個空格"}</h2><progress max="${pool.length}" value="${index}"></progress>
   <div id="questions">${lines(q,false)}</div><div id="choices" class="row" lang="en"></div>
   <div id="reply" role="status"></div><details ${difficulty===1?'open':''}><summary>💡 重溫文法提示</summary>${[...new Set(q.parts.map(p=>p.i))].map(id=>'<p><strong>'+topicName(id)+'</strong><br>'+lessons[id][2]+'</p>'+(difficulty>=3?'<p>'+tips[id]+'</p>':'')).join('')}</details>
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
if(location.hash==='#time')timeLesson();else menu();
})();

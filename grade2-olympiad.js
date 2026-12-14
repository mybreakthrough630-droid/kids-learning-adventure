"use strict";
(() => {
  const {topics,make}=window.Grade2Math;
  const $=id=>document.getElementById(id);
  const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  let topic='patterns',level=1,current=null,round=0,answered=false,assisted=false,sound=true,audio=null,previous='';
  const island=window.Island;
  if(island && topics.some(t=>t.id===island.state.last)){
    topic=island.state.last;
    level=island.state.level;
  }
  let scores={};try{scores=JSON.parse(localStorage.getItem('grade2-math-score')||'{}')||{};}catch(e){}
  const icons={
    spark:'M12 3 15 9 22 10 17 15 18 22 12 19 6 22 7 15 2 10 9 9Z',
    bolt:'M14 2 4 14h7l-1 9 11-14h-8Z',key:'M10 14a6 6 0 1 1 4-4l8 8-3 3-2-2 1-1-2-2-1 1Z',
    gem:'M3 8 7 3h10l4 5-9 14Zm0 0h18M7 3l2 5 3 14 3-14 2-5',bars:'M3 5h18v5H3Zm0 9h12v5H3Z',
    cake:'M3 12h18v9H3Zm2-4h14v4M7 8V5m5 3V3m5 5V5M3 16q3 4 6 0 3 4 6 0 3 4 6 0',flag:'M5 22V3h15l-3 5 3 5H5',
    gift:'M3 9h18v5H3Zm2 5v8h14v-8M12 9v13M12 9C1 9 6-1 12 9Zm0 0c11 0 6-10 0 0',
    rabbit:'M8 11C0-1 7-3 11 9c1-15 10-12 4 2 10 6 4 13-3 12C2 23 0 14 8 11Z',
    grid:'M3 3h18v18H3Zm6 0v18m6-18v18M3 9h18M3 15h18',
    route:'M5 18 12 6l7 12M3 18h4M10 6h4M17 18h4M5 18h14',clock:'M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0Zm-10-7v7l5 3'
  };
  const icon=k=>`<svg viewBox="0 0 24 26" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[k]}"/></svg>`;
  const text=(x,y,t,size=19,fill='#34576a',extra='')=>`<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-family="Segoe UI,Microsoft JhengHei,sans-serif" text-anchor="middle" ${extra}>${esc(t)}</text>`;
  const box=(x,y,w,h,fill='#edf6f5',stroke='#c7dfdc')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="${fill}" stroke="${stroke}" stroke-width="1.5"/>`;
  let svgCount=0;
  function diagram(w,h,body,label){const id=`art${svgCount++}`;return `<svg class="diagram" viewBox="0 0 ${w} ${h}" role="img" aria-labelledby="${id}"><title id="${id}">${esc(label)}</title><defs><filter id="${id}s"><feDropShadow dx="0" dy="3" stdDeviation="2" flood-color="#2f5365" flood-opacity=".1"/></filter></defs>${body}</svg>`;}
  // Original vector picture cards; all mathematical labels remain real text.
  function fruit(x,y,type,scale=1){return `<g transform="translate(${x} ${y}) scale(${scale})">${type===0?'<circle cx="0" cy="5" r="19" fill="#f6b15a" stroke="#cd8735" stroke-width="1.6"/><path d="M0-12q0-13 17-13Q16-12 0-12" fill="#78ae86"/><path d="M-10-4q4-5 9-4" fill="none" stroke="#ffe1ad" stroke-width="3" stroke-linecap="round"/>':'<path d="M0-9c-26-19-29 22-11 31 6 4 9 0 11 0s5 4 11 0C29 13 26-28 0-9" fill="#e98982" stroke="#bc6864" stroke-width="1.6"/><path d="M0-8v-13" stroke="#80623e" stroke-width="3"/><path d="M3-16q4-13 17-8Q17-11 3-16" fill="#76ac80"/><path d="M-11-2q-5 4-4 10" stroke="#ffd1c9" fill="none" stroke-width="3" stroke-linecap="round"/>'}</g>`;}
  function animal(x,y,type){return `<g transform="translate(${x} ${y})">${type==='rabbit'?'<ellipse cx="-8" cy="-31" rx="7" ry="23" fill="#f2e3da" stroke="#beada6"/><ellipse cx="8" cy="-31" rx="7" ry="23" fill="#f2e3da" stroke="#beada6"/><path d="M-8-46v25m16-25v25" stroke="#e7b0b5" stroke-width="5" stroke-linecap="round"/><ellipse cy="4" rx="30" ry="27" fill="#fbf3ee" stroke="#beada6"/><circle cx="-9" cy="-1" r="2.4" fill="#405061"/><circle cx="9" cy="-1" r="2.4" fill="#405061"/><path d="m-3 7 3 3 3-3" fill="#ce8d94"/><ellipse cx="-15" cy="28" rx="12" ry="5" fill="#e7d4ca"/><ellipse cx="15" cy="28" rx="12" ry="5" fill="#e7d4ca"/>':'<path d="M-11-24q-4-18 5-13 8-17 11 1 12-5 9 12" fill="#db8575"/><ellipse cy="3" rx="29" ry="30" fill="#fff0bd" stroke="#d1b766"/><path d="m25-8 16 8-16 7" fill="#e0a25b"/><circle cx="13" cy="-9" r="2.8" fill="#405061"/><path d="M-15-2q21 17 17 24" fill="#ebd28f" stroke="#cfb36e"/><path d="M-10 32v10m20-10v10m-25 0h10m10 0h10" stroke="#c29654" stroke-width="3" stroke-linecap="round"/>'}</g>`;}
  function clockFace(hour,minute){const point=(deg,r)=>[110+Math.sin(deg*Math.PI/180)*r,110-Math.cos(deg*Math.PI/180)*r];let body='<circle cx="110" cy="110" r="98" fill="#eef6f4"/><circle cx="110" cy="110" r="88" fill="#fffefa" stroke="#80aeab" stroke-width="4"/>';
    for(let i=1;i<=12;i++){let [x,y]=point(i*30,69);body+=text(x,y+6,i,17);}
    for(let i=0;i<60;i++){let [x,y]=point(i*6,80),[x2,y2]=point(i*6,i%5===0?74:78);body+=`<path d="M${x} ${y} ${x2} ${y2}" stroke="#9db7ba" stroke-width="${i%5===0?2:1}"/>`;}
    let [hx,hy]=point((hour%12)*30+minute*.5,43),[mx,my]=point(minute*6,62);body+=`<path d="M110 110 ${hx} ${hy}" stroke="#355f70" stroke-width="7" stroke-linecap="round"/><path d="M110 110 ${mx} ${my}" stroke="#de9b57" stroke-width="4" stroke-linecap="round"/><circle cx="110" cy="110" r="6" fill="#355f70"/>`;
    return body;
  }
  function renderArt(a){
    if(a.type==='sequence')return a.values.map(n=>`<span class="token ${n==='?'?'unknown':''}">${esc(n)}</span>`).join(`<span aria-hidden="true" style="color:#9db1b5">${a.operation||'·'}</span>`);
    if(a.type==='equation')return diagram(600,150,box(12,20,576,108,'#fdf7e8','#ead8aa')+text(300,85,a.text,a.text.length>20?24:33,'#816338','font-weight="700"'),'算式：'+a.text);
    if(a.type==='grid'){let size=Math.min(56,250/a.rows),w=a.cols*size,h=a.rows*size,body=`<rect x="30" y="22" width="${w}" height="${h}" rx="0" fill="#edf6f3"/>`;for(let i=0;i<=a.cols;i++)body+=`<path d="M${30+i*size} 22v${h}" stroke="#588d91" stroke-width="3"/>`;for(let i=0;i<=a.rows;i++)body+=`<path d="M30 ${22+i*size}h${w}" stroke="#588d91" stroke-width="3"/>`;if(a.sticks){for(let x=0;x<=a.cols;x++)for(let y=0;y<=a.rows;y++)body+=`<circle cx="${30+x*size}" cy="${22+y*size}" r="3.5" fill="#cf9b51"/>`;body+=text((w+60)/2,h+52,'兩個相鄰圓點之間是一根小棒',12);}return diagram(w+60,h+(a.sticks?68:44),body,`${a.rows} 行 ${a.cols} 列的完整方格${a.sticks?'；相鄰圓點間一根小棒':''}`);}
    if(a.type==='algebra'){let body='',rows=[...a.rows,[...a.target,'?']];rows.forEach(([o,b,value],i)=>{let y=i*78;body+=box(8,y+5,524,67,i===rows.length-1?'#fff7e8':'#f4f9f7');const terms=[...Array(o).fill(0),...Array(b).fill(1)];terms.forEach((kind,j)=>{let x=48+j*67;body+=fruit(x,y+34,kind,.75);if(j<terms.length-1)body+=text(x+34,y+43,'+',21);});body+=text(390,y+45,'=',26)+text(470,y+45,value,28,'#9a7437','font-weight="700"');});return diagram(540,rows.length*78,body,rows.map(([o,b,v])=>`${[...Array(o).fill('橙'),...Array(b).fill('蘋果')].join('加')}等於${v}`).join('；'));}
    if(a.type==='bars'){let equal=a.transfer!==null,w=equal?300:360;let body=text(280,25,a.total===null?'比較兩人的貼紙':`合共 ${a.total} 張`,17)+text(48,74,a.labels[0],16)+text(48,128,a.labels[1],16)+box(95,48,w,34,'#c4e3dd','#78aaa0')+box(95,102,equal?w:260,34,'#f6ddb0','#d6b16f')+text(235,72,'？張',16)+text(225,126,a.small===null?'？張':`${a.small} 張`,16);if(equal){body+=text(280,165,`哥哥給妹妹 ${a.transfer} 張後，兩人一樣多`,15);}else{body+=`<path d="M355 143v8h100v-8" fill="none" stroke="#c08c44"/>`+text(405,174,`多 ${a.difference} 張`,14);}return diagram(560,195,body,equal?`轉移後的等長線段；合共 ${a.total} 張，哥哥給妹妹 ${a.transfer} 張`:`哥哥比妹妹多 ${a.difference} 張的線段圖`);}
    if(a.type==='age'){let body=box(10,12,225,142,'#fff7e8','#e5d4ab')+text(122,40,'現在的線索',16);a.facts.forEach(([label,value],i)=>{body+=text(122,77+i*34,`${label}：${value}`,17);});body+=box(350,12,200,142)+text(450,49,`${a.years} 年後`,18)+text(450,94,`年齡 ＋ ${a.years} 歲`,19);body+='<path d="M257 83h68m-12-11 12 11-12 11" fill="none" stroke="#82aaa8" stroke-width="3"/>';return diagram(560,175,body,`年齡線索：${a.facts.flat().join('，')}；過 ${a.years} 年`);}
    if(a.type==='queue'){let body=text(60,25,'隊首',16)+text(500,25,'隊尾',16)+'<path d="M105 19h350m-9-7 9 7-9 7" fill="none" stroke="#7c9ca6" stroke-width="2"/>';const w=520/a.facts.length;a.facts.forEach(([label,value],i)=>{body+=box(20+i*w,50,w-12,94)+text(14+(i+.5)*w,80,label,15)+text(14+(i+.5)*w,119,value,16);});return diagram(560,168,body,`排隊資料：${a.facts.flat().join('，')}`);}
    if(a.type==='sharing'){let cols=Math.min(4,a.groups),width=Math.max(350,cols*96+20),rows=Math.ceil(a.groups/4),body=text(width/2,24,a.mode==='people'?`共有 ${a.total} 粒${a.reserve?`，先留起 ${a.reserve} 粒`:''}`:`已裝滿 ${a.groups} 盒，另剩 ${a.left} 粒`,17);for(let i=0;i<a.groups;i++){let x=14+(i%4)*96,y=50+Math.floor(i/4)*105;body+=box(x,y,82,90,'#fff8e8','#dfc38f');if(a.mode==='people')body+=`<circle cx="${x+41}" cy="${y+20}" r="8" fill="#85b8af"/><path d="M${x+26} ${y+43}q0-18 15-18t15 18" fill="#bddcd4"/>`;body+=text(x+41,y+(a.mode==='people'?62:40),a.each===null?'? 粒':`${a.each} 粒`,20,'#996e30')+text(x+41,y+80,a.mode==='people'?`第 ${i+1} 人`:`第 ${i+1} 盒`,12);}return diagram(width,rows*105+60,body,a.mode==='people'?`把 ${a.total} 粒糖${a.reserve?`先留起 ${a.reserve} 粒再`:''}平均分給 ${a.groups} 人，每人數量未知`:`${a.groups} 盒，每盒 ${a.each} 粒，另剩 ${a.left} 粒`);}
    if(a.type==='packing'){let body=box(15,25,155,118)+text(92,60,'糖果總數',16)+text(92,110,`${a.total} 粒`,28)+box(204,25,155,118,'#fff8e8','#dfc38f')+text(281,60,'每盒容量',16)+text(281,110,`${a.capacity} 粒`,28)+box(393,25,155,118)+text(470,60,a.all?'全部裝好':'可裝滿',16)+text(470,110,'？盒',28);return diagram(565,170,body,`${a.total} 粒糖，每盒最多 ${a.capacity} 粒，${a.all?'全部裝好的最少':'裝滿的'}盒數未知`);}
    if(a.type==='animals'){let body=animal(145,77,'chicken')+animal(390,77,'rabbit');body+=text(145,140,a.counts?`${a.counts[0]} 隻雞`:'雞',20)+text(390,140,a.counts?`${a.counts[1]===null?'?':a.counts[1]} 隻兔`:'兔',20)+text(145,166,'每隻 2 隻腳',15)+text(390,166,'每隻 4 隻腳',15);if(a.heads)body+=text(270,203,`共 ${a.heads} 隻 · ${a.legs} 隻腳`,20);if(a.extra)body+=text(270,203,`兔比雞多 ${a.extra} 隻`,20);return diagram(540,225,body,`雞每隻兩隻腳，兔每隻四隻腳${a.extra?`；兔比雞多 ${a.extra} 隻`:''}`);}
    if(a.type==='coins'){let body='<circle cx="160" cy="82" r="48" fill="#dce4de" stroke="#9eafa6" stroke-width="4"/><circle cx="380" cy="82" r="48" fill="#ead59c" stroke="#b9a267" stroke-width="4"/>'+text(160,94,'$2',35,'#6a7b70','font-weight="800"')+text(380,94,'$5',35,'#8b763d','font-weight="800"')+text(270,175,`共 ${a.count} 枚 · 總值 $${a.total}`,22);return diagram(540,205,body,'2 元與 5 元硬幣，圖為簡化示意');}
    if(a.type==='routes'){let body='';for(let i=0;i<a.a;i++){let y=30+i*35;body+=`<path d="M70 104 Q160 ${y-55} 270 104" fill="none" stroke="${['#92bcb5','#e9bd7c','#aaa4c8','#c98e8c'][i]}" stroke-width="3"/>`;}for(let i=0;i<a.b;i++){let y=30+i*35;body+=`<path d="M270 104 Q380 ${y-55} 490 104" fill="none" stroke="${['#92bcb5','#e9bd7c','#aaa4c8','#c98e8c'][i]}" stroke-width="3"/>`;}[70,270,490].forEach((x,i)=>{body+=`<circle cx="${x}" cy="104" r="25" fill="#fff" stroke="#b6d2ce" stroke-width="2"/>`+text(x,111,['家','公園','學校'][i],15);});body+=text(165,157,`${a.a} 條路`,19)+text(385,157,`${a.b} 條路`,19);return diagram(560,185,body,'家、公園與學校之間的路線示意');}
    if(a.type==='time'){const startHour=Math.floor(a.start/60),startMinute=a.start%60;let body=`<g transform="translate(12 32) scale(.8)">${clockFace(startHour,startMinute)}</g>`+text(100,25,'開始',16)+text(100,235,`${startHour} 時 ${startMinute} 分`,18);if(a.end!==null){const endHour=Math.floor(a.end/60),endMinute=a.end%60;body+=`<g transform="translate(327 32) scale(.8)">${clockFace(endHour,endMinute)}</g>`+text(415,25,'結束',16)+text(415,235,`${endHour} 時 ${endMinute} 分`,18)+text(258,113,'經過',17)+text(258,144,'？分鐘',19);}else{body+=box(325,60,180,135,'#fff7e8','#dfc38f')+text(415,103,`再過 ${a.duration} 分鐘`,18)+text(415,155,'？時？分',24);}body+='<path d="M215 175h80m-8-7 8 7-8 7" fill="none" stroke="#82aaa8" stroke-width="2"/>';return diagram(530,252,body,`開始 ${startHour} 時 ${startMinute} 分；${a.end!==null?`結束 ${Math.floor(a.end/60)} 時 ${a.end%60} 分`:`再過 ${a.duration} 分鐘`}`);}
    if(a.type==='shop'){let body=box(40,24,200,133,'#eef5fa','#bfd0dc')+box(300,24,200,133,'#fff7e8','#dfc38f');body+='<rect x="110" y="43" width="56" height="62" rx="5" fill="#94b9ca"/><path d="M119 44v60m9-45h25m-25 13h25" stroke="#eff9ff" stroke-width="2"/><path d="m391 54 9-9 22 49-10 6z" fill="#e4b56d" stroke="#c39554"/>'+text(140,134,`簿 $${a.price}`,21)+text(400,134,`筆 $${a.second}`,21);return diagram(540,183,body,'文具價格牌');}
    if(a.type==='cards'){let n=a.items.length,w=170*n;return diagram(w,150,a.items.map(([label,value],i)=>box(i*170+8,12,154,124,i%2?'#fff7e8':'#eff7f5')+text(i*170+85,48,label,15)+text(i*170+85,103,value,35,'#3a6f79','font-weight="800"')).join(''),'題目資料卡');}
    return '';
  }
  function format(value){if(current.format==='time')return `${Math.floor(value/60)} 時 ${value%60} 分`;return String(value);}
  function menus(){
    $('topics').innerHTML=topics.map((t,i)=>`<button type="button" class="topic ${topic===t.id?'active':''}" data-topic="${t.id}" aria-pressed="${topic===t.id}">${island?island.portrait(i):icon(t.icon)}<span>${t.title}</span><small>${island?.earned(t.id)?"★":String(i+1).padStart(2,'0')}</small></button>`).join('');
    $('levels').innerHTML=Array.from({length:5},(_,i)=>`<button type="button" class="level ${level===i+1?'active':''}" data-level="${i+1}" aria-pressed="${level===i+1}" aria-label="${i+1} 星">${'★'.repeat(i+1)}</button>`).join('');
  }
  function render(){
    let next;for(let i=0;i<20;i++){next=make(topic,level);if(JSON.stringify(next.art)+next.question!==previous)break;}
    current=next;previous=JSON.stringify(next.art)+next.question;round++;answered=false;assisted=false;
    const info=topics.find(t=>t.id===topic);menus();$('chapter').textContent=`MISSION ${String(topics.indexOf(info)+1).padStart(2,'0')} / 12`;$('topicTitle').textContent=info.title;$('topicDescription').textContent=info.description;
    $('round').textContent=`第 ${round} 次探險`;$('levelName').textContent=['','一星 · 起步','二星 · 練習','三星 · 應用','四星 · 進階','五星 · 挑戰'][level];
    $('question').textContent=current.question;$('art').innerHTML=renderArt(current.art);
    $('diagramNote').textContent=current.art.type==='bars'?'線段表示數量關係，長度非按比例。':current.art.type==='animals'?'動物圖代表種類；動物的數量請看題目及標示。':current.art.type==='algebra'?'圖案之間的加號表示相加；同一水果的數值在同一題內不變。':'觀察圖中資料，再回到問題想一想。';
    $('answers').innerHTML=current.options.map((v,i)=>`<button type="button" class="answer ${current.format==='time'?'time':''}" data-value="${v}" aria-label="選項 ${'甲乙丙丁'[i]}：${format(v)}${current.unit}">${format(v)}${current.unit?`<small>${esc(current.unit)}</small>`:''}</button>`).join('');
    $('feedback').className='feedback';$('feedback').textContent='看清題目，慢慢想。';$('solution').hidden=true;$('steps').replaceChildren();updateScore();
    $('bonus').hidden=true;
    $('hint').disabled=false;
    island?.decorate(current,topics);
  }
  function updateScore(){$('score').textContent=`本項 ${level} 星 · 已獨立答對 ${Number(scores[`${topic}-${level}`])||0} 題`;}
  function explain(){assisted=true;$('steps').innerHTML=current.steps.map(s=>`<li>${esc(s)}</li>`).join('');$('checkNote').textContent=`回到題目檢查：答案是 ${format(current.answer)}${current.unit}。你能說出第一步為甚麼這樣做嗎？`;$('solution').hidden=false;}
  function tone(perfect,stamp){if(!sound)return;try{audio=audio||new(window.AudioContext||window.webkitAudioContext)();audio.resume().then(()=>{(stamp?[523,659,784,1047,1319,1568]:[523,659,perfect?784:587]).forEach((f,i)=>{const osc=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+i*.12;osc.frequency.value=f;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.3);osc.connect(g);g.connect(audio.destination);osc.start(t);osc.stop(t+.32);osc.onended=()=>{osc.disconnect();g.disconnect();};});}).catch(()=>{});}catch(e){}}
  function check(button){
    if(answered||button.disabled)return;
    const ok=Number(button.dataset.value)===current.answer;
    if(!ok){
      assisted=true;
      button.disabled=true;
      button.classList.add('wrong');
      $('feedback').className='feedback try';
      $('feedback').textContent='再試一次！'+current.hint;
      $('feedback').scrollIntoView?.({block:'nearest'});
      tone(false);
      return;
    }
    answered=true;
    $('hint').disabled=true;
    $('answers').querySelectorAll('button').forEach(b=>b.disabled=true);
    button.classList.add('correct');
    if(!assisted){
      const k=topic+'-'+level;
      scores[k]=(Number(scores[k])||0)+1;
      try{localStorage.setItem('grade2-math-score',JSON.stringify(scores));}catch(e){}
    }
    $('feedback').className='feedback good';
    $('feedback').textContent=assisted?'答啱了！你肯再想一步，好叻！':'答啱了！試吓講出你的方法。';
    const stamp=island?.win(current,topics);
    if(stamp)menus();
    updateScore();tone(true,stamp);explain();
    $('bonus').scrollIntoView?.({block:'nearest'});
  }
  function go(id){
    topic=id;render();
    $('topics').querySelector?.('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'center'});
    document.querySelector?.('.workspace')?.scrollIntoView({block:'start'});
  }
  island?.mount(topics,go,render);
  $('topics').addEventListener('click',e=>{let b=e.target.closest('[data-topic]');if(b){go(b.dataset.topic);}});
  $('levels').addEventListener('click',e=>{let b=e.target.closest('[data-level]');if(b){level=Number(b.dataset.level);render();}});
  $('answers').addEventListener('click',e=>{let b=e.target.closest('[data-value]');if(b)check(b);});
  $('next').addEventListener('click',()=>go(topic));$('hint').addEventListener('click',()=>{assisted=true;$('feedback').className='feedback';$('feedback').textContent=`提示：${current.hint}`;});$('explain').addEventListener('click',()=>{explain();$('solution').scrollIntoView?.({block:'nearest'});});
  $('sound').addEventListener('click',()=>{sound=!sound;$('sound').textContent=`♫ 聲效${sound?'開':'關'}`;$('sound').setAttribute('aria-pressed',String(sound));});
  render();
})();

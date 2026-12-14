"use strict";
window.Island = (()=>{
  const guides=[
    ['海豚','跳浪密碼','數字浮標帶我返屋企，最後一個俾浪沖走咗！'],
    ['海獺','貝殼小舖','我想快啲執好貝殼，幫我搵條計數捷徑！'],
    ['小熊貓','寶箱密碼','寶箱只記低最後的數，你可以倒轉解鎖嗎？'],
    ['白兔','果汁實驗室','果汁機把價錢變成水果圖案了！'],
    ['浣熊','手作工房','我想整理手作材料，幫我分清邊份多。'],
    ['小熊','生日派對','生日相簿飛走咗幾頁，幫我填返歲數！'],
    ['企鵝','碼頭排排隊','開船喇！幫我點名，記住先認清隊頭。'],
    ['八爪魚','糖果速遞','糖果就要送上船，幫我分好佢哋！'],
    ['小雞','農場偵探','農場要開派對，幫我核對賓客名單！'],
    ['海龜','珊瑚拼圖','我在沙灘砌了方格城堡，你發現了甚麼？'],
    ['小貓','百變旅行團','出發前，幫我列齊所有選擇！'],
    ['小狗','海島一日遊','我負責今日行程，幫我核對行程表！']
  ];
  const $=id=>document.getElementById(id);
  const portrait=i=>`<span class="friend" aria-hidden="true" style="--x:${[0,32.4,65.5,100][i%4]}%;--y:${Math.floor(i/4)*50}%"></span>`;
  const times=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
  const btn=(value,label,cls='')=>`<button type="button" class="toy ${cls}" data-piece="${value}" aria-pressed="false">${label}</button>`;
  const count=(label,name,num=0)=>`<span class="counter">${label} ${btn(name+'-','−')}<b id="n${name}">${num}</b>${btn(name+'+','＋')}</span>`;
  const symbol=(kind,label)=>`<span class="object ${kind}">${label}</span>`;
  const storeKey='p2-island-v1';
  let state={stamps:{},mode:true};
  try{Object.assign(state,JSON.parse(localStorage.getItem(storeKey)||'{}'));}catch{}
  function save(){try{localStorage.setItem(storeKey,JSON.stringify(state));}catch{$('storageNote').hidden=false;}}
  const earned=id=>(state.stamps[id]||0)>=3;
  function album(topics){
    $('collection').innerHTML=topics.map((t,i)=>`<button data-go="${t.id}" class="${earned(t.id)?'got':''}">${portrait(i)}${guides[i][0]}<small>${earned(t.id)?'已集齊':(state.stamps[t.id]||0)+' / 3'}</small></button>`).join('');
    $('albumBtn').textContent='貼紙冊　'+topics.filter(t=>earned(t.id)).length+' / 12';
  }
  function mount(topics,go,redraw){
    $('story').onclick=()=>{state.mode=true;redraw();};
    $('original').onclick=()=>{state.mode=false;redraw();};
    $('albumBtn').onclick=()=>$('book').showModal();
    $('collection').onclick=e=>{const b=e.target.closest('[data-go]');if(b){$('book').close();go(b.dataset.go);}};
    $('forward').onclick=()=>go(topics[(topics.findIndex(t=>t.id===state.last)+1)%topics.length].id);
    const pad=$('scratch'),canvas=$('sketch'),ctx=canvas.getContext('2d');
    let paths=[],id=null;
    function draw(){
      ctx.clearRect(0,0,1000,390);
      ctx.lineWidth=6;ctx.lineCap=ctx.lineJoin='round';
      paths.forEach(path=>{ctx.strokeStyle=path.ink;ctx.beginPath();path.points.forEach(pt=>ctx.lineTo(...pt));ctx.stroke();});
    }
    const point=e=>{const b=canvas.getBoundingClientRect();return [(e.clientX-b.left)*1000/b.width,(e.clientY-b.top)*390/b.height];};
    canvas.onpointerdown=e=>{
      if(id!==null)return;
      canvas.setPointerCapture(id=e.pointerId);
      const [x,y]=point(e);
      paths.push({ink:$('ink').value,points:[[x,y],[x+.2,y]]});draw();
    };
    canvas.onpointermove=e=>{if(id===e.pointerId && paths.length){paths.at(-1).points.push(point(e));draw();}};
    canvas.onlostpointercapture=()=>id=null;
    $('undo').onclick=()=>{paths.pop();draw();};
    $('wipe').onclick=()=>{paths=[];draw();};
    $('pencil').onclick=()=>{pad.hidden=!pad.hidden;$('pencil').setAttribute('aria-expanded',String(!pad.hidden));if(!pad.hidden)pad.scrollIntoView({block:'nearest'});};
  }
  function decorate(q,topics){
    const i=topics.findIndex(t=>t.id===q.topic),g=guides[i],l=q.level,a=q.art;
    state.last=q.topic;state.level=l;save();album(topics);
    $('scratch').hidden=true;$('wipe').click();$('pencil').setAttribute('aria-expanded','false');
    $('story').setAttribute('aria-pressed',String(state.mode));
    $('original').setAttribute('aria-pressed',String(!state.mode));
    $('friend').innerHTML=portrait(i);
    $('friend').hidden=$('playground').hidden=!state.mode;
    $('stamps').textContent=earned(q.topic)?'已收集'+g[0]:'貝殼 '+(state.stamps[q.topic]||0)+' / 3';
    $('round').textContent=state.mode?g[0]+'的'+g[1]:$('round').textContent;
    $('topicDescription').textContent=state.mode?(i===8&&l===5?'農場籌到一袋硬幣，幫我清點！':i===11&&l>2?'我要買文具，幫我對一對收據！':g[2]):topics[i].description;
    $('playground').replaceChildren();
    $('art').hidden=false;
    if(!state.mode)return;
    const storyText={
      sumdiff:l===5?'浣熊要串三條手鏈。':'浣熊幫兄妹整理貼紙。',
      ages:'小熊正在整理生日相簿。',
      ranks:'企鵝在碼頭幫大家排隊。',
      sharing:'八爪魚收到糖果訂單！',
      animals:l===5?'小雞打開農場錢箱。':'農場開派對！',
      geometry:'海龜在沙灘砌圖案。',
      routes:['','小貓執旅行行李。','小貓要揀早餐。','小貓去學校。','小貓要編兩位數船票號碼。','小貓要計劃來回路線。'][l],
      daily:l<=2?'小狗要準時上船。':'小狗逛文具店。'
    };
    if(storyText[q.topic])$('question').textContent=storyText[q.topic]+q.question;
    const note=$('diagramNote'),area=$('playground');
    const nums=(q.question.match(/\d+/g)||[]).map(Number);
    function play(html,tip,click,replace=true){
      $('art').hidden=replace;
      area.innerHTML='<div class="toys">'+html+'</div><output id="tryOut" aria-live="polite"></output>';
      note.textContent=tip;
      area.querySelectorAll('.toy').forEach((b,i)=>{
        const kind=b.classList[1];
        const name={chick:'小雞或兔',penguin:'企鵝',stick:'小棒',tile:'方格'}[kind];
        if(name)b.setAttribute('aria-label',name+' '+(i+1));
      });
      area.onclick=e=>{
        const b=e.target.closest('[data-piece]');
        if(!b)return;
        const on=b.getAttribute('aria-pressed')!=='true';
        b.setAttribute('aria-pressed',String(on));
        $('tryOut').textContent=click(b.dataset.piece,b,on)||'';
      };
    }
    const marked=()=>area.querySelectorAll('.toy[aria-pressed=true]').length;
    function counters(config,tip,summary,replace=false){
      const values=config.map(x=>x[1]);
      play(config.map(([label,start],j)=>count(label,j,start)).join(''),tip,(key,b)=>{
        b.setAttribute('aria-pressed','false');
        const j=Number(key[0]);
        values[j]=Math.max(0,Math.min(config[j][2],values[j]+(key[1]==='+'?1:-1)));
        $('n'+j).textContent=values[j];
        return summary(...values);
      },replace);
    }
    switch(q.topic){
      case 'patterns':{
        const row=a.values;
        $('question').textContent='海豚沿着浮標跳。下一個浮標應該寫上甚麼數字？';
        play(row.map((v,j)=>btn(j,v,'buoy')).join(''),l===5?'點浮標，分開睇單數位同雙數位。':'點浮標，睇吓小海豚上一步跳咗幾多。',(key,b)=>{
          const j=Number(key),gap=l===5?2:1;
          area.querySelectorAll('.toy').forEach((x,k)=>x.setAttribute('aria-pressed',String(l===5?k%2===j%2:k===j)));
          if(j===row.length-1)return '試吓用前面的規律推理。';
          if(j<gap)return '由 '+row[j]+' 開始！';
          const d=row[j]-row[j-gap];
          return row[j-gap]+(d>0?' ＋ ':' − ')+Math.abs(d)+' ＝ '+row[j];
        });break;
      }
      case 'clever':{
        const values=a.values||nums;
        const signs=l===4?['−','−']:l===5?['＋','−']:['＋','＋','＋'];
        $('question').textContent=l===4?'海獺送出兩袋貝殼後，還有幾枚？':l===5?'海獺先拾到貝殼，再送出一部分。最後有幾枚？':'把貝殼合起來，一共有幾枚？';
        play(values.map((n,j)=>(j?signs[j-1]:'')+btn(j,n,'shellTile')).join('')+' ＝ ？','點兩個數配對，試試湊整。再點一下可以取消。',(key,b)=>{
          const sel=[...area.querySelectorAll('[aria-pressed=true]')];
          if(sel.length>2){sel[0].setAttribute('aria-pressed','false');sel.shift();}
          if(sel.length<2)return '再選一個數。';
          const [x,y]=sel.map(el=>+el.dataset.piece);
          if(x===0&&values.length===2)return '兩個數的個位合起來是多少？';
          const same=(signs[x-1]==='−')===(signs[y-1]==='−');
          const v=values[x],w=values[y];
          if(!same)return v<w?'試試把後面兩個數配成一組。':v+' − '+w+' ＝ '+(v-w);
          if(l===4)return `合共送出 ${v} ＋ ${w} ＝ ${v+w} 枚。`;
          return `${v} ＋ ${w} ＝ ${v+w}`;
        });break;
      }
      case 'reverse':{
        const [x,y,z]=a.text.match(/\d+/g).map(Number);
        $('question').textContent='小熊貓忘記了寶箱密碼。哪個數字可以放進 □？';
        counters([['密碼',1,50]],'用 ＋ 或 − 試一個密碼，看看結果合不合。',v=>{
          const r=[0,v+x,v-x,v+x-y,v*x+y,(v-x)/y][l];
          return l===5&&!Number.isInteger(r)?'減去 '+x+' 後不能整除，試另一個數。':'試算結果是 '+r+'，要得到 '+(z??y)+'。';
        });break;
      }
      case 'algebra':
        $('question').textContent='白兔買水果榨果汁。每款水果都有自己的單價，最後一籃共幾元？';
        counters([['橙',0,12],['蘋果',0,12]],'試填兩個單價，看看能否同時符合兩張價單。',(o,b)=>a.rows.map(([u,v,n],j)=>`第 ${j+1} 行：${u*o+v*b} 元 ${u*o+v*b===n?'✓':'≠ '+n+' 元'}`).join('　'));break;
      case 'sumdiff':
        if(l===5){
          play(['甲','乙','乙','丙'].map((v,j)=>(j===2?' ＋ ':'')+btn(v,v,'bead')).join(''),'把兩組珠子合起來。點選名字，找出誰出現了兩次。',key=>{
            area.querySelectorAll('.toy').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.piece===key)));
            return key+' 出現了 '+marked()+' 次。';
          },false);
        }else{
          counters([['哥哥',l===1?a.small:0,35],['妹妹',l===1?a.small:0,35]],'試分貼紙，觀察總數和相差。圖中線段只表示關係。',(x,y)=>`合共 ${x+y} 張，${x===y?'兩人一樣多':(x>y?'哥哥':'妹妹')+'多 '+Math.abs(x-y)+' 張'}。`);
        }break;
      case 'ages':
        play(times(a.years+1,j=>btn(j,j?'＋'+j+' 年':'今年','cakeDay')),'點時間線，看看過生日後有甚麼變化。',k=>{
          const t=+k;
          if(l===5)return '兩人合共 '+(nums[0]+2*t)+' 歲，相差不變。';
          if(l===3)return '弟弟 '+(nums[1]+t)+' 歲，姐姐仍大 '+nums[0]+' 歲。';
          return a.facts.map(([s,v])=>s.replace('今年','')+' '+(parseInt(v)+t)+' 歲').join('　');
        },false);break;
      case 'ranks':{
        if(l===2){
          const row=(label,n,pos)=>'<div class="toys" style="width:100%">'+label+times(n,j=>btn(j===pos?'same':'other','','penguin'+(j===pos?' sunny':'')))+'</div>';
          play(row('隊頭 → 小晴',nums[0],nums[0]-1)+row('小晴 → 隊尾',nums[1],0),'兩張相都有小晴。點一點兩張相中戴花的小晴。',k=>k==='same'?'兩張相都有她，全隊只計她一次。':'再找找，哪隻企鵝戴着花？');break;
        }
        const n=l===3?nums[1]:nums[0];
        play(times(n,j=>btn(j,'','penguin')),'由左至右排隊。點企鵝做記號。'+(l===3?'圖中只畫到波波。':''),k=>l===3?'從前數第 '+(+k+1)+' 位。':`從前第 ${+k+1} 位，從後第 ${n-k} 位。`,false);break;
      }
      case 'sharing':{
        if(a.mode==='boxes'){
          play(times(a.groups,j=>btn(j,'禮盒 '+(j+1),'parcel')),'點開糖果盒，別忘了盒外還有 '+a.left+' 粒。',(_,b,on)=>{
            b.textContent=on?a.each+' 粒':'禮盒 '+(+b.dataset.piece+1);
            return '打開了 '+marked()+' 盒，盒內共 '+marked()*a.each+' 粒。';
          });break;
        }
        const people=a.mode==='people',cap=people?a.groups:a.capacity,res=a.reserve||0;
        counters([[people?'每人分幾粒':'用幾個盒',0,12]],people?'試吓每人分相同數量，留起的糖不參與分配。':'調整盒數，看看能否把糖全部裝好。',v=>{
          const left=a.total-res-cap*v;
          return left>=0?'還有 '+left+' 粒未分配。':people?'還欠 '+(-left)+' 粒糖。':'還有 '+(-left)+' 個空位。';
        });break;
      }
      case 'animals':{
        if(l<3){
          counters([['雞',a.counts[0],15],['兔',0,15]],'先看雞和兔的數量。每加一隻兔，多幾隻腳？',(x,y)=>`雞有 ${2*x} 隻腳，兔有 ${4*y} 隻腳。`);break;
        }
        const coins=l===5,n=coins?a.count:a.heads;
        play(times(n,j=>btn(j,coins?'2':'',coins?'coin':'chick')),'先假設全部是'+(coins?' 2 元。點硬幣換成 5 元。':'雞。點小雞變成兔，再點一次變回雞。'),(_,b,on)=>{
          if(coins)b.textContent=on?'5':'2';
          else b.classList.toggle('bunny',on);
          return coins?`現有 ${2*n+3*marked()} 元，目標 ${a.total} 元。`:`現在共 ${2*n+2*marked()} 隻腳，目標 ${a.legs} 隻腳。`;
        });break;
      }
      case 'geometry':{
        if(l===1){
          const v=a.cols;
          play('<div class="stickRow" style="--cols:'+v+'">'+times(3*v+1,j=>{
            const vertical=j>=2*v;
            return `<button data-piece="${j}" aria-label="小棒 ${j+1}" aria-pressed="false" class="toy stick" style="grid-row:${vertical?2:j<v?1:3};grid-column:${vertical?2*(j-2*v)+1:2*(j%v)+2}"></button>`;
          })+'</div>','點一下小棒塗色，共用的邊只計一次。',()=> '已塗色 '+marked()+' 根。');break;
        }
        let first=null;const found=new Set();
        play(`<div class="reef" style="--cols:${a.cols}">${times(a.rows*a.cols,j=>btn(j,'','tile'))}</div>`,'點兩個對角的方格圈出圖形。同一格點兩次就選一格。',k=>{
          const x=k%a.cols,y=Math.floor(k/a.cols);
          const cells=area.querySelectorAll('.tile');
          cells.forEach(c=>c.setAttribute('aria-pressed','false'));
          if(!first){first=[x,y];cells[k].setAttribute('aria-pressed','true');return '再選對角的方格。';}
          const [u,v]=first;first=null;
          if(l===3&&Math.abs(x-u)!==Math.abs(y-v))return '長和闊不同，再找一個正方形。';
          const ids=[];
          cells.forEach((b,j)=>{const p=j%a.cols,r=Math.floor(j/a.cols);if((p-x)*(p-u)<=0&&(r-y)*(r-v)<=0){b.setAttribute('aria-pressed','true');ids.push(j);}});
          const key=ids.join(','),repeat=found.has(key);found.add(key);
          return (repeat?'這個數過了！':'找到新圖形！')+' 已找到 '+found.size+' 個。';
        });break;
      }
      case 'routes':{
        const digits=l===4,a1=digits?a.values.length:a.a||a.items[0][1],b1=digits?a1:a.b||a.items[1][1];
        const left=digits?a.values:['甲','乙','丙','丁'],right=digits?a.values:['A','B','C','D'];
        const missing=l===2?a.items[2][1]:0;
        play(times(a1,i=>'<div class="pairs">'+times(b1,j=>digits&&i===j||i*b1+j<missing?'<s>×</s>':btn(i+'-'+j,''+left[i]+right[j],'pair'))+'</div>'),
          ['','甲乙丙丁代表上衣，ABCD 代表褲子。逐套點選。','甲乙丙丁是主食，ABCD 是飲品。打叉的是停售配搭。','每段路各選一條。點選不同走法。','點兩位數做記號，打叉表示數字重複。','先列出去程走法。每種去程都可以再配不同回程。'][l],
          ()=> '已選了 '+marked()+' 種'+(l===5?'去程':'')+'。',false);break;
      }
      case 'daily':
        if(l<=2)counters([['走幾個 5 分鐘',0,12]],'每按一次 ＋，時間就向前走 5 分鐘。',v=>{const n=a.start+5*v;return `經過 ${v*5} 分鐘，現在是 ${Math.floor(n/60)} 時 ${n%60} 分。`;});
        else if(l===5)counters([['每枝鉛筆',1,12]],'試吓不同單價，看看剩下的錢是否吻合。',v=>nums[0]<v*nums[1]?'帶的錢不夠。':'剩下 '+(nums[0]-v*nums[1])+' 元。');
        else play(times(l===3?1:2,j=>btn(j,symbol('booklet','簿')))+btn('pen',symbol('pencil','筆')),'點文具放入購物袋，再點一下取出。',()=> '購物袋共 '+[...area.querySelectorAll('[aria-pressed=true]')].reduce((sum,b)=>sum+(b.dataset.piece==='pen'?a.second:a.price),0)+' 元。',false);
    }
  }
  // A second question changes one condition, without changing the saved score.
  function extra(q){
    const {topic:k,level:l,art:a,answer:n}=q;
    switch(k){
      case 'patterns':{
        const v=a.values.slice(0,-1);
        const delta=[0,v[1]-v[0],v[1]-v[0],v[2]-v[1],n-v.at(-1)+1,v[4]-v[2]][l];
        const start=l===5?v[4]:n;
        return ['沿着同一個規律，問號之後的浮標要寫幾多？',`${start} ${delta<0?'−':'＋'} ${Math.abs(delta)} ＝ ${start+delta}。`];
      }
      case 'clever':return ['如果最前面的數多 10，結果會變成幾多？',`第一個數多了 10，結果也多 10，變成 ${n+10}。`];
      case 'reverse':return ['把剛找到的密碼加倍，新的密碼是多少？',`${n} ＋ ${n} ＝ ${2*n}。`];
      case 'algebra':{
        const [x,y]=a.rows,orange=[0,x[2],x[2]/2,x[2]/2,x[2],x[2]-y[2]][l];
        return ['最後一籃加多一個橙，要付多少元？',`每個橙 ${orange} 元。新價錢是 ${n} ＋ ${orange} ＝ ${n+orange} 元。`];
      }
      case 'sumdiff':return l===5?['乙送了一粒珠給丁，甲、乙、丙合共還有幾多粒？',`總數減一，剩下 ${a.items[2][1]-1} 粒。`]:['兄妹各自再收到兩張貼紙，兩人的數量差會改變嗎？','不會。兩人增加的數量相同。'];
      case 'ages':return ['再過一年，剛才的答案會怎樣變？',l===2?'兩人一起長大，年齡差不變。':l===4?`兩人各大一歲，合共多 2 歲，變成 ${n+2} 歲。`:`多一歲，變成 ${n+1} 歲。`];
      case 'ranks':return l===2?['多一人排在最後，現在共有幾人？',`共有 ${n+1} 人。`]:l===1?['多一人排在最後，小晴從後數排第幾？',`從後數多一位，排第 ${n+1}。`]:l===5?['多一人排在最前，波波從前數排第幾？',`向後移一位，排第 ${n+1}。`]:['多一人排在最後，安安和波波中間的人數會變嗎？','不會。新來的人沒有排在他們之間。'];
      case 'sharing':return l===1||l===5?['想每人多一粒糖，要多準備幾粒？',`有 ${a.groups} 人，所以需要多 ${a.groups} 粒。`]:l===2?['再加一盒裝滿的糖，一共有幾粒？',`${n} ＋ ${a.each} ＝ ${n+a.each} 粒。`]:['把最後一盒也裝滿，還差幾粒糖？',`最後一盒有 ${a.total%a.capacity} 粒，還差 ${a.capacity-a.total%a.capacity} 粒。`];
      case 'animals':return l===5?['把一枚 2 元換成 5 元，總值會增加幾多？','5 − 2 ＝ 3 元。']:['一隻雞離開，一隻兔加入。腳的總數會怎樣變？','少 2 隻腳，再多 4 隻腳，合共多 2 隻腳。'];
      case 'geometry':return l===1?['在旁邊接多一個正方形，要多幾根小棒？','共用一邊，只需多 3 根。']:['只數最小的方格，有幾多個？',`${a.rows} 行，每行 ${a.cols} 格，共 ${a.rows*a.cols} 格。`];
      case 'routes':return l===1?['多一件新上衣，可以多配幾套？',`新上衣可以配每一條褲，多 ${a.items[1][1]} 套。`]:l===2?['有一款停售配搭恢復供應，現在有幾款？',`多一款，合共 ${n+1} 款。`]:l===4?['如果同一數字可以用兩次，會多幾個兩位數？',`多了 ${a.values.map(d=>String(d)+d).join('、')}，共多 ${a.values.length} 個。`]:['只計去程，固定了第一段路，還有幾種走法？',`第二段有 ${a.b} 條路，所以有 ${a.b} 種。`];
      case 'daily':return l<=2?['一小時有幾多個 5 分鐘？','60 ÷ 5 ＝ 12 個。']:l===5?['買多兩枝同款鉛筆，要多付幾多元？',`${n} × 2 ＝ ${2*n} 元。`]:['如果改付 60 元，會找回幾多？',`多付 10 元，會找回 ${n+10} 元。`];
    }
  }
  function win(q,topics){
    const k=q.topic,i=topics.findIndex(t=>t.id===k);
    state.stamps[k]=(state.stamps[k]||0)+1;
    const unlock=state.stamps[k]===3;
    $('stamps').textContent=earned(k)?'已收集'+guides[i][0]:'貝殼 '+state.stamps[k]+' / 3';
    save();album(topics);
    const [ask,solution]=extra(q);
    const celebrate=topics.every(t=>earned(t.id))?'集齊 12 隻動物，你係海島探險隊長！':'得到'+guides[i][0]+'貼紙！';
    $('bonus').innerHTML=(unlock?portrait(i)+'<strong>'+celebrate+'</strong><br>':'')+'再諗諗　'+ask+'<details><summary>我諗好喇，睇答案</summary>'+solution+'</details>';
    $('bonus').hidden=false;
    return unlock;
  }
  return {state,earned,portrait,mount,decorate,win,extra};
})();

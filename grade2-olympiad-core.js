"use strict";
// Pure question generation, shared by the page and the verification script.
((root) => {
  const topics = [
    ['patterns','數字規律','找相同變化、交替規律及分組規律','spark'],
    ['clever','巧算小高手','湊十、湊整及換個次序計算','bolt'],
    ['reverse','逆向思考','由結果一步一步找回原數','key'],
    ['algebra','圖像代數','用圖卡代表數，找出隱藏數值','gem'],
    ['sumdiff','和差問題','用線段圖比較總數與相差','bars'],
    ['ages','年齡推理','年齡差不變，大家一起長大','cake'],
    ['ranks','排隊與次序','從前、從後及中間隔幾人','flag'],
    ['sharing','分配與餘數','平均分、裝盒與最少容器','gift'],
    ['animals','雞兔與硬幣','假設全是一種，再逐步調整','rabbit'],
    ['geometry','圖形計數','有次序地數小圖形與大圖形','grid'],
    ['routes','搭配與路線','有系統地列出所有可能','route'],
    ['daily','時間與金錢','跨小時、找錢及多步應用','clock']
  ].map(([id,title,description,icon])=>({id,title,description,icon}));
  const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
  const choose=a=>a[rand(0,a.length-1)];
  const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=rand(0,i);[a[i],a[j]]=[a[j],a[i]];}return a;};
  const q=(question,answer,unit,hint,steps,art,clues=[])=>({question,answer,unit,hint,steps,art,clues});
  const generators={
    patterns(l){
      let start=rand(1,9),step=rand(2,5),seq=[],steps,hint;
      if(l===1){seq=Array.from({length:5},(_,i)=>start+i*step);hint='比較前後兩數，相差是否一樣？';steps=[`每次加 ${step}。`,`${seq[3]} ＋ ${step} ＝ ${seq[4]}。`];}
      if(l===2){start=rand(25,45);seq=Array.from({length:5},(_,i)=>start-i*step);hint='這列數正在變小，試試找每次減多少。';steps=[`每次減 ${step}。`,`${seq[3]} － ${step} ＝ ${seq[4]}。`];}
      if(l===3){let b=step+rand(1,3);seq=[start];for(let i=0;i<5;i++)seq.push(seq.at(-1)+(i%2?b:step));hint='寫出相鄰兩數的差，看看是否輪流出現。';steps=[`輪流加 ${step}、加 ${b}。`,`最後一次要加 ${step}，所以 ${seq[4]} ＋ ${step} ＝ ${seq[5]}。`];}
      if(l===4){seq=[start];for(let i=0;i<4;i++)seq.push(seq.at(-1)+step+i);hint='增加的數本身也在變大。';steps=[`相差依次是 ${step}、${step+1}、${step+2}、${step+3}。`,`${seq[3]} ＋ ${step+3} ＝ ${seq[4]}。`];}
      if(l===5){let other=rand(15,22),b=rand(3,5);seq=[start,other,start+step,other+b,start+2*step,other+2*b];hint='把第 1、3、5 個和第 2、4、6 個分開看。';steps=[`奇數位置每次加 ${step}；偶數位置每次加 ${b}。`,`空格是第 6 個：${other+b} ＋ ${b} ＝ ${seq[5]}。`];}
      return q('觀察整列數，最後的問號應填甚麼？',seq.at(-1),'',hint,steps,{type:'sequence',values:[...seq.slice(0,-1),'?']});
    },
    clever(l){
      let a=rand(11,29),b=rand(2,9),values,answer,steps;
      if(l===1){a=rand(11,19);answer=choose([20,30,40]);b=answer-a;values=[a,b];steps=[`${a} 距離 ${answer} 還差 ${b}。`,`${a} ＋ ${b} ＝ ${answer}。`];}
      if(l===2){let c=30-a;values=[a,b,c];answer=30+b;steps=[`先把 ${a} 和 ${c} 湊成 30。`,`30 ＋ ${b} ＝ ${answer}。`];}
      if(l===3){let sumA=choose([30,40,50]),sumB=choose([10,20]),c=sumA-a,d=sumB-b;values=[a,b,c,d];answer=sumA+sumB;steps=[`把 ${a} 與 ${c} 配成 ${sumA}。`,`把 ${b} 與 ${d} 配成 ${sumB}。`,`${sumA} ＋ ${sumB} ＝ ${answer}。`];}
      if(l===4){a=rand(11,19);let sum=choose([20,30,40,50]);b=sum-a;answer=100-sum;return q(`100 － ${a} － ${b} ＝ ？`,answer,'','連續減去兩數，可先算兩數的和。',[`${a} ＋ ${b} ＝ ${sum}。`,`100 － ${sum} ＝ ${answer}。`],{type:'equation',text:`100 − ${a} − ${b} = ?`});}
      if(l===5){let c=rand(12,25);b=c+10;answer=a+10;return q(`${a} ＋ ${b} － ${c} ＝ ？`,answer,'','先看後面一加一減的兩數。',[`${b} － ${c} ＝ 10。`,`${a} ＋ 10 ＝ ${answer}。`],{type:'equation',text:`${a} + ${b} − ${c} = ?`});}
      return q(`${values.join(' ＋ ')} ＝ ？`,answer,'','先找可以湊成整十的兩個數。',steps,{type:'sequence',values,operation:'+'});
    },
    reverse(l){
      let x=rand(4,15),a=rand(2,8),b=rand(2,5),result,question,steps,clue;
      if(l===1){result=x+a;clue=`□ ＋ ${a} ＝ ${result}`;steps=[`加法倒過來用減法。`,`${result} － ${a} ＝ ${x}。`];}
      if(l===2){x+=10;result=x-a;clue=`□ － ${a} ＝ ${result}`;steps=[`減法倒過來用加法。`,`${result} ＋ ${a} ＝ ${x}。`];}
      if(l===3){result=x+a-b;clue=`□ ＋ ${a} － ${b} ＝ ${result}`;steps=[`由右邊倒推：先加回 ${b}。`,`${result} ＋ ${b} ＝ ${x+a}。`,`再減 ${a}：${x+a} － ${a} ＝ ${x}。`];}
      if(l===4){result=x*b+a;clue=`□ × ${b} ＋ ${a} ＝ ${result}`;steps=[`先減去多加的 ${a}：${result} － ${a} ＝ ${x*b}。`,`再平均分成 ${b} 份：${x*b} ÷ ${b} ＝ ${x}。`];}
      if(l===5){x=b*rand(3,8)+a;result=(x-a)/b;clue=`（□ － ${a}）÷ ${b} ＝ ${result}`;steps=[`倒推先乘 ${b}：${result} × ${b} ＝ ${x-a}。`,`再加回 ${a}：${x-a} ＋ ${a} ＝ ${x}。`];}
      question='方格 □ 代表甚麼數？';return q(question,x,'','由最後的結果開始，按相反次序做相反運算。',steps,{type:'equation',text:clue});
    },
    algebra(l){
      let a=rand(2,8),b=rand(2,6),clues,steps,ca=2,cb=1;
      if(l===1){clues=[[1,0,a],[0,1,b]];steps=[`橙是 ${a}，蘋果是 ${b}。`,`兩個橙：${a} ＋ ${a} ＝ ${2*a}。`];}
      if(l===2){clues=[[2,0,2*a],[0,1,b]];steps=[`兩個橙合共 ${2*a}，一個橙是 ${2*a} ÷ 2 ＝ ${a}。`,`蘋果是 ${b}。`];ca=1;cb=2;}
      if(l===3){clues=[[2,0,2*a],[1,1,a+b]];steps=[`橙：${2*a} ÷ 2 ＝ ${a}。`,`蘋果：${a+b} － ${a} ＝ ${b}。`];}
      if(l===4){clues=[[1,0,a],[2,1,2*a+b]];ca=1;cb=2;steps=[`先算兩個橙是 ${2*a}。`,`蘋果：${2*a+b} － ${2*a} ＝ ${b}。`];}
      if(l===5){clues=[[2,1,2*a+b],[1,1,a+b]];ca=1;cb=2;steps=[`第一條比第二條多一個橙。`,`橙：${2*a+b} － ${a+b} ＝ ${a}。`,`蘋果：${a+b} － ${a} ＝ ${b}。`];}
      let answer=ca*a+cb*b;steps.push(`最後：${Array(ca).fill(a).concat(Array(cb).fill(b)).join(' ＋ ')} ＝ ${answer}。`);
      return q('同一種水果代表相同數值。最後一條算式等於幾多？',answer,'','先找出一個圖案的數值，再代入最後算式。',steps,{type:'algebra',rows:clues,target:[ca,cb]});
    },
    sumdiff(l){
      let b=rand(5,18),d=rand(2,8),a=b+d,total=a+b,answer,question,steps,moved=null;
      if(l===1){answer=a;question=`妹妹有 ${b} 張貼紙，哥哥比妹妹多 ${d} 張。哥哥有幾多張？`;steps=[`較多的數 ＝ 較少的數 ＋ 相差。`,`${b} ＋ ${d} ＝ ${a}。`];}
      if(l===2||l===3){answer=l===2?b:a;question=`哥哥和妹妹共有 ${total} 張貼紙，哥哥比妹妹多 ${d} 張。${l===2?'妹妹':'哥哥'}有幾多張？`;steps=[`先拿走哥哥多出的 ${d} 張，兩人便一樣多。`,`${total} － ${d} ＝ ${2*b}。`,`妹妹：${2*b} ÷ 2 ＝ ${b}。`];if(l===3)steps.push(`哥哥：${b} ＋ ${d} ＝ ${a}。`);}
      if(l===4){moved=rand(2,5);a=b+2*moved;total=a+b;answer=b;d=2*moved;question=`兩人共有 ${total} 張貼紙。哥哥給妹妹 ${moved} 張後，兩人一樣多。妹妹原有幾多張？`;steps=[`轉移後每人有 ${total} ÷ 2 ＝ ${total/2} 張。`,`妹妹收到 ${moved} 張，所以原有 ${total/2} － ${moved} ＝ ${b} 張。`];}
      if(l===5){let c=rand(4,12);answer=b;question=`甲和乙共有 ${a+b} 粒珠，乙和丙共有 ${b+c} 粒，三人共有 ${a+b+c} 粒。乙有幾多粒？`;steps=[`兩組相加時，乙被算了兩次。`,`${a+b} ＋ ${b+c} ＝ ${a+2*b+c}。`,`減去三人的總數，就剩一次乙：${a+2*b+c} － ${a+b+c} ＝ ${b}。`];return q(question,answer,'粒','試把兩組總數加起來，誰被算多了一次？',steps,{type:'cards',items:[['甲＋乙',a+b],['乙＋丙',b+c],['三人',a+b+c]]});}
      return q(question,answer,'張',l===4?'先找轉移後每人有多少，再扣掉妹妹收到的貼紙。':'把多出的一段拿走，兩條線段便一樣長。',steps,{type:'bars',difference:l===4?null:d,small:l===1?b:null,total:l===1?null:total,transfer:moved,labels:['哥哥','妹妹']});
    },
    ages(l){
      let young=rand(6,9),gap=rand(2,6),old=young+gap,t=rand(2,5),answer,question,steps;
      if(l===1){question=`小晴今年 ${young} 歲，${t} 年後幾歲？`;answer=young+t;steps=[`每過一年長大一歲。`,`${young} ＋ ${t} ＝ ${answer} 歲。`];}
      if(l===2){question=`哥哥今年 ${old} 歲，妹妹 ${young} 歲。${t} 年後，兩人相差幾歲？`;answer=gap;steps=[`兩人都長大 ${t} 歲，年齡差不變。`,`${old} － ${young} ＝ ${gap} 歲。`];}
      if(l===3){question=`姐姐比弟弟大 ${gap} 歲。弟弟今年 ${young} 歲，${t} 年後姐姐幾歲？`;answer=old+t;steps=[`姐姐今年：${young} ＋ ${gap} ＝ ${old} 歲。`,`${t} 年後：${old} ＋ ${t} ＝ ${answer} 歲。`];}
      if(l===4){question=`姐姐今年 ${old} 歲，弟弟 ${young} 歲。${t} 年後，兩人的歲數合共幾多？`;answer=old+young+2*t;steps=[`姐姐：${old} ＋ ${t} ＝ ${old+t} 歲。`,`弟弟：${young} ＋ ${t} ＝ ${young+t} 歲。`,`合共：${old+t} ＋ ${young+t} ＝ ${answer} 歲。`];}
      if(l===5){question=`兄妹今年的歲數合共 ${old+young}，哥哥比妹妹大 ${gap} 歲。${t} 年後妹妹幾歲？`;answer=young+t;steps=[`先從總歲數扣去哥哥多出的 ${gap} 歲，便得到兩份妹妹今年的歲數。`,`（${old+young} － ${gap}）÷ 2 ＝ ${young} 歲。`,`再過 ${t} 年：${young} ＋ ${t} ＝ ${answer} 歲。`];}
      let facts=l===1?[['小晴今年',`${young} 歲`]]:l===2?[['哥哥今年',`${old} 歲`],['妹妹今年',`${young} 歲`]]:l===3?[['弟弟今年',`${young} 歲`],['姐姐較大',`${gap} 歲`]]:l===4?[['姐姐今年',`${old} 歲`],['弟弟今年',`${young} 歲`]]:[['今年合共',`${old+young} 歲`],['哥哥較大',`${gap} 歲`]];
      return q(question,answer,'歲',l===1?'每過一年便長大一歲，把年數加到今年歲數。':'留意每個人都會長大，但兩人的年齡差不變。',steps,{type:'age',years:t,facts});
    },
    ranks(l){
      let total=rand(12,25),front=rand(3,8),back=total-front+1,second=rand(front+2,total-1),answer,question,steps;
      if(l===1){answer=back;question=`共有 ${total} 人排成一隊，小晴從前數第 ${front}。她從後數第幾？`;steps=[`總人數減去前面的 ${front-1} 人。`,`${total} － ${front} ＋ 1 ＝ ${back}。`];}
      if(l===2){answer=total;question=`小晴從前數第 ${front}，從後數第 ${back}。全隊共有幾人？`;steps=[`把兩邊名次相加，小晴被算了兩次。`,`${front} ＋ ${back} － 1 ＝ ${total} 人。`];}
      if(l===3){answer=second-front-1;question=`安安從前數第 ${front}，波波從前數第 ${second}。兩人中間隔幾人？`;steps=[`先算位置差：${second} － ${front} ＝ ${second-front}。`,`再扣一人：${second-front} － 1 ＝ ${answer}。`];}
      if(l===4){let backB=total-second+1;answer=second-front-1;question=`共有 ${total} 人。安安從前數第 ${front}，波波從後數第 ${backB}，安安在波波前面。中間隔幾人？`;steps=[`波波從前數：${total} － ${backB} ＋ 1 ＝ ${second}。`,`中間：${second} － ${front} － 1 ＝ ${answer} 人。`];}
      if(l===5){let k=rand(1,front-1);answer=front-k;question=`共有 ${total} 人。安安從後數第 ${back}。波波在安安前面 ${k} 個位置。波波從前數第幾？`;steps=[`安安從前數：${total} － ${back} ＋ 1 ＝ ${front}。`,`波波再向前 ${k} 個位置：${front} － ${k} ＝ ${answer}。`];}
      const facts=l===1?[['總人數',`${total} 人`],['小晴',`從前第 ${front}`]]:l===2?[['小晴從前',`第 ${front}`],['小晴從後',`第 ${back}`]]:l===3?[['安安從前',`第 ${front}`],['波波從前',`第 ${second}`]]:l===4?[['總人數',`${total} 人`],['安安從前',`第 ${front}`],['波波從後',`第 ${total-second+1}`]]:[['總人數',`${total} 人`],['安安從後',`第 ${back}`],['波波的位置',`在安安前 ${front-answer} 位`]];
      return q(question,answer,l===2||l===3||l===4?'人':'','先統一從前數，再處理名次；中間不包括兩位主角。',steps,{type:'queue',facts});
    },
    sharing(l){
      let each=rand(3,8),groups=rand(3,8),left=rand(1,each-1),total=each*groups,answer,question,steps,reserve=null;
      if(l===1){answer=each;question=`把 ${total} 粒糖平均分給 ${groups} 人，每人有幾粒？`;steps=[`${total} ÷ ${groups} ＝ ${each}。`,`檢查：${each} × ${groups} ＝ ${total}。`];}
      if(l===2){answer=total+left;question=`糖果裝滿了 ${groups} 盒，每盒 ${each} 粒，另剩 ${left} 粒。一共有幾粒？`;steps=[`盒裏有 ${groups} × ${each} ＝ ${total} 粒。`,`加上剩下的：${total} ＋ ${left} ＝ ${answer}。`];}
      if(l===3){answer=groups;question=`${total+left} 粒糖，每盒裝 ${each} 粒。可裝滿幾盒？`;steps=[`${total+left} ÷ ${each} ＝ ${groups}，餘 ${left}。`,`題目只問裝滿的盒數，是 ${groups} 盒。`];}
      if(l===4){answer=groups+1;question=`${total+left} 粒糖，每盒最多裝 ${each} 粒。全部裝好最少要幾盒？`;steps=[`裝滿 ${groups} 盒後，還有 ${left} 粒。`,`餘下的也要一盒：${groups} ＋ 1 ＝ ${answer} 盒。`];}
      if(l===5){reserve=rand(2,9);answer=each;question=`有 ${total+reserve} 粒糖，先留起 ${reserve} 粒，其餘平均分給 ${groups} 人。每人得幾粒？`;steps=[`可分的糖：${total+reserve} － ${reserve} ＝ ${total} 粒。`,`${total} ÷ ${groups} ＝ ${each} 粒。`];}
      const hint=l===1?'把所有糖平均分成題目所說的人數。':l===2?'先計所有盒內的糖，再加沒有裝盒的。':l===3?'只計裝滿的盒，不把剩餘糖當成一整盒。':l===4?'分清「裝滿」和「全部裝好」：剩下的糖也需要盒子。':'先扣起要留起的糖，再把其餘平均分。';
      let art;if(l===1)art={type:'sharing',mode:'people',groups,each:null,left:null,total};
      if(l===2)art={type:'sharing',mode:'boxes',groups,each,left,total:null};
      if(l===3||l===4)art={type:'packing',capacity:each,total:total+left,all:l===4};
      if(l===5)art={type:'sharing',mode:'people',groups,each:null,left:null,total:total+reserve,reserve};
      return q(question,answer,l===3||l===4?'盒':'粒',hint,steps,art);
    },
    animals(l){
      let rabbits=rand(2,8),chickens=rand(2,9),heads=rabbits+chickens,legs=4*rabbits+2*chickens,answer,question,steps;
      if(l===1){answer=legs;question=`有 ${chickens} 隻雞和 ${rabbits} 隻兔，共有幾隻腳？`;steps=[`雞：${chickens} × 2 ＝ ${2*chickens} 隻腳。`,`兔：${rabbits} × 4 ＝ ${4*rabbits} 隻腳。`,`合共 ${2*chickens} ＋ ${4*rabbits} ＝ ${legs}。`];}
      if(l===2){rabbits=chickens+rand(1,3);legs=4*rabbits+2*chickens;answer=legs;question=`有 ${chickens} 隻雞，兔比雞多 ${rabbits-chickens} 隻。合共有幾隻腳？`;steps=[`兔有 ${chickens} ＋ ${rabbits-chickens} ＝ ${rabbits} 隻。`,`腳數：${chickens} × 2 ＋ ${rabbits} × 4 ＝ ${legs}。`];}
      if(l===3||l===4){answer=l===3?rabbits:chickens;question=`雞和兔共有 ${heads} 隻，合共 ${legs} 隻腳。${l===3?'兔':'雞'}有幾隻？`;steps=[`先假設全是雞，共 ${heads} × 2 ＝ ${2*heads} 隻腳。`,`還差 ${legs} － ${2*heads} ＝ ${2*rabbits} 隻腳。`,`一隻雞換成兔，多 2 隻腳，所以兔有 ${2*rabbits} ÷ 2 ＝ ${rabbits} 隻。`];if(l===4)steps.push(`雞有 ${heads} － ${rabbits} ＝ ${chickens} 隻。`);}
      if(l===5){let twos=rand(2,7),fives=rand(2,7),n=twos+fives,money=twos*2+fives*5;return q(`2 元和 5 元硬幣共 ${n} 枚，總值 ${money} 元。5 元硬幣有幾枚？`,fives,'枚','假設全部是 2 元，再看看還差多少元。',[`全當 2 元：${n} × 2 ＝ ${2*n} 元。`,`相差：${money} － ${2*n} ＝ ${3*fives} 元。`,`每換一枚 5 元多 3 元：${3*fives} ÷ 3 ＝ ${fives} 枚。`],{type:'coins',count:n,total:money});}
      return q(question,answer,l<=2?'隻腳':'隻',l<=2?'雞每隻有兩隻腳，兔每隻有四隻腳；先找各有幾隻動物。':'先假設全是兩隻腳的雞，一隻換成兔會多幾隻腳？',steps,{type:'animals',heads:l<=2?null:heads,legs:l<=2?null:legs,counts:l===1?[chickens,rabbits]:l===2?[chickens,null]:null,extra:l===2?rabbits-chickens:null});
    },
    geometry(l){
      let rows,cols,answer,question,steps;
      if(l===1){cols=rand(2,7);rows=1;answer=3*cols+1;question=`用小棒排成一行 ${cols} 個相連正方形。相鄰兩個共用一條邊，最少要幾根小棒？`;steps=[`第一個要 4 根，之後每個多 3 根。`,`4 ＋ ${cols-1} × 3 ＝ ${answer} 根。`];}
      if(l===2){rows=1;cols=rand(3,6);answer=cols*(cols+1)/2;question='這一行方格共有幾個長方形？正方形也計算在內。';steps=[`寬 1 格有 ${cols} 個，寬 2 格有 ${cols-1} 個，依次數到寬 ${cols} 格。`,`${Array.from({length:cols},(_,i)=>cols-i).join(' ＋ ')} ＝ ${answer}。`];}
      if(l===3){rows=cols=rand(2,4);answer=Array.from({length:rows},(_,i)=>(rows-i)**2).reduce((a,b)=>a+b,0);question='圖中所有大小的正方形合共有幾個？小正方形和合起來的大正方形都要數。';steps=Array.from({length:rows},(_,i)=>`邊長 ${i+1} 格：有 ${(rows-i)**2} 個。`);steps.push(`把各種大小加起來，共 ${answer} 個。`);}
      if(l===4||l===5){rows=l===4?2:3;cols=rand(2,4);let heights=rows*(rows+1)/2,widths=cols*(cols+1)/2;answer=heights*widths;question='圖中共有幾個長方形？所有大小都要數，正方形也計算在內。';steps=[`先在一行內按寬度及起點數：寬 1 格有 ${cols} 個，寬 2 格有 ${cols-1} 個，依次數到最闊的。`,`橫向位置共有 ${Array.from({length:cols},(_,i)=>cols-i).join(' ＋ ')} ＝ ${widths} 種；直向位置共有 ${Array.from({length:rows},(_,i)=>rows-i).join(' ＋ ')} ＝ ${heights} 種。`,`每種直向位置可配每種橫向位置：${widths} × ${heights} ＝ ${answer}。`];}
      return q(question,answer,l===1?'根':'個',l===1?'第一個方形要四根小棒；之後每個共用一邊，只需再加三根。':'按大小及位置分類數，先小後大，不要重複。',steps,{type:'grid',rows,cols,sticks:l===1});
    },
    routes(l){
      let a=rand(2,4),b=rand(2,4),answer,question,steps,art;
      if(l===1){answer=a*b;question=`有 ${a} 件不同的上衣和 ${b} 條不同的褲子。選一件上衣和一條褲子配成一套，有幾種配搭？`;steps=[`每件上衣可配 ${b} 條褲子。`,`共 ${a} × ${b} ＝ ${answer} 種。`];art={type:'cards',items:[['上衣',a],['褲子',b]]};}
      if(l===2){let unavailable=rand(1,b);answer=a*b-unavailable;question=`早餐有 ${a} 款主食和 ${b} 款飲品，各選一款。原有配搭中有 ${unavailable} 種不能供應，還有幾種？`;steps=[`原有 ${a} × ${b} ＝ ${a*b} 種。`,`減去不能供應的：${a*b} － ${unavailable} ＝ ${answer} 種。`];art={type:'cards',items:[['主食',a],['飲品',b],['缺少配搭',unavailable]]};}
      if(l===3){answer=a*b;question=`家到公園有 ${a} 條路，公園到學校有 ${b} 條路。經公園去學校，有幾種走法？`;steps=[`每一條去公園的路，都可配 ${b} 條去學校的路。`,`${a} × ${b} ＝ ${answer} 種。`];art={type:'routes',a,b};}
      if(l===4){let digits=shuffle([1,2,3,4,5,6,7,8,9]).slice(0,a);answer=a*(a-1);question=`用 ${digits.join('、')} 中兩個不同數字組成兩位數，數字不能重複，共有幾個？`;steps=[`十位有 ${a} 個選擇。`,`選好十位後，個位剩 ${a-1} 個選擇。`,`${a} × ${a-1} ＝ ${answer} 個。`];art={type:'sequence',values:digits};}
      if(l===5){a=rand(2,3);b=rand(2,3);answer=(a*b)**2;question=`家到公園有 ${a} 條路，公園到學校有 ${b} 條路。去回都經公園，回程可以走原路。來回合共有幾種走法？`;steps=[`去程有 ${a} × ${b} ＝ ${a*b} 種。`,`回程也有 ${a*b} 種；可以重複走原路。`,`來回共有 ${a*b} × ${a*b} ＝ ${answer} 種。`];art={type:'routes',a,b};}
      return q(question,answer,l===4?'個':'種','固定第一個選擇，列出第二個選擇，再換下一個。',steps,art);
    },
    daily(l){
      let hour=rand(8,10),minute=choose([10,20,30,40,50]),duration=choose([15,20,25,30]),end=hour*60+minute+duration;
      const time=n=>`${Math.floor(n/60)} 時 ${n%60} 分`;
      if(l===1){let toHour=60-minute,steps=duration<toHour?[`分鐘相加：${minute} ＋ ${duration} ＝ ${minute+duration}，未滿 60 分鐘。`,`所以仍是 ${hour} 時，答案為 ${time(end)}。`]:[`先到 ${hour+1} 時整，需 ${60} － ${minute} ＝ ${toHour} 分鐘。`,`還要走 ${duration} － ${toHour} ＝ ${duration-toHour} 分鐘。`,`所以答案是 ${time(end)}。`];return q(`現在是 ${time(hour*60+minute)}，再過 ${duration} 分鐘是幾點幾分？`,end,'','分鐘每滿 60 便進一小時；沒有跨小時時，直接加分鐘。',steps,{type:'time',start:hour*60+minute,duration,end:null});}
      if(l===2){let elapsed=choose([25,35,45,55]),finish=hour*60+minute+elapsed,endMinute=finish%60,steps=Math.floor(finish/60)===hour?[`開始和結束在同一小時。`,`${endMinute} － ${minute} ＝ ${elapsed} 分鐘。`]:[`先到 ${hour+1} 時整：60 － ${minute} ＝ ${60-minute} 分鐘。`,`再由整點數到 ${time(finish)}，有 ${endMinute} 分鐘。`,`合共 ${60-minute} ＋ ${endMinute} ＝ ${elapsed} 分鐘。`];return q(`活動從上午 ${time(hour*60+minute)} 開始，上午 ${time(finish)} 結束，共幾分鐘？`,elapsed,'分鐘','先比較小時；若跨小時，可分成「到整點」和「整點之後」兩段。',steps,{type:'time',start:hour*60+minute,end:finish});}
      let price=rand(4,12),second=rand(3,8),budget,answer,question,steps;
      if(l===3){budget=50;answer=budget-price-second;question=`有 50 元，買一本簿 ${price} 元，再買一枝筆 ${second} 元。找回幾多元？`;steps=[`共用 ${price} ＋ ${second} ＝ ${price+second} 元。`,`50 － ${price+second} ＝ ${answer} 元。`];}
      if(l===4){budget=50;answer=budget-2*price-second;question=`買兩本簿，每本 ${price} 元，另買一枝 ${second} 元的筆。付 50 元，找回幾多元？`;steps=[`兩本簿：${price} × 2 ＝ ${2*price} 元。`,`共用 ${2*price} ＋ ${second} ＝ ${2*price+second} 元。`,`50 － ${2*price+second} ＝ ${answer} 元。`];}
      if(l===5){let each=rand(3,8),n=rand(3,7),change=rand(1,9);budget=each*n+change;return q(`有 ${budget} 元，買 ${n} 枝同價鉛筆後，剩 ${change} 元。每枝鉛筆多少元？`,each,'元','先找真正付了多少錢，再平均分到每枝鉛筆。',[`共用 ${budget} － ${change} ＝ ${each*n} 元。`,`每枝 ${each*n} ÷ ${n} ＝ ${each} 元。`],{type:'cards',items:[['原有',budget],['鉛筆數量',n],['剩餘',change]]});}
      return q(question,answer,'元','先計總價，再由付出的錢減去總價。',steps,{type:'shop',price,second});
    }
  };
  function make(topic,level){
    if(!generators[topic]||!Number.isInteger(level)||level<1||level>5)throw Error('Invalid topic or level');
    const item=generators[topic](level);item.topic=topic;item.level=level;
    item.format=topic==='daily'&&level===1?'time':'number';
    let correct=item.answer,values=new Set([correct]);
    const offsets=item.format==='time'?shuffle([-30,-15,-10,-5,5,10,15,30]):shuffle([-5,-4,-3,-2,-1,1,2,3,4,5,6]);
    for(const d of offsets)if(values.size<4&&correct+d>=0)values.add(correct+d);
    item.options=shuffle([...values]);
    return item;
  }
  const api={topics,make};root.Grade2Math=api;if(typeof module!=='undefined')module.exports=api;
})(typeof window!=='undefined'?window:globalThis);

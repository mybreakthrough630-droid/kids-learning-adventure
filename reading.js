(()=>{
const en=new URLSearchParams(location.search).get('lang')==='en';
const t=(zh,english)=>en?english:zh;
const reader=document.querySelector('#reader'),link=document.querySelector('#switch');
reader.lang=t('zh-Hant','en-GB');
const title=t('中文閱讀理解','English Reading');
const entries=books.map(b=>b[+en]);
const image=i=>'<span class="tilepic tale" style="--x:'+i%4*100/3+'%;--y:'+Math.floor(i/4)*50+'%"></span>';
function shuffled(list){
 const order=list.slice();
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return order;
}
function render(){
 const id=Number(location.hash.slice(1))-1,book=entries[id];
 link.textContent=t('English Reading','中文閱讀理解');
 link.href='reading.html?lang='+t('en','zh')+(book?location.hash:'');
 document.title=book?book[0]+' · '+title:title;
 scrollTo(0,0);
 if(!book){
  reader.innerHTML='<header class="shelfhead"><span class="tilepic" style="--x:'+t(50,100)+'%;--y:100%"></span><div><h1>'+title+'</h1><p>'+t('十個品德故事，讀一讀，想一想。','Ten stories about everyday choices.')+'</p></div></header>'+
   (en?'<a class="homelink" href="https://mybreakthrough630-droid.github.io/primary-one-reading-fun-lesson-1/">Original collection · 10 stories 原有英文十篇 →</a>':'')+
   '<h2 class="group">'+t('品德故事書架','Choose a story')+'</h2><section class="shelf stories">'+entries.map(([name,value],i)=>'<a href="#'+(i+1)+'">'+image(i)+'<strong>'+name+'</strong><small>'+value+'</small></a>').join('')+'</section>';
  return;
 }
 const questions=book.slice(3,6);
 reader.innerHTML='<a class="booklink" href="#">← '+t('返回書架','Stories')+'</a><article class="page">'+image(id)+'<div><small>'+(id+1)+' / 10</small><h1>'+book[0]+'</h1><p>'+book[2]+'</p></div></article>'+
 '<h2 class="group">'+t('讀完試一試','Check your understanding')+'</h2><form>'+questions.map(([q,...options],j)=>
 '<fieldset><legend>'+(j+1)+'. '+q+'</legend>'+shuffled([0,1,2]).map(k=>'<label><input required type="radio" name="q'+j+'" value="'+k+'">'+options[k]+'</label>').join('')+'<output></output></fieldset>').join('')+
 '<button class="action">'+t('核對答案','Check answers')+'</button><button class="action" type="reset">'+t('再試一次','Try again')+'</button></form><section id="feedback" role="status"></section>';
 const form=reader.querySelector('form'),feedback=reader.querySelector('#feedback');
 function clear(){
  form.querySelectorAll('label').forEach(x=>x.className='');
  form.querySelectorAll('output').forEach(x=>x.textContent='');
  feedback.replaceChildren();
 }
 form.onreset=clear;form.onchange=clear;
 form.onsubmit=e=>{
  e.preventDefault();clear();let score=0;
  form.querySelectorAll('fieldset').forEach((f,j)=>{
   const answer=f.querySelector(':checked'),correct=answer.value==='0';
   score+=Number(correct);
   f.querySelector('input[value="0"]').parentElement.className='yes';
   if(!correct)answer.parentElement.className='no';
   f.querySelector('output').textContent=(correct?t('✓ 答對了！','✓ Well done! '):t('再看一看，答案是「'+questions[j][1]+'」。','Answer — '+questions[j][1]+'  '))+questions[j][4];
  });
  feedback.innerHTML='<div class="reflection"><strong>'+t('答對 ','Score ')+score+' / 3 · '+book[1]+'</strong><p>'+t('親子分享　','Talk about it — ')+book[6]+'</p></div><a class="homelink" href="'+(id===9?'#':'#'+(id+2))+'">'+(id===9?t('返回書架','Stories'):t('下一篇','Next story'))+' →</a>';
  feedback.scrollIntoView({block:'nearest'});
 };
}
addEventListener('hashchange',render);render();
})();

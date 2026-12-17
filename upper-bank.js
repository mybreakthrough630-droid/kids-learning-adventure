function upperRows(i,d){
 const rows=new Map(),hard=d>=3;
 for(let k=0;k<12;k++)for(let j=0;j<12;j++){
 const n=people[k],pron=['she','he','she','he','she','he','she','he','she','he','she','he'][k],pl=k%2===1,s=pl?n+' and '+people[(k+2)%12]:n;
 const was=pl?'were':'was',is=pl?'are':'is',has=pl?'have':'has';
 const [v,vs,ing,past,obj]=actions[j],pp=['played','read','washed','made','written','drawn','ridden','eaten','sung','studied','watched','taken'][j];
 const sub=pl?'They':'The child',when=['yesterday','last week','last Sunday'][k%3];
 function q(text,a,b,c,hint='',why=tips[i]){
 const sentence=text.replace('_','['+a+']');
 const options=[...new Set([a,b,c])];
 rows.set(text+hint,{i,sentence,answer:a,options,why:why+' 正確用法是 '+a+'。',hint:bilingual(hint),pattern:text.replace(s,'#').replace(n,'#')});
 }
 switch(i){
 case 24:q(s+' _ '+ing+' '+obj+(hard?' when the bell rang.':' at four yesterday.'),was,pl?'was':'were','be','用過去進行式描述當時的動作。',s+' 是'+(pl?'複數':'單數')+'主語。');break;
 case 25:q(s+(hard?' won’t':' will')+' _ '+obj+' tomorrow.',v,vs,ing,'','will 和 won’t 後接原形。');break;
 case 26:{
 const a=['bring a poster','bring a pet','use a camera','bring a snack','wait outside','use the side door','bring a pencil','wear a badge','bring a phone','arrive early','wear trainers','bring a towel'][j];
 const idx=(k+j)%(hard?4:2);
 q(s+' _ '+a+'.',['must','should','must not','should not'][idx],['should','must','should not','must not'][idx],idx<2?'must not':'must',['規定必須做','只是建議做','明文禁止','只是勸告不要做'][idx],['規定要遵守。','提出建議。','禁止做某事。','建議避免這樣做。'][idx]);break;}
 case 27:{
 const [adj,adv,act]=[['soft','softly','sings'],['quiet','quietly','reads'],['careful','carefully','paints'],['happy','happily','smiles'],['brave','bravely','acts'],['clear','clearly','speaks'],['polite','politely','answers'],['patient','patiently','waits'],['gentle','gently','sings'],['cheerful','cheerfully','laughs'],['good','well','swims'],['graceful','gracefully','dances']][j];
 q(n+' '+act+' _'+(hard?' during the lesson.':'.'),adv,adj,'very '+adj,'用標準副詞修飾動作。',act+' 是動作，要用副詞。');break;}
 case 28:{
 const m=(k+j)%(hard?4:2);
 q(s+' _ '+(pl?v:vs)+' '+obj+'.',['always','never','sometimes','usually'][m],['never','always','always','never'][m],m<2?'sometimes':'always',['每一次都做','從來不做','偶爾做，並非經常','通常做，偶爾例外'][m],'頻率詞放在一般動詞前。');break;}
 case 29:{
 const [t,a]=[['noon','at'],['Monday','on'],['May','in'],['six','at'],['Friday','on'],['July','in'],['night','at'],['Sunday morning','on'],['the evening','in'],['midnight','at'],['12 May','on'],['the afternoon','in']][j];
 q(s+(hard?' will arrive':' arrived')+' _ '+t+'.',a,...['at','on','in'].filter(x=>x!==a),'',lessons[i][2]);break;}
 case 30:{
 const [owner,a,b]=[['me','mine','my'],['you','yours','your'],['us','ours','our'],['them','theirs','their'],['my sister','hers','her'],['my friends','theirs','their']][j%6];
 const thing=['bag','bike','book','map','tent','ball','kite','boat','coat','pen','watch','hat'][k];
 q('The '+thing+' belongs to '+owner+'. '+(hard?'Is this _ '+thing+'?':'It is _.'),hard?b:a,hard?a:b,owner===a||owner===b?'we':owner,'依照第一句的物主填寫。',hard?'後面還有名詞。':'後面沒有名詞。');break;}
 case 31:{
 const noun=['water','apples','bread','books','rice','eggs','flour','pears','sugar','pencils','milk','bananas'][j];
 const a=hard?(j%2?'a few':'a little'):(j%2?'many':'much');
 q(hard?n+' has _ '+noun+' left.':'How _ '+noun+' does '+n+' need?',a,hard?(j%2?'a little':'a few'):(j%2?'much':'many'),hard?'a':'a little','',j%2?'這是可數複數。':'這裏按分量計。');break;}
 case 32:q(hard?s+' '+has+' already _ '+obj+'.':s+' _ already '+pp+' '+obj+'.',hard?pp:has,hard?ing:pl?'has':'have',hard?vs:'having','用現在完成式。',hard?'have 或 has 後接過去分詞。':s+' 要配 '+has+'。');break;
 case 33:{
 const t=['Monday','three days','May','two weeks','noon','ten minutes','last year','six years','2019','a month','childhood','a long time'][j];
 q(s+' '+has+(hard?' known my sister':' lived here')+' _ '+t+'.',j%2?'for':'since',j%2?'since':'for','ago','',j%2?'這是一段時間。':'這是開始的時間。');break;}
 case 34:q(hard?'If '+s+' '+(pl?v:vs)+' '+obj+', I will _ a photo.':'If '+s+' _ '+obj+', I will smile.',hard?'take':pl?v:vs,hard?'takes':pl?vs:v,hard?'taking':'will '+v,'用第一類條件句。',hard?'結果部分 will 後用原形。':'條件部分用一般現在式，注意主語。');break;
 case 35:{
 const [t,a]=[['child','who'],['book','which'],['room','where'],['woman','who'],['toy','which'],['park','where'],['man','who'],['clock','which'],['library','where'],['teacher','who'],['bag','which'],['school','where']][j];
 q(n+(hard?' showed us the ':' knows the ')+t+' _ '+(a==='who'?'won the prize.':a==='which'?'was on the table.':'we met.'),a,...['who','which','where'].filter(x=>x!==a),'',a==='who'?'描述人物。':a==='which'?'描述物件。':'描述見面的地方。');break;}
 case 36:{
 const [lead,a]=[['enjoys',ing],['hopes','to '+v],['plans','to '+v],['finished',ing]][(k+j)%(hard?4:2)];
 q(n+' '+lead+' _ '+obj+'.',a,v,a===ing?'to '+v:ing,'',lead+' 後面接 '+(a===ing?'動詞 ing 形式。':'to 加原形。'));break;}
 case 37:{
 const adj=(hard?['tall','strong','fast','old','brave','fit','quick','patient','careful','calm','confident','skilled']:['short','weak','slow','young','tired','busy','late','nervous','ill','shy','sleepy','hungry'])[j];
 q(n+' is _ '+(hard?'to join the team.':'for this activity.'),hard?adj+' enough':'too '+adj,hard?'enough '+adj:adj+' too',hard?'too '+adj:adj+' enough',(hard?'程度足夠。':'程度過高。')+' 提示字 '+adj,hard?'enough 放在形容詞後。':'too 放在形容詞前。');break;}
 case 38:{
 const neg=hard&&j%2;
 const who=pl?'they':k===0||k===2||k===4||k===8||k===10?'she':'he';
 const person=pl?s:who==='she'?'My sister':'My brother';
 q(person+(neg?' cannot ':' can ')+v+' '+obj+', _?',(neg?'can ':'can’t ')+who,(neg?'can’t ':'can ')+who,'did '+who,'',neg?'前面是否定，尾巴用肯定。':'前面是肯定，尾巴用否定。');break;}
 case 39:{
 const [who,a]=[['I','myself'],['He','himself'],['She','herself'],['We','ourselves'],['They','themselves'],['The boys','themselves']][k%6];
 q(who+' '+(j===0?'solved the puzzle':past+' '+obj)+' by _.',a,a==='myself'?'ourselves':'myself',a==='himself'?'herself':'himself','表示靠自己完成。',who+' 要配相應的反身代名詞。');break;}
 case 40:{
 const [thing,part]=[['book','written'],['house','built'],['cake','made'],['letter','sent'],['photo','taken'],['car','washed'],['room','cleaned'],['song','recorded'],['door','painted'],['window','broken'],['bike','fixed'],['picture','drawn']][j];
 q('The '+thing+(pl?'s':'')+' _ '+part+' '+['yesterday','last week','last month','on Monday','last year','two days ago'][Math.floor(k/2)]+'.',was,pl?'was':'were',is,'用過去式被動語態。',pl?'複數配 were。':'單數配 was。');break;}
 case 41:{
 const [aux,a]=hard&&j%2?['can','could']:['will','would'];
 q(n+' said, “I '+aux+' '+v+' '+obj+'.” '+(pron==='she'?'She':'He')+' said that '+pron+' _ '+v+' '+obj+'.',a,aux,'are','請將時態後移。',aux+' 後移成 '+a+'。');break;}
 case 42:q(hard?'If '+n+' had more time, '+pron+' _ '+v+' '+obj+'.':'If '+n+' _ more time, '+pron+' would '+v+' '+obj+'.',hard?'would':'had',hard?'will':'has',hard?'did':'have','想像目前沒有足夠時間，用第二類條件句。',hard?'假想結果用 would 加原形。':'假設部分用過去式。');break;
 case 43:q(hard?'By the time I arrived, '+s+' had already _ '+obj+'.':s+' _ already '+pp+' '+obj+' by noon yesterday.',hard?pp:'had',hard?ing:'has',hard?vs:'have','用過去完成式強調較早完成的動作。','過去完成式用 had 加過去分詞。');break;
 case 44:{
 const pair=[['the rain','it rained'],['the cold','it was cold'],['the heat','it was hot'],['the wind','it was windy'],['the noise','it was noisy'],['the fog','it was foggy']][j%6];
 q('_ '+pair[j%2]+', '+n+(hard?' finished the race.':' went outside.'),j%2?'Although':'Despite',j%2?'Despite':'Although','But','表示「雖然」。',j%2?'後面是完整句子。':'後面是名詞組。');break;}
 case 45:{
 const item=['shop','bus','station','school','museum','library','train','pool','café','bank','cinema','park'][j];
 const a=hard?'the '+item+' opens':'the '+item+' is';
 if(hard&&[1,6].includes(j))break;
 q(n+' asks, “'+(k%2?'Do you know ':'Could you tell me ')+(hard?'when ':'where ')+'_?”',a,hard?'does the '+item+' open':'is the '+item,hard?'the '+item+' open':'the '+item+' are','詢問地點或時間 · '+item,lessons[i][2]);break;}
 case 46:{
 const [x,y]=[['tea','juice'],['rice','bread'],['red','blue'],['cats','dogs'],['books','games'],['pears','plums'],['swimming','skating'],['music','art'],['tennis','football'],['apples','oranges'],['spring','summer'],['fish','chicken']][j];
 const m=(j+k)%3;
 q(n+' likes '+['either','neither','both'][m]+' '+x+' _ '+y+'.',['or','nor','and'][m],['nor','and','or'][m],['and','or','nor'][m],'','固定配搭是 '+['either ... or','neither ... nor','both ... and'][m]+'。');break;}
 case 47:{
 const m=(j+k)%3;
 if(past===v)break;
 q('Here is a note about '+n+'. '+(pron==='she'?'She':'He')+' _ '+obj+' '+['yesterday','right now','every Monday'][m]+'.',[past,'is '+ing,vs][m],[vs,past,ing][m],[ing,v,v][m],'按第二句的時間選時態。',['已完成的往事。','眼前進行中的事。','重複的習慣。'][m]);break;}
 }
 }
 return [...rows.values()];
}

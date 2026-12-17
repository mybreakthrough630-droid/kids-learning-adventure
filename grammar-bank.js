'use strict';
lessons.push(
 ['Some / any','數量和否定','肯定句常用 some。一般疑問句和否定句常用 any。禮貌地請人吃東西時，問句也可以用 some。','We have [some] bread.','我們有一些麵包。','We do not have [any] milk.','我們一點牛奶也沒有。'],
 ['How much / many','可數和不可數','數得出多少個，用 How many 加複數名詞。問水、米等的分量，用 How much。留意 two cups of water 數的是杯。','[How many] apples do we need?','數蘋果的個數。','[How much] water do we need?','問水的分量。'],
 ['Comparatives','比較兩樣事物','比較兩者，短形容詞常加 er，再用 than。big 變 bigger，heavy 變 heavier。較長的形容詞可在前面加 more。','The red bag is [bigger] than mine.','紅袋比我的大。','This book is [more interesting] than that one.','這本書比較有趣。'],
 ['Superlatives','找出最突出的一個','比較一組人或物，用 the 加最高級。通常加 est，長形容詞常用 most。good 的最高級是 best。','This is the [tallest] tree in the park.','這是公園裏最高的樹。','This is the [best] cake of the three.','三個蛋糕之中，這個最好。'],
 ['Past verbs','不規則過去式','過去發生並已完成的事，有些動詞會變樣，例如 eat 變 ate，see 變 saw。加上 did 或 did not 後要用原形。','We [saw] a fox yesterday.','昨天我們看見一隻狐狸。','Did you [see] it too?','Did 已表示過去，see 用原形。'],
 ['Going to','我的計劃','說出計劃，用 am、is 或 are 加 going to，再加動詞原形。問句把 am、is 或 are 放在主語之前。','I [am] going to make a kite.','我打算做風箏。','Are they going to [play] outside?','他們打算到外面玩嗎？'],
 ['Object pronouns','動作的對象','動詞或介詞後用受格。I、he、she、we、they 分別變成 me、him、her、us、them。it 和 you 不變。','Dad calls [me] every day.','爸爸每天打電話給我。','We play with [them].','我們跟他們玩。'],
 ['Time detectives','時態小偵探','先找時間線索。習慣用一般現在式，正在進行用 be 加動詞 ing，已完成的往事用過去式。再檢查主語。','She [walks] to school every day.','每天的習慣，動詞加 s。','She [walked] to school yesterday.','昨天已完成，動詞用過去式。']
);
const tips=[
 '看發音，不只看字母。hour 的 h 不發音，用 an hour。unicorn 以 /j/ 開頭，用 a unicorn。',
 '有些複數很特別，例如 child → children、mouse → mice。以輔音字母加 y 結尾的 baby 變 babies。',
 '兩個名字用 and 連起來，通常用 they。先找出代名詞指的是誰。',
 '遇到長主語，找出中心名詞。The key to the doors 只有一把鑰匙，所以用 is。',
 'these 和 those 後面的名詞要用複數。位置可留意 here 和 over there。',
 '不要被後面的物品數量影響。She has two books. They have one book.',
 'on 也可指貼在牆上。The picture is on the wall.',
 'Can 放到句首是問句。Can she swim? 回答 Yes, she can. 或 No, she cannot.',
 'study 的 y 前是輔音字母，第三人稱單數改成 studies。play 只加 s。',
 '否定句用 do not 或 does not 加動詞原形。He does not eat meat.',
 'write 去 e 加 ing，變 writing。swim 雙寫 m 再加 ing，變 swimming。',
 '不可數名詞用單數動詞。There is some water. 但 two bottles 是複數。',
 'we 的物主形容詞是 our，they 的是 their。看物主，別看物件。',
 '問原因用 Why，問方法用 How。留意回答是否以 Because 或 By 開頭。',
 'because 引出原因，so 引出結果。一個句子通常只需要其中一個。',
 '一般過去式問句用 Did 加原形。Did he go? 否定句用 did not go。',
 'some 和 any 都能修飾不可數名詞。要表達「一點也沒有」，用 not ... any。',
 '留意第一個名詞。How many bags of rice? 數袋數。How much rice? 問米的分量。',
 'good → better，bad → worse。不要在 better 前再加 more。',
 '以 y 結尾的 easy 變 easiest。bad 的最高級是 worst。',
 'read 的過去式拼法相同，讀音像 red。write 的過去式是 wrote。',
 '計劃的否定式把 not 放在 be 後面。She is not going to swim.',
 '一個人和我一起作為對象時用 us。介詞 with 後也要用受格。',
 '先圈出時間，再判斷動作是否正在進行。句中已有 did 時，後面的動詞要用原形。'
];
const people=['Amy','Ben','Grace','Tom','Lily','Max','Jo','Sam','Eva','Dan','Ruby','Leo'];
const subjects=['I','You','We','They','He','She','My brother','The twins','Our teacher','My friends','Anna and Jack','My sister'];
const actions=[
 ['play','plays','playing','played','chess'],['read','reads','reading','read','a story'],['wash','washes','washing','washed','the dishes'],['make','makes','making','made','a kite'],['write','writes','writing','wrote','a letter'],['draw','draws','drawing','drew','a horse'],['ride','rides','riding','rode','a bike'],['eat','eats','eating','ate','a peach'],['sing','sings','singing','sang','a song'],['study','studies','studying','studied','English'],['watch','watches','watching','watched','a film'],['take','takes','taking','took','a photo']
];
const forms=[
 ['apple','apples'],['orange','oranges'],['egg','eggs'],['umbrella','umbrellas'],['owl','owls'],['elephant','elephants'],['box','boxes'],['bus','buses'],['dish','dishes'],['toy','toys'],['book','books'],['kite','kites'],
 ['child','children'],['mouse','mice'],['baby','babies'],['leaf','leaves'],['tooth','teeth'],['foot','feet'],['goose','geese'],['city','cities'],['watch','watches'],['potato','potatoes'],['tomato','tomatoes'],['peach','peaches']
];
const lower=s=>s[0].toLowerCase()+s.slice(1);
const inside=s=>s==='I'||s.startsWith('Anna')?s:lower(s);
const cap=s=>s[0].toUpperCase()+s.slice(1);
function makeRows(i,d){
 const out=new Map();
 function add(text,answer,choices,why,hint=''){
  const sentence=text.replace('_','['+answer+']');
  const options=[...new Set([answer,...choices])];
  out.set(text+hint,{i,sentence,answer,options,why,hint:bilingual(hint),pattern:text.replace(/\b(Amy|Ben|Grace|Tom|Lily|Max|Jo|Sam|Eva|Dan|Ruby|Leo|Jack|Paul)\b/g,'#')+hint});
 }
 const advanced=d>=3;
 for(let k=0;k<12;k++)for(let j=0;j<12;j++){
  const name=i===14?['Amy','Ben','Grace','Tom','Lily','Max','Eva','Dan','Ruby','Leo','Jack','Paul'][k]:people[k],s=subjects[k],sub=inside(s),single=[4,5,6,8,11].includes(k);
  const be=k===0?'am':single?'is':'are';
  const [v,vs,ing,past,obj]=actions[j],verb=single?vs:v;
  const [one,many]=forms[j+(advanced&&i===1?12:0)];
  const time=['every day','on Sundays','every week','every Friday'][(j+k)%4];
  const pastTime=['yesterday','last Monday','last week','last Saturday'][k%4];
  const present=['am','is','are'],baseWhy='主語是 '+s+'，所以用 ';
  switch(i){
  case 0:{
   const noun=advanced?['orange umbrella','unusual toy','old watch','useful tool','unicorn','yellow umbrella','empty box','English book','red apple','orange kite','small egg','ice cream cone'][j]:forms[j][0];
   const an=advanced?[0,1,2,6,7,9,11].includes(j):j<6;
   add([name+' can see _ '+noun+'.',name+' draws _ '+noun+'.','Look! There is _ '+noun+' near '+name+'.','Can '+name+' draw _ '+noun+'?'][k%4],an?'an':'a',['a','an'],noun.split(' ')[0]+' 以'+(an?'元音':'輔音')+'開頭。');break;
  }
  case 1:{
   const num=['one','two','three','four','five','one','two','one','three','one','four','one'][k],word=num==='one'?one:many;
   add([name+' draws ',name+' sees ','Can '+name+' draw ','Look! '+name+' can see '][k%4]+num+' _'+(k%4===2?'?':'.'),word,[one,many],num==='one'?'one 配單數 '+one+'。':one+' 的複數是 '+many+'。','名詞原形 '+one);break;
  }
  case 2:{
   const [who,pron]=[['my brother','He'],['my sister','She'],['my cousins','They'],['my father','He'],['my mother','She'],['my parents','They']][j%6];
   if(j<6)add((advanced?name+' is standing next to ':name+' is with ')+who+'. _ '+(pron==='They'?'are':'is')+' smiling.',pron,['He','She','They','It'],who+' 用 '+pron+'。','空格指 '+who+'。');
   else add(name+(advanced?' has just drawn the ':' points to the ')+(k%2?forms[j][1]:forms[j][0])+'. _ '+(k%2?'are':'is')+(advanced?' blue.':' over there.'),k%2?'They':'It',['It','They','We'],k%2?'多個物件用 They。':'一件物件用 It。','空格指 '+(k%2?forms[j][1]:forms[j][0])+'。');break;
  }
  case 3:case 15:{
   if(i===15&&j%2===0&&past!==v){
    if(advanced)add('Did '+sub+' _ '+obj+' '+pastTime+'?',v,[past,v,ing],'Did 已表示過去，後面用 '+v+'。');
    else add(s+' _ '+obj+' '+pastTime+'.',past,[verb,past,ing],pastTime+' 表示過去，用 '+past+'。');
    break;
   }
   const old=i===15,adj=['happy','hungry','tired','at home','in the garden','at the zoo','in the library','ready','at the park','busy','at school','in the kitchen'][j];
   const who=advanced?['The boy with two dogs','The girls in my class','My friend from London','The children next door','The man in blue','The twins with red hats','The teacher with three books','My friends from school','The girl with two cats','The boys in my class','The woman in red','The children from London'][k]:s;
   const a=advanced?(k%2?'are':'is'):be,ans=old?(a==='are'?'were':'was'):a;
   add(who+' _ '+(j%3===1?'not ':'')+adj+(old?' '+pastTime: ' now')+'.',ans,old?['was','were']:present,'主語 '+who+' 在'+(old?'過去':'現在')+'式配 '+ans+'。');break;
  }
  case 4:{
   const near=k%2===0,plural=k%4>=2;
   const ans=near?(plural?'These':'This'):(plural?'Those':'That');
   add('_ '+(plural?'are the '+many:'is the '+one)+(near?' right here':' over there')+(advanced?' by the '+['gate','bench','window'][Math.floor(k/4)]:'')+'.',ans,['This','That','These','Those'],(near?'近處':'遠處')+(plural?'多個':'一個')+'用 '+ans+'。',near?'指近處。':'指遠處。');break;
  }
  case 5:{
   const what=['a camera','two pencils','a blue cap','a dog','a sister','three notebooks','a new friend','a lunch box','a football','a pet rabbit','a question','a map'][j];
   const a=single?'has':'have';
   add((advanced?['My sisters','My brothers','My cousins','My parents','The boy in my class','The girl in red','My father','The twins','The teacher in blue','The girls','The boys','The child next door'][k]:s)+' _ '+what+'.',a,['has','have'],(single?'第三人稱單數':'I、you 或複數主語')+'用 '+a+'。');break;
  }
  case 6:{
   const things=['ball','toy','key','coin','ring','pen','sock','card','shell','marble','button','leaf'];
   const [prep,place,zh]=[['in','box','盒裏'],['on','desk','書桌上'],['under','chair','椅子下面'],['in','bag','袋裏'],['on','bed','床上'],['under','table','桌子下面'],['in','basket','籃裏'],['on','shelf','架上'],['under','sofa','沙發底下'],['in','drawer','抽屜裏'],['on','mat','地墊上'],['under','bench','長椅下面']][j];
   add((advanced?name+' finds the ':'The ')+things[k]+(advanced?'':' is')+' _ the '+place+'.',prep,['in','on','under'],zh+'用 '+prep+'。','位置在'+zh+'。');break;
  }
  case 7:case 9:case 21:{
   const opts=[v,vs,ing],why='這裏要用動詞原形 '+v+'。';
   if(i===7){
     if(advanced)add('Can '+sub+' '+v+' '+obj+'? — '+(j%2?'No, ':'Yes, ')+(['you','I','we','they','he','she','he','they','our teacher','they','they','she'][k])+' _.',j%2?'cannot':'can',['can','cannot','does'],'用 can 發問，肯定用 can，否定用 cannot。');
     else add(s+(k%2?' can':' cannot')+' _ '+obj+'.',v,opts,'can 或 cannot 後用原形 '+v+'。');
    }
   if(i===9){
    const aux=single?'Does':'Do';
    if(advanced)add(j%2?aux+' '+sub+' _ '+obj+' '+time+'?':s+' '+lower(aux)+' not _ '+obj+' '+time+'.',v,opts,why);
    else add('_ '+sub+' '+v+' '+obj+'?',aux,['Do','Does'],baseWhy+aux+'。');
   }
   if(i===21){
    if(advanced)add(j%2?cap(be)+' '+sub+' going to _ '+obj+' tomorrow?':s+' '+be+' not going to _ '+obj+' tomorrow.',v,opts,why);
    else add(s+' _ going to '+v+' '+obj+' tomorrow.',be,present,baseWhy+be+'。');
   }break;
  }
  case 8:case 10:case 23:{
   const mode=i===8?0:i===10?1:(k+j)%3;
   if(mode===0)add((advanced&&i===8?['My friends','The boys','The girls','My cousins','The boy next door','The girl in blue','My sister','The twins','Our teacher','The children','My parents','My brother'][k]:s)+' _ '+obj+' '+time+'.',verb,[v,vs,ing],time+' 表示習慣，'+(single?'第三人稱單數用':'這個主語配原形 ')+verb+'。');
   if(mode===1){
    if(i===10&&!advanced)add(s+' _ '+ing+' '+obj+' now.',be,present,baseWhy+be+'。');
    else add(s+' '+be+' _ '+obj+' right now.',ing,[v,vs,ing],'正在進行，用 '+be+' '+ing+'。');
   }
   if(mode===2&&past!==v)add(s+' _ '+obj+' '+pastTime+'.',past,[verb,ing,past],pastTime+' 表示過去，用 '+past+'。');break;
  }
  case 11:{
   const plural=k%2,place=['in the picture','on the card','in the story','in the book','on the poster','in the drawing'][Math.floor(k/2)];
   const what=(plural?'two '+many:'one '+one)+' '+place;
   if(advanced)add('_ there '+what+'?',plural?'Are':'Is',['Is','Are'],plural?'two 配 Are。':'one 配 Is。');
   else add('There _ '+what+'.',plural?'are':'is',['is','are'],plural?'two 配 are。':'one 配 is。');break;
  }
  case 12:{
   const [owner,a]=[['me','my'],['you','your'],['my brother','his'],['my sister','her'],['us','our'],['them','their']][k%(advanced?6:4)];
   const item=['bike','book','bag','ball','pen','kite','hat','watch','tent','boat','camera','map'][j];
   const lead=['This '+item+' belongs to '+owner+'. It is _ '+item+'.','That '+item+' belongs to '+owner+'. Can you see _ '+item+'?','The '+item+' belongs to '+owner+'. Please look after _ '+item+'.'][Math.floor(k/(advanced?6:4))];
   add(lead,a,advanced?['my','your','his','her','our','their']:['my','your','his','her'],'物主是 '+owner+'，名詞前用 '+a+'。');break;
  }
  case 13:{
   const [text,a,why]=[
    ['_ is '+name+'? — At school.','Where','問地方'],['_ is with '+name+'? — My sister.','Who','問人物'],['_ does '+name+' get up? — At seven.','When','問時間'],['_ does '+name+' eat for lunch? — Rice.','What','問食物'],
    ['_ does '+name+' go to school? — By bus.','How','問方法'],['_ is '+name+' smiling? — Because it is a holiday.','Why','問原因']
   ,['_ is '+name+' going? — To the library.','Where','問目的地'],['_ helps '+name+' with the dishes? — Dad.','Who','問人物'],['_ is the party? — On Friday.','When','問時間'],['_ is in the box? — A toy car.','What','問物件'],
    ['_ does '+name+' get to the pool? — By train.','How','問方法'],['_ is '+name+' wearing a coat? — Because it is cold.','Why','問原因']
   ][j];
   if(!advanced&&['How','Why'].includes(a))break;
   add(text,a,advanced?['Who','What','Where','When','How','Why']:['Who','What','Where','When'],why+'用 '+a+'。');break;
  }
  case 14:{
   const [a,b]=[['is hungry','eats a sandwich'],['is hot','opens the window'],['is tired','takes a nap'],['is cold','puts on a coat']][j%4];
   if(j<4&&advanced)add(name+' '+a+', _ '+(['Amy','Grace','Lily','Eva','Ruby'].includes(name)?'she':'he')+' '+b+'.','so',['so','but','because'],'so 引出結果。','表示「所以」。');
   else if(j<4)add(name+' '+b+' _ '+(['Amy','Grace','Lily','Eva','Ruby'].includes(name)?'she':'he')+' '+a+'.','because',['because','but','and'],'because 後面說原因。','用連接詞引出原因。');
   else if(j<8)add(name+' likes '+['apples','cats','books','cakes'][j%4]+' _ '+['pears','dogs','comics','biscuits'][j%4]+'.','and',['and','but','because'],'and 連接兩樣都喜歡的東西。','兩樣都喜歡。');
   else add(name+' can '+['swim','sing','read','skate'][j%4]+' _ cannot '+['dive','dance','write','ski'][j%4]+'.','but',['but','because','so'],'but 表示前後對比。','表示「但是」。');break;
  }
  case 16:case 17:{
   const mass=['rice','milk','water','bread','juice','flour'],count=['apples','eggs','carrots','oranges','pears','bananas'];
   const noun=j<6?mass[j]:count[j-6];
   if(i===16){
    const neg=k%2===0;
    const line=advanced&&k<6?(neg?'Did '+name+' buy _ '+noun+'? — No, none at all.':name+' bought _ '+noun+' for the picnic.'):name+(neg?' does not have':' has')+' _ '+noun+'.';
    add(line,neg?'any':'some',['some','any'],neg?(line.startsWith('Did')?'一般查詢有沒有，用 any。':'完全沒有用 not ... any。'):'肯定句表示有一些，用 some。',neg?(line.startsWith('Did')?'一般查詢，不預設有買。':'一點也沒有。'):'有一些。');
   }else{
    const unit=['bags','bottles','cups','loaves','glasses','bags'][j];
    const thing=advanced&&j<6&&k%2?unit+' of '+noun:noun;
    const a=thing===noun&&j<6?'How much':'How many';
    add('_ '+thing+[' does '+name+' need?',' did '+name+' buy?',' should '+name+' bring?',' can '+name+' carry?'][k%4],a,['How many','How much'],thing.split(' ')[0]+(a==='How many'?' 可以逐個數。':' 在此表示分量。'));
   }break;
  }
  case 18:case 19:{
   const [thing,adj,more,most]=[
    ['tree','tall','taller','tallest'],['rope','long','longer','longest'],['bag','heavy','heavier','heaviest'],['box','big','bigger','biggest'],['road','wide','wider','widest'],['house','small','smaller','smallest'],['book','interesting','more interesting','most interesting'],['painting','beautiful','more beautiful','most beautiful'],['watch','expensive','more expensive','most expensive'],['question','easy','easier','easiest'],['cake','good','better','best'],['film','bad','worse','worst']
   ][j];
   const who=k<3?['I','We','They'][k]:name;
   if(!advanced&&j>=6)break;
   if(i===18)add(['This '+thing+' is _ than that one.','Is this '+thing+' _ than the other one?','The first '+thing+' is _ than the second one.',name+' thinks this '+thing+' is _ than that one.'][k%4],more,[adj,more,most],'than 比較兩者，'+adj+' 變 '+more+'。');
   else add([who+' chose the _ '+thing+' of the three.',who+' found the _ '+thing+' of the three.','Which is the _ '+thing+' of the three?',who+' picked the _ '+thing+' of the three.'][k%4],most,[adj,more,most],'三者之中最突出，用 '+most+'。','選出三者之中「最」突出的一個。');break;
  }
  case 20:{
   const [base,then,noun]=[['eat','ate','a sandwich'],['see','saw','a bird'],['take','took','a photo'],['go','went','to the park'],['make','made','a cake'],['write','wrote','a poem'],['buy','bought','a pen'],['find','found','a shell'],['drink','drank','some water'],['draw','drew','a tree'],['sing','sang','a song'],['give','gave','a talk']][j];
   if(advanced)add(k%2?'Did '+sub+' _ '+noun+' yesterday?':s+' did not _ '+noun+' yesterday.',base,[base,then],'已有 did，動詞用原形 '+base+'。');
   else add(name+' _ '+noun+' '+pastTime+'.',then,[then,base],base+' 的過去式是 '+then+'。');break;
  }
  case 22:{
   const [person,a]=[['my sister','her'],['my brother','him'],['my friends','them'],['my cousin and me','us'],['my mother','her'],['my parents','them']][j%6];
   add((j===3||j===9?'My cousin and I were outside. ':'I saw '+person+'. ')+name+(advanced?' waved to':' greeted')+' _.',a,['him','her','them','us'],person+' 在此用受格 '+a+'。','指 '+person+'。');break;
  }
  }
 }
 return [...out.values()];
}

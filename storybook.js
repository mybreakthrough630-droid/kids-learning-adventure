// Each object uses the same local coordinates for painting and interaction.
(()=>{
const ink='#543748',red='#fc6461',gold='#ffc44a',mint='#55d5ac',blue='#59b8f7',pink='#ff90b9',cream='#fff4d2',violet='#a68aff',white='#fffef8';
const circle=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const rect=(x,y,w,h,c,r=8)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const p=(d,c='none')=>`<path d="${d}" fill="${c}"/>`;
const at=(x,y,s,art,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${art}</g>`;
const rep=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
const star=c=>p('M0 -32 10 -11 33 -9 16 7 20 31 0 19 -20 31 -16 7 -33 -9 -10 -11Z',c);
const heart=c=>p('M0 31Q-50 -5 -27 -23Q-13 -33 0 -16Q15 -33 27 -23Q50 -5 0 31Z',c);
const flower=c=>rep(6,i=>at(0,0,1,circle(0,-20,13,c),60*i))+circle(0,0,13,gold);
const eyes=()=>[-18,18].map(x=>circle(x,0,4,ink)+circle(x-1,-1,1,white)+`<ellipse cx="${x*1.4}" cy="10" rx="7" ry="4" stroke="none" fill="#ff96a1"/>`).join('')+p('M-6 6q6 9 12 0');
const pal=(c,bunny=false)=>[-26,26].map(x=>bunny?rect(x-11,-72,22,56,c,11)+rect(x-4,-63,8,32,pink,4):circle(x,-27,15,c)+circle(x,-27,7,pink)).join('')+rect(-40,-34,80,66,c,30)+eyes();
const cloud=p('M-34 14C-56 6 -42 -18 -26 -14C-16 -46 22 -38 25 -13C48 -19 56 14 32 14Z',white);
const leaf=c=>p('M0 31Q-52 -20 22 -32Q38 10 0 31Z',c)+p('M-6 34L12 -14');
const flag=c=>p('M-20 35V-34')+p('M-20 -33H32L15 -14L32 4H-20Z',c);
const tree=c=>rect(-7,0,14,40,'#cc8657')+p('M0 -48L-37 16H37Z',c);
const gift=c=>rect(-32,-15,64,48,c)+rect(-36,-23,72,16,c)+rect(-6,-23,12,56,gold,1)+p('M0 -23Q-41 -32 -20 -42Q-8 -47 0 -23Q8 -47 20 -42Q41 -32 0 -23Z',gold);
const fish=c=>p('M20 0L42 -23V23Z',c)+rect(-39,-23,65,46,c,23)+circle(-22,-4,4,ink)+p('M3 -6Q-13 7 7 13Z',gold);
const planet=c=>circle(0,0,29,c)+p('M-29 -4C-78 29 62 15 29 -12Q76 8 -8 20Q-70 19 -29 -4Z',gold)+circle(-9,-11,6,cream);
const candy=c=>p('M-18 0L-39 -19V19ZM18 0L39 19V-19Z',c)+circle(0,0,23,c)+p('M-15 -17L-3 23M0 -22L14 17');
const balloon=c=>p('M0 15Q-15 27 2 41')+rect(-24,-37,48,54,c,24)+circle(-9,-22,5,white);
const cake=c=>p('M-29 0H29L22 34H-22Z',gold)+p('M-28 7Q-45 -7 -24 -14Q-28 -25 -6 -28Q14 -42 21 -19Q50 -7 28 7Z',c)+circle(0,-32,7,red);
const mushroom=c=>rect(-13,1,26,35,cream)+p('M-38 9C-33 -46 33 -46 38 9Z',c)+circle(-13,-8,7,white)+circle(12,-15,5,white);
const sun=c=>rep(8,i=>at(0,0,1,p('M0 -29V-37'),45*i))+circle(0,0,23,c)+at(0,0,.65,eyes());
const sail=c=>p('M-40 10H40L27 30H-27Z',red)+p('M-3 6V-39L-32 6Z',c)+p('M4 6V-27L31 6Z',white);
const cottage=c=>rect(-42,-4,84,69,cream)+p('M-56 0L0 -54L56 0Z',c)+rect(-13,23,26,42,'#b97a50')+circle(0,7,10,blue);
const wheel=c=>circle(0,0,32,c)+circle(0,0,18,cream)+circle(0,0,5,ink);
const badge=[star(gold),heart(red),flower(pink),circle(0,0,25,blue)];
const sky=(top,land,h=265)=>`<defs><linearGradient id="sky" x2="0%" y2="100%"><stop stop-color="${top}"/><stop offset="1" stop-color="#fff2cd"/></linearGradient></defs>`+rect(-5,-5,610,410,'url(#sky)')+p(`M-5 ${h}Q130 ${h-60} 300 ${h}T605 ${h-10}V405H-5Z`,land)+rep(16,i=>at(16+i*39,295+(i*47)%98,.23,flower(i%2?white:gold)));
const hill=at(88,192,1.7,tree('#329c86'))+at(510,168,2,tree('#67be91'))+at(415,88,.83,cloud);
const space=rect(-5,-5,610,410,'#384580')+rep(59,i=>at((73*i)%600,(i*137)%400,.07+i%4*.04,star(cream)));
const table=rect(-5,260,610,150,'#eda264')+rep(4,j=>p('M0 '+(276+j*38)+'h600'));
const room=rect(-5,-5,610,410,'#ffe1ba')+rep(16,i=>rect(i*40,-5,18,300,'#ffd2ae',0))+rect(145,26,310,192,mint,35)+rect(157,38,286,168,'#b9f0ff',30)+at(243,112,1,cloud)+p('M300 38V206')+table;
const figs=(left,right)=>at(208,226,1.42,left,-8)+at(393,225,1.42,right,9);
const bear=pal('#e8a259'),rabbit=pal(white,true),panda=pal(white);
const pair=(name,x,y,a,b,s=1)=>({name,x,y,a,b,s});
const flip=(label,x,y,art,s)=>pair(label+'方向',x,y,art,'<g transform="scale(-1 1)">'+art+'</g>',s);
const duo=(name,x,y,art)=>pair(name+'數量',x,y,at(-20,0,.6,art)+at(20,0,.6,art),at(0,0,.6,art));
const colour=(name,x,y,fn,a,b,s)=>pair(name+'顏色',x,y,fn(a),fn(b),s);
const scenes=[
['星空火箭站',space+at(300,199,1.4,p('M-40 20L-76 80L-30 70H30L76 80L40 20Z',red)+p('M-42 67Q-58 -54 0 -112Q58 -54 42 67Z',white)+circle(0,-10,39,blue)+at(0,-8,.75,bear)+p('M-23 68Q-35 100 0 134Q35 100 23 68Z',gold)),
colour('行星',95,81,planet,pink,mint,1.45),duo('星星',470,56,star(gold)),pair('火箭標誌',300,257,badge[1],badge[0],.8),flip('太空旗',147,220,flag(mint)),colour('笑臉太陽',483,210,sun,gold,red),pair('月球圖案',408,337,heart(pink),flower(blue))],
['森林野餐日',sky('#87ddff','#97d97c')+hill+rect(85,269,430,115,red,19)+rep(9,i=>rect(105+i*45,273,19,106,'#ffb3ac'))+figs(rabbit,bear),
pair('天空',287,63,sun(gold),cloud),colour('蘑菇',62,331,mushroom,red,violet),duo('蛋糕',192,303,cake(pink)),flip('樹葉',523,93,leaf(mint)),pair('野餐禮物',396,328,gift(blue),cake(white)),colour('小花',538,275,flower,pink,blue)],
['小熊烘焙坊',room+at(300,189,1.52,bear)+rect(131,286,338,93,cream,40)+at(296,330,1,cake(pink)),
colour('左邊糖果',63,96,candy,red,blue),pair('窗上裝飾',349,80,star(gold),heart(pink),.82),duo('右邊糖果',518,156,candy(mint)),colour('左邊蛋糕',200,330,cake,white,violet),pair('右邊甜點',396,331,cake(mint),candy(red)),colour('禮盒',532,309,gift,red,blue)],
['雪山聖誕村',sky('#819bdf','#e5f6ff')+p('M0 250L180 51L340 246L460 85L604 256Z',white)+at(300,185,2,cottage(red))+at(115,203,1.4,tree(mint))+at(491,216,1.6,tree(mint))+at(235,305,1,panda),
duo('雲朵',64,70,cloud),pair('屋頂裝飾',300,78,star(gold),flower(pink),.74),flip('山頂旗',457,57,flag(red),.8),colour('左邊禮物',101,326,gift,blue,pink),colour('右邊禮物',376,330,gift,mint,red),pair('樹上裝飾',496,203,heart(pink),star(gold),.7)],
['珊瑚潛水艇',sky('#4da6ed','#fcda93',365)+rep(21,i=>circle(18+i*29,45+i*79%240,4+i%4*3,'#b8f5ff'))+rect(123,137,348,154,gold,75)+rect(230,99,123,40,red,13)+[bear,rabbit].map((a,i)=>at(220+150*i,213,1,circle(0,0,59,blue)+circle(0,0,50,'#b9f5ff')+at(0,5,.76,a))).join(''),
flip('左上小魚',99,85,fish(pink)),duo('右邊小魚',454,57,fish(gold)),colour('海星',535,317,star,red,violet),pair('潛艇徽章',295,216,heart(red),star(mint),.53),duo('珍珠',209,349,circle(0,0,24,white)),colour('左下小魚',59,243,fish,mint,red)],
['熱氣球之旅',sky('#6ccaff','#98dc8d',366)+at(102,228,1.5,cloud)+at(470,150,1,cloud)+p('M204 150L247 287H350L392 150')+rect(185,10,230,199,red,96)+rect(238,10,124,199,cream,60)+at(300,244,1.07,bear)+rect(231,277,138,77,'#ce8650',20),
pair('氣球圖案',300,100,heart(pink),star(gold),1.3),colour('吊籃花朵',300,313,flower,blue,pink,.76),duo('左上白雲',78,58,cloud),colour('右邊氣球',519,228,balloon,mint,red),flip('草地旗',132,329,flag(blue)),pair('太陽',482,65,sun(gold),cloud)],
['魔法樹菇屋',sky('#cbacff','#73c699')+hill+rect(183,152,236,175,cream,57)+at(300,110,3.6,p('M-42 10C-36 -39 36 -39 42 10Z',red)+circle(-24,-3,5,white)+circle(22,-6,6,white))+rect(242,210,116,116,'#aa6949',46)+at(300,282,.98,rabbit),
colour('屋頂圓點',285,82,c=>circle(0,0,28,c),white,gold),pair('門牌',300,178,flower(mint),heart(pink),.76),flip('左上樹葉',89,64,leaf(mint)),duo('右邊蘑菇',471,305,mushroom(pink)),pair('左邊花叢',127,328,flower(gold),mushroom(violet)),colour('右上星星',524,58,star,gold,pink)],
['帆船小碼頭',sky('#82d9ff','#4db4e7',220)+at(300,180,3.1,sail(cream))+at(250,186,.8,bear)+rep(9,i=>p('M'+(i*74)+' '+(280+i%3*30)+'q15 16 32 0t34 0')),
colour('太陽',84,67,sun,gold,red),duo('白雲',502,71,cloud),pair('船帆圖案',250,120,star(gold),heart(pink),.78),flip('小帆船',94,212,sail(mint)),flip('小魚',384,347,fish(pink)),colour('救生圈',514,240,wheel,red,violet)],
['玩具賽車場',sky('#89e5ff','#84cf77')+hill+rect(-6,291,615,115,'#8594a6')+rep(7,i=>rect(i*100,367,57,8,cream))+at(301,168,1.2,rabbit)+rect(132,196,337,97,red,41)+at(210,290,1.35,wheel(ink))+at(395,290,1.35,wheel(ink)),
flip('終點旗',495,74,flag(red)),duo('氣球',115,68,balloon(pink)),pair('車身圖案',301,243,star(gold),heart(white)),colour('後輪中心',210,290,c=>circle(0,0,19,c),blue,red),colour('路邊花朵',69,249,flower,pink,blue),pair('路旁玩具',528,322,gift(mint),mushroom(red))],
['中秋賞月夜',space+circle(300,116,97,'#ffefad')+at(390,100,1,cloud)+at(177,158,1.5,cloud)+table+figs(bear,rabbit)+rect(135,279,334,92,cream,45)+rep(2,i=>at(210+i*175,325,1.1,flower('#ed9c42')))+p('M69 0V80M532 0V120'),
colour('左邊燈籠',69,91,c=>rect(-34,-36,68,72,c,25)+p('M-18 -36H18M-18 36H18'),red,mint),pair('月亮上的圖案',289,83,star(gold),heart(pink)),colour('右邊燈籠',532,134,c=>rect(-31,-37,62,74,c,27),pink,gold),duo('桌上糖果',67,328,candy(red)),pair('月餅中間花紋',385,325,star(cream),heart(red),.57),colour('禮物',525,309,gift,mint,violet)]
];
for(const [title,background,...parts] of scenes){
 const image=side=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" stroke="${ink}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${background}${parts.map(o=>at(o.x,o.y,o.s,o[side])).join('')}</svg>`);
 window.AdventureData.scenes.push({title,intrinsic:true,image:image('a'),changedImage:image('b'),items:parts.map(({x,y,name,s})=>({name,x:x/6,y:y/4,w:Math.max(12,16*s),h:Math.max(17,23*s)}))});
}
})();

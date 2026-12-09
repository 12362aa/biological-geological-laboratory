import {auxinResponse,posteriorEffect,thyroidEffect,calciumResponse,adrenalResponse,glucoseResponse,glandRoute,pituitaryTarget,growthEffect,gonadHormone,digestiveHormone} from '../science/chapter2.js';
import {P,E,C,L,T,call,arrow,plate,leafShape,vessel,redCell} from './bio12-art.js';
const purple='#95749c',gold='#d2ab59';
const flow=(points,p,color,n=7,r=3)=>{let out='';for(let i=0;i<n;i++){const q=(p+i/n)%1,segment=q*(points.length-1),j=Math.min(points.length-2,Math.floor(segment)),f=segment-j;out+=C(points[j][0]+(points[j+1][0]-points[j][0])*f,points[j][1]+(points[j+1][1]-points[j][1])*f,r,color);}return out;};
const group=(x,y,scale,b)=>`<g transform="translate(${x} ${y}) scale(${scale})">${b}</g>`;

function kidney(x,y,scale=1){let b=P('M-4-98C-72-103-111-44-98 25Q-78 109-13 101C33 94 45 48 12 19Q-24 1 8-29C38-58 31-87-4-98Z','url(#b12-flesh)','#875b6b',3)+P('M-6-75Q-68-71-72-20Q-82 67-12 79L-36 31-21 11-37-14Z','#d7aa97','#a57779',2);
 for(let i=0;i<7;i++){const a=(-130+i*38)*Math.PI/180,xx=-19+Math.cos(a)*48,yy=5+Math.sin(a)*67;b+=P(`M${xx} ${yy}l${-Math.cos(a)*26+Math.sin(a)*12} ${-Math.sin(a)*32-Math.cos(a)*12}l${Math.cos(a)*10-Math.sin(a)*24} ${Math.sin(a)*15+Math.cos(a)*24}Z`,'#a1747c','#c89c91',1);}
 b+=P('M-11-18Q-39 9-12 29L33 46 37 116','none','#e1c99e',9)+vessel('M-2-2L68-8',9)+P('M-1 11L68 21','none','#6e9db0',7);return group(x,y,scale,b);}
function liver(x,y,scale=1){let b=P('M-106-36Q-93-77-19-75L107-49Q131-15 76 16L-17 65Q-91 67-106-36Z','url(#b12-flesh)','#885561',3)+P('M-12-70L-19 54','none','#a16d73',2);
 for(let i=0;i<16;i++){const xx=-89+(i*41)%179,yy=-47+(i*29)%76;b+=P(`M${xx} ${yy}l7-4 7 5-1 8-7 4-7-5Z`,'none','#9b666d',.7);}
 b+=P('M5 19Q45-5 74-23M5 19L28-39M5 19L-68-22','none','#b78c84',2);return group(x,y,scale,b);}
function thyroid(x,y,scale=1,back=false){let b=P('M-65-118Q0-144 65-118L57-86H-57Z','#d2b197','#a28b76',2)+P('M-24-90H24V134H-24Z','#d1b794','#aa9479',2);for(let i=0;i<11;i++)b+=P(`M-24 ${-82+i*19}Q0 ${-74+i*19} 24 ${-82+i*19}`,'none','#b09d82',4);
 const outline='M-26-71Q-61-111-97-66Q-120-18-94 54Q-80 95-51 71L-15 31H15L51 71Q80 95 94 54Q120-18 97-66Q61-111 26-71L15-14H-15Z';b+=P(outline,'url(#b12-flesh)','#975e71',3);
 for(const sign of[-1,1])for(let row=0;row<7;row++)for(let col=0;col<3;col++){const xx=sign*(45+col*16),yy=-60+row*19+(col%2)*6;if(row===0&&col===0)continue;b+=E(xx,yy,7,8,'#c88788','stroke="#a56d7d" stroke-width=".7"')+C(xx-1,yy,2,'#dcb3a4');}
 b+=vessel('M-112-96Q-118 0-108 104',8)+P('M111-96Q119 1 108 104','none','#749eaf',8);
 if(back)for(const sign of[-1,1])for(const yy of[-37,37])b+=E(sign*73,yy,10,15,'#d4b35c','stroke="#9a7d47" stroke-width="1.8"');return group(x,y,scale,b);}
function pituitary(x,y,scale=1,posterior=false){let b=P('M-91-118Q-67-161-24-142Q2-164 31-143Q70-146 91-116L50-71 20-45-4-31-24-42-45-78Z','#d6adaf','#9c7680',2.5)+P('M-16-49L-11 9 19 14 20-51','none','#b28c9c',13)+P('M-4-43L1 15','none','#dbb6bd',3)+P('M-20 6Q-87-6-82 46Q-72 99-10 88L20 69 18 19Z',posterior?'#c6a2ab':'url(#b12-flesh)','#986e80',2.5)+P('M18 15Q77-1 74 46Q70 86 28 84L12 68Z',posterior?'#9f85a6':'#d5b0bb','#986e80',2.5);
 for(let i=0;i<18;i++){const xx=-65+(i*19)%62,yy=23+(i*23)%48;b+=E(xx,yy,5,4,posterior?'#b58d9f':'#c98a93');}
 for(let i=0;i<4;i++)b+=P(`M${-28+i*17}-108Q${-30+i*15}-62 ${-7+i*14} 26Q${-6+i*16} 46 ${15+i*13} 64`,'none',posterior?'#866b95':'#b58e9f',1.8);
 return group(x,y,scale,b);}
function ovary(x,y,scale=1,corpus=false,follicle=0){let b=P('M-75-11Q-65-62-1-52Q67-53 76-5Q76 51 4 51Q-62 55-75-11Z','url(#b12-flesh)','#a17482',2.6);
 for(let i=0;i<12;i++){const xx=-54+(i*31)%106,yy=-31+(i*19)%61;b+=E(xx,yy,5+i%4,5+i%4,'#e8b5b7','stroke="#b58296" stroke-width="1"')+C(xx,yy,2,'#c6819d');}
 if(corpus){let d='';for(let i=0;i<17;i++){const a=i/16*Math.PI*2,r=i%2?23:33;d+=(i?'L':'M')+(15+Math.cos(a)*r)+' '+Math.sin(a)*r;}b+=P(d+'Z','#d6b46f','#b18b53',2)+E(15,0,10,14,'#c39a5c');}
 else b+=E(27,0,25+follicle*5,26+follicle*5,'#eecbd0','stroke="#ad7892" stroke-width="3"')+E(24,0,13+follicle*4,16+follicle*4,'#f7e7db')+C(18,4,5,'#c88d9e');return group(x,y,scale,b);}
function uterus(x,y,scale=1,contraction=0,lining=0){const n=contraction*8;let b=P(`M-83-69Q-39-106 0-72Q39-106 83-69L${65-n}-26Q${38-n} 10 21 70L15 110H-15L-21 70Q${-38+n} 10 ${-65+n}-26Z`,'url(#b12-flesh)','#936271',3)+P(`M-50-52Q0-25 50-52L${33-n*.7}-12Q14 29 7 80H-7Q-14 29 ${-33+n*.7}-12Z`,'#efd2bf','#bf8794',4+lining*9);
 for(let i=0;i<6;i++)b+=P(`M${-68+i*4} ${-50+i*17}Q${-33+i*3} ${-25+i*14} ${-20+i*2} ${35+i*7}M${68-i*4} ${-50+i*17}Q${33-i*3} ${-25+i*14} ${20-i*2} ${35+i*7}`,'none','#c48a8e',1.2);
 b+=P('M-76-61Q-139-108-158-67Q-170-43-144-40M76-61Q139-108 158-67Q170-43 144-40','none','#b97e8d',9)+ovary(-145,-39,.32)+ovary(145,-39,.32);return group(x,y,scale,b);}
function breast(x,y,scale=1,produce=0,eject=0){let b=P('M-82-75Q10-104 70-30L96-9 73 11Q7 90-79 59Z','#dfbba9','#aa857d',2.4);
 for(let i=0;i<7;i++){const a=(i-3)*.3,xx=-20+Math.cos(a)*22,yy=Math.sin(a)*75;for(let j=0;j<7;j++){const aa=j/7*Math.PI*2;b+=E(xx+Math.cos(aa)*14,yy+Math.sin(aa)*12,8,6,'#d4939d','stroke="#a67487" stroke-width="1"');if(produce)b+=E(xx+Math.cos(aa)*14,yy+Math.sin(aa)*12,produce*4.5,produce*3,'#f5e9bf');}b+=P(`M${xx+15} ${yy}Q52 ${yy*.5} 77-3`,'none','#e8d4b0',3);if(eject)b+=C(80+eject*32+i*2,-4+(i%3)*4,2.5,'#fff0cd');}
 return group(x,y,scale,b);}
function pancreas(x,y,scale=1){let b=P('M-163-19Q-149-66-113-47Q-91-77-61-53Q-38-76-9-56Q20-69 47-53Q87-72 158-48Q191-42 163-20Q130 0 95-1Q71 26 43 11Q11 37-14 22Q-45 37-72 15Q-113 34-135 7Q-162 8-163-19Z','#cfb179','#9b835e',2.5);
 for(let i=0;i<37;i++){const xx=-146+(i*37)%305,yy=-37+(i*17)%43;b+=E(xx,yy,10,7,i%3?'#dcc18b':'#c5a471','stroke="#ac9368" stroke-width=".6"');}
 b+=P('M-150-13Q4-19 159-38','none','#eee1b9',5);for(let i=0;i<10;i++)b+=P(`M${-135+i*28}-16l-9-${15+i%3*3}`,'none','#eee1b9',2);return group(x,y,scale,b);}
function acinus(x,y,r=30){let b='';for(let i=0;i<9;i++){
 const a=i/9*Math.PI*2,half=Math.PI/9,outer=r,inner=r*.21,xx=x+Math.cos(a)*r*.68,yy=y+Math.sin(a)*r*.68;
 const point=(radius,angle)=>`${x+Math.cos(angle)*radius} ${y+Math.sin(angle)*radius}`;
 b+=P(`M${point(inner,a-half)}L${point(outer,a-half)}Q${point(outer*1.08,a)} ${point(outer,a+half)}L${point(inner,a+half)}Z`,'#d9b29e','#b78686',1)+E(xx,yy,3,4,'#9b7d93');
 for(let j=0;j<3;j++)b+=C(x+Math.cos(a+(j-1)*.15)*r*.36,y+Math.sin(a+(j-1)*.15)*r*.36,1.1,'#bb8c87');
 }b+=C(x,y,r*.18,'#eedfc4');return b;}

function transport(s,p){const route=glandRoute(s.kind);let b=P('M174 65Q139 65 136 105Q138 130 158 141L155 163 115 179Q93 192 83 234L60 333 77 338 109 256 117 326 131 363 129 461H151L170 363H192L214 461H237L234 362 249 325 255 256 288 338 304 333 281 233Q273 193 249 180L208 163 205 141Q226 128 228 105Q226 65 193 65Z','#d6d9c7','#9ba38b',2);
 b+=pituitary(182,108,.15)+thyroid(182,171,.16)+kidney(160,275,.19)+kidney(212,275,.19)+pancreas(184,302,.17)+ovary(180,365,.15);
 const sites={pituitary:[182,112],thyroid:[182,169],adrenal:[157,253],pancreas:[182,301],gonad:[181,365]},[xx,yy]=sites[s.gland];b+=E(xx,yy,20,13,'none','stroke="#ceaa59" stroke-width="2.5"')+call(xx,yy,354,100,{pituitary:'نخامية تحت المخ',thyroid:'درقية أمام القصبة',adrenal:'كظرية فوق الكلية',pancreas:'بنكرياس خلف المعدة',gonad:'مناسل'}[s.gland]);
 b+=acinus(604,192,66)+T(606,84,'خلايا غدية متخصصة',19);
 if(route.duct){const duct=[[608,192],[701,192],[776,223],[776,309]];b+=P('M608 192H700Q777 189 776 245V309','none','#bba173',14)+P('M608 192H700Q777 189 776 245V309','none','#efe0b6',6)+flow(duct,p,gold,8,3.6)+arrow(776,289,776,314,gold,2)+T(775,343,'قناة إلى سطح أو تجويف',16);}
 if(route.blood){const mixed=s.kind==='mixed',sx=mixed?496:600,sy=mixed?285:250;
  if(mixed){b+=E(490,273,38,30,'#cbc6bf','stroke="#9b8e9c" stroke-width="1.6"');for(let i=0;i<15;i++){const a=i*2.4,r=5+Math.sqrt(i)*6;b+=E(490+Math.cos(a)*r,273+Math.sin(a)*r,5,6,'#b69eae','stroke="#8f7d95" stroke-width=".7"');}b+=T(447,326,'جزء صماء مستقل',16);}
  b+=vessel(`M${sx} ${sy}V388`,9)+vessel('M425 401H827',23)+flow([[sx,sy],[sx,391],[818,401]],p,purple,10,3.5);
  for(let i=0;i<7;i++)b+=redCell(447+((p+i/7)%1)*360,401);b+=T(653,447,'إفراز هرموني إلى الدم مباشرة',17);
 }else b+=T(592,413,'الإفراز هنا يسلك قناة؛ لا يطلق إلى الدم',17);
 return plate(b,'خريطة الغدد ومسار الإفراز','الغدة المشتركة تضم جزءين مستقلين؛ القناة والدم طريقان مختلفان',`data-bio12-scene="hormone-transport" data-duct="${route.duct}" data-blood="${route.blood}"`);
}
function auxin(s,p){const a=auxinResponse(s.light,s.tip,s.passage,p),bend=a.bend*95;let b=P('M309 411Q445 396 574 411L556 467H328Z','#bda17a','#8f7a5f',2.5)+P('M325 414Q446 404 559 414','none','#6d7849',7);
 const stem=`M440 414Q430 305 ${440+bend*.34} 233Q${440+bend*.68} 153 ${440+bend} 111`;
 b+=P(stem,'none','#668d51',28)+P(stem,'none','#b5c77d',15)+P(stem,'none','#d4dca0',2);
 for(let i=0;i<13;i++){const q=i/12,y=390-q*248,x=440+bend*q*q;b+=P(`M${x-11} ${y}q11 5 22 0`,'none','#7b9d5c',1.4);}
 b+=leafShape(439,349,162,.8)+leafShape(446+bend*.16,292,-18,.7);
 if(s.tip)b+=P(`M${427+bend} 130Q${421+bend} 99 ${440+bend} 82Q${459+bend} 99 ${453+bend} 130Z`,'url(#b12-plant)','#587a48',2);else b+=P(`M${426+bend} 132L${454+bend} 132`,'none','#b8a27a',7);
 if(!s.passage)b+=P(`M${425+bend*.57} 201h30`,'none','#946f7d',9)+T(220,268,'حاجز يعطل مرور الرسالة',16);
 if(a.signal)for(let i=0;i<12;i++){const q=(p+i/12)%1,y=139+q*135,x=440+bend*Math.pow((414-y)/303,2);b+=C(x+(s.light==='left'?8:s.light==='right'?-8:0),y,3,gold);}
 if(s.light!=='both'){const x=s.light==='left'?125:769;b+=C(x,139,27,'#e7d184');for(let i=0;i<7;i++)b+=arrow(x+(s.light==='left'?33:-33),112+i*11,440+bend+(s.light==='left'?-29:29),131+i*13,'#cbb16b',1.4);}
 else b+=T(449,76,'إضاءة متناظرة؛ نمو متقارب على الجانبين',18);
 b+=call(440+bend,106,691,89,'قمة تستقبل وتنتج الأوكسين')+call(440+bend*.35,249,706,323,'اختلاف الاستطالة في منطقة الاستجابة')+T(450,448,a.signal?'الرسالة تصل ثم يظهر الانحناء':'لا انحناء سببي دون القمة أو انتقال رسالتها',16);
 return plate(b,'قمة نامية ورسالة ومنطقة انحناء','نمو وحركة تعليمية مكبرة؛ لا تصوير لتركيز الأوكسين أو سرعة النمو',`data-bio12-scene="auxin-tip" data-bend="${a.bend}" data-signal="${a.signal}"`);
}
function pituitaryScene(s,p){const a=pituitaryTarget(s.hormone);let b=pituitary(229,238,1.17)+call(225,96,186,74,'تحت المهاد')+call(175,281,155,410,'جزء غدي: خلايا إفراز')+call(282,278,362,364,'جزء عصبي')+vessel('M277 336Q425 415 568 333',13)+flow([[277,336],[423,383],[568,333]],p,purple,10,3.3)+T(456,173,s.hormone,26);
 if(s.hormone==='TSH')b+=thyroid(677,248,.88)+T(673,426,'تنبيه الدرقية',18);
 else if(s.hormone==='ACTH'){b+=kidney(675,276,.75)+P('M595 195Q653 143 728 196L677 215Z','#cead7d','#9a805b',2.5);for(let i=0;i<18;i++)b+=L(614+i*5,188,625+i*4,201,'#e4cba1',1.4);b+=T(681,426,'تنبيه القشرة الكظرية',18);}
 else if(s.hormone==='GH'){b+=P('M656 137Q647 112 667 107Q689 109 687 137L682 158 682 328 696 352Q690 370 672 365L661 346 660 157Z','url(#b12-bone)','#a48f6b',2.5);for(let i=0;i<13;i++)b+=L(661,159+i*13,681,159+i*13,'#c4b28a',.8);b+=T(680,412,'نمو وأيض',18)+T(449,451,growthEffect(s.age,s.level),16);}
 else if(s.hormone==='prolactin')b+=breast(675,254,.99,p,0)+T(682,423,'إنتاج اللبن داخل الحويصلات',17);
 else{b+=ovary(664,191,.84,s.hormone==='LH',s.hormone==='FSH'?p:0)+P('M623 302Q601 330 625 360Q665 393 701 358Q723 332 702 303Z','url(#b12-flesh)','#a27483',2);for(let i=0;i<7;i++)b+=P(`M${625+i*10} 310q-15 18 2 28t-2 26`,'none','#e5b8b1',4);b+=T(669,426,s.hormone==='FSH'?'حويصلات مبيض وأنيبيبات منوية':'جسم أصفر وخلايا بينية',16);}
 if(s.hormone!=='GH')b+=T(449,455,a.effect,16);
 return plate(b,'الجزء الغدي للنخامية والعضو المستهدف','الرسالة تسلك الدم؛ تمييز العضو ووظيفته دون جرعة أو معدل إفراز',`data-bio12-scene="pituitary-targets" data-hormone="${s.hormone}"`);
}
function posterior(s,p){const a=posteriorEffect(s.hormone,Number(s.level)/100*p);let b=pituitary(198,230,1.03,true)+call(195,94,179,73,'تصنيع في خلايا تحت المهاد')+call(239,284,196,390,'نقل ثم تخزين وإطلاق من الخلفي')+vessel('M261 292Q386 351 464 288',12)+flow([[261,292],[380,329],[464,288]],p,purple,8,3);
 if(s.hormone==='ADH'){
  b+=kidney(555,244,.72)+P('M654 137Q712 120 750 146V375Q721 405 678 375V180','none','#c6ae80',22)+P('M654 137Q712 120 750 146V375Q721 405 678 375V180','none','#eee0bc',11)+vessel('M807 126V405',17);
  for(let i=0;i<9;i++){const y=171+i*22;b+=P(`M741 ${y}h18`,'none','#b69e73',1);if(i/9<a.waterReturned){const q=(p+i/9)%1;b+=C(755+q*40,y,3,'#73a5b7','data-returned-water="true"');}}
  b+=arrow(761,254,797,254,'#73a5b7',2)+T(707,438,'أنبوب كلوي مكبر',16)+T(807,439,'دم',16)+T(627,95,'ADH: ↑ عودة الماء، ↓ البول',18);
 }else{
  const c=a.contraction*(.5+.5*Math.sin(p*5*Math.PI));b+=uterus(646,191,.65,c,0)+breast(687,380,.68,0,a.milkEjection)+T(650,310,'انقباض عضلي للرحم',16)+T(662,451,'دفع اللبن؛ لا إنتاجه',17);
 }
 return plate(b,'جزء عصبي ينقل هرمونات مصنوعة في تحت المهاد','حركة مبطأة وشدة نسبية؛ لا قيم بول أو ضغط أو إفراز حقيقية',`data-bio12-scene="posterior-pituitary" data-hormone="${s.hormone}"`);
}
function thyroidScene(s,p){const a=thyroidEffect(s.level,s.age,s.iodine);let b=P('M267 70Q301 129 285 426H590Q574 133 611 70','url(#b12-axon)','#abb7a0',1.5)+thyroid(441,249,1.25)+call(442,268,716,333,'برزخ يربط الفصين')+call(445,380,713,428,'حلقات القصبة الهوائية')+call(338,240,153,220,'نسيج حويصلي أمام الرقبة');
 b+=E(719,173,87,70,'#dbc7ae','stroke="#b29c82" stroke-width="2"');
 for(let i=0;i<11;i++){const a=i/11*Math.PI*2,x=719+Math.cos(a)*48,y=173+Math.sin(a)*39;b+=E(x,y,12,14,'#b78088','stroke="#925e74" stroke-width="1.4"')+C(x,y,3,'#94768e');}b+=E(719,173,36,27,'#e4cfaa','stroke="#c4ab86" stroke-width="1"')+T(717,269,'تكبير حويصلة درقية',16);
 if(s.iodine)b+=flow([[116,330],[235,304],[319,261]],p,gold,10,3.3);else b+=T(164,353,'اليود غير متاح',17);
 b+=vessel('M645 344H805',11)+flow([[645,344],[805,344]],p,purple,2+Math.round(a.activity*7),3)+T(727,373,'رسالة خارجة إلى الدم',15);
 b+=T(443,457,a.description,17);
 return plate(b,'الدرقية: موقع وتشريح ونسيج حويصلي','التغير في النشاط وصفي؛ حجم الغدة أو العلامات لا يمثل قياسًا تشخيصيًا',`data-bio12-scene="thyroid-anatomy" data-iodine="${s.iodine}" data-activity="${a.activity}"`);
}
function calcium(s,p){const a=calciumResponse(s.level,p);let b=thyroid(188,189,.65,true)+call(142,165,177,77,'جارات درقية خلف الغدة')+P('M263 281Q331 247 384 298L395 321H561L580 298Q623 265 653 299L654 390Q619 420 584 387L560 368H396L379 389Q324 427 263 391Z','url(#b12-bone)','#a68f6c',3);
 b+=P('M297 312Q334 290 366 321L398 337H561L589 320Q611 302 630 321V370Q609 388 585 367L561 350H399L368 368Q327 392 297 370Z','#d7b79e','#b59880',1.4);
 for(let i=0;i<42;i++){const x=284+(i*53)%354,y=303+(i*37)%83;b+=P(`M${x} ${y}l9 6 11-10m-11 10 2 13`,'none','#bfa581',1.2);}
 b+=vessel('M774 123V423',26);for(let i=0;i<8;i++)b+=redCell(774,139+((p+i/8)%1)*266,90,.8);
 for(let i=0;i<a.bloodParticles;i++)b+=C(765+(i%2)*16,134+i*13,3.1,gold);
 if(s.level==='low')b+=arrow(616,311,749,237,gold,2)+flow([[616,311],[681,275],[750,238]],p,gold,9,3.5);
 if(s.level==='high')b+=P('M672 281l35 35m0-35-35 35','none','#9a738b',7)+T(686,234,'منع السحب',16);
 b+=T(448,90,s.level==='low'?'انخفاض الدم ينبه الباراثورمون':s.level==='high'?'الكالسيتونين: خفض الدم ومنع سحب العظم':'اتزان نوعي',18)+T(440,439,'نسيج عظمي إسفنجي مكبر',17)+T(774,451,'دم',17);
 return plate(b,'جارات الدرقية والدرقية ومخزن العظم','لا يُفترض مسار ترسيب تفصيلي للكالسيتونين؛ عدد العلامات رمزي',`data-bio12-scene="calcium-balance" data-level="${s.level}"`);
}
function adrenal(s,p){const a=adrenalResponse(s.layer,s.stress,p);let b=kidney(193,300,.84)+P('M113 218Q172 153 254 205L217 231Z','url(#b12-flesh)','#926377',3)+L(238,199,399,140,'#a99b75',1)+P('M393 241Q387 115 515 115Q642 127 622 253L531 295 438 278Z','#d3b383','#a1855f',3);
 for(let i=0;i<31;i++){const a=-Math.PI+i/30*Math.PI,x=515+Math.cos(a)*103,y=239+Math.sin(a)*99;b+=P(`M${x} ${y}Q${515+(x-515)*.7} ${239+(y-239)*.63} ${515+(x-515)*.62} ${239+(y-239)*.56}`,'none',i%2?'#e4cea1':'#bda07a',3);}
 b+=P('M441 231Q434 162 512 158Q586 171 576 239L529 263 468 252Z','#b8848c','#986b7f',2);
 for(let i=0;i<28;i++){const x=456+(i*31)%108,y=186+(i*17)%53;b+=E(x,y,4,6,s.layer==='medulla'?'#cda5aa':'#ba8a92','stroke="#997384" stroke-width=".5"');}
 b+=call(413,179,375,91,'قشرة خارجية')+call(518,211,683,119,'نخاع داخلي');
 if(s.layer==='medulla'){
  const beat=a.heartActivity*(.5+.5*Math.sin(p*8*Math.PI));b+=group(742,235,.55*(1+beat*.07),P('M0-42C-45-79-87-28-55 19L7 81Q70 39 67-8C73-47 32-75 0-42Z','url(#b12-flesh)','#8d5365',3)+vessel('M-13-45L-21-83 4-91 16-44',13)+P('M-33-8Q11-5 20 50M34-12Q2 10-3 36','none','#dda89b',2))+liver(735,389,.6);
  if(s.stress)b+=flow([[589,226],[661,230],[709,237]],p,purple,6)+flow([[581,253],[651,309],[703,365]],p,purple,6);
  b+=T(720,455,s.stress?'طوارئ: نشاط قلبي وإتاحة جلوكوز':'دون طوارئ في النموذج',15);
 }else if(s.group==='mineral'){
  b+=P('M698 180Q762 163 786 205V370Q756 397 710 371V236','none','#ceb98d',20)+P('M698 180Q762 163 786 205V370Q756 397 710 371V236','none','#eee1bf',10)+flow([[782,270],[750,270],[692,270]],p,'#74a4b4',5)+arrow(774,275,704,275,'#74a4b4',2)+T(738,419,'Na⁺ يعود · K⁺ زائد يطرح',16);
 }else if(s.group==='sugar')b+=liver(736,299,.67)+T(738,418,'تنظيم أيض الكربوهيدرات',15);
 else b+=ovary(736,288,.7)+T(736,418,'دور إضافي إلى جانب المناسل',15);
 return plate(b,'غدة فوق الكلية: قشرة ونخاع مختلفان','قطاع مكبر؛ لا ضغط أو نبض أو تراكيز هرمونية مقيسة',`data-bio12-scene="adrenal-section" data-layer="${s.layer}" data-stress="${s.stress}"`);
}
function pancreasScene(s,p){const a=glucoseResponse(s.mode,p,s.insulin);let b=pancreas(213,161,.85)+P('M92 129Q38 144 62 213L115 219','none','#bd907b',25)+P('M92 129Q38 144 62 213L115 219','none','#e0bca4',11)+call(76,193,153,263,'قناة إلى الاثني عشر')+L(333,145,457,111,'#ae9b76',1.5);
 for(let row=0;row<3;row++)for(let col=0;col<4;col++)b+=acinus(494+col*81+(row%2)*9,118+row*70,32);
 b+=P('M540 105Q623 82 702 139L706 226Q624 275 540 226Q504 172 540 105Z','#d2d5bd','#8fa18a',2);
 for(let i=0;i<39;i++){const aa=i*2.4,r=8+Math.sqrt(i)*10,x=619+Math.cos(aa)*r,y=177+Math.sin(aa)*r*.8,alpha=i<10;b+=E(x,y,7,8,alpha?'#ccad68':'#a58fa5','stroke="#887b88" stroke-width=".8"')+C(x-1,y+1,2,alpha?'#a18c59':'#7e718b');}
 b+=vessel('M535 205Q621 152 708 197',8)+T(619,80,'جزيرة صماء وسط الحويصلات القنوية',17)+T(536,289,'بيتا: إنسولين',16)+T(742,289,'ألفا: جلوكاجون',16);
 b+=liver(194,383,.56)+vessel('M371 382H646',23)+T(509,420,'جلوكوز حر في الدم',16);
 for(let i=0;i<7;i++)b+=redCell(384+((p+i/7)%1)*250,382,0,.7);
 for(let i=0;i<9;i++){const x=717+(i%3)*31,y=350+Math.floor(i/3)*29;b+=P(`M${x-13} ${y-9}l13-7 14 8v14l-13 6-14-7Z`,'#c2d0b6','#91a18b',1.2)+E(x,y,4,5,'url(#b12-nucleus)');}
 if(s.mode==='low')b+=arrow(256,382,365,382,gold,2)+flow([[256,382],[365,382]],p,gold,7);
 else if(s.insulin)b+=arrow(366,382,258,382,purple,2)+flow([[366,382],[258,382]],p,purple,7)+arrow(647,382,699,382,purple,2)+flow([[647,382],[699,382]],p,purple,4);
 else b+=T(318,331,'نقص الإنسولين: مسار الخفض غير فعال',15);
 b+=T(194,453,'جليكوجين الكبد',16)+T(748,453,'خلايا وعضلات ومخازن',15);
 return plate(b,'البنكرياس: إفراز بقناة ورسالة صماء','في المسار المنخفض: الجلوكاجون يعمل على جليكوجين الكبد فقط',`data-bio12-scene="pancreatic-islets" data-hormone="${a.hormone}" data-insulin="${s.insulin}"`);
}
function gonad(s,p){const a=gonadHormone(s.hormone);let b='';
 if(s.hormone==='testosterone'){
  b=P('M246 111Q154 117 150 243Q155 373 244 389Q341 372 346 248Q344 119 246 111Z','url(#b12-flesh)','#9e7380',3);
  for(let i=0;i<8;i++)b+=P(`M${188+i*15} 145Q${157+i*15} 181 ${200+i*13} 224T${199+i*15} 345`,'none','#dfb4a6',8);
  for(let i=0;i<18;i++)b+=E(181+(i*29)%133,164+(i*37)%175,4,5,'#cdb172','stroke="#a28d62" stroke-width=".7"');
  b+=call(180,250,118,422,'خلايا بينية بين الأنيبيبات')+P('M650 160Q622 165 622 190V345Q648 370 674 344V191Q674 165 650 160Z','url(#b12-axon)','#8a9d8b',2)+T(648,418,'نمو وصفات تناسلية ذكرية',17);
 }else if(s.hormone==='relaxin'){
  b=uterus(239,201,.75,0,0)+P('M584 263Q617 223 654 250L667 283 685 250Q727 224 757 264L733 330 689 361 667 340 640 361 602 330Z','url(#b12-bone)','#9e8869',2.6)+P(`M${656-p*4} 325H${678+p*4}`,'none','#ccb26f',9)+T(675,422,'ارتخاء الارتفاق العاني',17)+T(238,417,'مصادر مرتبطة بالحمل',17);
 }else{b=ovary(238,241,1.28,s.hormone==='progesterone',s.hormone==='oestrogen'?p:0)+uterus(658,249,.85,0,s.hormone==='progesterone'?p:0)+T(238,414,s.hormone==='progesterone'?'جسم أصفر ومشيمة':'حويصلة جراف',17)+T(657,420,s.hormone==='progesterone'?'إعداد بطانة الرحم دون انقباض':'صفات أنثوية وتنظيم الطمث',17);}
 b+=vessel('M361 264H478',12)+flow([[362,264],[479,264]],p,purple,7,3)+T(418,231,'الرسالة بالدم',16)+T(450,459,a.source,15);
 return plate(b,'مصادر هرمونات المناسل وآثارها','تشريح تعليمي هادئ ومكبر؛ لا دورة أو قياسات إضافية خارج موضع الدرس',`data-bio12-scene="gonadal-hormones" data-hormone="${s.hormone}"`);
}
function digestive(s,p){const a=digestiveHormone(s.hormone),gas=s.hormone==='gastrin',cck=s.hormone==='CCK';let b=P('M217 94H246L250 160Q339 118 348 218Q351 295 270 315Q222 319 205 270Q190 252 164 279L147 252Q176 216 202 235Q234 250 223 194Z','url(#b12-flesh)','#986a76',3);
 for(let i=0;i<7;i++)b+=P(`M${233+i*11} ${174+i%2*12}q-10 23 2 40t-7 56`,'none','#dba89e',2.5);
 b+=P('M258 306Q182 313 192 375Q214 426 320 413Q350 407 348 372L331 353Q310 331 275 339','none','#c79e86',31)+P('M258 306Q182 313 192 375Q214 426 320 413Q350 407 348 372L331 353Q310 331 275 339','none','#ead0b0',15)+pancreas(534,294,.71)+liver(714,178,.61)+P(`M720 187Q${690+cck*p*7} 195 699 226Q715 249 730 226L735 198Z`,'#9caa6c','#73844d',2);
 b+=vessel('M175 104Q450 79 788 113',17)+T(485,76,'دم: الهرمون يعبر إليه ويصل إلى هدفه',17);
 if(gas){b+=P('M316 229Q378 158 350 103M246 101Q182 171 224 239','none',purple,2)+flow([[316,229],[353,158],[350,103],[247,101],[206,172],[224,239]],p,purple,11,3.2);
  b+=flow([[312,249],[283,260],[263,277]],p,gold,5,3)+T(161,441,'عصارة معدية إلى التجويف',16);
 }else{
  b+=P('M287 391Q408 421 424 289Q442 210 450 103Q600 86 591 175L556 266','none',purple,2)+flow([[287,391],[397,372],[429,275],[450,103],[589,108],[591,175],[556,266]],p,purple,14,3.1);
  b+=P('M647 286Q661 349 348 369','none','#b7a173',9)+P('M647 286Q661 349 348 369','none','#eadcb3',4)+flow([[647,286],[647,333],[348,369]],p,gold,10,3);
 }
 if(cck)b+=P('M715 235Q707 306 349 367','none','#90a16a',7)+flow([[715,235],[706,287],[349,367]],p,'#8b9d5b',11,3)+arrow(687,110,709,188,purple,2);
 b+=T(534,339,gas?'قناة البنكرياس غير منبهة في هذا المسار':'عصارة تسلك قناة',15)+T(293,456,'اثنا عشر',17)+T(732,425,cck?'دفع الصفراء عند انقباض الحويصلة':'كبد وحويصلة صفراوية',15);
 return plate(b,{gastrin:'الجاسترين: رسالة من المعدة إلى غددها',secretin:'السكرتين: رسالة معوية تنبه البنكرياس',CCK:'كوليسيستوكينين: بنكرياس وحويصلة صفراوية'}[s.hormone],'الأرجواني هرمون بالدم؛ الذهبي عصارة بقناة؛ الأخضر صفراء عند اختيار CCK',`data-bio12-scene="digestive-hormones" data-hormone="${s.hormone}" data-pancreatic-flow="${!gas}" data-bile-flow="${cck}"`);
}
export function enhancedEndocrineScene(type,s,p,t=0,original=()=> ''){const map={'hormone-transport':transport,'auxin-tip':auxin,'pituitary-targets':pituitaryScene,'posterior-pituitary':posterior,'thyroid-anatomy':thyroidScene,'calcium-balance':calcium,'adrenal-section':adrenal,'pancreatic-islets':pancreasScene,'gonadal-hormones':gonad,'digestive-hormones':digestive};return map[type]?.(s,p,t)||original(s,p,t);}

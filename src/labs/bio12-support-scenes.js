import {supportTissue,plantMovement,streamingPoint,sarcomereState,neuromuscularState,fatigueState} from '../science/chapter1.js';
import {P,E,C,L,T,call,arrow,plate,leafShape,vessel,redCell,mitochondrion} from './bio12-art.js';
import {skeletonScene} from './bio12-skeleton-scenes.js';

function support(s,p){
 const tissue=s.tissue,current=supportTissue(tissue),cx=258,cy=267,deposit=.2+.8*Math.max(0,Math.min(1,p));let b='';
 // Irregular polygonal cells, discrete vascular bundles and a true cellular close-up.
 for(let row=-6;row<=6;row++)for(let col=-6;col<=6;col++){
  const x=cx+col*27+(row%2)*13,y=cy+row*24,r=Math.hypot(x-cx,y-cy);if(r>178)continue;
  b+=P(`M${x-14} ${y-8}l13-8 16 8-1 15-14 8-14-9Z`,'#dce4bc','#9db282',1.5);
 }
 b+=E(cx,cy,184,184,'none','stroke="#678752" stroke-width="7"')+E(cx,cy,175,175,'none','stroke="#b8c78e" stroke-width="10"');
 for(let i=0;i<10;i++){
  const a=i/10*Math.PI*2,x=cx+Math.cos(a)*123,y=cy+Math.sin(a)*123;
  b+=`<g transform="translate(${x} ${y}) rotate(${a*180/Math.PI})">`+P('M15-20Q36 0 15 20L5 14 5-14Z','#a28664','#846c53',1.4)+E(0,0,11,21,'#d3c897','stroke="#9b9d69" stroke-width="2"');
  for(let n=0;n<3;n++)b+=E(-13-(n%2)*10,-14+n*14,8,9,'#e6e9bd','stroke="#947f5f" stroke-width="3"');b+='</g>';
 }
 b+=T(258,467,'قطاع ساق حديث ذي فلقتين',16)+L(391,156,513,111,'#9f9a65',1.5)+P('M509 104H838V437H509Z','#e6eacb','#a6b282',1.5);
 let detail='';
 if(tissue==='epidermis'||tissue==='cork'){
  for(let row=0;row<(tissue==='cork'?5:2);row++)for(let col=0;col<5;col++){
   const x=523+col*60-(row%2)*24,y=151+row*48;
   detail+=P(`M${x} ${y}h57l3 9-2 29-4 8h-53l-3-9 1-28Z`,tissue==='cork'?'#d9bc89':'#dce7b5',tissue==='cork'?'#9a7857':'#8ba566',tissue==='cork'?2+4*deposit:2);
   if(tissue==='epidermis')detail+=E(x+29,y+23,6,8,'url(#b12-nucleus)');
  }
  if(tissue==='epidermis')detail+=P('M519 147Q670 138 829 147','none','#b1a35d',3+6*deposit)+call(696,146,678,123,'كيوتين على الجدار الخارجي')+T(674,318,'بشرة متراصة؛ حاجز يقلل فقد الماء',17);
  else detail+=T(674,123,'خلايا فلينية ذات جدر مسوبرنة',17)+T(674,424,'مقارنة مستقلة؛ ليست طبقة بالساق الحديث',14);
 }else if(tissue==='collenchyma'){
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){
   const x=528+c*75+(r%2)*4,y=146+r*78;
   detail+=P(`M${x} ${y}q31-8 66 0l3 64q-32 9-66 0Z`,'#d5e2b1','#9ab678',2);
   for(const [xx,yy]of[[x+3,y+3],[x+63,y+3],[x+3,y+61],[x+63,y+61]])detail+=P(`M${xx-5} ${yy}Q${xx} ${yy-6} ${xx+5} ${yy}`,'none','#6e985a',3+6*deposit);
   detail+=E(x+36,y+37,6,8,'url(#b12-nucleus)');
  }detail+=T(673,419,'ترسيب سليلوز غير منتظم عند الأركان',17);
 }else if(tissue==='sclerenchyma'){
  for(let i=0;i<4;i++){const x=547+i*76,lumen=17-deposit*8;detail+=P(`M${x} 132Q${x-39} 220 ${x-22} 340L${x} 402Q${x+37} 320 ${x+22} 204Z`,'#bd9c6b','#9a7b50',3)+P(`M${x} 168Q${x-lumen} 264 ${x} 368Q${x+lumen} 264 ${x} 168Z`,'#f1e6ba','#8f8058',1);for(let j=0;j<8;j++)detail+=L(x-18,190+j*21,x-8,195+j*21,'#877247',1.3);}
  detail+=T(674,426,'ألياف مدببة؛ جدار ملجنن وتجويف ضيق',16);
 }else{
  detail+=P('M565 132Q594 118 629 133V389Q595 405 565 389Z','#d3c08c','#937a4e',3)+P('M580 139Q597 132 614 139V382Q597 389 580 382Z','#f0e6ba','#9b8e60',1);
  for(let i=0;i<9;i++)detail+=P(`M565 ${147+i*28}Q599 ${174+i*28} 629 ${147+i*28}`,'none','#a1844b',2+5*deposit);
  detail+=P('M695 132Q734 118 775 133V389Q734 405 695 389Z','#dbc996','#967d4f',3);
  for(let row=0;row<9;row++)for(let col=0;col<3;col++)detail+=E(709+col*25,151+row*26,5,3,'#9e8d59');
  detail+=T(674,426,'أوعية خشبية؛ تغلظ ملجنن يحفظ الجدار',16);
 }
 b+=detail+T(674,456,current.deposit+' — '+current.role,14);
 return plate(b,'من قطاع الساق إلى جدار الخلية','التفاصيل مكبرة؛ ظهور الترسيب تدريجيًا شرح رمزي لا سرعة بناء جدار',`data-bio12-scene="plant-support" data-tissue="${tissue}"`);
}

function stream(s,p){const zoom=Number(s.zoom)/100;let b='';
 for(const x of[58,753])b+=P(`M${x} 103h90v338h-90Z`,'#d9e0bd','#a3b48a',5);
 b+=P('M163 102Q151 104 150 123V408Q154 432 177 432H704Q731 430 733 406V124Q731 102 709 101Z','#a6bb7d','#587d4b',9)+P('M167 122H714V410H167Z','#ceddaa','#85a16b',3)+P('M223 171Q445 150 661 177V355Q446 381 221 354Z','#eef0d4','#acbd8c',2)+T(444,270,'الفجوة العصارية',17);
 const trace=[];
 for(let i=0;i<30;i++){
  const q=streamingPoint(p,i*.4),x=442+q.x*250,y=266+q.y*122;trace.push([x,y]);
  const selected=i===0;b+=`<g data-plastid="${i}" transform="translate(${x} ${y}) rotate(${q.angle*180/Math.PI+90})">`+E(0,0,16,9,selected?'#d4ae58':'#588d43',`stroke="${selected?'#91713d':'#3f6e34'}" stroke-width="1.7"`);
  for(let j=-1;j<=1;j++)b+=P(`M${j*7-2}-4v8M${j*7}-4v8M${j*7+2}-4v8`,'none',selected?'#a38644':'#92b56c',1.2);b+='</g>';
 }
 if(s.trail)b+=E(442,266,250,122,'none','stroke="#c5a34d" stroke-width="1.4" stroke-dasharray="5 7"')+arrow(676,215,690,250,'#c5a34d',2);
 b+=E(187,267,17,26,'url(#b12-nucleus)','stroke="#8d8194" stroke-width="2"')+C(186,264,5,'#765c7b')+call(164,399,189,462,'جدار خلوي ثابت')+call(587,373,654,462,'شريط سيتوبلازم طرفي')+call(186,265,94,78,'نواة')+T(447,85,'خلية إيلوديا تحت المجهر',18);
 return plate(`<g transform="translate(450 260) scale(${zoom}) translate(-450 -260)">${b}</g>`,'السيتوبلازم يحمل البلاستيدات في اتجاه واحد','البلاستيدة الذهبية علامة تتبع؛ الزمن وعدد البلاستيدات رمزيان',`data-bio12-scene="cytoplasmic-stream" data-stream-phase="${p}"`);
}

function plant(s,p){const m=plantMovement(s.mode,p,s.contact);let b='';
 if(s.mode==='tendril'){
  b=P('M213 449Q245 360 255 256T295 94','none','#557f47',14)+leafShape(251,325,155,1.2)+leafShape(275,183,-25,1.1)+leafShape(244,372,22,.95);
  if(s.contact)b+=P('M601 452L601 89','none','#8a795f',17)+P('M596 453L596 89','none','#b3a080',4);
  let d='M259 266Q350 203 458 222';
  if(s.contact){d+='Q526 199 579 217';for(let i=0;i<=Math.round(130*m.coil);i++){const q=i/130,a=q*Math.PI*7,x=601-25*Math.cos(a),y=217+q*167;d+=`L${x} ${y}`;}}
  else d+=`Q523 ${162+27*Math.sin(p*6)} 603 ${202+31*Math.sin(p*6)}`;
  b+=P(d,'none','#83a953',6)+P(d,'none','#c7d098',1)+call(337,228,405,111,'محلاق حي متصل بالنبات')+call(602,308,752,352,s.contact?'التلامس → نمو غير متساوٍ → تلولب':'غياب التلامس: لا التفاف على دعامة')+T(705,420,m.supported?'تثبيت وشد للساق':'تتبع استجابة المحلاق',17);
 }else if(s.mode==='root'){
  const drop=m.shortening*190;b=P('M68 191H837V470H68Z','#bcac86','none',0)+P('M68 191Q450 178 837 191','none','#8b8968',4);
  for(let i=0;i<160;i++)b+=E(80+(i*89)%748,205+(i*47)%254,1+(i%3),1,'#9b8a68');
  b+=`<g transform="translate(441 ${247+drop})">`+P('M0-116Q-75-44-52 19Q0 49 52 19Q75-44 0-116Z','#d6b978','#8e7650',3);
  for(let i=-2;i<=2;i++)b+=P(`M0-110Q${i*22}-45 ${i*20} 21`,'none','#eee0ad',2);
  b+=P('M0-111Q-66-190-39-225M0-111Q30-186 63-228','none','#668948',11);
  for(let i=-2;i<=2;i++){let d=`M${i*19} 27`;for(let j=1;j<=18;j++)d+=`L${i*19+i*j*1.25+Math.sin(j*2.5)*2.4} ${27+j*(7.1-drop*.033)}`;b+=P(d,'none','#eadbb2',6);}
  b+='</g>'+call(483,274+drop,709,273,'بصلة أو كورمة تُسحب لأسفل')+call(460,373,698,422,'جذور شادة تتقاصر وتتجعد');
 }else{
  const fold=m.fold*72;b=P('M445 453Q446 290 450 183','none','#587a47',11)+P('M449 221L241 160M449 221L657 160','none','#658a4e',5);
  for(let j=0;j<8;j++){const xx=270+j*22,yy=169+j*6,xxx=630-j*22;b+=leafShape(xx,yy,-95+fold,.47)+leafShape(xx,yy,76-fold,.47)+leafShape(xxx,yy,-85-fold,.47)+leafShape(xxx,yy,104+fold,.47);}
  b+=E(449,221,8,11,'#839954','stroke="#5b7847" stroke-width="2"')+call(449,222,712,336,'تغير وضع الوريقات والسويقات')+T(450,112,s.mode==='touch'?'لمس المستحية يتبعه تدلٍّ وتقارب':'حركة نوم: تقارب الوريقات مع الظلام',20);
  if(s.mode==='touch')b+=P(`M145 ${143+p*30}Q180 129 213 169`,'none','#cda58c',13)+arrow(218,158,250,166,'#c5a04e',2);
  else b+=P('M740 101a28 28 0 1 0 25 34 28 28 0 0 1-25-34Z','#9eafaf','#70898b',1.5);
 }
 return plate(b,'نمو واستجابة في أعضاء النبات','رسم نباتي نسبي؛ عرض الحركة مبطأ ولا يمثل سرعة نمو حقيقية',`data-bio12-scene="plant-movement" data-mode="${s.mode}" data-coil="${m.coil}" data-shortening="${m.shortening}"`);
}

export function sarcomereSVG(a,x=450,y=270,scale=1,bands=true,time=0){
 const k=153,left=-a.length*k/2,right=-left,thick=a.thick*k,thin=a.thin*k;let b='';
 if(bands)b+=P(`M${-thick/2}-93h${thick}v184h-${thick}Z`,'#688f9e22','none',0)+P(`M${-a.H*k/2}-88h${a.H*k}v174h-${a.H*k}Z`,'#eee5b544','none',0);
 for(let row=0;row<5;row++){
  const yy=-62+row*31;b+=P(`M${-thick/2} ${yy}h${thick}`,'none','#587e95',9)+P(`M${-thick/2+4} ${yy-2}h${thick-8}`,'none','#91afbc',2);
  for(let i=0;i<19;i++)for(const side of[-1,1]){const xx=side<0?left+i*thin/18:right-i*thin/18;b+=C(xx,yy+(i%2?7:12),4.1,i%2?'#bf7a8c':'#a85e7a','stroke="#8e526f" stroke-width=".6"');}
  for(let i=0;i<12;i++){
   const xx=-thick/2+12+i*(thick-24)/11;if(Math.abs(xx)<a.H*k/2)continue;
   const tip=xx+(xx<0?1:-1)*(4+a.activation*(3+3*Math.sin(time*3+i)));
   b+=P(`M${xx} ${yy}l${tip-xx} 5 ${xx<0?4:-4} 5`,'none',a.activation>0?'#c4a24a':'#8b9c9f',2.2)+E(tip+(xx<0?4:-4),yy+10,3.7,2.2,a.activation>0?'#d5b75d':'#a1a9a4');
  }
 }
 for(const xx of[left,right])b+=P(`M${xx}-101v199`,'none','#6f617e',9)+P(`M${xx-1}-96v189`,'none','#b8a2bb',2);
 if(bands)b+=T(left,-113,'Z',18)+T(right,-113,'Z',18)+L(-thick/2,-90,thick/2,-90,'#698c9e',1)+T(0,-99,'A ثابت',17)+L(-a.H*k/2,105,a.H*k/2,105,'#b09b58',2)+T(0,125,'H',17)+T(left+Math.max(0,(a.length-a.thick)*k/4),125,'I',17)+T(right-Math.max(0,(a.length-a.thick)*k/4),125,'I',17);
 return `<g transform="translate(${x} ${y}) scale(${scale})" data-z-distance="${a.length}" data-thin-length="${a.thin}" data-thick-length="${a.thick}">${b}</g>`;
}

function hierarchy(s,p,t){let b='';
 if(s.level==='myofibril')b=sarcomereSVG(sarcomereState(0),450,265,1.25,s.bands,t)+T(450,438,'قطعة بين خطي Z؛ اللييفة تتابع قطع عضلية',18);
 else if(s.level==='fiber'){
  b=P('M133 173Q427 108 737 170L737 355Q426 414 133 353Z','url(#b12-flesh)','#8b5c72',3)+E(134,263,34,90,'#d4a0a0','stroke="#98677d" stroke-width="3"');
  for(let row=0;row<9;row++){const y=182+row*18;b+=P(`M151 ${y}Q440 ${y-36} 736 ${y-8}`,'none',row%2?'#bc7c8a':'#e1b1ac',10);for(let i=0;i<21;i++)b+=P(`M${168+i*27} ${y-10}v18`,'none','#795c7c',1.8);}
  for(let i=0;i<6;i++)b+=E(179+i*99,i%2?350:161,17,9,'url(#b12-nucleus)');
  b+=call(274,154,234,91,'أنوية محيطية متعددة')+call(725,209,774,102,'ساركوليما تحيط بالخلية')+call(493,288,513,445,'لييفات عديدة داخل الساركوبلازم');
 }else if(s.level==='bundle'){
  b=P('M151 143Q426 89 704 147L704 371Q429 424 151 368Z','#ddd1ad','#9b9b7a',4)+E(155,256,59,115,'#c4b5a0','stroke="#8f8f76" stroke-width="3"');
  for(let i=0;i<17;i++){const x=145+(i%3)*13,y=166+Math.floor(i/3)*34;b+=E(x,y,9,14,'#bd7a85','stroke="#966677" stroke-width="2"');}
  for(let row=0;row<9;row++){const y=161+row*24;b+=P(`M178 ${y}Q426 ${y-35} 705 ${y-12}`,'none','#bb7a85',18)+P(`M178 ${y-4}Q426 ${y-39} 705 ${y-16}`,'none','#e0a69f',2);for(let i=0;i<19;i++)b+=P(`M${199+i*27} ${y-12}v16`,'none','#9b627a',1.2);}
  b+=call(599,130,683,88,'نسيج يغلف حزمة كاملة')+call(449,291,451,445,'كل أسطوانة ممتدة ليفة عضلية');
 }else{
  b=P('M161 252Q274 103 541 171Q651 197 742 237L742 269Q609 306 531 349Q291 410 161 282Z','url(#b12-flesh)','#955b68',3)+P('M70 246Q129 252 185 240L187 286Q127 277 70 281Z','#e0d7bd','#a69b81',2)+P('M735 239L828 245V274L735 270Z','#dfd7c0','#a69b81',2);
  for(let row=0;row<19;row++)b+=P(`M180 ${251+row*1.3}Q344 ${150+row*11} 548 ${192+row*7}L742 ${242+row*1.2}`,'none',row%3?'#e0a09a':'#a76376',1.2);
  b+=P('M337 132Q435 94 543 141L550 346Q447 395 343 365Z','#e4d1b666','#b6a286',2)+call(411,181,437,85,'حزم داخل غلاف العضلة')+call(104,258,145,418,'وتر')+call(602,301,692,424,'ألياف متوازية داخل الحزم');
 }
 return plate(b,'تفكيك متدرج لبناء العضلة الهيكلية','عضلة ← حزمة ← ليفة متعددة الأنوية ← لييفة ← خيوط',`data-bio12-scene="muscle-hierarchy" data-level="${s.level}"`);
}

function nmj(s,p){const a=neuromuscularState(p,s);let b=P('M356 65V139Q291 155 278 207Q280 266 448 272Q617 266 620 210Q610 154 541 138V65','url(#b12-axon)','#5c827d',3);
 b+=P('M111 349Q158 302 196 324L225 329 237 351 250 327 279 329 294 352 309 326 338 330 352 351 367 326 397 329 411 352 426 327 455 330 470 351 486 327 514 329 529 352 544 327 575 330 588 351 604 326 634 330 648 352 663 328Q721 302 790 348V454H111Z','url(#b12-flesh)','#87596c',3);
 for(let row=0;row<4;row++){b+=P(`M121 ${365+row*22}Q450 ${349+row*22} 780 ${365+row*22}`,'none','#e3b4ac',8);for(let i=0;i<25;i++)b+=L(132+i*26,359+row*22,132+i*26,372+row*22,'#925d78',1.3);}
 for(let i=0;i<9;i++){const x=326+i*31,y=184+(i%3)*24;b+=C(x,y,14,'#dce4bf','stroke="#829b7e" stroke-width="1.6"');for(let j=0;j<4;j++)b+=C(x+Math.cos(j*2)*7,y+Math.sin(j*2)*6,2.4,'#c9a64c');}
 b+=mitochondrion(343,151,.7)+mitochondrion(545,171,.7);
 for(let i=0;i<13;i++){
  const x=292+i*25;b+=C(x,267,3,'#a0b6a0')+L(x,263,x-3,255,'#718d7c',1)+L(x,263,x+3,255,'#718d7c',1);
  const yy=327+(i%3===1?7:0);b+=C(x,yy,3,'#d09d9c')+L(x,yy+3,x-3,yy+11,'#a36e7b',1)+L(x,yy+3,x+3,yy+11,'#a36e7b',1);
 }
 for(let i=0;i<5;i++){const x=327+i*62;b+=P(`M${x-9} 320v22h6v-14h6v14h6v-22`,'none',a.sodiumEntry?'#b89e4c':'#8e7b91',3);}
 if(p<.18&&s.stimulus)b+=P(`M447 ${72+p/.18*68}l-13 10h19l-13 17`,'none','#d9b853',6);
 if(s.stimulus&&s.calcium&&p>=.15&&p<.4){b+=arrow(666,219,598,219,'#b99e58',3)+T(690,213,'Ca²⁺',16);for(let i=0;i<5;i++)b+=C(645-((p*3+i/5)%1)*49,225+(i%2)*10,3,'#c8ad59');}
 if(a.released)for(let i=0;i<17;i++){const q=(Math.max(0,p-.18)*2+i*.13)%1,x=309+i*17,y=270+q*54;b+=C(x,y,3.9,'#cba649');}
 if(a.sodiumEntry)for(let i=0;i<5;i++){const x=327+i*62,y=301+((p*3+i/5)%1)*65;b+=C(x,y,4,'#74a6b7')+T(x,294,'Na⁺',12);}
 if(a.stage==='recover')for(let i=0;i<6;i++){const x=337+i*44;b+=P(`M${x} 289l6 7-6 7-6-7Z`,'#9a83a4','#806986',1)+C(x-10,301,2,'#c3ad77')+C(x+12,303,2,'#c3ad77');}
 const text={rest:'راحة: الناقل محفوظ في الحويصلات',impulse:'وصول السيال إلى النهاية العصبية',blocked:'غياب شرط الكالسيوم يمنع إطلاق الناقل',release:'الحويصلات تطلق الأستيل كولين',depolarize:'الناقل يغيّر نفاذية الغشاء للصوديوم',contract:'انتشار الاستجابة وانقباض الليفة',recover:'الإنزيم يحلل الناقل فتستعاد الاستجابة',persistent:'تعطيل الإنزيم يُبقي أثر الناقل'};
 b+=call(579,183,739,111,'حويصلات ناقل في نهاية عصبية')+call(239,328,172,273,'ثنيات غشاء الليفة')+T(449,93,'نهاية عصب حركي',17)+T(450,437,a.polarity,16)+T(450,471,text[a.stage],18);
 return plate(b,'من السيال العصبي إلى استجابة الليفة','حويصلات وناقل وقنوات؛ حركة تفسيرية مبطأة بلا سرعة فسيولوجية',`data-bio12-scene="neuromuscular-junction" data-stage="${a.stage}" data-sodium="${a.sodiumEntry}"`);
}

function fatigue(s,p,t){const a=fatigueState(Number(s.effort)/100,Number(s.oxygen)/100,Number(s.rest)/100),oxygen=Number(s.oxygen)/100;let b=vessel('M87 130Q438 77 805 139',22);
 for(let i=0;i<12;i++){const q=(p+i/12)%1,x=101+q*695,y=129-34*Math.sin(q*Math.PI);b+=redCell(x,y,Math.cos(q*Math.PI)*-10);if(i/12<oxygen)b+=C(x+4,y-9,3,'#79aabb');}
 b+=P('M112 216Q428 147 785 214V379Q430 441 112 378Z','url(#b12-flesh)','#925c6c',3);
 for(let row=0;row<7;row++){const yy=230+row*22;b+=P(`M127 ${yy}Q447 ${yy-33} 780 ${yy}`,'none',row%2?'#c1838b':'#dda9a2',12);for(let i=0;i<27;i++)b+=L(145+i*23,yy-10,145+i*23,yy+9,'#8e5c77',1.4);}
 for(let i=0;i<8;i++)b+=mitochondrion(169+i*78,321+(i%2)*25,.7);
 for(let i=0;i<Math.round(a.lactate*27);i++)b+=P(`M${161+(i*83)%569} ${229+(i*47)%123}l4 4-4 4-4-4Z`,'#d4ae57','#ac8d42',1);
 for(let i=0;i<8;i++)if(i/8<oxygen){const q=(p+i/8)%1;b+=C(192+i*75,148+q*62,3.7,'#79aabb');}
 b+=call(480,293,419,449,'ألياف مخططة؛ مخازن وإمداد وطاقة')+call(169,321,176,412,'تراكيب إنتاج الطاقة')+T(446,81,'الإمداد يتجه من الدم إلى العضلة',17)+T(724,420,a.deficit>0?'ظهور تراكم رمزي للاكتيك':'لا تراكم في هذا الوضع',15);
 return plate(b,'العمل والأكسجين والراحة على مستوى الليفة','عدد العلامات رمزي؛ يعرض تفسير المنهج للإجهاد دون تشخيص',`data-bio12-scene="muscle-fatigue" data-deficit="${a.deficit}" data-lactate="${a.lactate}"`);
}

export function enhancedSupportScene(type,s,p,t=0,original=()=> ''){
 if(type==='plant-support')return support(s,p);
 if(type==='plant-movement')return plant(s,p);
 if(type==='cytoplasmic-stream')return stream(s,p);
 if(type==='muscle-hierarchy')return hierarchy(s,p,t);
 if(type==='neuromuscular-junction')return nmj(s,p);
 if(type==='sliding-filaments'){
  const a=sarcomereState(Number(s.level)/100*p,s.calcium,s.atp);
  return plate(sarcomereSVG(a,450,265,1.22,true,t)+T(450,450,!s.calcium||!s.atp?'غياب شرط البدء: لا تبدأ دورة انقباض جديدة':'الرؤوس تسحب الأكتين؛ لا يقصر أي خيط',18),'خيوط ثابتة الطول وروابط مستعرضة متحركة','المناطق A وI وH مواضع نسبية؛ لا تمثل أبعادًا ميكرومترية',`data-bio12-scene="sliding-filaments" data-activation="${a.activation}"`);
 }
 if(type==='muscle-fatigue')return fatigue(s,p,t);
 if(['axial-anatomy','limb-anatomy','joint-workbench'].includes(type))return skeletonScene(type,s,p);
 return original(s,p,t);
}

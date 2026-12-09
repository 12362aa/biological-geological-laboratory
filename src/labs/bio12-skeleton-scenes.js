import {axialInventory,limbInventory,jointMotion} from '../science/chapter1.js';
import {P,E,C,L,T,call,arrow,plate,boneTexture} from './bio12-art.js';
const bone=boneTexture;
function shaft(x,y,length,width=14,angle=0){const d=`M${-width*.8} 0Q${-width*1.5}-10 ${-width*1.3} 15L${-width*.5} 39Q${-width*.42} ${length*.6} ${-width*.65} ${length-27}Q${-width*1.6} ${length-9} ${-width} ${length}Q0 ${length+9} ${width} ${length}Q${width*1.6} ${length-10} ${width*.65} ${length-27}Q${width*.42} ${length*.6} ${width*.5} 39L${width*1.3} 15Q${width*1.5}-10 ${width*.8} 0Q0 6 ${-width*.8} 0Z`;
 return `<g transform="translate(${x} ${y}) rotate(${angle})">`+bone(d)+P(`M${-width*.35} 41Q${-width*.1} ${length*.6} ${-width*.3} ${length-28}`,'none','#c3b18b',1.5)+P(`M${width*.35} 41Q${width*.1} ${length*.6} ${width*.3} ${length-28}`,'none','#f5e8c7',1)+`</g>`;}
function pelvis(x,y,scale=1){let b=bone('M-9-54Q-56-123-144-97Q-189-73-164-21L-125 21-110 66-54 113-22 99 0 74 22 99 54 113 110 66 125 21 164-21Q189-73 144-97Q56-123 9-54L0-20Z');
 b+=bone('M-31-53Q0-65 31-53L24 29 0 61-24 29Z')+E(-64,56,24,31,'#e6e8d8','stroke="#aa9471" stroke-width="4"')+E(64,56,24,31,'#e6e8d8','stroke="#aa9471" stroke-width="4"');
 for(const sign of[-1,1]){b+=P(`M${sign*139}-78Q${sign*117}-35 ${sign*68}-18L${sign*44} 17`,'none','#c0aa80',3)+P(`M${sign*110} 13Q${sign*79}-14 ${sign*46} 12`,'none','#9b8667',5);for(let i=0;i<10;i++)b+=P(`M${sign*(141-i*7)} ${-72+i*3}l${sign*-22} ${19+i*.2}`,'none','#d2bd93',1);b+=E(sign*100,12,15,22,'#c1c9bd','stroke="#927f68" stroke-width="3"');}
 b+=P('M-13 89H13','none','#ba9497',9)+P('M-20-26Q0-18 20-26M-20-2Q0 6 20-2M-16 18Q0 25 16 18','none','#af9b7a',1.7);
 return `<g transform="translate(${x} ${y}) scale(${scale})">${b}</g>`;}
function palm(x,y,scale=1,foot=false){let b='';
 const locations=foot?[[-12,-17,12,10],[12,-23,13,11],[-23,0,8,7],[-8,0,8,7],[9,-1,8,7],[25,-2,8,7],[29,-19,8,8]]:[[-19,-18,7,6],[-5,-22,7,6],[10,-21,7,6],[24,-16,6,7],[-25,-4,7,6],[-10,-7,7,6],[5,-7,7,6],[19,-5,7,6]];
 locations.forEach(([xx,yy,rx,ry],i)=>{b+=`<g data-carpal="${i}">`+E(xx,yy,rx,ry,'url(#b12-bone)','stroke="#9e8a6b" stroke-width="1"')+`</g>`;});
 for(let finger=0;finger<5;finger++){
  const startX=(finger-2)*11,endX=(finger-2)*19,len=finger===0?25:38-(finger===4?8:0),angle=-(finger-2)*8;
  b+=`<g data-metacarpal="${finger}">`+shaft(startX,5,len,4.5,angle)+`</g>`;
  let px=startX-Math.sin(angle*Math.PI/180)*len,py=5+Math.cos(angle*Math.PI/180)*len+4,count=finger===0?2:3;
  for(let i=0;i<count;i++){const n=finger===0?15:finger===2?20-i*3:finger===4?13-i*2:17-i*2;b+=`<g data-digit="${finger}" data-phalanx="${i}">`+shaft(px,py,n,3.6,angle)+`</g>`;px-=Math.sin(angle*Math.PI/180)*(n+4);py+=Math.cos(angle*Math.PI/180)*(n+4);}
 }
 return `<g transform="translate(${x} ${y}) scale(${scale})">${b}</g>`;
}
function axial(s){let b='';
 if(s.view==='skull'){
  b=bone('M253 224C211 135 261 80 346 70Q464 48 534 124Q574 163 562 211L544 236 569 267 550 279 548 312 520 333 477 332 453 347 410 340 385 317 333 306 303 275Z');
  b+=P('M458 203Q492 180 532 207L531 247 492 263 465 243Z','#80786a','#aa9778',3)+P('M543 257L526 284 547 283Z','#7d7668','#a08c6e',1.7)+P('M327 256Q340 239 357 253L365 285 350 297 328 281Z','#c2ad89','#a38f6d',2);
  b+=bone('M347 278L359 346Q389 390 453 402L511 382 544 345 551 313 530 319 518 350 478 372 421 364 390 335 378 284 360 270Z');
  b+=P('M268 158l23-7 18 9 20-10 19 10 22-7 15 12 19-9 17 10 19-11 21 8M350 78l-8 18 9 14-10 16 9 16-6 17-14 18 7 14-12 16M457 77l-8 15 7 14-10 12 7 13-12 17','none','#b29b78',1.5);
  b+=P('M365 244Q413 270 461 248M381 285Q425 287 452 271M365 260Q397 249 427 261','none','#b9a17a',2.5);
  for(let i=0;i<10;i++){const x=418+i*11,y=321-(i>5?(i-5)*1.7:0);b+=P(`M${x} ${y}q5-5 9 0v14q-4 4-8 0Z`,'#f6e9c8','#aa9471',.8)+P(`M${x} ${y+16}q4-3 8 0v9q-4 4-8 0Z`,'#edddba','#aa9471',.8);}
  b+=call(367,128,194,85,'جزء مخي: 8 عظام')+call(520,286,719,241,'جزء وجهي: 14 عظمة')+call(464,383,705,425,'الفك السفلي')+T(707,339,'أجواف وحواف واتصالات مسننة',16);
 }else if(s.view==='thorax'){
  for(let i=0;i<12;i++){const y=111+i*24;b+=bone(`M435 ${y}q15-6 30 0v14q-15 7-30 0Z`);}
  // Twelve paired ribs; the last two terminate freely, never at the sternum.
  for(let i=11;i>=0;i--){const y=104+i*21,w=89+Math.sin((i+1)/13*Math.PI)*112;for(const sign of[-1,1]){
   const end=i<7?22:i<10?33+(i-7)*10:94+(i-10)*18,ey=i<7?y+52:i<10?312+(i-7)*10:y+31;
   b+=`<g data-rib="${i+1}" data-side="${sign}" data-floating="${i>=10}">`+P(`M${450+sign*13} ${y}C${450+sign*w} ${y-35} ${450+sign*(w+36)} ${y+31} ${450+sign*(end+30)} ${ey}`,'none','#9d8a69',12)+P(`M${450+sign*13} ${y-1}C${450+sign*w} ${y-36} ${450+sign*(w+36)} ${y+30} ${450+sign*(end+30)} ${ey-1}`,'none','#e8d6b0',8);
   if(i<10)b+=P(`M${450+sign*(end+30)} ${ey-1}Q${450+sign*(end+3)} ${ey+5} ${450+sign*end} ${ey-10}`,'none','#afc0b8',6);b+='</g>';
  }}
  b+=bone('M431 104Q450 91 469 104L462 148 468 302 451 342 435 302 439 148Z')+P('M436 148H464M437 189H465M437 230H466M438 271H466','none','#baaa88',1.2)+bone('M443 339L451 372 459 339Z');
  b+=call(450,172,714,104,'القص أماميًا')+call(606,247,739,235,'12 زوجًا من الضلوع')+call(575,369,713,425,'زوجان عائمان لا يتصلان بالقص')+call(413,113,179,101,'فقرات واتصال خلفي');
 }else if(s.view==='vertebra'){
  b=bone('M348 312Q315 284 336 252L365 232 363 202 312 207 272 235 251 224 300 170 359 174 388 148 401 95 419 71 434 100 444 149 477 175 537 171 585 224 565 235 523 207 474 202 473 230 505 251Q523 285 493 314Z');
  b+=E(420,243,52,42,'#c8d6d1','stroke="#a59170" stroke-width="10"')+E(420,243,41,33,'#9fbabd','stroke="#d4d5bb" stroke-width="2"');
  b+=E(420,335,102,63,'url(#b12-bone)','stroke="#a28b68" stroke-width="3"');
  for(let i=0;i<43;i++){const a=i*2.4,r=9+Math.sqrt(i)*10,x=420+Math.cos(a)*r*1.2,y=335+Math.sin(a)*r*.65;b+=P(`M${x-4} ${y-3}l7-4 7 6-7 6Z`,'none','#c1ad86',1);}
  b+=E(370,179,17,22,'#b7b9bb','stroke="#9b8c78" stroke-width="2"')+E(469,179,17,22,'#b7b9bb','stroke="#9b8c78" stroke-width="2"')+call(420,338,709,426,'جسم أمامي يتحمل الحمل')+call(420,241,713,211,'قناة عصبية داخل الحلقة')+call(418,104,204,83,'نتوء شوكي')+call(287,211,160,277,'نتوء مستعرض');
 }else{
  const inventory=axialInventory(),names=['7 عنقية','12 صدرية','5 قطنية','5 عجزية ملتحمة','4 عصعصية ملتحمة'],startY=[78,147,280,353,412],step=[9.2,10.8,13.8,11.2,10],scales=[.57,.71,.91,.77,.45];
  inventory.vertebrae.forEach((count,k)=>{for(let i=0;i<count;i++){const y=startY[k]+i*step[k],x=413+Math.sin((y-85)/350*Math.PI*2)*19,w=26*scales[k],body=`M${x-w} ${y}q${w}-5 ${2*w} 0l2 7q-${w} 5-${2*w+3} 0Z`;b+=`<g data-vertebral-region="${k}" data-vertebra="${i}">`+bone(body)+P(`M${x+w} ${y+1}l${30*scales[k]} 4-${23*scales[k]} 8-${11*scales[k]}-4`,'#d9c69d','#a18d6c',1)+`</g>`;if(k<3)b+=P(`M${x-w+2} ${y+8}q${w} 3 ${2*w-2} 0`,'none','#a9bbb5',2);}});
  b+=P('M380 78Q370 188 391 270T369 399','none','#9ab3af',4)+call(379,214,186,209,'مسار القناة العصبية')+names.map((n,i)=>call(450,startY[i]+[26,52,29,24,17][i],661,startY[i]+[29,55,32,27,20][i],n,18)).join('');
 }
 return plate(b,{skull:'تشريح الجمجمة؛ عظام حماية ووجه',thorax:'القفص الصدري والاتصال بالقص',vertebra:'فقرة عظمية — منظور علوي',column:'العمود الفقري واختلاف مجموعاته'}[s.view],'تشريح أصلي نسبي؛ الترقيم وأعداد المجموعات من كتاب الطالب',`data-bio12-scene="axial-anatomy" data-view="${s.view}"`);
}
function limb(s){const lower=s.limb==='lower',inventory=limbInventory(s.limb);let b='';
 if(s.part==='girdle'){
  if(lower)b=pelvis(440,250,1.21)+call(289,156,176,105,'حرقفة')+call(333,322,158,371,'تجويف حقي')+call(440,359,686,425,'ارتفاق عاني')+call(543,329,714,317,'عانة وورك');
  else{b=bone('M317 131Q355 107 401 146L499 296 391 348 325 279 299 189Z')+bone('M315 129Q351 100 403 127Q478 144 535 117Q569 111 589 133L577 151Q550 135 520 147L414 156Q360 132 322 155Z')+P('M324 166Q373 198 466 235M334 179L362 280Q384 314 418 314','none','#bda77f',3)+E(486,274,26,37,'#c2cfc5','stroke="#9e8e72" stroke-width="4"')+shaft(509,293,125,22,-7)+call(365,251,168,238,'لوح الكتف مثلث ومفلطح')+call(479,139,702,92,'ترقوة رفيعة')+call(489,271,712,248,'التجويف الأروح')+call(515,360,714,419,'اتصال رأس العضد');}
 }else if(lower){
  b=pelvis(421,105,.46)+shaft(468,152,129,21,-9)+E(488,279,12,16,'url(#b12-bone)','stroke="#a48e6d" stroke-width="2"')+shaft(480,307,104,13,1)+shaft(509,308,107,7,3)+palm(489,428,.45,true)+call(478,210,695,160,'عظم الفخذ')+call(490,279,704,268,'رضفة أمام الركبة')+call(480,361,258,335,'قصبة داخلية')+call(505,367,712,354,'شظية خارجية')+call(490,424,253,428,'رسغ القدم: 7')+T(709,452,'مشط: 5 ؛ سلاميات: 14',16);
 }else{
  b=bone('M366 76Q393 61 419 80L455 133 408 151 375 130Z')+P('M371 74Q419 60 472 81','none','#dfcda6',11)+shaft(460,116,145,21,2)+shaft(449,283,106,10,4)+shaft(481,286,107,9,-2)+palm(457,415,.53)+call(459,184,706,143,'عضد')+call(443,332,246,298,'زند؛ طرف علوي قوي')+call(483,344,711,326,'كعبرة؛ طرف سفلي أعرض')+call(455,406,245,413,'رسغ اليد: 8')+T(713,451,'راحة: 5 ؛ سلاميات: 14',16);
 }
 return plate(b,lower?'حزام حوضي وطرف سفلي':'حزام صدري وطرف علوي','الإبهام أو الإصبع الكبير سلاميتان؛ بقية الأصابع ثلاث لكل منها',`data-bio12-scene="limb-anatomy" data-limb="${s.limb}" data-part="${s.part}" data-wrist-count="${inventory.wrist}"`);
}
function joint(s,p){const m=jointMotion(s.joint,Number(s.amount)/100*p),a=m.flexion;let b='';
 if(s.joint==='fibrous'){
  let seam='M440 126';for(let i=0;i<18;i++)seam+=`l${i%2?12:-12} 17`;
  b=bone('M184 145Q267 91 440 125V433H187Z')+bone('M440 125Q600 84 720 145L716 433H440Z')+P(seam,'none','#f0e4bf',6)+P(seam,'none','#9d8b6c',2)+T(446,454,'ألياف واتصال مسنن ثابت',18);
 }else if(s.joint==='cartilage'){
  b=`<g transform="rotate(${-a/2} 448 263)">`+bone('M331 110Q442 89 567 110L575 216Q449 239 325 216Z')+`</g>`+P('M326 236Q448 216 573 236V278Q449 297 327 278Z','#adc1bb','#8fa6a4',2);
  for(let i=0;i<9;i++)b+=P(`M${332+i*27} 241q9 14 0 32`,'none','#cbd6c5',1.7);
  b+=`<g transform="rotate(${a/2} 448 263)">`+bone('M325 299Q449 278 575 299L567 410Q445 433 331 410Z')+`</g>`+call(572,257,740,257,'نسيج غضروفي؛ حركة محدودة');
 }else if(s.joint==='ball'){
  const angle=-30+a*.68;b=bone('M293 111Q380 113 413 179L424 194Q384 232 416 282L391 302 340 247 292 215Z')+P('M418 187Q382 235 416 278','none','#9ebfc0',11);
  b+=`<g transform="rotate(${angle} 452 235)">`+E(452,235,45,47,'url(#b12-bone)','stroke="#a28d6e" stroke-width="2"')+shaft(473,274,153,18,-8)+`</g>`;
  const rad=angle*Math.PI/180,x=452+(485-452)*Math.cos(rad)-(284-235)*Math.sin(rad),y=235+(485-452)*Math.sin(rad)+(284-235)*Math.cos(rad);
  for(let i=0;i<6;i++)b+=P(`M${393+i*4} ${178+i*8}Q${447+i*3} ${160+i*12} ${x+i*2} ${y-i*4}`,'none',s.highlight==='ligament'?'#d1b367':'#c4bd9e',2.5);
  b+=call(396,234,171,231,'تجويف مبطن بالغضروف')+call(450,232,722,126,'رأس كروي')+T(698,383,'حركة في أكثر من اتجاه',18);
 }else{
  const pivot=[439,259],r=-a*Math.PI/180,point=(x,y)=>[pivot[0]+(x-pivot[0])*Math.cos(r)-(y-pivot[1])*Math.sin(r),pivot[1]+(x-pivot[0])*Math.sin(r)+(y-pivot[1])*Math.cos(r)];
  b=shaft(430,82,153,24,-3)+E(439,250,39,26,'url(#b12-bone)','stroke="#a68f6b" stroke-width="2"')+P('M403 260Q438 283 478 260','none','#a1c0be',10);
  b+=`<g transform="rotate(${-a} 439 259)">`+P('M400 282Q441 267 481 282','none','#a7c4bd',9)+shaft(439,302,128,21,0)+shaft(480,309,120,7,0)+`</g>`;
  const tendon=s.highlight==='tendon';for(let i=0;i<6;i++){const end=point(405+i*2,311);b+=P(`M${404+i*2} 223Q${378+i*2} 266 ${end[0]} ${end[1]}`,'none',tendon?'#c8bea4':'#d2b574',2.5);}
  for(let i=0;i<6;i++){const end=point(473+i,307);b+=P(`M${477+i} 222Q${507+i} 265 ${end[0]} ${end[1]}`,'none',tendon?'#c8bea4':'#d2b574',2.5);}
  const end=point(421,326);b+=P('M351 101Q306 170 355 217L380 239','none','#b16f7c',22)+P(`M380 239Q384 280 ${end[0]} ${end[1]}`,'none',tendon?'#e5d3a5':'#c6bd9e',9)+call(503,260,719,222,'غضروف وتجويف وسائل زلالي')+call(355,172,171,265,tendon?'وتر يصل عضلة بعظم':'أربطة تصل عظمًا بعظم');
 }
 return plate(b,'اتصال العظام وحدود الحركة','الزوايا والحجوم تعليمية؛ لا تمثل مدى طبيًا مقيسًا',`data-bio12-scene="joint-workbench" data-joint="${s.joint}" data-flexion="${m.flexion}"`);
}
export function skeletonScene(type,s,p=0){return type==='joint-workbench'?joint(s,p):type==='limb-anatomy'?limb(s):axial(s);}

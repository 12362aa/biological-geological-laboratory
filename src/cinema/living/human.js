// A sagittal sectional atlas, microscopy sequences and a time-lapse cycle.
// The timing is analytical: each seek reconstructs the actual stage of the event.
import {tools,sin,cos,PI,T,abs,max,min,sqrt,exp,floor,ease,sat,mix,R,ar,ice,gold,ivory,pink,mint,lilac,rose,peach,aqua,grape,honey} from './ink.js';
export function paint(g,s,p){
 const {tr,fade,lin,rad,oval,bead,path,line,curve,clip,tube,speck,label,call,flow,cell,fill}=tools(g);
 const j=s.quiz?({'3-12':6,'3-13':21,'3-14':31,'3-15':39,'3-16':57,'3-17':64,'3-18':70})[s.lesson]:(s.j>=173?s.j-173:s.j);
 const q=ease(p,.04,.94),t=p*T;
 function gland(x,y,w,h,cs,n=45){
  bead(x,y,w,cs,h);
  for(let i=0;i<n;i++){
   let a=i*2.4,r=.88*sqrt(i/n);
   bead(x+w*r*cos(a),y+h*r*sin(a),w*.15,cs,h*.18,a);
  }
 }
 function male(){
  // Longitudinal section. The two fluids meet only at the common outlet.
  let blocked=j>=58;
  let sac=path('M513 213 C504 180 415 186 411 111 C406 21 596 26 615 90 Q637 153 557 186 L546 220 Z',lin(523,55,493,211,'#fec4b8','#aa5365','#772c4d'),pink,3);
  clip(sac,()=>{
   speck(409,28,230,180,950,'#5c113a42',2.4);
   for(let i=0;i<22;i++)curve(416+i*9,36,380+i*12,163,502+i*3,130,516+i*1.5,209,'#fff5c82d',2)
  });
  path('M523 207 C531 159 451 176 440 116 C438 63 587 45 589 109 C591 169 539 142 538 209Z',rad(511,107,94,'#ecd193','#b18168','#652e43'),'#ffd6ae',3);
  path('M640 151 C688 209 659 236 618 271 Q588 304 479 309 C369 295 274 324 218 386 L252 437 Q367 370 495 371 C692 374 782 232 680 131Z',lin(443,288,465,409,'#c5637d','#f09794','#823957'),'#ffb4a1',2);
  gland(536,228,58,42,rose,42);
  gland(641,167,34,66,honey,36);
  gland(594,284,18,14,peach,15);
  tube('M641 177 Q638 203 578 216 L535 234',12,peach);
  tube('M593 281 L565 314',7,peach);
  let outlet='M531 193 C534 281 568 280 563 311 Q551 343 451 339 Q318 338 232 409';
  tube(outlet,18,rose);path(outlet,null,'#551839',9);
  path('M518 374 Q490 466 544 519 C604 583 782 548 732 432 Q714 393 666 347 Z',rad(600,441,131,'#ffb9a3','#d57b79','#833b61'),'#f8a899',3);
  let testis='M615 376 C554 346 512 420 546 489 C581 553 682 515 668 439 Q659 395 615 376Z';
  let a=path(testis,rad(576,401,110,...peach),'#ffe2bf',6);
  clip(a,()=>{
   for(let k=0;k<29;k++){
    let x=533+R(k)*147,y=375+R(k+36)*147;
    curve(x,y,x+36,y-48,x-28,y-29,641,421,'#90274491',3);
    curve(x+1,y,x+37,y-49,x-28,y-29,643,421,'#fff6bb9e',1);
   }
  });
  const epi='M597 381 C698 320 729 501 647 500';
  tube(epi,26,peach);
  for(let i=0;i<=38;i++){let a=i/38*3.68-2.12;oval(641+54*cos(a),436+65*sin(a),12,5,'#ffcd94','#9d484b',1.6,a)}
  let vas='M646 500 C757 511 725 301 731 238 C745 91 686 35 629 66 Q597 82 607 153 Q617 188 574 202 L535 234';
  tube(vas,15,aqua);
  let pts=[[600,377],[634,367],[669,383],[689,413],[693,450],[684,479],[647,500],[687,492],[710,457],[723,410],[729,302],[731,238],[726,157],[706,98],[668,62],[630,66],[609,91],[607,151],[602,181],[574,202],[535,234],[540,260],[560,291],[562,313],[537,333],[491,338],[451,339],[353,351],[278,378],[233,409]];
  if(blocked){line(712,275,745,278,gold,9);line(712,289,744,292,gold,9);call('موضع الربط',873,295,732,283,gold)}
  if(j===0||j===3||blocked)flow(pts,p*1.32,6,5,honey,0,blocked?.348:j===0?.225:1);
  if(j===1||j===3){
   flow(pts,p,6,5,honey,.21,.7);flow([[643,153],[641,191],[603,211],[535,234]],p*2,4,5,grape);
   flow([[509,226],[526,237],[543,266]],p*1.6,3,4,aqua);
   flow([[596,284],[562,311]],p*2,2,4,honey)
  }
  if(j===2||j===3)flow(pts,p*2,7,5,honey,.69,1);
  // Trace a single front through the duct. The microscope stays outside the section.
  let lo=j===2?20:j===1?6:0,end=blocked?10.12:j===0?6:j===1?20:29;
  let progress=(p*1.38)%1,head=mix(lo,end,blocked?min(1,progress*1.7):progress);
  function pt(a){
   let k=min(28,floor(a)),[x,y]=pts[k],[X,Y]=pts[k+1];
   return [mix(x,X,a-k),mix(y,Y,a-k)]
  }
  for(let i=0;i<30;i++){
   let u=max(lo,head-i*.085),v=max(lo,head-(i+1)*.085);
   fade(.93*(1-i/30),()=>line(...pt(u),...pt(v),gold,10-i*.25))
  }
  let [u,v]=pt(head);
  oval(u,v,28,28,rad(u,v,27,'#fff68888','#ffcd4200'));
  bead(u,v,8,honey);
  if(blocked&&head>=10)oval(729,291,19+6*sin(t*4),19+6*sin(t*4),null,gold,3);
  const cx=110,cy=309,r=84;
  oval(cx,cy,r,r,rad(cx,cy,r,'#256375','#163249','#0f1427'),ice,3);
  clip(null,()=>{
   for(let side of [-1,1]){
    for(let i=0;i<11;i++){
     let x=25+i*17,y=cy+side*(69-4*sin(i+t));
     bead(x,y,12,rose,17);bead(x,y,4,grape,6)
    }
   }
   for(let k=0;k<4;k++){
    let a=(p*1.56+.41*k)%1,b=blocked?min(.82,a*1.4):a;
    let x=220-224*b,y=cy-32+20*k+6*sin(t*3+k);
    sperm(x,y,.265,cos(t*2+k)*.09,k)
   }
   if(blocked)tube('M40 241 Q77 303 42 379',14,honey)
  });
  label(blocked?'توقّف المرور':'تكبير توضيحي',cx,420,ice);
  call('المثانة',267,75,475,109,ivory);
  call('الحويصلة المنوية',865,90,643,167,j===1?gold:ivory);
  call('البروستاتا',272,179,509,221,pink);
  call('غدة كوبر',317,257,589,282,pink);
  call('مجرى البول',172,482,275,382,j===2?gold:ivory);
  call('الخصية',404,507,584,462,gold);call('البربخ',865,486,686,463,peach[0]);
  call('الوعاء الناقل',876,198,730,212,ice);
 }
 function sperm(x,y,sc,angle=0,phase=0,factor=1){
  tr(x,y,sc,()=>{
   let ox=57,oy=0;
   for(let i=1;i<=48;i++){
    let u=i/48,w=(1-u)*6+1,b=-u*52*sin(u*9.3-4*t+phase)*factor,a=57+u*357*factor;
    line(ox,oy,a,b,'#44889b',w+2);line(ox,oy,a,b,ice,w);ox=a;oy=b
   }
   tube('M14 0 L63 0',13,aqua);
   for(let i=0;i<10;i++)oval(24+i*4,0,2.25,7,rad(24+i*4,0,7,...honey),honey[3],.8,-.41);
   line(17,-3,17,3,ivory,2);line(19,-2,22,-2,ivory,2);
   bead(0,0,23,aqua,14);bead(2,0,17,grape,11);
   path('M-7 -13 Q-33 0 -7 13 Q-39 0 -7 -13Z',gold,gold,3);
  },angle)
 }
 function tubule(){
  let x=462,y=278;
  bead(x,y,246,rose,241);oval(x,y,226,222,rad(x,y,221,'#402039','#672347','#b15572'),'#ffc8ac',5);
  for(let i=0;i<12;i++){
   tr(x,y,1,()=>{
    path('M-40 -219 Q-17 -187 -21 -150 L-44 -105 Q-18 -91 -8 -73 L18 -94 Q11 -158 45 -217Z',lin(0,-219,0,-81,...aqua),ice,1.6);
    bead(1,-186,14,grape,24)
   },i*T/12)
  }
  for(let k=0;k<3;k++)for(let i=0,n=23+6*k;i<n;i++){
   let a=T*i/n+k*1.33,d=108+43*k+5*sin(i+t);
   if(i%4!==1){bead(x+d*cos(a),y+d*sin(a),14+k*2,peach);bead(x+d*cos(a),y+d*sin(a),9,grape)}
  }
  for(let i=0;i<18;i++){let a=i*T/18,d=91-8*(p+i/18);sperm(x+d*cos(a),y+d*sin(a),.192,a+PI,i)}
  for(let i=0;i<9;i++){let a=2.39*i;bead(736+cos(a)*sqrt(i)*13,164+sin(a)*sqrt(i)*13,17,honey)}
  flow([[753,165],[806,189],[844,184],[893,156]],p,6,4,honey);
  call('سرتولي',97,111,368,113,ice);call('خلايا بينية',831,62,736,154,gold);
  call('تستوستيرون',873,256,846,181,gold);
  call('التجويف',126,401,x,y,ivory);call('أمهات المني',831,449,617,397,pink);
 }
 function chrom(x,y,u,cs,double=true){
  tr(x,y,u,()=>{
   curve(-10,-19,-1,-7,2,11,10,19,cs[3],10);curve(-10,-19,-1,-7,2,11,10,19,cs[0],6);
   if(double){line(-9,19,9,-19,cs[3],10);line(-9,19,9,-19,cs[0],6)}
   bead(0,0,4,honey)
  })
 }
 // The cleavage furrow progresses unevenly in the oocyte, leaving a small polar body.
 function divide(x,y,r,a,kind=1,asym=false,angle=0,family=aqua){
  let split=ease(a,.25,.77),pinch=ease(a,.47,.82),away=ease(a,.7,.96);
  tr(x,y,r/100,()=>{
   const left=asym?4:38,right=asym?97:38,neck=asym?82:0;
   let l=-100-left*pinch,h=100+right*pinch*.48,ny=(asym?58:96)*(1-pinch),cs=peach;
   if(pinch<.998){
    g.beginPath();g.moveTo(l,0);
    if(asym){g.bezierCurveTo(l,-135,45,-133,neck,-ny);g.bezierCurveTo(116,-ny-24,h+12,-26,h,0);g.bezierCurveTo(h+12,26,116,ny+24,neck,ny);g.bezierCurveTo(45,133,l,135,l,0)}else for(let v of [-1,1]){
     let start=v<0?l:h,end=v<0?h:l,sp=v<0?1:-1;
     g.bezierCurveTo(start,v*124,neck-44*sp,v*(100+pinch*56),neck,v*ny);
     g.bezierCurveTo(neck+44*sp,v*(100+pinch*56),end,v*108,end,0);
    }
    fill(rad(-9,0,135,...cs),cs[0],2);
    fade(1-pinch,()=>{
     for(let k=0;k<36;k++){let u=R(k)*T,d=sqrt(R(k+26))*77;oval(cos(u)*d,sin(u)*d,2,1.8,'#8b393b86')}
     for(let m of [-1,1])for(let k=-3;k<=3;k++)curve(m*79,0,m*39,k*17,0,k*14,-m*79,0,'#fff7d7a8',.9);
    })
   }else{cell(-left-(asym?3:42)*away,0,asym?95:71,peach,0,p);cell(asym?126+31*away:38+42*away,0,asym?26:71,peach,0,p)}
   for(let m of [-1,1]){
    let cx=m*(13+(m<0?left:right)*split+(m<0&&asym?-9:asym?46:29)*away);
    if(asym&&m<0)cx=-13+split*6;
    let scale=asym&&m>0?1-.57*split:1;
    fade(away,()=>bead(cx,0,scale*36,grape));
    for(let k of [-1,1])chrom(cx,k*16*scale,.59*scale,kind===0?(k<0?aqua:rose):kind===1?(m<0?aqua:rose):family,kind===1);
   }
  },angle)
 }
 function meiosis(){
  let egg=j>=19,first=j===5||j===19;
  if(first){
   divide(306,263,122,p,0);
   let r=58+71*q;cell(745,260,r,peach,.44,p);
   label(egg?'أمهات البيض  ٢ن':'أمهات المني  ٢ن',300,61,gold);
   label(egg?'خلية بيضية أولية  ٢ن':'خلية منوية أولية  ٢ن',748,61,ice);
   label('ميتوزي',305,469);label('نمو',754,469,ice);
  }else if(egg){
   let second=j>=23;
   if(second){
    divide(413,283,183,ease(p,.16,.84),2,true);
    divide(722,143,52,ease(p,.49,.99),2,false,-.32);
    fade(1-ease(p,.2,.38),()=>sperm(72+174*ease(p,0,.29),295,.48,PI));
    label('بويضة  ن',400,516,gold);
    label('الأجسام القطبية',802,386,ice);
    call('الجسم الأول',855,57,733,135,lilac)
   }else{
    divide(455,274,183,j===20?p:.42+.58*p,1,true);
    call('السيتوبلازم',171,89,333,222,pink);
    fade(ease(p,.27,.65),()=>{label('ثانوية  ن',416,510,gold);call('جسم قطبي  ن',827,144,724,268,ice)})
   }
  }else{
   let u=ease(p,0,.48),v=ease(p,.46,.98);
   if(p<.48)divide(500,275,158,u,1);
   else for(let m of [-1,1])divide(500+m*(127+95*v),275,112,v,2,false,PI*.5,m<0?aqua:rose);
   label(p<.46?'الميوزي الأول':'الميوزي الثاني',500,36,gold);
   label(p<.25?'خلية منوية أولية  ٢ن':p<.76?'خليتان ثانويتان  ن':'أربع طلائع  ن',500,527,ice)
  }
  label('الصبغيات ممثّلة بعدد مختصر',124,536,ivory,17);
 }
 function germ(){
  if(j<=9){
   for(let i=0;i<4;i++){
    let d=ease(p,i*.052,.79+i*.052),x=389+83*(i%2)-157*d,y=95+i*128;
    fade(1-d,()=>cell(x,y,55-19*d,peach,.53,p,i));
    sperm(x,y,1.16+.24*d,0,i*2,d);
   }
   label('ن',904,272,ice);
  }else{
   let x=235-(j===12?120:15)*p,y=279+9*sin(t*2),z=j===10?1.95:1.79;
   sperm(x,y,z,0,.3);
   call('الأكروسوم',114,129,x-21*z,y,gold);
   call('النواة  ن',156,430,x,y,lilac);
   call('العنق',394,119,x+18*z,y,ivory);
   call('الميتوكوندريا',479,449,x+44*z,y,gold);
   let u=.5;
   call('الذيل',776,105,x+(57+u*357)*z,y-u*52*sin(u*9.3-4*t+.3)*z,ice);
   if(j===10){fade(.52+.44*cos(2*t),()=>oval(x-9,y,59,41,null,ice,4))}
   else for(let k=0;k<7;k++){let u=(p*2+k/7)%1;bead(x+z*(24+u*39),y-13,4,honey)}
  }
 }
 function ovary(){
  let mature=j!==16,burst=mature?ease(p,.21,.65):0,xc=554+21*burst;
  let obj=path('M147 310 C123 126 314 54 531 88 C789 120 752 372 599 444 C438 526 182 488 147 310Z',rad(414,240,289,...rose),'#ffc7a6',7);
  clip(obj,()=>{
   speck(138,63,609,440,3600,'#6c1d423e',3);
   for(let i=0;i<26;i++)curve(150,351,336,328,332,135+R(i)*291,668,185+i*6,i%3?'#65184047':'#ffdca989',2);
  })
  for(let [x,y,r] of [[227,280,18],[286,183,32],[365,310,54],[304,394,24],[422,409,17],[409,157,26]]){
   bead(x,y,r,peach);bead(x,y,r*.67,rose);bead(x,y,r*.29,grape)
  }
  let radius=79+(mature?55:54*q);
  bead(xc,265,radius,peach);bead(xc,265,radius*.86,aqua);
  for(let i=0;i<44;i++){let a=T*i/44;bead(xc+radius*.92*cos(a),265+radius*.92*sin(a),radius*.076,rose)}
  fade(burst,()=>gland(xc,265,radius*.96,radius*.96,honey,118));
  let ex=xc+radius*.56+202*burst,ey=243-61*burst;
  cell(ex,ey,32,peach,.49,p);
  for(let i=0;i<24;i++)bead(ex+35*cos(i*T/24),ey+35*sin(i*T/24),4,honey);
  call('حويصلات نامية',144,107,299,187);
  call(burst>.6?'الجسم الأصفر':'حويصلة جراف',795,411,xc+39,336,gold);
  call('خلية بيضية',822,67,ex,ey,ice);
 }
 function uterus(){
  let block=j===57,implant=j===67;
  const shell=path('M335 129 C403 76 602 78 665 129 C693 217 619 244 586 342 Q562 420 588 481 Q546 528 500 506 Q454 528 412 481 Q438 420 414 342 C381 244 307 217 335 129Z',rad(475,204,274,...rose),pink,4);
  clip(shell,()=>{
   speck(320,84,360,440,2300,'#75253452',2.5);
   for(let i=0;i<23;i++)curve(335+i*3,131+i*4,437,89+7*i,547,95+6*i,679-4*i,137+i*4,'#ffe0b345',1.5)
  });
  path('M347 146 Q499 177 653 146 Q528 222 519 342 L511 486 Q500 462 489 486 L481 342 Q478 236 347 146Z',lin(385,222,622,215,'#a64064','#652442','#a64064'),'#ffc4a7',18);
  for(let k of [-1,1])tr(500,0,k,()=>{
   tube('M146 150 C223 153 235 56 330 93 Q389 113 360 201',29,rose);
   path('M146 150 C223 153 235 56 330 93 Q389 113 360 201',null,'#70244d',8);
   for(let z=0;z<13;z++){
    let a=sin(t*3+z)*6;
    curve(361,180,373-z*2,213,314+z*6,202+z*3,303+z*7+a,226+20*sin(z*.48),pink,6)
   }
   bead(282,247,66,peach,46,-.3);
   for(let i=0;i<9;i++){let a=i*2.37;bead(282+42*cos(a)*R(i),247+24*sin(a)*R(i),7+R(48+i)*8,i%3?rose:honey)}
   if(block){line(241,80,251,116,gold,7);line(252,76,262,112,gold,7)}
  },0,1);
  if(j===56){
   let y=174+36*(1-q);
   tube('M440 '+y+'h120 M500 '+y+'v113',10,aqua);
   for(let i=0;i<10;i++)line(493,y+19+i*7,507,y+17+i*7,gold,4);
   for(let k of [-1,1])curve(500,y+113,510,331,495,374,500+15*k,467,ice,1.8);
   for(let i=0;i<5;i++){let u=(p*1.2+i/5)%1;bead(501+6*sin(11*u),450-u*139,4,honey)}
   call('اللولب',744,365,507,y+75,gold);
  }else if(implant){
   let x=502+59*q,y=228-42*q;blast(x,y,37,p);
   call('الانغراس',740,375,x,y,gold);
  }else{
   let route=[[783,227],[833,213],[862,183],[867,133],[833,96],[786,87],[748,99],[705,137],[645,150],[596,161],[543,193]];
   let u=block?.549*q:j===14?.47*q:.24+.76*q;
   let i=min(9,floor(10*u)),a=u*10-i;
   let x=mix(route[i][0],route[i+1][0],a),y=mix(route[i][1],route[i+1][1],a);
   cell(x,y,13.5,peach,.5,p);
   call(block?'توقّف العبور':'الخلية البيضية',878,351,x,y,gold);
  }
  call('قناة فالوب',204,39,198,90,ice);call('المبيض',129,357,213,250,pink);
  call('بطانة الرحم',251,435,457,268,peach[0]);call('عنق الرحم',755,493,543,469);
 }
 function cycle(){
  let pregnant=j>=35;
  let [a,b]=[[1,12],[5,14],[1,14],[11,16],[14,24],[11,25],[21,28],[1,6],[1,10],[16,28],[19,28]][j-26];
  let day=mix(a,b,p),xp=d=>78+31*d;
  const bell=(x,c,w)=>exp(-(((x-c)/w)**2));
  let curves=[
   ['FSH',gold,d=>.14+.21*bell(d,5,3.3)+.22*bell(d,14,1.2)],
   ['الإستروجين','#ff94ad',d=>.09+.51*bell(d,12,2.9)+.31*bell(d,21,4.6)],
   ['LH','#cd98ff',d=>.055+.914*bell(d,14,1.04)],
   ['البروجسترون','#8ef4b7',d=>.046+.68*bell(d,min(21,pregnant?d:21),4.7)*ease(d,13,19)]
  ];
  function h(d){return 34+65*(1-ease(d,1,5))+48*ease(d,5,15)+51*ease(d,14,22)-(pregnant?0:18)*ease(d,25,28)}
  for(let [i,[title,c,fn]] of curves.entries()){
   label(title,179+221*i,34,c,22,188);
   for(let z=0;z<2;z++){
    let end=z?day:28;
    g.beginPath();for(let d=1;d<=end;d+=.05)g.lineTo(xp(d),285-203*fn(d));
    fill(null,c+(z?'ff':'4d'),z?5:3);
   }
   oval(xp(day),285-203*fn(day),6,6,c,ivory,1)
  }
  line(109,290,946,290,ivory,1);
  for(let d=1;d<=28;d++){
   const x=xp(d);
   if([1,5,10,14,21,28].includes(d))label(ar(d),x,319,ivory,17);
   const height=h(d);
   line(x,499,x,502-height,lin(x,371,x,501,...rose),31);
   for(let k=0;k<4;k++)curve(x+k*6-8,509,x-14+k*4,481,x+18,476-height*.57,x-9+k*6,510-height,'#7a173d82',2.3)
  }
  line(91,512,963,512,'#8e3b55',17);
  let X=xp(day);line(X,67,X,522,'#fff4cfb3',2);
  let r=day<14?11+24*ease(day,1,14):32-19*ease(day,22,28)*(pregnant?0:1);
  if(day<14){bead(X,370,r,peach);bead(X,370,r*.76,aqua);bead(X+5,366,r*.29,peach)}
  else {gland(X,363,r,r*.85,honey,25);if(day<17)cell(X+(day-14)*29,347,9,peach,.38,p)}
  if(day<6)for(let i=0;i<20;i++){let u=(p+i*.19)%1;oval(X+32*(R(i)-.5),426-u*86,2,5,'#ec8383')}
  label('اليوم  '+ar(Math.round(day)),111,540,gold,18);
  label('بطانة الرحم',512,541,pink,19);
  label(pregnant?'مع حدوث حمل':'دورة توضيحية',866,541,ice,18);
 }
 function fertilize(x,y,z,seed=0){
  tr(x,y,z,()=>{
   let entry=ease(p,.07,.53),join=ease(p,.49,.86);
   for(let i=0;i<69;i++){let a=i*T/69+.037*p;bead(157*cos(a),157*sin(a),11,peach,14,a-.8)}
   cell(0,0,143,peach,0,p,seed);
   oval(0,0,130,130,null,join>.1?gold:'#ffdfc4',6);
   for(let i=0;i<3;i++){let a=-.83+i*.83,d=i===1?323-entry*207:301-118*entry+29*join;
    fade(i===1?1-ease(p,.51,.67):1,()=>sperm(cos(a)*d,sin(a)*d,.47,a,i))
   }
   fade(1-ease(p,.73,.86),()=>{
    bead(-44+44*join,0,37,grape);
    fade(ease(p,.48,.54),()=>bead(109-109*join,0,33,aqua))
   });
   fade(ease(p,.77,.9),()=>bead(0,0,50,grape));
   label(join>.92?'لاقحة  ٢ن':'ن   +   ن',0,224,gold,27);
  })
 }
 function cleave(x,y,r,k){
  // Equal-volume cleavage illustrated in a fixed envelope.
  oval(x,y,r,r,rad(x,y,r,'#d5666780','#8a426c89','#ffc5b356'),peach[0],4);
  const sites=[[[0,0]],[[-.44,0],[.44,0]],[[-.34,-.34],[-.34,.34],[.34,-.34],[.34,.34]],
   [[-.64,-.24],[-.24,-.62],[-.23,.015],[-.32,.555],[.31,-.58],[.25,-.04],[.22,.62],[.64,.22]],
   [[-.73,-.2],[-.7,.22],[-.515,-.55],[-.12,-.71],[-.335,-.16],[-.29,.245],[-.51,.55],[-.104,.718],[.27,-.675],[.61,-.45],[.082,-.315],[.02,.08],[.33,.53],[.64,.265],[.4,-.118],[.78,-.084]]];
  let m=min(3,floor(k*4)),u=sat(4*k-m),v=ease(u,.24,.86),radii=[.928,.485,.374,.261,.194];
  for(let i=0;i<sites[m].length;i++){
   const [a,b]=sites[m][i],A=sites[m+1][i*2],B=sites[m+1][i*2+1],separate=ease(u,.46,.9);
   const cx=x+r*a,cy=y+r*b,sz=r*radii[m];
   if(u<.88){
    let angle=Math.atan2(B[1]-A[1],B[0]-A[0]);
    tr(cx,cy,1,()=>{
     const dx=sz*(1+.06*v),dy=sz*(1-.3*v);
     g.beginPath();g.moveTo(-dx,0);
     for(let b of [-1,1]){
      g.bezierCurveTo(dx*b,1.18*b*dy,dx*b*.49,dy*b*(1.19+.18*v),0,b*dy*(.97-.96*separate));
      g.bezierCurveTo(-dx*b*.49,dy*b*(1.19+.18*v),-dx*b,1.18*b*dy,-dx*b,0);
     }
     fill(rad(0,0,dx,...peach),peach[0],2);
     for(let z of [-1,1]){let d=z*v*sz*.48;bead(d,0,sz*(.32-.09*v),grape);bead(d-.03*sz,-.05*sz,sz*.08,rose)}
    },angle);
   }
   if(u>.59)fade(ease(u,.59,.87),()=>{for(let c of [A,B])cell(x+c[0]*r,y+c[1]*r,r*radii[m+1],peach,.34,k,i)});
  }
 }
 function blast(x,y,r,k){
  let hollow=ease(k,0,.57);
  bead(x,y,r,rose);bead(x,y,r*(.3+.58*hollow),aqua);
  for(let i=0;i<28;i++){
   let a=i*T/28;bead(x+.89*r*cos(a),y+.89*r*sin(a),.11*r,peach);bead(x+.89*r*cos(a),y+.89*r*sin(a),.052*r,grape)
  }
  for(let i=0;i<18;i++){
   let a=2.4*i,d=sqrt(R(i))*r*(.72-.48*hollow);
   bead(x+cos(a)*d-.55*r*hollow,y+sin(a)*d,.105*r,peach);
  }
 }
 function implantation(){
  let x=376+301*ease(p,.35,.94);
  for(let i=0;i<19;i++){
   let y=26+i*28,xx=738+11*cos(i*.47);
   tube('M'+xx+' '+y+' q80 -23 206 5',30,rose);
   bead(xx,y,32,peach,15);bead(xx+5,y,12,grape,9)
  }
  blast(x,273,137,p);
  call('بطانة الرحم',847,49,752,156,pink);call('الكتلة الداخلية',245,80,x-70,270,gold);
  if(p>.29)call('تجويف',386,475,x+33,285,ice)
 }
 function fetus(x,y,z,angle=0,early=false){
  tr(x,y,z,()=>{
   let arm=sin(t*2.1)*10,knee=sin(t*1.7)*14;
   let body=path('M-13 -76 C33 -109 103 -34 101 39 C100 110 40 133 -6 93 Q-39 78 -20 35 Q-44 5 -47 -42Z',rad(11,-4,121,...peach),'#ffbaa9',3);
   clip(body,()=>{speck(-100,-96,234,251,760,'#cf666d29',2);for(let i=0;i<32;i++)oval(42+46*sin(i*.051),-57+i*4.5,5,2.7,'#fffad98a')});
   let head=path('M16 -65 C46 -142 -15 -180 -74 -150 Q-116 -132 -113 -86 L-119 -80 L-111 -74 Q-111 -41 -78 -39 Q-31 -29 16 -65Z',rad(-71,-106,96,...peach),peach[0],2);
   clip(head,()=>speck(-127,-157,155,132,430,'#ad574c26',2));
   oval(-35,-80,9,14,'#c66d69','#fca38f',3);
   curve(-107,-89,-100,-84,-92,-87,-87,-92,'#8a4147',3);
   if(!early){
    tube('M33 64 Q-15 51 -65 '+(13+knee)+' Q-87 25 -59 86',34,peach);
    tube('M-57 83 q0 15 -26 11',18,peach);
    tube('M11 -34 Q-6 1 -39 1 L-76 '+(-29+arm),22,peach);
    for(let i=0;i<4;i++)line(-74,-28+arm,-81-i*3,-44+arm+2*i,peach[0],4)
   }else{
    bead(-12,-26,11+2*sin(t*8),rose);bead(30,37,15,peach,24,.6)
   }
  },angle)
 }
 function gestation(){
  let birth=j>=49,phase=birth?1:j===43?.34:(j-46+p)/3;
  let amp=birth?(1-cos(t*3))*.5:0,X=500,Y=268;
  for(let i=0;i<3;i++){
   let r=257-i*15+(j===43&&i===2?5*sin(2*t):0);
   oval(X,Y,r-amp*17,r*.92,rad(X,Y,r,...[rose,peach,['#398491','#1b5369','#16304a','#421f3a']][i]),i===2?ice:pink,3)
  }
  for(let i=0;i<45;i++){let a=i*2.4;bead(376+48*cos(a)*sqrt(R(i)),143+58*sin(a)*sqrt(R(i)),16,rose)}
  if(j===43)for(let n=0;n<52;n++){
   let a=n*2.4+.35*sin(t+R(n)*3),r=104+92*R(n+23);
   oval(X+r*cos(a),Y+.9*r*sin(a),2+R(n)*4,1.8,'#7bf9ef4a',null,1,a+PI/2)
  }
  let A=j===43?.11*sin(t):phase>.55?-PI*ease(phase,.55,.79):0,k=.33+.8*phase,x=510+(j===43?12*sin(t):0),y=266+(j===43?14*cos(t):0)+(birth?67*q+8*amp:0);
  tube('M390 153 Q420 226 388 249 C360 344 541 413 '+(x-19*cos(A))+' '+(y-19*sin(A)),12,aqua);
  fetus(x,y,k,A,phase<.23);
  if(birth){
   for(let m of [-1,1])tr(500,0,m,()=>{
    tube('M171 434 Q'+(12+65*q)+' 477 '+(12+65*q)+' 528',31,rose);
    for(let z=0;z<3;z++)curve(258+amp*22,152+68*z,293,178+68*z,297,209+68*z,265,231+68*z,gold,4)
   },0,1);
   call('اتساع عنق الرحم',799,501,500+63*q,515,gold);
   call('انقباض عضلي',835,115,740-amp*16,218,pink)
  }else{
   call('الكوريون',145,158,298,139,pink);call('الأمنيون',833,123,674,149,ice);
   call('السائل الأمنيوسي',827,421,631,383,ice);
   call('المشيمة',270,53,365,125,gold);call('الحبل السري',186,373,416,345,ivory)
  }
 }
 function placenta(){
  let r=path('M106 84 Q536 49 894 92 L886 333 Q719 378 102 318Z',lin(0,74,0,364,'#652341','#bc5362','#913655'),'#ec9f91',2);
  clip(r,()=>{
   for(let i=0;i<59;i++){
    let x=96+833*((p*.92+R(i))%1),y=82+R(i+21)*269;
    bead(x,y,12,rose,7,i+.22*t)
   }
  });
  for(let k=0;k<4;k++){
   let x=k*177+226;
   tr(x,0,1,()=>{
    let obj=path('M-51 434 Q-36 325 -59 266 Q-91 161 -66 147 C-38 129 -35 221 -22 219 Q-37 101 -8 108 Q12 115 8 221 Q45 136 62 164 Q74 196 44 256 L48 434Z',rad(0,248,178,...peach),'#ffe5bd',3);
    clip(obj,()=>speck(-74,100,154,339,630,'#8330444a',2));
    tube('M-24 432 C-5 305 -34 264 -55 179 Q-11 332 -9 156 Q8 301 33 227 L47 194 Q9 327 24 432',11,aqua);
   })
  }
  tube('M195 443 Q500 467 797 444',36,aqua);
  for(let x of [315,492,669]){
   flow([[x,159],[x-12,231],[x-47,253],[x-69,287],[x-69,427]],p*1.37,6,6,honey);
   flow([[x+66,419],[x+69,301],[x+47,261],[x+12,190],[x+10,93]],p*1.37,5,5,grape)
  }
  label('دم الأم',515,40,pink);label('أكسجين وغذاء إلى الجنين',242,518,gold);label('فضلات إلى الأم',753,518,lilac);
  call('أوعية الجنين',900,386,769,337,ice)
 }
 function ducts(){
  for(let i=0;i<5;i++){
   let y=83+i*99,x=260-104*sin(i*.76);
   tube('M'+x+' '+y+' Q'+(x+324)+' '+y+' 629 272',24,peach);
   for(let k=0;k<15;k++){
    let a=k*2.399,d=64*sqrt(k/15),r=19;
    bead(x+d*cos(a),y+d*sin(a)*.65,r,rose);
    bead(x+d*cos(a),y+d*sin(a)*.65,10+3*sin(t+i),peach)
   }
   for(let k=0;k<6;k++){
    let u=(p*1.7+.16*k+i*.11)%1;
    oval(x*(1-u)**2+2*u*(1-u)*(x+324)+629*u*u,mix(y,272,u*u),6,5,ivory)
   }
  }
  tube('M623 272 Q737 267 846 282',39,rose);
  flow([[625,272],[727,270],[849,282]],p*1.7,7,6,[ivory,'#fff5da','#ffe4ab','#d18771']);
  call('حويصلات إفرازية',427,49,262,101,pink);call('القنوات اللبنية',707,116,541,202,ice);
  call('مسار اللبن',833,433,790,275,ivory)
 }
 function prevent(){
  if(j===54){
   gland(240,222,84,74,peach);
   bead(767,238,140,rose,99);
   for(let i=0;i<7;i++)bead(754+69*cos(i),231+42*sin(i),17,peach);
   for(let i=0;i<8;i++){let u=(p*1.4+i/8)%1;bead(318+160*u,239+8*sin(i),11-8*u,honey)}
   tr(502,234,1,()=>{line(0,-64,0,64,pink,17);line(-4,-64,-4,64,ivory,2)},-.4);
   label('النخامية',231,397,pink);label('تثبيط التبويض',746,400,gold);
   tr(500,100,1,()=>{tube('M-46 0L46 0',42,peach);line(-48,0,0,0,ice,40)},-.6)
  }else{
   for(let i=0;i<7;i++){let u=(i*.17+p*.91)%1;sperm(812-257*u,104+i*59,.64,0,i)}
   let obj='M816 38 Q532 32 513 139 Q474 281 515 414 Q546 493 812 501';
   path(obj,'#7bcfcd20',ice,9);
   cell(211,254,116,peach,.4,p);
   call('حاجز',557,526,504,369,ice)
  }
 }
 function twins(){
  if(j===61){for(let i=0;i<2;i++)fertilize(239+526*i,276,.69,i)}
  if(j===62)for(let i=0;i<2;i++){
   bead(267+i*470,269,191,aqua,211);
   gland(178+i*470,136,46,27,rose);
   fetus(272+i*470,285,.69+.42*p,0,p<.21)
  }
  if(j===63)fertilize(474,284,1.03);
  if(j===64||j===65){
   let d=62+169*q;
   for(let m of [-1,1]){
    let x=500+m*d;
    fade(ease(p,.49,.99),()=>{bead(x,267,170,aqua);fetus(x,273,.81,0,true)});
    fade(1-ease(p,.49,.99),()=>{for(let i=0;i<8;i++)cell(x+R(i)*89-43,198+i*22,34,peach,.45,p,i)})
   }
   label(p<.6?'كتلة مبكرة من لاقحة واحدة':'أصل وراثي واحد',500,519,gold)
  }
  if(j===66){
   oval(500,298,402,206,'#77c9ea39',ice,4);oval(500,269,402,206,'#29698177',ice,5);
   fade(1-ease(p,.26,.48),()=>fertilize(476,249,.64));
   fade(ease(p,.26,.48),()=>cleave(476,249,119,ease(p,.35,.98)));label('تطوّر خارج الجسم',500,534,ice)
  }
 }
 function lineage(){
  if(j<=70){
   cell(206,248,110,aqua,.5,p);cell(789,248,151,peach,.42,p);
   let x=261+464*q;
   curve(259,255,366,413,610,413,737,250,ice,3);
   fade(.7,()=>oval(x,255+116*4*q*(1-q),28,28,null,lilac,4));
   bead(x,255+116*4*q*(1-q),22,grape);
   label(j===69?'خلية من جنين الضفدع':'خلية جسمية',201,70,ice);
   label('مصدر السيتوبلازم',777,58,peach[0]);
   label('مصدر المعلومات النووية',481,505,lilac)
  }else if(j===71){
   let ds=lin(217,0,791,0,'#375066','#9dc6d3','#426079','#243b59','#c5eef1','#536178');
   path('M195 156 Q196 92 315 92 L315 65 H668 V91 Q804 95 805 165 L805 440 Q780 505 500 504 Q194 503 195 440Z',ds,ice,3);
   path('M316 101 H662 V406 Q499 450 316 406Z',lin(0,105,0,429,'#142940','#488ea9','#95edff'),ivory,4);
   for(let i=0;i<4;i++){let x=370+i*76; tube('M'+x+' 90V352',30,i%2?grape:peach);line(x,94,x,296,ice,12)}
   for(let k=0;k<45;k++){let x=320+342*R(k),y=419-288*((R(k+10)+p*1.3)%1);oval(x,y,4,4,null,ice,1)}
   label('حفظ الأمشاج الحيوانية بالتبريد',500,534,ice);
  }else{
   for(let i=0;i<10;i++){
    let sign=i%2?1:-1,u=(p+R(i))%1,y=271+sign*(47+94*u)+55*(R(i+2)-.5);
    let x=809-631*u;sperm(x,y,.35,0,i);
    label(i%2?'X':'Y',x-36,y,i%2?pink:ice,18)
   }
   line(58,279,951,279,'#ffffff4f');
   label('حامل الصبغي Y',502,44,ice);label('حامل الصبغي X',502,513,pink)
  }
 }
 if(j<=3||j===58||j===59)male();
 else if(j===4)tubule();
 else if(j===5||j===6||j===7||j>=19&&j<=24)meiosis();
 else if(j<=12)germ();
 else if(j===14||j===15||j===56||j===57||j===67)uterus();
 else if(j<=18)ovary();
 else if(j<=36)cycle();
 else if(j===38)fertilize(445,260,1.19);
 else if(j===39||j===40){
  cleave(479,270,203,p);
  label('٢ن',799,134,ice);
  label(ar(2**min(4,floor(p*4+.22)))+'  /  عدد الخلايا',477,521,gold);
 }
 else if(j===41||j===42)implantation();
 else if(j===44||j===45)placenta();
 else if(j<=50)gestation();
 else if(j<=52)ducts();
 else if(j<=55)prevent();
 else if(j<=66)twins();
 else lineage();
}
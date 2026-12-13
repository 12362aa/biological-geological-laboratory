// Film 4 • microscopic defenses. Coordinates and rates are illustrative.
import {tools,sin,cos,PI,T,abs,max,min,sqrt,exp,floor,ease,sat,mix,R,ar,ice,gold,ivory,pink,mint,lilac,rose,peach,aqua,grape,honey} from './ink.js';
const jade=['#e3f8bc','#8ebe63','#3e884c','#165849'];
export function paint(g,s,p){
 const {tr,fade,lin,rad,oval,bead,path,line,curve,clip,tube,speck,label,call,flow,cell,fill}=tools(g);
 const j=s.quiz?[1,14,27,32,44,56,67,81,87,99,109][Number(s.lesson.slice(2))-1]:s.j;
 const q=ease(p,.055,.95),t=T*p;
 function bug(x,y,r,cs=rose,a=0){
  tr(x,y,r/40,()=>{
   for(let i=0;i<15;i++)tr(0,0,1,()=>{let u=9*sin(3*t+i);line(33,0,45,u,pink,4);bead(46,u,5,cs)},i*T/15);
   bead(0,0,38,cs);
   for(let k=0;k<3;k++)curve(-22,k*8-16,32,24,-22,27,24,k*6-13,ivory,2.3);
   for(let k=0;k<8;k++){let a=k*2.39;oval(28*cos(a),28*sin(a),2.6,2.6,'#711e3988')}
  },a+p*.7)
 }
 function white(x,y,r,n=1,cs=aqua,dots=0){
  tr(x,y,r/100,()=>{
   cell(0,0,98,cs,0,p);
   if(n===-1){
    path('M-49 21 C-90 -55 23 -90 54 -32 Q72 13 36 13 C0 -25 -10 3 1 33 Q-12 74 -49 21Z',rad(0,0,67,...grape),lilac,2)
   }else for(let k=0;k<n;k++){
    let a=k*T/n+.53+.07*sin(t);
    bead((n===1?0:32)*cos(a),(n===1?0:32)*sin(a),n===1?65:30,grape,n===1?69:36,a)
   }
   for(let i=0;i<dots;i++){
    let a=i*2.399+.01*t,d=91*sqrt(R(i));
    bead(d*cos(a),d*sin(a),4+R(i+7)*5,j===31||j===33?grape:j===30?rose:peach)
   }
  })
 }
 function ig(x,y,z,rot=0,style=0){
  tr(x,y,z,()=>{
   for(let m of [-1,1])tr(0,0,m,()=>{
    let dx=style===2?40*(1-q):0,flex=sin(t+.7)*4;
    let heavy=style===2?grape:aqua;
    tube('M11 114 L11 12 Q14 -2 30 -18 L'+(110+flex)+' -110',18,heavy);
    if(style!==1||p>.43){
     fade(style===1?ease(p,.43,.91):1,()=>{
      let a=38+dx;
      tube('M'+(a+flex)+' 2 L'+(134+flex+dx)+' -90',17,honey);
      line(60,-48,79+dx,-31,ivory,4)
     })
    }
    for(let k=0;k<3;k++)line(0,18+k*12,12,18+k*12,ivory,3);
    line(99+flex,-99,111+flex,-111,style===3?mint:lilac,16);
    if(style===3)line(111+flex,-110,134+flex,-90,mint,8);
    if(style!==1||p>.43)line(123+flex+dx,-80,134+flex+dx,-91,style===3?mint:lilac,16)
   },0,1)
  },rot)
 }
 function plant(){
  let vessel=j===6||j===7||j===8;
  if(vessel){
   for(let m of [-1,1])tr(500,0,m,()=>{
    for(let i=0;i<5;i++){
     g.beginPath();g.roundRect(132,47+i*99,171,99,23);
     fill(lin(130,0,341,0,...jade),jade[0],5);bead(241,95+i*99,19,grape)
    }
    tube('M121 55 L121 524',29,honey);
    for(let i=0;i<16;i++)line(109,63+i*30,136,77+i*30,peach[0],6)
   },0,1);
   for(let i=0;i<31;i++){let v=(R(i)+p*1.8)%1;let y=522-460*v;fade(1-q*ease(421-y,0,199),()=>bead(402+193*R(i+19),y,4,aqua,11))}
   for(let i=0;i<7;i++){
    let m=i%2?1:-1,h=ease(p,i*.05,.55+i*.05),w=12+h*(j===8?92:69);
    bead(500+m*(127-w),205+i*33,w,j===8?honey:jade,11+38*h);
   }
   for(let i=0;i<4;i++)bug(429+46*i,455-96*q,14);
   call(j===8?'صموغ':'تيلوزات',832,233,551,285,gold);call('وعاء خشب',168,404,393,368,ice);
   return;
  }
  let defense=j>=1&&j!==3&&j!==4;
  for(let i=0;i<7;i++)for(let k=0;k<3;k++){
   let x=107+i*131,y=235+k*104;
   let infected=defense&&i===3&&k===0;
   let z=infected?ease(p,.12,.8):0;
   g.beginPath();g.roundRect(x-64,y-49,128,98,20);
   fill(rad(x,y,88,...(z>.4?rose:jade)),jade[0],j===4?4+5*q:4);
   for(let v=0;v<13;v++)bead(x+46*cos(v*.483+.2*t),y+33*sin(v*.483+.2*t),8,jade,5,v);
   fade(1-z,()=>bead(x+7*sin(t),y,18,grape,15))
  }
  if(!defense)tube('M53 171 Q441 158 946 171',j===3?17:7,honey);
  if(j===5||j===1||j===2){
   for(let k=0;k<15;k++){
    let a=k*.22;fade(ease(p,.02+k*.033,.24+k*.038),()=>bead(501+151*cos(a),170+164*sin(a),27,peach,18,a))
   }
  }
  for(let i=0;i<3;i++){
   let y=50+i*17+q*(defense?143:72-i*12);
   fade(j===9||j===10?1-ease(p,.6,.95):1,()=>bug(461+i*41+9*sin(t),y,20))
  }
  if(j===9||j===10)fade(q,()=>{bead(500,231,47,['#ce9269','#795444','#543a35','#2c2930']);speck(472,205,52,53,70,'#28132495',4)});
  label(defense?'بؤرة الإصابة':'سطح الورقة',190,85,gold);call(j===3?'الكيوتين':j===4?'الجدار الخلوي':defense?'خلايا مجاورة':'البشرة',823,73,758,174,mint);
  label(j===5?'عزل بفلين جديد':j>=9?'موت موضعي لخلايا النبات':'قطاع في نسيج نباتي',500,534,ivory)
 }
 function defense(){
  const blocked=j===12,detox=j>=17;
  for(let i=0;i<43;i++){let x=44+i*22,y=245+8*sin(i/6);line(x,y,x+3,y+47,'#61a68b',6);bead(x,y,10,jade);bead(x+2,y+47,10,jade)}
  if(j<15){
   for(let x of [192,500,808]){
    let gap=x===500&&blocked?61:0;
    for(let m of [-1,1])tube('M'+(x+m*8)+' 327 L'+(x+m*7)+' 218 L'+(x+m*(36+gap))+' 176',22,aqua)
   }
   bug(500,64+78*ease(p,0,.46)-(blocked?53*ease(p,.49,.94):0),41);
   if(!blocked)for(let i=0;i<5;i++){
    let u=ease(p,.32+i*.066,.68+i*.065);
    fade(u*4,()=>bead(500+u*(i-2)*112,326+u*118,9,honey));
   }
   label(blocked?'تعطّل المستقبل':'استقبال الرسالة',502,523,blocked?pink:mint);
   call('مستقبل',822,105,789,201,ice)
  }else{
   for(let k=0;k<6;k++){let x=177+k*130;
    let u=ease(p,.026*k,.64+.03*k);
    bead(x,424-278*u,21,detox?aqua:honey);
    fade(1-ease(p,.56,.89),()=>bug(x,92+17*u,detox?20:35));
    if(detox)for(let m of [-1,1])fade(ease(p,.56,.83),()=>bead(x+m*39*q,103-37*q,9,rose))
   }
   label(detox?'نزع السمية':'مركبات دفاعية',492,518,ice)
  }
 }
 function organ(){
  if(j>=26){
   let obj=path('M202 104 C397 -32 855 65 764 219 Q677 270 761 327 C902 548 416 573 221 459 Q44 286 202 104Z',rad(466,275,330,...jade),mint,7);
   clip(obj,()=>{
    speck(137,40,649,497,4200,'#162b4451',3);
    for(let i=0;i<16;i++){
     let a=1.1+4.1*i/15,x=476+267*cos(a),y=285+178*sin(a);
     bead(x,y,42,aqua);
     for(let k=0;k<11;k++)bead(x+R(k)*53-22,y+R(k+9)*51-23,5,grape)
    }
   })
   for(let i=0;i<3;i++){
    let y=117+157*i;tube('M37 '+y+' Q133 '+y+' 244 '+(y+8),25,jade);flow([[35,y],[241,y+8],[374,275]],p*1.42,8,5,aqua)
   }
   tube('M659 275 Q847 266 972 278',37,jade);
   flow([[375,275],[601,275],[831,275],[970,277]],p,12,6,aqua);
   for(let i=0;i<5;i++)bug(141+258*q,167+i*50,13-8*q);
   call('أوعية واردة',132,52,112,117,ice);call('وعاء صادر',867,369,793,274,gold);
   label('عقدة ليمفاوية',496,540,mint);return;
  }
  // Location in the trunk and a synchronized enlarged section.
  tr(2,0,1,()=>{
   let plate=path('M204 114 C141 12 283 -16 285 68 Q281 97 269 115 L273 147 Q377 158 381 221 L405 493 H345 L329 272 L311 488 Q227 529 131 489 L125 269 L103 493 H49 L80 202 Q86 151 181 147Z','#92d4cd24','#8fd0d1a1',3);
   clip(plate,()=>{for(let k=0;k<9;k++)curve(110,167+k*15,185,247+k*16,268,263+k*13,343,169+k*14,'#d6faff36',7)});
   tube('M224 135L224 318',11,aqua);
   for(let k=0;k<6;k++)tube('M153 '+(366+k*15)+'q57 19 139 0',13,peach);
   let [x,y]=[[345,209],[224,202],[311,322],[232,115],[236,415],[145,456]][j-20];
   oval(x,y,22+sin(3*t)*6,22+sin(3*t)*6,'#ffd0896e',gold,3);line(x+23,y,501,278,gold,2)
  });
  let cs=[rose,peach,rose,peach,jade,peach][j-20];
  if(j===20){tube('M537 172 L858 394',154,peach);tube('M567 192 L817 366',91,rose);for(let i=0;i<92;i++){let u=R(i),v=R(i+18)*58;bead(564+246*u-v*.45,163+171*u+v,7,i%3?rose:peach)}}
  if(j===23){path('M522 196 Q666 85 881 188 Q923 303 750 381 Q568 385 522 196Z',rad(695,232,215,...rose),pink,8);bead(696,259,129,['#974756','#812849','#6b183a','#41162c'],83);bead(698,187,17,rose,39);bead(698,334,115,rose,43);for(let m of [-1,1])bead(693+m*118,250,24,peach,45)}
  if(j===21)for(let m of [-1,1]){
   bead(704+84*m,257,87,cs,152,.27*m);
   for(let i=0;i<18;i++)bead(704+m*(51+R(i)*71),153+i*12,28,cs,33)
  }
  if(j===22){
   path('M593 352 Q462 198 675 116 C851 15 983 270 796 370 Q661 460 593 352Z',rad(701,242,191,...rose),pink,4);
   for(let k=0;k<42;k++){let a=k*2.4,d=sqrt(R(k))*129;bead(707+cos(a)*d,255+sin(a)*d,12,k%4?rose:peach)}
   tube('M507 434 Q559 335 648 299',24,rose);tube('M653 304 Q589 391 904 437',24,aqua)
  }
  if(j===24||j===25){
   tube('M560 137 Q448 375 666 349 Q889 340 868 154',133,peach);
   if(j===25)tube('M557 345 Q501 435 633 449',40,rose);
   for(let i=0;i<18;i++)bead(524+R(i)*76,199+122*R(i+90),11,jade)
  }
  for(let k=0;k<7;k++){
   let u=(p*.83+k/7)%1;j===23?bug(585+216*u,246+58*sin(k),10-7*u):white(567+254*u,243+81*sin(u*4+k*.6),15+7*u,1,aqua)
  }
  label(s.tag,706,512,ice,23,390)
 }
 function engulf(){
  let a=ease(p,.06,.56),b=ease(p,.5,.87),x=723-260*a;
  for(let m of [-1,1]){
   let u=440+178*a-129*b;
   curve(369,272+114*m,470,265+160*m,590,269+119*m,u,270+(131-119*a)*m,'#8ad7cc',64);
   curve(382,273+112*m,494,265+158*m,581,267+112*m,u,270+(131-119*a)*m,'#c5fff49d',15)
  }
  white(348,268,174,-1,aqua,48);
  fade(a,()=>bead(x,270,70,aqua));
  fade(1-b,()=>bug(x,270,41));
  for(let i=0;i<13;i++)fade(b,()=>bead(x+cos(i*2.4)*38,270+sin(i*2.4)*38,6,rose));
  if(j===40||j===86)fade(b,()=>{
   line(386,143,412,92,ice,16);bead(415,89,14,rose);call('جزء من الأنتيجين',632,79,419,87,gold)
  });
  call('البلعمية',145,67,279,165,ice);call(b>.6?'تفكيك':'الهدف',811,391,x,270,pink);
  label(q>.65?'حويصلة داخل الخلية':'امتداد الأقدام الكاذبة',472,505,mint)
 }
 function damage(){
  let tc=j>=99,nk=j===41||j===42,comp=!tc&&!nk;
  let a=ease(p,.03,.5),b=j===99?0:ease(p,.54,.92),x=173+228*a;
  if(!comp){white(x,269,123,1,grape,48);label(tc?'TC':'NK',x,458,lilac)}
  else {
   for(let k=0;k<12;k++)bead(207+300*a+46*cos(k*2.4),266+72*sin(k*2.4),15,aqua);
   label('المتممات',252,457,ice)
  }
  fade(1-b*.66,()=>{
   cell(682,266,154,rose,.41,p);
   for(let k=0;k<6;k++)bug(685+88*cos(k*1.05),268+89*sin(k*1.05),14);
   if(j===70||j===71)for(let k=0;k<4;k++)ig(683+169*cos(k*1.57),266+169*sin(k*1.57),.23,PI*1.5+k*1.57);
  })
  if(j!==99){
   for(let i=0;i<7;i++){
    let h=PI-.6+i*.2,X=682+153*cos(h),Y=266+151*sin(h);
    fade(a,()=>{oval(X,Y,13,8,'#051420',gold,4,h+PI/2);for(let k=0;k<4;k++)bead(X+R(k+i*9)*124*b,Y+54*b*sin(k),5,peach)})
   }
   for(let i=0;i<17;i++){let h=i*2.4;fade(b,()=>bead(680+(153+56*b)*cos(h),266+(163+41*b)*sin(h),6+7*R(i),rose))}
  }
  call(j===99?'موضع التعرّف':'غشاء الهدف',836,54,573,161,pink);
  if(j!==99)fade(a,()=>call(comp?'تلف الغشاء':'ثقوب الغشاء',704,504,541,320,gold))
 }
 function leukocyte(){
  let i=j-30,n=[2,2,4,1,-1,-1,1,1,1,1][i];
  if(j===40)return engulf();
  if(j===41||j===42)return damage();
  let x=385+q*82,y=264+8*sin(t);
  if(j!==33){
   for(let k of [-1,1])tube('M60 '+(268+k*215)+' Q496 '+(281+k*224)+' 936 '+(259+k*204),31,rose);
   for(let i=0;i<21;i++){let h=R(i)*T,X=75+855*((i*.37+p*.84)%1),Y=116+R(i+31)*310;
    bead(X,Y,38,rose,20,h);oval(X,Y,23,11,'#873647a0',pink,1.2,h)}
  }else for(let i=0;i<14;i++)curve(99,208+i*21,314,143+i*11,672,159+i*21,938,101+i*27,'#9cb8ad54',8);
  white(x,y,161,n,i===0?peach:aqua,[124,138,47,128,32,30,4,7,18,5][i]);
  if(i===3||i===1)for(let k=0;k<24;k++){let u=(p+R(k))%1;bead(x+130+203*u,y+269*(R(k+63)-.5),6,grape)}
  if(i>=6)for(let k=0;k<14;k++){
   let a=k*T/14+p*.21;
   if(i===6)ig(x+171*cos(a),y+171*sin(a),.114,a+PI/2);
   else {line(x+152*cos(a),y+152*sin(a),x+169*cos(a),y+169*sin(a),ice,5);bead(x+168*cos(a),y+168*sin(a),6,i===8?honey:grape)}
  }
  label(s.tag,490,534,ice);
  call(n===-1?'نواة كلوية':n>1?'نواة مفصّصة':'نواة',807,137,x+45,y-21,lilac);
  if(i<4)call('حبيبات',192,392,x-92,y+76,gold)
 }
 function signal(){
  if(j===46||j===47)return damage();
  let chemo=j===44,infected=j>=48,x=794-(chemo?327*q:0);
  white(211,276,109,-1,infected?rose:peach);
  if(infected)for(let k=0;k<4;k++)bug(210+66*cos(k*1.59),275+66*sin(k*1.59),11);
  white(x,277,108,chemo?3:1,aqua);
  for(let i=0;i<32;i++){let u=(R(i)+1.42*p)%1;bead(mix(317,x-96,u),271+(R(i+38)-.5)*(127+61*u),4+3*R(i),honey)}
  if(infected)fade(q,()=>{for(let i=0;i<8;i++)bead(x+92*cos(i*.785),277+92*sin(i*.785),9,jade)});
  label(j===44?'كيموكينات':j===45?'إنترلوكينات':'إنترفيرونات',507,90,gold);
  label(chemo?'الانجذاب إلى موضع الإصابة':infected?'تنبيه الخلايا المجاورة':'انتقال رسالة مناعية',504,469,ice);
 }
 function molecule(){
  if(j===51||j===52||j===92){
   white(283,261,158,1,aqua);
   if(j===51){
    for(let i=0;i<15;i++){let a=T*i/15;ig(282+174*cos(a),261+174*sin(a),.181,a+PI/2)}
    bug(836-310*q,260,48);
    label('خلية بائية',280,478,ice);label('أنتيجين',761,478,pink)
   }else{
    for(let i=0;i<15;i++){let u=(p+R(i))%1;ig(434+468*u,261+u*(R(i+43)-.5)*410,.17+.063*u,i+t*.41)}
    label('خلية بلازمية',280,478,ice);label('أجسام مضادة',746,478,gold)
   }
   return
  }
  if(j===53){
   for(let k=0;k<5;k++){
    let x=142+179*k;ig(x,245,.54,sin(k+t)*.21);label(['IgG','IgM','IgA','IgE','IgD'][k],x,407,gold)
   }
   label('الوحدة الأساسية للجلوبيولينات المناعية',500,58,ice);return
  }
  let fail=j===59||j===60||j===69,square=fail||j===61||j===62;
  ig(500,300,1.66,0,j===54?1:j===55?2:square&&!fail?3:0);
  if(j>=56){
   for(let m of [-1,1]){
    let u=fail?.67*sin(PI*p):q,x=500+m*(312-87*u),y=34+75*u;
    if(square)tr(x,y,1,()=>{g.beginPath();g.roundRect(-26,-24,52,48,6);fill(rad(0,0,37,...jade),mint,2)},m*.73);
    else bead(x,y,23,grape)
   }
   label(fail?'لا تطابق':q>.85?'ارتباط نوعي':'موقعان متماثلان',496,42,fail?pink:ice)
  }else call('منطقة مفصلية',222,409,500,318,ice);
  call('ثقيلة',770,468,519,401,ice);
  if(j!==54)call('خفيفة',862,273,652+(j===55?66*(1-q):0),211,gold);
  if(j===55)call('رابطة ثنائية الكبريتيد',192,78,382,232,ivory,20)
 }
 function recognition(){
  if(j===70||j===71)return damage();
  if(j===69)return molecule();
  if(j<66){
   let x=455+64*q;
   if(j===64)bug(x,244,102);else{for(let i=0;i<14;i++)bead(x+67*cos(i*2.4)*R(i),246+65*sin(i*2.4)*R(i+1),39,rose)}
   for(let i=0;i<7;i++){let a=T*i/7+t*.08,d=239-83*q;ig(x+d*cos(a),244+d*sin(a),.36,a-PI/2)}
   label(j===64?'حجب مواقع الارتباط':'تكوين معقّد مع السم',500,516,gold);
  }else{
   let settle=j>=67?ease(p,.48,1):0;
   for(let i=0;i<10;i++){
    let a=2.4*i,d=sqrt(i)*47,x=mix(78+833*R(i),500+d*cos(a),q),y=mix(70+341*R(i+77),213+d*sin(a)+154*settle,q);
    if(j===66)bug(x,y,32);else bead(x,y,18,rose);
    ig(x+46*cos(a+2),y+46*sin(a+2),.21,a-1.7)
   }
   label(j===66?'تجمّع الأهداف':'تكوّن راسب',493,528,pink)
  }
 }
 function barriers(){
  if(j===84)return engulf();
  if(j===75){
   let shape=path('M94 285 Q433 -102 900 270 Q482 626 94 285Z',rad(483,264,393,ivory,'#e6ded4','#c7c8ba'),peach[1],15);
   clip(shape,()=>{
    bead(492,261,155,aqua);for(let k=0;k<126;k++){let a=T*k/126,d=103+29*R(k);line(492+66*cos(a),261+66*sin(a),492+d*cos(a),261+d*sin(a),k%3?'#356d81':'#c9f4e8',2)}
    bead(492,261,67,['#364454','#080f22','#090b11']);oval(458,220,19,15,ivory);
    const x=854-760*q;curve(x,66,x-174,231,x+43,355,x,466,'#b3fffe94',55);
    for(let k=0;k<13;k++)bead(x+14*sin(k),89+k*28,5,aqua)
   });
   call('الدمع',733,78,822-710*q,274,ice);return;
  }
  if(j===74){
   tube('M94 135 Q348 94 426 163 T882 155',62,peach);tube('M94 431 Q378 401 426 442 T882 435',62,peach);
   for(let k=0;k<29;k++)bead(433+R(k)*141,231+170*R(k+32),21,honey);
   for(let k=0;k<8;k++)bug(89+365*q+35*R(k),219+151*R(k),14);
   call('صملاخ',668,77,512,244,gold);label('قناة الأذن',486,526,ivory);return;
  }
  if(j===80){
   path('M386 40 L461 40 Q441 157 544 87 C881 -59 933 437 601 464 Q413 449 277 505 L197 441 Q262 340 388 352 Q505 343 420 272 Q362 210 386 40Z',rad(604,257,282,...rose),pink,7);
   for(let i=0;i<9;i++)curve(483,154+i*24,655,115+i*19,749,188+i*22,713,275+i*14,'#7924456f',10);
   for(let i=0;i<14;i++)bug(514+221*R(i),198+151*R(i+39),19-17*ease(p,.027*i,.56+i*.027));
   call('وسط حمضي',254,228,584,305,gold);return;
  }
  if(j>=81){
   const hole=ease(p,.24,.76);
   for(let i=0;i<3;i++)for(let k=0;k<13;k++){
    if(k===6||k===5&&i<1)continue;
    bead(73+k*71,75+i*45,39,peach,24);bead(71+k*71,74+i*45,11,grape,8)
   }
   for(let i=0;i<6;i++)bug(456+34*cos(i),49+154*q+21*sin(i),13);
   tube('M80 397 Q475 436 907 395',117,rose);
   for(let i=0;i<9;i++){let u=(p+i/9)%1;bead(100+810*u,407+17*sin(i),34,rose,20,i)}
   for(let i=0;i<4;i++){let x=331+i*79;line(x,351,x+51-hole*14,351,peach[0],11)}
   if(j===81){white(304,251,55,1,grape,29);for(let k=0;k<30;k++)bead(303+q*244*R(k),249+q*95*R(k+84),5,honey)}
   else if(j===82)for(let k=0;k<21;k++)bead(395+78*(k%3),394-144*((p+R(k))%1),6,aqua);
   else {white(481,428-184*q,52,3,aqua,16);white(354,444-116*q,46,-1)}
   label(s.tag,501,532,gold);return;
  }
  for(let i=0;i<14;i++){
   let x=63+i*67;
   g.beginPath();g.roundRect(x-32,299,67,154,28);fill(lin(x-32,0,x+30,0,...peach),pink,1.4);
   bead(x,401,21,grape,29);
   if(j===76||j===77||j===78)for(let k=0;k<8;k++){
    let a=t*4+i*.31+k*.079,X=x+k*8-27;
    curve(X,304,X+11*sin(a),267,X+24*sin(a),267,X-24+23*sin(a),228+6*cos(a),ice,3)
   }
  }
  let mucus=j>=76;
  tube('M50 '+(mucus?205:267)+' Q310 '+(mucus?231:243)+' 942 '+(mucus?200:258),mucus?56:24,mucus?aqua:peach);
  for(let i=0;i<11;i++){let a=(R(i)+(mucus?1-p:.014*sin(t)))%1;bug(87+a*819,137+58*q+19*sin(i),13)}
  label(j===73?'طبقة الجلد السليمة':j===79?'غسل باللعاب':'حركة المخاط إلى الخارج',500,519,ice);
 }
 function acquired(){
  if(j===86)return engulf();
  if(j===92)return molecule();
  if(j>=99&&j<=101)return damage();
  let blocked=[88,89,96].includes(j);
  if([91,93,94,98,102,103].includes(j)){
   let tc=j>=98,memory=j===93||j===94||j>=102;
   white(158,270,91,1,tc?grape:aqua);
   label(tc?(memory?'TS':'TC'):'B',155,417,ice);
   for(let k=0;k<7;k++){
    let u=ease(p,.022*k,.64+.04*k),x=mix(225,504+k%3*154,u),y=mix(270,133+floor(k/3)*128,u);
    fade((memory&&k<6?1-q:1)*sat(u*6),()=>white(x,y,54,k===6?1:-1,k===6?jade:tc?grape:aqua))
   }
   label(tc?'تائية قاتلة':'بلازمية',681,49,lilac);
   call('ذاكرة',749,475,505,393,mint);
   return
  }
  const x=626-(blocked?32:162)*ease(p,0,.55);
  white(197,264,126,-1,peach,22);
  if(!blocked){
   tube('M302 264 L337 264 M333 240 L333 288',12,aqua);
   bead(347,263,13,rose);call('MHC',308,83,336,242,gold)
  }else bug(158,96,31);
  white(x,263,102,1,aqua);
  tube('M'+(x-94)+' 264h-13v-16 M'+(x-107)+' 264v16',9,grape);
  if(!blocked&&j!==87){
   white(832,250,94,1,j===90?jade:grape);
   label(j===90?'B':'TC',834,391,mint);
   for(let k=0;k<12;k++){
    let u=ease(p,.41+k*.024,.68+k*.027);
    fade(u*5,()=>bead(x+83+194*u,207+102*R(k),6,honey))
   }
   label('إنترلوكينات',683,79,gold)
  }
  label('بلعمية',196,448,peach[0]);label('TH',x,421,ice);
  label(blocked?'غياب العرض يوقف تنشيط الخلية المساعدة':'التعرّف على الأنتيجين المعروض',488,529,blocked?pink:ivory)
 }
 function response(){
  const same=j<111,first=j<108;
  line(125,456,932,456,ivory);line(125,455,125,86,ivory);
  for(let i=0;i<5;i++)line(126,400-i*69,928,400-i*69,'#ffffff2e',1);
  const f=u=>exp(-(((u-.42)/.216)**2))*ease(u,.086,.31);
  for(let z=0;z<(first?1:2);z++){
   let start=z?524:154,c=z?same?mint:gold:lilac,range=first?698:376;
   let end=z||first?p:1;
   let X,Y;
   for(let k=0;k<2;k++){
    g.beginPath();
    for(let u=0;u<=end+.00001;u+=.004){
     X=start+range*u;Y=451-((z&&same)?336*exp(-(((u-.268)/.343)**2))*ease(u,0,.17):146*f(u));g.lineTo(X,Y)
    }
    if(k===0){g.lineTo(X,455);g.lineTo(start,455);fill(lin(0,116,0,456,c+'83',c+'09'))}else fill(null,c,5)
   }
   oval(X,Y,7,7,c);label(z?same?'الأنتيجين نفسه':'أنتيجين مختلف':'التعرّض الأول',start+68,498,c,20);
  }
  label('كمية الأجسام المضادة',229,46,ivory,20);label('الزمن',891,504,ice);
  if(!first)label(same?'استجابة ثانوية':'استجابة أولية جديدة',726,48,same?mint:gold)
 }
 if(j<12)plant();
 else if(j<20)defense();
 else if(j<30)organ();
 else if(j<44)leukocyte();
 else if(j<51)signal();
 else if(j<64)molecule();
 else if(j<73)recognition();
 else if(j<86)barriers();
 else if(j<105)acquired();
 else response();
}

// Illustrated plates for support, movement and endocrine coordination.
// All motion is expressed in film time so a seek, a pause and a replay agree.
const {sin,cos,PI,abs,sqrt,min,max,pow,hypot}=Math, tau=PI*2;
const clamp=x=>max(0,min(1,x)), mix=(a,b,k)=>a+(b-a)*k;
const smooth=(x,a=0,b=1)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const rnd=i=>{let x=sin(81.731*i+31.3)*44731.017;return x-Math.floor(x)};
const ar=n=>String(n).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]);
const ivory='#fff3dd', gold='#ffd280',mint='#92efd0',blue='#86daff',rose='#ff9ca7',violet='#d6b3ff',teal='#124858';
const bone=['#fff8e8','#f3daaf','#a78058','#704632'];
const blood=['#ffb1a5','#de453e','#9a162d','#650b2a'];
const jade=['#e5ffa2','#95cf52','#3d963d','#1e5537'];
const water=['#edfbff','#8fe4ff','#338eb8','#125674'];
const amber=['#fffdd1','#ffce65','#dc782a','#963c27'];
const grape=['#fbe8ff','#ce9ade','#894893','#50296e'];
function toolkit(g){
 function local(x,y,r,z,fn,sy=z){g.save();g.translate(x,y);g.rotate(r);g.scale(z,sy);fn();g.restore()}
 function fade(k,fn){if(k<=0)return;g.save();g.globalAlpha*=clamp(k);fn();g.restore()}
 function mat(q,c,b,w=1.5){if(c){g.fillStyle=c;g.fill(q,'evenodd')}if(b&&w>0){g.strokeStyle=b;g.lineWidth=w;g.stroke(q)}return q}
 function path(d,...styles){return mat(new Path2D(d),...styles)}
 function crop(q,fn){g.save();g.clip(q,'evenodd');fn();g.restore()}
 function ellipse(x,y,rx,ry,c,edge,w,angle=0){const q=new Path2D();q.ellipse(x,y,max(.01,rx),max(.01,ry),angle,0,tau);return mat(q,c,edge,w)}
 function dot(x,y,r,...style){return ellipse(x,y,r,r,...style)}
 function box(x,y,w,h,r,...styles){const q=new Path2D();q.roundRect(x,y,w,h,r);return mat(q,...styles)}
 function line(x,y,X,Y,c,w=2){const q=new Path2D();q.moveTo(x,y);q.lineTo(X,Y);mat(q,null,c,w)}
 function stops(gradient,colors){colors.forEach((c,i)=>gradient.addColorStop(i/(colors.length-1),c));return gradient}
 const lin=(x,y,X,Y,...colors)=>stops(g.createLinearGradient(x,y,X,Y),colors);
 const rad=(x,y,r,...colors)=>stops(g.createRadialGradient(x,y,0,x,y,r),colors);
 function bead(x,y,r,pal){dot(x,y,r,rad(x-r*.36,y-r*.4,r*1.52,...pal),pal[0]+'80',.8)}
 function glow(x,y,r,c){dot(x,y,r,rad(x,y,r,c+'93',c+'36',c+'00'))}
 function txt(t,x,y,c=ivory,w=285,z=26){
  g.font='700 '+z+'px AtlasArabic, sans-serif';g.textAlign='center';g.direction=/[\u0600-\u06ff]/.test(t)?'rtl':'ltr';g.textBaseline='middle';
  g.lineWidth=5;g.strokeStyle='#031623c0';g.strokeText(t,x,y,w);g.fillStyle=c;g.fillText(t,x,y,w);
 }
 function call(t,x,y,X,Y,c=ivory,w=260,z=25){
  let k=Math.sign(X-x);line(x+k*9,y,X,Y,c+'ae',1.7);dot(X,Y,4,c);
  g.font='700 '+z+'px AtlasArabic, sans-serif';let bw=min(w,g.measureText(t).width)+26;
  box(x-bw/2,y-20,bw,40,17,'#061a29f2',c+'5d',1.2);txt(t,x,y+2,c,w,z);
 }
 function texture(q,x,y,w,h,n=150,c='#fff9e13a',size=2.5){
  crop(q,()=>{for(let i=0;i<n;i++)dot(x+w*rnd(i),y+h*rnd(i+181),.5+size*rnd(i+303),i%4?c:'#22051529')});
 }
 function ribbon(d,c,w=12,b='#07202c'){
  path(d,null,b,w+3);path(d,null,c,w);g.save();g.translate(-w*.15,-w*.15);path(d,null,'#fffde851',w*.29);g.restore();
 }
 function track(points,t){
  let u=clamp(t),v=1-u;
  return [0,1].map(i=>v*v*v*points[i]+3*u*v*v*points[2+i]+3*u*u*v*points[4+i]+u*u*u*points[6+i]);
 }
 function rail(points,c,w=8){ribbon('M'+points.slice(0,2).join(' ')+' C'+points.slice(2).join(' '),c,w)}
 function flow(points,t,n,pal,r=6){
  for(let i=0;i<n;i++){
   const u=(t+i/n)%1,[x,y]=track(points,u);fade(min(u,1-u)*12,()=>bead(x,y,r,pal));
  }
 }
 function segment(x,y,X,Y,w,pal=bone){
  let l=hypot(X-x,Y-y);
  local(x,y,Math.atan2(Y-y,X-x),1,()=>{
   const a=w*.36,b=l*.21;
   const q=path('M0 0 Q'+(-w*.45)+' '+(-w*.88)+' '+a+' '+(-w*.75)+
    ' C'+b+' '+(-a)+' '+(l-b)+' '+(-a*.78)+' '+(l-a)+' '+(-w*.74)+
    ' Q'+(l+w*.57)+' '+(-w*.81)+' '+l+' 0 Q'+(l+w*.45)+' '+(w*.86)+' '+(l-a)+' '+w*.74+
    ' C'+(l-b)+' '+a+' '+b+' '+a+' '+a+' '+w*.7+' Q'+(-w*.5)+' '+(w*.78)+' 0 0Z',
    lin(0,-w*.7,0,w*.7,pal[2],pal[0],pal[1],pal[2],pal[3]),'#321c21b8',1.6);
   texture(q,0,-w*.7,l,1.4*w,15,'#e3a96667',w*.06);
   line(l*.22,-w*.17,l*.77,-w*.2,'#ffffec74',max(.7,w*.085));
  });
 }
 function leaf(x,y,angle,len,h){
  local(x,y,angle,1,()=>{
   const d='M0 0 C'+len*.22+' '+-h+' '+len*.67+' '+-h*.58+' '+len+' 0 Q'+len*.4+' '+h+' 0 0Z';
   const q=path(d,lin(0,-h*.54,0,h*.46,'#e0f08b','#7db945','#448733','#174a2c'),'#b5d970',.9);
   crop(q,()=>{for(let i=1;i<=7;i++)for(let k of [-1,1])line(len*i/9,0,len*(i+1.7)/9,k*h*.58,'#e9f7ac59',1)});
   line(0,0,len*.9,-.5,'#dedf91',1.6);
  });
 }
 return {g,local,fade,mat,path,crop,ellipse,dot,box,line,lin,rad,bead,glow,txt,call,texture,ribbon,track,rail,flow,segment,leaf};
}

// The stem cross section locates each enlargement. Successive wall layers
// are added around the lumen or at the corners, depending on tissue type.
function plantTissue(o,{p,a,i}){
 const {g,local,fade,mat,path,crop,dot,box,line,lin,rad,bead,glow,call,txt}=o;
 let t=a.tissue,r=smooth(p,.06,.88),cork=t==='cork',hard=t==='sclerenchyma',xylem=t==='xylem';
 glow(237,265,258,'#4f966c');
 const x=227,y=260;
 dot(x,y,183,rad(x-40,y-45,231,'#ccd99c','#7fbe68','#386b41','#16492b'),'#d4f198',4);
 for(let ring=0;ring<10;ring++){
  let n=5+6*ring;
  for(let j=0;j<n;j++){
   let angle=(j+ring*.47)*tau/n,rr=11+17.4*ring;
   dot(x+rr*cos(angle),y+rr*sin(angle),8.4,ring===9?'#91bf59':'#aac37475','#285531b5',1.2);
  }
 }
 for(let j=0;j<12;j++)local(x,y,j*tau/12,1,()=>{
  path('M83 0 Q140 -49 152 0 Q140 49 83 0Z','#d4bc7e','#573529',2);
  for(let k=0;k<5;k++)dot(137,k*6-12,3.4,'#c78561','#6b3023',1);
  for(let k=0;k<3;k++)dot(k?117:99,k===0?0:k===1?-9:9,7,'#3f2824','#a36938',2.7);
 });
 const m=x+(xylem?112:hard?142:181);
 dot(m,y,16+5*sin(p*tau*3),null,gold,3);
 for(let d of [-1,1])line(m+9,y+d*13,537,266+d*169,gold+'9d',1.8);
 const clip=dot(726,260,209,rad(661,184,280,'#558257','#1c4e3d','#163638'),'#8eb6a3',3);
 crop(clip,()=>{
  if(cork||t==='epidermis'){
   if(!cork)box(510,45,437,136,0,lin(0,45,0,175,'#061e32','#1b4857'));
   for(let j=0;j<6;j++)for(let h=0;h<7;h++){
    let X=462+h*96+j%2*47,Y=(cork?38:179)+j*74;
    box(X,Y,96,74,12,cork?'#ad7951':lin(X,Y,X+77,Y+57,'#b3d075','#608d50','#24543c'),cork?'#e1b76e':'#d6d58c',4);
    if(cork)box(X+9,Y+9,78,56,8,'#4f3729',lin(X,Y,X,Y+74,'#f2d085','#b96b3f'),3+r*13);
    else{
     dot(X+18,Y+28,9,'#e0bd69','#614c28',2);
     if(j>0)for(let k=0;k<5;k++)bead(X+45+k*9,Y+13+27*rnd(j*h+k),4,jade);
    }
   }
   if(!cork){
    let size=4+27*r;
    box(502,180-size,454,size,2,lin(0,180-size,0,180,'#fff1a5','#dda34b','#926622'));
    for(let k=0;k<10;k++){
     if(k>9-8*r)continue;
     let f=(p*1.8+k*.38)%1;
     bead(545+k*38,181-size-f*117,4+5*rnd(k),water);
    }
   }
  }else if(xylem){
   for(let j=-1;j<=1;j++){
    let X=726+j*143;
    box(X-66,44,132,430,12,lin(X-66,50,X+63,50,'#542412','#b47435','#fff0b9','#b46434','#562012'));
    for(let k=-2;k<11;k++){
     let Y=17+k*51;
     path('M'+(X-61)+' '+Y+' Q'+X+' '+(Y+53)+' '+(X+61)+' '+(Y+22),null,lin(X-62,0,X+65,0,'#774024','#d39b44','#ffcc78','#ae4720','#582515'),4+r*20);
    }
    flowWater(X);
   }
   function flowWater(X){for(let k=0;k<9;k++)bead(X+58*(rnd(k)-.5),474-(p*2.8+k/9)%1*455,5,water)}
  }else{
   for(let j=0;j<6;j++)for(let h=0;h<5;h++){
    let X=479+115*h+57.5*(j%2),Y=40+j*100;
    local(X,Y,0,1,()=>{
     const q=path('M0 -66L57 -33V33L0 66L-57 33V-33Z',hard?'#a65732':'#d8f5b3','#563922',2);
     crop(q,()=>{
      const w=hard?49-31*r:52-5*r;
      dot(0,0,w,rad(-12,-15,68,...(hard?['#280e14','#6e3022','#ae6335']:['#c3f2a2','#579450','#3b6846'])),hard?'#fbb674':'#e4ef93',4);
      if(!hard){
       bead(0,10,10,amber);
       for(let k=0;k<6;k++)dot(65*sin(k*PI/3),65*cos(k*PI/3),5+19*r,'#fff2af');
      }else for(let k=1;k<=4;k++)dot(0,0,w+k*8*r,null,'#ffd5869d',1.2);
     });
    });
   }
  }
 });
 dot(726,260,209,null,'#efebbacc',4);
 txt(cork?'قطاع في غلاف الساق':'قطاع عرضي في الساق',222,503,mint,358);
 const words={epidermis:'الكيوتين على سطح البشرة',cork:'السوبرين في الجدر',collenchyma:'سليلوز عند الزوايا',sclerenchyma:'لجنين حول التجويف',xylem:'التغلظ الملجنن في الخشب'};
 txt(words[t],712,506,gold,488,30);
 if(i===7)call('البشرة',143,53,164,92,mint);
}


// A superior view of the vertebral ring, with the spinal cord in its canal.
function vertebra(o,x,y,scale,turn,light){
 const {local,lin,rad,path,texture,ellipse,glow,bead}=o;
 local(x,y,turn,scale,()=>{
  const d='M-101 -40 C-158 -151 143 -161 103 -47 Q128 8 178 -12 C220 -23 219 36 184 37 L100 39 Q33 62 22 128 C15 191 -18 183 -23 129 Q-44 55 -93 39 L-189 34 C-228 21 -206 -35 -178 -11 Q-136 6 -101 -40Z M-63 -13 Q0 -38 65 -12 Q93 36 0 56 Q-97 31 -63 -13Z';
  for(let y=13;y>=0;y-=4)local(0,y,0,1,()=>path(d,'#926744','#523423',1));
  const q=path(d,lin(-135,-120,90,100,...bone),'#feebbf',2);
  texture(q,-204,-142,412,318,550);
  const body=ellipse(0,-73,101,57,rad(-12,-90,114,...bone),'#fff8e2',2);
  texture(body,-97,-128,199,117,300,'#a8674754');
  for(let k of [-1,1])ellipse(82*k,34,28,25,rad(82*k,24,47,'#fffce6','#ab9b79','#69533c'),'#efeacb',2,.5*k);
  if(light){glow(0,15,55,gold);ellipse(0,13,36,27,rad(-9,4,50,'#feb594','#d26b71','#933747'),rose,2);bead(13,-3+31*light,5,amber)}
 });
}
function axial(o,{a,p,i}){
 const {g,path,local,fade,lin,rad,texture,dot,glow,line,txt,call,ellipse,box,bead,ribbon}=o;
 if(a.view==='column'){
  const colors=[blue,mint,gold,rose,violet],names=['٧ عنقية','١٢ صدرية','٥ قطنية','٥ عجزية','٤ عصعصية'],end=[7,19,24,29,33];
  let pos=32,focus=33*p;
  let selected=end.findIndex(n=>n>min(32,focus));
  ribbon('M334 19C314 148 417 167 361 322Q305 427 392 536','#8ce7df81',12);
  for(let k=0;k<33;k++){
   const j=end.findIndex(n=>k<n),h=[12,15,21,16,12][j],y=pos+h/2;pos+=h;
   const x=334+35*sin((k-6)*.273)+(j>2?(k-24)*10:0);
   const w=j===0?28:j===1?34+k*.7:j===2?57:j===3?86-(k-24)*11:26-(k-29)*4;
   let z=Math.exp(-pow((k-focus)*.56,2)),X=x-19*z;
   local(X,y,.18*sin(k*.27),1,()=>{
    if(j<3)ellipse(5,h*.49,w*.64,3,'#a2c9c9','#52878f',1);
    if(j<4)path('M-3 -5Q'+w+' -8 '+(w*1.95)+' '+(j===1?16:5)+' Q'+(w+4)+' 11 0 5Z',lin(0,-5,w*.75,12,...bone),'#4b3729',1);
    box(-w*.62,-h*.43,w*1.25,h*.88,4,lin(-w*.52,0,w*.48,0,bone[1],bone[0],colors[j],bone[2]),'#79553b',1);
    if(j===3)ellipse(w*.31,0,4,5,'#4c2c20');
    if(z>.05)glow(0,0,w*.9,colors[j]);
   });
   if([3,12,21,26,30].includes(k))call(names[j],140,y,x-w*.62,y,colors[j],184,27);
  }
  const z=selected===2?1.12:selected===4?.48:.92;
  if(selected<3)vertebra(o,715,233,z,.09*sin(tau*p),0);
  else local(717,237,.08*sin(tau*p),z,()=>{
   const q=path('M-144 -139 Q0 -116 144 -139 Q143 -60 20 143 L-14 157 Q-148 -54 -144 -139Z',lin(-80,-125,97,65,...bone),'#ddad88',3);
   texture(q,-145,-143,300,300);
   if(selected===3)for(let k=0;k<4;k++){let w=65-k*12,y=-77+k*52;line(-w,y,w,y,'#7a422e',3);for(let d of [-1,1])ellipse(w*d,y,10,14,'#432419','#b68463',2)}
  });
  txt(names[selected]+(selected>2?' ملتحمة':''),714,465,colors[selected],400,34);
  txt('٣٣ فقرة في خمس مجموعات',712,513,ivory,434,27);
 }else if(a.view==='vertebra'){
  vertebra(o,497,233,1.65,.035*sin(p*tau),i===4?p:null);
  call('جسم الفقرة',224,54,388,102,gold);call('النتوء الشوكي',727,487,500,452);
  call('النتوء المستعرض',831,125,789,249,blue);call('الحلقة العظمية',185,419,376,314);
  call(i===4?'الحبل الشوكي':'الفتحة',769,343,496,257,rose);
  const angle=tau*p;glow(495+130*cos(angle),251+73*sin(angle),45,gold);
 }else if(a.view==='skull'){
  local(414,220,-.05,.98,()=>{
   const q=path('M-198 -53 C-190 -178 -38 -218 84 -153 Q160 -119 176 -42 L197 5 L178 22 Q202 74 224 96 L201 108 L200 162 Q160 184 108 167 L84 107 Q45 109 1 128 Q-61 100 -132 90 Q-219 44 -198 -53Z',rad(-58,-110,323,...bone),'#f2dcb7',3);
   texture(q,-205,-181,425,334,850);
   path('M65 -162L40 -138L47 -126L27 -117L38 -105L18 -100L30 -81L20 -62L31 -48L20 -23L49 0M25 -32L-7 -48L-23 -40L-45 -52L-68 -39L-97 -45L-123 -32L-117 -65L-132 -69L-140 -106L-169 -129M-123 -32L-122 24L-98 55L-103 88',null,'#75503f',3);
   path('M29 61 Q114 8 190 53 M30 64L0 104L-4 124',null,'#ffe6be',9);
   ellipse(145,35,34,43,rad(140,43,46,'#190f18','#462c2e','#bb9067'),'#e5c194',7,-.32);
   ellipse(194,94,9,17,'#4d2b28',null,0,-.15);ellipse(-9,79,13,17,'#613527');
   const jaw=path('M23 91Q48 116 64 135L79 99L103 107L96 190L194 191 Q215 202 194 238Q129 259 37 223Q27 167 23 91Z',lin(20,110,100,236,...bone),'#583224',3);
   texture(jaw,30,102,174,149);
   for(let j=0;j<7;j++)for(let d=0;d<2;d++)box(108+13*j,151+d*21,13,20,5,'#fdf0be','#a87e5d',1.3);
   if(i===5){
    // Progressive cutaway through the cranial vault.
    const scan=-199+388*smooth(p,.015,.86);
    o.crop(o.box(-202,-180,3+scan+201,277,8),()=>{
     const brain=path('M-166 1C-202 -80 -129 -151 -42 -154Q97 -169 153 -62Q175 -5 98 11Q40 18 20 36C-24 66 -130 78 -166 1Z',rad(-64,-118,277,'#ffdbc1','#d98a78','#a55a57','#653041'),'#ffd3ac',5);
     o.crop(brain,()=>{
      for(let z=0;z<50;z++){
       let X=-178+321*rnd(z),Y=-147+210*rnd(z+57);
       const curve='M'+X+' '+Y+'q-19 -31 10 -39t19 20';
       path(curve,null,'#8d4341b0',6);path(curve,null,'#ffc2a679',2);
      }
     });
    });
    glow(scan,-51,61,gold);
   }
   else glow(115+55*sin(p*tau),106+110*cos(tau*p),65,rose);
  });
  call('عظام الجزء المخي',174,46,367,115,gold);
  call('عظام الوجه',771,201,577,313,rose);
  call('الفك السفلي',736,436,535,440);
  if(i===5)call('تجويف يحمي المخ',745,68,392,146,rose);
  if(i===6){
   const q=ellipse(163,377,91,119,rad(130,322,153,...bone),'#f4daa9',2);
   texture(q,74,260,182,238);
   ellipse(163,407,38,49,'#0b2132','#b87d4d',4);
   for(const d of [-1,1])ellipse(163+d*53,334,17,28,'#76472c',null,0,d*.4);
   glow(163,407,29+25*p,blue);
   o.ellipse(163,405,24,32,rad(154,390,40,'#ffc2a9','#df8787','#883d4b'),rose,2);
   for(let j=0;j<4;j++)bead(157+11*(j%2),381+47*((p*1.5+j*.25)%1),3,water);txt('الثقب الكبير',171,531,blue);
  }
 }else{
  let breath=.5-.5*cos(3*tau*p);
  for(let k=0;k<12;k++)box(468,63+k*32,64,30,9,lin(468,0,540,0,...bone),'#613326');
  for(let d of [-1,1]){
   local(500,0,0,d,()=>{
    const q=path('M25 120 C110 61 225 281 216 415Q133 372 38 413 Q18 328 25 120Z',
     rad(155,183,258,'#ffb4aa9a','#8c38499c','#4d123478'),'#cf596f9d',2);
    texture(q,25,100,216,344,270);
   },1+breath*.035);
  }
  local(526,334,-.35,.81+.07*sin(tau*p*12),()=>path('M0 61 C-176 -36 -46 -137 -7 -76 C59 -133 109 -35 0 61Z',rad(-28,-34,95,...blood),rose,1.5));
  for(let j=0;j<12;j++)for(let d of [-1,1])local(500,0,0,d,()=>{
   let y=64+32*j,w=(138+17*min(j,7)-max(j-8,0)*21)*(1+.045*breath),endY=y+92-breath*22;
   const floating=j>=10,f=j>6?85+18*(j-7):0;
   const rib='M16 '+y+' C'+w*.7+' '+(y-74)+' '+w+' '+(y+5)+' '+w+' '+(y+38)+' Q'+w+' '+(y+80)+' '+(floating?w-48:w*.58)+' '+endY;
   ribbon(rib,floating?'#efb457':lin(0,y-30,w,endY,bone[2],bone[1],bone[0],bone[2]),13);
   if(!floating)ribbon('M'+(w*.58)+' '+endY+' Q'+(47+f*.5)+' '+endY+' '+(j>6?66+(j-7)*20:14)+' '+(j>6?322+(j-7)*37:y+66),'#90bbb8',10);
   if(abs(j-12*p)<.65)glow(w,y+29,48,gold);
  },1);
  path('M469 100L500 114L531 100L517 155L516 315L500 367L483 314L483 154Z',lin(468,0,532,0,...bone),'#d1a278',2);
  call('عظمة القص',755,66,502,145,gold);call('ضلوع عائمة',797,507,682,456,rose);
  call('الفقرات الصدرية',155,67,487,83,blue);txt('١٢ زوجًا من الضلوع',185,520,mint);
 }
}
function pelvis(o,k=0){
 const {path,texture,lin,local,ellipse,box}=o;
 path('M-67 -89L68 -89L9 49L-6 54Z',lin(-78,-42,90,0,...bone),'#fde1af',2);
 for(let side of [-1,1])local(side*k*6,0,0,side,()=>{
  const d='M48 -68 C87 -141 221 -141 232 -75 Q251 -17 176 18 L147 65 C129 107 126 172 85 151 Q33 119 11 110 L2 114 L2 76 Q47 86 81 40 Q25 -26 48 -68Z M52 98 C91 46 141 93 91 130 Q67 125 52 98Z';
  let q=path(d,radial(),'#d8ad7e',2);texture(q,3,-120,231,274,410);
  function radial(){return o.rad(149,-64,175,'#936044','#d9ab78','#fff4d3','#a9734b')}
  ellipse(148,47,27,32,o.rad(154,52,36,'#412324','#88553f','#e9c6a5'),'#f7d8a9',3,.34);
  path('M55 -64Q92 -120 199 -98',null,'#ffedbc',6);
 },1);
 box(-6-k*5,78,12+10*k,36,5,lin(0,70,0,119,'#b6e7d4','#55a3af','#265974'));
}
function extremities(o,{a,i,p}){
 const {local,path,ellipse,segment,lin,rad,texture,bead,glow,call,txt}=o;
 const swing=sin(PI*p),v=smooth(p,.04,.94),foot=a.limb==='lower';
 function digits(sole,x,y,z){
  local(x,y,0,z,()=>{
   let k=sole?7:8;
   const closure=sin(p*PI),flex=(sole?.12:.37)*closure;
   const countMode=i===2||i===7||i===9;
   const focus=k*v-.5;
   for(let j=0;j<k;j++){
    let X=j<4?(j-1.5)*33:(j-(sole?5:5.5))*37,Y=j<4?0:38;
    const explode=countMode?.55*(1-v):.16*closure;
    X*=1+explode;Y+=explode*(j<4?18:72);
    ellipse(X,Y,16+(sole&&j===5?10:0),16+(sole&&j===5?16:1),rad(X-5,Y-5,29,...bone),'#ad8256',2,.26*sin(j));
    if(countMode){
     const m=Math.exp(-pow((j-focus)*1.4,2));
     o.fade(m,()=>glow(X,Y,58,gold));
     o.fade((v*k-j+.35)*3,()=>txt(ar(j+1),X,Y+2,ivory,25,19));
    }
   }
   let index=0;
   for(let n=0;n<5;n++){
    let X=(n-2)*(37-3*closure),Y=-(sole?132:[82,128,139,131,114][n]);
    if(n===0&&!sole)X-=42-15*closure;
    segment((n-2)*25,-17,X,Y,n===0?22:18);
    let count=n?3:2;
    for(let j=0;j<count;j++){
     let len=(sole?(n?35:54):([64,62,72,65,55][n]))*(j===0?1:j===1?.69:.54);
     let X2=X+(n===0&&!sole?-20:(n-2)*6)*len/53*(1-flex),Y2=Y-len*cos(flex*(j+1));
     if(!countMode&&i!==8&&n!==0)X2+=18*flex;
     segment(X,Y-5,X2,Y2,n?13:17);
     if(!countMode&&i!==8){
      const u=Math.exp(-pow((index-14*v+.5)*.96,2));
      o.fade(u,()=>glow((X+X2)/2,(Y+Y2)/2,41,mint));
     }
     X=X2;Y=Y2;index++;
    }
   }
  });
 }
 if(i===0||a.part==='girdle'&&!foot){
  const q=path('M549 149Q661 112 780 151Q746 300 656 477Q637 492 625 459Q611 314 534 231Q513 177 549 149Z',rad(703,241,229,...bone),'#ffdb9d',3);
  texture(q,535,132,236,349,470);
  path('M765 210Q639 149 570 179Q512 192 506 148L489 139Q533 93 594 143Q677 152 765 210Z',lin(536,127,571,228,...bone),'#eabb87',3);
  o.ribbon('M490 138C408 74 327 194 217 116',lin(209,108,522,129,...bone),25,'#704333');
  ellipse(525,206,23,45,rad(518,184,61,'#59362b','#9a7251','#ffedb4'));
  local(463,206,swing*.8-.27,1,()=>{segment(2,14,5,285,49);bead(8,-1,51,bone)});
  call('لوح الكتف',842,371,688,298,gold);call('الترقوة',255,51,322,134);
  call('التجويف الأروح',688,45,522,197,blue);
 }else if(i===1){
  segment(487,58,488,226,43);
  segment(520,235,533,492,31);
  let X=389+202*v;
  segment(445,245,X,497,30);ellipse(X,496,32,15,lin(X,473,X,511,...bone));
  call('العضد',287,71,487,96);call('الزند',702,220,522,276,blue);
  call('الكعبرة',258,433,X,475,gold);
 }else if(i===5||i===6){
  if(i===5){
   local(500,274,0,1.45,()=>pelvis(o));
   call('الحرقفة',210,58,270,152);call('العانة',739,480,552,405);
   call('الارتفاق العاني',355,514,498,409,mint);call('التجويف الحقي',865,242,714,342,gold);
   call('الورك',118,371,310,418);
   for(let d of [-1,1]){let X=500+d*(213+140*(1-v));segment(X,345,X+d*68,519,37);bead(X,345,35,bone)}
  }else{
   local(475,93,0,.6,()=>pelvis(o));
   local(560,121,-.48*swing,1,()=>{
    segment(0,0,47,33,27);bead(0,0,21,bone);segment(45,27,21,232,43);
    segment(25,248,26,411,37);segment(66,249,67,400,16);bead(28,235,25,bone);
   });
   call('رأس الفخذ',792,86,555,121,gold);
   call('الرضفة',310,342,577+105*swing,357-24*swing,mint);
  }
 }else if(i===7){
  segment(293,69,309,465,51);segment(219,83,237,481,23);digits(true,710,388,1.23);
  call('القصبة',447,73,300,140);call('الشظية',109,267,228,290,blue);call('الكعب',843,509,710,440,gold);
 }else if(i===8||i===9){
  digits(false,286,396,1.18);digits(true,717,392,1.29);
  txt('اليد  •  ٨ عظام للرسغ',263,515,blue,380);txt('القدم  •  ٧ عظام للرسغ',720,515,mint,382);
 }else{
  digits(false,503,435,1.35);
  call('الإبهام',155,194,323,249,gold);call('عظام الراحة',789,350,577,346,blue);
  call('الرسغ',739,480,541,464,mint);
  txt(i===2?'صفّان من العظام':ar(min(14,1+Math.floor(v*14)))+' / ١٤ سلامية',839,108,ivory,259,30);
 }
}


function joints(o,{i,a,p}){
 const {local,path,ellipse,line,txt,call,glow,bead,lin,rad,segment,texture,box,ribbon}=o;
 const bend=(1-cos(tau*p))*.5;
 if(a.joint==='fibrous'){
  const gap=69*(1-smooth(p,.02,.81));
  for(let d of [-1,1])local(500+d*gap,263,0,d,()=>{
   let rim='M0 -194';
   for(let j=0;j<18;j++)rim+='L'+((j%2?18:-18)*d)+' '+(j*21-176);
   const q=path(rim+'Q140 197 325 139Q404 5 318 -173Q191 -204 0 -194Z',lin(0,0,340,0,...bone),'#a86942',2);texture(q,0,-199,378,384,800);
  },1);
  for(let j=0;j<17;j++){
   let y=87+j*21,d=j%2?1:-1;
   for(let k=0;k<5;k++)line(500+d*18+k-2-gap,y,500-d*18+k-2+gap,y+21,k%2?'#f7e6dc':'#ad917d',1.3);
  }
  glow(15*sin(p*17*PI)+500,89+352*p,48,gold);
  txt(gap>1?'رسم مفكّك لتوضيح النسيج الليفي':'حواف مسنّنة تتشابك دون انزلاق',500,518,mint,578,31);
 }else if(i===1){
  const q=box(157,179,678,275,90,lin(167,182,187,476,'#c0eff0','#549bad','#164361'),'#84d3d3',3);
  texture(q,164,181,645,277,700);
  for(let h=0;h<3;h++)for(let j=0;j<6;j++){
   let x=249+j*96+16*sin(h*4+j),y=226+h*87+15*cos(j*3+h);
   ellipse(x,y,27,19,'#adcfc9','#c8e7e0',2,j);bead(x,y,13,grape);
  }
  ribbon('M184 131Q450 46 801 130','#ad303b',32);
  for(let n=0;n<53;n++){
   let x=232+rnd(n)*525,y=89+281*((n*.13+p*1.6)%1);
   bead(x+sin(12*p+n)*18,y,4,n%2?water:amber);
  }
  txt('انتشار المغذيات والأكسجين إلى الغضروف',500,516,mint,780,31);
 }else if(a.joint==='cartilage'&&i===3){
  for(let k=0;k<3;k++)local(480+(k-1)*13*bend,116+k*143,.13*bend*(k-1),1,()=>{
   const q=box(-142,-58,282,112,21,lin(-140,0,142,0,...bone),'#eac8a2',2);texture(q,-130,-58,255,113,200);
   if(k<2)ellipse(0,70,144,22,lin(-133,70,142,70,...water),'#145265',3);
   path('M118 -36L288 24Q312 61 269 53L111 41Z',lin(122,-25,273,97,...bone),'#78583e',1);
  });
  call('غضروف بين الفقرات',192,261,394,192,blue);
 }else if(a.joint==='ball'){
  ellipse(341,254,92,123,rad(321,260,130,...bone));
  ellipse(393,257,73,93,'#4a97a3','#b6edeb',6);
  local(446,257,.78*sin(tau*p),1,()=>{
   segment(28,0,308,0,65);bead(0,0,91,bone);
   for(let j=-1;j<=1;j++)line(120,j*16,223,j*15,'#c49462',1.2);
  });
  bead(444+53*cos(tau*p),237+44*sin(tau*p),9,water);
  call('تجويف المفصل',194,92,351,179,blue);txt('دوران في أكثر من اتجاه',252,490,gold,425);
 }else if(a.highlight==='tendon'){
  segment(554,57,526,371,47);ellipse(511,394,54,44,rad(513,378,68,...bone));
  local(517,395,-.45*bend,1,()=>{
    ellipse(-61,34,78,48,rad(-73,19,98,...bone),'#dab288',2);
    for(let j=0;j<5;j++)segment(6,20+j*4,164+j*11,61+j*7,22);

  });
  const Y=279-59*bend;
  local(390,52,0,1+bend*.25,()=>{
    path('M0 0C-81 33 -64 154 -4 224C48 203 94 66 0 0Z',lin(-55,38,69,71,...blood),'#ffc3aa',2);
    for(let j=0;j<15;j++)path('M0 6Q'+(j*14-94)+' 86 -4 222',null,'#ffc7ac58',1.7);
  },(Y-52)/224);
  const heelX=517-109*cos(.45*bend)+10*sin(.45*bend),heelY=395+109*sin(.45*bend)+10*cos(.45*bend);
  for(let k=0;k<14;k++)line(380+k,Y-14,heelX+k,heelY,k%3?'#f5dfb8':'#d5ab86',2.6);
  call('العضلة التوأمية',178,102,375,140,rose);call('وتر أخيل',173,345,(heelX+389)/2,(heelY+Y)/2,gold);call('عظم الكعب',255,496,438,446);
 }else{
  const rot=.93*bend*(i===5?1:.55);
  segment(502,60,492,253,104);
  ellipse(498,233,96,69,rad(461,204,119,...bone),'#916240',3);
  path('M403 236Q500 378 591 233',null,lin(406,243,592,243,...water),16);
  local(498,259,-rot,1,()=>{
   segment(0,62,0,263,83);
   ellipse(0,76,95,31,lin(-80,62,90,63,...bone),'#986d45',2);
   path('M-87 50Q0 83 87 50',null,'#8cdde5',14);
  });
  if(i===7){
   for(let d of [-1,1])for(let k=-4;k<5;k++)line(497+d*48+k,201,503-d*67+k+101*sin(rot),362-60*d*sin(rot),d===1?'#f7b88a':'#d7ccae',3);
   call('رباط يصل عظمتين',221,303,500,286,gold);
  }else{
   for(let k=0;k<7;k++){let t=(p*1.7+k/7)%1;bead(445+t*105,304+3*sin(t*PI),4,water)}
   call('غضروف أملس',269,220,460,296,blue);call('سائل زلالي',752,157,551,302,mint);
  }
 }
}
function soil(o,x,y,w,h){
 const q=o.box(x,y,w,h,35,o.lin(x,y,x,y+h,'#996846','#65412d','#2e2220'));
 o.texture(q,x,y,w,h,570,'#efbc724d',5);
}
function growth(o,{i,a,p,t}){
 const {g,local,path,ellipse,line,txt,call,glow,bead,lin,rad,leaf,ribbon,box}=o;
 if(a.mode==='root'){
  soil(o,134,172,732,350);
  let y=202+104*smooth(p,.04,.95);
  for(let k=0;k<11;k++){
   let X=492+(k-5)*15,Y=481+23*sin(k),end=499+(k-5)*46;
   for(let n=0;n<22;n++){
    let u=n/22,h=(Y-y-52)/22;
    const x=mix(X,end,u)+13*sin(7*u+k),yy=y+52+n*h;
    line(x,yy,mix(X,end,u+1/22)+13*sin(7*(u+1/22)+k),yy+h,'#dda971',max(1,8-6*u));
    if(n%3===0)line(x,yy,x+9,yy+14,'#d0a96a',1);
   }
  }
  local(500,y,0,1,()=>{
   for(let d of [-1,1])for(let j=0;j<3;j++)leaf(7*d,-69,-PI/2+d*.28*(j+.15),116+j*9,29);
   const q=path('M-13 -100C-22 -52 -138 -23 -103 38Q-3 117 96 37C135 -25 26 -50 14 -100Z',rad(-21,-35,159,'#ffedab','#df9e72','#8e3e32','#52241b'),'#ffdc98',3);
   o.crop(q,()=>{for(let j=-8;j<=8;j++)path('M0 -110Q'+j*23+' 12 '+j*9+' 79',null,'#f8dd9c73',3)});
  });
  call('جذور تنكمش',754,422,518,y+93,gold);call('بصلة',245,213,444,y,ivory);
 }else if(a.mode==='tendril'){
  const wrap=a.contact?smooth(t,.04,.56):0,pull=a.contact?smooth(t,.53,.97):0;
  const x=299+146*pull+(i===4?32*sin(PI*p):0);
  ribbon('M427 507Q'+(x+61)+' 334 '+x+' 174','#689d3d',17);
  leaf(x+43,333,-2.68,229,126);leaf(x+8,241,-2.27,155,89);
  if(a.contact){
   box(722,50,52,460,13,lin(722,0,774,0,'#64452d','#ddb57a','#b57945','#533219'));
   for(let j=0;j<13;j++)line(726+j*3.6,71,730+j*3.3,494,'#52280d72',1.3);
  }
  let last;
  for(let h=0;h<=164;h++){
   let u=h/164,X=mix(x,a.contact?711-75*(1-smooth(t,0,.061)):553+94*cos(p*tau),u),Y=mix(174,199,u)-58*sin(PI*u);
   if(a.contact){Y+=pull*24*sin(18*PI*u);X+=pull*14*cos(18*PI*u)*sin(PI*u)}
   else Y+=u*u*97*sin(tau*p);
   if(last)line(...last,X,Y,'#a5cc61',6+pull*3);last=[X,Y];
  }
  if(a.contact){
   for(let j=0;j<180*wrap;j++){
    let z=j*tau/54;
    if(sin(z)>=0||abs(cos(z))>.73){
     line(748-37*cos(z),199+.83*j,748-37*cos(z+.13),200+.83*j,sin(z)>0?'#9bc459':'#688839',10);
     line(748-37*cos(z),197+.83*j,748-37*cos(z+.13),198+.83*j,'#d1eb80',2);
    }
   }
   if(t>.05)call('موضع التلامس',857,132,717,204,gold,212);
   if(i===4){
    // Magnified tip is drawn in profile. Front and dorsal turns are
    // separated by the opaque support.
    const q=o.dot(140,384,119,o.rad(105,374,142,'#255f49','#0a2531'),mint,3);
    o.crop(q,()=>{
     box(113,239,58,286,1,lin(112,0,177,0,'#765329','#f9bb77','#b06e39','#60351c'));
     for(let n=0;n<10;n++)line(115+n*5,255,120+n*5,518,'#5f32162e',2);
     for(let j=0;j<=250*wrap;j++){
      const phi=j*.083;
      if(sin(phi)>=0||abs(cos(phi))>.56){
       const X=142-54*cos(phi),Y=280+.84*j;
       line(X,Y,142-54*cos(phi+.09),Y+1,sin(phi)>0?'#abce56':'#577e31',14);
       line(X,Y-4,142-54*cos(phi+.09),Y-3,'#e9ffa6',3);
      }
     }
    });
   }
   txt(pull>.15?'تقصّر المحلاق واقتراب الساق':'التفاف الطرف حول الدعامة',529,532,mint,528,31);
  }else{glow(...last,29,gold);call('طرف المحلاق',788,175,...last,gold)}
 }else{
  const touch=a.mode==='touch',fold=touch?smooth(p,.37,.83):smooth(t,.03,.91);
  let y=222+fold*114;
  if(!touch){
   glow(826,98,130,fold>.5?blue:gold);
   bead(826,98,42,fold>.5?water:amber);
   o.fade(fold,()=>o.dot(842,87,37,'#092236'));
  }
  ribbon('M337 504Q359 355 440 253','#51903c',19);leaf(384,396,3.51,212,107);
  for(let side of [-1,1])local(441,253,side*(.47-.34*fold)+.32*fold,1,()=>{
   line(0,0,362,0,'#bad769',6);
   for(let j=0;j<touch*9+5;j++)for(let d of [-1,1]){
    let k=touch?smooth(p,.27+(14-j)*.023,.53+(14-j)*.024):fold;
    let x=18+j*(touch?23:63);
    leaf(x,2*d,d*(1.22-1.13*k),touch?83:110,(touch?26:64)*(1-.47*k));
   }
  });
  if(touch){
   const h=smooth(p,.03,.24)*(1-smooth(p,.38,.65));
   line(879,24,789-44*h,43+49*h,'#baa98a',12);bead(789-44*h,43+49*h,9,bone);
   if(h>.9)glow(744,101,31,gold);
  }
  txt(touch?'لمس ثم انطواء الوريقات':i===2?'عودة الضوء وانبساط الوريقات':'تتقارب الوريقات في الظلام',603,500,mint,618,30);
 }
}
function cyclosis(o,{a,p,t}){
 const {local,box,texture,dot,ellipse,line,bead,rad,txt,call,glow,lin}=o;
 let w=804,h=349,X=95,Y=102;
 let q=box(X,Y,w,h,72,lin(125,125,300,472,'#a4bc65','#548557','#38694e'),'#aec57d',15);
 texture(q,100,111,790,334,700,'#faf9a14a',2.6);
 box(X+68,Y+69,w-136,h-138,65,rad(450,210,479,'#1c514f','#1b4742','#153836'),'#8eba74',4);
 ellipse(293,168,61,30,rad(291,158,73,...grape),'#d6b2d5',2);bead(303,171,10,grape);
 // A rounded rectangular orbit with approximately constant tangential speed.
 const path=u=>{
  let k=((u+10)%1)*4,rx=357,ry=136,x,y;
  if(k<1){x=-rx+2*rx*k;y=-ry}
  else if(k<2){x=rx;y=ry*(2*k-3)}
  else if(k<3){x=rx*(5-2*k);y=ry}
  else{x=-rx;y=ry*(7-2*k)}
  return [495+x*.95,278+y*.98];
 };
 for(let j=0;j<65;j++){
  let u=(t+j/65)%1,[x,y]=path(u);x+=14*sin(j*19);y+=13*cos(j*23);
  local(x,y,.75*sin(tau*u+j*17),1,()=>{
   ellipse(0,0,16,9,rad(-4,-5,21,...jade),'#daef90',1.4);
   for(let k=-2;k<=2;k++)line(k*5,-6,k*5,5,'#296b29',1.6);
  });
 }
 let [x,y]=path(t);
 if(a.trail){for(let j=0;j<15;j++)dot(...path(t-j*.004),5-j*.27,'#ffcf7f');glow(x,y,32,gold);ellipse(x,y,27,22,null,gold,3)}
 call('الجدار ثابت',210,41,132,116,ivory);txt('فجوة عصارية',507,286,blue);
 if(a.trail)call('بلاستيدة في التيار',663,514,x,y,gold);
 else call('السيتوبلازم',734,520,717,413,mint);
}


function sarcomere(o,{a,p,i,t},diagram=false){
 const {box,line,ellipse,bead,glow,txt,call,ribbon,lin}=o;
 const active=a.calcium!==false&&a.atp!==false,k=diagram?(i===6?smooth(p)*.7:0):active?t:0;
 let left=115+116*k,right=1000-left,half=255;
 let relaxed=!diagram&&i>=4&&i<=6;
 // Thick filaments and the A band stay fixed. Each thin filament spans
 // exactly 255 units measured inwards from its own moving Z line.
 box(36,143,928,265,19,'#fab8ac1b','#d69d9c62',1.4);
 box(277,145,446,261,0,'#85275345');
 box(left+half,145,260-232*k,261,0,'#f88eb63d');
 for(let x of [left,right]){
  for(let j=0;j<16;j++){
   line(x+(j%2?5:-5),147+16*j,x+(j%2?-5:5),163+16*j,ivory,5);
  }
  txt('Z',x,121,ivory,41,30);
 }
 function bracket(x,X,y,tag,c){
  line(x,y,X,y,c,2);line(x,y-7,x,y+7,c,2);line(X,y-7,X,y+7,c,2);txt(tag,(x+X)/2,y-21,c);
 }
 bracket(277,723,68,'A',rose);
 if(260-232*k>24)bracket(left+half,right-half,120,'H',gold);
 if(277-left>=37)bracket(2*left-277>34?2*left-277:34,277,74,'I',mint);
 line(500,159,500,397,'#fbc09355',3);
 for(let y of [180,277,374])for(let d of [1,-1]){
  let x=d===1?left:right;
  line(x,y,x+d*half,y,'#54d3d3',6);
  for(let j=1;j<=20;j++){
   let xx=x+j*d*12.4;
   bead(xx,y+3*sin(j*2),6,water);
   if(j%2===0)bead(xx-4*d,y-4*sin(j*2),5,jade);
  }
 }
 for(let y of [228,326]){
  ribbon('M277 '+y+'H723',lin(0,y-11,0,y+12,'#ec7279','#ef8aa3','#e94664','#9d2140'),18);
  for(let d of [-1,1])for(let j=0;j<8;j++)for(let h of [-1,1]){
   const x=500+d*(47+j*23);
   const wave=sin(p*7*PI+j+d);
   const engaged=active&&!relaxed&&!diagram&&abs(x-500)>385-255-116*k;
   const reach=relaxed&&abs(x-500)>130-116*k?1-smooth(p,.02,.3):engaged?1:0;
   let y2=y+h*mix(22+wave*2,39,reach);
   let X=x-d*(engaged?10+wave*8:-8+wave*3);
   line(x,y+h*7,X,y2,'#ffaf8f',4);ellipse(X,y2,8,5,'#f6c699','#c96876',1.3,-h*d*.4);
  }
 }
 if(diagram){
  call('أكتين رفيع',194,484,left+109,373,mint);call('ميوسين غليظ',734,481,656,326,rose);
  glow(left+44+635*p,i===7?66:183,46,gold);
 }else{
  bracket(left,right,463,'القطعة العضلية',ivory);
  for(let j=0;j<5;j++){
   if(a.atp!==false){
    const u=relaxed?smooth(p,.01+.05*j,.23+.05*j):0;
    bead(632+j*24-42*u,mix(516+8*sin(tau*p+j),371,u),7,amber);
   }
   if(a.calcium!==false)bead(234+j*25,516+6*cos(tau*p+j),6,grape);
  }
  txt(a.calcium===false?'غياب الكالسيوم':'كالسيوم',135,519,violet,180,24);
  txt(a.atp===false?'غياب ATP':'ATP',843,519,gold);
 }
}
function muscle(o,args){
 const {a,p,i}=args,{path,local,lin,rad,line,bead,txt,call,ellipse,box,ribbon,texture,crop}=o;
 if(a.level==='myofibril')return sarcomere(o,args,true);
 if(i===8||i===9){
  for(let j=0;j<3;j++)local(451,106+168*j,0,1,()=>{
   let w=316-(j===1?32:12)*(1-cos((j+1)*tau*p)),h=j===2?46:55;
   const q=j!==2?box(-w,-h,2*w,2*h,39,lin(0,-h,0,h,...blood)):path('M-330 0Q-58 -113 324 0Q-74 107 -330 0Z',lin(0,-57,0,57,...blood));
   if(j===1)ribbon('M37 -26 Q104 -103 174 -89','#bb3348',24);
   if(j!==2)crop(q,()=>{for(let k=-15;k<=15;k++)line(k*w/14,-70,k*w/14,70,'#ffd1b76b',8)});
   for(let k=-1;k<=1;k++)ellipse(175*k,9*k,26,13,rad(167*k,9*k,39,...grape));
   txt(['هيكلية','قلبية','ملساء'][j],866,0,j===2?mint:rose,175,26);
  });
  return;
 }
 if(a.level==='whole'){
  const q=path('M66 318 C265 313 299 111 549 142 Q702 152 874 269 L919 282 L931 299 C755 293 659 470 442 436 Q260 415 66 345Z',lin(420,146,475,440,'#f3a194','#c14741','#9e1931','#4c172c'),'#ffbc8a',2);
  texture(q,130,144,774,308,380);
  crop(q,()=>{for(let j=0;j<47;j++)path('M92 '+(319+j*.65)+' C425 '+(57+j*10)+' 575 '+(78+j*10)+' 909 '+(275+j*.6),null,j%3?'#f19e7893':'#641b2388',2)});
  ribbon('M100 332Q42 335 31 330','#ffe0bd',26);
  local(411+234*p,224-84*p,-.19,1,()=>{box(-106,-12,212,24,10,lin(0,-14,0,14,...blood),'#ffc897',2);ellipse(98,0,9,13,'#f3bd8f')});
  call('حزمة ألياف',741,59,480+234*p,220-84*p,gold);
  call('نسيج عضلي',607,485,531,344,rose);
 }else{
  let fiber=a.level==='fiber',length=517+160*smooth(p);
  local(159,285,0,1,()=>{
   let q=box(0,-119,557,238,43,lin(0,-119,0,119,...blood),'#efc4ba',3);
   crop(q,()=>{
    for(let j=0;j<14;j++)line(0,j*18-115,557,j*18-115,'#fff4be72',3);
    if(fiber)for(let j=0;j<18;j++)line(j*30,-129,j*30,129,'#480e3172',10);
    for(let j=0;j<6;j++)ellipse(j*85+36,(j%2?1:-1)*(fiber?89:73),32,13,rad(85*j+19,0,106,...grape),violet,1.5);
   });
   ellipse(526,0,62,120,rad(499,-65,191,...blood),'#f7bb91',4);
   for(let k=0;k<6;k++)for(let j=0;j<9;j++){
    let x=479+k*18,y=-98+j*24+k%2*11;
    if(hypot((x-526)/53,y/111)<1)ellipse(x,y,7,10,'#ed7976','#ffc1a3',1.4);
   }
   for(let j=-1;j<=1;j++){
    let w=length+17*j;
    box(510,j*27-11,w-472,22,7,lin(0,j*27-14,0,j*27+10,...blood),'#ffcfab',1.5);
    ellipse(w+34,j*27,6,12,'#fac18e');
   }
  });
  call(fiber?'لييفات عضلية':'ألياف عضلية',771,92,193+length,284,gold);
  call(fiber?'نواة طرفية':'غشاء الحزمة',219,449,352,fiber?377:397,blue);
  txt(fiber?'ليفة عضلية عديدة الأنوية':'حزمة ألياف في غلافها',497,521,mint,590,31);
 }
}
function synapse(o,{a,p,i,t}){
 const {local,path,box,ellipse,bead,dot,glow,call,line,txt,lin,rad,texture}=o;
 let rest=a.stimulus===false,stop=a.calcium===false,retain=a.enzyme===false;
 let z=rest?0:stop?min(t,.179):t;
 const release=smooth(z,.19,.39),end=retain?0:smooth(z,.81,.97),sodium=smooth(z,.39,.59)*(1-end);
 const q=path('M433 19 L430 64 C424 104 237 118 218 183 C194 278 395 241 505 250 C636 262 799 248 778 179 C758 121 578 116 575 62 L572 19Z',
  lin(282,45,510,258,'#fcce8a','#ca8248','#ad5847','#593442'),'#f2b975',4);
 texture(q,202,20,599,252,590,'#fff0a255',2.4);
 if(!rest){
  let u=stop?p*1.27:smooth(z,0,.18);
  glow(505,8+199*u,66,blue);bead(499,37+154*u,11,water);
 }
 for(let k=0;k<6;k++){
  const x=310+k*76,y=165+44*release+14*sin(k*2+p*tau);
  ellipse(x,y,31,28,rad(x-13,y-12,54,'#feefc658','#b86d5355','#56283e9c'),'#ffe9be',2.4);
  for(let j=0;j<6;j++){
   let X=x+16*cos(3*j),Y=y+16*sin(3*j);
   const tx=320+k*72,ty=320;
   let u=clamp(release*1.5-rnd(j+k)*.5);
   let xx=mix(X,tx-18+36*rnd(j+7*k),u),yy=mix(Y,ty-rnd(j*k)*32,u);
   if(!end)bead(xx,yy,5,amber);
   else{bead(xx-26*end,yy-17*end,4,amber);bead(xx+26*end,yy-11*end,3,grape)}
  }
 }
 if(!stop&&!rest&&z>.17&&z<.42)for(let d of [-1,1])for(let k=0;k<7;k++){
  bead(500+d*(313-112*((p+k/7)%1)),158+rnd(k)*70,6,grape);
 }
 const u=smooth(z,.62,.81)*(1-end);
 box(97,341,803,127,25,lin(0,344,0,472,'#f59081','#b64940','#692c37'),'#ffdbad',3);
 for(let j=0;j<25;j++)line(120+30*j+8*(12-j)*u,353,120+30*j+8*(12-j)*u,462,'#f9b8ad57',10);
 for(let k=0;k<6;k++){
  let x=318+72*k;
  for(let d of [-1,1])box(x+d*(6+sodium*11)-6,329,12,31,5,'#79c1bc',mint,1.4);
  for(let j=0;j<3;j++){
   let y=276+16*j+103*sodium+4*sin(17*p+k+j);
   bead(x,y,6,water);
  }
 }
 for(let x of [133,177,221,795,838,882]){
  txt(sodium>.5?'−':'+',x,320,blue,29,28);
  txt(sodium>.5?'+':'−',x,392,ivory,29,28);
 }
 call('نهاية عصبية',202,57,359,142,gold);
 call(stop?'غياب الكالسيوم':rest?'حويصلات':'أستيل كولين',801,57,661,stop?191:188+101*release,stop?violet:gold);
 txt(i===3?'إطلاق الناقل':retain?'استمرار أثر الناقل':stop?'تعطل إطلاق الناقل':sodium>.5?'دخول الصوديوم':'غشاء الليفة العضلية',483,518,blue,651,29);
}
function bloodStream(o,y,t,speed=1){
 const {box,lin,ellipse,rad}=o;
 box(72,y-37,856,74,37,lin(0,y-37,0,y+37,'#722238','#bf4853','#68172e','#320f27'),'#e97b75',3);
 for(let j=0;j<15;j++){
  let x=115+763*((t*speed+j/15)%1),Y=y+13*sin(j*77+t*12);
  ellipse(x,Y,19,12,rad(x,Y,21,'#7b1527','#fe836e','#ae2232'),'#ffaaa6a6',1.4,.3*sin(t*23+j));
 }
}
function effort(o,{p,a,i}){
 const {line,bead,txt,call,box,lin,ellipse,rad,glow}=o;
 const oxygen=a.oxygen/100,effort=a.effort/100,rest=!!a.rest,deficit=clamp((effort-oxygen)*1.6);
 const debt=rest||i===7?1-p:deficit*p;
 const supply=rest?mix(.36,.95,p):oxygen,active=rest?1-p:1;
 bloodStream(o,107,p,1.65);
 for(let n=0;n<22*supply;n++){
  let x=158+rnd(n)*672,y=112+241*((p*1.93+rnd(n+12))%1);
  bead(x+15*sin(p*tau*2+n),y,6,water);
 }
 const bend=(1-cos(6*PI*p))*.5*effort*active*(1-debt);
 for(let j=0;j<4;j++){
  let L=122+95*bend,Y=284+43*j;
  box(L,Y,1000-2*L,40,17,lin(0,Y,0,Y+40,...blood),'#ffb6a5',2);
  for(let k=-12;k<13;k++)line(500+(386-112*bend)*k/13,Y+2,500+(386-112*bend)*k/13,Y+37,'#ffbca387',7);
 }
 for(let j=0;j<38;j++){
  let x=205+591*rnd(j),y=311+120*rnd(j+22);
  if(j<debt*38)bead(x,y+8*sin(p*9+j),7,grape);
  else if(j%2)bead(x,y+8*sin(p*9+j),6,amber);
 }
 txt('إمداد الأكسجين',495,35,blue,359);
 call('ATP',216,496,334,388,gold);
 if(debt>.02)call('حمض اللاكتيك',758,502,633,394,violet);
 else txt('إمداد كافٍ',745,502,mint);
}


const organs=[plantTissue,axial,extremities,joints,growth,cyclosis,muscle,synapse,sarcomere,effort];
const start=[[0,9,19,30,40,51,57,68,80,91],[0,11,21,33,41,51,59,68,78,87]];
export function paint(g,s,p){
 const [c,l]=s.lesson.split('-').map(Number);
 const {state:a={},from=0,to=1}=s.cut;
 let i=s.quiz?0:(s.index??(s.j-start[c-1][l-1]));
 const ctx=toolkit(g);
 g.save();g.lineJoin='round';g.lineCap='round';
 try{
  const renderer=(c===1?organs:endocrine)[l-1];
  renderer(ctx,{a,p,i,t:mix(from,to,p),s});
 }finally{g.restore()}
}
// CHAPTER 2 • The destination of a secretion determines the visual route.
// Saturated violet is a circulating message, amber a duct, green the bile duct.
// Particle count, apparent speed and organ size are explanatory only.
function bloodRoute(o,points,t,amount=4,pal=grape,w=22){
 o.rail(points,'#923343',w);
 for(let k=0;k<12;k++){
  const f=(t*.92+k/12)%1,[x,y]=o.track(points,f);
  const [x1,y1]=o.track(points,f+.01);
  o.fade(min(f,1-f)*13,()=>o.ellipse(x,y,w*.38,w*.23,o.rad(x,y,w*.34,'#882137','#f97b73','#b74043'),'#e37069',1,Math.atan2(y1-y,x1-x)));
 }
 if(amount>0)o.flow(points,t,amount,pal,7);
}
function pancreas(o,x,y,z){
 const {local,path,crop,ellipse,rad,lin,ribbon,texture}=o;
 local(x,y,-.05,z,()=>{
  const q=path('M-177 -10Q-172 -44 -139 -41Q-111 -65 -71 -44Q-47 -58 -20 -45C5 -61 60 -32 96 -51Q117 -69 150 -64C185 -78 190 -38 161 -18C142 5 123 0 88 15Q35 19 -2 34Q-45 40 -58 60C-109 104 -169 94 -174 68Q-191 50 -177 -10Z',
   lin(-100,-52,-96,94,'#f1cf9e','#db994b','#ab5837','#703037'),'#facf9b',2);
  crop(q,()=>{
   for(let h=0;h<10;h++)for(let j=0;j<21;j++){
    const l=h*23+j,X=-184+j*18+12*rnd(l),Y=-63+h*17+10*rnd(l+15);
    ellipse(X,Y,8+rnd(l)*9,8+rnd(l+1)*9,rad(X-5,Y-4,22,'#ffeab7','#f0b574','#ba5a3f','#7d3333'),'#883a375d',1,rnd(l)*PI);
   }
   texture(q,-190,-74,390,182,380);
  });
  for(let k=0;k<12;k++){
   let X=120-k*23,Y=-X*.19;
   path('M'+X+' '+Y+'l23 -26m-23 26l16 15',null,'#ffeeb7',3);
  }
  ribbon('M151 -34 Q-22 -4 -175 40','#df9935',8,'#6d3424');
 });
}
function thyroid(o,x,y,z,p,swelling=1,back=false){
 const {local,path,box,lin,rad,ellipse,texture,crop,glow}=o;
 local(x,y,0,z,()=>{
  for(let j=0;j<12;j++){
   const y=-122+24*j;
   box(-40,y,80,25,8,lin(-40,0,42,0,'#59687b','#b5cacf','#ebdcd4','#526077'),'#615064',1.5);
  }
  path('M-57 -146Q-23 -123 0 -139Q44 -159 57 -141L39 -81Q-2 -57 -39 -81Z',lin(-60,0,54,0,'#806576','#f2c7a1','#baa298','#634357'),'#fdd8af',2);
  box(-76,0,152,50,23,lin(0,0,0,50,...blood),'#85312b',1);
  for(let d of [-1,1])local(54*d,18,d*.08,d*swelling,()=>{
   const q=path('M-31 8C-27 -64 -7 -145 25 -121C52 -107 57 -42 64 26Q78 107 24 113Q-22 114 -31 8Z',rad(3,-45,162,'#ffce99','#eb6861','#a03441','#55152e'),'#ffc7a4',2);
   texture(q,-35,-129,103,249,250);
   crop(q,()=>{
    for(let j=0;j<32;j++){
     let X=-24+93*rnd(j),Y=-125+235*rnd(j+85);
     ellipse(X,Y,10,14,'#f8a08b37','#51222d49',1.5,j);
    }
    for(let j=0;j<7;j++)path('M-36 28Q'+(j*9)+' 32 '+(j*12)+' '+(j%2?-132:132),null,'#f3aca877',2.6);
   });
   if(back)for(let Y of [-53,62]){
    ellipse(14,Y,13,20,rad(16,Y-8,28,...amber),'#ffe7a0',1.5);
    glow(16,Y,19+6*sin(tau*p*2),gold);
   }
  },swelling);
 });
}
function adrenal(o,x,y,z,medulla,p){
 const {local,path,ribbon,texture,rad,lin,crop,ellipse,line,glow}=o;
 local(x,y,0,z,()=>{
  ribbon('M-48 82C-153 95 -137 181 -120 208','#f4d6a4',14);
  ribbon('M-55 56Q-97 32 -171 40','#de5252',23);
  ribbon('M-62 69Q-115 63 -168 79','#6281b8',14);
  const q=path('M-78 -32C-34 -111 84 -102 99 14C114 106 95 170 28 187Q-45 199 -73 134Q-96 83 -35 71C-25 31 -111 25 -78 -32Z',rad(18,20,186,'#e2876d','#b34139','#732634','#460f2c'),'#f2a48c',2);
  texture(q,-85,-67,197,264,380);
  const cap=path('M-119 -65 Q-80 -160 -30 -167Q8 -177 42 -119L68 -77C-1 -119 -55 -102 -119 -65Z',lin(-25,-156,-17,-74,'#f9ce76','#c77838','#87442a'),'#ffd18a',3);
  crop(cap,()=>{for(let j=-10;j<6;j++)line(-24+j*6,-174,j*15,-81,'#ffdf83b3',2.8)});
  path('M-87 -92Q-43 -172 27 -115Q-24 -128 -87 -92Z',rad(-24,-127,57,'#f7bcaf','#bc4058','#782244'),'#7a3648',1);
  glow(medulla?-32:-49,medulla?-122:-149,27+12*sin(tau*p*1.5),medulla?rose:gold);
 });
}

function pituitary(o,x,y,z,p,back){
 const {local,path,rad,lin,texture,ellipse,bead,ribbon,flow,glow}=o;
 local(x,y,0,z,()=>{
  let q=path('M-36 -198 Q-167 -172 -149 -231 Q-117 -270 -54 -258Q-24 -278 27 -257Q119 -272 155 -223C171 -182 61 -151 29 -175L39 -21L-13 -25Z',lin(-84,-228,118,-181,'#f9b784','#de8182','#8d384d'),'#efb09f',2);
  texture(q,-170,-265,310,115,190);
  const a=path('M-17 -33C-72 -99 -193 -31 -164 58Q-131 144 -18 98C-53 50 -67 21 -17 -33Z',
   rad(-107,-22,175,'#ffe0ac','#e27658','#bc424d','#5e1433'),'#ffba98',2.8);
  texture(a,-164,-55,165,169,280);
  path('M-16 -34Q-68 19 -17 97L9 81Q-29 12 -4 -30Z','#ae7280','#fec9b6',2);
  const b=path('M-7 -32L-12 -123L31 -150L35 -52C161 -90 136 86 47 88Q-39 78 -7 -32Z',lin(-35,0,144,22,'#ab515b','#fcad78','#de8655','#91394e'),'#ffcb9c',2);
  texture(b,-26,-52,172,158,180);
  for(let k=0;k<6;k++){
   const X=-96+k*38,Y=-232+21*sin(3*k);
   const points=[X,Y,14,-151,7,-18,8+12*k,28+26*sin(k)];
   o.rail(points,'#ffdeb5',3);
   for(let j=-2;j<3;j++)o.line(X,Y,X+j*8,Y-17+4*cos(j),'#fdd4b4',1.8);
   bead(X,Y,8,amber);bead(points[6],points[7],6,amber);
   if(back)flow(points,p*1.25,k%2+1,water,4.6);
  }
  if(back)for(let k=0;k<6;k++){
   const u=(k/6+p)%1;
   o.fade(min(u,1-u)*10,()=>glow(11+63*u,41+17*sin(u*PI),18,blue));
  }
  if(!back)for(let k=0;k<13;k++){
   const u=(p*1.7+k/13)%1;
   bead(-74+49*cos(7*k),-11+94*u,4+u*3,grape);
  }
  glow(back?39:-84,42,50+16*sin(tau*p),back?blue:gold);
 });
}
function ovary(o,x,y,z,p,corpus){
 const {local,path,ellipse,bead,rad,texture,glow}=o;
 local(x,y,.2,z,()=>{
  const q=path('M-164 27Q-178 -77 -48 -97C23 -125 150 -75 158 -19C198 81 89 119 -43 92Q-145 91 -164 27Z',rad(-22,-49,198,'#ffd8ac','#f39786','#b64255','#6d2a46'),'#ffcfb7',6);
  texture(q,-163,-113,312,229,360);
  for(let n=0;n<8;n++){
   const X=-115+n*12,Y=55*sin(n*2);
   bead(X,Y,n*2.2+6,grape);bead(X,Y,3+n*.61,amber);
  }
  let r=corpus?80:40+40*smooth(p);
  ellipse(64,0,r,r,rad(45,-21,109,...(corpus?amber:water)),'#fbccab',8);
  if(corpus){
   for(let k=0;k<24;k++){
    let a=k*tau/24,rr=58-14*smooth(p)*cos(5*a);
    ellipse(64+rr*cos(a),rr*sin(a),20+7*smooth(p),9,rad(57+rr*cos(a),rr*sin(a),29,...amber),'#864a2c',1.2,a);
   }
   glow(65,1,34+12*sin(PI*p),gold);
  }else{
   const X=65+.53*r,Y=.31*r;
   bead(X,Y,19,amber);bead(X,Y,9,grape);
  }
 });
}
function glandPaths(o,{i,a,p}){
 const {call,txt,rail,flow,local,glow,bead,rad,ellipse,texture}=o;
 if(i<3)return digestive(o,{i,p,a:{hormone:'secretin'},intro:true});
 if(a.gland==='pancreas'){
  pancreas(o,488,207,1.46);
  const pts=[235,279,149,298,119,212,125,133];rail(pts,'#c48439',21);
  flow(pts,p*1.37,6,amber,8);
  flow([709,153,562,196,431,219,231,279],p*1.33,11,amber,6);
  call('عصارة في قناة',160,56,126,157,gold);call('البنكرياس',762,75,605,159);
  if(i===7){
   const q=ellipse(480,247,42,35,rad(483,232,54,...grape),violet,2);texture(q,431,202,98,82);
   bloodRoute(o,[478,269,453,388,618,425,887,422],p*1.79,7);
   call('هرمون في الدم',414,440,537,386,violet);
  }else txt('إفراز قنوي',513,415,gold,560,34);
  return;
 }
 let name='الغدة الدرقية',X=362,Y=293;
 if(i===6){adrenal(o,290,250,1.05,false,p);X=258;Y=106;name='الغدة الكظرية'}
 else if(i===8){pituitary(o,294,318,1,p,false);X=213;Y=383;name='النخامية'}
 else if(i===9){ovary(o,252,268,1.08,p,false);X=300;Y=330;name='المبيض'}
 else thyroid(o,267,247,1.17,p);
 bloodRoute(o,[X,Y,475,Y+50,397,427,734,344],p*1.4,8);
 const q=ellipse(773,252,145,127,rad(753,200,192,'#d5efd1','#389e96','#214674'),mint,6);texture(q,622,132,297,268,310);
 bead(805,224,65,grape);
 for(let k=0;k<5;k++){
  let u=1.42+k*.24,x=774+147*cos(u),y=251+127*sin(u),v=(p*1.58+k*.22)%1;
  o.local(x,y,u-PI/2,1,()=>{
   o.path('M-13 12L-16 -12L14 -12L14 12',null,gold,6);
   bead(0,11+57*(1-v),9,grape);
   o.fade(v>.72?(v-.72)*3.57:0,()=>glow(0,-3,34,gold));
  });
 }
 call(name,242,46,X,Y,gold);call('خلية هدف',814,52,762,161,mint);
 txt('مسار الرسالة في الدم',543,500,violet,599,31);
}
function auxin(o,{i,a,p}){
 const {line,rail,path,ellipse,lin,glow,leaf,bead,call,txt,local,fade,box,rad}=o;
 const d=a.light==='both'?0:a.light==='right'?1:-1,ok=a.tip!==false&&a.passage!==false;
 const u=smooth(p,.22,.971),bend=ok?d*u:0,reach=ok?82*u:0;
 soil(o,245,441,510,105);
 for(let j=-4;j<=4;j++)o.ribbon('M500 442 Q'+(500+j*12)+' 477 '+(500+j*32)+' 526','#edd09b',4);
 for(let side of [-1,1]){
  if(!d||d===side){
   let X=500+365*side;
   glow(X,103,130,gold);bead(X,103,49,amber);
   for(let j=-3;j<=3;j++){
    let v=(p*1.6+j*.12+1)%1;
    const Y=115+23*j;
    line(X-side*75,Y,500+side*36,145+34*j,'#ffea9794',2);
    fade(min(v,1-v)*8,()=>bead(mix(X-side*75,500+side*36,v),mix(Y,145+j*34,v),3,amber));
   }
  }
 }
 const point=v=>[500+185*bend*v**2.75,447-v*(273+reach)+65*abs(bend)*v**2];
 for(let j=0;j<22;j++){
  const f=j/22,[x,y]=point(f),[X,Y]=point((j+1)/22);
  const angle=Math.atan2(X-x,y-Y);
  local(x,y,angle,1,()=>{
   const h=hypot(X-x,Y-y)+1;
   box(-22,-h,44,h+2,2,lin(-22,0,22,0,'#224627','#77ac48','#deec92','#7db348','#31532b'),'#d5e88077',.8);
   for(let k=-1;k<2;k++)line(k*13,-h,k*13,1,'#54764377',1.3);
  });
 }
 for(let k of [.23,.4]){
  let [x,y]=point(k),side=k>.3?1:-1;
  leaf(x,y,side>0?-.5:3.8,154,55);
 }
 let [X,Y]=point(1);
 if(a.tip!==false){
  local(X,Y,.95*bend,1,()=>{
   path('M-22 0Q-21 -33 0 -58Q23 -40 22 0Z',lin(-22,-28,25,-28,...jade),'#d0ef8f',2);
   for(let n=0;n<8;n++)bead(-10+20*rnd(n),-5-27*rnd(n+12),3.2,amber);
  });
  for(let n=0;n<15;n++){
   let v=(n/15+p*1.7)%1,k=a.passage===false?v*.2:v*.58;
   let [x,y]=point(1-k);
   fade(min(v,1-v)*13,()=>bead(x+(d?-d*11:12*(n%2?1:-1)),y,5,amber));
  }
 }else{
  ellipse(X,Y,23,6,rad(X-4,Y-2,28,...jade));
  local(500+128*smooth(p,.03,.49),Y-9-83*smooth(p,.03,.49),.79*smooth(p),1,()=>path('M-22 0 Q-20 -34 0 -52Q25 -32 22 0Z',lin(-25,0,25,0,...jade)));
 }
 if(a.passage===false){
  let [x,y]=point(.8);box(x-42,y-4,84,10,3,lin(x-44,0,x+43,0,...water));call('انقطاع المرور',745,238,x,y,blue);
 }
 call(a.tip===false?'غياب القمة':'القمة النامية',d===1?260:739,66,X,Y-6,gold);
 if(ok)call('منطقة الاستطالة',d>0?225:787,322,...point(.67),mint);
 if(a.passage===false){
  // Close view of the auxin path on the two sides of the barrier.
  const q=o.dot(186,331,102,rad(158,310,145,'#28454c','#0c2935'),mint,2);
  o.crop(q,()=>{
   box(137,222,98,220,0,lin(135,0,246,0,'#3a6829','#abda67','#609335'));
   for(let j=0;j<6;j++)line(141+j*18,224,141+j*18,432,'#d6ed8052',2);
   box(88,340,189,18,3,lin(91,0,263,0,...water));
   for(let j=0;j<13;j++){
    let v=(p*1.65+j/13)%1;
    o.fade(min(v,1-v)*10,()=>bead(153+67*rnd(j),222+111*v,7,amber));
   }
   glow(180,328,22+21*sin(tau*2*p)**2,gold);
  });
 }
 if(i===7){
  // Opening bud is an additional outcome distinct from bending.
  local(164,347,0,1,()=>{
   for(let j=0;j<10;j++){
    const theta=j*tau/10+PI;
    const r=13+38*smooth(p,.03+j*.018,.74+j*.018);
    ellipse(r*cos(theta),r*sin(theta),r+11,19,rad(0,0,126,'#de925e','#ee949f','#a03666'),'#fac7a9',1,theta);
   }
   bead(0,0,13+12*smooth(p),amber);
  });
 }
 box(259,479,482,54,24,'#061b2beb');
 txt(ok?(d?'استطالة أكبر في الجانب المظلم':'نمو متساوٍ على الجانبين'):'غياب الانحناء في المقارنة',500,507,ivory,459);
}

function acini(o,x,y,z,p,push){
 const {local,ellipse,bead,rad,flow,rail,line,glow}=o;
 const k=push?.5-.5*cos(4*PI*p):0;
 local(x,y,0,z,()=>{
  const route=[0,0,55,67,-88,169,43,191];
  rail(route,'#c48c83',34);rail(route,'#9d6266',22);
  for(let j=-1;j<=1;j++){
   let x=j*116,y=j?0:-107;
   let tube=[x,y,x,y+73,0,-16,0,26];
   rail(tube,'#a06075',19);
   if(push)flow(tube,p*2.34,5,bone,6);
   const r=67-k*16;
   ellipse(x,y,r,r,rad(x-8,y-19,r*1.4,'#f1e0bd','#d8b9a3','#844560'),'#ffc1aa',3);
   for(let n=0;n<17;n++){
    let a=tau*n/17,X=x+r*cos(a),Y=y+r*sin(a);
    ellipse(X,Y,21,14,rad(X-4,Y-4,31,'#ffd0c6','#eb928e','#a74261'),'#702747',1.6,a);
    bead(X+5*cos(a),Y+5*sin(a),5,grape);
    if(!push){
     let v=(p*1.9+n/17)%1;bead(X-45*v*cos(a),Y-45*v*sin(a),4+2*v,bone);
    }
   }
   const q=(push?37-19*k:7+32*p);
   ellipse(x,y,q,q,rad(x-8,y-12,46,'#fffbed','#f5dec7','#c88872'));
   if(push)ellipse(x,y,r+21,r+21,null,rose,4+k*4);
  }
  if(push)flow(route,p*2,6,bone,8);
 });
}
function involution(o,p){
 const {local,path,lin,rad,ellipse,ribbon,glow}=o;
 const phase=p*3%1,k=pow(.5+.5*cos(tau*(phase-.48)),2)*(.4+.6*p);
 local(683,244,0,.94,()=>{
  for(let d of [-1,1])local(0,0,0,d,()=>{
   ribbon('M71 -89 C103 -128 236 -148 195 -28','#dc8278',13);
   ellipse(166,-25,39,26,rad(155,-34,58,'#ffdca2','#d97657','#873746'),'#ffc395',2,.17);
   for(let j=0;j<8;j++)ellipse(142+j*7,-22-8*sin(j*2),5,7,'#f5c38b');
  },1);
  path('M-83 228Q-41 149 -83 41H83Q38 155 79 229L36 231Q5 138 40 67H-40Q-6 153 -40 230Z',lin(-88,40,88,40,'#9b3b4d','#ff9f9f','#8b2841'),'#ffa5a6',2);
  local(0,k*13,0,1-.17*k,()=>{
   path('M-42 141C-44 59 -149 -24 -109 -101Q-84 -148 0 -137Q76 -148 109 -101C147 -31 41 66 42 141Q30 154 13 139L0 96L-14 142Q-33 154 -42 141Z',rad(-40,-56,193,...blood),'#ffb69c',3);
   path('M-19 143Q-7 89 -74 -40Q-95 -101 0 -103Q95 -101 74 -40Q7 89 19 143',lin(-85,0,88,0,'#bc6462','#431c36','#ca6d67'),'#ffae8f',6);
   for(let n=0;n<6;n++)path('M-103 '+(-94+14*n)+' Q0 '+(-174+18*n)+' 101 '+(-93+14*n),null,'#ffdebd59',2.5);
   for(let side of [-1,1])for(let j=0;j<7;j++)glow(side*(91-j*7),-86+j*31,11+15*k,gold);
  },1-.05*k);
 });
 o.call('عضلات الرحم',822,42,734,141,rose);
}
function renal(o,p,mineral){
 const {box,lin,ellipse,line,bead,txt,call,rad}=o;
 box(532,80,128,367,50,lin(525,0,668,0,'#d07d66','#ffc38d','#c0645d'),'#ffa18a',3);
 box(568,86,56,353,28,lin(563,0,628,0,'#744440','#de9969','#7b3f46'));
 for(let h=0;h<2;h++)for(let j=0;j<10;j++){
  const X=552+h*88,Y=119+32*j;
  ellipse(X,Y,16,17,rad(X-6,Y-6,26,'#ffdbac','#de8069','#a44664'),'#ffb69a');
  bead(X,Y,6,grape);
 }
 bloodRoute(o,[820,99,752,223,857,338,789,456],p*1.7,0,grape,55);
 for(let j=0;j<29;j++){
  const x=583+22*rnd(j),Y=131+247*rnd(j+12),u=(p*1.35+rnd(j+51))%1;
  const out=mineral&&j%2===1,phase=out?1-u:u;
  o.fade(min(u,1-u)*14,()=>bead(mix(x,803,phase),Y+10*sin(6*u+j),7,mineral?out?grape:amber:water));
 }
 txt('النبيب الكلوي',584,51,gold);txt('الدم',813,52,rose);txt(mineral?'دخول الصوديوم إلى الدم وخروج البوتاسيوم منه':'عودة الماء من النبيب إلى الدم',684,504,mineral?gold:blue,530,23);
}
function gh(o,p,i){
 const {local,segment,bead,line,txt,ellipse,rad,box,lin,glow}=o;
 if(i===4){
  const k=smooth(p);
  local(694,386,.06,1+ k*.13,()=>{
   for(let j=0;j<8;j++)bead((j%4-1.5)*37,Math.floor(j/4)*39,18+4*k,bone);
   for(let j=0;j<5;j++){
    let X=(j-2)*44,Y=-[57,94,106,91,79][j];
    if(!j)X-=37;
    segment((j-2)*26,-14,X,Y,20+k*8);
    for(let m=0;m<(j?3:2);m++){
     let x=X+(!j?-23:(j-2)*8),y=Y-57+10*m;
     segment(X,Y,x,y,15+7*k);X=x;Y=y;
    }
   }
  });
  txt('زيادة حجم الأطراف في البالغ',666,511,ivory,456);return;
 }
 for(let j=0;j<2;j++){
  let k=.6+smooth(p)*(j===0?.24:i===2?.06:.53),X=546+202*j;
  local(X,461,0,k,()=>{
   ellipse(0,-329,35,42,rad(-10,-339,63,...bone));
   segment(0,-295,0,-154,28);line(-48,-267,48,-267,bone[1],15);
   for(let d of [-1,1]){
    segment(d*48,-264,d*65,-196,14);segment(d*65,-192,d*75,-134,11);
    segment(d*26,-135,d*28,-69,19);segment(d*27,-66,d*31,-2,15);
    line(0,-152,d*28,-135,bone[1],24);
   }
   for(let j=0;j<9;j++)ellipse(0,-264+j*9,56-j,19,null,'#efcca4',4);
  });
  line(X-68,467,X+63,467,ivory,2);line(X-62,461-k*371,X+68,461-k*371,j?gold:mint,2);
  txt(j?i===2?'نقص الإفراز':'زيادة الإفراز':'نمو معتاد',X,509,j?gold:mint,189);
 }
}
function pituitaryFilm(o,{p,i,a,s}){
 const {call,txt,glow}=o;
 const back=s.lesson==='2-4',h=a.hormone;
 if((!back&&i<2)||(back&&i===0)){
  pituitary(o,494,361,1.27,p,back||i===1);
  call('تحت المهاد',254,56,465,82,rose);
  call('القمع',759,176,522,203,gold);call('الفص الخلفي',820,342,587,377,blue);
  call('الفص الأوسط',667,515,477,403,violet);call('الأمامي',161,387,363,409,gold);
  if(back)bloodRoute(o,[551,441,577,485,415,540,206,510],p*1.6,6,water);
  return;
 }
 pituitary(o,214,270,.81,p,back);
 const X=back?246:148;
 bloodRoute(o,[X,315,287,453,361,367,457,283],p*1.6,8,back?water:grape);
 txt(back?'الفص الخلفي':'الفص الأمامي',203,416,back?blue:gold);
 txt(({prolactin:'برولاكتين',oxytocin:'أوكسيتوسين'})[h]||h,270,476,violet,324,32);
 if(h==='GH')gh(o,p,i);
 if(h==='TSH'){
  thyroid(o,712,268,1.22,p);call('الدرقية',901,88,805,176,gold);
  o.flow([599,274,531,388,623,475,822,486],p*1.3,9,amber,9);
 }
 if(h==='ACTH'){
  adrenal(o,712,265,1,false,p);call('القشرة الكظرية',804,50,648,127,gold);
  o.flow([658,129,567,173,518,281,586,402],p*1.4,9,amber,7);
 }
 if(h==='FSH'||h==='LH'){
  ovary(o,718,279,1.26,p,h==='LH');call(h==='FSH'?'نمو حويصلة':'الجسم الأصفر',743,80,804,246,gold);
 }
 if(h==='prolactin'||h==='oxytocin'&&i>3){
  acini(o,699,256,1,p,h==='oxytocin');
  txt(h==='prolactin'?'تكوّن اللبن داخل الحويصلات':'دفع اللبن عبر القناة',703,500,h==='prolactin'?gold:blue,475);
 }
 if(h==='oxytocin'&&i<=3)involution(o,p);
 if(h==='ADH')renal(o,p,false);
}

function pulse(o,x,y,z,t){
 const {local,ribbon,rad,path,texture,glow}=o;
 const f=t%1,k=pow(.5+.5*cos(tau*f),5)+.36*pow(.5+.5*cos(tau*(f-.32)),7);
 local(x,y,.08,z*(1-.12*k),()=>{
  ribbon('M-36 -39Q-26 -155 31 -139Q84 -125 76 -60','#a23542',39);
  for(let j=0;j<3;j++)ribbon('M'+(7+j*15)+' -128l'+(-12+j*11)+' -46','#b84645',12);
  ribbon('M-76 -114L-63 -12','#507dab',31);
  const q=path('M-8 -62C35 -103 108 -71 102 9 C97 78 98 131 69 139Q8 122 -58 80C-154 21 -99 -108 -8 -62Z',rad(-25,-14,175,'#fa8973','#cd4c4a','#992630','#3e122d'),'#e68979',2);
  texture(q,-110,-81,226,231,440);
  ribbon('M-6 -43Q45 16 61 115','#e99e63',9,'#75322f');
  ribbon('M16 -39Q14 -98 87 -110','#598ec5',29);
  for(let j=0;j<6;j++)path('M'+(j*6+16)+' '+(8+15*j)+'q-20 9 -39 -6t-27 7',null,'#ff9575',2);
  glow(0,16,54+48*k,rose);
 });
}
function thyroidFilm(o,{i,p,a}){
 const {txt,call,glow,line,ellipse,rad,bead,flow,box,lin}=o;
 const high=a.level==='high',low=a.level==='low',rise=high||a.iodine===false;
 if(i===8){
  for(let j=0;j<2;j++){
   const X=264+467*j;
   thyroid(o,X,211,1.12,p,1+.28*smooth(p));
   bloodRoute(o,[X-65,316,X-128,436,X+58,450,X+148,399],p*1.42,j?14:2);
   txt(j?'جحوظي • إفراز زائد':'بسيط • إفراز منخفض',X,503,j?rose:gold,409);
  }
  return;
 }
 thyroid(o,246,247,1.2,p,1+(rise?.41:0)*smooth(p));
 bloodRoute(o,i===4?[323,344,434,337,404,252,486,251]:[323,344,422,511,603,462,693,380],p*(high?2.4:low?.86:1.5),high?16:low?2:7);
 if(!i||i===1){
  call('فص',101,69,162,165,rose);
  call('برزخ',409,74,249,258,mint);
 }
 txt(low?'انخفاض الثيروكسين':high?'زيادة الثيروكسين':'الثيروكسين',277,512,violet,477);
 if(a.iodine===false){
  for(let j=0;j<14;j++){
   const v=(p*.9+j/14)%1;
   if(j<12*(1-p)+1)bead(733+115*sin(15*j),119+143*v,14,water);
  }
  call('ينقص اليود',768,56,698,156,blue);
  txt('يزداد حجم الغدة',748,319,gold,351);
 }else if(i===4){
  gh(o,p,2);
 }else if(i===1){
  for(let j=0;j<7;j++){
   const x=560+j*55;
   box(x,123,53,159,25,lin(x,0,x+53,0,'#9e4651','#ffc09d','#a64859'));
   ellipse(x+25,237,16,31,rad(x+26,218,48,...grape));
   for(let k=0;k<8;k++)line(x+4+k*6,135,x+5+k*6,103+4*sin(9*k+6*p),gold,3);
   for(let k=0;k<2;k++)bead(x+31,61+290*((p+j/7+k*.5)%1),7,amber);
  }
  txt('امتصاص السكريات الأحادية',737,46,gold,456);call('خلايا القناة الهضمية',830,413,859,194,ivory,286,22);
 }else{
  pulse(o,726,232,.92,p*(high?9:low?3:5));
  txt(low?'بطء النبض':high?'تسارع النبض':'نشاط الأيض',746,503,rose,389,30);
  if(high||low)call(high?'أكسدة أسرع':'أيض أبطأ',858,52,795,190,gold);
 }
}
function calcium(o,{a,i,p}){
 const {local,segment,bead,glow,line,txt,call,rad,ellipse,texture,box,lin}=o;
 const raised=a.level==='high',low=a.level==='low',k=smooth(p);
 thyroid(o,204,232,1.12,p,1,!raised);
 call(raised?'الدرقية':'جارات الدرقية',224,46,raised?116:134,raised?209:188,gold);
 txt(raised?'كالسيتونين':low?'باراثورمون':'الاتزان',197,501,violet,329);
 bloodRoute(o,[357,135,464,72,681,149,923,94],p*1.44,5);
 let count=raised?17-12*k:low?4+12*k:10;
 for(let j=0;j<count;j++)bead(373+526*((p*.53+j/18)%1),105+11*sin(5*j+p*tau),6,water);
 call('كالسيوم الدم',624,46,590,112,blue);
 segment(445,397,875,397,106);
 const q=box(471,362,375,69,27,lin(463,363,492,421,'#e6ac69','#8c5a47','#713425'),'#f6d6a3',3);
 texture(q,465,367,387,72,270,'#dbc679b9',5);
 for(let n=0;n<57;n++){
  const x=495+312*rnd(n),y=371+50*rnd(n+26);
  if(!low||n>k*22)bead(x,y,5,water);
  else ellipse(x,y,5+4*k,3+3*k,'#693327');
 }
 for(let j=0;j<10;j++){
  const x=526+29*j,v=(p*1.25+.1*j)%1;
  if(raised)o.fade(1-v*.85,()=>bead(x,341-83*v,8,water));
  if(low)o.fade(min(v,1-v)*13,()=>bead(x,354-239*v,8,water));
 }
 if(raised){line(496,248,840,248,'#ffd890',8);txt('منع السحب من العظم',679,210,gold,432)}
 if(low)txt('انتقال الكالسيوم إلى الدم',658,256,blue,383);
 if(!raised&&!low)txt('اتزان الكالسيوم',677,231,mint);
 txt(i===4?'زيادة السحب تضعف العظم':'مخزون الكالسيوم في العظم',656,507,ivory,564);
}
function liver(o,x,y,z){
 const {local,path,texture,rad,ribbon}=o;
 local(x,y,-.14,z,()=>{
  const q=path('M-197 -20Q-168 -92 -33 -97Q75 -85 184 -54C211 -12 115 29 41 21Q-16 23 -65 45C-134 115 -236 118 -197 -20Z',rad(-66,-54,256,'#ce7961','#9a4235','#773446','#371328'),'#e09982',3);
  texture(q,-197,-92,398,187,470,'#ef9c7d46');
  path('M7 -92Q-31 -24 -21 40',null,'#431726',6);
  ribbon('M-109 48Q-57 0 45 18','#7f2836',10);
 });
}
function adrenalFilm(o,{i,a,p}){
 const {call,txt,bead,box,lin,ellipse,rad,line,flow}=o;
 const m=a.layer==='medulla';
 adrenal(o,230,238,1.04,m,p);
 call(m?'النخاع الداخلي':'القشرة',163,40,m?190:169,m?120:92,m?rose:gold);
 const dest=i===2?525:674;
 bloodRoute(o,[m?192:176,m?120:89,501,121,300,361,dest,307],p*(a.stress?2.34:1.26),a.stress?9:4);
 if(i===2)renal(o,p,true);
 else if(i===3){
  ovary(o,683,199,1,p,false);
  txt('إفرازات جنسية من القشرة والمناسل',698,452,ivory,536);
  bloodRoute(o,[657,222,594,352,787,421,863,328],p,5);
 }else if(i===4||i===5){
  pulse(o,728,232,.84,p*(i===5?8:4)-.5);
  if(i===5){
   liver(o,493,416,.53);
   for(let j=0;j<23;j++){
    let x=450+75*rnd(j),y=415+51*rnd(j+40),v=(p*1.2+j/23)%1;
    o.fade(min(v,1-v)*8,()=>bead(mix(x,885,v),mix(y,360,v),6,amber));
   }
  }
  txt(i===4?'قبل الطوارئ':'تسارع النبض وزيادة سكر الدم',702,518,i===4?ivory:gold,555);
 }else if(i>5){
  const amount=sin(PI*4*p)**2;
  for(let j=0;j<4;j++){
   let X=506+75*amount,Y=165+52*j,w=411-150*amount;
   box(X,Y,w,51,18,lin(0,Y,0,Y+54,...blood),'#ffa583');
   for(let n=1;n<=18;n++)line(X+n*w/19,Y+2,X+n*w/19,Y+47,'#ffcfab70',8);
  }
  for(let j=0;j<20;j++){
   const v=(p*1.42+j/20)%1;
   o.fade(min(v,1-v)*11,()=>bead(465+v*317,323+69*sin(j*7)-84*v,6,j%2?water:amber));
  }
  txt('الأكسجين والجلوكوز وانقباض العضلات',715,455,mint,542);
 }else{
  liver(o,724,231,1.1);
  for(let j=0;j<32;j++){
   let v=(p+j/32)%1;
   o.fade(min(v,1-v)*9,()=>bead(728+165*sin(17*j),190+232*v,8,amber));
  }
  txt('أيض الكربوهيدرات',714,485,gold);
 }
}

function glucose(o,{i,p,a}){
 const {txt,call,bead,rad,ellipse,texture,line,box,lin,glow}=o;
 if(i<2){
  pancreas(o,254,232,1.2);
  ellipse(274,237,22,19,'#ffaf96',ivory,2);
  for(let d of [-1,1])line(291,237+d*15,608,242+d*156,'#fce5c19d',2);
  const island=ellipse(704,233,187,176,rad(660,194,239,'#f8d19e','#ae5c54','#773555'),'#ffc49f',4);
  texture(island,547,79,341,308,400);
  for(let m=0;m<4;m++)for(let j=0;j<3+m*5;j++){
   const f=j*tau/(3+m*5),X=704+(21+40*m)*cos(f),Y=233+(22+38*m)*sin(f),alpha=m===3&&j%2===0;
   const active=alpha?i===0:i===1;
   bead(X,Y,23,alpha?amber:water);bead(X,Y,8,grape);
   if(active){
    let v=(p*1.53+j/13)%1;
    o.fade(min(v,1-v)*8,()=>bead(mix(X,720,Math.min(1,v*.6)),mix(Y,453,v),6,alpha?amber:water));
   }
  }
  bloodRoute(o,[499,435,630,480,844,442,934,456],p*1.49,9,i?water:amber,25);
  call('جزيرة داخل البنكرياس',201,95,274,239,ivory);
  txt(i?'بيتا  •  إنسولين':'ألفا  •  جلوكاجون',676,510,i?blue:gold,459);
  return;
 }
 const blocked=a.insulin===false,breakdown=a.mode==='low';
 bloodStream(o,140,p,1.4);
 if(i===7){
  const tube=[631,121,717,281,513,326,659,487];
  o.rail(tube,'#eb9772',91);o.rail(tube,'#8f4344',57);
  for(let j=0;j<40;j++){
   const u=(j/40+p*1.19)%1,[x,y]=o.track(tube,u);
   o.fade(min(u,1-u)*12,()=>bead(x+33*rnd(j)-16,y,7,j%4?water:amber));
  }
  for(let j=0;j<23;j++){
   let v=((j/23+p*1.4)%1);bead(144+470*v,133+22*sin(j*3+p*8),7,amber);
  }
  call('جلوكوز',320,262,373,143,gold);call('ماء',816,338,623,374,blue);
  txt('فقد ماء وجلوكوز في البول',269,430,ivory,453);
 }else{
  liver(o,505,375,1.34);
  for(let j=0;j<30;j++){
   const c=j%8,h=Math.floor(j/8),X=365+32*c+7*sin(h),Y=300+h*26;
   const v=smooth(p,.02+j*.01,.58+.011*j);
   const k=blocked?0:breakdown?1-v:v;
   const x=mix(135+724*((p*.57+j/30)%1),X,k);
   const y=mix(142+13*sin(j*3+p*7),Y,k);
   if(k>.96&&c>0)line(X-32,Y,X,Y,'#ffeabb',3);
   bead(x,y,9,amber);
  }
  if(!blocked)call('جليكوجين',160,348,402,335,gold);
  call('الكبد',775,438,574,370,rose);
  if(i===3){
   for(let j=0;j<9;j++)bead(712+j*21,165+163*((p+j/9)%1),8,water);
   txt('فركتوز',808,245,blue,153);
  }
 }
 txt(blocked?'بقاء الجلوكوز مرتفعًا في الدم':breakdown?'جلوكاجون  •  تحلّل المخزون الكبدي':'إنسولين  •  انتقال الجلوكوز وتخزينه',475,44,mint,751);
 if(i!==7)call('جلوكوز في الدم',839,72,847,141,gold,252);
}
function gonadal(o,{p,i}){
 const {ellipse,texture,rad,lin,bead,glow,local,txt,call,line,box,ribbon,flow}=o;
 if(i<2){
  for(let k=0;k<3;k++){
   let X=k===2?465:206,Y=[151,406,247][k];
   const q=ellipse(X,Y,116,109,rad(X,Y,129,'#612b55','#da7382','#ffbe90'),'#ffc897',6);
   texture(q,X-110,Y-117,231,225,140);
   for(let j=0;j<17;j++){
    const a=tau*j/17;
    bead(X+93*cos(a),Y+81*sin(a),14,grape);
    bead(X+63*cos(a),Y+53*sin(a),10,water);
   }
  }
  for(let j=0;j<15;j++){
   const X=268+61*rnd(j),Y=237+j*5;
   bead(X,Y,12,amber);
   const u=(j/15+p*1.7)%1;
   o.fade(min(u,1-u)*7,()=>bead(mix(X,368,u),mix(Y,325,u),5,grape));
  }
  bloodRoute(o,[317,284,531,466,710,452,889,308],p*1.62,8);
  call('خلايا بينية',546,58,315,269,gold);
  txt('هرمونات ذكرية في الدم',739,492,violet,465);
 }else if(i<4){
  ovary(o,318,214,1.48,p,false);
  bloodRoute(o,[418,270,513,358,790,298,929,404],p*1.35,8);
  call('حويصلة جراف',643,89,425,238,gold);
  txt('الإستروجين',736,478,violet,399,34);
 }else if(i<6){
  ovary(o,213,183,1.01,p,true);
  bloodRoute(o,[283,232,291,444,445,419,563,366],p*1.51,7);
  call('الجسم الأصفر',241,44,277,176,gold);
  const h=70+115*smooth(p);
  const q=box(518,380-h,403,h+48,22,lin(0,356-h,0,422,'#fcbea7','#dc6d6a','#91314e'),'#efb0a0',3);
  texture(q,523,371-h,401,h+51,420);
  for(let j=0;j<8;j++){
   let X=556+46*j;
   ribbon('M'+X+' 396 q-38 -41 1 -56 Q'+(X+26)+' '+(365-h*.67)+' '+X+' '+(404-h),j%2?'#bd3548':'#4866a7',7);
  }
  box(495,399,442,44,13,lin(0,399,0,444,...blood));
  call('بطانة الرحم',697,116,680,388-h,rose);
  txt('بروجستيرون  •  تهيئة بطانة الرحم',483,496,violet,716);
 }else{
  const k=smooth(p);
  local(507,229,0,1.49,()=>pelvis(o,k));
  call('الارتفاق العاني',243,466,505,372,mint);
  // Detail in transverse section. The cartilaginous junction stays intact.
  const q=o.dot(831,379,109,rad(804,357,143,'#24404b','#0c273b'),mint,2);
  o.crop(q,()=>{
   box(818-k*14,265,26+28*k,228,5,lin(796,0,869,0,...water));
   for(let d of [-1,1]){
    ellipse(831+d*(102+14*k),379,90,142,rad(818+d*55,323,131,...bone),'#ffce99',2);
    for(let j=0;j<9;j++)line(821-12*k,314+j*17,841+12*k,311+j*17,'#ebdcb471',2);
   }
  });
  txt('ريلاكسين  •  ارتخاء الاتصال',518,520,mint,487);
 }
}

function digestive(o,{p,i,a,intro=false}){
 const {local,path,lin,rad,bead,glow,ribbon,flow,rail,texture,call,txt,box,ellipse}=o;
 const gastrin=a.hormone==='gastrin',bile=a.hormone==='CCK'&&i>=4;
 const phase=(p+.12*i)%1;
 const stimulation=intro?(i===0?smooth(p,.22,.37):i===1?smooth(p,.12,.3):1):1;
 const secretion=intro?(i===0?1:i===1?smooth(p,.68,.85):smooth(p,.33,.51)):1;
 if(gastrin){
  const base=box(119,109,755,244,39,lin(0,108,0,353,'#f49b7f','#aa4958','#582a49'),'#f4b2ac',4);
  texture(base,102,115,755,250,490);
  for(let j=0;j<9;j++){
   let x=181+j*78;
   ribbon('M'+x+' 117q-12 52 4 86t-9 81','#762a41',25,'#f5a796');
   for(let h=0;h<6;h++){
    let y=146+h*30;
    for(let d of [-1,1])bead(x+d*27+6*sin(h*4),y,11,j===1&&h>3?grape:blood);
   }
   if(j>4)flow([x,272,x+20,249,x-15,138,x,62],phase*2,4,amber,6);
  }
  bloodRoute(o,[260,303,239,499,697,489,694,296],p*1.58,7);
  call('رسالة في الدم',494,501,469,439,violet);call('خلايا صماء',182,415,231,291,rose);
  call('عصارة معدية',771,50,737,148,gold);return;
 }
 const gut1=[425,214,340,175,275,231,293,350];
 const gut2=[293,350,318,454,404,417,474,455];
 for(const pt of [gut1,gut2])rail(pt,'#cc775b',68);
 for(const pt of [gut1,gut2])rail(pt,'#893748',35);
 for(let j=0;j<16;j++){
  const u=(p*1.44+j/16)%1;
  const [x,y]=o.track(u<.5?gut1:gut2,(u*2)%1);
  o.fade(min(u,1-u)*10,()=>bead(x,y,7+3*sin(j),bone));
 }
 for(let n=0;n<31;n++){
  const u=n/30,[x,y]=o.track(n<16?gut1:gut2,u*2%1);
  ellipse(x,y,29,6,null,'#ffac8048',1.3,-u*2.1);
 }
 local(532,130,.09,1,()=>{
  ribbon('M16 -101L7 -37','#ea9680',42);
  const q=path('M-119 80Q-126 37 -66 46Q-11 59 -22 -47Q0 -71 19 -56C51 -102 130 -63 128 -6Q131 126 -24 100Q-68 74 -97 100Z',rad(70,-38,165,'#ffcca4','#e37c69','#ac4857','#632140'),'#f9af94',3);
  texture(q,-129,-71,260,195,180);
  o.crop(q,()=>{for(let j=0;j<7;j++)path('M-102 '+(49+7*j)+'Q'+(34+12*j)+' '+(33+16*j)+' '+(39+11*j)+' -52',null,'#ffd0b056',3)});
  flow([39,-14,73,49,3,90,-112,83],p*1.5,7,bone,5);
 });
 pancreas(o,533,300,1.08);
 if(intro){
  o.path('M181 67Q109 231 231 252M277 267Q313 299 469 309',null,'#9ac8ca',5);

  const cut=i?smooth(1):smooth(p,.08,.24);
  o.fade(1-cut,()=>o.ribbon('M231 252 L278 267','#9ac8ca',6));
  o.fade(cut,()=>{o.line(232,240,271,277,rose,4);o.line(227,265,267,237,rose,4);glow(248,259,25,gold)});

  call('انقطاع الاتصال العصبي',175,46,203,124,blue,319,24);
 }
 if(bile){
  const k=smooth(p,.18,.8);
  local(216,156,-.28,1-.36*k,()=>{
   const q=path('M-11 89 C-68 33 -54 -107 12 -84Q91 -71 11 90Z',rad(-9,-42,137,'#eff995','#8aaf36','#3f742b','#213f26'),'#d7e989',3);
   texture(q,-40,-89,94,157,140);
  },1-.11*k);
  const bilepath=[236,225,240,275,232,302,290,327];
  rail(bilepath,'#5c922e',16);flow(bilepath,1.12*p,5,jade,7);
  bloodRoute(o,[322,389,74,459,47,305,182,173],1.17*p,7);
  call('حويصلة صفراوية',187,38,199,112,mint);
  txt('صفراء في القناة',156,511,mint,262,23);
 }
 if(!bile||i===7){
  const route=[380,420,608,547,842,410,665,305];
  bloodRoute(o,route,1.46*p,0);
  o.fade(stimulation,()=>{
   flow(route,1.46*p,8,grape,8);
   if(intro&&i===1)glow(...o.track(route,smooth(p,.09,.75)),50,violet);
  });
  call(a.hormone==='CCK'?'كوليسيستوكينين':'سكرتين',804,483,686,433,violet,270);
 }
 if(!bile||i===7){
  rail([657,264,535,301,448,314,294,354],'#d89337',11);
  o.fade(secretion,()=>{
   flow([657,264,535,301,448,314,294,354],p*1.36,9,amber,6);
   if(intro&&i===2)glow(...o.track([657,264,535,301,448,314,294,354],smooth(p,.36,.91)),50,gold);
  });
 }
 call('المعدة',739,66,607,131,rose);
 call('البنكرياس',841,229,678,275,gold);
 call('الاثنا عشر',405,508,344,401,ivory);
}
const endocrine=[glandPaths,auxin,pituitaryFilm,pituitaryFilm,thyroidFilm,calcium,adrenalFilm,glucose,gonadal,digestive];

import hive from "./hive.js";
import freshwater from "./freshwater.js";
import art1 from "./art1.js";
import art2 from "./art2.js";
import algae from "./algae.js";
import fern from "./fern.js";
import flower from "./bloom.js";
import fruit from "./fruits.js";
import insect from "./anopheles.js";
export default A=>{
const {cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,chrom,meiosis,TAU,R,S,e,mix,ar,white,mint,aqua,gold,pink,deep}=A,{sin,cos,PI,sqrt,abs}=Math
const {bee,carrot,bunny,plantcell,ovum,tobacco,hexegg}=hive(A,true)
const {hyd,hub,arm,worm,yeast}=freshwater(A,true)
const {rbc,cluster,sp,mero}=art1(A,true)
const {heart,spore,swimmer}=art2(A,true)
const {wall,unit}=algae(A,true)
const lime='#bcf28c', lilac='#dfa7ff', violet=['#ffebed','#cf86cb','#7b498f','#251e46']
function clip(d,fn){let g=A.g;g.save();g.clip(new Path2D(d));fn();g.restore()}
function veil(x,y,r,c){dot(x,y,r,rad(x,y,r,c+'33',c+'00'))}
function nucleus(x,y,r,kind=0){
 tr(x,y,0,r/60,()=>cache('nu4'+kind,130,130,()=>tr(65,65,0,1,()=>{
  bead(0,0,60,kind===1?['#acfafe','#55c6c5','#1d6686','#101c4b']:kind===2?['#ffd9a1','#f49c70','#a14264','#54214d']:violet)
  dot(0,0,54,null,'#f5fefd70',2);grains(0,0,52,52,589,55,1.65)
  for(let i=0;i<19;i++){let a=R(i)*TAU,r=R(i+100)*41;tr(r*cos(a),r*sin(a),a,.68,()=>path('M-17 -3 Q-10 11 -2 0 T15 0',null,'#250f4f5e',3))}
  bead(-15,6,15,['#fdd4da','#b44774','#422050'])
 }),-65,-65))
}
function sphere(x,y,r,kind=0,nuc=true){
 tr(x,y,0,r/120,()=>cache('cy4'+kind,260,260,()=>tr(130,130,0,1,()=>{
  const cols=[['#b9eadccc','#3ea299a6','#104c64ce','#336c75ee'],['#ffffca','#ffdb91','#d48770','#7d425f'],['#eaffdf','#a5d679','#4d9654','#164751']][kind];
  dot(0,0,120,rad(-36,-58,193,...cols),kind===1?'#ffe3ca':'#bcfff1',3)
  dot(0,0,115,null,'#e5fff6a1',2);dot(0,0,109,null,'#e5fff65d',1.6)
  for(let j=0;j<160;j++){let a=j*2.4,q=sqrt(R(700+j))*106;oval(cos(a)*q,sin(a)*q,2+R(j+20)*4,1+R(j)*2,j%2?'#ecffe544':'#211f562a','#f8fff646',1,a)}
  grains(0,0,116,116,1100,1,1)
  path('M-97 -48 Q-76 -101 -24 -105',null,'#ffffff70',6)
 }),-130,-130))
 if(nuc)nucleus(x,y,r*.36,kind===1?2:0)
}
function sperm(x,y,r,s,t){
 tr(x,y,r,s,()=>{
 let px=42,py=0
 for(let j=1;j<=44;j++){let a=j/44,X=42+a*213,Y=sin(10*a-4.7*t)*38*Math.pow(a,.84)+7*a*sin(15*a-5*t)
 line(px,py,X,Y,'#aaf2ef',6.4-5.3*a);line(px,py-1,X,Y-1,'#fffbdc',2-.99*a);px=X;py=Y}
 oval(29,0,24,5,lin(0,-6,0,6,'#fff3de','#eeb58d','#89485a'))
 for(let i=0;i<8;i++)oval(15+i*4,0,1.7,4.8,'#864862a2',null,0,.26)
 oval(0,0,24,15,rad(-9,-6,32,'#feffff','#9be0dc','#488bb3','#264566'),'#d8fff5',1.4)
 oval(2,0,14,10,rad(-3,-6,20,'#d7caff','#9771c9','#322652'))
 path('M-8 -14 Q-34 0 -8 14 Q-19 0 -8 -14','#e9ffff')
 })
}
function division(q,t,unitN=false){
 const pull=e(q,.21,.57),cleave=e(q,.48,.87),round=e(q,.82,.96),d=122*cleave+19*round,h=142-24*cleave
 let outline,b=115+116*cleave
 // Smooth cleavage furrow, followed by rounding of both daughter cells.
 const points=[];for(let j=0;j<140;j++){let a=TAU*j/140,x=cos(a),y=sin(a);points.push([x*b,y*h*(1-cleave+cleave*Math.pow(abs(x),.87)*2)])}
 outline='M'+points.join(' L')+' Z'
 fade(1-round,()=>{path(outline,rad(-27,-60,271,'#80dbbda6','#236c6fe0','#164a55'),'#b0f6dc',3);clip(outline,()=>{for(let j of [-1,1])grains(j*d,0,119,142,280,24,1.25)})})
 if(round)for(let j of [-1,1])fade(round,()=>sphere(j*d,0,111,0,false))
 fade(1-e(q,.07,.2),()=>oval(0,0,58,102,'#172d489c',aqua,2))
 for(let j of [-1,1]){
 let x=j*(pull*74+cleave*48+round*19)
 fade(e(q,.58,.8),()=>oval(x,0,66,86,'#14234699','#cff6f9a5',2))
 fade(e(q,.04,.2)*(1-e(q,.5,.605)),()=>{let u=j*(87+114*cleave);dot(u,0,5,gold);for(let i=-3;i<=3;i++)path('M'+u+' 0 Q'+u+' '+i*26+' '+x+' '+(i*20),null,'#dbf8bd88',1.7)})
 for(let a of [-1,1])for(let k of unitN?[1]:[-1,1]){
 let y=39*a+16*k
 if(!pull){if(j<0)chrom(0,y,0,a>0?15:13,k===1?aqua:gold)}
 else chrom(x,y,.27*j,a>0?15:13,k===1?aqua:gold,false)
 }
 }
}
function fuse(p,t){
 let reach=e(p,.025,.285),travel=e(p,.278,.492),f=e(p,.45,.555),one=e(p,.606,.766),two=e(p,.777,.953),x=-88+88*reach
 dot(x,0,161,'#d3987152','#ffefbfaa',3);dot(x,0,154,null,'#fff3ce85',3)
 fade(1-e(p,.6,.76),()=>sphere(x,0,143,1,false))
 fade(1-e(p,.272,.322),()=>sperm(355-220*reach,32*(1-reach)*sin(t*2),.085*sin(t*3),.87,t))
 fade(1-f,()=>{
   nucleus(x-48*(1-f),0,43,2)
   fade(e(p,.252,.313),()=>nucleus(mix(136,41,travel),0,15+23*travel,1))
 })
 fade(f*(1-one),()=>{nucleus(x,0,57);chrom(-13,-1,.2,21,gold,false);chrom(16,-1,-.2,21,aqua,false)})
 for(let i of [-1,1]){
   let X=i*71*one
   fade(one*(1-two),()=>sphere(X,0,93-19*one,1,false))
   for(let j of [-1,1]){
    fade(two,()=>sphere(X*(1-.105*two),j*64*two,72-8*two,1,false))
    if(j===1&&!two)continue
    let Y=j*64*two;fade(one,()=>{nucleus(X*(1-.105*two),Y,37-6*two);chrom(X*(1-.105*two)-10,Y,0,13,gold,false);chrom(X*(1-.105*two)+10,Y,0,13,aqua,false)})
   }
 }
}
function stem(t,s=.7,x=0,y=0){tr(x,y,.024*sin(t),s,()=>fern(A.g,t))}
function bloom(t,p,s=.7,x=0,y=0){tr(x,y,.02*sin(t),s,()=>flower(A.g,t,{open:.26+.74*e(p,.06,.67)}))}
function star(t){for(let j=0;j<5;j++)tr(0,0,j*TAU/5+.018*sin(t+2*j),1,arm);hub()}
function adiantum(t){
 function fan(x,y,a,s,n){
  tr(x,y,a+.054*sin(t*1.1+n),s,()=>cache('maiden'+n%3,151,126,()=>tr(75,109,0,1,()=>{
   let d='M0 0 C-22 -22 -49 -24 -63 -55 Q-63 -78 -43 -82 L-36 -70 L-38 -86 Q-26 -95 -10 -94 L-4 -79 L-5 -99 Q11 -106 26 -93 L23 -75 L31 -91 Q52 -84 53 -71 L47 -60 L57 -66 Q68 -60 64 -47 Q31 -24 0 0Z'
   path(d,lin(-55,-89,45,-17,'#e2ee7c',n%2?'#82c258':'#91c746','#478c3d','#266348'),'#afd575',1.35)
   clip(d,()=>{for(let j=-12;j<=12;j++){path('M0 0 Q'+j*1.7+' -35 '+j*7+' -102',null,j%2?'#143e3294':'#edf9969e',1.5)}
    grains(0,-55,74,53,500,n,.77)})
  }),-75,-109))
 }
 for(let j=-2;j<=2;j++){
  tr(0,132,.43*j+.027*sin(t*.74+j),1-.093*abs(j),()=>{
   path('M0 0 Q-28 -136 0 -262',null,'#142321',5);path('M1 0 Q-25 -136 1 -262',null,'#8f846a',1.2)
   for(let i=0;i<4;i++)for(let a of [-1,1]){
      let y=-58-i*51+6*a,x=-11+a*(54-i*9)
      path('M-10 '+y+' q'+(x+10)+' -13 '+(x+10)+' -31',null,'#242921',2.95)
      fan(x,y-31,a*1.16,.58-i*.038,i+j+3)
   }
   fan(0,-256,.12,.58,2+j)
  })
 }
}
return(v,p,t,i)=>{
 let k=v.k,q=e(p,.1,.88),z=sin(t*.8)*5,ans=p>=.53
 function center(x=0){line(x,-172,x,179,'#cffafa3b',2)}
 if(k==='atlas'||k==='finish'){
  for(let j=0;j<3;j++){
   const x=407-407*j;let a=e(p,.16*j,.25+.16*j)
   tr(x,-9,0,.87+.13*a,()=>{
    veil(0,0,244,[aqua,lime,pink][j])
    if(j===0){if(k==='finish')bee(0,z,1.1,t,'drone');else tr(0,0,0,.675,()=>division(e(p,.03,.65),t))}
    if(j===1){stem(t,.66,48,0);tr(-106,72,.12,.24,()=>heart())}
    if(j===2)bloom(t,p,.67)
   })
   label((k==='atlas'?['١   •   التكاثر اللاجنسي','٢   •   الجنسي وتعاقب الأجيال','٣   •   النباتات الزهرية']:['كيف تكوّن ذكر النحل؟','أين يتغيّر عدد المجموعات؟','ماذا ينتج الإخصاب المزدوج؟'])[j],x,189,[aqua,lime,pink][j],362,25)
   if(j<2)center(x-204)
  }
 }else if(k==='survival'){
  center();bunny(301,11,.88,t);label('الفرد',308,-176,gold);label('قد يعيش دون إنجاب',300,179,white)
  label('النوع عند توقّف التكاثر',-293,-176,aqua)
  for(let j=0;j<4;j++){let a=1-e(p,.08+j*.206,.23+j*.206);fade(a,()=>bunny(-433+254*(j%2),-46+136*Math.floor(j/2),.422,t+j))}
  fade(e(p,.82,.894),()=>txt('لا أفراد باقية',-302,-2,42,pink));label(p<.85?'يتناقص عدد الأفراد':'انقراض النوع',-289,179,pink)
 }else if(k==='offspring'){
  const a=e(p,.26,.66)
  tr(337,0,0,.79,()=>insect(A.g,t))
  tr(-322,0,0,1,()=>{fade(1-.6*a,()=>rbc(0,0,.75));cluster(e(p,.005,.51),t,e(p,.48,.63),.14*e(p,.59,.91),.92)})
  label('عائل ناقل  •  أنثى الأنوفيلس',322,188,white);label('بلازموديوم الملاريا  •  تكاثر داخل كريّة',-322,188,aqua,495)
 }else if(k==='branches'||k==='stimuli'){
  center();let b=k==='stimuli'
  label(b?'تنبيه بويضة':'تكاثر لاجنسي',314,-180,lime);label('إخصاب',-312,-180,gold)
  if(b){
   sphere(315,0,128,1,false);nucleus(315,0,76)
   for(let j of [-1,1])for(let l of [-1,1]){
    if(l===1&&q===0)continue
    chrom(315+26*j,25*l*e(p,.26,.66),j*.21,18+j*4,gold,false)
   }
   fade(e(p,.12,.26)*(1-e(p,.34,.56)),()=>dot(315,0,133+28*e(p,.16,.57),null,gold,3))
  }else tr(312,2,0,.878,()=>division(q,t))
  tr(-320,0,0,.76,()=>fuse(p*.604,t))
  label(b?p<.49?'مجموعة من الأم  •  ن':'مجموعتان من الأم  •  ٢ن':'لا اتحاد بين مشيجين',311,192,lime)
  label(p<.85?'نواة من كل مشيج':'لاقحة  •  ٢ن',-314,192,gold)
 }else if(k==='inherit'){
  tr(0,0,0,1.18,()=>division(p,t))
  label(p<.22?'اصطفاف الصبغيات المضاعفة':p<.57?'انفصال الكروماتيدات':p<.86?'تخصّر السيتوبلازم':'خليتان بنتان',0,-190,white)
  if(p<.6)label('الخلية الأم  •  ٢ن',0,194,gold);else for(let j of [-1,1])label('٢ن',154*j,194,gold)
  if(p>.3&&p<.6)call('خيوط المغزل',410,31,111+113*e(p,.48,.87),1,aqua)
 }else if(k==='same'){
  let h=e(p,.53,.82)
  for(let j=-2;j<=2;j++){const f=e(p,.015+.09*(j+2),.22+.09*(j+2)),x=231*j
   fade(.11+.89*f*(1-.83*h),()=>tr(x,128,.03*sin(t+j),.14+.52*f,()=>hyd(t+.4*j)))
  }
  fade(h,()=>{box(-640,-226,1280,469,0,lin(-620,0,640,0,'#ad543131','#ce52381c'));label('تغيّر لا يتحمّله النسل',0,-179,pink)})
  label(h<.3?'هيدرا  •  تشابه وراثي':'تقل فرصة البقاء',0,194,white)
 }else if(k==='six'){
  for(let j=0;j<6;j++){
   let x=406-406*(j%3),y=j<3?-126:91,c=j%2?lime:gold,u=e(p,.12*j,.24+.12*j)
   fade(.48+.52*u,()=>{
    tr(x,y,0,.87+.13*u,()=>{
     if(j===0)tr(0,0,0,.467,()=>division(u,t))
     if(j===1){yeast(-21,3,57,0,true);yeast(40,-31,4+32*u,0,true)}
     if(j===2)tr(0,4,-.32+.046*sin(t),.35,()=>star(t))
     if(j===3){for(let a=0;a<7;a++)spore(98*cos(2.4*a),36*sin(2.4*a)+7*sin(t+a),21)}
     if(j===4)bee(0,z,.7,t,'drone')
     if(j===5){plantcell(71,0,.58);arrow(11,1,-35,1,t*.39);carrot(-78,0,.38,t)}
    })
    label(['الانشطار','التبرعم','التجدد','الجراثيم','التوالد البكري','زراعة الأنسجة'][j],x,y+98,c)
   })
  }
 }else if(k==='sexual'||k==='union'){
   tr(-40,0,0,1.03,()=>fuse(p,t))
   if(p<.43){call('نواة البويضة  •  ن',-416,-95,-87-88*(1-e(p,.025,.285)),0,gold);if(p<.27)label('مشيج ذكري  •  ن',345,-112,aqua);else label('نواة ذكرية  •  ن',315,-110,aqua)}
   if(p>.49)label(p<.705?'اللاقحة  •  ٢ن':p<.868?'خليتان  •  ٢ن لكل نواة':'أربع خلايا  •  ٢ن لكل نواة',-36,-190,gold)
   label(p<.285?'اقتراب المشيجين':p<.56?'اتحاد النواتين':p<.68?'استعادة العدد الثنائي':'انقسامات ميتوزية',-39,197,aqua)
 }else if(k==='variation'){
  for(let j of [-1,1]){
   let x=286*j;tr(x,-99,0,.39,()=>{flower(A.g,t+j,{open:1});if(j===1){A.g.globalCompositeOperation='source-atop';oval(0,-57,172,88,'#ffc65c58')}})
   for(let l of [-1,1])chrom(x+131*j, -105+l*19,-.19,18,j===1?(l===1?lime:aqua):(l===1?gold:pink))
   for(let a=-1;a<=1;a++)arrow(x,-12,a*321,47,t*.24+.1*a,j===1?aqua:gold)
  }
  label('أبوان',0,-116,white)
  for(let j=-1;j<=1;j++){
   let u=e(p,.1+(j+1)*.14,.54+(j+1)*.14)
   fade(.1+.9*u,()=>{sphere(j*321,121,64,0,false);nucleus(j*321,121,44);chrom(j*321-16,121,0,19,j<0?pink:gold,false);chrom(j*321+16,121,0,19,j===0?lime:aqua,false)})
  }
  label('تراكيب مختلفة في النسل',0,213,aqua)
 }else if(k==='cost'){
  center()
  for(let j of [-1,1]){
   let x=304*j
   label(j===1?'أربعة أفراد  •  لاجنسي':'أنثيان وذكران  •  جنسي',x,-181,gold)
   for(let a=0;a<4;a++){
    let X=x+(a-1.5)*137;let u=e(p,.1+a*.085,.44+a*.085)
    if(j>0)tr(X,1,0,.364,()=>hyd(t+a));else{bunny(X,-39,.361,t+a);txt(a<2?'أنثى':'ذكر',X,30,22,a<2?white:aqua)}
    if(j>0||a<2)fade(u,()=>{
     arrow(X,49,X,79,t*.5)
     if(j<0)bunny(X,118,.18,t+2*a);else tr(X,143,0,.15,()=>hyd(t+a))
    })
   }
   label(j===1?'أربعة تُنتج نسلًا':'أنثيان تلدان',x,191,aqua)
  }
 }else if(k==='reduction4'){
  tr(0,0,0,1,()=>meiosis(p));label(p<.48?'الانقسام الميوزي الأول':'الانقسام الميوزي الثاني',0,-193,aqua)
  if(p>.84)for(let j of [-1,1])for(let l of [-1,1])label('ن',314*j,84*l,gold)
 }else if(k==='conjugate'){
   let a=e(p,.28,.85)
   for(let j of [-1,1])tr(-32*j,106*j-22*j*a,.04*j*(1-a),.94,()=>{
    for(let l=-2;l<=2;l++)tr(188*l,0,0,1,()=>{wall();unit(t,l+4+j)})
   })
   fade(a,()=>box(-640,-160,1280,311,0,lin(-500,0,500,0,'#ef99421f','#79482457')))
   label('خيطان من الإسبيروجيرا',0,-185,lime)
   label(p<.5?'ظروف ملائمة  •  نمو ميتوزي':'تغيّر الظروف  •  قد يبدأ الاقتران',0,193,gold,531)
 }else if(k==='sperm'){
   for(let j=0;j<12;j++){
    let x=680-(R(j)*1550+t*(44+23*R(j+328)))%1580,y=-208+402*R(j+100)
    fade(.14+.24*R(j+8),()=>sperm(x,y+sin(t+j)*11,.08*sin(t*.45+j),.34+.33*R(19+j),t+j))
   }
   let x=-218-148*q,y=8*sin(t)
   sperm(x,y,0,2.73,t)
   call('رأس يحمل نواة  •  ن',x-56,-132,x-4,y,lilac)
   call('ذيل متموّج',364,-164,x+2.73*(42+213*.75),y+2.73*(sin(7.5-4.7*t)*38*Math.pow(.75,.84)+5.25*sin(11.25-5*t)),mint)
   arrow(-174,147,-447,147,t*.4,white);label('اتجاه الحركة',21,147,gold)
 }else if(k==='spermcount'){
   tr(294,-12,0,.816,()=>meiosis(e(p,0,.48)))
   arrow(49,0,-61,0,t*.49)
   for(let j=0;j<4;j++){
    let a=e(p,.354+.044*j,.592+.044*j)
    let x=-244-a*170,y=-132+78*j+5*sin(t+j)
    fade(e(p,.316,.47),()=>{fade(1-a,()=>sphere(x,y,34));fade(a,()=>sperm(x,y,.06*sin(t+j),.96,t+j))})
   }
   label(ans?'خمس خلايا تُنتج عشرين مشيجًا':'التمايز',-290,181,gold)
 }else if(k==='egg4'){
   for(let j=0;j<7;j++)sperm(484+87*cos(j*2.3)-101*p,-158+54*j+7*sin(t+j),.04,.59+R(j)*.17,t+j)
   tr(-106,z,0,1,()=>{ovum(0,0,1.096,0,true)
    for(let j=0;j<149;j++){let a=j*2.4,r=58+sqrt(R(70+j))*79;bead(cos(a)*r,sin(a)*r,3+6*R(j),['#fff5ad','#d88837','#9e5c31'])}
    nucleus(-18,6,52)
   })
   call('نواة  •  ن',-431,-119,-130,2+z,lilac)
   call('غذاء مدّخر',168,108,-26,48+z,gold)
   label('البويضة',-105,194,white);label('أمشاج ذكرية',468,194,aqua)
 }else if(k==='alternate'){
   tr(301,0,0,.705,()=>heart())
   stem(t,.715,-312,-5)
   arrow(152,-91,-144,-91,.32*t,gold)
   arrow(-144,90,146,90,.32*t+.5,aqua)
   label('أمشاج ثم إخصاب',0,-151,gold)
   label('جراثيم ثم إنبات',0,146,aqua)
   label('جيل مشيجي  •  ن',332,194,lime)
   label('جيل جرثومي  •  ٢ن',-332,194,lime)
 }else if(k==='twocycles'){
   center();tr(317,-37,0,.73,()=>insect(A.g,t));tr(452,92,0,.336,()=>{rbc(0,0,1);cluster(q,t,q)})
   stem(t,.714,-265,0);tr(-483,64,.163,.315,()=>heart())
   label('البلازموديوم',318,-186,gold);label('الفوجير',-307,-186,lime)
   label('في أيّ عائل يحدث الإخصاب؟',317,195,white)
   label('أيّ طور يُنتج الأمشاج؟',-302,195,white)
 }else if(k==='maiden'){
   center();tr(305,9,-.01,.98,()=>adiantum(t))
   stem(t,.849,-305,1)
   label('كزبرة البئر',305,190,lime);label('الفوجير',-303,190,lime)
 }else if(k==='synthesis1'){
   let h=e(p,.53,.83)
   for(let j=0;j<3;j++){
    let x=402-402*j
    tr(x,0,0,1,()=>{
     label(['المتك','البويضة','لاقحة الإسبيروجيرا'][j],0,-180,white)
     if(j===2){sphere(0,0,148,2,false);dot(0,0,141,null,'#824215',9);dot(0,0,129,null,'#a56733',7)}
     if(j===1)oval(0,0,79,151,'#9fc59c39','#acce94',3)
     for(let a=0;a<4;a++){
      let x=(a%2-.5)*(j===0?132:j===2?92:0),y=j===1?64*a-96:(a<2?-1:1)*(j===0?63:43)
      let remain=j===0||a===3,b=remain?1+.14*h:1-.67*h
      fade(remain?1:1-.94*h,()=>{
       if(j===2)nucleus(x,y,27*b)
       else{sphere(x,y,(j===1?31:54)*b,j===0?1:2,false);nucleus(x,y,15*b)}
      })
     }
     label(ans?['٤ جراثيم','جرثومة واحدة','نواة واحدة'][j]:'كم يستمر؟',0,189,ans?gold:aqua)
    })
   }
 }else if(k==='synthesis2'){
  for(let j=0;j<3;j++){
   let x=405-j*405
   tr(x,0,0,1,()=>{
    label(['نواة ذكرية','نواة خلية جنينية','نواة الإندوسبرم'][j],0,-174,white)
    nucleus(0,z,118,j===1?0:j===0?1:2)
    if(ans){
     for(let a=0;a<=j;a++){
      let u=e(p,.532+a*.075,.67+a*.075),X=(a-.5*j)*59
      fade(u,()=>{for(let b=0;b<9;b++)chrom(X+15*(b%3-1),z+32*(Math.floor(b/3)-1),.18,11+2*sin(b),[aqua,gold,lime][a],false)})
     }
    }else txt('؟',0,z,70,white)
    label(ans?['ن  =  ٩','٢ن  =  ١٨','٣ن  =  ٢٧'][j]:'كم صبغيًا؟',0,183,gold)
   })
  }
 }else if(k==='synthesis3'){
  center();bee(301,z,1.2,t,'drone');tr(-318,z,.048*sin(t),1.035,()=>fruit(A.g,'banana',t))
  label('ذكر نحل العسل',306,-178,gold);label('ثمرة الموز',-306,-178,lime)
  label(ans?'بويضة  •  توالد بكري':'ما الذي نما؟',306,180,white)
  label(ans?'مبيض  •  إثمار عذري':'ما الذي نما؟',-306,180,white)
 }else if(k==='synthesis4'){
   center();tr(348,-2,.012*sin(t),.668,()=>heart())
   label('الطور المشيجي للفوجير',317,-181,lime)
   label('خلية أولية في حيوان',-308,-181,aqua)
   if(!ans)sphere(-305,z,113)
   else{
     tr(-310,-12,0,.696,()=>meiosis(e(p,.53,.964)))
     let a=e(p,.575,.816)
     fade(a,()=>{for(let j=-1;j<=1;j++)swimmer(209-120*a,j*53,.63,PI,t+j)})
   }
   label(ans?'ن  •  ميتوزي':'من أين تبدأ؟',312,192,gold)
   label(ans?'٢ن  •  ميوزي':'من أين تبدأ؟',-314,ans?214:192,gold)
 }
}
}

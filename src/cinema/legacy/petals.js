import bloom from "./bloom.js";
export default A=>{
const {cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,TAU,R,S,e,mix,ar,white,mint,aqua,gold,pink}=A,{sin,cos,PI}=Math,green='#c4ed83'
function bud(x,y,s,t,opts){tr(x,y,0,s,()=>bloom(A.g,t,opts))}
function stem(d,s=1){for(let [b,c] of [[18,'#264f35'],[15,'#76a542'],[7,'#a5bc44'],[2,'#c8dc6c']])path(d,null,c,s*b)}
function blade(x,y,s,a=0,sgn=1){tr(x,y,a,s*sgn,()=>cache('pet-b',226,103,()=>{
  path('M7 88 Q68 -2 216 11 Q179 24 136 62 Q101 99 7 88Z',lin(34,24,72,99,'#49763e','#a6c753','#4e802e','#264d35'),'#b6d65d',1.2)
  for(let j=1;j<14;j++){let x=j*11,y=90-x*.35;path('M'+x+' '+y+' q4 -13 20 '+(-23*sin(j*.21))+' M'+(x+6)+' '+y+' q23 5 38 -3',null,'#e2f7a673',1.2)}
  path('M5 88 Q108 56 213 11',null,'#c0de72',2.1)
},-7,-88),s)}
function pollen(x,y,s=1,a=0){tr(x,y,a,s,()=>cache('pet-pol',92,92,()=>{
 for(let i=0;i<22;i++){let h=TAU*i/22;dot(46+36*cos(h),46+36*sin(h),4.5,'#ffcb52','#f0a537',1)}
 bead(46,46,36,['#fff4b2','#ffc648','#f88d10','#983d16']);grains(46,46,34,34,167,7,1.55)
 for(let j=0;j<3;j++){let h=TAU*j/3;oval(46+28*cos(h),46+28*sin(h),3,8,'#f5b320','#953923',1.16,h)}
},-46,-46))}
function bee(x,y,t,s=1){tr(x,y,-.07*sin(9*t),s,()=>{
 for(let j of [-1,1])for(let k=0;k<3;k++)path('M'+(-11+k*11)+' -10 l'+(-15+k*13)+' 20 l'+(-3+k*6)+' '+(6+j*3)+' l-5 2',null,'#291823',3)
 oval(24,-18,25,12,lin(6,-22,42,-24,'#b7570e','#ffe378','#e59d09','#ba4a0e'),'#ffd574',.7,.12)
 for(let j=0;j<3;j++)path('M'+(13+j*11)+' '+(-29+j)+' q-7 8 -2 '+(19+j),null,'#352226',5)
 bead(-2,-20,15,['#f9c659','#885022','#342227']);bead(-22,-20,10,['#ffd772','#653323','#282224'])
 dot(-27,-23,4,'#1d262f','#e9c069',1)
 for(let j of [-1,1]){oval(8,-41,28,8,'#cdfbffaf','#aff4f4',1.4,-1.18+.53*sin(t*27+j*.33));path('M-24 -26 q-7 -11 '+(-16+j*4)+' -7',null,'#ffdc94',1.3)}
})}
function blossomRing(n,u,all=false){for(let j=0;j<n;j++){let a=TAU*j/n;tr(0,0,a,1,()=>{
 if(all)tr(0,0,0,j%2?.84:1,()=>path('M0 0 C-20 -59 -85 -127 -9 -184 Q-2 -190 5 -184 C70 -156 32 -72 0 0',lin(-39,-40,40,-151,'#b02346','#eb6c75','#ffe0a5'),'#ffe9b1',1.8))
 else fade(u===0?1:.62,()=>path('M0 0 Q-61 -80 0 -190 Q64 -68 0 0',lin(-27,-68,36,-142,'#32682a','#acc848','#487335'),'#b7e773'))
 if(!all)tr(0,0,PI/n,1,()=>fade(u===1?1:.63,()=>path('M0 0 C-29 -64 -81 -137 0 -153 C74 -154 53 -56 0 0',lin(-22,-21,29,-119,'#84143e','#eb5c7e','#ffd9c2'),'#ffd0c4')))
 line(0,0,0,-70,'#ffeab1',4);oval(0,-69,11,19,'#fea22b','#ffe096',2);line(0,-82,0,-55,'#a84b11')
})}
bead(0,0,31,['#fffea7','#afc635','#5d8131'])}
function seeds(){cache('pet-fruit',310,310,()=>{let d=rad(120,73,208,'#ff9d68','#f05a37','#851a21')
dot(155,155,144,d,'#f98459',4);dot(155,155,120,'#f9895a','#ffad78',3)
for(let i=0;i<4;i++)tr(155,155,i*PI/2,1,()=>{path('M-63 -60 Q0 -133 63 -60 Q15 -40 0 -14 Q-30 -45 -63 -60',rad(0,-57,75,'#e5561e','#bf392c','#8b1722'),'#f77349',3)
for(let a=-1;a<=1;a++)oval(a*29,-54-15*Number(!a),10,17,'#fee099','#ad7624',1.5,a*.75)})
grains(155,155,136,136,1200,3,1.6)},-155,-155)}
function plants(cross,t,s=.58,D=270,y=-15){
  for(let a of [-1,1]){
    let x=D*a,b=y+204*s
    if(cross){stem('M'+x+' '+b+' q0 42 0 87',.82);blade(x,b+50,.53,.08,a);blade(x,b+73,.43,-.12,-a);oval(x,b+90,97,10,'#755039','#ab8050')}
    else{stem('M'+x+' '+b+' C'+x+' '+(b+44)+' 0 '+(b+26)+' 0 '+(b+72),.76);blade(x*.73,b+28,.62,.13*a,a)}
    bud(x,y,s,t+a)
  }
  if(!cross){let b=y+204*s;stem('M0 '+(b+62)+' v28');oval(0,b+95,89,10,'#755039','#be8050')}
}
function travel(t,p,X,Y,x,y,h,withbee=false){
 let d='M'+X+' '+Y+' Q'+((X+x)/2)+' '+((Y+y)/2-h*2)+' '+x+' '+y
 A.g.save();A.g.setLineDash([5,8]);path(d,null,'#ffeca4ab',2);A.g.restore()
 for(let j=4;j>=0;j--){let a=withbee?e(p,.03,.94):e(p,.04*j,.78+j*.04),b=mix(X,x,a),c=mix(Y,y,a)-4*h*a*(1-a)
  if(withbee){if(j===0)bee(b,c,t,.81);else continue}
  pollen(b+(j-2)*5,c+3*sin(j),.18,t)
 }
}
return(v,p,t,i)=>{
let k=v.k,z=sin(t)*4
if(k==='open'){
 bud(270,0,.92,t,{open:e(p,.02,.53)})
 let f=.76+.16*e(p,.17,.81),a=p*.18;tr(-265,z,a,f,seeds)
 call('غلاف ثمري',-471,121,-265-f*110,z+f*69,pink);call('بذرة',-173,-170,-265+f*(29*cos(a)+54*sin(a)),z+f*(29*sin(a)-54*cos(a)),gold)
 label('زهرة',268,206,pink);arrow(15,8,-84,8,t*.21,gold)
}else if(k==='base'){
 stem('M-248 -198 C-226 36 -146 170 0 169 L0 243');blade(-7,168,1.38,-.08+z*.001);bud(0,-29,.97,t)
 call('قنابة',428,90,166,103,green);call('عنق الزهرة',-341,161,-3,132,white);call('تخت',-349,56,8,94,gold);call('الساق',-351,-167,-237,-129,green)
}else if(k==='stalk'){
 for(let a of [-1,1]){let x=301*a,b=a===1?112:61
 tr(x,0,0,1,()=>{stem('M-224 201 C-172 '+(b+5)+' -80 '+b+' 0 '+b+' Q128 '+b+' 186 '+(b-24));blade(129,b-9,.48,-.2);bud(0,-40,.75,t,{stalk:a===1})
 label(a>0?'معنّقة':'جالسة',0,-191,gold);call(a>0?'عنق':'اتصال مباشر',0,201,0,a>0?88:62,green)})
 }
}else if(k==='whorls'){
 let u=Math.min(3,Math.floor(4*p));tr(-278,-6,.08*sin(t*.22),1,()=>blossomRing(5,u));bud(267,2,.92,t,{part:['calyx','corolla','stamen','pistil'][u]});label(['١  الكأس','٢  التويج','٣  الطلع','٤  المتاع'][u],275,200,gold);label('من أعلى',-273,204,white)
}else if(k==='calyx'){
 bud(236,0,.98,t,{part:'calyx'});call('سبلة',463,159,355,81,green)
 tr(-299,0,z*.006,1,()=>{stem('M0 90 V212');oval(0,-19,82,118,lin(-76,0,66,0,'#94214b','#f47c88','#ffe1e1','#c73661'));for(let a of [-1,1])tr(0,106,a*.23*e(p,.27,.92),a,()=>{
 path('M0 0 Q-126 -43 -28 -253 Q28 -134 0 0',lin(-63,0,2,0,'#608c25','#a5c842','#3b7133'),'#b6d155',2);path('M-5 -6 Q-49 -123 -28 -246',null,'#c2ee80',2)},1)})
 label('برعم',-299,205,green)
}else if(k==='corolla'){bud(0,0,1,t,{part:'corolla',open:e(p,.01,.44)});fade(e(p,.28,.5),()=>call('بتلة',404,67,190,-5,pink));bee(mix(490,116,e(p,.08,.71)),-125+z*2,t,1.1)}
else if(k==='perianth'){tr(0,0,z*.02,1.07,()=>blossomRing(6,1,true));call('أوراق متشابهة',387,-118,130,-82,pink);call('الغلاف الزهري',-368,113,-127,84,gold)}
else if(k==='stamen'){bud(252,0,.96,t,{part:'stamen'});call('متك',451,-153,353,-98,gold);call('خيط',464,89,325,7,white)
 tr(-266,0,z*.02,1,()=>cache('pet-an',349,339,()=>{box(49,114,252,97,30,'#db9246');for(let a of [-1,1])for(let b of [-1,1]){let x=174+a*78,y=170+b*72;oval(x,y,75,80,rad(x-26,y-18,100,'#fea742','#ffdd77','#ad4a1b'),'#ffe997',3);dot(x,y,55,'#9b431d','#fee293',4)
 for(let l=0;l<20;l++){let h=l*2.4;bead(x+10*cos(h)*Math.sqrt(l),y+10*sin(h)*Math.sqrt(l),8,['#fff5ad','#fdc43a','#e86b25'])}}},-174,-170))
 label('أربعة أكياس في قطاع عرضي',-266,191,gold)
}else if(k==='pistil'||k==='stigma'||k==='section'){
 bud(0,0,1,t,{part:k==='section'?null:'pistil'})
 call('الميسم',332,-173,0,-170,green);call('القلم',362,-66,0,-65,white);call('المبيض',367,40,43,67,green);call('بويضة',-364,72,-20,70,gold)
 if(k==='section'){call('التخت',-345,161,0,128,green);call('متك',-341,-156,-106,-102,gold);call('خيط',-344,-53,-72,11,white)
 let a=S(p*1.8);if(a<1)dot(0,128-299*a,9,'#fff8cb',gold,2);else{for(let j of [-1,1])dot(106*j,-103,30+z,null,gold,2)}
 }else if(k==='stigma'){for(let j=0;j<5;j++){let h=e(p,.05*j,.53+j*.06);pollen(mix(-333+11*j,j*9-18,h),mix(-100,-185,h)-24*sin(h*PI),.25,t)}}
 else{let b=e(p,.2,.82);dot(0,67,64+4*sin(t),null,'#ffe589ac',2);fade(b,()=>label('كربلة في قطاع طولي',-348,-110,gold))}
}else if(k==='transfer'){bud(0,11,1,t);call('المتك',388,-111,106,-92,gold);call('الميسم',-358,-159,0,-159,green);travel(t,p,106,-92,0,-168,55)}
else if(['self','cross','question'].includes(k)){
 let c=k==='cross',q=k==='question';plants(c,t,.56,261,-6)
 if(k==='self'){if(p<.44){travel(t,p/.44,320,-64,261,-108,55);label('الزهرة نفسها',0,-189,gold)}else{travel(t,(p-.44)/.56,202,-64,-261,-108,62);label('زهرتان على ساق واحدة',0,-189,gold)}}
 else travel(t,q?S(p/.55):p,202,-64,-261,-108,65,true)
 if(c){label('النبات الأول',462,186,aqua);label('النبات الثاني',-462,186,aqua)}
 else call('ساق واحدة',289,204,0,183,green)
}else if(k==='factors'){
 let u=Math.min(2,Math.floor(p*3))
 if(u===2){bud(0,0,1,t);line(-294,-170,300,-170,green,1.6);line(-294,-123,300,-123,gold,1.6);label('الميسم',409,-170,green);label('أعلى المتوك',413,-121,gold)}
 else{for(let a of [-1,1]){let x=270*a;
 if(u===1)bud(x,0,.87,t,{part:a===1?'stamen':'pistil'})
 else tr(x,0,0,.91,()=>{stem('M0 47 V182');for(let j of [-1,1])tr(0,0,0,j,()=>{path('M0 64 Q-158 87 -208 -85 Q-141 -107 0 64',lin(-119,-102,-89,95,'#ffe1d9','#f67478','#851737'),'#ffe3d4');if(a===1){for(let h of [1,2]){line(-7,53,-47*h,-97+h*13,'#ffe4a4',6);oval(-47*h,-97+h*13,12,26,'#ffb940','#ffe793',1.4,-.3)}}},1)
 if(a<0){oval(0,33,37,47,'#a0c445','#d6e89c',2);line(0,12,0,-118,'#c8de6d',12);oval(0,-119,23,10,'#f1e583');dot(0,33,12,'#ffe09b')}})
 label(u?(a===1?'نضج الطلع':'نضج المتاع'):(a===1?'زهرة مذكرة':'زهرة مؤنثة'),x,199,a===1?gold:green)}
 if(u===1)arrow(45,0,-45,0,t*.42,gold);label(u?'اختلاف وقت النضج':'أزهار وحيدة الجنس',0,-193,white)}
}else if(k==='expt'){
 line(0,-204,0,223,'#94b8af6a',2)
 for(let a of [-1,1]){let x=a*311;tr(x,0,0,1,()=>{plants(a<0,t,.38,139,-7)
 travel(t,a>0?e(p,.02,.43):e(p,.39,.79),99,-46,-139,-77,67)
 label(a>0?'فرعان لنبات واحد':'نباتان من نوع واحد',0,-187,white)
 if(p>.77)label(a>0?'ذاتي':'خلطي',0,201,a>0?green:gold)})}
}
}
}

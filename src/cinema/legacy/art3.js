import makePetals from "./petals.js";
import makeHarvest from "./harvest.js";
import flow from "./bloom.js";
import fruit from "./fruits.js";
export default A=>{
const {cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,chrom,meiosis,TAU,R,S,e,mix,ar,white,mint,aqua,gold,pink,deep}=A,{cos,sin,PI,sqrt}=Math
let blossom,harvest;
const plum=['#fff0fb','#c78fcd','#702e7c','#261941'],yellow=['#fff6cc','#fad45e','#d88029','#7e3518'],blue=['#d8fff5','#63e1d9','#209bb0','#155162'],green=['#ffffda','#ccdf79','#69a353','#164834']
function nu(x,y,r,c=plum){bead(x,y,r,c);dot(x+r*.23,y+r*.28,r*.18,'#33132760')}
function cell(x,y,r,c=yellow,n=plum){bead(x,y,r,c);if(n)nu(x,y,r*.53,n)}
function tube(x,y,X,Y,t){line(x,y,X,Y,'#ffc192',25);line(x,y,X,Y,'#c5724c',16);line(x,y,X,Y,'#ffecbf',11)}
function grain(x,y,s,r=0,q=1,w=1,n=true){tr(x,y,r,s,()=>{
cache('pollen'+Math.round(w*12),258,258,()=>{tr(129,129,0,1,()=>{
dot(0,0,97,rad(-34,-45,164,'#fff8cc','#f4b747','#b25a1b','#783a32'),'#ffeeac',3);
for(let j=0;j<35;j++){let a=j*TAU/35;tr(87*cos(a),87*sin(a),a,1,()=>{path('M-4 -9 Q6 -5 '+(14+w*(9+5*R(j)))+' 0 Q11 4 -4 9',lin(0,-9,0,10,'#fff8b8','#ffb847','#9f4712'),'#ffbe6a',1.2)})}
dot(0,0,84,rad(-20,-19,140,'#fff1ad','#efb254','#b34626'),'#b76722',4+w*6);grains(0,0,78,78,360)
})},-129,-129);
if(n){nu(-28*q,-9*q,27,plum);fade(q*2,()=>nu(31*q,15*q,20,blue))}
})}
function anther(x,y,s,late,p,t){tr(x,y,0,s,()=>{
let q=late?e(p,.08,.5):0,z=late?e(p,.44,.99):0;
box(-174,-48,348,96,42,lin(0,-48,0,48,'#fdd892','#c27432','#fdca5f'),'#ffebb4',2)
for(let i=-1;i<=1;i+=2){tr(i*119,0,0,1,()=>{
oval(0,0,114,184,rad(-23,-50,230,'#ffec95','#e79538','#ac4818','#53212f'),'#ffcb6e',4)
oval(0,0,92,159,'#64293c','#ffd290',4)
fade(1-q,()=>box(-91,-16,182,32,6,'#f9ae50','#ffde9d',2))
if(late){fade(q,()=>path(i>0?'M75 -6 L115 -18 L125 17 L75 8Z':'M-75 -6 L-115 -18 L-125 17 L-75 8Z','#301d38'))}
for(let a of [-1,1])for(let j=0;j<10;j++){let b=2.4*j,d=18*sqrt(j),X=d*cos(b),Y=a*(84-q*18)+d*sin(b);if(late){let f=e(z,R(14*j+a)*.5,.63+.37*R(88+j));grain(X*(1-f)+i*462*f,Y*(1-e(f,0,.28))+(R(j+a*50)-.5)*304*e(f,.23,1),.155,t*.24+j)}else cell(X,Y,16.4)}
})}
for(let j=-1;j<2;j++)dot(0,j*17,7,'#743122','#fdc188')
})}
function sacBase(inner=true){
cache('ovule'+inner,450,445,()=>{tr(225,215,0,1,()=>{
path('M-26 184 C-170 170 -219 -72 -93 -169 C-26 -228 155 -183 161 -23 Q169 151 26 184',rad(-73,-78,333,'#fff7b9','#ade073','#42733b'),'#d5eb93',9)
path('M-19 171 C-137 145 -182 -60 -78 -145 C-11 -199 122 -154 136 -36 Q150 129 19 171',rad(28,-79,248,'#fdf7b7','#c6cb75','#ac6a3c'),'#fff1a3',6)
grains(0,-9,129,169,850,41,1.3)
path('M-18 196 L-13 145 L10 137 L19 199','#24243b')
if(inner)oval(0,-8,106,154,rad(-40,-90,286,'#fffac4','#ffda93','#f6a368','#8d4336'),'#a66449',4)
})},-225,-215)}
function sac(k,p,t){
sacBase()
let a=k==='eight'?e(p,.08,.31):1,b=k==='eight'?e(p,.39,.58):1,c=k==='eight'?e(p,.66,.91):1,shift=k==='eight'?0:k==='poles'?e(p,.21,.76):1,edge=['eight','poles'].includes(k)?0:k==='egg'?e(p,.06,.5):1
for(let j of [-1,1]){if(j===1&&a<=0)continue
for(let i=0;i<4;i++){if((i%2&&!b)||(i>1&&!c))continue
let X=(i%2?1:-1)*b*28+(i>1?1:-1)*c*14,Y=-9+j*96*a

X=mix(X,[-45,45,0,0][i],shift);Y=mix(Y,-9+j*(i===3?22:i===2?109:87),shift)
if(i!==3){fade(edge,()=>bead(X,Y,i===2&&j===1?29:22,j===1&&i===2?green:yellow))}
nu(X,Y,i===2&&j===1&&edge?14:11,j<0?plum:i===2&&edge?blue:plum)
}}
if(k==='eight'){let n=p<.081?1:p<.391?2:p<.661?4:8;txt(ar(n),-355,-16,96,gold);txt(n===1?'نواة واحدة':n===2?'نواتان':n===4?'أربع أنوية':'ثماني أنوية',-355,74,30);label('كل نواة  •  ن',375,0,aqua)}
else if(k==='poles'){call('نواة من الطرف العلوي',365,-129,42*(1-shift),-105+74*shift,pink);call('نواة من الطرف السفلي',390,126,42*(1-shift),87-74*shift,aqua);if(shift>.7)label('النواتان القطبيتان',-381,-8,gold)}
else{call('الخلايا السمتية',-366,-114,-46,-95,pink);call('نواتان قطبيتان',317,-43,0,-28,gold);call('خلية البيضة',-337,107,0,100,aqua);call('خليتان مساعدتان',349,104,45,78,mint);call('النقير',192,198,0,178,white)}
}
function motherRow(k,p){let d=k==='row'?e(p,.15,.47):1,b=k==='row'?e(p,.57,.88):1,h=k==='survive'?e(p,.12,.54):0,l=k==='survive'?e(p,.54,.97):0
for(let i=0;i<4;i++){if((!d&&i>=2)||(!b&&i%2))continue;let y=(i<2?-1:1)*66*d+(i%2?1:-1)*b*33;fade(i===0?1:1-h,()=>cell(0,y,66-d*20-b*16,green))}
if(l){fade(l,()=>sacBase());fade(l,()=>nu(0,-99+96*l,15))}
label(k==='row'?p<.15?'خلية أم  •  ٢ن':p<.57?'خليتان  •  ن':'أربع خلايا  •  ن':h<.85?'تتحلل ثلاث':'تبقى واحدة  •  ن',338,0,gold)
}
function pipe(k,p,t){
let first=k==='tube',test=k==='test3',q=first?e(p,.09,.94):1,spl=first||test?0:e(p,.23,.55),off=first||test?0:e(p,.63,.92)
tr(-63,-4,0,1,()=>{
for(let i of [-1,1]){let d=i===1?'M22 -29 Q96 -83 115 -51 Q117 -6 42 1 L48 205 H21Z':'M-22 -29 Q-96 -83 -115 -51 Q-117 -6 -42 1 L-48 205 H-21Z';path(d,lin(-50,0,115,0,'#f0f976','#71964a','#c1dc71'),'#d3e980',2);for(let j=0;j<7;j++)cell(i*(23+j*14),-41-19*sin(j*.4),11,green,null)}
grain(0,-103,.86,0,1,1,false);tube(0,-40,0,-40+238*q);let y=-75+260*q
fade(1-off,()=>nu(0,y,11,plum));let b=first?-106+67*q:-39+156*e(p,.08,.94);nu(0,b+22*spl,12,blue);if(spl>0)nu(0,b-22*spl,12,blue)
call('حبة لقاح',327,-126,58,-129,gold);if(off<.8)call('نواة أنبوبية',-329,138,1,y,pink)
call(spl>.55?'نواتان ذكريتان':'نواة مولّدة',367,61,0,b+22*spl,aqua)
if(test)label('لم تنقسم',-310,-55,gold);if(first)call('الميسم',-311,-48,-95,-63,mint)
})}
function fertilize(k,p,t){
let isEgg=k==='fusion',isPolar=k==='polar',triple=k==='triple',x=-235
tr(x,0,0,1,()=>{sacBase()
for(let j=-1;j<=1;j++)cell(j*43,-99-12*(1-Math.abs(j)),19)
for(let j of [-1,1])cell(43*j,79,21)
bead(0,103,30,green)
let q=isEgg?e(p,.18,.7):1,mid=isEgg?0:isPolar?e(p,.23,.68):1,last=triple?e(p,.17,.74):0;
tube(-9,210,-9,138)
nu(0,103,13+q*7,blue);fade(1-e(q,.8,1),()=>nu(-9+q*9,148-q*45,11,plum))
nu(0,-31+mid*22,12+mid*5+last*5,plum);if(mid<1)nu(0,13-mid*22,12,plum)
let f=(isEgg?0:isPolar?.39*e(p,.22,.9):.39+.61*last);
fade(1-e(f,.92,1),()=>nu(-6+58*sin(f*PI)+6*f,178-187*f,11,blue))
})
let title=isEgg?'النواة الأولى وخلية البيضة':isPolar?'اتحاد النواتين القطبيتين':'النواة الثانية ونواة الكيس'
txt(title,219,-121,31,white,564)
let q=e(p,.16,.7);for(let i of [-1,1]){nu(217+i*119*(1-q),-7,i===1&&triple?44:33,i===1?plum:blue)}
if(q>.85)nu(217,-7,48+12*(triple?1:0),isEgg?blue:plum)
label(p<.62?triple?'ن  مع  ٢ن':'ن  مع  ن':isEgg?'زيجوت  •  ٢ن':isPolar?'نواة ثنائية  •  ٢ن':'نواة الإندوسبرم  •  ٣ن',220,126,gold)
}
function summary(p,t,k){
for(let i of [-1,1])tr(268*i,-12,0,1,()=>{let first=i>0
if((k==='chrommath'||k==='test4')&&p<.53){nu(0,0,67,first?blue:plum);txt('؟',0,-1,57);label(k==='test4'?(first?'الجنين أم القصرة؟':'الإندوسبرم أم جدار الثمرة؟'):(first?'الجنين':'الإندوسبرم'),0,142,white);return}
let q=e(p,first?.06:.38,first?.46:.78)
for(let a of [-1,1])nu(a*106*(1-q),0,first||a===1?38:58,a===1?blue:plum)
if(q>.86)nu(0,0,first?55:72,first?blue:plum)
txt(first?'ن  مع  ن':'ن  مع  ٢ن',0,-118,34,first?aqua:pink)
label(first?'الجنين  •  ٢ن':'الإندوسبرم  •  ٣ن',0,137,first?aqua:gold)})}
return(v,p,t,i)=>{
let k=v.k,q=e(p,.12,.84),z=sin(t*.95)*5
if(i<11||i>=29&&i<=34){blossom??=makePetals(A);return blossom(v,p,t,i)}
if(i>=44&&i<=58){harvest??=makeHarvest(A);return harvest(v,p,t,i)}
if(['anther','mother','dehisce'].includes(k)){
let m=k==='mother',d=k==='dehisce'
anther(m?-258:0,0,m?.83:1,d,p,t)
if(m){arrow(-50,0,96,0,t*.4);tr(316,0,0,.84+.16*q,()=>cell(0,0,132));call('نواة  •  ٢ن',412,-148,310,-25,gold);label('خلية جرثومية أم',299,171)}
else if(d)label('انتشار حبوب اللقاح',0,202,gold)
else{for(let j=0;j<4;j++){let a=j<2?1:-1,b=j%2?1:-1;fade(e(p,j*.14,j*.14+.1),()=>call('كيس '+ar(j+1),400*a,b*120,131*a,86*b,gold))}label('قطاع عرضي في المتك',0,204)}
}else if(k==='reduction'){meiosis(p);label('الخلية الأم  •  ٢ن',-389,-121,pink);label('رسم صبغي تمثيلي',373,124,gold)}
else if(k==='pollen'||k==='pollencheck'){let a=k==='pollen'?e(p,.15,.52):1;grain(0,z,1.55,0,a,k==='pollen'?e(p,.46,.91):1);fade(a,()=>{call('النواة الأنبوبية  •  ن',-390,-64,-43,z-15,pink);call('النواة المولّدة  •  ن',380,56,48,z+23,aqua)});label(a>.93?'حبة لقاح':'جرثومة صغيرة',0,201,gold)}
else if(k==='pollenmath'){anther(-259,0,.86,false,0,t);label('المجموع ٤٠ خلية أم',-259,190);if(p<.53){txt('؟',270,0,93,gold)}else{for(let j=0;j<4;j++)grain(260+(j%2?89:-89),j>1?76:-76,.59,t*.23);label('٤ جراثيم من كل خلية أم',266,186,gold)}}
else if(['ovary','funicle','micro'].includes(k)){tr(-308,0,0,.81,()=>flow(A.g,t,{part:'pistil'}));arrow(-224,54,-56,54,t*.38);tr(230,0,0,k==='ovary'?.36+.64*q:1,()=>{
path('M-31 162 C-15 224 -186 128 -180 -4',null,'#90aa5a',23);path('M-31 162 C-15 224 -186 128 -180 -4',null,'#daf396',5)
sacBase(k==='micro')
if(k!=='micro')cell(0,0,65)
else{for(let a=-1;a<=1;a++){cell(43*a,-95,19);cell(43*a,87+(1-Math.abs(a))*18,a?19:22,green,a?plum:blue)}nu(-12,-9,11);nu(12,-9,11)}
})
if(k==='ovary'){call('المبيض',-463,148,-295,54,gold);if(q>.6)label('خلية أم  •  ٢ن',240,204,gold)}
if(k==='funicle'){call('الحبل السري',-51,-112,57,56,mint);call('الغلافان',483,-117,357,-44,gold);call('النقير',454,174,230,174,aqua)}
if(k==='micro'){call('المبيض',-455,162,-288,62,gold);call('بويضة',-58,-144,121,-84,mint);call('خلية البيضة',491,108,230,106,aqua);call('النقير',393,194,230,176)}
}else if(k==='row'||k==='survive'){sacBase(false);motherRow(k,p);call('النقير',-303,151,0,175,white);if(k==='survive')call('النيوسيلة',-309,-83,-113,-55,mint)}
else if(['eight','poles','egg','anti','count'].includes(k))sac(k,p,t)
else if(k==='compare'||k==='test2'){for(let a of [-1,1]){let x=a*302;label(a>0?'في المتك':'في البويضة',x,-174,gold);cell(x,-87,44,green);arrow(x,-31,x,36,t*.5);for(let l=0;l<4;l++)fade(a<0&&l!==0?1-q*.93:1,()=>{let X=x+96*(l-1.5);if(a>0)grain(X,106,.36,t*.14);else cell(X,106,32,green)});if(k!=='test2'||p>.53)label(a>0?'أربع حبوب لقاح لكل أم':'كيس جنيني واحد لكل أم',x,195,a>0?mint:aqua)}}
else if(['tube','twins','test3'].includes(k))pipe(k,p,t)
else if(k==='route'){flow(A.g,t,{part:'pistil'});grain(0,-192,.18);let y=-164+232*q;let x=19*e(q,.76,.98);let d='M0 -169 L0 '+Math.min(y,12);if(y>12)d+=' Q0 32 '+x+' '+y;path(d,null,'#5a214d',8);path(d,null,'#fff6b3',5);nu(x,y,5,blue);nu(x,y-9,5,blue);call('الميسم',-345,-157,0,-163,gold);call('أنبوبة اللقاح',355,-53,x,y,aqua);call('بويضة',329,124,20,70,white)}
else if(['fusion','polar','triple'].includes(k))fertilize(k,p,t)
else if(['double','chrommath','test4'].includes(k))summary(p,t,k)
else if(k==='endo'){sacBase();for(let j=0;j<49;j++){let a=j*2.4,r=85*sqrt(j/49);fade(e(p,j/82,j/82+.12),()=>cell(cos(a)*r,sin(a)*r*1.16-25,13,yellow,plum))}
for(let j=0;j<16;j++)fade(e(p,j/20,j/20+.12),()=>cell(31*cos(j*2.4)*sqrt(j/16),96+sin(j*2.4)*31*sqrt(j/16),10,green,blue))
call('الجنين  •  ٢ن',302,77,0,95,aqua);call('الإندوسبرم  •  ٣ن',-347,-66,-41,-33,gold)}
else if(k==='last'){tr(399,0,0,.65,()=>flow(A.g,t));label('زهرة',399,182,pink);arrow(207,0,135,0,t*.4);tr(0,0,0,.83,()=>sacBase());label('بويضة داخل المبيض',0,182,gold);arrow(-152,0,-231,0,t*.4);tr(-386,z,0,1.03,()=>fruit(A.g,'datecut',t));label('ثمرة بداخلها بذرة',-386,182,aqua)}
else throw Error(k)
}
}

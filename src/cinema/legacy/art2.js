import fern from "./fern.js";
export default (A,modelsOnly=false)=>{
const {cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,chrom,meiosis,TAU,R,S,e,mix,ar,white,mint,aqua,gold,pink,deep}=A,{sin,cos,PI,sqrt}=Math
function soil(y){cache('soil',1280,195,()=>{box(0,12,1280,190,0,lin(0,5,0,161,'#896448','#4d3229','#261f21'));for(let i=0;i<1400;i++){let x=1280*R(i),y=11+180*R(i+340);oval(x,y,2+R(i+118)*14,8*R(i+88),['#301f1a9a','#201c1b9a','#bf765581','#efcc9361'][i%4],null,1,i*.5)}},-640,y)}
function spore(x,y,r){tr(x,y,0,r/40,()=>cache('spore',92,92,()=>{bead(46,46,40,['#fff9cb','#f4bb51','#ad5d24','#592f1a']);grains(46,46,39,39,120);for(let i=0;i<3;i++)line(46,46,46+cos(i*TAU/3)*31,46+sin(i*TAU/3)*31,'#86522a',3)},-46,-46))}
function cell(x,y,r){bead(x,y,r,['#f3ffd2','#b1d655','#4d973e','#204c34']);bead(x,y,r*.44,['#fff1b8','#dfa23d','#963822'])}
function roots(){for(let j=-8;j<9;j++){let x=j*9,b=80*R(j+42);path('M'+x+' 71 q'+j*5+' 31 0 61 t'+(j*9)+' '+b,null,j%2?'#e4c38b':'#b4935d',1.5+R(j)*1.6)}}
function heart(s=1){tr(0,0,0,s,()=>{cache('heart',496,359,()=>{tr(248,175,0,1,()=>{
let d='M0 -71 C-61 -227 -244 -172 -222 -40 C-213 44 -87 98 -22 142 Q0 160 24 143 C102 83 225 41 222 -61 C213 -191 60 -212 0 -71Z'
path(d,rad(-30,-79,258,'#4c9a38','#84c846','#4eae4c','#c2eb8b'),'#d4ef97',3);A.g.save();A.g.clip(new Path2D(d));
for(let j=-10;j<=10;j++)for(let i=-15;i<=15;i++){let x=i*17+j%2*8.5,y=j*15;let h='';for(let a=0;a<6;a++){let b=a*TAU/6+PI/6;h+=(a?' L':'M')+(x+10*cos(b))+' '+(y+10*sin(b))}path(h+'Z',i%2?'#ffec9222':'#3d9c3a21','#265e2b6b',1);dot(x+R(i*j)*6-3,y,2,'#186a3b7e')}
grains(0,0,232,222,2600);A.g.restore();oval(0,39,44,95,'#215b2c77')
})},-248,-175);roots()})}
function archen(egg=true){
path('M-75 -61 Q-69 -10 -32 41 L-31 181 L31 181 L32 41 Q98 -37 60 -88 Q4 -141 -58 -98Z','#446541b8')
for(let i=0;i<15;i++){let a=.47+i*5.34/14;cell(72*sin(a),-37+88*cos(a),17)}
for(let j=0;j<6;j++)for(let a of [-1,1])cell(a*31,48+j*25,14)
if(egg){bead(0,-37,52,['#fffecd','#ffcb83','#ad4825']);bead(0,-37,19,['#fff4e1','#df798d','#902c4c'])}}
function swimmer(x,y,s,a,t){tr(x,y,a,s,()=>{for(let j=0;j<14;j++){let v=j*.88,b=17-j*.84,X=cos(v)*b,Y=sin(v)*b;path('M'+X+' '+Y+' q-20 '+(15*sin(t*7+j*.55))+' -42 '+(8*sin(t*5+j*.65)),null,'#dcffe6aa',1.6)}let d='M18 0';for(let i=1;i<=40;i++){let a=i*.37,r=18-i*.4;d+=' L'+(r*cos(a))+' '+(r*sin(a))}path(d,null,'#83e7dd',5);dot(1,-1,6,gold)})}
function anther(t,q){for(let j=0;j<18;j++){let a=.55+5.2*j/17;cell(109*sin(a),104*cos(a),21)}
for(let j=0;j<11;j++){let a=j*2.4,b=24*sqrt(j);swimmer(b*cos(a)*(1-q),b*sin(a)+q*176,.6,j+t*.5,t)}}
function cap(x,y,s,p=0,show=false){tr(x,y,0,s,()=>{path('M-15 -167 Q-21 -108 -45 -67 L-20 -65 Q-11 -127 11 -167',lin(-30,0,10,0,'#635c2a','#d3b964','#967e32'),'#e4cc75',2)
let q=e(p,.01,.34)
fade(1-q*.9,()=>oval(0,0,94,100,rad(-30,-10,136,'#fbe198','#bc8036a4','#ad6537b5'),'#ffd194',4))
for(let i=0;i<19;i++){let a=1.36+i*.234;let b=q*e(i,5,18);let X=92*cos(a)-b*56,Y=99*sin(a)-b*68;tr(X,Y,a,1,()=>box(-13,-11,26,22,5,lin(-12,0,11,0,'#ffedaa','#c58634','#8c4d20'),'#ffe085',1.5))}
for(let i=0;i<17;i++){let a=2.4*i,b=sqrt(i)*18,f=e(p,.15+R(i)*.23,.72+R(i)*.27);let X=cos(a)*b+(342+R(i)*332)*f,Y=sin(a)*b+(R(i+12)-.5)*246*f+43*sin(f*6.28);if(show)cell(X,Y,14);else spore(X,Y,14)}
})}
function leaflet(t){tr(0,0,.13*sin(t*.48),1,()=>{path('M-272 9 Q-129 -109 246 -7 Q-66 123 -272 9',lin(0,-50,0,69,'#497a29','#a6c551','#477f38'),'#b9ed9a',3);line(-276,9,246,-7,'#d0d77e',5)
for(let i=0;i<10;i++)for(let j of [-1,1]){let x=i*35-172,y=25*j*(1-i*.04)-x*.04;line(x-23,-x*.04,x+11,y*1.45,'#4c7227',2);for(let l=0;l<9;l++)bead(x+5*cos(l*2.4),y+6*sin(l*2.4),4,['#ffbd56','#b65b23','#472412'])}
})}
if(modelsOnly) return {heart,spore,swimmer};
return (v,p,t)=>{let k=v.k,q=e(p,.1,.87),z=sin(t*.8)*3
if(['fern','frond','adult','compare','last'].includes(k)){
let c=['compare','last'].includes(k),s=k==='adult'?mix(.4,1,q):1;
if(!c)soil(86)
if(k==='adult')fade(1-q,()=>tr(0,90,0,.62,()=>heart(.84)))
tr(c?288:0,116*(1-s),0,c?.88:s,()=>fern(A.g,t));
if(c){tr(-265,-18,z*.008,.84,()=>heart());label('الطور الجرثومي  •  ٢ن',274,203,gold);label('الطور المشيجي  •  ن',-265,203,mint)
arrow(70,-62,-67,-62,t*.39);txt('ميوزي',0,-91,25);arrow(-68,63,70,63,t*.39,gold);txt('إخصاب',0,99,25,gold)
}else{call('ورقة مركبة ريشية',364,-130,121*s,-68*s+116*(1-s),mint);call('ريزومة',-351,96,-55*s,115,gold);call('جذور عرضية',338,163,115*s,156*s+116*(1-s),white);if(k!=='frond')label('الطور الجرثومي  •  ٢ن',-383,-142,gold)}
}else if(k==='sori'){tr(-295,0,-.48,1.1,()=>leaflet(t));call('بثرة',-353,-155,-253,-39,gold);arrow(-44,-8,81,-8,t*.48)
tr(314,0,0,.89+.14*q,()=>{for(let i=0;i<6;i++)tr(0,-122,i*.49-1.21,.65,()=>cap(0,184,1));line(-181,-122,181,-122,mint,22)})
label('حوافظ جرثومية',307,190,gold)
}else if(k==='capsule'||k==='release'){tr(0,0,0,1,()=>{box(-640,-229,1280,54,10,lin(0,-214,0,-177,'#25572d','#85b843','#d7de75'));cap(k==='capsule'?-196:-349,15,k==='capsule'?1.58:1.34,k==='release'?p:0,k==='capsule')})
if(k==='capsule'){arrow(-20,0,155,0,t*.4);cell(334,0,104+19*q);label('خلية جرثومية أم  •  ٢ن',330,177,gold);label('حافظة جرثومية',-196,202)}
else label('جراثيم  •  ن',267,176,gold)
}else if(k==='reduction'){meiosis(p);label('تمثيل مبسّط',-414,-126);label(p<.38?'خلية أم واحدة':p<.8?'خليتان':'أربع جراثيم',394,-34,mint)}
else if(k==='germ'){soil(47);spore(-279,5,63);let w=e(p,.12,.91);for(let j=0;j<9;j++){let b=e(w,j/10,j/10+.16);if(b>0)cell(-209+j*63,19-j*j*.95,34*b)}for(let j=0;j<5;j++){let b=e(w,j/10+.47,j/10+.61);if(b>0)cell(108+j*43,-61-j*19,27*b)}call('جرثومة',-406,-128,-272,0,gold);label('خلايا أحادية  •  ن',228,171,mint)}
else if(['heart','underside','sprout'].includes(k)){let b=k==='sprout';if(b||k==='heart')soil(94)
tr(0,b?92:0,z*.007,b?.65:k==='heart'?.48+.48*q:1,()=>{heart();if(k==='underside'){for(let j=0;j<9;j++)cell(30*cos(2.4*j),52+26*sin(2.4*j),10);for(let j=-1;j<=1;j++)tr(j*37,-29,.1*j,.18,()=>archen())}})
if(k==='underside'){call('أشباه جذور',-389,161,-58,156,gold);call('أرشيجونيا',339,-110,27,-34,mint);call('أنثريديا',351,98,14,43,aqua);txt('المقدمة',0,-172,26)}
if(b){tr(0,76,0,.26+.38*q,()=>tr(0,-116,0,1,()=>fern(A.g,t)));call('نبات جرثومي  •  ٢ن',362,-141,22,-61,gold);call('نبات مشيجي  •  ن',-379,43,-91,66,mint)}else if(k==='heart')label('الطور المشيجي  •  ن',341,-84,mint)}
else if(['organs','gametes','swim','dry'].includes(k)){let water=k==='swim',l=water||k==='dry'
if(l){soil(159);if(water){box(-640,78,1280,95,0,lin(0,78,0,172,'#99f4ff63','#017f9fba'));for(let j=-6;j<=6;j++)line(j*125+z*3,79,120+j*125+z*3,79,'#bcf5ec',2)}}
tr(296,-68,0,.85,()=>anther(t,water?q*.6:0));tr(-295,-52,0,.93,()=>archen());label('أنثريديا',299,-193,aqua);label('أرشيجونة',-305,-193,gold)
if(water){for(let i=0;i<4;i++){let a=e(p,.02+i*.08,.71+i*.08);swimmer(mix(292,-294,e(a,.14,.82)),mix(22,126,e(a,0,.18))-197*e(a,.81,1)+12*sin(t*2+i),.84,PI+e(a,.78,1)*1.5,t+i)}label('طبقة ماء',0,191,aqua)}
else if(l)label('تربة جافة',0,190,gold)
else{call('بويضة  •  ن',-474,128,-307,-90,pink);call('سابحات مهدبة  •  ن',398,130,319,-63,mint);if(k==='gametes')label('ميتوزي',0,-16,gold)}
}else if(k==='fusion'||k==='embryo'){let b=k==='embryo';tr(0,-25,0,1.37,()=>{archen(false);let a=e(p,.1,.6),r=e(p,.56,.8);bead(0,-37,52,['#fffecd','#ffcb83','#ad4825']);if(!b){fade(1-r,()=>swimmer(0,mix(183,-22,a),.64,-1.57,t));bead(0,-49+12*r,13+10*r,['#fff1b0','#e68178','#68184a'])}else for(let i=0;i<8;i++){let h=e(p,.1,.34),v=e(p,.39,.57),w=e(p,.64,.83);if((!h&&i>0)||(!v&&i>1)||(!w&&i>3))continue;cell((i%2?1:-1)*h*18+(i<4?1:-1)*w*10,-37+((i%4<2?1:-1)*v*16),27-h*9-v*2-w*6)}})
label(b?'جنين  •  ٢ن':p>.71?'لاقحة  •  ٢ن':'بويضة  •  ن',306,-78,gold);label('أرشيجونة',-325,85,mint)}
else if(k==='question'){for(let a=-1;a<=1;a++){let x=a*352;cell(x,-127,62);arrow(x,-52,x,32,t*.42);if(p>.53)for(let j=0;j<4;j++)spore(x+40*(j%2?1:-1),j>1?158:85,34);else txt('؟',x,113,60,gold)}}
}
}

import insect from "./anopheles.js";
export default (A,modelsOnly=false)=>{
const {cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,chrom,meiosis,TAU,R,S,e,mix,ar,white,mint,aqua,gold,pink,deep}=A,{sin,cos,PI}=Math
const nuc=(x,y,r)=>bead(x,y,r,['#fff9eb','#df93df','#652f94','#221631'])
function rbc(x,y,s,r=0){tr(x,y,r,s,()=>cache('red',438,438,()=>{
tr(219,219,0,1,()=>{
dot(0,0,216,rad(-4,-6,218,'#f68a7c','#ffa58c','#e65552','#b02840','#cd364a','#5c0b22'),'#e78a74',2)
dot(0,0,211,lin(-28,-189,55,191,'#fff5c748','#eb4f3900','#43072275'))
oval(0,-9,116,111,rad(10,6,114,'#fdd9b93b','#ffbbb62a','#840c1500'))
grains(0,0,207,207,3200,2,1.15);
path('M-181 -67 Q-118 -212 45 -191 M-54 86 Q-3 114 47 83',null,'#ffeed879',5)
path('M-169 -110 Q-103 -208 28 -199 M55 188 Q155 158 190 61',null,'#fff5cd77',2)
})},-219,-219))}
function blood(t){for(let i=0;i<17;i++){fade(.25+.33*R(i),()=>rbc(((R(i)*1700+t*(30+R(i)*25))%1700)-850,R(i+45)*545-260,.16+.27*R(i+3),i+.13*t))}}
function sp(x,y,s,r=0,t=0){tr(x,y,r,s,()=>{
let b=8*sin(3*t);path('M-89 27 Q-17 '+(-62+b)+' 93 20 Q18 1 -4 10 Q-45 17 -89 27Z',lin(0,-23,0,27,'#f4f6d7','#54dbc6','#128aa1','#a2d9ba'),'#d2fdde',1.5)
path('M-76 20 Q-12 '+(-40+b)+' 71 12',null,'#86ffff',1.5);nuc(-5,-4+b*.37,10)
})}
function mero(x,y,s,r=0){tr(x,y,r,s,()=>{
path('M-28 2 C-32 -29 27 -27 32 2 Q34 21 7 22 Q-21 24 -28 2',rad(-10,-12,48,'#eeffef','#69c8c4','#2488a0','#16335c'),'#bef7d5',1.8);nuc(-7,0,11);dot(23,1,4,gold);grains(4,0,22,16,13)
})}
function cell(x,y,r,n=true){bead(x,y,r,['#bff9cb','#41b69e','#167382','#173548']);tr(x,y,0,r/100,()=>{cache('gran',206,206,()=>grains(103,103,99,99,480),-103,-103);if(n)nuc(0,0,35)})}
function cluster(q,t,pak=0,burst=0,base=1){tr(0,0,0,base,()=>{
fade(1-burst,()=>cell(0,0,130,false))
function f(x,y,s,l,num){
if(l===4){if(true){let a=Math.atan2(y,x);let X=x+cos(a)*burst*(165+R(num)*394),Y=y+sin(a)*burst*(160+R(num)*331);
fade(1-pak,()=>nuc(X,Y,13));fade(pak,()=>mero(X,Y,.76,a+.12*sin(t+num)))}
return}
let h=e(q,l*.24,l*.24+.21),a=l%2?PI/2:0
if(!h){nuc(x,y,25-l*3);return}
for(let j of [-1,1])f(x+j*cos(a)*s*h,y+j*sin(a)*s*h,l%2?s/2:s,l+1,num*2+(j>0?1:0))
}
f(0,0,47,0,0)
})}
function liver(){cache('liver',1280,470,()=>{
tr(640,226,0,1,()=>{for(let i=-2;i<3;i++)for(let j=-1;j<=1;j++)tr(i*432,410*j+(i%2)*170,0,1,()=>{
path('M-244 -103 Q-196 -230 54 -203 Q242 -197 251 -14 Q242 173 99 207 Q-81 239 -193 150 Q-277 65 -244 -103',rad(-38,-46,310,'#e3a395','#b76662','#752f4c','#190f29'),'#ffc495',4);
grains(0,0,228,196,900,7,1.7);nuc(-143,-52,64);nuc(-138,-36,13)
for(let j=0;j<47;j++){let x=R(j)*353-183,y=R(j+50)*308-148;if((x+143)**2+(y+52)**2>5250)oval(x,y,11,4,'#ffb87150','#672741',1,j)}
})})
},-640,-226)}
function wall(){for(let i=-4;i<=4;i++){tr(0,i*61,0,1,()=>{box(-97,-30,194,60,23,lin(-95,0,90,0,'#ffd997','#be6e60','#914465','#edac72'),'#ffce9b',2);nuc(18,0,19);grains(0,0,87,26,64);for(let j=0;j<11;j++)line(-97,j*4-20,-109,j*4-20,'#ffdf9e',2)})}}
function bug(t,x,s){tr(x,-20,0,s,()=>{oval(0,172,317,26,'#010d1d66');path('M-400 169 Q-153 146 50 164 T401 157 L400 314 H-400Z',lin(0,153,0,270,'#ffe4b2','#b36451','#602738','#441b37'));insect(A.g,t)})}
function male(x,y,t){tr(x,y,0,1,()=>{for(let j=0;j<2;j++){let d='M-10 0';for(let i=1;i<92;i++)d+=' L'+(-10-i*2)+' '+(sin(i*.119+t*5)*25*i/92);path(d,null,j?white:aqua,j?1:5)}oval(0,0,26,7,mint);nuc(7,0,7)})}
function gam(x,y,q,c){tr(x,y,.3,1,()=>{fade(1-q*.76,()=>rbc(0,0,.61));cell(0,0,38+61*q,false);oval(-12,0,27+14*q,28+17*q,c+'8a');nuc(-12,0,23);for(let i=0;i<13;i++)dot(cos(i*2.4)*q*68,sin(i*2.4)*q*64,3,'#43293d')})}
if(modelsOnly) return {rbc,cluster,sp,mero};
return (v,p,t)=>{
let k=v.k,q=e(p,.09,.82),z=sin(t)*6
if(k==='intro'){blood(t);rbc(285,0,.91);tr(285,0,0,1,()=>cluster(q,t,e(p,.74,.95)));bug(t,-287,1);label('أنثى الأنوفيلس',-253,195,gold);label('طفيل داخل كريّة دم إنسان',292,196,aqua)}else if(['skin','gut'].includes(k)){bug(t,-256,1.09);label('أنثى بعوضة الأنوفيلس',-264,193,gold)
tr(353,0,0,1,()=>{dot(0,-10,189,rad(-20,-80,295,'#722e3a','#40172d','#081725'),gold,3);A.g.save();A.g.beginPath();A.g.arc(0,-10,186,0,TAU);A.g.clip();blood(t);if(k==='gut'){gam(0,-18,q,pink)}else for(let i=0;i<6;i++)sp(156*cos(t*.4+i),i*54-138,.83,sin(i+t*.4),t+i);A.g.restore();label(k==='gut'?'طور مشيجي في الدم':'إسبوروزويتات في الدم',0,192,aqua)})
if(k==='gut')arrow(140,0,75,0,t*.5);else arrow(75,0,140,0,t*.5)
}else if(k==='key'||k==='last'){for(let i of [-1,1]){tr(i*275,0,0,1,()=>{cell(0,0,146,false);nuc(0,0,100);for(let a of [-1,1]){chrom(i>0?0:-29,a*34,.12*sin(t),a>0?14:21,aqua,false);if(i<0)chrom(29,a*34,-.12*sin(t),a>0?14:21,gold,false)}label(i>0?'ن  •  أحادي':'٢ن  •  ثنائي',0,187,i>0?aqua:gold)})}
if(k==='last'){arrow(106,-50,-104,-50,t*.37,gold);txt('إخصاب',0,-85,28,gold);arrow(-104,53,106,53,t*.37);txt('ميوزي',0,94,28,aqua)}else label('رسم تمثيلي',0,-166,white)
}else if(['liver','split','pack','check'].includes(k)){liver();tr(64,0,0,1,()=>{
if(k==='liver'){fade(1-e(p,.57,.84),()=>sp(493*(1-e(p,.09,.62)),z,1,.1,t));fade(e(p,.55,.77),()=>cell(0,0,27+45*e(p,.6,.97)))}
else cluster(k==='pack'?1:q,t,k==='pack'?e(p,.04,.48):0,k==='pack'?e(p,.53,.96):0)
});call('نواة الخلية الكبدية',-394,-145,-147,-57,gold);if(k!=='pack')call('الطفيل',352,117,k==='liver'?64+493*(1-e(p,.09,.62)):112,k==='liver'?z:43,aqua);
if(k==='pack')label('ميروزويتات',359,-141,aqua);if(k!=='liver')label('أعداد النوى تمثيلية',-364,177,white)
}else if(['blood','rings','rupture'].includes(k)){blood(t);let b=k==='rupture'?e(p,.23,.76):0;fade(1-b,()=>rbc(0,0,.94,.18*t))
if(k==='blood'){mero(445*(1-q),z,1.6,-2.99);call('ميروزويت',394,-129,445*(1-q),z,gold);call('كريّة دم حمراء',-383,112,-128,76,pink)}
if(k==='rings'){let h=e(p,.15,.32);fade(1-h,()=>{dot(0,0,47+q*36,null,mint,14);nuc(-37,-34,18)});fade(h,()=>cluster(e(p,.3,.75),t,e(p,.74,.95)));label(p<.25?'صورة حلقية':p<.76?'تعدد النوى':'تجزؤ السيتوبلازم',362,0,gold)}
if(k==='rupture'){for(let i=0;i<25;i++){let a=i*2.4,x=cos(a)*(193+197*b),y=sin(a)*(193+197*b);fade(b*(1-b)*3,()=>oval(x,y,22,5,pink,null,1,a+1.57))}cluster(1,t,1,b);label('ميروزويتات جديدة',365,-147,aqua)}
}else if(k==='fever'){for(let i=0;i<3;i++){let x=-375+i*375;let f=e(p,.05+i*.3,.24+i*.3);tr(x,-48,0,.54,()=>{fade(1-f,()=>rbc(0,0,1));cluster(1,t,1,f*.36)});label(['اليوم الأول','بعد يومين','بعد أربعة أيام'][i],x,102,gold);}label('أعراض النوبة    •    ارتفاع الحرارة    •    الرعشة    •    العرق الغزير',0,180,white,900,29)
}else if(k==='precursor'||k==='question'){blood(t);for(let a of [-1,1]){gam(a*235,z*a,q,a<0?gold:pink);label(a<0?'طور مشيجي مذكر':'طور مشيجي مؤنث',a*235,172,a<0?gold:pink)}}
else if(k==='fusion'){let a=e(p,.06,.55),b=e(p,.54,.82);cell(133,0,117,false);fade(1-b,()=>male(mix(-258,112,a),z*(1-a),t));nuc(160-b*27,0,27+22*b);if(p<.53){label('مشيج مذكر  •  ن',-275,-146,gold);label('مشيج مؤنث  •  ن',165,174,pink)}else label(b<.96?'اتحاد النواتين':'لاقحة  •  ٢ن',137,177,gold)}
else if(k==='motile'){wall();let x=mix(-366,352,e(p,.24,.94)),a=e(p,.04,.28);tr(x,z,-.16,1,()=>{oval(0,0,72+41*a,72-43*a,rad(-20,-22,119,'#dbffc1','#369d99','#11506d'),'#f3efb4',2);nuc(-13,0,23)});label('تجويف المعدة',-338,-168,gold);label('خارج المعدة',335,-168,aqua);label('جدار المعدة',0,190)}
else if(k==='reduction'){meiosis(p,false);label('تمثيل صبغي مبسّط',-417,-140,white);label('داخل كيس البيض',396,14,mint)}
else if(k==='cyst'||k==='saliva'){tr(-329,0,0,1,wall);let b=k==='saliva'?q:0;fade(1-b*.9,()=>cell(-56,0,183,false));let f=k==='saliva'?1:e(p,.47,.92);tr(-56,0,0,1,()=>fade(1-f,()=>cluster(.52+.48*e(p,.03,.52),t)));
for(let i=0;i<32;i++){let a=i*2.4,r=145*Math.sqrt((i+1)/32);fade(f,()=>sp(-56+cos(a)*r+b*(400+R(i)*120),sin(a)*r+z,.39,a+t*.14,t))}
if(k==='saliva'){for(let i=-1;i<2;i++)oval(433,i*91,117,46,'#c8987486','#ffd5ae',2,i*.2);label('الغدد اللعابية',412,-178,gold)}else call('كيس البيض',371,-128,105,-72,gold);
label('جدار المعدة',-377,181)}
else if(k==='compare'){sp(281,z,2.76,.16,t);mero(-280,z,3.4,.31);label('إسبوروزويت',280,148,aqua);label('ميروزويت',-280,148,gold);txt('إلى الكبد',280,-138,31);txt('إلى كريّات الدم',-280,-138,31)}
else if(k==='cycle'){for(let i=0;i<3;i++){let x=390-i*390;tr(x,0,0,.79,()=>{if(!i){rbc(0,0,.79);cluster(.8,t,1)}if(i===1){cell(34,0,84);male(-90+sin(t)*28,0,t)}if(i===2){cell(0,0,164,false);for(let j=0;j<16;j++)sp(106*cos(j*2.4),98*sin(j*2.4),.47,j+t*.2,t)}});
label(['التقطع','اتحاد الأمشاج','التكاثر بالجراثيم'][i],x,179,i===1?gold:aqua);txt(i===0?'الإنسان':'البعوضة',x,-168,29);if(i<2)arrow(x-139,0,x-250,0,t*.54)}}}
}

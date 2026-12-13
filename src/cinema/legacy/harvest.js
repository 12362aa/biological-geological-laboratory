import fruits from "./fruits.js";
import bloom from "./bloom.js";
export default A=>{
const {tr,txt,label,call,arrow,fade,path,dot,oval,line,box,grains,bead,rad,lin,e,mix,R,S,white,aqua,gold,pink,TAU}=A,{cos,sin,PI}=Math
const leaf='#c6ec93'
function guide(s,x,y,X,Y,c,p){line(x,y,X,Y,'#14141ed0',4);call(s,x,y,X,Y,c);dot(X,Y,6+3*sin(p*2),null,'#1a1529',2.5);dot(X,Y,6+3*sin(p*2),null,c,1.7)}
function plant(q,ripe,t){
 path('M0 197 Q-31 65 16 -164',null,'#375239',12);path('M-3 197 Q-34 65 13 -164',null,'#aed965',4)
 for(let i=0;i<6;i++){
 let a=i%2?1:-1,y=122-i*46,x=-12+17*(i/6)**2
 tr(x,y,a*(-.7+q*.92+.024*sin(t+i)),a*(1.1-.068*i),()=>{
 let d='M0 0 C54 -40 87 -65 159 -12 Q87 65 0 0'
 path(d,lin(4,-35,114,45,'#446939','#aec94e','#427b3d'),'#c6e589')
 fade(q,()=>path(d,lin(4,-35,114,45,'#775131','#e5bc48','#9f6c37')))
 line(0,0,150,-11,'#dcec92',2);for(let j=1;j<9;j++)for(let h of [-1,1])line(j*14,-j,20+j*14,-j+h*22,'#ecfcb880',1)
 },1-.05*i)
 if(i<3){let X=x+a*(46+16*i),Y=y-49;line(x,y-30,X,Y-16,'#98b845',4)
 tr(X,Y,0,.33+ripe*.71,()=>{bead(0,0,32,['#f2f994','#9bc861','#396426']);fade(ripe,()=>bead(0,0,32,['#ffd984','#f45519','#a32920','#721c1a']));path('M-19 -24 L-5 -32 L0 -36 L14 -28 L18 -19 L1 -26 L-8 -20 L-5 -26Z','#648328')})}}
}
function fruitGrowth(q,seeds){
 oval(0,2,129,145,rad(-58,-83,227,'#ffea95','#eca744','#b45928','#7b2e1b'),'#ffcb70',4)
 oval(0,0,116,134,rad(-52,-60,193,'#fffac1','#ffc853','#d88739'),'#fff7bf',2)
 grains(0,0,114,127,600)
 if(seeds){oval(0,0,78,105,rad(-13,-26,127,'#ffebac','#e4a24c','#a7582b'),'#fff38f',2)
 for(let i of [-1,1])for(let j=-1;j<=1;j++)tr(28*i,j*59,-.37*i,1,()=>{
 oval(0,0,17,25,lin(-16,0,19,0,'#683822','#d67524','#471e0e'),'#fff0b9',2)
 oval(0,0,12,19,'#ffe78b','#94592c',2);oval(i*5,6,4,11,'#91b047')})}
}
return(v,p,t,i)=>{
 const k=v.k,q=e(p,.08,.91),b=e(p,.45,.82),f=(name,x,y,s,a=0)=>tr(x,y,a,s,()=>fruits(A.g,name,t)),flower=(x,y,s,w=0,a=0)=>tr(x,y,a,s,()=>bloom(A.g,t,{wilt:w}))
 if(['seeds','castor','dissect'].includes(k)){
 let cast=k==='castor',test=k==='dissect',ans=test?e(p,.41,.53):e(p,.08,.22)
 for(let a of [-1,1]){
 let x=283*a,s=1.02+.116*(a<0?q:1-q)
 f(a<0?'bean':cast?'castor':'maize',x,4,s)
 label(a<0?'الفول':cast?'الخروع':'الذرة',x,-184,gold)
 fade(ans,()=>{if(a<0){guide('فلقة',-490,-80,x-55*s,-35,leaf,t);guide('فلقة',-91,41,x+49*s,0,leaf,t);label('غير إندوسبرمية',x,199,leaf)}
 else{guide('إندوسبرم',497,-80,x+(cast?59:43)*s,-32,aqua,t);guide(cast?'فلقتان رقيقتان':'جنين',95,52,x+(cast?-16:33)*s,cast?-11:61*s,leaf,t);label('إندوسبرمية',x,199,aqua)}})
 if(test){let y=mix(-144,139,e(p,.07,.58));fade(1-e(p,.54,.62),()=>{box(x-132,y-17,264,22,0,lin(0,y-18,0,y+4,'#95fbff00','#73daff76'));line(x-132,y,x+132,y,aqua,2)})}
 if(k==='seeds'){let h=e(p,a>0?.04:.46,a>0?.53:.9);for(let j=0;j<9;j++){let a0=j*2.4,r=53-43*h
 fade(sin(PI*h),()=>dot(x+(a>0?28*h:51*(j%2?1:-1))+cos(a0)*r,67*h+sin(a0)*r,4,'#fffce7','#a76a22'))}}
 }
 }else if(k==='grain'){
 for(let j=0;j<3;j++){let x=390-390*j,s=1+.1*sin(t*.53-j)
 f(['wheat','maize','datecut'][j],x,1,s);label(['حبة قمح','حبة ذرة','ثمرة بلح'][j],x,-186,white)
 if(j<2){guide('التحام',x+135,95,x+(j?88:65)*s,-13,gold,t)}
 else{guide('البذرة',-534,63,x-8,11,aqua,t);guide('جدار الثمرة',-209,-58,x+55*s,11,leaf,t)}}
 label('ثمرة ببذرة واحدة',-393,198,leaf);label('يلتحم الغلافان في الحَبّة',199,198,gold)
 }else if(k==='coat'){
 tr(303,0,0,1,()=>{
 oval(0,0,118,148,rad(-36,-50,172,'#faea96','#d7bc49','#688943'),'#99d962',4)
 oval(0,0,103,133,'#fff9be','#b2af51',4);oval(0,0,78,112,'#e0e690','#7c9f4a',3)
 box(-7,115,14,45,4,'#221f35');guide('غلافان',-168,-134,-86,-74,leaf,t)})
 arrow(127,-4,-98,-4,t*.36)
 let s=1.05+.1*q
 f('bean',-290,-20,s)
 guide('القصرة',-517,-111,-290-115*s,-26,gold,t)
 let x=-290,y=-20+127*s;dot(x,y,7,'#402413','#e5ce75',2)
 guide('النقير',-467,142,x,y,gold,t)
 fade(e(p,.34,.51),()=>{for(let i=0;i<3;i++){
 let h=(t*.38+i/3)%1;fade(sin(h*PI),()=>bead(x+12*sin(h*PI*2),y+93-150*h,8,['#efffff','#77e3fa','#2c7da5']))}})
 label('بويضة',303,199,white);label('دخول الماء',-119,196,aqua)
 }else if(k==='wilt'){
 let d=e(p,.07,.56)
 flower(297,-14,.93,d);label('المبيض',297,201,gold)
 tr(-245,0,0,1,()=>{
 oval(0,0,112,175,rad(-30,-60,245,'#ffffcc','#84b77d','#25664f'),'#f6eea5',3)
 oval(0,0,85,148,'#243648','#ffdc83',3)
 let h=e(p,.49,.88)
 for(let a of [-1,1])for(let j=-1;j<=1;j++){if(a>0&&j===0)continue
 fade(1-h,()=>bead(j*38,110*a-10*j*j*a,20-13*h,['#fff8b2','#d88269','#a12e4c']))}
 bead(0,96,22+6*h,['#f5ffd4','#aeca4e','#316328'])
 for(let i=0;i<14;i++)bead(58*cos(i*2.4)*Math.sqrt(i/13),53*sin(i*2.4)*Math.sqrt(i/13),6+4*h,['#fff8da','#ffc577','#c97325'])
 fade(1-h,()=>{guide('خلايا سمتية',-224,-111,-39,-103,pink,t);guide('مساعدتان',-220,118,-38,99,pink,t)})
 guide('لاقحة',203,72,0,94,leaf,t)
 });label('داخل الكيس الجنيني',-254,200,aqua)
 }else if(k==='fruit'){
 flower(348,-43,.8,1)
 guide('جدار المبيض',452,-103,378,11,leaf,t)
 guide('بويضة',475,118,361,30,gold,t)
 arrow(235,0,74,0,t*.32)
 let s=.38+.78*q
 tr(-195,0,0,s,()=>fruitGrowth(q,true))
 guide('غلاف الثمرة',-485,-125,-195-121*s,-26*s,gold,t)
 guide('غلاف البذرة',-465,72,-195-44*s,0,aqua,t)
 label('ثمرة في قطاع طولي',-197,201,white)
 }else if(k==='remain'){
 for(let j=0;j<4;j++){
 let x=450-j*300,z=Math.sin(e(p,j*.205,.3+j*.205)*PI),s=.81+.17*z
 f(['pomegranate','eggplant','date','pumpkin'][j],x,11,s)
 label(['الرمان','الباذنجان','البلح','القرع'][j],x,181,white)
 guide(['الكأس والأسدية','الكأس','الكأس','التويج'][j],x,-177,x+[21,22,16,12][j]*s,11+[-117,-83,-111,-104][j]*s,j===3?pink:leaf,t)
 if(j===0)dot(x+1,11-130*s,11,null,gold,2)
 }
 }else if(['apple','seedless','test1'].includes(k)){
 let test=k==='test1',ap=k!=='seedless',h=test?e(p,.52,.59):e(p,.13,.28)
 f(ap?'apple':'banana',282,1,1.09+.07*q)
 label(ap?'التفاح':'الموز',282,200,gold)
 if(ap)fade(h,()=>{guide('لحم التخت',501,-96,372,-18,leaf,t);guide('بذور',82,104,260,15,gold,t)})
 if(k==='apple'){flower(-323,-28,.83,0);guide('التخت',-514,136,-323,77,leaf,t);arrow(-112,4,68,4,t*.3)}
 else{f(test?'banana':'pineapple',-296,0,1.12+.045*sin(t*.43));label(test?'الموز':'الأناناس',-296,199,gold)
 fade(h,()=>label('إثمار عذري',-295,-182,aqua))
 if(test)fade(h,()=>label('ثمرة كاذبة',283,-182,pink))}
 }else if(k==='auxin'){
 flower(339,3,.87)
 for(let i=0;i<5;i++){let u=e(p,i*.047,i*.047+.23);bead(335+90*(1-u)+i*4,-197+42*u,6,['#fff6ab','#efbd46','#794223'])}
 fade(e(p,.17,.35),()=>{guide('انتقال حبوب اللقاح',90,-157,343,-147,gold,t)
 arrow(219,1,-112,1,t*.32,leaf);label('تنبيه النمو',39,58,leaf)})
 let s=.33+.72*q
 tr(-302,0,0,s,()=>fruitGrowth(q,false));label('نمو المبيض',-302,198,gold)
 }else if(k==='experiment'||k==='induce'){
 let result=k==='induce',h=result?1:e(p,.46,.87)
 for(let a of [-1,1]){
 let x=300*a
 label(a>0?'غياب التنبيه':'وجود التنبيه',x,-181,a>0?pink:leaf)
 if(a>0){fade(1-.45*h,()=>flower(x+44*h,9+42*h,.72-.11*h,.82*h,.92*h))}
 else{fade(1-e(h,.19,.48),()=>flower(x,9,.72,h*2));fade(e(h,.14,.41),()=>tr(x,31*(1-h),0,.25+.77*h,()=>fruitGrowth(h,false)))
 if(!result)fade(e(p,.13,.3)*(1-e(p,.53,.75)),()=>{let w=t*.45%1;dot(x,58,48+74*w,null,leaf,3)})}
 label(h>.75?(a>0?'ذبول':'ثمرة بلا بذور'):'لا إخصاب',x,202,h>.75?(a>0?pink:leaf):white)
 }
 if(!result)fade(1-e(p,.41,.55),()=>txt('توقّع',0,-82,32,white));else{let b=e(p,.33,.74);fade(b,()=>{label('تنبيه دون إخصاب',0,-91,leaf);txt('استجابة المبيض',0,50,23,leaf)})}
 }else if(k==='growth'){
 tr(254,0,0,.91,()=>plant(0,.1,t));arrow(55,0,-65,0,t*.4)
 tr(-254,0,0,.91,()=>plant(e(p,.45,.92),e(p,.07,.67),t))
 label('نمو خضري',254,-187,leaf);label('نضج الثمار',-254,-187,gold)
 fade(b,()=>label('قد يضعف النمو الخضري',-254,203,pink))
 }
}
}

import fern from "./fern.js";
export default A=>{
const {cache,call,label,line,dot,oval,bead,path,fade,tr,lin,rad,grains,TAU,R,e,mix,white,mint,aqua,gold,pink}=A
const {sin,cos,PI,sqrt,abs,min,max}=Math
function sprite(k,w,h,f){cache('fg:'+k,w,h,()=>tr(w/2,h/2,0,1,f),-w/2,-h/2)}
function clip(d,f){let g=A.g;g.save();g.clip(new Path2D(d));f();g.restore()}
function nucleus(x,y,s){tr(x,y,0,s,()=>sprite('n',72,72,()=>{
 bead(0,0,33,['#fff4cb','#ffa583','#a83946','#510f31'])
 dot(-5,5,10,'#6b193c','#ffb178',1.4)
 grains(0,0,31,31,198,22,.77)
}))}
function granule(x,y,s,a){tr(x,y,a,s,()=>sprite('sp',35,28,()=>{
 oval(0,0,15,11,rad(-2,-4,20,'#ffefac','#cd884d','#804323','#3c2518'),'#ffcd7a',1)
 for(let i=-2;i<=2;i++)path('M-12 '+(i*2.9)+' q12 '+(i*3)+' 24 0',null,'#43221284',1.2)
 oval(-5,-5,5,2.5,'#fff8bc77',null,0,-.22)
}))}
function substrate(){tr(0,175,0,1,()=>sprite('flour',1280,190,()=>{
 let b=x=>8*cos(x*.019)+8*sin(x*.011)
 let d='M-644 110 V0';for(let x=-644;x<=644;x+=14)d+=' L'+x+' '+(b(x)-3*R(x))
 path(d+' H648 V110 Z',lin(0,-17,0,111,'#fce7aa','#ad713a','#31221d'))
 for(let i=0;i<740;i++){let x=R(i)*1278-639,y=b(x)+R(i+523)*87,s=R(i+923)*16+1;
 oval(x,y,s,s*.47,i%2?'#5a2e2379':'#ffd0876b','#e9bd806b',1,R(i+3)-.5)}
 for(let i=0;i<470;i++){let x=R(i)*1400-700,y=b(x)+R(i+47)*55-10;
 path('M'+x+' '+y+' q'+(44*R(i+23))+' '+(-44*R(i+911))+' '+(54*R(i+67))+' -21 t49 11 q50 -22 90 0',null,['#deebd258','#fff5dc69','#bdcaa743'][i%3],.8+R(i+2)*1.8)}
}))}
function mould(p,t){
 substrate()
 for(let j=0;j<12;j++){let x=j*105-551,h=56+R(j+4)*88
 fade(.35,()=>tr(x,139,.18*sin(j+1+.35*t),1,()=>{
 path('M0 4 Q-19 -25 0 -'+h,null,'#e7eed4',3.7)
 dot(0,-h,.21*h,rad(-5,-h-8,.29*h,'#f0d8b0','#786b55','#1f1c1f'),'#ecd9b7',1.7);grains(0,-h,h*.19,h*.19,35)
 }))}
 for(let [x,h,r,a] of [[428,200,62,.16],[265,255,69,.04],[-270,132,42,-.28],[88,225,105,-.23]]){
 let sway=a+.025*sin(t*1.3+x)
 tr(x,149,sway,1,()=>{
 let stem='M-6 2 Q17 '+(-h*.45)+' 0 '+(-h+14),active=r===105,q=active?e(p,.32,.48):0
 path(stem,null,'#fff5ce',r*.20);path(stem,null,'#9d975f',r*.14);path(stem,null,'#cee2bd',r*.066)
 tr(0,-h,0,r/100,()=>{
 fade(1-q,()=>dot(0,0,100,rad(-25,-29,154,'#faf3dc','#968260','#473724','#221f1a'),'#ffefd7',3.1))
 path('M-8 105 Q-10 76 -43 49 Q-84 -41 0 -60 Q81 -55 48 41 Q12 78 8 109',lin(-61,0,56,0,'#857344','#eee7ac','#c3ad7c','#5a563b'),'#e8ddae',2)
 if(active){
 for(let i=0;i<68;i++){
 let ang=2.39996*i,dist=11.26*sqrt(i),u=e(p,.338+.19*R(i+1),.92+.23*R(i)),sx=dist*cos(ang),sy=dist*sin(ang)
 let dx=-u*(404+R(i+34)*466),dy=u*(-38+R(i+87)*253)+sin(t+i)*16*u
 granule(sx+dx*cos(sway)+dy*sin(sway),sy+dy*cos(sway)-dx*sin(sway),.72+.19*R(i+4),ang+t*u)
 }
 }
 fade((1-q)*(active?.48:.97),()=>sprite('hood',210,210,()=>{
 dot(0,0,100,rad(-34,-37,141,'#ffe6b6','#826f52','#27201b','#140f12'),'#f8db9d',2)
 grains(0,0,98,98,3300,335,1.68)
 oval(-34,-53,31,13,'#fff9e333',null,0,-.52)
 }))
 })
 })}
 call('حافظة جرثومية',437,-169,318,-115,gold)
 call('حامل الحافظة',409,36,281,36,mint)
 fade(1-e(p,.33,.47),()=>call('جراثيم داخل الحافظة',-321,-142,-30,-106,gold))
 fade(e(p,.46,.58),()=>label('جراثيم يحملها الهواء',-338,-155,gold))
 label('فطر عفن الخبز',0,200,white)
}
function body(){sprite('body',422,372,()=>{
 oval(0,0,203,179,rad(-56,-109,274,'#ffe4a0','#b27338','#623319','#412219'),'#ffd782',4)
 for(let i=0;i<98;i++){let u=i*TAU/98
 tr(187*cos(u),165*sin(u),u-.07,.96,()=>{path('M-15 -4 Q0 -9 14 1',null,'#1a1010a8',4);path('M-15 -1 Q0 -6 14 4',null,'#fff0b592',2)})}
 oval(0,0,173,151,'#431f15','#efa366',4)
 oval(0,0,161,141,rad(-52,-56,209,'#fcf7bb','#d9ce72','#a5884b','#66522b'),'#ffe5a5',3.2)
 grains(0,0,154,134,920,755,1.7)
 for(let i=0;i<102;i++){let u=i*2.4,b=.095*sqrt(i),x=147*b*cos(u),y=126*b*sin(u),s=R(i)*8+1
 dot(x,y,s,rad(x+2,y-2,1.3*s,'#ffffbf','#dbd982','#ad773c'),'#fff1b9aa',1)}
 oval(-48,-104,43,12,'#fffbe660',null,0,-.28)
})}
function spore(p,t){
 let y=5*sin(t*.98)
 for(let i=0;i<24;i++){let x=563-i*48+12*sin(t*.52+i),v=169*sin(i*2.45)+9*cos(t+i)
 fade(.34,()=>granule(x,v,.43+R(i)*1.08,t*.26+i))}
 tr(0,y,.03*sin(t*.56),.87+.12*e(p,.03,.47),()=>{
 body();nucleus(6+3*cos(t),0,1.29)
 })
 for(let [s,x,Y,X,a,c,start] of [['جدار سميك',383,-120,171,-54,gold,.06],['سيتوبلازم قليل الماء',-396,-5,-108,2,mint,.21],['نواة',375,95,14,0,pink,.36]]){
 fade(e(p,start,start+.13),()=>call(s,x,Y,X*(.87+.12*e(p,.03,.47)),a+y,c))}
 label('جرثومة واحدة مكبّرة',0,205,white)
}
function sprout(p,t){
 let w=e(p,.03,.27),z=e(p,.3,.94),r=.37+.18*w,x=405
 for(let i=0;i<17;i++){let a=i*.3858,v=e(p,.01+R(i)*.07,.16+.09*R(i)),k=mix(194,67,v)
 fade(1-v,()=>bead(x+k*cos(a),k*sin(a),3+R(i+3)*7,['#ecffff','#56cdde','#1c86b3']))}
 tr(x,0,0,r,()=>{
 body()
 let s=e(p,.19,.28)
 fade(s,()=>path('M-160 -45 L-186 -24 L-178 3 L-199 21 L-184 36 L-156 59',null,'#3d2634',6+11*s))
 })
 let f=u=>[339-876*u,51*sin(7*u)+11*sin(u*18)]
 function grow(fn,z,k,seed){
 if(z<=0)return
 let d='';for(let j=0;j<=35;j++){let [x,y]=fn(j*z/35);d+=(j?' L':'M')+x+' '+y}
 path(d,null,'#ffefc3',k+3);path(d,null,'#afad68',k);path(d,null,'#e3dfa2',k*.77)
 for(let j=0;j<seed*z;j++){let [x,y]=fn(j/seed)
 dot(x+4*sin(j),y+cos(j)*k*.37,1.2+R(j)*2.2,j%2?'#8d843d':'#fffddd')}
 }
 let branches=[[.24,-181,-175,1],[.49,-216,163,-1],[.63,-186,-75,1],[.85,-125,129,-1]]
 grow(f,z,47,163)
 for(let [u,l,h,b] of branches){
 let [X,Y]=f(u),v=e(z,u,u+.24),g=w=>[X+l*w,Y+h*w-16*b*sin(4*w)]
 grow(g,v,30,59)
 if(v>.34){let [x,y]=g((v-.34)*1.09);nucleus(x,y,.27*e(v,.34,.56))}
 }
 let level=e(p,.27,.39)+e(p,.45,.57)+e(p,.61,.73)
 for(let i=0;i<8;i++){
 let a=e(level,0,1),b=e(level,1,2),c=e(level,2,3)
 if(i%2&&!a||i%4>1&&!b||i>3&&!c)continue
 let u=((i%2)*a*.5+(i%4>1?1:0)*b*.25+(i>3?1:0)*c*.125)
 let [X,Y]=f(u*z*1.1),pull=e(level,0,.69)
 nucleus(u===0?x+1:mix(x,X,pull),Y,u===0?.54-.22*a:.31)
 }
 label(p<.24?'امتصاص الماء':p<.35?'تشقّق الجدار':p<.72?'انقسامات ميتوزية':'خيط فطري متفرّع',0,-184,gold)
 call('الجرثومة',416,163,x,76,mint)
 fade(e(p,.55,.67),()=>label('أنوية داخل الخيط',-344,182,pink))
}
function mushroom(p,t){
 tr(-317,-1,0,.78,()=>fern(A.g,t))
 label('الفوجير من السراخس',-317,201,mint)
 tr(258,-3,.06,1,()=>{
 sprite('cap',620,390,()=>{
 let d='M-283 -60 C-204 -188 -114 -192 -25 -188 C118 -187 212 -169 282 -61 C201 -20 50 -5 -88 -22 Q-231 -31 -283 -60Z'
 path(d,rad(-77,-169,301,'#fff2c9','#d49246','#8b4923','#532512'),'#ffdfa8',3)
 clip(d,()=>{
 for(let i=0;i<2850;i++){
 let x=584*R(i)-292,y=190*R(i+381)-201;
 oval(x,y,1+R(i+86)*4,1+R(i+428)*3,i%3?'#ffecc52c':'#381e1844',null,0,.3*sin(i))}
 for(let i=-80;i<=80;i++){let x=i*3.6;path('M'+x+' -63 l'+(-x*.09)+' -23',null,'#ffdfa629',3)}
 })
 oval(0,-57,282,60,lin(0,-121,0,6,'#b28863','#53301e','#ad7650','#48251d'),'#ffdfb1',4)
 for(let i=0;i<156;i++){
 let u=i*TAU/156,r=277+3*sin(i),x=cos(u)*r,y=-57+sin(u)*58,b=i%2?.36:.14
 path('M'+x+' '+y+' Q'+(x*.79)+' '+(y+12)+' '+(x*b)+' '+(-56+(y+57)*b),null,i%3?'#efc19d':'#995434',1.5+R(i)*1.36)
 }
 let stem='M-46 -58 C-19 59 -86 140 -58 173 Q2 199 41 171 C58 147 16 38 44 -58 Q2 -82 -46 -58'
 path(stem,lin(-66,0,56,0,'#786045','#d4b184','#fff1c7','#c29365','#6e4831'),'#ffdeb0',2)
 clip(stem,()=>{
 for(let i=0;i<79;i++){let x=R(i)*112-56
 path('M'+x+' -51 q5 80 -6 114 t-4 117',null,i%2?'#995f3056':'#fff8e33b',1.36)}
 grains(0,59,72,129,612,52)
 path(stem,lin(0,-63,0,-2,'#462516de','#683e1e00'))
 })
 })
 for(let i=0;i<69;i++){
 let s=(i%2?.18:.56)+R(i+6)*.19,q=e(p,s,s+.36)
 let x=(i%3===1?1:-1)*(77+R(i+45)*159),Y=-56+sqrt(1-(x/280)**2)*52
 fade(min(1,14*q,6*(1-q)),()=>granule(x+q*(21*cos(i)-38)+12*q*sin(t+i),Y+220*q,.2+.28*R(i+98),i+t*.8))
 }
 })
 label('عيش الغراب',245,201,gold)
 fade(1-e(p,.42,.54),()=>call('أسفل القبعة',-44,46,89,-37,gold))
 fade(e(p,.49,.62),()=>call('جراثيم تتحرّر',-21,101,130,59,gold))
}
function quiz(p,t){
 let q=e(p,.53,.90),a=e(p,.53,.76),z=e(p,.74,.88)
 line(0,-169,0,165,'#bbfff93d',2)
 label(p<.53?'أ  •  خلية أحادية':'إنبات جرثومة  •  ن',312,-177,gold)
 label(p<.53?'ب  •  خلية أحادية':'إخصاب  •  ن مع ن',-312,-177,mint)
 fade(e(p,.53,.61),()=>{
 let unit=e(p,.53,.82)
 for(let j=0;j<6;j++){
 let s=e(unit,j/7,j/7+.2);if(s>0){
 let u=(j+1)/7
 bead(mix(312+166*q,259+94*q,u),mix(54*q,59,u)-10*sin(PI*u),13*s,['#d3ee78','#86bd4e','#286628'])
 }}
 })
 tr(312+166*q,54*q,.15*sin(t*.7),1-q*.73,()=>{
 bead(0,0,84,['#fff9c8','#ffc64d','#bc6324','#56341b'])
 grains(0,0,79,79,431,8,1.4)
 for(let i=0;i<3;i++)line(0,0,68*cos(i*TAU/3),68*sin(i*TAU/3),'#975b23',5)
 })
 fade(e(p,.56,.78),()=>tr(259,28,.02*sin(t),.61*q,()=>sprite('pro',530,468,()=>{
 for(let i=-7;i<=7;i++)path('M'+i*9+' 51 q'+(10*i)+' 51 0 99 t'+(i*10)+' '+(56*R(i+17)),null,'#dcc887',2)
 let d='M0 -91 C-49 -247 -234 -153 -221 -32 Q-215 27 -28 138 Q0 159 29 138 C96 87 236 29 220 -68 C206 -179 58 -219 0 -91Z'
 path(d,rad(-104,-102,296,'#cdea79','#72bb41','#288948','#166850'),'#ceee9d',3)
 clip(d,()=>{
 for(let j=-14;j<12;j++)for(let i=-15;i<15;i++){
 let x=i*17+j%2*8.5,y=j*15
 let f='';for(let a=0;a<6;a++){let b=a*TAU/6+PI/6;f+=(a?' L':'M')+(x+10*cos(b))+' '+(y+10*sin(b))}
 path(f+'Z',i%2?'#ffec9222':'#3d9c3a21','#265e2b6b',1)
 dot(x+R(i*j)*6-3,y,2,'#186a3b7e')
 }
 grains(0,0,232,221,1808)
 })
 })))
 tr(-370+58*a,0,0,1,()=>{
 bead(0,0,91,['#fffcc7','#fdb955','#b26039','#643421'])
 grains(0,0,88,88,230)
 nucleus(-14+14*z,0,.67+.22*z)
 })
 let X=mix(-142,-284,a),Y=sin(t*2.6)*11*(1-a)
 fade(1-z,()=>tr(X,Y,PI+.1*sin(3*t),1.5,()=>{
 for(let j=0;j<16;j++){let a=j*.88,b=17-j*.82,x=cos(a)*b,y=sin(a)*b;path('M'+x+' '+y+' q-20 '+(15*sin(t*7+j*.55))+' -42 '+(8*sin(t*5+j*.65)),null,'#dffff799',1.3)}
 let d='M18 0';for(let i=1;i<=48;i++){let a=i*.37,r=18-i*.35;d+=' L'+(r*cos(a))+' '+(r*sin(a))}
 path(d,null,'#83e7dd',5)
 nucleus(1,0,.25)
 }))
 fade(e(p,.70,.77)*(1-z),()=>nucleus(X-18*z,0,.5))
 if(p>=.80){label('طور مشيجي  •  ن',312,193,gold);label('لاقحة  •  ٢ن',-312,193,mint)}
}
const scenes={mould,spore,sprout,mushroom,sporequiz:quiz}
return(v,p,t)=>scenes[v.k](p,t)
}

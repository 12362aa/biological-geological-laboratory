export default (A,modelsOnly=false)=>{
const {tr,fade,call,label,txt,line,dot,oval,bead,arrow,path,box,lin,rad,grains,chrom,cache,TAU,R,e,mix,white,gold,aqua,pink}=A;
const {sin,cos,sqrt,PI}=Math,green='#bbea85',purple=['#ffe3d4','#dd91ac','#954981','#31204a'],ink='#211b23';
const sprite=(k,x,y,w,h,fn)=>cache('hn-'+k,w,h,()=>tr(-x,-y,0,1,fn),x,y);
const clip=(d,fn)=>{A.g.save();A.g.clip(new Path2D(d));fn();A.g.restore()};
const stem=(d,c,w)=>path(d,null,c,w);
function wing(){
 sprite('wing',-6,-81,161,103,()=>{
 const d='M0 0 C36 -16 132 -119 148 -58 Q154 -24 109 -16 Q60 -8 0 0Z';
 path(d,lin(21,-16,131,-47,'#a6c8bb66','#dfecfa8a','#dbb7cc6c','#d2f7ffad'),'#cfd9c0',1.6);
 for(const p of ['M1 -1 Q50 -25 112 -35 T145 -64','M4 -2 Q76 -43 131 -62 L144 -63','M38 -11 Q60 -13 92 -24 L124 -30 L137 -35','M73 -29 L77 -40 L91 -48 L102 -34 L91 -23 L94 -13','M108 -54 L118 -45 L124 -31 L127 -21','M54 -20 L53 -28 L44 -29','M93 -48 L101 -65','M39 -12 L65 -25 L77 -26'])stem(p,'#624734bf',1.32);
 stem('M5 -3 Q56 -32 85 -53 T128 -75','#fff0c7e0',1.7);
 grains(107,-44,23,17,85,18,.5)
 })
}
function bee(x,y,s,t,type){
 const q=type==='queen',d=type==='drone',length=q?1.33:d?.95:.92;
 tr(x,y+5*sin(3*t),-.057+.037*sin(1.63*t),s,()=>{
   tr(-36,-27,-.33+.16*sin(28*t),.85,wing);
   function legs(sign){for(let i=0;i<3;i++){
     const j=i-1,m=sign===1?1:.83,b=(sign===1?0:13),x=-31+16*j,u=x+24*j+b,v=u+j*11-16,w=v+29*j+6;
     tr(0,0,0,1,()=>{
       const col=sign===1?'#533420':'#382a26';
       line(x,12,u,38,col,9);line(u,38,v,70+sin(t*5+i)*6,col,i===2?12:7);
       line(u,38,v,70+sin(t*5+i)*6,'#d09546',2.5);
       line(v,70+sin(t*5+i)*6,w,87,col,5);
       stem('M'+w+' 87 l-8 4 -7 -2','#d4a066',1.6);
     },m)
   }}
   legs(-1);
   tr(0,1,.04*sin(3*t),length,()=>sprite('abdomen'+type,-16,-50,166,112,()=>{
     const shape=d?'M-8 -6 C8 -48 85 -53 118 -14 C151 26 104 58 56 48 Q-4 39 -8 -6Z':'M-9 -5 C15 -56 107 -25 139 11 Q79 78 8 26Z';
     path(shape,lin(0,-46,0,56,'#dbc684','#4d3120','#9a4f15','#2d1d13','#181b22'),'#f9d593',1.5);
     clip(shape,()=>{
       for(let j=0;j<5;j++){
         let b=12+27*j;
         path('M'+b+' -50 q-39 45 14 108 h'+(q?'11':'16')+' q-55 -62 -15 -108Z',lin(0,-42,0,53,'#ffd677',q?'#c87935':'#ffa82b','#96501f','#61341a'),'#ffe3a680',1.2);
         stem('M'+(b+2)+' -50 q-39 45 14 108','#ffd79099',2);
       }
       grains(66,5,88,58,1100,34,.65);
       oval(64,-19,65,15,'#fffbd142',null,0,.14)
     })
   }),1);
   sprite('beeface'+type,-128,-55,160,110,()=>{
     oval(-32,-2,48,40,rad(-48,-31,79,'#f3d386','#915021','#382529','#241718'));
     for(let j=0;j<860;j++){
       const a=TAU*R(j+112),r=sqrt(R(j))*1.03;
       let x=-32+44*cos(a)*r,y=-2+38*sin(a)*r;
       line(x,y,x+4+4*cos(a)*r,y+1+5*sin(a),['#ffdf8a95','#71321690','#33191d66','#ffc54a8b'][j%4],.7+1.6*R(j+298))
     }
     oval(-90,2,27,31,rad(-108,-14,43,'#be8146','#4f3023','#191621'),'#a07144',2);
     path('M-114 10 Q-117 25 -99 38 L-95 15','#573325','#bf7842');
     tr(-91,-6,.18,1,()=>{
       oval(0,0,d?23:15,d?28:21,rad(-6,-10,31,'#798790','#29222a','#0d1220'),'#ceb28a',1.4);
       grains(0,0,d?20:13,d?25:18,150,7,.47);oval(-6,-10,4,6,'#ffffffa8',null,0,.42)
     })
   });
   for(let i of [-1,1])tr(-106,-16,.13*sin(4*t+i),1,()=>stem('M0 0 Q-18 '+(-19+i*8)+' -23 -20 L-45 '+(-9+i*12),'#c69658',2.4));
   legs(1);
   tr(-33,-25,-.088+.236*sin(28*t+.45),1.03,wing)
 })
}
function hexegg(x,y,r,t){
 tr(x,y,0,r/95,()=>sprite('comb',-113,-113,226,226,()=>{
   for(let a=108;a>67;a-=6){
     let d='';for(let j=0;j<6;j++)d+=(j?' L':'M')+(a*cos(j*PI/3))+' '+(a*sin(j*PI/3));
     path(d+'Z',rad(11,14,a*1.3,'#2c1a19','#6d3719','#a9672f'),a>100?'#ecaf55':'#ffc04149',4)
   }
   grains(0,0,78,61,310,34,.62);
   oval(0,4,24,57,rad(-7,-25,75,'#fffdf3','#f3ebdd','#efda8a','#9c6b38'),'#fff4c3',1.7,.21);
   oval(-6,-9,5,33,'#ffffff85',null,0,.21);grains(0,0,18,44,110,1,.59)
 }))
}
function aph(x,y,s,t){
 tr(x,y,.04*sin(.74*t),s,()=>{
   sprite('underleaf',-203,43,400,99,()=>{
     path('M-193 97 Q-83 36 190 66 Q36 140 -193 97',lin(0,56,0,116,'#c9e369','#7eb339','#3b7b33','#133e34'),'#cef891',1.8);
     for(let i=-5;i<6;i++)stem('M'+(i*28)+' '+(80-i*2)+' l35 '+(i%2?-14:19),'#bdde65a3',1.4);
     stem('M-189 96 Q-72 84 186 66','#d4ed758e',3)
   });
   for(let i=0;i<6;i++){
     const j=i%3-1,x=-26+24*j,y=45+3*sin(t*3+i);
     stem('M'+x+' 13 l'+(j*35+11*(i<3))+' -17 L'+(x+62*j+9*(i<3))+' '+(y+27)+' l-8 0','#8d995e',3);
   }
   tr(0,1,.019*sin(t*4),1,()=>sprite('aphidbody',-125,-108,263,160,()=>{
     const d='M-75 -17 Q-70 -42 -7 -68 Q67 -95 106 -30 Q127 36 30 40 Q-44 45 -77 16Z';
     path(d,rad(39,-46,95,'#edff98','#ceec59','#75a936','#2e6528'),'#cde889',2);
     clip(d,()=>{for(let j=-2;j<=4;j++){
       let m=21*j-17;stem('M'+m+' -83 q25 50 9 117','#41662d77',2.4);dot(m+11,0,3,'#405724')
     }
     grains(24,-16,106,60,900,77,.58);oval(26,-57,31,9,'#fff5ae95',null,0,-.13)});
     for(let j of [0,1]){let x=61+j*26;stem('M'+x+' -43 l20 '+(-53+21*j),'#253521',7);stem('M'+x+' -43 l16 '+(-45+19*j),'#7e943e',3)}
     oval(-73,0,31,27,rad(-85,-9,45,'#deea8b','#7bad3b','#38522a'),'#bdde65',2);bead(-86,-5,10,['#ffcc59','#c53011','#391911']);line(-84,18,-72,81,'#b1ab5a',2)
   }));
   for(let j=0;j<2;j++)tr(-89,-12,sin(t*3+j)*.075,1,()=>stem('M0 0 l-25 -28 -45 '+(-12-j*22)+' -23 5','#c5ce7a',2.7))
 })
}
function ovum(x,y,s,p=0,empty=false){
 tr(x,y,0,s,()=>{
   sprite('ovum',-155,-155,310,310,()=>{
     dot(0,0,149,rad(-53,-72,260,'#ffffc3','#ffcb7d','#c57359','#93485a'),'#ffdfae',4);
     grains(0,0,144,144,1800,12,1);
     dot(0,0,134,null,'#ffdc82ad',2);
     for(let i=0;i<240;i++)tr(140*cos(i*TAU/240),140*sin(i*TAU/240),i*TAU/240,1,()=>line(-4,0,4,0,'#85444e85',1))
   });
   if(empty)return;
   let a=e(p,.12,.37),b=e(p,.438,.664),c=e(p,.715,.93);
   const col=['#ffe6c2','#edac66','#b45e42','#812b38'];
   for(let j of [-1,1])for(let l of [-1,1])for(let m of [-1,1]){
     if((!a&&j>0)||(!b&&l>0)||(!c&&m>0))continue;
     let x=j*(63*a-15*b)+m*(j*20+l*14)*c,y=l*47*b+m*(l*20-j*14)*c,rx=131-62*a-9*b-18*c,ry=131-27*a-44*b-18*c;
     tr(x,y,0,rx/70,()=>sprite('blast',-72,-72,144,144,()=>{
       bead(0,0,70,col);grains(0,0,68,68,400,11,.62)
     }),ry/70);
     bead(x,y,35-9*a-7*b-6*c,purple)
   }
   oval(-38,-111,55,9,'#ffffe838',null,0,-.32)
 })
}
function bunny(x,y,s,t){
 tr(x,y,0,s,()=>{
   oval(0,104,176,22,'#01091170');
   let fur=rad(-67,-46,225,'#fcf3ed','#d8c0a9','#ab876b','#563c32');
   for(let j=0;j<2;j++)tr(66+j*16,-74,.34-.5*j+.047*sin(3*t+j),1,()=>{
     path('M0 0 C-19 -17 -44 -143 -10 -136 Q31 -121 10 -1Z',fur,'#ffe2ce',2);
     path('M1 -7 Q-36 -151 -9 -122 Q18 -94 1 -7',lin(0,-120,-18,0,'#7c372c','#d78279','#e6ae8d','#eed7b3'))
   });
   sprite('rabbit',-191,-126,380,246,()=>{
     bead(-151,38,32,['#fffbee','#e4c3ae','#a8887a']);
     oval(-37,15,125,92,fur);
     grains(-38,19,110,82,2200,51,.64);
     oval(-36,94,72,16,fur);oval(75,93,48,17,fur);
     oval(-88,49,65,58,rad(-112,-7,135,'#f1ddc0','#c3a483','#5c4132'));
     grains(-86,49,59,49,710,16,.62);
     oval(40,51,27,57,fur,null,0,-.39);
     path('M16 -41 Q14 -101 75 -109 C130 -117 137 -66 169 -37 Q166 2 93 -3 Q42 4 16 -41',rad(90,-97,112,'#f5e5d5','#dabfaa','#92583f'));
     grains(88,-56,59,45,590,61,.61);
     bead(106,-64,11,['#9a7c56','#44221a','#140d16']);dot(103,-68,3,white);
     oval(143,-26,24,20,'#ffe4c9');dot(166,-35,6,'#bd7561');
     stem('M167 -32 q-4 16 -16 12','#663933',2)
   });
   for(let j=0;j<5;j++)stem('M148 -27 q17 '+(j*3-13)+' 54 '+(j*11-21+4*sin(t*5)),'#fff0c5bd',1)
 })
}
function leaf(x,y,r,s,t=0){
 tr(x,y,r+.021*sin(t),s,()=>sprite('leaf',-7,-64,220,129,()=>{
   let d='M0 0 Q26 -31 43 -37 Q86 -65 141 -34 Q168 -16 206 -12 Q148 43 76 54 Q40 52 0 0Z';
   path(d,lin(50,-47,55,56,'#2f843d','#a1cf62','#66a03a','#275e38'),'#b5d889',1.55);
   clip(d,()=>{
     grains(92,0,121,62,1570,18,.64);
     for(let i=0;i<9;i++)for(let j of [-1,1]){
       let x=18*i+4,y=sin(x/68)*7-x*.062;
       stem('M'+x+' '+y+' q'+(15+i)+' '+(7*j)+' '+(39+3*i)+' '+(j*(45-2*i)),'#d3e58a88',1.75);
       for(let h=1;h<4;h++)line(x+11*h,y+6*j*h,x+9*h+21,y+14*j*h,'#e4edb751',1)
     }
     stem('M0 0 Q105 12 201 -12','#e9f3b4c7',3)
   })
 }))
}
function tobacco(x,y,s,t){
 tr(x,y,0,s,()=>{
   stem('M0 150 Q21 16 0 -132','#659338',13);stem('M-3 150 Q18 20 -3 -132','#caf68b',3);
   for(let j=0;j<5;j++)for(let i of [-1,1])tr(7,0,0,i,()=>leaf(0,121-j*46+11*i,-.39-j*.107,.785-j*.102,t+i+j),1);
   for(let j=-2;j<=2;j++)tr(0,-93,j*.41+.04*sin(t),1,()=>{
     stem('M0 0 v-48','#88a845',3);path('M-3 -31 L-5 -51 -11 -63 Q-5 -58 1 -65 Q5 -58 12 -61 L4 -48 3 -31',lin(0,-64,0,-32,'#e08195','#faadbb','#fff6ed'))
   });
   for(let i=-5;i<=5;i++)stem('M0 143 q'+(7*i)+' 10 '+(5*i)+' '+(21+12*R(i)),'#dde99a',1.47)
 })
}
function carrot(x,y,s,t){
 tr(x,y,0,s,()=>{
   for(let j=-2;j<=2;j++)tr(0,-9,.37*j+.023*sin(2*t+j),1-.09*Math.abs(j),()=>sprite('frond',-52,-193,104,199,()=>{
     stem('M0 0 Q12 -97 1 -182','#98c859',5);
     for(let h=0;h<9;h++)for(let i of [-1,1]){
       tr(5,-52-14*h,0,i,()=>{
         let len=37-2.6*h;
         stem('M0 0 q13 -14 '+len+' -28','#81ba43',2.5);
         for(let j=0;j<6;j++)oval(j/6*len+5,-5*j-5,4,10,j%2?'#a4c840':'#599235',null,0,j%2?.51:1.29)
       },1)
     }
   }));
   sprite('root',-91,-25,189,229,()=>{
     for(let j=0;j<17;j++)stem('M0 '+(j*8)+' q'+(j%2?40:-40)+' 8 '+((j%2?1:-1)*(84-3.1*j))+' 29','#fdc57c',1.23);
     let d='M0 -15 C88 -24 16 142 2 198 Q-21 163 -46 49 Q-68 -21 0 -15Z';
     path(d,lin(-44,0,32,5,'#a63114','#f97926','#ff952b','#f35a0b','#ad341d'),'#ffae55',1.7);
     clip(d,()=>{
       grains(0,58,54,126,1400,29,.74);
       for(let j=0;j<20;j++){let x=-44+R(j)*41;stem('M'+x+' '+(9*j)+' q12 5 '+(9+R(j+77)*19)+' 1',j%2?'#ffe6a692':'#a3442585',1.5+2*R(j))}
     })
   })
 })
}
function plantcell(x,y,s){
 tr(x,y,0,s,()=>sprite('plantcell',-73,-68,146,136,()=>{
   let d='M-68 -37 L-31 -63 L46 -58 L68 -18 L52 52 L-11 62 L-59 43 Z';
   path(d,rad(-26,-24,119,'#eef8c7','#94b772','#669253'),'#d5f8a0',5);
   oval(-2,2,51,44,'#cdf3be85','#e0f9e7',1.68);grains(0,0,56,46,180,8,.75);
   bead(-36,18,16,purple);
   for(let i=0;i<14;i++)oval(51*cos(i*TAU/14),49*sin(i*TAU/14),6,3,'#e6dca8','#f3c678',1.1,i*TAU/14+1.5)
 }))
}
if(modelsOnly) return {bee,carrot,bunny,plantcell,ovum,tobacco,hexegg};
return (v,p,t)=>{
 const k=v.k,z=sin(1.2*t)*4;
 if(k==='virgin'||k==='rabbit'){
   const a=k==='virgin'; if(a)ovum(337,z,.78);else bunny(309,31,.94,t);
   label(a?'بويضة غير مخصبة':'الأرنب',326,171,gold);arrow(125,0,-76,0,t*.36,aqua);label('دون إخصاب',24,-63,aqua);
   ovum(-292,-12-z,.96,p);label(p<=.12?'بويضة':p<.37?'الانقسام الأول':p<=.438?'خليتان':p<.664?'الانقسام الثاني':p<=.715?'أربع خلايا':'جنين مبكر',-292,171,pink)
 }else if(k==='drone'){
   bee(380,-5,1.095,t,'queen');label('ملكة النحل  •  ٢ن',380,155,gold);
   arrow(193,0,105,0,t*.46,gold);
   tr(0,0,0,1,()=>hexegg(-34,-1,91,t));label('بويضة غير مخصبة  •  ن',-30,155,white,301);
   let h=e(p,.4,.77);arrow(-151,0,-236,0,t*.46,aqua);
   fade(.12+.88*h,()=>bee(-405,z,.55+h*.52,t,'drone'));fade(h,()=>label('ذكر  •  ن',-405,155,aqua))
 }else if(k==='hive'){
   hexegg(387,0,119,t);label('بويضة مخصبة  •  ٢ن',387,162,gold);
   for(let j of [-1,1]){
     let f=e(p,j<0?.18:.48,j<0?.48:.79);
     arrow(228,45*j,19,113*j,t*.49,j<0?gold:green);
     fade(.15+.85*f,()=>bee(-185,102*j,(j<0?.71:.72)*(.73+.27*f),t,j<0?'queen':'worker'));
     fade(f,()=>label(j<0?'ملكة  •  ٢ن':'شغالة  •  ٢ن',-472,107*j,j<0?gold:green))
   }
   label('بحسب غذاء اليرقة',111,0,white)
 }else if(k==='aphid'){
   aph(404,0,1,t);label('حشرة المنّ',401,159,green);
   for(let a of [-1,1]){
     let b=a<0,f=e(p,b?.14:.54,b?.42:.82),y=a*103;
     arrow(195,52*a,72,y,t*.43,b?green:aqua);
     fade(.23+.77*f,()=>{
       label(b?'ميتوزي':'ميوزي',152,y+52*a,b?green:aqua);
       ovum(0,y,.318);label(b?'بويضة  •  ٢ن':'بويضة  •  ن',0,182*a,gold);
       arrow(-91,y,-187,y,t*.43,b?green:aqua);
     });
     if(b)fade(f,()=>{aph(-446,-112,.68,t+1.4);label('أنثى  •  ٢ن',-274,-103,green)});
     else fade(f,()=>{label('التكاثر الجنسي',-367,111,aqua,320,28)})
   }
 }else if(k==='beequiz'){
   bee(298,z,1.23,t,'drone');aph(-299,-6,1.24,t);
   const show=p>=.53;label(show?'ذكر النحل  •  ن':'ذكر النحل  •  ؟',293,174,gold);
   label(show?'أنثى المنّ البكرية  •  ٢ن':'أنثى المنّ البكرية  •  ؟',-299,174,green)
 }else if(k==='induceegg'){
   const q=e(p,.27,.73);
   ovum(316,z,.95,0,true);ovum(-307,-z,.95,0,true);
   for(let j of [-1,1]){
     let x=j>0?316:-307;bead(x,j*z,93,purple);
     for(let a of [-1,1]){
       chrom(x+(j>0?0:32*q),j*z+a*36,.22*sin(t),a>0?29:21,aqua,false);
       if(j<0)fade(q,()=>chrom(x-32*q,-z+a*36,-.15*sin(t),a>0?29:21,aqua,false))
     }
   }
   arrow(126,0,-115,0,t*.41);label('تضاعف الصبغيات',0,-56,gold);label('رسم تمثيلي',0,69,white);
   label('بويضة  •  ن',316,182,aqua);fade(q,()=>label('دون إخصاب  •  ٢ن',-307,182,pink))
 }else if(k==='carrot'){
   let a=e(p,.16,.5),b=e(p,.52,.84);
   carrot(409,-9,.91,t);call('جذر',550,67,429,32,gold);
   line(348,43,468,43,white,2);arrow(313,43,185,6,t*.36,gold);
   tr(28,0,.093*sin(t),.43+.57*a,()=>{
     sprite('slice',-137,-137,274,274,()=>{
       dot(0,0,134,rad(-24,-35,170,'#ffe28d','#ffc868','#f57722','#ba3a17'),'#ffaf63',3);
       for(let j=0;j<123;j++){let r=R(j)*42+40,h=j*2.4;line(r*cos(h),r*sin(h),129*cos(h),129*sin(h),'#ffc2648f',2)}
       dot(0,0,61,rad(14,5,101,'#ffcf68','#fc9625','#f27416'),'#ffdb85',2);grains(0,0,130,130,1138,10,.74)
     })
   });
   label('قطاع عرضي',28,176,gold);
   arrow(-128,0,-240,0,t*.54,green);
   for(let j=-1;j<2;j++){
     let f=e(p,.418+j*.082,.761+j*.082);
     fade(f,()=>plantcell(-100-(296-51*j*j)*f,(j*107+z)*f,.19+.53*f))
   }
   fade(b,()=>label('خلايا نباتية',-405,183,green))
 }else if(k==='tissue'){
   let a=e(p,.073,.235),b=e(p,.228,.354),c=e(p,.326,.53),d=e(p,.48,.765),g=e(p,.717,.97);
   for(let i of [-1,1])for(let j of [-1,1]){
     if((!a&&i>0)||(!b&&j>0))continue;
     plantcell(463+i*52*a,j*49*b,.982-.145*a-.135*b)
   }
   label('انقسام ميتوزي',460,174,green);
   for(let x of [337,42,-246])arrow(x,0,x-74,0,t*.44,green);
   fade(.1+.9*c,()=>{
     tr(150,0,.23,.3+.7*c,()=>{
       let d='M0 -42 C-82 -114 -97 -14 -38 9 Q-21 16 -6 82 Q10 96 22 17 Q86 -18 61 -62 Q49 -89 0 -42';
       path(d,lin(-51,0,37,0,'#478140','#dcea80','#619d24'),'#ccefb6',2);
       clip(d,()=>{for(let i=-5;i<6;i++)for(let j=-6;j<=6;j++)dot(14*i+j%2*6,13*j,6,null,'#43632b73',1.8)})
     });label('جنين',143,174,gold)
   });
   tr(-116,0,0,1,()=>{
     path('M-75 -134 H75 V78 Q75 130 0 130 Q-75 130 -75 78Z',lin(-75,0,75,0,'#c2ffff26','#d6ffff09','#e5fffa43'),'#b4f9f7',2);
     path('M-74 39 H74 V78 Q74 128 0 128 Q-74 128 -74 78Z','#6ccaef55');
     oval(0,39,73,10,'#69bfea66','#baf4ff',1);
     fade(d,()=>{tr(0,49,0,.22+.78*d,()=>{
       stem('M0 0 Q11 -31 -5 -93','#a7c458',6);leaf(-6,-90,-.73,.4,t);tr(0,-59,0,-1,()=>leaf(0,0,-.45,.35,t+1),1);
       for(let j=-3;j<=3;j++)stem('M0 1 q'+(9*j)+' 20 '+(11*j)+' '+(32+23*R(j)),'#f6f6aa',2)
     })});
     oval(0,-134,76,11,'#87e4f51a','#cafaff',2);
     line(-61,-103,-61,62,'#edffff5a',5);
     fade(d,()=>label('بادرة',0,174,aqua))
   });
   fade(.1+.9*g,()=>{carrot(-462,-12,.32+.45*g,t);label('نبات جزر كامل',-461,174,green)})
 }else if(k==='tobacco'){
   tr(506,111,0,-1,()=>leaf(0,0,-.83,1.55,t),1);
   label('ورقة طباق',391,179,green);
   arrow(234,0,153,0,t*.43,green);
   plantcell(20,z,1.19+.3*e(p,.11,.53));label('خلية واحدة',20,179,aqua);
   arrow(-109,0,-231,0,t*.43,green);
   let f=e(p,.45,.93);
   fade(.16+.84*f,()=>{tobacco(-415,-17,.31+.61*f,t);label('نبات كامل',-415,179,green)})
 }else if(k==='clones'){
   tobacco(409,-16,1,t);label('النبات الأصلي',406,192,gold);
   arrow(209,0,97,0,t*.41,green);
   for(let i=0;i<3;i++){
     let f=e(p,.132+i*.2,.465+i*.2);
     fade(.09+.91*f,()=>tobacco(-37-223*i,109-121*f,.05+.61*f,t+i))
   }
   label('نباتات تحمل صفات الأصل',-259,191,green)
 }else throw Error('Unknown hive scene '+k)
}
}

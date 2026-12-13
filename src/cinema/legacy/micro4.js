export default A=>{
const {tr,call,label,line,arrow,txt,fade,oval,dot,bead,cache,grains,rad,lin,chrom,box,R,e,mix,aqua,white,gold,pink}=A;
const {sin,cos,PI,abs,max,min,sqrt}=Math,T=2*PI;
function frame(d,c,b,w=1){let g=A.g;if(c){g.fillStyle=c;g.fill(d)}if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke(d)}}
function mask(d,f){let g=A.g;g.save();g.clip(d);f();g.restore()}
function haze(t){
  for(let i=0;i<31;i++){
    let x=1230*R(i+17)-615+12*sin(i+t*.46),y=440*R(i+134)-220+13*cos(i+t*.41),r=4+12*R(i+45)
    dot(x,y,r,rad(x-2,y-3,r*1.24,'#abebdf0a','#85eac51e','#655f7a05'), '#e1ffd31c',1)
  }
}
function nucleus(x,y,s,t){
 tr(x,y,.08*sin(t),s,()=>cache('m4nuc',120,120,()=>{
  dot(60,60,47,rad(46,37,76,'#e4c3be','#b68aaa','#7b627d','#312b52'),'#fdd3b5',2.4)
  dot(60,60,42,null,'#473354cc',1.6)
  for(let j=0;j<17;j++){
   let a=R(j+4)*T,r=sqrt(R(j+38))*33
   oval(60+r*cos(a),60+r*sin(a),2+6*R(13+j),2+3*R(17+j),'#56345972','#f9e6c582',1,a)
  }
  grains(60,60,42,42,301,8,.9);
  bead(68,54,13,['#ffddcf','#81395e','#3c2347'])
  oval(44,37,14,6,'#fff9e445',null,0,-.62)
 },-60,-60));
}
function vac(x,y,r,kind=0){
 tr(x,y,0,r/25,()=>cache('m4vac'+kind,60,60,()=>{
  dot(30,30,24,rad(20,16,39,'#e7f3ca72','#719e856c','#143c4f84','#8fd7c5ad'),'#edffcc9f',1.4);
  dot(30,30,21,null,'#1c3c416d',2)
  if(kind)for(let j=0;j<7;j++){
   let a=R(j+12)*T,l=11*R(j+3)
   bead(30+l*cos(a),30+l*sin(a),3+4*R(j+2),['#efef7b','#819641','#323516'])
  }
  oval(22,16,8,3,'#fffeda87',null,0,-.4)
 },-30,-30));
}
function granular(bg){
 cache('m4gran'+bg,430,350,()=>{
 for(let i=0;i<1330;i++){
   let x=428*R(i)-214,y=348*R(1931+i)-174,r=.6+R(1032+i)**4*3.8;
   if(r>2.4)dot(x+215,y+175,r,'#1c3e4462','#fff8ba69',.7)
   else dot(x+215,y+175,r,i%2?'#11242e5d':'#f6f6b074')
 }
 },-215,-175)
}
// A single exterior contour constricts on the transverse axis. Only after
// contact are there two independent closed perimeters.
function divide(kind,p,t){
 let a=kind==='amoeba',b=kind==='bacteria',c=!a&&!b;
 let q=e(p,.33,.75),s=e(p,.75,.978),n=e(p,.24,.43),o=e(p,.07,.51);
 let rx=a?194-56*o:b?199-33*o:264-75*o,ry=a?136-28*o:b?96-8*o:107-23*o;
 let angle=PI/2*(1+q),cx=-rx*cos(angle)+s*(a?129:106),dx=90*o*(1-q)+cx;
 let L=[],R1=[],pts=[];
 for(let i of [-1,1]){
  let side=i<0?L:R1;
  for(let j=0;j<=140;j++){
   let u=j/140,h=(2*u-1)*angle,rim=sin(u*PI)**.7;
   let drift=i*s*21*sin(.7*t),w=.11*sin(4*h+t*.82+i)+.084*cos(h*7+i*t*.53)+.037*cos(11*h-t*1.3);
   let x=cx+rx*cos(h),y=ry*sin(h);
   if(a){
    x+=rim*w*rx*cos(h);
    y+=rim*w*ry*sin(h);
   }else if(c){
    y*=1+.13*sin(2*h+.27)*rim*i+.033*sin(t+3*h)*rim;
    x+=rim*7*cos(t+2*h)
   }else{
    let k=abs(sin(h))**.76
    y=ry*Math.sign(sin(h))*k;
    if(j===70||q===1&&(j===140||j===0))y=0;
   }
   side.push([i*x,y+drift])
  }
 }
 const D=new Path2D();
 for(let P of p<.75?[L.concat(R1.slice().reverse())]:[L,R1]){
  P.forEach(([x,y],j)=>j?D.lineTo(x,y):D.moveTo(x,y));D.closePath()
 }
 if(c)for(let side of [L,R1])for(let j=2;j<140;j+=2){
   let [x,y]=side[j],[X,Y]=side[j+1],ang=Math.atan2(Y-y,X-x)+(side===L?1:-1)*PI/2,h=sin(t*10+j*.35);
   let br=new Path2D();br.moveTo(x,y);br.quadraticCurveTo(x+12*cos(ang+.22*h),y+12*sin(ang+.22*h),x+23*cos(ang+.52*h),y+23*sin(ang+.52*h));
   frame(br,null,'#d1f4bcbb',1.6)
 }
 frame(D,null,b?'#f4b5aa42':'#b4fee037',b?20:14);
 frame(D,b?lin(0,-ry,0,ry,'#775766','#d49d85','#ce8d77','#a75f68','#39284a'):lin(0,-ry,0,ry,'#315664','#89b5a7','#659797','#456d70','#204350'),b?'#ffd2a3':'#ddffc9',b?7:3);
 mask(D,()=>{
   frame(D,null,'#09333372',b?20:24);frame(D,null,b?'#ffe5a782':'#daffe899',6);
   for(let i of [-1,1]){
    let g=A.g;g.save();g.beginPath();g.rect(i<0?-600:0,-230,600,460);g.clip();
    tr(i*(100+dx*.64),0,0,1,()=>granular(i));g.restore()
   }
   for(let i of [-1,1]){
    let y=i*s*21*sin(t*.7),u=i*(a?113:160)*(1-.43*o)+dx*i;
    if(!b){
     for(let j=0;j<7;j++){
       let x=u+i*(-83+99*R(9+j+i))+6*sin(j+t),Y=y+(j%2?1:-1)*(29+31*R(16+j+i))+6*cos(j+t)
       vac(x,Y,7+R(11+i+j)*10,j%3===1?1:0)
     }
     if(c){
       let x=u+8*i,yc=y-9,r=16+3*sin(i+t*3.4)
       for(let j=0;j<8;j++)oval(x+1.26*r*cos(j*T/8),yc+1.26*r*sin(j*T/8),12,3,'#a0daca96','#d9eeba93',1,j*T/8)
       vac(x,yc,r);
       fade(i>0?1:o,()=>tr(i*dx-11,y+31,-.07,.87,()=>A.path('M-77 38 Q-12 7 43 0 C76 -6 73 26 46 20 Q-23 16 -77 38','#17373eab','#dadf9fb0',3)))
     }
     if(a)vac(u+5,y+3,17+3*sin(t*2.2+i),i>0?1:0)
    }
   }
   if(a){
    let f=e(p,.12,.19),z=e(p,.32,.42)
    fade(1-f,()=>nucleus(0,0,1,t));
    fade(f*(1-z),()=>{
      for(let i of [-1,1])for(let j of [-1,0,1]){
       let y=j*25,x=dx*n*i;
       line(i*(46+dx*n),0,x,y,'#d5f6cbb2',1.7)
       if(n===0&&i===1)continue
       chrom(x,y,i*n*1.4,11,j===0?pink:gold,n===0)
      }
    })
    for(let i of [-1,1])fade(z,()=>nucleus(i*dx*n,i*s*21*sin(t*.7),.8,t+i))
   }else if(c){
    for(let i of [-1,1]){
      if(i===1&&n===0)continue
      tr(i*dx*n-9,i*s*21*sin(t*.7)-13,.1,.75,()=>{
       oval(0,0,68,34,rad(-26,-9,83,'#d1a2b8','#95658a','#3d364c'),'#ffdfce',2.7);
       grains(0,0,61,30,129,4,1)
       nucleus(24,40,.28,t+i)
      });
    }
   }else{
    for(let i of [-1,1])fade(i>0?e(p,.13,.29):1,()=>{
      let ring=new Path2D(),q=e(p,.19,.47)
      for(let j=0;j<=210;j++){
       let h=j*T/210,w=1+.29*sin(9*h+t*.9)+.13*sin(17*h-t*.9),x=i*dx*q+(89-19*q)*cos(h)*w,y=i*s*21*sin(t*.7)+i*16*(1-q)*e(p,.12,.23)+36*sin(h)*w+9*cos(h*7+t)
       if(j===0)ring.moveTo(x,y);else ring.lineTo(x,y)
      }
      ring.closePath();frame(ring,null,'#492643aa',8);frame(ring,null,i===1?'#aef0f5':'#fff394',4.8);frame(ring,null,'#ffffffa8',1.5)
    })
   }
 })
 if(a){
  if(p<.14)call('نواة الأميبا',414,-110,29,-28,pink)
  else if(p<.406)call('انقسام ميتوزي',414,-110,n*dx,-20,gold)
  else if(p<.75)call('نواتان',425,-115,dx+20,-28,pink)
  if(p>=.44&&p<.75)call('تخصّر السيتوبلازم',-389,163,0,ry*sin(angle),aqua)
  if(p>=.75)label('فردان جديدان',0,191,aqua)
 }else if(c){
  if(p<.34)call('أهداب متحرّكة',438,-117,140,-105,white)
  if(p>.28&&p<.75){
   let h=ry*sin(angle)+9
   for(let i of [-1,1])arrow(0,165*i,0,h*i,t*.9,gold);
   label('انشطار عرضي',0,201,gold)
  }
  if(p>=.75)label('لكل فرد جسم مستقل',0,190,aqua)
 }else{
  if(p<.52)call(p<.21?'مادة وراثية':'نسختان من المادة الوراثية',388,-147,dx*e(p,.19,.47),-38,gold,360)
  else if(p<.75)call('تخصّر في المنتصف',0,-154,0,-ry*abs(sin(angle))**.76,gold)
  else label('خليتان بكتيريتان',0,-158,gold)
  label('لا غشاء نووي حول المادة الوراثية',0,179,aqua,495)
 }
}
function amoeboid(x,y,r,t,j,q=1) {
 tr(x,y,.26*sin(j+t*.63),r/107,()=>{
  let d=new Path2D();
  for(let k=0;k<=72;k++){
    let h=k*T/72,b=100+q*(15*sin(5*h+t*.76+j)+8*sin(8*h-t*.55)+6*cos(3*h+j))
    if(!k)d.moveTo(b,0);else d.lineTo(b*cos(h),b*sin(h))
  }
  d.closePath();frame(d,rad(-27,-15,147,'#abd7ae','#649f94','#2a6571','#1c3542'),'#cbefc6',4);
  mask(d,()=>{
    frame(d,null,'#cdfddc5c',22);granular(0)
    vac(-41,-31,19,1);vac(32,-47,19);vac(-21,42,13,1);nucleus(8,3,.64,t+j)
  })
 })
}
function cyst(p,t){
 let s=e(p,0,.16),u=e(p,.22,.33),v=e(p,.38,.48),w=e(p,.53,.64),z=e(p,.76,.94);
 fade(s*(1-e(p,.76,.88)),()=>{
  dot(0,0,175,rad(-68,-76,228,'#befece80','#81dace55','#71ad7235','#21373197'),'#d9bb72',21)
  for(let j=0;j<3;j++)dot(0,0,164+j*10,null,j===1?'#8d703e':'#f6e698',3)
  for(let j=0;j<146;j++){let a=j*T/146+sin(t*.34)*.04;line(cos(a)*167,sin(a)*167,cos(a)*181,sin(a)*181,'#a066367e',1.3)}
 })
 let r=128-49*u-17*v-21*w;
 for(let j=0;j<8;j++){
   if((j&1)&&!u||(j&2)&&!v||(j&4)&&!w)continue
   let i=j&1?1:-1,k=j&2?1:-1,
       X=i*u*(79-10*v+20*w),Y=k*v*(69+19*w)
   if(w){
    let a=Math.atan2(k,i)+(j&4?.39:-.39)
    X=mix(X,120*cos(a),w);Y=mix(Y,120*sin(a),w)
   }
   let angle=Math.atan2(Y,X),dx=506*cos(angle),dy=161*sin(angle);
   amoeboid(mix(X,dx,z)+4*sin(t+j),mix(Y,dy,z)+3*sin(t+j*2),r,t,j,1-s*.88+.87*z)
 }
 if(.12<p&&p<.73)call('غلاف كيتيني واقٍ',413,-109,151,-87,gold)
 if(p<.22)label('ظروف غير ملائمة',-415,86,white);
 else if(p<.73)label('يتكرّر الانشطار',-415,86,aqua)
 else if(p<.79)label('تحسّن الظروف',-415,86,white)
 else label('تتحرّر أميبات صغيرة',0,213,aqua)
}
function quiz(p,t){
 let zoom=e(p,.53,.61),u=e(p,.61,.68),v=e(p,.74,.81),w=e(p,.87,.94)
 if(p<.53){
  amoeboid(282,0,126,t,1);
  for(let j=0;j<3;j++){
   fade(.52+.45*e(p,.01+j*.12,.19+j*.12),()=>{
    txt(['الجولة الأولى','الجولة الثانية','الجولة الثالثة'][j],-87,j*117-117,31,aqua);
    label('؟',-286,j*117-117,gold,80,31)
   })
  }
  return
 }
 let g=w>0?3:v>0?2:u>0?1:0;
 for(let j=0;j<2**g;j++){
   let X=282*(1-zoom)+u*(j&1?275:-275)+v*(j&2?138:-138)+w*(j&4?69:-69);
   amoeboid(X,(j%2===0?1:-1)*sin(t+j)*8,126-26*u-25*v-23*w,t,j)
 }
 label(['البداية','الجولة الأولى','الجولة الثانية','الجولة الثالثة'][g],0,-173,white)
 label(w===1?'٨ أفراد':w?'٤ × ٢':v===1?'٤ أفراد':v?'٢ × ٢':u===1?'فردان':u?'١ × ٢':'فرد واحد',0,176,gold)
}
return (v,p,t)=>{
 haze(t);
 if(v.k==='fissionquiz')quiz(p,t);
 else if(v.k==='cystamoeba')cyst(p,t);
 else divide(v.k,p,t)
}
}

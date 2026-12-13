// Small illustration primitives shared only by the film's histology sequences.
export const {sin,cos,PI,abs,min,max,sqrt,exp,floor}=Math,T=2*PI,
 sat=x=>min(1,max(0,x)),mix=(a,b,k)=>a+(b-a)*k, ease=(t,a=0,b=1)=>{let x=sat((t-a)/(b-a));return x*x*(3-2*x)},
 R=i=>abs(sin(i*94.583+23.72)*11457)%1,
 ar=s=>(''+s).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]),
 ice='#a5f6f1',gold='#ffda89',ivory='#fff6e6',pink='#ffb0b1',mint='#a5fbc4',lilac='#dabaff',
 rose=['#ffc4ad','#e17880','#ab4161','#52223e'],peach=['#fff0ca','#f3b895','#c97470','#7e3451'],
 aqua=['#d2fffb','#67d1cd','#38889b','#134664'],grape=['#ffdefb','#bc8bd5','#75418f','#352153'],honey=['#fffbd3','#ffd467','#e08041','#843849'];
export function tools(g){
 g.lineCap='round';g.lineJoin='round';
 function tr(x,y,sc,fn,angle=0,sy=sc){g.save();g.translate(x,y);g.rotate(angle);g.scale(sc,sy);fn();g.restore()}
 function fade(a,fn){if(a<=0)return;g.save();g.globalAlpha*=sat(a);fn();g.restore()}
 function gradient(r,cs){cs.forEach((c,j)=>r.addColorStop(j/(cs.length-1),c));return r}
 const lin=(x,y,u,v,...cs)=>gradient(g.createLinearGradient(x,y,u,v),cs);
 const rad=(x,y,r,...cs)=>gradient(g.createRadialGradient(x-.34*r,y-.41*r,0,x,y,r*1.06),cs);
 function fill(f,c,w,obj){
  if(f){g.fillStyle=f;obj?g.fill(obj):g.fill()}
  if(c&&w){g.lineWidth=w;g.strokeStyle=c;obj?g.stroke(obj):g.stroke()}
 }
 function oval(x,y,a,b,f,c,w=1,r=0){g.beginPath();g.ellipse(x,y,abs(a),abs(b),r,0,T);fill(f,c,w)}
 function bead(x,y,a,cs,b=a,r=0){oval(x,y,a,b,rad(x,y,max(abs(a),abs(b)),...cs),cs[0]+'8c',.7,r)}
 function path(d,f,c,w=1){let o=typeof d==='string'?new Path2D(d):d;fill(f,c,w,o);return o}
 function line(x,y,X,Y,c,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);fill(null,c,w)}
 function curve(x,y,X,Y,a,b,u,v,c,w=2){g.beginPath();g.moveTo(x,y);g.bezierCurveTo(X,Y,a,b,u,v);fill(null,c,w)}
 function clip(obj,fn){g.save();obj?g.clip(obj):g.clip();fn();g.restore()}
 function tube(d,w,cs=rose){
  let obj=typeof d==='string'?new Path2D(d):d;
  path(obj,null,cs[3],w+3);path(obj,null,cs[2],w);
  g.save();g.translate(-w*.07,-w*.09);path(obj,null,cs[1],w*.75);g.translate(0,-w*.2);path(obj,null,cs[0]+'ae',w*.16);g.restore();
  return obj;
 }
 function speck(x,y,w,h,n,c,r=2,k=0){
  g.fillStyle=c;
  for(let i=0;i<n;i++){let a=x+w*R(i+7+k),b=y+h*R(i+401+k),t=r*(R(i+23)+.3);g.fillRect(a,b,t,t)}
 }
 function label(t,x,y,c=ivory,size=24,width=338){
  g.font='700 '+size+'px AtlasArabic';g.textAlign='center';g.direction='rtl';g.textBaseline='middle';
  let w=min(g.measureText(t).width,width)+24;
  g.beginPath();g.roundRect(x-w/2,y-size*.78,w,size*1.56,11);fill('#091326db',c+'46',1.2);
  g.fillStyle=c;g.fillText(t,x,y,width)
 }
 function call(t,x,y,a,b,c=ivory,sz=22){
  line(x,y,a,b,'#061022b8',4);line(x,y,a,b,c,1.5);oval(a,b,4,4,c,'#08122c',1);
  label(t,x,y,c,sz);
 }
 function flow(points,p,n=7,r=4,cs=honey,lo=0,hi=1){
  for(let i=0;i<n;i++){
   let a=mix(lo,hi,(p+i/n)%1)*(points.length-1),k=min(points.length-2,floor(a)),m=points[k],u=points[k+1];
   bead(mix(m[0],u[0],a-k),mix(m[1],u[1],a-k),r,cs);
  }
 }
 function cell(x,y,r,cs=peach,core=.4,p=0,seed=0){
  tr(x,y,r/100,()=>{
   g.beginPath();
   for(let i=0;i<=62;i++){let a=T*i/62,b=100+2.5*sin(5*a+p*4+seed)+1.7*cos(8*a-p*6);g.lineTo(b*cos(a),b*sin(a))}
   g.closePath();fill(rad(0,0,101,...cs),cs[0],2);
   oval(0,0,93,93,null,cs[0]+'81',1.7);
   for(let i=0;i<78;i++){
    let a=R(i+seed)*T+.06*p,d=89*sqrt(R(i+43+seed)),s=1+R(i+75)*3.2;
    oval(cos(a)*d,sin(a)*d,s,s*.7,i%2?'#fffbd146':'#62164632',null,0,a);
   }
   if(core){
    let q=core*100;bead(-2,1,q,grape);bead(-q*.32,-q*.22,q*.25,rose);
    for(let i=0;i<17;i++){let a=i*4,d=q*(.4+.44*R(i));oval(cos(a)*d,sin(a)*d,2.3,1.9,'#fff5ff62')}
   }
  })
 }
 return {g,tr,fade,lin,rad,oval,bead,path,line,curve,clip,tube,speck,label,call,flow,cell,fill};
}

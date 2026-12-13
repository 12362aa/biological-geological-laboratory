// Original film illustrations for the first three reproduction lessons.
// Each reel receives its own local indices, clock and progress markers.
import items from '../first-half.js';
import {createCanvas} from './surface.js';
import malaria from './art1.js';
import fern from './art2.js';
import flowers from './art3.js';
import overview from './art4.js';
import {clearSprites as clearFern} from './fern.js';
import {clearSprites as clearInsect} from './anopheles.js';
import {clearSprites as clearBloom} from './bloom.js';
import {clearSprites as clearFruit} from './fruits.js';

const W=1280,H=720,TAU=6.283185307;
const factories=[null,malaria,fern,flowers,overview];
const reels=[null,items.slice(62,84),items.slice(85,105),items.slice(105,168),
 [...items.slice(0,62),items[84],...items.slice(168,173)]];
const order=[];
for(let id=1;id<reels.length;id++){
 reels[id].forEach(({j},index)=>{order[j]={id,index};});
}

function makeReel(film,id){
const scenes=reels[id];
const {sin,cos,PI,abs,max,min,sqrt,pow}=Math;
let ctx=film.getContext('2d'),map=new Map();
const S=x=>min(1,max(0,x)),e=(x,a=0,b=1)=>{x=S((x-a)/(b-a));return x*x*(3-2*x)},mix=(x,y,p)=>x+(y-x)*p,R=i=>{let a=sin(127.53*i+3.662)*78489;return a-Math.floor(a)},ar=s=>(''+s).replace(/[0-9]/g,a=>'٠١٢٣٤٥٦٧٨٩'[a]);
const white='#fff9ed',mint=['','#83edd9','#bee581','#ffcc84','#8beadd'][id],gold='#ffcf7b',aqua='#81ecde',pink='#f5a4b8',deep='#071927';
function tr(x,y,r,s,fn,sy=s){ctx.save();ctx.translate(x,y);ctx.rotate(r);ctx.scale(s,sy);fn();ctx.restore()}
function fade(v,fn){if(v<=0)return;ctx.save();ctx.globalAlpha*=min(1,v);fn();ctx.restore()}
function mat(p,c,b,w=1.5){if(c){ctx.fillStyle=c;ctx.fill(p)}if(b){ctx.strokeStyle=b;ctx.lineWidth=w;ctx.stroke(p)}}
function path(d,c,b,w){mat(new Path2D(d),c,b,w)}
function oval(x,y,rx,ry,c,b,w,r=0){let p=new Path2D();p.ellipse(x,y,max(.001,rx),max(.001,ry),r,0,TAU);mat(p,c,b,w)}
function dot(x,y,r,c,b,w){oval(x,y,r,r,c,b,w)}
function box(x,y,w,h,r,c,b,sw){let p=new Path2D();p.roundRect(x,y,w,h,r);mat(p,c,b,sw)}
function line(x1,y1,x2,y2,c,w=2){ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke()}
function grad(g,cs){cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
function lin(x,y,X,Y,...cs){return grad(ctx.createLinearGradient(x,y,X,Y),cs)}
function rad(x,y,r,...cs){return grad(ctx.createRadialGradient(x,y,0,x,y,r),cs)}
function bead(x,y,r,col){dot(x,y,r,rad(x-r*.28,y-r*.34,r*1.47,...col),col[0]+'99',.85);oval(x-r*.3,y-r*.48,r*.28,r*.13,'#ffffff40',null,0,-.43)}
function txt(s,x,y,size=26,c=white,w=1180,align='center'){ctx.font='700 '+size+'px AtlasArabic, sans-serif';ctx.direction='rtl';ctx.textAlign=align;ctx.textBaseline='alphabetic';let m=ctx.measureText(s).width;if(m>w){size=Math.floor(size*w/m);ctx.font='700 '+size+'px AtlasArabic, sans-serif'}ctx.fillStyle=c;ctx.fillText(s,x,y+size*.327);return size}
function label(s,x,y,c=white,w=365,sz=25){ctx.font='700 '+sz+'px AtlasArabic, sans-serif';let m=Math.min(ctx.measureText(s).width,w)+32;box(x-m/2,y-22,m,44,20,'#061824ef',c+'78',1.3);txt(s,x,y,sz,c,w)}
function call(s,x,y,X,Y,c=white,w=260,sz=24){line(x,y,X,Y,c+'aa',1.7);dot(X,Y,4,c);label(s,x,y,c,w,sz)}
function arrow(x,y,X,Y,p=0,col=mint){tr(x,y,Math.atan2(Y-y,X-x),1,()=>{let d=Math.hypot(X-x,Y-y);line(0,0,d,0,col+'8c',2);line(d-11,-8,d,0,col,3);line(d-11,8,d,0,col,3);dot(d*(p%1),0,4.4,col)})}
// A scene owns its plates. Keep the common background between scenes.
function discard(keepBackground=false){
 for(const [key,plate] of map){
  if(keepBackground && key==='bg') continue;
  plate.width=plate.height=0;
  map.delete(key);
 }
}
function cache(k,w,h,fn,x=0,y=0,dw=w,dh=h){
 if(!map.has(k)){
  const c=createCanvas(w,h),previous=ctx;
  ctx=c.getContext('2d');
  ctx.lineCap=ctx.lineJoin='round';
  try{ fn(); }finally{ ctx=previous; }
  map.set(k,c);
 }
 ctx.drawImage(map.get(k),x,y,dw,dh);
}
function grains(x,y,rx,ry,n,seed=2,sz=1){for(let i=0;i<n;i++){let a=R(seed+i)*TAU,b=sqrt(R(seed+i+122));dot(x+rx*b*cos(a),y+ry*b*sin(a),(.25+1.7*R(1777+i))*sz,i%2?'#ffffff30':'#08101b36')}}
function chrom(x,y,a,l,c,doubled=true){tr(x,y,a,l/20,()=>{for(let i of doubled?[-1,1]:[1]){let d='M'+(-7*i)+' -16 Q'+(-3*i)+' -12 0 0 T'+(8*i)+' 17';path(d,null,'#142036',10);path(d,null,c,7.4);path(d,null,'#ffffff66',1.8)}dot(0,0,4,white)})}
function meiosis(p,cyto=true){
let d1=e(p,.14,.42),d2=e(p,.54,.84);
if(!cyto)oval(0,0,263,179,rad(-85,-48,370,'#b4ecca78','#077e8660','#102938b0'),'#9cdeca',4)
for(let i of [-1,1])for(let j of [-1,1]){
let x=154*i*d1,y=84*j*d2;
if(cyto&&(i<0||d1>0)&&(j<0||d2>0))oval(x,y,116-9*d1,136-62*d2,rad(x-40,y-28,150,'#97dbcd73','#114d51ad','#72cfc247'),'#c6f2d4bb',3)
if((i<0||d1>.08)&&(j<0||d2>.1))oval(x,y,76-d1*12,77-d2*22,'#102844ab','#aceed8ac',2);
}
for(let i of [-1,1]){let x=i*(24+130*d1),c=i===1?gold:aqua;
for(let a of [-1,1]){if(d2<.02){chrom(x+14*a*d1,a*(1-d1)*31,.09,a>0?17:24,c)}
else for(let j of [-1,1])chrom(x+a*17,84*j*d2,j*1.38,a>0?17:24,c,false)}
}
label(p<.39?'٢ن  •  صبغيات مضاعفة':p<.8?'ن  •  انفصال المتماثلات':'ن  •  انفصال الكروماتيدات',0,204,gold,530)
}
function mitosis(p){let q=e(p,.23,.72);for(let i of [-1,1]){let x=145*q*i;if(i===1&&q===0)continue;oval(x,0,119,142,rad(x-30,-60,225,'#8ac7b382','#10575a96','#98f3bd66'),'#abfadb',3);oval(x,0,85,97,'#122d47aa','#a5ebed',2)}
for(let a of [-1,1])for(let j of [-1,1]){let y=a*33+(j*12);if(q===0)chrom(0,y*1.15,0,11,j===1?aqua:gold);else for(let i of [-1,1])chrom(i*145*q,y*1.15,i*.12,11,j===1?aqua:gold,false)}
label(p<.43?'٢ن  •  بعد مضاعفة المادة الوراثية':'خليتان بكل منهما ٢ن',0,189,gold,540)}
const api={get g(){return ctx},cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,chrom,meiosis,mitosis,TAU,R,S,e,mix,ar,white,mint,aqua,gold,pink,deep};
const art=factories[id](api);
function bg(){
let col=['',['#154650','#0b2634','#061420'],['#184c45','#0c302e','#051a20'],['#40344c','#211f36','#0e1729'],['#1e535c','#102b3d','#071622']][id];
box(0,0,W,H,0,rad(552,289,710,...col));
for(let i=0;i<56;i++){let x=R(i)*W,y=R(i+300)*H,r=8+R(i+600)*78;dot(x,y,r,rad(x,y,r,mint+'0a',mint+'00'))}
for(let i=0;i<4200;i++)dot(R(i)*W,R(i+1000)*H,R(i+400)*1.1,'#fffcee10')
}
let total=scenes.reduce((s,v)=>s+v.d,0),starts=scenes.map((v,i)=>scenes.slice(0,i).reduce((s,v)=>s+v.d,0));
let previous=-1;
function frame(i,p){
 if(i!==previous){discard(true);previous=i;}
let v=scenes[i],t=v.d*p,u=t+starts[i];
ctx.lineCap=ctx.lineJoin='round';cache('bg',W,H,bg);
for(let j=0;j<61;j++){let x=(1351*R(j)+u*(4+R(j+88)*11))%1351-30,y=95+R(j+754)*463+9*sin(t*.8+j);dot(x,y,1+2*R(j+30),mint+'30')}
ctx.save();ctx.beginPath();ctx.rect(0,85,W,469);ctx.clip();ctx.translate(640,311);art(v,p,t,i);ctx.restore();
let first=id!==4?0:i<40?0:i<62?40:i===62?62:63,limit=id!==4?scenes.length:i<40?40:i<62?62:i===62?63:68;
let ans=v.c&&p>=.53;
cache('ui'+i+!!ans,W,H,()=>{
box(0,0,W,86,0,lin(0,0,0,86,'#071420','#071420f3'));
txt(v.h,1236,43,42,white,782,'right');txt(v.part,48,43,28,mint,318,'left');
line(44,85,1236,85,mint+'56',2);
box(0,554,W,166,0,'#06121efa');line(0,555,W,555,mint+'55',2);
txt(v.a,640,592,34,white,1190);txt(ans?v.c:v.b,640,638,33,ans?gold:mint,1190);
txt(v.tag,1229,688,23,gold,294,'right');
txt('أحياء  •  الفصل الثالث     /     '+(id===4&&i===62?'السراخس':ar(i-first+1)+' من '+ar(limit-first)),48,688,21,'#b3cbd0',306,'left');
});
let period=(starts[limit]||total)-starts[first]; for(let j=first;j<limit;j++){let a=372+543*((starts[j]-starts[first])/period),b=543*(scenes[j].d/period)-3;box(a,685,b,5,2,'#34505b');if(j<=i)box(a,685,b*(j===i?p:1),5,2,mint)}
fade(.44*(1-e(t,0,.32)+e(t,v.d-.26,v.d)),()=>box(0,0,W,H,0,'#04111a'))
}

 return {frame,discard};
}

// The returned painter supports arbitrary seeks, including jumping between
// reels before the preceding scene's answer has appeared. The player may
// call dispose on exit to release the current plates immediately.
export function makeOriginal(canvas) {
 if(canvas.width!==W)canvas.width=W;
 if(canvas.height!==H)canvas.height=H;
 let active=0, reel=null;
 function dispose(){
  reel?.discard();
  reel=null;
  active=0;
  clearInsect();
  clearFern();
  clearBloom();
  clearFruit();
 }
 const paint=(j,p)=>{
  if(!Number.isInteger(j)||!order[j]||!Number.isFinite(p)) throw new RangeError('رقم مشهد أو توقيت غير صالح');
  const {id,index}=order[j];
  if(active!==id){
   if(reel)dispose();
   reel=makeReel(canvas,id);
   active=id;
  }
  const ctx=canvas.getContext('2d');
  ctx.save();
  try{
   ctx.resetTransform();
   ctx.globalAlpha=1;
   ctx.globalCompositeOperation='source-over';
   reel.frame(index,Math.max(0,Math.min(1,p)));
  }finally{ctx.restore();}
 };
 paint.dispose=dispose;
 return paint;
}

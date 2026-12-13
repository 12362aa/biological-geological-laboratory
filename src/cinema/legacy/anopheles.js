import {createCanvas} from "./surface.js";
// Female Anopheles, side view. Coordinates in local illustration units.
const pi=Math.PI, c=Math.cos, s=Math.sin
let g, seed=27485
const rnd=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296)
const stops=(gr,a)=>{a.forEach((col,i)=>gr.addColorStop(i/(a.length-1),col));return gr}
const linear=(x,y,X,Y,...a)=>stops(g.createLinearGradient(x,y,X,Y),a)
const radial=(x,y,r,...a)=>stops(g.createRadialGradient(x,y,0,x,y,r),a)
function paint(p,col,edge,w=1){
  if(col){g.fillStyle=col;g.fill(p)}
  if(edge){g.strokeStyle=edge;g.lineWidth=w;g.stroke(p)}
}
function form(data,...a){const p=new Path2D(data);paint(p,...a);return p}
function line(x,y,X,Y,col,w){const p=new Path2D();p.moveTo(x,y);p.lineTo(X,Y);paint(p,null,col,w)}
function oval(x,y,a,b,col,z=0,edge,w){
  const p=new Path2D();p.ellipse(x,y,a,b,z,0,2*pi); paint(p,col,edge,w); return p
}
function place(x,y,z,fn){
  g.save();g.translate(x,y);g.rotate(z);fn();g.restore()
}
const bone='#272026', pale='#f6d9a2', hair='#fff1c49c', chestnut='#805038'
const steel=['#e5cb98','#855f44','#48322b','#211923','#0c1016','#493629']
function abdomen(){
  // membranes under the abdominal plates
  form('M 26 -8 Q 45 -6 70 -13 C 132 -20 212 -17 241 -10 L 260 -4 L 262 6 Q 204 18 91 14 L 31 11 Z',linear(0,-16,0,16,...steel),'#fecfab87',1.1)
  const xx=[39,62,94,128,160,190,217,241,257], rr=[7,12,15,16,16,15,14,10,5]
  for(let i=7;i>=0;i--){
    const a=xx[i],b=xx[i+1],d=rr[i],e=rr[i+1],m=(d+e)/2
    const wl=linear(0,-m-1,0,m+1,'#e3bf83','#8f6035','#473024','#271922','#0f1117','#503123','#b68a59')
    const shape=form('M'+a+' '+(-d)+' Q '+(a+9)+' '+(-d-3)+' '+(b+1)+' '+(-e-1)+' Q '+(b+6)+' 0 '+(b-1)+' '+e+' Q '+(a+10)+' '+(d+2)+' '+a+' '+d+' Q '+(a+4)+' 0 '+a+' '+(-d)+'Z',wl,'#1d1421',.7)
    g.save();g.clip(shape)
    form('M'+(b-4)+' -20 Q '+(b+2)+' 0 '+(b-7)+' 20 L '+(b+12)+' 20 L '+(b+12)+' -20 Z',linear(0,-m,0,m,'#fff7c9','#c39c62','#976633','#f4d59b'))
    for(let j=0;j<130;j++){
      const x=a+rnd()*(b-a+2),y=(rnd()*2-1)*m
      line(x,y,x+1+rnd()*1.3,y+.36*s(y),rnd()>.5?'#ffe4a42b':'#120d1b48',.5+rnd()*.42)
    }
    g.restore()
    for(let j=0;j<8;j++){
      const u=rnd(),x=a+(b-a)*u,y=d+(e-d)*u
      line(x,y-.5,x+rnd()*9+4,y+1+rnd()*4,hair,.48)
      line(x,-y,x+4+rnd()*7,-y-3*rnd()-1,'#d5b87caa',.59)
    }
    line(a+2,-d-1,b-2,-e-1,'#ffedb392',1)
  }
  oval(260,-2,8,3.8,bone,-.2,pale,.6);oval(260,2,7,3.1,bone,.12,'#af957a',.6)
  for(let i=0;i<15;i++)line(260,0,267+5*rnd(),8-16*rnd(),hair,.48)
}
function wing(){
  const outline='M0 0 C52 -9 149 -20 202 -16 C237 -14 262 -1 250 12 C227 34 135 34 79 24 Q36 20 0 5Z'
  const skin=form(outline,linear(0,-18,0,32,'#81dae866','#fee8b149','#edf4e749','#b9e6fe5b','#f6c48346'),'#f7daae',1.2)
  g.save();g.clip(skin)
  for(let j=0;j<1600;j++){
    const x=rnd()*249,y=rnd()*50-18
    oval(x,y,.2+rnd()*.48,.22,rnd()>.6?'#ffeacf77':'#110e2340')
  }
  for(let j=0;j<7;j++){
    const x=25+rnd()*240
    line(x,-20,x-40,40,['#67b4cf24','#c2efa521','#ffc5941d'][j%3],16+rnd()*22)
  }
  const veins=[
    'M1 0 Q84 -8 156 -11 Q226 -14 245 -5',
    'M3 1 Q98 -3 134 -6 C184 -10 221 -5 252 4',
    'M9 2 Q89 4 117 1 L131 -5',
    'M116 1 Q148 -1 166 -2 L187 -7',
    'M166 -2 Q222 3 251 11',
    'M3 3 Q53 7 85 8 L108 3 Q167 3 241 18',
    'M84 8 Q104 9 132 9 L154 5',
    'M132 9 Q166 10 218 26',
    'M3 3 Q51 10 98 15 L115 9',
    'M98 15 Q128 20 180 30',
    'M2 4 Q48 14 71 17 Q103 19 124 29',
    'M7 5 Q40 16 83 25']
  for(const v of veins){form(v,null,'#151723c7',1.95);g.translate(0,.6);form(v,null,'#f9daa6d4',.7);g.translate(0,-.6)}
  g.restore()
  // Scales on the costa and longitudinal veins, in pale and dark stretches.
  for(let i=0;i<245;i+=.67){
    const y=-.147*i+.00021*i*i+.00000059*i*i*i+ .0079*Math.max(0,i-205)**2
    let light=i<17||i>32&&i<40||i>64&&i<78||i>121&&i<137||i>164&&i<178||i>207&&i<220||i>239
    for(let j=0;j<2;j++)
      oval(i,y+j*2-rnd(),1.8+rnd()*1.7,.69+rnd()*.45,light?(rnd()>.5?'#f8e6ba':'#d9b57f'):(rnd()>.21?'#201921':'#76513c'),-.57+j*.27+.5*(i/250)**4)
  }
  for(const [a,b,h,H] of [[49,72,7,7],[94,123,0,-1],[136,166,-6,-8],[174,193,8,10],[205,225,5,8],[193,205,19,23],[111,125,16,18],[227,240,13,17],[78,83,19,20]]){
    for(let x=a;x<b;x+=.8)oval(x,h+(H-h)*(x-a)/(b-a)+rnd()*2,2,.97,rnd()>.3?'#30232bcb':'#91724ba8',-.35)
  }
  for(let i=0;i<160;i++){
    const u=i/160,u1=1-u
    let x=250*u1**3+681*u1*u1*u+405*u1*u*u+79*u**3,y=12*u1**3+102*u1*u1*u+102*u1*u*u+24*u**3
    line(x,y,x+3+5*(1-u)**3,y+1+rnd()*5,(i%33>9)?'#bfa477b8':'#f6dcb6ef',.7)
  }
  form('M 80 24 Q 222 45 251 11',null,'#211b2288',1.1)
  oval(3,3,8,5,linear(0,-4,0,9,...steel),0,'#f6d8a3',.7)
}

function body(){
  abdomen()
  oval(-37,0,14,10,linear(0,-9,0,10,...steel))
  const thorax=form('M-38 -1 Q-40 -22 -15 -31 Q 8 -37 30 -22 C53 -7 37 16 20 23 Q3 32 -21 26 Q-39 17 -38 -1Z',radial(-11,-23,52,'#d3ad75','#956543','#503325','#2b1e20','#15151b'),'#d6a971',.8)
  g.save();g.clip(thorax)
  form('M -44 -21 Q-6 -35 34 -7 Q 14 -28 -5 -32 Z','#18161bc9')
  form('M -34 -14 Q-25 -21 -1 -16 Q-18 -9 -19 -3 L-11 8 L-26 1 Z','#30202a')
  form('M-22 1 Q-7 15 25 12 L 14 25 L-4 20 Z','#965934')
  for(let i=0;i<770;i++){
    const x=rnd()*82-40,y=rnd()*64-34
    line(x,y,x+1.5+rnd()*3,y-.1*x*(y<0?-1:1),rnd()>.51?'#ffebbd4e':'#1f161a47',.41+rnd())
  }
  g.restore()
  for(let j=0;j<64;j++){
    const u=rnd()*2.7+.2,x=-1+38*c(u),y=-29*s(u)-3
    line(x,y+2,x+rnd()*12+1,y-4-rnd()*7,hair,.58)
  }
  form('M -31 -18 Q -8 -41 26 -23',null,'#f5e6b6db',1.7)
  form('M -29 -7 Q -29 6 -14 14 Q 6 17 15 12',null,'#d7ac75',1)
  for(let i=-1;i<=1;i++)oval(i*15+1,19,7,10,radial(i*15-2,14,15,'#e3ad6c','#382223','#150f14'),-.2,'#d3ad79',.67)
  line(28,13,45,23,'#c4a67a',2)
  oval(46,24,5.4,3.7,radial(44,22,7,'#fff1c4','#dbaf6e','#5a3f2f'),.5)
  oval(-56,0,19,16,radial(-63,-9,27,'#c9a172','#5b3c29','#1a1517'),.35,pale,.9)
  oval(-72,1,7,6,linear(0,-5,0,6,...steel),0,pale,.45)
  for(let j=0;j<42;j++){
    const x=-56+24*(rnd()-.5),y=-13+3*rnd()
    line(x,y,x-3+rnd()*10,y-7*rnd()-3,hair,.64)
  }
  const eye=oval(-56,-3,14.4,13.1,radial(-61,-7,23,'#9daba1','#356161','#1c2636','#0a0c11','#3f2f33'),.35,'#e3bf88',1.12)
  g.save();g.clip(eye)
  for(let i=-8;i<=8;i++)for(let j=-8;j<=8;j++)oval(-56+j*2.1+(i%2),-3+i*1.89,.93,.83,'#080b147f',.2,'#e5f5f02d',.22)
  g.restore()
  oval(-63,-10,4,1.4,'#f6faffb1',-.36)
  oval(-66,-7,1.1,1.1,'#fffadd')
  oval(-53,4,3,.8,'#ffffff53',-.47)
}
function mouth(){
  form('M -108 69 L -202 132 Q -226 149 -234 158 L -235 160 Q -232 160 -230 157 L -108 76 Z',bone,'#e3c490',.8)
  line(-116,76,-231,157,'#cf9f67',1.22)
  oval(-233,158.4,2.4,1.6,'#2b181a',-.63,'#eecea3',.4)
  for(let j=0;j<2;j++)place(-114,70+j*7,pi-.49-.036*j,()=>{
    const r=[0,25,57,93,123,146]
    for(let i=0;i<5;i++){
      const x=r[i],n=r[i+1]
      line(x,0,n,0,'#806545',5.9-i*.42)
      line(x,0,n,0,bone,4.8-i*.46)
      line(n-(i===4?9:5),0,n,0,'#e8d5ac',4.13-.36*i)
      for(let k=1;k<(n-x);k+=1.5){
        const h=rnd()>.5?-1:1
        line(x+k,2*h,x+k+2+rnd()*3,h*(2+rnd()*2.8),'#f7d5a488',.42)
      }
    }
  })
}
function feeler(){
  oval(0,0,4.5,4,radial(1,1,5,'#f2d093','#503021','#16141d'),0,'#ceaf74',.49)
  for(let i=0;i<13;i++){
    const y=-i*.012
    const x=(i+1)*9.62
    line(x-9.7,0,x,0,'#fff3c9',2.2-.08*i)
    line(x-9.7,.55,x,.55,'#25181b',1.65-.07*i)
    oval(x,y,1.6,1.08,'#dbb687')
    for(let j=0;j<4;j++){
      const h=j<2?-1:1
      line(x,0,x+rnd()*8+1,h*(2+rnd()*7),'#f5dbaaa3',.64)
    }
  }
}
function leg(points,t,w,far){
  if(far)g.globalAlpha*=.73
  const u=s(t*2.7+w)+.34*s(t*7.2+w*1.9)
  const [x,y,a,b,m,n,q,h]=points
  const hasFoot=h===160
  const coords=[[x,y],[a+u*1.4,b+u*1.8],[m-u,n+u*1.6]]
  for(const v of [.35,.59,.76,.91,1]){
    coords.push([m+(q-m)*v-u*(1-v),n+(h-n)*v-(hasFoot? 7*s(v*pi):15*s(v*pi)+u*v*5)+(1-v)*u*1.6])
  }
  for(let i=0;i<coords.length-1;i++){
    const [x,y]=coords[i],[X,Y]=coords[i+1]
    const size=[3,1.98,1.48,1.27,1.15,1,.8][i]*(far?.86:1)
    const d=Math.hypot(X-x,Y-y)
    place(x,y,Math.atan2(Y-y,X-x),()=>{
      const v=size
      line(0,0,d,0,'#c99f6c',v*2+.75)
      line(0,0,d,0,linear(0,-v,0,v,...steel),v*2)
      line(v,-v*.74,d*.68,-v*.74,'#fbe9ad8a',.68)
      if(i<5){
        line(d-v*2,0,d+.6,0,'#e8cb98',v*1.97)
        oval(0,0,v*1.35,v*1.2,bone,0,pale,.54)
      }
      if(i<2){
        let b=0
        for(let f=2;f<d;f+=3+rnd()*2){
          const z=(++b%2===0?1:-1)
          line(f,z*v*.76,f+2.6+rnd()*4,z*(v+1+rnd()*3),hair,.5)
        }
      }
    })
  }
  const [tx,ty]=coords.at(-1)
  line(tx,ty,tx+Math.sign(q-m)*2.4,ty-1.3,'#e6c797',1.5)
  if(hasFoot) oval(tx,ty,12,2.4,'#260d1344')
  if(far)g.globalAlpha/=.73
}
let sprites
function sprite(fn,x,y,w,h){
  const scale=2
  const img=createCanvas(w*scale,h*scale),ctx=g
  g=img.getContext('2d');g.scale(scale,scale);g.translate(-x,-y)
  g.lineCap=g.lineJoin='round'
  fn()
  g=ctx
  return ()=>g.drawImage(img,x,y,w,h)
}
export default function(ctx,t=0){
  g=ctx
  if(!sprites)sprites={body:sprite(body,-87,-49,365,90),wing:sprite(wing,-8,-28,275,75),mouth:sprite(mouth,-249,53,149,113),feeler:sprite(feeler,-7,-13,145,26)}
  seed=12967
  g.save();g.lineCap=g.lineJoin='round'
  const angle=-.60
  const tremor=Math.exp(-9*(s(1.5*t)-.9)**2)*s(36*t)
  const anten=s(2*t)*.043+s(4.9*t)*.015
  leg([-53,47,-158,-34,-244,92,-297,160],t,1,true)
  leg([-37,54,-11,-23,106,99,173,160],t,3,true)
  leg([-25,46,81,-34,177,84,277,160],t,5,true)
  place(-52,32,angle,()=>{
    place(11,-17,-.12+.022*s(t*3.2)-.067*tremor,()=>{
      g.globalAlpha*=.83;sprites.wing()
    })
    sprites.body()
  })
  sprites.mouth()
  place(-115,58,pi+.35+anten,sprites.feeler)
  place(-113,60,pi+.045-.65*anten,sprites.feeler)
  leg([-55,58,-150,12,-222,122,-265,160],t,2,false)
  leg([-40,51,-7,-5,10,119,70,160],t,4,false)
  leg([-29,45,91,9,158,124,243,160],t,6,false)
  place(-53,11,angle+.253+.019*s(t*3.3)+.063*tremor,sprites.wing)
  g.restore()
  g=null;
}
export function clearSprites(){sprites=null;seed=27485;g=null;}

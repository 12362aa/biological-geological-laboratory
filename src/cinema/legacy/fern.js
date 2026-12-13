import {createCanvas} from "./surface.js";
const {sin,cos,PI}=Math
const rnd=i=>{let n=sin(i*743.19+14.11)*28123;return n-Math.floor(n)}
const S=2
const sprite=(x,y,w,h,fn)=>{
 const c=createCanvas(w*S,h*S),g=c.getContext('2d')
 g.scale(S,S);g.translate(-x,-y);g.lineCap=g.lineJoin='round';fn(g)
 return (o,u=0,v=0,r=0)=>{o.save();o.translate(u,v);o.rotate(r);o.drawImage(c,x,y,w,h);o.restore()}
}
const path=(g,d,fill,col,width=1)=>{
 const p=new Path2D(d)
 if(fill){g.fillStyle=fill;g.fill(p)}
 if(col){g.strokeStyle=col;g.lineWidth=width;g.stroke(p)}
}
const grad=(g,x,y,X,Y,...cs)=>{
 const p=g.createLinearGradient(x,y,X,Y)
 cs.forEach((c,i)=>p.addColorStop(i/(cs.length-1),c))
 return p
}
const paint=[
 ['#103427','#21613d','#468345','#90b657','#c2dd6d'],
 ['#143c32','#20744d','#5fae56','#8bc356','#d6ed95'],
 ['#15412d','#338441','#7dc449','#b6d95c','#e6ed8c'],
 ['#10382a','#2b6d40','#659e38','#a6cf56','#e9ed89']
]
function pinna(g,cols,k,a){
 const [shade,lo,mid,light,edge]=cols
 const n=9
 // Rippled margins along two independently lit lamina halves.
 for(const s of [-1,1]){
   const rim=x=>Math.sin(PI*Math.pow(x,.64))**.73*(6.1+.54*sin(k))+.66*(1-x)
   const rib=x=>-4*x*x+2.3*sin(x*PI)*cos(k)
   let d='M0 0'
   for(let i=0;i<n;i++){
     const x=(i+1)/n, x0=x-.6/n, w=rim(x)
     d+=' Q'+(x0*48)+' '+(rib(x0)+s*rim(x0)*1.09)+' '+(x*48)+' '+(rib(x)+s*w)
     if(i<n-1)d+=' l-1.05 '+(-.85*s)
   }
   d+=' Q23 '+(4.42*cos(k))+' 0 0 Z'
   const lit=s===a
   path(g,d,lit?grad(g,0,0,46,-6,lo,mid,light,edge):grad(g,0,-1,50,-7,shade,lo,mid,light),shade,.43)
   for(let i=1;i<n-1;i++){
     const x=i/n
     path(g,'M'+(x*48-4.5)+' '+rib(Math.max(0,x-.1))+' q 3.9 '+(s*rim(x)*.15)+' 5.5 '+(s*rim(x)*.9-.7*x),null,lit?'#f4ffc977':'#c0e98866',.48)
   }
 }
 path(g,'M0 0 Q23 '+(4.42*cos(k))+' 47 -4',null,'#d9ed78bb',.62)
}
function frond(n,lean,bend,height,width,pairs,palette){
 const px=u=>lean*u+bend*u*(u-1), py=u=>-height*u, col=paint[palette]
 const left=Math.min(lean,-2)-70, right=Math.max(lean,2)+70
 return sprite(left,-height-46,right-left,90+height,g=>{
   let mid='M0 0 Q'+((lean-bend)/2)+' '+(-height*.5)+' '+lean+' '+(-height)
   path(g,mid,null,'#142717',4.8)
   path(g,mid,null,grad(g,0,0,0,-height,'#78512d','#bbcc52','#99c755',col[3]),3.2)
   g.save();g.translate(-.9,0);path(g,mid,null,'#fff8a980',.77);g.restore()
   for(let i=0;i<pairs;i++)for(let s of [-1,1]){
      const j=i*2+n*52+s*.5
      let a=(i+(s+1)*.145)/pairs
      let u=.24+a*.76
      const tangent=Math.atan2(lean+(u*2-1)*bend,height)
      const size=(.57+.45*Math.sin(PI*Math.pow(a,.78)))*(1-.76*a**4)*width*(.93+.13*rnd(j))
      g.save()
      g.translate(px(u),py(u))
      g.rotate(tangent+s*(-.25-.13*rnd(j+4)-.46*a**3))
      g.scale(size*s,size*(.9+.14*rnd(2*j)))
      pinna(g,col,j,-s)
      g.restore()
   }
   g.save();g.translate(px(.988),py(.988));g.rotate(Math.atan2(lean+bend,height)-PI/2);g.scale(.36,.46)
   pinna(g,col,n,1);g.restore()
   for(let j=0;j<22;j++){
     const u=.23*rnd(j),x=px(u),y=py(u),s=j%2?1:-1
     path(g,'M'+x+' '+y+' q '+4*s+' -4 '+(5*s)+' -7',null,'#bb853ca8',.75)
   }
 })
}
function underground(g){
 for(let i=0;i<24;i++){
   const x=-112+10*i, dx=(rnd(i+49)-.5)*61+.48*x, h=42+40*rnd(i+33)
   const pt=t=>[x+dx*t+6*sin(i*2+t*9)*t,118+t*h+5*sin(i+t*14)*t]
   let last=pt(0)
   for(let j=1;j<=26;j++){
     let t=j/26,[X,Y]=pt(t),d='M'+last.join(' ')+' L'+X+' '+Y
     path(g,d,null,'#c2955c',3.3*(1-t)+.55)
     path(g,d,null,'#efca88',1.1*(1-t)+.34)
     if(j%4===0){
       let s=rnd(i*33+j)<.5?-1:1
       path(g,'M'+X+' '+Y+' q '+s*5+' 9 '+s*(7+rnd(j+i)*10)+' '+(4+10*rnd(i+j)),null,'#cca471',.76)
     }
     last=[X,Y]
   }
 }
 const stem='M-132 117 Q-128 103 -105 104 Q-42 108 -22 103 Q11 99 52 105 Q78 109 116 102 Q143 98 147 110 Q132 127 102 126 Q53 129 14 123 Q-59 128 -85 126 Q-119 130 -132 117Z'
 path(g,stem,grad(g,0,102,0,128,'#8b6841','#e1b965','#a77437','#74492c','#3c2c1f'),'#492c1b',2)
 for(let i=0;i<21;i++){
   const x=-124+12.7*i,y=105+(i%3)
   path(g,'M'+x+' '+y+' q-6 13 -1 20',null,'#482712ac',1.9)
   path(g,'M'+(x+2)+' '+y+' q-6 13 -1 20',null,'#f8d58b90',1.15)
   for(let j=0;j<3;j++){
     const a=rnd(i+j*42)
     path(g,'M'+(x+2)+' '+(y+6+4*j)+' q-2 -5 '+(-4-a*9)+' '+(-2-a*6)+' q6 11 '+(4+a*9)+' '+(2+a*6),'#784827a6','#fce4a891',.63)
   }
 }
 path(g,'M118 104 Q130 83 151 94 Q135 97 133 108Z',grad(g,120,107,145,92,'#6f6029','#c6c76a','#93b840'),'#d3ce88',.88)
}
let lib
function assets(){
 const fs=[[-44,-117,-52,225,.8,17,0],[32,121,70,214,.8,17,0],[-84,-169,-207,117,.71,16,1],[79,175,191,100,.74,16,1],[3,12,15,293,1.02,20,2],[-23,-91,-39,141,.63,12,3],[24,83,17,107,.64,12,2]]
 return {soil:sprite(-236,79,472,146,underground),fans:fs.map(([base,...args],i)=>[base,frond(i,...args)])}
}
export default function(g,t=0){
 if(!lib)lib=assets()
 g.save()
 g.imageSmoothingEnabled=true
 for(let i=0;i<lib.fans.length;i++){
   const [base,draw]=lib.fans[i]
   const sway=.014*sin(.97*t+base*.01)+.009*sin(1.57*t+.45*i)+.003*sin(2.8*t-i)
   draw(g,base,111,sway)
 }
 lib.soil(g)
 g.restore()
}


export function clearSprites(){lib=null;}

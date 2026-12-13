import {createCanvas} from "./surface.js";
const {PI,sin,cos,min,max}=Math
const sat=x=>min(max(x,0),1)
const atlas={}
function plate(id,X,Y,w,h,draw){
 const c=createCanvas(2*w,2*h),g=c.getContext('2d')
 g.scale(2,2);g.translate(-X,-Y);g.lineCap='round';g.lineJoin='round'
 let z=73917+id.length
 const rand=()=>((z=Math.imul(z,1664525)+1013904223>>>0)/4294967296)
 const grad=(a,k)=>{k.forEach((v,i)=>a.addColorStop(i/(k.length-1),v));return a}
 const l=(x,y,u,v,...k)=>grad(g.createLinearGradient(x,y,u,v),k)
 const r=(x,y,m,...k)=>grad(g.createRadialGradient(x,y,.1,x,y,m),k)
 function paint(p,col,line,b){if(col){g.fillStyle=col;g.fill(p)}if(line){g.strokeStyle=line;g.lineWidth=b;g.stroke(p)}return p}
 const p=(s,col,line,b=1)=>paint(new Path2D(s),col,line,b)
 const dot=(x,y,w,h,col,a=0,line=null,b=.7)=>{let o=new Path2D();o.ellipse(x,y,w,h,a,0,2*PI);paint(o,col,line,b)}
 function grain(d,x,y,w,h,n){
  g.save();g.clip(d)
  for(let i=0;i<n;i++){
   const rr=rand()*.75+.12
   dot(x+rand()*w,y+rand()*h,rr,rr*.65,i%2?'#ffd88744':'#42051e29')
  }
  g.restore()
 }
 draw({p,dot,g,l,r,rand,grain})
 atlas[id]=(ctx)=>{ctx.drawImage(c,X,Y,w,h)}
}
function prepare(){
 for(let j=0;j<3;j++)plate('petal'+j,-77,-298,154,306,({p,dot,g,l,r,rand,grain})=>{
  let d=p('M0 3 C-7 -18 -12 -49 -19 -79 C-32 -124 -67 -176 -66 -218 C-66 -235 -61 -243 -56 -248 C-57 -263 -43 -274 -29 -273 C-18 -287 -10 -277 -1 -286 C8 -294 18 -285 23 -280 C43 -291 51 -271 50 -260 C60 -259 65 -251 65 -245 C73 -237 67 -218 65 -208 C62 -168 29 -117 20 -75 C17 -59 11 -14 0 3Z',l(0,-286,0,-8,...[
   ['#ffdbe7','#ef91ad','#cc525d','#9b183d','#560f31'],
   ['#fff7eb','#ffb5c5','#f15877','#c42b59','#761043'],
   ['#ffe2d3','#ffa7aa','#f06275','#b8214a','#67142a']][j]),'#ffebc7e0',.95)
  g.save();g.clip(d)
  g.fillStyle=l(-69,0,67,0,'#660b2a77','#fff1d852','#ffeee60b','#600c390c','#690a2139','#fff5f48e','#9209368a');g.fillRect(-71,-300,145,303)
  for(let a=-14;a<=14;a++){
    let x=a*6.6+rand()*3,y=-295+rand()*13,wide=a*3.9
    let seg='M0 1 Q'+(wide*.54)+' -92 '+wide+' -176 T'+x+' '+y
    p(seg,null,a%2?'#8c0e422b':'#fff0db42',.9+rand()*2)
    p(seg,null,'#91283938',.41)
    for(let b=0;b<8;b++){
      let f=.4+(b+rand())*.069,X=f*wide*1.46
      p('M'+X+' '+(-292*f)+' q'+(a*.33)+' -4 '+(a*.67+rand()*7-3)+' -19',null,'#a2133f24',.62)
    }
  }
  p('M-1 0 Q-18 -123 -6 -194 T-1 -284 L4 -251 Q-1 -178 6 -99Z',l(0,0,0,-285,'#6d1039aa','#fff7b573','#ffefd431'))
  p('M-18 -45 C-53 -147 -89 -213 -60 -268 Q-43 -196 -25 -183 Q-42 -128 -18 -45',l(-55,-202,-22,-217,'#78133244','#ffe2c62c','#ffe0d209'))
  p('M68 -201 Q50 -204 44 -268 Q65 -254 69 -244',l(65,-220,49,-222,'#9015266a','#fff3de59'))
  for(let i=0;i<60;i++){let y=-50-141*rand(),x=(rand()-.5)*(-y)*.47;dot(x,y,.35+rand()*.75,1+rand()*2.3,'#87123e68',x/-y)}
  g.restore();grain(d,-71,-300,145,303,4000)
 })
 plate('sepal',-6,-65,193,87,({p,g,l,grain,rand})=>{
  const d=p('M0 1 C36 4 40 -29 88 -42 Q121 -50 179 -54 C126 -34 135 -10 97 -5 Q42 15 0 1Z',l(92,-51,100,-3,'#c5d551','#86b036','#689837','#254c27'),'#d9da78')
  g.save();g.clip(d)
  for(let i=0;i<21;i++){let x=10*i;p('M'+x+' '+(-x*.31)+' q7 -16 29 -26 m-26 23 q26 7 29 21',null,'#f9ffa657',.65+rand()*.6)}
  p('M-2 2 C75 -6 83 -42 176 -53',null,'#2e542f',3)
  p('M-2 1 C75 -7 83 -43 176 -54',null,'#e0e679',1.54)
  g.restore();grain(d,0,-64,186,80,1200)
 })
 plate('stalk',-22,121,44,90,({p,l,grain})=>{
   let d=p('M-17 123 C-5 154 -14 181 -10 205 Q0 210 11 205 C10 168 9 147 17 123Z',l(-13,0,15,0,'#204225','#95bd44','#b0c459','#597c27','#2d4e21'),'#c9cf65',.68)
   for(let i=-4;i<5;i++)p('M'+i*3+' 134 q'+(i*-1.4)+' 46 0 71',null,'#3448225a',.8)
   grain(d,-16,122,34,86,420)
 })
 plate('base',-76,83,152,66,({p,l,grain})=>{
   let d=p('M-66 101 Q-21 96 1 109 Q35 103 70 100 Q40 135 13 140 Q0 143 -13 140 Q-49 132 -66 101',l(-57,126,61,108,'#426636','#c5c75c','#b4d064','#718728','#334828'),'#cfe478',1.3)
   p('M-60 104 Q-2 153 62 103 Q-20 121 -60 104','#497431')
   grain(d,-66,98,134,45,460)
 })
 plate('anther',-16,-31,32,62,({p,l,grain,dot,rand})=>{
   for(let a of [-1,1]){
     let x=a*5.6
     dot(x,0,6.5,22,l(x-6,0,x+6,0,'#ae4216','#ffe481','#ffac12','#ee6e06','#913408'),a*.06,'#fff1a0',.63)
     for(let i=0;i<170;i++){let q=rand()*2*PI,b=Math.sqrt(rand());dot(x+6*b*cos(q),b*21*sin(q),.47+rand()*.88,.58+rand()*.66,i%4?'#ffea7c88':'#9d4d0e88')}
   }
   p('M0 -18 Q1 1 0 19',null,'#6b2d1099',1.5)
   p('M-8 -18 Q-12 -11 -9 5',null,'#fffbe2ae',1.67)
 })
 plate('ovary',-59,-16,118,146,({p,l,r,dot,grain,g,rand})=>{
   let d=p('M-10 -13 C-12 15 -50 33 -51 69 C-53 103 -28 123 0 123 C28 123 53 103 51 69 C50 33 12 15 10 -13Z',l(-50,10,52,20,'#2e6739','#c9df57','#f6e889','#9ac85e','#4d792d'),'#e8ec8b',1.85)
   grain(d,-53,-6,106,130,2000)
   p('M0 13 C-7 30 -45 49 -42 77 C-39 126 39 126 42 77 C45 49 7 30 0 13Z',r(6,78,54,'#345026','#597b22','#1b3422','#373e1c'),'#fff1a0',3)
   p('M-4 12 Q0 31 -5 112 L5 113 Q1 34 5 12',l(-4,0,5,0,'#a8bb40','#f5f5a8','#a9c344'))
   for(let y of [47,70,93])for(let a of [-1,1]){
     let x=a*(y===70?20:16.3)
     let s=y===70?1:.85
     g.save();g.translate(x,y);g.scale(a*s,s)
     p('M-18 3 Q-11 18 0 6',null,'#eebd6b',3.5)
     dot(0,0,11.5,9.2,r(-3,-3,15,'#fffcdc','#ffdc84','#ef811f','#944017'),-.36,'#fff2b1',1.4)
     dot(1,0,5.8,3.8,'#9c4c22',-.47)
     dot(1,-1,4.7,2.7,'#fed89f',-.47)
     dot(-3,-5,4,1.7,'#fffde6ad',-.45)
     g.restore()
   }
 })
 plate('style',-38,-193,76,192,({p,l,dot,grain,rand,r})=>{
  let d=p('M-10 -8 Q-6 -68 -8 -138 Q-9 -156 -20 -162 L20 -162 Q9 -156 8 -138 Q6 -68 10 -8Z',l(-11,0,11,0,'#5d8a30','#f8eb9c','#dfed7c','#93b64b','#557a26'))
  p('M0 -164 L0 -10',null,'#879732',2)
  p('M-8 -137 Q-7 -72 -10 -9',null,'#fcf2a7',1.2)
  grain(d,-12,-155,24,151,550)
  p('M0 -156 Q-32 -155 -31 -172 Q-28 -187 -8 -174 Q-1 -171 7 -174 Q26 -187 31 -172 Q34 -156 0 -156',r(-12,-179,40,'#fff4a7','#cee976','#73a340','#4a712e'),'#ebf590',1.3)
  for(let i=-31;i<32;i++){let y=-172-6*Math.sin(Math.abs(i)*.098);dot(i,y+rand()*10,1.46,1.87,i%2?'#ffffa9':'#97bf4a')}
 })
}
export default function(g,t,opts={}){
 if(!atlas.base)prepare()
 const focus=opts.part, o=sat(opts.open??1), w=sat(opts.wilt??0)
 const opacity=k=>!focus||focus===k?1:.17
 function place(key,x,y,ang,scx,scy,a=1){
   if(a<=0)return;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(ang);g.scale(scx,scy);atlas[key](g);g.restore()
 }
 g.save();g.lineCap=g.lineJoin='round'
 if(opts.stalk!==false)place('stalk',0,0,0,1,1,opacity('stalk'))
 for(let j=0;j<3;j++)for(let a of [-1,1]){
  let theta=[.39,.82,1.065][j]*o+.09*(1-o)+.016*sin(t*1.36+a+j*1.53)
  let v=sat(w*1.28-j*.09),h=.91+.07*o
  place('petal'+j,a*(11+j*6),103+21*v*v,(theta+.565*v)*a,a*(.66+.3*o),h*[.94,.98,.96][j]*(1-.105*v),opacity('corolla')*(1-v))
 }
 for(let a of [-1,1]){
   const v=sat(w*1.64-.45)
   place('sepal',a*21,110+13*v,(.025+sin(t*1.2)*.014+.6*v)*a,a*(.49+.52*o),1,opacity('calyx')*(1-v))
 }
 for(let j=0;j<3;j++)for(let a of [-1,1]){
   let v=sat(w*1.56-.12),X=a*([61,106,156][j]*(.66+.34*o)+sin(1.42*t+a*2+j)*2),Y=[-124,-103,-60][j]+4*sin(t+j)*.28
   g.save();g.globalAlpha*=opacity('stamen')*(1-v)
   g.translate(a*29,106);g.rotate(a*.83*v);g.translate(-a*29,-106)
   let d=new Path2D('M'+(a*29)+' 106 Q'+(a*[63,84,117][j])+' 8 '+X+' '+Y)
   for(let [c,b] of [['#88451a99',9],['#dbb75c',7],['#fff2ba',4.8],['#fffdd6',2.1]]){g.strokeStyle=c;g.lineWidth=b;g.stroke(d)}
   place('anther',X,Y,a*(.38+.1*sin(t+a+j)),1,1)
   g.restore()
 }
 place('base',0,0,0,1,1,opacity('base'))
 place('ovary',0,0,0,1,1,opacity('pistil'))
 place('style',0,0,0,1,1,opacity('pistil')*(1-w))
 g.restore()
}

export function clearSprites(){for(const key of Object.keys(atlas))delete atlas[key];}

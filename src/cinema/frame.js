// The projector owns the typography and scenery. No lab templates or lab assets.
export const directional=t=>String(t).replace(/[35]′\s*→\s*[35]′|[35]′/g,v=>'\u2066'+v.replace(/\s/g,'\u00a0')+'\u2069');
const ar=v=>String(v).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
export async function artist(id){
 if(id===1||id===2)return import('./living/organ.js');
 if(id===3)return import('./living/human.js');
 if(id===4)return import('./living/immunity.js');
 if(id===5||id===6)return import('./living/molecules.js');
 if(id===7)return import('./living/earth.js');
 throw new RangeError('Unknown chapter');
}
function backdrop(m){
 const b=document.createElement('canvas');b.width=1280;b.height=720;
 const g=b.getContext('2d'),[night,leaf,gold]=m.palette;
 const i=m.id,R=(s)=>Math.abs(Math.sin(37.19*s+17*i)*783)%1;
 const light=['','#185344','#613950','#5c2c44','#075061','#183b66','#47326c','#524434'][i];
 const wash=g.createRadialGradient(530,240,0,550,344,770);
 [light,night,'#070f1b'].forEach((v,j)=>wash.addColorStop(j*.5,v));
 g.fillStyle=wash;g.fillRect(0,0,1280,720);
 for(let n=0;n<180;n++){
  const x=R(n)*1280,y=R(n+18)*580,s=R(n+9)*42;
  g.save();g.translate(x,y);
  g.globalAlpha=(Math.abs(x-640)/640)**2*.34+.018;
  g.strokeStyle=n%4?leaf:gold;
  g.fillStyle=n%4?leaf:gold;
  g.beginPath();
  if(i===1){
   g.rotate(x);g.ellipse(0,0,s*2,s*.5,0,0,Math.PI*2);g.moveTo(-2*s,0);g.lineTo(2*s,0);
  }else if(i===2){
   for(let k=0;k<7;k++)g.lineTo(s*Math.cos(k*Math.PI/3),s*Math.sin(k*Math.PI/3));
  }else if(i===3||i===4){
   g.ellipse(0,0,s,s*(i===3?1:.52),x,0,Math.PI*2);
   g.stroke();g.globalAlpha*=.38;g.fill();g.beginPath();g.ellipse(-s*.1,0,s*.6,s*(i===3?.6:.28),x,0,Math.PI*2);
  }else if(i===5||i===6){
   const r=i===5?46:26;
   g.translate((n%2?1:-1)*553+640-x,0);
   g.rotate(y*.001);g.moveTo(-r*Math.sin(y*.022),0);g.lineTo(r*Math.sin(y*.022),0);
   g.arc(r*Math.sin(y*.022),0,i===5?3:5,0,Math.PI*2);
  }else{
   g.moveTo(0,0);g.lineTo(s,-s*.45);g.lineTo(2*s,-s*.2);g.lineTo(3*s,-s*.55);
  }
  g.stroke();g.restore();
 }
 for(let k=0;k<24000;k++){g.fillStyle=k%2?'#ffefd30a':'#00000014';g.fillRect(R(k*3)*1280,R(k*7)*720,1.3,1.2)}
 const dark=g.createLinearGradient(0,0,0,720);
 for(const [a,c] of [[0,'#040c18dd'],[.14,'#07101a00'],[.71,'#07101a00'],[.83,'#050c19dd'],[1,'#040c18ff']])dark.addColorStop(a,c);
 g.fillStyle=dark;g.fillRect(0,0,1280,720);
 return b;
}
export async function renderer(canvas,m){
 canvas.width=1280;canvas.height=720;
 const g=canvas.getContext('2d',{alpha:false}),[,leaf,gold]=m.palette;
 let legacy,token=0;
 const [{paint}]=await Promise.all([artist(m.id),document.fonts.load('700 34px AtlasArabic')]);
 const base=backdrop(m),W='#fff9ee';
 function words(t,x,y,width,sz,color,limit=1,align='right'){
  let lines;
  do{
   g.font='700 '+sz+'px AtlasArabic';lines=[''];
   for(const word of directional(t).split(/ +/)){
    const q=(lines.at(-1)+' '+word).trim();
    if(lines.at(-1)&&g.measureText(q).width>width)lines.push(word);else lines[lines.length-1]=q;
   }
   if(lines.length<=limit||sz<=16)break;
   sz--;
  }while(true);
  g.direction='rtl';g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;
  lines.forEach((v,i)=>g.fillText(v,x,y+(i-(lines.length-1)*.5)*sz*1.36,width));
 }
 const render=async (s,p)=>{
  const job=++token;
  if(s.legacy){
   if(!legacy){const original=await import('./legacy/original.js');if(job!==token)return;legacy=original.makeOriginal(canvas)}
   legacy(s.j,p);return;
  }
  if(legacy){legacy.dispose();legacy=null}
  g.save();
  try{
   g.resetTransform();g.globalAlpha=1;g.drawImage(base,0,0);
   words(s.part,1240,33,780,32,W);
   words('الفصل '+ar(m.id)+'    /    '+m.title,40,33,400,23,leaf,1,'left');
   g.save();
   try{
    if(s.quiz){g.translate(7,145);g.scale(.54,.54)}
    else {g.translate(191,55);g.scale(.898,.898)}
    g.beginPath();g.rect(-115,0,1230,570);g.clip();
    paint(g,s,p);
   }finally{g.restore()}
   if(s.quiz){
    const solved=p>=.53;
    words(solved?'راجع إجابتك':'توقّف وفكّر',1220,124,620,31,gold);
    words(s.a,1220,258,634,32,W,5);
    g.fillStyle=leaf+'52';g.fillRect(586,394,634,2);
    words(solved?s.c:s.b,1220,524,634,30,solved?leaf:W,5);
    if(!solved){g.fillStyle=gold;g.fillRect(586,653,634*(1-p/.53),4)}
    words('تطبيق  /  '+s.part,284,523,472,24,leaf,2,'center');
   }else{
    words(s.tag,1236,621,292,28,gold,3);
    g.fillStyle=gold+'9d';g.fillRect(913,584,2,79);
    words(s.a,879,620,843,31,W,3);
   }
   g.fillStyle='#ffffff30';g.fillRect(40,685,1200,2);
   g.fillStyle=leaf;g.fillRect(40,684,1200*(s.start+s.d*p)/m.duration,4);
   words('ص '+ar(s.pages)+'    /    رسم تعليمي بمقياس توضيحي',1238,703,620,17,'#bed1da');
   words(ar(s.j+1)+'  من  '+ar(m.scenes.length),40,703,360,17,leaf,1,'left');
  }finally{g.restore()}
 };
 render.dispose=()=>{token++;legacy?.dispose()};return render;
}

const ar=v=>String(v).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
export async function renderer(canvas,m){
 canvas.width=1280;canvas.height=720;
 const g=canvas.getContext('2d',{alpha:false}),[night,leaf,gold]=m.palette;
 let legacy,last='',image,token=0;
 await document.fonts.load('700 34px AtlasArabic');
 const rect=(x,y,w,h,r,col)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=col;g.fill()};
 function words(t,x,y,width,sz,color,limit=1,align='right'){
  let lines;
  do{
   g.font='700 '+sz+'px AtlasArabic';lines=[''];
   for(let word of String(t).split(/\s+/)){
    let q=(lines.at(-1)+' '+word).trim();
    if(lines.at(-1)&&g.measureText(q).width>width)lines.push(word);else lines[lines.length-1]=q;
   }
   if(lines.length<=limit||sz<=18)break;
   sz--;
  }while(true);
  g.direction='rtl';g.textAlign=align;g.textBaseline='middle';g.fillStyle=color;
  lines.forEach((v,i)=>g.fillText(v,x,y+(i-(lines.length-1)*.5)*sz*1.38,width));
 }
 return async (s,p)=>{
  const job=++token;
  if(s.legacy){
   if(!legacy){const original=await import('./legacy/original.js');if(job!==token)return;legacy=original.makeOriginal(canvas)}
   legacy(s.j,p);return;
  }
  const svg=m.draw(s,s.quiz?.64:p);
  if(svg!==last){
   const pic=new Image(),tall=svg.includes('10 40 630 445'),w=tall?680:830,h=tall?480:480;
   pic.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg.replace('<svg ','<svg width="'+w*1.25+'" height="'+h*1.25+'" style="font-family:Arial,sans-serif;color:#223843" '));
   await pic.decode();if(job!==token)return;
   image=pic;last=svg;
  }
  g.save();g.resetTransform();g.globalAlpha=1;
  g.fillStyle=night;g.fillRect(0,0,1280,720);
  const W='#fffaf0',muted='#bcd1d4',answer=s.quiz&&p>=.53;
  words(s.part,1234,47,800,37,W);
  words('الفصل '+ar(m.id)+'   /   '+m.title,42,46,405,23,leaf,1,'left');
  rect(40,84,1200,2,1,leaf+'58');
  if(s.quiz){
   rect(44,124,480,432,27,'#f8f7f0');g.drawImage(image,48,156,472,324);
   words('تذكّر ما رأيته في الدرس',284,510,450,23,'#244052',1,'center');
   words(answer?'تحقّق من استنتاجك':'توقّف وفكّر',1218,141,640,30,gold);
   words(s.a,1218,267,648,34,W,5);
   rect(573,406,649,2,1,leaf+'45');
   words(answer?s.c:s.b,1218,513,642,31,answer?leaf:muted,5);
   if(!answer)rect(573,611,649*Math.max(0,1-p/.53),5,2,gold);
  }else{
   rect(36,104,837,486,24,'#f8f7f0');
   const scale=(1+.018*Math.sin(p*Math.PI)),w=image.width/image.height*471*scale;
   g.drawImage(image,454-w/2,347-235.5*scale,w,471*scale);
   words(s.h,1235,164,335,35,leaf,2);
   rect(1161,232,70,4,2,gold);
   words(s.a,1235,408,331,31,W,9);
   words(s.tag,455,632,821,32,gold,1,'center');
  }
  rect(40,665,1200,3,1,'#ffffff29');
  rect(40,665,1200*(s.start+s.d*p)/m.duration,3,1,leaf);
  words('ص '+ar(s.pages)+'     •     نموذج تعليمي',1238,696,600,22,muted);
  words('المعمل البيولوجي الجيولوجي     /     '+ar(s.j+1)+' من '+ar(m.scenes.length),42,696,590,22,muted,1,'left');
  g.restore();
 };
}

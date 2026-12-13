// Chapter 7. Every frame is a function of the visible geological state and
// local film time. Sections, motion, grains and crystal sizes are illustrative.
const {PI,sin,cos,abs,exp,min,max,hypot,floor,sqrt}=Math, tau=PI*2;
const wheat='#ffda93', ice='#92edee', ivory='#fff6dc', mint='#a7edb8', pink='#ffa58d', ink='#071927';
const arab=n=>String(n).replace(/\d/g,v=>'٠١٢٣٤٥٦٧٨٩'[v]);
const sat=x=>min(1,max(0,x)), mix=(a,b,t)=>a+(b-a)*t;
const smooth=(t,a=0,b=1)=>{const x=sat((t-a)/(b-a));return x*x*(3-2*x)};
const rand=n=>{const x=sin(n*17.8217+234.123)*67474.981;return x-floor(x)};
const noise=(x,i=0)=>sin(x*.016+i)*2.7+sin(x*.041+i*.1)*1.3+sin(x*.34+i)*.58;
const seq=(n,f)=>Array.from({length:n},(_,i)=>f(i,i/max(n-1,1)));
const range=(a,b,n,f)=>seq(n+1,(_,u)=>{const x=mix(a,b,u);return [x,f(x,u)]});
const shade=(c,t)=>'rgb('+[1,3,5].map(i=>Math.round(min(255,max(0,parseInt(c.substring(i,i+2),16)*t)))).join(',')+')';
const beds=['#b47549','#d9b078','#ae6342','#78473c','#ddb36b','#536f70','#aa7a61','#9f6656','#dba575','#835541'];
const rocks=[['#556846','#1c3234','#989c61','#475933','#35413e'],['#6d746f','#465054','#223342','#adb0ab','#222c34'],['#cac8bb','#909ba5','#283744','#f7efe0','#747a76'],['#edab8c','#ded6bf','#b5988d','#fff4de','#45434b']];
let gritTile;
function grainSource(){
 if(gritTile)return gritTile;
 const tile=typeof OffscreenCanvas==='function'?new OffscreenCanvas(370,277):document.createElement('canvas');
 tile.width=370;tile.height=277;
 const c=tile.getContext('2d'),im=c.createImageData(370,277);
 let seed=9842573;
 for(let k=0;k<im.data.length;k+=4){
  seed=(Math.imul(seed,1664525)+1013904223)>>>0;
  const v=(seed>>>24);
  im.data[k]=v>122?255:8;im.data[k+1]=v>122?233:17;im.data[k+2]=v>122?201:29;
  im.data[k+3]=16+(v&31);
 }
 c.putImageData(im,0,0);
 for(let i=0;i<1550;i++){
  c.fillStyle=i%2?'#180e0e3c':'#fff3c83c';c.beginPath();
  c.ellipse(370*rand(i),277*rand(i+6574),.4+rand(i+987)*2,.4+rand(i+499)*.85,rand(i+77)*.3,0,tau);c.fill();
 }
 gritTile=tile;return tile;
}

export function paint(g,s,p){
 g.save();
 try{
 g.lineCap=g.lineJoin='round';
 const cut=s.cut||{},id=Number(s.lesson.split('-')[1]);
 // Relate a question to the actual comparison. Quiz records use the first
 // source cut by default, which need not depict the situation being asked.
 const checks=s.quiz&&({
  1:[4,{branch:'fossil'}],2:[3,{layer:'mantle'}],3:[5,{form:'graded'}],
  4:[3,{fold:'anticline',amount:75,elements:true}],5:[2,{fault:'normal',amount:80}],
  6:[1,{count:1}],7:[9,{kind:'angular',stage:3}],8:[1,{order:'crystal'}],
  9:[3,{system:'tetragonal',axes:true}],10:[6,{test:'streak'}],
  11:[0,{mode:'scratch',tool:7,mineral:3}],12:[8,{stage:5}],13:[3,{silica:70}],
  14:[2,{texture:'porphyry'}],15:[3,{form:'dyke'}],16:[7,{}],
  17:[3,{mode:'biogenic'}],18:[3,{mode:'petroleum'}],19:[2,{kind:'contact'}],
  20:[0,{edge:'igneous>sediment'}]
 })[id];
 const state=checks?checks[1]:cut.state||{},idx=checks?checks[0]:s.index??0;
 const u=mix(cut.from??0,cut.to??1,p),t=p*(s.d||12),f=smooth(p,.035,.95),wave=sin(PI*p),light=.5-.5*cos(t*2.43);
 const grit=g.createPattern(grainSource(),'repeat');
 const gradient=(v,cs)=>{cs.forEach((c,i)=>v.addColorStop(i/(cs.length-1),c));return v};
 const lin=(x,y,X,Y,...cs)=>gradient(g.createLinearGradient(x,y,X,Y),cs);
 const rad=(x,y,r,...cs)=>gradient(g.createRadialGradient(x,y,0,x,y,max(.1,r)),cs);
 const verts=(a,close=true)=>{const q=new Path2D();a.forEach(([x,y],i)=>i?q.lineTo(x,y):q.moveTo(x,y));if(close)q.closePath();return q};
 const path=(q,c,b,w=1.3)=>{
  if(typeof q==='string')q=new Path2D(q);
  if(c){g.fillStyle=c;g.fill(q)}
  if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke(q)}
  return q;
 };
 const poly=(a,c,b,w)=>path(verts(a),c,b,w);
 const line=(a,c,w=2)=>path(verts(a,false),null,c,w);
 const seg=(x,y,X,Y,c,w)=>line([[x,y],[X,Y]],c,w);
 const oval=(x,y,a,b,c,stroke,w,angle=0)=>{const q=new Path2D();q.ellipse(x,y,max(.01,a),max(.01,b),angle,0,tau);return path(q,c,stroke,w)};
 const dot=(x,y,a,c,stroke,w)=>oval(x,y,a,a,c,stroke,w);
 const rect=(x,y,w,h,c,b,sw,r=0)=>{const q=new Path2D();q.roundRect(x,y,w,h,r);return path(q,c,b,sw)};
 const clip=(q,fn)=>{g.save();g.clip(q);fn();g.restore()};
 const fade=(a,fn)=>{if(a<=0)return;g.save();g.globalAlpha*=min(1,a);fn();g.restore()};
 const tr=(x,y,r,k,fn,ky=k)=>{g.save();g.translate(x,y);g.rotate(r);g.scale(k,ky);fn();g.restore()};
 const rough=(q,a=.89)=>fade(a,()=>path(q,grit));
 const text=(word,x,y,c=ivory,width=430,size=28)=>{
  g.font='700 '+size+'px AtlasArabic,Tahoma,sans-serif';g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';
  g.direction='rtl';g.fillText(word,x,y+3,width);
 };
 const tag=(word,x,y,c=ivory,w=390,sz=27)=>{
  if(s.quiz&&p<.53&&[3,7,10,11,13,16,19].includes(id)){
   if(id===16)word=x<500?'مستديرة':'حادة';
   else if(id===13&&x<500)word='المجموعة ؟';
   else if(id===19&&y>415)word='ما ناتج التحوّل؟';
   else if(id===7||id===3||id===10&&y>470||id===11&&x<360&&y>410)return;
  }
  g.font='700 '+sz+'px AtlasArabic,Tahoma,sans-serif';
  const b=min(w,g.measureText(word).width)+34;
  rect(x-b/2,y-23,b,46,'#061723ed',c+'70',1.5,12);text(word,x,y,c,w,sz);
 };
 const call=(word,x,y,X,Y,c=ice,w=265)=>{
  seg(x,y,X,Y,'#10192199',5);seg(x,y,X,Y,c,2.3);
  dot(X,Y,6,c,ink,2);dot(X,Y,10+light*4,null,c+'66',1.8);tag(word,x,y,c,w);
 };
 function arrow(x,y,X,Y,c=ice,w=4,head=15){
  const a=Math.atan2(Y-y,X-x);
  seg(x,y,X,Y,'#1423319a',w+4);seg(x,y,X,Y,c,w);
  tr(X,Y,a,1,()=>poly([[-head,-head*.58],[2,0],[-head,head*.58]],c));
 }
 function glint(x,y,r=20,c=ivory){
  dot(x,y,r,rad(x,y,r,c+'bc',c+'45',c+'00'));
  seg(x-r,y,x+r,y,c,1.2);seg(x,y-r*.64,x,y+r*.64,c,1.6);
 }
 function shadow(x,y,w,h){tr(x,y,0,w,()=>dot(0,0,1,rad(0,0,1,'#00050ad9','#00111a66','#00182400')),h)}
 function pebble(x,y,r,c,i=0,aspect=.76,round=false){
  if(r<2.5){dot(x,y,r,c);return}
  const a=seq(8,j=>{let o=j*PI/4+rand(71+i)*.66,m=r*(.62+.5*rand(i*31+j));return[x+cos(o)*m,y+sin(o)*m*aspect]});
  let q=round?oval(x,y,r,r*aspect,c,null,0,rand(i+161)*.8-.4):poly(a,c);
  path(q,lin(x,y-r,x+2,y+r,'#ffffef84','#fffde90e','#1c141684'),'#170f1726',.8);
  if(!round&&r>7)poly([a[0],a[1],a[2],[x-r*.13,y-r*.21]],'#2a191833');
 }
 function strata(x0,x1,profile,h=44,n=7,first=0,seed=0){
  for(let i=n-1;i>=0;i--){
   const col=beds[(i+first)%beds.length],y=profile((x0+x1)*.5,i);
   const edge=(x,k)=>profile(x,k)+noise(x,k+seed);
   const top=range(x0,x1,69,x=>edge(x,i)),base=range(x1,x0,69,x=>edge(x,i+1)+1.5);
   const q=poly([...top,...base],col);
   clip(q,()=>{
    path(q,lin(x0,y,x1,y+h,'#190f163b','#fff1bd27','#3117234c'));
    for(let j=0;j<3;j++)line(range(x0,x1,53,x=>mix(edge(x,i),edge(x,i+1),.14+.255*j)+noise(x*.65,j+seed)*.66),j===2?'#311c2237':'#fff5bd45',j===1?2.4:1.3);
    for(let j=0;j<21;j++){
     const k=seed+15*j+i*135,x=mix(x0,x1,rand(k)),y0=edge(x,i);
     if(j%4===0)line([[x,y0],[x+5,y0+h*.31],[x-1,y0+h*.5],[x+8,y0+h]],'#39191640',1.6);
     else seg(x,y0+h*rand(k+321),x+rand(k+10)*25,y0+h*rand(k+321)+.2,'#28121a45',.7+rand(k+22)*2);
    }
   });
   rough(q);line(top,'#20131c82',3);line(top.slice(2,-1),'#fff1c475',.9);
  }
 }
 function bedding(top=157,h=46,n=7,x=62,X=938,start=0){
  const yy=typeof top==='function'?top:()=>top;strata(x,X,(x,i)=>yy(x)+i*h,h,n,start);
 }
 function cap(x,X,top,dx=65,dy=-42,c='#a67a4c'){
  const a=range(x,X,72,x=>top(x)+noise(x));
  const q=poly([...a,...a.map(([x,y])=>[x+dx,y+dy]).reverse()],lin(0,top(x)+dy,0,top(x)+35,shade(c,.78),shade(c,1.4),c),'#fddda67e');
  rough(q);
 }
 function tide(x,X,top,base,amount=1){
  const yy=(x,y)=>y+3*sin(x*.04-t*1.2)+sin(.103*x+t*1.43);
  const a=range(x,X,140,x=>yy(x,top));
  const q=poly([...a,[X,base],[x,base]],lin(0,top,0,base,'#5bc5cfcc','#267e97bc','#1639509d'));
  line(a,'#b8f3e8',2.6);
  clip(q,()=>{
   for(let i=0;i<58;i++){
    let k=i*86.7,xx=x+((rand(k)+p*.3*amount)*(X-x))%(X-x),y=top+(base-top)*rand(k+135);
    line(range(xx-17,xx+40,11,u=>yy(u,y)),i%3?'#adf9eb29':'#0e365642',1+rand(k+300)*2);
   }
  });
 }
 // Small pieces of continental relief, forest canopy and sediment.
 function ridge(x0,x1,y,height,layers=2){
  for(let k=0;k<layers;k++){
   const top=range(x0,x1,91,(x,u)=>y-height*(1-.29*k)*(.6+.33*sin(11*u+k*3)+.17*sin(21*u+3*k)+.13*rand(x)));
   let q=poly([...top,[x1,y],[x0,y]],lin(0,y-height,0,y,k?'#96ab91':'#63868b',k?'#264a4c':'#31566a'));
   for(let j=0;j<top.length-1;j+=2){
    poly([top[j],top[j+1],[top[j][0]-30,y]],j%4?'#fff2ce14':'#081c3324');
   }
   rough(q,.44);
  }
 }
 function glass(x,y,r,base='#5394a0'){
  dot(x,y,r,rad(x-r*.28,y-r*.35,r*1.35,'#f5ffef',base,shade(base,.38)),shade(base,1.2),1);
  oval(x-r*.3,y-r*.4,r*.27,r*.13,'#ffffff88',null,0,-.54);
 }
 function shell(x,y,r,a=0){
  tr(x,y,a,r/50,()=>{
   const spiral=th=>[cos(th)*3.4*exp(th*.214),sin(th)*3.4*exp(th*.214)];
   const outer=range(0,12.9,100,()=>0).map(([v])=>spiral(v));
   const q=poly([...outer,...outer.slice(0,52).reverse()],lin(-42,-48,27,41,'#fff3bf','#e9b776','#805c48'),'#634334',2);
   path(q,grit);line(outer,'#734732',2.5);
   for(let k=4;k<12.8;k+=.245){const [a,b]=spiral(k),[c,d]=spiral(k-tau-.32);line([[a,b],[.63*a+b*.07,.63*b-a*.07],[c,d]],'#815134',1.5);seg(a,b,.59*a,.59*b,'#fff0be',.9)}
  });
 }


 // Projection for finite solids. A crystal turns in space with its axes.
 function project(a,tilt=.37){
  return ([x,y,z])=>{
   const right=x*cos(a)-y*sin(a),front=x*sin(a)+y*cos(a);
   return [right,front*sin(tilt)-z*cos(tilt),front*cos(tilt)+z*sin(tilt)];
  };
 }
 function mineral(kind,x,y,size,angle,axes=false,tint='#96cfdf',mirror=false){
  const hex=kind==='hexagonal',tri=kind==='trigonal',high=hex||tri;
  const [L,W,H,B,D,E]=({
   cubic:[1,1,1,0,0,0],tetragonal:[.76,.76,1.38,0,0,0],
   orthorhombic:[.56,1,1.33,0,0,0],monoclinic:[.56,1,1.23,.36,0,0],
   triclinic:[.68,.96,1.12,.36,-.27,-.32]
  })[kind]||[.94,.94,1.27,0,0,0];
  const vec=(a,b,c)=>[L*a+D*b+B*c,W*b+E*c,H*c];
  const proj=project(angle),n=hex?6:tri?3:4;
  const ring=(z)=>seq(n,i=>high?vec(cos(tau*i/n),sin(tau*i/n),z):vec(i===0||i===3?-1:1,i<2?-1:1,z));
  const top=ring(1),bot=ring(-1);
  const faces=[top,bot,...seq(n,i=>[bot[i],bot[(i+1)%n],top[(i+1)%n],top[i]])];
  if(tri){
   // A single three-sided termination removes the horizontal mirror plane.
   for(const pt of top)pt[2]=.65;
   faces.shift();faces.push(...seq(n,i=>[top[i],top[(i+1)%n],[0,0,1.47]]));
  }
  const pts=faces.map(face=>face.map(proj)).sort((a,b)=>a.reduce((s,v)=>s+v[2]/a.length,0)-b.reduce((s,v)=>s+v[2]/b.length,0));
  tr(x,y,0,size,()=>{
   for(const face of pts){
    let z=face.reduce((v,q)=>v+q[2],0)/face.length;
    let xx=face.reduce((v,q)=>v+q[0],0)/face.length,yy=face.reduce((v,q)=>v+q[1],0)/face.length;
    const light=.83-.25*xx-.25*yy+.13*z;
    fade(z>0?.84:.25,()=>{
     const q=poly(face,lin(xx-.75,yy-.74,xx+.4,yy+.87,shade(tint,light*1.35),shade(tint,light),shade(tint,light*.57)),'#f1fffad5',1.7/size);
     clip(q,()=>{
      for(let i=0;i<24;i++){
       const r=-2+4*rand(i+131);
       seg(r,-2,r-1.05,2,i%2?'#fffde62d':'#0b183625',.006+.015*rand(i+546));
      }
      const shift=-1.4+3*((angle*.8)%1);
      rect(shift,-2,.37,4,lin(shift,0,shift+.37,0,'#fffaff00','#ffffff3d','#fffaff00'));
     });
    });
   }
   if(mirror)poly([vec(-1.4,0,-1.4),vec(1.4,0,-1.4),vec(1.4,0,1.4),vec(-1.4,0,1.4)].map(proj),'#82f3f760',ice,2/size);
  });
  if(axes){
   const dirs=high?[[0,0,1],...seq(3,i=>[cos(i*tau/3),sin(i*tau/3),0])]:[[0,0,1],[1,0,0],[0,1,0]];
   dirs.forEach(([a,b,c],i)=>{
    const [xx,yy]=proj(vec(a,b,c)),dx=xx*size*(high?1.62:1.5),dy=yy*size*1.5;
    const col=[wheat,ice,pink,mint][i];
    fade(.7,()=>seg(x-dx,y-dy,x,y,col,3));arrow(x,y,x+dx,y+dy,col,3,11);
    dot(x+dx,y+dy,4,col);
   });
  }
 }
 function field(){
  const b=state.branch;
  if(b==='structure'){fold(false);return}
  if(b==='petroleum'){reservoir(true);return}
  if(b==='mineral'||b==='chemical'){
   sample(300,290,205,1.12,rocks[3],161,true,.31*f);
   const x=225+164*f,y=285-33*sin(p*tau);
   dot(x,y,44,'#ffffff18',wheat,3);seg(x+39,y-21,636,126,wheat+'9b',1.5);seg(x+39,y+21,636,444,wheat+'9b',1.5);
   const zone=dot(715,284,184,rad(671,221,260,'#315560','#12354b','#09273d'),ice,3);
   if(b==='chemical'){
    clip(zone,()=>{
     for(let i=0;i<350;i++){
      let x=510+rand(i)*397,y=60+rand(i+1223)*431;
      let rich=idx===10?abs(x-914+y*.8+43*sin(y*.027))<72:abs(x-535-y*.5-32*sin(y*.02))<41;
      dot(x,y,2+rand(i+23)*4,rich&&x<510+420*f?wheat:'#77acc5bb');
     }
     seg(510+420*f,57,510+420*f,500,'#bdfcea',3);
    });
   }else mineral('hexagonal',715,284,70+36*f,p*1.8,false,'#deafa1');
   tag(b==='mineral'?'شكل بلوري':idx===10?'توزيع العنصر':'مواضع تركز العنصر',718,511,ice);
   tag('عينة من الموقع',282,511,wheat);return;
  }
  const top=189;
  ridge(56,944,top,128);
  if(b==='strata'){
   const depth=6.8*f;
   for(let i=6;i>=0;i--){
    const hh=46*sat(depth-6+i);
    if(hh>0)strata(56,944,(x,j)=>top+(i+1)*46+(j-1)*hh+6*sin(x*.01),hh,1,i);
   }
   tag('الأقدم في القاعدة',500,520,wheat);
   if(f>.14)call('ترسيب أحدث',795,72,653,top+(7-depth)*46+3,ice);
   return;
  }
  bedding(x=>top+3*sin(x*.008),48,6,56,944);
  if(b==='fossil'){
   const rock=rect(269,221,426,230,'#a77646',wheat,2,46);rough(rock);
   shell(478,327,99,-.81);
   clip(rock,()=>{
    const x=260+460*f;rect(x,212,486,292,lin(x,300,x+32,300,'#c298667e','#b9956b'));rough(rect(x,212,486,292));
    for(let i=0;i<80;i++)pebble(x+42*rand(i),225+222*rand(i+432),2+rand(i+23)*7,'#cda778',i);
   });
   call('بقايا متحجرة',765,79,400+150*f,302+38*cos(t),wheat);return;
  }
  if(b==='water'){
   const q=poly([...range(56,944,55,x=>352+noise(x)+8*sin(x*.014)),[944,428],[56,428]],'#1e799ed8');
   clip(q,()=>{for(let i=0;i<140;i++){
    const xx=56+((rand(i)+p*.7)%1)*888,y=348+rand(i+3311)*87;
    oval(xx,y,6,2.4,'#80ece7a7');
   }});
   rect(656,122,32,281,lin(656,0,688,0,'#878b82','#ffffdc','#56626c'));
   path('M672 389V133H752V157',null,'#174253',17);
   for(let j=0;j<15;j++){
    const q=(j/15+p*1.9)%1;
    dot(q<.7?672:q<.94?672+(q-.7)*333:752,q<.7?386-253*q/.7:q<.94?133:133+(q-.94)*780,5,ice);
   }
   call('نطاق مشبع بالماء',306,78,365,380,ice);return;
  }
  if(b==='engineering'){
   const closing=277*f;
   const danger=rect(457,183,461,301);
   clip(danger,()=>fade(smooth(p,.34,.85),()=>{
    const d=132*f;
    line([[480,181],[553,243],[586,311],[679,413],[709,480]],'#cf533555',d);
    for(let i=0;i<23;i++){
     const y=189+i*13,x=480+(y-181)*.78;
     const k=(i%2?1:-1)*f;
     line([[x,y],[x+k*27,y+2],[x+k*49,y+21],[x+k*97,y+7]],'#451e1f8f',2);
    }
   }));
   for(let x of [305,695]){
    const entrance=path('M'+(x-74)+' 405V303a74 74 0 0 1 148 0v102Z','#162634','#d9d7b9',17);
    path('M'+(x-63)+' 403V303a63 63 0 0 1 126 0v100','#07121b','#506067',6);
    for(let i=0;i<6;i++)seg(x-63+21*i,406,x-49+16*i,371,'#9e978468',3);
    clip(entrance,()=>{
     const roof=217+199*smooth(p,x<500?.1:.33,x<500?.58:.8);
     bedding(189,48,6,x-91,x+91);
     clip(rect(x-78,221,156,roof-221),()=>{
      path(entrance,'#08121e');
      for(let i=0;i<6;i++)seg(x-63+21*i,406,x-49+16*i,371,'#9e978468',3);
      for(let i=0;i<4;i++)path('M'+(x-68+11*i)+' 405V303a'+(68-11*i)+' '+(68-11*i)+' 0 0 1 '+(136-22*i)+' 0v102',null,'#aacabc55',3);
     });
    });
    path(entrance,null,'#dfd0b5',8);
   }
   line([[480,181],[553,243],[586,311],[679,413],[709,480]],ink,8);
   fade(smooth(p,.3,.9),()=>line([[480,181],[553,243],[586,311],[679,413],[709,480]],pink,4));
   seg(187+2.3*closing,182,187+2.3*closing,475,ice,3);
   call('شق يعبر أحد الموقعين',710,64,554,252,pink,310);return;
  }
  if(b==='geophysics'){
   rect(406,136,153,52,'#d1c0a3',ink,4,8);rect(423,147,70,26,'#132735');
   line(range(426,490,64,x=>160+8*sin(x*.55-2*t)*exp(-(((x-458)/20)**2))),mint,2);
   for(let k=0;k<2;k++)dot(515+k*22,161,8,'#566570',ivory);
   clip(rect(56,189,888,285),()=>{
    for(let i=0;i<5;i++){
     const d=(p*1.6+i*.2)%1;
     dot(481,189,433*d,null,ice,6*(1-d));
     if(d>.45)dot(481,561,433*d,null,wheat,4*(1-d));
    }
   });call('جهاز القياس',702,62,548,142);return;
  }
  for(let i=0;i<171;i++){
   const a=(rand(i)+p*1.45)%1,x=65+a*860,y=179-74*abs(sin(PI*a*2))*(.2+rand(i+772))-.4*rand(i+771);
   pebble(x,y,1.5+rand(i+65)*5,'#edc486',i);
  }
  arrow(125,80,198+260*f,80,wheat);tag('نقل الفتات',716,75);
 }
 function globe(){
  const k=state.layer,cr=k==='crust',mant=k==='mantle',outer=k==='outer',ocean=state.crust==='ocean';
  const x=302,y=279,r=223;
  dot(x,y,271,rad(x,y,271,'#56dadc62','#61c9ee25','#60d6e900'));
  const globe=dot(x,y,r,rad(201,142,360,'#62c7cc','#1c6885','#103756','#061526'),'#86d9de',3);
  clip(globe,()=>{
   // Rotating longitudes and shaded continental silhouettes.
   for(let l=-3;l<4;l++)oval(x,y,abs(cos(l*.38+p*.74))*r,r,null,'#a0f4f425',1);
   for(let j=0;j<5;j++){
    const points=seq(81,i=>{
     let a=tau*i/81,r0=.66+.19*sin(5*a+j)+.18*rand(j*120+i),h=100+19*j;
     return[86+92*j+cos(a)*h*r0+p*53,142+(j%3)*122+sin(a)*117*r0];
    });
    rough(poly(points,lin(86,120,270,458,'#849d67','#bfaf78','#4b723e','#766647'),'#d5e7a974',1.2));
   }
   dot(x,y,r,rad(216,148,356,'#dcfbff24','#07365c00','#061738a0','#041229de'));
   const limit=.44+smooth(p)*.27;
   const q=verts([[x,y],...seq(100,(_,u)=>[x+259*cos(mix(-PI*.62,limit*PI,u)),y+259*sin(mix(-PI*.62,limit*PI,u))])]);
   clip(q,()=>{
    [['#996f55','#f5df9d',r],['#883532','#d96943',211],['#d65018','#ffb629',123],['#fa9c23','#fff5b3',49]].forEach(([a,b,l],i)=>{
     const band=dot(x,y,l,rad(x-31,y-27,l*1.25,b,b,a),i===1?'#ffa36b':'#ffe69f',2);rough(band,i===1?.88:.37);
     if(i===1||i===2)for(let j=0;j<125;j++){
      const an=t*.06+rand(j)*tau,z=(i===1?126:53)+rand(j+82)*(i===1?79:65);
      oval(x+z*cos(an),y+z*sin(an),1.4+5*rand(j+223),1.2,'#ffd8976b',null,0,an+1.57);
     }
    });
   });
  });
  const h=cr?217:mant?173:outer?88:30;
  call(cr?'القشرة':mant?'الوشاح':outer?'اللب الخارجي':'اللب الداخلي',651,60,x+h*.83,y-h*.56,wheat);
  if(cr||mant){
   const surf=182,base=ocean?210:248;
   if(ocean)tide(590,952,125,surf);else ridge(590,952,surf,68);
   rough(rect(590,surf,362,base-surf,ocean?'#716969':'#bb8063','#ffd6a1',1));
   rect(590,base,362,302-base,'#985641');rough(rect(590,base,362,302-base));
   rough(rect(590,302,362,146,lin(0,302,0,448,'#a4442d','#f08336','#863329')));
   for(let i=0;i<2;i++){
    const xx=679+i*182;
    oval(xx,375,72,47,null,'#ffdca55c',1.8);
    for(let j=0;j<17;j++){
     const a=(j/17+t*.093)*tau*(i?1:-1);
     oval(xx+72*cos(a),375+47*sin(a),5+j%3,2.7,ivory,null,0,Math.atan2(47*cos(a),-72*sin(a)));
    }
   }
   if(mant){
    call('الغلاف الصخري',730,154,925,256,wheat,228);
    line([[910,surf],[928,surf],[928,301],[910,301]],wheat,3);
    if(idx===2)tag('الأسثينوسفير',765,376,ivory);
    if(idx===3)tag('تيارات الحمل',750,501,ice);
    if(idx===4){for(let j=0;j<4;j++){const y=surf+30*j;seg(590,y,590+302*f,y,wheat+'98',3)}tag('نطاق صلب فوق نطاق لدن',753,479,ice,398,22)}
    arrow(755,277,709-67*f,277,ice);arrow(785,277,831+67*f,277,ice);
   }else tag(ocean?'بازلتية  ٨–١٢ كم':'جرانيتية  نحو ٦٠ كم',771,271,wheat);
   }else if(idx===7){
   const r=154,xx=773,yy=271;
   dot(xx,yy,r,rad(xx-42,yy-82,260,'#ff9f38','#c65520','#632826'),wheat,2);
   dot(xx,yy,61,'#ffcf71',ivory,2);
   seg(xx,yy,xx+min(61,r*f),yy,ice,5);
   if(r*f>61)seg(xx+61,yy,xx+r*f,yy,ivory,5);
   call('١٣٨٦ كم',872,66,xx+30,yy,ice);
   call('٢١٠٠ كم',836,453,xx+98,yy,ivory);
   fade(smooth(p,.65,.98),()=>tag('المجموع ٣٤٨٦ كم',584,465,wheat,211,22));
  }else{
   const edge=dot(763,284,158,rad(712,229,232,'#ffe18d','#c35626','#722d26'),wheat,3);
   clip(edge,()=>{
    for(let j=-5;j<=5;j++)for(let i=-6;i<=6;i++){
     const n=(6+j)*13+i,xx=outer?600+((rand(n)*1.01+p*.42)%1)*337:763+i*32+(j%2)*16;
     const yy=outer?280+139*sin(n*42+t*.46+sin(t*.4))+21*cos(n*56+t):284+j*27.6;
     glass(xx,yy,outer?9+rand(n+521)*8:15.4,n%5?'#dc8541':'#ffe795');
    }
   });tag(outer?'حديد ونيكل منصهران':'مادة صلبة',763,471,wheat);
  }
  text('قطاع تعليمي مكبّر  •  الأبعاد تقريبية',490,537,ivory,725,25);
 }


 function primary(){
  const form=state.form;
  if(form==='mud'){
   // Voronoi polygons shrink from a shared mud surface, opening a joint network.
   const points=seq(68,i=>[72+856*rand(i*91),98+375*rand(i+115)]);
   const tile=rect(72,98,856,375,'#382425','#634034',4,10);
   clip(tile,()=>{
    points.forEach(([x,y],idx)=>{
     let poly0=[[64,90],[944,90],[944,480],[64,480]];
     for(const [a,b] of points){
      if(a===x&&b===y)continue;
      const side=([X,Y])=>(X-(x+a)*.5)*(a-x)+(Y-(y+b)*.5)*(b-y);
      const next=[];
      poly0.forEach((v,j)=>{
       const z=poly0[(j+1)%poly0.length],l=side(v),r=side(z);
       if(l<=0)next.push(v);
       if((l>0)!==(r>0))next.push([mix(v[0],z[0],l/(l-r)),mix(v[1],z[1],l/(l-r))]);
      });
      poly0=next;
     }
     const k=smooth(p,.02+rand(idx)*.46,.93),h=1-.09*k;
     const q=poly(poly0.map(([X,Y])=>[mix(x,X,h),mix(y,Y,h)]),lin(x-40,y-50,x+35,y+45,shade('#ba8858',.78+k*.56),shade('#8a5136',.78+k*.38)),k>.04?'#edc495':'#885332',.3+k*1.8);
     rough(q);
    });
    fade(1-f,()=>{rect(72,98,856,375,'#1c537d84');for(let i=0;i<50;i++)line(range(65+rand(i)*800,135+rand(i)*800,9,x=>100+rand(i+53)*384+3*sin(x*.04+t)),'#a0d4e864',2)});
   });
   for(let i=0;i<7;i++)fade(wave,()=>arrow(108+128*i,90,108+128*i,75-45*((p*2+rand(i))%1),ice,2,9));
   tag('فقد الماء وانكماش الطين',500,518,wheat);return;
  }
  if(form==='graded'){
   tide(72,928,76,477);
   const progress=smooth(p,.04,.95);
   rect(72,477,856,20,'#896449');
   for(let row=0;row<19;row++){
    const r=16.2*exp(-row*.15)+2,yy=475-31*(1-exp(-row*.15))/(1-exp(-.15))-row*3.2-r;
    const n=floor(844/(2*r));
    for(let i=0;i<n;i++){
     const k=row*183+i,a=sat((progress-.027*row-.13*rand(k))/.38);
     let x=78+(i+.55)*844/n+sin(k+t)*10*(1-a),y=mix(89+rand(k+876)*62,yy+rand(k+93)*r*.32,a*a);
     pebble(x,y,r*(.8+.37*rand(k+81)),beds[k%5],k,.95,true);
    }
   }
   tag('أدقّ في الأعلى',805,132,ice);tag('أخشن في القاع',779,474,wheat);return;
  }
  if(form==='cross'){
   if(idx===6) {fold();return}
   if(idx===8){
    tr(-12,123,0,.5,()=>fold());
    tr(494,123,0,.5,()=>crossSection());
    tag('طية في طبقات متصلة',238,461,ice);tag('رقائق داخل طبقة',750,461,wheat);
    return;
   }
   crossSection();return;
  }
  function crossSection(){
   tide(71,929,81,320);
   bedding(417,41,2,71,929);
   const front=idx===7?912+f*163:139+f*936;
   clip(rect(71,199,858,218),()=>poly([[71,199],[front-160,199],[front,417],[71,417]],'#977052'));
   clip(rect(71,199,858,218),()=>{
    for(let i=0;i<18;i++){
     const x=-140+i*69,run=x=>range(0,1,26,(_,v)=>0).map(([v])=>[x+180*v*v,197+220*v]);
     const ribbon=poly([...run(x),...run(x-69).reverse()],beds[(i+1)%5],'#f8d095',2);
     rough(ribbon);
     for(let l=1;l<6;l++)line(run(x-11*l),l%2?'#f9d19d66':'#36272e77',1.3);
    }
    if(front<1100)poly([[front-160,198],[front,417],[1120,417],[1120,198]],lin(0,198,0,417,'#326f89','#123b55'));
   });
   if(front<1100)for(let i=0;i<75;i++){
    const v=(rand(i)+p*2)%1,x=front-160+v*160+rand(i+98)*33;if(x<72||x>928)continue;
    pebble(x,182+v*230,1.4+rand(i+63)*3,'#e6c38d',i);
   }
   fade(smooth(p,.62,.94),()=>bedding(135,32,2,71,929,4));
   if(idx===7)line(range(0,1,38,x=>0).map(([v])=>[343+180*(v*f)**2,197+220*v*f]),ice,6);
   call('رقائق مائلة',286,73,idx===7?343+180*f*f:312,idx===7?197+220*f:320,ice);
   tag('حد المجموعة',760,419,wheat);return;
  }
  tide(68,930,93,431);
  const a=idx===0?8*u+4:idx===1?10*u+12:15*u+7,crest=x=>320+a*sin((x-85*u)*.036);
  for(let i=11;i>=0;i--){
   const edge=range(68+i*3,896+i*3,140,x=>crest(x-3*i)-7*i);
   const q=poly([...edge,[896+3*i,460-7*i],[68+3*i,460-7*i]],lin(0,290-i*7,0,462-i*7,'#e3b46c','#b88458','#755140'));
   line(edge,i===0?'#ffe699':'#ffc982a0',2.1);rough(q,.55);
  }
  for(let i=0;i<110;i++){
   let x=78+(rand(i)*785+410*p)%807;
   const yy=crest(x)-21-72*rand(i+82)*abs(sin(i+t*.9));
   pebble(x,yy,rand(i+555)*3+1,'#ffdf9a',i);
  }
  arrow(208,145,364+130*p,145,ice);call('قمة',599,68,480+85*u,320-a,wheat);
  call('منخفض',813,505,567+85*u,320+a,ice);
 }
 function fold(syn=false){
  const a=smooth(idx===0?.54*u:idx===1?.54+.46*u:u)*((state.amount??92)/90),dx=109*a,left=70+dx,right=875-dx;
  const y0=(x,k=0)=>186+(syn?1:-1)*a*(72*cos((x-472.5)/(right-left)*tau)+15)+k*36;
  cap(left,right,x=>y0(x),64,-47);
  // Back edge of the side block follows the same bowed layer contacts.
  for(let i=0;i<7;i++){
   const y=y0(right,i);
   rough(poly([[right,y],[right+64,y-47],[right+64,y-11],[right,y+36]],shade(beds[i],.65),'#352a2b',1.6));
  }
  strata(left,right,y0,36,7);
  for(const d of [-1,1]){
   const x=d<0?left:right+64;
   arrow(x+d*101,304,x+d*11,304,pink,7,22);
  }
  const front=y0(472.5);
  if(state.elements){
   const h=54+333*f;
   poly([[472.5,64],[536.5,17],[536.5,h-47],[472.5,h]],'#77f8e340',ice,2);
   seg(472.5,front,536.5,front-47,wheat,6);
   call('الجناح',165,69,303,y0(303)+9,wheat);
   call('الجناح',825,69,660,y0(660)+9,wheat);
   call('المستوى المحوري',504,512,487,max(h-26,60),ice);
   if(idx>=3)call('محور الطية',720,155,510,front-29,wheat);
  }else{
   if(!syn&&idx===4){
    const yy=x=>y0(x,3);
    const dest=yy(472.5)+30*f;
    clip(verts([...range(left,right,80,yy),[right,500],[left,500]]),()=>{
     fade(f,()=>rect(left,50,right-left,dest-50,lin(0,dest-31,0,dest,'#e8e17c','#2a2822','#162329')));
    });
    call('مصيدة محتملة',490,52,472,yy(472.5)+12,wheat);
   }else call(syn?'انثناء لأسفل':'تقوّس لأعلى',510,50,472,front+6,ice);
   tag('ضغط',128,407,pink,113);tag('ضغط',881,407,pink,113);
  }
 }
 function faults(mode){
  const horst=mode==='horst',graben=mode==='graben',rev=mode==='reverse'||mode==='thrust';
  const a=smooth(idx===0?u*.63:idx===1?.38+.61*u:u,.08,.92)*(state.amount??80)/80;
  if(mode==='strike'){
   for(const d of [-1,1]){
    const x=d<0?76:500,X=d<0?500:924;
    const plane=rect(x,94,424,380,lin(x,94,X,474,'#5b7357','#a39964','#5f6d48'));
    clip(plane,()=>{
     for(let j=0;j<39;j++){
      const i=j+(d+1)*50;
      oval(x+rand(i)*425,16+rand(i+67)*549+d*a*79,45+rand(i+13)*26,17+rand(i+82)*26,'#253e3138',null,0,i);
     }
     const river=range(x,X,65,x=>280+23*sin((x-500)*.014)+d*a*79);
     line(river,'#c7ae76',46);line(river,'#276685',31);line(river,'#93d9db',5);
     rough(plane);
    });
    arrow(500+d*78,290-d*125,500+d*78,290+d*(64+47*a),wheat,6,18);
   }
   seg(500,94,500,474,ink,7);
   tag('مسقط أفقي',500,52,ice);tag('إزاحة مجرى الماء',500,515,wheat);return;
  }
  if(graben||horst){
   const move=(graben?1:-1)*103*a;
   const w=y=>170-(graben?1:-1)*(y-310)*.4;
   const seam=(d,y)=>[500+d*w(y),y];
   const block=(A,B,dy)=>{
    const q=verts([A(56),B(56),B(539),A(539)]);
    clip(q,()=>bedding(194+dy,41,7,62,938));
   };
   block(y=>[62,y],y=>seam(-1,y),-move*.5);
   block(y=>seam(-1,y),y=>seam(1,y),move*.5);
   block(y=>seam(1,y),y=>[938,y],-move*.5);
   for(const d of [-1,1])line([seam(d,194-abs(move)*.5),seam(d,481+abs(move)*.5)],'#ffc381',3);
   arrow(500,graben?117:257,500,graben?198+move*.45:177+move*.45,ice,6,19);
   tag(graben?'انخفاض نسبي':'ارتفاع نسبي',500,57,ice);
   if(idx===8)for(const d of [-1,0,1])dot(500+d*275,194+41*3+(d===0?.5:-.5)*move,9,wheat,ink,2);
   return;
  }
  const slope=mode==='thrust'?1.94:.56;
  const boundary=y=>500+(y-305)*slope;
  const slip=(rev?-1:1)*a*(mode==='thrust'?74:125),leftTop=164-slip*.5,rightTop=164+slip*.5;
  for(let d of [-1,1]){
   const x=d<0?62:938;
   clip(verts([[boundary(40),40],[x,40],[x,540],[boundary(540),540]]),()=>{
    const top=d<0?leftTop:rightTop;
    // Translate the hanging-wall marker parallel to the fault plane.
    tr(d*slip*.5*slope,0,0,1,()=>bedding(top,41,7,-90,1070));
    const y=top+123;
    line([[boundary(y),y],[x,y]],ice,3.5);
    arrow(boundary(292)+d*117-slope*(rev?-1:1)*d*35,292-(rev?-1:1)*d*35,
          boundary(292)+d*117+slope*(rev?-1:1)*d*49,292+(rev?-1:1)*d*49,wheat,5,16);
   });
  }
  const y=min(leftTop,rightTop),Y=max(leftTop,rightTop)+287;
  seg(boundary(y),y,boundary(Y),Y,'#251e27',7);seg(boundary(y),y,boundary(Y),Y,pink,2.3);
  tag('الحائط السفلي',212,64,wheat);tag('الحائط العلوي',781,64,wheat);
  call('مستوى الفالق',489,520,boundary(347),347,pink);
 }
 function joints(){
  if(state.compareFault){faults('normal');return}
  const n=state.count||4;
  cap(58,886,()=>172);bedding(172,49,6,58,886);
  for(let i=0;i<n;i++){
   const x=58+(i+.5)*828/n;
   const grow=smooth(p,.06+.07*i,.62+.05*i),trail=v=>[x+v*17+noise(v*401,i)*.71,172+v*294];
   const a=[...[ [x+65,130],[x,172] ],...seq(30,(_,v)=>trail(grow*v))];
   fade(sat(grow*10),()=>{
    line(a,'#1b1a21',7);
    if(state.water){
     const b=smooth(p,.32+.06*i,.99),arr=seq(26,(_,v)=>trail(v*b));
     line(arr,ice,2.5);const [X,Y]=trail(b);glass(X,Y,7,'#3caec7');
    }
   });
  }
  const marker=57+829*f;
  if(idx===1||idx===4)poly([[58,270],[marker,270],[marker,318],[58,318]],wheat+'59');
  line([[58,270],[marker,270]],wheat,4);glint(marker,270,15);
  call('طبقة متصلة المنسوب',598,65,marker,270,wheat,348);
  tag('لا إزاحة على جانبي الفاصل',500,519,ice,440);
 }
 function gap(){
  const k=state.kind,j=state.stage,angular=k==='angular',m=j===0?0:j===1?.26*f:angular?.26:0;
  const erosion=j<2?0:j===2?f:1,sed=j===3?f:j===undefined?smooth(p,.32,.9):0;
  const exposed=x=>300+11*sin(.022*x)+noise(x)*.9+3*cos(.066*x);
  const surface=x=>mix(32,exposed(x),erosion);
  const exposedLine=range(65,935,122,surface);
  const bottom=verts([...exposedLine,[935,480],[65,480]]);
  clip(bottom,()=>{
   if(k==='nonconformity'){
    path(bottom,'#957e76');mosaic(62,259,875,240,30,rocks[3],475,1);
   }else{
    const start=174;
    if(j===0){tide(65,935,146,480);for(let n=0;n<96;n++){const v=(rand(n+31)+p*1.83)%1;dot(69+853*rand(n+451),153+v*(296-274*f),1+3*rand(n+832),'#f0ddb1')}}
    clip(rect(60,j===0?448-274*f:0,880,490),()=>strata(65,935,(x,i)=>start+m*(x-500)+48*i,48,10,1));
   }
  });
  if(idx===7){for(let i=0;i<64;i++){const x=76+848*rand(i+78);pebble(x,surface(x)-14-130*(1-f)*rand(i),6+rand(i+13)*9,'#cfa876',i,.79,true)}}
  if(j===2){
   for(let i=0;i<85;i++){
    const a=(rand(i)+t*.28)%1,x=91+830*rand(i+828)+a*30;
    if(surface(x)>175+m*(x-500))pebble(x,surface(x)-a*57,3+rand(i+988)*6,'#e0af7c',i);
   }
  }
  if(sed>0){
   clip(verts([...exposedLine,[935,300-177*sed],[65,300-177*sed]]),()=>{
    bedding(123,45,5,65,935,4);
    for(let i=0;i<98;i++){
     let x=65+rand(i+937)*866;
     pebble(x,exposed(x)-10,6+rand(i+876)*7,beds[i%6],i,.73,true);
    }
   });
  }
  if(erosion>.1)line(exposedLine,wheat,2.3);
  if(idx===9){const x=91+768*f;dot(x,exposed(x),35,'#ffedcb44',ivory,3);tag('نهاية الطبقة',291,70,wheat)}
  if(j===0||j===1)tag(j===0?'ترسيب المجموعة الأقدم':'ميل قبل التعرية',500,64,wheat);
  else if(j===2)tag('إزالة جزء من السجل',500,64,wheat);
  else{
   call('سطح عدم التوافق',772,70,777,exposed(777),wheat);
   tag(k==='nonconformity'?'قاعدة نارية أقدم':angular?'طبقات مائلة أقدم':'طبقات متوازية',500,520,mint);
   if(angular){
    arrow(147,337,147+313*f,337+313*f*m,ice,4);
    if(sed>.6)arrow(147,208,147+313*f,208,ice,4);
   }
  }
 }

 // Interlocking facets in thin section. Each corner is shared by neighbours.
 function mosaic(x,y,w,h,d,palette,key,amount=1,align=0){
  const cols=Math.ceil(w/d),rows=Math.ceil(h/d);
  const corner=(i,j)=>{
   const v=i+67*j+key;
   return [x+(i+.68*(rand(v)-.5)+sin(j*1.2)*align*.5)*d,y+(j+.67*(rand(v+44)-.5))*d];
  };
  for(let j=-1;j<=rows;j++)for(let i=-1;i<=cols;i++){
   const k=i+67*j+key,q=corner(i,j),b=corner(i+1,j),c=corner(i+1,j+1),a=corner(i,j+1);
   const m=[(q[0]+b[0]+c[0]+a[0])/4,(q[1]+b[1]+c[1]+a[1])/4];
   const sc=min(1,amount*(.89+.34*rand(k+404))+amount**6*.14);
   const data=[q,b,c,a].map(([x,y])=>[mix(m[0],x,sc),mix(m[1],y,sc)]);
   const col=palette[floor(rand(k+80)*palette.length)];
   poly(data,shade(col,.82+rand(367+k)*.34),'#25131b50',.9);
   if(d>14){
    poly([data[0],data[1],m],k%3?'#fffce73e':'#12132238');
    if(k%5===0)for(let l=1;l<4;l++){
     const edge=(a,b)=>[mix(a[0],b[0],l*.25),mix(a[1],b[1],l*.25)];
     line([edge(data[0],data[1]),edge(data[3],data[2])],'#140d1945',1);
    }
   }
  }
 }
 function sample(x,y,r,aspect,palette,key,coarse,angle=0){
  shadow(x,y+r*.68,r*1.3,r*.19);
  tr(x,y,angle,1,()=>{
   const border=seq(26,i=>{
    const z=tau*i/26,a=r*(.78+.2*rand(key+i));
    return [a*cos(z)*aspect,a*sin(z)*.82];
   });
   const q=poly(border,palette[1],ink,3);
   clip(q,()=>{
    mosaic(-r*aspect,-r*.84,2*r*aspect,1.68*r,coarse?r*.14:r*.066,palette,key);
    for(let j=0;j<26;j++){
     const a=border[j],b=border[(j+1)%26];
     poly([a,b,[(a[0]+b[0])*.29,(a[1]+b[1])*.29]],a[1]>0?'#100e1e50':'#fff3cc31');
    }
    path(q,rad(-r*.32,-r*.5,r*1.5,'#fff0c83f','#0c172400','#0b0e1ac4'));
    rough(q);
   });
  });
 }
 function lattice(){
  const disturbed=state.order==='disordered';
  if(idx===1||idx===4||idx===5||idx===6){
   const only=idx===1,compare=idx===6;
   const kinds=compare?['cubic','trigonal','monoclinic']:idx===4?['trigonal','cubic','orthorhombic']:['trigonal','cubic','monoclinic'];
   const captions=compare?['الهاليت','الكوارتز','بناء آخر']:idx===4?['سيليكات','كبريتيدات','كبريتات']:['الكوارتز','الجالينا','الجبس'];
   if(only){
    sample(270,284,221,1.15,rocks[3],69,true,.4*f);
    tag('معادن متعددة',277,509,wheat);
    for(let i=0;i<6;i++)mineral('cubic',640+91*(i%3),246+91*floor(i/3),46,p*.8+i*.35,false,'#b8d2cf');
    tag('معدن واحد',738,509,ice);
    return;
   }
   for(let i=0;i<3;i++){
    const x=188+i*312,r=87+19*exp(-(((i/2-p)*3.8)**2));
    shadow(x,416,144,28);
    mineral(kinds[i],x,265,r,.46+p*2.17+i*.41,false,[compare?'#d2e8e2':'#baa8f5',compare?'#b4dbe2':'#839098','#eecc9b'][i]);
    tag(captions[i],x,497,[mint,ice,wheat][i]);
   }
   return;
  }
  const turn=idx===0?f*1.32:.5+1.07*f;
  shadow(232,427,178,36);
  if(disturbed) sample(237,282,169,1.16,['#587c79','#7ec5c3','#779996','#485757'],371,true,f*.7);
  else mineral('cubic',233,282,110,turn,false,'#cde5e5');
  tag(disturbed?'للمقارنة':'بلورة الهاليت',224,505,wheat);
  const o=project(turn,.32),pitch=64;
  const points=[];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){
   const sp=i+j*4+k*16;
   const [x,y,z]=o([i,j,k].map((v,l)=>(v-1.5)+(disturbed?.94*(rand(sp+l*160)-.5):0)));
   points.push({i,j,k,sp,x:702+x*pitch,y:268+y*pitch,z});
  }
  for(const a of points)for(const b of points){
   if(disturbed||b.sp<=a.sp||abs(b.i-a.i)+abs(b.j-a.j)+abs(b.k-a.k)!==1)continue;
   seg(a.x,a.y,b.x,b.y,'#d0f8ed87',3);
  }
  const plane=f*5-.5;
  points.sort((a,b)=>a.z-b.z).forEach(({i,j,k,x,y,z})=>{
   const chloride=(i+j+k)%2;
   const r=(chloride?21:13)*(1+z*.04);
   if(!disturbed&&abs(plane-i)<.45)dot(x,y,r+6,null,wheat,2.4);
   glass(x,y,r,chloride?'#76bc72':'#af8aec');
  });
  if(disturbed)tag('لا يتكرر النمط بانتظام',699,506,ice);
  else{tag('كلوريد ⁦Cl⁻⁩',821,506,mint,196);tag('صوديوم ⁦Na⁺⁩',577,506,'#d4b8ff',196)}
 }
 function systems(){
  const kind=state.system,hex=kind==='hexagonal',tri=kind==='trigonal',n=tri?3:hex?6:4;
  const colors=['#9ed9df','#9ee1e2','#80cfc3','#6a98f7','#e3ba7c','#91b989','#b688b6','#a7e8da','#dfa785'];
  if(idx===9){
   for(let i=0;i<2;i++){
    const x=291+417*i;
    mineral(i?'trigonal':'hexagonal',x,266,113,.54+f*tau/(i?3:6),true,colors[7+i]);
    tag(i?'تماثل ثلاثي':'تماثل سداسي',x,515,i?wheat:ice);
   }
   return;
  }
  const ang=.35+(idx===0||hex||tri?f*tau/n:1.85*p);
  shadow(342,454,250,42);mineral(kind,342,267,131,ang,state.axes!==false,colors[idx],idx===0&&p>.53);
  const x=785,y=223;
  dot(x,y,139,rad(x,y,139,'#284457','#162635'),ice+'68',2);
  for(let k=0;k<60;k++)tr(x,y,tau*k/60,1,()=>seg(128,0,k%5?133:138,0,k%5?'#e3f7ff56':ivory,2));
  const high=tri||hex,W=idx<4||high?1:.66,shift=kind==='triclinic'?.37:0;
  function outline(th,color,fill){
   const vertex=seq(n,i=>{
    const v=high?i*tau/n:PI/4+i*PI/2;
    const a=cos(v)*W+shift*sin(v),b=sin(v);
    return [x+103*(a*cos(th)-b*sin(th)),y+103*(a*sin(th)+b*cos(th))];
   });
   poly(vertex,fill,color,3);dot(...vertex[0],6,color);
  }
  outline(.35,'#ffffef69',null);outline(ang,wheat,'#eeb45637');
  if(idx===0||hex||tri)text('⁦'+arab(360/n)+'°⁩',x,y,ivory,130,33);
  else dot(x,y,6,ivory);
  tag(idx===0?'دورة ربع لفة':'من أعلى',x,53,ice);
  const names=['تماثل حول المحور','الأطوال والزوايا','ثلاثة أطوال متساوية','طولان متساويان','ثلاثة أطوال مختلفة','زاوية مائلة','زوايا مائلة','ستة أوضاع متطابقة','ثلاثة أوضاع متطابقة'];
  tag(names[idx],x,428,wheat,359,25);
  if(idx>1&&(!s.quiz||p>.53))tag(s.quiz?'الرباعي':s.tag,338,523,ice,332,27);
 }
 function specimen(kind,x,y,r,a){
  const c={pyrite:'#caa249',hematite:'#5b606b',quartz:'#add5ea',amethyst:'#9960d2',malachite:'#28b167',sulfur:'#efca18'}[kind];
  tr(x,y,a,r/115,()=>{
   if(kind==='malachite'||kind==='hematite'){
    for(let i=0;i<19;i++){
     const z=i*tau/19,xx=sin(z)*77,yy=cos(z)*62;
     const radius=31+rand(i)*19;
     dot(xx,yy,radius,rad(xx-16,yy-18,radius*1.6,shade(c,2.6),c,shade(c,.32)),shade(c,.47),1);
    }
    const part=oval(0,-4,91,78,rad(-30,-42,125,shade(c,1.71),c,shade(c,.47)));
    clip(part,()=>{
     if(kind==='malachite'){
      for(let i=0;i<34;i++)line(range(-97,98,69,x=>-79+i*5.6+19*sin(x*.041-i*.068)+28*cos(.013*x+i*.124)),['#07382a','#065336','#66ee99','#419c59'][i%4],1+rand(i+87)*6);
     }else for(let i=0;i<240;i++){
      const x=rand(i)*192-96,y=rand(i+217)*176-88;
      seg(x,y,x+9,y-6,i%3?'#e3edff74':'#19212f88',2);
     }
    });rough(part,.66);return;
   }
   if(kind==='pyrite'||kind==='sulfur'){
    for(let i=0;i<9;i++){
     const z=i*tau/9,xx=sin(z)*68,yy=cos(z)*67;
     mineral(kind==='pyrite'?'cubic':'orthorhombic',xx,yy,20+rand(i)*23,.4*i+a*.42,false,c);
    }
    mineral(kind==='pyrite'?'cubic':'orthorhombic',0,-4,76,.6-a*.76,false,c);return;
   }
   // Transparent quartz prisms with a six-sided terminal point.
   for(const [x0,ang,k] of [[-42,-.56,.74],[50,.69,.81],[0,-.08,1.08],[21,.27,.59],[-24,-.48,.43]]){
    tr(x0,77,ang,k,()=>{
     const pts=seq(6,i=>[44*cos(a+i*PI/3),-128+16*sin(a+i*PI/3)]);
     for(let j=0;j<6;j++){
      const A=pts[j],B=pts[(j+1)%6],bright=1+.4*cos(a+j*PI/3);
      fade(.73,()=>{
       const face=poly([A,B,[B[0],0],[A[0],-4]],lin(A[0],0,B[0]+.1,0,shade(c,bright*.48),shade(c,bright),shade(c,bright*1.6)),'#e0ffffab',1.6);
       rough(face,.48);poly([A,B,[0,-198]],shade(c,bright*1.31),'#f6ffffc0',1.5);
       for(let k=0;k<7;k++)seg(A[0]+(B[0]-A[0])*k*.143,mix(A[1],B[1],k*.143),mix(A[0],B[0],k*.143),-26,'#ffffff29',1);
      });
     }
    });
   }
  });
 }
 function optics(){
  if(state.test==='streak'){contact(false);return}
  const kind=state.sample,x=522;
  shadow(x,460,287,66);specimen(kind,x,280,192,-.42+f*.84);
  const xx=mix(232,795,f),yy=114+27*cos(t*.71);
  const hit=411+198*f,hy=254+sin(t*.54)*41;
  poly([[xx,yy-23],[xx-22,yy-2],[hit-45,hy],[hit+42,hy]],lin(xx,yy,hit,hy,'#fffbd466','#fff6d202'));
  tr(xx,yy,.42,1,()=>{
   rect(-40,-64,66,52,lin(-40,0,26,0,'#3c403e','#f6f1c6','#697177','#293239'),null,0,6);
   poly([[-41,-34],[29,-34],[42,0],[-54,0]],lin(-54,0,42,0,'#898e92','#e9f2f2','#b8b7b4','#5c666f'));
   oval(-6,0,48,9,'#fff7cf','#fbe3a6',3);
  });
  if(idx<2){
   glint(hit,hy,(idx===0?52:29)*(.36+.7*light));
   glint(hit+40,hy-32,11+15*(1-light));
  }
  tag(({pyrite:'بيريت',quartz:'كوارتز',sulfur:'كبريت',malachite:'مالاكيت'})[kind],223,505,wheat);
  tag(['فلزي','زجاجي'][idx]||(idx===7?'أصفر':'أخضر'),778,505,ice);
 }
 function contact(scratch){
  if(s.continuation||(!scratch&&s.quiz)){compareMarks(scratch);return}
  const name=state.sample,tool=state.tool,base=state.mineral,hard=tool>base,equal=tool===base;
  const duration=scratch?(hard?.864:equal?.843:.827):({hematite:1.181,pyrite:.811,quartz:.858,amethyst:.768})[name];
  const start=s.d*(s.quiz?.55:.25),end=start+duration;
  const above=1-smooth(t,0,start)+smooth(t,end,end+1.62),amount=smooth(t,start,end);
  const Z=smooth(t,end+.5,s.d-.88),x=224+475*amount+above*41,y=370-36*amount;
  const surface=scratch?(base===7?'#7991a9':'#468e8b'):'#b5aba1';
  const colors={pyrite:'#24201b',hematite:'#ab2c18',quartz:'#fffefd',amethyst:'#fcffff'};
  const top=[[86,320],[823,266],[901,404],[172,464]];
  shadow(496,464,471,61);
  rough(poly([top[0],top[3],top[2],[901,448],[172,508],[86,365]],lin(86,0,899,0,shade(surface,.42),shade(surface,.78),shade(surface,.52)),ink,2));
  seg(172,464,172,509,ivory+'6a',2);
  const tile=poly(top,lin(290,279,373,463,shade(surface,1.05),shade(surface,.82),shade(surface,1.16)),'#eee6d5',2);
  rough(tile);
  if(scratch)clip(tile,()=>{
   for(let j=0;j<33;j++)seg(70+j*24,241,172+j*24,505,j%3?'#ffffff1a':'#05162624',1+rand(j)*6);
  });
  const mark=(a,scale)=>{
   if(a<=0)return;
   if(scratch){
    if(!hard)return;
    seg(0,0,475*a,0,'#2a2835',5/scale+2);
    seg(0,4,475*a,4,'#ecfaf8',2.2);
   }
   for(let k=0;k<8;k++)if(!scratch)line(range(0,475*a,69,x=>k*1.7-6+noise(x,k)*.38),colors[name]+'d1',2.5);
   for(let k=0;k<290;k++){
    let xx=475*rand(k);if(xx>475*a)continue;
    let yy=(rand(k+63)-.5)*24;
    if(!scratch||abs(yy)>4)dot(xx,yy,rand(k+67)*1.62,scratch?ivory:colors[name]);
   }
  };
  tr(224,370,-.0757,1,()=>mark(amount,1));
  shadow(x,y,64+above*22,10+above*28);
  const tipY=y-122*above;
  if(scratch){
   tr(x,tipY,.52,1,()=>{
    poly([[-21,-65],[20,-65],[0,0]],lin(-21,-44,21,-44,tool===7?'#52677e':'#337e76',ivory,tool===7?'#415767':'#0f574a'),ivory,1.6);
    rect(-22,-182,44,124,lin(-22,0,22,0,'#424b4f','#faf7d6','#9a987e','#242f39'),ink,1.6,7);
    for(let j=0;j<10;j++)seg(-20,-75-j*5,20,-75-j*5,'#1c333f',2);
    oval(0,-182,21,7,'#838c91',ivory);
   });
  }else{
   // The lowest point carries the stroke, even for a tilted cluster.
   const a=-.41+.09*amount;
   tr(x,tipY,0,1,()=>{
    const q=verts([[-173,-239],[171,-239],[166,-69],[12,-3],[0,0],[-14,-4],[-153,-68]]);
    clip(q,()=>specimen(name,0,-74,106,a));
   });
  }
  const pair={3:'الكالسيت ٣',5:'الأباتيت ٥',7:'الكوارتز ٧'};
  const streakNames={pyrite:'بيريت',hematite:'هيماتيت',quartz:'كوارتز شفاف',amethyst:'كوارتز بنفسجي'};
  tag(scratch?'القلم  ·  '+pair[tool]:streakNames[name],240,49,wheat,362);
  tag(scratch?'العينة  ·  '+pair[base]:'لوح خزف غير مصقول',739,520,ice,380);
  fade(sat(Z*5),()=>{
   const C=275+228*Z,Y=188;
   seg(C-55,Y+80,C-72,370-(C-224)*.076,wheat,1.9);
   seg(C+64,Y+87,C+77,370-(C-224)*.076,wheat,1.9);
   const lens=dot(C,Y,104,surface,ivory,4);
   clip(lens,()=>{
    rough(lens);
    tr(C,Y,-.0757,2.16,()=>{
     g.translate(-C+224,0);mark(1,2.16);
    });
    path(lens,rad(C-39,Y-46,127,'#ffffff24','#ffffff00','#0614254e'));
   });
   dot(C,Y,113,null,wheat,2);
   const result=scratch?(hard?'حزّ ثابت':equal?'التساوي لا يحسم':'لا خدش'):(name==='pyrite'?'مسحوق أسود':name==='hematite'?'مسحوق أحمر':'مسحوق أبيض');
   tag(result,207,510,wheat,307);
  });
 }
 function compareMarks(scratch){
  if(scratch){
   for(let i=0;i<2;i++){
    const x=274+i*454;
    mineral('hexagonal',x,195,81,.39+1.85*(i?f:-f),false,'#67b29f');
    tag('أباتيت ٥',x,356,ice);
   }
   text('=',500,203,wheat,100,66);
   const names=['تلك','جبس','كالسيت','فلوريت','أباتيت','أرثوكليز','كوارتز','توباز','كوراندوم','ماس'];
   for(let i=0;i<10;i++){
    const x=100+i*88,col=i===4?wheat:i<=9*f?ice:'#a8a194';
    dot(x,449,22,ink,col,2);
    text(arab(i+1),x,445,col,44,25);text(names[i],x,497,col,81,20);
   }
  }else{
   for(let i=0;i<2;i++){
    const x=275+450*i;
    specimen(i?'amethyst':'quartz',x,226,125,.55*f-.24);
    const q=poly([[x-181,357],[x+141,337],[x+192,434],[x-152,458]],'#968e83',ivory,2);rough(q);
    const a=128*f;seg(x-129,401,x-129+2*a,401-15*f,'#fffefa',13);
    for(let k=0;k<100;k++)dot(x-129+rand(k)*2*a,401+24*rand(k+153)-12-rand(k)*15*f,1.6,ivory);
    tag(i?'بنفسجي':'شفاف',x,51,i?'#e1b7fb':ice);
   }
   tag('أثر أبيض في الحالتين',500,519,ivory);
  }
 }
 function properties(){
  if(state.mode==='scratch'){contact(true);return}
  if(state.mode==='magnet'){
   const a=state.magnetic,h=smooth(p,0,.53),k=smooth(p,.71,.97),x=792-253*h+225*k;
   const approach=smooth(p,.51,.66),pos=a?312+104*approach+225*k:312;
   shadow(pos,411,170,32);sample(pos,318,129,1.07,a?['#202737','#64737d','#0f1520','#27313b']:rocks[3],208,true,a?-.23*approach:0);
   tr(x,319,0,1,()=>{
    const magnet='M0 -78H170A78 78 0 0 1 170 78H0';
    path(magnet,null,'#182130',63);
    path(magnet,null,lin(0,-110,0,110,'#ffb89f','#af2f36','#992737','#617399','#325884','#5283a8'),56);
    path('M57 -91H166Q244 -91 257 0',null,'#fff5db6c',6);
    for(const i of [-1,1])rect(-14,i*78-28,54,56,lin(0,i*78-28,0,i*78+28,'#99a9ae','#faf5e3','#57717f'));
   });
   tag(a?'ماجنيتيت':'عينة أخرى',256,90,wheat);
   tag(a?'يتحرك مع المغناطيس':'تبقى العينة في موضعها',500,510,ice);return;
  }
  if(state.mode==='density'){
   const a=.27*f+.06*sin(t*2.1)*wave;
   shadow(500,476,224,42);
   poly([[460,461],[492,177],[509,177],[548,461]],lin(460,0,548,0,'#936330','#fee6ac','#58371d'),ink,2);
   rect(355,446,290,29,lin(0,446,0,475,'#e1ba7a','#684225'),null,0,9);
   tr(500,179,a,1,()=>rect(-263,-12,526,24,lin(0,-12,0,12,'#fff4c6','#a46b2c','#523515'),ink,2,6));
   glass(500,179,23,'#e5b473');
   for(const i of [-1,1]){
    const x=500+i*245*cos(a),y=179+i*245*sin(a);
    for(const b of [-1,1])seg(x,y,x+105*b,y+192,wheat,3);
    path('M'+(x-119)+' '+(y+187)+'q120 94 238 0Z',lin(x,y+186,x,y+236,'#fae1a7','#c28d4b','#705034'),ivory,2);
    if(i===1)mineral('cubic',x,y+125,42,.38,false,'#d9b14e');
    else{
     rect(x-58,y+85,116,102,lin(x-58,0,x+58,0,'#b7f8ff','#3280ac','#8bdde7'),ivory,2);
     line(range(x-58,x+58,24,x=>85+y+sin(x*.12+t*2.4)*2),ice,4);
    }
    tag(i===1?'معدن':'ماء',x,69,i===1?wheat:ice);
   }
   tag('مقارنة حجمين متساويين',500,521,wheat);return;
  }
  const split=smooth(p,.38,.92);
  shadow(500,454,399,45);
  if(state.break==='halite'){
   const proj=project(.45+f*.38);
   const list=[];
   for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1])list.push(proj([x,y,z]));
   list.sort((a,b)=>a[2]-b[2]).forEach(([x,y])=>mineral('cubic',500+x*(72+67*split),270+y*(72+56*split),72,.45+f*.38,false,'#c8e2da'));
  }else if(state.break==='mica'){
   for(let i=0;i<12;i++){
    const x=500+(i-5.5)*21*split,y=381-i*10-i*15*split;
    const a=[[x-251,y+9],[x-171,y-66],[x+144,y-54],[x+251,y-13],[x+205,y+54],[x-95,y+82]];
    const q=poly(a,lin(x-230,y,x+225,y+65,'#352a23','#87653e','#ffeebd','#8d764a','#31211c'),'#f3d88e',1.5);
    clip(q,()=>{for(let j=0;j<36;j++)seg(x-250,y-60+j*4,x+243,y-88+j*4,'#210c1333',1.5)});
    rough(q,.4);
   }
  }else{
   for(let d of [-1,1]){
    const x=501+d*161*split,y=265;
    const points=range(116,417,65,v=>x-73*sin((v-116)*PI/301)).map(([v,u])=>[u,v]);
    const q=poly([...points,[x+d*115,446],[x+d*195,338],[x+d*163,173],[x+d*83,86]],lin(x-53,176,x+177*d,375,'#d7f0ff','#6497ac','#254561'),ice,2);
    clip(q,()=>{for(let i=0;i<21;i++)oval(x+d*119,109,21+i*11,51+i*16,null,i%4?'#d0ffff54':'#183b5388',4)});
    rough(q,.55);
   }
  }
  if(p<.45)glint(500,259,14+40*smooth(p,.1,.38));
  tag({halite:'انفصام في ثلاثة اتجاهات',mica:'سطوح انفصام متوازية',quartz:'سطح منحني'}[state.break],500,524,wheat);
 }
 function melt(q,T=1){
  const color=lin(180,116,801,513,'#401928','#be3c21','#ff9d2b','#f24a18','#661c24');
  path(q,color);clip(q,()=>{
   for(let j=0;j<23;j++){
    const a=range(5,1000,58,x=>69+j*23+18*sin(x*.013+j*.3+t*.33)+8*cos(x*.031-j*.38-t*.43));
    line(a,j%3?'#ffd6403d':'#330e293e',4+rand(j)*9);
   }
   for(let j=0;j<90;j++){
    const phase=(rand(j+207)+p*.76)%1,x=51+891*rand(j)+sin(j+phase*tau)*18,y=537-489*phase;
    const r=1+rand(j+161)*8;
    dot(x,y,r,rad(x-r*.33,y-r*.26,r*1.6,'#fff3a1','#ffb936','#ca3d16'),iColor(j),1);
   }
   fade(1-T,()=>path(q,'#221720'));rough(q,.5);
  });
 }
 function iColor(i){return i%2?'#ffe89d99':'#67152daa'}
 function bowen(){
  const k=state.stage,view=idx===8?5*f:idx===1?5*f:k+f*.37;
  const names=['الأوليفين','البيروكسين','الأمفيبول','البيوتيت','فلسبار بوتاسي ومسكوفيت','الكوارتز'];
  const colors=['#93aa50','#657c54','#2c5952','#8e633a','#efc4a8','#c6e6ee'];
  const top=80,yy=i=>top+81*i;
  rect(63,top-11,22,433,lin(0,top,0,yy(5),'#ef5c36','#ffcf58','#88e2df'),null,0,11);
  dot(74,yy(view),15,ivory,ink,3);
  for(let i=0;i<6;i++){
   const x=i<4?221:356,y=yy(i);
   if(i<4)seg(x,y,i===3?356:221,yy(i+1),'#f1d3a068',5);
   if(i===4)seg(x,y,x,yy(i+1),'#f1d3a068',5);
   const active=abs(i-view)<.82;
   if(active)tag(names[i],x,y,wheat,348,25);
   else text(names[i],x,y,i<view?ivory:'#bac3c8',341,24);
  }
  poly([[364,55],[574,55],[435,317],[372,342]],lin(0,55,0,342,'#e3b485d6','#e8cdb79d','#9cd4e99d'));
  arrow(407,337,375,372,ice,4);
  text('غني بالكالسيوم',472,84,ink,184,21);
  text('البلاجيوكليز',440,171,ink,161,23);
  text('غني بالصوديوم',469,305,ivory,190,22);
  const active=idx===8||idx===1?min(5,floor(5.99*f)):k;
  const x=769,y=267;
  const q=dot(x,y,174,null,ivory,2);
  melt(q,1-active*.14);
  clip(q,()=>{
   for(let i=0;i<42;i++){
    const a=rand(i)*tau+t*.03,r=92+rand(i+88)*91;
    pebble(x+cos(a)*r,y+sin(a)*r,4+rand(i+432)*25*(.4+f),colors[active],i,.81);
   }
   mineral(['orthorhombic','monoclinic','monoclinic','monoclinic','monoclinic','trigonal'][active],x,y,34+54*f,.35+p*1.4,false,colors[active]);
  });
  tag(idx===1||idx===8?names[active]:'نمو بلورة',770,503,ice);
  tag('حرارة أقل',166,535,ice,200,23);
 }
 function composition(){
  const value=state.silica,k=value<45?0:value<55?1:value<66?2:3;
  const strataNames=[['بريدوتيت','كوماتيت'],['جابرو','بازلت'],['ديوريت','أنديزيت'],['جرانيت','رايوليت']];
  const pair=idx>=6;
  if(pair){
   for(let j=0;j<2;j++){
    const x=281+443*j;
    sample(x,273,193,1.1,rocks[k],517+j*7,!j,.33*(j?1:-1)*f);
    if(idx===10){const lens=dot(x+130*f-66,281,106,ink,wheat,3);clip(lens,()=>{mosaic(x-190,141,400,258,j?28:73,rocks[k],195);rough(lens)});path(lens,null,ivory,3)}
    tag(strataNames[k][j],x,60,wheat);
    tag(j?'سطحي  ·  أدق':'جوفي  ·  أخشن',x,490,ice);
   }
   return;
  }
  sample(301,280,213,1.2,rocks[k],188,true,.68*f);
  const x=760;
  const q=dot(x,256,167,ink,wheat,3);
  const n=100;
  clip(q,()=>{
   for(let i=0;i<n;i++){
    const ang=i*2.399963,dist=15.4*sqrt(i),a=ang+f*.7;
    const xx=x+dist*cos(a),yy=256+dist*sin(a);
    glass(xx,yy,11.1,i<value&&i<100*f?'#76dfe8':'#715549');
   }
  });
  const sampleNames=['فوق قاعدية','قاعدية','متوسطة','حمضية'];
  tag(sampleNames[k],297,508,wheat);
  tag('السيليكا  '+arab(value)+'٪',760,489,ice);
  text('توزيع نسبي توضيحي',760,535,ivory,309,21);
 }
 function texture(){
  const name=state.texture,porph=name==='porphyry',glassy=name==='glass',vesic=name==='vesicular';
  const high=name==='fine'||vesic||glassy;
  const jump=porph?(idx===2?smooth(p,.39,.61):1):0;
  const y=high?172:porph?394-jump*209:399;
  ridge(63,460,160,86);
  bedding(161,50,6,62,460);
  if(porph||high){
   const feed=verts([[159,440],[218,156],[336,161],[293,450]]);
   melt(feed,.8);
  }
  melt(oval(243,410,132,49),porph?1:.94-.27*f);
  const q=dot(721,272,206,null,wheat,3);
  seg(235,y,534,190,ivory+'be',2);seg(235,y,538,354,ivory+'be',2);
  dot(235,y,26,'#15293e98',ice,4);
  clip(q,()=>{
   const start=porph?.52:0,end=high?.6:1,cooled=porph&&idx!==2?idx===3?smooth(p,.03,.9):1:smooth(p,start,end);
   melt(q,1-.98*cooled);
   if(glassy){
    fade(cooled,()=>{
     path(q,lin(541,251,897,289,'#252431','#0e1420','#383942','#0b0f1b','#2a353b'));
     for(let i=0;i<25;i++)oval(694,175,49+i*13,55+i*17,null,i%7?'#d6f2ed1c':'#bde4f15e',1.7,1.04);
     const x=410+f*507;
     poly([[x,50],[x+75,50],[x-50,477],[x-167,477]],lin(x,50,x-147,477,'#ffffff0a','#def3ff56','#ffffff03'));
    });
   }else if(vesic){
    fade(cooled,()=>rough(path(q,'#d9c2a3')));
    for(let i=0;i<105;i++){
     const x=520+rand(i)*407,yy=96+rand(i+101)*433-76*cooled,r=(4+rand(i+21)*19)*(.7+.3*f);
     oval(x,yy,r,r*.82,rad(x-r*.32,yy-r*.39,r*1.56,'#201c1c','#745337','#edc79a'),ivory+'68',2,.1);
    }
   }else{
    const d=high||porph?14:53;
    if(cooled>0)mosaic(507,58,422,432,d,high?rocks[1]:rocks[3],165,cooled);
    if(porph){
     for(let i=0;i<14;i++){
      const x=552+i%4*104+rand(i)*49,yy=120+floor(i/4)*104+rand(i+32)*54;
      const r=45*(idx===2?smooth(p,.01,.45):1);
      if(idx===4&&abs(i-14*p)<1.6)dot(x,yy,52,'#e4eb2939',ivory,3);
      tr(x,yy,i*21.34,1,()=>{
       const face=poly([[-r,-.33*r],[.8*r,-.5*r],[r,.41*r],[-.9*r,.33*r]],lin(-r,-9,r,16,'#ffe8bd','#cd8c72','#f8d3ba'),'#7b5445',2);
       rough(face);seg(-r,0,r,0,ivory+'92',2);
      });
     }
    }
   }
  });
  tag(high?'عند السطح':porph&&p>.5?'صعود الصهير':'في العمق',252,520,ice);
  tag(porph?(idx===4?'بلورات سبقت الأرضية':idx===2&&p<.53?'البلورات الكبيرة أولًا':'تتجمد بقية الأرضية'):glassy?'زجاج بركاني':vesic?'فجوات في الصخر':high?'تبريد أسرع':'تبريد بطيء',718,520,wheat);
 }
 function intrusion(){
  const type=state.form;
  if(type==='lava'||type==='pyroclastic'){volcano(type==='lava');return}
  const sill=type==='sill',up=type==='laccolith',down=type==='lopolith';
  if(up||down||sill){
   const size=up||down?112:33;
   const spread=1+f*314,band=x=>{
    const z=abs((x-500)/spread);
    return (sill?sat((1-z)*12):sat(1-z*z))*f*size;
   };
   const a=x=>301-(down?0:band(x)),b=x=>301+(down?band(x):0);
   strata(60,940,(x,i)=>a(x)-160+40*i,40,4);
   strata(60,940,(x,i)=>b(x)+(196-(down?band(x):0))*i/5,40,5,4);
   const feed=verts([[424,499],[482,301],[511,301],[466,499]]);
   melt(feed,.83);
   const q=verts([...range(500-spread,500+spread,80,a),...range(500+spread,500-spread,80,b)]);
   melt(q,.98-.38*f);path(q,null,'#ffb154',2);
   tag(sill?'بين سطحين متوازيين':up?'تحدب إلى أعلى':'تقعر إلى أسفل',500,523,wheat);
  }else{
   ridge(61,939,172,108);
   if(s.quiz)bedding(x=>166+(x-500)*.13,45,7,61,939);else bedding(172,46,7,61,939);
   if(type==='dyke'){
    const left=y=>308+.91*(490-y)+noise(y,3);
    line(range(163,488,80,y=>left(y)+26).map(([a,b])=>[b,a]),ink,4);
    const y0=490-f*320;
    melt(verts([...range(y0,495,60,left).map(([a,b])=>[b,a]),...range(495,y0,60,x=>left(x)+50).map(([a,b])=>[b,a])]),.92);
    call('يقطع حدود الطبقات',738,61,left(y0)+22,y0,wheat);
   }else{
    const top=x=>499-(207+36*cos(.045*x)+noise(x))*f*sqrt(sat(1-((x-491)/393)**2));
    const q=verts([...range(98,884,128,top),[884,499],[98,499]]);
    melt(q,.86-f*.3);
    path(q,null,'#ffcb6f',2);
    call('جسم جوفي واسع',672,55,584,top(584)+22,wheat);
   }
  }
 }
 function volcano(lava){
  const base=411,vent=218;
  const height=x=>base-186*exp(-(((x-447)/160)**2))+noise(x)+18*exp(-(((x-447)/31)**2));
  ridge(60,942,base,138,3);
  const cone=verts([...range(61,941,125,height),[941,490],[61,490]]);
  path(cone,lin(306,193,477,469,'#958065','#57383a','#252330','#442936'));
  clip(cone,()=>{
   for(let i=0;i<13;i++)line(range(61,942,110,x=>height(x)+i*24),i%2?'#ad826877':'#362221de',5+rand(i)*12);
   rough(cone);
  });
  const neck=468-smooth(p,.02,.41)*225;
  const feed=verts([[409,492],[428,neck],[463,neck],[484,492]]);
  melt(feed,.96);
  melt(oval(447,469,149,27),.84);
  if(lava){
   const reach=1+451*smooth(p,.3,.9);
   for(const d of [-.55,1]){
    const row=range(447,447+d*reach,103,x=>height(x)-5);
    line(row,'#80191b',22);line(row,'#ff5a13',14);
    for(let i=0;i<9;i++){
     const a=(p*2.84+i*.111)%1,x=447+d*a*reach;
     oval(x,height(x)-5,6,3,'#fff187',null,0,d*.59);
    }
   }
   tag('اللابة على السطح',708,110,wheat);
  }else{
   for(let i=0;i<87;i++){
    const age=p-.42-rand(i)*.29;
    if(age<=0)continue;
    const a=sat(age*2.9),x=447+(rand(i+531)-.5)*363*a,y=219-110*a-rand(i+76)*81*a;
    dot(x,y,4+64*a,rad(x,y,4+64*a,'#847773db','#61595291','#62535a00'));
   }
   for(let i=0;i<115;i++){
    const v=(p-.42-rand(i)*.23)*2.66;if(v<0)continue;
    const x=447+(rand(i+83)-.49)*595*v;
    if(x<64||x>938)continue;
    const y=min(height(x)-7,235-(327+rand(i+902)*289)*v+548*v*v);
    pebble(x,y,3+rand(i+77)*9,i%3?'#593f35':'#ff8733',i);
   }
   tag('فتات بركاني',800,82,wheat);
  }
 }
 function transport(source='igneous'){
  const material=source==='igneous'?rocks[3]:source==='metamorphic'?rocks[2]:beds;
  const river=x=>203+186*smooth(x,193,619)+8*sin(.04*x);
  ridge(52,940,360,218);
  const basin=poly([...range(52,940,115,x=>river(x)+noise(x)),[940,473],[52,473]],lin(0,203,0,473,'#a68a63','#67483c'));
  clip(basin,()=>bedding(x=>river(x)+6,29,11,53,939,1));rough(basin);
  line(range(60,930,121,x=>river(x)-13),'#53aebfc9',29);
  tide(552,940,348,388);
  const h=smooth(p,.03,.48);
  for(let i=0;i<71;i++){
   const a=smooth(p,.42*rand(i),.62+.38*rand(i+88));
   const x=mix(117+133*rand(i+51),643+285*rand(i+154),a);
   const y=mix(105+63*rand(i+100),river(x)-22-24*rand(i+330),sat(a*12))-16*abs(sin(i+16*a))*sin(a*PI);
   const r=16*rand(i+44)+6;
   tr(x,y,a*PI*3,1,()=>pebble(0,0,r*(1-.53*a),material[i%material.length],i,.76,a>.81));
  }
  for(let i=0;i<30;i++){
   const a=(p*1.3+i/30)%1,x=120+793*a;
   seg(x,river(x)-26,x+11,river(x+11)-26,ice,2);
  }
  fade(1-smooth(p,.48,.91),()=>{
   const q=verts([[66,182],[67,70],[193,69],[238-h*92,128],[209-h*92,189]]);
   clip(q,()=>{
    if(source==='sedimentary')bedding(65,24,6,60,247);
    else mosaic(64,50,199,145,20,material,14);
    rough(q);
   });
  });
  tag('تجوية',291,59,wheat);tag('نقل',469,220,ice);
  call('ترسيب',811,163,788,366,mint);
 }
 function grains(){
  if(idx<=1){transport(idx===0?'igneous':'metamorphic');return}
  const compare=idx===7;
  const radius=state.grain>=2000?35:state.grain>=62?14:state.grain>=4?8:4;
  const names=['','','كونجلوميرات','بريشيا','حجر رملي','غرين','صلصال'];
  function pack(x,y,r,round,seed){
   const disk=dot(x,y,176,'#0a2631',ivory,3);
   clip(disk,()=>{
    fade(smooth(p,.47,.9),()=>{path(disk,'#ab845a');rough(disk)});
    const n=min(27,Math.ceil(179/r)),a=180/n;
    for(let j=-n-2;j<n+2;j++)for(let i=-n-1;i<n+1;i++){
     const q=i+44*j+seed,fall=smooth(p,.01+rand(q)*.22,.59+rand(q+62)*.22);
     const xx=x+(i+(j%2)*.5+.23*rand(q+310))*2*a,yy=y+(j+.3*rand(q+110))*1.71*a-378*(1-fall);
     if(Math.hypot(xx-x,yy-y)>180+a)continue;
     const sz=a*(.72+rand(q+411)*.5);
     const c=beds[Math.floor(rand(q+519)*beds.length)];
     if(r<=8)oval(xx,yy,sz,sz*(r===4?.49:.83),c,'#25162660',1);
     else pebble(xx,yy,sz,c,q,.86,round);
    }
    fade(smooth(p,.53,.97),()=>rough(disk));
    if(r===4)for(let i=0;i<14;i++)line(range(x-179,x+179,38,u=>y-173+i*28+noise(u,i)),ink+'96',1+3*f);
   });
   path(disk,null,ivory,3);
  }
  if(compare){
   for(const [x,a] of [[276,true],[731,false]]){pack(x,285,32,a,56);tag(a?'كونجلوميرات':'بريشيا',x,65,wheat)}
   tag('حجم متقارب  ·  حواف مختلفة',501,521,ice);return;
  }
  pack(723,268,radius,state.rounded,165);
  const x=244,y=266;
  tr(x,y,.55*f-.25,1,()=>pebble(0,0,121,'#db9659',9,.86,state.rounded||radius<35));
  const A=135*f;
  seg(x-A,y,x+A,y,ivory,3);
  for(const z of [-1,1])seg(x+A*z,y-15,x+A*z,y+15,ivory,4);
  tag('تكبير الحبيبة',247,60,ice);
  tag(arab(state.grain)+' ميكرون',244,494,wheat);
  tag(names[idx],727,494,mint);
  arrow(418,265,462+59*f,265,wheat);
 }
 function deposits(){
  const mode=state.mode,evap=mode==='evaporite',chem=mode==='chemical',fossil=mode==='phosphate';
  const water=evap?117+267*f:145;
  ridge(50,946,391,238);
  tide(50,946,water,425);
  bedding(427,34,2,50,946,1);
  if(evap){
   for(let j=0;j<9;j++){
    const x=122+97*j,age=(1.6*p+.111*j)%1;
    fade(sin(age*PI),()=>line(range(water-91*age,water-91*age-48,21,y=>x+8*sin(y*.071+t*.87)).map(([v,u])=>[u,v]),'#eafffecd',3));
   }
   for(let j=0;j<26;j++)mineral('cubic',89+j*33,421-rand(j)*22*f,1+23*smooth(p,.24+.37*rand(j),1),j*.47,false,'#dad9d4');
   call('تكوّن بلورات الملح',736,64,639,410,wheat);
  }else if(chem){
   for(let j=0;j<205;j++){
    const x=78+rand(j)*831,top=160+rand(j+411)*238,a=smooth(p,.02+rand(j+92)*.39,.66+rand(j+713)*.33),y=mix(top,420-34*rand(j+279),a);
    if(a<.6){
     dot(x-21+35*a,y,3,wheat);dot(x+21-35*a,y,3,ice);
    }else pebble(x,y,4+rand(j+10)*8,'#eee0bb',j);
   }
   tag('تكوّن راسب',510,69,wheat);
  }else{
   for(let j=0;j<24;j++){
    const a=smooth(p,.35*rand(j),.63+.37*rand(j+49)),x=97+rand(j)*798+17*sin(t*.72+j)*sin(a*PI),y=mix(118+rand(j+378)*194,388+24*rand(j+88),a);
    if(idx===3&&j%2===0){
     tr(x,y,.42*sin(j+f),.83,()=>{
      const b=path('M0 24V-12M0 6L-14 -3V-20M0 10L13 2V-15M0 -6L7 -15M-14 -9L-23 -14M12 -3L22 -12',null,'#f5c392',6);
      path(b,null,'#fff1bf',2);
     });
    }else if(fossil){
     tr(x,y,.66*sin(9*j)+a*.64,.57+.36*rand(j+73),()=>{
      const b=path('M-48 -5Q-27 -25 -11 -1L47 -4L48 5L-12 6Q-31 28 -48 2Z','#f8dbae','#523530',2);
      rough(b,.62);
      for(let k=-8;k<=36;k+=8)line([[k-7,-18],[k,-1],[k-5,19]],'#e8c98b',3);
     });
    }else shell(x,y,18+26*rand(j+166),a*1.75+j);
   }
   fade(smooth(p,.68,1),()=>rough(rect(51,397,894,40,'#caad778b')));
   if(idx===5||idx===6){
    const xx=242+522*f,yy=372;
    const lens=dot(xx,yy,102,'#be965f',ivory,3);
    clip(lens,()=>{
     for(let i=0;i<47;i++)pebble(xx-113+rand(i)*224,yy-94+rand(i+78)*189,11+rand(i+34)*16,beds[i%7],i,.65,true);
     if(idx===6)shell(xx,yy,83,f);
     else tr(xx,yy,-.73*f,1,()=>{path('M-89 -6Q-88 -31 -62 -14L60 -11Q98 -32 91 10Q88 32 63 14L-54 12Q-89 35 -89 -6Z','#eddcb6','#774829',2);for(let i=0;i<9;i++)oval(-46+i*12,0,2,8,'#b89969')});
     rough(lens,.65);
    });
   }
   tag(fossil?'بقايا بحرية فقارية':'أصداف وهياكل كلسية',498,63,wheat);
  }
 }
 function reservoir(field=false){
  const origin=!field&&idx===2;
  const top=x=>261-109*exp(-(((x-540)/221)**2));
  const h=origin?0:f;
  ridge(60,940,246,101);
  strata(60,940,(x,i)=>top(x)+i*41,41,5,1);
  const seal=verts([...range(60,940,69,x=>top(x)+34),...range(940,60,69,x=>top(x)+67)]);
  rough(path(seal,'#443b40'));
  const pores=verts([...range(60,940,69,x=>top(x)+67),...range(940,60,69,x=>top(x)+132)]);
  path(pores,'#a58961');
  clip(pores,()=>{
   for(let j=0;j<238;j++){
    const x=60+rand(j)*886,y=top(x)+68+rand(j+141)*66;
    pebble(x,y,4+9*rand(j+581),'#d8ae7e',j,.9,true);
   }
   if(!origin){
    rect(73,148,885,70+107*h,'#171820cc');
    rect(73,148,885,68+47*h,'#9bd7c7db');
   }
   rough(pores,.57);
  });
  const source=verts([...range(60,940,90,x=>top(x)+195),[940,493],[60,493]]);
  path(source,lin(230,352,603,469,'#4e4041','#1b1a24'));rough(source);
  clip(source,()=>{
   for(let j=0;j<180;j++){
    const x=70+rand(j)*874,y=349+rand(j+967)*141,a=origin?smooth(p,.18*rand(j+23),.86+.14*rand(j+91)):1;
    oval(x,y+9*a,3+8*rand(j+631),2+4*a,a<.5?'#bf9f7b':'#13151b',a<.5?'#574a37':'#aa8947',1,j*(1-.98*a));
   }
  });
  if(origin){
   const cap=verts([...range(60,940,68,top),[940,93],[60,93]]);
   clip(cap,()=>{
    tide(60,940,96,290);
    for(let j=0;j<53;j++){
     const x=81+829*rand(j),a=(p*1.66+rand(j+17))%1,y=92+(top(x)-92)*a;
     shell(x,y,6+rand(j+80)*6,a*2);
    }
   });
   const sinking=verts([...range(60,940,78,top),[940,493],[60,493]]);
   clip(sinking,()=>{
    for(let j=0;j<20;j++){
     const x=76+843*rand(j+421),yy=top(x)+21+f*(188+rand(j+835)*28);
     if(f<.61) shell(x,yy,13-8*f,3*f);
     else oval(x,yy,12,6,'#1a1618',wheat,1.2);
    }
   });
  }
  if(!origin){
   for(let j=0;j<35;j++){
    const progress=sat((p-.31*rand(j+103))/.71),x=mix(185+641*rand(j),407+197*rand(j),progress),y=mix(top(x)+235,top(x)+93,progress);
    dot(x,y,6,j%4?'#18151d':'#b0d9c8',wheat,1.35);
   }
   call('غطاء غير منفذ',231,61,314,top(314)+51,wheat);
   call('خزان مسامي',771,63,606,top(606)+106,ice);
  }else tag('بقايا مدفونة في الرواسب',491,57,wheat);
  tag('صخر التكوّن',500,529,ivory);
 }
 function organic(){
  if(state.mode==='petroleum'){reservoir();return}
  if(state.mode==='coal'){
   const cover=idx===1?smooth(p,.05,.52):smooth(p,.13,.88),high=341+39*cover;
   ridge(63,937,378,205);
   tide(63,937,296,387);
   bedding(405,38,2,62,938,3);
   for(let i=0;i<32;i++){
    const x=110+rand(i)*760,y=395-rand(i+44)*65*(1-cover),a=rand(i+81)*2.1-1;
    tr(x,y,a,.55+rand(i+212)*.64,()=>{
     seg(0,0,0,-82,'#68482e',6);
     for(let j=0;j<7;j++)for(let d of [-1,1])oval(d*14,-7-j*11,18-j*.7,6,'#87984d','#425130',1,-.63*d);
    },1-cover*.92);
   }
   fade(cover,()=>rough(rect(62,high,876,407-high,'#15141b')));
   clip(rect(62,high-219*cover,876,219*cover+1),()=>bedding(x=>high-224+noise(x),45,5,62,938,2));
   if(idx===1&&p>.43){const x=154+700*smooth(p,.43,.97);line([[x,high-60],[x,high+62]],ice,3);glint(x,high+16,21)}
   call(cover>.6?'طبقة فحم':'بقايا نباتية',660,71,630,high+13,wheat);
  }else{
   const heat=state.shaleHeat?f:0;
   shadow(349,447,328,55);
   for(let i=0;i<13;i++){
    const y=372-i*17-29*f*sin(i*.21),x=100+rand(i+10)*29;
    const rock=poly([[x,y],[x+445,y-4],[x+555,y+42],[x+511,y+67],[x+23,y+73],[x-24,y+30]],lin(x,y,x+485,y+66,'#69645c','#1d2930','#73604b'),'#b99269');
    rough(rock);
    fade(heat,()=>path(rock,'#ec5a1e66'));
    for(let j=0;j<14;j++)oval(x+32*j,y+54+rand(j)*13,4+rand(j+13)*8,2,'#130f16');
   }
   const q=dot(786,280,143,'#26383b',ivory,3);
   clip(q,()=>{
    for(let i=0;i<137;i++){
     const x=638+rand(i)*290,y=135+rand(i+831)*290;
     pebble(x,y,10+rand(i+923)*12,beds[i%6],i,.44);
    }
    for(let i=0;i<43;i++){
     const x=651+rand(i)*271,y=142+rand(i+87)*278;
     oval(x,y+62*heat,13-6*heat,5+7*heat,'#171521',heat>.5?wheat:'#534030',1.3,rand(i)*.33);
    }
    seg(642+287*f,114,642+287*f,429,ice,3);
   });
   tag('طفل نفطي',333,518,wheat);
   tag(heat>.5?'أثر التسخين':'مادة كيروجينية',790,500,ice);
  }
 }
 function metamorph(source='sedimentary'){
  if(state.kind==='contact'){
   const zone=421+258*f;
   bedding(138,55,6,67,934,1);
   const border=y=>320+45*sin(.014*y)+noise(y);
   const left=range(138,468,88,border).map(([y,x])=>[x,y]);
   const intrusion=verts([[68,138],...left,[68,468]]);
   const edge=left.map(([x,y])=>[x+zone-320,y]).reverse();
   const halo=verts([...left,...edge]);
   clip(halo,()=>{
    mosaic(210,104,580,426,29,idx===2?['#e8ded4','#bcb3b0','#f6efda','#acaba4']:['#c1a48d','#e4c8a4','#f0dfa8','#b48874'],72);
    rough(halo);
    path(halo,lin(283,154,zone,335,'#fb6f22b6','#ffb65945','#ffefb317'));
   });
   melt(intrusion,.98);
   line(edge,wheat,3);
   call('صهير مجاور',204,63,213,183,pink);
   call('نطاق التحول',689,63,zone-71,235,wheat);
   tag(idx===2?'حجر جيري  ←  رخام':'حجر رملي  ←  كوارتزيت',497,519,ice);
   return;
  }
  const q=rect(112,134+36*f,776,326-72*f,'#463a39',ivory,2,16);
  clip(q,()=>{
   if(source==='igneous')mosaic(109,123,780,350,43,rocks[2],211);
   else bedding(130,48,7,102,902);
   fade(f,()=>path(q,'#433739'));
   const gneiss=idx===5&&id===19;
   for(let j=0;j<11;j++)for(let i=0;i<21;i++){
    const k=i+21*j,x=122+i*37+23*rand(k),y=136+36*f+(31-7*f)*j+15*rand(k+420)+noise(x,j)*f;
    const r=(9+rand(k+812)*11)*(1+.59*f),a=(rand(k+66)-.5)*2.4*(1-f)+.08*sin(x*.022);
    const col=gneiss?(j%4<2?'#cfb997':'#20252c'):k%3?'#645c50':'#e3c78f';
    tr(x,y,a,1,()=>{
     const shape=poly([[-r,0],[-r*.7,-8],[r*.65,-7],[r,1],[r*.7,7],[-r*.8,6]],col,'#201a20a5',1.2);
     seg(-r*.8,-3,r*.74,-5,ivory+'65',2);
     if(k%3===0)rough(shape,.53);
    });
   }
   rough(q);
  });
  for(let x of [236,500,764]){
   arrow(x,44,x,113+36*f,wheat,7,18);
   arrow(x,540,x,480-36*f,wheat,7,18);
  }
  tag('ضغط موجّه',369,61,wheat,191,23);
  if(id===19&&(idx===1||idx===6)){const x=183+555*f,y=282;dot(x,y,83,'#95e3f51c',wheat,2);arrow(x-58,y,x+58,y,ice,4,14)}
  tag('اتجاه الصفائح',641,514,ice,201,23);
 }
 function cycle(){
  const [source,dest]=state.edge.split('>');
  if(idx===10){
   for(let i=0;i<2;i++)tr(i*489+14,119,0,.48,()=>{if(!i)transport('sedimentary');else fusion('sedimentary')});
   tag('رواسب',262,445,ice);tag('صهير',747,445,pink);
   tag('صخر رسوبي واحد',501,77,wheat);return;
  }
  if(dest==='sediment'){transport(source);return}
  if(dest==='metamorphic'){metamorph(source);return}
  if(dest==='magma'||dest==='igneous'){fusion(source);return}
  const h=81*f;
  const block=rect(115,101+h,770,374-2*h,'#1a3037',ivory,2,12);
  clip(block,()=>{
   fade(f,()=>path(block,'#9c7a58'));
   for(let j=0;j<10;j++)for(let i=0;i<22;i++){
    const q=i+j*22,x=110+37*i+12*rand(q),y=106+h+j*(41-18*f)+11*rand(q+778);
    pebble(x,y,15+rand(q+322)*9,beds[i%7],q,.8,true);
   }
   rough(block);
  });
  for(let x of [230,500,770]){
   arrow(x,49,x,89+h,wheat,6,15);
   arrow(x,521,x,482-h,wheat,6,15);
  }
  tag('تناقص الفراغات',500,283,ice);
 }
 function fusion(source){
  const cooling=source==='magma',hot=cooling?1-f:f;
  const q=rect(102,107,796,336,'#273139',ivory,2,21);
  clip(q,()=>{
   melt(q,.21+.79*hot);
   if(source==='sedimentary'||source==='metamorphic'){
    const metam=source==='metamorphic';
    const edge=x=>107+(1-hot)*346+wave*24*sin(x*.02+t*.34);
    const rock=verts([...range(102,898,85,edge),[898,95],[102,95]]);
    clip(rock,()=>{
     if(metam)mosaic(89,84,825,385,35,rocks[2],462,1,1);
     else bedding(100,48,8,97,904);
    });
    line(range(102,898,85,edge),'#ffad42',6);
   }else mosaic(77,90,871,390,39,rocks[3],366,1-hot);
   rough(q);
  });
  path(q,null,ivory,2);
  tag(cooling?'تبلور تدريجي':'انصهار تدريجي',504,51,wheat);
  const x=220+560*hot;
  rect(220,493,560,16,lin(220,0,780,0,'#81e3eb','#e2cf80','#ff692c'),null,0,8);
  dot(x,501,17,ivory,ink,3);
  text('أبرد',153,500,ice);text('أسخن',860,500,pink);
 }
 const sequence=[null,field,globe,primary,()=>fold(state.fold==='syncline'),()=>faults(state.fault),joints,gap,lattice,systems,optics,properties,bowen,composition,texture,intrusion,grains,deposits,organic,metamorph,cycle];
 if(!sequence[id])throw new RangeError('رقم درس الجيولوجيا غير صالح');
 sequence[id]();
 }finally{g.restore()}
}

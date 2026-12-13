// Spirogyra. Tissue detail is cached at twice the drawing resolution. The bridge
// is open at both ends; narrowing in transit preserves the gamete's continuity.
export default (A,modelsOnly=false)=>{
const {cache,txt,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,chrom,TAU,R,S,e,mix,white,mint,aqua,gold,pink}=A;
const {cos,sin,PI,sqrt,min,max,abs}=Math;
const leaf='#d5f794', glass='#cdfcc6',blue='#9de5ff',purple='#fbbae4';
function tile(key,w,h,fn){cache('spirogyra-'+key,w*2,h*2,()=>tr(w,h,0,2,fn),-w/2,-h/2,w,h)}
function nucleus(x,y,r,hue=0) {
  tr(x,y,0,r/25,()=>tile('n'+hue,55,55,()=>{
    bead(0,0,24,[['#fffde4','#ffc4cf','#cf4f91','#6f265c'],['#efffff','#79efe5','#2284bd','#164074'],['#fffde4','#ffe685','#da832d','#7d422e']][hue]);
    grains(0,0,22,22,60,8,.85);
    dot(2,1,7,['#963b65','#21647a','#af5623'][hue],'#fff8d461',1.5);
    dot(1,0,3,'#fffdf485');
  }));
}
function wall(){
  tile('wall',194,104,()=>{
    box(-94,-47,188,94,10,lin(0,-47,0,47,'#9ddd9790','#a3e7a854','#4bb8905c','#2a9a7b50','#94e29875','#124642bd'),glass,2.5);
    box(-90,-43,180,86,8,null,'#174c459b',2.8);
    box(-87,-40,174,80,8,null,'#d3ffa75b',1.25);
    grains(0,0,85,42,235,23,.71);
    for(let i=-1;i<=1;i+=2)line(-83,i*44,83,i*44,'#f4ffb380',1.3);
    oval(-39,-35,41,1.6,'#ffffff54');
  })
}
// A helical chloroplast wraps around the interior of the cylinder. Interrupted
// highlights, wavering margins and embedded pyrenoids give it depth.
function ribbon(variant=0){
  tile('helix'+variant,188,94,()=>{
    function point(j){
      const q=j/210,a=q*TAU*2.5-.5*PI+.11*sin(q*14+variant);
      return {x:159*(q-.5),y:sin(a)*32.7,z:cos(a),g:5.4+1.25*sin(j*.833+variant)+R(j+variant)*1.4};
    }
    for(let back of [true,false]) {
      const g=A.g;
      for(let i=0;i<210;i++){
        let a=point(i),b=point(i+1);
        if((a.z<0)!==back) continue;
        let m=(a.z+1)*.5;
        g.beginPath();g.moveTo(a.x-a.g,a.y);g.lineTo(b.x-b.g,b.y+.32*Math.sign(a.z));
        g.lineTo(b.x+b.g,b.y+.32*Math.sign(a.z));g.lineTo(a.x+a.g,a.y);g.closePath();
        let s=R(i)*22;
        g.fillStyle='rgb('+Math.floor(43+80*m+s)+','+Math.floor(110+83*m+s)+','+Math.floor(52+6*m+s*.6)+')';
        g.fill();g.lineWidth=.57;g.strokeStyle=g.fillStyle;g.stroke();
        dot(a.x+(R(i*4)-.5)*10,a.y,R(i+51)*1.29+.12,i%2?'#fff4a081':'#1b671c93');
      }
      for(let i=7;i<209;i+=14){
        let a=point(i);if((a.z<0)!==back)continue;
        bead(a.x,a.y,3.25+(a.z+1)*.37,back?['#b4d47e','#729b55','#275632']:['#fffabe','#aec84a','#306926']);
      }
      if(back)for(let i=0;i<11;i++)line(0,0,78*cos(i*.59),34*sin(i*.59),'#c3fdc454',.79);
    }
  })
}
function unit(t,v,r=1,hue=0){
  if(r<=0)return;
  tr(0,0,0,r,()=>{
    ribbon(v%3);nucleus(sin(t*.4+v)*1.1,1.5*cos(t*.56+v),11.2,hue);
  });
}
function bridge(h,gap){
  if(h<=0)return;
  const y=51,m=h*51, w=26*e(h,0,.39);
  const g=A.g;
  for(let s of [1,-1])tr(0,0,0,1,()=>{
    const edge=y-m,neck=edge+min(m*.4,13)*(1-gap);
    const ny=48;
    g.beginPath();g.moveTo(-w-7*e(h,0,.2),51);
    g.quadraticCurveTo(-w,ny,-w,mix(y,edge,.39));
    g.lineTo(-w,neck);g.quadraticCurveTo(-w,edge,0,edge);g.quadraticCurveTo(w,edge,w,neck);
    g.lineTo(w,mix(y,edge,.39));g.quadraticCurveTo(w,ny,w+7*e(h,0,.2),51);
    g.fillStyle=lin(-w,0,w,0,'#6c9c6d','#41685e','#375e56','#254942','#619564');g.fill();
    g.strokeStyle=glass;g.lineWidth=2.45;g.stroke();
    if(gap>0)box(-w*gap+1,-2,2*w*gap,.001+6*gap,1,lin(-w,0,w,0,'#6c9c6d','#41685e','#375e56','#254942','#619564'));
  },s);
}
function bolus(x,y,rx,ry,hue=0,horiz=false) {
  tr(x,y,horiz?PI/2:0,rx/32,()=>tile('gamete'+hue,68,68,()=>{
    bead(0,0,31,hue===1?['#eeffbc','#89ba5a','#37834d','#184530']:['#fff8ac','#b4d84c','#609333','#2b542c']);
    for(let i=0;i<22;i++){
      const a=i*2.4+1,k=19+9*R(i+12);
      oval(k*cos(a),k*sin(a),2.4,6,'#a9ca4e77','#335e2996',.8,a);
    }
    grains(0,0,29,29,143,33,.77)
  }),ry/32);
}
function motion(p,t,side=false) {
  const curl=e(p,.07,.28), go=e(p,.31,.66), fuse=e(p,.74,.85);
  const squeeze=sin(go*PI);
  const x=mix(-98,98,go)-22*go*(1-fuse),r=31-12*squeeze;
  function orient(x,y,fn){tr(side?x:y,side?y:x,0,1,fn)}
  for(let s of [-1,1]){
    orient(s*98,0,()=>fade(1-curl,()=>unit(t,s+2,1-.39*curl,s<0?1:0)));
  }
  fade(curl,()=>{
    let edge=98+go*22*(1-fuse);
    fade(1-fuse,()=>{
      orient(x,0,()=>bolus(0,0,r*(1-.35*go),32+12*squeeze,1,side));
      orient(edge,0,()=>bolus(0,0,32-go*11,32,0,side))
    });
    fade(fuse,()=>orient(98,0,()=>bolus(0,0,side?34:50,side?50:34,0,side)));
    orient(x,0,()=>fade(1-fuse,()=>nucleus(0,0,10.5,1)));
    orient(edge,0,()=>nucleus(0,0,10.5+4*fuse,fuse>.8?2:0))
  });
}
function pair(p,t,step='ladder',count=2) {
  const moving=step==='migrate';
  const drift=moving?0:18*(1-e(p,0,.17));
  for(let j=-count;j<=count;j++){
    const q=p-(j*0.009);
    tr(j*188,0,0,1,()=>{
      for(let s of [-1,1])tr(0,s*(98+drift),0,1,()=>{
        wall();
        if(!moving||abs(j)===count)unit(t,j+3+s,1,s<0?1:0);
      });
      if(abs(j)<count){
        bridge(moving?1:e(q,.17,.52),moving?1:e(q,.63,.79));
        if(moving)motion(q,t)
      }
    });
  }
}
function single(p,t){
  for(let j of [-3,-1,1,3])tr(j*98,0,0,1,()=>{
    wall(); if(abs(j)>1)unit(t,j+3)
  });
  for(let x of [-196,196])box(x-5,-46,10,92,3,'#77ac845c',glass,1.6)
  box(-6,-45,12,90,3,'#82ac87b6',glass,1.5);
  const open=24*e(p,.1,.28);
  if(open>0){
    box(-10,-open,20,2*open,0,'#355f59');
    for(let s of [-1,1])line(-9,s*open,9,s*open,glass,2.5)
  }
  motion(p<.38?mix(.01,.31,e(p,.08,.37)):p<.69?mix(.31,.66,(p-.38)/.31):mix(.66,1,(p-.69)/.31),t,true);
}

function spore(h,inside=false){
  tile('skin',496,344,()=>{
    oval(0,0,230,159,rad(-65,-60,300,'#8dbc66','#416f4c','#213b35','#506c3a'),'#c0df93',3);
    grains(0,0,227,155,1600,819,1.32);
    for(let j=0;j<109;j++){
      let a=j*2.4,b=.72+.225*R(j*8);
      oval(222*cos(a)*b,153*sin(a)*b,2+R(j+13)*6,4+R(j+40)*9,'#cada7b44','#bbd17c42',1,a);
    }
    path('M-196 -56 C-165 -122 -96 -142 -6 -149',null,'#f6f9c564',6)
  });
  if(h>0)fade(h,()=>tile('shell',511,360,()=>{
    const g=A.g;
    for(const [rx,ry,col,lw] of [[236,165,'#e9bb64',20],[245,174,'#ffe89f',3],[237,166,'#9d5629',8],[232,161,'#be7635',4],[227,156,'#fff0b4',2]]){
      oval(0,0,rx,ry,null,col,lw);
    }
    for(let j=0;j<320;j++){
      let a=j*2.4;line(232*cos(a),161*sin(a),241*cos(a),170*sin(a),j%2?'#3d150743':'#fdb15e85',.7+R(j)*2);
    }
    path('M-213 -81 Q-151 -163 -26 -168',null,'#fff3b5a8',3);
  }));
  if(!inside){
    fade(h,()=>oval(0,0,224,154,'#b464295e'));
    nucleus(0,0,71,2)
  }
}
function reduction(p){
  let a=e(p,.14,.41),b=e(p,.55,.84);
  for(let s of [-1,1])for(let u of [-1,1]){
    if((s===1&&a<.005)||(u===1&&b<.005))continue;
    let x=102*s*a,y=66*u*b;
    oval(x,y,84-20*a-13*b,84-14*a-20*b,rad(x-23,y-28,120,'#612549b8','#421a3dcc','#171e31ee'),'#ffb9b8',2);
  }
  for(let s of [-1,1]){
    let x=s*(25+77*a);
    for(let j of [-1,1]){
      let y=j*29*(1-a),c=(s===1)===(j===1)?aqua:gold;
      if(b<.005)chrom(x+15*j*a,y,.14,j===1?15:21,c);
      else for(let u of [-1,1])chrom(x+15*j,66*b*u,u*.39,j===1?15:21,c,false)
    }
  }
}
function sprout(p,t){
  const die=e(p,.09,.34),zoom=e(p,.31,.51),exit=e(p,.46,.585),grow=e(p,.54,.95);
  let scale=1-.52*zoom,cx=-380*zoom;
  tr(cx,0,0,scale,()=>{
    spore(1,true);
    for(let s of [-1,1])for(let j of [-1,1]){
      if(s>0&&j>0)continue;
      fade(1-die,()=>nucleus(s*102,j*66,44*(1-die*.86),0));
    }
    fade(1-exit,()=>nucleus(mix(102,250,exit),66*(1-exit),42-21*exit,0));
  });
  if(exit>0){
    const len=153*exit+459*grow;
    tr(cx+95,-2,-.068,1,()=>{
      const n=Math.min(3,Math.floor(grow*3)), f=grow*3-n;
      const w=(len-153*n);
      for(let i=0;i<n;i++)tr(76.5+153*i,0,0,.815,()=>{wall();unit(t,i)},.92);
      tr(153*n,0,0,1,()=>{
        let duplication=n<3?e(f,.54,.99):0, x1=77*duplication+w/2*(1-duplication), x2=w-x1;
        if(w>0){
          tr(w/2,0,0,w/188,wall,.92);
          fade(exit,()=>{
            tr(x1,0,0,max(.025,(w-8-duplication*(w-145))/188),()=>ribbon(n%3),.9);
            if(duplication>0)fade(duplication,()=>tr(x2,0,0,(w-153)/188,()=>ribbon((n+1)%3),.9));
          });
        }
        fade(exit,()=>nucleus(x1,0,10,0));fade(duplication,()=>nucleus(x2,0,10,0));
        if(duplication>.71)fade(e(duplication,.71,1),()=>line(153,-42,153,42,glass,3))
      });
    });
  }
}
if(modelsOnly) return {wall,unit};
return (v,p,t)=>{
  const k=v.k, z=sin(t*.72)*3;
  if(k==='spiro'){
    let zoom=e(p,.095,.51);
    tr(-352,0,-1.23+.024*sin(t*.7),.735,()=>{
      for(let i=-1;i<=1;i++)tr(188*i,0,0,1,()=>{wall();unit(t,i+3)});
      box(-97,-51,194,102,11,null,gold,3);
    });
    label('خيط من صف واحد',-489,-164,leaf,220);
    line(-299,-71,-83,-111,gold+'81',1.4);line(-316,88,-83,111,gold+'81',1.4);
    tr(217,z,0,2.63+.28*zoom,()=>{wall();unit(t,0)});
    call('بلاستيدة حلزونية',47,-178,217-16*(2.63+.28*zoom),z-32*(2.63+.28*zoom),leaf,229);
    call('النواة  •  ن',394,183,218,z,pink,206);
    label('خلية مكبّرة',405,-176,gold,167);
  }else if(k==='ladder'){
    tr(0,1+z*.45,0,1.012,()=>pair(p,t));
    label('خيط أول  •  ن',342,-185,blue);label('خيط ثانٍ  •  ن',342,194,pink);
    if(p<.18)label('خليتان متقابلتان',-269,-185,gold);
    else if(p<.52)call('نتوءان',-373,0,-188,-51+47*e(p,.17,.52),gold);
    else if(p<.79)call('جدار فاصل',-373,0,-188,0,gold);
    else call('قناة اقتران',-373,0,-188,0,gold);
  }else if(k==='migrate'){
    tr(0,z*.6,0,1.05,()=>pair(p,t,'migrate'));
    label(p<.61?'الخيط المانح':'خلايا مانحة فارغة',-210,-184,blue);
    label(p<.76?'الخيط المستقبل':'لاقحة  •  ٢ن',-210,194,pink);
    label(p<.29?'التكوّر':p<.7?'الانتقال':p<.86?'الاندماج':'الإخصاب',398,0,gold,171);
  }else if(k==='zygospore'){
    const h=e(p,.21,.63);
    tr(0,z*(1-h),0,.79+.19*h,()=>spore(h));
    call('نواة  •  ٢ن',-389,49,-19,0,gold);
    if(h>.1)fade(e(h,.1,.5),()=>call('جدار سميك',385,-86,(.79+.19*h)*205,-(.79+.19*h)*85,leaf));
    label(p<.26?'لاقحة':p<.67?'لاقحة جرثومية':'لاقحة جرثومية ساكنة',0,204,gold);
  }else if(k==='four'){
    tr(0,-9,0,.98,()=>{spore(1,true);reduction(p)});
    label(p<.14?'نواة ثنائية  •  ٢ن':p<.55?'الميوزي الأول':'الميوزي الثاني',401,-52,gold);
    label(p<.14?'بعد التضاعف':p<.42?'انفصال المتماثلات':p<.55?'نواتان  •  ن':p<.84?'انفصال الكروماتيدات':'أربع أنوية  •  ن',404,22,aqua,315);
    label('تمثيل صبغي مبسّط',-405,0,white,270);
  }else if(k==='sproutalga'){
    sprout(p,t); const zoom=e(p,.31,.51),scale=1-.52*zoom,cx=-380*zoom;
    if(p<.41){fade(1-e(p,.30,.36),()=>call('ثلاث تتحلل',-402,-95,-102,-66,pink)); call('نواة باقية  •  ن',394,79,cx+scale*102,scale*66,leaf)}
    else{
      label('إنبات اللاقحة الجرثومية',-325,-153,gold);
      if(p>.57)label('انقسام ميتوزي',147,141,leaf);
      if(p>.83)call('خيط جديد  •  ن',335,-145,169,-33,aqua);
    }
  }else if(k==='lateral'){
    tr(0,z,0,1.41,()=>single(p,t));
    label('خيط واحد',0,-178,leaf);label('خليتان متجاورتان',0,179,gold);
    if(p<.32)call('الجدار الفاصل',-274,-130,0,-50,white);
    else if(p<.72)call('فتحة',-173,-117,0,-29,white);
    else{call('خلية فارغة',-251,-119,-139,0,blue);call(p<.86?'اتحاد':'لاقحة  •  ٢ن',274,-119,138,0,pink)}
  }else if(k==='spiroquiz'){
    line(0,-186,0,183,'#b1e6ea41',2);
    tr(310,z*.5,0,.595,()=>pair(p,t,'migrate'));
    tr(-310,z*.5,0,.738,()=>single(p,t));
    for(let i of [-1,1]){
      label(i===1?'أ':'ب',310*i,-164,gold,70);
      label(p<.53?'؟':i===1?'اقتران سُلّمي':'اقتران جانبي',310*i,164,leaf)
    }
  }
};
};

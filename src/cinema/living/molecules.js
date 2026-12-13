// Chapters 5 and 6. Relative sizes and timings are illustrative. Shapes and
// sequences are symbolic. Frame geometry is deterministic for arbitrary seeks.
const {sin,cos,hypot,sqrt,abs,floor,PI,min,max,atan2}=Math;
const tau=2*PI, clamp=v=>min(1,max(0,v)), mix=(a,b,f)=>a+(b-a)*f;
function ease(t,a=0,b=1){const u=clamp((t-a)/(b-a));return u*u*(3-2*u)}
function random(i){const v=sin(i*81.109+19.1)*7394.61;return v-floor(v)}
const points=(n,fn)=>Array.from({length:n},(_,i)=>fn(i/max(n-1,1),i));
const ice='#91dbff', mint='#6ceacf', gold='#ffca78', coral='#fd8199', iris='#bc9cf9',
  white='#fff9ea', deep='#06182a', blue='#5da8f5', leaf='#bce98b';
const pairs={A:'T',T:'A',U:'A',G:'C',C:'G'}, bases={A:mint,T:gold,C:iris,G:coral,U:leaf};
const accents=[mint,coral,gold,ice,leaf,iris];
const ar=v=>String(v).replace(/\d/g,n=>'٠١٢٣٤٥٦٧٨٩'[n]);
const starts={5:[0,9,19,27,34,44,53],6:[0,8,17,24,36,45,54,63,70,79]};
export function paint(g,s,p){
  const [chapter,lesson]=s.lesson.split('-').map(Number), i=s.index??(s.j-starts[chapter][lesson-1]);
  const st=s.cut?.state||{}, t=clamp(p), u=ease(t,.06,.92), tick=t*tau;
  const step=(a,b)=>ease(t,a,b), wave=(seed=0)=>sin(tick+seed);
  g.save();g.lineJoin=g.lineCap='round';
  function place(x,y,angle,scale,fn,sy=scale){
    g.save();g.translate(x,y);g.rotate(angle);g.scale(scale,sy);fn();g.restore();
  }
  function fade(a,fn){if(a<=0)return;g.save();g.globalAlpha*=clamp(a);fn();g.restore()}
  function color(ramp,colors){colors.forEach((c,n)=>ramp.addColorStop(n/(colors.length-1),c));return ramp}
  const radial=(x,y,r,...cs)=>color(g.createRadialGradient(x,y,0,x,y,r),cs);
  const linear=(x,y,x1,y1,...cs)=>color(g.createLinearGradient(x,y,x1,y1),cs);
  function fill(shape,c,edge,w=1.5){
    if(c){g.fillStyle=c;g.fill(shape)}
    if(edge&&w>0){g.lineWidth=w;g.strokeStyle=edge;g.stroke(shape)}
  }
  function oval(x,y,a,b,c,edge,w,angle=0){
    const shp=new Path2D();shp.ellipse(x,y,abs(a),abs(b),angle,0,tau);fill(shp,c,edge,w);
  }
  const dot=(x,y,r,c,edge,w)=>oval(x,y,r,r,c,edge,w);
  function rounded(x,y,w,h,r,c,edge,sw){const z=new Path2D();z.roundRect(x,y,w,h,r);fill(z,c,edge,sw)}
  function curve(pts,c,w,bg){
    if(pts.length<2)return;
    const z=new Path2D();z.moveTo(...pts[0]);
    for(let n=1;n<pts.length;n++)z.lineTo(...pts[n]);
    if(bg)z.closePath();fill(z,bg,c,w);
  }
  const line=(x,y,X,Y,c=white,w=2)=>curve([[x,y],[X,Y]],c,w);
  function tube(pts,c,w=12){
    curve(pts,'#041222aa',w+4);curve(pts,c,w);
    g.save();g.translate(-.04*w,-.23*w);curve(pts,'#ffffff6b',w*.21);g.restore();
  }
  function arrow(x,y,X,Y,c=gold,phase=t){
    place(x,y,atan2(Y-y,X-x),1,()=>{
      const d=hypot(X-x,Y-y);line(0,0,d,0,c+'99',3);
      curve([[d-14,-9],[d,0],[d-14,9]],c,4);
      dot(phase*d,0,6,c);dot(phase*d,0,15,c+'26');
    });
  }
  function text(v,x,y,size=27,c=white,w=550){
    g.direction=/[\u0621-\u064a]/.test(v)?'rtl':'ltr';g.textAlign='center';g.textBaseline='middle';
    g.fillStyle=c;g.font='700 '+size+'px '+(g.direction==='rtl'?'AtlasArabic, sans-serif':'Arial, sans-serif');
    g.fillText(v,x,y+(g.direction==='rtl'?2:0),w);
  }
  function tag(v,x,y,c=white,w=400,size=26){
    g.font='700 '+size+'px AtlasArabic,Arial,sans-serif';
    const a=min(w,g.measureText(v).width+12)+28;
    x=max(8+a/2,min(992-a/2,x));
    rounded(x-a/2,y-23,a,46,17,'#061527ef',c+'77',1.5);text(v,x,y,size,c,a-18);
  }
  function call(v,x,y,X,Y,c=white,w=315){
    line(x,y,X,Y,c+'92',2);dot(X,Y,5,c);dot(X,Y,12,c+'38');tag(v,x,y,c,w);
  }
  function halo(x,y,r,c,alpha='55'){dot(x,y,r,radial(x,y,r,c+alpha,c+'00'))}
  function ball(x,y,r,c){
    if(r<.2)return;
    dot(x,y,r,radial(x-r*.35,y-r*.41,r*1.43,white,c,c,'#06132b'),c+'dd',.9);
    oval(x-r*.29,y-r*.49,r*.31,r*.135,'#ffffff78',null,0,-.4);
  }
  function flakes(x,y,w,h,n,seed=0,scale=1){
    for(let k=0;k<n;k++){
      const a=random(k+seed)*tau,r=sqrt(random(k+seed+970));
      dot(x+cos(a)*w*r,y+sin(a)*h*r,(.6+random(seed-k)*1.7)*scale,k%2?'#ffffff35':'#05163052');
    }
  }
  // Cell membrane, organelles and folded enzyme domains.
  function cell(x,y,w,h,c=mint,seed=1){
    const edge=(f,a)=>[x+w*cos(f)*a*(1+.022*sin(4*f+tick+seed)),y+h*sin(f)*a*(1+.03*cos(5*f-tick+seed))];
    curve(points(80,q=>edge(q*tau,1)),c,3,radial(x-w*.29,y-h*.22,w*1.45,c+'8a',c+'29',deep,c+'5e'));
    curve(points(80,q=>edge(q*tau,.94)),c+'77',2.5);
    for(let k=0;k<64;k++)line(...edge(k*tau/64,.945),...edge(k*tau/64,.993),c+'67',1.2);
    flakes(x,y,w*.94,h*.94,65,seed*89);
    oval(x-w*.2,y-h*.49,w*.53,h*.16,'#fffded17',null,0,-.27);
  }
  function domain(x,y,r,c,seed=2){
    place(x,y,.12*wave(seed),r,()=>{
      const edge=q=>1+.12*sin(5*q+seed)+.1*cos(3*q+seed)+.03*cos(8*q+tick);
      const poly=points(64,q=>[edge(q*tau)*cos(q*tau),edge(q*tau)*sin(q*tau)*.9]);
      curve(poly,c,.035,radial(-.4,-.4,1.56,white,c,c+'c0','#0a163a'));
      for(let a=0;a<14;a++){
        const angle=a*2.4+seed,b=sqrt(a/15)*.7;
        const X=b*cos(angle),Y=b*sin(angle);
        oval(X,Y,.24,.13,a%3?'#0c143d2d':'#ffffef40','#ffffff33',.02,angle);
      }
    });
  }
  function thread(x,y,w,amplitude,c,phase=0,cycles=2,count=28){
    const sample=q=>[x+q*w,y+amplitude*sin(q*tau*cycles+phase)];
    tube(points(54,sample),c,6);
    for(let k=0;k<count;k++)ball(...sample(k/(count-1)),5.5,c);
  }
  // Two projected helices with real depth ordering, transverse pairs behind
  // the front strand, a major/minor groove and directional rotation.
  function helix(x,y,w,r,turns,phase,colors=[blue,ice],count=25){
    const layers=[];
    for(let side=0;side<2;side++){
      const point=a=>{
        const angle=a*tau*turns+phase+side*2.62;
        return [x+w*a,y+r*sin(angle),cos(angle)];
      };
      const size=max(4,min(13,r*.135));
      for(let j=0;j<count*4;j++){
        const a=point(j/(count*4)),b=point((j+1)/(count*4));
        layers.push([a[2],()=>line(a[0],a[1],b[0],b[1],colors[side],size*(1.13+a[2]*.3))]);
      }
      for(let j=0;j<=count;j++){
        const a=point(j/count),z=a[2];
        if(!side){
          const angle=j/count*tau*turns+phase+2.62;
          const y2=y+r*sin(angle),mid=(a[1]+y2)/2;
          const code='AGTC'[j%4],base=bases[code],other=bases[pairs[code]];
          layers.push([-.15,()=>{
            line(a[0],a[1],a[0],mid,base,size*.8);
            line(a[0],mid,a[0],y2,other,size*.8);
            line(a[0]-size*.15,a[1],a[0]-size*.15,y2,'#ffffff55',size*.2);
          }]);
        }
        layers.push([z+.025,()=>ball(a[0],a[1],size*(1+.18*z),colors[side])]);
      }
    }
    layers.sort((a,b)=>a[0]-b[0]);for(const item of layers)item[1]();
  }
  function unit(x,y,letter,r=23,c=bases[letter]||gold){
    rounded(x-r,y-r,r*2,r*2,r*.42,linear(x,y-r,x,y+r,white,c,c,c+'b0'),deep,2);
    text(letter,x,y+1,r*1.23,deep,r*1.86);
  }
  function hydrogen(x,y1,y2,n,power=1){
    fade(power,()=>{
      for(let j=0;j<n;j++){
        const a=x+(j-(n-1)/2)*12;
        for(let k=0;k<6;k++)dot(a,mix(y1,y2,(k+.5)/6),2.6,gold);
      }
    });
  }
  function chromosome(x,y,r,c,angle=0,paired=true){
    place(x,y,angle,r/100,()=>{
      for(const sign of paired?[1,-1]:[1]){
        const pts=points(41,q=>[(10+sign*(q-.43)*72)*Number(paired)+2.2*sin(q*19),-92+192*q]);
        tube(pts,c,27);
        for(let k=0;k<23;k++){const [X,Y]=pts[floor(k/23*40)];oval(X,Y,12,4,k%2?'#02192f4e':'#ffffff4d',null,0,.2*sin(k))}
      }
      ball(paired?10:0,-9,13,gold);
    });
  }
  function lens(x,y,r,c=gold){
    halo(x,y,r*1.3,c,'38');dot(x,y,r,null,c+'77',2);
    for(let k=0;k<4;k++){g.beginPath();g.arc(x,y,r+5,k*PI/2+tick*.28,k*PI/2+tick*.28+.47);g.lineWidth=4;g.strokeStyle=c;g.stroke()}
  }
  function chemistry(){
    const kind=i;
    if(kind===0){
      for(const side of [-1,1]){
        const x=500+side*234;
        cell(x,263,174,172,side<0?ice:iris);
        for(let a=0;a<(side<0?4:2);a++)chromosome(x+((a%2)*2-1)*56,side<0?196+132*floor(a/2):264,side<0?45:61,accents[a%2],.1*wave(a)+.13,false);
        const amount=side<0?280:140;
        rounded(x-140,469,280,12,6,'#ffffff24');
        rounded(x-140,469,amount*(.06+.94*u),12,6,side<0?ice:iris);
      }
      tag('خلية جسدية قبل التضاعف',266,47,ice);tag('مشيج',734,47,iris);
      text('كمية المادة الوراثية',266,520,27,ice);text('نصف الكمية',734,520,27,iris);return;
    }
    if(kind===1){
      const phosphorus=[178-72*(1-u),168-56*(1-u)],baseX=700+106*(1-u);
      const sugar=[[576,248],[524,358],[390,328],[382,211],[485,168]];
      curve(sugar,ice,8,'#194772');
      line(382,211,315,168,ice,10);line(315,168,phosphorus[0]+52,phosphorus[1],gold,7);
      line(576,248,baseX-53,248,leaf,9);
      ball(...phosphorus,44,gold);text('P',...phosphorus,31,deep);
      sugar.forEach(([x,y],k)=>{ball(x,y,27,k===4?coral:ice);text(k===4?'O':(k+1)+'′',x,y,24,deep)});
      ball(315,168,26,ice);text('5′',315,168,24,deep);
      ring(baseX,248,62,6,leaf);ring(baseX+88,248,53,5,leaf,PI/2);
      call('فوسفات',149,45,...phosphorus,gold);call('قاعدة نيتروجينية',818,89,baseX,210,leaf);
      call('سكر ديوكسي ريبوز',438,488,456,367,ice);return;
    }
    if(kind===2){
      const r=62;for(let k=0;k<4;k++){
        const x=k%2===0?268:744,y=k<2?181:388,c=bases['ATGC'[k]];
        ring(x-32,y,r,6,c);if(k%2===0)ring(x+58,y,53,5,c,PI/2);
        text('ATGC'[k],x-32,y,36,c);
        fade(.26+.74*step(k*.13,k*.13+.55),()=>lens(x-32+(k%2?0:43),y,k%2?79:120,c));
      }
      tag('بيورينات  •  حلقتان',267,46,mint);tag('بيريميدينات  •  حلقة',725,46,gold);return;
    }
    if(kind===8){
      helix(73,284,854,124,2.3,tick*.9);
      call('سكر وفوسفات',245,62,195,284+124*sin((195-73)/854*tau*2.3+tick*.9),ice);
      call('قواعد للداخل',755,504,720,277,gold);return;
    }
    const single=kind===3||kind===4,ends=kind===7,n=ends?8:single?6:5;
    const X=j=>mix(143,857,j/(n-1));
    if(single){
      for(let j=0;j<n;j++){
        const x=X(j),q=kind===3?step(.06+j*.12,.26+j*.12):1,y=254-112*(1-q);
        const b='AGTC'[j%4];
        if(j>0)fade(q,()=>tube([[X(j-1)+24,254],[x-76,254],[x-32,y]],ice,10));
        if(j>0)ball(x-76,y,17,gold);
        line(x,y+23,x,y+82,mint,6);unit(x,y+109,b,28);
        ring(x,y,33,5,ice,-PI*.5);text('S',x,y,24,ice);
      }
      text('5′',85,252,31,white);text('3′',915,252,31,white);
      if(kind===3){
        const by=j=>254-112*(1-step(.06+j*.12,.26+j*.12));
        call('فوسفات',327,48,X(2)-76,by(2)-18,gold);call('سكر',638,49,X(3),by(3)-32,ice);
      }
      else{
        const x=143+714*u;
        arrow(132,129,863,129,mint);
        lens(x,254,51,gold);
        for(let j=1;j<n;j++){
          const a=X(j)-76;
          const q=clamp(1-abs(a-x)/102);
          fade(q,()=>{halo(a,254,79,gold,'bd');ball(a,254,20+8*q,gold)});
        }
      }
      tag('العمود الفقري للشريط',500,489,ice);return;
    }
    for(let sign of [-1,1]){
      const y=278+sign*(ends?92:124+49*(1-u));
      tube([[123,y],[877,y]],sign===-1?blue:ice,14);
      for(let j=0;j<n;j++){
        const x=X(j),letter=ends?'ATCG'[j%4]:kind===5?'AT'[j%2]:'GC'[j%2];
        ball(x,y,15,sign===-1?blue:ice);
        line(x,y,x,y-44*sign,'#cfe5fa',5);
        unit(x,y-56*sign,sign<0?letter:pairs[letter],25);
        if(sign>0)hydrogen(x,556-y+83,y-83,letter==='A'||letter==='T'?2:3,ends?1:step(.12+j*.09,.5+j*.09));
      }
      text(sign<0?'5′':'3′',71,y,32,white);text(sign<0?'3′':'5′',929,y,32,white);
    }
    if(ends){
      arrow(125,90,875,90,ice);arrow(875,470,125,470,mint);
      for(const sign of [-1,1]){
        const x=500-sign*357*(2*u-1),y=278+sign*92;
        lens(x,y,43,sign<0?ice:mint);
        tube([[x+sign*72,y],[x,y]],gold,13);
        ball(x,y,18,gold);
      }
    }
    else{tag(kind===5?'رابطتان هيدروجينيتان':'ثلاث روابط هيدروجينية',500,41,gold);lens(500,278,50*(1-u)+74,gold)}
  }
  function ring(x,y,r,n,c,a=0){
    const pts=points(n+1,q=>[x+r*cos(a+q*tau),y+r*sin(a+q*tau)]);
    curve(pts,c,6,c+'2a');for(const [X,Y] of pts.slice(0,n))ball(X,Y,max(5,r*.16),c);
  }

  // Historical evidence, represented only by comparative illustrations.
  function evidence(){
    const k=st.cinemaMode;
    if(k==='capsule'||k==='trait'){
      for(const side of [-1,1]){
        const cx=500+side*237,cy=268+8*wave(side);
        const coat=k==='capsule'?side<0:side>0;
        if(side===(i===0||i===2?-1:1))halo(cx,cy,258,i%2===0?ice:gold,'55');
        if(coat){
          const radius=139+29*(i===1?1-u:u);
          halo(cx,cy,220,iris);
          for(let n=0;n<60;n++){
            const a=tau*n/60,len=radius+wave(7*a)*5;
            line(cx+116*cos(a),cy+116*sin(a),cx+len*cos(a),cy+len*sin(a),iris+'65',7);
            ball(cx+len*cos(a),cy+len*sin(a),5,iris);
          }
          dot(cx,cy,radius,iris+'23',iris,3);
        }
        cell(cx,cy,122,119,mint,side);
        curve(points(124,f=>[cx+64*cos(tau*3*f+tick*.17)+19*sin(f*61),cy+47*sin(f*5*tau)+21*cos(f*34+tick)]),gold,6);
        for(let j=0;j<14;j++){
          const angle=j*2.4;ball(cx+89*cos(angle),cy+89*sin(angle),5,leaf);
        }
        tag(coat?'سلالة ذات محفظة':'سلالة بلا محفظة',cx,489,coat?iris:mint);
        text(coat?'S':'R',cx,48,35,coat?iris:mint);
      }
      if(k==='trait'){
        arrow(414,298,574,298,gold);
        tag(i===2?'ظهور الصفة':'تحوّل بكتيري',500,111,gold);
      }else if(i===1)call('غياب المحفظة',593,77,665,cySafe()+24,mint);
      else call('المحفظة',500,95,256+115,cySafe(),iris);
      return;
    }
    if(k==='evidence'){
      helix(85,167,830,71,2.65,tick*.9);
      tag('المادة الوراثية',500,38,ice);
      const chain=points(36,(f,j)=>[118+757*f,392+45*sin(f*7*PI+tick*.44)+13*sin(23*j)]);
      curve(chain,iris,9);chain.forEach(([x,y],n)=>ball(x,y,13+4*wave(n),accents[n%6]));
      tag('سلسلة بروتينية',500,512,iris);
      lens(190+616*u,i===4?165:389,87,i===4?gold:iris);return;
    }
    const marker=st.marker==='P',cx=460;
    // Protein coat remains outside the membrane. A moving tracer makes
    // the two alternative labels distinguishable without depicting a protocol.
    cell(486,431,345,104,mint);
    place(cx,136,0,1,()=>{
      const shell=marker?ice:gold;
      for(const sign of [-1,1]){
        curve([[sign*19,142],[sign*83,90],[sign*123,202]],shell,6);
        curve([[sign*14,142],[sign*43,153],[sign*52,191]],shell,5);
      }
      rounded(-17,62,34,87,8,'#173c52',shell,3);
      for(let n=0;n<9;n++)line(-17,70+n*9,17,70+n*9,shell,4);
      const hex=points(7,q=>[80*cos(q*tau+PI/6),94*sin(q*tau+PI/6)]);
      curve(hex,shell,5,radial(-27,-25,130,shell+'9c',deep,shell+'68'));
      for(const pt of hex)line(...pt,0,5,shell+'82',2);
      for(const pt of hex.slice(0,6))ball(...pt,6,shell);
      const dna=points(85,(q,n)=>{
        const a=q*tau*5,dt=ease(t,.08+(1-q)*.6,.4+(1-q)*.58);
        return [mix(39*cos(a),55*cos(a),dt)*abs(dt*2-1),mix(48*sin(a*1.4),293+38*sin(a),dt)];
      });
      curve(dna,marker?gold:ice,5);
      if(marker){const [x,y]=dna[72];halo(x,y,41,gold);ball(x,y,8,gold)}
      else for(let n=0;n<6;n++){const [x,y]=hex[n];halo(x,y,36,gold);ball(x,y,8,gold)}
    });
    call('الغلاف البروتيني',192,86,389,92,marker?ice:gold);
    call('المادة الوراثية',778,207,469,132+290*u,marker?gold:ice);
    text('الخلية البكتيرية',508,502,26,white);
    tag(marker?'وسم الفوسفور':'وسم الكبريت',784,58,gold);
    function cySafe(){return 268+8*wave(-1)-121}
  }
  function copying(){
    if(i===6){
      const r=146,x=239,y=263;
      dot(x,y,r,null,ice,7);
      g.beginPath();g.arc(x,y,r,-PI/2-u*3,-PI/2+u*3);
      g.strokeStyle=gold;g.lineWidth=10;g.stroke();
      for(const dir of [-1,1])ball(x+dir*r*sin(3*u),y-r*cos(3*u),13,gold);
      ball(x,y-r,13,white);
      tag('موضع بدء واحد',239,482,gold);
      line(453,263,955,263,ice,8);
      for(let k=0;k<3;k++){
        const X=538+k*165;
        for(const sign of [-1,1]){
          curve(points(45,q=>[X+(q-.5)*158*u,263+sign*66*sin(q*PI)*u]),gold,7);
          ball(X+sign*79*u,263,10,gold);
        }
        ball(X,263,10,white);
      }
      tag('مواضع بدء متعددة',707,482,gold);
      tag('جزيء دائري',239,49,ice);tag('جزيء خطّي',707,49,ice);return;
    }
    if(i===5){
      for(const sign of [-1,1]){
        const y=276+sign*(76+58*u);
        helix(100,y,800,59,2.1,tick*.78,sign<0?[blue,gold]:[gold,blue]);
      }
      tag('شريط أصلي',277,527,ice);tag('شريط جديد',723,527,gold);return;
    }
    const xFork=i===0?mix(143,482,u):i===1?482:i===2?mix(482,673,u):i===3?mix(673,893,u):1084;
    const old=(x,sign)=>278+sign*(29+113*ease(xFork-x,0,159));
    const newY=(x,sign)=>old(x,sign)-sign*52;
    for(const sign of [-1,1]){
      tube(points(104,q=>[95+810*q,old(95+810*q,sign)]),blue,13);
      for(let n=0;n<=27;n++){
        const x=95+n*30,y=old(x,sign);
        ball(x,y,10,ice);
        line(x,y-sign*6,x,y-sign*23,sign<0?mint:coral,8);
      }
      text(sign<0?'3′':'5′',52,old(95,sign),30,ice);text(sign<0?'5′':'3′',947,old(905,sign),30,ice);
    }
    if(i<4){
      domain(xFork,278,44,iris);
      if(i===0)call('إنزيم اللولب',666,67,xFork,243,iris);
    }
    function strand(start,end,sign,c=gold){
      if(end<=start)return;
      tube(points(32,f=>{const x=mix(start,end,f);return [x,newY(x,sign)]}),c,10);
      for(let x=95;x<=end;x+=30)if(x>=start){
        const y=newY(x,sign);
        line(x,y+sign*6,x,y+sign*23,sign<0?coral:mint,8);ball(x,y,9,c);
      }
    }
    if(i>0){
      const start=95,lead=i===1?start+102*u:i===2?197+362*u:min(905,xFork-114);
      strand(start,min(lead,197),-1,i===4?mixColor():leaf);
      strand(197,lead,-1);
      if(i===1){
        domain(lead,193,36,leaf);call('بادئ قصير',214,325,lead,205,leaf);
      }
      if(i===2||i===3){
        domain(lead,191,34,gold,3);
        text('5′',87,226,26,gold);text('3′',lead,244,26,gold);
        arrow(148,83,lead+25,83,gold);
      }
    }
    if(i>=3){
      const centers=i===3?[256,457,664]:[256,457,664,905];
      centers.forEach((end,j)=>{
        const q=i===4?1:step(.03+j*.24,.42+j*.25);
        if(!q)return;
        const final=j===0?95:centers[j-1]+(i===4?15*(1-step(.27,.63)):15);
        const actual=mix(end,final,q);
        strand(actual,end,1);
        if(i!==4||t<.37)strand(max(actual,end-32),end,1,leaf);
        if(i===3)arrow(end,467,final,467,gold,1-q);
      });
      if(i===3)tag('قطع أوكازاكي',386,522,gold);
      else{
        const r=step(.08,.91);
        domain(148+641*r,369,38,mint);
        tag('اتصال الأجزاء',505,516,mint);
      }
    }
    if(i===0)tag('انفصال الشريطين',500,510,ice);
    if(i===1)tag('بداية الشريط الجديد',500,514,leaf);
    if(i===2)tag('استطالة عند الطرف 3′',500,517,gold);
    function mixColor(){return t<.4?leaf:gold}
  }
  function restore(){
    const off=st.show===false,index=st.index||3,x=145+101*index;
    const split=i===0?step(.31,.82):i===1 ? .63+.37*step(.1,.71):i===2?1-step(.2,.77):i===3?0:i===4?1:1-step(.34,.84);
    const marked=i<2?coral:mint;
    for(let row=0;row<2;row++){
      const y=row?363:184,sign=row?-1:1;
      if(row&&off)continue;
      for(let n=0;n<8;n++){
        const X=145+101*n;
        const base=n===index?'C':'GTAC'[n%4];
        if(n&&(!row&&(n===index||n===index+1))){
          fade((1-split)*(i===3?step(.19,.77):1),()=>line(X-101,y,X,y,ice,12));
        }else if(n)line(X-101,y,X,y,row?blue:ice,12);
        const hit=n===index&&!row;
        const yy=y-(hit?117*split:0),xx=X+(hit?53*split:0);
        fade(hit&&i===4?0:1,()=>{
          line(xx,yy,xx,yy+sign*42,ice,6);ball(xx,yy,11,ice);
          unit(xx,yy+sign*49,row?pairs[base]:hit&&i<2?'×':base,27,hit?marked:bases[row?pairs[base]:base]);
        });
        if(!row&&!off)hydrogen(X,264,285,base==='C'||base==='G'?3:2,hit?(i<2?0:1-split):1);
      }
    }
    if(i<=1)domain(mix(109,x-36,step(.03,.52)),157-45*step(.62,.88),39,iris);
    else if(i===3)domain(mix(x-160,x+130,u),159,34,gold);
    else if(off){
      const letters='AGTC';
      for(let n=0;n<4;n++){
        const X=x-133+89*n,Y=74+32*ease(u,.11*n,.48+.11*n);
        unit(X,Y,letters[n],25);
      }
      lens(x,225+21*wave(),49+11*u,coral);
    }else lens(x,235+wave()*6,51,marked);
    call(off?'غياب القالب المقابل':'الشريط المرجعي',510,481,x,off?320:359,off?coral:ice);
    tag(i<2?'موضع تالف':off?'أيّ قاعدة؟':i===3?'اتصال العمود':'تكامل القواعد',i<2?749:off?188:286,60,i<2||off?coral:mint);
  }

  // Chromatin: a projection of one continuous thread, laid around clusters.
  function spool(x,y,size,amount,phase=0){
    place(x,y,0,size,()=>{
      function turn(a){return [cos(a*tau*1.71+phase)*63,67*(a-.5)+sin(a*tau*1.71+phase)*21]}
      const k=clamp(amount),strand=points(90,a=>turn(a*k));
      if(k>0)tube(strand,ice,9);
      for(let n=0;n<8;n++){
        const a=n*2.397+phase;
        ball(cos(a)*31,sin(a)*24,24,n%2?iris:coral);
      }
      for(let n=1;n<strand.length;n++)if(sin(n*k/89*tau*1.71+phase)>0)line(...strand[n-1],...strand[n],ice,9);
      for(let n=0;n<strand.length;n+=6)if(sin(n*k/89*tau*1.71+phase)>0)ball(...strand[n],6,blue);
    });
  }
  function packaging(){
    if(i<=1){
      const C=i?iris:mint;
      cell(492,279,369,197,C);
      if(i===0){
        const path=(x,y,w,h,n)=>points(128,(a)=>{
          const z=a*tau+tick*.39;
          return [x+w*cos(z)*(1+.2*sin(n*z+tick)),y+h*sin(z)*(1+.17*cos(4*z+tick))];
        });
        tube(path(425,275,166,104,5),ice,10);
        for(let k=0;k<3;k++){
          const x=683+57*sin(k*2.5+tick*.28),y=177+91*k+9*wave(k);
          tube(path(x,y,37,25,2),gold,7);
          if(k===0)call('بلازميد',822,73,x,y-25,gold);
        }
        call('الجزيء الدائري الرئيسي',294,509,389,382,ice);
      }else{
        cell(465,276,194,165,blue);
        for(let n=0;n<3;n++){
          const y=195+n*80,pts=points(72,(a)=>[330+253*a+18*cos(a*tau*2+tick+n),y+23*sin(a*tau*2.2+n+tick)+9*wave(n)]);
          tube(pts,accents[n],8);for(let j=1;j<72;j+=7)ball(...pts[j],7,accents[n]);
        }
        for(const a of [0,1,2]){
          const x=a?739:238,y=212+(a===2?110:0)+wave(a)*17;
          place(x,y,a*2-.4,1,()=>{oval(0,0,41,24,'#f99c6861',gold,3);curve(points(32,q=>[-34+68*q,13*sin(q*22)]),gold,3)});
        }
        call('غلاف النواة',758,79,606,164,ice);call('جزيئات خطية',357,514,464,352,mint);
      }return;
    }
    if(i===2){
      helix(93,273,814,102,2,tick*.52);
      for(let k=0;k<9;k++){
        const x=93+k*101.75,y=273+102*sin(k*PI/2+tick*.52);
        ball(x,y,17,ice);text('−',x,y,26,deep);
      }
      tag('فوسفات سالبة الشحنة',465,61,ice);return;
    }
    if(i===3||i===4||i===7){
      const roll=i===3?0:i===4?u:1-u;
      const x0=i===3?170:133+167*roll,interval=i===3?330:146-65*roll;
      const centers=points(i===3?3:6,(q,n)=>[x0+n*interval,263+sin(q*PI*3+.6+tick*.24)*(81*roll+8)]);
      tube(points(80,q=>[mix(x0-74,1000-x0+74,q),263+sin(q*PI*3+.6+tick*.24)*(81*roll+8)]),ice,9);
      centers.forEach(([x,y],n)=>{
        const amount=i===3?step(n*.14,.62+n*.14):1;
        const lift=(1-amount)*107*(n%2===0?1:-1);
        spool(x,y+lift,i===3?1.33:1-roll*.27,amount,n+tick*.24);
        if(i===3){
          text('+',x,y+lift,34,white);
          text('−',x-95,y,34,ice);
        }
      });
      if(i===3){tag('الهستونات الموجبة',495,66,coral);tag('تجاذب الشحنات',500,493,ice)}
      else{
        call('نيوكليوسوم',293,65,...centers[1],iris);
        tag(i===7?'يمتدّ الخيط عند فكّ التكثف':'تقترب الوحدات الملتفّة',500,507,ice);
      }
      return;
    }
    if(i===6){
      chromosome(218,263,148,ice,-.16,false);
      arrow(350,271,539,271,gold);
      const open=step(.13,.8);
      for(const sign of [-1,1]){
        const pts=points(57,q=>[703+sign*(q-.43)*177*open+2*sin(q*33),101+320*q]);
        fade(sign<0?1:u,()=>{
          tube(pts,sign<0?ice:iris,46);
          for(let n=0;n<57;n+=2)oval(...pts[n],20,5,n%4?'#ffffff50':'#17274355',null,0,.1);
        });
      }
      ball(703,239,19,gold);
      tag('قبل التضاعف',216,58,ice);tag('بعد التضاعف',704,58,iris);
      tag('جزيء واحد',216,489,ice);tag('جزيء لكل كروماتيد',704,489,iris);
      return;
    }
    if(i===5){
      const r=step(.1,.95),pts=points(260,q=>[500+sin(18*tau*q+tick)*(140-64*r)*(1-.63*Math.exp(-((q-.42)**2)*77)),mix(115,441,q)+cos(18*tau*q+tick)*24]);
      tube(pts,ice,18+r*13);
      for(let k=0;k<pts.length;k+=3)ball(...pts[k],11+6*r,k%2?blue:ice);
      tag('تكثّف ألياف الكروماتين',500,48,ice);
      call('كروماتيد',762,489,...pts[237],gold);return;
    }
    // A locally relaxed domain between two compact segments.
    const spread=85+u*163;
    for(const sign of [-1,1]){
      for(let k=0;k<5;k++)spool(500+sign*(spread+41*k),272+47*sin(k*2+tick*.64),.74,1,k);
    }
    helix(500-spread,272,2*spread,37+48*u,1.25,tick*.7);
    domain(500+113*(1-u),143-47*(1-u),42,gold);
    call('إتاحة جزء من القالب',500,476,501,334,ice);
  }
  function peptide(pts,r=17,offset=0){
    tube(pts,ice,r*.54);
    for(const [n,point] of pts.entries())ball(...point,r,accents[(offset+n)%6]);
  }
  function folded(x,y,r,c=mint,n=26){
    const path=points(n,(q,k)=>[x+r*(.62*cos(7*PI*q+tick*.6)+.25*sin(q*24)),y+r*(.52*sin(q*21+tick*.2)+.4*cos(q*9))]);
    halo(x,y,r*1.4,c);tube(path,c,r*.19);
    path.forEach((a,k)=>ball(...a,r*.135,k%2?c:ice));
  }
  function genes(){
    if(i>=6){
      const p=i===6?step(.02,.92):1;
      for(const n of [0,1]){
        const y=163+242*n,x=168;
        cell(x,y,97,86,n?ice:mint);
        if(!n)thread(x-63,y,126,26,mint,tick,1);
        else for(let j=0;j<4;j++)thread(x-58,y+(j-1.5)*33,116,13,ice,tick+j,3,16);
        for(let k=0;k<(n?30:1);k++){
          const xx=320+(k%15)*39,yy=y-24*(n?1:0)+floor(k/15)*46;
          fade(.12+.88*ease(p,.022*k,.022*k+.24),()=>rounded(xx,yy-16,28,34,7,linear(xx,yy-16,xx+28,yy+16,white,n?ice:mint,blue)));
        }
        tag(n?'السلمندر':'الإنسان',163,y+122,n?ice:mint);
        text(n?'نحو ٣٠ ضعفًا':'وحدة للمقارنة',600,y+81,28,n?ice:mint);
      }
      if(i===7){
        const x=mix(382,873,u);
        lens(x,408,73,gold);
        arrow(389,166,812,166,ice);
        text('؟',860,163,61,gold);
      }
      tag(i===6?'كمية المادة الوراثية':'كمية المادة لا تقيس تعقيد الكائن',521,52,gold);return;
    }
    const repeated=i===2||i===3,promoter=i===5;
    helix(84,163,832,59,3.1,.58*tick);
    const locs=repeated?[201,400,600,799]:[493];
    for(const [n,x] of locs.entries()){
      const q=ease(t,n*.13,.52+n*.13),c=accents[n];
      rounded(x-(repeated?76:175),76,repeated?152:350,174,19,c+'13',c,2);
      if(i===4){
        for(const sign of [-1,1])lens(500+sign*(358+34*wave()),163,65,gold);
        tag('مناطق بنائية',500,360,gold);
        tag('تختلف وظائف الأجزاء غير المشفّرة',500,471,white);return;
      }
      if(promoter){
        rounded(205,80,115,165,13,gold+'42',gold,3);
        domain(170+239*q,131,51,iris);
        call('المحفّز',168,354,261,196,gold);
      }
      arrow(x,261,x,319,c,q);
      if(repeated){
        const y=397+13*wave(n);
        fade(q,()=>thread(x-79,y,158,41,leaf,tick+n,2,23));
        if(i===3)fade(step(.33+n*.09,.64+n*.09),()=>domain(x,y,61,iris,n+1));
      }else if(i===0){
        thread(140,409,276,28,mint,tick,1.6);
        arrow(458,407,610,407,gold);
        folded(742,411,105,iris);
        text('mRNA',269,499,28,mint);text('بروتين',742,537,28,iris);
      }else if(i===1){
        carrier(369,428,.74,gold,'',1);
        domain(649,400,85,iris);
        text('tRNA',369,518,28,gold);text('rRNA',649,518,28,iris);
      }else{
        thread(377,406,36+426*q,40,mint,tick,1+q);
        tag('بداية الرسالة',610,514,mint);
      }
    }
    if(repeated)tag(i===2?'تكرار الجينات':'زيادة الناتج',500,520,gold);
  }


  function twig(x,y,sc,tint,phase){
    place(x,y,0,sc,()=>{
      const stem=a=>[sin(a*4+phase)*25,-a*317];
      tube(points(46,stem),mint,9);
      for(let n=1;n<=6;n++){
        const q=n/7,sign=n%2?-1:1;
        place(...stem(q),-.38*sign+.09*wave(n),sign,()=>{
          const h=35+13*sin(q*PI),w=124;
          const edge=points(62,f=>[w*abs(sin(f*PI)),h*sin(f*tau)*.74-13*sin(f*PI)]);
          curve(edge,tint,2,linear(0,-h,8,h,tint,'#1a715c',deep));
          curve(points(21,f=>[w*f,-13*f]),tint,2.5);
          for(let b=1;b<7;b++)for(const j of [-1,1]){
            const k=b/8;line(w*k,-13*k,w*(k+.1),-13*k+17*sin(k*PI)*j,tint+'b5',1.5);
          }
        },1);
      }
    });
  }
  function alterations(){
    if(i<3){
      const seq='GCTAGTCA',q=step(.02,.71),z=i===2?step(.03,.91):step(.27,.88);
      for(const row of [0,1]){
        const X=146,Y=155+233*row;
        const delta=row*(i===1?-1:i===2?1:0)*z*87;
        tube([[X,Y],[X+609+delta,Y]],ice,10);
        for(let n=0;n<seq.length;n++){
          const x=X+87*n+(row&&n>3?delta:0);
          if(row&&n===3&&i!==2){
            fade(1-q,()=>unit(x+q*36,Y+q*96,seq[n],31));
            if(i===0)fade(z,()=>unit(x,Y-98*(1-z),'C',31));
          }else unit(x,Y,seq[n],31);
        }
        if(row&&i===2)fade(.46+.54*z,()=>unit(X+4*87,Y-132*(1-z),'T',31));
        text(row?'بعد':'قبل',65,Y,26,white);
      }
      const x=146+87*(i===2?4:3);
      rounded(x-41,95,82,353,11,gold+'17',gold,3);
      tag(['طول ثابت','وحدة أقل','وحدة أكثر'][i],505,517,gold);return;
    }
    if(i===3||i===4){
      const group=i===4;
      for(const side of [-1,1]){
        const x=500+side*241,c=side<0?ice:mint;
        cell(x,267,194,165,c);
        const count=group?(side<0?4:8):(side<0?3:1);
        for(let n=0;n<count;n++){
          const dx=group?((n%4)-1.5)*74:(n-(count-1)/2)*86;
          const dy=group&&count===8?-65+130*floor(n/4):0;
          const extra=group?n>=4:n===2;
          fade(extra ? .08+.92*u : 1,()=>chromosome(x+dx,267+dy+(extra?(1-u)*62:0),group?39:extra?57:81,group?accents[n%2]:extra?gold:ice,.11*wave(n)));
          if(!group)text(extra?'Y':'X',x+dx+6,383,26,extra?gold:ice);
        }
        tag(group?(side<0?'٢ن':'٤ن'):(side<0?'44 + XXY = 47':'44 + X0 = 45'),x,481,c);
      }
      tag(group?'مجموعة صبغية كاملة':'الصبغيات الجنسية في المثال',500,47,gold);return;
    }
    if(i<=8){
      const trans=i===8,drop=i===6,copy=i===7;
      const unitBlock=(x,y,n,letter,dim=false)=>{
        const c=n%2?iris:ice;
        rounded(x-43,y-32,85,64,13,linear(x,y-32,x,y+32,white,c,dim?'#537381':blue),deep,2);
        for(let k=0;k<6;k++)line(x-38+k*14,y-30,x-41+k*14,y+29,'#031c4340',3);
        text(letter,x,y,33,deep);
      };
      const from=copy?164:323,d=89;
      for(let n=0;n<5;n++)unitBlock(from+n*d,126,0,'ABCDE'[n]);
      if(trans){
        for(let n=0;n<5;n++)unitBlock(from+n*d,436,1,'FGHIJ'[n]);
        for(let n=3;n<=4;n++)for(let row=0;row<2;row++){
          rounded(from+n*d-43,row?404:94,85,64,12,deep);
          const x=from+n*d+sin(u*PI)*(row?-114:114),y=mix(row?436:126,row?126:436,u);
          unitBlock(x,y,row,(row?'FGHIJ':'ABCDE')[n]);
        }
        tag('تبادل مقطعين',499,521,gold);return;
      }
      for(let n of [0,4])unitBlock(from+n*d+(n===4?(drop?-3:copy?3:0)*u*d:0),394,0,'ABCDE'[n]);
      if(copy)for(let n=1;n<=3;n++)unitBlock(from+n*d,394,0,'ABCDE'[n]);
      const cx=from+2*d+(copy?3*d*u:0),
        y=394-(drop?153*u:102*sin(u*PI)),theta=!copy&&!drop?u*PI:0;
      fade(drop?1-u:1,()=>{
        for(let n=1;n<=3;n++){
          const x=cx+cos(theta)*(n-2)*d,Y=y+sin(theta)*(n-2)*d;
          unitBlock(x,Y,1,'ABCDE'[n]);
        }
      });
      tag(drop?'فقد المقطع':copy?'تكرار المقطع':'دوران ١٨٠°',500,517,gold);return;
    }
    if(i===11){
      twig(228,463,1.08,mint,1);twig(732,463,.42+.66*u,gold,2);
      arrow(385,270,565,270,gold);
      tag('الغصن الحامل للصفة',228,513,mint);tag('نمو خضري',726,513,gold);return;
    }
    if(i===9||i===10){
      const gonad=i===9;
      if(gonad){
        const x=308+u*180;
        cell(x,272,119,119,mint);
        chromosome(x,272,57,gold,0,false);
        fade(1-step(.55,.88),()=>cell(709-u*175,272,94,94,iris));
        chromosome(709-u*175,273,57,iris,.25,false);
        tag('مشيجان',482,59,mint);fade(step(.49,.75),()=>tag('انتقال التغيّر إلى اللاقحة',501,481,gold));
      }else{
        cell(192,277,115,115,ice);
        chromosome(192,277,51,gold,0,false);
        for(const sign of [-1,1]){
          arrow(305,275,529,281+sign*113,gold);
          cell(662+45*u,277+sign*131*u,96,96,ice);
          chromosome(662+45*u,277+sign*131*u,49,gold,.08*wave(sign),false);
        }
        tag('خلية جسمية',192,491,ice);tag('نسل الخلية',710,508,gold);
      }
      return;
    }
    if(i===12){
      helix(93,276,814,107,2.1,tick*.61);
      lens(173+654*u,275,86,coral);
      tag('يختلف الأثر باختلاف الموضع',500,498,gold);return;
    }
    // Ancon example. Limb length is shown comparatively, not to scale.
    for(const side of [-1,1]){
      const x=500+side*236,len=side<0?133:74,y=402-len;
      place(x,y,0,.94,()=>{
        for(let a of [-99,-63,48,86]){
          tube([[a,-14],[a+7*wave(a),len*.48],[a,len-2]],'#d4b9a6',20);
          oval(a+5,len,16,8,deep,ice,1);
        }
        oval(-143,-58,29,19,white);
        for(let k=0;k<85;k++){
          const a=k*2.48,b=sqrt(k/85);
          ball(108*cos(a)*b,-40+sin(a)*b*61+wave(k)*2,28,white);
        }
        oval(129,-64,41,52,'#876653',white,3,-.37+.07*wave());
        oval(94,-94,29,11,'#ab8970',white,1,.2*wave());
        ball(143,-76,6,deep);oval(157,-42,6,4,deep);
      });
      tag(side<0?'للمقارنة':'أنكون قصير الأرجل',x,479,side<0?ice:gold);
    }
  }
  function protein(){
    if(i===0){
      for(let layer=0;layer<3;layer++){
        const y=154+layer*130;
        for(let strand=0;strand<3;strand++){
          const a=tick+strand*tau/3+layer;
          const pts=points(60,q=>[97+806*q,y+33*sin(a+q*tau*(3+layer*.6))]);
          tube(pts,accents[layer+strand],13);
          for(let k=0;k<pts.length;k+=2)ball(...pts[k],11,accents[layer+strand]);
        }
      }
      tag('بروتينات تركيبية',498,51,ice);return;
    }
    if(i===1){
      domain(272,285,135,mint);folded(278,287,99,ice);
      for(let s of [-1,1]){
        const top=[692+s*107,166+10*wave(s)];
        tube([[692+s*14,409],[692+s*15,264],top],iris,30);
        tube([[692+s*54,265],[top[0]+s*30,top[1]+21]],ice,17);
        ball(top[0],top[1],21,gold);
      }
      domain(588-53*(1-u),163-69*(1-u),26,gold);
      tag('إنزيم',273,479,mint);tag('جسم مضاد',691,479,iris);return;
    }
    if(i===2||i===3){
      const arr=[['C',500,273,54,ice],['H',500,92,35,white],['NH₂',281,273,75,mint],['COOH',719,273,83,coral],[i===2?'H':'CH₃',500,438,49,gold]];
      for(let n=1;n<5;n++){
        const [v,x,y,r,c]=arr[n];
        const f=.62+.38*step(n*.07,.52+n*.07);
        line(500,273,mix(500,x,f),mix(273,y,f),c,12);
      }
      for(const [n,[v,x,y,r,c]] of arr.entries()){
        const f=.62+.38*step(n*.07,.52+n*.07);
        const X=mix(500,x,f),Y=mix(273,y,f);
        ball(X,Y,r*f,c);text(v,X,Y,34*f,deep);
      }
      if(i===3)fade(1-step(.08,.74),()=>{ball(500-166*(1-u),445,27,white);text('H',500-166*(1-u),445,24,deep)});
      lens(500,mix(273,438,.62+.38*step(.28,.8)),44+32*u,gold);call('المجموعة الجانبية',792,471,558,mix(273,438,.62+.38*step(.28,.8)),gold);
      tag('مجموعة أمين',218,123,mint);tag('مجموعة كربوكسيل',814,123,coral);return;
    }
    if(i===4){
      const r=step(.24,.78),x=mix(371,443,r),X=1000-x;
      const atom=(xx,y,v,c)=>{ball(xx,y,37,c);text(v,xx,y,26,deep)};
      for(let a of [-1,1]){
        const xx=a<0?x:X;
        tube([[xx,276],[xx+112*a,276],[xx+223*a,276]],ice,9);
        line(xx+112*a,276,xx+112*a,397,gold,8);
        atom(xx+112*a,397,'R',gold);atom(xx+112*a,276,'CH',ice);
        atom(xx+223*a,276,a<0?'NH₂':'COOH',a<0?mint:coral);
      }
      const y=mix(242,108,step(.07,.53));
      fade(1-step(.3,.61),()=>{atom(452,y,'OH',coral);atom(548,y,'H',white)});
      fade(step(.36,.63),()=>{atom(500,96,'H₂O',ice);tube([[x,276],[X,276]],gold,12)});
      atom(x,276,'CO',coral);atom(X,276,'NH',mint);
      fade(step(.49,.82),()=>call('رابطة ببتيدية',500,484,500,277,gold));return;
    }
    const pts=points(8,(q,n)=>{
      const a=tau*q*.91+.27*tick;
      const r=i===6?step(.04,.89):0;
      return [mix(125+750*q,512+203*cos(a),r),mix(270+42*sin(11*q+tick),276+156*sin(a),r)];
    });
    if(i===5)for(let n=0;n<8;n++)pts[n][1]-=113*(1-step(.09*n,.27+.09*n));
    if(i===6)fade(step(.62,.91),()=>{
      for(const [j,k] of [[0,4],[1,6],[2,5]]){
        for(let n=0;n<16;n++)dot(mix(pts[j][0],pts[k][0],n/15),mix(pts[j][1],pts[k][1],n/15),2.8,gold);
      }
    });
    peptide(pts,37);pts.forEach(([x,y],n)=>text(ar(n+1),x,y,30,deep));
    tag(i===5?'ثماني وحدات':'يظل ترتيب الوحدات ثابتًا',500,503,gold);
  }


  // Schematics of RNA. A cloverleaf in projection; the anticodon is at
  // the bottom and the acceptor end is above, never reversed on a seek.
  function carrier(x,y,z,c,triple='',cargo=0){
    place(x,y,0,z,()=>{
      const path=new Path2D('M -12 -98 L -12 -38 C -31 -17 -63 -65 -83 -40 C -116 -1 -84 26 -59 12 L -18 4 L -18 39 C -61 91 60 92 18 39 L 18 4 L 56 12 C 102 32 110 -54 67 -47 L 37 -29 Q 12 -15 12 -40 L 12 -108 Q 12 -121 25 -121');
      fill(path,null,deep,17);fill(path,null,c,12);fill(path,null,white+'80',4);
      for(let k=0;k<5;k++)line(-11,-42-k*12,11,-42-k*12,c,3);
      for(let k=0;k<3;k++)line(-14,10+k*10,14,10+k*10,c,3);
      for(let k=0;k<4;k++)for(const sign of [-1,1])line(sign*(25+9*k),-16-k,sign*(25+9*k),3+k,c,3);
      if(cargo)fade(cargo,()=>ball(26,-142,23,c));
      if(triple)for(let j=0;j<3;j++)unit((j-1)*35,73,triple[j],17);
    });
  }
  function riboPart(x,y,size,big,c=big?iris:mint){
    place(x,y,0,size,()=>{
      const outline=new Path2D(big?
        'M-174 44 Q-217 -18 -141 -47 C-119 -121 -52 -135 -15 -91 C41 -155 123 -119 122 -81 Q208 -55 164 14 C120 77 105 -7 55 17 Q-9 63 -82 22 Q-101 23 -174 44Z':
        'M-171 -20 C-154 -95 -81 -64 -54 -58 Q-10 -44 40 -57 Q180 -98 176 -5 C182 68 106 41 72 69 Q41 105 0 74 Q-38 46 -83 77 C-130 90 -180 53 -171 -20Z');
      fill(outline,radial(-15,-82,246,c+'e4',c+'a8','#251844e8'),c,4);
      g.save();g.clip(outline);
      flakes(0,0,197,137,155,32,1.1);
      for(let k=0;k<19;k++){
        const a=k*tau/19;
        oval(137*cos(a),75*sin(a)-23,43,21,'#ffffff1a',c+'5d',2,a);
      }
      tube(points(90,q=>[-158+q*318,31*sin(q*8*PI+tick)+13*cos(q*30)+(big?-58:17)]),c,5);
      g.restore();
    });
  }
  function rna(){
    if(i===0||i===1){
      if(i===0){
        const seq='AUGCUGCAU';
        thread(95,227,810,44,mint,tick,1.25,55);
        for(let k=0;k<seq.length;k++){
          const x=121+k*94,y=227+44*sin((x-95)/810*tau*1.25+tick);
          line(x,y,x,y+67,mint,9);
          ring(x,y,26,5,ice);unit(x,y+87,seq[k],31);
          if(seq[k]==='U')lens(x,y+87,44,leaf);
        }
        tag('شريط مفرد',489,65,ice);tag('يوراسيل',499,475,leaf);
      }else{
        const yy=step(.06,.77),gap=152-70*yy;
        const pts=points(68,q=>[645+gap*sin(q*PI),278-gap*cos(q*PI)]);
        tube([[190,278-gap],...pts,[190,278+gap]],mint,11);
        for(let n=0;n<5;n++){
          const x=256+85*n,c='AUGCC'[n],comp=c==='A'?'U':pairs[c];
          for(const side of [-1,1]){
            line(x,278+side*gap,x,278+side*(gap-42),ice,6);
            unit(x,278+side*(gap-42),side<0?c:comp,24);
          }
          hydrogen(x,278-gap+69,278+gap-69,c==='G'||c==='C'?3:2,step(.41-.06*n,.88-.06*n));
        }
        for(let k=0;k<pts.length;k+=5)ball(...pts[k],9,mint);
        tag('حلقة وازدواج داخلي',502,510,mint);
      }return;
    }
    if(i<=3){
      const codes=['AUG','•••','UAA'],x=144,y=285;
      tube([[x-59,y],[834,y]],mint,13);
      for(let k=0;k<3;k++){
        const xx=x+84+174*k;
        rounded(xx-75,y-38,150,76,13,deep,k===0?mint:k===1?ice:coral,3);
        text(codes[k],xx,y,36,k===0?mint:k===1?ice:coral);
      }
      for(let n=0;n<9;n++){
        const q=step(n*.07,n*.07+.34);
        fade(i===2?1:q,()=>ball(670+n*29,285+.46*n*n*sin(n*.76+tick),13,gold));
      }
      text('5′',78,236,29,mint);text('3′',925,234,29,gold);
      if(i===2){
        riboPart(228,373+57*(1-u),.67,false);
        call('بدء',226,118,226,246,mint);call('وقف',577,117,577,246,coral);
      }else{
        call('ذيل عديد الأدينين',790,155,794,273,gold);tag('حماية الرسالة',503,460,ice);
      }
      return;
    }
    if(i<=5){
      const gap=60+94*(1-step(.07,.7));
      if(i===5){
        cell(482,274,305,219,blue);cell(491,274,167,159,iris);
        for(let n=0;n<9;n++){
          const a=n*2.4,q=step(n*.06,.51+n*.06);
          domain(486+cos(a)*(369-258*q),274+sin(a)*(213-126*q),16+6*q,gold,n);
        }
      }
      riboPart(500,276-gap*.69,i===5 ? .53 : 1.12,true);
      riboPart(500,276+gap*.67,i===5 ? .53 : 1.12,false);
      if(i===4){
        call('تحت الوحدة الكبيرة',209,82,370,177,iris);
        call('تحت الوحدة الصغيرة',794,476,627,362,mint);
      }else{
        call('النويّة',234,461,380,381,iris);
        tag('بروتينات من السيتوبلازم',770,64,gold);
      }
      return;
    }
    const y=i===6?327:305+40*u;
    carrier(491,y,1.45,ice,i===7?'UAC':'',0);
    ball(528,y-206-(i===6?65*(1-u):0),35,gold);
    if(i===6){
      call('حمض أميني',732,73,541,y-206-65*(1-u),gold);
      call('3′ CCA',756,223,517,154,ice);
      call('حلقة مضاد الكودون',250,485,490,426,mint);
    }else{
      tube([[292,501],[690,501]],mint,12);
      for(let n=0;n<3;n++)unit(491+(n-1)*51,496,'AUG'[n],24);
      call('مضاد الكودون',208,385,437,y+105,ice);call('الكودون',791,495,550,496,mint);
    }
  }
  function transcribe(){
    if(i>=4){
      const enclosed=i===5;
      cell(492,282,397,215,mint);
      if(enclosed)cell(339,274,171,168,blue);
      const x=347+40*u;
      helix(204,215,244,44,1.31,tick*.68);
      domain(x,214,50,iris);
      const pts=points(60,q=>[x+q*(enclosed?342:320)*(.5+.5*u),213+112*sin(q*PI*.53)+19*sin(q*10+tick)]);
      tube(pts,gold,8);
      for(let n=0;n<60;n+=2)ball(...pts[n],6,gold);
      const q=enclosed?step(.38,.85):1;
      fade(q,()=>{
        const [X,Y]=pts[51];
        riboPart(X,Y-22,.41,true);riboPart(X,Y+29,.42,false);
        peptide(points(6,(a,n)=>[X+83*a,Y-53-82*a+9*wave(n)]),9);
      });
      if(enclosed)call('ثقب نووي',558,58,507,308,ice);
      else tag('لا يفصل غلاف نووي العمليتين',500,68,mint);
      tag(enclosed?'الترجمة خارج النواة':'تزامن النسخ والترجمة',497,516,gold);return;
    }
    const x=i<2?338:290+444*u;
    const opening=i===0?step(.14,.73):1;
    const apart=X=>Math.exp(-((X-x)**2)/15421)*opening;
    for(const side of [-1,1]){
      const pts=points(110,q=>{const X=109+782*q;return [X,229+side*(47+63*apart(X))]});
      tube(pts,side<0?blue:ice,12);
      for(let k=0;k<23;k++){
        const X=115+k*35,Y=229+side*(47+63*apart(X));
        ball(X,Y,11,side<0?blue:ice);
        line(X,Y,X,Y-side*36,side<0?mint:coral,9);
      }
      text(side>0?'3′':'5′',69,229+side*47,29,ice);
      text(side>0?'5′':'3′',937,229+side*47,29,ice);
    }
    const P=i===0?mix(152,x,step(.04,.49)):x;
    if(i<2)rounded(147,148,91,160,17,gold+'45',gold,2);
    domain(P,i===0?229-121*(1-step(.04,.49)):229,64,iris);
    if(i<2){
      call('بوليمريز RNA',583,66,P,189,iris);
      call('المحفّز',193,432,190,302,gold);
      call('الشريط القالب',759,432,680,282,ice);
      if(i===1)arrow(377,345,833,345,gold);
    }else{
      const pts=points(82,q=>[x-(115+390*u)*q,288+127*ease(q,0,.35)+18*sin(q*16+tick)*q]);
      tube(pts,leaf,9);for(let n=0;n<82;n+=3)ball(...pts[n],8,leaf);
      text('3′',x+29,297,27,leaf);text('5′',pts.at(-1)[0]-30,pts.at(-1)[1],27,leaf);
      arrow(197,76,801,76,gold);
      tag(i===2?'نمو الرسالة':'عودة الشريطين إلى الارتباط',499,515,leaf);
    }
  }
  const anti=v=>v.split('').map(k=>k==='A'?'U':pairs[k]).join('');
  function read(){
    const triplet=st.codon||'UUU',message=st.message||'AUGUUUCCCUAA';
    const index=st.index??1,stop=['UAA','UAG','UGA'].includes(triplet);
    const titles={AUG:'ميثيونين',UUU:'فينيل ألانين',UUC:'فينيل ألانين',CCC:'برولين',AAA:'ليسين'};
    const X=k=>188+k*205;
    tube([[76,321],[919,321]],mint,12);
    for(let n=0;n<4;n++){
      for(let k=0;k<3;k++)unit(X(n)+(k-1)*56,321,message[n*3+k],26);
      if(n===index&&i!==8)rounded(X(n)-91,277,182,88,14,white+'12',gold,3);
    }
    text('5′',73,372,27,mint);text('3′',927,372,27,mint);
    const x=X(index);
    if(i===8){
      const delta=68*step(.02,.97);
      for(let n=0;n<3;n++){
        const baseX=96+205*n;
        rounded(baseX+delta,143,174,70,13,deep,ice,3);
        rounded(baseX+delta,278,195,86,13,gold+'0c',gold,2);
        for(const d of [0,185])line(baseX+delta+d,214,baseX+delta+d,278,ice+'b6',2);
        const shifted=n*3+(t<.55?0:1);
        text(message.slice(shifted,shifted+3),baseX+delta+87,178,34,ice);
      }
      tag('تغيّر إطار القراءة',500,59,gold);
      arrow(202,418,799,418,mint);
      tag('نفس الحروف في مجموعات مختلفة',500,510,ice);return;
    }
    if(i>=9){
      const rows=[['AUG','ميثيونين'],['GCU','ألانين'],['AAA','ليسين'],['UAG','وقف']];
      for(let n=0;n<4;n++){
        const picked=n===2,xx=X(n),c=picked?gold:mint;
        fade(picked?1:.44+.29*wave(n),()=>{
          rounded(xx-93,59,186,141,13,deep,c,2);
          text(rows[n][0],xx,99,31,c);line(xx-83,130,xx+83,130,c,2);
          text(rows[n][1],xx,161,26,white,160);
        });
      }
      if(i===9)arrow(X(2),272,X(2),204,gold);
      else for(let n=0;n<4;n++)fade(step(.17*n,.34+.17*n),()=>arrow(X(n),272,X(n),204,ice));
      tag(i===9?'دلالة الكودون':'قراءة الجدول',494,475,gold);return;
    }
    if(stop){
      domain(x,mix(101,201,u),57,coral);
      const shift=step(.43,.91);
      const chain=points(3,(q,n)=>[x-261+q*116-129*shift,215-32*sin(q*PI)-67*shift]);
      peptide(chain,20,2);
      fade(shift,()=>tag('تتحرّر السلسلة',384,441,mint));
      call('عامل إطلاق',544,86,x,189,coral);
    }else{
      const y=211-58*(1-u);
      carrier(x,y,.85,ice,anti(triplet));
      fade(step(.09,.45),()=>ball(x+22,y-121,20,gold));
      if(i>=6)arrow(202,418,799,418,mint);
      if(i===1){
        text('UUU',632,122,32,white);text('UUC',632,208,32,white);
        for(const Y of [122,208])arrow(680,Y,788,165,gold);
        ball(826,165,31,gold);
      }
    }
    tag(stop?'إشارة وقف':titles[triplet]||'حمض أميني',500,508,stop?coral:gold);
  }
  function translation(){
    if(i===7){
      tube([[66,357],[931,357]],mint,11);
      for(let k=0;k<3;k++){
        const x=181+276*k+61*u;
        riboPart(x,315,.58,true);riboPart(x,397,.58,false);
        peptide(points(4+4*k,(q,n)=>[x-70*q+21*sin(q*11+tick),273-q*(84+k*58)]),13);
      }
      text('5′',55,402,27,mint);text('3′',942,402,27,mint);
      tag('سلاسل منفصلة',499,506,iris);return;
    }
    const codes=['AUG','UUU','CCC','UAA'],spacing=199;
    const x=k=>213+spacing*k;
    const index=i<=3?0:i===4?u:i===5?1+step(.59,.93):2,Y=367;
    const center=x(index)+spacing/2,exit=i===6?step(.31,.85):0;
    const first=i===0?step(.02,.78):1;
    const big=i===0?0:i===1?step(.03,.78):1;
    fade(big*(1-exit*.63),()=>riboPart(center,306-142*(1-big)-116*exit,1.44,true));
    fade(1-.73*exit,()=>riboPart(center,439+18*(1-first)+27*exit,1.16,false));
    tube([[82,Y],[916,Y]],mint,14);
    for(let j=0;j<4;j++)for(let k=0;k<3;k++)unit(x(j)+(k-1)*47,Y,codes[j][k],22);
    text('5′',65,407,29,mint);text('3′',936,407,29,mint);
    const tr=(n,dy,c)=>{
      const xx=x(n),y=239+dy;
      carrier(xx,y,1.16,c,anti(codes[n]));
    };
    if(i<=4){
      const move=i===0?-44*(1-first):i===4?-74*u:0;
      fade(i===4?1-u:1,()=>tr(0,move,ice));
      if(i<=3){
        const bond=i===3?step(.14,.65):0;
        ball(x(0)+30+bond*(spacing-51),75+move+18*bond,22,gold);
        if(i===3)fade(bond,()=>line(x(0)+30+bond*(spacing-51),75+move+18*bond,x(1)+13,79,gold,7));
      }
    }
    if(i>=2&&i<=5){
      const dy=i===2?-49*(1-step(.06,.67)):i===5?-74*step(.61,.93):0;
      fade(i===5?1-step(.59,.93):1,()=>tr(1,dy,iris));
      if(i<5)ball(x(1)+30,75+dy,22,coral);
      if(i===4){line(x(1)-20,93,x(1)+17,79,ice,8);ball(x(1)-21,93,22,gold)}
    }
    if(i===5){
      const move=step(.3,.62);
      fade(step(.04,.28),()=>tr(2,-50*(1-step(.03,.35)),mint));
      const a=x(1)+30+move*(spacing-46);
      tube([[a-50,94],[a,75]],ice,8);
      ball(a-50,94,22,gold);ball(a,75,22,coral);
      fade(step(.04,.3),()=>ball(x(2)+30,75-50*(1-step(.03,.35)),22,mint));
    }
    if(i===6){
      fade(1-exit,()=>tr(2,0,mint));
      fade(1-exit,()=>domain(x(3),199-91*(1-step(0,.34)),47,coral));
      const chain=points(3,(q,n)=>[x(2)+30-96*q-216*exit,75+23*q+wave(n)*5]);
      tube(chain,ice,9);chain.forEach((a,k)=>ball(...a,22,[mint,coral,gold][k]));
    }
    if(i>0&&i!==6){
      for(const side of [-1,1]){
        const X=center+side*spacing/2;
        dot(X,444,23,deep,gold,1.5);text(side<0?'P':'A',X,444,31,gold);
      }
    }
    tag(['دخول ناقل البدء','ارتباط الوحدتين','مطابقة الكودون','تكوين رابطة ببتيدية','التحرّك كودونًا واحدًا','نمو السلسلة','تحرّر السلسلة'][i],i>4?172:841,495,gold,254);
  }


  function affinity(){
    const probe=i===4||i===5,partial=i===3||i===6||i===7,mismatch=i===5;
    const gap=mismatch?155-46*sin(t*PI):i===1?104+15*wave():i===6?97+16*wave():128-52*u;
    for(let side of [-1,1]){
      const y=270+gap*side;
      tube([[104+(probe&&side<0?128:0),y],[896-(probe&&side<0?133:0),y]],side<0?ice:mint,12);
      for(let k=0;k<9;k++){
        if(side===-1&&probe&&(k<2||k>6))continue;
        const x=147+88*k,base='AGTGCCACT'[k],err=mismatch||partial&&(k===3||k===5||k===6);
        const code=side<0?base:err?base:pairs[base];
        const dy=err?22:37;
        line(x,y,x,y-side*dy,ice,7);ball(x,y,11,side<0?ice:mint);
        unit(x,y-side*dy,code,23);
        if(side===-1){
          if(!err)hydrogen(x,y+62,540-y-62,base==='A'||base==='T'?2:3,step(.16+k*.04,.55+k*.04));
          else fade(step(.32,.73),()=>text('×',x,269,38,coral));
        }
      }
      if(side<0&&probe){
        ball(236,y,19,gold);halo(236,y,42,gold);
        call('علامة المجس',156,48,236,y,gold);
      }
    }
    if(i===1)lens(147+704*u,270+gap,46,mint);
    if(i===7)lens(147+704*u,270,74,gold);
    if(i<2)call(i===0?'روابط بين القواعد':'العمود الفقري',501,506,i===0?454:585,i===0?275:270+gap,i===0?gold:mint);
    else tag(mismatch?'العلامة باقية دون ارتباط':partial?'تطابق جزئي':'تكامل القواعد',500,488,mismatch?coral:ice);
  }
  // Abstract information diagrams. No biological procedures or recipes.
  function record(x,y,w,cols,z=1){
    const d=w/cols.length;
    place(x,y,0,z,()=>{
      rounded(-8,-31,w+16,62,15,deep,ice+'b2',2);
      for(let n=0;n<cols.length;n++){
        const c=accents[cols[n]];
        rounded(n*d+3,-25,d-6,50,6,linear(0,-25,0,25,white,c,c,c+'88'));
      }
    });
  }
  function comparison(){
    const code=[0,2,1,4,5,3];
    if(i<2){
      helix(98,291,804,95,2.4,tick*.56);
      const x=144+682*u;
      domain(x,129+64*Math.exp(-((x-(i===0?610:343))**2)/6462),49,iris);
      if(i===1)for(let dx of [343,682])ball(dx,289+39*wave(dx),19,gold);
      lens(x,281,89,gold);
      tag(i===0?'تعرّف نوعي':'مواضع مختلفة',500,495,gold);return;
    }
    if(i<4){
      const X=173,w=654;
      record(X,191,w,code);record(X,355,w,[...code].reverse());
      arrow(X,115,X+w,115,mint);arrow(X+w,431,X,431,ice);
      if(i===3)fade(.4+.6*u,()=>{for(let j=0;j<6;j++)line(X+54+109*j,228,X+w-54-109*j,319,accents[code[j]],2.5)});
      for(let s of [-1,1]){
        const y=s===-1?191:355;
        const x=X+w*(.5-s*(u-.5)*.84);
        lens(x,y,51,gold);
        text(s<0?'5′':'3′',112,y,31,ice);text(s<0?'3′':'5′',888,y,31,ice);
      }
      tag('اللون يمثّل علامة للمقارنة',501,510,gold);return;
    }
    if(i<6){
      if(i===4){
        helix(75,252,367,71,1.3,tick*.64);
        for(let side of [-1,1]){
          const pts=points(119,q=>{const a=q*tau,r=133+side*7*sin(a*15+tick);return[717+r*cos(a),258+r*sin(a)]});
          tube(pts,side===1?ice:iris,7);
        }
        tag('معلومة',259,466,mint);tag('ناقل',719,466,ice);
      }else{
        helix(92,262,412,94,1.5,tick*.61,[blue,ice]);
        helix(504,262,404,94,1.5,tick*.61+PI,[gold,coral]);
        tag('مصدر',264,453,ice);tag('مصدر آخر',739,453,gold);tag('جزيء واحد',500,57,white);
      }
      return;
    }
    for(let k=0;k<4;k++){
      const y=112+k*104;
      const q=step(.18*k,.37+.18*k);
      fade(.15+.85*q,()=>record(130+131*(1-q),y,435,code));
    }
    if(i===7)folded(773,263,126,iris);
    else lens(320+183*u,261,95,gold);
    tag(i===6?'نُسخ من المعلومة نفسها':'الناتج البروتيني مختلف',500,514,ice);
  }
  function information(){
    if(i<2){
      for(let sign of [-1,1]){
        const x=500+sign*235;
        cell(x,274,193,173,sign<0?ice:iris);
        helix(x-116,216,232,37,1.24,tick*.76);
        thread(x-112,319,224,25,sign<0?gold:mint,tick,1.3);
        if(sign<0&&i===1)folded(x,393,39,gold);
        tag(sign<0?(i===1?'خلية منتجة للأنسولين':'رسالة'):'رسالة مختلفة',x,494,sign<0?gold:mint);
      }
      return;
    }
    if(i<4){
      thread(100,255,267,61,mint,tick);
      arrow(400,254,574,254,gold);
      if(i===2)helix(616,251,281,74,1.64,tick*.61);
      else folded(749,256,134,iris);
      tag('RNA',225,409,mint);tag(i===2?'DNA':'بروتين',759,409,i===2?ice:iris);
      tag(i===2?'نسخ عكسي':'ترجمة',507,95,gold);return;
    }
    const sequence=[0,1,3,2,0,4];
    for(let n=0;n<12;n++){
      const q=i===4?step(.055*n,.37+.055*n):1;
      const x=110+279*(n%3),y=127+89*floor(n/3);
      fade(.12+.88*q,()=>record(x,y,217,sequence,.82+.18*q));
    }
    if(i===5)lens(195+585*u,127+267*u,97,ice);
    tag('كثرة النسخ من جزء محدد',500,494,gold);
  }
  function applications(){
    if(i===0){
      const paths=[-1,1].map(sign=>points(sign<0?21:30,q=>[500+(q-.5)*(sign<0?496:710),277+68*sign+45*sin(13*q+tick*.83+sign)]));
      for(let q of [.27,.72])tube(paths.map(a=>a[Math.round((a.length-1)*q)]),gold,7);
      paths.forEach((pts,n)=>{tube(pts,n?ice:iris,13);for(let a of pts)ball(...a,16,n?ice:iris)});
      tag('الأنسولين',491,69,gold);
      tag('سلسلتان ببتيديّتان',497,484,ice);return;
    }
    if(i===1){
      for(let n=0;n<2;n++){
        const x=216+570*n;
        cell(x,271,156,148,n?ice:coral);
        cell(x-21,258,64,68,iris);
        if(!n)for(let k=0;k<10;k++)domain(x+101*cos(k*2.4),271+95*sin(k*2.4),15,coral);
      }
      for(let k=0;k<7;k++){
        const q=step(k*.07,k*.07+.53);
        domain(356+277*q,180+30*k+8*wave(k),15,gold,k);
      }
      tag('خلية مصابة',216,483,coral);tag('خلية مجاورة',786,483,ice);return;
    }
    if(i<=3){
      twig(489,456,1.1,mint,2);
      for(let k=0;k<11;k++){
        const sign=k%2?1:-1;
        tube(points(26,q=>[489+sign*(57+132*random(k))*q,453+(23+51*random(12+k))*q+6*q*sin(11*q+k+tick)]),gold,4);
      }
      if(i===3)tag('هدف بحثي',752,141,gold);
      else call('صفة في النبات',772,148,573,285,leaf);
      return;
    }
    if(i===4){
      for(let n=0;n<2;n++){
        const x=255+486*n,y=245+18*wave(n);
        place(x,y,.09*wave(n),1,()=>{
          for(const sign of [-1,1]){
            for(let k=0;k<3;k++){
              const x=sign*(96+29*sin(k*2));
              curve([[sign*17,k*43-8],[x,k*59-33],[x+sign*46,k*61-4]],'#decba8',5);
            }
            place(26*sign,17,sign*(.62+.24*sin(4*tick+n)),1,()=>{
              oval(0,79,39,111,'#bbecfc5a',ice,2);
              for(let k=0;k<5;k++)line(0,5,33*sin(k*2),98+19*k,ice+'bf',2);
            });
          }
          oval(0,98,48,88,linear(-35,57,55,74,deep,gold,'#543631'),gold,2);
          for(let k=0;k<6;k++)oval(0,73+18*k,47-1.5*k,6,deep);
          oval(0,1,57,64,'#866347',gold,2);ball(0,-62,59,'#a68156');
          for(let sign of [-1,1]){
            ball(sign*42,-76,37,n?white:coral);
            flakes(sign*42,-76,35,35,63,6,1);
          }
        });
      }
      tag('لون العين صفة للمقارنة',500,514,gold);return;
    }
    if(i===5){
      folded(343,251,139,gold);
      const x=760-230*u;
      for(let s of [-1,1]){
        tube([[x+163,265+s*14],[x+79,265+s*11],[x,265+s*85]],ice,24);
        tube([[x+62,265+s*51],[x-26,265+s*112]],iris,16);
      }
      tag('مستضد بروتيني',300,476,gold);tag('تعرّف نوعي',733,476,ice);return;
    }
    if(i===6){
      helix(90,247,820,112,2.4,tick*.61);
      lens(159+661*u,247,111,iris);
      tag('موضع الاختلاف الوراثي',500,477,ice);
    }else{
      for(const n of [0,1]){
        const x=240+n*520;
        cell(x,255,169,162,n?ice:mint);
        folded(x,250,110,n?ice:mint);
        tag(n?'الفاعلية':'الأمان',x,480,n?ice:mint);
        lens(x,242,128+24*wave(n),n?ice:mint);
      }
      text('؟',500,241,76,gold);
    }
  }
  function map(){
    if(i<2){
      for(let k=0;k<23;k++){
        const row=k<12?0:1,c=k===10?gold:accents[k%6];
        const x=102+72*(k%12)+36*row,y=164+203*row;
        const q=i===0?step(k*.029,.29+k*.029):1;
        fade(.21+.79*q,()=>{
          chromosome(x,y+30*(1-q),68-k*1.42,c,.04*wave(k),false);
          text(ar(k+1),x,y+89,22,c);
        });
      }
      if(i===1)lens(102+72*11*u,162,67,gold);
      tag('خريطة تعليمية للمجموعة الصبغية',500,43,ice);return;
    }
    if(i>=4){
      helix(87,163,826,82,2.5,tick*.42);
      helix(87,378,826,82,2.5,tick*.42,[iris,gold]);
      for(const y of [163,378])lens(164+669*(i===4&&y===163?1-u:u),y,91,gold);
      tag(i===4?'مواضع للدراسة':'مقارنة مناطق متناظرة',501,522,ice);return;
    }
    chromosome(223,276,178,ice,-.1,false);
    const y=138+u*249,x=222+(y-276)*.1;
    for(let sign of [-1,1])line(x+23,y,487,267+sign*109,gold+'a6',2);
    lens(x,y,52,gold);helix(487,273,401,103,1.6,tick*.37);
    if(i===3)fade(step(.3,.8),()=>{ball(710,272,56,gold);text('؟',710,272,45,deep)});
    tag('الموضع',223,499,gold);tag(i===2?'جزء من التتابع':'ما دلالة الاختلاف؟',692,499,ice);
  }
  const scenes=chapter===5?[evidence,chemistry,copying,restore,packaging,genes,alterations]:
    [protein,rna,transcribe,read,translation,affinity,comparison,information,applications,map];
  try{scenes[lesson-1]()}finally{g.restore()}
}

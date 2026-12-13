// All coordinates relative to centre of 1280 x 469 specimen window.
export default (A,modelsOnly=false)=>{
const {cache,call,label,line,dot,oval,bead,arrow,path,box,fade,tr,lin,rad,grains,TAU,R,S,e,mix,white,mint,aqua,gold,pink}=A;
const {sin,cos,PI,sqrt,abs,max,min}=Math;
function clipped(d,fn){const g=A.g;g.save();g.clip(new Path2D(d));fn();g.restore()}
function crop(x,y,w,h,fn){if(w<=0||h<=0)return;const g=A.g;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();fn();g.restore()}
function sprite(k,x,y,w,h,fn){cache('fresh-'+k,w,h,()=>tr(-x,-y,0,1,fn),x,y)}
function stage(t,bed=false){
 if(bed)sprite('bed',-645,150,1290,98,()=>{
  for(let n=0;n<130;n++){
    let x=1300*R(n*11)-650,y=190+65*R(n+72)+27*sin(.017*x),r=7+48*R(n+82)
    oval(x,y,r,r*.42,rad(x-r*.23,y-r*.34,r*1.16,'#749168','#514533','#1a2428','#0f2027'),null,0,.55*(R(n+90)-.5))
    grains(x,y,r*.9,r*.38,35,n*42,.83)
  }
 })
 for(let i=0;i<18;i++){
    let x=R(i+66)*1150-575+sin(t*.92+i)*9,y=212-(R(i*31+3)*450+t*(4+R(i*5)*9))%430
    let r=R(i*81)*5+1.5
    dot(x,y,r,'#e7ffed06','#c7faff45',.89);dot(x-r*.32,y-r*.44,r*.18,'#cff6ef88')
 }
}
function nucleus(x,y,r){
 tr(x,y,0,r/32,()=>sprite('nuc',-34,-34,68,68,()=>{
    bead(0,0,31,['#fff8e8','#c8f6ec','#56a7bc','#374673','#241437'])
    bead(5,3,13,['#fff9ed','#ba8abd','#795492','#40324a'])
    grains(0,0,27,27,120,231,.82)
    oval(-5,-8,24,19,null,'#fffdea55',1.4,-.28)
 }))
}
function yeast(x,y,r,a=.0,n=true){
 if(r<1)return;
 tr(x,y,a,r/160,()=>{sprite('y',-170,-150,340,300,()=>{
  oval(0,0,160,140,rad(-20,-44,198,'#d55f36','#d16727','#6c2534','#ffb169','#ae453b'),'#fffac0',2)
  oval(0,0,153,134,lin(17,-146,-26,140,'#e7513d','#be3241','#672539','#e2603e'),'#efb073',1.8)
  oval(0,0,147,128,rad(-57,-67,230,'#ffc863','#d97837','#c1373a','#791f39','#fb9b59'),'#ffffa182',1.5)
  oval(-63,4,65,73,rad(-85,-22,106,'#fcc17560','#ffae6c5a','#7e2f39ae','#fcab668c'),'#ffd09780',2,.24)
  oval(-91,-30,16,8,'#ffffc55c',null,0,-.58)
  for(let j=0;j<55;j++){
    const a=R(j+5)*TAU,x=(112+30*R(j+1))*cos(a),y=(84+35*R(721+j))*sin(a)
    oval(x,y,2+R(421+j)*8,2+R(j+52)*3,j%2?'#ffeaaa66':'#a337395b','#ffe6a971',1,a+.83)
  }
  grains(0,0,145,128,2300,822,.9)
  for(let j=0;j<3;j++)oval(1,-1,141+j*5,122+j*5,null,'#ffe4ad51',.96)
  path('M-139 -47 Q-95 -136 20 -122',null,'#ffe9bc7b',5)
  path('M-66 -95 Q-27 -118 19 -111',null,'#fffdd265',8)
  path('M74 103 Q125 80 143 30',null,'#ffe9be47',4)
 });if(n)nucleus(32,-5,31)})
}
function budding(p,t){
 const b=e(p,.062,.35)*.38+e(p,.44,.81)*.62,nd=e(p,.272,.43),n=e(p,.41,.635),s=e(p,.726,.84),w=e(p,.645,.734)
 const x=-114-48*s,y=5+3*sin(t*1.1),r=111*b,X=x+149+r+(7+132*s)*s,Y=y-15*b+4*sin(t*.91)*s
 yeast(x,y,160,0,false);yeast(X,Y,r,-.04-.19*s,false)
 if(b>.04&&w<1){
   let h=34*e(b,.04,.4)*(1-w),m=x+151
   path('M'+(m-11)+' '+(y-h)+' Q'+m+' '+(y-h*.89)+' '+(m+15)+' '+(y-2-h)+' v'+2*h+' q-13 -4 -26 2Z',lin(0,y-h,0,y+h,'#ffaf60','#d34330','#c3413e','#efab65'))
 }
 if(nd>.001) nucleus(mix(x+36+nd*69,X,n),mix(y,Y,n),35-nd*9)
 nucleus(x+36-nd*5,y,35-6*nd)
 call('خلية الخميرة',-420,109,x-105,y+76,gold)
 if(p<.354)call('النواة',-349,-125,x+36,y,aqua)
 else call(p<.59?'نواة باقية':'نواة الخلية الأم',-387,-121,x+31,y,aqua)
 if(b>.065)call(s>.4?'خلية مستقلة':'برعم جانبي',401,-109,X+r*.46,Y-r*.57,mint)
 if(n>.12&&n<.999)call('النواة المهاجرة',385,110,mix(x+36+nd*69,X,n),mix(y,Y,n),aqua)
 label(p<.25?'بروز جانبي':p<.45?'انقسام ميتوزي':p<.64?'انتقال إحدى النواتين':p<.765?'اكتمال البرعم':'انفصال البرعم',0,193,gold)
}
function colony(p,t){
 tr(-110,10,.039*sin(t*.56),1,()=>{
   const cells=[[0,0,104]]
   for(const [i,a,r,s] of [[0,-.56,81,.06],[0,2.94,75,.25],[1,.68,72,.46],[3,-.61,56,.65],[2,3.98,62,.57],[0,.96,49,.72]]){
     const g=e(p,s,s+.185),[x,y,z]=cells[i],d=(z+r*g-7)
     cells.push([x+cos(a)*d,y+sin(a)*d*.85,r*g])
   }
   for(let j=0;j<cells.length;j++){const [x,y,r]=cells[j];yeast(x,y,r,.1*sin(t*.65+j),true)}
 })
 call('خلية أم',-392,-149,-149,-36,gold)
 if(p>.38)call('براعم متصلة',414,-141,49,-65,mint)
 label(p<.38?'يستمر الاتصال':'مستعمرة خلوية',0,195,gold)
}

function hyd(t,h=1){
 sprite('polyp',-54,-252,108,269,()=>{
    const shape='M-26 1 Q-10 -22 -24 -83 C-46 -151 -15 -173 -32 -215 Q-37 -224 -14 -230 Q-1 -251 11 -230 Q34 -226 28 -207 C8 -149 52 -159 26 -68 Q14 -25 28 0 Q1 10 -26 1Z'
    path(shape,lin(-34,0,39,0,'#96b64f','#cfe887','#c8dd58','#90b434','#61752a'),'#d5fcac',2)
    clipped(shape,()=>{
     path('M-3 -222 Q-19 -154 -4 -99 Q9 -49 0 -15 Q-1 -74 13 -110 Q23 -155 3 -226Z','#444e1f8b','#edffbf65',1)
     for(let j=0;j<21;j++)path('M'+(-32+3*j)+' -231 q 9 30 1 53 t4 60 t-1 124',null,j%2?'#fcffb440':'#214a3036',1)
     grains(0,-122,51,175,1783,321,1.1)
    })
    oval(0,0,29,8,'#a7cb6f','#d6ec8d',1.5)
    oval(0,-239,8,3,'#759029','#f9f6a3',1.7)
 })
 if(h<=.01)return
 for(let j=0;j<7;j++){
  const a=(j-3)*.48+.164*sin(t*.7+j*1.7),f=127+44*sin(j*3.8)+9*sin(t*.8+j)
  tr((j-3)*8,-223,a,h,()=>{
   const s=14*sin(t*.84+j),z=29*sin(t*.87+2*j),m=24*cos(t*.9+j)
   let d='M0 0 C'+m+' '+(-f*.24)+' '+z+' '+(-.48*f)+' '+s+' '+(-f*.62)+' Q'+(-m)+' '+(-f*.85)+' '+(-z)+' '+(-f)
   path(d,null,'#c5ef93bb',8)
   path(d,null,j%2?'#84a836':'#bdcd50',5)
   path(d,null,'#eff9ad',1.27)
   dot(-z,-f,3.8,'#def5a6')
  })
 }
}
function hydra(p,t,repair){
 stage(t,true)
 if(!repair){
  const a=e(p,.07,.33)*.28+e(p,.31,.667)*.72,s=e(p,.685,.867),theta=.86-.82*s
  const x=-138+24+279*s,y=59+112*s,r=a*(.53+.19*s)
  tr(-138,174,.03*sin(t),.94,()=>hyd(t))
  if(a>.005)tr(x,y,theta,r,()=>hyd(t+.84,e(p,.409,.68)))
  call('الهيدرا الأم',-449,26,-149,23,gold)
  if(p>.145)call(s>.4?'فرد مستقل':a>.83?'برعم ذو لوامس':'برعم',393,-85,x+157*r*sin(theta),y-159*r*cos(theta),mint)
 }else{
   const s=e(p,.147,.33),a=e(p,.32,.874)
   for(let j of [-1,1]){
    const x=226*j*s
    tr(x,177+(j<0?1:0)*(1-a)*(-31*s),.024*sin(t+j)*s,.938,()=>{
     crop(-256,j>0?-117-316*a:-432,520,j>0?141+317*a:315+144*a,()=>hyd(t+j*.87*s,e(a,.26,.75)*(j>0?1:0)+(j<0?1:0)))
     if(a>0&&a<.99)fade(sin(a*PI),()=>oval(0,-117-j*a*111,26,6,'#ffe67e9c'))
    })
   }
   fade(e(p,.016,.106)*(1-s),()=>guide(-73,67,76,67))
   if(s>.7){
    call(a>.95?'قاعدة جديدة':'تجدّد الجزء السفلي',-434,97,-224,56+117*a,gold)
    call(a>.94?'فم ولوامس':'تجدّد الجزء العلوي',446,30,225,64-104*a,mint)
   }
 }
}
function guide(x,y,X,Y){const g=A.g;g.save();g.setLineDash([8,6]);line(x,y,X,Y,'#ffc461',3.4);g.restore()}
function tube(){
 sprite('sponge',-91,-252,182,273,()=>{
  const d='M-65 8 C-71 -53 -44 -60 -61 -146 Q-76 -227 -62 -223 Q-7 -252 58 -229 C82 -216 44 -95 62 -33 Q80 27 24 12 Q-19 23 -65 8Z'
  path(d,lin(-68,-113,63,-117,'#b74127','#ff9c33','#ea7622','#ac3120','#7a371e'),'#ffad5a',1.8)
  clipped(d,()=>{
    grains(0,-97,103,196,3952,97,1.45)
    for(let j=0;j<412;j++){
      let x=R(31+j)*144-72,y=R(j+667)*245-231,r=1.1+R(j+15)**4*4
      oval(x,y+1.6,r,r*1.23,'#ffc2699d')
      oval(x,y,r,r*1.29,lin(x,y-r,x,y+r,'#511925','#713520','#e17830'))
    }
  })
  oval(0,-224,66,20,lin(0,-242,0,-212,'#ffaf40','#ce6c21','#ffb154'),'#ffcf75',2)
  oval(0,-225,52,14,lin(0,-239,0,-209,'#411e18','#681d19','#d9792a'),'#fb9434',1.6)
  for(let j=0;j<73;j++){let k=R(j)*TAU,r=54+R(j+83)*10;dot(r*cos(k),-224+17*sin(k),1+R(j+97)*2,j%2?'#c6692d':'#ffd99c8c')}
 })
}
function sponge(p,t){
 stage(t,true)
 const a=e(p,.117,.632),s=e(p,.679,.847),x=-86+301*s,y=72+103*s-29*sin(s*PI),theta=.88-.75*s+.015*sin(t)*s
 tr(-222,172,-.397,.99,tube);tr(-172,174,.109,1.434,tube);tr(-225,183,-.155,.72,tube)
 if(a>.014)tr(x,y,theta,a*(.53+.252*s),tube)
 call('الإسفنج الأم',-436,-90,-243,-68,gold)
 if(a>.1)call(s>.4?'إسفنج مستقل':'برعم جانبي',407,-56,x+106*a*sin(theta),y-114*a*cos(theta),mint)
}

function worm(){
 sprite('worm',-90,-185,180,375,()=>{
   const d='M0 -157 C-64 -151 -79 -196 -62 -150 C-36 -107 -64 -84 -53 -10 Q-41 103 -8 165 Q-1 181 7 166 Q48 101 53 -10 C62 -97 34 -113 65 -154 C80 -188 46 -154 0 -157Z'
   path(d,lin(-64,-30,63,-33,'#f6c799','#bc854f','#d59b72','#edb791','#b67547','#f6d39a'),'#ffe0a4',2.3)
   clipped(d,()=>{
    for(let j of [-1,1]){
     const l=j*17
     for(let i=0;i<24;i++){
      let x=(i<10?0:l*(1-(i-10)/27)),y=-114+10.3*i,s=sin(i*7.34)*7
      let X=x+j*(23+4*R(i)+s)
      path('M'+x+' '+y+' Q'+(x+14*j)+' '+(y+s)+' '+X+' '+(y-6),null,'#68312d99',4)
      line(.8*X,y-2,X+6*j,y+3,'#764029aa',2.9)
     }
     path('M0 -118 V-47 C0 -24 '+(25*j)+' -35 '+(19*j)+' 16 Q'+(15*j)+' 98 '+(5*j)+' 132',null,'#562b28aa',7)
     oval(19*j,-134,11,16,'#fff7cd','#e4b986',1.7,j*.18)
     oval(16*j,-134,6.8,10,'#241a1a',null,0,j*.15);dot(j*16-2,-137,1.9,white)
    }
    oval(0,7,11,32,'#fff3bd80','#ae6a56',2.1)
    oval(0,7,4,22,'#67242992')
    grains(0,-8,81,211,3200,930,.77)
    path('M-35 -99 Q-56 -36 -24 95',null,'#ffeaa446',6)
   })
 })
}
function worms(s,a,t,long){
 const draw=(j,scale)=>{
   if(long)crop(j<0?-85:0,-182,85,370,()=>tr(0,0,0,scale,worm,1))
   else crop(-85,j<0?-182:0,170,182,()=>tr(0,0,0,1,worm,scale))
 }
 for(const j of [-1,1]){
   tr((long?162:184)*s*j,long?-16:-16+j*21*s*(1-a),s*(.054*j+.038*sin(t+j)),1,()=>{
     draw(j,1)
     if(a>.001) {
      draw(-j,a)
      fade(sin(PI*a)*.38,()=>{
       if(long)oval(-23*j*a,-21,24*a,117,'#cef1bc')
       else oval(0,-j*a*65,36,75*a,'#fff7c8')
      })
     }
   })
 }
}
function planaria(p,t,long){
 stage(t)
 const s=e(p,.15,.326),a=e(p,.326,.855)
 worms(s,a,t,long)
 if(s<1){
   fade(e(p,.026,.105)*(1-s),()=>long?guide(0,-206,0,177):guide(-108,-16,108,-16))
   label(long?'قطع طولي':'قطع عرضي',-339,10,gold)
 }else if(!long){
   call(a>.88?'ذيل جديد':'ينمو الذيل',-424,85,-182,-23-21*(1-a)+147*a,mint)
   call(a>.88?'رأس جديد':'ينمو الرأس',427,-80,182,-16+21*(1-a)-131*a,gold)
 }else{
   call(a>.93?'فرد كامل':'النصف الأيسر',-421,-35,-177,-29,mint)
   call(a>.93?'فرد كامل':'النصف الأيمن',421,31,180,30,gold)
 }
 label(a>.91?'فردان مستقلان':'بلاناريا',0,199,aqua)
}
function arm(){
 sprite('arm',-47,-213,101,222,()=>{
 let d='M-39 -29 C-21 -63 -29 -117 -12 -187 Q-7 -213 7 -190 C26 -121 17 -65 39 -29 Q14 -8 -39 -29Z'
 path(d,lin(-35,-27,31,-30,'#ad2831','#f37346','#ed4327','#c52336','#821731'),'#ff8e5e',1.4)
 clipped(d,()=>{
  grains(0,-110,45,122,2800,91,.84)
  for(let j=0;j<180;j++){
   let y=-30-161*R(j+13),x=(R(j+55)-.5)*(72+.32*y),r=.7+1.53*R(j+28)
   dot(x,y,r,'#77172c94');dot(x-.5,y-.6,r*.77,'#ffae7289')
  }
  for(let j=0;j<19;j++)dot(-1+sin(j),-42-j*8.1,1.56,'#ffcf9ea6')
 })
 })
}
function hub(){
 sprite('disc',-54,-54,108,108,()=>{
  dot(0,0,48,rad(-13,-14,64,'#ff643e','#e92f29','#a42733','#af223400'))
  grains(0,0,46,46,1550,66,.89)
  oval(8,-13,6,8,'#f59564','#ffbb74',.85,.63)
 })
}
function star(p,t){
 stage(t)
 const s=e(p,.119,.297),a=e(p,.297,.891)
 // Track the severed radial sector, including its wedge of the disk.
 tr(-256,-4,.04*sin(t*.6),.93,()=>{
   for(let j=0;j<5;j++)if(j!==1)tr(0,0,TAU*j/5,1,arm)
   clipped('M0 0 L61 -90 H-81 V80 H94 V25Z',hub)
 })
 const X=-256+482*s,Y=-4-39*sin(PI*s),ang=TAU/5*(1-s)+.04*sin(.6*t)
 tr(X,Y,ang,.93,()=>{
   if(a>.001){
    for(let j=1;j<5;j++)tr(0,0,TAU*j/5+sin(t+j)*.036*a,a,arm)
    tr(0,0,0,a,hub)
   }
   arm()
   clipped('M0 0 L-61 -81 H63Z',hub)
 })
 if(s>.93){
  call('الذراع الأصلية',465,-136,X-3,-122,gold)
  call('جزء من القرص الوسطي',456,86,X,-13,mint,266)
 }else call('القرص الوسطي',90,103,-260,3,gold)
 label(a>.92?'نجم بحر جديد':'ذراع ومعها جزء من القرص',249,204,gold)
}

function newt(a,t){
 for(let j of [-1,1])for(let k of [-1,1]){
  const f=(j===1&&k===-1)?a:1
  if(f<.002)continue
  tr(78*j,k*29,j*k*.17+.08*sin(t*1.2+j-k),j*f,()=>{
    const d='M-8 -1 Q11 46 -12 66 L9 87'
    path(d,null,'#e59541',23);path(d,null,'#182430',19)
    oval(1,27,5,11,'#edb037');oval(-8,63,6,8,'#f8c444')
    for(let z=-2;z<=(j===1?2:1);z++){
      line(9,87,14+z*10,105-abs(z)*4,'#e4b562',6)
      line(9,87,14+z*10,105-abs(z)*4,'#232e32',4)
    }
  },k*f)
 }
 tr(96,0,.08*sin(t),1,()=>{
   let d='M-4 -31 Q50 -19 86 -34 Q138 -61 191 1 Q146 -36 86 0 Q57 20 -5 31Z'
   path(d,lin(40,-32,50,20,'#536761','#2f4147','#0e1b29'),'#eaaf44',1.4)
   for(let j=0;j<6;j++)oval(7+j*22,1-j*5,10-j,6-j*.63,'#ffe069',null,0,.3*sin(j))
 })
 sprite('newt',-222,-72,355,145,()=>{
  const d='M-213 0 C-206 -49 -155 -62 -111 -33 S-4 -75 107 -30 L110 29 C12 72 -78 26 -115 34 C-150 55 -208 47 -213 0Z'
  path(d,lin(-13,-52,-10,57,'#0f1924','#36494b','#1c272f','#0c151d'),'#ffba51',2)
  clipped(d,()=>{
   for(let j=0;j<48;j++){
    let x=-193+R(j)*310,y=(R(j+52)-.5)*96
    oval(x,y,6+8*R(j+61),4+5*R(j+21),j%2?'#ffd65a':'#e69219',null,0,2*j)
   }
   grains(-60,0,206,59,2633,89,.8)
  })
  for(let j of [-1,1]){
   bead(-176,j*27,11,['#d9d5ae','#8a671a','#111822','#192631']);dot(-178,j*27,7,'#0b1016');dot(-180,j*27-2,2,white)
   dot(-206,j*10,2,'#101213')
  }
 })
}
function crab(a,t){
 for(let j of [-1,1])tr(0,0,0,j,()=>{
   for(let i=0;i<4;i++)tr(54,26*i-27,.12*sin(t+i)+.33*i,1,()=>{
     const links=[[0,0],[75,-20],[121,5],[149,49]]
     for(let z=0;z<3;z++){
      const [x,y]=links[z],[u,v]=links[z+1]
      line(x,y,u,v,'#a33425',22-z*5);line(x,y,u,v,'#e57637',17-z*5)
      line(x,y-3,u,v-3,'#ffbd7f',4-z)
     }
   })
   if(a>.001||j===-1)tr(56,-35,.06*sin(t+j),j===1?a:1,()=>{
    path('M0 0 L72 -28 L82 -75',null,'#c85b2f',32)
    path('M0 -5 L73 -34 L79 -75',null,'#fba45d',12)
    path('M85 -50 C21 -57 3 -98 15 -148 Q19 -105 57 -98 Q40 -126 58 -162 C59 -111 128 -92 85 -50Z',rad(55,-91,63,'#ffbd67','#ed6433','#ad2a27'),'#ffba70',1.8)
    grains(64,-80,28,19,92,318,.9)
   })
 },1)
 sprite('crab',-117,-95,234,187,()=>{
  let d='M-104 -8 C-102 -76 -16 -69 0 -61 C24 -77 95 -71 104 -9 L92 -5 L102 14 L90 16 L93 31 Q0 126 -94 31 L-89 16 L-101 14 L-92 -4Z'
  path(d,rad(-27,-36,133,'#ffcc87','#dd6e31','#a32622','#511419'),'#ffaf62',2)
  clipped(d,()=>{
   grains(0,0,109,85,3023,75,1.1)
   for(let i=0;i<63;i++)dot(R(i)*192-96,R(i+38)*109-50,R(i+951)*4,'#801d208e')
  })
  for(let j of [-1,1]){
   line(30*j,-53,40*j,-78,'#e77b35',13)
   bead(40*j,-77,11,['#c3c39d','#582f28','#121116','#211a27'])
   path('M0 46 Q'+(70*j)+' 47 '+(72*j)+' -29',null,'#ffd69e8c',3)
  }
 })
}
if(modelsOnly) return {hyd,hub,arm,worm,yeast};
return (v,p,t)=>{
 const k=v.k
 if(k==='yeast')budding(p,t)
 else if(k==='colony')colony(p,t)
 else if(k==='hydra'||k==='hydrarepair')hydra(p,t,k==='hydrarepair')
 else if(k==='sponge')sponge(p,t)
 else if(k==='plan'||k==='length')planaria(p,t,k==='length')
 else if(k==='star')star(p,t)
 else if(k==='repair'||k==='regenquiz'){
   const quiz=k==='regenquiz',a=e(p,quiz?.53:.24,.86)
   line(0,-193,0,193,'#fdffe42c',1.8)
   if(quiz)tr(-300,0,0,.86,()=>worms(1,a,t,false))
   else tr(-300,8,0,.845,()=>crab(a,t))
   tr(292,7,.11,.99,()=>newt(a,t))
   label(quiz?'بلاناريا':'سرطان البحر',-300,-188,gold)
   label('السمندل',300,-188,gold)
   if(quiz){
     label(p<.53?'كم فردًا؟':'فردان',-300,197,mint)
     label(p<.53?'كم فردًا؟':'فرد واحد',300,197,mint)
   }else{
     call(a<.1?'طرف مفقود':'تعويض الطرف',477,-169,373+15*a,-11-105*a,mint,157)
     call(a<.1?'كلّابة مفقودة':'تعويض الكلّابة',-107,-136,-253+51*a,-20-76*a,mint,166)
   }
 }
}
}

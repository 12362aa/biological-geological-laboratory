import {createCanvas} from "./surface.js";
const cache=new Map()
function illustrate(name){
 const c=createCanvas(700,640),g=c.getContext('2d')
 g.scale(2,2);g.translate(175,160);g.lineJoin=g.lineCap='round'
 let seed=397
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 function go(x,y,a,s,f,sy=s){g.save();g.translate(x,y);g.rotate(a);g.scale(s,sy);f();g.restore()}
 function gradient(a,colors){colors.forEach((c,i)=>a.addColorStop(i/(colors.length-1),c));return a}
 const l=(x,y,X,Y,...co)=>gradient(g.createLinearGradient(x,y,X,Y),co)
 const r=(x,y,R,...co)=>gradient(g.createRadialGradient(x,y,0,x,y,R),co)
 function paint(d,b,o,w=1){const p=typeof d=='string'?new Path2D(d):d;if(b){g.fillStyle=b;g.fill(p)}if(o){g.strokeStyle=o;g.lineWidth=w;g.stroke(p)}return p}
 function ell(x,y,rx,ry,b,o,w,a=0){let p=new Path2D();p.ellipse(x,y,rx,ry,a,0,Math.PI*2);return paint(p,b,o,w)}
 function stroke(d,b,w=1){paint(d,null,b,w)}
 function within(d,fn){g.save();g.clip(typeof d=='string'?new Path2D(d):d);fn();g.restore()}
 function texture(d,n=5000,s=1){within(d,()=>{for(let i=0;i<n;i++){let x=340*rand()-170,y=316*rand()-158,R=(.2+rand())*s;ell(x,y,R,R*(.6+rand()),rand()>.55?'#fff9c937':'#4b1e071f')}})}
 function fruit(d,co,o,w=1.4){let p=paint(d,co,o,w);texture(p);return p}
 const stemGold='#824a1f',cream='#fff5bd',olive='#749437'
 function ring(x,y,a,s=1){go(x,y,a,s,()=>{ell(0,0,7,2,'#fff5d951');ell(0,0,5,.9,'#fffafc99')})}
 function tuft(x,y,s,j){go(x,y,0,s,()=>{for(let i=0;i<j;i++){let X=(rand()-.5)*55,Y=-25-22*rand();stroke('M'+(rand()-.5)*13+' 2 Q'+X*.4+' -18 '+X+' '+Y,'#eab975',1.4);ell(X,Y,1.7,4,'#c28843','#fbd596',.8,rand()*2-1)}})}
 function calyx(){paint('M-9 -113 Q-15 -132 -6 -140 L4 -141 L5 -116',l(-10,0,7,0,'#7f4d1e','#e5b354','#492d23'))
 for(let i=-1;i<=1;i++)go(i*26,-111,.41*i,1,()=>{fruit('M-27 17 C-15 -9 -10 -16 0 -12 C14 -14 15 -3 29 16 Q4 4 0 18 Q-8 7 -27 17',l(-14,0,20,0,'#634021','#edd692','#b78443','#664223'),'#f8d392');stroke('M-15 4 Q0 -8 16 7','#8d6239',1.4)})}
 const art={
 apple(){
 fruit('M-6 -73 Q-15 -123 34 -149 L39 -141 Q-2 -105 4 -65Z',l(-7,0,17,4,'#372c16','#87622b','#d19747','#372714'),'#332211')
 let d='M-2 -83 C-70 -149 -150 -86 -128 21 C-111 108 -70 160 -8 122 C12 104 67 172 109 79 C167 -47 103 -152 10 -87 Q4 -82 -2 -83Z'
 fruit(d,r(-53,-37,185,'#fffde2','#fff5bc','#f7dc85','#efbb61'),'#b82e33',7)
 stroke(d,'#fc8e55',1.5)
 for(let i of [-1,1])go(0,0,0,i,()=>{
 for(let j=0;j<17;j++){let y=rand()*105-59,X=rand()*63+33;stroke('M21 '+y+' Q55 '+(y-25)+' '+X+' '+(y-14),rand()>.4?'#c797453a':'#fffbee6a',rand()*1.8)}
 stroke('M1 -83 C15 -55 63 -15 46 33 Q38 65 4 112','#a5723679',1.9)
 fruit('M4 -25 C13 -40 46 -23 39 12 Q36 43 10 58 Q3 20 4 -25',r(19,6,53,'#6e4b2a','#f6c977','#ce873a'),'#b38955')
 fruit('M12 -20 C10 0 1 34 22 35 C52 24 26 -9 12 -20',r(15,8,35,'#c6793e','#622c16','#2d1a16'),'#502914')
 ell(14,10,2,9,'#fbe9bdac',null,1,-.25)
 stroke('M1 -69 Q8 -6 0 108','#f6cd7f',2.7)
 },1)
 for(let i=-2;i<=2;i++)go(0,114,i*.52,1,()=>paint('M-3 0 Q-13 19 0 25 Q-2 14 4 0','#6c4625'))
 },
 pomegranate(){
 fruit('M-20 -93 C-118 -98 -151 -2 -109 84 Q-69 154 16 140 Q117 133 122 34 C126 -63 73 -79 21 -94Z',r(-59,-48,197,'#ffb366','#ee5132','#b8172c','#680d22','#ed4c39'),'#f39158')
 let d='M-44 -74 Q-23 -89 -49 -132 L-22 -119 L-12 -143 L-2 -117 L34 -146 L24 -122 L53 -129 Q27 -102 43 -77'
 paint(d,l(-33,-85,30,-93,'#8b251c','#ff8d4f','#74221d','#db6235'),'#e19150',2)
 ell(0,-115,32,13,r(0,-109,38,'#340e10','#792a1f','#c35e24'),'#ffc474')
 tuft(0,-102,1.06,29)
 fruit('M-38 -116 Q-21 -80 -43 -69 Q-11 -77 0 -63 Q14 -79 45 -70 Q24 -91 44 -119 L10 -102 L-7 -125 L-20 -100Z',l(-37,0,36,0,'#8c2420','#f3783f','#ba3e1e','#ef7544','#8e2718'),'#f89350')
 stroke('M-71 -61 Q-170 30 -65 114','#ffb99249',3);stroke('M54 -60 Q91 -3 61 109','#6e142330',5)
 for(let i=0;i<22;i++)ring(-72+rand()*44,-42+rand()*19,-.6,.21+rand()*.52)
 },
 eggplant(){
 let d='M-49 -81 C-66 -27 -117 19 -104 72 C-85 160 70 187 101 57 C111 11 70 -15 58 -80 Q-3 -127 -49 -81'
 fruit(d,r(-65,-3,183,'#d1aee2','#823899','#401744','#1d092d','#552563'),'#ab6599',2)
 within(d,()=>{for(let i=0;i<80;i++){let X=rand()*181-89;stroke('M'+X+' -85 q-27 82 -4 182','#f9b0f012',rand()*2)}})
 ell(-65,16,20,64,l(-88,-10,-46,10,'#fffaf000','#fffefd64','#ffbbef00'),null,1,.41)
 stroke('M-77 38 Q-73 9 -51 -24','#fffdfdb9',3)
 fruit('M-9 -93 Q6 -108 -19 -143 L-6 -149 Q24 -115 12 -85',l(-8,0,13,0,'#385021','#aac55b','#52772c'),'#c5d570')
 fruit('M-72 -50 Q-70 -94 -15 -104 L0 -112 Q42 -109 78 -42 L45 -57 L48 -30 Q25 -42 9 -76 L-9 -35 L-21 -67 Q-49 -62 -54 -38 L-49 -64Z',l(-66,-73,57,-66,'#466326','#b2cf70','#63812d','#334820','#819a3e'),'#97b461',2)
 for(let i=-2;i<3;i++)stroke('M1 -106 Q'+i*20+' -82 '+i*30+' -60','#d2f5a857',2)
 },
 date(){
 let d='M-33 -108 C-94 -80 -91 128 -18 140 C46 158 95 63 64 -68 Q54 -117 -33 -108Z'
 fruit(d,r(-38,-48,176,'#ffb550','#bf5f28','#772511','#53190e','#a44515'),'#e88441')
 within(d,()=>{for(let i=0;i<47;i++){let x=rand()*143-71,y=rand()*190-107;stroke('M'+x+' '+y+' q-12 30 2 57 t-4 35',i%2?'#f6b56844':'#48130d5c',rand()*4)}})
 for(let i=0;i<12;i++)ring(-47+rand()*24,-53+rand()*40,1.73,.35+rand()*.75)
 calyx()
 },
 datecut(){
 let d='M-32 -108 C-88 -78 -87 128 -8 143 C45 143 83 57 65 -67 Q54 -123 -32 -108Z'
 fruit(d,r(-29,-35,162,'#fff4b2','#ffd880','#ffb44b','#bd591f'),'#8f3e19',6)
 stroke(d,'#ffb15b',1.8)
 for(let i of [-1,1])go(0,0,0,i,()=>{for(let j=0;j<24;j++){let x=rand()*18+42;stroke('M'+(x-11)+' -79 Q'+(x+17)+' 24 '+(x-22)+' 111',j%2?'#fff6c768':'#b55b231c',1.35)}},1)
 let b='M-5 -84 C-51 -66 -41 100 -3 114 C30 116 52 -69 -5 -84Z'
 fruit(b,l(-36,0,37,0,'#4f281a','#ce8542','#a5652e','#592a13','#965320','#4b1d0f'),'#fff3b3',4)
 stroke('M1 -70 Q-12 11 0 95','#422014',5);stroke('M6 -66 Q-3 0 5 89','#f9cd8080',2)
 calyx()
 },
 pumpkin(){
 for(let i of [-2,2,-1,1,0])go(i*45,31,-i*.085,1,()=>{const p=ell(0,0,i?54:47,108-Math.abs(i)*6,r(-27,-56,157,'#fff096','#fda62e','#d05413','#78351b'),'#78350e',1.5)
 texture(p,5600,1.8);within(p,()=>{for(let j=0;j<40;j++){let x=rand()*99-49;stroke('M0 -109 Q'+(x*2)+' -35 '+x+' 5 Q'+x+' 62 0 101',j%2?'#f9f06125':'#90471529',1.2)}})})
 for(let i=-2;i<=2;i++)go(0,-66,i*.49,1,()=>{fruit('M-5 0 Q-19 -23 -16 -47 L-27 -61 L-12 -65 L-9 -82 Q0 -72 9 -85 L12 -63 L26 -69 L17 -50 Q21 -12 4 0Z',l(-17,0,23,-1,'#a24106','#ffd62d','#f89015','#ad4309'),'#fac045',1.4)
 stroke('M0 -3 Q4 -46 -4 -69','#fce481',1.6)})
 },
 banana(){
 for(let i of [0,1])go(-13*i,-21+49*i,i*.15,1,()=>{
 let d='M-135 -66 C-96 -34 -43 -1 12 -19 C61 -32 90 -62 119 -105 L135 -127 L152 -120 Q141 -102 137 -81 C117 29 22 109 -92 31 Q-141 -1 -141 -58Z'
 fruit(d,l(-51,-49,-12,60,'#94972a','#f1c525','#ffec72','#f9bb18','#c37914'),'#f8db67')
 stroke('M-123 -29 Q23 109 122 -65','#fbbc1e',5);stroke('M-130 -58 Q12 71 122 -96','#fff58e',3)
 paint('M119 -103 L133 -130 L152 -121 L138 -88Z',l(120,-125,146,-103,'#5d3715','#aca13d','#6e7729'))
 paint('M-133 -47 L-145 -55 L-143 -68 L-132 -66 L-126 -56Z','#512f1a')
 })
 },
 pineapple(){
 for(let j=0;j<15;j++)go(0,-32,(j%2===0?-1:1)*j*.09,.78+.2*rand(),()=>{
 fruit('M-6 14 Q-30 -47 -4 -121 Q4 -82 13 -58 Q22 -20 8 8Z',l(-15,0,15,0,'#294e38','#b2bb70','#466f3e','#274330'),'#a5b86e')
 stroke('M-4 -115 Q-9 -56 3 2','#d2ed9d88',1.7)})
 let d='M0 -66 C-67 -68 -84 -6 -80 76 Q-77 147 -2 146 Q77 150 79 80 C89 -14 68 -69 0 -66'
 paint(d,r(-40,-38,178,'#d8c266','#939034','#634515'),'#b4ac48',2)
 within(d,()=>{for(let j=0;j<12;j++)for(let i=-3;i<=3;i++)go(i*31+(j%2)*15,-63+j*20,0,1,()=>{
 paint('M-14 0 Q-10 -11 0 -15 Q14 -9 15 1 Q7 12 1 14 Q-9 11 -14 0',r(-4,-5,24,'#ffe695','#c49320','#617234'),'#675426')
 paint('M-9 0 L-3 -6 L8 1 L0 5Z','#805823');paint('M-9 0 L0 -3 L7 7 L1 2 L-2 8Z','#d4b637');ell(-6,-6,3,1,'#ffedb2')})
 paint(d,r(-29,-33,185,'#ffec7e17','#ffec7e00','#2e120876'))});texture(d,7000)
 },
 bean(){
 let d='M1 -124 C-156 -176 -141 107 -46 130 Q-13 141 1 126 Q38 149 72 125 C158 48 118 -174 1 -124'
 fruit(d,l(-112,30,138,10,'#93592f','#eed79d','#ac8146'),'#deb17c',4)
 for(let i of [-1,1])go(0,0,0,i,()=>{
 let d='M5 -114 C125 -168 134 118 43 121 Q9 129 12 81 Q-3 41 5 -114'
 fruit(d,r(51,-45,174,'#ffedb0','#ffde8c','#c99947','#99611e'),'#fff6c9',3)
 for(let j=0;j<11;j++){let x=rand()*77+8;stroke('M16 72 Q'+x+' 11 '+x+' '+(rand()*60-93),'#94744238',1.2)}
 },1)
 fruit('M-10 23 Q-1 38 1 48 Q16 18 20 24 Q22 35 14 63 L9 89 L0 114 Q-14 94 -11 68Z',l(-13,0,13,0,'#85a134','#daea75','#669444'),'#6d7723',1.8)
 stroke('M4 102 Q-4 71 6 42','#5c832f',2)
 },
 castor(){
 let d='M-1 -136 C-94 -131 -114 32 -65 98 Q-1 169 62 100 C114 36 88 -137 -1 -136'
 fruit(d,r(-30,-35,168,'#f7c278','#77422d','#41271b'),'#d2ad92',2)
 within(d,()=>{for(let j=0;j<420;j++)ell(rand()*177-87,rand()*271-138,3,rand()*11,'#e5d1b16b',null,1,rand()*2)})
 fruit('M-1 -121 C-78 -117 -100 21 -53 89 Q-1 152 52 90 C97 24 77 -124 -1 -121',r(-25,-50,179,'#fffde5','#f6e3ab','#d4ac72'),'#ffe9bd',2)
 for(let i of [-1,1])go(0,0,0,i,()=>{
 fruit('M3 72 C6 8 -20 -76 18 -91 Q60 -55 35 25 Q25 52 9 73',l(6,0,46,0,'#c0c370','#f8efae','#b8ac5b'),'#938341')
 stroke('M4 72 Q33 -10 18 -83','#a19c57',1.5)
 for(let j=0;j<6;j++)stroke('M18 '+(33-j*17)+' l16 -18','#a19c5777')
 },1)
 fruit('M-8 52 Q-4 35 7 50 Q14 94 0 106 Q-11 96 -8 52',l(-9,0,9,0,'#7da437','#d7d967','#958936'),'#867828')
 ell(-2,133,18,12,'#e7d6b6','#f4dcaf',2)
 },
 maize(){grain(true)},wheat(){grain(false)}
 }
 function grain(maize){
 let d=maize?'M-99 -48 Q-114 -134 -52 -133 Q35 -145 77 -124 Q112 -107 97 -42 L66 77 Q37 145 -15 141 Q-45 136 -61 71Z':'M-23 -136 Q67 -152 70 -11 C79 115 30 158 -20 134 C-85 107 -99 -94 -23 -136'
 if(!maize)tuft(-4,-109,.88,54)
 fruit(d,r(-30,-58,183,'#f8de80','#d2943f','#864524'),'#ffe1a2',2.4)
 go(-2,0,0,.89,()=>{fruit(d,r(-25,-18,145,'#fff5c0',maize?'#ffe37f':'#f7db9a',maize?'#ecaf27':'#d89c59'),'#fff2c5',3);texture(d,3300,2)},.93)
 let b=maize?'M-3 96 Q-15 35 45 -19 Q58 -29 75 -20 Q64 84 27 111 Q9 123 -3 96':'M-12 91 Q-5 49 51 27 Q59 85 20 113 Q-7 125 -12 91'
 fruit(b,l(-10,38,62,76,'#ffffd4','#e8d484','#908742'),'#9c682d',1.8)
 go(maize?35:29,maize?60:80,.32,maize?.99:.7,()=>{
 fruit('M-4 53 Q-21 28 -14 10 Q-28 -7 -10 -36 L2 -53 Q22 -41 14 -7 L8 6 Q19 34 -4 53Z',l(-15,0,12,0,'#ba9f4c','#fff6ca','#bfa253'),'#7e753b')
 paint('M-4 40 Q-11 18 -2 2 Q-17 -3 -6 -28 L-2 -15 L7 -35 Q13 -3 1 2 Q10 22 -4 40','#849339','#58832c')
 })
 }
 if(!Object.hasOwn(art,name))throw Error('Unknown fruit '+name)
 art[name]()
 return c
}
export default function fruit(g,name,t){
 if(!cache.has(name))cache.set(name,illustrate(name))
 g.drawImage(cache.get(name),-175,-160,350,320)
}

export function clearSprites(){cache.clear();}

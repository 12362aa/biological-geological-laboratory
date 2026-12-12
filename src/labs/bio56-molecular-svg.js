import {svg,label,esc} from './kit.js';
import {complementDNA,mutateDNA,chromosomeMutation,griffith,genomeSegments} from '../science/chapter5.js';
import {transcribe,readCodon,translateRNA,hybridization,reverseTranscribe,pcrCopies} from '../science/chapter6.js';

// Original educational molecular illustrations. Positions and colours are a readable
// model of topology, not atomic coordinates or measured molecular dimensions.
export const molecularColors={A:'#f4b95a',T:'#c989b4',U:'#ce8ba8',G:'#67b8d4',C:'#83c5a7',old:'#477eab',fresh:'#dc9255',rna:'#bb79a3'};
const c=molecularColors;
const txt=(x,y,v,size=17,anchor='middle',extra='')=>label(x,y,v,size,anchor,`style="fill:#244953" ${extra}`);
const seg=(a,b,color='#6c9692',w=3,extra='')=>`<path d="M${a[0]},${a[1]}L${b[0]},${b[1]}" stroke="${color}" stroke-width="${w}" fill="none" stroke-linecap="round" ${extra}/>`;
const arr=(x,y,xx,yy,color='#6d9890')=>seg([x,y],[xx,yy],color,3,'marker-end="url(#bio-arrow)"');
const path=(d,color,w=3,fill='none',extra='')=>`<path d="${d}" stroke="${color}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const dot=(x,y,r=5,fill='#e2ba65',extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const step=(p,n)=>Math.min(n-1,Math.floor(Math.max(0,p)*n));
const clamp=n=>Math.max(0,Math.min(1,n));
const card=(x,y,w,h,title)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="20" fill="#eef7f2" stroke="#b0c9bf"/>${txt(x+w/2,y+29,title,16)}`;
const defs=`<defs>
 <linearGradient id="mol-glass" x2=".75" y2=".1"><stop stop-color="#d7edf0" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity=".15"/><stop offset=".8" stop-color="#82adb3" stop-opacity=".28"/><stop offset="1" stop-color="#527e88" stop-opacity=".55"/></linearGradient>
 <linearGradient id="mol-membrane" x2=".25" y2="1"><stop stop-color="#d0e1ac"/><stop offset=".45" stop-color="#97c6ab"/><stop offset="1" stop-color="#4b8b85"/></linearGradient>
 <radialGradient id="mol-protein" cx=".3" cy=".25"><stop stop-color="#ffe9ab"/><stop offset=".6" stop-color="#d5b86c"/><stop offset="1" stop-color="#9c7b44"/></radialGradient>
 <radialGradient id="mol-ribo"><stop stop-color="#e4d8a5"/><stop offset=".7" stop-color="#bba273"/><stop offset="1" stop-color="#8b7254"/></radialGradient>
 <radialGradient id="mol-atom" cx=".3" cy=".2"><stop stop-color="#fff" stop-opacity=".8"/><stop offset=".4" stop-color="#fff" stop-opacity=".1"/><stop offset="1" stop-color="#244953" stop-opacity=".25"/></radialGradient>
 </defs>`;
function shell(body,title){return svg(defs+`<rect x="18" y="18" width="864" height="484" rx="24" fill="#f5f8ef"/>`+body,title);}
function atom(x,y,r,fill,extra=''){return dot(x,y,r,fill,extra)+dot(x,y,r,'url(#mol-atom)');}
function ring(x,y,r=9,n=6,rotate=0,fill='none',stroke='#3c6470',extra=''){
 const pts=Array.from({length:n},(_,i)=>{const a=(i/n*2*Math.PI)+rotate;return [x+Math.cos(a)*r,y+Math.sin(a)*r];});
 return `<polygon points="${pts.map(v=>v.join(',')).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.5" ${extra}/>`;
}
export function molecularBase(x,y,b,w=33,h=28){
 const purine=b==='A'||b==='G';
 return `<g data-molecular-base="${esc(b)}"><path d="M${x-w/2},${y}l6,${-h/2}h${w-12}l6,${h/2} -6,${h/2}h${12-w}Z" fill="${c[b]||'#d9ceaf'}" stroke="#436570" stroke-width="1.4"/>${ring(x+(purine?-6:0),y,7,6,0,'none','#345d6880')}${purine?ring(x+7,y,6,5,0,'none','#345d6880'):''}${txt(x,y+5,b,15)}</g>`;
}
function sugar(x,y,r=11,extra='',ribose=false) {return ring(x,y,r,5,-Math.PI/2,'#b0d6be','#608d79',`${ribose?'data-ribose':'data-deoxyribose'}="true" ${extra}`)+(ribose?txt(x+r+5,y+r+3,'OH',6):'');}
function phosphate(x,y,extra=''){return dot(x,y,7.5,'#e8bb67',`stroke="#a57e43" stroke-width="1.3" data-phosphate="true" ${extra}`)+dot(x-2,y-2,2,'#fff5c8');}
export function molecularStrand(seq,x,y,space=46,{prime='5′',end='3′',color=c.old,count=seq.length,backboneOffset=-29,letters=true,ribose=false}={}){
 const n=Math.min(seq.length,Math.max(0,count));if(!n)return '';
 let s='';const by=y+backboneOffset;
 s+=seg([x-14,by],[x+(n-1)*space+14,by],color,4);
 for(let i=0;i<n;i++){
  const xx=x+i*space;s+=seg([xx,by],[xx,y],color,2)+sugar(xx,by,9,'',ribose);
  if(i<n-1)s+=phosphate(xx+space/2,by);
  s+=letters?molecularBase(xx,y,seq[i],Math.min(space-5,34),25):dot(xx,y,5,c[seq[i]]);
 }
 s+=prime==='5′'?phosphate(x-21,by):txt(x-23,by+4,'OH',10);
 s+=end==='5′'?phosphate(x+(n-1)*space+21,by):txt(x+(n-1)*space+24,by+4,'OH',10);
 return s+txt(x-48,by+5,prime,18)+txt(x+(n-1)*space+49,by+5,end,18);
}
export function enzyme(x,y,name,kind='poly',size=1){
 const outlines={poly:'M-44,-25Q-58,-65 -10,-62Q26,-76 53,-35Q75,-5 44,27Q6,50 -26,30Q-66,16 -44,-25Z',helicase:'M-42,-28L0,-55L43,-29L43,23L0,49L-42,23Z',ligase:'M-41,-33Q-2,-64 37,-25L15,-2L44,29Q0,64 -42,29L-18,-3Z',nuclease:'M-48,-15Q-45,-54 0,-48Q49,-51 50,-10L19,0L42,34Q3,66 -40,34L-15,3Z'};
 let d=`<g transform="translate(${x} ${y}) scale(${size})" data-enzyme="${kind}">`+path(outlines[kind]||outlines.poly,'#94794c',2.5,'url(#mol-protein)');
 for(let i=0;i<14;i++){const a=i*2.4,rr=20+(i%3)*7;d+=path(`M${Math.cos(a)*rr-7},${Math.sin(a)*rr}q8,-9 15,1`,'#8c774d',1.4);}
 return d+txt(0,7,name,12)+'</g>';
}
export function microbe(x,y,w=190,h=110,{capsule=false,dead=false,labelText='',plasmids=false}={}){
 let d=`<g transform="translate(${x} ${y})" data-specimen="bacterium">`;
 if(capsule)d+=`<rect x="${-w/2-9}" y="${-h/2-9}" width="${w+18}" height="${h+18}" rx="${h/2+9}" fill="#deafd1" fill-opacity=".35" stroke="#b787ab" stroke-width="3"/>`;
 d+=`<rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="${h/2}" fill="url(#mol-membrane)" stroke="#467e78" stroke-width="3.2"/>`;
 d+=`<rect x="${-w/2+7}" y="${-h/2+7}" width="${w-14}" height="${h-14}" rx="${h/2-7}" fill="#dbe6bc" fill-opacity=".55" stroke="#91ae79"/>`;
 for(let i=0;i<22;i++){const xx=-w*.33+(i%8)*w*.087,yy=-h*.27+Math.floor(i/8)*h*.23;d+=dot(xx,yy,1.8,'#709283');}
 d+=path(`M${-w*.22},0q${w*.09},${-h*.43} ${w*.18},0t${w*.18},0q${-w*.07},${h*.4} ${-w*.18},0t${-w*.18},0Z`,c.old,2.8);
 if(plasmids)d+=`<ellipse cx="${w*.27}" cy="${-h*.18}" rx="${w*.08}" ry="${h*.13}" fill="none" stroke="${c.rna}" stroke-width="3"/><ellipse cx="${w*.34}" cy="${h*.22}" rx="${w*.05}" ry="${h*.09}" fill="none" stroke="${c.rna}" stroke-width="2"/>`;
 for(let i=0;i<6;i++){const xx=-w*.27+i*w*.11;d+=seg([xx,-h/2],[xx-5,-h/2-8],'#688e7f',1.3);}
 if(dead)d+=path(`M${-w*.3},${-h*.3}L${w*.3},${h*.3}M${w*.3},${-h*.3}L${-w*.3},${h*.3}`,'#ae6273',4);
 return d+(labelText?txt(0,h/2+29,labelText,15):'')+'</g>';
}
export function ribosomeBody(x=465,y=255,scale=1,{apart=0,sites=true}={}){
 let d=`<g transform="translate(${x} ${y}) scale(${scale})" data-specimen="ribosome">`;
 d+=path(`M-182,59Q-213,8 -176,-54Q-153,-123 -73,-127Q-34,-164 10,-143Q94,-173 149,-119Q214,-71 192,-11L175,52Q114,74 39,63L-27,65Q-105,81 -182,59Z`,'#88724f',3,'url(#mol-ribo)',`transform="translate(0 ${-apart})"`);
 for(let i=0;i<58;i++){const xx=-153+(i%10)*33,yy=-92+Math.floor(i/10)*24;if(((xx/178)**2+(yy/143)**2)<1.18)d+=path(`M${xx-8},${yy}q12,-15 22,0t14,9`,'#927b56',1.3,'none',`opacity=".6" transform="translate(0 ${-apart})"`);}
 d+=path(`M-163,134Q-120,196 -37,187Q5,214 65,186Q145,188 176,139L154,117H-147Z`,'#608b7c',3,'#a7c3a1',`transform="translate(0 ${apart})"`);
 for(let i=0;i<15;i++)d+=path(`M${-125+i*18},${151+(i%3)*7}q7,-17 15,0`,'#638f7f',1.5,'none',`transform="translate(0 ${apart})"`);
 d+=path('M-148,114Q-24,100 157,114','#e7edcb',10);
 if(sites)d+=txt(-75,-105,'P',22)+txt(50,-105,'A',22);
 return d+'</g>';
}
export function transferRNA(x,y,{anti='UAC',amino='Met',scale=.75,cargo=true,color=c.rna,showEnds=false,extended=false}={}){
 let d=`<g transform="translate(${x} ${y}) scale(${scale})" data-specimen="tRNA">`;
 const bottom=extended?140:100,shape=`M-12,-100V-48C-32,-48 -35,-60 -55,-60C-97,-60 -97,-10 -60,-10C-38,-10 -30,-25 -14,-15V35C-55,${bottom-58} -48,${bottom-9} 0,${bottom}C48,${bottom-9} 55,${bottom-58} 14,35V-15C30,-25 38,-10 60,-10C97,-10 97,-60 55,-60C35,-60 32,-48 12,-48V-100`;
 d+=path(shape,'#775d81',10,'#d9bfd5')+path(shape,color,5);
 for(let i=0;i<5;i++)d+=seg([-10,-86+i*9],[10,-86+i*9],'#638e89',2);
 for(let i=0;i<4;i++)d+=seg([-12,3+i*8],[12,3+i*8],'#638e89',2);
 for(let i=0;i<19;i++){const a=i/19*Math.PI*2;d+=dot(Math.cos(a)*26,bottom-32+Math.sin(a)*25,2,'#ad7c9b');}
 d+=txt(0,bottom-12,anti,20)+txt(27,-80,'CCA',12);
 if(showEnds)d+=txt(-33,-108,'5′',15)+txt(45,-110,'3′',15);
 if(cargo)d+=seg([12,-100],[12,-115],'#94794e',3)+atom(12,-132,22,'#e5b367')+txt(12,-127,amino,12);
 return d+'</g>';
}
export function peptide(x,y,aminos,tilt=0){return `<g data-peptide-anchor="${aminos.at(-1)||''}" data-peptide-length="${aminos.length}">`+[...aminos].reverse().map((a,i)=>{
 const dx=j=>j===0?0:Math.sin(j*.7+tilt)*14,xx=x+dx(i),yy=y-i*33;
 return(i?seg([x+dx(i-1),y-(i-1)*33],[xx,yy],'#8d896b',4):'')+atom(xx,yy,17,['#e2b15e','#8dbfa8','#8cb6d0','#cc94b5'][i%4],`data-amino="${a}"`)+txt(xx,yy+4,a,9);
 }).join('')+'</g>';}

function drawHelix(s,p){
 const comp=complementDNA(s.seq),pts=[[],[]],units=[];let d=txt(450,55,s.flat?'الأزواج إلى الداخل والعمود السكري الفوسفاتي إلى الخارج':'لولب مزدوج — منظور فراغي تعليمي',20);
 for(let i=0;i<s.seq.length;i++){const x=140+i*68,a=s.flat?65:65*Math.cos(i*.8+p*.9),y1=260-a,y2=260+a,side=a>=0?-1:1,b1=y1+side*36,b2=y2-side*36;pts[0].push([x,b1]);pts[1].push([x,b2]);units.push([x,y1,y2,b1,b2,s.seq[i],comp[i]]);}
 for(let k=0;k<2;k++){
  d+=`<polyline points="${pts[k].map(a=>a.join(',')).join(' ')}" fill="none" stroke="${k?c.rna:c.old}" stroke-width="5"/>`;
  for(let i=0;i<pts[k].length-1;i++)d+=phosphate((pts[k][i][0]+pts[k][i+1][0])/2,(pts[k][i][1]+pts[k][i+1][1])/2);
 }
 for(const [x,y1,y2,b1,b2,a,b]of units){
  const sign=y2>y1?1:-1;if(s.bonds)for(let k=0;k<(['C','G'].includes(a)?3:2);k++)d+=seg([x-4+k*4,y1+sign*15],[x-4+k*4,y2-sign*15],'#829b8b',1.6,'stroke-dasharray="3 4" data-hydrogen-bond="true"');
  for(const [yy,by]of[[y1,b1],[y2,b2]])d+=seg([x,yy],[x,by],'#72948c',2)+sugar(x,by);
  d+=molecularBase(x,y1,a,32,24)+molecularBase(x,y2,b,32,24);
 }
 d+=seg([110,pts[0][0][1]],[140,pts[0][0][1]],c.old,4)+seg([752,pts[1].at(-1)[1]],[782,pts[1].at(-1)[1]],c.rna,4)+phosphate(110,pts[0][0][1],'data-dna-end="5-top"')+phosphate(782,pts[1].at(-1)[1],'data-dna-end="5-bottom"');
 d+=txt(107,pts[1][0][1]+5,'OH',11)+txt(790,pts[0].at(-1)[1]+5,'OH',11)+txt(75,pts[0][0][1]+5,'5′',22)+txt(75,pts[1][0][1]+5,'3′',22)+txt(835,pts[0].at(-1)[1]+5,'3′',22)+txt(835,pts[1].at(-1)[1]+5,'5′',22);
 if(s.components)d+=ring(272,99,11,5,-Math.PI/2,'#b0d6be','#608d79')+txt(326,105,'سكر',15)+dot(425,99,8,'#e8bb67')+txt(482,105,'فوسفات',15)+txt(650,105,'قواعد حلقية متكاملة',15);
 return shell(d+txt(450,426,'A–T رابطتان ؛ G–C ثلاث روابط',18)+txt(450,467,'5′ فوسفات — 3′ مجموعة OH حرة — لا يبدل الالتواء ترتيب القواعد',15),'تركيب جزيئي أصلي للولب المزدوج وأطرافه');
}
function drawEvidence(s,p){
 let d=txt(450,53,s.experiment==='phage'?'مادة تدخل الخلية وغلاف يبقى خارجها':'أدلة المادة الوراثية: المعاملة ثم النتيجة',20);
 if(s.experiment==='phage'){
  const q=clamp((p-.15)/.5),x=310,yy=183;
  d+=microbe(580,290,400,200,{labelText:'خلية بكتيرية مستقبلة'});
  d+=`<g transform="translate(${x} ${yy})">`+path('M0,-85L39,-62L39,-18L0,5L-39,-18L-39,-62Z','#6a847b',4,s.marker==='S'?'#d5b371':'#c2d4c4');
  for(let i=0;i<5;i++)d+=seg([-29+i*14,-61],[-29+i*14,-18],'#698980',1.3);
  d+=path('M0,5V65M-8,15H8M-8,25H8M-8,35H8M-8,45H8M-8,55H8','#5f827e',4)+path('M0,65L-42,102M0,65L42,102M0,65L0,105','#5f827e',3);
  if(q<.95)d+=path(`M-23,${-53+q*68}q15,-22 31,0t-31,16t31,10`,s.marker==='P'?'#d771a4':'#607f9a',3);
  d+='</g>';
  d+=path(`M${315+q*150},${245+q*42}q16,-25 33,0t33,0t33,0`,s.marker==='P'?'#d771a4':'#6a91ad',4);
  if(p>.7)for(let i=0;i<3;i++)d+=path(`M${525+i*50},${260+i%2*50}q15,-22 28,0t28,0`,'#d771a4',2.5);
  d+=txt(220,95,'رأس متعدد الأوجه وذيل وألياف اتصال',16)+txt(575,425,s.marker==='P'?'وسم DNA يتتبع المادة الداخلة والنسخ الجديدة':'وسم البروتين يظل مع الغلاف الخارجي',18)+txt(450,470,'مسار وسم تاريخي توضيحي دون مادة مشعة أو قياس فعلي',15);
 }else{
  const cond={r:{liveR:true},s:{liveS:true},killed:{heatKilledS:true},mix:{liveR:true,heatKilledS:true},dnase:{liveR:true,heatKilledS:true,dnase:true}},r=griffith(cond[s.treatment]),show=p>.45;
  d+=card(45,85,240,350,'العينة قبل المقارنة')+card(335,85,240,350,'سلالة بعد الزرع')+card(625,85,230,350,'استنتاج مع الضوابط');
  d+=path('M86,140V330Q165,374 244,330V140','#749fa2',3,'url(#mol-glass)')+`<ellipse cx="165" cy="140" rx="79" ry="15" fill="#eaf4ed" stroke="#70979a" stroke-width="2"/>`;
  if(['r','mix','dnase'].includes(s.treatment))d+=microbe(137,230,76,42,{labelText:'R'});
  if(['s','killed','mix','dnase'].includes(s.treatment))d+=microbe(199,280,67,38,{capsule:true,dead:s.treatment!=='s',labelText:s.treatment==='s'?'S':'S مقتولة'});
  if(s.treatment==='dnase')d+=enzyme(165,174,'DNase','nuclease',.42);
  d+=arr(287,265,331,265)+arr(577,265,620,265);
  // A killed-only inoculum produces no living colony: never draw a false R outcome.
  if(show&&s.treatment==='killed')d+=path('M371,261Q455,236 540,261Q455,303 371,261Z','#8eada3',2,'#e6efdc')+txt(455,340,'لا بكتيريا حية من هذه المعاملة',15);
  else d+=microbe(455,255,166,93,{capsule:r.liveS&&(show||s.treatment==='s'),labelText:r.liveS&&(show||s.treatment==='s')?'S حية':'R حية'});
  d+=txt(740,215,show?(r.transforms?'حدث التحول':'لم يحدث تحول'):'راقب تطور المقارنة',18)+txt(740,275,show?(r.mouseSurvives?'يبقى الفأر حيًا':'تظهر النتيجة المميتة'):'النتيجة لم تعرض بعد',15)+txt(740,335,show&&r.liveS?'وجود S حية':'قارن بالسلالة الضابطة',15)+txt(450,470,'جريفيث يثبت التحول؛ اختفاء التحول بعد تحليل DNA يحدد مادته',16);
 }
 return shell(d,'أدلة DNA بمعاملات وخلايا وفاج ذي بنية مميزة');
}
function drawReplication(s,p){
 const fork=250+540*p,seq=s.seq,comp=complementDNA(seq),built=[...seq].filter((_,i)=>120+i*80<fork-90).length,joined=p>.98;
 let d=txt(450,52,'يفتح الهيليكاز اللولب؛ ينمو الجديد بإضافة إلى 3′',19);
 d+=path(`M100,140H${fork-90}Q${fork-20},140 ${fork},230H820`,c.old,6)+path(`M100,360H${fork-90}Q${fork-20},360 ${fork},270H820`,c.old,6)+txt(63,145,'3′',20)+txt(850,234,'5′',20)+txt(63,367,'5′',20)+txt(850,276,'3′',20);
 for(let i=0;i<8;i++){const x=120+i*80,q=clamp((x-fork+90)/90),y1=140+90*q,y2=360-90*q;
  d+=molecularBase(x,y1,seq[i])+molecularBase(x,y2,comp[i]);if(x>fork)for(let j=0;j<(['G','C'].includes(seq[i])?3:2);j++)d+=seg([x-4+j*4,y1+15],[x-4+j*4,y2-15],'#8aa395',1.4,'stroke-dasharray="2 3"');
 }
 if(built){
  const endX=120+(built-1)*80;d+=seg([103,198],[endX+17,198],c.fresh,5)+txt(75,204,'5′',17)+txt(endX+43,204,'3′',17)+arr(115,234,Math.max(150,endX),234,c.fresh);
  for(const fragment of laggingFragments(p)){
   const a=120+fragment.indices.at(-1)*80,b=120+fragment.indices[0]*80;
   d+=`<g data-lagging-indices="${fragment.indices.join(',')}" data-growth="5to3-right-to-left">`+seg([a-17,302],[b+17,302],c.fresh,5);
   if(!joined)d+=arr(b+10,275,a-10,275,c.fresh)+txt(a-28,337,'3′',15)+txt(b+30,337,'5′',15);
   for(const i of fragment.indices)d+=molecularBase(120+i*80,302,seq[i]);
   if(s.primers&&!joined)d+=path(`M${b-7},287h22v30h-22Z`,'#886394',1.5,'#bd93c1', 'data-primer="RNA"');d+='</g>';
  }
  if(joined)d+=seg([103,302],[endX+17,302],c.fresh,5)+txt(75,308,'3′',17)+txt(endX+43,308,'5′',17);
  for(let i=0;i<built;i++)d+=molecularBase(120+i*80,198,comp[i]);
  if(joined)for(let i=0;i<built;i++)d+=molecularBase(120+i*80,302,seq[i]);
  d+=enzyme(endX+22,195,s.enzymes?'DNA pol':'','poly',.44);
  if(joined)d+=enzyme(545,306,s.enzymes?'ليجيز':'','ligase',.48);
 }
 d+=enzyme(fork,250,s.enzymes?'هيليكاز':'','helicase',.59)+txt(450,417,joined?'إزالة البوادئ واستبدالها ثم غلق الوصلات':'قائد مستمر مع اتجاه الشوكة — قطع متأخرة بعيدًا عنها',18)+txt(450,468,'أزرق: قالب قديم — برتقالي: جديد — بنفسجي: بادئ RNA',15);
 return shell(d,'تضاعف شبه محافظ مع شوكة وقائد وقطع أوكازاكي');
}
export function laggingFragments(p){
 const fork=250+540*clamp(p),result=[];
 for(let start=0;start<8;start+=3){
  const end=Math.min(7,start+2),endX=120+end*80;
  if(fork<endX+45)continue;
  const total=end-start+1,count=Math.min(total,1+Math.floor((fork-endX-45)/20));
  result.push({indices:Array.from({length:count},(_,i)=>end-i)});
 }
 return result;
}
function drawRepair(s,p){
 const top='AGCTTAGC',proper=complementDNA(top),bad=proper[s.index]==='A'?'G':'A',k=step(p,4),x=180+s.index*75;
 let d=txt(450,54,['تعرف إنزيمات الإصلاح على عدم التكامل','إزالة النيوكليوتيدة المعيبة وفتح فجوة','بوليمريز يملأ الفجوة حسب القالب','إنزيم ربط يغلق العمود الفوسفاتي'][k],19);
 if(s.show)d+=molecularStrand(top,180,166,75,{prime:'3′',end:'5′',backboneOffset:-31});
 for(let i=0;i<8;i++){
  const xx=180+i*75;if(i===s.index&&k===1)continue;
  d+=molecularBase(xx,323,i===s.index&&k<2?bad:proper[i])+seg([xx,336],[xx,354],c.fresh,2)+sugar(xx,354,9);
  if(i<7)d+=phosphate(xx+37.5,354);
  if(i<7&&!(k===1&&(i===s.index-1||i===s.index)))d+=seg([xx+12,354],[xx+63,354],c.fresh,4);
 }
 d+=txt(130,359,'5′',20)+txt(755,359,'3′',20)+path(`M${x-27},298h54v50h-54Z`,k<2?'#c96d8e':'#7bae8f',2.5,'none');
 d+=enzyme(x,250,['تعرف','إزالة','ملء','ربط'][k],k<2?'nuclease':k===2?'poly':'ligase',.65);
 if(k===1)d+=molecularBase(x+65,250,bad)+arr(x+30,278,x+55,256,'#c96d8e');
 d+=txt(450,430,s.show?'القالب المقابل يحفظ ترتيب القواعد اللازمة للإصلاح':'إخفاء القالب للعرض لا يلغي دوره في العملية',18)+txt(450,470,'الاستئصال محلي؛ لا يحذف الجزيء كله ولا يضمن إصلاح كل تلف',15);
 return shell(d,'منطقة إصلاح جزيئية تظهر الاستئصال والملء والربط');
}
function nucleosome(x,y,scale=1){let d=`<g transform="translate(${x} ${y}) scale(${scale})">`;
 for(let i=0;i<8;i++)d+=atom(Math.cos(i*Math.PI/4)*21,Math.sin(i*Math.PI/4)*16,18,i%2?'#b490b6':'#c3a6c3');
 d+=path('M-45,-2C-46,-44 48,-42 46,0S-46,41 -44,-4S48,-35 45,8',c.old,5);return d+'</g>';}
function drawPackaging(s,p){
 let d=txt(450,53,s.view==='bacteria'?'DNA دائري مستقل عن غلاف نووي':s.view==='nucleus'?'DNA خطي منظم داخل غلاف نووي':'نفس الجزيء، مستويات مختلفة من التنظيم',20);
 if(s.view==='bacteria')d+=microbe(450,258,610,245,{plasmids:true})+txt(450,424,'الكروموسوم البكتيري الدائري وبلازميدات أصغر',18)+txt(450,468,'DNA دائري أيضًا في الميتوكوندريا والبلاستيدات',16);
 else if(s.view==='nucleus'){
  d+=`<ellipse cx="450" cy="260" rx="280" ry="155" fill="#e7cee1" stroke="#927298" stroke-width="10"/><ellipse cx="450" cy="260" rx="267" ry="143" fill="none" stroke="#b695b4" stroke-width="3"/>`;
  for(let i=0;i<18;i++){const a=i/18*Math.PI*2,x=450+277*Math.cos(a),y=260+153*Math.sin(a);d+=`<ellipse cx="${x}" cy="${y}" rx="11" ry="7" fill="#f2e9d9" stroke="#927298" stroke-width="2" transform="rotate(${a*180/Math.PI} ${x} ${y})"/>`;}
  for(let i=0;i<9;i++){const x=245+(i%4)*115,y=195+Math.floor(i/4)*65;d+=path(`M${x-18},${y}q25,-40 50,0t50,3`,c.old,3)+nucleosome(x+28,y,.54);}
  d+=txt(450,464,'ثقوب الغلاف وإتاحة الكروماتين للنسخ — نسب تعليمية',16);
 }else{
  const level=s.level;d+=txt(450,95,['لولب مزدوج','التفاف DNA حول بروتينات هستونية','تراص النيوكليوسومات وحلقات','تكثف الكروماتين','كروماتيد كثيف'][level],18);
  if(level===0){for(let i=0;i<25;i++){const x=130+i*27,a=Math.sin(i*.43+p*.5)*50;d+=seg([x,260-a],[x,260+a],c['ATGC'[i%4]],3)+dot(x,260-a,5,c.old)+dot(x,260+a,5,c.rna);}}
  else if(level===1){d+=path('M90,260Q170,200 250,260T410,260T570,260T730,260T820,260',c.old,4);for(let i=0;i<5;i++)d+=nucleosome(145+i*150,260,.95);}
  else if(level===2){for(let i=0;i<17;i++){const a=i*.85,x=150+i*36,y=260+Math.sin(a+p*.3)*35;d+=nucleosome(x,y,.55);if(i)d+=seg([x-29,y],[x-22,y-11],c.old,3);}}
  else if(level===3){for(let i=0;i<7;i++){const x=230+i*72;d+=path(`M${x},350C${x-63},280 ${x-38},125 ${x+4},155C${x+53},210 ${x+45},305 ${x},350`,'#aa8bad',15);for(let j=0;j<8;j++)d+=nucleosome(x+Math.sin(j*.8)*28,175+j*20,.2);}}
  else{d+=path('M420,145Q458,205 450,254Q449,300 490,376','#957399',63);for(let i=0;i<36;i++)d+=path(`M${420+i*1.6-27},${153+i*6}q34,-20 58,4`,'#c4a8c3',3);d+=txt(450,408,'كروماتيد واحد؛ لا يعني الرسم اختفاء DNA',16);}
  d+=txt(450,455,'التكثيف ينظم الفراغ ويحفظ تتابع DNA؛ تنفك مناطق عند النسخ',16);
 }
 return shell(d,'تنظيم DNA ببكتيريا أو نواة ونيوكليوسومات أصلية');
}
function drawGenome(s,p){
 const keys=['promoter','gene','noncoding','rrna','rrna','rrna','trna'],q=genomeSegments(s.region);let d=txt(450,54,'الجينوم: جينات مشفرة ووظيفية ومناطق تنظيمية وغير مشفرة',19);
 for(let i=0;i<7;i++){const x=100+i*107,on=keys[i]===s.region;d+=path(`M${x-32},170q16,-22 33,0t33,0M${x-32},195q16,22 33,0t33,0`,on?c.fresh:c.old,on?5:3);for(let j=0;j<4;j++)d+=seg([x-27+j*16,171],[x-27+j*16,194],on?'#bb8b4d':'#9ab6a4',1.5);d+=txt(x,135,{promoter:'محفز',gene:'جين',noncoding:'غير مشفر',rrna:'rRNA',trna:'tRNA'}[keys[i]],14);if(on)d+=path(`M${x-45},111h90v110h-90Z`,'#d5a052',2,'none');}
 if(q.transcribed){
  d+=arr(450,230,450,275);const n=Math.max(1,Math.floor(p*9));d+=molecularStrand('AUGCCGUAA'.slice(0,n),220,325,56,{color:c.rna,ribose:true});
  if(q.translated)d+=ribosomeBody(625,265,.35,{sites:false})+peptide(630,250,['Met','Pro'],p);
  else if(s.region==='trna')d+=transferRNA(720,331,{scale:.5,cargo:false});
  else d+=path('M640,294q25,-45 50,0t50,0t-20,40t-48,-5t-20,30',c.rna,5);
  d+=txt(450,422,q.translated?'mRNA يحمل شفرة تقرأ إلى سلسلة بروتينية':'RNA وظيفي: الناتج ليس بروتينًا',19);
 }else d+=enzyme(450,310,s.region==='promoter'?'بدء النسخ':'تنظيم','poly',.8)+txt(450,417,s.region==='promoter'?'يرتبط بدء النسخ بالمحفز؛ المحفز ليس شفرة بروتين':'عدم تشفير بروتين لا يعني انعدام كل وظيفة',19);
 return shell(d+txt(450,470,'التكرار يخدم وفرة بعض النواتج؛ كمية DNA وحدها لا تقيس تعقيد الكائن',15),'خريطة جزيئية لمناطق DNA ومسارات نواتجها');
}
function chromosomeStrip(seq,y,{highlight=true}={}){
 let d='';for(let i=0;i<seq.length;i++){const b=seq[i],x=128+i*77,col=['#89b9c8','#b694c0','#e1b875','#91bda6','#d297a7'][b.charCodeAt(0)-65];d+=path(`M${x-34},${y-23}Q${x-44},${y} ${x-34},${y+23}H${x+32}Q${x+43},${y} ${x+32},${y-23}Z`,'#7c7587',2,col)+txt(x,y+6,b,20);for(let j=0;j<5;j++)d+=seg([x-24+j*12,y-18],[x-24+j*12,y+18],'#fff',1,'opacity=".3"');}return d;
}
function drawMutation(s,p){
 let d=txt(450,54,'حدد موضع التغير ثم قارِن المادة قبل التغير وبعده',20);
 if(s.level==='gene'){
  const seq='ATGCCGTA',out=mutateDNA(seq,s.kind,s.index,s.base);d+=molecularStrand(seq,150,180,75)+arr(450,234,450,286)+molecularStrand(out,150,352,75,{color:c.fresh});
  const xx=150+s.index*75;
  d+=path(`M${xx-25},118h50v93h-50Z`,'#ca7894',2,'none')+path(`M${xx-25},293h50v91h-50Z`,'#ca7894',2,'none');
  if(p>.1&&p<.8)d+=molecularBase(xx+75*Math.sin(p*Math.PI),245,s.kind==='delete'?seq[s.index]:s.base,28,22);
  d+=txt(450,438,s.kind==='substitute'?'استبدال: قد يبقى الطول ثابتًا':s.kind==='insert'?'إضافة: طول جديد وترتيب تالٍ متغير':'حذف: تختفي قاعدة من التسلسل',19);
 }else if(s.level==='chromosome'){
  d+=chromosomeStrip('ABCDE',177)+arr(450,232,450,287)+chromosomeStrip(chromosomeMutation('ABCDE',s.chrom,1,4),352)+txt(450,438,s.chrom==='inversion'?'انقلاب المقطع BCD: اتجاه ترتيب المقطع ينعكس 180°':'يتغير عدد نسخ المقطع؛ الحروف علامات تعليمية',18);
 }else{
  d+=`<ellipse cx="450" cy="160" rx="75" ry="55" fill="#d3b8cf" stroke="#99779d" stroke-width="3"/>`+chromosomeStrip('B',160)+txt(450,246,'خلية تحمل تغيرًا')+arr(425,215,265,310)+arr(475,215,635,310);
  if(s.path==='branch'){
   d+=path('M250,408V322M250,363Q199,317 188,360Q205,393 250,363M250,345Q295,302 313,340Q293,375 250,345','#7b9a65',5,'#a2c28b')+path('M640,408V322M640,363Q589,317 578,360Q595,393 640,363M640,345Q685,302 703,340Q683,375 640,345','#7b9a65',5,'#a2c28b');
  }else{d+=microbe(255,350,180,85,{labelText:s.path==='gamete'?'مشيج مشارك في الإخصاب':'نسل خلايا الجسم'})+microbe(645,350,180,85,{labelText:s.path==='gamete'?'نسل قد يرث التغير':'لا انتقال لازم إلى النسل'});}
  d+=txt(450,458,s.path==='branch'?'قد يحفظ التغير الجسمي في إكثار الغصن خضريًا':'الانتقال يعتمد على نوع الخلية وطريق التكاثر',17);
 }
 return shell(d,'تغير موضعي في DNA أو مقاطع صبغية ومسارات الانتقال');
}

function drawProtein(s,p){
 let d=txt(450,53,'المجموعة R تميز الوحدات؛ الرابطة الببتيدية تصل الأحماض الأمينية',19);
 const aa=(x,y,r)=>{
  let a=atom(x,y,16,'#777f88')+atom(x-65,y,14,'#78a0c5')+atom(x+64,y,15,'#8e8d82')+atom(x,y-57,10,'#f2eee1')+atom(x,y+60,15,'#c0a66f');
  a+=seg([x-16,y],[x-51,y],'#798783',4)+seg([x+16,y],[x+49,y],'#798783',4)+seg([x,y-16],[x,y-47],'#798783',4)+seg([x,y+16],[x,y+45],'#798783',4);
  return a+txt(x,y+5,'C',11)+txt(x-65,y+5,'NH₂',11)+txt(x+65,y+5,'COOH',10)+txt(x,y-54,'H',10)+txt(x,y+65,r,12);
 };
 d+=aa(185,215,s.r)+txt(185,345,'بنية الوحدة المشتركة',16)+arr(315,217,376,217);
 const pts=[];for(let i=0;i<s.units;i++){
  const fold=s.fold?clamp(p*1.7):0,lx=420+i*35,fx=632+Math.cos(i*1.7)*104,ly=242+Math.sin(i*.6+p*2)*8,fy=251+Math.sin(i*1.7)*99,x=lx+(fx-lx)*fold,y=ly+(fy-ly)*fold;pts.push([x,y]);
  if(i)d+=seg(pts[i-1],[x,y],'#8f9180',5);
  d+=atom(x,y,12,['#e0b468','#84b5aa','#7caac2','#bd91ae'][i%4]);
  const angle=i*.85;d+=seg([x,y],[x+Math.cos(angle)*22,y+Math.sin(angle)*22],'#839383',2)+atom(x+Math.cos(angle)*27,y+Math.sin(angle)*27,7,'#d8c7b5');
 }
 d+=txt(625,390,s.fold?'طي فراغي مع بقاء ترتيب الوحدات':'سلسلة مفتوحة تنمو بروابط ببتيدية',18)+txt(625,425,`${Math.max(0,s.units-1)} رابطة ببتيدية — ${Math.max(0,s.units-1)} جزيء ماء في التكوين`,17)+txt(450,470,'الألوان ومواضع الذرات تعليمية؛ لا تمثل بنية بروتين محدد',15);
 return shell(d,'وحدة حمض أميني وسلسلة جزيئية ذات مجموعات جانبية قابلة للطي');
}
function drawForms(s,p){
 let d=txt(450,53,`بنية ${s.kind} تخدم وظيفة محددة`,20);
 if(s.kind==='tRNA'){
  d+=transferRNA(450,276,{scale:1.15,showEnds:true});
  if(s.details)d+=txt(180,127,'طرف 3′ يحمل الحمض الأميني',17)+arr(310,135,464,125)+txt(715,408,'مضاد الكودون 3′→5′',17)+arr(640,395,466,375)+txt(185,313,'شريط واحد يطوى ويتزاوج داخليًا',16)+arr(315,303,390,275);
 }else if(s.kind==='mRNA'){
  d+=molecularStrand('AUGUUUCCCUAG',180,270,45,{color:c.rna,ribose:true})+atom(105,241,23,'#8fbca6')+txt(105,247,'5′',15)+path('M740,242q19,-14 38,0t38,0t30,0',c.rna,5)+txt(807,216,'A…A',14);
  if(s.details)d+=txt(212,170,'AUG بدء',17)+arr(212,183,212,222)+txt(633,170,'UAG وقف',17)+arr(633,183,633,222)+txt(450,373,'منطقة قراءة تنتهي قبل ذيل عديد الأدينين',20)+txt(450,420,'الذيل مختصر؛ ليس جزءًا مترجمًا إلى أحماض أمينية',17);
 }else{
  d+=ribosomeBody(450,278,.82,{apart:15*(.5+.5*Math.sin(p*Math.PI)),sites:false});
  d+=path('M338,204q23,-33 37,0t33,-3t33,0t33,-4t33,0',c.rna,4);
  if(s.details)d+=txt(450,106,'rRNA يشارك في بناء الوحدتين مع البروتينات',18)+txt(450,466,'النوية: تجميع المكونات في حقيقيات النواة',17);
 }
 return shell(d,'أشكال RNA مميزة: رسول خطي وناقل مطوي وريبوسومي ضمن وحدتين');
}
function drawTranscription(s,p){
 const t=s.template,rna=transcribe(t),n=Math.min(rna.length,Math.floor(p*(rna.length+1))),space=590/(rna.length-1),px=150+Math.max(0,n-1)*space;
 let d=txt(450,51,'نسخ جين محدد: قراءة القالب 3′→5′ وإطالة RNA عند 3′',19);
 d+=molecularStrand(complementDNA(t),150,122,space,{backboneOffset:-25})+molecularStrand(t,150,206,space,{prime:'3′',end:'5′',backboneOffset:28});
 for(let i=0;i<t.length;i++)if(Math.abs(150+i*space-px)>45){const x=150+i*space,bonds=['G','C'].includes(t[i])?3:2;for(let j=0;j<bonds;j++)d+=seg([x-4+j*4,136],[x-4+j*4,191],'#8eaa98',1.3,'stroke-dasharray="2 4"');}
 d+=path(`M${px-43},121Q${px-65},160 ${px-43},207M${px+43},121Q${px+65},160 ${px+43},207`,'#a7b28f',2)+enzyme(px,186,'RNA pol','poly',.72);
 if(n)d+=molecularStrand(rna,150,333,space,{count:n,color:c.rna,backboneOffset:25,ribose:true});
 d+=arr(px,247,px,298,c.rna)+txt(450,407,s.cell==='euk'?(n===rna.length?'تكتمل الرسالة أولًا ثم تعبر ثقوب الغلاف النووي':'داخل النواة: يتقدم النسخ قبل تصدير الرسالة'):'في أوليات النواة يمكن بدء الترجمة قبل اكتمال النسخ',18);
 if(s.cell==='pro'&&n>=3)d+=ribosomeBody(180+Math.min(370,p*400),328,.25,{sites:false});
 d+=txt(450,469,'القواعد المكملة: A→U ؛ T→A ؛ G→C ؛ C→G — زمن رمزي',16);
 return shell(d,'بوليمريز ونافذة نسخ وشريط RNA نامٍ ذو طرف 3′ واضح');
}
function drawCode(s,p){
 const item=readCodon(s.codon),tr=translateRNA(s.message),codon=tr.codons[s.index];let d=txt(450,54,'كل ثلاث قواعد متتابعة من 5′→3′ تعين كودونًا',20);
 d+=molecularStrand(s.codon,270,160,90,{color:c.rna,ribose:true})+arr(545,140,635,140)+txt(724,147,item.stop?'وقف':item.amino,23);
 if(item.stop)d+=enzyme(450,285,'عامل إطلاق','ligase',.9)+txt(450,365,'لا ناقل يحمل حمضًا أمينيًا لكودون الوقف',18);
 else d+=transferRNA(450,278,{anti:item.anticodon,amino:item.amino,scale:.66})+txt(650,300,'مضاد الكودون',16)+txt(650,328,`3′-${item.anticodon}-5′`,17);
 for(let i=0;i<tr.codons.length;i++){const x=170+i*180,on=i===s.index;d+=`<rect x="${x-64}" y="398" width="128" height="48" rx="13" fill="${on?'#e6bf72':'#cee1d0'}" stroke="${on?'#b3823c':'#96b2a2'}" stroke-width="${on?3:1}"/>`+txt(x,428,tr.codons[i].codon,22);}
 d+=txt(450,482,`النافذة ${codon.codon} : ${codon.stop?'وقف دون إضافة':codon.amino} — الجدول للاطلاع`,17);
 return shell(d,'مطابقة جزيئية للكودون ومضاده ونافذة قراءة الرسالة');
}
export function translationFrame(s,p){
 const t=translateRNA(s.message),n=t.aminoAcids.length,stepValue=p*(n+1),index=Math.min(n,Math.floor(stepValue)),local=stepValue-index,stop=index===n,sub=Math.min(2,Math.floor(local*3));
 return {t,n,index,local,stop,sub,active:t.codons[Math.min(index,n)]};
}
function drawTranslation(s,p){
 const {t,n,index:k,local,stop,sub,active}=translationFrame(s,p);
 if(s.view==='poly'){
  let d=txt(450,55,'عديد الريبوسوم: وحدات مستقلة تقرأ الرسالة نفسها',20)+molecularStrand(s.message,115,358,55,{color:c.rna,backboneOffset:23,ribose:true});
  // The ribosome closer to the 3′ end has translated more codons, so its chain is longer.
  for(let i=0;i<3;i++){const x=180+i*220+p*55;d+=ribosomeBody(x,290,.35,{sites:false})+peptide(x,238,t.aminoAcids.slice(0,Math.min(n,i+1)),p);}
  return shell(d+txt(450,452,'كل سلسلة متصلة بريبوسومها؛ القراءة على الرسالة نحو 3′',18),'عديد ريبوسومات تفصيلي وسلاسل مستقلة على mRNA واحد');
 }
 let d=txt(450,48,stop?'الإنهاء: عامل إطلاق ثم تحرير السلسلة':k===0?'البدء: ناقل الميثيونين عند P':['استقبال ناقل مكمل عند A','تكوين الرابطة ونقل السلسلة إلى A','انتقال الناقل الحامل إلى P وخروج الفارغ'][sub],19);
 d+=ribosomeBody(465,255,1,{apart:stop?clamp(local-.45)*65:0});
 d+=seg([80,385],[820,385],c.rna,5)+txt(58,391,'5′',19)+txt(845,391,'3′',19);
 const offset=k===0?0:k-1+(sub===2&&!stop?local*3-2:0);
 for(let i=0;i<t.codons.length;i++){const x=390+(i-offset)*125;for(let j=0;j<3;j++)d+=molecularBase(x+(j-1)*30,385,t.codons[i].codon[j],28,29);}
 if(stop){
  d+=enzyme(515,248,'RF','ligase',.55)+peptide(390-80*local,170-70*local,t.aminoAcids,local);
 }else if(k===0)d+=transferRNA(390,278,{anti:active.anticodon,amino:'Met',scale:.75,extended:true});
 else{
  const prev=t.codons[k-1],arr=t.aminoAcids.slice(0,k),incomingX=sub===0?680-165*Math.min(1,local*3):sub===2?515-125*(local*3-2):515,carrierY=278;
  d+=transferRNA(sub===2?390-180*(local*3-2):390,carrierY,{anti:prev.anticodon,amino:prev.amino,scale:.75,cargo:false,extended:true});
  d+=transferRNA(incomingX,carrierY-(sub===0?(1-local*3)*110:0),{anti:active.anticodon,amino:active.amino,scale:.75,cargo:sub===0,extended:true});
  const chainX=(sub===0?390:incomingX)+9,chainY=carrierY-99;
  d+=seg([chainX,carrierY-75],[chainX,chainY],'#8d896b',3)+peptide(chainX,chainY,sub===0?arr:[...arr,active.amino],p);
 }
 return shell(d+txt(450,486,stop?'كودون الوقف لا يضيف حمضًا أمينيًا؛ تنفصل الوحدتان':'الشريط 5′→3′؛ مضاد الكودون المقابل 3′→5′؛ السلسلة مرتبطة بآخر حمض مضاف',15),'ريبوسوم جزيئي بوحدتين ومواقع ونواقل وسلسلة تتبع مراحل الترجمة');
}
function hybridSequences(s){const a='AGCTTAGCAT',expected=s.type==='RNA'?transcribe(a):complementDNA(a),b=s.sample==='complete'?expected:s.sample==='partial'?expected.slice(0,3)+(expected[3]==='A'?'G':'A')+expected.slice(4,7)+(expected[7]==='C'?'T':'C')+expected.slice(8):'AAAAAAAAAA';return {a,b:s.type==='RNA'?b.replaceAll('T','U'):b,expected};}
function drawHybrid(s,p){
 const {a,b,expected}=hybridSequences(s),gap=s.condition==='hot'?78+60*p:138-60*p;let d=txt(450,53,'مجس معلوم يتزاوج مع المواضع المكملة في عينة مفردة',19);
 d+=path('M82,105H817V388Q450,426 82,388Z','#6f9292',3,'url(#mol-glass)')+path('M95,370Q450,408 803,370',s.condition==='hot'?'#d7a17a':'#8ab6c0',26,'none','opacity=".35"');
 d+=molecularStrand(a,180,245-gap/2,60,{prime:'3′',end:'5′',backboneOffset:-28})+molecularStrand(b,180,245+gap/2,60,{color:c.rna,backboneOffset:28,ribose:s.type==='RNA'});
 for(let i=0;i<a.length;i++)if(s.condition==='cool'){
  const x=180+i*60;if(expected[i]===b[i])d+=seg([x,258-gap/2],[x,232+gap/2],'#81a994',2,'stroke-dasharray="3 4" data-hybrid-match="true"');
  else d+=path(`M${x-7},237l14,14m-14,0l14,-14`,'#b96d87',2);
 }
 d+=atom(137,245+gap/2,11,'#e0be61')+txt(450,440,s.condition==='hot'?'رفع الحرارة: تتباعد القواعد وينفصل التهجين':'خفض الحرارة: تتكون روابط حيث يسمح التكامل',18)+txt(450,476,'الحمام والمجس توضيحيان؛ قوة نوعية دون حرارة فصل محسوبة',15);
 return shell(d,'حمام تهجين وفصل مع مجس وقواعد مطابقة وغير مطابقة');
}
function plasmid(x,y,r=67,{open=false,insert=false}={}){
 let d='';for(let strand=0;strand<2;strand++){
  const rr=r+strand*8;d+=`<circle cx="${x}" cy="${y}" r="${rr}" fill="none" stroke="${strand?c.rna:c.old}" stroke-width="3.5" ${open?`stroke-dasharray="${rr*5.2} ${rr*1.08}" transform="rotate(34 ${x} ${y})"`:''}/>`;
 }
 for(let i=0;i<30;i++){const a=i/30*Math.PI*2;if(open&&a>.57&&a<1.64)continue;d+=seg([x+Math.cos(a)*r,y+Math.sin(a)*r],[x+Math.cos(a)*(r+8),y+Math.sin(a)*(r+8)],'#b0b29a',1.5);}
 if(insert)d+=path(`M${x+r*.61},${y+r*.79}A${r},${r} 0 0 1 ${x-r*.65},${y+r*.76}`,c.fresh,9);
 return d;
}
function drawCloning(s,p){
 const k=step(p,5);let d=txt(450,52,['إنزيم القصر يتعرف إلى تتابع محدد','قطع متدرج يكشف نهايات لاصقة متكاملة','تتكامل القواعد ثم يغلق الليجيز العمود','يدخل البلازميد المعاد الاتحاد إلى خلية مستقبلة','تضاعف الناقل وانقسام الخلية يكثران القطعة'][k],19);
 d+=plasmid(205,216,74,{open:k>0})+txt(205,331,'بلازميد ناقل',18);
 if(k===0)d+=molecularStrand('GAATTC',505,165,42)+molecularStrand('CTTAAG',505,224,42,{prime:'3′',end:'5′',backboneOffset:26});
 else{
  // Staggered cleavage: G|AATTC / CTTAA|G. The two exposed 4-base ends are visible.
  for(let i=0;i<6;i++){
   const topX=505+i*42+(i>0?56:0),bottomX=505+i*42+(i>4?56:0);
   d+=molecularBase(topX,165,'GAATTC'[i])+molecularBase(bottomX,224,'CTTAAG'[i]);
   if(i<5){if(i!==0)d+=seg([topX+17,138],[topX+25,138],c.old,4);if(i!==4)d+=seg([bottomX+17,250],[bottomX+25,250],c.old,4);}
   if(i>0&&i<5)d+=path(`M${topX-18},145h36M${bottomX-18},244h36`,c.fresh,2);
  }
  d+=txt(468,143,'5′',16)+txt(854,143,'3′',16)+txt(468,253,'3′',16)+txt(854,253,'5′',16)+path('M527,125L527,187M713,204V263','#c37492',4)+txt(650,291,s.compatible?'AATT تقابل TTAA':'نهاية غير متكاملة: تتوقف الوصلة',17);
 }
 if(k===0)d+=enzyme(595,115,'قصر','nuclease',.6);
 if(k===2)d+=arr(515,298,298,269)+enzyme(360,306,'ليجيز','ligase',.64);
 if(k>=3&&s.compatible){d+=plasmid(445,365,49,{insert:true})+arr(300,293,390,342)+arr(505,365,598,365)+microbe(717,361,199,95,{plasmids:true});if(k===4)for(let i=0;i<3;i++)d+=microbe(632+i*83,445,65,34,{plasmids:true});}
 else if(k>=3)d+=txt(550,390,'لا DNA معاد الاتحاد عند عدم التوافق',19);
 return shell(d+txt(450,484,s.labels?'تتعرف إنزيمات القصر نوعيًا؛ الربط يصل العمود؛ الاستنساخ يكثر DNA':'الأطراف المتممة شرط الربط في هذا النموذج',15),'حلقة بلازميد مزدوجة وقطع متدرج وإدخال واستنساخ مشروط بالتوافق');
}
function drawPCR(s,p){
 if(s.mode==='reverse'){
  const rna='AUGCCU',dna=reverseTranscribe(rna),n=Math.floor(p*7);let d=txt(450,53,'RNA النشط قالب لاشتقاق DNA مكمل',20)+molecularStrand(rna,240,150,77,{color:c.rna,ribose:true});
  const built=Math.min(dna.length,n),start=dna.length-built;
  d+=arr(450,195,450,247)+enzyme(450,235,'نسخ عكسي','poly',.62);
  // On the antiparallel product (3′ left, 5′ right), 5′→3′ synthesis advances right to left.
  if(built)d+=`<g data-reverse-growing-end="3prime-left" data-built="${built}">`+molecularStrand(dna.slice(start),240+start*77,340,77,{prime:'3′',end:'5′',color:c.fresh,backboneOffset:29})+arr(605,302,Math.max(240,240+start*77),302,c.fresh)+'</g>';
  if(built===dna.length)d+=`<g data-reverse-second-strand="true">`+molecularStrand(complementDNA(dna),240,398,77,{color:c.old,backboneOffset:25})+'</g>';
  return shell(d+txt(450,472,built===dna.length?'يستكمل بوليمريز DNA الشريط المقابل لتكوين مزدوج':'الناتج الأول DNA؛ لا ترجمة إلى بروتين في هذه الخطوة',17),'نسخ عكسي ثم استكمال مزدوج DNA بقالب RNA واتجاهات متعاكسة');
 }
 const k=step(p,3),count=s.complete?pcrCopies(1,s.cycles):1;let d=txt(450,53,'PCR: فصل ثم ارتباط بوادئ ثم بناء نسخ',20);
 d+=path('M80,217L148,134H533L603,217V399H80Z','#65838a',4,'#bacdc9')+path('M80,217H603M148,134V181H534V134','#779a96',3)+`<rect x="115" y="258" width="192" height="99" rx="12" fill="#2f6470"/>`+label(211,298,'PCR',27,'middle','style="fill:#edf4da"')+label(211,331,s.complete?['فصل','بوادئ','استطالة'][k]:'مكون ناقص',17,'middle','style="fill:#edf4da"');
 for(let i=0;i<8;i++)d+=`<ellipse cx="${180+i*43}" cy="185" rx="13" ry="7" fill="#6b8f8d"/>`;
 d+=path('M369,203V296Q405,358 440,296V203','#6d9499',3,'url(#mol-glass)')+`<rect x="358" y="190" width="93" height="18" rx="4" fill="#d1b991" stroke="#8e816b"/>`+path('M379,284Q406,296 430,284V303Q406,340 379,303Z','#9bb9c3',2,'#bfd1ca');
 const gap=k===0?40:20;for(let j=0;j<2;j++)d+=path(`M650,${170+j*gap}q30,-21 60,0t60,0`,j?c.fresh:c.old,4);
 if(k===1)d+=seg([651,194],[680,194],'#ad80b3',7)+seg([742,174],[772,174],'#ad80b3',7);
 if(k===2&&s.complete)d+=enzyme(739,205,'Taq','poly',.4);
 for(let i=0;i<Math.min(16,count);i++){const x=661+(i%4)*39,y=290+Math.floor(i/4)*25;d+=path(`M${x},${y}q9,-12 18,0M${x},${y+8}q9,12 18,0`,i%2?c.fresh:c.old,2);}
 d+=txt(722,425,`${count} نسخة في الحد المثالي`,18)+txt(450,476,s.complete?'قالب وبوادئ ونيوكليوتيدات وTaq ومحلول منظم؛ لا شروط تشغيل فعلية':'غياب مكون أساسي: لا تضخيم في النموذج',15);
 return shell(d,'جهاز تضخيم محلي تفصيلي وأنابيب ومراحل فصل وبوادئ وبوليمريز');
}
function foldedProduct(x,y,scale=1){let d=`<g transform="translate(${x} ${y}) scale(${scale})">`;for(let i=0;i<11;i++){const a=i*.8,xx=Math.cos(a)*25,yy=Math.sin(a)*20;if(i)d+=path(`M${Math.cos((i-1)*.8)*25},${Math.sin((i-1)*.8)*20}Q0,0 ${xx},${yy}`,'#a48f73',4);d+=atom(xx,yy,6,['#d2af70','#9db9a1','#b794b2'][i%3]);}return d+'</g>';}
function drawApplications(s,p){
 const names={insulin:['جين الأنسولين','بكتيريا مستقبلة','بروتين الأنسولين'],interferon:['جين الإنترفيرون','بكتيريا مستقبلة','بروتين الإنترفيرون'],plant:['جين صفة مقصودة','خلية نباتية','صفة تحتاج تحققًا'],fly:['جين صفة لون','خلايا حيوانية','تعبير عن صفة محددة'],antigen:['جين مستضد','بكتيريا مستقبلة','مستضد بروتيني']},a=names[s.use];let d=txt(450,53,'معلومة جينية محددة ثم خلية مستقبلة ثم تعبير وناتج',19)+txt(166,119,a[0],17)+molecularStrand('ATGCGT',80,215,31)+arr(283,230,333,230);
 if(s.use==='plant'){
  d+=path('M352,150H545V352H352Z','#63865e',7,'#b9cf94')+path('M366,164H531V338H366Z','#86a37c',3,'#dbe5be')+`<ellipse cx="460" cy="259" rx="43" ry="59" fill="#b5d1d0" stroke="#8badad" stroke-width="2"/>`+atom(394,210,24,'#b893b6');for(let i=0;i<4;i++)d+=`<ellipse cx="${382+i*39}" cy="${i%2?312:183}" rx="15" ry="8" fill="#81a86a" stroke="#638b59"/>`;
 }else if(s.use==='fly'){
  d+=path('M350,238C344,137 487,111 543,203C595,292 500,377 417,349C367,333 341,295 350,238Z','#9b7a99',4,'#d8bfd0')+atom(449,244,35,'#b28eae');for(let i=0;i<10;i++){const a=i*Math.PI/5;d+=atom(449+Math.cos(a)*70,244+Math.sin(a)*61,10,'#dfcbb6');}
 }else d+=microbe(446,250,209,122,{plasmids:true});
 d+=txt(447,402,a[1],17)+arr(566,230,622,230)+txt(738,121,a[2],17);
 const visible=Math.floor(p*7);for(let i=0;i<visible;i++)d+=foldedProduct(664+(i%3)*61,209+Math.floor(i/3)*65,.7);
 d+=txt(450,460,s.check==='limit'?'إدخال جين لا يضمن نجاح التعبير أو الأمان؛ يحتاج تحققًا':'ينتقل جين محدد؛ لا تصبح الخلية المستقبلة هي الكائن المانح',17);
 return shell(d,'هندسة وراثية تعليمية بخلايا مستقبلة مميزة وناتج بروتيني مطوي');
}
function drawHumanGenome(s,p){
 let d=txt(450,52,'خريطة تعليمية: تحديد التتابع والموضع يختلف عن إثبات الوظيفة',19);
 for(let i=1;i<=23;i++){
  const x=91+((i-1)%12)*64,y=i<=12?145:265,on=i===s.chromosome,len=57-(i%5)*5;
  d+=path(`M${x-7},${y-len/2}Q${x+5},${y-8} ${x},${y+2}Q${x-4},${y+12} ${x-10},${y+len/2}M${x+10},${y-len/2}Q${x-3},${y-8} ${x},${y+2}Q${x+5},${y+12} ${x+12},${y+len/2}`,on?'#cf9f53':'#ae91b2',11);
  for(let j=0;j<5;j++)d+=seg([x-12,y-len/2+9+j*9],[x+14,y-len/2+9+j*9],on?'#e6c789':'#d9c4d5',1.5);
  d+=txt(x+1,y+52,i,14);if(on)d+=path(`M${x-23},${y-46}h49v104h-49Z`,'#bd944f',2,'none');
 }
 d+=arr(450,336,450,369)+molecularStrand('ATGCCGTA',222,411,64,{color:c.old,backboneOffset:-23});
 const scan=222+Math.min(7,Math.floor(p*8))*64;d+=path(`M${scan-22},365h44v67h-44Z`,'#d0a04f',2,'none','data-sequence-window="true"');
 d+=txt(450,466,s.layer==='sequence'?'اختيار صبغي ثم قراءة منطقة وتتابعها':s.layer==='function'?'الوظيفة تحتاج دليلًا تجريبيًا؛ الموضع وحده غير كافٍ':'التطبيق يحتاج تحققًا؛ معرفة تتابع لا تضمن دواء أو تشخيصًا',16)+txt(450,493,'1990–2003 سياق المشروع في الكتاب؛ المواقع المرسومة غير حقيقية',13);
 return shell(d,'خريطة صبغية محزمة وعدسة تتابع وظيفية تعليمية');
}
export const molecularDrawers={
 'dna-evidence':drawEvidence,'dna-helix':drawHelix,'dna-replication':drawReplication,'dna-repair':drawRepair,'dna-packaging':drawPackaging,'dna-genome-map':drawGenome,'dna-mutations':drawMutation,
 'protein-building':drawProtein,'rna-forms':drawForms,'rna-transcription':drawTranscription,'rna-code':drawCode,'rna-translation':drawTranslation,'dna-hybridization':drawHybrid,'dna-cloning':drawCloning,'dna-pcr':drawPCR,'dna-applications':drawApplications,'human-genome':drawHumanGenome
};
export function drawMolecularScene(type,state,phase,time=0){return molecularDrawers[type]?.(state,clamp(phase),time)??null;}

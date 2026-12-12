import {mineralContactFrame} from './geology-contact.js';
import {select,range,toggle} from './kit.js';
import {scratchResult,mohs,bowen,bowenAt,igneousGroup,clasticClass,cycleEdges,cycleStep,intrusionSection,energyState} from '../science/chapter7.js';
import {frame,label,path,rect,circle,line,arrow,strata,caption,rock,crystal,palette,sedimentGrain,mineralMosaic,fossilShell,fishRemains,fern,geologyNoise} from './geology-art.js';
function intrusionDraw(s,p){let body='',shape='';const curved=['laccolith','lopolith'].includes(s.form),polygon=(upper,lower)=>'M'+upper.map(v=>v.join(' ')).join('L')+'L'+[...lower].reverse().map(v=>v.join(' ')).join('L')+'Z';if(curved){const sec=intrusionSection(s.form,p);body+=`<g data-intrusion-form="${s.form}" data-host-deformation="${sec.deformation}"><defs><clipPath id="intrusion-window"><rect x="90" y="80" width="720" height="335"/></clipPath></defs><g clip-path="url(#intrusion-window)">`;for(const bands of [sec.upper,sec.lower])for(let i=0;i<bands.length-1;i++)body+=path(polygon(bands[i],bands[i+1]),palette[i%6],'#7b6852',1.5);body+=path(polygon(sec.bodyTop,sec.bodyBottom),'url(#geo-magma)','#865b4b',2);const feederTop=sec.bodyBottom.find(([x])=>x===450)[1];body+=path(`M438 415V${feederTop-1}H462V415Z`,'url(#geo-magma)','#865b4b',2)+circle(450,410-p*(410-feederTop),7,'#ffdda0')+'</g></g>';body+=label(450,104,s.form==='laccolith'?'طبقات السقف ترتفع مع القبة':'طبقات القاعدة تنثني لأسفل مع الحوض',18);}
 else {body=strata(90,140,720,275)+path('M90 140L210 120L330 142L480 102L600 140L725 110L810 140V87H90Z','url(#geo-sky)','none');const shapes={batholith:'M200 415Q150 315 235 255Q300 180 380 275Q470 235 510 320Q555 375 510 415Z',dyke:'M425 415L490 140H525L460 415Z',sill:'M130 275H760V294H130Z',lava:'M460 140L515 100L555 140L740 160L735 180L550 165L460 155Z',pyroclastic:'M360 140L450 90L540 140Z'};body+=path(shapes[s.form],'url(#geo-magma)','#865b4b',2);if(['lava','pyroclastic'].includes(s.form)){body+=path('M445 415V130H470V415Z','url(#geo-magma)','#865b4b',2);if(s.form==='pyroclastic')for(let i=0;i<18;i++){const q=(p+i/18)%1,x=450+Math.sin(i*33)*q*180,y=100-Math.sin(q*Math.PI)*70+q*45;body+=circle(x,y,2+i%5,'#a66e51');}}else body+=circle(440,365-p*85,8,'#ffdda0');}return frame(body+caption({batholith:'باثوليث:كتلة جوفية كبيرة',laccolith:'لاكوليث:قبة تدفع ما فوقها',lopolith:'لوبوليث:جسم حوضي تقعرت معه الطبقات',dyke:'قاطع يعبر الطبقات',sill:'متداخل يوازي الطبقات',lava:'طفوح عند السطح',pyroclastic:'فتات وقذائف بركانية'}[s.form]),'مسار الصهير:الجسم والطبقات المحيطة يتفاعلان');}
const cycleNodes={magma:{x:450,y:126,name:'صهير',color:'#c58160'},igneous:{x:705,y:232,name:'صخور نارية',color:'#a99b8c'},sediment:{x:612,y:389,name:'رواسب',color:'#c5b286'},sedimentary:{x:283,y:389,name:'صخور رسوبية',color:'#b89e7c'},metamorphic:{x:192,y:232,name:'صخور متحولة',color:'#99a493'}};
export const rockScenes={
 'hardness-cleavage':{initial:()=>({mode:'scratch',tool:7,mineral:5,break:'mica',magnetic:true}),controls:s=>select('الاختبار','mode',[['scratch','مقارنة صلادة'],['cleavage','انفصام ومكسر'],['density','وزن نوعي'],['magnet','مغناطيسية']],s.mode)+(s.mode==='scratch'?select('قلم الخدش','tool',mohs.map(m=>[m[2],m[1]+' — '+m[2]]),s.tool)+select('العينة','mineral',mohs.map(m=>[m[2],m[1]+' — '+m[2]]),s.mineral):s.mode==='cleavage'?select('سطح الكسر','break',[['mica','ميكا: صفائح'],['halite','هاليت: مكعبات'],['quartz','كوارتز: مكسر محاري']],s.break):s.mode==='magnet'?toggle('عينة تستجيب للمغناطيس','magnetic',s.magnetic):''),act:(s,k,v)=>{s[k]=['tool','mineral'].includes(k)?Number(v):v;},draw:detailedHardnessDraw,readings:s=>s.mode==='scratch'?{'النتيجة':scratchResult(s.tool,s.mineral).text,'المقياس':'موهس ترتيبي؛ الدرجة ليست مقدار صلادة خطيًا'}:{'الاختبار':{cleavage:'انفصام أو مكسر',density:'نسبة وزن إلى وزن حجم مساوٍ من الماء',magnet:'انجذاب نوعي'}[s.mode],'حد الاستنتاج':'اجمع أكثر من صفة للتعرف على المعدن'}},
 'bowen-series':{initial:()=>({stage:0}),controls:s=>range('مرحلة التبلور','stage',0,5,1,s.stage),act:(s,k,v)=>{s[k]=Number(v);},draw:detailedBowenDraw,readings:s=>({'مرحلة الفرع المتقطع':bowenAt(s.stage).mineral,'الفرع المتصل':bowenAt(s.stage).continuous,'أول وآخر':'الأوليفين أولًا، والكوارتز أخيرًا في عرض الكتاب'})},
 'igneous-composition':{initial:()=>({silica:70}),controls:s=>range('السيليكا','silica',35,80,1,s.silica,'%'),act:(s,k,v)=>{s[k]=Number(v);},draw:detailedCompositionDraw,readings:s=>{const g=igneousGroup(s.silica);return{'التصنيف':g.name,'التركيب':g.minerals,'أمثلة':g.examples};}},
 'igneous-texture':{initial:()=>({texture:'coarse'}),controls:s=>select('النسيج الذي تفحصه','texture',[['coarse','خشن التحبب'],['porphyry','بورفيري'],['fine','دقيق التحبب'],['glass','زجاجي'],['vesicular','فقاعي']],s.texture),act:(s,k,v)=>{s[k]=v;},draw:detailedTextureDraw,readings:s=>({'النسيج':{coarse:'خشن',porphyry:'بورفيري',fine:'دقيق',glass:'زجاجي',vesicular:'فقاعي'}[s.texture],'الدليل':{coarse:'بلورات كبيرة؛ تبريد أبطأ نسبيًا',porphyry:'بلورات كبيرة وسط أرضية أدق؛ مرحلتان',fine:'بلورات دقيقة؛ تبريد أسرع نسبيًا',glass:'غياب التبلور الظاهر',vesicular:'فجوات خلفتها فقاعات غازية'}[s.texture]})},
 'igneous-forms':{initial:()=>({form:'dyke'}),controls:s=>select('شكل الجسم الناري','form',[['batholith','باثوليث'],['laccolith','لاكوليث'],['lopolith','لوبوليث'],['dyke','عِرق قاطع'],['sill','جدّ موافق'],['lava','طفوح'],['pyroclastic','فتات وقذائف']],s.form),act:(s,k,v)=>{s[k]=v;},draw:detailedIntrusionDraw,readings:s=>({'العلاقة':s.form==='dyke'?'يعبر الطبقات':s.form==='sill'?'يوازي الطبقات':['lava','pyroclastic'].includes(s.form)?'ناتج سطحي':'تداخل جوفي','دليل القراءة':'حد الجسم وعلاقته بالطبقات المحيطة'})},
 'clastic-sediments':{initial:()=>({grain:1000,rounded:true}),controls:s=>select('قطر الحبيبة في مثال الكتاب','grain',[[2,'2 μm'],[4,'4 μm — حد'],[20,'20 μm'],[62,'62 μm — حد'],[200,'200 μm'],[1000,'1000 μm'],[2000,'2000 μm — حد'],[5000,'5000 μm']],s.grain)+toggle('حواف مستديرة','rounded',s.rounded),act:(s,k,v)=>{s[k]=k==='grain'?Number(v):v;},draw:detailedClasticDraw,readings:s=>{const c=clasticClass(s.grain,s.rounded);return{'الحجم':s.grain+' μm','الفئة':c.name,'الصخر أو الرواسب':c.rock};}},
 'chemical-biogenic':{initial:()=>({mode:'biogenic'}),controls:s=>select('طريق التكوّن','mode',[['evaporite','متبخرات'],['chemical','ترسيب كيميائي'],['biogenic','هياكل كلسية'],['phosphate','فوسفات من أصل حيواني']],s.mode),act:(s,k,v)=>{s[k]=v;},draw:detailedBiogenicDraw,readings:s=>({'الطريق':['biogenic','phosphate'].includes(s.mode)?'بيوكيميائي':'كيميائي','الفرق عن الفتاتي':'ترسيب مادة من المحلول أو تراكم مادة حيوية'})},
 'sedimentary-energy':{initial:()=>({mode:'petroleum',shaleHeat:false}),controls:s=>select('مصدر الطاقة','mode',[['coal','الفحم'],['petroleum','النفط والغاز'],['shale','الطفل النفطي']],s.mode)+(s.mode==='shale'?toggle('أظهر استخلاصًا حراريًا توضيحيًا','shaleHeat',s.shaleHeat):''),act:(s,k,v)=>{s[k]=v;},draw:detailedEnergyDraw,readings:s=>({'المثال':{coal:'الفحم: صخر من بقايا نباتية',petroleum:'نفط وغاز في خزان مسامي',shale:'طفل نفطي يحوي مادة عضوية'}[s.mode],'العملية':energyState(s.mode,s.shaleHeat).process,'حد التمثيل':'مسار نوعي دون عمر أو كمية أو شروط تشغيل'})},
 'metamorphism':{initial:()=>({kind:'regional'}),controls:s=>select('ظروف التحول','kind',[['regional','حرارة وضغط موجّه'],['contact','تحول حراري']],s.kind),act:(s,k,v)=>{s[k]=v;},draw:detailedMetamorphicDraw,readings:s=>({'العملية':'تحول وإعادة تبلور دون انصهار','المثال':s.kind==='regional'?'شيست أو نيس أو أردواز متورق':'رخام من جيري أو كوارتزيت من رملي','النسيج':s.kind==='regional'?'انتظام معادن مفلطحة في العرض':'نمو بلورات دون تورق موجّه في العرض'})},
 'rock-cycle':{initial:()=>({edge:'magma>igneous'}),controls:s=>select('الانتقال الذي تتبعه','edge',cycleEdges.map(([a,b,reason])=>[a+'>'+b,cycleNodes[a].name+' ← '+cycleNodes[b].name+' — '+reason]),s.edge),act:(s,k,v)=>{s[k]=v;},draw:detailedCycleDraw,readings:s=>{const [a,b]=s.edge.split('>');return{'من':cycleNodes[a].name,'إلى':cycleNodes[b].name,'العملية':cycleStep(a,b)};}}
};

function detailedHardnessDraw(s,p){
 let b='';
 if(s.mode==='scratch'){
  const result=scratchResult(s.tool,s.mineral),contact=mineralContactFrame('scratch',p,{marked:result.scratches}),tipX=340+150*contact.travel,tipY=254+34*contact.travel-(1-contact.approach+contact.lift)*58;
  b=rect(120,365,660,24,'#b9ae94','rx="8"')+rock(425,270,'#b7b5a4',1.15);
  if(contact.trace)b+=path(`M340,254L${340+150*contact.travel},${254+34*contact.travel}`,'none','#665d4c',5,'data-scratch="true"')+path(`M340,252L${340+150*contact.travel},${252+34*contact.travel}`,'none','#f4edd7',2);
  b+=`<g ${contact.audioContact?`data-audio-contact="${contact.audioContact}"`:''} data-tool-tip="${tipX},${tipY}" transform="translate(${tipX} ${tipY}) rotate(28)">`+path('M-9,-127H9V-22L0,0L-9,-22Z','#a08b6e','#5f685e',2)+rect(-9,-123,18,19,'#697f79')+path('M-9,-22L0,0L9,-22Z','#ccd3c3','#718079',1.5)+path('M-5,-98V-29','none','#d2bea0',2)+'</g>';
  b+=label(220,135,'قلم: '+mohs[s.tool-1][1],18)+label(680,330,'عينة: '+mohs[s.mineral-1][1],17)+line(265,143,tipX-22,tipY-78,'#7e8c7b',1);
  for(let i=1;i<=10;i++)b+=rect(185+(i-1)*54,394,43,25,i===s.tool?'#d5aa66':i===s.mineral?'#a9c0aa':'#e0d8c5','rx="4"')+label(206+(i-1)*54,413,i,14);
  b+=caption(result.text,450);
 }else if(s.mode==='cleavage'){
  if(s.break==='mica'){
   for(let i=7;i>=0;i--){const shift=(i%2?1:-1)*p*30,yy=192+i*15+p*i*1.8;b+=`<g data-cleavage-plane="parallel" transform="translate(${shift} 0)">`+path(`M290,${yy}l170,-62 150,58 -170,70Z`,i%2?'#7c7a69':'#aaa68d','#5d6258',1.5);for(let j=0;j<6;j++)b+=path(`M${308+j*29},${yy-4-j*10}l139,53`,'none','#e5dcba55',.75);b+='</g>';}
   b+=caption('انفصام في اتجاه واحد: صفائح الميكا تنفصل على أسطح موازية');
  }else if(s.break==='halite'){
   for(let j=0;j<2;j++)for(let i=0;i<3;i++){const x=282+i*(92+p*22),y=171+j*(96+p*19);b+=`<g data-cleavage-plane="cubic">`+path(`M${x},${y}l45,-22 42,25v62l-45,23 -42,-25Z`,'#c6d1bd','#7e9684',2)+path(`M${x},${y}l42,24 45,-21M${x+42},${y+24}v64`,'none','#f4f0d4',2);for(let z=0;z<5;z++)b+=path(`M${x+4},${y+8+z*10}l32,18M${x+47},${y+29+z*10}l33,-16`,'none','#e6ecdb60',1);b+='</g>';}
   b+=caption('ثلاثة اتجاهات انفصام متعامدة: أجزاء مكعبة من الهاليت');
  }else{
   b=rock(334-p*30,257,'#c2d2c4',1.07)+rock(596+p*20,283,'#bfcebd',.68);
   for(let i=0;i<6;i++)b+=path(`M${570+i*7},${242-i*2}Q${535+i*10},${280+i*4} ${581+i*8},${320+i*3}`,'none',i%2?'#839e96':'#e8efda',1.7);
   b+=path('M559,236Q528,268 558,306Q570,326 586,335','none','#6e8a80',3)+caption('مكسر محاري منحني في الكوارتز؛ ليس سطح انفصام منتظمًا');
  }
 }else if(s.mode==='density'){
  b=rect(168,374,565,20,'#b5ae99','rx="8"')+path('M423,374L450,239L477,374Z','#6e8275','#506c61',2)+circle(450,233,10,'#d9c998','stroke="#657a6b" stroke-width="2"')+line(243,226,657,226,'#777866',7);
  for(const x of[265,635])b+=line(x,226,x-46,340,'#687f74',2)+line(x,226,x+46,340,'#687f74',2)+path(`M${x-53},340Q${x},379 ${x+53},340Z`,'#b5c6b5','#6c8a7e',2);
  b+=rock(264,319,'#b4aa92',.28)+path('M606,293V335Q634,356 665,335V293','#779c9a',2,'#d5e5d4')+path('M609,316Q637,329 662,316V334Q638,351 609,334Z','#a0c6c4','#739d9c',1)+label(265,405,'وزن العينة',16)+label(635,405,'وزن حجم مساوٍ من الماء',16)+label(450,123,'الوزن النوعي = نسبة وزنين، بلا وحدة',21)+caption('الرسم يوضح طرفي المقارنة؛ لا يستنتج نسبة من ميل الميزان',450);
 }else{
  b=path('M318,274V174Q450,83 582,174V274H530V183Q450,128 370,183V274Z','#aeb7a1','#6b8070',3)+rect(318,242,52,43,'#b46e5d')+rect(530,242,52,43,'#6f9b9d')+label(344,271,'N',19)+label(556,271,'S',19);
  for(let i=0;i<7;i++)b+=path(`M${345+i*3},287Q${422+i*6},${310+i*3} ${553-i*3},287`,'none','#9aada355',1);
  for(let i=0;i<18;i++){const startX=319+i%6*45,startY=357+Math.floor(i/6)*14,targetX=i%2?549:344,targetY=290+i%3*5,x=s.magnetic?startX+(targetX-startX)*p:startX,y=s.magnetic?startY+(targetY-startY)*p:startY;b+=sedimentGrain(x,y,5+i%3,true,'#62756b',`data-magnetic-particle="${s.magnetic}"`);}
  b+=caption(s.magnetic?'انجذاب العينة يغيّر موضع الحبيبات نحو قطبي المغناطيس':'لا انجذاب ظاهر؛ الخاصية وحدها لا تكفي لتسمية المعدن');
 }
 return frame(b,'طاولة معدن: تماس القلم أو انفصام أو وزن أو انجذاب');
}
function detailedBowenDraw(s,p){
 let b=arrow(112,128,112,392,'#ad745b',6)+label(112,105,'أعلى حرارة',16)+label(112,425,'أقل حرارة',16);
 const mineralColors=['#8d9a66','#6b8374','#5d796c','#80735c','#c7bca8','#cfdbd2'];
 for(let i=0;i<6;i++){
  const y=121+i*51,on=s.stage===i;b+=rect(169,y-21,371,43,on?'#dec38e':'#e4dfce',`rx="8" stroke="${on?'#b1874b':'#c8c5b5'}" stroke-width="${on?2:1}"`)+label(373,y+6,bowen[i],i===4?15:18);
  if(i<4)b+=crystal(198,y,.21,mineralColors[i],i%2?25:0);else if(i===4)b+=path(`M180,${y-9}l21,-8 14,10 -18,15Z`,mineralColors[i],'#90846b',1);else b+=crystal(198,y,.25,mineralColors[i]);
  if(i<5)b+=arrow(373,y+23,373,y+28,'#988365',2);
 }
 b+=rect(582,100,208,208,'#d2d8c5','rx="14" stroke="#9caa8e"')+label(686,127,'الفرع المتصل: بلاجيوكليز',17)+label(686,159,'غني بالكالسيوم',16)+arrow(686,174,686,251,'#6f9788',3)+label(686,280,'غني بالصوديوم',16);
 for(let i=0;i<6;i++)b+=path(`M${609+i*25},${191+i*8}l18,-5 12,12 -18,6Z`,['#8d9a84','#9da992','#acb69f','#bac0ab','#c5c9b6','#d5d5c4'][i],'#8d9a83',1);
 b+=path('M591,337L612,419Q688,447 764,419L785,337Z','#b0aaa0','#7e7c6b',3)+path('M606,348Q687,364 772,348L757,407Q686,430 620,407Z','url(#geo-magma)','#aa7557',1.5);
 for(let i=0;i<s.stage+2;i++){const x=629+i%5*28,y=389+Math.floor(i/5)*14;b+=crystal(x,y,(.13+.06*p),mineralColors[s.stage],i*17);}
 b+=label(686,329,'صهير وبلورات في مرحلة مختارة',15);
 return frame(b,'متسلسلة بوين: تغير المعادن مع ترتيب انخفاض الحرارة','النمو توضيحي؛ لا يحدد حرارة أو سرعة أو نسبًا معدنية محسوبة');
}
function detailedCompositionDraw(s,p){
 const g=igneousGroup(s.silica),colors=g.id==='acidic'?['#d8c1ae','#dce0d0','#8e8d80','#bbaa9b']:g.id==='basic'?['#727e79','#555d58','#a4aa98','#687568']:g.id==='ultrabasic'?['#6b7f58','#4d5e46','#889467','#566b4e']:['#a1a393','#d5d2ba','#727b70','#b9b29b'];
 let b=rock(321,266,g.color,1.3)+`<defs><clipPath id="composition-section"><ellipse cx="322" cy="264" rx="112" ry="84"/></clipPath></defs><g clip-path="url(#composition-section)">`+mineralMosaic(195,166,257,196,{cols:10,rows:6,colors})+'</g>'+`<ellipse cx="322" cy="264" rx="112" ry="84" fill="none" stroke="#e1d4af" stroke-width="5"/>`;
 b+=label(320,399,g.name,23)+label(320,124,'نسيج عينة مكبر — ألوان تعريفية',17);
 b+=rect(600,137,94,235,'#e5ddc7','rx="10" stroke="#9da58c"')+rect(607,372-s.silica*2.25,80,s.silica*2.25,'#a0bbae','rx="4"')+label(647,112,'السيليكا',19)+label(647,406,`${s.silica} %`,22);
 for(const limit of[45,55,66])b+=line(591,372-limit*2.25,710,372-limit*2.25,'#7b8271',1.5,'stroke-dasharray="3 4"')+label(740,377-limit*2.25,`${limit}%`,14);
 if(g.id==='boundary')b+=label(450,442,'حد مشترك تقريبي؛ لا تصنيف حاسم عند هذه القيمة',18);else b+=label(450,442,'اللون والنسيج هنا دليل توضيحي؛ ليست نسب معادن من التحليل',17);
 return frame(b,'عدسة التركيب: حد السيليكا يتغير والعينة تميز المجموعة','النطاقات تقريبية في الكتاب؛ مساحة لون الحبيبات لا تساوي نسبة المعدن');
}
function detailedTextureDraw(s,p){
 let b=path('M119,137L716,121L781,169V359L729,405L129,393L103,345Z','#817f70','#676d5f',3);
 b+=`<defs><clipPath id="texture-slice"><path d="M119,137L716,121L781,169V359L729,405L129,393L103,345Z"/></clipPath></defs><g clip-path="url(#texture-slice)" data-rock-texture="${s.texture}">`;
 if(['coarse','fine','porphyry'].includes(s.texture)){
  const cols=s.texture==='coarse'?11:42,rows=s.texture==='coarse'?6:20;b+=mineralMosaic(104,121,679,284,{cols,rows,progress:.6+.4*p,colors:s.texture==='fine'?['#888b7d','#b7b6a0','#747a6d','#9da28f']:undefined});
  if(s.texture==='porphyry')for(let i=0;i<9;i++){const x=180+i%4*161,y=185+Math.floor(i/4)*85;b+=`<g data-phenocryst="true">`+path(`M${x-19},${y-24}l41,-8 18,29 -36,28 -29,-18Z`,'#dfcfb2','#8b8d78',2)+path(`M${x-8},${y-21}l28,34M${x+3},${y-22}l28,28`,'none','#a7a68f',1)+'</g>';}
 }else if(s.texture==='glass'){
  b+=rect(101,119,683,288,'#4f615d');for(let i=0;i<7;i++)b+=path(`M${124+i*40},${360-i*4}Q${140+i*26},${100-i*4} ${744-i*17},${183+i*25}`,'none',i%2?'#a5b5a36b':'#354c48',3);b+=path('M129,145L309,137Q223,218 145,341Z','#f5f1cb20','none');
 }else{
  b+=rect(104,121,679,284,'#adab91');for(let i=0;i<65;i++){const x=122+geologyNoise(i,1)*634,y=142+geologyNoise(i,2)*241,r=4+geologyNoise(i,3)*12;b+=`<g data-vesicle="true">`+`<ellipse cx="${x}" cy="${y}" rx="${r*1.2}" ry="${r}" fill="#536557" stroke="#d3c6a8" stroke-width="3"/>`+path(`M${x-r*.8},${y}q0,${r*.9} ${r*1.5},${r*.65}`,'none','#7d8b71',2)+'</g>';}
 }
 b+='</g>'+path('M119,137L716,121L781,169V359L729,405L129,393L103,345Z','none','#676d5f',3)+caption({coarse:'بلورات متداخلة كبيرة: تبريد أبطأ نسبيًا',porphyry:'بلورات بارزة ضمن أرضية أدق: مرحلتان من التبريد',fine:'بلورات دقيقة: تبريد أسرع نسبيًا',glass:'نسيج زجاجي: لا بلورات ظاهرة؛ سطح كسر منحني',vesicular:'فجوات خلّفتها الغازات؛ ليست حبيبات معدنية'}[s.texture]);
 return frame(b,'سطح كسر صخري: النسيج يفسر تاريخ التبريد النسبي','التكبير والألوان توضيحيان؛ لا نستنتج زمنًا أو هوية صخر من النسيج وحده');
}
function detailedIntrusionDraw(s,p){
 let original=intrusionDraw(s,p),detail='';
 if(['laccolith','lopolith'].includes(s.form)){
  const sec=intrusionSection(s.form,p),polygon=(a,b)=>'M'+a.map(v=>v.join(',')).join('L')+'L'+[...b].reverse().map(v=>v.join(',')).join('L')+'Z';
  for(const bands of[sec.upper,sec.lower])for(let i=0;i<bands.length-1;i++)detail+=path(polygon(bands[i],bands[i+1]),'url(#geo-grain)','none',0,'opacity=".6"');
  detail+=path(polygon(sec.bodyTop,sec.bodyBottom),'none','#d9b77c',4,'opacity=".55"');
 }else{
  detail+=rect(90,141,720,274,'url(#geo-grain)','opacity=".35"');
  if(s.form==='dyke')detail+=path('M433,402L493,155M451,403L511,155','none','#f4bd7c',2);
  else if(s.form==='sill')detail+=path('M147,282H746','none','#f2bf83',2);
  else if(s.form==='batholith')for(let i=0;i<9;i++)detail+=crystal(225+i%4*71,315+Math.floor(i/4)*31,.12,'#e6b48a',i*28);
 }
 return original.replace('</g></svg>',detail+'</g></svg>');
}
function detailedClasticDraw(s,p){
 const info=clasticClass(s.grain,s.rounded),r=s.grain>2000?13:s.grain>62?5:s.grain>4?2.7:1.5;let b=rect(82,115,536,279,'url(#geo-water)','rx="12" stroke="#76979a" stroke-width="2"')+path('M84,355Q221,337 371,353T617,355V393H84Z','#c3b28b','#9e977c',1.5);
 for(let i=0;i<6;i++)b+=path(`M${104+i*91},150q36,${6*Math.sin(p*Math.PI+i)} 65,0`,'none','#e8edda70',1.5);
 for(let i=0;i<80;i++){const x=105+i*83%489,y=Math.min(377-(i%4)*r*1.5,156+i*37%132+p*(110+i%6*12));b+=sedimentGrain(x,y,r,s.rounded,['#c9b58b','#dacfaa','#7d806d'][i%3]);}
 b+=`<g data-sediment-inset="${info.id}">`+rect(654,144,172,218,'#c5b794','rx="12" stroke="#9d987d" stroke-width="2"')+label(740,128,'عدسة الحبيبات',17);
 const lensR=s.grain>2000?21:s.grain>62?10:4;for(let i=0;i<(s.grain>2000?18:70);i++){const x=674+geologyNoise(i,1)*131,y=165+geologyNoise(i,2)*174;b+=sedimentGrain(x,y,lensR,s.rounded,palette[i%6]);}
 b+='</g>'+label(741,391,`${s.grain} μm`,19)+caption(info.name+' ← '+info.rock,442);
 return frame(b,'من النقل إلى الترسيب: حبيبات تهبط وعينة تكشف الحواف','العدسة مكبّرة بصورة مستقلة؛ لا يقيس الهبوط سرعة ترسيب أو طاقة تيار');
}
function detailedBiogenicDraw(s,p){
 const level=s.mode==='evaporite'?152+p*70:153;let b=rect(90,114,720,284,'#d7dfd0','rx="12" stroke="#91aaa0" stroke-width="2"')+rect(93,level,714,394-level,'url(#geo-water)')+path('M93,348Q270,335 447,351T807,349V394H93Z','#c9c0a0','#a59c7d',2)+path(`M93,${level}q90,-5 180,0t180,0t180,0t174,0`,'none','#e1ead9',3);
 if(s.mode==='evaporite'){
  for(let i=0;i<9;i++)b+=path(`M${160+i*70},${level-8}q-12,-18 0,-35t0,-31`,'none','#8aafa5',2,'data-evaporating-water="true"');
  for(let i=0;i<29;i++){const x=122+i*71%653,y=362+i%3*8,sz=.08+.14*p;b+=`<g data-precipitated-salt="true">`+path(`M${x},${y}l${sz*70},${-sz*30} ${sz*62},${sz*34}v${sz*61}l${-sz*70},${sz*30} ${-sz*62},${-sz*34}Z`,'#e2ddbf','#9d9f83',1)+'</g>';}
  b+=caption('الماء ينخفض بالتبخر وتترسب أملاح؛ البلورات ليست فتاتًا من صخر قديم');
 }else if(s.mode==='chemical'){
  for(let i=0;i<70;i++){const x=119+i*59%659,y=175+i*53%160+p*45;b+=circle(x,Math.min(346,y),1.8,'#e4ddc4');}
  b+=path('M94,351Q270,324 451,348T806,346V393H94Z','#dad1ac','#a69b79',1.8);
  for(let i=0;i<9;i++)b+=path(`M${132+i*75},356q22,-7 40,0t24,1`,'none','#f2ead2',1.2);
  b+=caption('مواد ذائبة تترسب كيميائيًا؛ لا يلزم نقل حبيبات من صخر أقدم');
 }else if(s.mode==='phosphate'){
  for(let i=0;i<7;i++)b+=fishRemains(170+i%4*170,215+Math.floor(i/4)*104+p*35,.48+(i%2)*.1);
  for(let i=0;i<38;i++)b+=sedimentGrain(117+i*97%665,363+i%3*8,3+i%3,true,'#9ca78c');
  b+=caption('تراكم بقايا حيوانية بحرية يساهم في صخور الفوسفات');
 }else{
  for(let i=0;i<15;i++)b+=fossilShell(145+i%7*98,205+Math.floor(i/7)*62+p*45,.48+(i%3)*.1,(i%5-2)*13);
  for(let i=0;i<7;i++)b+=fossilShell(145+i*97,367,.36,i*13);
  b+=caption('هياكل وأصداف كلسية تتراكم وتتماسك: طريق بيوكيميائي');
 }
 return frame(b,'من البحر إلى الصخر: ماء ومحلول وبقايا حيوية مختلفة','حركة وتركيز وأحجام تعليمية؛ لا تعرض شروط ترسيب مخبرية أو قياسات');
}
function detailedEnergyDraw(s,p){
 const e=energyState(s.mode,s.shaleHeat);let b='';
 if(s.mode==='coal'){
  b=strata(90,193,720,208,5)+path('M90,338Q260,329 450,342T810,339V373Q450,376 90,367Z','#454d40','#3a4439',2);
  for(let i=0;i<7;i++){const x=150+i*97,y=173+p*174,flatten=1-.75*p;b+=fern(x,y,.46,'#657251',flatten);}
  b+=label(450,109,'دفن بقايا نباتية وعزلها ثم تغير المادة العضوية',18)+caption('الفحم صخر رسوبي عضوي من بقايا نباتات؛ لا يهاجر كالنفط والغاز');
 }else if(s.mode==='shale'){
  b+=`<g data-energy-mode="shale" data-kerogen-retained="${e.retainedKerogen}" data-heated="${e.heated}">`;
  b+=path('M97,160L502,143L563,184V355L508,393L102,377Z','#8c8d7c','#616c5d',3);
  for(let i=0;i<13;i++)b+=path(`M102,${170+i*16}Q305,${159+i*16} 552,${180+i*15}`,'none',i%2?'#b9b79d':'#65725e',1.7);
  for(let i=0;i<57;i++)b+=path(`M${115+geologyNoise(i,1)*417},${179+geologyNoise(i,2)*175}l16,-3 7,4 -14,3Z`,'#455243','#46513e',.6,'data-kerogen-fragment="true"');
  b+=label(329,115,'صفائح طينية تتضمن مادة كيروجينية',18)+label(329,415,e.heated?'أثر حراري رمزي؛ لا تعليمات تشغيل':'مادة عضوية باقية في الصخر؛ لا مسار هجرة إلى خزان',16);
  if(e.heated){
   for(let i=0;i<5;i++)b+=path(`M${160+i*75},397q-20,16 0,26t0,20`,'none','#be8554',3);
   b+=arrow(578,266,636,266,'#a4814c',3)+path('M665,201V347Q720,386 775,347V201','#d7e2d0','#719792',3)+path(`M672,${337-p*61}Q720,${350-p*61} 768,${337-p*61}V345Q720,375 672,345Z`,'#92794b','#725f3f',1)+label(720,180,'استخلاص توضيحي',16);
  }else b+=label(706,233,'كيروجين داخل الطفل',18)+label(706,277,'ليس خزان نفط حر',17);
  b+='</g>'+caption(e.process,453);
 }else{
  const arch=x=>Math.exp(-(((x-450)/205)**2)),xs=Array.from({length:37},(_,i)=>90+i*20),y=(x,base)=>base-85*arch(x),poly=(a,b)=>'M'+xs.map(x=>[x,y(x,a)].join(',')).join('L')+'L'+[...xs].reverse().map(x=>[x,y(x,b)].join(',')).join('L')+'Z';
  b+=`<g data-energy-mode="petroleum" data-migration="true">`;
  for(let i=0;i<5;i++)b+=path(poly(174+i*45,219+i*45),['#b6aa87','#8c9676','#c3af83','#a39a78','#7b8670'][i],'#767b62',1.2);
  b+=path(poly(264,310),'none','#bca57c',1.5);
  for(let i=0;i<92;i++){const x=108+i*71%683,base=270+i%5*7;b+=sedimentGrain(x,y(x,base),3.7,true,'#baa57b');}
  // Gas is above oil in connected pores, both lie below a sealing layer.
  b+=`<defs><clipPath id="reservoir-trap"><path d="${poly(264,310)}"/></clipPath></defs>`;
  b+=`<g clip-path="url(#reservoir-trap)" data-reservoir-fluids="pores">`+rect(299,145,302,45,'#c9d5bd','data-fluid="gas"')+rect(299,190,302,36,'#454f41','data-fluid="oil"');
  for(let i=0;i<96;i++){const x=299+geologyNoise(i,3)*302,yy=177+geologyNoise(i,4)*50;b+=sedimentGrain(x,yy,4.6,true,'#bda77c', 'data-reservoir-grain="true"');}b+='</g>';
  b+=label(450,114,'غطاء قليل النفاذية فوق خزان مسامي',18)+line(620,146,573,y(573,244),'#688273',1.5)+label(711,146,'صخر الغطاء',16);
  for(let i=0;i<13;i++){const q=(p+i/13)%1,x=202+(i%3)*155+q*65,yy=374-q*115; b+=path(`M${x},${yy-4}q-5,7 0,10q6,-3 0,-10Z`,'#d6bd6c','#ab9659',.5,'data-migrating-fluid="true"');}
  b+=rect(116,348,663,43,'#77836b','opacity=".2"')+label(704,376,'صخر المصدر',17)+label(697,298,'خزان: حبيبات ومسام',16)+line(598,294,561,y(561,286),'#6e846b',1)+label(449,189,'غاز',12)+label(449,213,'نفط',13);
  b+=rect(114,95,108,64,'#c7b68c','rx="8" stroke="#9e997d"');for(let i=0;i<9;i++){const x=130+i%3*31,yy=111+Math.floor(i/3)*17;b+=sedimentGrain(x,yy,11,true,'#c2b191');}b+=circle(146,120,4,'#454f41')+circle(176,137,4,'#454f41')+label(168,177,'مسام بين الحبيبات',13);
  b+='</g>'+caption('تتحرك الموائع من المصدر إلى مسام الخزان؛ الغاز أعلى النفط تحت الغطاء',448);
 }
 return frame(b,'طاقة الرسوبيات: مصدر ومسامات وغطاء أو كيروجين محفوظ','المقطع نوعي؛ لا زمن نضج أو مخزون أو شروط استخلاص أو إنتاج');
}
function detailedMetamorphicDraw(s,p){
 const directed=s.kind==='regional';let b=path('M151,149L705,131L757,174V357L710,399L146,384L126,342Z','#b4b19b','#7d8370',3);
 b+=`<defs><clipPath id="metamorphic-section"><path d="M151,149L705,131L757,174V357L710,399L146,384L126,342Z"/></clipPath></defs><g clip-path="url(#metamorphic-section)" data-metamorphic-fabric="${directed?'foliated':'recrystallized'}">`;
 if(directed){
  for(let r=0;r<10;r++)b+=path(`M130,${147+r*25}Q330,${125+r*25} 470,${151+r*25}T761,${145+r*25}`,'none',r%2?'#d4c8a8':'#7f8f76',14+4*p);
  for(let i=0;i<138;i++){
   const x=149+i*79%585,y=155+i*47%227,angle=(1-p)*(i*31%180);b+=`<ellipse data-flattened-mineral="true" cx="${x}" cy="${y}" rx="${8+p*12}" ry="${5-p*1.5}" fill="${['#596d5c','#e2d6b8','#929d83'][i%3]}" stroke="#78836c" stroke-width=".6" transform="rotate(${angle} ${x} ${y})"/>`;
  }
 }else b+=mineralMosaic(124,130,638,270,{cols:20-Math.round(p*9),rows:11-Math.round(p*5),colors:['#d7d5ba','#c5c8ac','#eaE2cb','#b8c0a2'],progress:1});
 b+='</g>';
 if(directed)b+=arrow(450,86,450,128,'#a8725d',4)+arrow(450,446,450,405,'#a8725d',4)+label(680,105,'ضغط موجه',17);
 else{
  b+=path('M87,158Q38,268 89,374L122,374Q72,266 123,158Z','url(#geo-magma)','#a57251',2);
  for(let i=0;i<4;i++)b+=path(`M${102+i*8},181q-28,85 0,164`,'none','#d4a66a',1.5);
  b+=label(450,106,'حرارة: إعادة تبلور صلبة دون انصهار',18);
 }
 b+=caption(directed?'معادن مفلطحة تنتظم عمودية على اتجاه الضغط في هذا القطاع':'حبيبات متداخلة تنمو دون تورق موجه: رخـام أو كوارتزيت في أمثلة الكتاب',449);
 return frame(b,'الصخر يتحول وهو صلب: نسيج متورق أو إعادة تبلور حرارية','نسب الحبيبات توضيحية؛ الانصهار ينقلنا للصهير ولا يسمى تحولًا صلبًا');
}
function detailedCycleDraw(s,p){
 const [from,to]=s.edge.split('>'),a=cycleNodes[from],b=cycleNodes[to];let body='';
 for(const [start,end]of cycleEdges){const x=cycleNodes[start],y=cycleNodes[end],active=start===from&&end===to,dx=y.x-x.x,dy=y.y-x.y,length=Math.hypot(dx,dy),trim=65;body+=arrow(x.x+dx/length*trim,x.y+dy/length*trim,y.x-dx/length*trim,y.y-dy/length*trim,active?'#a66c51':'#c9c6b4',active?4:1.3);}
 for(const [id,node]of Object.entries(cycleNodes)){
  body+=`<g data-cycle-node="${id}">`+rect(node.x-83,node.y-48,166,98,'#e9e2cf',`rx="13" stroke="${[from,to].includes(id)?'#8d9d7d':'#c1bda9'}" stroke-width="${[from,to].includes(id)?3:1}"`);
  if(id==='magma')body+=path(`M${node.x-47},${node.y-17}q48,-35 96,2l-8,23h-81Z`,'url(#geo-magma)','#b17b54',1)+circle(node.x-8,node.y-10,6,'#f0c57a');
  else if(id==='sediment')for(let i=0;i<13;i++)body+=sedimentGrain(node.x-49+i*31%95,node.y-11+i*17%23,5+i%3,true,palette[i%6]);
  else if(id==='igneous')body+=rock(node.x,node.y-6,'#9c9f87',.3);
  else if(id==='sedimentary')body+=strata(node.x-52,node.y-29,104,47,4);
  else for(let i=0;i<4;i++)body+=path(`M${node.x-53},${node.y-29+i*12}q30,-10 55,0t50,0`,'none',i%2?'#b8b798':'#7a8b72',8);
  body+=label(node.x,node.y+35,node.name,17)+'</g>';
 }
 body+=circle(a.x+(b.x-a.x)*p,a.y+(b.y-a.y)*p,8,'#e6c478','stroke="#a6814b" stroke-width="2"')+caption(cycleStep(from,to),457);
 return frame(body,'دورة الصخور: المادة تتغير بحسب العملية التي تختارها','المسارات متعددة؛ المؤشر يحدد الانتقال ولا يحسب زمن الدورة الجيولوجية');
}

import {cinemaProbe} from '../labs/kit.js';
const tidy=v=>String(v??'').replace(/([،؛:؟])(?=[^\s،])/g,'$1 ').replace(/([\u0621-\u064a])(?=\d)/g,'$1 ').replace(/(\d)(?=[\u0621-\u064a])/g,'$1 ').replace(/\s+/g,' ').trim();
function split(text,minimum=1){
 const s=tidy(text),count=Math.min(Math.max(minimum,Math.ceil(s.length/145)),Math.max(1,s.split(' ').length));
 if(count<=1)return [s];
 let out=[],rest=s;
 for(let n=count;n>1;n--){
  const size=rest.length/n,sp=[...rest.matchAll(/\s/g)].map(m=>m.index).filter(i=>i>0&&rest.slice(i+1).split(' ').length>=n-1);
  const loss=i=>Math.abs(size-i)+(i>154?35:0)-(/[.؟!]/.test(rest[i-1])?30:/[،؛]/.test(rest[i-1])?21:0);
  let pos=sp.sort((i,j)=>loss(i)-loss(j))[0];
  if(!pos)break;
  out.push(rest.slice(0,pos));rest=rest.slice(pos+1);
 }
 return [...out,rest];
}
const palettes=[null,['#102e38','#97ddbe','#f4ac80'],['#29253a','#ffc982','#e6adc9'],['#202038','#f5b0aa','#8ce6d6'],['#082b38','#84e4dc','#f6bc7c'],['#0e2442','#91cffa','#c4b9ff'],['#261e46','#c2bbff','#84e4d1'],['#282a2e','#f1c188','#b6dad2']];
export async function story(chapter,{human=false}={}){
 const {id,lessons}=chapter,dna=id===5||id===6,art=await (dna?import('./bio-cuts-56.js'):id===3||id===4?import('./bio-cuts-34.js'):import('./bio-cuts-127.js')), {mountLab}=await import('../labs/chapter'+id+'.js');
 let scenes=[],duration=0;const lab=new Map();
 function add(s){scenes.push({...s,start:duration,j:scenes.length});duration+=s.d}
 if(id===3&&!human)for(const s of (await import('./first-half.js')).default)add({...s});
 for(const l of lessons){
  if(id===3&&Number(l.id.split('-')[1])<=11)continue;
  const rows=art.cuts(l),cfg=mountLab(cinemaProbe,l);lab.set(l.id,{cfg,l});
  const common={lesson:l.id,part:tidy(l.title),pages:l.source.printed.join('، ')};
  function shot(h,a,cut,continuation=false){
   a=tidy(a);
   add({...common,h:tidy(h),a,cut,tag:cut.label,d:Math.max(6,Math.ceil(2+a.length/11.8)),continuation});
  }
  for(let k=0;k<l.explanation.length;k++){
   const para=l.explanation[k],row=rows[k];if(!row?.length)throw Error(l.id+' / '+k);
   const parts=timed[l.id+'_'+k]??art.filmSegments?.(l,k)??split(dna?art.filmParagraph(l,k):para.text,row.length);
   let prev;
   for(let i=0;i<Math.max(parts.length,row.length);i++){
    const c=row[Math.floor(i*row.length/Math.max(parts.length,row.length))];
    shot(para.title,parts[i]||c.text||c.label,c,c===prev);
    if(c.text&&parts[i]&&row[Math.floor((i+1)*row.length/Math.max(parts.length,row.length))]!==c){
     for(const s of split(c.text))shot(c.label,s,c,true);
    }
    prev=c;
   }
  }
  const app=l.applications?.[0],q=l.questions.find(q=>q.kind==='choice');
  const quiz=dna?art.filmQuiz(l):app&&app.question&&app.steps?.length&&app.answer&&String(app.answer).length<160?
    {a:app.question,b:[...app.steps,app.answer].join(' · ').length<175?[...app.steps,app.answer].join(' · '):app.answer}:
    {a:q.prompt+' '+q.options.join(' / '),b:q.options[q.answer]+' · '+q.explanation};
  const a=tidy(quiz.a),c=tidy(quiz.b);
  add({...common,h:'اختبر فهمك',a,b:'فكّر في إجابتك قبل كشف الحل.',c,tag:'تطبيق على الدرس',quiz:true,cut:rows[0][0],d:Math.max(16,Math.ceil(Math.max(a.length,c.length)/5.1+5))});
 }
 function draw(s,p){
  const {cfg,l}=lab.get(s.lesson),{from=0,to=1,state}=s.cut;
  const phase=from+(to-from)*p,st={...cfg.initial(),...state};
  let svg=(art.drawCut56?.(l,st,phase,p*s.d)??cfg.draw(st,phase,p*s.d)).match(/<svg\b[^]*?<\/svg>/)?.[0];
  if(!svg)throw Error('Missing picture '+s.lesson);
  if(from>to)svg=svg.replaceAll('الرؤوس تسحب الأكتين؛ لا يقصر أي خيط','تتباعد خطوط Z وتعود القطعة إلى طولها').replaceAll('حركة نوم: تقارب الوريقات مع الظلام','عودة الوريقات للانبساط بعد الظلام');
  return svg.replace('50 65 580 395','10 40 630 445').replace(/aria-label="[^"]*"/,'aria-label="'+s.cut.label.replaceAll('"','')+'"');
 }
 return {id,chapter,title:human?'التكاثر في الإنسان':chapter.title,scenes,duration,draw,palette:palettes[id]};
}

const timed={
 '3-12_0':['توجد الخصيتان في كيس الصفن خارج التجويف البطني بما يلائم تكوين الحيوانات المنوية. تنتقل الحيوانات المنوية إلى البربخ للنضج والتخزين.','يمتد الوعاء الناقل من البربخ. تضيف الحويصلتان المنويتان سائلًا غذائيًا، وتسهم البروستاتا وغدتا كوبر في تهيئة الوسط ومعادلة الحموضة.','يمر السائل المنوي عبر مجرى البول إلى الخارج. قارن موقع تكوين الخلايا بموقع إضافة الإفرازات إليها.'],
 '3-12_1':['تسند خلايا سرتولي الخلايا النامية وتغذيها. وبين الأنابيب تفرز الخلايا البينية هرمون التستوستيرون.','تتكاثر أمهات المني بالانقسام الميتوزي. تكبر الخلية في مرحلة النمو فتتكون خلية منوية أولية. يظل العدد ٢ن.','ينتج عن الميوزي الأول خليتان منويتان ثانويتان. تدخل كل منهما الميوزي الثاني وتتكون أربع طلائع منوية أحادية المجموعة الصبغية.','تستطيل الطلائع وتتمايز أجزاؤها. هذه مرحلة تشكّل، فلا يحدث فيها انقسام جديد.'],
 '3-13_2':['تتكاثر أمهات البيض ميتوزيًّا في المرحلة الجنينية، وتكبر مكوّنة خلايا بيضية أولية تحتوي كل منها على ٢ن.','تنقسم الخلية الأولية ميوزيًّا. قارن توزيع الصبغيات بتوزيع السيتوبلازم بين الناتجين.','تنتج خلية بيضية ثانوية كبيرة وجسم قطبي أول صغير. يحمل كل منهما ن.','عند دخول الحيوان المنوي وقبل تمام الإخصاب يكتمل الانقسام الميوزي الثاني. المحصلة بويضة واحدة وثلاثة أجسام قطبية عند اكتمال انقساماتها.']
};

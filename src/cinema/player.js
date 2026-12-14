import {esc,loadSaved,saveLocal} from '../labs/kit.js';
import {motionGuide} from './guide.js';
import {soundtrack} from './audio.js';
import {renderer,directional} from './frame.js';
import {story} from './story.js';
const clock=n=>[Math.floor(n/60),Math.floor(n%60)].map(x=>String(x).padStart(2,'0')).join(':');
const rootKey='bio.cinema.';
const norm=t=>t.toLowerCase().replace(/[ًٌٍَُِّْـ]/g,'').replace(/[إأآ]/g,'ا').replace(/ى/g,'ي');
const link=id=>'#film-'+id;
const key=id=>rootKey+id;
const valid=(t,end)=>Number.isFinite(t)&&t>0&&t<end?t:0;
export function handleFilmStageKey(event,toggle){
 if(![' ','Enter'].includes(event.key))return false;
 event.preventDefault();event.stopPropagation();toggle();return true;
}
export function gallery(chapters,meta){
 return `<section class="film-catalog"><span class="eyebrow">من أطلس الحياة إلى ذاكرة الأرض</span><h1>قاعة الأفلام</h1>
 <p>اختر فصلًا وشاهد حركته خطوة بخطوة. يتوقّف الفيلم عند كل سؤال حتى تختار كشف الحل، ويحتفظ هذا الجهاز بموضعك وملاحظاتك.</p>
 <div class="film-shelves">${chapters.map(c=>{
 const {id}=c, {duration,shots,questions}=meta[id],at=valid(loadSaved(key(id),0),duration);
 return `<article><a href="${link(id)}"><img width="640" height="360" alt="" src="./src/cinema/covers/${id}.webp"><span class="film-time" dir="ltr">${clock(duration)}</span>
 <div><small>الفصل ${id} &nbsp; / &nbsp; ${shots} مشهدًا · ${questions} وقفة</small><h2>${esc(c.title)}</h2><strong>${at?'استكمل من <bdi>'+clock(at)+'</bdi>':'شاهد الفصل'} ◀</strong></div>
 </a>${at?'<progress aria-label="موضع المشاهدة" max="'+duration+'" value="'+at+'"></progress>':''}
 ${id===3?'<a class="film-extra" href="#film-3-12">ابدأ من التكاثر في الإنسان · <bdi>40:06</bdi></a>':''}</article>`;
 }).join('')}</div></section>`;
}
function controls(m){
 return `<section class="cinema" style="--night:${m.palette[0]};--mint:${m.palette[1]};--amber:${m.palette[2]}">
 <header><div><a href="#films">قاعة الأفلام</a>　/　<a href="#chapter-${m.id}">الفصل ${m.id}</a><h1>${esc(m.title)}</h1></div>
 <div class="film-summary">${m.scenes.length} مشهدًا　·　${m.scenes.filter(s=>s.quiz).length} وقفة للتفكير</div></header>
 <div class="film-layout">
 <div class="film-main">
 <div class="film-stage">
 <canvas role="button" tabindex="0" aria-keyshortcuts="Space Enter" aria-pressed="false" aria-label="تشغيل الفيلم التعليمي، والنص المتزامن أسفل المشغّل" dir="rtl"></canvas>
 <div class="film-transport">
 <div class="film-scrub" dir="ltr"><output data-time></output><input type="range" data-seek min="0" max="${m.duration}" step="0.05" aria-label="وقت المشاهدة"><span>${clock(m.duration)}</span></div>
 <div class="film-keys"><button class="film-primary" data-act="play">▶ تشغيل</button><button data-act="back">رجوع ١٠ ث</button><button data-act="forward">تقدّم ١٠ ث</button>
 <button data-act="repeat">↻ المشهد</button><button data-act="next">السؤال التالي</button>
 <select data-speed aria-label="سرعة العرض" dir="ltr">${[.5,.75,1,1.25,1.5,2].map(x=>'<option value="'+x+'">'+x+'×</option>').join('')}</select>
 <button data-act="expand" aria-label="ملء الشاشة" title="ملء الشاشة">⛶</button></div>
 <div class="film-keys film-options"><label>الصوت <select data-audio aria-describedby="film-audio-note"><option value="off">مكتوم</option><option value="real">التسجيلات فقط</option><option value="all">تسجيلات وتمثيل تعليمي</option></select></label>
 <label>المستوى <input type="range" min="0" max="100" step="1" dir="ltr" data-volume></label>
 <label><input type="checkbox" data-auto checked> توقّف عند الأسئلة</label>
 <button data-act="reveal" hidden>اكشف الحل</button></div>
 <small id="film-audio-note" class="film-audio-note">التسجيلات لأفعال مماثلة، والتمثيل التعليمي للظواهر الصامتة اختياري.</small>
 <div data-status role="status"></div>
 </div></div>
 <section class="film-copy">
 <div class="film-row"><span data-position></span><span data-sound></span></div>
 <h2 data-heading></h2><p data-line></p><p data-add></p>
 <div class="film-row"><a data-lab></a><a href="#exam-${m.id}">تدريب الفصل</a><button data-act="mark"></button><button data-act="share">انسخ رابط اللقطة</button><button data-act="reset">من البداية</button></div>
 <label>ملاحظاتي على المشهد<textarea maxlength="3500" rows="2" data-note placeholder="ما الفكرة التي تريد الرجوع إليها؟"></textarea></label>
 <small>تُحفظ على هذا الجهاز. ركّز لوحة المفاتيح على مساحة الفيديو ثم اضغط Enter أو المسافة للتشغيل والإيقاف، واستخدم السهمين لتغيير الوقت.</small></section>
 </div>
 <aside class="film-aside"><h2>دليل المشاهد</h2>
 <input type="search" data-query aria-label="البحث في مشاهد الفصل" placeholder="ابحث عن درس أو فكرة…">
 <div class="film-row"><select aria-label="تصفية المشاهد" data-filter><option value="all">كل المشاهد</option><option value="actions">دليل المؤثرات</option><option value="quiz">الأسئلة</option><option value="marked">علاماتي</option><option value="notes">ملاحظاتي</option></select><button data-act="focus">المشهد الحالي</button></div>
 <small data-hint hidden>اختر حركة للرجوع إلى ما قبلها. يظل اختيار الصوت كما ضبطته.</small>
 <div data-list></div></aside></div></section>`;
}
export async function openFilm(root,chapter,route){
 const m=await story(chapter), {id,duration,scenes}=m;
 if(!root.isConnected)return ()=>{};
 root.innerHTML=controls(m);
 const $=q=>root.querySelector(q), act=x=>$('[data-act="'+x+'"]');
 const paint=await renderer($('canvas'),m);
 if(!root.isConnected)return ()=>{};
 const controller=new AbortController();
 const on=(el,event,fn)=>el.addEventListener(event,fn,{signal:controller.signal});
 const msg=t=>$('[data-status]').textContent=t;
 const guide=await motionGuide(m);
 if(!root.isConnected){paint.dispose();return ()=>{}}
 const volume=$('[data-volume]'),signal=$('[data-sound]');
 volume.value=loadSaved(rootKey+'volume',83);
 const sound=soundtrack(msg);
 sound.volume(+volume.value/100);
 let activeEvent=null;
 function showAction(){
   const event=guide[s.j].findLast(e=>e.at<=t+.00001);
   if(event!==activeEvent){activeEvent=event;if(filter.value==='actions')active()}
   const allowed=e=>audio.value==='all'||audio.value==='real'&&e.real;
   const current=guide[s.j].findLast(e=>allowed(e)&&t>=e.start&&t<e.end+.36);
   const caption=audio.value==='off'||!+volume.value?'الصوت مكتوم':current?.caption||'';
   if(signal.textContent!==caption)signal.textContent=caption;
 }
 const title=new Map(chapter.lessons.map(l=>[l.id,l.title]));
 const noteKey=s=>key(id)+'.note.'+s.j;
 const marks=new Set([].concat(loadSaved(key(id)+'.marks',[])).filter(Number.isInteger));
 const [anchor,exact]=route.slice(6).split('@');
 const getStart=()=>exact!=null?valid(Number(exact),duration):anchor.includes('-')?scenes.find(s=>s.lesson===anchor)?.start??0:valid(loadSaved(key(id),0),duration);
 let t=getStart(),s,playing=false,dead=false,waiting=false,raf=0,stamp=0,lastSave=-1,lastCopy='',lastDraw=-1,painting=false,again=false;
 const speed=$('[data-speed]'),audio=$('[data-audio]'),auto=$('[data-auto]'),note=$('[data-note]'),seek=$('[data-seek]'),list=$('[data-list]'),filter=$('[data-filter]'),query=$('[data-query]');
 speed.value=loadSaved(rootKey+'speed',1);if(!speed.value)speed.value='1';
 audio.value=loadSaved(rootKey+'audio','all');if(!audio.value)audio.value='off';
 auto.checked=loadSaved(rootKey+'auto',true)===true;
 sound.setMode(audio.value);sound.speed(+speed.value);
 const save=()=>{if(!saveLocal(key(id),t))msg('تعذّر الحفظ على هذا الجهاز.');lastSave=t};
 const sceneAt=time=>scenes.findLast(v=>v.start<=time)||scenes[0];
 const noteAt=v=>loadSaved(noteKey(v),'');
 function active(center=false){
   const prev=list.querySelector('[aria-current]');
   const now=filter.value==='actions'?(activeEvent&&list.querySelector('[data-motion="'+activeEvent.id+'"]')):list.querySelector('[data-index="'+s.j+'"]');
   if(prev!==now){prev?.removeAttribute('aria-current');now?.setAttribute('aria-current','true')}
   if(now&&(center||prev!==now&&!list.matches(':hover,:focus-within')))list.scrollTop=now.offsetTop-list.clientHeight*.38;
 }
 function index(){
   let last, html='',q=norm(query.value.trim());
   $('[data-hint]').hidden=filter.value!=='actions';
   for(const v of scenes){
    const k=filter.value;
    if(k==='actions'){
      for(const e of guide[v.j]){
        if(q&&!norm(e.caption+' '+v.part+' '+v.tag).includes(q))continue;
        if(last!==v.lesson){last=v.lesson;html+='<h3>'+esc(title.get(last)||v.part)+'</h3>'}
        html+='<button data-motion="'+e.id+'" data-at="'+e.at+'"><bdi>'+clock(e.start)+'</bdi><span>'+esc(e.caption)+'</span></button>';
      }
      continue;
    }
    if(k==='quiz'&&!v.quiz||k==='marked'&&!marks.has(v.j)||k==='notes'&&!noteAt(v))continue;
    if(q&&!norm([v.h,v.a,v.b,v.part,v.tag,title.get(v.lesson),noteAt(v)].join(' ')).includes(q))continue;
    if(last!==v.lesson){last=v.lesson;html+='<h3>'+esc(title.get(last)||v.part)+'</h3>'}
    html+='<button data-index="'+v.j+'"><bdi>'+clock(v.start)+'</bdi><span>'+(marks.has(v.j)?'★ ':'')+(v.quiz?'؟ ':'')+esc(k==='notes'?String(noteAt(v)).slice(0,65):v.legacy?v.h:v.tag||v.h)+'</span></button>';
   }
   list.innerHTML=html||'<p>لا توجد مشاهد مطابقة.</p>';active(true);
 }
 function buttons(){
   const canvas=$('canvas');
   canvas.setAttribute('aria-label',(playing?'إيقاف':'تشغيل')+' الفيلم التعليمي، والنص المتزامن أسفل المشغّل');
   canvas.setAttribute('aria-pressed',String(playing));
   act('play').textContent=waiting?'اكشف الحل وتابع':playing?'Ⅱ إيقاف':t===duration?'▶ إعادة':'▶ تشغيل';
   act('mark').textContent=marks.has(s.j)?'★ إزالة العلامة':'☆ ضع علامة';
   act('mark').setAttribute('aria-pressed',String(marks.has(s.j)));
   act('reveal').hidden=!s.quiz||t>=s.start+.53*s.d;
   act('next').disabled=!scenes.some(v=>v.quiz&&v.start>s.start);
 }
 async function draw(){
   if(dead)return;
   if(painting){again=true;return}
   painting=true;
   do{
    again=false;
    try{await paint(s,Math.min(1,(t-s.start)/s.d))}
    catch(error){if(!dead){pause();msg('لم تكتمل الصورة. حاول إعادة المشهد.');console.error(error)}break}
   }while(again&&!dead);
   painting=false;
 }
 function update(force=false){
   const was=s;s=sceneAt(t);
   const answer=s.quiz&&t>=s.start+s.d*.53;
   const copy=s.j+'-'+answer;
   if(copy!==lastCopy||force){
    lastCopy=copy;
    $('[data-heading]').textContent=s.h;
    $('[data-position]').textContent='المشهد '+(s.j+1)+' / '+scenes.length+' · '+s.part+(s.pages?' · ص '+s.pages:'');
    $('[data-line]').textContent=directional(s.a);
    $('[data-add]').textContent=directional(answer?s.c:s.b||'');
    $('[data-lab]').href='#lesson-'+s.lesson;
    $('[data-lab]').textContent='افتح معمل الدرس ↗';
    if(was!==s){note.value=noteAt(s);active()}
    buttons();
   }
   showAction();
   const time=$('[data-time]'),stampText=clock(t);
   if(time.textContent!==stampText){time.textContent=stampText;seek.setAttribute('aria-valuetext',stampText)}
   seek.value=t;

   if(force||was!==s||Math.abs(t-lastDraw)>=1/24){lastDraw=t;draw()}
 }
 function pause(){
   playing=false;cancelAnimationFrame(raf);sound.stop();buttons();save();
 }
 function move(time,hold=false){
   const next=Math.max(0,Math.min(duration,time));
   waiting=hold&&auto.checked;
   if(waiting||next===duration)pause();
   t=next;stamp=performance.now();
   msg(waiting?'خذ وقتك في التفكير. يمكنك كشف الحل مع بقاء الفيلم متوقفًا.':'');
   update(true);save();sound.locate(s,t,playing,true);
 }
 function loop(now){
   if(dead||!playing)return;
   const prev=t;
   const to=t+Math.min(.35,Math.max(0,now-stamp)/1000)*Number(speed.value);
   stamp=now;
   if(s.quiz&&auto.checked&&prev<s.start+s.d*.45&&to>=s.start+s.d*.45){move(s.start+s.d*.45,true);return}
   if(to>=duration){move(duration);msg('انتهى الفيلم. يمكنك مراجعة الأسئلة من دليل المشاهد.');return}
   t=to;update();sound.locate(s,t,true,false,prev);
   if(Math.abs(t-lastSave)>2)save();
   raf=requestAnimationFrame(loop);
 }
 function toggle(){
   if(playing){pause();return}
   if(t>=duration)move(0);
   if(waiting)move(s.start+s.d*.55);
   playing=true;buttons();stamp=performance.now();sound.locate(s,t,true,true);raf=requestAnimationFrame(loop);
 }
 function select(v){
   if(!v)return;
   if(v.quiz&&auto.checked)move(v.start+.45*v.d,true);else move(v.start);
 }
 function full(){
   const stage=$('.film-stage');
   if(document.fullscreenElement){document.exitFullscreen();return}
   const fallback=()=>stage.classList.toggle('expanded');
   if(stage.classList.contains('expanded')||!stage.requestFullscreen)fallback();
   else stage.requestFullscreen().catch(fallback);
 }
 const actions={
   play:toggle,repeat:()=>move(s.start),back:()=>move(t-10),forward:()=>move(t+10),reset:()=>move(0),
   next:()=>select(scenes.find(v=>v.quiz&&v.start>s.start)),expand:full,
   reveal:()=>{pause();move(s.start+s.d*.55)},
   focus:()=>{filter.value='all';query.value='';index()},
   mark:()=>{if(marks.has(s.j))marks.delete(s.j);else marks.add(s.j);saveLocal(key(id)+'.marks',[...marks]);buttons();index()},
   async share(){const url=new URL(location.href);url.hash=link(id)+'@'+Math.floor(Math.min(t,duration-.1));
    try{await navigator.clipboard.writeText(url.href);msg('تم نسخ رابط هذه اللحظة.')}catch{window.prompt('انسخ الرابط',url.href)}}
 };
 on(root,'click',e=>{
   const b=e.target.closest('button');if(!b)return;
   if(b.hasAttribute('data-motion')){move(+b.dataset.at);if(innerWidth<900)$('.film-stage').scrollIntoView({block:'start'})}
   else if(b.hasAttribute('data-index')){select(scenes[+b.dataset.index]);if(innerWidth<900)$('.film-stage').scrollIntoView({block:'start'})}
   else actions[b.dataset.act]?.();
 });
 on($('canvas'),'click',toggle);
 on($('canvas'),'keydown',e=>handleFilmStageKey(e,toggle));
 on(seek,'input',()=>move(+seek.value));
 on(speed,'change',()=>{sound.speed(+speed.value);saveLocal(rootKey+'speed',+speed.value)});
 on(auto,'change',()=>{if(!auto.checked){waiting=false;buttons();msg('')}saveLocal(rootKey+'auto',auto.checked)});
 on(volume,'input',()=>{sound.volume(+volume.value/100);saveLocal(rootKey+'volume',+volume.value);showAction()});
 on(audio,'change',()=>{sound.setMode(audio.value);sound.locate(s,t,playing,true);update(true);saveLocal(rootKey+'audio',audio.value)});
 on(note,'input',()=>{if(!saveLocal(noteKey(s),note.value))msg('لم تُحفظ الملاحظة. راجع مساحة التخزين.');if(filter.value==='notes')index()});
 on(note,'focus',()=>{if(playing)pause()});
 on(query,'input',index);on(filter,'change',index);
 on(window,'keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('input,button,textarea,select,a,dialog,[contenteditable]'))return;
   const shortcuts={' ':toggle,ArrowLeft:actions.back,ArrowRight:actions.forward,Escape:()=>$('.film-stage').classList.remove('expanded')};
   if(Object.hasOwn(shortcuts,e.key)){e.preventDefault();shortcuts[e.key]()}
 });
 on(document,'visibilitychange',()=>{if(document.hidden)pause()});
 on(window,'pagehide',pause);
 update(true);index();
 if(auto.checked&&s.quiz&&t>=s.start+s.d*.45-.001&&t<s.start+s.d*.53){waiting=true;buttons();msg('فكّر أولًا، ثم اكشف الحل.')}
 return ()=>{dead=true;controller.abort();pause();paint.dispose();sound.destroy()};
}

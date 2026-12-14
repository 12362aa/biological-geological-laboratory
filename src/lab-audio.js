/** Keep illustrative signals separate from tool and notebook recordings. */
import {lessonCueProfile, motionURLs, sceneCueIndex} from './labs/lesson-cues.js';
import {watchScene} from './labs/scene-signals.js';
const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number.isFinite(Number(v))?Number(v):min));
const pencils=['pencil-1','pencil-2','pencil-3'];
const notebookSounds=[...pencils,'page-turn'];
const contactSounds={streak:'stone-scrape',scratch:'mineral-scratch'};
export const LAB_AUDIO_RECORDINGS=Object.freeze(Object.fromEntries(
 [...Object.values(contactSounds),...notebookSounds].map(id=>[id,new URL('./audio/'+id+'.mp3',import.meta.url).href])
));
const supported = {...LAB_AUDIO_RECORDINGS, ...motionURLs};
export function getLabAudioProfile(lesson){
 const id=lesson?.id??lesson;
 const contact=id==='7-10'?'streak':id==='7-11'?'scratch':null;
 return {id,policy:contact?'geological-contact':'silent',contact};
}
export function readLabAudioState(mount,profile){
 if(profile?.policy!=='geological-contact'||mount?.querySelector('[data-action="play"]')?.getAttribute('aria-pressed')!=='true')return null;
 const contact=profile.contact;
 const visible=[...mount.querySelectorAll('[data-audio-contact]')].some(el=>!el.closest('[hidden]')&&el.getAttribute('data-audio-contact')===contact);
 return visible?{kind:contactSounds[contact],contact}:null;
}
const recordingBytes=new Map(),decodedRecordings=new Map();

/** Shared across mounted lessons: navigation does not download recordings again. */
export function loadLabAudioRecording(url,context){
  const key=String(url);
  if(!recordingBytes.has(key)){
    const pending=Promise.resolve().then(()=>fetch(key)).then(response=>{if(!response.ok)throw new Error('Audio recording unavailable');return response.arrayBuffer();});
    recordingBytes.set(key,pending);void pending.catch(()=>{if(recordingBytes.get(key)===pending)recordingBytes.delete(key);});
  }
  if(!decodedRecordings.has(key)){
    const pending=recordingBytes.get(key).then(bytes=>context.decodeAudioData(bytes.slice(0)));
    decodedRecordings.set(key,pending);void pending.catch(()=>{if(decodedRecordings.get(key)===pending)decodedRecordings.delete(key);});
  }
  // Long sessions can visit 86 lessons. Keep the shared cache bounded.
  while (decodedRecordings.size > 40) {
    const first = decodedRecordings.keys().next().value;
    decodedRecordings.delete(first);
    recordingBytes.delete(first);
  }
  return decodedRecordings.get(key);
}
export function createLabAudioEngine({contextFactory,recordingLoader=loadLabAudioRecording,onError=()=>{}}={}){
  let context=null,master=null,enabled=false,volume=.35,dead=false,transition=null,revision=0,appliedRevision=0,soundEpoch=0;
  const live=new Set(),recordings=new Map(),loading=new Map(),pendingActions=new Map(),sampledActions=new Map();
  const fail=()=>{enabled=false;stopAll();try{onError();}catch{ /* A UI error must not reject a browser audio transition. */ }};
  function own(nodes,sources){const item={nodes,sources,stopped:false};live.add(item);let remaining=sources.length;for(const s of sources)s.onended=()=>{if(--remaining<=0)remove(item);};return item;}
  function remove(item){if(item.stopped)return;item.stopped=true;for(const s of item.sources){try{s.stop();}catch{}}for(const n of item.nodes){try{n.disconnect();}catch{}}live.delete(item);}
  function stopAll(){soundEpoch++;pendingActions.clear();sampledActions.clear();for(const item of [...live])remove(item);}
  function stopKinds(ids){
    for(const id of ids){
      pendingActions.delete(id);
      const item=sampledActions.get(id);
      if(item)remove(item);
      sampledActions.delete(id);
    }
  }
  function loadRecording(id){
    if(!loading.has(id)){
      const pending=recordingLoader?Promise.resolve().then(()=>recordingLoader(supported[id],context)).then(buffer=>Number.isFinite(buffer?.duration)&&buffer.duration>0?buffer:null).catch(()=>null):Promise.resolve(null);
      loading.set(id,pending);void pending.then(buffer=>{if(!dead&&buffer)recordings.set(id,buffer);else loading.delete(id);});
    }
    return loading.get(id);
  }
  let selected=[];
  function primeRecordings(){
    if(recordingLoader)for(const id of selected)if(Object.hasOwn(supported,id))void loadRecording(id);
  }
  const audible=()=>!dead&&enabled&&volume>0&&context?.state==='running'&&master;
  async function closeContext(){if(context&&context.state!=='closed')try{await context.close();}catch{}}
  async function reconcile(){
    // Serialize suspend/resume. Each completion rechecks the latest intent, so a
    // late hide/mute cannot override a newer show/enable, or revive a disposal.
    for(;;){
      if(dead){stopAll();await closeContext();return;}
      const requested=enabled,startedAt=revision;
      if(!requested){
        stopAll();
        if(context&&context.state!=='suspended'&&context.state!=='closed')try{await context.suspend();}catch{}
        if(dead||enabled!==requested||revision!==startedAt)continue;
        appliedRevision=revision;return;
      }
      try{
        if(!context){
          const Factory=contextFactory||(()=>{const C=globalThis.AudioContext||globalThis.webkitAudioContext;if(!C)throw new Error('AudioContext unavailable');return new C({latencyHint:'interactive'});});
          context=Factory();master=context.createGain();master.gain.value=volume;master.connect(context.destination);
        }
        if(context.state!=='running')await context.resume();
      }catch{
        if(dead||revision!==startedAt)continue;
        fail();appliedRevision=revision;return;
      }
      if(dead||enabled!==requested||revision!==startedAt)continue;
      if(context.state!=='running'){fail();appliedRevision=revision;return;}
      primeRecordings();
      appliedRevision=revision;return;
    }
  }
  async function setEnabled(next,ids=Object.keys(LAB_AUDIO_RECORDINGS)){
    if(dead)return false;
    const requested=Boolean(next);selected=requested?ids:[];enabled=requested;revision++;
    if(!requested)stopAll();
    do{
      if(!transition){
        // Start immediately within the original user gesture; no promise queue
        // defers the first AudioContext.resume() beyond activation.
        const pending=reconcile();
        transition=pending.finally(()=>{transition=null;});
      }
      await transition;
    }while(!dead&&appliedRevision!==revision);
    return requested&&!dead&&enabled&&context?.state==='running';
  }
  function playRecording(buffer,id){
    if(!audible())return false;
    // A repeated physical action may arrive before its recording ends. Keep
    // one copy of each sample to avoid stacking into a loud burst.
    if(sampledActions.get(id)&&!sampledActions.get(id).stopped)return false;
    const source=context.createBufferSource(),gain=context.createGain();source.buffer=buffer;source.playbackRate.value=1;gain.gain.value=1;source.connect(gain);gain.connect(master);sampledActions.set(id,own([source,gain],[source]));source.start();source.stop(context.currentTime+buffer.duration);return true;
  }
  function play(action){
    if(!audible()||!action||!Object.hasOwn(supported,action.kind))return false;
    let id=action.kind;
    if(!recordingLoader||!id)return false;
    if(recordings.has(id))return recordings.get(id)?playRecording(recordings.get(id),id):false;
    const token={},epoch=soundEpoch,requestedAt=context.currentTime;pendingActions.set(id,token);
    void loadRecording(id).then(buffer=>{
      if(pendingActions.get(id)!==token)return;pendingActions.delete(id);
      // Loading must never replay a stale gesture after mute, navigation or a
      // slow first download. Repeated pending actions collapse to one.
      if(epoch!==soundEpoch||!audible()||context.currentTime-requestedAt>(Object.hasOwn(motionURLs,id) ? .18 : .35))return;
      if(buffer)playRecording(buffer,id);
    });
    return true;
  }
  function setContinuous(){return;}
  function setVolume(next){volume=clamp(next,0,1);if(master)master.gain.setTargetAtTime(volume,context.currentTime,.025);if(volume===0)stopAll();return volume;}
  function dispose(){if(dead)return;dead=true;enabled=false;revision++;stopAll();try{master?.disconnect();}catch{}void closeContext();recordings.clear();loading.clear();}
  return {setEnabled,setVolume,play,setContinuous,stopAll,stopKinds,dispose,get enabled(){return enabled;},get volume(){return volume;},get activeSources(){return [...live].reduce((n,item)=>n+item.sources.length,0);}};
}


/** Mount after the apparatus, and dispose before changing lessons. */
export function mountLabAudio(mount,{lesson,engineFactory=createLabAudioEngine}={}){
 if(!mount?.ownerDocument)return ()=>{};
 const profile=getLabAudioProfile(lesson),doc=mount.ownerDocument,win=doc.defaultView||globalThis,abort=new win.AbortController();
 const tool=contactSounds[profile.contact], cueProfile=lessonCueProfile(profile.id);
 let motion=false;
 const toolName=profile.contact==='streak'?'لوح المخدش':'قلم الصلادة';
 let dead=false,tools=false,book=false,hidden=Boolean(doc.hidden),pageHidden=false,contactKey='',lastUI='',error='',pencil=0;
 const engine=engineFactory({onError:()=>{
  tools=book=motion=false;error='تعذّر تشغيل الصوت. يمكنك متابعة المشهد وتسجيل الملاحظات.';update();
 }});
 const toolbar=doc.createElement('section');toolbar.className='lab-audio';toolbar.setAttribute('aria-label','أصوات الأطلس');
 toolbar.innerHTML=`<div class="lab-audio-controls">
   ${tool?'<button type="button" class="quiet-button" data-lab-audio-toggle aria-pressed="false"></button>':''}
   ${cueProfile?'<button type="button" class="quiet-button" data-motion-audio-toggle aria-pressed="false"></button>':''}
   <button type="button" class="quiet-button" data-notebook-audio-toggle aria-pressed="false"></button>
   <label>المستوى <input data-lab-audio-volume type="range" min="0" max="100" value="35" aria-label="مستوى أصوات الأطلس"><output>35٪</output></label>
  </div>
  <p role="status" data-lab-audio-status></p>
  <details><summary>عن التسجيلات</summary>
   ${tool?'<p>تسجيل حقيقي لاحتكاك حجر يقرّب صوت '+toolName+' عند بدء التلامس. لا يحدّد الصوت نوع المعدن أو نتيجة الاختبار.</p>':''}
   <p>التمثيل الصوتي إشارة تعليمية اختيارية لمتابعة التغيّر في الرسم. لا يمثّل الصوت الحقيقي للظاهرة أو سرعة حدوثها.</p>
   <a href="./src/audio/motion/CREDITS.md" target="_blank" rel="noopener">مصادر إشارات الحركة</a>
   <p>يمكنك سماع قلم عند حفظ المشاهدة وتقليب ورقة عند تفريغ الدفتر. هذه أصوات للدفتر فقط. تعمل كل الأدوات دون صوت.</p>
   <a href="./src/audio/CREDITS.md" target="_blank" rel="noopener">مصادر التسجيلات ورخصها</a>
  </details>`;
 mount.prepend(toolbar);
 const on=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:abort.signal});
 const allowed=()=>!hidden&&!pageHidden&&!dead&&mount.isConnected&&engine.enabled&&engine.volume>0;
 function update(){
  if(dead)return;
  const active=tools||book||motion;
  const message=error||(active&&(hidden||pageHidden)?'الصوت متوقف أثناء إخفاء الصفحة.':
   active&&!engine.volume?'مستوى الصوت صفر.':
   [tools?'يُسمع احتكاك الحجر عند ملامسة '+toolName+' للعينة.':tool?'صوت الأداة مغلق.':motion?'':'المشهد هادئ.',
    motion?'إشارة تعليمية عند '+cueProfile.label+'.':cueProfile?'التمثيل الصوتي مغلق.':'',
    book?'صوت القلم عند الحفظ والورق عند التفريغ.':'صوت الدفتر مغلق.'].filter(Boolean).join(' '));
  const key=message+'|'+tools+'|'+book;
  if(key===lastUI)return;lastUI=key;
  function setButton(selector,on,name){
   const button=toolbar.querySelector(selector);
   button.setAttribute('aria-pressed',String(on));button.textContent=(on?'اكتم ':'فعّل ')+name;
  }
  if(cueProfile)setButton('[data-motion-audio-toggle]',motion,'التمثيل الصوتي');
  if(tool)setButton('[data-lab-audio-toggle]',tools,'صوت '+toolName);
  setButton('[data-notebook-audio-toggle]',book,'أصوات الدفتر');
  toolbar.querySelector('[data-lab-audio-status]').textContent=message;
 }
 function stopTool(){
  contactKey='';
  if(!tool)return;
  if(engine.stopKinds)engine.stopKinds([tool]);else engine.stopAll();
 }
 function stop(){engine.stopAll();contactKey='';}
 function sync(){
  if(dead)return;
  if(!mount.isConnected){stop();if(engine.enabled)void engine.setEnabled(false);return;}
  const state=tools&&allowed()?readLabAudioState(mount,profile):null;
  if(!state&&contactKey)stopTool();
  // A timer can fire before AudioContext.resume() settles. Only consume a
  // contact after the engine accepts it, while the tool is still touching.
  if(state&&state.contact!==contactKey&&engine.play({kind:state.kind}))contactKey=state.contact;
 }
 function refresh(){
  if(dead)return;
  const ids=[...(tools?[tool]:[]),...(book?notebookSounds:[]),...(motion?cueProfile.samples:[])];
  if(hidden||pageHidden||!ids.length)stop();
  void engine.setEnabled(Boolean(ids.length)&&!hidden&&!pageHidden,ids).then(sync);
  update();
 }
 on(toolbar,'click',event=>{
  if(event.target.closest('[data-lab-audio-toggle]')){
   tools=!tools;if(!tools)stopTool();
  }else if(event.target.closest('[data-motion-audio-toggle]')){
   motion=!motion;if(!motion)stopMotion();
  }else if(event.target.closest('[data-notebook-audio-toggle]')){
   book=!book;if(!book)engine.stopKinds?.(notebookSounds);
  }else return;
  error='';refresh();
 });
 on(toolbar,'input',event=>{
  if(!event.target.matches('[data-lab-audio-volume]'))return;
  const volume=engine.setVolume(Number(event.target.value)/100);
  toolbar.querySelector('output').textContent=Math.round(volume*100)+'٪';
  if(!volume)stop();sync();update();
 });
 on(mount,'notebook-saved',event=>{
  if(!book||!allowed()||!event.target.matches('.notebook-host'))return;
  const action=event.detail?.action;
  if(!['record','clear'].includes(action))return;
  engine.stopKinds?.(notebookSounds);
  engine.play({kind:action==='clear'?'page-turn':pencils[pencil++%pencils.length]});
 });
 if(tool){
  on(mount,'click',event=>{
   if(toolbar.contains(event.target))return;
   if(['play','step','reset'].includes(event.target.closest('[data-action]')?.dataset.action))stopTool();
   queueMicrotask(sync);
  });
  for(const type of ['input','change'])on(mount,type,event=>{
   if(!event.target.matches('[data-control]'))return;
   stopTool();queueMicrotask(sync);
  });
 }
 on(doc,'visibilitychange',()=>{hidden=Boolean(doc.hidden);refresh();});
 on(win,'pagehide',()=>{pageHidden=true;refresh();});
 on(win,'pageshow',()=>{pageHidden=false;hidden=Boolean(doc.hidden);refresh();});
 let previous=null, changes=0, lastChange=-Infinity;
 const variants=new Map();
 const stopMotion=()=>{if(cueProfile)engine.stopKinds?.(cueProfile.samples);};
 const unwatch=cueProfile?watchScene(mount,frame=>{
  const {trigger}=cueProfile;
  const before=previous;
  const now=previous={
   phase: frame.phase, paused: frame.paused, control: frame.control,
   state: frame.state, selected: trigger.keys?{...frame.state}:null,
   value: trigger.key?frame.readings[trigger.key]:null
  };
  if(!before)return;
  const rewound=now.phase<before.phase || frame.reason==='reset' || frame.control;
  if(rewound&&!trigger.keys)changes=0;
  const index=sceneCueIndex(cueProfile,before,now,changes);
  if(trigger.key && index>=0)changes++;
  if(!motion||!allowed())return;
  if((now.paused&&!before.paused)||frame.reason==='reset'||frame.reason==='step'||(frame.control&&!trigger.keys))stopMotion();
  if(index<0)return;
  const time=win.performance.now();
  // Changing a slider should produce one short gesture, not dozens of clicks.
  if(now.control && time-lastChange<320)return;
  lastChange=time;
  const sounds=cueProfile.cues[index].clips, n=variants.get(index)||0;
  stopMotion();
  if(engine.play({kind:sounds[n%sounds.length]})){
   variants.set(index,n+1);
   if(trigger.keys)changes++;
  }
 }):()=>{};
 const timer=tool?win.setInterval(sync,60):null;update();
 return()=>{
  if(dead)return;dead=true;abort.abort();unwatch();
  if(timer!==null)win.clearInterval(timer);
  stop();engine.dispose();toolbar.remove();
 };
}

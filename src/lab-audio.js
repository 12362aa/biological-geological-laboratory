/** Recorded geological tool contact. Microscopic/physiological processes stay silent. */
const clamp=(v,min,max)=>Math.min(max,Math.max(min,Number.isFinite(Number(v))?Number(v):min));
export const LAB_AUDIO_RECORDINGS=Object.freeze({'stone-scrape':new URL('./audio/stone-scrape.mp3',import.meta.url).href});
export function getLabAudioProfile(lesson){const id=typeof lesson==='object'?lesson.id:lesson;return {id,policy:['7-10','7-11'].includes(id)?'geological-contact':'silent'};}
export function readLabAudioState(mount,profile){
 if(profile?.policy!=='geological-contact'||mount?.querySelector('[data-action="play"]')?.getAttribute('aria-pressed')!=='true')return null;
 const contact=[...mount.querySelectorAll('[data-audio-contact]')].find(el=>!el.closest('[hidden]')&&['streak','scratch'].includes(el.getAttribute('data-audio-contact')));
 return contact?{kind:'stone-scrape',contact:contact.getAttribute('data-audio-contact')}:null;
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
  return decodedRecordings.get(key);
}
export function createLabAudioEngine({contextFactory,recordingLoader=loadLabAudioRecording,onError=()=>{}}={}){
  let context=null,master=null,enabled=false,volume=.35,dead=false,transition=null,revision=0,appliedRevision=0,soundEpoch=0;
  const live=new Set(),recordings=new Map(),loading=new Map(),pendingActions=new Map(),sampledActions=new Map();
  const fail=()=>{enabled=false;stopAll();try{onError();}catch{ /* A UI error must not reject a browser audio transition. */ }};
  function own(nodes,sources){const item={nodes,sources,stopped:false};live.add(item);let remaining=sources.length;for(const s of sources)s.onended=()=>{if(--remaining<=0)remove(item);};return item;}
  function remove(item){if(item.stopped)return;item.stopped=true;for(const s of item.sources){try{s.stop();}catch{}}for(const n of item.nodes){try{n.disconnect();}catch{}}live.delete(item);}
  function stopAll(){soundEpoch++;pendingActions.clear();sampledActions.clear();for(const item of [...live])remove(item);}
  function loadRecording(id){
    if(!loading.has(id)){
      const pending=recordingLoader?Promise.resolve().then(()=>recordingLoader(LAB_AUDIO_RECORDINGS[id],context)).then(buffer=>Number.isFinite(buffer?.duration)&&buffer.duration>0?buffer:null).catch(()=>null):Promise.resolve(null);
      loading.set(id,pending);void pending.then(buffer=>{if(!dead)recordings.set(id,buffer);});
    }
    return loading.get(id);
  }
  function primeRecordings(){if(recordingLoader)for(const id of Object.keys(LAB_AUDIO_RECORDINGS))void loadRecording(id);}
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
  async function setEnabled(next){
    if(dead)return false;
    const requested=Boolean(next);enabled=requested;revision++;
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
    if(!audible()||!action||!Object.hasOwn(LAB_AUDIO_RECORDINGS,action.kind))return false;
    let id=action.kind;
    if(!recordingLoader||!id)return false;
    if(recordings.has(id))return recordings.get(id)?playRecording(recordings.get(id),id):false;
    const token={},epoch=soundEpoch,requestedAt=context.currentTime;pendingActions.set(id,token);
    void loadRecording(id).then(buffer=>{
      if(pendingActions.get(id)!==token)return;pendingActions.delete(id);
      // Loading must never replay a stale gesture after mute, navigation or a
      // slow first download. Repeated pending actions collapse to one.
      if(epoch!==soundEpoch||!audible()||context.currentTime-requestedAt>.35)return;
      if(buffer)playRecording(buffer,id);
    });
    return true;
  }
  function setContinuous(){return;}
  function setVolume(next){volume=clamp(next,0,1);if(master)master.gain.setTargetAtTime(volume,context.currentTime,.025);if(volume===0)stopAll();return volume;}
  function dispose(){if(dead)return;dead=true;enabled=false;revision++;stopAll();try{master?.disconnect();}catch{}void closeContext();recordings.clear();loading.clear();}
  return {setEnabled,setVolume,play,setContinuous,stopAll,dispose,get enabled(){return enabled;},get volume(){return volume;},get activeSources(){return [...live].reduce((n,item)=>n+item.sources.length,0);}};
}


/** Audio is mounted after the apparatus; dispose before changing lessons. */
export function mountLabAudio(mount,{lesson,engineFactory=createLabAudioEngine}={}){
 if(!mount?.ownerDocument)return ()=>{};
 const profile=getLabAudioProfile(lesson),doc=mount.ownerDocument,win=doc.defaultView||globalThis,abort=new win.AbortController();
 let dead=false,wanted=false,hidden=Boolean(doc.hidden),pageHidden=false,contactKey='',lastUI='',error='';
 const engine=engineFactory({onError:()=>{wanted=false;error='تعذر تشغيل الصوت؛ يبقى المشهد كاملًا متاحًا.';update();}});
 const toolbar=doc.createElement('section');toolbar.className='lab-audio';toolbar.setAttribute('aria-label','أصوات أدوات الأطلس');
 toolbar.innerHTML='<div class="lab-audio-controls"><button type="button" class="quiet-button" data-lab-audio-toggle aria-pressed="false">فعّل أصوات الأدوات</button><label>المستوى <input data-lab-audio-volume type="range" min="0" max="100" value="35" aria-label="مستوى أصوات أدوات الأطلس"><output>35٪</output></label></div><p role="status" data-lab-audio-status></p><details><summary>عن أصوات الأطلس</summary><p>صوت احتكاك حجر مسجل ومرخّص، مرتبط بتلامس أداة الصلادة أو عينة المخدش فقط. حركة الخلايا والجزيئات والهرمونات والمقاطع الأرضية بلا أصوات مصطنعة. الزمن والحجم توضيحيان، وليسا قياسًا للصوت. يعمل الأطلس كاملًا من غير صوت.</p><a href="./src/audio/CREDITS.md" target="_blank" rel="noopener">مصدر التسجيل ورخصته</a></details>';
 mount.prepend(toolbar);
 const on=(target,type,handler,options={})=>target.addEventListener(type,handler,{...options,signal:abort.signal});
 const allowed=()=>wanted&&!hidden&&!pageHidden&&!dead&&engine.enabled&&engine.volume>0;
 function update(){if(dead)return;const message=error||(!wanted?'الصوت مغلق.':hidden||pageHidden?'الصوت متوقف أثناء إخفاء الصفحة.':profile.policy==='silent'?'هذا المشهد هادئ؛ لا صوت مضاف للعمليات المجهرية أو التغيرات الرمزية.':'تسجيل احتكاك حجر عند التلامس في اختبار المخدش والصلادة.');const key=message+'|'+wanted;if(key===lastUI)return;lastUI=key;toolbar.querySelector('[data-lab-audio-toggle]').setAttribute('aria-pressed',String(wanted));toolbar.querySelector('[data-lab-audio-toggle]').textContent=wanted?'اكتم أصوات الأدوات':'فعّل أصوات الأدوات';toolbar.querySelector('[data-lab-audio-status]').textContent=message;}
 function stop(){engine.stopAll();contactKey='';}
 function sync(){if(dead)return;if(!mount.isConnected){stop();void engine.setEnabled(false);return;}const state=allowed()?readLabAudioState(mount,profile):null;const key=state?.contact||'';if(key&&key!==contactKey)engine.play({kind:state.kind});if(!key&&contactKey)engine.stopAll();contactKey=key;update();}
 async function toggle(){wanted=!wanted;error='';if(!wanted)stop();await engine.setEnabled(wanted&&!hidden&&!pageHidden);if(!dead)sync();}
 on(toolbar,'click',event=>{if(event.target.closest('[data-lab-audio-toggle]'))void toggle();});
 on(toolbar,'input',event=>{if(!event.target.matches('[data-lab-audio-volume]'))return;const volume=engine.setVolume(Number(event.target.value)/100);toolbar.querySelector('output').textContent=Math.round(volume*100)+'٪';if(!volume)stop();sync();});
 on(mount,'click',event=>{if(toolbar.contains(event.target))return;const action=event.target.closest('[data-action]')?.dataset.action;if(['play','step','reset'].includes(action))stop();queueMicrotask(sync);},{capture:true});
 on(mount,'input',event=>{if(!toolbar.contains(event.target)){if(!event.target.matches('input[type="checkbox"][data-action="repeat"]'))stop();queueMicrotask(sync);}},{capture:true});
 on(mount,'change',event=>{if(!toolbar.contains(event.target)){if(!event.target.matches('input[type="checkbox"][data-action="repeat"]'))stop();queueMicrotask(sync);}},{capture:true});
 on(doc,'visibilitychange',()=>{hidden=Boolean(doc.hidden);stop();void engine.setEnabled(wanted&&!hidden&&!pageHidden).then(sync);update();});
 on(win,'pagehide',()=>{pageHidden=true;stop();void engine.setEnabled(false);update();});
 on(win,'pageshow',()=>{pageHidden=false;hidden=Boolean(doc.hidden);void engine.setEnabled(wanted&&!hidden).then(sync);});
 const timer=win.setInterval(sync,60);update();
 return()=>{if(dead)return;dead=true;abort.abort();win.clearInterval(timer);stop();engine.dispose();toolbar.remove();};
}

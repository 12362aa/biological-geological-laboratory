import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {Window} from 'happy-dom';
import {loadCurriculum} from '../src/data/curriculum.js';
import {mineralContactFrame} from '../src/labs/geology-contact.js';
import {getLabAudioProfile,readLabAudioState,createLabAudioEngine,mountLabAudio,LAB_AUDIO_RECORDINGS,loadLabAudioRecording} from '../src/lab-audio.js';

const flush=async()=>{for(let i=0;i<30;i++)await Promise.resolve();};
const chapters=await loadCurriculum(),lessons=chapters.flatMap(c=>c.lessons);
const deferred=()=>{let resolve,reject;const promise=new Promise((a,b)=>{resolve=a;reject=b;});return{promise,resolve,reject};};

function fakeAudio({resumePromise,suspendPromise,rejectResume=false}={}){
 const sources=[],nodes=[];let resumes=0,suspends=0,closes=0;
 const param=()=>({value:0,setValueAtTime(v){this.value=v;},linearRampToValueAtTime(v){this.value=v;},setTargetAtTime(v){this.value=v;}});
 const node=type=>{const value={type,connect(){},disconnect(){this.disconnected=true;}};nodes.push(value);return value;};
 const context={state:'suspended',currentTime:0,destination:{},
  createGain(){const n=node('gain');n.gain=param();return n;},
  createBufferSource(){const n=node('source');n.playbackRate=param();n.start=()=>{n.started=true;};n.stop=()=>{n.stopRequested=true;};sources.push(n);return n;},
  async resume(){resumes++;if(rejectResume)throw Error('blocked');if(resumePromise)await resumePromise;this.state='running';},
  async suspend(){suspends++;if(suspendPromise)await suspendPromise;this.state='suspended';},
  async close(){closes++;this.state='closed';},
 };
 return{context,sources,nodes,get resumes(){return resumes;},get suspends(){return suspends;},get closes(){return closes;}};
}
const recording=async()=>({duration:.4});
const mountFixture=(id='7-10')=>{
 const w=new Window(),doc=w.document;let hidden=false,timer=null;
 Object.defineProperty(doc,'hidden',{configurable:true,get:()=>hidden});
 w.setInterval=callback=>{timer=callback;return 42;};w.clearInterval=()=>{timer=null;};
 const host=doc.createElement('div');doc.body.append(host);
 host.innerHTML='<button data-action="play" aria-pressed="true">إيقاف الحركة</button><button data-action="step">خطوة</button><button data-action="reset">إعادة</button><button data-action="diagram">الرسم</button><input type="checkbox" data-action="repeat"><select data-control="test"><option>streak</option></select><div class="lab-scene"><g data-audio-contact="streak"></g></div>';
 const calls=[],engine={enabled:false,volume:.35,async setEnabled(value){this.enabled=Boolean(value);calls.push(['enabled',this.enabled]);return this.enabled;},setVolume(value){this.volume=value;calls.push(['volume',value]);return value;},play(action){calls.push(['play',action]);return true;},setContinuous(state){calls.push(['continuous',state]);},stopAll(){calls.push(['stop']);},dispose(){calls.push(['dispose']);this.enabled=false;}};
 const stop=mountLabAudio(host,{lesson:{id},engineFactory:()=>engine});
 return{w,doc,host,engine,calls,stop,tick(){timer?.();},hide(value){hidden=value;doc.dispatchEvent(new w.Event('visibilitychange'));},destroy(){stop();w.happyDOM.abort();},toggle(){host.querySelector('[data-lab-audio-toggle]').click();},contact(){return host.querySelector('[data-audio-contact]');}};
};
const contactRequested=calls=>calls.filter(([type,state])=>type==='play'||type==='continuous'&&state).length;

test('سياسة كل الدروس86 صامتة باستثناء تلامس أدوات المخدش والصلادة',()=>{
 assert.equal(lessons.length,86);
 const w=new Window(),host=w.document.createElement('div');host.innerHTML='<button data-action="play" aria-pressed="true"></button><g data-audio-contact="streak"></g><g data-audio-contact="scratch"></g>';
 const contacts=[];
 for(const lesson of lessons){const profile=getLabAudioProfile(lesson);assert.equal(profile.id,lesson.id);const state=readLabAudioState(host,profile);if(profile.policy==='geological-contact'){contacts.push(lesson.id);assert.deepEqual(state,lesson.id==='7-10'?{kind:'stone-scrape',contact:'streak'}:{kind:'mineral-scratch',contact:'scratch'});}else{assert.equal(profile.policy,'silent');assert.equal(state,null,lesson.id);}}
 assert.deepEqual(contacts,['7-10','7-11']);assert.equal(getLabAudioProfile('unknown').policy,'silent');w.happyDOM.abort();
 const source=readFileSync(new URL('../src/lab-audio.js',import.meta.url),'utf8');assert.doesNotMatch(source,/createOscillator|createBuffer\(|Math\.random/);
});

test('الصوت يتطلب تلامسًا مرئيًا أثناء الحركة الفعلية، لا اسم اختبار فقط',()=>{
 const w=new Window(),host=w.document.createElement('div'),profile=getLabAudioProfile('7-10');
 host.innerHTML='<button data-action="play" aria-pressed="true"></button><div hidden><g data-audio-contact="streak"></g></div>';
 assert.equal(readLabAudioState(host,profile),null);
 host.querySelector('[hidden]').hidden=false;assert.equal(readLabAudioState(host,profile)?.contact,'streak');
 host.querySelector('[data-action="play"]').setAttribute('aria-pressed','false');assert.equal(readLabAudioState(host,profile),null);
 host.querySelector('[data-action="play"]').setAttribute('aria-pressed','true');host.querySelector('[data-audio-contact]').setAttribute('data-audio-contact','light');assert.equal(readLabAudioState(host,profile),null);
 host.querySelector('[data-audio-contact]').removeAttribute('data-audio-contact');assert.equal(readLabAudioState(host,profile),null);w.happyDOM.abort();
});

test('نافذة التلامس من حركة الأداة نفسها تستبعد الاقتراب والرفع والبريق',()=>{
 for(const mode of ['streak','scratch']){
  for(const phase of [0,.1,.24999,.85,1])assert.equal(mineralContactFrame(mode,phase,{marked:true}).audioContact,null,mode+':'+phase);
  for(const phase of [.25,.5,.84999])assert.equal(mineralContactFrame(mode,phase,{marked:true}).audioContact,mode,mode+':'+phase);
 }
 for(const mode of ['light','density','cleavage','magnet'])for(const phase of [.25,.5,.8])assert.equal(mineralContactFrame(mode,phase,{marked:true}).audioContact,null,mode);
});

test('محرك التسجيل لا ينشئ سياقًا قبل التفعيل ولا يقبل ظاهرة صامتة',async()=>{
 const f=fakeAudio();let factories=0;
 const engine=createLabAudioEngine({contextFactory:()=>{factories++;return f.context;},recordingLoader:recording});
 assert.equal(factories,0);assert.equal(engine.play({kind:'stone-scrape'}),false);assert.equal(engine.activeSources,0);
 await engine.setEnabled(true);await flush();assert.equal(factories,1);assert.equal(f.context.state,'running');
 assert.equal(engine.play({kind:'heartbeat'}),false);assert.equal(engine.play({kind:'dna'}),false);assert.equal(engine.activeSources,0);engine.dispose();await flush();assert.equal(f.context.state,'closed');
});

test('المصدر المسجل يعمل بسرعة أصلية ويُقطع فور الكتم أو مستوى الصفر أو الخروج',async()=>{
 const f=fakeAudio(),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:recording});await engine.setEnabled(true);await flush();
 assert.equal(engine.play({kind:'stone-scrape'}),true);assert.equal(engine.activeSources,1);assert.equal(f.sources[0].playbackRate.value,1);assert.equal(engine.play({kind:'stone-scrape'}),false);assert.equal(engine.activeSources,1);
 await engine.setEnabled(false);assert.equal(engine.activeSources,0);assert.equal(f.context.state,'suspended');assert.ok(f.sources[0].stopRequested);
 await engine.setEnabled(true);engine.play({kind:'stone-scrape'});assert.equal(engine.activeSources,1);engine.setVolume(0);assert.equal(engine.activeSources,0);
 engine.setVolume(.35);engine.play({kind:'stone-scrape'});assert.equal(engine.activeSources,1);engine.dispose();engine.dispose();await flush();assert.equal(engine.activeSources,0);assert.equal(f.closes,1);assert.equal(engine.play({kind:'stone-scrape'}),false);
});

test('تحميل متأخر لا يعيد تشغيل تلامس قديم بعد الكتم أو الخروج',async()=>{
 for(const action of ['mute','dispose','stop']){
  const f=fakeAudio(),pending=deferred(),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:()=>pending.promise});await engine.setEnabled(true);engine.play({kind:'stone-scrape'});
  if(action==='mute')await engine.setEnabled(false);else if(action==='dispose')engine.dispose();else engine.stopAll();
  pending.resolve({duration:.4});await flush();assert.equal(engine.activeSources,0,action);assert.equal(f.sources.length,0,action);engine.dispose();
 }
});

test('الطلب الصوتي المتأخر أكثر من350ms لا يُعاد لحركة انتهت',async()=>{
 const f=fakeAudio(),pending=deferred(),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:()=>pending.promise});await engine.setEnabled(true);engine.play({kind:'stone-scrape'});f.context.currentTime=.36;pending.resolve({duration:.4});await flush();assert.equal(engine.activeSources,0);engine.dispose();
});

test('الكتم أثناء استئناف معلق ينتصر ولا يعيد مصادر بعد انتهائه',async()=>{
 const resume=deferred(),f=fakeAudio({resumePromise:resume.promise}),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:recording});const enabling=engine.setEnabled(true);const muting=engine.setEnabled(false);resume.resolve();await Promise.all([enabling,muting]);assert.equal(engine.enabled,false);assert.equal(f.context.state,'suspended');assert.equal(engine.activeSources,0);engine.dispose();
});

test('إعادة التفعيل أثناء تعليق الكتم تنتهي بنية الطالب الأحدث',async()=>{
 const suspend=deferred(),f=fakeAudio({suspendPromise:suspend.promise}),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:recording});await engine.setEnabled(true);
 const disabling=engine.setEnabled(false),enabling=engine.setEnabled(true);suspend.resolve();await Promise.all([disabling,enabling]);assert.equal(engine.enabled,true);assert.equal(f.context.state,'running');engine.dispose();await flush();
});

test('رفض المتصفح للصوت يبقى فشلًا اختياريًا بلا مصدر أو رفض غير معالج',async()=>{
 let errors=0;const f=fakeAudio({rejectResume:true}),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:recording,onError:()=>errors++});assert.equal(await engine.setEnabled(true),false);assert.equal(errors,1);assert.equal(engine.activeSources,0);assert.equal(engine.enabled,false);engine.dispose();await flush();
});

test('تعذر تنزيل التسجيل لا يستبدل الصوت بنغمة مصطنعة',async()=>{
 const f=fakeAudio(),engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:async()=>{throw Error('offline');}});await engine.setEnabled(true);await flush();engine.play({kind:'stone-scrape'});await flush();assert.equal(engine.activeSources,0);assert.equal(f.sources.length,0);engine.dispose();
});

test('الواجهة تبدأ صامتة حتى مع وجود تلامس وتنظف عند المغادرة',async()=>{
 const fixture=mountFixture();try{fixture.tick();assert.equal(fixture.engine.enabled,false);assert.equal(contactRequested(fixture.calls),0);fixture.toggle();await flush();fixture.tick();assert.equal(fixture.engine.enabled,true);assert.ok(contactRequested(fixture.calls)>0);fixture.stop();const before=fixture.calls.length;fixture.tick();fixture.host.querySelector('[data-action="step"]').click();await flush();assert.equal(fixture.calls.length,before);}finally{fixture.destroy();}
});

test('عينة صوت واحدة لكل دخول في التلامس ولا تتكرر مع مرور مؤقت المراقبة',async()=>{
 const f=mountFixture();try{f.toggle();await flush();const count=contactRequested(f.calls);assert.equal(count,1);f.tick();f.tick();f.tick();assert.equal(contactRequested(f.calls),count);
  f.contact().removeAttribute('data-audio-contact');f.tick();f.host.querySelector('.lab-scene g').setAttribute('data-audio-contact','streak');f.tick();assert.equal(contactRequested(f.calls),count+1);
 }finally{f.destroy();}
});

test('فتح الرسم المفسّر أثناء التلامس لا يعيد صوت احتكاك جديدًا بلا حركة',async()=>{
 const f=mountFixture();try{f.toggle();await flush();const count=contactRequested(f.calls);f.host.querySelector('[data-action="diagram"]').click();await flush();f.tick();assert.equal(contactRequested(f.calls),count);}finally{f.destroy();}
});

test('تغيير تكرار الحركة لا يقطع أو يعيد صوت التلامس الحالي عبر click وinput وchange',async()=>{
 const results=[];
 for(const type of ['click','input','change']){
  const f=mountFixture();try{f.toggle();await flush();const plays=contactRequested(f.calls),stops=f.calls.filter(([action])=>action==='stop').length,repeat=f.host.querySelector('[data-action="repeat"]');
   if(type==='click')repeat.click();else{repeat.checked=true;repeat.dispatchEvent(new f.w.Event(type,{bubbles:true}));}
   await flush();f.tick();results.push({type,plays:contactRequested(f.calls)-plays,stops:f.calls.filter(([action])=>action==='stop').length-stops});
  }finally{f.destroy();}
 }
 assert.deepEqual(results,['click','input','change'].map(type=>({type,plays:0,stops:0})));
});

test('تغيير الاختيارات الأخرى عبر input وchange يظل يقطع صوت التلامس',async()=>{
 for(const type of ['input','change']){
  const f=mountFixture();try{f.toggle();await flush();const stops=f.calls.filter(([action])=>action==='stop').length;f.host.querySelector('[data-control="test"]').dispatchEvent(new f.w.Event(type,{bubbles:true}));await flush();assert.equal(f.calls.filter(([action])=>action==='stop').length,stops+1,type);}finally{f.destroy();}
 }
});

test('أزرار العرض والتسجيل والاختيارات لا تنتج صوتًا في غياب التلامس',async()=>{
 const f=mountFixture();try{f.contact().removeAttribute('data-audio-contact');f.toggle();await flush();for(const action of ['play','step','reset','diagram']){f.host.querySelector(`[data-action="${action}"]`).click();await flush();f.tick();}f.host.querySelector('[data-control="test"]').dispatchEvent(new f.w.Event('change',{bubbles:true}));await flush();f.tick();assert.equal(contactRequested(f.calls),0);}finally{f.destroy();}
});

test('كل المشاهد المجهرية والهرمونية والتغيرات الأرضية تبقى صامتة بعد تفعيل الصوت',async()=>{
 for(const lesson of lessons.filter(l=>!['7-10','7-11'].includes(l.id))){const fixture=mountFixture(lesson.id);try{assert.equal(fixture.host.querySelector('[data-lab-audio-toggle]'),null);fixture.host.querySelector('[data-notebook-audio-toggle]').click();await flush();fixture.tick();assert.equal(contactRequested(fixture.calls),0,lesson.id);assert.match(fixture.host.querySelector('[data-lab-audio-status]').textContent,/هادئ/);}finally{fixture.destroy();}}
});

test('الإخفاء وpagehide والكتم تقطع التلامس، والعودة تحترم رغبة الطالب',async()=>{
 const f=mountFixture();try{f.toggle();await flush();f.tick();f.hide(true);await flush();assert.equal(f.engine.enabled,false);assert.match(f.host.querySelector('[data-lab-audio-status]').textContent,/إخفاء الصفحة/);const afterHide=contactRequested(f.calls);f.tick();assert.equal(contactRequested(f.calls),afterHide);f.hide(false);await flush();assert.equal(f.engine.enabled,true);
  f.w.dispatchEvent(new f.w.Event('pagehide'));await flush();assert.equal(f.engine.enabled,false);f.w.dispatchEvent(new f.w.Event('pageshow'));await flush();assert.equal(f.engine.enabled,true);
  f.toggle();await flush();assert.equal(f.engine.enabled,false);f.hide(true);f.hide(false);await flush();assert.equal(f.engine.enabled,false);
 }finally{f.destroy();}
});

test('الخطوة اليدوية وإيقاف الحركة لا تسمحان بصوت تلامس متجمد',async()=>{
 const f=mountFixture();try{f.toggle();await flush();f.tick();f.host.querySelector('[data-action="play"]').setAttribute('aria-pressed','false');f.host.querySelector('[data-action="step"]').click();await flush();const total=contactRequested(f.calls);f.tick();f.tick();assert.equal(contactRequested(f.calls),total);assert.equal(readLabAudioState(f.host,getLabAudioProfile('7-10')),null);assert.ok(f.calls.some(([type])=>type==='stop'));}finally{f.destroy();}
});

test('مصدر التلامس المخفي أو المحذوف والفصل منDOM يقطع الصوت',async()=>{
 const f=mountFixture();try{f.toggle();await flush();f.tick();f.contact().parentElement.hidden=true;const total=contactRequested(f.calls);f.tick();assert.equal(contactRequested(f.calls),total);f.contact().parentElement.hidden=false;f.tick();assert.ok(contactRequested(f.calls)>total);f.host.remove();f.tick();await flush();assert.equal(f.engine.enabled,false);}finally{f.destroy();}
});

test('التحميل المشترك يتحقق منHTTP وفك الترميز ولا يكرر تنزيل الأصل',async()=>{
 const oldFetch=globalThis.fetch;let downloads=0,decodes=0;const context={async decodeAudioData(bytes){decodes++;assert.equal(bytes.byteLength,3);return{duration:.4};}};
 try{globalThis.fetch=async()=>{downloads++;return{ok:true,async arrayBuffer(){return new Uint8Array([1,2,3]).buffer;}};};const url=LAB_AUDIO_RECORDINGS['stone-scrape']+'?test='+Date.now();const [a,b]=await Promise.all([loadLabAudioRecording(url,context),loadLabAudioRecording(url,context)]);assert.equal(a,b);assert.equal(downloads,1);assert.equal(decodes,1);
  globalThis.fetch=async()=>({ok:false});await assert.rejects(loadLabAudioRecording(url+'bad',context),/unavailable/);
 }finally{globalThis.fetch=oldFetch;}
});

test('لكل اختبار تسجيله وحده ولا تُسمع أداة من درس آخر',async()=>{
 const f=mountFixture('7-11');
 try{
  f.toggle();await flush();f.tick();assert.equal(contactRequested(f.calls),0);
  f.contact().setAttribute('data-audio-contact','scratch');f.tick();f.tick();
  assert.deepEqual(f.calls.filter(([type])=>type==='play'),[['play',{kind:'mineral-scratch'}]]);
 }finally{f.destroy();}
});

test('تفعيل مسار واحد لا يحمّل أصلًا من الآخر، وإيقافه لا يقطع المسار الآخر',async()=>{
 const f=fakeAudio(),downloads=[];
 const engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:async url=>{downloads.push(url.split('/').pop());return recording();}});
 await engine.setEnabled(true,['mineral-scratch']);await flush();
 assert.deepEqual(downloads,['mineral-scratch.mp3']);
 engine.play({kind:'mineral-scratch'});
 await engine.setEnabled(true,['mineral-scratch','pencil-1']);await flush();
 assert.deepEqual(downloads,['mineral-scratch.mp3','pencil-1.mp3']);
 engine.play({kind:'pencil-1'});assert.equal(engine.activeSources,2);
 engine.stopKinds(['mineral-scratch']);assert.equal(engine.activeSources,1);
 assert.equal(f.sources[0].disconnected,true);assert.ok(!f.sources[1].disconnected);
 engine.dispose();
});

test('كتم الدفتر أثناء انتظار الملف يلغي الصوت المؤجل مع استمرار الأداة',async()=>{
 const f=fakeAudio(),pending=deferred();
 const engine=createLabAudioEngine({contextFactory:()=>f.context,recordingLoader:url=>url.endsWith('pencil-2.mp3')?pending.promise:recording()});
 await engine.setEnabled(true,['stone-scrape','pencil-2']);await flush();
 engine.play({kind:'stone-scrape'});engine.play({kind:'pencil-2'});
 engine.stopKinds(['pencil-2']);pending.resolve({duration:.7});await flush();
 assert.equal(f.sources.length,1);assert.equal(engine.activeSources,1);engine.dispose();
});

test('الدفتر مستقل عن الحجر ويتناوب القلم بعد الحفظ ويصمت مع الإخفاء والكتم',async()=>{
 const f=mountFixture('7-10');
 try{
  const book=f.doc.createElement('div');book.className='notebook-host';f.host.append(book);
  const save=action=>book.dispatchEvent(new f.w.CustomEvent('notebook-saved',{detail:{action},bubbles:true}));
  const plays=()=>f.calls.filter(([type])=>type==='play').map(([,state])=>state.kind);
  f.toggle();await flush();save('record');assert.deepEqual(plays(),['stone-scrape']);
  const button=f.host.querySelector('[data-notebook-audio-toggle]');button.click();await flush();
  for(const action of ['record','record','record','record','clear','bogus'])save(action);
  assert.deepEqual(plays(),['stone-scrape','pencil-1','pencil-2','pencil-3','pencil-1','page-turn']);
  f.hide(true);save('record');await flush();assert.equal(plays().length,6);
  f.hide(false);await flush();button.click();await flush();save('record');
  assert.equal(plays().at(-1),'stone-scrape');assert.equal(f.engine.enabled,true);
 }finally{f.destroy();}
});

test('ملفات الصوت الستة محلية ومختلفة ومربوطة ببيان الرخص',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../src/audio/manifest.json',import.meta.url),'utf8'));
 const expected=Object.values(LAB_AUDIO_RECORDINGS).map(url=>url.split('/').pop()).sort();
 assert.equal(expected.length,6);
 assert.deepEqual(manifest.files.map(f=>f.file).sort(),expected);
 assert.equal(new Set(manifest.files.map(f=>f.sha256)).size,6);
 for(const file of manifest.files){assert.equal(file.license,'CC0-1.0');assert.ok(file.durationSeconds>0);}
});

test('لا يستهلك مؤقت التلامس الصوت بينما يستأنف المتصفح السياق بعد الإخفاء',async()=>{
 const f=mountFixture('7-10');
 try{
  f.toggle();await flush();assert.equal(contactRequested(f.calls),1);
  f.hide(true);await flush();
  const ready=deferred(),enable=f.engine.setEnabled.bind(f.engine),play=f.engine.play.bind(f.engine);
  let running=false,attempts=0;
  f.engine.setEnabled=async value=>{
   await enable(value);
   if(value){await ready.promise;running=true;}
   return value;
  };
  f.engine.play=action=>{attempts++;return running&&play(action);};
  f.hide(false);await flush();f.tick();assert.equal(attempts,1);assert.equal(contactRequested(f.calls),1);
  ready.resolve();await flush();f.tick();f.tick();assert.equal(contactRequested(f.calls),2);
 }finally{f.destroy();}
});

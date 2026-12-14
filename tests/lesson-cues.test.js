import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {Window} from 'happy-dom';
import {loadCurriculum} from '../src/data/curriculum.js';
import {cinemaProbe} from '../src/labs/kit.js';
import {watchScene,reportScene} from '../src/labs/scene-signals.js';
import {mountLabAudio} from '../src/lab-audio.js';
import {lessonCueProfile,sceneCueIndex,motionSamples,motionURLs} from '../src/labs/lesson-cues.js';
const curriculum=await loadCurriculum();

test('كل تمثيل سمعي قصير محلي ومختلف وله طبقات معلومة وبصمة مطابقة',()=>{
 const folder=new URL('../src/audio/motion/',import.meta.url);
 const {files,sources}=JSON.parse(readFileSync(new URL('manifest.json',folder),'utf8'));
 assert.equal(motionSamples.length,454);
 assert.equal(new Set(motionSamples).size,motionSamples.length);
 assert.equal(new Set(files.map(f=>f.sha256)).size,motionSamples.length);
 assert.deepEqual(readdirSync(folder).filter(f=>f.endsWith('.mp3')).sort(),motionSamples.map(k=>k+'.mp3').sort());
 assert.deepEqual(files.map(f=>f.file).sort(),motionSamples.map(k=>k+'.mp3').sort());
 for(const file of files){
  const bytes=readFileSync(new URL(motionURLs[file.file.slice(0,-4)]));
  assert.equal(file.bytes,bytes.length);
  assert.equal(createHash('sha256').update(bytes).digest('hex'),file.sha256);
  assert(file.duration>.1&&file.duration<1);
  assert(file.peakDb< -8 && file.activeDb> -36);
  assert(file.parts.length>=2);
  for(const [ref] of file.parts){
   assert.equal(sources[ref].license,'CC0-1.0');
   assert.match(sources[ref].page,/^https:\/\/freesound.org\//);
   assert.match(sources[ref].sourceSha256,/^[0-9a-f]{64}$/);
  }
 }
});

test('دروس المعمل تتابع موضع الرسم أو تغيير العينة أو الانتقال الفعلي لقراءة جديدة',async()=>{
 let count=0;
 for(const chapter of curriculum){
  const {mountLab}=await import('../src/labs/chapter'+chapter.id+'.js');
  for(const lesson of chapter.lessons){
   count++;
   const profile=lessonCueProfile(lesson.id),config=mountLab(cinemaProbe,lesson),s=config.initial();
   const {points,keys,key}=profile.trigger;
   if(keys){
    const html=config.controls(s);
    assert(keys.some(k=>html.includes('data-control="'+k+'"')),lesson.id);
    const before={selected:s,paused:true,phase:0};
    const now={...before,control:keys[0]};
    assert.equal(sceneCueIndex(profile,before,now),-1);
    now.selected={...s,[keys[0]]:Symbol()};
    assert.equal(sceneCueIndex(profile,before,now),0);
    assert.equal(sceneCueIndex(profile,before,now,1),1);
    continue;
   }
   let last,total=0;
   for(let i=0;i<=400;i++){
    const phase=i/400,readings=config.readings(s,phase);
    if(key)assert.ok(Object.hasOwn(readings,key),lesson.id+' '+key);
    const now={state:s,phase,value:readings[key],paused:false};
    const index=sceneCueIndex(profile,last,now,total);
    if(index>=0){
     assert.notEqual(sceneCueIndex(profile,last,now,total),-1);
     assert.equal(sceneCueIndex(profile,last,{...now,paused:true},total),-1);
     assert.equal(sceneCueIndex(profile,now,now,total),-1);
     if(key)assert.notEqual(last.value,now.value);
     total++;
    }
    last=now;
   }
   assert(total>0,lesson.id);
   if(points)assert.equal(total,profile.cues.length,lesson.id);
  }
 }
 assert.equal(count,86);
});

test('لا أصوات لحركة معطّلة ولا تعويض للحظات فائتة عند القفز',()=>{
 for(const [id,state] of [['1-4',{joint:'fibrous',amount:80}],['1-5',{mode:'tendril',contact:false}],['1-9',{level:75,calcium:false,atp:true}],['2-2',{light:'left',tip:false,passage:true}],['7-5',{amount:0}],['7-9',{spin:false}]]){
  const profile=lessonCueProfile(id);
  for(const phase of profile.trigger.points){
   assert.equal(sceneCueIndex(profile,{phase:phase-.01},{state,phase}),-1);
  }
 }
 assert.equal(sceneCueIndex(lessonCueProfile('1-6'),{phase:0},{phase:.45,state:{}}),-1);
});

test('الفصل بين الدفتر والتمثيل وإعادة العرض والكتم والخروج',async()=>{
 const w=new Window(),host=w.document.createElement('div');
 w.document.body.append(host);
 let hidden=false;
 Object.defineProperty(w.document,'hidden',{get:()=>hidden});
 const plays=[],engine={enabled:false,volume:1,async setEnabled(next,clips){this.enabled=next;this.clips=clips;},play({kind}){plays.push(kind);return true;},stopAll(){},stopKinds(){},dispose(){}};
 const frame=(phase,paused=false)=>reportScene(host,{},phase,{},paused);
 frame(0);
 const stop=mountLabAudio(host,{lesson:'1-6',engineFactory:()=>engine});
 const go=async selector=>{host.querySelector(selector).click();await Promise.resolve();};
 try{
  await go('[data-notebook-audio-toggle]');
  frame(.11);frame(.12);assert.deepEqual(plays,[]);
  await go('[data-motion-audio-toggle]');await go('[data-notebook-audio-toggle]');
  assert.deepEqual(engine.clips,lessonCueProfile('1-6').samples);
  frame(.44);frame(.45);frame(.45);assert.deepEqual(plays,['shape-1-6-2-1']);
  frame(.78);frame(.79,true);assert.equal(plays.length,1);
  frame(0);frame(.44);frame(.45);assert.equal(plays.at(-1),'shape-1-6-2-2');
  hidden=true;w.document.dispatchEvent(new w.Event('visibilitychange'));await Promise.resolve();
  frame(.78);frame(.79);assert.equal(plays.length,2);
  hidden=false;w.document.dispatchEvent(new w.Event('visibilitychange'));await Promise.resolve();
  await go('[data-motion-audio-toggle]');frame(.11);frame(.12);assert.equal(plays.length,2);
 }finally{stop();frame(.11);frame(.12);w.happyDOM.abort();}
 assert.equal(plays.length,2);
});

test('التخلص من متابع قديم لا يعطّل المتابع الأحدث على نفس المشهد',()=>{
 const host={};let a=0,b=0;
 const stopA=watchScene(host,()=>a++),stopB=watchScene(host,()=>b++);
 stopA();reportScene(host,{},0,{},false);stopB();reportScene(host,{},1,{},false);
 assert.equal(a,0);assert.equal(b,1);
});
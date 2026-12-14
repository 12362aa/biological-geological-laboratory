import test from 'node:test';
import assert from 'node:assert/strict';
import {loadCurriculum} from '../src/data/curriculum.js';
import {story} from '../src/cinema/story.js';
import {motionGuide} from '../src/cinema/guide.js';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
test('تطابق قائمة المؤثرات مع المشاهد وإتاحة الانتقال قبل الفعل وحماية المسار الأصلي',async()=>{
 let total=0,original=0;
 for(const chapter of await loadCurriculum()){
   const film=await story(chapter), groups=await motionGuide(film);
   for(const s of film.scenes){
     const items=groups[s.j];
     if(s.legacy)original+=items.length;
     for(const e of items){
       assert.ok(e.at>=s.start&&e.at<=e.start&&e.start<s.start+s.d&&e.start<e.end);
       assert.ok(e.title.trim()&&e.caption.includes(e.title));
       total++;
     }
   }
 }
 assert.equal(original,478);assert.equal(total,1045);
});
test('توثيق الطبقات الصوتية ومطابقة البصمات',()=>{
 const read=n=>fs.readFileSync(new URL('../src/cinema/sfx/'+n,import.meta.url));
 const {events,sources}=JSON.parse(read('manifest.json'));
 assert.equal(events.length,567);
 for(const e of events){
   assert.equal(createHash('sha256').update(read(e.name+'.mp3')).digest('hex'),e.sha256);
   if(e.effect==='keep')continue;
   assert.ok(e.parts.length>=2);
   for(const [k] of e.parts)assert.equal(sources[k].license,'CC0-1.0');
 }
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {loadCurriculum} from '../src/data/curriculum.js';
import {story} from '../src/cinema/story.js';
import {meta} from '../src/cinema/catalog.js';
import {cuts,filmSegments} from '../src/cinema/bio-cuts-34.js';
import original from '../src/cinema/first-half.js';
import {makeOriginal} from '../src/cinema/legacy/original.js';
import {cues} from '../src/cinema/foley.js';
import {soundtrack} from '../src/cinema/audio.js';
import {handleFilmStageKey} from '../src/cinema/player.js';

const chapters=await loadCurriculum();
const films=await Promise.all(chapters.map(c=>story(c)));
const scenes=films.flatMap(f=>f.scenes);
const soundEvents=scenes.flatMap(scene=>cues(scene).map(c=>({...c,scene})));
const asset=path=>readFileSync(new URL('../src/cinema/'+path,import.meta.url));

test('الفهرس يطابق مدة الأفلام وترتيب الدروس ومواضع الوقفات في الفصول السبعة',()=>{
  assert.equal(films.length,7);
  assert.equal(chapters.flatMap(c=>c.lessons).length,86);
  for(const film of films){
    const {id,chapter,scenes,duration}=film;
    assert.deepEqual(meta[id],{duration,shots:scenes.length,questions:scenes.filter(s=>s.quiz).length});
    assert.deepEqual([...new Set(scenes.map(s=>s.lesson))],chapter.lessons.map(l=>l.id));
    let cursor=0;
    for(const [j,s] of scenes.entries()){
      assert.equal(s.j,j);
      assert.equal(s.start,cursor,s.lesson);
      assert.ok(Number.isInteger(s.d)&&s.d>=6,s.lesson);
      cursor+=s.d;
      for(const text of [s.part,s.h,s.a,s.tag])assert.ok(text.trim(),s.lesson);
      if(s.quiz){
        assert.ok(s.b.trim()&&s.c.trim(),s.lesson);
        assert.notEqual(s.b,s.c,s.lesson);
        assert.doesNotMatch(s.a+s.b,/undefined|NaN/);
      }
    }
    assert.equal(cursor,duration);
    for(const lesson of chapter.lessons){
      const reel=scenes.filter(s=>s.lesson===lesson.id);
      assert.ok(reel.some(s=>!s.quiz),lesson.id);
      if(reel[0].legacy)continue;
      assert.ok(reel.at(-1).quiz,lesson.id);
      for(const s of reel)assert.equal(s.pages,lesson.source.printed.join('، '));
    }
  }
});

test('التكاثر في الإنسان مستقل ومتصل بالأصل عند ٤٠:٠٦ من دون تكرار أو فجوة',async()=>{
  const full=films[2], human=await story(chapters[2],{human:true});
  assert.equal(original.length,173);
  assert.equal(original.filter(s=>s.quiz).length,23);
  assert.deepEqual(full.scenes.slice(0,original.length),original);
  const seam=original.at(-1).start+original.at(-1).d;
  assert.equal(seam,2406);
  assert.equal(human.scenes[0].lesson,'3-12');
  assert.equal(full.duration,human.duration+seam);
  assert.deepEqual(full.scenes.slice(original.length),human.scenes.map(s=>({...s,start:s.start+seam,j:s.j+original.length})));
  const paint=makeOriginal({width:1280,height:720});
  for(const bad of [-1,173,1.5])assert.throws(()=>paint(bad,.25),RangeError);
  assert.throws(()=>paint(0,NaN),RangeError);
  paint.dispose();
});

test('لكل مرحلة في رسوم المناعة تعليق مطابق، مع ربط العرض والتنشيط بالأثر',()=>{
  for(const lesson of chapters[3].lessons){
    for(const [k,row] of cuts(lesson).entries()){
      const captions=filmSegments(lesson,k);
      if(row.length>1)assert.equal(captions.length,row.length,lesson.id);
      for(const caption of captions)assert.ok(caption.trim().length>15,lesson.id);
    }
  }
  const at=id=>films[3].scenes.filter(s=>s.lesson===id&&!s.quiz&&!s.continuation);
  const humoral=at('4-9'), cellular=at('4-10');
  assert.match(humoral[1].a,/MHC/);
  assert.equal(humoral[2].cut.state.presented,false);
  assert.match(humoral[3].a,/إنترلوكينات/);
  assert.match(humoral[4].a,/بلازمية.*ذاكرة/);
  assert.equal(cellular[0].cut.state.presented,false);
  assert.match(cellular.find(s=>s.cut.from===.5).a,/TC/);
  assert.match(cellular.find(s=>s.cut.from===2/3).a,/بيرفورين/);
});

test('كل مشهد جديد يرسم لوحة سليمة، وتتغيّر الرسوم في كل درس',()=>{
  for(const film of films){
    const first=new Map(),changed=new Set();
    for(const s of film.scenes){
      if(s.legacy)continue;
      const {from,to}=s.cut;
      assert.ok([from,to].every(v=>v>=0&&v<=1),s.lesson);
      for(const p of s.quiz?[.64]:[0,.5,1]){
        const svg=film.draw(s,p);
        assert.ok(svg.startsWith('<svg')&&svg.endsWith('</svg>'),s.lesson);
        assert.doesNotMatch(svg,/NaN|Infinity|undefined/,s.lesson);
        if(s.quiz||changed.has(s.lesson))continue;
        // Anatomy plates may alternate details between cuts. Ignore changes of labels alone.
        const geometry=svg.replace(/<text\b[^]*?<\/text>|<title\b[^]*?<\/title>|aria-label="[^"]*"/g,'');
        if(!first.has(s.lesson))first.set(s.lesson,geometry);
        if(first.get(s.lesson)!==geometry)changed.add(s.lesson);
      }
    }
    for(const id of first.keys())assert.ok(changed.has(id),id);
  }
});

test('مؤثر منفصل لكل حركة مختارة، مع فصل التسجيل الطبيعي عن التمثيل التعليمي',()=>{
  assert.equal(soundEvents.filter(c=>c.kind==='real').length,8);
  assert.equal(soundEvents.filter(c=>c.kind==='model').length,8);
  const digests=new Set();
  for(const {src,at,scene,title} of soundEvents){
    assert.ok(!scene.quiz&&!scene.legacy&&!scene.continuation);
    assert.ok(at>=0&&at<scene.d&&title);
    assert.match(src,/^\.\/sfx\/[a-z-]+\.mp3$/);
    const bytes=asset(src);
    assert.ok(bytes.length>512);
    digests.add(createHash('sha256').update(bytes).digest('hex'));
  }
  assert.equal(digests.size,soundEvents.length);
  for(const mode of ['real','all'])for(let i=0;i<6;i++){
    assert.equal(asset('sound/'+mode+i+'.webm').readUInt32BE(),0x1a45dfa3);
  }
});

test('مساحة الفيديو قابلة للتشغيل بلوحة المفاتيح، وتوضّح حدود المؤثرات',()=>{
  let starts=0;
  for(const [key,expected] of [[' ',1],['Enter',2]]){
    let prevented=false,stopped=false;
    const handled=handleFilmStageKey({key,preventDefault(){prevented=true},stopPropagation(){stopped=true}},()=>{starts++});
    assert.equal(handled,true);
    assert.equal(starts,expected);
    assert.equal(prevented,true);
    assert.equal(stopped,true);
  }
  let called=false;
  assert.equal(handleFilmStageKey({key:'Escape'},()=>{called=true}),false);
  assert.equal(called,false);
  const source=asset('player.js').toString('utf8');
  assert.match(source,/<canvas role="button" tabindex="0" aria-keyshortcuts="Space Enter"/);
  assert.match(source,/on\(\$\('canvas'\),'keydown',e=>handleFilmStageKey\(e,toggle\)\)/);
  assert.match(source,/class="film-audio-note"/);
  assert.match(source,/data-audio aria-describedby="film-audio-note"/);
  assert.match(source,/التمثيل التعليمي للظواهر الصامتة اختياري/);
});

function mockAudio(t){
  const plays=[],old=globalThis.Audio;
  globalThis.Audio=class{
    constructor(src){this.src=src;this.paused=true;this.currentTime=0;this.readyState=4}
    async play(){this.paused=false;plays.push({audio:this,src:String(this.src),time:this.currentTime})}
    pause(){this.paused=true}
    load(){}
    removeAttribute(k){delete this[k]}
  };
  t.after(()=>{if(old===undefined)delete globalThis.Audio;else globalThis.Audio=old});
  return plays;
}
test('الكتم والانتقال لا يطلقان صوتًا متأخرًا، وتبديل السرعة والإيقاف يؤثران في الصوت الحالي',t=>{
  const plays=mockAudio(t),audio=soundtrack(assert.fail);
  const run=(kind,reset=false)=>{
    const {scene,at}=soundEvents.find(c=>c.kind===kind);
    const time=scene.start+at;
    audio.locate(scene,time+.05,true,reset,time-.05);
    audio.locate(scene,time+.1,true,false,time+.05);
  };
  run('real');
  audio.setMode('real');
  run('model');
  run('real',true);
  assert.equal(plays.length,0);
  run('real');
  assert.equal(plays.length,1);
  audio.speed(1.5);
  assert.equal(plays[0].audio.playbackRate,1.5);
  audio.setMode('all');
  assert.ok(plays[0].audio.paused);
  run('model');
  assert.equal(plays.length,2);
  assert.equal(plays[1].audio.playbackRate,1.5);
  audio.stop();
  assert.ok(plays[1].audio.paused);
  audio.destroy();
});
test('أجزاء صوت التكاثر تتزامن بعد القفز وتتوقف عند بدء الجزء البشري',t=>{
  const plays=mockAudio(t),audio=soundtrack(assert.fail);
  const offsets=[0,571,900,1162,1432,2327];
  for(const mode of ['real','all']){
    audio.setMode(mode);
    for(const i of [0,1,2,3,4,5,2]){
      const time=offsets[i]+.75;
      audio.locate(original.findLast(s=>s.start<=time),time,true,true);
      assert.ok(plays.at(-1).src.endsWith('/sound/'+mode+i+'.webm'));
      assert.equal(plays.at(-1).time,.75);
    }
  }
  audio.locate(films[2].scenes[173],2406,true,false,2405.95);
  assert.ok(plays.at(-1).audio.paused);
  audio.destroy();
});

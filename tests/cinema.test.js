import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {loadCurriculum} from '../src/data/curriculum.js';
import {story} from '../src/cinema/story.js';
import {artist} from '../src/cinema/frame.js';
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

// Exercise the same artist as the player, without a DOM. Record coordinates
// at subpixel precision, excluding typography, colours and the projector.
// Pixel coverage and clipping are checked separately in the browser.
function filmCanvas(t){
  class Path {
    hash=2166136261;
    append(n){this.hash=Math.imul(this.hash^n,16777619)}
    constructor(d){
      if(d===undefined)return;
      assert.equal(typeof d,'string');
      assert.doesNotMatch(d,/NaN|Infinity|undefined|null/);
      for(let i=0;i<d.length;i++)this.append(d.charCodeAt(i));
    }
  }
  function finite(...values){
    if(!values.every(Number.isFinite))assert.fail('Invalid coordinates '+values.join(','));
  }
  const commands={moveTo:2,lineTo:2,bezierCurveTo:6,ellipse:7,arc:5,roundRect:5,translate:2,scale:2,rotate:1,closePath:0};
  for(const [i,name] of Object.keys(commands).entries()){
    Path.prototype[name]=function(...args){
      if(args.length!==commands[name])assert.fail(name+' '+args);
      finite(...args);
      if(name==='ellipse'||name==='arc')assert.ok(args[2]>=0&&(name==='arc'||args[3]>=0));
      if(name==='roundRect')assert.ok(args[4]>=0);
      this.append(i);
      for(const n of args)this.append(Math.round(n*1000));
    };
  }
  const gradient={addColorStop(p,color){
    assert.ok(p>=0&&p<=1&&typeof color==='string');
    assert.doesNotMatch(color,/NaN|Infinity|undefined/);
  }};
  class Context extends Path {
    stack=[]; globalAlpha=1; marks=0;
    save(){this.stack.push(this.globalAlpha)}
    restore(){assert.ok(this.stack.length);this.globalAlpha=this.stack.pop()}
    beginPath(){}
    fill(path){
      if(path!==undefined){assert.ok(path instanceof Path);this.append(path.hash)}
      assert.ok(this.globalAlpha>=0&&this.globalAlpha<=1);
      if(this.globalAlpha>0)this.marks++;
    }
    stroke(path){this.fill(path)}
    fillRect(x,y,w,h){this.roundRect(x,y,w,h,0);this.fill()}
    clip(path){if(path!==undefined)assert.ok(path instanceof Path)}
    createLinearGradient(x,y,a,b){finite(x,y,a,b);return gradient}
    createRadialGradient(x,y,r,a,b,s){finite(x,y,r,a,b,s);assert.ok(r>=0&&s>=0);return gradient}
    createPattern(){return {}}
    createImageData(w,h){return {data:new Uint8ClampedArray(w*h*4)}}
    putImageData(image,x,y){finite(x,y);assert.ok(image.data.length)}
    measureText(v){return {width:String(v).length*14}}
    fillText(v,x,y,w){finite(x,y,w);assert.doesNotMatch(String(v),/NaN|Infinity|undefined/)}
    strokeText(...args){this.fillText(...args)}
  }
  // Earth uses an offscreen canvas just once for the mineral grain pattern.
  class Tile {getContext(){return new Context()}}
  for(const [key,value] of Object.entries({Path2D:Path,OffscreenCanvas:Tile})){
    const before=Object.getOwnPropertyDescriptor(globalThis,key);
    t.after(()=>{if(before)Object.defineProperty(globalThis,key,before);else delete globalThis[key]});
    globalThis[key]=value;
  }
  return (paint,s,p)=>{
    const g=new Context();
    try{
      paint(g,s,p);
      assert.equal(g.stack.length,0,'unbalanced save/restore');
      assert.ok(g.marks>0,'empty drawing');
      return g.hash;
    }catch(e){
      e.message=s.lesson+' #'+s.j+' @'+p+' '+e.message;
      throw e;
    }
  };
}

test('كل مشهد جديد يرسم حركة مستقلة عن المعمل وتثبت إحداثياته عند العودة إليه',async t=>{
  const draw=filmCanvas(t);
  const modules=['organ','organ','human','immunity','molecules','molecules','earth'];
  for(const name of ['frame.js',...new Set([...modules,'ink'].map(m=>'living/'+m+'.js'))]){
    assert.doesNotMatch(asset(name).toString('utf8'),/\/labs\/|\/simulations\/|\.svg\b|\.webp\b/,name);
  }
  for(const film of films){
    const {paint}=await artist(film.id);
    const expected=await import('../src/cinema/living/'+modules[film.id-1]+'.js');
    assert.equal(paint,expected.paint);
    for(const s of film.scenes){
      if(s.legacy)continue;
      const {from,to}=s.cut;
      // A relaxing muscle or a reopening leaf traverses the interval backwards.
      assert.ok([from,to].every(v=>Number.isFinite(v)&&v>=0&&v<=1),s.lesson);
      const samples=[0,.17,.37,.56,.81,1].map(p=>draw(paint,s,p));
      const key=s.lesson+' #'+s.j;
      assert.ok(new Set(samples).size>=3,'static drawing '+key);
      assert.equal(draw(paint,s,.37),samples[2],'seek '+key);
    }
  }
});

test('مؤثر منفصل لكل حركة مختارة، مع فصل التسجيل الطبيعي عن التمثيل التعليمي',()=>{
  assert.ok(soundEvents.filter(c=>c.kind==='real').length>=18);
  assert.ok(soundEvents.filter(c=>c.kind==='model').length>=220);
  for(const f of films){
    const lessons=new Set(f.scenes.filter(s=>!s.legacy).map(s=>s.lesson));
    let end=0;
    for(const s of f.scenes)for(const c of cues(s)){
      assert.ok(!s.quiz&&!s.legacy);
      assert.ok(s.start+c.at>=end+.11,c.src);
      assert.ok(c.peak>=0&&c.peak<c.duration&&c.duration>.08);
      assert.ok(Math.abs(c.at+c.peak-s.d*c.phase)<1e-6);
      assert.ok(c.at+c.duration<s.d);
      end=s.start+c.at+c.duration;
      lessons.delete(s.lesson);
    }
    assert.deepEqual([...lessons],[]);
  }
  const digests=new Set();
  for(const {src,at,scene,title} of soundEvents){
    assert.ok(!scene.quiz&&!scene.legacy);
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
import {cues} from './foley.js';

const offsets=[0,571,900,1162,1432,2327];
export function soundtrack(warn){
  const track=new Audio();
  track.preload='auto';
  let group='', prepared=null, current=null, mode='off', rate=1, ticket=0;
  const enabled=c=>mode==='all'||(mode==='real'&&c.kind==='real');
  // The media element holds the long, original reel. Schedule short actions
  // separately, against the same movie clock. Never queue audio after a seek.
  let ctx,resuming,master,volume=1,lastTime=0;
  const bank=new Map(),live=new Map();
  const Ctx=globalThis.AudioContext||globalThis.webkitAudioContext;
  function unlock(){
    if(!Ctx)return;
    if(!ctx){
      ctx=new Ctx(); master=ctx.createGain();master.gain.value=volume;master.connect(ctx.destination);
    }
    if(ctx.state==='suspended'&&!resuming){
      resuming=ctx.resume().catch(()=>warn('اسمح بتشغيل الصوت في المتصفح.')).finally(()=>{resuming=null});
    }
  }
  function preload(c){
    if(bank.has(c.src))return bank.get(c.src);
    const ac=ctx;
    const entry={controller:new AbortController()};
    bank.set(c.src,entry);
    if(bank.size>16){
      const oldest=bank.keys().next().value;
      bank.get(oldest).controller.abort();bank.delete(oldest);
    }
    fetch(new URL(c.src,import.meta.url),{signal:entry.controller.signal})
      .then(r=>{if(!r.ok)throw Error(r.status);return r.arrayBuffer()})
      .then(bytes=>ac.decodeAudioData(bytes)).then(b=>{entry.buffer=b})
      .catch(err=>{if(err.name!=='AbortError'&&bank.get(c.src)===entry)entry.failed=true});
    return entry;
  }
  function flush(){
    for(const source of live.values()){source.onended=null;source.stop();source.disconnect()}
    live.clear();
  }
  function schedule(scene,time){
    if(ctx.state!=='running')return;
    for(const c of prepared.events){
      const wait=scene.start+c.at-time;
      if(!enabled(c)||wait>3.5*rate||-wait>=c.duration||live.has(c))continue;
      const entry=preload(c);
      if(!entry.buffer){
        if(entry.failed&&!entry.notified){entry.notified=true;warn('لم يتم تحميل مؤثر الحركة. تحقّق من الاتصال ثم أعد المشهد.')}
        continue;
      }
      if(wait>.18*rate||c.done)continue;
      const node=ctx.createBufferSource();
      node.buffer=entry.buffer;node.playbackRate.value=rate;node.connect(master);
      node.onended=()=>{live.delete(c);node.disconnect();c.done=true};
      live.set(c,node);
      node.start(ctx.currentTime+Math.max(0,wait)/rate,Math.max(0,-wait));
    }
  }
  function start(audio){
    const task=ticket;
    audio.volume=volume;audio.playbackRate=rate;
    audio.play().catch(err=>{
      if(task===ticket&&err.name!=='AbortError')warn('تعذّر تشغيل الصوت. اضغط إيقافًا ثم تشغيلًا أو جرّب متصفحًا آخر.');
    });
  }
  function stop(){
    ticket++;track.pause();flush();prepared=null;
    current?.pause();current=null;
  }
  function locate(scene,time,playing,reset=false,previous=time){
    if(reset||!playing)stop();
    if(mode==='off')return;
    if(reset&&!scene.legacy&&Ctx){
      // A deliberate jump or replay is an opportunity to retry a failed request.
      for(const [url,e] of bank)if(e.failed)bank.delete(url);
      if(!playing){
        const next=cues(scene).find(c=>enabled(c)&&scene.start+c.at+c.duration>time&&scene.start+c.at-time<=3.5*rate);
        if(next){unlock();preload(next)}
      }
    }
    if(!playing)return;
    lastTime=time;
    if(scene.legacy){
      const i=offsets.findLastIndex(t=>t<=time);
      const name=mode+i;
      const changed=name!==group;
      if(changed){
        group=name;
        track.src=new URL('./sound/'+name+'.webm',import.meta.url);
      }
      const target=time-offsets[i];
      if(changed||reset||Math.abs(track.currentTime-target)>.21&&track.readyState>=2)track.currentTime=target;
      if(changed||reset||track.paused&&!track.ended)start(track);
      return;
    }
    if(!track.paused)track.pause();
    if(!ctx||reset||prepared?.scene!==scene)unlock();
    if(prepared?.scene!==scene){
      const events=cues(scene).map(c=>({...c,audio:ctx?null:new Audio(new URL(c.src,import.meta.url).href)}));
      prepared={scene,events};
    }
    if(ctx){schedule(scene,time);return}
    if(reset)return;
    for(const c of prepared.events){
      const at=scene.start+c.at;
      if(enabled(c)&&previous<=at&&time>at&&time-at<.35){
        current?.pause();current=c.audio;
        current.currentTime=(time-at);
        start(current);
      }
    }
  }
  return {
    stop,locate,setMode(value){stop();mode=value;prepared=null},
    volume(v){
      volume=Number.isFinite(v)?Math.min(1,Math.max(0,v)):1;
      track.volume=volume;if(current)current.volume=volume;
      if(master)master.gain.setTargetAtTime(volume,ctx.currentTime,.012);
    },
    speed(value){
      rate=value;track.playbackRate=value;if(current)current.playbackRate=value;
      if(prepared&&ctx){flush();schedule(prepared.scene,lastTime)}
    },
    destroy(){stop();for(const e of bank.values())e.controller.abort();bank.clear();ctx?.close();track.removeAttribute('src');track.load();prepared=null}
  };
}

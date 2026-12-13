import {cues} from './foley.js';

const offsets=[0,571,900,1162,1432,2327];
export function soundtrack(warn){
  const track=new Audio();
  track.preload='auto';
  let group='', prepared=null, current=null, mode='off', rate=1, ticket=0;
  const enabled=c=>mode==='all'||(mode==='real'&&c.kind==='real');
  function start(audio){
    const task=ticket;
    audio.playbackRate=rate;
    audio.play().catch(err=>{
      if(task===ticket&&err.name!=='AbortError')warn('تعذّر تشغيل الصوت. اضغط إيقافًا ثم تشغيلًا أو جرّب متصفحًا آخر.');
    });
  }
  function stop(){
    ticket++;track.pause();
    current?.pause();current=null;
  }
  function locate(scene,time,playing,reset=false,previous=time){
    if(reset||!playing||mode==='off')stop();
    if(mode==='off'||!playing)return;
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
    if(prepared?.scene!==scene){
      const events=cues(scene).map(c=>({...c,audio:new Audio(new URL(c.src,import.meta.url).href)}));
      prepared={scene,events};
    }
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
    speed(value){rate=value;track.playbackRate=value;if(current)current.playbackRate=value},
    label(scene){
      if(mode==='off')return 'الصوت مكتوم';
      if(scene.legacy)return mode==='all'?'المسار الأصلي مع التمثيل التعليمي':'التسجيلات الطبيعية فقط';
      const c=cues(scene).find(enabled);
      return c?(c.kind==='real'?'تسجيل حقيقي · ':'تمثيل صوتي تعليمي · ')+c.title:'مشهد صامت';
    },
    destroy(){stop();track.removeAttribute('src');track.load();prepared=null}
  };
}

import {score} from './score.js';

// Use the shot's local clock, including when the human reel follows the original.
export function cues(scene){
  if(!scene?.cut||scene.legacy||scene.quiz||!Number.isFinite(scene.d)||scene.d<=0)return [];
  const markers=score[scene.lesson+'/'+scene.index]??[];
  return markers.flatMap(([name,phase,peak,duration,kind])=>{
    const at=scene.d*phase-peak;
    if(at<0||at+duration>scene.d)return [];
    const title=name==='medulla'||name.startsWith('slow-')||name.startsWith('fast-')?
      'نبض القلب · '+scene.tag:scene.tag;
    return [{at,duration,peak,phase,src:'./sfx/'+name+'.mp3',kind,title}];
  });
}

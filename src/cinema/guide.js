import {cues} from './foley.js';

// Entries on the original soundtrack may overlap. They are a guide only.
// Playback of the original audio remains sample-for-sample unchanged.
export async function motionGuide(film){
  const rows=film.scenes.map(()=>[]);
  if(film.scenes[0]?.legacy){
    const {default:legacy}=await import('./legacy-guide.js');
    for(const [start,end,real,title] of legacy){
      const s=film.scenes.findLast(v=>v.start<=start);
      rows[s.j].push({start,end,real:!!real,title});
    }
  }
  let previous=-1;
  for(const s of film.scenes){
    const group=rows[s.j];
    for(const c of cues(s)){
      const start=s.start+c.at;
      group.push({start,end:start+c.duration,title:c.title,real:c.kind==='real'});
    }
    for(const [n,e] of group.entries()){
      e.id=s.j+'-'+n;
      e.at=Math.min(e.start,Math.max(s.start,e.start-.85,previous+.06));
      e.caption=(e.real?'تسجيل · ':'تمثيل تعليمي · ')+e.title;
      previous=Math.max(previous,e.end);
    }
  }
  return rows;
}

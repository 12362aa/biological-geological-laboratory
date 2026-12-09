import {mountScene} from './kit.js';
import {drawMolecularScene} from './bio56-molecular-svg.js';
import {molecularDevice} from './bio56-molecular-3d.js';

// Existing controls, readings, notebook and laboratory clock remain the source of state.
export function mountMolecularLab(host,lesson,options){
 const type=lesson.lab.type;
 return mountScene(host,lesson,{
  ...options,
  note:type==='dna-helix'?'منظور جزيئي تعليمي: سكر خماسي وفوسفات وقواعد حلقية. افرد السلم لقراءة الأزواج والأطراف؛ اللف لا يغير التتابع.':options.note,
  draw:(state,phase,time)=>drawMolecularScene(type,state,phase,time)??options.draw(state,phase,time),
  mountDevice:molecularDevice(type)
 });
}

import {reportScene} from './scene-signals.js';
export const esc=value=>String(value??'').replace(/[&<>"']/g,char=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
export function rich(value){
 return String(value??'').split(/([\p{Script=Arabic}]+)/u).map(part=>{
  if(!/[A-Za-z0-9α-ωΑ-Ω]/.test(part)||/\p{Script=Arabic}/u.test(part))return esc(part);
  const leading=part.match(/^\s*/)[0],trailing=part.match(/\s*$/)[0];
  return leading+`<bdi dir="ltr">${esc(part.trim())}</bdi>`+trailing;
 }).join('');
}
export const label=(x,y,value,size=18,anchor='middle',extra='')=>{
 const rtl=/\p{Script=Arabic}/u.test(String(value));
 const content=String(value??'').split(/([A-Za-z0-9α-ωΑ-Ω][A-Za-z0-9α-ωΑ-Ω\s′’'°%₀-₉⁰-⁹⁺⁻→←⇌×÷=.+−–≠≈/()^-]*)/gu).map(part=>{if(!/[A-Za-z0-9α-ωΑ-Ω]/u.test(part))return esc(part);const leading=part.match(/^\s*/)[0],trailing=part.match(/\s*$/)[0];return leading+`<tspan direction="ltr" unicode-bidi="embed">${esc(part.trim())}</tspan>`+trailing;}).join('');
 return `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" direction="${rtl?'rtl':'ltr'}" unicode-bidi="plaintext" fill="currentColor" ${extra}>${content}</text>`;
};
export const svg=(body,title,viewBox='0 0 900 520')=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${esc(viewBox)}" role="img" aria-label="${esc(title)}" class="specimen-svg"><defs><linearGradient id="bio-tissue" x2="1" y2="1"><stop stop-color="#f5b3a2"/><stop offset=".5" stop-color="#d87d72"/><stop offset="1" stop-color="#964d57"/></linearGradient><linearGradient id="bio-bone" x2="1" y2="1"><stop stop-color="#fff4d8"/><stop offset=".5" stop-color="#dcccaa"/><stop offset="1" stop-color="#a49881"/></linearGradient><radialGradient id="bio-cell"><stop stop-color="#e5efe4" stop-opacity=".9"/><stop offset=".8" stop-color="#7bb4a7" stop-opacity=".45"/><stop offset="1" stop-color="#438e80" stop-opacity=".7"/></radialGradient><radialGradient id="bio-nucleus"><stop stop-color="#dab5d7"/><stop offset="1" stop-color="#8b638f"/></radialGradient><filter id="bio-soft"><feGaussianBlur stdDeviation="2"/></filter><marker id="bio-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="context-stroke"/></marker></defs>${body}</svg>`;
let controlSerial=0;
const fieldId=key=>`bio-control-${String(key).replace(/[^\w-]/g,'')}-${++controlSerial}`;
export const select=(title,key,options,value)=>{const id=fieldId(key);return `<div class="control-field"><label for="${id}">${rich(title)}</label><select id="${id}" data-control="${esc(key)}">${options.map(([v,text])=>`<option value="${esc(v)}" ${String(v)===String(value)?'selected':''}>${esc(text)}</option>`).join('')}</select></div>`;};
export const range=(title,key,min,max,step,value,unit='')=>{const id=fieldId(key);return `<div class="control-field range-field"><label for="${id}">${rich(title)} <output for="${id}" data-value-for="${esc(key)}">${rich(value+' '+unit)}</output></label><input id="${id}" data-control="${esc(key)}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${esc(unit)}"></div>`;};
export const toggle=(title,key,checked)=>`<label class="check-control"><input type="checkbox" data-control="${esc(key)}" ${checked?'checked':''}>${rich(title)}</label>`;
export const button=(key,title)=>`<button type="button" class="action-button" data-action="${esc(key)}">${rich(title)}</button>`;
export function loadSaved(key,fallback){try{const value=JSON.parse(localStorage.getItem(key)||'null');return value??fallback;}catch{return fallback;}}
export function saveLocal(key,value){try{localStorage.setItem(key,JSON.stringify(value));return true;}catch{return false;}}
export function createNotebook(host,key){
 const storageKey=`bio-geo.notebook.${key}`,abort=new AbortController();
 let rows=loadSaved(storageKey,[]);if(!Array.isArray(rows))rows=[];
 rows=rows.filter(row=>row&&typeof row.title==='string'&&row.values&&typeof row.values==='object').slice(-30);
 function render(){const keys=[...new Set(rows.flatMap(row=>Object.keys(row.values)))];host.innerHTML=`<div class="section-caption"><div><span class="eyebrow">ملاحظاتك من المشهد</span><h3>دفتر الاستكشاف</h3></div><button type="button" class="quiet-button" data-clear-notebook ${rows.length?'':'disabled'}>تفريغ الدفتر</button></div>${rows.length?`<div class="table-scroll" tabindex="0" role="region" aria-label="الحالات المسجلة"><table><caption>${rows.length} حالة للمقارنة</caption><thead><tr><th scope="col">الحالة</th>${keys.map(k=>`<th scope="col">${rich(k)}</th>`).join('')}</tr></thead><tbody>${rows.map(row=>`<tr><th scope="row">${esc(row.title)}</th>${keys.map(k=>`<td>${rich(row.values[k]??'—')}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`:'<p class="empty-note">غيّر عاملًا وسجّل المشاهدة، ثم قارِنها بالحالة التالية. تُحفظ الملاحظات على هذا المتصفح.</p>'}`;}
 function commit(next,action){
  const saved=saveLocal(storageKey,next);
  // Keep a failed write available in memory. A failed clear must not hide saved rows.
  if(saved||action==='record')rows=next;
  render();
  const status=host.closest('[data-notebook-scope]')?.querySelector('[data-notebook-status]');
  const message=saved
   ?(action==='record'?'حُفظت المشاهدة في الدفتر على هذا الجهاز.':'أُفرغ الدفتر.')
   :(action==='record'?'تعذّر الحفظ على هذا الجهاز. المشاهدة موجودة مؤقتًا حتى تغادر الدرس.':'تعذّر تفريغ الدفتر. ما زالت ملاحظاتك موجودة.');
  if(status)status.textContent=message;
  if(!saved&&(!status||action==='clear')){
   const warning=host.ownerDocument.createElement('p');
   warning.setAttribute('role','alert');warning.textContent=message;host.prepend(warning);
  }
  if(saved)host.dispatchEvent(new host.ownerDocument.defaultView.CustomEvent('notebook-saved',{bubbles:true,detail:{action}}));
 }
 host.addEventListener('click',event=>{
  if(rows.length&&event.target.closest('[data-clear-notebook]'))commit([],'clear');
 },{signal:abort.signal});render();
 return {
  record(title,values){
   const row={title:String(title),values:Object.fromEntries(Object.entries(values).map(([k,v])=>[k,String(v)]))};
   commit([...rows,row].slice(-30),'record');
  },
  destroy(){abort.abort();}
 };
}
export const cinemaProbe=Symbol();
export function mountScene(host,lesson,{initial,controls,act,draw,readings,note='',duration=12000,repeat=true,autoplay=true,mountDevice=null}){
 if(host===cinemaProbe)return {initial,draw,readings,controls,duration,act};
 const abort=new AbortController(),motion=matchMedia('(prefers-reduced-motion: reduce)');
 let state=initial(),position=motion.matches?duration:0,time=0,paused=motion.matches||!autoplay,repeating=repeat,alive=true,raf=0,last=0,lastRender=0;
 host.dataset.notebookScope="";
 host.innerHTML=`<div class="lab-toolbar"><button type="button" class="play-button" data-action="play"></button><button type="button" class="quiet-button" data-action="step">خطوة واحدة</button><button type="button" class="quiet-button" data-action="reset">إعادة الضبط</button><button type="button" class="quiet-button" data-action="record">سجّل المشاهدة</button><label class="check-control"><input type="checkbox" data-action="repeat" ${repeating?'checked':''}>تكرار العرض</label></div><div role="status" data-notebook-status></div><div class="lab-controls">${controls(state)}</div><p class="motion-hint">عرض توضيحي قابل للتكرار؛ لا يمثل زمنًا أو قياسًا حقيقيًا. داخل المشهد: مسافة للتشغيل، سهم يمين لخطوة، وR للإعادة.</p><div class="lab-viewport" tabindex="0" role="region" aria-label="مشهد ${esc(lesson.lab.title)}"><div class="lab-scene"></div></div><div class="lab-readings"></div><p class="lab-note">${rich(note)}</p><div class="notebook-host"></div>`;
 const viewport=host.querySelector('.lab-viewport'),scene=host.querySelector('.lab-scene'),outputs=host.querySelector('.lab-readings'),controlsHost=host.querySelector('.lab-controls'),play=host.querySelector('[data-action=play]');
 const notebook=createNotebook(host.querySelector('.notebook-host'),lesson.id);
 let device=null,deviceLost=false,diagramOpen=false,invalidationQueued=false,lastScene='',lastReadings='';
 const deviceStage=document.createElement('div'),canvas=document.createElement('canvas'),diagramButton=document.createElement('button');
 deviceStage.className='lab-device-stage';deviceStage.hidden=true;canvas.className='bio-device-canvas';canvas.setAttribute('role','img');canvas.setAttribute('aria-label',`نموذج مجسم: ${lesson.lab.title}`);deviceStage.append(canvas);viewport.prepend(deviceStage);
 diagramButton.type='button';diagramButton.className='quiet-button diagram-toggle';diagramButton.dataset.action='diagram';diagramButton.hidden=true;diagramButton.textContent='افتح الرسم المفسّر';diagramButton.setAttribute('aria-expanded','false');viewport.before(diagramButton);
 const invalidate=()=>{if(!alive||invalidationQueued)return;invalidationQueued=true;queueMicrotask(()=>{invalidationQueued=false;if(alive)render();});};
 canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();deviceLost=true;invalidate();},{signal:abort.signal});
 if(typeof mountDevice==='function'){try{deviceStage.hidden=false;device=mountDevice({canvas,invalidate})||null;}catch{device=null;}if(!device)deviceStage.hidden=true;}
 const resizeObserver=typeof ResizeObserver==='function'?new ResizeObserver(invalidate):null;resizeObserver?.observe(viewport);
 const phase=()=>Math.min(1,position/duration);
 function syncButton(){play.textContent=paused?(position>=duration?'أعد عرض الحركة':'تشغيل الحركة'):'إيقاف الحركة';play.setAttribute('aria-pressed',String(!paused));}
 function render(updateControls=false,reason="",control=null){
  if(!alive)return;
  if(updateControls){const focused=document.activeElement?.dataset?.control;controlsHost.innerHTML=controls(state);if(focused){const replacement=[...controlsHost.querySelectorAll('[data-control]')].find(el=>el.dataset.control===focused);replacement?.focus({preventScroll:true});}}
  let deviceVisible=false;
  if(device&&!deviceLost){deviceStage.hidden=false;try{deviceVisible=device.render(state,phase(),time/1000)!==false;}catch{deviceLost=true;try{device.dispose();}catch{}device=null;}}
  deviceStage.hidden=!deviceVisible;diagramButton.hidden=!deviceVisible;
  scene.hidden=deviceVisible&&!diagramOpen;
  if(!scene.hidden){const nextScene=draw(state,phase(),time/1000);if(nextScene!==lastScene){scene.innerHTML=nextScene;lastScene=nextScene;}}
  const currentReadings=readings(state,phase());
  const nextReadings=Object.entries(currentReadings).map(([key,value])=>`<div class="reading"><span>${rich(key)}</span><strong>${rich(value)}</strong></div>`).join('');if(nextReadings!==lastReadings){outputs.innerHTML=nextReadings;lastReadings=nextReadings;}syncButton();
  reportScene(host,state,phase(),currentReadings,paused,reason,control);
 }
 function tick(timestamp){
  if(!alive||paused)return;
  if(!last)last=timestamp;
  const delta=Math.min(100,Math.max(0,timestamp-last));last=timestamp;time+=delta;position+=delta;
  if(position>=duration){if(!repeating){position=duration;paused=true;}else if(position>=duration+1800)position=0;}
  if(timestamp-lastRender>=45||paused){render();lastRender=timestamp;}
  if(!paused)raf=requestAnimationFrame(tick);
 }
 function animate(){cancelAnimationFrame(raf);last=0;if(!paused&&alive)raf=requestAnimationFrame(tick);}
 function handle(event){
  const target=event.target.closest('[data-action],[data-control]');if(!target||!host.contains(target))return;
  const isAction=!!target.dataset.action,key=target.dataset.action||target.dataset.control;
  if(event.type==='click'&&(!isAction||target.type==='checkbox'))return;
  if(event.type==='input'&&(!['range','number'].includes(target.type)||isAction))return;
  if(event.type==='change'&&['range','number'].includes(target.type))return;
  if(event.type==='change'&&isAction&&key!=='repeat')return;
  if(isAction){
   if(key==='diagram'){diagramOpen=!diagramOpen;diagramButton.textContent=diagramOpen?'أغلق الرسم المفسّر':'افتح الرسم المفسّر';diagramButton.setAttribute('aria-expanded',String(diagramOpen));render();return;}
   if(key==='play'){paused=!paused;if(!paused&&position>=duration)position=0;render();animate();return;}
   if(key==='step'){paused=true;cancelAnimationFrame(raf);if(position>=duration)position=0;position=Math.min(duration,position+duration/20);time+=duration/20;render(false,"step");return;}
   if(key==='reset'){state=initial();position=motion.matches?duration:0;time=0;paused=motion.matches||!autoplay;render(true,"reset");animate();return;}
   if(key==='record'){notebook.record(lesson.title,readings(state,phase()));return;}
   if(key==='repeat'){repeating=target.checked;if(!repeating&&position>=duration){position=duration;paused=true;}render();animate();return;}
  }
  if(target.type==='number'&&(!target.value||!Number.isFinite(Number(target.value))||!target.checkValidity()))return;
  const value=target.type==='checkbox'?target.checked:target.value;
  const updated=act?.(state,key,value);if(updated&&typeof updated==='object')state=updated;
  position=motion.matches&&paused?duration:0;time=0;
  if(target.type==='range'){const output=[...controlsHost.querySelectorAll('[data-value-for]')].find(el=>el.dataset.valueFor===key);if(output)output.textContent=`${value} ${target.dataset.unit||''}`;}
  render(event.type!=='input',"control",key);animate();
 }
 host.addEventListener('click',handle,{signal:abort.signal});host.addEventListener('input',handle,{signal:abort.signal});host.addEventListener('change',handle,{signal:abort.signal});
 viewport.addEventListener('keydown',event=>{if(event.target!==viewport)return;const key=event.code==='Space'?'play':event.code==='ArrowRight'?'step':event.code==='KeyR'?'reset':null;if(key){event.preventDefault();host.querySelector(`[data-action=${key}]`).click();}},{signal:abort.signal});
 const motionChanged=()=>{if(motion.matches){paused=true;position=duration;cancelAnimationFrame(raf);render();}};
 motion.addEventListener?.('change',motionChanged);render();animate();
 return()=>{if(!alive)return;alive=false;abort.abort();resizeObserver?.disconnect();cancelAnimationFrame(raf);motion.removeEventListener?.('change',motionChanged);notebook.destroy();try{device?.dispose();}catch{}device=null;};
}

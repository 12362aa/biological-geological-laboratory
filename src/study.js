import {esc,rich,loadSaved,saveLocal} from './labs/kit.js';
import {renderStudyFigure} from './study-figures.js';
export function questionMarks(question){return Number(question.marks)||1;}
export function scoreAnswers(questions,answers={},criteria={},checked={}){
 let choice=0,choiceMax=0,written=0,writtenMax=0,markedWritten=0;
 for(const q of questions){const marks=questionMarks(q);if(q.kind==='choice'){choiceMax+=marks;if(checked[q.id]&&Number(answers[q.id])===q.answer&&answers[q.id]!==undefined)choice+=marks;}else{writtenMax+=marks;const marked=criteria[q.id]||[];for(let i=0;i<(q.criteria||[]).length;i++)if(marked.includes(i))written+=q.criteria[i].marks;if(marked.length)markedWritten++;}}
 return {choice,choiceMax,written,writtenMax,markedWritten};
}
export function resetVisible(state,questions){
 const ids=new Set(questions.map(q=>q.id));
 return {...state,answers:Object.fromEntries(Object.entries(state.answers||{}).filter(([id])=>!ids.has(id))),checked:Object.fromEntries(Object.entries(state.checked||{}).filter(([id])=>!ids.has(id))),criteria:Object.fromEntries(Object.entries(state.criteria||{}).filter(([id])=>!ids.has(id))),elapsed:0};
}
export function mountStudy(host,{id,questions,title='تدريب الاستكشاف',duration=0}){
 const abort=new AbortController(),key=`bio-geo.study.${id}`;
 let state=loadSaved(key,{answers:{},checked:{},criteria:{},elapsed:0});
 if(!state||typeof state!=='object')state={};
 for(const name of ['answers','checked','criteria'])if(!state[name]||typeof state[name]!=='object'||Array.isArray(state[name]))state[name]={};
 state.elapsed=Number.isFinite(state.elapsed)?Math.max(0,state.elapsed):0;
 let startedAt=0,interval=0;
 const elapsed=()=>state.elapsed+(startedAt?(Date.now()-startedAt)/1000:0);
 const store=()=>saveLocal(key,state);
 function timeLabel(){const remaining=Math.max(0,Math.ceil(duration*60-elapsed()));return `${Math.floor(remaining/60).toString().padStart(2,'0')}:${(remaining%60).toString().padStart(2,'0')}`;}
 function paintTimer(){const output=host.querySelector('[data-timer]');if(output)output.textContent=timeLabel();if(duration&&elapsed()>=duration*60&&startedAt){state.elapsed=duration*60;startedAt=0;clearInterval(interval);store();const control=host.querySelector('[data-timer-toggle]');if(control)control.textContent='انتهى الوقت المقترح';host.querySelector('[data-timer-status]').textContent='انتهى الزمن التدريبي؛ إجاباتك محفوظة ويمكنك إكمال المراجعة.';}}
 function render(){
  host.innerHTML=`<div class="study-heading"><div><span class="eyebrow">لاحِظ · استنتج · علّل</span><h3>${esc(title)}</h3><p>${questions.length} سؤالًا · ${questions.reduce((sum,q)=>sum+questionMarks(q),0)} درجة تدريبية</p></div><div class="study-controls">${duration?`<div class="timer-panel"><output data-timer aria-label="الوقت المتبقي">${timeLabel()}</output><button type="button" class="quiet-button" data-timer-toggle>${startedAt?'أوقف المؤقت':'ابدأ المؤقت'}</button><span data-timer-status role="status"></span></div>`:''}<button type="button" class="quiet-button" data-study-reset>محاولة جديدة للأسئلة الظاهرة</button><button type="button" class="quiet-button" data-study-print>طباعة الأسئلة</button></div></div><p class="study-note">أسئلة أصلية للتعلّم؛ التوقيت والدرجات من إعداد الموقع. الاختيارات تُصحَّح آليًا، والمكتوب تقدّره بنفسك وفق خطوات التصحيح.</p><div class="question-list">${questions.map((q,index)=>{
   const answer=state.answers[q.id]??'',checked=!!state.checked[q.id],right=Number(answer)===q.answer&&answer!=='';
   return `<article class="question" data-question="${esc(q.id)}"><div class="question-meta"><span>${index+1} / ${questions.length}</span><span>${q.kind==='choice'?'اختيار من متعدد':'إجابة مكتوبة'} · ${questionMarks(q)} درجة</span></div><h4>${rich(q.prompt)}</h4>${renderStudyFigure(q.figure)}${q.kind==='choice'?`<fieldset><legend class="sr-only">اختيارات السؤال ${index+1}</legend>${q.options.map((option,choice)=>`<label class="answer-option"><input type="radio" name="answer-${esc(q.id)}" data-answer="${esc(q.id)}" value="${choice}" ${String(answer)===String(choice)?'checked':''}><span>${rich(option)}</span></label>`).join('')}</fieldset><button type="button" class="quiet-button" data-check="${esc(q.id)}">تحقّق من إجابتي</button><div class="answer-feedback" data-feedback="${esc(q.id)}" role="status">${checked?`<p class="${right?'correct':'needs-review'}">${right?'إجابتك صحيحة.':answer===''?'اختر إجابة أولًا.':'راجع العلاقة ثم جرّب تفسيرها.'}</p>${answer!==''?`<p>الإجابة: ${rich(q.options[q.answer])}</p><p>${rich(q.explanation)}</p>`:''}`:''}</div>`:`<label for="written-${esc(q.id)}" class="sr-only">إجابتك عن السؤال ${index+1}</label><textarea id="written-${esc(q.id)}" data-written="${esc(q.id)}" rows="4" placeholder="اكتب تفسيرك وخطواتك…">${esc(answer)}</textarea><details class="answer-key"><summary>قارن بنموذج الإجابة وخطوات التصحيح</summary><div class="model-answer"><p>${rich(q.answer)}</p><p>${rich(q.explanation)}</p><fieldset><legend>تقدير ذاتي: علّم الخطوات التي حققتها</legend>${(q.criteria||[]).map((criterion,i)=>`<label class="criterion"><input type="checkbox" data-criterion="${esc(q.id)}" value="${i}" ${(state.criteria[q.id]||[]).includes(i)?'checked':''}><span>${rich(criterion.text)} <small>(${criterion.marks} درجة)</small></span></label>`).join('')}</fieldset></div></details>`}</article>`;
  }).join('')}</div><div class="study-results" role="status" data-score></div><button type="button" class="action-button" data-check-all>صحّح الاختيارات واعرض الحصيلة</button><p class="storage-note">حفظ محلي على هذا المتصفح عند إتاحة التخزين؛ لا تُرسل إجاباتك إلى خادم.</p>`;
  paintScore();paintTimer();
 }
 function paintScore(){const score=scoreAnswers(questions,state.answers,state.criteria,state.checked);host.querySelector('[data-score]').innerHTML=`<span>الاختيارات المصحَّحة <b>${score.choice} / ${score.choiceMax}</b></span><span>المكتوب بتقديرك الذاتي <b>${score.written} / ${score.writtenMax}</b></span>`;}
 function showFeedback(q){const node=[...host.querySelectorAll('[data-feedback]')].find(el=>el.dataset.feedback===q.id),answer=state.answers[q.id];if(!node)return;const right=answer!==undefined&&Number(answer)===q.answer;node.innerHTML=answer===undefined?'<p>اختر إجابة أولًا.</p>':`<p class="${right?'correct':'needs-review'}">${right?'إجابتك صحيحة.':'راجع العلاقة ثم جرّب تفسيرها.'}</p><p>الإجابة: ${rich(q.options[q.answer])}</p><p>${rich(q.explanation)}</p>`;}
 host.addEventListener('input',event=>{const target=event.target;if(target.dataset.written){state.answers[target.dataset.written]=target.value;store();}},{signal:abort.signal});
 host.addEventListener('change',event=>{const target=event.target;if(target.dataset.answer){const qid=target.dataset.answer;state.answers[qid]=Number(target.value);delete state.checked[qid];const node=[...host.querySelectorAll('[data-feedback]')].find(el=>el.dataset.feedback===qid);if(node)node.textContent='';store();paintScore();}if(target.dataset.criterion){const qid=target.dataset.criterion,index=Number(target.value),selected=new Set(state.criteria[qid]||[]);target.checked?selected.add(index):selected.delete(index);state.criteria[qid]=[...selected];store();paintScore();}},{signal:abort.signal});
 host.addEventListener('click',event=>{
  const check=event.target.closest('[data-check]');if(check){const q=questions.find(q=>q.id===check.dataset.check);if(q){state.checked[q.id]=true;showFeedback(q);store();paintScore();}return;}
  if(event.target.closest('[data-check-all]')){for(const q of questions)if(q.kind==='choice'){state.checked[q.id]=true;showFeedback(q);}store();paintScore();}
  if(event.target.closest('[data-study-reset]')){if(startedAt){startedAt=0;clearInterval(interval);}state=resetVisible(state,questions);store();render();}
  if(event.target.closest('[data-study-print]'))window.print();
  if(event.target.closest('[data-timer-toggle]')&&duration){if(startedAt){state.elapsed=elapsed();startedAt=0;clearInterval(interval);store();}else if(elapsed()<duration*60){startedAt=Date.now();interval=setInterval(paintTimer,500);}const b=host.querySelector('[data-timer-toggle]');b.textContent=startedAt?'أوقف المؤقت':'استكمل المؤقت';paintTimer();}
 },{signal:abort.signal});
 const saveOnLeave=()=>{if(startedAt){state.elapsed=elapsed();startedAt=0;}store();};
 window.addEventListener('beforeunload',saveOnLeave,{signal:abort.signal});render();
 return()=>{saveOnLeave();clearInterval(interval);abort.abort();};
}

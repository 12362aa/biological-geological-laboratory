import test from 'node:test';import assert from 'node:assert/strict';import {Window} from 'happy-dom';import {mountScene,svg,label,select,range,button,rich} from '../src/labs/kit.js';
function fixture(options={}){const window=new Window({url:'http://localhost:4175/'}),queue=new Map();let id=0,clock=0;Object.assign(globalThis,{window,document:window.document,localStorage:window.localStorage,AbortController:window.AbortController,matchMedia:()=>({matches:!!options.reduced,addEventListener(){},removeEventListener(){}}),requestAnimationFrame:cb=>{queue.set(++id,cb);return id;},cancelAnimationFrame:key=>queue.delete(key)});const host=document.createElement('div');document.body.append(host);let calls=0;const stop=mountScene(host,{id:'test',title:'درس',lab:{title:'اختبار'}},{initial:()=>({n:2,mode:'a'}),controls:s=>range('العدد','n',1,10,1,s.n)+select('الوضع','mode',[['a','أ'],['b','ب']],s.mode)+button('add','أضف'),act(s,key,value){calls++;if(key==='n')s.n=Number(value);if(key==='mode')s.mode=value;if(key==='add')s.n++;},draw:(s,p)=>svg(label(200,100,`${s.n}/${p.toFixed(2)}`),'اختبار'),readings:(s,p)=>({number:s.n,phase:p.toFixed(2)}),duration:200,...options});return {host,stop,queue,calls:()=>calls,advance(ms){for(let i=0;i<ms;i+=20){clock+=20;const callbacks=[...queue.values()];queue.clear();callbacks.forEach(cb=>cb(clock));}},phase(){return Number(host.querySelectorAll('.reading strong')[1].textContent);}};}
test('Repeating animation holds the final state, then starts another cycle and pauses on demand',()=>{const f=fixture();f.advance(1000);assert.equal(f.phase(),1);f.advance(1100);assert.ok(f.queue.size>0);assert.ok(f.phase()<1);f.host.querySelector('[data-action=play]').click();const phase=f.phase();f.advance(500);assert.equal(f.phase(),phase);assert.equal(f.queue.size,0);f.stop();});
test('Nonrepeating animation stops with truthful play state and restarts in one press',()=>{const f=fixture({repeat:false});f.advance(500);assert.equal(f.phase(),1);assert.equal(f.queue.size,0);assert.equal(f.host.querySelector('[data-action=play]').textContent,'أعد عرض الحركة');f.host.querySelector('[data-action=play]').click();f.advance(100);assert.ok(f.phase()<1);f.stop();});
test('Changing controls calls the action once; range controls retain focus and label',()=>{const f=fixture();const input=f.host.querySelector('[data-control=n]');input.focus();input.value='5';input.dispatchEvent(new window.Event('input',{bubbles:true}));assert.equal(f.calls(),1);assert.equal(document.activeElement,input);assert.match(f.host.querySelector('[data-value-for=n]').textContent,/5/);f.host.querySelector('[data-action=add]').click();assert.equal(f.calls(),2);f.stop();});
test('Reduced motion starts at a static final frame; explicit step and play work',()=>{const f=fixture({reduced:true});assert.equal(f.phase(),1);assert.equal(f.queue.size,0);f.host.querySelector('[data-action=step]').click();assert.equal(f.phase(),.05);assert.equal(f.queue.size,0);f.host.querySelector('[data-action=play]').click();assert.equal(f.queue.size,1);f.stop();});
test('Notebook persists separately and destruction cancels old animation callbacks',()=>{const f=fixture();f.host.querySelector('[data-action=record]').click();assert.equal(JSON.parse(localStorage.getItem('bio-geo.notebook.test')).length,1);f.stop();assert.equal(f.queue.size,0);assert.equal(f.host.querySelectorAll('tbody tr').length,1);});
test('Scientific text isolates Latin expressions without interpreting unsafe HTML',()=>{const text=rich('طرف DNA 5′ → 3′ داخل الخلية <script>');assert.match(text,/<bdi dir="ltr">/);assert.ok(!text.includes('<script>'));assert.match(text,/&lt;/);});

test('المشهد المجسم والرسم المفسر يشتركان في الحالة والخطوة دون إعادة تركيب التحكم',()=>{
 let available=true,latest=null,disposed=0;
 const f=fixture({autoplay:false,mountDevice:()=>({render(state,phase,time){latest={n:state.n,phase,time};return available;},dispose(){disposed++;}})});
 const input=f.host.querySelector('[data-control=n]'),canvas=f.host.querySelector('canvas'),diagram=f.host.querySelector('[data-action=diagram]');
 assert.equal(f.host.querySelector('.lab-device-stage').hidden,false);assert.equal(f.host.querySelector('.lab-scene').hidden,true);
 diagram.click();assert.equal(f.host.querySelector('.lab-scene').hidden,false);assert.equal(diagram.getAttribute('aria-expanded'),'true');
 input.value='6';input.dispatchEvent(new window.Event('input',{bubbles:true}));f.host.querySelector('[data-action=step]').click();
 assert.deepEqual(latest,{n:6,phase:.05,time:.01});assert.equal(f.host.querySelector('[data-control=n]'),input);assert.equal(f.host.querySelector('canvas'),canvas);
 available=false;f.host.querySelector('[data-action=step]').click();assert.equal(f.host.querySelector('.lab-device-stage').hidden,true);assert.equal(f.host.querySelector('.lab-scene').hidden,false);assert.equal(f.phase(),.1);
 f.stop();f.stop();assert.equal(disposed,1);
});

test('فقد سياق مجسم موقوف يظهر البديل فورًا ويحفظ القراءة والدفتر دون إعادة الحركة',async()=>{
 let disposed=0,invalidate;
 const f=fixture({autoplay:false,mountDevice:options=>{invalidate=options.invalidate;return{render(){return true;},dispose(){disposed++;}};}});
 f.host.querySelector('[data-action=step]').click();f.host.querySelector('[data-action=record]').click();const phase=f.phase();
 f.host.querySelector('canvas').dispatchEvent(new window.Event('webglcontextlost',{cancelable:true}));await Promise.resolve();
 assert.equal(f.phase(),phase);assert.equal(f.queue.size,0);assert.equal(f.host.querySelector('.lab-device-stage').hidden,true);assert.equal(f.host.querySelector('.lab-scene').hidden,false);assert.equal(f.host.querySelectorAll('tbody tr').length,1);
 f.stop();invalidate();await Promise.resolve();assert.equal(disposed,1);assert.equal(f.queue.size,0);
});

test('فشل إنشاء الجهاز أو رسمه يحفظ التجربة التفاعلية بالبديل',()=>{
 for(const mountDevice of [()=>{throw new Error('Unavailable');},()=>({render(){throw new Error('Context failure');},dispose(){}})]){
  const f=fixture({autoplay:false,mountDevice});assert.equal(f.host.querySelector('.lab-scene').hidden,false);f.host.querySelector('[data-action=add]').click();assert.equal(f.calls(),1);assert.equal(f.host.querySelector('.lab-device-stage').hidden,true);f.stop();
 }
});
test('SVG labels isolate numerical strand directions and Greek crystal relations inside Arabic',()=>{const strand=label(450,100,'البناء دائمًا 5′→3′ داخل الخلية');assert.match(strand,/<tspan direction="ltr" unicode-bidi="embed">5′→3′<\/tspan>/);const crystal=label(450,100,'الزوايا α = β = γ = 90° في المكعبي');assert.match(crystal,/<tspan direction="ltr" unicode-bidi="embed">α = β = γ = 90°<\/tspan>/);assert.match(label(10,10,'تركيز <img> 12%'),/&lt;/);});

test('دفتر الاستكشاف يصدر إشارة واحدة بعد نجاح الحفظ أو التفريغ فقط',()=>{
 const f=fixture(),events=[];
 try{
  f.host.addEventListener('notebook-saved',event=>events.push(event.detail.action));
  const record=()=>f.host.querySelector('[data-action=record]').click();
  const clear=()=>f.host.querySelector('[data-clear-notebook]').click();
  clear();assert.deepEqual(events,[]);
  record();assert.deepEqual(events,['record']);
  const savedStore=globalThis.localStorage;
  try{
   globalThis.localStorage={setItem(){throw new Error('storage unavailable');}};
   record();assert.match(f.host.querySelector('[data-notebook-status]').textContent,/مؤقتًا/);
   clear();assert.equal(f.host.querySelectorAll('tbody tr').length,2);
   assert.match(f.host.querySelector('[role=alert]').textContent,/تعذّر تفريغ/);
   assert.deepEqual(events,['record']);
  }finally{globalThis.localStorage=savedStore;}
  clear();clear();assert.deepEqual(events,['record','clear']);
  assert.equal(f.host.querySelectorAll('tbody tr').length,0);
 }finally{f.stop();}
});

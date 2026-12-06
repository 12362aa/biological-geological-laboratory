import test from 'node:test';import assert from 'node:assert/strict';import {Window} from 'happy-dom';
import {chapter7} from '../src/data/chapter7.js';import {scenes,mountLab} from '../src/labs/chapter7.js';
test('Twenty geology scenes cover the source inventory and every selector, boundary and animation phase',()=>{
 const w=new Window({url:'http://localhost:4175/'});let id=0;const raf=new Map();Object.assign(globalThis,{window:w,document:w.document,localStorage:w.localStorage,AbortController:w.AbortController,matchMedia:()=>({matches:false,addEventListener(){},removeEventListener(){}}),requestAnimationFrame:callback=>{raf.set(++id,callback);return id;},cancelAnimationFrame:key=>raf.delete(key)});
 assert.equal(chapter7.lessons.length,20);assert.equal(Object.keys(scenes).length,20);let frames=0;
 for(const lesson of chapter7.lessons){const config=scenes[lesson.lab.type];assert.ok(config,lesson.id);const states=[config.initial()],parser=w.document.createElement('div');
  for(let cursor=0;cursor<states.length;cursor++){const current=states[cursor];parser.innerHTML=config.controls(current);if(cursor===0)for(const el of parser.querySelectorAll('[data-control]')){const values=el.tagName==='SELECT'?[...el.options].map(o=>o.value):el.type==='range'?[el.min,el.max]:el.type==='checkbox'?[!el.checked]:[];for(const value of values){const state=structuredClone(current);config.act(state,el.dataset.control,value);states.push(state);}}
   for(const p of [0,.25,.5,.75,1]){const output=config.draw(current,p,p*11);assert.ok(output.startsWith('<svg'),lesson.id);assert.doesNotMatch(output,/NaN|Infinity|undefined/,lesson.id);assert.ok(Object.keys(config.readings(current,p)).length);parser.innerHTML=output;assert.equal(parser.querySelectorAll('svg').length,1);frames++;}
  }
  const host=w.document.createElement('div');w.document.body.append(host);const stop=mountLab(host,lesson);host.querySelector('[data-action=play]').click();host.querySelector('[data-action=step]').click();host.querySelector('[data-action=record]').click();assert.equal(host.querySelectorAll('tbody tr').length,1);host.querySelector('[data-action=reset]').click();stop();host.remove();assert.equal(raf.size,0,lesson.id+' leaks RAF');
 }
 assert.ok(frames>500);
});
test('Geology question IDs, page references and weighted criteria are complete',()=>{const ids=new Set();for(const q of [...chapter7.lessons.flatMap(l=>l.questions),...chapter7.review,...chapter7.exam.questions]){assert.ok(!ids.has(q.id));ids.add(q.id);assert.ok(q.explanation);if(q.kind==='written')assert.equal(q.criteria.reduce((n,c)=>n+c.marks,0),q.marks);else assert.equal(q.options.length,4);}for(const lesson of chapter7.lessons){assert.equal(lesson.questions.length,6);assert.ok(lesson.source.pdf.every(p=>p>=144&&p<=167));}});

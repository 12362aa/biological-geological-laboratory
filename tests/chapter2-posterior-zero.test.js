import test from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {chapter2} from '../src/data/chapter2.js';
import {mountLab} from '../src/labs/chapter2.js';

test('قراءة شدة الأثر الصفرية تطابق غياب الأثر الإضافي في الجهاز',()=>{
 const w=new Window();
 for(const key of ['document','Event','AbortController'])globalThis[key]=w[key];
 globalThis.matchMedia=()=>({matches:false,addEventListener(){},removeEventListener(){}});
 globalThis.requestAnimationFrame=()=>1;globalThis.cancelAnimationFrame=()=>{};
 const host=w.document.createElement('div');w.document.body.append(host);
 const stop=mountLab(host,chapter2.lessons.find(l=>l.id==='2-4'));
 const set=(key,value)=>{const el=host.querySelector(`[data-control="${key}"]`);el.value=String(value);el.dispatchEvent(new w.Event(el.type==='range'?'input':'change',{bubbles:true}));};
 for(const hormone of ['ADH','oxytocin']){
  set('hormone',hormone);set('level',0);
  for(let i=0;i<20;i++)host.querySelector('[data-action="step"]').click();
  assert.match(host.querySelector('.lab-readings').textContent,/شدة الأثر المضاف صفر/);
  assert.equal(host.querySelectorAll('[data-returned-water]').length,0);
  set('level',100);assert.doesNotMatch(host.querySelector('.lab-readings').textContent,/شدة الأثر المضاف صفر/);
 }
 stop();w.happyDOM.abort();
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {rockScenes} from '../src/labs/geology-rocks.js';
function parse(type,state,p=.8){const window=new Window(),host=window.document.createElement('div');host.innerHTML=rockScenes[type].draw(state,p);return {host,close:()=>window.happyDOM.abort()};}
test('geology art: scratch exists only for harder tool and ends at its contact point',()=>{
 for(const [tool,mineral,expected]of[[7,5,true],[5,7,false],[7,7,false]]){
  const {host,close}=parse('hardness-cleavage',{mode:'scratch',tool,mineral},.5),cut=host.querySelector('[data-scratch]');assert.equal(Boolean(cut),expected);
  if(cut){const tip=host.querySelector('[data-tool-tip]').dataset.toolTip;assert.ok(cut.getAttribute('d').endsWith(tip));}close();
 }
});
test('geology art: glass is crystal-free, porphyry has groundmass and phenocrysts, vesicles are distinct',()=>{
 for(const texture of['glass','porphyry','vesicular']){
  const {host,close}=parse('igneous-texture',{texture});
  if(texture==='glass')assert.equal(host.querySelectorAll('[data-crystal-grain],[data-phenocryst]').length,0);
  if(texture==='porphyry'){assert.ok(host.querySelectorAll('[data-crystal-grain]').length>100);assert.equal(host.querySelectorAll('[data-phenocryst]').length,9);}
  if(texture==='vesicular'){assert.ok(host.querySelectorAll('[data-vesicle]').length>30);assert.equal(host.querySelectorAll('[data-crystal-grain]').length,0);}close();
 }
});
test('geology art: phosphate and calcareous biogenic remains differ in their drawn evidence',()=>{
 const a=parse('chemical-biogenic',{mode:'biogenic'}),b=parse('chemical-biogenic',{mode:'phosphate'});
 assert.ok(a.host.querySelectorAll('[data-fossil="shell"]').length>0);assert.equal(a.host.querySelectorAll('[data-fossil="vertebrate"]').length,0);
 assert.ok(b.host.querySelectorAll('[data-fossil="vertebrate"]').length>0);assert.equal(b.host.querySelectorAll('[data-fossil="shell"]').length,0);a.close();b.close();
});
test('geology art: petroleum occupies grain pores beneath seal and gas is above oil',()=>{
 const {host,close}=parse('sedimentary-energy',{mode:'petroleum',shaleHeat:false}),fluids=host.querySelector('[data-reservoir-fluids]');
 assert.equal(fluids.dataset.reservoirFluids,'pores');assert.ok(fluids.getAttribute('clip-path'));
 const gas=fluids.querySelector('[data-fluid="gas"]'),oil=fluids.querySelector('[data-fluid="oil"]');assert.ok(Number(gas.getAttribute('y'))<Number(oil.getAttribute('y')));assert.ok(fluids.querySelectorAll('[data-reservoir-grain]').length>50);close();
});
test('geology art: shale retains kerogen fragments without petroleum migration path',()=>{
 for(const shaleHeat of[false,true]){const {host,close}=parse('sedimentary-energy',{mode:'shale',shaleHeat});assert.ok(host.querySelectorAll('[data-kerogen-fragment]').length>30);assert.equal(host.querySelector('[data-migration]'),null);assert.equal(host.querySelector('[data-migrating-fluid]'),null);close();}
});
test('geology art: regional texture aligns perpendicular to imposed vertical pressure at completion',()=>{
 const {host,close}=parse('metamorphism',{kind:'regional'},1);
 const grains=[...host.querySelectorAll('[data-flattened-mineral]')];assert.ok(grains.length>50);
 for(const el of grains){assert.ok(Number(el.getAttribute('rx'))>Number(el.getAttribute('ry')));assert.match(el.getAttribute('transform'),/^rotate\(0 /);}close();
});
test('geology art: all rock controls retain finite meaningful start, middle and end scenes',()=>{
 for(const [type,config]of Object.entries(rockScenes)){
  const state=config.initial();for(const p of[0,.5,1]){const svg=config.draw(state,p);assert.match(svg,/<svg/);assert.doesNotMatch(svg,/NaN|undefined|Infinity/);}
  const window=new Window(),controls=window.document.createElement('div');controls.innerHTML=config.controls(state);
  for(const select of controls.querySelectorAll('select'))for(const option of select.options){const changed={...state};config.act(changed,select.dataset.control,option.value);const svg=config.draw(changed,.7);assert.doesNotMatch(svg,/NaN|undefined|Infinity/,type);}
  window.happyDOM.abort();
 }
});

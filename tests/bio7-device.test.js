import test from 'node:test';
import {readFileSync} from 'node:fs';
import * as THREE from '../vendor/three/build/three.module.min.js';
import * as science from '../src/science/chapter7.js';
import {mineralContactFrame} from '../src/labs/geology-contact.js';
import {structuralScenes} from '../src/labs/chapter7.js';
import {rockScenes} from '../src/labs/geology-rocks.js';
import {Window} from 'happy-dom';
import assert from 'node:assert/strict';
import {crystalToWorld,faultSections,geologyDeviceFrame} from '../src/labs/bio7-geology-device.js';
import {crystalGeometry,crystalSystems} from '../src/science/chapter7.js';

test('Geology crystal display keeps the c axis vertical and preserves source angles and lengths',()=>{
 assert.deepEqual(crystalToWorld([0,0,1]),[0,1,-0]);
 const dot=(a,b)=>a.reduce((n,v,i)=>n+v*b[i],0);
 for(const system of crystalSystems){const g=crystalGeometry(system.id),world=g.basis.map(a=>crystalToWorld(a.v));
  for(let i=0;i<world.length;i++)for(let j=0;j<world.length;j++)assert.ok(Math.abs(dot(world[i],world[j])-dot(g.basis[i].v,g.basis[j].v))<1e-10);
 }
});
test('Normal and reverse contacts dip into the moving left hanging wall; thrust is shallower',()=>{
 const low=faultSections('normal',.4)[1],high=faultSections('normal',2.8)[1];assert.ok(high>low);
 assert.ok(faultSections('thrust',2.8)[1]-faultSections('thrust',.4)[1]>high-low);
 for(const fault of ['normal','reverse','thrust']){const f=geologyDeviceFrame('faults',{fault,amount:80},1);assert.equal(f.motion.leftY>0,fault==='normal');}
 for(const fault of ['horst','graben'])for(const y of [.38,1.6,2.8]){const [a,b,c,d]=faultSections(fault,y);assert.ok(a<b&&b<c&&c<d);assert.ok(Math.abs(b+c)<1e-10);}
 assert.equal(geologyDeviceFrame('faults',{fault:'strike',amount:85},1).motion.verticalThrow,0);
});
test('Every mineral apparatus preserves inconclusive equality and the selected documented branch',()=>{
 for(const [tool,mineral,expected]of[[7,3,true],[3,7,false],[7,7,false]]){const f=geologyDeviceFrame('hardness-cleavage',{mode:'scratch',tool,mineral},.5);assert.equal(f.scratch.scratches,expected);if(tool===mineral)assert.equal(f.scratch.conclusive,false);}
 for(const mode of ['cleavage','density','magnet'])assert.equal(geologyDeviceFrame('hardness-cleavage',{mode,break:'halite'},1).scratch,null);
 assert.equal(geologyDeviceFrame('bowen-series',{stage:0}).bowen.mineral,'الأوليفين');assert.equal(geologyDeviceFrame('bowen-series',{stage:5}).bowen.mineral,'الكوارتز');
});
test('Geological events keep a crystalline nonconformity base and the two intrusion contacts',()=>{
 for(let stage=0;stage<4;stage++)assert.equal(geologyDeviceFrame('unconformity',{kind:'nonconformity',stage},1).history.base,'crystalline');
 for(const form of ['laccolith','lopolith'])for(const phase of[0,.5,1]){const sec=geologyDeviceFrame('igneous-forms',{form},phase).intrusion;for(let i=0;i<sec.xs.length;i++){assert.ok(sec.bodyTop[i][1]<=sec.bodyBottom[i][1]);assert.ok(Number.isFinite(sec.bodyTop[i][1]));}}
 const cold=geologyDeviceFrame('sedimentary-energy',{mode:'shale',shaleHeat:false}).energy;assert.equal(cold.migration,false);assert.equal(cold.retainedKerogen,true);
});


test('Streak formation follows specimen contact with the plate rather than a floating sample',()=>{
 const before=geologyDeviceFrame('mineral-optics',{sample:'hematite',test:'streak'},0).streak;
 assert.ok(before,'mineral-optics must expose its actual contact state');
 assert.equal(before.contact,false);assert.equal(before.trace,false);
 const approach=geologyDeviceFrame('mineral-optics',{sample:'hematite',test:'streak'},.15).streak;
 assert.equal(approach.contact,false);assert.equal(approach.trace,false);
 const contact=geologyDeviceFrame('mineral-optics',{sample:'hematite',test:'streak'},.5).streak;
 assert.equal(contact.contact,true);assert.equal(contact.trace,true);assert.ok(contact.travel>0);
 const unknown=geologyDeviceFrame('mineral-optics',{sample:'sulfur',test:'streak'},.5).streak;
 assert.equal(unknown.trace,false);assert.equal(unknown.contact,true);
 const light=geologyDeviceFrame('mineral-optics',{sample:'hematite',test:'light'},1).streak;
 assert.equal(light.contact,false);assert.equal(light.trace,false);
});


function mineralDeviceHarness(type){
 const source=readFileSync(new URL('../src/labs/bio7-geology-device.js',import.meta.url),'utf8').replace(/^import .*;\r?\n/gm,'').replace(/export (function|const) /g,'$1 ');
 let scene;const ctx={fillRect(){},fillText(){},beginPath(){},moveTo(){},lineTo(){},stroke(){}};
 const doc={createElement:()=>({width:0,height:0,getContext:()=>ctx})};
 class Renderer{shadowMap={};setPixelRatio(){}setSize(){}getContext(){return{isContextLost:()=>false};}render(value){scene=value;value.updateMatrixWorld(true);}dispose(){}}
 class Canvas extends EventTarget{dataset={};clientWidth=900;clientHeight=520;setAttribute(){}}
 const keys=Object.keys(science),mount=new Function('THREE','document','mineralContactFrame',...keys,source+';return mountGeologyDevice;')({...THREE,WebGLRenderer:Renderer},doc,mineralContactFrame,...keys.map(k=>science[k]));
 const canvas=new Canvas(),device=mount({canvas,invalidate(){}},type);return{device,canvas,scene:()=>scene};
}
test('The actual 3D mineral specimen reaches its plate before a streak grows',()=>{
 const h=mineralDeviceHarness('mineral-optics'),s={sample:'hematite',test:'streak'};
 h.device.render(s,.5,0);let sample,plate;
 h.scene().traverse(o=>{if(o.geometry?.type==='IcosahedronGeometry')sample=o;if(o.geometry?.type==='BoxGeometry'&&o.geometry.parameters.width===2.25)plate=o;});
 assert.ok(sample&&plate);const specimenBox=new THREE.Box3().setFromObject(sample),plateBox=new THREE.Box3().setFromObject(plate);
 assert.ok(Math.abs(specimenBox.min.y-plateBox.max.y)<1e-6,'specimen must touch the plate while streak grows');
 assert.equal(h.canvas.dataset.audioContact,'streak');
 h.device.render(s,0,0);assert.equal(h.canvas.dataset.audioContact,undefined);
 h.device.render(s,1,0);assert.equal(h.canvas.dataset.audioContact,undefined);
 h.device.dispose();
});


test('The actual 3D scratch tool tip touches the specimen and the mark follows its contact path',()=>{
 const h=mineralDeviceHarness('hardness-cleavage'),state={mode:'scratch',tool:7,mineral:5};
 for(const p of[.3,.5,.8]){
  h.device.render(state,p,0);const frame=geologyDeviceFrame('hardness-cleavage',state,p).contact;
  let sample,tool;h.scene().traverse(o=>{if(o.geometry?.type==='IcosahedronGeometry')sample=o;if(o.geometry?.type==='CylinderGeometry'&&Math.abs(o.geometry.parameters.radiusTop-.07)<1e-9)tool=o;});
  assert.ok(sample&&tool);const end=new THREE.Vector3(0,tool.geometry.parameters.height/2,0).applyMatrix4(tool.matrixWorld);
  const ray=new THREE.Raycaster(new THREE.Vector3(end.x,5,end.z),new THREE.Vector3(0,-1,0)),hit=ray.intersectObject(sample)[0];
  assert.ok(hit,'tool tip must lie over the rock');assert.ok(Math.abs(end.y-hit.point.y)<1e-6,`tool tip must lie on the rock surface: ${p}: ${end.toArray()} hit ${hit.point.toArray()}`);
  assert.equal(h.canvas.dataset.audioContact,'scratch');assert.ok(frame.contact);
 }
 h.device.dispose();
});


test('Both SVG mineral tests announce contact only while the matching physical apparatus is touching',()=>{
 const window=new Window(),host=window.document.createElement('div');
 for(const p of[0,.15,.3,.5,.8,.9,1]){
  const expected=p>=.25&&p<.85;
  host.innerHTML=structuralScenes['mineral-optics'].draw({sample:'hematite',test:'streak'},p);
  assert.equal(Boolean(host.querySelector('[data-audio-contact="streak"]')),expected);
  assert.equal(Boolean(host.querySelector('[data-streak-trace]')),p>.25);
  host.innerHTML=rockScenes['hardness-cleavage'].draw({mode:'scratch',tool:7,mineral:5},p);
  assert.equal(Boolean(host.querySelector('[data-audio-contact="scratch"]')),expected);
  assert.equal(Boolean(host.querySelector('[data-scratch]')),p>.25);
 }
 host.innerHTML=structuralScenes['mineral-optics'].draw({sample:'hematite',test:'light'},.5);
 assert.equal(host.querySelector('[data-audio-contact]'),null);window.happyDOM.abort();
});

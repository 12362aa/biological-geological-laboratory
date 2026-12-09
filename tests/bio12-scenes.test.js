import test from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {readFileSync} from 'node:fs';
import * as THREE from '../vendor/three/build/three.module.min.js';
import {enhancedSupportScene} from '../src/labs/bio12-support-scenes.js';
import {enhancedEndocrineScene} from '../src/labs/bio12-endocrine-scenes.js';
import {jointMotion,sarcomereState} from '../src/science/chapter1.js';
import {mechanicsFrame} from '../src/labs/bio12-mechanics-device.js';

const document=new Window().document;
const parsed=code=>{const host=document.createElement('div');host.innerHTML=code;return host;};
const number=(root,key)=>Number(root.querySelector(`[${key}]`)?.getAttribute(key));
const support=(type,state,p=0,time=0)=>parsed(enhancedSupportScene(type,state,p,time));
const endocrine=(type,state,p=0,time=0)=>parsed(enhancedEndocrineScene(type,state,p,time));

test('العينة الهيكلية تحفظ الأعداد المرسومة والاتصالات التشريحية الأساسية',()=>{
 const column=support('axial-anatomy',{view:'column'});
 for(const [i,n]of [7,12,5,5,4].entries())assert.equal(column.querySelectorAll(`[data-vertebral-region="${i}"]`).length,n);
 const thorax=support('axial-anatomy',{view:'thorax'});assert.equal(thorax.querySelectorAll('[data-rib]').length,24);assert.equal(thorax.querySelectorAll('[data-floating="true"]').length,4);
 for(const [limb,count]of [['upper',8],['lower',7]]){
  const scene=support('limb-anatomy',{limb,part:'whole'});assert.equal(scene.querySelectorAll('[data-carpal]').length,count);assert.equal(scene.querySelectorAll('[data-metacarpal]').length,5);assert.equal(scene.querySelectorAll('[data-phalanx]').length,14);assert.equal(scene.querySelectorAll('[data-digit="0"]').length,2);
 }
});

test('البلاستيدة المنتقاة تتبع دورة واحدة داخل جدار ثابت وتتوقف بتوقف الساعة',()=>{
 const state={zoom:100,trail:true};const snapshots=[0,.25,.5,.75,1].map(p=>support('cytoplasmic-stream',state,p));
 const positions=snapshots.map(root=>root.querySelector('[data-plastid="0"]').getAttribute('transform').match(/translate\(([^ ]+) ([^)]+)\)/).slice(1).map(Number));
 assert.ok(positions[0][0]>positions[2][0]);assert.ok(positions[1][1]>positions[3][1]);assert.ok(Math.hypot(positions[0][0]-positions[4][0],positions[0][1]-positions[4][1])<1e-9);
 const fixed=snapshots.map(root=>root.querySelectorAll('path')[0].getAttribute('d'));assert.ok(fixed.every(d=>d===fixed[0]));
 assert.equal(enhancedSupportScene('cytoplasmic-stream',state,.3,2),enhancedSupportScene('cytoplasmic-stream',state,.3,2));
});

test('الشد النباتي والمفصل والأوكسين لا يتجاوزون الشروط السببية',()=>{
 assert.equal(number(support('plant-movement',{mode:'tendril',contact:false},1),'data-coil'),0);
 assert.equal(number(support('plant-movement',{mode:'tendril',contact:true},1),'data-coil'),1);
 assert.equal(number(support('plant-movement',{mode:'root',contact:true},1),'data-shortening'),.3);
 for(const p of[0,.5,1])assert.equal(number(support('joint-workbench',{joint:'fibrous',amount:100,highlight:'ligament'},p),'data-flexion'),0);
 for(const state of[{light:'left',tip:false,passage:true},{light:'right',tip:true,passage:false},{light:'both',tip:true,passage:true}])assert.equal(number(endocrine('auxin-tip',state,1),'data-bend'),0);
 assert.equal(number(endocrine('auxin-tip',{light:'left',tip:true,passage:true},1),'data-bend'),-1);
 assert.equal(number(endocrine('auxin-tip',{light:'right',tip:true,passage:true},1),'data-bend'),1);
});

test('المشهد العصبي لا يطلق ناقلًا دون كالسيوم ولا يسمح بنفاذ الصوديوم قبله',()=>{
 const phase=(state,p)=>support('neuromuscular-junction',state,p).querySelector('[data-stage]');
 const enabled={stimulus:true,calcium:true,enzyme:true};
 assert.equal(phase(enabled,.1).dataset.stage,'impulse');assert.equal(phase(enabled,.3).dataset.sodium,'false');assert.equal(phase(enabled,.5).dataset.sodium,'true');assert.equal(phase(enabled,.9).dataset.stage,'recover');
 assert.equal(phase({...enabled,stimulus:false},.5).dataset.stage,'rest');assert.equal(phase({...enabled,calcium:false},.5).dataset.stage,'blocked');assert.equal(phase({...enabled,calcium:false},.5).dataset.sodium,'false');assert.equal(phase({...enabled,enzyme:false},.9).dataset.stage,'persistent');
});

test('التفاصيل الهرمونية تفصل القناة عن الدم وإنتاج اللبن عن دفعه ومسارات الهضم',()=>{
 for(const[kind,duct,blood]of [['endocrine',false,true],['exocrine',true,false],['mixed',true,true]]){
  const node=endocrine('hormone-transport',{kind,gland:'pancreas'},.5).querySelector('[data-duct]');assert.equal(node.dataset.duct,String(duct));assert.equal(node.dataset.blood,String(blood));
 }
 const empty=endocrine('posterior-pituitary',{hormone:'ADH',level:0},1),active=endocrine('posterior-pituitary',{hormone:'ADH',level:100},1);assert.equal(empty.querySelectorAll('[data-returned-water]').length,0);assert.equal(active.querySelectorAll('[data-returned-water]').length,9);
 const inactive=endocrine('posterior-pituitary',{hormone:'ADH',level:100},0);assert.equal(inactive.querySelectorAll('[data-returned-water]').length,0);
 for(const[hormone,pancreas,bile]of [['gastrin',false,false],['secretin',true,false],['CCK',true,true]]){
  const node=endocrine('digestive-hormones',{hormone},.5).querySelector('[data-pancreatic-flow]');assert.equal(node.dataset.pancreaticFlow,String(pancreas));assert.equal(node.dataset.bileFlow,String(bile));
 }
 const prolactin=endocrine('pituitary-targets',{hormone:'prolactin',age:'adult',level:'normal'},1).textContent;assert.match(prolactin,/إنتاج اللبن/);
 const oxytocin=endocrine('posterior-pituitary',{hormone:'oxytocin',level:100},1).textContent;assert.match(oxytocin,/دفع اللبن/);
});

test('الساركومير المرسوم يقترب طرفاه بثبات طول كل خيط وتبقى شروط البدء ملزمة',()=>{
 const state={level:100,calcium:true,atp:true},rest=support('sliding-filaments',state,0),contracted=support('sliding-filaments',state,1);
 assert.ok(number(contracted,'data-z-distance')<number(rest,'data-z-distance'));
 for(const key of['data-thin-length','data-thick-length'])assert.equal(number(rest,key),number(contracted,key));
 for(const invalid of[{calcium:false},{atp:false}])assert.equal(number(support('sliding-filaments',{...state,...invalid},1),'data-activation'),0);
 assert.deepEqual(mechanicsFrame('sliding-filaments',state,1),sarcomereState(1,true,true));assert.deepEqual(mechanicsFrame('joint-workbench',{joint:'hinge',amount:100},1),jointMotion('hinge',1));
});

function deviceHarness(type){
 const source=readFileSync(new URL('../src/labs/bio12-mechanics-device.js',import.meta.url),'utf8').replace(/^import .*;\r?\n/gm,'').replace(/export function /g,'function ');
 let scene,draws=0,disposals=0,invalidations=0;
 class Renderer{shadowMap={};constructor({context}){this.context=context;}setPixelRatio(){}setSize(){}getContext(){return this.context;}render(value){scene=value;draws++;}dispose(){disposals++;}}
 class Canvas extends EventTarget{dataset={};clientWidth=900;clientHeight=520;lost=false;getContext(){return{isContextLost:()=>this.lost};}}
 const canvas=new Canvas(),document={documentElement:{dataset:{theme:'light'}},createElement(){return{getContext(){return{fillRect(){},fillText(){}};}};}};
 const mount=new Function('THREE','document','unit','jointMotion','sarcomereState',source+';return mountMechanicsDevice;')({...THREE,WebGLRenderer:Renderer},document,value=>Math.min(1,Math.max(0,Number(value)||0)),jointMotion,sarcomereState);
 const device=mount({canvas,invalidate(){invalidations++;}},type);return{device,canvas,scene:()=>scene,counts:()=>({draws,disposals,invalidations})};
}

test('المجسم يحفظ أطوال الخيوط وفروع حركة المفصل ويظل ساكنًا عند تكرار الإطار',()=>{
 const h=deviceHarness('sliding-filaments'),s={level:100,calcium:true,atp:true};assert.equal(h.device.render(s,0,0),true);const f=h.scene().children.filter(o=>o.name==='fixed-thick-filament'),lengths=f.map(o=>o.scale.y);h.device.render(s,1,6);assert.deepEqual(f.map(o=>o.scale.y),lengths);assert.equal(h.canvas.dataset.zDistance,'2.10000');assert.equal(h.canvas.dataset.bandA,'1.60000');
 const before=[];h.scene().traverse(o=>{if(o.isMesh)before.push([...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray()]);});h.device.render(s,1,6);const after=[];h.scene().traverse(o=>{if(o.isMesh)after.push([...o.position.toArray(),...o.quaternion.toArray(),...o.scale.toArray()]);});assert.deepEqual(after,before);h.device.dispose();
 const joint=deviceHarness('joint-workbench');for(const kind of['fibrous','cartilage','hinge','ball']){assert.equal(joint.device.render({joint:kind,amount:100,highlight:'tendon'},1,2),true);assert.equal(Number(joint.canvas.dataset.flexion),jointMotion(kind,1).flexion);}joint.device.dispose();
});

test('فقد السياق أثناء الإيقاف يطلب البديل بلا رسم جديد وينظف المجسم كل موارده مرة واحدة',async()=>{
 for(const type of['joint-workbench','sliding-filaments']){
  const h=deviceHarness(type),s=type==='joint-workbench'?{joint:'hinge',amount:65,highlight:'ligament'}:{level:100,calcium:true,atp:true};h.device.render(s,.6,4);
  const resources=new Set(),disposed=new Map();h.scene().traverse(o=>{if(o.geometry)resources.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[]){resources.add(m);for(const value of Object.values(m))if(value?.isTexture)resources.add(value);}});
  for(const resource of resources){disposed.set(resource,0);resource.addEventListener('dispose',()=>disposed.set(resource,disposed.get(resource)+1));}
  const before=h.counts().draws,event=new Event('webglcontextlost',{cancelable:true});h.canvas.lost=true;h.canvas.dispatchEvent(event);await Promise.resolve();assert.equal(event.defaultPrevented,true);assert.equal(h.counts().invalidations,1);assert.equal(h.counts().draws,before);assert.equal(h.device.render(s,.6,4),false);
  h.device.dispose();h.device.dispose();for(const count of disposed.values())assert.equal(count,1);assert.equal(h.counts().disposals,1);h.canvas.dispatchEvent(new Event('webglcontextlost'));await Promise.resolve();assert.equal(h.counts().invalidations,1);
 }
});

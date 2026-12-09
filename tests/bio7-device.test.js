import test from 'node:test';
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

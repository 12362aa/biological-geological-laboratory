import test from 'node:test';
import assert from 'node:assert/strict';
import {cinemaProbe} from '../src/labs/kit.js';
import {Window} from 'happy-dom';
import {chapter3} from '../src/data/chapter3.js';
import {chapter4} from '../src/data/chapter4.js';

function configFor(chapter){return import(`../src/labs/chapter${chapter}.js`);}

function fragment(markup){const window=new Window();window.document.body.innerHTML=markup;return window.document.body;}

test('nuclear transfer moves one donor nucleus and does not duplicate the recipient during extraction',async()=>{
 const module=await configFor(3),config=module.mountLab(cinemaProbe,chapter3.lessons.find(l=>l.id==='3-18'));
 for(const [stage,expected]of [[0,2],[1,2],[2,1],[3,1]])for(const phase of[0,.5,1]){
  const state={...config.initial(),stage};const dom=fragment(config.draw(state,phase,0));
  const nuclei=dom.querySelectorAll('circle[fill="url(#b34-nuclear)"]');
  assert.equal(nuclei.length,expected,`stage ${stage}, local ${phase}`);
  if(stage===2){assert.equal(nuclei[0].getAttribute('cx'),String(476+(207-476)*phase));assert.equal(nuclei[0].getAttribute('cy'),String(157+(250-157)*phase));}
 }
});

test('antibody approach uses two ligands and completed binding does not restart their approach',async()=>{
 const module=await configFor(4),config=module.mountLab(cinemaProbe,chapter4.lessons.find(l=>l.id==='4-6'));
 for(const shape of ['triangle','circle','square'])for(const stage of [0,1,2,3])for(const phase of[0,.5,1]){
  const state={...config.initial(),stage,shape,antigen:shape};const dom=fragment(config.draw(state,phase,0));
  const ligands=dom.querySelectorAll('[fill="#c37e68"],[fill="#c88b74"]');
  assert.equal(ligands.length,stage>=2?2:0,`${shape}, stage ${stage}, local ${phase}`);
  if(stage===3){const markup=dom.querySelector('[data-antibody-ligand="left"]').innerHTML;if(shape==='circle')assert.match(markup,/cy="112"/);else if(shape==='square')assert.match(markup,/y="100"/);else assert.match(markup,/M197 100L/);}
 }
 const mismatched={...config.initial(),stage:3,shape:'triangle',antigen:'circle'};
 assert.equal(fragment(config.draw(mismatched,1,0)).querySelector('[data-antibody-ligand="left"] circle').getAttribute('cy'),'76');
});

import test from 'node:test';
import assert from 'node:assert/strict';
import {Window} from 'happy-dom';
import {drawMolecularScene,translationFrame,laggingFragments} from '../src/labs/bio56-molecular-svg.js';
import {molecularDevice} from '../src/labs/bio56-molecular-3d.js';

function parse(type,state,phase){const window=new Window(),host=window.document.createElement('div');host.innerHTML=drawMolecularScene(type,state,phase);return {window,host};}
test('bio56: killed S inoculum alone does not invent a living R colony',()=>{
 const {window,host}=parse('dna-evidence',{experiment:'transform',treatment:'killed'},.8);
 assert.match(host.textContent,/لا بكتيريا حية من هذه المعاملة/);assert.doesNotMatch(host.textContent,/R حية|S حية/);window.happyDOM.abort();
});
test('bio56: reverse transcript grows from its right-hand 5prime toward left-hand 3prime',()=>{
 const early=parse('dna-pcr',{mode:'reverse'},.3),later=parse('dna-pcr',{mode:'reverse'},.6);
 const a=early.host.querySelector('[data-reverse-growing-end]'),b=later.host.querySelector('[data-reverse-growing-end]');
 assert.equal(a.dataset.reverseGrowingEnd,'3prime-left');assert.equal(a.dataset.built,'2');assert.equal(b.dataset.built,'4');
 assert.deepEqual([...a.querySelectorAll('[data-molecular-base]')].map(el=>el.dataset.molecularBase),['G','A']);
 assert.deepEqual([...b.querySelectorAll('[data-molecular-base]')].map(el=>el.dataset.molecularBase),['C','G','G','A']);
 early.window.happyDOM.abort();later.window.happyDOM.abort();
});
test('bio56: translation termination releases complete peptide without amino-carrying stop tRNA',()=>{
 const state={message:'AUGUUUCCCUAA',view:'single'},frame=translationFrame(state,.99);
 assert.equal(frame.stop,true);assert.equal(frame.active.codon,'UAA');
 const {window,host}=parse('rna-translation',state,.99);
 assert.equal(host.querySelectorAll('[data-specimen="tRNA"]').length,0);assert.equal(host.querySelector('[data-peptide-anchor]').dataset.peptideLength,'3');
 assert.equal(host.querySelector('[data-peptide-anchor]').dataset.peptideAnchor,'Pro');assert.match(host.textContent,/كودون الوقف لا يضيف/);window.happyDOM.abort();
});
test('bio56: incompatible cohesive ends block recombinant product and cell-entry view',()=>{
 const {window,host}=parse('dna-cloning',{compatible:false,labels:true},.99);
 assert.equal(host.querySelectorAll('[data-specimen="bacterium"]').length,0);assert.match(host.textContent,/لا DNA معاد الاتحاد عند عدم التوافق/);window.happyDOM.abort();
});
test('bio56: hot hybridization has no pairing lines, complete cooled duplex pairs every base',()=>{
 const hot=parse('dna-hybridization',{sample:'complete',type:'RNA',condition:'hot'},.7),cool=parse('dna-hybridization',{sample:'complete',type:'RNA',condition:'cool'},.7);
 assert.equal(hot.host.querySelectorAll('[data-hybrid-match]').length,0);assert.equal(cool.host.querySelectorAll('[data-hybrid-match]').length,10);
 assert.ok([...cool.host.querySelectorAll('[data-molecular-base]')].some(el=>el.dataset.molecularBase==='U'));hot.window.happyDOM.abort();cool.window.happyDOM.abort();
});
test('bio56: no WebGL retains SVG path and non-3D lessons do not construct a device',()=>{
 assert.equal(molecularDevice('dna-repair'),undefined);
 assert.equal(molecularDevice('dna-helix')({canvas:{}}),null);assert.equal(molecularDevice('rna-translation')({canvas:{}}),null);
});
test('bio56: a chromatid is one condensed chromatin body, not a duplicated X chromosome',()=>{
 const {window,host}=parse('dna-packaging',{view:'levels',level:4},.7);
 assert.match(host.textContent,/كروماتيد واحد/);assert.doesNotMatch(host.innerHTML,/NaN|Infinity|undefined/);window.happyDOM.abort();
});
test('bio56: lagging pieces grow from each right-hand 5prime toward its left-hand 3prime',()=>{
 for(let p=0;p<=1;p+=.025)for(const fragment of laggingFragments(p))for(let i=1;i<fragment.indices.length;i++)assert.equal(fragment.indices[i],fragment.indices[i-1]-1);
 assert.deepEqual(laggingFragments(1).flatMap(f=>f.indices).sort((a,b)=>a-b),[0,1,2,3,4,5,6,7]);
});
test('bio56: RNA drawings distinguish ribose from DNA deoxyribose',()=>{
 const {window,host}=parse('dna-pcr',{mode:'reverse'},.5);
 assert.equal(host.querySelectorAll('[data-ribose]').length,6);assert.ok(host.querySelectorAll('[data-deoxyribose]').length>0);window.happyDOM.abort();
});


test('bio56: reverse transcription finishes its first strand before a complete second strand appears',()=>{
 const early=parse('dna-pcr',{mode:'reverse'},.75),late=parse('dna-pcr',{mode:'reverse'},.9);
 assert.equal(early.host.querySelector('[data-reverse-growing-end]').dataset.built,'5');
 assert.equal(early.host.querySelectorAll('[data-molecular-base]').length,11,'six RNA bases plus five first-strand DNA bases; no full second strand yet');
 assert.equal(late.host.querySelector('[data-reverse-growing-end]').dataset.built,'6');
 assert.equal(late.host.querySelectorAll('[data-molecular-base]').length,18,'six RNA plus two complete six-base DNA strands');
 early.window.happyDOM.abort();late.window.happyDOM.abort();
});

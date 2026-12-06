import test from 'node:test';
import assert from 'node:assert/strict';
import {chapter3} from '../src/data/chapter3.js';
import {chapter4} from '../src/data/chapter4.js';

const all=(chapter)=>[...chapter.review,...chapter.exam.questions];
const written=(chapter,id)=>all(chapter).find(question=>question.id===id);

test('Arabic study text separates counts, ploidy markers and Latin abbreviations',()=>{
  const pollen=written(chapter3,'3-r13');
  assert.match(pollen.prompt,/اللقاح 2ن أكملت/);
  assert.match(pollen.answer,/20 جرثومة/);
  assert.match(written(chapter3,'3-r14').answer,/المجموع 8 أنوية/);
  assert.match(written(chapter3,'3-e7').answer,/جرثومي 2ن، والطور الثاني مشيجي ن/);
  assert.match(written(chapter3,'3-e8').answer,/16 جرثومة/);
  assert.match(written(chapter3,'3-e13').answer,/قمة LH قرب 14/);

  assert.match(written(chapter4,'4-r11').answer,/تنشيط B من TH/);
  assert.match(written(chapter4,'4-r19').answer,/TH المنشطة لتنشيط B/);
  assert.match(written(chapter4,'4-e13').answer,/في الحالة أ يمكن/);
  assert.match(written(chapter4,'4-e13').answer,/في الحالة ب تفيد/);
});

import {loadCurriculum} from '../src/data/curriculum.js';
import {readFile,readdir} from 'node:fs/promises';
import {renderStudyFigure} from '../src/study-figures.js';
import {createHash} from 'node:crypto';
const chapters=await loadCurriculum(),errors=[],ids=new Set(),questionIds=new Set();
const text=(value,where)=>{if(typeof value!=='string'||!value.trim())errors.push(`${where}: missing text`);};
function question(q,where){
 if(!q?.id||questionIds.has(q.id))errors.push(`${where}: duplicate/missing question ID ${q?.id}`);questionIds.add(q?.id);
 text(q.prompt,where+'.prompt');text(q.explanation,where+'.explanation');
 if(q.figure)try{renderStudyFigure(q.figure);}catch(error){errors.push(`${where}.${q.id}.figure: ${error.message}`);}
 if(!Number.isFinite(q.marks)||q.marks<=0)errors.push(`${where}: invalid marks`);
 if(q.kind==='choice'){if(!Array.isArray(q.options)||q.options.length!==4||new Set(q.options).size!==4)errors.push(`${where}: four distinct options required`);if(!Number.isInteger(q.answer)||q.answer<0||q.answer>=q.options?.length)errors.push(`${where}: invalid correct index`);}
 else if(q.kind==='written'){text(q.answer,where+'.answer');if(!q.criteria?.length||q.criteria.some(c=>!c.text||!Number.isFinite(c.marks)||c.marks<=0)||q.criteria.reduce((sum,c)=>sum+c.marks,0)!==q.marks)errors.push(`${where}: weighted written criteria mismatch`);}
 else errors.push(`${where}: unknown question kind`);
}
let lessons=0,training=0,review=0,paper=0;const labTypes=[];
if(chapters.length!==7)errors.push('Seven chapters required');
for(const chapter of chapters){
 text(chapter.title,`chapter${chapter.id}`);if(!chapter.lessons.length)errors.push(`chapter${chapter.id}: no lessons`);
 const module=await import(`../src/labs/chapter${chapter.id}.js`);if(typeof module.mountLab!=='function')errors.push(`chapter${chapter.id}: mountLab missing`);
 for(const lesson of chapter.lessons){lessons++;if(ids.has(lesson.id))errors.push(`Duplicate lesson ${lesson.id}`);ids.add(lesson.id);const prefix=lesson.id;
  for(const field of ['title','brief'])text(lesson[field],`${prefix}.${field}`);
  for(const field of ['objectives','introduction','explanation','applications','mistakes','questions','summary'])if(!Array.isArray(lesson[field])||!lesson[field].length)errors.push(`${prefix}: empty ${field}`);
  for(const part of lesson.explanation||[]){text(part.title,prefix+'.explanation.title');text(part.text,prefix+'.explanation.text');}
  for(const relation of lesson.relations||[])for(const field of ['label','expression','meaning'])text(relation[field],prefix+'.relation.'+field);
  for(const application of lesson.applications||[]){text(application.question,prefix+'.application.question');text(application.answer,prefix+'.application.answer');if(!application.steps?.length)errors.push(`${prefix}: solution steps missing`);}
  for(const field of ['type','title','guide','task'])text(lesson.lab?.[field],prefix+'.lab.'+field);labTypes.push(lesson.lab?.type);
  if(!lesson.source?.pdf?.length||lesson.source.pdf.some(p=>!Number.isInteger(p)||p<chapter.pages[0]||p>chapter.pages.at(-1)))errors.push(`${prefix}: source pages outside chapter`);
  if(!lesson.source?.printed?.length)errors.push(`${prefix}: printed pages missing`);
  if((lesson.questions||[]).filter(q=>q.kind==='choice').length<3||(lesson.questions||[]).filter(q=>q.kind==='written').length<3)errors.push(`${prefix}: at least three choice and three written questions required`);
  for(const q of lesson.questions||[])question(q,prefix);training+=lesson.questions?.length||0;
 }
 if(!chapter.review?.length)errors.push(`chapter${chapter.id}: empty review`);for(const q of chapter.review||[])question(q,`review${chapter.id}`);review+=chapter.review?.length||0;
 if(!chapter.exam?.questions?.length||!Number.isFinite(chapter.exam?.duration)||chapter.exam.duration<=0)errors.push(`chapter${chapter.id}: invalid exam`);for(const q of chapter.exam?.questions||[])question(q,`exam${chapter.id}`);paper+=chapter.exam?.questions?.length||0;
}
for(const file of ['index.html','styles.css']){const source=await readFile(new URL('../'+file,import.meta.url),'utf8');if(/https?:\/\/[^\s"']+\.(?:js|css)/i.test(source))errors.push(`${file}: remote code dependency`);}
async function scan(directory){for(const entry of await readdir(new URL('../'+directory+'/',import.meta.url),{withFileTypes:true})){const name=directory+'/'+entry.name;if(entry.isDirectory())await scan(name);else if(/\.(?:js|css|html)$/.test(name)){const source=await readFile(new URL('../'+name,import.meta.url),'utf8');if(/(?:\bTODO\b|\bPLACEHOLDER\b|جارٍ إعداد المحتوى)/.test(source))errors.push(`${name}: unfinished marker`);}}}await scan('src');
const audioManifest=JSON.parse(await readFile(new URL('../src/audio/manifest.json',import.meta.url),'utf8'));
for(const entry of audioManifest.files){const bytes=await readFile(new URL('../src/audio/'+entry.file,import.meta.url));if(bytes.length!==entry.bytes||createHash('sha256').update(bytes).digest('hex')!==entry.sha256)errors.push('Audio checksum mismatch: '+entry.file);if(!entry.source||entry.license!=='CC0-1.0')errors.push('Audio attribution missing: '+entry.file);}
console.log(JSON.stringify({chapters:chapters.length,lessons,training,review,paper,labTypes:new Set(labTypes).size,audioAssets:audioManifest.files.length,errors},null,2));if(errors.length)process.exitCode=1;

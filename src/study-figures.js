import {esc,rich} from './labs/kit.js';
export function renderStudyFigure(figure){
 if(!figure)return'';if(typeof figure.caption!=='string'||!figure.caption.trim())throw new Error('Question figure requires a caption');let content;
 if(figure.kind==='table'){
  if(!Array.isArray(figure.headers)||!figure.headers.length||!Array.isArray(figure.rows)||!figure.rows.length||figure.rows.some(row=>!Array.isArray(row)||row.length!==figure.headers.length))throw new Error('Question table dimensions mismatch');
  content=`<div class="table-scroll" tabindex="0" role="region" aria-label="${esc(figure.caption)}"><table><thead><tr>${figure.headers.map(value=>`<th scope="col">${rich(value)}</th>`).join('')}</tr></thead><tbody>${figure.rows.map(row=>`<tr>${row.map((value,index)=>index===0?`<th scope="row">${rich(value)}</th>`:`<td>${rich(value)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
 }else if(figure.kind==='svg'){
  const value=figure.markup;if(typeof value!=='string'||!/^<svg[\s>]/.test(value.trim())||!/<\/svg>\s*$/.test(value)||/<(?:script|style|foreignObject|iframe|image|use)\b/i.test(value)||/\bon[a-z]+\s*=/i.test(value)||/\b(?:href|src)\s*=/i.test(value)||/@import|javascript:/i.test(value)||!/role=["']img["']/.test(value)||!/aria-label=/.test(value))throw new Error('Question figure must be a self-contained accessible SVG');content=`<p class="figure-pan-hint">يمكن تمرير الرسم أفقيًا عند ضيق الشاشة لقراءة تفاصيله.</p><div class="question-diagram" tabindex="0" role="region" aria-label="${esc(figure.caption)}">${value}</div>`;
 }else throw new Error('Unknown question figure kind');
 return `<figure class="question-figure">${content}<figcaption>${rich(figure.caption)}</figcaption></figure>`;
}

import {svg,label} from './kit.js';
export const colors={ink:'#314f52',bone:'#e8d3aa',cortex:'#a28a67',muscle:'#b96e75',actin:'#b95d79',myosin:'#5b879d',gold:'#d6aa4f',green:'#59834c',blue:'#6ea6b9'};
export const P=(d,fill='none',stroke=colors.ink,w=2,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const E=(x,y,rx,ry,fill,extra='')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
export const C=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
export const L=(x,y,xx,yy,color=colors.ink,w=2,extra='')=>P(`M${x} ${y}L${xx} ${yy}`,'none',color,w,extra);
export const T=label;
export const call=(x,y,xx,yy,text,size=16)=>P(`M${x} ${y}L${xx} ${yy+8}`,'none','#688080',1.3)+C(x,y,2.8,'#6b8077')+T(xx,yy,text,size);
export const arrow=(x,y,xx,yy,color=colors.gold,w=3)=>L(x,y,xx,yy,color,w,'marker-end="url(#bio-arrow)"');
export const defs=`<defs>
 <linearGradient id="b12-plant" x2="1" y2="1"><stop stop-color="#eef2c9"/><stop offset=".42" stop-color="#a7c77f"/><stop offset="1" stop-color="#51764b"/></linearGradient>
 <linearGradient id="b12-flesh" x2=".8" y2="1"><stop stop-color="#f6d1bb"/><stop offset=".32" stop-color="#d89189"/><stop offset=".68" stop-color="#ad6777"/><stop offset="1" stop-color="#794d67"/></linearGradient>
 <linearGradient id="b12-bone" x2=".9" y2=".4"><stop stop-color="#a79778"/><stop offset=".24" stop-color="#f3e3ba"/><stop offset=".57" stop-color="#f8efd4"/><stop offset=".9" stop-color="#c2aa81"/><stop offset="1" stop-color="#8d7b63"/></linearGradient>
 <linearGradient id="b12-axon" x2=".2" y2="1"><stop stop-color="#d4e3c3"/><stop offset=".4" stop-color="#b2cab0"/><stop offset="1" stop-color="#699692"/></linearGradient>
 <radialGradient id="b12-lumen"><stop stop-color="#f7f1cc"/><stop offset=".7" stop-color="#d7df9e"/><stop offset="1" stop-color="#809b61"/></radialGradient>
 <radialGradient id="b12-nucleus" cx=".3" cy=".3"><stop stop-color="#d7acc0"/><stop offset=".65" stop-color="#977b9c"/><stop offset="1" stop-color="#6c647f"/></radialGradient>
 <pattern id="b12-bone-grain" width="24" height="31" patternUnits="userSpaceOnUse"><path d="M1 7q9-7 20 0M5 21q5-5 13-3" fill="none" stroke="#7d6b51" stroke-opacity=".2" stroke-width="1"/><ellipse cx="8" cy="12" rx="1" ry="2" fill="#887558" opacity=".22"/></pattern>
 </defs>`;
export function plate(body,title,subtitle='',data=''){
 return svg(defs+`<g color="#314f52" style="color:#314f52" ${data}>`+P('M28 65Q28 54 42 54H858Q872 54 872 68V463Q872 477 857 477H42Q28 477 28 462Z','#f2f0e6','#d6ddd0',1)+T(450,32,title,22)+body+T(450,505,subtitle,15)+`</g>`,title);
}
export function leafShape(x,y,angle=0,scale=1){let veins='';for(let i=1;i<7;i++)veins+=P(`M${i*12} 0Q${i*12+1}-9 ${i*12+15}-${20-i*2}M${i*12} 0Q${i*12+1} 9 ${i*12+15} ${20-i*2}`,'none','#9bb36f',.9);return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">`+P('M0 0Q36-38 88-6L101 0 88 6Q36 38 0 0Z','url(#b12-plant)','#4b7245',1.6)+veins+P('M0 0Q43-2 94 0','none','#d1d6a0',1.5)+`</g>`;}
export function boneTexture(d){return P(d,'url(#b12-bone)','#927e61',2.5)+P(d,'url(#b12-bone-grain)','none',0);}
export function vessel(d,width=16){return P(d,'none','#a96671',width)+P(d,'none','#dba0a0',width*.56)+P(d,'none','#efc4b9',1.2);}
export function redCell(x,y,angle=0,scale=1){return `<g transform="translate(${x} ${y}) rotate(${angle}) scale(${scale})">`+E(0,0,9,5.5,'#b3606e',`stroke="#8f4c61" stroke-width="1"`)+E(0,0,4,2,'#dfa09f')+`</g>`;}
export function mitochondrion(x,y,scale=1){return `<g transform="translate(${x} ${y}) scale(${scale})">`+E(0,0,26,12,'#cca28a',`stroke="#8f756e" stroke-width="2"`)+P('M-19-1q5-14 9 0t8 0t8 0t8 0','none','#8f666c',2)+`</g>`;}

import {svg,label,esc} from './kit.js';
export {label,esc};
export const geologyNoise=(seed,salt=0)=>{const value=Math.sin(seed*127.1+salt*311.7)*43758.5453;return value-Math.floor(value);};
export const palette=['#b3906b','#d2b992','#a77364','#c6a775','#968d78','#cbb397'];
export const path=(d,fill='none',stroke='#655d52',width=2,extra='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
export const rect=(x,y,w,h,fill,extra='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
export const circle=(x,y,r,fill,extra='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
export const line=(x1,y1,x2,y2,color='#796a55',width=2,extra='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
export const arrow=(x1,y1,x2,y2,color='#a7684c',width=4)=>line(x1,y1,x2,y2,color,width,'marker-end="url(#bio-arrow)"');
export const dots=(n,x,y,w,h,color='#746453',size=3,offset=0)=>Array.from({length:n},(_,i)=>circle(x+((i*71+offset)%997)/997*w,y+((i*137+37)%991)/991*h,size*(.6+(i%4)*.2),color)).join('');
export function strata(x=100,y=170,w=700,h=240,count=6){return Array.from({length:count},(_,i)=>{
 const top=y+i*h/count,height=h/count;let d=`<g data-stratum="${i}">`+rect(x,top,w,height,palette[i%palette.length]);
 for(let j=1;j<4;j++)d+=path(`M${x},${top+j*height/4}q${w*.18},-2 ${w*.34},0t${w*.33},0t${w*.33},0`,'none',i%2?'#ead8b333':'#715e4828',.7);
 for(let k=0;k<Math.ceil(w/25);k++){const xx=x+8+k*24,yy=top+4+(k*17%(Math.max(1,height-8)));d+=i%3===0?path(`M${xx},${yy}l4,-1 3,2 -5,1Z`,'#6f5c4c44','none'):circle(xx,yy,1.1,'#64594644');}
 return d+path(`M${x},${top+height}H${x+w}`,'none','#7b6852',1)+'</g>';
 }).join('');}
export function frame(body,title,subtitle='قطاع تعليمي؛ الأبعاد والحركة رمزية'){
 return svg(`<defs><linearGradient id="geo-sky" x2="0" y2="1"><stop stop-color="#cbd9d8"/><stop offset="1" stop-color="#eef0e4"/></linearGradient><linearGradient id="geo-stone" x2=".8" y2="1"><stop stop-color="#e4d5b7"/><stop offset=".4" stop-color="#bdaa8d"/><stop offset="1" stop-color="#786a5d"/></linearGradient><linearGradient id="geo-magma" x2="1" y2="1"><stop stop-color="#efbe6b"/><stop offset=".5" stop-color="#d36f44"/><stop offset="1" stop-color="#813f42"/></linearGradient><radialGradient id="geo-water"><stop stop-color="#9ac4c3"/><stop offset="1" stop-color="#507f8b"/></radialGradient><radialGradient id="geo-core"><stop stop-color="#f4d485"/><stop offset="1" stop-color="#c97d47"/></radialGradient><filter id="geo-shadow" x="-.3" y="-.3" width="1.6" height="1.6"><feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#302d2a" flood-opacity=".18"/></filter><pattern id="geo-grain" width="29" height="25" patternUnits="userSpaceOnUse"><circle cx="5" cy="7" r="1.2" fill="#635640" opacity=".25"/><path d="M17 16l5 -2" stroke="#fff4d8" opacity=".3"/></pattern></defs><g style="color:#423e38">${rect(18,18,864,484,'#f2efe4','rx="22"')}${label(450,54,title,22)}${label(450,482,subtitle,15)}${body}</g>`,title);
}
export const caption=(text,y=440)=>label(450,y,text,19);
export function rock(x=450,y=260,color='#a9a091',size=1){
 const outline='M-114,36L-101,3L-92,-54L-63,-66L-35,-92L23,-83L60,-69L76,-39L111,-4L101,30L82,72L28,84L-18,92L-57,74Z',clipId=`geo-rock-${String(x+'-'+y+'-'+size).replace(/[^a-z0-9-]/gi,'_')}`;
 let d=`<g transform="translate(${x} ${y}) scale(${size})" data-geology-specimen="rock"><defs><clipPath id="${clipId}">${path(outline)}</clipPath></defs>`+path(outline,color,'#625c52',2);
 d+=`<g clip-path="url(#${clipId})">`;
 for(let i=0;i<82;i++){const xx=-111+i*73%221,yy=-92+i*41%187,r=2+i%5;d+=path(`M${xx-r},${yy}l${r},${-r*.7} ${r*1.1},${r*.4} ${-r*.2},${r} ${-r*1.5},${r*.3}Z`,i%3?'#ffffff24':'#39423830','#746b5a40',.7);}
 for(let i=0;i<7;i++)d+=path(`M${-99+i*32},${15-i*13}l18,-9 11,8 19,-5`,'none','#645b5145',1.2);
 d+='</g>'+path('M-92,-54L-12,-22L60,-69L38,20L82,72M-12,-22L-18,92M-12,-22L38,20L111,-4','none','#ffffff55',2)+path('M-114,36L-12,-22L-92,-54Z','#ffffff15','none');
 return d+'</g>';
}
export function crystal(x,y,size=1,color='#b7c5c3',rotation=0){return `<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${size})">${path('M0 -65L32 -33L29 39L0 63L-30 39L-31 -33Z',color,'#576970',2)}${path('M0 -65V63M-31 -33L0 -14L32 -33M0 -14L29 39M0 -14L-30 39','none','#ffffffb0',2)}</g>`;}

export function sedimentGrain(x,y,r=8,rounded=true,color='#c7b596',extra=''){
 let d=rounded?`M${x-r},${y}C${x-r*1.1},${y-r*.8} ${x+r*.1},${y-r*1.15} ${x+r*.85},${y-r*.4}C${x+r*1.35},${y+r*.6} ${x-r*.1},${y+r*1.1} ${x-r*.8},${y+r*.55}Z`:`M${x-r},${y-r*.35}l${r*.3},${-r*.7} ${r*1.5},${r*.2} ${r*.3},${r*1.3} ${-r*1.1},${r*.55} ${-r*1.1},${-r*.5}Z`;
 return `<g data-grain-shape="${rounded?'rounded':'angular'}" ${extra}>`+path(d,color,'#756e5b',.9)+path(`M${x-r*.4},${y-r*.4}l${r*.65},${-r*.2} ${r*.35},${r*.3}`,'none','#fff4d755',1)+'</g>';
}
export function mineralMosaic(x,y,w,h,{cols=13,rows=7,colors=['#d4c3a8','#bbbcae','#676d62','#dfd8c4'],progress=1,foliated=false}={}){
 const vertices=Array.from({length:rows+1},(_,r)=>Array.from({length:cols+1},(_,i)=>[x+i*w/cols+(i&&i<cols?Math.sin(i*3.1+r*1.4)*w/cols*.26:0),y+r*h/rows+(r&&r<rows?Math.sin(i*1.8+r*4.2)*h/rows*.23:0)]));
 let d=`<g data-mineral-fabric="${foliated?'foliated':'interlocking'}">`;
 for(let r=0;r<rows;r++)for(let i=0;i<cols;i++){
  const corners=[vertices[r][i],vertices[r][i+1],vertices[r+1][i+1],vertices[r+1][i]],cx=corners.reduce((a,b)=>a+b[0],0)/4,cy=corners.reduce((a,b)=>a+b[1],0)/4,scale=.3+.7*progress;
  const pts=corners.map(([xx,yy])=>[cx+(xx-cx)*scale,cy+(yy-cy)*scale]);
  d+=`<polygon data-crystal-grain="true" points="${pts.map(a=>a.join(',')).join(' ')}" fill="${colors[(i*7+r*11)%colors.length]}" stroke="#6a6b5b" stroke-opacity=".5" stroke-width=".7"/>`;
  if((i+r)%3===0)for(let j=1;j<4;j++){const xx=cx-w/cols*.24+j*w/cols*.1;d+=line(xx,cy-h/rows*.3,xx+w/cols*.1,cy+h/rows*.3,'#ffffff45',.75);}
 }
 return d+'</g>';
}
export function fossilShell(x,y,size=1,rotation=0){let d=`<g transform="translate(${x} ${y}) rotate(${rotation}) scale(${size})" data-fossil="shell">`+path('M-29,10Q-28,-18 -12,-27Q0,-35 13,-27Q28,-18 29,10L4,21H-4Z','#e4dbc0','#968c70',1.8);
 for(let i=0;i<9;i++){const a=-Math.PI+(i/8)*Math.PI;d+=path(`M0,18Q${Math.cos(a)*16},${Math.sin(a)*18} ${Math.cos(a)*28},${-4+Math.sin(a)*25}`,'none','#b0a286',1);}
 return d+path('M-24,8Q0,17 24,8M-22,-1Q0,8 22,-1','none','#f9f2dc',1)+'</g>';
}
export function fishRemains(x,y,size=1){let d=`<g transform="translate(${x} ${y}) scale(${size})" data-fossil="vertebrate">`+path('M-50,0Q-5,-8 40,0L62,-20L58,20L40,0M-50,0L-68,-14L-74,7L-55,15Z','#d5cbb1','#8d8066',2);
 for(let i=0;i<9;i++){const xx=-40+i*9;d+=path(`M${xx},0l-6,-17M${xx},0l-6,17`,'none','#c2b797',2);}
 return d+circle(-62,-1,2,'#82755d')+'</g>';
}
export function fern(x,y,size=1,color='#667c58',flatten=1){let d=`<g transform="translate(${x} ${y}) scale(${size} ${size*flatten})" data-fossil="plant">`+path('M0,50Q-8,-10 0,-62','none',color,2.6);
 for(let i=0;i<9;i++){const yy=-47+i*10,w=9+Math.sin((i+1)/10*Math.PI)*16;d+=path(`M-2,${yy+10}Q${-w},${yy-10} ${-w-6},${yy-3}Q${-w+5},${yy+11} -2,${yy+10}M-1,${yy+9}Q${w},${yy-9} ${w+5},${yy-2}Q${w-5},${yy+10} -1,${yy+9}`,color,'#4c644a',.7);}
 return d+'</g>';
}

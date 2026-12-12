import {mineralContactFrame} from './geology-contact.js';
import * as THREE from '../../vendor/three/build/three.module.min.js';
import {foldY,faultMotion,crystalGeometry,mineralSamples,igneousGroup,bowenAt,unconformityState,intrusionSection,energyState,scratchResult,geologyBranches} from '../science/chapter7.js';

const colors=['#b98a62','#dfc69d','#8e7561','#cba985','#947b6d','#d8c7a6'];
const clamp=x=>Math.max(0,Math.min(1,Number(x)||0));
const hash=n=>{const v=Math.sin(n*127.1+311.7)*43758.5453;return v-Math.floor(v);};
export const crystalToWorld=([x,y,z])=>[x,z,-y];
// Left is the hanging wall: the normal/reverse contact dips left.  A thrust
// uses a shallower contact. Horst/graben have opposing inward/outward dips.
export function faultSections(type,y){
 if(type==='horst'||type==='graben'){const sign=type==='horst'?1:-1;return[-3,-1+sign*(y-1.6)*.24,1-sign*(y-1.6)*.24,3];}
 return[-3,type==='strike'?0:(y-1.6)*(type==='thrust'?2.2:.47),3];
}

// Every dimension below is a display dimension. The source models remain the
// authority for displacement, crystal bases and the identities of materials.
export function geologyDeviceFrame(type,state={},phase=0){
 const p=clamp(phase);
 if(type==='folds')return{type,p,amplitude:Number(state.amount)*(.35+.65*p),fold:state.fold};
 if(type==='faults'||type==='joints'&&state.compareFault)return{type,p,motion:faultMotion(type==='joints'?'normal':state.fault,(type==='joints'?65:Number(state.amount))*p)};
 if(type==='crystal-systems')return{type,p,geometry:crystalGeometry(state.system),angle:(Number(state.angle)+(state.spin?p*80:0))*Math.PI/180};
 if(type==='unconformity')return{type,p,history:unconformityState(state.kind,Number(state.stage))};
 if(type==='igneous-forms'&&['laccolith','lopolith'].includes(state.form))return{type,p,intrusion:intrusionSection(state.form,p)};
 if(type==='sedimentary-energy')return{type,p,energy:energyState(state.mode,state.shaleHeat)};
 if(type==='mineral-optics')return{type,p,streak:mineralContactFrame(state.test,p,{marked:Boolean(mineralSamples[state.sample]?.streak)})};
 if(type==='hardness-cleavage')return{type,p,scratch:state.mode==='scratch'?scratchResult(state.tool,state.mineral):null,contact:mineralContactFrame(state.mode,p,{marked:state.mode==='scratch'&&scratchResult(state.tool,state.mineral).scratches}),mode:state.mode,fracture:state.break};
 if(type==='bowen-series')return{type,p,bowen:bowenAt(Number(state.stage))};
 return{type,p};
}

export function mountGeologyDevice({canvas,invalidate},type){
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false});}catch{return null;}
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e6e8dd');
 const camera=new THREE.OrthographicCamera(-5,5,4,-4,.1,80);camera.position.set(8,6.7,11);camera.lookAt(0,1.6,0);
 renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,1.8));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.18;
 scene.add(new THREE.HemisphereLight('#fff6e7','#858a77',2.5));
 const sun=new THREE.DirectionalLight('#fff7e5',3.2);sun.position.set(-4,9,6);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);sun.shadow.camera.left=-7;sun.shadow.camera.right=7;sun.shadow.camera.top=7;sun.shadow.camera.bottom=-7;sun.shadow.normalBias=.035;scene.add(sun);
 const fill=new THREE.DirectionalLight('#b8d8df',1.1);fill.position.set(5,3,-7);scene.add(fill);
 const room=new THREE.Group(),model=new THREE.Group();scene.add(room,model);
 const materials=new Set(),textures=new Set();let modelGeometries=new Set(),modelMaterials=new Set(),key='',updater=()=>{},alive=true,lost=false;
 const material=(color,extra={})=>{const m=new THREE.MeshStandardMaterial({color,roughness:.88,metalness:0,...extra});materials.add(m);return m;};
 const mats=colors.map((c,i)=>material(c,{map:stoneTexture(i)}));
 const stone=material('#aeb3a1',{map:stoneTexture(7)}),dark=material('#41453d',{map:stoneTexture(9)}),water=material('#70aeb4',{transparent:true,opacity:.61,roughness:.12}),magma=material('#ce6d39',{emissive:'#9e381d',emissiveIntensity:.25,roughness:.55}),metal=material('#636e65',{metalness:.5,roughness:.35});
 function stoneTexture(seed){
  const c=document.createElement('canvas');c.width=c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#c6b49a';ctx.fillRect(0,0,128,128);
  for(let i=0;i<1800;i++){const x=hash(i+seed*71)*128,y=hash(i*3+seed*19)*128,g=Math.floor(95+hash(i*7+seed)*130);ctx.fillStyle=`rgba(${g},${g},${g},${.07+hash(i+9)*.25})`;ctx.fillRect(x,y,.5+hash(i+7)*3,.5+hash(i+11)*2);}
  for(let i=0;i<16;i++){ctx.strokeStyle=i%2?'#ffffff20':'#3d342716';ctx.lineWidth=.4;ctx.beginPath();ctx.moveTo(0,i*9);for(let x=0;x<=128;x+=8)ctx.lineTo(x,i*9+Math.sin(x*.08+i)*3);ctx.stroke();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2,1);textures.add(t);return t;
 }
 function mesh(geometry,mat,parent=model){modelGeometries.add(geometry);const m=new THREE.Mesh(geometry,mat);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
 function box(w,h,d,mat,x=0,y=0,z=0,parent=model){const m=mesh(new THREE.BoxGeometry(w,h,d),mat,parent);m.position.set(x,y,z);return m;}
 function ball(r,mat,x,y,z,parent=model,detail=20){const m=mesh(new THREE.SphereGeometry(r,detail,12),mat,parent);m.position.set(x,y,z);return m;}
 function rod(a,b,r,mat,parent=model){const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),dir=bv.clone().sub(av),m=mesh(new THREE.CylinderGeometry(r,r,dir.length(),10),mat,parent);m.position.copy(av.add(bv).multiplyScalar(.5));m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());return m;}
 function arrow(a,b,color='#a7523b'){const dir=new THREE.Vector3(...b).sub(new THREE.Vector3(...a));if(dir.length()<.001)return;const m=new THREE.ArrowHelper(dir.clone().normalize(),new THREE.Vector3(...a),dir.length(),color,.2,.12);model.add(m);m.traverse(o=>{if(o.geometry)modelGeometries.add(o.geometry);if(o.material)modelMaterials.add(o.material);});return m;}
 function tag(text,x,y,z,width=2.2){
  const c=document.createElement('canvas');c.width=768;c.height=120;const ctx=c.getContext('2d');ctx.fillStyle='#f4f0e8';ctx.fillRect(0,0,768,120);ctx.fillStyle='#354840';ctx.font='bold 43px AtlasArabic,Arial';ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(text,384,64,730);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;textures.add(t);const mat=new THREE.SpriteMaterial({map:t,depthTest:false,transparent:true});modelMaterials.add(mat);const sp=new THREE.Sprite(mat);sp.position.set(x,y,z);sp.scale.set(width,width*120/768,1);model.add(sp);return sp;
 }
 // Sweep a strip through depth: the front and top are the same layer, so a
 // changing fold cannot slide its painted texture away from its contact.
 function layer(x0,x1,y,thickness,mat,deform=()=>0,depth=2.4){
  const vertices=[],indices=[],n=44;
  for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n,dy=deform(x);for(const [yy,z]of [[y+dy,-depth/2],[y+thickness+dy,-depth/2],[y+thickness+dy,depth/2],[y+dy,depth/2]])vertices.push(x,yy,z);}
  for(let i=0;i<n;i++)for(let edge=0;edge<4;edge++){const a=i*4+edge,b=i*4+(edge+1)%4,c=b+4,d=a+4;indices.push(a,b,d,b,c,d);}
  indices.push(0,3,1,1,3,2);const q=n*4;indices.push(q,q+1,q+3,q+1,q+2,q+3);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));g.setIndex(indices);g.computeVertexNormals();
  const uv=[];for(let i=0;i<=n;i++)uv.push(i/n,0,i/n,1,i/n,0,i/n,1);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));
  return mesh(g,mat);
 }
 const base=box(7.1,.17,4.15,material('#d0d0bd'),0,.05,0,room);base.receiveShadow=true;
 // Base geometries belong to the room and survive specimen changes.
 const roomGeometries=new Set(modelGeometries);modelGeometries=new Set();
 const labelMaterial=material('#e6dfc9',{roughness:.65});
 box(2.4,.035,.65,labelMaterial,0,.16,1.56,room);roomGeometries.add([...modelGeometries][0]);modelGeometries.clear();
 const sharedMaterials=new Set(materials),sharedTextures=new Set(textures);
 function clear(){for(const g of modelGeometries)g.dispose();for(const m of modelMaterials)m.dispose();for(const m of materials)if(!sharedMaterials.has(m)){m.dispose();materials.delete(m);}for(const t of textures)if(!sharedTextures.has(t)){t.dispose();textures.delete(t);}modelGeometries=new Set();modelMaterials=new Set();model.clear();}
 function rockySample(style='coarse',color='#b7aaa0',x=0,y=1.45,z=0,scale=1){
  const specimenGroup=new THREE.Group();model.add(specimenGroup);
  const geometry=new THREE.IcosahedronGeometry(1.3,style==='glass'?1:3),position=geometry.attributes.position;
  for(let i=0;i<position.count;i++){const v=new THREE.Vector3().fromBufferAttribute(position,i),f=1+.075*Math.sin(v.x*8+v.y*11+v.z*6)+.035*Math.cos(v.z*13);v.multiplyScalar(f);v.y*=.68;position.setXYZ(i,v.x,v.y,v.z);}geometry.computeVertexNormals();
  const mat=style==='glass'?material(color,{roughness:.08,metalness:.15}):material(color,{map:stoneTexture(13),roughness:.92});const sample=mesh(geometry,mat,specimenGroup);sample.position.set(x,y,z);sample.scale.setScalar(scale);
  const size=style==='fine'?.025:style==='porphyry'?.026:.15;
  const grains=[];if(style!=='glass'&&style!=='vesicular')for(let i=0;i<(style==='fine'||style==='porphyry'?190:85);i++){
   const a=hash(i*3+3)*Math.PI*2,b=Math.acos(2*hash(i*7+9)-1),r=1.305;const grain=mesh(new THREE.DodecahedronGeometry(size*(.5+hash(i+11)),0),mats[i%5],specimenGroup);grain.position.set(x+Math.cos(a)*Math.sin(b)*r*scale,y+Math.cos(b)*r*.68*scale,z+Math.sin(a)*Math.sin(b)*r*scale);grain.rotation.set(i*.7,i*.3,i*.13);grain.scale.setScalar(scale);grains.push(grain);
  }
  if(style==='porphyry')for(let i=0;i<12;i++){const a=hash(i+77)*Math.PI*2,b=Math.acos(2*hash(i+91)-1),grain=mesh(new THREE.OctahedronGeometry(.17*(.7+hash(i)),0),mats[(i+1)%5],specimenGroup);grain.position.set(x+Math.cos(a)*Math.sin(b)*1.31*scale,y+Math.cos(b)*1.31*.68*scale,z+Math.sin(a)*Math.sin(b)*1.31*scale);grain.scale.setScalar(scale);grain.rotation.set(i,.8*i,.3*i);}
  if(style==='vesicular')for(let i=0;i<40;i++){const a=hash(i+5)*Math.PI*2,b=Math.acos(2*hash(i*5+9)-1),normal=new THREE.Vector3(Math.cos(a)*Math.sin(b),Math.cos(b)/.68,Math.sin(a)*Math.sin(b)).normalize();const pore=mesh(new THREE.CircleGeometry((.08+hash(i)*.07)*scale,16),dark,specimenGroup);pore.position.set(x+Math.cos(a)*Math.sin(b)*1.31*scale,y+Math.cos(b)*1.31*.68*scale,z+Math.sin(a)*Math.sin(b)*1.31*scale);pore.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1),normal);}
  return{sample,grains,group:specimenGroup};
 }
 function layers(deform=()=>0,x0=-3,x1=3,count=6){return Array.from({length:count},(_,i)=>layer(x0,x1,.3+i*.42,.415,mats[i%6],deform));}
 function modelFor(s){
  let update=()=>{};
  if(type==='earth-interior'){
   model.position.y=1.95;const radii=[1.7,1.64,1.06,.53],cs=['#71845d','#b58250','#d69a47','#efce82'],ids=['crust','mantle','outer','inner'];
   // The retained back hemisphere closes on a single plane; concentric
   // sections on that plane expose all four regions without covering a shell.
   radii.forEach((r,i)=>mesh(new THREE.SphereGeometry(r,48,30,Math.PI,Math.PI),material(cs[i],{roughness:i===2?.5:.8,side:THREE.DoubleSide})));
   for(let i=0;i<4;i++){const g=i===3?new THREE.CircleGeometry(radii[i],64):new THREE.RingGeometry(radii[i+1],radii[i],64);const section=mesh(g,material(cs[i],{side:THREE.DoubleSide}));section.position.z=.005+i*.003;}
   const selected=ids.indexOf(s.layer),r=(radii[selected]+(radii[selected+1]||0))/2;
   const ring=mesh(new THREE.RingGeometry(Math.max(.05,r-.014),r+.014,64),material('#fff4ca',{side:THREE.DoubleSide}));ring.position.z=.025;
   const particles=[];for(let i=0;i<9;i++)particles.push(ball(.026,material('#ffebbc'),0,0,.035,model,8));
   update=p=>particles.forEach((m,i)=>{const a=i/9*Math.PI*2+p*Math.PI*2;m.visible=['mantle','outer'].includes(s.layer);m.position.set(Math.cos(a)*r,Math.sin(a)*r,.04);});
   tag({crust:s.crust==='ocean'?'قشرة محيطية':'قشرة قارية',mantle:'الوشاح',outer:'لب خارجي منصهر',inner:'لب داخلي صلب'}[s.layer],0,2.05,.7,3.1);model.rotation.y=.58;
  }else if(type==='folds'){
   const strata=layers();const originals=strata.map(m=>new Float32Array(m.geometry.attributes.position.array));
   arrow([-3.6,1.9,0],[-2.9,1.9,0]);arrow([3.6,1.9,0],[2.9,1.9,0]);
   if(s.elements){rod([0,.2,-1.4],[0,3.4,-1.4],.018,metal);tag('مستوى محوري',0,3.6,0,2);}
   update=p=>{const f=geologyDeviceFrame(type,s,p);strata.forEach((m,j)=>{const pos=m.geometry.attributes.position;for(let i=0;i<pos.count;i++){const x=originals[j][i*3];pos.setY(i,originals[j][i*3+1]-foldY(450+x*110,f.amplitude,s.fold)/90);}pos.needsUpdate=true;m.geometry.computeVertexNormals();});};
  }else if(type==='faults'||type==='joints'&&s.compareFault){
   const fault=type==='joints'?'normal':s.fault,three=['horst','graben'].includes(fault),groups=[];
   for(let region=0;region<(three?3:2);region++){const g=new THREE.Group();model.add(g);groups.push(g);for(let i=0;i<6;i++){const y=.38+i*.4,h=.395,low=faultSections(fault,y),high=faultSections(fault,y+h),shape=new THREE.Shape();shape.moveTo(low[region]+.012,y);shape.lineTo(low[region+1]-.012,y);shape.lineTo(high[region+1]-.012,y+h);shape.lineTo(high[region]+.012,y+h);shape.closePath();const m=mesh(new THREE.ExtrudeGeometry(shape,{depth:2.4,bevelEnabled:false}),mats[i],g);m.position.z=-1.2;}}
   tag(three?'حركة الكتلة الوسطى':fault==='strike'?'حركة أفقية موازية للفالق':'الحائط العلوي',three?0:-2,3.4,0,2);if(!three&&fault!=='strike')tag('الحائط السفلي',2,3.4,0,2);
   const middleOriginals=three?groups[1].children.map(o=>new Float32Array(o.geometry.attributes.position.array)):[];
   update=p=>{const m=geologyDeviceFrame(type,s,p).motion;if(three){groups[1].position.y=-m.middleY/90;const k=(fault==='horst'?1:-1)*.24,dy=groups[1].position.y;groups[1].children.forEach((o,j)=>{const pos=o.geometry.attributes.position,a=middleOriginals[j];for(let i=0;i<pos.count;i++)pos.setX(i,a[i*3]-Math.sign(a[i*3])*k*dy);pos.needsUpdate=true;o.geometry.computeVertexNormals();});}else{const dy=-m.leftY/90;groups[0].position.y=dy;groups[1].position.y=-m.rightY/90;if(fault==='strike'){groups[0].position.z=m.leftX/100;groups[1].position.z=m.rightX/100;}else groups[0].position.x=dy*(fault==='thrust'?2.2:.47);}};
  }else if(type==='joints'){
   layers();const cracks=[];for(let i=0;i<Number(s.count);i++){const x=-2.5+i*.95;for(let j=0;j<6;j++)rod([x,.35+j*.4,1.207],[x+Math.sin(j*1.7)*.05,.75+j*.4,1.207],.014,dark);rod([x,2.82,-1.2],[x+.03,2.82,1.2],.015,dark);if(s.water)for(let j=0;j<3;j++)cracks.push({mesh:ball(.035,water,x,2.8,1.24),offset:hash(i*3+j)});}
   update=p=>cracks.forEach(o=>o.mesh.position.y=2.8-((p+o.offset)%1)*2.4);
  }else if(type==='unconformity'){
   const f=geologyDeviceFrame(type,s,1).history;
   if(f.base==='crystalline'){box(6,1.8,2.4,stone,0,1.2);for(let i=0;i<45;i++){const x=-2.8+hash(i)*5.6,y=.4+hash(i+13)*1.6;const grain=mesh(new THREE.OctahedronGeometry(.06+hash(i+22)*.1),mats[i%6]);grain.position.set(x,y,1.22);grain.rotation.z=i;}}
   else for(let i=0;i<7;i++){const y=.25+i*.34,m=layer(-3,3,y,.335,mats[i%6],x=>f.tilted?x*.3:0);if(f.eroded){const pos=m.geometry.attributes.position;for(let j=0;j<pos.count;j++)pos.setY(j,Math.max(.28,Math.min(2.12,pos.getY(j))));pos.needsUpdate=true;m.geometry.computeVertexNormals();}}
   if(f.eroded)box(6,.045,2.45,dark,0,2.15);
   if(f.cap)for(let i=0;i<3;i++)layer(-3,3,2.18+i*.27,.265,mats[(i+3)%6]);
   tag(['صخور أقدم','كشف أو تشوه','سطح تعرية: سجل غائب','ترسيب أحدث فوق الفجوة'][f.stage],0,3.55,0,4);
  }else if(type==='crystal-systems'){
   const g=crystalGeometry(s.system),vertices=g.vertices.map(v=>crystalToWorld(v).map(n=>n*1.25)),crystal=new THREE.Group();model.add(crystal);crystal.position.y=1.8;
   // Use the exact source basis; the displayed solid is a convex envelope,
   // while the common pedagogical wire edges remain available in the diagram.
   for(const[a,b]of g.edges)rod(vertices[a],vertices[b],.025,metal,crystal);
   vertices.forEach(v=>ball(.065,material('#dce9da',{metalness:.1,roughness:.18}),...v,crystal,12));
   const faces=[];for(let a=0;a<vertices.length;a++)for(let b=a+1;b<vertices.length;b++)for(let c=b+1;c<vertices.length;c++){
    const A=new THREE.Vector3(...vertices[a]),B=new THREE.Vector3(...vertices[b]),C=new THREE.Vector3(...vertices[c]),normal=B.clone().sub(A).cross(C.clone().sub(A));if(normal.length()<.0001)continue;let plus=false,minus=false;for(const v of vertices){const d=new THREE.Vector3(...v).sub(A).dot(normal);if(d>.0001)plus=true;if(d<-.0001)minus=true;}if(plus&&minus)continue;faces.push(...vertices[a],...vertices[b],...vertices[c]);
   }
   const surface=new THREE.BufferGeometry();surface.setAttribute('position',new THREE.Float32BufferAttribute(faces,3));surface.computeVertexNormals();mesh(surface,material('#92b6af',{transparent:true,opacity:.25,roughness:.12,metalness:.1,side:THREE.DoubleSide,depthWrite:false}),crystal);
   if(s.axes)g.basis.forEach((axis,i)=>rod(crystalToWorld(axis.v).map(v=>-v*.85),crystalToWorld(axis.v).map(v=>v*1.7),.012,material(['#a24f41','#528b8a','#c39140','#9c6991'][i]),crystal));
   tag(g.system.name,0,3.75,0,2.5);
   update=p=>crystal.rotation.y=geologyDeviceFrame(type,s,p).angle;
  }else if(type==='mineral-lattice'){
   const ions=new THREE.Group();model.add(ions);ions.position.y=1.9;
   for(let x=0;x<4;x++)for(let y=0;y<4;y++)for(let z=0;z<4;z++){const n=x*16+y*4+z,off=s.order==='crystal'?0:.55;const px=(x-1.5)*.71+(hash(n)*2-1)*off,py=(y-1.5)*.71+(hash(n+9)*2-1)*off,pz=(z-1.5)*.71+(hash(n+17)*2-1)*off;ball((x+y+z)%2?.19:.13,material((x+y+z)%2?'#77aca4':'#bb8db3',{roughness:.35}),px,py,pz,ions,16);if(s.order==='crystal'&&x<3)rod([px,py,pz],[px+.71,py,pz],.012,metal,ions);}
   update=p=>ions.rotation.y=.35+p*.3;
  }else if(type==='primary-structures'){
   box(6,.5,2.8,mats[1],0,.6);
   if(s.form==='ripple'){const strips=[];for(let i=0;i<11;i++){const row=[];for(let x=-3;x<=3;x+=.2)row.push([x,.91+.09*Math.sin(x*1.3+i*.7),-1.25+i*.25]);for(let j=0;j<row.length-1;j++)rod(row[j],row[j+1],.06,mats[0]);}const flow=arrow([-2,1.5,0],[-.6,1.5,0],'#3d7f88');update=p=>{if(flow)flow.position.x=p*2;};}
   else if(s.form==='mud'){for(let i=0;i<36;i++){const x=-2.8+hash(i)*5.6,z=-1.3+hash(i+5)*2.6;for(let j=0;j<3;j++){const a=j*Math.PI*2/3;rod([x,.86,z],[x+Math.cos(a)*.35,.86,z+Math.sin(a)*.3],.012+hash(i+1)*.012,dark);}}}
   else if(s.form==='cross'){for(let j=0;j<3;j++)for(let i=0;i<12;i++)rod([-2.9+i*.48,.5+j*.22,1.406],[-2.3+i*.48,.72+j*.22,1.406],.016,dark);}
   else{for(let i=0;i<150;i++){const y=.35+hash(i+4)*.7,r=.025+(s.reverse?(y-.35)/.7:1-(y-.35)/.7)*.07;ball(r,mats[i%6],-2.9+hash(i)*5.8,y,1.43);}}
  }else if(type==='mineral-optics'){
   const sample=mineralSamples[s.sample],c=sample.color;const specimen=rockySample(['quartz','amethyst'].includes(s.sample)?'glass':'coarse',c,-.95,1.5,0,.9);
   const plate=box(2.25,.09,1.3,material('#eeeae0',{roughness:1}),1.5,.45,.35);const streak=material(sample.streak||sample.color||'#a45b42');
   const stroke=box(.03,.012,.16,streak,.7,.503,.35);
   specimen.group.updateMatrixWorld(true);const sampleBounds=new THREE.Box3().setFromObject(specimen.sample),plateTop=.495,contactY=plateTop-sampleBounds.min.y;
   update=p=>{const f=geologyDeviceFrame(type,s,p).streak;
    stroke.visible=s.test==='streak'&&f.trace;stroke.scale.x=Math.max(.01,f.travel*48);stroke.position.x=.7+f.travel*.7;
    if(s.test==='streak')specimen.group.position.set((.7+1.4*f.travel+.95)*f.approach,contactY*f.approach+f.lift*.75,.35*f.approach);
    else specimen.group.position.set(0,Math.sin(p*Math.PI)*.15,0);
   };
  }else if(type==='igneous-texture'||type==='igneous-composition'||type==='bowen-series'){
   const style=type==='igneous-texture'?s.texture:'coarse',group=type==='igneous-composition'?igneousGroup(Number(s.silica)):null;
   if(type==='bowen-series'){
    const b=bowenAt(Number(s.stage)),c=['#778c54','#5f7062','#516e65','#6f6451','#c8b69b','#d9e4dc'][b.stage];box(5.5,.3,2.4,magma,0,.48);const crystals=[];
    for(let i=0;i<18;i++){const g=b.stage===3?new THREE.BoxGeometry(.4,.045,.28):b.stage===5?new THREE.CylinderGeometry(.02,.18,.66,6):new THREE.OctahedronGeometry(.23,0),m=mesh(g,material(c,{roughness:.35,metalness:.08}));m.position.set(-2.4+hash(i)*4.8,.9+hash(i+2)*.7,-.9+hash(i+3)*1.8);m.rotation.set(i,i*.7,.3*i);crystals.push(m);}
    update=p=>crystals.forEach(m=>m.scale.setScalar(.12+.88*p));tag(b.mineral,0,2.8,0,4);tag('ترتيب تبلور؛ ليس زمنًا أو حرارة مقيسة',0,.35,1.7,4.6);
   }else{const specimen=rockySample(style,group?.color||'#aaa390',0,1.48,0,1.2);tag(group?.name||{coarse:'بلورات كبيرة',porphyry:'بلورات كبيرة وسط أرضية دقيقة',fine:'بلورات دقيقة',glass:'نسيج زجاجي',vesicular:'فجوات غازية'}[style],0,3.25,0,4);update=p=>{model.rotation.y=(p-.5)*.4;if(style==='coarse'||style==='fine')specimen.grains.forEach(m=>m.scale.setScalar(1.2*(.45+.55*p)));};}
  }else if(type==='clastic-sediments'){
   box(6,.13,2.8,mats[2],0,.3);box(6,1.9,2.8,material('#70aeb4',{transparent:true,opacity:.13,depthWrite:false}),0,1.4);const grains=[],r=Math.max(.025,Math.min(.28,Math.log10(Number(s.grain)+1)*.055));for(let i=0;i<110;i++){const geometry=s.rounded?new THREE.SphereGeometry(r*(.6+hash(i)),12,8):new THREE.DodecahedronGeometry(r*(.6+hash(i)),0);const grain=mesh(geometry,mats[i%6]);grain.position.set(-2.8+hash(i)*5.6,1,-1.22+hash(i+3)*2.44);grain.rotation.set(i,.2*i,i*.4);grains.push(grain);}update=p=>grains.forEach((m,i)=>{m.position.y=Math.max(.45+r+hash(i+2)*.3,2.7+hash(i+2)*.8-p*2.8);});tag('حبيبات مكبرة؛ هبوط رمزي',0,3.45,0,3.5);
  }else if(type==='hardness-cleavage'){
   if(s.mode==='cleavage'){
    if(s.break==='mica'){const pieces=[];for(let i=0;i<7;i++)pieces.push(box(2.8,.065,1.8,material('#a29977',{metalness:.18,roughness:.4}),0,.65+i*.075,0));update=p=>pieces.forEach((m,i)=>{m.position.y=.65+i*(.075+p*.1);m.rotation.z=i*p*.012;});tag('ميكا: صفائح موازية',0,2.8,0,3.2);}
    else if(s.break==='halite'){const cubes=[];for(let x=0;x<3;x++)for(let y=0;y<2;y++)for(let z=0;z<2;z++)cubes.push({m:box(.65,.65,.65,material('#cbd5bc',{roughness:.28,metalness:.08}),0,0,0),x,y,z});update=p=>cubes.forEach(o=>o.m.position.set((o.x-1)*(.66+p*.4),.7+o.y*(.66+p*.3),(o.z-.5)*(.66+p*.4)));tag('هاليت: أسطح مكعبة',0,3,0,3);}
    else{const a=rockySample('glass','#b7cdca',-.65,1.4,0,.75).sample,b=rockySample('glass','#bfd3cd',.65,1.3,0,.6).sample;for(let i=0;i<5;i++){const curve=new THREE.EllipseCurve(0,0,.25+i*.1,.16+i*.09,0,Math.PI*1.5);const g=new THREE.BufferGeometry().setFromPoints(curve.getPoints(32).map(q=>new THREE.Vector3(q.x+.6,q.y+1.35,.78)));const mat=new THREE.LineBasicMaterial({color:'#5d8e8f'});modelMaterials.add(mat);modelGeometries.add(g);model.add(new THREE.Line(g,mat));}update=p=>{a.position.x=-.65-p*.35;b.position.x=.65+p*.35;};tag('كوارتز: مكسر محاري',0,3,0,3.2);}
   }else if(s.mode==='density'){
    box(4.8,.2,2,metal,0,.35);rod([0,.45,0],[0,2.3,0],.1,metal);rod([-2,2.3,0],[2,2.3,0],.06,metal);
    for(const x of[-1.7,1.7]){rod([x,2.3,0],[x,.8,0],.018,metal);const pan=mesh(new THREE.CylinderGeometry(.55,.4,.08,32),metal);pan.position.set(x,.8,0);}rockySample('coarse','#acaa91',-1.7,1.15,0,.32);box(.7,.45,.7,water,1.7,1.1);tag('وزن عينة / وزن حجم مساوٍ من الماء',0,3.15,0,4.5);tag('نسبة بلا وحدة',0,.65,1.5,2.4);
   }else if(s.mode==='magnet'){
    const magnet=new THREE.Group();model.add(magnet);box(.35,1.35,.4,metal,-.85,2,0,magnet);box(.35,1.35,.4,metal,.85,2,0,magnet);box(2,.35,.4,metal,0,2.7,0,magnet);box(.35,.35,.4,material('#ad564a'),-.85,1.27,0,magnet);box(.35,.35,.4,material('#568d9c'),.85,1.27,0,magnet);const grains=[];for(let i=0;i<24;i++)grains.push(ball(.045,dark,-1.1+hash(i)*2.2,.45+hash(i+3)*.2,-.3+hash(i+7)*.6));update=p=>grains.forEach((m,i)=>{m.position.y=.45+hash(i+3)*.2+(s.magnetic?p*.62:0);});tag(s.magnetic?'انجذاب نوعي':'لا انجذاب ظاهر',0,3.35,0,3);
   }else{const specimen=rockySample('glass','#b4b7aa',0,1.2,0,1.05),tool=rod([-.7,2.7,.1],[.1,1.9,.8],.07,metal),result=scratchResult(s.tool,s.mineral);
    specimen.group.updateMatrixWorld(true);const raycaster=new THREE.Raycaster(),surface=q=>{const x=-.5+q*1.2,z=.8;raycaster.set(new THREE.Vector3(x,5,z),new THREE.Vector3(0,-1,0));return raycaster.intersectObject(specimen.sample)[0]?.point.clone()||new THREE.Vector3(x,1.9,z);},toolDelta=new THREE.Vector3(-.4,.4,-.35),marks=[];
    for(let i=0;i<24;i++){const a=surface(i/24),b=surface((i+1)/24);a.y+=.008;b.y+=.008;const m=rod(a.toArray(),b.toArray(),.013,dark);m.visible=false;marks.push(m);}
    update=p=>{const f=geologyDeviceFrame(type,s,p).contact,tip=surface(f.travel);tool.position.copy(tip).add(toolDelta);tool.position.y+=(1-f.approach+f.lift)*.7;marks.forEach((m,i)=>m.visible=f.trace&&i/24<f.travel);};tag(result.text,0,3.25,0,4);}

  }else if(type==='igneous-forms'){
   if(['laccolith','lopolith'].includes(s.form)){
    let previous=-1,transient=[];const bodies=new THREE.Group();model.add(bodies);
    tag(s.form==='laccolith'?'لاكوليث: قبة ترفع الطبقات العليا':'لوبوليث: جسم حوضي وطبقات تهبط',0,3.65,0,4.4);
    tag('قناة تغذية الصهير',0,.35,1.5,2.4);
    update=p=>{if(p===previous)return;previous=p;for(const g of transient){g.dispose();modelGeometries.delete(g);}transient=[];bodies.clear();const sec=intrusionSection(s.form,p),convert=points=>points.map(([x,y])=>[(x-450)/110,(415-y)/100]);
     const pairs=[...sec.upper.slice(0,-1).map((a,i)=>[a,sec.upper[i+1]]),...sec.lower.slice(0,-1).map((a,i)=>[a,sec.lower[i+1]])];
     function section(top,bottom,mat){const u=convert(top),v=convert(bottom),shape=new THREE.Shape();shape.moveTo(...u[0]);u.slice(1).forEach(q=>shape.lineTo(...q));[...v].reverse().forEach(q=>shape.lineTo(...q));shape.closePath();const g=new THREE.ExtrudeGeometry(shape,{depth:2.4,bevelEnabled:false,steps:1,curveSegments:1});const body=mesh(g,mat,bodies);transient.push(g);body.position.z=-1.2;return body;}
     pairs.forEach(([top,bottom],i)=>section(top,bottom,mats[i%6]));section(sec.bodyTop,sec.bodyBottom,magma);const feederY=(415-sec.bodyBottom.find(([x])=>x===450)[1])/100;
     // A cut face reveals the feeder just in front of the strata: coincident
     // front faces cause striped depth fighting rather than a continuous pipe.
     const feeder=box(.22,Math.max(.01,feederY),2.43,magma,0,feederY/2,.01,bodies);transient.push(feeder.geometry);
    };
   }else{layers();if(s.form==='pyroclastic'){const ejecta=[];for(let i=0;i<24;i++){const m=mesh(new THREE.DodecahedronGeometry(.04+hash(i)*.09),mats[i%6]);ejecta.push(m);}const vent=mesh(new THREE.ConeGeometry(.65,1.1,24,1,true),mats[2]);vent.position.set(0,3.05,0);update=p=>ejecta.forEach((m,i)=>{const q=(p+hash(i))%1,a=hash(i+7)*Math.PI*2;m.position.set(Math.cos(a)*q*2.6,3+Math.sin(q*Math.PI)*1.15-q*.4,Math.sin(a)*q*1.5);});tag('قذائف وفتات عند السطح',0,4.4,0,3.4);}else{const intrusion=s.form==='sill'?box(6,.2,2.45,magma,0,1.55):s.form==='batholith'?ball(1.4,magma,0,.65,0):s.form==='dyke'?box(.3,3.2,2.45,magma,.3,1.65):box(6,.22,2.7,magma,0,2.95);if(s.form==='dyke')intrusion.rotation.z=-.18;update=p=>{intrusion.scale.y=.2+.8*p;};tag({sill:'جدّ موافق: يوازي الطبقات',batholith:'باثوليث: كتلة جوفية',dyke:'عرق قاطع: يعبر الطبقات',lava:'طفوح سطحية'}[s.form],0,3.65,0,4);}}
  }else if(type==='sedimentary-energy'){
   layers(x=>s.mode==='petroleum'?.5*Math.exp(-x*x*.4):0);
   if(s.mode==='petroleum'){layer(-1.8,1.8,1.6,.22,material('#493d31'),x=>.5*Math.exp(-x*x*.4));layer(-1.4,1.4,1.82,.07,material('#abbcb7'),x=>.5*Math.exp(-x*x*.4));const drops=[];for(let i=0;i<15;i++)drops.push(ball(.026,dark,-1.3+hash(i)*2.6,.5+hash(i+2),1.24));update=p=>drops.forEach((m,i)=>{const q=(p+hash(i))%1;m.position.y=.5+q*(1.4+.5*Math.exp(-m.position.x*m.position.x*.4));});tag('غطاء فوق خزان مسامي',0,3.6,0,3.5);tag('هجرة من صخر المصدر',0,.55,1.6,3);}
   else if(s.mode==='coal'){box(6,.23,2.45,dark,0,1.65);for(let i=0;i<12;i++)rod([-2.7+i*.45,1.79,.3],[-2.5+i*.45,1.79,.85],.026,stone);}
   else{const kerogen=material('#493e32');for(let i=0;i<30;i++)ball(.035,kerogen,-2.8+hash(i)*5.6,.5+hash(i+7)*2.2,1.24);tag(s.shaleHeat?'استخلاص حراري توضيحي':'كيروجين محفوظ داخل الطفل',0,3.5,0,4);if(s.shaleHeat){const glow=material('#c08042',{emissive:'#9b4c21',emissiveIntensity:.3});box(6,.07,2.5,glow,0,.25);const product=box(.55,.05,.55,material('#9a7644'),2.8,.55,1.5);rod([2.4,1.3,1.25],[2.8,1.3,1.5],.025,metal);rod([2.8,1.3,1.5],[2.8,.5,1.5],.025,metal);update=p=>{product.scale.y=1+p*5;};}}
  }else if(type==='metamorphism'){
   box(3.8,2.1,1.6,material(s.kind==='regional'?'#839087':'#d4c9b5',{map:stoneTexture(4)}),0,1.4,0);const plates=[];for(let i=0;i<95;i++){const m=box(s.kind==='regional'?.25:.15,.045,.055,material(i%3?'#566154':'#d6c8b2',{metalness:.12}),-1.7+hash(i)*3.4,.5+hash(i+4)*1.75,.83);m.rotation.z=hash(i+11)*Math.PI;plates.push(m);}if(s.kind==='regional'){arrow([0,3.2,0],[0,2.6,0]);arrow([0,-.05,0],[0,.4,0]);}else box(.17,2.15,1.65,magma,-2.05,1.4);update=p=>plates.forEach((m,i)=>{m.rotation.z=s.kind==='regional'?(1-p)*hash(i+11)*Math.PI:hash(i+11)*Math.PI;if(s.kind==='contact')m.scale.setScalar(.7+.5*p);});tag(s.kind==='regional'?'تورق بفعل حرارة وضغط موجه':'إعادة تبلور حرارية دون انصهار',0,3.6,0,4.4);
  }else if(type==='chemical-biogenic'){
   box(6,.22,2.8,mats[1],0,.4);if(['biogenic','phosphate'].includes(s.mode)){const remains=[];for(let i=0;i<24;i++){const shell=mesh(s.mode==='biogenic'?new THREE.SphereGeometry(.13+hash(i)*.07,20,10,0,Math.PI*2,0,Math.PI*.55):new THREE.CylinderGeometry(.04,.04,.3,10),mats[(i+1)%6]);shell.position.set(-2.7+hash(i)*5.4,.6,-1.2+hash(i+9)*2.4);shell.rotation.x=Math.PI/2;remains.push(shell);}update=p=>remains.forEach((m,i)=>m.position.y=Math.max(.6,2.4+hash(i+3)-p*3));tag(s.mode==='biogenic'?'تراكم هياكل كلسية':'بقايا حيوانية تسهم في الفوسفات',0,3.45,0,4.4);}
   else{const evaporating=s.mode==='evaporite',pool=box(5.6,.06,2.4,water,0,.72),crystals=[];for(let i=0;i<35;i++){const c=mesh(evaporating?new THREE.BoxGeometry(.09,.09,.09):new THREE.OctahedronGeometry(.08),mats[1]);c.position.set(-2.6+hash(i)*5.2,.58,-1.1+hash(i+3)*2.2);crystals.push(c);}update=p=>{pool.scale.y=evaporating?Math.max(.03,1-p):1;crystals.forEach((m,i)=>{m.scale.setScalar(.15+p);if(!evaporating)m.position.y=Math.max(.58,2.2+hash(i)-p*2.7);});};tag(evaporating?'تبخر الماء وترسيب الأملاح':'ترسيب كيميائي من المحلول',0,3.3,0,4);}
  }else if(type==='rock-cycle'){
   const stages=['magma','igneous','sediment','sedimentary','metamorphic'],names=['صهير','نارية','رواسب','رسوبية','متحولة'],nodes=[];stages.forEach((id,i)=>{const a=i/stages.length*Math.PI*2-Math.PI/2,x=Math.cos(a)*2.2,z=Math.sin(a)*1.5;const specimen=id==='magma'?ball(.45,magma,x,1.15,z):rockySample(id==='sediment'?'fine':'coarse',colors[i],x,1.15,z,.38).sample;nodes.push({id,position:specimen.position});tag(names[i],x,1.9,z,1.25);});const [a,b]=s.edge.split('>'),A=nodes.find(n=>n.id===a).position,B=nodes.find(n=>n.id===b).position,marker=ball(.09,material('#d89c4d'),A.x,1.6,A.z);rod([A.x,1.6,A.z],[B.x,1.6,B.z],.015,metal);update=p=>marker.position.lerpVectors(new THREE.Vector3(A.x,1.6,A.z),new THREE.Vector3(B.x,1.6,B.z),p);
  }else{
   // Field survey: a cut landscape with distinct stream, layered slope,
   // crystalline exposure, borehole and a visible fossil specimen.
   layers(x=>.2*Math.sin(x*1.5),-3,3,5);layer(-3,3,2.4,.13,material('#879a68'),x=>.2*Math.sin(x*1.5));const stream=[];for(let i=0;i<25;i++){const x=-2.7+i*.22;stream.push(ball(.07,water,x,2.61+.2*Math.sin(x*1.5),Math.sin(x)*.5));}rockySample('coarse','#9b9683',1.5,3,0,.37);rod([-1.7,2.8,.4],[-1.7,.4,.4],.045,metal);
   const feature={water:[-1.7,1.5,1.25],structure:[.5,1.5,1.25],strata:[1.5,1.3,1.25],fossil:[-.5,1.3,1.25],mineral:[1.5,3.25,0],chemical:[1.5,3.25,0],engineering:[-2,2.6,.4],petroleum:[0,.7,1.25],geophysics:[-1.7,2.8,.4],physical:[0,2.6,0]}[s.branch];const ring=mesh(new THREE.TorusGeometry(.32,.022,8,40),material('#eabf69',{emissive:'#a37832',emissiveIntensity:.2}));ring.position.set(...feature);tag(geologyBranches.find(b=>b[0]===s.branch)[1],0,3.9,0,4);
   update=p=>{stream.forEach((m,i)=>{m.position.x=-2.7+((i/25+p*.25)%1)*5.4;});ring.scale.setScalar(1+.12*Math.sin(p*Math.PI*2));};
  }
  return update;
 }
 let lastWidth=0,lastHeight=0;
 function fit(){const width=canvas.clientWidth||700,height=canvas.clientHeight||450,aspect=width/height;if(width===lastWidth&&height===lastHeight)return;lastWidth=width;lastHeight=height;renderer.setSize(width,height,false);const halfW=type==='earth-interior'?2.8:4.1,halfH=Math.max(2.4,halfW/aspect);camera.left=-halfH*aspect;camera.right=halfH*aspect;camera.top=halfH;camera.bottom=-halfH;camera.updateProjectionMatrix();}
 const contextLost=event=>{event.preventDefault();lost=true;invalidate();};canvas.addEventListener('webglcontextlost',contextLost);
 canvas.dataset.discipline='geology';canvas.dataset.engine='three.js r160';canvas.setAttribute('aria-label','عينة جيولوجية مجسمة؛ الأبعاد والحركة رمزية، والرسم المفسر يبين العلاقات والتسميات');
 return{render(state,p,time){
  if(!alive||lost||renderer.getContext().isContextLost())return false;
  const next=JSON.stringify(state);if(next!==key){clear();model.position.set(0,0,0);model.rotation.set(0,0,0);updater=modelFor(state);key=next;}
  updater(clamp(p),time);fit();canvas.dataset.geologyType=type;canvas.dataset.phase=clamp(p).toFixed(5);const f=geologyDeviceFrame(type,state,p),audioContact=f.streak?.audioContact||f.contact?.audioContact;if(audioContact)canvas.dataset.audioContact=audioContact;else delete canvas.dataset.audioContact;if(f.motion)canvas.dataset.verticalThrow=f.motion.verticalThrow.toFixed(5);if(f.geometry)canvas.dataset.crystalSystem=state.system;renderer.render(scene,camera);return true;
 },dispose(){if(!alive)return;alive=false;canvas.removeEventListener('webglcontextlost',contextLost);clear();roomGeometries.forEach(g=>g?.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer=null;}};
}

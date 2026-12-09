import * as THREE from '../../vendor/three/build/three.module.min.js';
import {specimenFrame,smooth,lerp} from './bio34-specimens.js';
import {phagocytosisFrame} from './bio34-immunity.js';

const supports=type=>['binary-fission','flower-anatomy','leukocytes'].includes(type);
export function mountBio34Device({canvas,invalidate},type){
 if(!supports(type))return null;
 let renderer;
 try{renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});}catch{return null;}
 const scene=new THREE.Scene();scene.background=new THREE.Color('#edf3ed');
 const camera=new THREE.PerspectiveCamera(35,1,.1,80);camera.position.set(0,2.2,10);camera.lookAt(0,.1,0);
 renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;
 scene.add(new THREE.HemisphereLight('#fff8e9','#75978a',2.6));const light=new THREE.DirectionalLight('#fff7e8',3);light.position.set(-4,7,6);scene.add(light);
 const root=new THREE.Group();scene.add(root);const resources=new Set(),materials=new Set(),textures=new Set();let alive=true,lost=false,width=0,height=0,rendered=false;
 const material=(color,extra={})=>{const m=new THREE.MeshStandardMaterial({color,roughness:.48,metalness:.02,...extra});materials.add(m);return m;};
 const cyto=material('#b9d3b8',{transparent:true,opacity:.77,roughness:.25,side:THREE.DoubleSide,depthWrite:false}),nuclear=material('#a286b6'),gold=material('#c7a76f'),leaf=material('#83a86b'),petal=material('#dda7bb',{side:THREE.DoubleSide,roughness:.64}),microbeMat=material('#c3a172'),membrane=material('#799e8b');
 const sphereGeo=new THREE.SphereGeometry(1,36,24);resources.add(sphereGeo);
 const sphere=(parent,x,y,z,rx,ry,rz,mat)=>{const mesh=new THREE.Mesh(sphereGeo,mat);mesh.position.set(x,y,z);mesh.scale.set(rx,ry,rz);parent.add(mesh);return mesh;};
 const line=(parent,points,r,mat)=>{const curve=new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v)));const g=new THREE.TubeGeometry(curve,Math.max(12,points.length*6),r,8,false);resources.add(g);const m=new THREE.Mesh(g,mat);parent.add(m);return m;};
 function annotation(value,position,anchor,width=1.85){
  const group=new THREE.Group();group.name='annotation:'+value;root.add(group);const surface=globalThis.document?.createElement('canvas');
  if(surface){surface.width=768;surface.height=126;const ctx=surface.getContext('2d');if(ctx){ctx.fillStyle='#f7faf0';ctx.fillRect(0,0,768,126);ctx.strokeStyle='#8da99a';ctx.lineWidth=5;ctx.strokeRect(3,3,762,120);ctx.fillStyle='#294c4c';ctx.font='bold 57px Arial';ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction='rtl';ctx.fillText(value,384,65,730);const texture=new THREE.CanvasTexture(surface);texture.colorSpace=THREE.SRGBColorSpace;textures.add(texture);const mat=new THREE.SpriteMaterial({map:texture,depthTest:false,toneMapped:false});materials.add(mat);const sprite=new THREE.Sprite(mat);sprite.position.set(...position);sprite.scale.set(width,width*126/768,1);sprite.renderOrder=30;group.add(sprite);}}
  const edge=[position[0],position[1]-.13,position[2]-.03];line(group,[edge,[(edge[0]+anchor[0])/2,anchor[1],anchor[2]],anchor],.009,membrane);sphere(group,...anchor,.025,.025,.025,gold);return group;
 }
 const labels={flower:[],division:[],immune:[]};
 const plate=sphere(scene,0,-2,0,3.5,.09,2.2,material('#c5d3c5'));plate.visible=type==='flower-anatomy';
 const flower={petals:[],sepals:[],stamens:[],carpel:new THREE.Group()};
 if(type==='flower-anatomy'){
  line(root,[[0,-1.95,0],[.02,-1,0],[0,-.5,0]],.09,leaf);
  for(let k=0;k<5;k++){const angle=k*Math.PI*2/5;const g=new THREE.Group();root.add(g);g.rotation.y=angle;
   const shape=new THREE.Shape();shape.moveTo(0,0);shape.bezierCurveTo(-.86,.5,-1.16,1.65,-.35,2.03);shape.bezierCurveTo(.72,2.34,1.17,1.26,.58,.48);shape.quadraticCurveTo(.19,.1,0,0);
   const geo=new THREE.ShapeGeometry(shape,24);resources.add(geo);const mesh=new THREE.Mesh(geo,petal);mesh.name='flower-petal';mesh.position.set(0,-.5,.18);mesh.rotation.x=-.73;g.add(mesh);flower.petals.push(g);
   for(let j=0;j<4;j++)line(g,[[.03,-.43,.23],[-.16+j*.14,.25,.86],[-.36+j*.19,.72,1.19]],.009,material('#b77d9b'));
   const sepal=sphere(root,Math.sin(angle)*.58,-.55,Math.cos(angle)*.58,.19,.16,.85,leaf);sepal.rotation.y=angle;sepal.rotation.x=.25;flower.sepals.push(sepal);
  }
  for(let k=0;k<8;k++){const a=k*Math.PI/4,x=Math.sin(a)*.75,z=Math.cos(a)*.75;const g=new THREE.Group();root.add(g);line(g,[[0,-.43,0],[x*.8,.3,z*.8],[x,.76,z]],.032,gold);sphere(g,x-.035,.83,z,.055,.17,.075,gold);sphere(g,x+.06,.83,z,.055,.17,.075,gold);flower.stamens.push(g);}
  root.add(flower.carpel);sphere(flower.carpel,0,-.25,0,.32,.43,.32,leaf);line(flower.carpel,[[0,-.1,0],[0,.65,0],[0,1.23,0]],.05,leaf);sphere(flower.carpel,0,1.26,0,.19,.045,.13,leaf);
  for(let k=0;k<5;k++)sphere(flower.carpel,Math.cos(k*2.4)*.14,-.3+Math.sin(k*2.4)*.18,.24,.055,.075,.05,gold);
 }
 if(type==='flower-anatomy')for(const [organ,title,pos,anchor]of [['sepal','الكأس: سبلات',[1.45,-1.15,.9],[.5,-.55,.7]],['petal','التويج: بتلات',[-1.5,1.7,.5],[-.9,.8,.8]],['stamen','الطلع: متك وخيط',[1.55,1.23,.7],[.7,.8,.1]],['carpel','المتاع: ميسم وقلم ومبيض',[-.6,2.12,.1],[0,1.23,.02]]])labels.flower.push({organ,node:annotation(title,pos,anchor,organ==='carpel'?2.9:2.05)});
 const division={group:new THREE.Group(),membranes:[],nuclei:[],particles:[]};
 if(type==='binary-fission'){
  root.add(division.group);const geo=new THREE.SphereGeometry(1,64,40);resources.add(geo);division.geometry=geo;division.original=new Float32Array(geo.attributes.position.array);
  const mesh=new THREE.Mesh(geo,cyto);mesh.name='fission-mother';division.group.name='fission-mother-group';division.group.add(mesh);division.mesh=mesh;for(let k=0;k<2;k++)division.nuclei.push(sphere(division.group,0,0,.34,.32,.3,.27,nuclear));
  for(let k=0;k<35;k++){const a=k*2.399,r=.4+(k%7)*.16;division.particles.push(sphere(division.group,Math.cos(a)*r,Math.sin(a)*r*.68,.1+Math.sin(k)*.25,.045+(k%3)*.02,.04,.03,k%4?gold:membrane));}
  division.daughters=[];for(const side of[-1,1]){const g=new THREE.Group();g.name='fission-daughter';root.add(g);sphere(g,0,0,0,.84,.85,.58,cyto);sphere(g,0,0,.35,.23,.24,.18,nuclear);for(let k=0;k<10;k++){const a=k*2.4;sphere(g,Math.cos(a)*.56,Math.sin(a)*.58,.2,.04,.035,.03,gold);}g.visible=false;division.daughters.push(g);}
  division.cyst=sphere(root,0,0,0,1.85,1.5,.92,material('#cab98a',{transparent:true,opacity:.35,depthWrite:false}));division.cyst.visible=false;
 }
 if(type==='binary-fission')labels.division=[annotation('الغشاء والسيتوبلازم',[-1.5,1.55,.4],[-1.3,.55,.3],2.6),annotation('نواة تنقسم أولًا',[1.35,1.1,.6],[.35,.05,.55],2.4),annotation('تخصر الجسم',[1.25,-1.35,.5],[0,-.18,.3],1.9),annotation('فردان مستقلان',[0,-1.5,.4],[1.1,-.3,.35],2.3)];
 const immune={cell:new THREE.Group(),target:new THREE.Group(),arms:[],vesicle:null,lysosomes:[],presenters:[]};
 if(type==='leukocytes'){
  root.add(immune.cell);immune.cell.position.set(-.65,0,0);immune.body=sphere(immune.cell,0,0,0,1.48,1.12,.78,cyto);sphere(immune.cell,-.42,-.06,.4,.57,.38,.25,nuclear);sphere(immune.cell,-.03,-.23,.38,.3,.25,.2,nuclear);
  for(let k=0;k<28;k++){const a=k*2.399;const m=sphere(immune.cell,Math.cos(a)*(1.25+(k%3)*.05),Math.sin(a)*(1+(k%2)*.07),.05,.12,.08,.12,cyto);immune.arms.push(m);}
  root.add(immune.target);sphere(immune.target,0,0,0,.36,.24,.25,microbeMat);for(let k=0;k<8;k++){const a=k*Math.PI/4;sphere(immune.target,Math.cos(a)*.39,Math.sin(a)*.27,0,.045,.07,.06,gold);}
  immune.vesicle=sphere(immune.cell,.73,0,.17,.52,.39,.4,material('#c4d8aa',{transparent:true,opacity:.4,depthWrite:false}));
  for(let k=0;k<9;k++){const a=k*2.399;immune.lysosomes.push(sphere(immune.cell,Math.cos(a)*1,Math.sin(a)*.8,.4,.065,.06,.05,gold));}
  for(let k=0;k<3;k++){const g=new THREE.Group();immune.cell.add(g);g.position.set(-.4+k*.5,1.04,.15);sphere(g,0,0,0,.11,.065,.08,membrane);sphere(g,0,.1,0,.065,.065,.065,microbeMat);immune.presenters.push(g);}
 }
 if(type==='leukocytes')labels.immune=[annotation('جسم غريب',[1.75,.93,.45],[1.9,.08,.4],1.8),annotation('قدم كاذبة تحيط بالهدف',[.7,1.75,.5],[.8,.5,.4],2.8),annotation('فجوة بلعمية',[1.65,-1.12,.6],[.08,.08,.52],1.9),annotation('عرض الأنتيجين مع MHC',[-1.3,1.6,.6],[-.4,1.15,.3],2.8),annotation('نواة البلعمية',[-1.5,-1.25,.5],[-1.1,-.15,.6],1.9)];
 function fitLabeledCamera(){
  root.updateWorldMatrix(true,true);const box=new THREE.Box3().setFromObject(root),target=new THREE.Vector3(0,type==='flower-anatomy'?.45:0,0),direction=new THREE.Vector3(0,.14,1).normalize(),right=new THREE.Vector3(1,0,0),up=new THREE.Vector3().crossVectors(direction,right),points=[];
  for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])points.push(new THREE.Vector3(x,y,z));
  root.traverse(object=>{if(!object.isSprite)return;const center=object.getWorldPosition(new THREE.Vector3()),scale=object.getWorldScale(new THREE.Vector3());for(const sx of [-.5,.5])for(const sy of [-.5,.5])points.push(center.clone().addScaledVector(right,sx*scale.x).addScaledVector(up,sy*scale.y));});
  const tangent=Math.tan(camera.fov*Math.PI/360),safe=.88;let distance=5;
  for(const point of points){const delta=point.sub(target),depth=delta.dot(direction);distance=Math.max(distance,Math.abs(delta.dot(right))/(tangent*camera.aspect*safe)+depth,Math.abs(delta.dot(up))/(tangent*safe)+depth);}
  camera.position.copy(target).addScaledVector(direction,distance);camera.lookAt(target);camera.updateMatrixWorld();
 }
 const onLost=event=>{event.preventDefault();if(!alive||lost)return;lost=true;invalidate();};canvas.addEventListener('webglcontextlost',onLost);
 const observer=typeof ResizeObserver==='function'?new ResizeObserver(()=>invalidate()):null;observer?.observe(canvas.parentElement||canvas);
 function render(state,phase,time){
  if(!alive||lost||renderer.getContext().isContextLost())return false;
  if(type==='leukocytes'&&state.kind!=='macrophage'||type==='binary-fission'&&state.condition==='harsh')return false;
  const rect=canvas.getBoundingClientRect(),w=Math.max(1,Math.round(rect.width||canvas.clientWidth||720)),h=Math.max(1,Math.round(rect.height||canvas.clientHeight||480));if(w!==width||h!==height){width=w;height=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();}
  const flowerView=type==='flower-anatomy';root.scale.setScalar(flowerView?1.25:1);root.rotation.y=Math.sin(time*.16)*.09;
  if(type==='flower-anatomy'){
   const mode=state.organ||'all',f=specimenFrame(state,phase,4),open=.8+smooth(f.local)*.2;for(const [name,items]of Object.entries({petal:flower.petals,sepal:flower.sepals,stamen:flower.stamens,carpel:[flower.carpel]}))for(const item of items)item.visible=mode==='all'||mode===name;
   labels.flower.forEach(({organ,node})=>node.visible=mode==='all'||mode===organ);flower.petals.forEach((g,k)=>{g.rotation.y=k*Math.PI*2/5;g.scale.setScalar(open);});root.rotation.y+=-.2;
  }
  if(type==='binary-fission'){
   const f=specimenFrame(state,phase,4),pinch=f.index===2?smooth(f.local):f.index>2?1:0,sep=f.index===1?smooth(f.local)*.54:f.index>1?.54:0,harsh=state.condition==='harsh';division.cyst.visible=harsh;division.group.scale.setScalar(harsh?.67:1);
   const attr=division.geometry.attributes.position,orig=division.original;for(let k=0;k<attr.count;k++){const ox=orig[k*3],oy=orig[k*3+1],oz=orig[k*3+2],narrow=1-pinch*.95*Math.exp(-(ox*ox)/.08);attr.setXYZ(k,ox*1.85,oy*1.14*narrow,oz*.64*narrow);}attr.needsUpdate=true;division.geometry.computeVertexNormals();
   labels.division[0].visible=f.index<3;labels.division[1].visible=f.index<3;labels.division[2].visible=f.index===2;labels.division[3].visible=f.index===3;division.group.visible=harsh||f.index<3;division.daughters.forEach((g,k)=>{g.visible=!harsh&&f.index===3;g.position.x=(k?1:-1)*lerp(.94,1.12,f.local);});
   division.nuclei[0].position.x=-sep;division.nuclei[1].position.x=sep;division.nuclei[1].visible=f.index>0||harsh;
   division.particles.forEach((m,k)=>{m.visible=Math.abs(m.position.x)>.2||pinch<.7;m.position.z=.1+Math.sin(k+time*.2)*.09;});
  }
  if(type==='leukocytes'){
   const f=specimenFrame(state,phase,4),a=phagocytosisFrame(f);labels.immune[0].visible=!a.ingested;labels.immune[1].visible=f.index===1;labels.immune[2].visible=a.ingested;labels.immune[3].visible=a.presented;immune.target.position.set(a.ingested?.08:lerp(2.2,.13,(527-a.targetX)/(527-355)),.08,.24);immune.target.scale.setScalar(1-a.processed*.68);immune.vesicle.visible=a.ingested;immune.target.visible=a.processed<.97;
   immune.arms.forEach((m,k)=>{const angle=k*2.399,front=Math.max(0,Math.cos(angle));m.scale.x=.12+front*a.extension*.2;m.position.x=Math.cos(angle)*(1.25+front*a.extension*.35);});
   immune.lysosomes.forEach((m,k)=>{const angle=k*2.399;m.position.set(lerp(Math.cos(angle),.73+Math.cos(angle)*.2,a.processed),lerp(Math.sin(angle)*.8,Math.sin(angle)*.2,a.processed),.4);});immune.presenters.forEach(g=>g.visible=a.presented);
  }
  fitLabeledCamera();renderer.render(scene,camera);rendered=true;canvas.dataset.bio34Device=type;canvas.dataset.bio34Phase=String(phase);return true;
 }
 return {render,dispose(){if(!alive)return;alive=false;observer?.disconnect();canvas.removeEventListener('webglcontextlost',onLost);resources.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer=null;}};
}

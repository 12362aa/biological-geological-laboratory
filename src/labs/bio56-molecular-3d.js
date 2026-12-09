import * as THREE from '../../vendor/three/build/three.module.min.js';
import {complementDNA} from '../science/chapter5.js';
import {translationFrame,molecularColors} from './bio56-molecular-svg.js';

// Both devices share the laboratory clock. No private animation loop or timer.
const v=(x,y,z=0)=>new THREE.Vector3(x,y,z);
const colors=molecularColors;
const sharedGeometries=new Map(),sharedMaterials=new Map(),sharedText=new Map();let activeDevices=0;
function releaseShared(){for(const g of sharedGeometries.values())g.dispose();for(const m of sharedMaterials.values())m.dispose();for(const m of sharedText.values()){m.map?.dispose();m.dispose();}sharedGeometries.clear();sharedMaterials.clear();sharedText.clear();}
function sharedGeometry(key,create){if(!sharedGeometries.has(key)){const geometry=create();geometry.userData.bio56Shared=true;sharedGeometries.set(key,geometry);}return sharedGeometries.get(key);}
function material(color,roughness=.55){const key=color+':'+roughness;if(!sharedMaterials.has(key)){const result=new THREE.MeshStandardMaterial({color,roughness,metalness:.03});result.userData.bio56Shared=true;sharedMaterials.set(key,result);}return sharedMaterials.get(key);}
function ball(group,x,y,z,r,color,scale=[1,1,1]){
 const mesh=new THREE.Mesh(sharedGeometry('sphere',()=>new THREE.SphereGeometry(1,18,12)),material(color));mesh.position.set(x,y,z);mesh.scale.set(r*scale[0],r*scale[1],r*scale[2]);group.add(mesh);return mesh;
}
function rod(group,a,b,r,color){const dir=b.clone().sub(a),length=dir.length(),mesh=new THREE.Mesh(sharedGeometry('rod',()=>new THREE.CylinderGeometry(1,1,1,8)),material(color));mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.scale.set(r,length,r);mesh.quaternion.setFromUnitVectors(v(0,1),dir.normalize());group.add(mesh);return mesh;}
function tube(group,points,r,color){const curve=new THREE.CatmullRomCurve3(points),mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(20,points.length*7),r,8,false),material(color));group.add(mesh);return mesh;}
function textSprite(group,text,x,y,z=0,{size=18,color='#224953',width=340}={}){
 const key=JSON.stringify([text,size,color,width]);let spriteMaterial=sharedText.get(key);
 if(!spriteMaterial){
  const canvas=document.createElement('canvas');canvas.width=width;canvas.height=72;const ctx=canvas.getContext('2d');if(!ctx)return null;
  ctx.clearRect(0,0,width,72);ctx.textAlign='center';ctx.textBaseline='middle';ctx.direction=/[\u0600-\u06ff]/.test(text)?'rtl':'ltr';ctx.font=`600 ${size*2}px Arial`;ctx.fillStyle=color;ctx.fillText(text,width/2,36,width-10);
  const map=new THREE.CanvasTexture(canvas);map.colorSpace=THREE.SRGBColorSpace;spriteMaterial=new THREE.SpriteMaterial({map,transparent:true,depthTest:false});spriteMaterial.userData.bio56Shared=true;sharedText.set(key,spriteMaterial);
 }
 const sprite=new THREE.Sprite(spriteMaterial);sprite.position.set(x,y,z);sprite.scale.set(width/2,36,1);group.add(sprite);return sprite;
}
function clear(group){while(group.children.length){const obj=group.children[0];group.remove(obj);obj.traverse(child=>{if(child.geometry&&!child.isSprite&&!child.geometry.userData.bio56Shared)child.geometry.dispose();const mats=Array.isArray(child.material)?child.material:[child.material];for(const m of mats)if(m&&!m.userData.bio56Shared){m.map?.dispose();m.dispose();}});}}
function sugar(group,pos,color){
 const geometry=sharedGeometry('sugar',()=>{const shape=new THREE.Shape();for(let i=0;i<5;i++){const a=i*Math.PI*2/5-Math.PI/2,x=Math.cos(a)*10,y=Math.sin(a)*10;if(i===0)shape.moveTo(x,y);else shape.lineTo(x,y);}shape.closePath();return new THREE.ExtrudeGeometry(shape,{depth:5,bevelEnabled:true,bevelSegments:1,steps:1,bevelSize:1.5,bevelThickness:1.5});});
 const mesh=new THREE.Mesh(geometry,material(color));mesh.position.copy(pos);group.add(mesh);
}
function molecularBase(group,pos,base,direction){
 const radius=['A','G'].includes(base)?13:12;
 const mesh=new THREE.Mesh(sharedGeometry('base-'+radius,()=>new THREE.CylinderGeometry(radius,radius,6,6)),material(colors[base]));mesh.rotation.x=Math.PI/2;mesh.position.copy(pos);group.add(mesh);
 if(['A','G'].includes(base)){
  const pent=new THREE.Mesh(sharedGeometry('purine',()=>new THREE.CylinderGeometry(9,9,6,5)),material(colors[base]));pent.rotation.x=Math.PI/2;pent.position.copy(pos).add(v(direction*14,0));group.add(pent);
 }
 textSprite(group,base,pos.x,pos.y,pos.z+12,{size:11,width:42});return mesh;
}
function drawDNA(world,overlay,s,p){
 const seq=s.seq,comp=complementDNA(seq),back=[[],[]];
 for(let i=0;i<seq.length;i++){
  const x=-289+i*64,angle=i*.73+p*.8,y=Math.cos(angle)*79,z=Math.sin(angle)*49;
  for(let k=0;k<2;k++){
   const sign=k===0?1:-1,position=v(x,sign*y,sign*z);back[k].push(position);
   sugar(world,position,k?'#bd99bc':'#96c8b8');
   const basePos=v(x,sign*y*.57,sign*z*.57);rod(world,position,basePos,2.2,k?colors.rna:colors.old);molecularBase(world,basePos,k?comp[i]:seq[i],k?-1:1);
   if(i>0){const previous=back[k][i-1],middle=position.clone().add(previous).multiplyScalar(.5);ball(world,middle.x,middle.y,middle.z,7.5,'#e5b967');}
  }
  if(s.bonds){const n=['G','C'].includes(seq[i])?3:2;for(let j=0;j<n;j++){
   const delta=(j-(n-1)/2)*4,a=v(x+delta,y*.35,z*.35),b=v(x+delta,-y*.35,-z*.35);
   for(let k=0;k<5;k++)rod(world,a.clone().lerp(b,k/5),a.clone().lerp(b,(k+.45)/5),.8,'#86a895');
  }}
 }
 for(let k=0;k<2;k++)tube(world,back[k],3.8,k?colors.rna:colors.old);
 const top5=back[0][0].clone().add(v(-24,0)),bottom5=back[1].at(-1).clone().add(v(24,0));
 for(const end of[top5,bottom5])ball(world,end.x,end.y,end.z,9,'#e5b967');
 const ends=[['5′',top5],['3′',back[0].at(-1).clone().add(v(38,0))],['3′',back[1][0].clone().add(v(-35,0))],['5′',bottom5.clone().add(v(16,0))]];
 for(const[t,pos]of ends)textSprite(world,t,pos.x,pos.y+(pos.y>0?20:-20),pos.z+22,{size:16,width:70});
 textSprite(overlay,'لولب DNA: سكر وفوسفات وقواعد داخلية',0,206,60,{size:19,width:790});
 textSprite(overlay,'A–T رابطتان   |   G–C ثلاث روابط',0,-172,60,{size:17,width:700});
 textSprite(overlay,'5′ فوسفات — 3′ OH حرة — الأطراف متعاكسة',0,-211,60,{size:15,width:820});
 world.rotation.x=.12;world.rotation.y=.04;
}
function riboSurface(group,y,color,size,seed=0){
 const geometry=sharedGeometry('ribo-'+seed,()=>{
  const result=new THREE.SphereGeometry(1,48,28),a=result.attributes.position;
  for(let i=0;i<a.count;i++){const x=a.getX(i),yy=a.getY(i),z=a.getZ(i),bump=1+.035*Math.sin(x*19+yy*11+seed)*Math.sin(z*17+yy*13);a.setXYZ(i,x*size[0]*bump,yy*size[1]*bump,z*size[2]*bump);}result.computeVertexNormals();return result;
 });
 const mesh=new THREE.Mesh(geometry,material(color,.8));mesh.position.set(0,y,-7);group.add(mesh);
 for(let i=0;i<40;i++){
  const a=i*2.39996,z=1-2*(i+.5)/40,r=Math.sqrt(1-z*z),xx=Math.cos(a)*r*size[0],yy=Math.sin(a)*r*size[1];
  ball(group,xx,y+yy,z*size[2]-7,9+(i%4)*2,i%3?'#d0b886':'#c5ab7a',[1.35,1,.8]);
 }
 // rRNA folds run over the protein-rich surface; they are a single continuous chain.
 const pts=[];for(let i=0;i<35;i++){const x=-size[0]*.75+i*size[0]*1.5/34;pts.push(v(x,y+Math.sin(i*.8)*15,Math.sqrt(Math.max(0,1-(x/size[0])**2))*size[2]+1));}tube(group,pts,2.8,'#ad7fa0');
 return mesh;
}
function tRNA3D(group,x,y,{anticodon,amino,cargo=true,scale=1}={}){
 const g=new THREE.Group();group.add(g);g.position.set(x,y,65);g.scale.setScalar(scale);
 const pts=[v(9,93,0),v(-4,62,4),v(-31,49,9),v(-33,19,1),v(-11,1,-5),v(-7,-56,3),v(15,-79,6),v(35,-54,3),v(14,1,-5),v(7,31,-9),v(27,55,2),v(12,93,2)];
 tube(g,pts,4.5,'#b784ad');
 for(let i=0;i<8;i++){const p=pts[i].clone().lerp(pts[i+1],.5);ball(g,p.x,p.y,p.z,4.4,'#d0abc6');}
 textSprite(g,anticodon||'',10,-84,16,{size:12,width:125});
 textSprite(g,'3′',33,98,10,{size:10,width:65});
 if(cargo){rod(g,v(12,93),v(12,114),2,'#b29a69');ball(g,12,126,0,14,'#e5b16c');textSprite(g,amino,12,127,19,{size:9,width:78});}
 return g;
}
function peptide3D(group,x,y,aminoList,p){
 for(let i=0;i<aminoList.length;i++){
  const a=aminoList[aminoList.length-1-i],xx=x+(i?Math.sin(i*.7+p)*12:0),yy=y+i*30;
  if(i)rod(group,v(x+Math.sin((i-1)*.7+p)*12,y+(i-1)*30,72),v(xx,yy,72),2.5,'#9d8c70');
  ball(group,xx,yy,72,12,['#e5b16c','#88b6ad','#86afc6','#bb8fb3'][i%4]);textSprite(group,a,xx,yy,89,{size:8,width:74});
 }
}
function drawRibosome(world,overlay,s,p){
 const f=translationFrame(s,p),{t,index:k,local,sub,stop,active}=f;
 const apart=stop?Math.max(0,local-.45)*80:0;
 riboSurface(world,40+apart,'#c5ac7c',[166,102,56],1);riboSurface(world,-115-apart,'#9bb69a',[148,42,48],2);
 textSprite(overlay,'P',-75,136,80,{size:20,width:66});textSprite(overlay,'A',50,136,80,{size:20,width:66});
 const points=[];for(let i=0;i<30;i++)points.push(v(-340+i*680/29,-70+Math.sin(i*.4)*3,62));tube(world,points,3.5,colors.rna);
 const offset=k===0?0:k-1+(sub===2&&!stop?local*3-2:0);
 for(let i=0;i<t.codons.length;i++){
  const x=-75+(i-offset)*125;for(let j=0;j<3;j++){
   const xx=x+(j-1)*30;molecularBase(world,v(xx,-70,65),t.codons[i].codon[j],1);
  }
 }
 textSprite(overlay,'5′',-365,-69,80,{size:17,width:60});textSprite(overlay,'3′',365,-69,80,{size:17,width:60});
 if(stop){
  const rf=new THREE.Group();world.add(rf);rf.position.set(50,15,70);ball(rf,0,0,0,30,'#b17e9c',[.8,1.3,.65]);ball(rf,0,-33,0,19,'#cda9ba');textSprite(rf,'RF',0,6,25,{size:13,width:75});
  peptide3D(world,-75-80*local,125+55*local,t.aminoAcids,local);
 }else if(k===0)tRNA3D(world,-75,-9,{anticodon:active.anticodon,amino:'Met',scale:.75});
 else{
  const previous=t.codons[k-1],chain=t.aminoAcids.slice(0,k),incomingX=sub===0?215-165*Math.min(1,local*3):sub===2?50-125*(local*3-2):50;
  tRNA3D(world,sub===2?-75-180*(local*3-2):-75,-9,{anticodon:previous.anticodon,amino:previous.amino,cargo:false,scale:.75});
  tRNA3D(world,incomingX,-9+(sub===0?(1-local*3)*110:0),{anticodon:active.anticodon,amino:active.amino,cargo:sub===0,scale:.75});
  peptide3D(world,(sub===0?-75:incomingX)+9,90,sub===0?chain:[...chain,active.amino],p);
 }
 textSprite(overlay,stop?'الوقف: عامل إطلاق؛ لا ناقل أميني للوقف':k===0?'البدء: الميثيونين عند P':['مطابقة الناقل عند A','نقل الببتيد إلى الناقل في A','حامل السلسلة ينتقل من A إلى P'][sub],0,211,90,{size:18,width:840});
 textSprite(overlay,'mRNA 5′→3′    |    مضاد الكودون 3′→5′',0,-196,90,{size:16,width:840});
 textSprite(overlay,'بنية جزيئية تعليمية أصلية؛ الحركة تتبع مراحل الترجمة',0,-229,90,{size:13,width:840});
}
export function molecularDevice(type){
 if(!['dna-helix','rna-translation'].includes(type))return undefined;
 return ({canvas})=>{
  if(typeof WebGLRenderingContext==='undefined'&&typeof WebGL2RenderingContext==='undefined')return null;
  let renderer;
  try{renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:true,powerPreference:'low-power'});}catch{return null;}
  activeDevices++;renderer.setPixelRatio(Math.min(1.75,globalThis.devicePixelRatio||1));renderer.setClearColor('#f5f8ef',1);renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-450,450,260,-260,.1,2400);camera.position.set(0,0,1000);camera.lookAt(0,0,0);
  scene.add(new THREE.HemisphereLight(0xffffff,0x658b88,2.5));const light=new THREE.DirectionalLight(0xfff4df,2.7);light.position.set(-300,350,700);scene.add(light);
  const world=new THREE.Group(),overlay=new THREE.Group();scene.add(world,overlay);let signature='',disposed=false,oldWidth=0,oldHeight=0;
  function render(state,phase,time){
   if(disposed)return false;
   if(type==='dna-helix'&&state.flat||type==='rna-translation'&&state.view==='poly')return false;
   const next=JSON.stringify([state,Math.round(phase*160)]);
   if(next!==signature){clear(world);clear(overlay);if(type==='dna-helix')drawDNA(world,overlay,state,phase);else drawRibosome(world,overlay,state,phase);signature=next;}
   const width=canvas.clientWidth||900,height=canvas.clientHeight||520;
   if(width!==oldWidth||height!==oldHeight){
    renderer.setSize(width,height,false);
    const ratio=width/height,halfWidth=Math.max(450,260*ratio),halfHeight=Math.max(260,450/ratio);
    camera.left=-halfWidth;camera.right=halfWidth;camera.top=halfHeight;camera.bottom=-halfHeight;camera.updateProjectionMatrix();oldWidth=width;oldHeight=height;
   }
   renderer.render(scene,camera);return true;
  }
  return {render,dispose(){if(disposed)return;disposed=true;clear(world);clear(overlay);renderer.dispose();activeDevices--;if(!activeDevices)releaseShared();}};
 };
}

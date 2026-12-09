import * as THREE from '../../vendor/three/build/three.module.min.js';
import {unit,jointMotion,sarcomereState} from '../science/chapter1.js';

export function mechanicsFrame(type,state={},phase=0){
 const p=unit(phase);
 return type==='joint-workbench'?jointMotion(state.joint,Number(state.amount)/100*p):sarcomereState(Number(state.level)/100*p,state.calcium,state.atp);
}

/** Original anatomical teaching models. The caller owns the only animation clock. */
export function mountMechanicsDevice({canvas,invalidate=()=>{}},type){
 let renderer;try{const context=canvas.getContext('webgl2',{antialias:true,alpha:false});if(!context)return null;renderer=new THREE.WebGLRenderer({canvas,context,antialias:true});}catch{return null;}
 renderer.setPixelRatio(Math.min(globalThis.devicePixelRatio||1,1.5));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;
 const scene=new THREE.Scene();scene.background=new THREE.Color('#e0e5d9');
 const camera=new THREE.OrthographicCamera(-4.6,4.6,2.8,-2.8,.1,60);
 const ownedMaterials=new Set();
 const material=(color,extra={})=>{const value=new THREE.MeshStandardMaterial({color,roughness:.5,metalness:.02,...extra});ownedMaterials.add(value);return value;};
 const ivory=material('#e9d7ad'),cortex=material('#b9a27b'),cartilage=material('#98bfc1',{roughness:.29}),ligament=material('#e1d2aa'),muscle=material('#b96f7b'),actin=material('#bc6d87'),actinLight=material('#d896a2'),myosin=material('#628ca1'),headMat=material('#d5b35c'),zMat=material('#8a7297');
 const sphere=new THREE.SphereGeometry(1,16,12),cylinder=new THREE.CylinderGeometry(1,1,1,16),box=new THREE.BoxGeometry(1,1,1);
 const mesh=(parent,geometry,mat,x=0,y=0,z=0)=>{const o=new THREE.Mesh(geometry,mat);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;};
 const ellipsoid=(parent,x,y,z,rx,ry,rz,mat=ivory)=>{const o=mesh(parent,sphere,mat,x,y,z);o.scale.set(rx,ry,rz);return o;};
 const rod=(parent,a,b,r,mat)=>{const o=mesh(parent,cylinder,mat);between(o,a,b,r);return o;};
 function between(o,a,b,r){const av=new THREE.Vector3(...a),bv=new THREE.Vector3(...b),delta=bv.clone().sub(av);o.position.copy(av).add(bv).multiplyScalar(.5);o.scale.set(r,Math.max(.0001,delta.length()),r);o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());}
 const curve=(parent,points,r,mat)=>mesh(parent,new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points.map(v=>new THREE.Vector3(...v))),32,r,8,false),mat);
 const text=(value,x,y,z,width=2.2,size=29)=>{const c=document.createElement('canvas');c.width=768;c.height=110;const ctx=c.getContext('2d');ctx.fillStyle='#eff2e8ee';ctx.fillRect(0,0,768,110);ctx.fillStyle='#304d51';ctx.font=`bold ${size*2}px Arial`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(value,384,57,734);const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;const o=new THREE.Sprite(new THREE.SpriteMaterial({map:texture,depthTest:false,toneMapped:false}));o.position.set(x,y,z);o.scale.set(width,width*110/768,1);o.renderOrder=10;scene.add(o);return o;};
 const ground=mesh(scene,box,material('#c8d0bc'),0,-2.25,0);ground.scale.set(12,.15,7);ground.receiveShadow=true;
 const light=new THREE.DirectionalLight('#fff1d7',3.1);light.position.set(-4,7,7);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-6,right:6,top:6,bottom:-5});scene.add(light,new THREE.HemisphereLight('#f4faf0','#809183',2));const fill=new THREE.DirectionalLight('#d2edfa',1.1);fill.position.set(5,3,-4);scene.add(fill);
 const title=text(type==='joint-workbench'?'العظام والأربطة وأسطح الانزلاق':'قطعة عضلية بين خطي Z',0,2.4,.2,5.5,27);
 const subtitle=text('أبعاد وحركة تعليمية نسبية',0,-2.05,1.4,4.7,24);
 let update;
 if(type==='joint-workbench'){
  const hinge=new THREE.Group(),ball=new THREE.Group(),fixed=new THREE.Group(),disc=new THREE.Group();scene.add(hinge,ball,fixed,disc);
  // Long-bone shafts have flared epiphyses, paired condyles and a cortical shell.
  function bone(parent,length=1.65,down=false){const profile=[[0,0],[.16,0],[.29,.09],[.31,.22],[.2,.41],[.13,.65],[.12,length-.41],[.2,length-.18],[.29,length-.07],[.25,length],[0,length]].map(([r,y])=>new THREE.Vector2(r,down?-y:y));const o=mesh(parent,new THREE.LatheGeometry(profile,32),ivory);for(let i=0;i<7;i++){const a=i/7*Math.PI*2;curve(parent,[[Math.cos(a)*.2,(down?-1:1)*.3,Math.sin(a)*.2],[Math.cos(a)*.123,(down?-1:1)*length*.5,Math.sin(a)*.123],[Math.cos(a)*.2,(down?-1:1)*(length-.15),Math.sin(a)*.2]],.006,cortex);}return o;}
  const proximal=new THREE.Group();proximal.position.set(-.65,.26,0);hinge.add(proximal);bone(proximal,1.65);ellipsoid(proximal,-.17,-.03,0,.26,.24,.32);ellipsoid(proximal,.17,-.03,0,.26,.24,.32);ellipsoid(proximal,-.17,-.19,0,.255,.07,.32,cartilage);ellipsoid(proximal,.17,-.19,0,.255,.07,.32,cartilage);
  const distal=new THREE.Group();distal.position.set(-.65,-.1,0);hinge.add(distal);bone(distal,1.65,true);ellipsoid(distal,0,.02,0,.39,.13,.34,cartilage);rod(distal,[.42,-.16,-.05],[.35,-1.62,-.05],.075,ivory);
  const hingeBands=Array.from({length:8},(_,i)=>rod(hinge,[0,0,0],[0,1,0],.022,ligament));
  const muscleBelly=ellipsoid(hinge,-1.25,1.11,.15,.22,.64,.21,muscle),tendon=rod(hinge,[-1.23,.58,.15],[-.7,-.5,.4],.055,ligament);
  const hingeLabels=[text('عظم علوي',-2.3,1.5,.3,1.4),text('غضروف وسائل زلالي',1.45,.6,.5,2.4),text('أربطة: عظم إلى عظم',1.5,-.05,.5,2.4),text('وتر: عضلة إلى عظم',1.5,-.65,.5,2.4)];
  const ballLabels=[text('رأس كروي داخل تجويف',1.6,1.1,.5,2.8),text('غضروف يبطن السطح',1.6,.55,.5,2.7),text('حركة في أكثر من اتجاه',1.6,-.05,.5,2.8)];
  const fixedLabels=[text('اتصال ليفي مسنن ثابت',0,1.75,.5,3.7)];
  const discLabels=[text('غضروف بين جسمي فقرتين',2.2,.1,.5,2.7),text('حركة محدودة ومكبرة',2.2,-.6,.5,2.7)];
  const socket=mesh(ball,new THREE.SphereGeometry(.57,28,20,Math.PI*.3,Math.PI*1.25,.35,Math.PI*.78),ivory,-.68,.45,0);socket.material=ivory.clone();socket.material.side=THREE.DoubleSide;socket.rotation.z=-.65;
  const socketLining=mesh(ball,new THREE.SphereGeometry(.51,28,20,Math.PI*.3,Math.PI*1.25,.35,Math.PI*.78),cartilage,-.68,.45,.015);socketLining.material=cartilage.clone();socketLining.material.side=THREE.DoubleSide;socketLining.rotation.copy(socket.rotation);
  const humerus=new THREE.Group();humerus.position.set(-.55,.43,.04);ball.add(humerus);ellipsoid(humerus,0,0,0,.38,.38,.38);rod(humerus,[.16,-.25,0],[.42,-.65,0],.17,ivory);const shaft=new THREE.Group();shaft.position.set(.42,-.55,0);humerus.add(shaft);bone(shaft,1.55,true);
  const ballBands=Array.from({length:6},()=>rod(ball,[0,0,0],[0,1,0],.025,ligament));
  for(let sign of[-1,1]){const shape=new THREE.Shape();shape.moveTo(sign<0?-2.2:.05,-.85);if(sign<0){shape.lineTo(-.12,-.85);for(let i=0;i<11;i++)shape.lineTo(i%2?.04:-.16,-.85+i*.17);shape.lineTo(-2.2,1);}else{for(let i=0;i<11;i++)shape.lineTo(i%2?.08:-.12,-.85+i*.17);shape.lineTo(2.15,1);shape.lineTo(2.15,-.85);}shape.closePath();const m=mesh(fixed,new THREE.ExtrudeGeometry(shape,{depth:.24,bevelEnabled:true,bevelSize:.07,bevelThickness:.06,bevelSegments:2,steps:1}),ivory);}
  const vertebraTop=ellipsoid(disc,0,.67,0,.8,.39,.56),vertebraBottom=ellipsoid(disc,0,-.5,0,.8,.39,.56);ellipsoid(disc,0,.06,0,.76,.16,.53,cartilage);for(let i=0;i<7;i++){const r=.6+i*.02;const ring=mesh(disc,new THREE.TorusGeometry(r,.013,6,40),ligament,0,.06,0);ring.rotation.x=Math.PI/2;ring.scale.y=.7;}
  update=(state,phase)=>{
   const f=mechanicsFrame(type,state,phase),kind=state.joint;hinge.visible=kind==='hinge';ball.visible=kind==='ball';fixed.visible=kind==='fibrous';disc.visible=kind==='cartilage';
   for(const [labels,visible]of[[hingeLabels,hinge.visible],[ballLabels,ball.visible],[fixedLabels,fixed.visible],[discLabels,disc.visible]])labels.forEach(o=>o.visible=visible);
   distal.rotation.z=f.flexion*Math.PI/180;distal.updateMatrixWorld(true);const point=(x,y,z)=>distal.localToWorld(new THREE.Vector3(x,y,z)).toArray();
   for(let i=0;i<hingeBands.length;i++){const side=i<4?-1:1,z=-.21+(i%4)*.14;between(hingeBands[i],[-.65+side*.34,.4,z],point(side*.29,-.32,z),state.highlight==='ligament'?.03:.017);hingeBands[i].material.color.set(state.highlight==='ligament'?'#d9bc71':'#d2c7aa');}
   between(tendon,[-1.23,.58,.15],point(-.12,-.49,.38),state.highlight==='tendon'?.065:.045);muscleBelly.scale.x=state.highlight==='tendon'?.25:.22;
   humerus.rotation.z=f.flexion*Math.PI/180*.65;humerus.rotation.x=f.rotation*Math.PI/180;humerus.updateMatrixWorld(true);
   ballBands.forEach((o,i)=>{const a=(i/5-.5)*1.5;const target=humerus.localToWorld(new THREE.Vector3(.1,-.38,Math.sin(a)*.25));between(o,[-.93,.68+Math.cos(a)*.25,Math.sin(a)*.35],target.toArray(),.025);});
   vertebraTop.rotation.z=-f.flexion*Math.PI/360;vertebraBottom.rotation.z=f.flexion*Math.PI/360;
   canvas.dataset.bio12Joint=kind;canvas.dataset.flexion=f.flexion.toFixed(5);canvas.dataset.rotation=f.rotation.toFixed(5);
  };
 }else{
  const k=1.6,rows=[[-.65,0],[-.22,.28],[.22,-.28],[.65,0]],left=new THREE.Group(),right=new THREE.Group();scene.add(left,right);
  const leftZ=mesh(scene,box,zMat),rightZ=mesh(scene,box,zMat);for(const o of[leftZ,rightZ])o.scale.set(.075,1.95,.85);
  const bandMat=material('#547c91',{transparent:true,opacity:.09,depthWrite:false}),hMat=material('#dec77f',{transparent:true,opacity:.13,depthWrite:false});
  const bandA=mesh(scene,box,bandMat),bandH=mesh(scene,box,hMat);bandA.scale.set(1.6*k,1.85,.8);bandH.scale.set(1,1.85,.82);
  const heads=[];rows.forEach(([y,z],row)=>{
   const thick=rod(scene,[-1.6*k/2,y,z],[1.6*k/2,y,z],.052,myosin);thick.name='fixed-thick-filament';
   for(let side of[-1,1]){
    const group=side<0?left:right;
    for(let i=0;i<=24;i++){const x=side<0?i/24*k:-i/24*k;for(const strand of[-1,1])ellipsoid(group,x,y+.11+strand*Math.sin(i*.84)*.025,z+strand*Math.cos(i*.84)*.04,.037,.037,.037,i%2?actin:actinLight);}
   }
   for(let i=0;i<15;i++){const x=-1.6*k/2+.08+i*(1.6*k-.16)/14;heads.push({row,x,y,z,shaft:rod(scene,[x,y,z],[x+.04,y+.08,z],.016,headMat),tip:ellipsoid(scene,x,y+.11,z,.036,.026,.026,headMat)});}
  });
  text('Z',-2.8,1.45,.4,.55);text('Z',2.8,1.45,.4,.55);text('أكتين: خيطان من خرز متداخل',-1.8,-1.35,.7,3.1,25);text('ميوسين ورؤوس الروابط',1.85,-1.35,.7,2.8,25);text('A ثابتة الطول',0,1.67,.4,2.3,25);
  update=(state,phase,time)=>{
   const f=mechanicsFrame(type,state,phase),lz=-f.length*k/2,rz=-lz;left.position.x=lz;right.position.x=rz;leftZ.position.x=lz;rightZ.position.x=rz;bandH.scale.x=Math.max(.0001,f.H*k);bandH.visible=f.H>.001;
   heads.forEach((h,i)=>{const overlapped=Math.abs(h.x)>=f.H*k/2+.02,active=f.activation>0&&overlapped;const offset=(h.x<0?1:-1)*(.04+(active?.025*Math.sin(time*3+i):0));between(h.shaft,[h.x,h.y,h.z],[h.x+offset,h.y+.105,h.z+.01],.016);h.tip.position.set(h.x+offset,h.y+.105,h.z+.01);h.shaft.visible=h.tip.visible=overlapped;h.tip.material.color.set(active?'#d8b45d':'#a7a99c');});
   canvas.dataset.bio12Scene='sarcomere';canvas.dataset.zDistance=f.length.toFixed(5);canvas.dataset.thinLength=f.thin.toFixed(5);canvas.dataset.thickLength=f.thick.toFixed(5);canvas.dataset.bandA=f.A.toFixed(5);canvas.dataset.bandH=f.H.toFixed(5);
  };
 }
 let alive=true,lost=false;const onLost=event=>{event.preventDefault();if(lost||!alive)return;lost=true;queueMicrotask(()=>{if(alive)invalidate();});};canvas.addEventListener('webglcontextlost',onLost);
 return {render(state,phase=0,time=0){if(!alive||lost||renderer.getContext().isContextLost?.())return false;update(state,phase,Number.isFinite(time)?time:0);const dark=document.documentElement.dataset.theme==='dark';scene.background.set(dark?'#283c40':'#e0e5d9');const w=Math.max(1,canvas.clientWidth||900),h=Math.max(1,canvas.clientHeight||520),aspect=w/h,halfW=Math.max(4.3,2.65*aspect),halfH=halfW/aspect;renderer.setSize(w,h,false);Object.assign(camera,{left:-halfW,right:halfW,top:halfH,bottom:-halfH});camera.position.set(.1,1.2,10);camera.lookAt(0,.1,0);camera.updateProjectionMatrix();renderer.render(scene,camera);return true;},dispose(){if(!alive)return;alive=false;canvas.removeEventListener('webglcontextlost',onLost);const geometries=new Set([sphere,cylinder,box]),materials=new Set(ownedMaterials),textures=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);for(const m of Array.isArray(o.material)?o.material:o.material?[o.material]:[]){materials.add(m);for(const value of Object.values(m))if(value?.isTexture)textures.add(value);}});geometries.forEach(g=>g.dispose());textures.forEach(t=>t.dispose());materials.forEach(m=>m.dispose());renderer.dispose();}};
}

// All continuous inputs and outputs are dimensionless teaching proportions.
export function unit(value) { const n=Number(value); return Number.isFinite(n)?Math.min(1,Math.max(0,n)):0; }
export function supportTissue(kind) {
 const entries={epidermis:{deposit:'كيوتين',role:'تقليل فقد الماء من البشرة',strength:0.35},cork:{deposit:'سوبرين',role:'طبقة فلينية تقلل نفاذ الماء',strength:0.45},collenchyma:{deposit:'سليلوز',role:'تغلظ يدعم الأجزاء النامية',strength:0.65},sclerenchyma:{deposit:'لجنين',role:'جدر مغلظة قوية',strength:1},xylem:{deposit:'لجنين',role:'دعم الجدار في نسيج الخشب',strength:1}};
 return {...(entries[kind]||entries.epidermis)};
}
export function axialInventory() {return {vertebrae:[7,12,5,5,4],vertebralTotal:33,cranial:8,facial:14,ribPairs:12,floatingPairs:2,skeletonBones:206};}
export function limbInventory(limb='upper') {return limb==='lower'?{proximal:'فخذ',paired:['قصبة','شظية'],wrist:7,palm:5,phalanges:14}:{proximal:'عضد',paired:['زند','كعبرة'],wrist:8,palm:5,phalanges:14};}
export function jointMotion(kind,amount) {const a=unit(amount);return {flexion:kind==='fibrous'?0:kind==='cartilage'?a*7:a*110,rotation:kind==='ball'?a*45:0,kind};}
export function plantMovement(kind,phase,contact=true) {const p=unit(phase);return {coil:kind==='tendril'&&contact?p:0,shortening:kind==='root'?0.3*p:0,fold:kind==='touch'?p:kind==='sleep'?p*0.8:0,supported:kind==='tendril'&&contact&&p>0.75};}
export function streamingPoint(phase,index=0) {const theta=(Number(phase)||0)*Math.PI*2+(Number(index)||0)*Math.PI/6;return {x:Math.cos(theta),y:Math.sin(theta),angle:theta};}
export function sarcomereState(activation,calcium=true,atp=true) {
 const a=calcium&&atp?unit(activation):0, length=3-0.9*a, thick=1.6, thin=1;
 return {activation:a,length,thick,thin,A:thick,I:length-thick,H:Math.max(0,length-2*thin),overlap:(2*thin+thick-length)/2,Zdistance:length};
}
export function neuromuscularState(phase,{stimulus=true,calcium=true,enzyme=true}={}) {
 const p=unit(phase); let stage=!stimulus?'rest':p<0.18?'impulse':!calcium?'blocked':p<0.4?'release':p<0.62?'depolarize':p<0.8?'contract':enzyme?'recover':'persistent';
 return {stage,released:stimulus&&calcium&&p>=0.18&&(!enzyme||p<0.8),sodiumEntry:stimulus&&calcium&&p>=0.4&&(!enzyme||p<0.8),ready:!stimulus||(enzyme&&p>=0.8),polarity:stimulus&&calcium&&p>=0.4&&(!enzyme||p<0.8)?'داخل موجب / خارج سالب':'داخل سالب / خارج موجب'};
}
export function fatigueState(effort,oxygen,rest=0) {const e=unit(effort),o=unit(oxygen),r=unit(rest);const deficit=Math.max(0,e-o)*(1-r);return {deficit,lactate:deficit,availableATP:unit(1-deficit),recovery:r,canRelax:1-deficit>0};}

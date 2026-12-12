// Display phases only; these are not measured test durations or forces.
const clamp=value=>Math.max(0,Math.min(1,Number(value)||0));
export function mineralContactFrame(test,phase,{marked=true}={}){
 const p=clamp(phase),approach=clamp(p/.25),travel=clamp((p-.25)/.6),lift=clamp((p-.85)/.15);
 const physical=['streak','scratch'].includes(test),contact=physical&&p>=.25&&p<.85;
 return{phase:p,approach,travel,lift,contact,trace:physical&&marked&&travel>0,audioContact:contact?test:null};
}

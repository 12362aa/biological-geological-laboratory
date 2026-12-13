import fauna from "./fauna.js";
import micro4 from "./micro4.js";
import freshwater from "./freshwater.js";
import fungi4 from "./fungi4.js";
import hive from "./hive.js";
import algae from "./algae.js";
import life from "./life.js";
export default A=>{
const registry={fauna,micro4,freshwater,fungi4,hive,algae,life}, modules={};
return (v,p,t,i)=>{
let m=i===2||i>=57&&i<=59?'fauna':i>=7&&i<=11?'micro4':i>=12&&i<=21?'freshwater':i>=22&&i<=26?'fungi4':i>=27&&i<=38&&i!==33?'hive':i>=45&&i<=52?'algae':'life';
(modules[m]??=registry[m](A))(v,p,t,i);
}}

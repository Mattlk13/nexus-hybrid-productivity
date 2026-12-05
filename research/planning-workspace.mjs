// Local synthetic planning board; no synchronization or inference.
const kinds=['current','alternative','wildcard'];
export function createPlanningBoard(){
 const paths=new Map();
 return Object.freeze({
  put({kind,title,milestones,experiment,ratings}={}){
   if(!kinds.includes(kind)||typeof title!=='string'||!title.trim()||title.length>120||!Array.isArray(milestones)||milestones.length!==5||milestones.some(s=>typeof s!=='string'||!s.trim()||s.length>240)||typeof experiment!=='string'||!experiment.trim()||experiment.length>240)throw Error('invalid five-year plan');
   const keys=['interest','resources','confidence','fit'];
   if(!ratings||Object.keys(ratings).length!==4||keys.some(k=>!Number.isInteger(ratings[k])||ratings[k]<1||ratings[k]>5))throw Error('invalid ratings');
   paths.set(kind,{kind,title,milestones:[...milestones],experiment,ratings:Object.fromEntries(keys.map(k=>[k,ratings[k]]))});
  },
  view(){return {paths:kinds.filter(k=>paths.has(k)).map(k=>structuredClone(paths.get(k))),missing:kinds.filter(k=>!paths.has(k)),choiceRequired:true};},
  clear(){paths.clear();}
 });
}

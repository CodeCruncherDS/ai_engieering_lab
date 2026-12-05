import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "dataVersion": "42",
  "nextDataVersion": "42",
  "learningRate": 0.01,
  "nextLearningRate": 0.02,
  "image": "trainer@sha256:demo-a",
  "nextImage": "trainer@sha256:demo-a",
  "cache": true
};
export const alternate={
  "nextDataVersion": "43"
};
export function run(p=defaults){
const lr=num(p.learningRate,.000001,1),lr2=num(p.nextLearningRate,.000001,1);const cache=new Map(),rows=[];let compute=0,hits=0;const tasks=[['Prepare',[],4],['Train',['Prepare'],10],['Evaluate',['Train'],3],['Register',['Evaluate'],1]];const edges=tasks.flatMap(([id,deps])=>deps.map(d=>[d,id]));function execute(label,data,rate,image){const out={},nodes=[];for(const [id,deps,duration] of tasks){const params=id==='Prepare'?[data]:id==='Train'?[rate,image]:[];const key=JSON.stringify([id,'component-v1',params,deps.map(d=>out[d])]);const can=p.cache===true&&id!=='Register',hit=can&&cache.has(key);if(hit){out[id]=cache.get(key);if(label==='Second')hits++}else{out[id]='artifact-'+fingerprint(key);if(can)cache.set(key,out[id]);if(label==='Second')compute+=duration}rows.push([label,id,hit?'cached':'executed',out[id],hit?0:duration]);nodes.push({id,state:hit?'cached':'success'})}return dagFrame(label+' pipeline',nodes,edges,'Green tasks execute; blue tasks reuse cached artifacts. Register always executes.')};const first=execute('Baseline',String(p.dataVersion),lr,String(p.image)),second=execute('Second',String(p.nextDataVersion),lr2,String(p.nextImage));return result([first,frame('Baseline artifact lineage',['Run','Component','State','Artifact ID','Compute'],rows.slice(0,4),'table','A cache record connects declared inputs to output identity.'),second,frame('Second-run cache decisions',['Run','Component','State','Artifact ID','Compute'],rows.slice(4),'table','A changed upstream artifact invalidates its downstream keys.'),frame('Compute work comparison',['Execution','Task-time units'],[['Baseline',18],['Second',compute]],'bars','Total task work, not elapsed wall time.')],{cacheHits:hits,secondCompute:compute,savedCompute:18-compute});
}

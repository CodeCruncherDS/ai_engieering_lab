import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "layers": [
    {
      "name": "Base",
      "input": "python@digestA",
      "sizeMB": 120,
      "seconds": 5
    },
    {
      "name": "Dependencies",
      "input": "lock-v1",
      "sizeMB": 220,
      "seconds": 40
    },
    {
      "name": "Service",
      "input": "git-v1",
      "sizeMB": 12,
      "seconds": 4
    },
    {
      "name": "Model",
      "input": "model-v1",
      "sizeMB": 80,
      "seconds": 8
    }
  ],
  "changedLayer": "Service",
  "newInput": "git-v2",
  "cache": true
};
export const alternate={
  "changedLayer": "Dependencies",
  "newInput": "lock-v2"
};
export function run(p=defaults){
const a=array(p.layers,1,15);if(new Set(a.map(x=>x.name)).size!==a.length||!a.some(x=>x.name===p.changedLayer))throw Error('Layer names must be unique; changed layer must exist');let prev='root',cache=new Set(),base=[];for(const l of a){num(l.sizeMB,0,100000);num(l.seconds,0,100000);const key=fingerprint([prev,l.name,l.input]);cache.add(key);base.push([l.name,key,l.sizeMB,l.seconds]);prev=key}prev='root';let hits=0,seconds=0;const rebuild=a.map(l=>{const key=fingerprint([prev,l.name,l.name===p.changedLayer?p.newInput:l.input]),hit=p.cache===true&&cache.has(key);prev=key;if(hit)hits++;else seconds+=l.seconds;return [l.name,hit?'cached':'rebuilt',l.sizeMB,hit?0:l.seconds,key]});return result([frame('Original image stack',['Layer','Key','MB','Build s'],base,'layers','Layer keys are chained to their parent state.'),frame('Changed build input',['Layer','Old','New'],[[p.changedLayer,a.find(x=>x.name===p.changedLayer).input,p.newInput]],'table','A change alters this layer’s key and its descendants.'),frame('Second image stack',['Layer','State','MB','Build s','Key'],rebuild,'layers','Cache hits reuse the existing layer; downstream misses rebuild.'),frame('Build work',['Build','Seconds'],[['Clean',a.reduce((s,x)=>s+x.seconds,0)],['Incremental',seconds]],'bars','Estimated sequential build time, not a real container build.')],{cacheHits:hits,rebuildSeconds:seconds,imageMB:a.reduce((s,x)=>s+x.sizeMB,0),newImageFingerprint:prev});
}

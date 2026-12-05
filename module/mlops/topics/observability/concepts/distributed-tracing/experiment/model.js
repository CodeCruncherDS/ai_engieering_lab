import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "tasks": [
    {
      "id": "gateway",
      "duration": 2,
      "deps": []
    },
    {
      "id": "features",
      "duration": 8,
      "deps": [
        "gateway"
      ]
    },
    {
      "id": "auth",
      "duration": 3,
      "deps": [
        "gateway"
      ]
    },
    {
      "id": "predict",
      "duration": 5,
      "deps": [
        "features",
        "auth"
      ]
    }
  ]
};
export const alternate={
  "tasks": [
    {
      "id": "gateway",
      "duration": 2,
      "deps": []
    },
    {
      "id": "features",
      "duration": 3,
      "deps": [
        "gateway"
      ]
    },
    {
      "id": "auth",
      "duration": 8,
      "deps": [
        "gateway"
      ]
    },
    {
      "id": "predict",
      "duration": 5,
      "deps": [
        "features",
        "auth"
      ]
    }
  ]
};
export function run(p=defaults){
const a=array(p.tasks,1,20);for(const t of a){if(!t||typeof t.id!=="string"||!t.id||!Array.isArray(t.deps)||t.deps.some(d=>typeof d!=="string"))throw Error("Use tasks with id, duration and deps");}const q=schedule(a,12),map=new Map(a.map(t=>[t.id,t])),memo=new Map();function path(id){if(memo.has(id))return memo.get(id);const t=map.get(id),best=t.deps.map(path).sort((a,b)=>b.duration-a.duration)[0]||{duration:0,ids:[]};const v={duration:best.duration+t.duration,ids:[...best.ids,id]};memo.set(id,v);return v}const best=a.map(t=>path(t.id)).sort((a,b)=>b.duration-a.duration)[0];return result([...q.frames,timeline('Span dependency timeline',q.intervals,'Independent branches overlap.')],{criticalPath:best.ids,criticalDuration:best.duration,sumDurations:a.reduce((s,t)=>s+t.duration,0),scheduledElapsed:q.time});
}

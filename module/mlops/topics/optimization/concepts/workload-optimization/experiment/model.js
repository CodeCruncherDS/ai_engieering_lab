import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "samples": 360000,
  "deadlineSeconds": 3600,
  "options": [
    [
      "CPU",
      50,
      0.4
    ],
    [
      "GPU",
      250,
      2
    ],
    [
      "Optimized GPU",
      500,
      2.4
    ]
  ]
};
export const alternate={
  "deadlineSeconds": 600
};
export function run(p=defaults){
const n=int(p.samples,1,1e9),deadline=num(p.deadlineSeconds,1,1e9);array(p.options,1,30);const rows=p.options.map(([name,rate,cost])=>{validStrings([name]);num(rate,.001,1e9);num(cost,0,1e6);const time=n/rate;return [name,round(time,6),round(time*cost/3600,6),time<=deadline?'eligible':'late']});const best=rows.filter(r=>r[3]==='eligible').sort((a,b)=>a[2]-b[2]||a[1]-b[1])[0];return report('Candidate workloads',['Option','Seconds','Cost','Deadline'],rows,{selected:best?.[0]??null,cost:best?.[2]??null,eligible:rows.filter(r=>r[3]==='eligible').length});
}

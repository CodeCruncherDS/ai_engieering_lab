import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "records": [
    [
      200,
      30
    ],
    [
      200,
      80
    ],
    [
      500,
      20
    ],
    [
      200,
      130
    ],
    [
      200,
      20
    ]
  ],
  "latencyBudget": 100,
  "target": 0.8
};
export const alternate={
  "latencyBudget": 150
};
export function run(p=defaults){
const lim=num(p.latencyBudget,0,1e9),target=num(p.target,0,1),a=array(p.records,1,100),rows=a.map((r,i)=>{if(!Array.isArray(r)||r.length!==2)throw Error('Use [status,latency]');const s=int(r[0],100,599),l=num(r[1],0,1e9);return [i,s,l,s>=200&&s<300&&l<=lim?'good':'bad']});const good=rows.filter(r=>r[3]==='good').length,sli=good/rows.length;return report('Eligible request classification',['Request','Status','Latency','SLI classification'],rows,{sli:round(sli),compliant:sli+1e-12>=target,bad:rows.length-good,allowedBad:Math.floor((1-target)*rows.length+1e-9)});
}

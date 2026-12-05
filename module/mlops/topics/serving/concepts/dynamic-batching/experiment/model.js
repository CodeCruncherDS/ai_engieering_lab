import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "arrivals": [
    0,
    1,
    2,
    3,
    8,
    9,
    10,
    20
  ],
  "maxBatch": 4,
  "maxWait": 4,
  "overhead": 2,
  "perItem": 1
};
export const alternate={
  "maxWait": 10,
  "maxBatch": 8
};
export function run(p=defaults){
const a=array(p.arrivals,1,100).map(v=>num(v,0,1e6));if(a.some((v,i)=>i&&v<a[i-1]))throw Error('Sort arrivals');const b=int(p.maxBatch,1,32),wait=num(p.maxWait,0,1e4),o=num(p.overhead,0,1e4),s=num(p.perItem,.001,1e4);let i=0,free=0,rows=[],lat=[];while(i<a.length){let j=i+1;const deadline=Math.max(a[i]+wait,free);while(j<a.length&&j-i<b&&a[j]<=deadline)j++;const dispatch=Math.max(free,j-i===b?a[j-1]:a[i]+wait),end=dispatch+o+(j-i)*s;for(let k=i;k<j;k++)lat.push(end-a[k]);rows.push([rows.length+1,j-i,dispatch,end]);free=end;i=j}return report('Batch dispatch',['Batch','Size','Dispatch','Complete'],rows,{batches:rows.length,p95:percentile(lat,.95),throughput:round(a.length/(free-a[0]))});
}

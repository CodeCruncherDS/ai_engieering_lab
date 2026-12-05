import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "users": 40,
  "weight": 20,
  "seed": 7
};
export const alternate={
  "weight": 60
};
export function run(p=defaults){
const n=int(p.users,1,100),w=num(p.weight,0,100),r=rng(int(p.seed,0,4294967295)),rows=[];for(let i=0;i<n;i++){const bucket=Math.floor(r()*100);rows.push([i,bucket,bucket<w?'candidate':'champion'])}const c=rows.filter(x=>x[2]==='candidate').length;return report('Stable cohort assignment',['User','Bucket','Version'],rows,{candidate:c,champion:n-c,observedWeight:round(100*c/n)});
}

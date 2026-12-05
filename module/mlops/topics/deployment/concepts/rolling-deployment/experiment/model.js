import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "replicas": 4,
  "surge": 1,
  "unavailable": 0,
  "failAt": 0
};
export const alternate={
  "failAt": 2
};
export function run(p=defaults){
const n=int(p.replicas,1,30),s=int(p.surge,0,30),u=int(p.unavailable,0,n),f=int(p.failAt,0,n);if(!s&&!u)throw Error('At least one surge or unavailable slot required');let old=n,ready=0,min=n,rows=[[0,old,ready,n,'initial']],blocked=false;for(let i=1;i<=n;i++){if(!s){old--;min=Math.min(min,old+ready)}if(i===f){rows.push([i,old,ready,old+ready,'blocked']);blocked=true;break}ready++;if(s)old--;rows.push([i,old,ready,old+ready,'ready']);}return report('Replica replacement',['Step','Old ready','New ready','Available','State'],rows,{completed:!blocked,newReady:ready,minAvailable:min,availabilityInvariant:min>=n-u});
}

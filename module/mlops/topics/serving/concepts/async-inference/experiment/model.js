import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "jobs": 12,
  "workers": 3,
  "service": 2,
  "failEvery": 4,
  "retries": 1
};
export const alternate={
  "retries": 0
};
export function run(p=defaults){
const n=int(p.jobs,1,100),w=int(p.workers,1,32),s=num(p.service,1,100),f=int(p.failEvery,1,100),r=int(p.retries,0,1),free=Array(w).fill(0),rows=[];let done=0,attempts=0;for(let i=1;i<=n;i++){const j=free.indexOf(Math.min(...free)),start=free[j],bad=i%f===0,a=1+(bad?r:0);free[j]+=a*s;attempts+=a;done+=!bad||r?1:0;rows.push([i,j,a,start,free[j],!bad||r?'completed':'dead letter'])}return report('Durable jobs',['Job','Worker','Attempts','Start','End','State'],rows,{completed:done,deadLetter:n-done,attempts,makespan:Math.max(...free)});
}

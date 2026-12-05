import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "total": 10000,
  "weights": [
    5,
    25,
    50,
    100
  ],
  "championError": 0.01,
  "candidateError": 0.015,
  "maxError": 0.02,
  "minRequests": 200
};
export const alternate={
  "candidateError": 0.08
};
export function run(p=defaults){
const n=int(p.total,1,1e7),a=num(p.championError,0,1),b=num(p.candidateError,0,1),threshold=num(p.maxError,0,1),min=int(p.minRequests,1,1e7),rows=[];let decision='hold',last=0;for(const w of array(p.weights,1,20)){num(w,0,100);if(w<last)throw Error('Use nondecreasing rollout weights');const c=Math.round(n*w/100),e=(a*(n-c)+b*c)/n;decision=c<min?'hold':b>threshold?'rollback':'advance';rows.push([w,c,round(e),decision]);last=w;if(decision!=='advance')break}return report('Progressive release',['Candidate %','Requests','Expected error rate','Decision'],rows,{decision,promoted:decision==='advance'&&last===100,finalWeight:decision==='rollback'?0:last});
}

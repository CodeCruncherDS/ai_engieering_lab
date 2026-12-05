import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "outcomes": [
    false,
    false,
    true
  ],
  "baseMs": 100,
  "capMs": 800,
  "attemptMs": 50,
  "deadlineMs": 1000,
  "maxAttempts": 4,
  "seed": 7
};
export const alternate={
  "deadlineMs": 120
};
export function run(p=defaults){
const n=int(p.maxAttempts,1,10),base=num(p.baseMs,1,1e6),cap=num(p.capMs,base,1e7),cost=num(p.attemptMs,1,1e6),deadline=num(p.deadlineMs,1,1e8),random=rng(p.seed);array(p.outcomes,1,10).forEach(truth);let t=0,attempts=0,success=false;const rows=[];for(let i=0;i<n;i++){const wait=i?Math.floor(random()*Math.min(cap,base*2**(i-1))):0;if(t+wait+cost>deadline)break;t+=wait;attempts++;t+=cost;success=p.outcomes[i]===true;rows.push([attempts,wait,t,success?'success':'failure']);if(success)break}return report('Retry attempts',['Attempt','Wait ms','Elapsed ms','State'],rows,{attempts,success,elapsedMs:t},'Full jitter samples uniformly below the capped exponential delay; the deadline includes attempt time.');
}

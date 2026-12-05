import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "offlineBase": 0.84,
  "offlineCandidate": 0.88,
  "minDelta": 0.02,
  "requests": 2000,
  "errors": 12,
  "maxError": 0.01,
  "minRequests": 1000
};
export const alternate={
  "errors": 40
};
export function run(p=defaults){
const b=num(p.offlineBase,0,1),c=num(p.offlineCandidate,0,1),d=num(p.minDelta,0,1),n=int(p.requests,1,1000000),e=int(p.errors,0,n),m=int(p.minRequests,1,1000000),lim=num(p.maxError,0,1),checks=[['Offline gain',c-b+1e-10>=d],['Online sample',n>=m],['Online error',e/n<=lim]];return report('Release evidence',['Gate','Pass'],checks,{offlineDelta:round(c-b,6),onlineError:ratio(e,n),eligible:checks.every(x=>x[1])});
}

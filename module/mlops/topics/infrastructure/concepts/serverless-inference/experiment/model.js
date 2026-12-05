import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "burst": 15,
  "warm": 10,
  "limit": 20,
  "initMs": 800,
  "executionMs": 100
};
export const alternate={
  "burst": 35
};
export function run(p=defaults){
const b=int(p.burst,1,1000),l=int(p.limit,1,1000),w=int(p.warm,0,l),i=num(p.initMs,0,60000),e=num(p.executionMs,1,60000),accepted=Math.min(b,l),warm=Math.min(w,accepted),cold=accepted-warm;return report('Single-burst allocation',['Class','Requests','Latency ms'],[['Warm',warm,e],['Cold',cold,i+e],['Throttled',b-accepted,null]],{accepted,cold,throttled:b-accepted,maxMs:cold?i+e:e});
}

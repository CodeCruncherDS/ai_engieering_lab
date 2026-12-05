import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "modelMB": 700,
  "runtimeMB": 200,
  "activationMB": 100,
  "concurrency": 6,
  "limitMB": 1600
};
export const alternate={
  "concurrency": 10
};
export function run(p=defaults){
const base=num(p.modelMB,0,1e6)+num(p.runtimeMB,0,1e6),a=num(p.activationMB,.001,1e6),n=int(p.concurrency,1,1000),l=num(p.limitMB,1,1e6),total=base+a*n;return series('Container memory budget',[['Base',base],['Activations',a*n],['Total',total],['Limit',l]],{totalMB:round(total),headroomMB:round(l-total),maxConcurrency:Math.max(0,Math.floor((l-base)/a)),fits:total<=l});
}

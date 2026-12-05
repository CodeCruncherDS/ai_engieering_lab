import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "peakRPS": 800,
  "rpsPerReplica": 100,
  "utilization": 0.8,
  "failureReserve": 1,
  "hourlyRate": 0.7,
  "budget": 9
};
export const alternate={
  "peakRPS": 1200
};
export function run(p=defaults){
const pR=num(p.peakRPS,1,1e7),r=num(p.rpsPerReplica,1,1e6),u=num(p.utilization,.05,1),f=int(p.failureReserve,0,20),c=num(p.hourlyRate,0,10000),b=num(p.budget,0,1e9),n=Math.ceil(pR/(r*u))+f;return series('Capacity and headroom',[['Demand RPS',pR],['After reserve loss',(n-f)*r],['Normal capacity',n*r]],{replicas:n,hourlyCost:round(n*c),withinBudget:n*c<=b,afterLossUtilization:round(pR/((n-f)*r),6)});
}

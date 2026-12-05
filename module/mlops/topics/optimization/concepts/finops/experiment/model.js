import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "compute": 1200,
  "storage": 150,
  "network": 100,
  "operations": 50,
  "predictions": 500000,
  "budget": 1600
};
export const alternate={
  "predictions": 200000,
  "network": 400
};
export function run(p=defaults){
const costs=['compute','storage','network','operations'].map(k=>[k,num(p[k],0,1e9)]),total=costs.reduce((s,r)=>s+r[1],0),n=int(p.predictions,1,1e9),budget=num(p.budget,0,1e9);return series('Cost components',costs,{total:round(total),costPer1000:round(1000*total/n,6),budgetVariance:round(total-budget),withinBudget:total<=budget});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "parameters": 25000000,
  "bits": 8,
  "activationMB": 30,
  "memoryMB": 80
};
export const alternate={
  "bits": 32
};
export function run(p=defaults){
const n=num(p.parameters,1,1e10),b=int(p.bits,1,32),a=num(p.activationMB,0,1e5),m=num(p.memoryMB,1,1e5),weight=n*b/8/1e6;return series('Memory allocation',[['Weights',round(weight)],['Activations',a],['Total',round(weight+a)],['Budget',m]],{fits:weight+a<=m,totalMB:round(weight+a)});
}

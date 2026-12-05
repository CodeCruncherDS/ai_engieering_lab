import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "gflops": 20,
  "mb": 500,
  "tflops": 10,
  "gbps": 200
};
export const alternate={
  "gbps": 50
};
export function run(p=defaults){
const c=num(p.gflops,0,1e6)/num(p.tflops,.001,1e6),m=num(p.mb,0,1e6)/num(p.gbps,.001,1e6);return series('Roofline lower bound',[['Compute ms',c],['Memory ms',m],['Bound ms',Math.max(c,m)]],{lowerBoundMs:round(Math.max(c,m)),bottleneck:c>=m?'compute':'memory'});
}

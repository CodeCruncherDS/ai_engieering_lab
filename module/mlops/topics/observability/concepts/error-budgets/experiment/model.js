import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "slo": 0.999,
  "totalRequests": 1000000,
  "totalBad": 1500,
  "longRequests": 60000,
  "longBad": 1200,
  "shortRequests": 5000,
  "shortBad": 150,
  "burnThreshold": 14.4
};
export const alternate={
  "shortBad": 5
};
export function run(p=defaults){
const slo=num(p.slo,0,.999999999),n=int(p.totalRequests,1,1e9),e=int(p.totalBad,0,n),ln=int(p.longRequests,1,1e9),le=int(p.longBad,0,ln),sn=int(p.shortRequests,1,ln),se=int(p.shortBad,0,sn),budget=(1-slo)*n,l=le/ln/(1-slo),s=se/sn/(1-slo),t=num(p.burnThreshold,0,1e9);if(ln>n||le>e||ln-le>n-e||se>le||sn-se>ln-le)throw Error("Nested windows must have consistent request counts");return report('Budget and burn calculation',['Window','Requests','Bad','Burn rate'],[['Compliance',n,e,round(e/n/(1-slo))],['Long',ln,le,round(l)],['Short',sn,se,round(s)]],{budget:round(budget),remaining:round(budget-e),consumedFraction:round(e/budget),longBurn:round(l),shortBurn:round(s),page:l>t&&s>t});
}

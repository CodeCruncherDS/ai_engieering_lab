import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "arrivals": [
    0,
    1,
    2,
    3,
    4,
    5,
    6,
    7
  ],
  "workers": 2,
  "service": 3,
  "queueLimit": 3
};
export const alternate={
  "workers": 1,
  "queueLimit": 1
};
export function run(p=defaults){
const q=queue(p.arrivals,p.workers,p.service,p.queueLimit);return report('Request execution',['Request','Arrival','Start','End','State'],q.rows,q.metrics);
}

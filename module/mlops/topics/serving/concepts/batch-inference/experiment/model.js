import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "partitions": 12,
  "workers": 4,
  "seconds": 60,
  "rate": 2
};
export const alternate={
  "workers": 2
};
export function run(p=defaults){
const n=int(p.partitions,1,100),w=int(p.workers,1,32),s=num(p.seconds,1,3600),rate=num(p.rate,0,1000);const rows=Array.from({length:n},(_,i)=>[i,i%w,Math.floor(i/w)*s,(Math.floor(i/w)+1)*s]);return report('Partition scheduling',['Partition','Worker','Start','End'],rows,{elapsed:Math.ceil(n/w)*s,cost:round(n*s/3600*rate),partitions:n});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "reference": [
    1,
    2,
    2,
    3,
    4,
    5
  ],
  "current": [
    4,
    5,
    6,
    7,
    8,
    9
  ],
  "threshold": 0.4
};
export const alternate={
  "current": [
    1,
    2,
    2,
    3,
    4,
    5
  ]
};
export function run(p=defaults){
const a=array(p.reference,1,100).map(v=>num(v,-1e9,1e9)),b=array(p.current,1,100).map(v=>num(v,-1e9,1e9)),xs=[...new Set([...a,...b])].sort((x,y)=>x-y);let d=0;const rows=xs.map(x=>{const f=a.filter(v=>v<=x).length/a.length,g=b.filter(v=>v<=x).length/b.length;d=Math.max(d,Math.abs(f-g));return [x,round(f),round(g),round(Math.abs(f-g))]});return report('Empirical cumulative distributions',['Value','Reference CDF','Current CDF','Gap'],rows,{statistic:round(d,6),alert:d>num(p.threshold,0,1),sampleSizes:[a.length,b.length]});
}

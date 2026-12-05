import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "champion": [
    0.1,
    0.2,
    0.6,
    0.8,
    0.4
  ],
  "candidate": [
    0.12,
    0.18,
    0.62,
    0.81,
    0.45
  ],
  "threshold": 0.5,
  "mirrorPercent": 100
};
export const alternate={
  "candidate": [
    0.8,
    0.1,
    0.4,
    0.9,
    0.7
  ]
};
export function run(p=defaults){
const a=paired(p.champion,p.candidate),t=num(p.threshold,0,1),m=num(p.mirrorPercent,0,100),n=Math.floor(a.length*m/100),rows=a.slice(0,n).map(([x,y],i)=>[i,x,y,round(Math.abs(x-y)),(x>=t)!==(y>=t)]);return report('Paired shadow predictions',['Request','Champion','Shadow','Absolute difference','Disagree'],rows,{mirrored:n,mae:n?round(mean(rows.map(r=>r[3]))):null,disagreement:n?round(rows.filter(r=>r[4]).length/n):null,servedBy:'champion'});
}

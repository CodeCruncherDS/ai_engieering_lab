import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "reference": [
    0.1,
    0.2,
    0.3,
    0.6,
    0.7
  ],
  "current": [
    0.4,
    0.6,
    0.7,
    0.8,
    0.9
  ],
  "decision": 0.5,
  "threshold": 0.15
};
export const alternate={
  "current": [
    0.1,
    0.2,
    0.4,
    0.6,
    0.7
  ]
};
export function run(p=defaults){
const a=array(p.reference,1,100).map(v=>num(v,0,1)),b=array(p.current,1,100).map(v=>num(v,0,1)),t=num(p.decision,0,1),d=Math.abs(mean(b)-mean(a)),lim=num(p.threshold,0,1);const rate=x=>x.filter(v=>v>=t).length/x.length;return report('Prediction distribution summary',['Window','Mean score','Positive rate'],[['Reference',round(mean(a)),round(rate(a))],['Current',round(mean(b)),round(rate(b))]],{meanShift:round(d),positiveRateShift:round(rate(b)-rate(a)),alert:d>lim});
}

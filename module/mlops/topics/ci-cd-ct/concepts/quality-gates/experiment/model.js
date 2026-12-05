import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "championMAE": 12,
  "candidateMAE": 10,
  "maxMAE": 11,
  "minGain": 0.05,
  "p95": 80,
  "maxP95": 100,
  "security": true
};
export const alternate={
  "p95": 140
};
export function run(p=defaults){
const a=num(p.championMAE,.000001,1e9),b=num(p.candidateMAE,0,1e9),m=num(p.maxMAE,0,1e9),g=num(p.minGain,-1,1),l=num(p.p95,0,1e7),max=num(p.maxP95,0,1e7);return gate([['Absolute MAE',b<=m],['Relative gain',(a-b)/a>=g],['Latency',l<=max],['Security',p.security===true]]);
}

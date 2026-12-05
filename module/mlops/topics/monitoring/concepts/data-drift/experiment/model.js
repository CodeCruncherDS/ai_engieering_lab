import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "reference": [
    50,
    30,
    20
  ],
  "current": [
    20,
    30,
    50
  ],
  "threshold": 0.2
};
export const alternate={
  "current": [
    45,
    35,
    20
  ]
};
export function run(p=defaults){
const [a,b]=distribution(p.reference,p.current),t=num(p.threshold,0,1),rows=a.map((x,i)=>[i,round(x),round(b[i]),round(Math.abs(x-b[i]))]),tv=rows.length?mean(a.map((x,i)=>Math.abs(x-b[i])))*a.length/2:0;return result([frame('Reference profile',['Bin','Probability'],a.map((v,i)=>[i,round(v)]),'bars'),frame('Current profile',['Bin','Probability'],b.map((v,i)=>[i,round(v)]),'bars'),frame('Total variation contributions',['Bin','Reference','Current','Absolute gap'],rows)],{totalVariation:round(tv),alert:tv>t});
}

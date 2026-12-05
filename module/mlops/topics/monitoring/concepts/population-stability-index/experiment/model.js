import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "reference": [
    50,
    30,
    20,
    0
  ],
  "current": [
    20,
    30,
    40,
    10
  ],
  "epsilon": 0.5,
  "threshold": 0.25
};
export const alternate={
  "current": [
    50,
    30,
    20,
    0
  ]
};
export function run(p=defaults){
const a=array(p.reference,1,100),b=array(p.current,1,100);if(a.length!==b.length)throw Error('Aligned bins required');const e=num(p.epsilon,.000001,1e6),x=prob(a.map(v=>num(v,0,1e9)+e)),y=prob(b.map(v=>num(v,0,1e9)+e));const values=x.map((v,i)=>(y[i]-v)*Math.log(y[i]/v)),psi=values.reduce((s,v)=>s+v,0);return result([frame('Smoothed reference',['Bin','Probability'],x.map((v,i)=>[i,round(v)]),'bars'),frame('Smoothed current',['Bin','Probability'],y.map((v,i)=>[i,round(v)]),'bars'),frame('PSI contributions',['Bin','Contribution'],values.map((v,i)=>[i,round(v)]),'bars')],{psi:round(psi,6),alert:psi>num(p.threshold,0,100)});
}

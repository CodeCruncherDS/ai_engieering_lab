import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "actual": [
    10,
    20,
    30,
    40
  ],
  "predicted": [
    11,
    18,
    32,
    39
  ]
};
export const alternate={
  "predicted": [
    11,
    18,
    32,
    80
  ]
};
export function run(p=defaults){
const y=array(p.actual,2,100).map(x=>num(x,-1e6,1e6)),h=array(p.predicted,2,100).map(x=>num(x,-1e6,1e6));if(y.length!==h.length)throw Error('Aligned arrays required');const e=y.map((v,i)=>h[i]-v),ss=e.reduce((s,x)=>s+x*x,0),mu=mean(y),sst=y.reduce((s,x)=>s+(x-mu)**2,0);return report('Forecast residuals',['Index','Actual','Forecast','Residual'],y.map((v,i)=>[i,v,h[i],round(e[i])]),{mae:round(mean(e.map(Math.abs)),6),rmse:round(Math.sqrt(ss/y.length),6),bias:round(mean(e),6),r2:sst?round(1-ss/sst,6):null});
}

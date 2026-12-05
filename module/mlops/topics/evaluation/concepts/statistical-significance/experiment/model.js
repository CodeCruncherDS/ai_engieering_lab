import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "a": [
    1,
    2,
    3,
    4
  ],
  "b": [
    5,
    6,
    7,
    8
  ],
  "alpha": 0.05,
  "minEffect": 1
};
export const alternate={
  "b": [
    1,
    3,
    5,
    7
  ]
};
export function run(p=defaults){
const m=exactPermutation(p.a,p.b),alpha=num(p.alpha,0,1),effect=num(p.minEffect,0,1e6);return report('Exact assignment enumeration',['Outcome','Count'],[['Extreme',m.extreme],['Other',m.partitions-m.extreme],['All',m.partitions]],{...m,significant:m.pValue<=alpha,practicallyLarge:m.observed>=effect});
}

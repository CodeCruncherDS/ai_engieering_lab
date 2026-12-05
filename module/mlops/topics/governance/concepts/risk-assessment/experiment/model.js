import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "hazards": [
    [
      "bias",
      3,
      4,
      0.75
    ],
    [
      "outage",
      4,
      3,
      0.5
    ],
    [
      "data leak",
      2,
      5,
      0.8
    ]
  ],
  "tolerance": 6
};
export const alternate={
  "hazards": [
    [
      "bias",
      3,
      4,
      0.2
    ],
    [
      "outage",
      4,
      3,
      0.5
    ],
    [
      "data leak",
      2,
      5,
      0.8
    ]
  ]
};
export function run(p=defaults){
const a=array(p.hazards,1,40),tol=num(p.tolerance,0,25);unique(a.map(r=>r[0]));const rows=a.map(([id,l,i,c])=>{validStrings([id]);int(l,1,5);int(i,1,5);num(c,0,1);return [id,l*i,round(l*i*(1-c)),l*i*(1-c)>tol?'escalate':'within']});return report('Risk prioritization',['Hazard','Inherent','Residual','Decision'],rows,{highestResidual:Math.max(...rows.map(r=>r[2])),escalate:rows.filter(r=>r[3]==='escalate').map(r=>r[0]),eligible:rows.every(r=>r[3]==='within')});
}

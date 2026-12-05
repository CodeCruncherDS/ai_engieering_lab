import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "teams": [
    [
      "Fraud",
      300,
      60
    ],
    [
      "Recommendations",
      500,
      30
    ],
    [
      "Forecasting",
      100,
      10
    ]
  ],
  "sharedCost": 600
};
export const alternate={
  "teams": [
    [
      "Fraud",
      300,
      20
    ],
    [
      "Recommendations",
      500,
      70
    ],
    [
      "Forecasting",
      100,
      10
    ]
  ]
};
export function run(p=defaults){
array(p.teams,1,30);const shared=num(p.sharedCost,0,1e9);unique(p.teams.map(r=>r[0]));const totalWeight=p.teams.reduce((s,[name,d,w])=>{validStrings([name]);num(d,0,1e9);return s+num(w,0,1e9)},0);if(!totalWeight)throw Error('Positive total allocation weight required');const rows=p.teams.map(([name,d,w])=>[name,d,round(shared*w/totalWeight,6),round(d+shared*w/totalWeight,6)]);return report('Allocated expenses',['Team','Direct','Allocated shared','Total'],rows,{total:round(p.teams.reduce((s,r)=>s+r[1],shared)),allocatedShared:round(rows.reduce((s,r)=>s+r[2],0),4),teamCosts:Object.fromEntries(rows.map(r=>[r[0],r[3]]))});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "groups": [
    [
      "north",
      90,
      100
    ],
    [
      "south",
      18,
      20
    ],
    [
      "east",
      3,
      10
    ]
  ],
  "minSupport": 10,
  "minAccuracy": 0.8
};
export const alternate={
  "groups": [
    [
      "north",
      90,
      100
    ],
    [
      "south",
      18,
      20
    ],
    [
      "east",
      2,
      3
    ]
  ]
};
export function run(p=defaults){
const a=array(p.groups,1,30),n=int(p.minSupport,1,1e6),t=num(p.minAccuracy,0,1);unique(a.map(r=>r[0]));const rows=a.map(([g,c,k])=>{validStrings([g]);int(k,1,1e6);int(c,0,k);return [g,k,c,ratio(c,k),k<n?'insufficient':c/k<t?'fail':'pass']});const eligible=rows.filter(r=>r[4]!=='insufficient');return report('Per-slice evidence',['Slice','Support','Correct','Accuracy','State'],rows,{overall:ratio(rows.reduce((s,r)=>s+r[2],0),rows.reduce((s,r)=>s+r[1],0)),worst:eligible.length?Math.min(...eligible.map(r=>r[3])):null,insufficient:rows.filter(r=>r[4]==='insufficient').map(r=>r[0]),eligible:rows.every(r=>r[4]==='pass')});
}

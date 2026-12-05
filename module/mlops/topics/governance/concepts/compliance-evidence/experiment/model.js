import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "version": "v3",
  "required": [
    "access-review",
    "data-retention",
    "evaluation"
  ],
  "now": 100,
  "evidence": [
    [
      "access-review",
      "v3",
      70,
      130,
      true
    ],
    [
      "data-retention",
      "v3",
      80,
      120,
      true
    ],
    [
      "evaluation",
      "v3",
      90,
      130,
      true
    ]
  ]
};
export const alternate={
  "evidence": [
    [
      "access-review",
      "v3",
      70,
      99,
      true
    ],
    [
      "data-retention",
      "v3",
      80,
      120,
      true
    ],
    [
      "evaluation",
      "v3",
      90,
      130,
      true
    ]
  ]
};
export function run(p=defaults){
validStrings([p.version]);const req=unique(validStrings(p.required)),now=num(p.now,0,1e9),e=array(p.evidence,0,100);const records=e.map(([id,v,from,to,ok])=>{validStrings([id,v]);num(from,0,1e9);num(to,from,1e9);return [id,v,from,to,truth(ok)]});const rows=req.map(id=>[id,records.some(([k,v,f,t,ok])=>k===id&&v===p.version&&ok&&f<=now&&now<t)]);return report('Control-to-evidence mapping',['Control','Current evidence'],rows,{coverage:ratio(rows.filter(r=>r[1]).length,rows.length),missing:rows.filter(r=>!r[1]).map(r=>r[0]),passed:rows.every(r=>r[1])});
}

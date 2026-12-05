import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "modelVersion": "v4",
  "today": 30,
  "controls": [
    [
      "evaluation",
      "v4",
      20,
      20,
      true
    ],
    [
      "security",
      "v4",
      25,
      10,
      true
    ],
    [
      "approval",
      "v4",
      28,
      7,
      true
    ]
  ],
  "required": [
    "evaluation",
    "security",
    "approval"
  ]
};
export const alternate={
  "today": 41
};
export function run(p=defaults){
validStrings([p.modelVersion]);const today=int(p.today,0,1e6);validStrings(p.required,1,30);unique(p.required);array(p.controls,0,50);unique(p.controls.map(r=>r[0]));const rows=p.required.map(k=>{const e=p.controls.find(r=>r[0]===k);if(!e)return [k,'missing',false];const [name,version,issued,ttl,ok]=e;validStrings([name,version]);int(issued,0,1e6);int(ttl,0,1e6);truth(ok);const state=version!==p.modelVersion?'wrong version':issued>today?'future evidence':today-issued>ttl?'expired':!ok?'failed':'valid';return [k,state,state==='valid']});return report('Governance controls',['Control','Evidence state','Pass'],rows,{admitted:rows.every(r=>r[2]),failed:rows.filter(r=>!r[2]).map(r=>r[0])});
}

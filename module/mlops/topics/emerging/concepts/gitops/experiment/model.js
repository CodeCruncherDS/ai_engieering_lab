import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "desired": [
    [
      "model",
      "v3"
    ],
    [
      "replicas",
      "4"
    ],
    [
      "image",
      "sha256:new"
    ]
  ],
  "observed": [
    [
      "model",
      "v2"
    ],
    [
      "replicas",
      "4"
    ],
    [
      "image",
      "sha256:old"
    ],
    [
      "debug",
      "true"
    ]
  ],
  "autoSync": true,
  "prune": false
};
export const alternate={
  "autoSync": false
};
export function run(p=defaults){
for(const a of [p.desired,p.observed]){array(a,0,50);a.forEach(r=>validStrings(r,2,2));unique(a.map(r=>r[0]))}truth(p.autoSync);truth(p.prune);const d=new Map(p.desired),o=new Map(p.observed),keys=[...new Set([...d.keys(),...o.keys()])];let drift=0,applied=0;const rows=keys.map(k=>{const a=d.get(k),b=o.get(k);if(a===b)return [k,a,b,'in sync'];drift++;const can=p.autoSync&&(d.has(k)||p.prune);if(can)applied++;return [k,a??'(absent)',b??'(absent)',can?'reconciled':'pending']});return report('Desired versus observed',['Resource','Desired','Observed','Decision'],rows,{drift,applied,remaining:drift-applied});
}

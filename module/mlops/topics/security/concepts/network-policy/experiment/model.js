import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "flows": [
    [
      "api",
      "features"
    ],
    [
      "api",
      "registry"
    ],
    [
      "worker",
      "features"
    ]
  ],
  "egressIsolated": [
    "api"
  ],
  "ingressIsolated": [
    "features"
  ],
  "egress": [
    [
      "api",
      "features"
    ]
  ],
  "ingress": [
    [
      "api",
      "features"
    ],
    [
      "worker",
      "features"
    ]
  ]
};
export const alternate={
  "ingress": [
    [
      "worker",
      "features"
    ]
  ]
};
export function run(p=defaults){
const a=array(p.flows,1,80),ei=validStrings(p.egressIsolated,0,80),ii=validStrings(p.ingressIsolated,0,80),e=array(p.egress,0,80),i=array(p.ingress,0,80);[...a,...e,...i].forEach(x=>validStrings(x,2,2));const match=(l,s,t)=>l.some(([x,y])=>x===s&&y===t);const rows=a.map(([s,t])=>{const out=!ei.includes(s)||match(e,s,t),inn=!ii.includes(t)||match(i,s,t);return [s,t,out,inn,out&&inn]});return report('Directional connectivity',['Source','Destination','Egress','Ingress','Allowed'],rows,{allowed:rows.filter(r=>r[4]).length,blocked:rows.filter(r=>!r[4]).length});
}

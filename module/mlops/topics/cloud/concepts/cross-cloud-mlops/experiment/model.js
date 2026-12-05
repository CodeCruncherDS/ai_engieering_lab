import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "platforms": [
    [
      "AWS",
      0.8,
      0.025,
      0.09,
      true,
      true
    ],
    [
      "GCP",
      0.7,
      0.02,
      0.08,
      true,
      true
    ],
    [
      "Azure",
      0.6,
      0.025,
      0.09,
      false,
      true
    ],
    [
      "Databricks",
      1.1,
      0.02,
      0.08,
      true,
      true
    ]
  ],
  "computeHours": 50,
  "storageGB": 200,
  "egressGB": 100,
  "bandwidthMbps": 100,
  "budget": 55
};
export const alternate={
  "budget": 30
};
export function run(p=defaults){
const a=array(p.platforms,1,12),h=num(p.computeHours,0,1e6),s=num(p.storageGB,0,1e9),g=num(p.egressGB,0,1e9),bw=num(p.bandwidthMbps,.01,1e6),budget=num(p.budget,0,1e12);unique(a.map(r=>r[0]));const rows=a.map(([name,cr,sr,er,region,features])=>{validStrings([name]);const cost=h*num(cr,0,1e6)+s*num(sr,0,1e6)+g*num(er,0,1e6);const ok=truth(region)&&truth(features)&&cost<=budget;return [name,round(cost,4),round(h+g*8000/bw/3600,4),ok]});const eligible=rows.filter(r=>r[3]).sort((a,b)=>a[1]-b[1]||a[0].localeCompare(b[0]));return report('Illustrative platform comparison',['Platform','Cost','Serial hours','Eligible'],rows,{selected:eligible[0]?.[0]??null,cost:eligible[0]?.[1]??null,eligible:eligible.map(r=>r[0])});
}

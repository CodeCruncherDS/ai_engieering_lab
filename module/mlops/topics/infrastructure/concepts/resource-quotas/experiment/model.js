import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "quota": [
    16,
    64,
    4
  ],
  "used": [
    4,
    16,
    1
  ],
  "requests": [
    [
      "A",
      4,
      16,
      2
    ],
    [
      "B",
      4,
      16,
      1
    ],
    [
      "C",
      2,
      8,
      1
    ]
  ]
};
export const alternate={
  "quota": [
    16,
    64,
    2
  ]
};
export function run(p=defaults){
const dims=['CPU','GiB','GPU'];const q=array(p.quota,3,3).map(x=>num(x,0,1e6)),u=array(p.used,3,3).map((x,i)=>num(x,0,q[i]));int(q[2],0,1e6);int(u[2],0,q[2]);const req=array(p.requests,1,40);unique(req.map(x=>x[0]));const rows=req.map(([id,...r])=>{validStrings([id]);array(r,3,3);r.forEach(x=>num(x,0,1e6));int(r[2],0,1e6);const bad=dims.filter((_,i)=>u[i]+r[i]>q[i]);if(!bad.length)r.forEach((x,i)=>u[i]+=x);return [id,...r,bad.length?bad.join(', '):'admit']});return report('Quota admission',['Job',...dims,'Decision'],rows,{admitted:rows.filter(r=>r[4]==='admit').length,used:u.map(x=>round(x)),remaining:q.map((x,i)=>round(x-u[i]))});
}

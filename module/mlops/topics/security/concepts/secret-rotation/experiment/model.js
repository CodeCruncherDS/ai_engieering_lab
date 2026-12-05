import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "newVersion": 2,
  "consumers": [
    [
      "api1",
      2,
      100
    ],
    [
      "api2",
      2,
      80
    ],
    [
      "batch",
      1,
      40
    ]
  ],
  "revokeOld": false
};
export const alternate={
  "revokeOld": true
};
export function run(p=defaults){
const v=int(p.newVersion,1,1000),rev=truth(p.revokeOld),a=array(p.consumers,1,50);unique(a.map(r=>r[0]));const rows=a.map(([id,x,n])=>{validStrings([id]);int(x,1,v);int(n,0,1e6);return [id,x,n,x===v?'current':rev?'rejected':'overlap']});return report('Rotation propagation',['Consumer','Version','Requests','State'],rows,{stale:rows.filter(r=>r[1]!==v).length,failedRequests:rows.filter(r=>r[3]==='rejected').reduce((s,r)=>s+r[2],0),safeToRevoke:rows.every(r=>r[1]===v),revoked:rev});
}

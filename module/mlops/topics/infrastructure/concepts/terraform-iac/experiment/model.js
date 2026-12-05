import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "desired": {
    "endpoint": 3,
    "queue": 1,
    "storage": 1
  },
  "observed": {
    "endpoint": 2,
    "queue": 1,
    "storage": 1
  },
  "allowDelete": false
};
export const alternate={
  "desired": {
    "endpoint": 3,
    "queue": 1
  }
};
export function run(p=defaults){
const d=p.desired,o=p.observed;if(!d||!o||Array.isArray(d)||Array.isArray(o)||typeof d!=='object'||typeof o!=='object')throw Error('Resource maps required');const ids=unique([...new Set([...Object.keys(d),...Object.keys(o)])]);array(ids,1,40);const rows=ids.map(k=>{const a=Object.hasOwn(o,k)?int(o[k],0,1000):null,b=Object.hasOwn(d,k)?int(d[k],0,1000):null;return [k,a,b,a===null?'create':b===null?'delete':a===b?'no-op':'update']});const deletes=rows.filter(r=>r[3]==='delete').length;return report('Attribute reconciliation',['Resource','Observed','Desired','Plan'],rows,{creates:rows.filter(r=>r[3]==='create').length,updates:rows.filter(r=>r[3]==='update').length,deletes,approved:deletes===0||truth(p.allowDelete)});
}

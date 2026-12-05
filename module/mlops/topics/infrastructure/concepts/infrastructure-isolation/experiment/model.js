import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "tenant": "a",
  "namespace": "a",
  "nodeOwner": "a",
  "dataOwner": "a",
  "privileged": false,
  "allowSharedNodes": false
};
export const alternate={
  "dataOwner": "b"
};
export function run(p=defaults){
validStrings([p.tenant,p.namespace,p.nodeOwner,p.dataOwner]);return evidence([['Namespace ownership',p.tenant===p.namespace],['Node pool',p.nodeOwner===p.tenant||(p.nodeOwner==='shared'&&truth(p.allowSharedNodes))],['Data ownership',p.dataOwner===p.tenant],['Unprivileged workload',!truth(p.privileged)]]);
}

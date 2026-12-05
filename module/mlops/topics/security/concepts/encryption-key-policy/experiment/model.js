import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "principal": "trainer",
  "authorized": [
    "trainer",
    "serving"
  ],
  "keyEnabled": true,
  "encryptedAtRest": true,
  "tls": true,
  "customerManaged": true,
  "requireCustomerManaged": true
};
export const alternate={
  "keyEnabled": false
};
export function run(p=defaults){
validStrings([p.principal]);const a=validStrings(p.authorized,0,100),enabled=truth(p.keyEnabled),atRest=truth(p.encryptedAtRest),tls=truth(p.tls),cm=truth(p.customerManaged),req=truth(p.requireCustomerManaged);return evidence([['At-rest encryption',atRest],['In-transit encryption',tls],['Key enabled',enabled],['Key access',a.includes(p.principal)],['Key ownership policy',!req||cm]]);
}

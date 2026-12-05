import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "issuer": "ci",
  "expectedIssuer": "ci",
  "audience": "ml-provider",
  "expectedAudience": "ml-provider",
  "subject": "repo:ml:main",
  "allowedSubjects": [
    "repo:ml:main"
  ],
  "now": 100,
  "expiration": 500,
  "requestedLifetime": 300,
  "signatureValid": true
};
export const alternate={
  "audience": "other-provider"
};
export function run(p=defaults){
validStrings([p.issuer,p.expectedIssuer,p.audience,p.expectedAudience,p.subject]);const subs=validStrings(p.allowedSubjects),now=num(p.now,0,1e9),exp=num(p.expiration,0,1e9),ttl=num(p.requestedLifetime,1,3600),checks=[['Signature',truth(p.signatureValid)],['Issuer',p.issuer===p.expectedIssuer],['Audience',p.audience===p.expectedAudience],['Subject',subs.includes(p.subject)],['Unexpired',now<exp]],ok=checks.every(x=>x[1]);return report('Federated trust checks',['Condition','Pass'],checks,{exchangeAllowed:ok,credentialLifetime:ok?Math.min(ttl,exp-now):0});
}

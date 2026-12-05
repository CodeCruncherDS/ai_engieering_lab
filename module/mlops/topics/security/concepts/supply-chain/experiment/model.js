import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "digest": "sha256:abc",
  "subject": "sha256:abc",
  "builder": "trusted",
  "expectedBuilder": "trusted",
  "commit": "r17",
  "expectedCommit": "r17",
  "signatureValid": true,
  "criticalFindings": 0,
  "maxCritical": 0
};
export const alternate={
  "commit": "r16"
};
export function run(p=defaults){
validStrings([p.digest,p.subject,p.builder,p.expectedBuilder,p.commit,p.expectedCommit]);return evidence([['Trusted signature',truth(p.signatureValid)],['Subject digest',p.digest===p.subject],['Builder identity',p.builder===p.expectedBuilder],['Source revision',p.commit===p.expectedCommit],['Critical findings',int(p.criticalFindings,0,10000)<=int(p.maxCritical,0,10000)]]);
}

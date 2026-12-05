import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "signed": true,
  "approved": true,
  "usesPublicEndpoint": false,
  "criticalVulnerabilities": 0,
  "accuracy": 0.92,
  "minAccuracy": 0.9
};
export const alternate={
  "criticalVulnerabilities": 1
};
export function run(p=defaults){
const checks=[['Signed artifact',truth(p.signed)],['Independent approval',truth(p.approved)],['Private endpoint',!truth(p.usesPublicEndpoint)],['No critical vulnerabilities',int(p.criticalVulnerabilities,0,1000)===0],['Quality threshold',num(p.accuracy,0,1)>=num(p.minAccuracy,0,1)]];return gate(checks);
}

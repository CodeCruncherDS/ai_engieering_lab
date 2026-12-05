import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "modelVersion": "model:7",
  "approvedModel": "model:7",
  "environment": "env:3",
  "approvedEnvironment": "env:3",
  "ready": true,
  "identity": true,
  "weight": 0.1,
  "requests": 10000,
  "stableError": 0.01,
  "candidateError": 0.02
};
export const alternate={
  "environment": "env:4"
};
export function run(p=defaults){
validStrings([p.modelVersion,p.approvedModel,p.environment,p.approvedEnvironment]);const ready=truth(p.ready),identity=truth(p.identity),w=num(p.weight,0,1),n=int(p.requests,1,10000000),a=num(p.stableError,0,1),b=num(p.candidateError,0,1),eligible=ready&&identity&&p.modelVersion===p.approvedModel&&p.environment===p.approvedEnvironment,f=eligible?w:0;return report('Endpoint traffic allocation',['Deployment','Weight','Expected requests','Expected errors'],[['Blue',1-f,round(n*(1-f)),round(n*(1-f)*a)],['Green',f,round(n*f),round(n*f*b)]],{eligible,candidateWeight:f,expectedErrors:round(n*((1-f)*a+f*b))});
}

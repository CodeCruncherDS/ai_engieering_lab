import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "action": "s3:GetObject",
  "resource": "training",
  "boundary": true,
  "policies": [
    [
      "Allow",
      "s3:GetObject",
      "*"
    ],
    [
      "Deny",
      "s3:GetObject",
      "restricted"
    ]
  ]
};
export const alternate={
  "resource": "restricted"
};
export function run(p=defaults){
validStrings([p.action,p.resource]);const rows=array(p.policies,1,40).map(([effect,a,r])=>{choice(effect,['Allow','Deny']);validStrings([a,r]);return [effect,a,r,(a==='*'||a===p.action)&&(r==='*'||r===p.resource)]});const allow=rows.some(r=>r[0]==='Allow'&&r[3]),deny=rows.some(r=>r[0]==='Deny'&&r[3]),boundary=truth(p.boundary);return report('Applicable policy statements',['Effect','Action','Resource','Matches'],rows,{allowMatch:allow,explicitDeny:deny,boundary,allowed:allow&&!deny&&boundary});
}

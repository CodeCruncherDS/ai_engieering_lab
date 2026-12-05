import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "subject": "trainer",
  "namespace": "ml",
  "verb": "get",
  "resource": "pods",
  "roles": [
    [
      "reader",
      "get",
      "pods"
    ],
    [
      "reader",
      "list",
      "pods"
    ],
    [
      "writer",
      "create",
      "jobs"
    ]
  ],
  "bindings": [
    [
      "trainer",
      "ml",
      "reader"
    ]
  ]
};
export const alternate={
  "namespace": "prod"
};
export function run(p=defaults){
validStrings([p.subject,p.namespace,p.verb,p.resource]);const roles=array(p.roles,1,60),bind=array(p.bindings,0,60);roles.forEach(r=>validStrings(r,3,3));bind.forEach(r=>validStrings(r,3,3));const rows=bind.map(([s,ns,role])=>{const applies=s===p.subject&&(ns===p.namespace||ns==='*'),perm=roles.some(([r,v,x])=>r===role&&(v===p.verb||v==='*')&&(x===p.resource||x==='*'));return [s,ns,role,applies,perm,applies&&perm]});return report('Binding resolution',['Subject','Namespace','Role','Applies','Rule match','Grant'],rows,{allowed:rows.some(r=>r[5]),matchingBindings:rows.filter(r=>r[5]).length});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "blue": 4,
  "green": 4,
  "readyGreen": 4,
  "perReplica": 100,
  "demand": 300,
  "testsPass": true
};
export const alternate={
  "readyGreen": 2
};
export function run(p=defaults){
const b=int(p.blue,1,100),g=int(p.green,1,100),r=int(p.readyGreen,0,g),c=num(p.perReplica,1,1e6),d=num(p.demand,0,1e7),ok=r===g&&r*c>=d&&p.testsPass===true;return report('Cutover decision',['Environment','Ready capacity','State'],[['Blue',b*c,ok?'draining':'active'],['Green',r*c,ok?'active':'standby']],{active:ok?'green':'blue',capacity:ok?r*c:b*c,cutover:ok,totalReplicas:b+g});
}

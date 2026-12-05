import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "replicas": [
    3,
    3,
    2
  ],
  "failedZones": [
    1
  ],
  "rpsPerReplica": 100,
  "demand": 450
};
export const alternate={
  "failedZones": [
    0,
    1
  ]
};
export function run(p=defaults){
array(p.replicas,1,12).forEach(x=>int(x,0,100));array(p.failedZones,0,12);unique(p.failedZones);p.failedZones.forEach(x=>int(x,0,p.replicas.length-1));const rate=num(p.rpsPerReplica,1,1e6),demand=num(p.demand,1,1e8);const rows=p.replicas.map((n,i)=>[i,n,p.failedZones.includes(i)?0:n]);const active=rows.reduce((s,r)=>s+r[2],0),capacity=active*rate;return report('Zone capacity',['Zone','Configured','Available'],rows,{activeReplicas:active,capacityRPS:capacity,servedRPS:Math.min(capacity,demand),unservedRPS:Math.max(0,demand-capacity)});
}

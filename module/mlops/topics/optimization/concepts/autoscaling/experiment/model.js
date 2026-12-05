import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "load": [
    100,
    300,
    310,
    90,
    80,
    80
  ],
  "perReplica": 100,
  "target": 0.7,
  "initial": 2,
  "minReplicas": 1,
  "maxReplicas": 8,
  "downWindow": 2
};
export const alternate={
  "maxReplicas": 3
};
export function run(p=defaults){
const loads=array(p.load,1,60),rate=num(p.perReplica,1,1e6),target=num(p.target,.05,1),lo=int(p.minReplicas,1,100),hi=int(p.maxReplicas,lo,100),win=int(p.downWindow,1,20);let n=int(p.initial,lo,hi),peak=n,unserved=0;const history=[],rows=[];for(const [i,x] of loads.entries()){num(x,0,1e8);const desired=Math.min(hi,Math.max(lo,Math.ceil(x/(rate*target))));history.push(desired);const next=desired>=n?desired:Math.max(desired,...history.slice(-win));const lost=Math.max(0,x-n*rate);unserved+=lost;rows.push([i,x,n,desired,next,lost]);n=next;peak=Math.max(n,peak)}return report('Autoscaling reconciliation',['Step','Demand','Current','Desired','Next','Unserved'],rows,{finalReplicas:n,peakReplicas:peak,unservedRPSWindows:unserved});
}

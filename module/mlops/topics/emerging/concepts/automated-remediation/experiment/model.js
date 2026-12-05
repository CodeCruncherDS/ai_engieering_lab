import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "errorRates": [
    0.01,
    0.08,
    0.09,
    0.08,
    0.01
  ],
  "threshold": 0.05,
  "consecutive": 2,
  "maxActions": 1,
  "cooldown": 2,
  "approved": true
};
export const alternate={
  "approved": false
};
export function run(p=defaults){
const rates=array(p.errorRates,1,60),limit=num(p.threshold,0,1),n=int(p.consecutive,1,20),budget=int(p.maxActions,0,20),cool=int(p.cooldown,1,30);truth(p.approved);let count=0,actions=0,last=-Infinity,escalations=0;const rows=rates.map((x,i)=>{num(x,0,1);count=x>limit?count+1:0;let decision='observe';if(count>=n){if(p.approved&&actions<budget&&i-last>=cool){actions++;last=i;count=0;decision='remediate'}else{escalations++;decision='escalate'}}return [i,x,count,decision]});return report('Control-loop decisions',['Window','Error rate','Consecutive','Decision'],rows,{actions,escalations,lastAction:last===-Infinity?null:last});
}

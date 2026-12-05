import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "outcomes": [
    false,
    false,
    false,
    true,
    true,
    true,
    true
  ],
  "threshold": 2,
  "cooldown": 2
};
export const alternate={
  "threshold": 4
};
export function run(p=defaults){
array(p.outcomes,1,100).forEach(truth);const threshold=int(p.threshold,1,20),cooldown=int(p.cooldown,1,30);let state='closed',fail=0,reopen=0,blocked=0,calls=0,successes=0;const rows=[];for(const [i,ok] of p.outcomes.entries()){if(state==='open'&&i>=reopen)state='half-open';const before=state;if(state==='open'){blocked++;rows.push([i,before,'blocked',state]);continue}calls++;if(ok){successes++;fail=0;state='closed'}else{fail++;if(state==='half-open'||fail>=threshold){state='open';reopen=i+cooldown;fail=0}}rows.push([i,before,ok?'success':'failure',state])}return report('Breaker states',['Step','Before','Call','After'],rows,{calls,blocked,successes,state});
}

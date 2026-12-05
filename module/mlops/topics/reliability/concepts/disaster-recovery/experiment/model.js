import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "incidentMinute": 120,
  "backupMinute": 105,
  "detect": 3,
  "restore": 18,
  "replay": 4,
  "validate": 5,
  "rpoTarget": 20,
  "rtoTarget": 35
};
export const alternate={
  "backupMinute": 60,
  "restore": 60
};
export function run(p=defaults){
const t=num(p.incidentMinute,0,1e7),b=num(p.backupMinute,0,t),ph=['detect','restore','replay','validate'];let elapsed=0;const rows=ph.map(k=>{const start=elapsed;elapsed+=num(p[k],0,1e6);return [k,start,elapsed,'success']});const loss=t-b,rt=num(p.rtoTarget,0,1e7),rp=num(p.rpoTarget,0,1e7);return report('Recovery timeline',['Phase','Start','End','State'],rows,{rpoMinutes:loss,rtoMinutes:elapsed,rpoMet:loss<=rp,rtoMet:elapsed<=rt});
}

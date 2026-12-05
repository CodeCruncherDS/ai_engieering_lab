import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "original": {
    "code": "r1",
    "data": "d7",
    "environment": "env4",
    "config": "c2",
    "seed": 42
  },
  "replay": {
    "code": "r1",
    "data": "d7",
    "environment": "env4",
    "config": "c2",
    "seed": 42
  },
  "score": 0.84,
  "replayScore": 0.839,
  "tolerance": 0.005,
  "digestMatch": false,
  "requireBitwise": false
};
export const alternate={
  "replay": {
    "code": "r1",
    "data": "d8",
    "environment": "env4",
    "config": "c2",
    "seed": 42
  }
};
export function run(p=defaults){
const keys=['code','data','environment','config','seed'],a=p.original,b=p.replay;if(!a||!b||typeof a!=='object'||typeof b!=='object')throw Error('Manifest maps required');const rows=keys.map(k=>[k,a[k]??null,b[k]??null,Object.hasOwn(a,k)&&Object.hasOwn(b,k)&&a[k]===b[k]&&a[k]!==null&&(typeof a[k]==='number'||typeof a[k]==='string')]);const d=Math.abs(num(p.score,0,1)-num(p.replayScore,0,1)),t=num(p.tolerance,0,1),bit=truth(p.digestMatch),req=truth(p.requireBitwise);return report('Replay manifest comparison',['Field','Original','Replay','Match'],rows,{matched:rows.filter(r=>r[3]).length,metricDelta:round(d,6),bitwiseMatch:bit,reproduced:rows.every(r=>r[3])&&d<=t+1e-10&&(!req||bit)});
}

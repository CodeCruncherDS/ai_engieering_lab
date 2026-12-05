import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "windows": [
    [
      "w1",
      0.12,
      0.91,
      800,
      1
    ],
    [
      "w2",
      0.3,
      0.82,
      1200,
      4
    ],
    [
      "w3",
      0.4,
      0.79,
      1500,
      5
    ],
    [
      "w4",
      0.35,
      0.8,
      1600,
      9
    ]
  ],
  "driftThreshold": 0.25,
  "minAccuracy": 0.85,
  "minLabels": 1000,
  "cooldownDays": 4
};
export const alternate={
  "minLabels": 2000
};
export function run(p=defaults){
array(p.windows,1,60);const d=num(p.driftThreshold,0,1),acc=num(p.minAccuracy,0,1),labels=int(p.minLabels,1,1e9),cool=int(p.cooldownDays,0,365);let last=-Infinity,prev=-1,triggers=0;const rows=p.windows.map(([id,drift,quality,n,day])=>{validStrings([id]);num(drift,0,1);num(quality,0,1);int(n,0,1e9);int(day,0,100000);if(day<prev)throw Error('Chronological windows required');prev=day;const breach=drift>=d||quality<acc;const ready=n>=labels&&day-last>=cool;const action=breach&&ready?'train candidate':breach?'hold':'observe';if(action==='train candidate'){triggers++;last=day}return [id,drift,quality,n,day,action]});return report('Retraining decisions',['Window','Drift','Accuracy','Labels','Day','Action'],rows,{triggers,lastTriggerDay:last===-Infinity?null:last});
}

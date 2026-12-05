import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "windows": [
    [
      "read",
      20,
      0
    ],
    [
      "train",
      50,
      0.9
    ],
    [
      "checkpoint",
      10,
      0
    ],
    [
      "train",
      20,
      0.8
    ]
  ],
  "samples": 7000,
  "gpuCount": 2,
  "hourlyRate": 3
};
export const alternate={
  "windows": [
    [
      "read",
      5,
      0
    ],
    [
      "train",
      50,
      0.9
    ],
    [
      "checkpoint",
      5,
      0
    ],
    [
      "train",
      20,
      0.8
    ]
  ]
};
export function run(p=defaults){
array(p.windows,1,50);let t=0,busy=0;const rows=p.windows.map(([phase,seconds,util])=>{validStrings([phase]);num(seconds,.001,1e6);num(util,0,1);const start=t;t+=seconds;busy+=seconds*util;return [phase,start,t,round(util*100)]});const samples=int(p.samples,1,1e9),g=int(p.gpuCount,1,128),rate=num(p.hourlyRate,0,1e5);return report('GPU duty cycle',['Phase','Start','End','Utilization %'],rows,{elapsedSeconds:t,weightedUtilization:round(busy/t,6),samplesPerSecond:round(samples/t),cost:round(t*g*rate/3600,6)});
}

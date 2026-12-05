import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "history": [
    10,
    11,
    9,
    10,
    10
  ],
  "signals": [
    [
      "latency",
      12
    ],
    [
      "queue",
      18
    ],
    [
      "error",
      15
    ]
  ],
  "zThreshold": 3
};
export const alternate={
  "zThreshold": 10
};
export function run(p=defaults){
const h=array(p.history,2,100).map(x=>num(x,-1e6,1e6)),mu=mean(h),sd=Math.sqrt(mean(h.map(x=>(x-mu)**2))),threshold=num(p.zThreshold,0,100);if(sd===0)throw Error('Baseline variance must be positive');array(p.signals,1,40);const rows=p.signals.map(([name,v])=>{validStrings([name]);num(v,-1e6,1e6);const z=(v-mu)/sd;return [name,v,round(z,6),Math.abs(z)>=threshold?'anomaly':'normal']});const flagged=rows.filter(r=>r[3]==='anomaly').sort((a,b)=>Math.abs(b[2])-Math.abs(a[2]));return report('Anomaly candidates',['Signal','Value','Z-score','State'],rows,{baselineMean:round(mu),flagged:flagged.length,rankedSignals:flagged.map(r=>r[0])});
}

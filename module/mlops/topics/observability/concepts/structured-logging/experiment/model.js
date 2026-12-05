import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "events": [
    [
      1,
      "a",
      "api",
      "INFO"
    ],
    [
      2,
      "b",
      "api",
      "INFO"
    ],
    [
      3,
      "a",
      "model",
      "ERROR"
    ],
    [
      4,
      "a",
      "api",
      "WARN"
    ],
    [
      5,
      "b",
      "model",
      "INFO"
    ]
  ],
  "traceId": "a",
  "minSeverity": "WARN"
};
export const alternate={
  "traceId": "b",
  "minSeverity": "INFO"
};
export function run(p=defaults){
const levels=['DEBUG','INFO','WARN','ERROR','FATAL'],min=levels.indexOf(p.minSeverity);if(min<0)throw Error('Invalid severity');const rows=array(p.events,1,100).map(r=>{if(!Array.isArray(r)||r.length!==4||!levels.includes(r[3]))throw Error('Use [time,trace,service,severity]');num(r[0],0,1e9);return r}).filter(r=>r[1]===p.traceId&&levels.indexOf(r[3])>=min).sort((a,b)=>a[0]-b[0]);return report('Correlated events',['Time','Trace','Service','Severity'],rows,{matched:rows.length,errors:rows.filter(r=>levels.indexOf(r[3])>=3).length,services:[...new Set(rows.map(r=>r[2]))]});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "workers": 2,
  "failedTask": "",
  "retries": 0
};
export const alternate={
  "failedTask": "schema"
};
export function run(p=defaults){
const tasks=[{id:'lint',duration:2,deps:[]},{id:'schema',duration:3,deps:[]},{id:'unit',duration:4,deps:['lint']},{id:'model',duration:5,deps:['schema']},{id:'artifact',duration:2,deps:['unit','model']}];if(!['',...tasks.map(t=>t.id)].includes(p.failedTask))throw Error('Unknown task');const q=schedule(tasks,p.workers,{fail:p.failedTask,retries:p.retries});return result([...q.frames,timeline('Validation execution',q.intervals,'Only successful prerequisites permit publication.')],{elapsed:q.time,published:q.state.artifact==='success',failed:Object.keys(q.state).filter(k=>q.state[k]==='failed')});
}

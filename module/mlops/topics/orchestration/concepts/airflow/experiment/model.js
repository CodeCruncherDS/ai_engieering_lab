import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "workers": 2,
  "retries": 1,
  "failTask": "Score",
  "durations": [
    2,
    3,
    4,
    5,
    1
  ]
};
export const alternate={
  "retries": 0
};
export function run(p=defaults){
const d=array(p.durations,5,5).map(x=>int(x,1,100)),fail=choice(p.failTask,['','Ingest','Validate','Features','Score','Publish']);const tasks=[{id:'Ingest',deps:[],duration:d[0]},{id:'Validate',deps:['Ingest'],duration:d[1]},{id:'Features',deps:['Ingest'],duration:d[2]},{id:'Score',deps:['Validate','Features'],duration:d[3]},{id:'Publish',deps:['Score'],duration:d[4]}];const x=schedule(tasks,int(p.workers,1,5),{fail,retries:int(p.retries,0,3)});return result([...x.frames,timeline('Task attempts on workers',x.intervals,'Dependencies and slots determine actual start and end times.'),frame('Task instance event log',['Time','Task','Event','Attempt'],x.events,'table','Retry the failed task, not the whole successfully completed DAG.')],{makespan:x.time,attempts:x.attempts,publish:x.state.Publish,successful:Object.values(x.state).filter(s=>s==='success').length});
}

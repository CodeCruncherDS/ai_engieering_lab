import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "interval": 24,
  "runs": 6,
  "dataDelays": [
    0,
    2,
    6,
    1,
    0,
    3
  ],
  "duration": 18,
  "workers": 1,
  "maxDelay": 8
};
export const alternate={
  "dataDelays": [
    0,
    2,
    20,
    1,
    0,
    3
  ]
};
export function run(p=defaults){
const gap=int(p.interval,1,168),n=int(p.runs,2,12),dur=int(p.duration,1,168),workers=int(p.workers,1,6),sla=int(p.maxDelay,0,168),delays=array(p.dataDelays,1,12).map(x=>int(x,0,168));const slots=Array(workers).fill(0),rows=[],intervals=[];let skipped=0;for(let i=0;i<n;i++){const t=i*gap,d=delays[i%delays.length],ready=t+d,k=slots.indexOf(Math.min(...slots)),start=Math.max(t,ready,slots[k]);if(start-t>sla){rows.push([i+1,t,ready,null,'skipped']);skipped++;continue}slots[k]=start+dur;rows.push([i+1,t,ready,start,'completed']);intervals.push({label:'Run '+(i+1),start,end:start+dur,state:'success'})}return result([frame('Calendar triggers',['Run','Trigger','Data ready'],rows.map(r=>r.slice(0,3)),'table','Each trigger refers to a fixed data interval.'),frame('Admission and freshness',['Run','Trigger','Ready','Start','Decision'],rows,'table','Delay SLA includes worker queueing in this demonstration.'),timeline('Actual training allocation',intervals,'Multiple workers can run concurrently; delayed inputs cannot start early.'),frame('Candidate artifacts',['Run','Status'],rows.map(r=>[r[0],r[4]]),'registry','Completion publishes a candidate; it does not promote it.')],{completed:n-skipped,skipped,makespan:Math.max(0,...slots),maxStartLag:Math.max(0,...rows.filter(r=>r[3]!==null).map(r=>r[3]-r[1]))});
}

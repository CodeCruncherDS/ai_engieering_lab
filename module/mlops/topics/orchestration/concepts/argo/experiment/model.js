import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "branches": 4,
  "parallelism": 4,
  "semaphore": 2,
  "benchmarkDuration": 5,
  "failFirst": false,
  "retries": 1
};
export const alternate={
  "semaphore": 1
};
export function run(p=defaults){
const n=int(p.branches,2,8),limit=int(p.parallelism,1,8),sem=int(p.semaphore,1,8),d=int(p.benchmarkDuration,1,100),capacity=Math.min(limit,sem),tasks=[{id:'Setup',deps:[],duration:2},...Array.from({length:n},(_,i)=>({id:'Bench '+(i+1),deps:['Setup'],duration:d})),{id:'Aggregate',deps:Array.from({length:n},(_,i)=>'Bench '+(i+1)),duration:2}];const x=schedule(tasks,capacity,{fail:p.failFirst===true?'Bench 1':'',retries:int(p.retries,0,3)});return result([frame('Resource admission',['Constraint','Slots'],[['Workflow',limit],['Semaphore',sem],['Effective',capacity]],'bars','The stricter cap limits simultaneous benchmark pods.'),...x.frames,timeline('Pod execution schedule',x.intervals,'Parallel waves depend on the available benchmark slots.')],{capacity,idealWaves:Math.ceil(n/capacity),makespan:x.time,aggregate:x.state.Aggregate});
}

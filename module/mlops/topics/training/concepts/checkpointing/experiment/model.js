import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "steps": 24,
  "interval": 5,
  "crashAt": 13,
  "learningRate": 0.03,
  "momentum": 0.8,
  "restoreOptimizer": true
};
export const alternate={
  "restoreOptimizer": false
};
export function run(p=defaults){
const n=int(p.steps,5,100),period=int(p.interval,1,n),crash=int(p.crashAt,1,n-1),lr=num(p.learningRate,.0001,.2),mu=num(p.momentum,0,.99);const a=[[1,2],[2,4],[3,6]];function update(w,v){v=mu*v+grad(w,a);return [w-lr*v,v]}let w=0,v=0,ck={step:0,w,v},history=[],saves=[];for(let i=1;i<=n;i++){[w,v]=update(w,v);history.push([i,round(w),round(mse(w,a))]);if(i<=crash&&i%period===0){ck={step:i,w,v};saves.push([i,round(w),round(v)])}}const baseline=w;let rw=ck.w,rv=p.restoreOptimizer===true?ck.v:0;const restored=[];for(let i=ck.step+1;i<=n;i++){[rw,rv]=update(rw,rv);restored.push([i,round(mse(rw,a))])}const compare=history.map(r=>[r[0],r[2],r[0]>ck.step?restored[r[0]-ck.step-1][1]:r[2]]);return result([frame('Committed checkpoints',['Step','Weight','Momentum'],saves,'layers','Only complete checkpoints at or before the failure are eligible.'),timeline('Crash and replay',[{label:'Original work',start:0,end:crash,state:'success'},{label:'Lost work',start:ck.step,end:crash,state:'failed'},{label:'Recovered work',start:ck.step,end:n,state:'success'}],'Resume from the last committed step, not the interrupted step.'),frame('Restore state',['State','Restored'],[['Step',ck.step],['Weight',round(ck.w)],['Momentum',round(p.restoreOptimizer===true?ck.v:0)]],'table','Optimizer momentum must accompany weights for exact replay.'),frame('Recovered loss trajectory',['Step','Original','Recovered'],compare,'line','Compare against an uninterrupted deterministic baseline.')],{lastCheckpoint:ck.step,replayedSteps:crash-ck.step,exact:Math.abs(rw-baseline)<1e-12,weightDelta:Math.abs(rw-baseline)});
}

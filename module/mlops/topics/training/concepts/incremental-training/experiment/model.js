import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "oldData": [
    [
      1,
      2
    ],
    [
      2,
      4
    ],
    [
      3,
      6
    ]
  ],
  "newData": [
    [
      1,
      3
    ],
    [
      2,
      6
    ],
    [
      3,
      9
    ]
  ],
  "strategy": "incremental",
  "learningRate": 0.025,
  "epochs": 8,
  "seed": 7
};
export const alternate={
  "strategy": "replay"
};
export function run(p=defaults){
const old=samples(p.oldData),fresh=samples(p.newData),mode=choice(p.strategy,['incremental','replay','full']),lr=num(p.learningRate,.0001,.2),ep=int(p.epochs,2,50),seed=int(p.seed,0,4294967295);const initial=train(old,0,lr,ep,seed),batch=mode==='incremental'?fresh:[...old,...fresh];const start=mode==='full'?0:initial.w;let w=start;const curve=[[0,round(mse(w,old)),round(mse(w,fresh))]];for(let i=0;i<ep;i++){w=train(batch,w,lr,1,(seed+i)>>>0).w;curve.push([i+1,round(mse(w,old)),round(mse(w,fresh))])}return result([frame('Historical and new relationship',['Population','Slope'],[['Historical',round(fitSlope(old))],['New',round(fitSlope(fresh))]],'bars','A change in the underlying relationship creates a trade-off.'),frame('Training batch',['Index','Feature','Label'],batch.map((r,i)=>[i+1,...r]),'table',mode==='incremental'?'Only fresh records are used.':'Historical observations are retained alongside fresh data.'),frame('Adaptation trajectory',['Epoch','Historical MSE','Recent MSE'],curve,'line','Watch old and new loss diverge or converge.'),frame('Validation gate',['Dataset','Before','After'],[['Historical',round(mse(initial.w,old)),round(mse(w,old))],['Recent',round(mse(initial.w,fresh)),round(mse(w,fresh))]],'table','Validate both populations, not just the recent batch.')],{strategy:mode,weight:round(w),oldMSE:round(mse(w,old)),newMSE:round(mse(w,fresh)),retentionGap:round(mse(w,old)-mse(initial.w,old))});
}

import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "data": [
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
    ],
    [
      4,
      8
    ],
    [
      5,
      10
    ],
    [
      6,
      12
    ],
    [
      7,
      21
    ],
    [
      8,
      24
    ],
    [
      9,
      27
    ],
    [
      10,
      30
    ],
    [
      11,
      33
    ],
    [
      12,
      36
    ]
  ],
  "folds": 3,
  "strategy": "forward",
  "gap": 0
};
export const alternate={
  "strategy": "kfold"
};
export function run(p=defaults){
const a=samples(p.data),n=a.length,k=int(p.folds,2,Math.min(8,n-2)),mode=choice(p.strategy,['forward','kfold']),gap=int(p.gap,0,5);let rows=[],splits=[],weighted=0,count=0,violations=0;const frames=[frame('Chronological observations',['Time','Target'],a.map((v,i)=>[i,v[1]]),'line','The observations exhibit a change in the generating relationship.')];for(let j=0;j<k;j++){const begin=mode==='forward'?Math.floor((j+1)*n/(k+1)):Math.floor(j*n/k),end=mode==='forward'?Math.floor((j+2)*n/(k+1)):Math.floor((j+1)*n/k);const tr=Array.from({length:n},(_,i)=>i).filter(i=>mode==='forward'?i<begin-gap:i<begin||i>=end),va=Array.from({length:end-begin},(_,i)=>begin+i);if(!tr.length||!va.length)throw Error('Fold has empty train/validation data; reduce gap or folds');const w=fitSlope(tr.map(i=>a[i])),err=mse(w,va.map(i=>a[i]));if(Math.max(...tr)>=Math.min(...va))violations++;splits.push({label:'Fold '+(j+1),states:a.map((_,i)=>tr.includes(i)?'train':va.includes(i)?'validation':'gap')});rows.push([j+1,round(w),round(err)]);weighted+=err*va.length;count+=va.length;frames.push(frame('Fold '+(j+1)+' membership',['Fold','Train size','Validation size'],[[j+1,tr.length,va.length]],'splits','Fit only on the green training cells, evaluate amber held-out cells.',{splits:[splits.at(-1)]}))}frames.push(frame('All folds',['Fold','Weight','MSE'],rows,'splits','Forward chaining must not include future data.',{splits}));frames.push(frame('Fold error',['Fold','MSE'],rows.map(r=>[r[0],r[2]]),'bars','Pool by sample counts when fold sizes differ.'));return result(frames,{folds:k,temporalViolations:violations,meanFoldMSE:round(mean(rows.map(r=>r[2]))),pooledMSE:round(weighted/count)});
}

import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "losses": [
    0.9,
    0.71,
    0.57,
    0.5,
    0.48,
    0.481,
    0.475,
    0.49,
    0.51,
    0.54,
    0.58,
    0.6
  ],
  "patience": 3,
  "minDelta": 0.005,
  "warmup": 0
};
export const alternate={
  "patience": 1
};
export function run(p=defaults){
const a=array(p.losses,2,100).map(x=>num(x,0,1e6)),pat=int(p.patience,1,30),delta=num(p.minDelta,0,10),warm=int(p.warmup,0,a.length-1);let best=Infinity,bestEpoch=0,bad=0,stop=a.length,rows=[];for(let i=0;i<a.length;i++){const v=a[i],improved=v<best-delta;if(improved){best=v;bestEpoch=i+1;bad=0}else if(i>=warm)bad++;rows.push([i+1,v,round(best),bad,improved?'checkpoint':'no improvement']);if(i>=warm&&bad>=pat){stop=i+1;break}}return result([frame('Planned validation trajectory',['Epoch','Loss'],a.map((v,i)=>[i+1,v]),'line','The complete illustrative trace shows eventual overfitting.'),frame('Monitored epochs',['Epoch','Validation','Best thresholded'],rows.map(r=>r.slice(0,3)),'line','Only executed epochs contribute to the stopping policy.'),frame('Patience decisions',['Epoch','Loss','Best','Bad epochs','Action'],rows,'table','A qualifying improvement resets the counter.'),frame('Retained checkpoint',['Best epoch','Stop epoch','Saved epochs'],[[bestEpoch,stop,a.length-stop]],'registry','Restore the selected checkpoint rather than automatically using the last epoch.')],{bestEpoch,bestLoss:best,stopEpoch:stop,savedEpochs:a.length-stop});
}

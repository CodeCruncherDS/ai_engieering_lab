import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "labels": [
    1,
    0,
    1,
    0,
    1,
    0,
    0,
    1
  ],
  "scores": [
    0.9,
    0.8,
    0.72,
    0.4,
    0.55,
    0.12,
    0.62,
    0.35
  ],
  "threshold": 0.5,
  "costFP": 2,
  "costFN": 10
};
export const alternate={
  "threshold": 0.75
};
export function run(p=defaults){
const t=num(p.threshold,0,1),scores=array(p.scores,1,100).map(x=>num(x,0,1)),pred=scores.map(s=>+(s>=t)),m=binary(p.labels,pred),cf=num(p.costFP,0,1e6),cn=num(p.costFN,0,1e6);const rows=p.labels.map((y,i)=>[i,y,scores[i],pred[i]]);return result([frame('Threshold decisions',['Row','Label','Score','Prediction'],rows),frame('Confusion matrix',['Class','Predicted 0','Predicted 1'],[['Actual 0',m.tn,m.fp],['Actual 1',m.fn,m.tp]],'table','Rows are actual labels; columns are predicted labels.'),frame('Decision cost',['Error','Count','Cost'],[['False positive',m.fp,m.fp*cf],['False negative',m.fn,m.fn*cn]],'table')],{...m,cost:round(m.fp*cf+m.fn*cn)});
}

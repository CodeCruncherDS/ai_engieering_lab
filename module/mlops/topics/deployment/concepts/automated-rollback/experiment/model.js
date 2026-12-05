import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "requests": [
    100,
    100,
    100,
    100
  ],
  "errors": [
    1,
    5,
    6,
    1
  ],
  "maxError": 0.03,
  "consecutive": 2,
  "minRequests": 50,
  "reconciled": true
};
export const alternate={
  "errors": [
    1,
    5,
    1,
    1
  ]
};
export function run(p=defaults){
const a=array(p.requests,1,100),b=array(p.errors,1,100);if(a.length!==b.length)throw Error('Aligned windows required');const t=num(p.maxError,0,1),k=int(p.consecutive,1,100),min=int(p.minRequests,1,1e9);let streak=0,triggered=false,rows=[];for(let i=0;i<a.length;i++){const n=int(a[i],0,1e9),e=int(b[i],0,n),rate=n?e/n:null;streak=n>=min&&rate>t?streak+1:0;if(streak>=k)triggered=true;rows.push([i,n,rate===null?null:round(rate),streak,triggered?'rollback':'observe'])}return report('Rollback policy',['Window','Requests','Error rate','Bad streak','State'],rows,{triggered,desired:triggered?'champion':'candidate',actual:triggered&&p.reconciled?'champion':'candidate',recovered:triggered&&p.reconciled===true});
}

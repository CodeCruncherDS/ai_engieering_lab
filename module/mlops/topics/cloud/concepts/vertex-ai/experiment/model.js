import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "data": "d1",
  "prepCode": "p1",
  "trainCode": "t1",
  "evalCode": "e1",
  "cached": [
    "[\"d1\",\"p1\"]",
    "[\"d1\",\"p1\",\"t1\"]",
    "[\"d1\",\"p1\",\"t1\",\"e1\"]"
  ],
  "cache": true,
  "serviceAccountAllowed": true,
  "durations": [
    5,
    20,
    4
  ]
};
export const alternate={
  "data": "d2"
};
export function run(p=defaults){
validStrings([p.data,p.prepCode,p.trainCode,p.evalCode]);const d=array(p.durations,3,3).map(x=>int(x,1,100)),cached=validStrings(p.cached,0,30),cache=truth(p.cache),auth=truth(p.serviceAccountAllowed);const keys=[JSON.stringify([p.data,p.prepCode]),JSON.stringify([p.data,p.prepCode,p.trainCode]),JSON.stringify([p.data,p.prepCode,p.trainCode,p.evalCode])];let t=0;const rows=['Preprocess','Train','Evaluate'].map((name,i)=>{const start=t,hit=auth&&cache&&cached.includes(keys[i]);if(auth&&!hit)t+=d[i];return [name,keys[i],start,t,!auth?'blocked':hit?'cached':'executed']});return report('Pipeline execution',['Component','Input identity','Start','End','State'],rows,{minutes:t,cacheHits:rows.filter(r=>r[4]==='cached').length,completed:auth});
}

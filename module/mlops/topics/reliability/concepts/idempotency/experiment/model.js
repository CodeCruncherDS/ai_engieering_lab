import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "events": [
    [
      "A",
      "hash1"
    ],
    [
      "B",
      "hash2"
    ],
    [
      "A",
      "hash1"
    ],
    [
      "A",
      "hash3"
    ]
  ],
  "enforce": true
};
export const alternate={
  "enforce": false
};
export function run(p=defaults){
array(p.events,1,80);truth(p.enforce);const keys=new Map(),rows=[];let writes=0,replays=0,conflicts=0;for(const e of p.events){if(!Array.isArray(e)||e.length!==2)throw Error('Expected [key,digest]');validStrings(e,2,2);const [k,d]=e;let state='committed';if(p.enforce&&keys.has(k)){if(keys.get(k)===d){replays++;state='replay'}else{conflicts++;state='conflict'}}else{writes++;keys.set(k,d)}rows.push([k,d,state,writes])}return report('Durable write ledger',['Key','Digest','Outcome','Writes'],rows,{writes,replays,conflicts});
}

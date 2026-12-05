import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "existing": [
    {
      "version": 1,
      "run": "r0",
      "digest": "model-a"
    }
  ],
  "requests": [
    {
      "key": "register-1",
      "run": "r1",
      "digest": "model-b",
      "artifact": true
    },
    {
      "key": "register-1",
      "run": "r1",
      "digest": "model-b",
      "artifact": true
    },
    {
      "key": "register-2",
      "run": "r2",
      "digest": "model-c",
      "artifact": true
    },
    {
      "key": "register-3",
      "run": "r3",
      "digest": "",
      "artifact": false
    }
  ]
};
export const alternate={
  "requests": [
    {
      "key": "same",
      "run": "r1",
      "digest": "model-b",
      "artifact": true
    },
    {
      "key": "same",
      "run": "r1",
      "digest": "model-x",
      "artifact": true
    }
  ]
};
export function run(p=defaults){
const existing=array(p.existing,0,40).map(clone),req=array(p.requests,1,30);existing.forEach(x=>int(x.version,1,1e6));if(new Set(existing.map(x=>x.version)).size!==existing.length)throw Error('Unique existing versions required');let next=Math.max(0,...existing.map(x=>x.version))+1;const ledger=new Map(),rows=[],versions=[...existing];for(const q of req){const payload=JSON.stringify([q.run,q.digest,q.artifact]);if(!q.key||!q.run||!q.digest||q.artifact!==true){rows.push([q.key??'—','rejected','missing provenance']);continue}if(ledger.has(q.key)){const previous=ledger.get(q.key);rows.push([q.key,previous.payload===payload?'deduplicated':'rejected',previous.payload===payload?previous.version:'operation conflict']);continue}const v=next++;versions.push({version:v,run:q.run,digest:q.digest});ledger.set(q.key,{payload,version:v});rows.push([q.key,'registered',v])}return result([frame('Existing model catalog',['Version','Source run','Artifact'],existing.map(x=>[x.version,x.run,x.digest]),'registry','Version numbers are scoped to a registered model.'),frame('Registration requests',['Operation key','Run','Artifact'],req.map(q=>[q.key,q.run,q.digest]),'table','Record request identity and immutable artifact provenance.'),frame('Registration decisions',['Operation','Decision','Version / reason'],rows,'table','The release service rejects conflicting reuse of an operation key.'),frame('Updated version catalog',['Version','Source run','Artifact'],versions.map(x=>[x.version,x.run,x.digest]),'registry','Multiple versions can reference related artifacts without overwriting them.')],{created:versions.length-existing.length,deduplicated:rows.filter(r=>r[1]==='deduplicated').length,rejected:rows.filter(r=>r[1]==='rejected').length,latestVersion:next-1});
}

import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "active": 3,
  "versions": [
    {
      "version": 1,
      "approved": true,
      "compatible": false,
      "retained": true
    },
    {
      "version": 2,
      "approved": true,
      "compatible": true,
      "retained": true
    },
    {
      "version": 3,
      "approved": true,
      "compatible": true,
      "retained": true
    }
  ],
  "replicas": [
    {
      "id": "A",
      "version": 3,
      "requests": 500,
      "errors": 40
    },
    {
      "id": "B",
      "version": 3,
      "requests": 200,
      "errors": 12
    },
    {
      "id": "C",
      "version": 3,
      "requests": 300,
      "errors": 18
    }
  ],
  "threshold": 0.03,
  "minRequests": 100,
  "reloadFailures": []
};
export const alternate={
  "reloadFailures": [
    "B"
  ]
};
export function run(p=defaults){
const active=int(p.active,1,1e6),vers=array(p.versions,1,30),rep=array(p.replicas,1,30),th=num(p.threshold,0,1),min=int(p.minRequests,1,1e9),fail=array(p.reloadFailures,0,30);rep.forEach(r=>{int(r.requests,0,1e9);int(r.errors,0,r.requests)});if(new Set(rep.map(r=>r.id)).size!==rep.length)throw Error('Replica IDs must be unique');const requests=rep.reduce((s,r)=>s+r.requests,0),errors=rep.reduce((s,r)=>s+r.errors,0),rate=requests?errors/requests:0,trigger=requests>=min&&rate>th;const prior=vers.filter(v=>v.version<active&&v.approved===true&&v.compatible===true&&v.retained===true).sort((a,b)=>b.version-a.version)[0]?.version??null;const desired=trigger&&prior!==null?prior:active,after=rep.map(r=>({id:r.id,version:trigger&&prior!==null&&!fail.includes(r.id)?desired:r.version})),unreconciled=after.filter(r=>r.version!==desired).length;return result([frame('Per-replica incident evidence',['Replica','Loaded','Requests','Errors'],rep.map(r=>[r.id,r.version,r.requests,r.errors]),'table','Aggregate counts rather than averaging replica percentages.'),frame('Trigger and retained candidates',['Check','Value'],[['Error rate',round(rate)],['Minimum evidence',requests>=min],['Trigger',trigger],['Compatible prior',prior]],'table','Do not roll back to an unapproved or incompatible artifact.'),frame('Desired registry reference',['Alias','Version'],[['Champion',desired]],'aliases','A desired pointer is not a completed serving rollout.',{versions:[...new Set(vers.map(v=>v.version))],aliases:{Champion:desired}}),frame('Runtime reconciliation',['Replica','Loaded version','State'],after.map(r=>[r.id,r.version,r.version===desired?'ready':'unreconciled']),'registry','An incomplete rollout requires escalation and further verification.')],{trigger,desired,errorRate:round(rate),unreconciled,rollbackComplete:trigger&&prior!==null&&unreconciled===0,requiresEscalation:trigger&&(prior===null||unreconciled>0)});
}

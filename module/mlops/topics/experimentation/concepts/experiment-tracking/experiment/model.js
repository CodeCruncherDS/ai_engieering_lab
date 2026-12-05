import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "runs": [
    {
      "id": "r1",
      "status": "FINISHED",
      "auc": 0.83,
      "latency": 35,
      "dataset": "v42",
      "artifact": true
    },
    {
      "id": "r2",
      "status": "FINISHED",
      "auc": 0.88,
      "latency": 80,
      "dataset": "v42",
      "artifact": true
    },
    {
      "id": "r3",
      "status": "FAILED",
      "auc": 0.93,
      "latency": 20,
      "dataset": "v42",
      "artifact": false
    },
    {
      "id": "r4",
      "status": "FINISHED",
      "auc": 0.85,
      "latency": 45,
      "dataset": "v42",
      "artifact": true
    }
  ],
  "latencySLA": 60,
  "dataset": "v42"
};
export const alternate={
  "latencySLA": 30
};
export function run(p=defaults){
const runs=array(p.runs,1,40),sla=num(p.latencySLA,1,1e6);if(new Set(runs.map(r=>r.id)).size!==runs.length)throw Error('Run IDs must be unique');const ranked=runs.map(r=>{const reasons=[];if(r.status!=='FINISHED')reasons.push('status');if(r.artifact!==true)reasons.push('artifact');if(r.dataset!==p.dataset)reasons.push('dataset');if(typeof r.auc!=='number'||!Number.isFinite(r.auc)||r.auc<0||r.auc>1)reasons.push('metric');if(typeof r.latency!=='number'||!Number.isFinite(r.latency)||r.latency<0||r.latency>sla)reasons.push('latency');return {...r,reasons}});const good=ranked.filter(r=>!r.reasons.length).sort((a,b)=>b.auc-a.auc||String(a.id).localeCompare(String(b.id)));return result([frame('Run metadata',['Run','Status','Dataset','AUC'],runs.map(r=>[r.id,r.status,r.dataset,r.auc]),'table','Each run is a recorded experiment, not a deployment.'),frame('Eligibility gate',['Run','Artifact','Latency ms','Decision'],ranked.map(r=>[r.id,r.artifact,r.latency,r.reasons.join(', ')||'eligible']),'table','Enforce comparable evaluation and operational constraints.'),frame('Eligible runs ranked',['Run','Validation AUC'],good.map(r=>[r.id,r.auc]),'bars','Rank only eligible runs; a failed trial cannot win.'),frame('Selected artifact',['Decision','Run'],[[good.length?'candidate selected':'no eligible run',good[0]?.id??'none']],'registry','A selected run must still pass registry promotion controls.')],{eligible:good.length,winner:good[0]?.id??null,excluded:runs.length-good.length});
}

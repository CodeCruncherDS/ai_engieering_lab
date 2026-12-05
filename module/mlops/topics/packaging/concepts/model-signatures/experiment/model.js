import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "schema": [
    {
      "name": "income",
      "type": "number",
      "required": true,
      "min": 0
    },
    {
      "name": "tenure",
      "type": "integer",
      "required": true
    },
    {
      "name": "region",
      "type": "string",
      "required": false
    }
  ],
  "requests": [
    {
      "income": 50000,
      "tenure": 4
    },
    {
      "income": -5,
      "tenure": 2
    },
    {
      "income": 30000,
      "tenure": "3"
    },
    {
      "income": 42000,
      "tenure": 3,
      "debug": true
    }
  ],
  "strictExtras": true
};
export const alternate={
  "strictExtras": false
};
export function run(p=defaults){
const schema=array(p.schema,1,20),req=array(p.requests,1,30);if(new Set(schema.map(s=>s.name)).size!==schema.length)throw Error('Unique field names required');schema.forEach(s=>choice(s.type,['number','integer','string','boolean']));const rows=req.map((r,i)=>{if(!r||typeof r!=='object'||Array.isArray(r))throw Error('Requests must be objects');const errors=[];for(const s of schema){if(!Object.hasOwn(r,s.name)){if(s.required)errors.push(s.name+': missing');continue}const v=r[s.name],ok=s.type==='integer'?Number.isInteger(v):s.type==='number'?typeof v==='number'&&Number.isFinite(v):typeof v===s.type;if(!ok)errors.push(s.name+': type');else if(s.min!==undefined&&typeof v==='number'&&v<s.min)errors.push(s.name+': domain minimum')}if(p.strictExtras===true)for(const k of Object.keys(r))if(!schema.some(s=>s.name===k))errors.push(k+': extra');return [i+1,errors.length?'reject':'accept',errors.join('; ')||'valid']});return result([frame('Declared request signature',['Field','Type','Required','Min'],schema.map(s=>[s.name,s.type,Boolean(s.required),s.min??'—']),'table','The domain minimum is an application-level constraint.'),frame('Incoming payloads',['Request','JSON'],req.map((r,i)=>[i+1,JSON.stringify(r)]),'table','Validate before passing data to the predictor.'),frame('Validation results',['Request','Decision','Reason'],rows,'table','Reject incorrect required fields, types and domain constraints.'),frame('Batch routing',['State','Count'],[['Accepted',rows.filter(r=>r[1]==='accept').length],['Rejected',rows.filter(r=>r[1]==='reject').length]],'bars','Only accepted requests are eligible for prediction.')],{accepted:rows.filter(r=>r[1]==='accept').length,rejected:rows.filter(r=>r[1]==='reject').length});
}

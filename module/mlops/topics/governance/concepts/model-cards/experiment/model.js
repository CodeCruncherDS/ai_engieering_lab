import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "fields": {
    "intended_use": "Risk ranking",
    "limitations": "Sparse labels",
    "evaluation": "Temporal holdout",
    "owner": "Risk ML",
    "monitoring": "Weekly review"
  },
  "required": [
    "intended_use",
    "limitations",
    "evaluation",
    "owner",
    "monitoring"
  ],
  "modelVersion": "v7",
  "cardVersion": "v7",
  "score": 0.86,
  "minScore": 0.8
};
export const alternate={
  "fields": {
    "intended_use": "Risk ranking",
    "evaluation": "Temporal holdout",
    "owner": "Risk ML",
    "monitoring": "Weekly review"
  }
};
export function run(p=defaults){
const req=unique(validStrings(p.required)),f=p.fields;if(!f||typeof f!=='object'||Array.isArray(f))throw Error('Card fields required');validStrings([p.modelVersion,p.cardVersion]);const rows=req.map(k=>[k,Object.hasOwn(f,k)&&typeof f[k]==='string'&&!!f[k].trim()]);const missing=rows.filter(r=>!r[1]).map(r=>r[0]),same=p.modelVersion===p.cardVersion,quality=num(p.score,0,1)>=num(p.minScore,0,1);return report('Card evidence',['Field','Present'],rows,{completeness:ratio(rows.length-missing.length,rows.length),missing,versionMatch:same,eligible:!missing.length&&same&&quality});
}

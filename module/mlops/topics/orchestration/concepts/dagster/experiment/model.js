import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "partitions": [
    {
      "date": "2026-01-01",
      "raw": "r1",
      "materialized": "r1:c1"
    },
    {
      "date": "2026-01-02",
      "raw": "r2",
      "materialized": "r1:c1"
    },
    {
      "date": "2026-01-03",
      "raw": null,
      "materialized": null
    }
  ],
  "selected": [
    "2026-01-01",
    "2026-01-02"
  ],
  "codeVersion": "c1"
};
export const alternate={
  "selected": [
    "2026-01-02",
    "2026-01-03"
  ]
};
export function run(p=defaults){
const a=array(p.partitions,1,30),sel=array(p.selected,1,30);if(new Set(a.map(x=>x.date)).size!==a.length||sel.some(x=>!a.some(r=>r.date===x)))throw Error('Use unique, known partition keys');const rows=a.map(x=>{const desired=x.raw===null?null:`${x.raw}:${p.codeVersion}`;const state=desired===null?'blocked':x.materialized===desired?'fresh':x.materialized===null?'missing':'stale';return {...x,desired,state,action:!sel.includes(x.date)?'not selected':state==='blocked'?'blocked':state==='fresh'?'reuse':'materialize'}});const after=rows.map(x=>[x.date,x.raw,x.action==='materialize'?x.desired:x.materialized,x.action==='materialize'?'fresh':x.state]);return result([dagFrame('Asset dependencies',[{id:'Raw events',state:'success'},{id:'Daily features',state:'pending'},{id:'Training dataset',state:'pending'}],[['Raw events','Daily features'],['Daily features','Training dataset']],'Each daily feature partition depends on the same raw date in this model.'),frame('Freshness by partition',['Date','Current raw','Recorded input','Status'],rows.map(x=>[x.date,x.raw,x.materialized,x.state]),'table','A completed materialization can become stale after a source revision.'),frame('Selected work plan',['Date','Action'],rows.map(x=>[x.date,x.action]),'registry','Only selected stale or missing partitions with available raw data are materialized.'),frame('Post-materialization state',['Date','Raw','Stored version','Status'],after,'table','Blocked partitions remain unresolved; unrelated partitions are unchanged.')],{materialized:rows.filter(x=>x.action==='materialize').length,reused:rows.filter(x=>x.action==='reuse').length,blocked:rows.filter(x=>x.action==='blocked').length});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "edges": [
    [
      "data:v1",
      "run:r1"
    ],
    [
      "run:r1",
      "model:v1"
    ],
    [
      "model:v1",
      "endpoint:A"
    ],
    [
      "data:v2",
      "run:r2"
    ],
    [
      "run:r2",
      "model:v2"
    ],
    [
      "model:v2",
      "endpoint:B"
    ]
  ],
  "source": "data:v1"
};
export const alternate={
  "source": "data:v2"
};
export function run(p=defaults){
validStrings([p.source]);const a=array(p.edges,1,100);a.forEach(x=>validStrings(x,2,2));const ids=[...new Set(a.flat())];if(!ids.includes(p.source))throw Error('Unknown source');const affected=reachable(a,p.source),graph=ids.length<=20&&!ids.some(id=>a.some(([x,y])=>x===id&&(x===y||reachable(a,y).includes(id))));return result([frame('Versioned dependency graph',['Artifact','State'],ids.map(id=>[id,'recorded']),graph?'dag':'table','Edges point from input to consumer.',{nodes:ids.map(id=>({id,state:'pending'})),edges:a}),frame('Impact traversal',['Artifact','State'],ids.map(id=>[id,affected.includes(id)||id===p.source?'affected':'unaffected']),graph?'dag':'table','Highlighted nodes are reachable; verify impact before remediation.',{nodes:ids.map(id=>({id,state:affected.includes(id)||id===p.source?'failed':'success'})),edges:a}),frame('Affected artifacts',['Artifact'],affected.map(id=>[id]))],{affected,deployments:affected.filter(x=>x.startsWith('endpoint:')),count:affected.length});
}

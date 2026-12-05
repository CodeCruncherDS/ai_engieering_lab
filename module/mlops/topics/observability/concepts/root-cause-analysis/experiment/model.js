import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "nodes": [
    [
      "gateway",
      true
    ],
    [
      "feature-store",
      true
    ],
    [
      "model",
      true
    ],
    [
      "database",
      true
    ],
    [
      "auth",
      false
    ]
  ],
  "edges": [
    [
      "database",
      "feature-store"
    ],
    [
      "feature-store",
      "model"
    ],
    [
      "model",
      "gateway"
    ],
    [
      "auth",
      "gateway"
    ]
  ]
};
export const alternate={
  "nodes": [
    [
      "gateway",
      true
    ],
    [
      "feature-store",
      false
    ],
    [
      "model",
      true
    ],
    [
      "database",
      false
    ],
    [
      "auth",
      false
    ]
  ]
};
export function run(p=defaults){
const a=array(p.nodes,1,30),ids=new Map();for(const r of a){if(!Array.isArray(r)||r.length!==2||typeof r[0]!=='string'||typeof r[1]!=='boolean'||ids.has(r[0]))throw Error('Unique [service,failing] entries required');ids.set(r[0],r[1])}const edges=array(p.edges,0,100);for(const e of edges)if(!Array.isArray(e)||e.length!==2||!ids.has(e[0])||!ids.has(e[1])||e[0]===e[1])throw Error('Invalid edge');function upstream(id){const seen=new Set([id]),stack=[id];while(stack.length){const x=stack.pop();for(const [u,v] of edges)if(v===x&&!seen.has(u)){seen.add(u);stack.push(u)}}seen.delete(id);return [...seen].filter(u=>ids.get(u))}const roots=a.filter(([id,bad])=>bad&&!upstream(id).length).map(r=>r[0]);const rows=a.map(([id,bad])=>[id,bad?'failed':'healthy',upstream(id).join(', '),roots.includes(id)?'candidate root':'inspect']);return result([frame('Service topology',['Service','State'],a.map(([id,bad])=>[id,bad?'failed':'success']),'dag','Edges indicate dependency to consumer.',{nodes:a.map(([id,bad])=>({id,state:bad?'failed':'success'})),edges}),frame('Upstream failure evidence',['Service','State','Failed ancestors','Hypothesis'],rows),frame('Candidate roots',['Service'],roots.map(x=>[x]))],{candidateRoots:roots,affected:a.filter(r=>r[1]).length});
}

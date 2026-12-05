import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "edges": [
    [
      "extract",
      "features"
    ],
    [
      "features",
      "train"
    ],
    [
      "train",
      "evaluate"
    ],
    [
      "evaluate",
      "publish"
    ]
  ],
  "failed": "features",
  "cached": [
    "extract"
  ],
  "maxRepairTasks": 5
};
export const alternate={
  "maxRepairTasks": 2
};
export function run(p=defaults){
array(p.edges,1,50);for(const e of p.edges){validStrings(e,2,2);if(e[0]===e[1])throw Error('Self dependency');}const nodes=[...new Set(p.edges.flat())];const indegree=new Map(nodes.map(n=>[n,0]));for(const [,b] of p.edges)indegree.set(b,indegree.get(b)+1);const ordered=nodes.filter(n=>indegree.get(n)===0);for(let i=0;i<ordered.length;i++){for(const [a,b] of p.edges)if(a===ordered[i]){indegree.set(b,indegree.get(b)-1);if(indegree.get(b)===0)ordered.push(b)}}if(ordered.length!==nodes.length)throw Error('Cyclic dependency graph');validStrings(nodes);choice(p.failed,nodes);array(p.cached,0,50);p.cached.forEach(x=>choice(x,nodes));const affected=new Set([p.failed,...reachable(p.edges,p.failed)]),repair=ordered.filter(n=>affected.has(n)),limit=int(p.maxRepairTasks,0,100),allowed=repair.length<=limit;const rows=nodes.map(n=>[n,repair.includes(n)?(allowed?'rerun':'blocked'):p.cached.includes(n)?'reuse':'unchanged']);return report('Repair scope',['Task','Action'],rows,{repairTasks:repair.length,allowed,reused:rows.filter(r=>r[1]==='reuse').length,scheduled:allowed?repair:[]});
}

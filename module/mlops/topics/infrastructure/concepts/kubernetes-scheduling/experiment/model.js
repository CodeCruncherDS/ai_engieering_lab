import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "nodes": [
    [
      "n1",
      4,
      8
    ],
    [
      "n2",
      2,
      4
    ]
  ],
  "replicas": 5,
  "cpu": 1,
  "memoryGi": 2
};
export const alternate={
  "replicas": 8
};
export function run(p=defaults){
const nodes=array(p.nodes,1,20).map(([id,c,m])=>{validStrings([id]);return {id,c:num(c,0,1000),m:num(m,0,1000)}});unique(nodes.map(n=>n.id));const n=int(p.replicas,1,100),c=num(p.cpu,.001,1000),m=num(p.memoryGi,.001,1000),rows=[];let placed=0;for(let i=0;i<n;i++){const x=nodes.find(x=>x.c>=c&&x.m>=m);if(x){x.c-=c;x.m-=m;placed++}rows.push([i,x?.id||'pending',x?round(x.c):null,x?round(x.m):null])}return report('First-fit placements',['Pod','Node','Remaining CPU','Remaining GiB'],rows,{scheduled:placed,pending:n-placed});
}

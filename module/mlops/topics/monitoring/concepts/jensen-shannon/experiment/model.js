import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "reference": [
    80,
    20,
    0
  ],
  "current": [
    10,
    20,
    70
  ],
  "threshold": 0.2
};
export const alternate={
  "current": [
    80,
    20,
    0
  ]
};
export function run(p=defaults){
const [a,b]=distribution(p.reference,p.current),rows=a.map((v,i)=>{const q=b[i],m=(v+q)/2,kl=(x)=>x?x*Math.log2(x/m):0;return [i,round(v),round(q),round(m),.5*(kl(v)+kl(q))]});const js=rows.reduce((s,r)=>s+r[4],0);return report('Midpoint and divergence contributions',['Category','P','Q','M','Contribution'],rows.map(r=>r.map(x=>round(x,6))),{divergence:round(js,6),distance:round(Math.sqrt(js),6),alert:js>num(p.threshold,0,1)});
}

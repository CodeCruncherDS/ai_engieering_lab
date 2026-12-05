import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "championCorrect": [
    1,
    1,
    0,
    0,
    0,
    1,
    0,
    0,
    0,
    0
  ],
  "candidateCorrect": [
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1,
    1
  ],
  "alpha": 0.05,
  "minGain": 0.05
};
export const alternate={
  "candidateCorrect": [
    1,
    0,
    0,
    1,
    0,
    1,
    0,
    0,
    0,
    1
  ]
};
export function run(p=defaults){
const rows=paired(p.championCorrect,p.candidateCorrect);if(rows.some(r=>r.some(x=>x!==0&&x!==1)))throw Error('Correctness must be 0 or 1');let b=0,c=0;for(const [x,y] of rows){if(x&&!y)b++;if(!x&&y)c++}let n=b+c,k=Math.min(b,c),term=2**(-n),sum=term;for(let i=1;i<=k;i++){term*= (n-i+1)/i;sum+=term}const pv=n?Math.min(1,2*sum):1,gain=(c-b)/rows.length,alpha=num(p.alpha,.0001,1),min=num(p.minGain,0,1);return report('Paired correctness',['Example','Champion','Candidate'],rows.map((r,i)=>[i,...r]),{championOnly:b,candidateOnly:c,pValue:round(pv,6),gain:round(gain),eligible:pv<alpha&&gain>=min});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "latencies": [
    10,
    12,
    13,
    15,
    18,
    22,
    25,
    30,
    100,
    200
  ],
  "bounds": [
    20,
    50,
    100,
    200
  ],
  "seconds": 10
};
export const alternate={
  "latencies": [
    10,
    12,
    13,
    15,
    18,
    22,
    25,
    30,
    40,
    50
  ]
};
export function run(p=defaults){
const a=array(p.latencies,1,100).map(v=>num(v,0,1e9)),b=array(p.bounds,1,50).map(v=>num(v,0,1e9));if(b.some((x,i)=>i&&x<=b[i-1]))throw Error('Increasing bucket bounds required');const rows=b.map(x=>[x,a.filter(v=>v<=x).length]);rows.push(['+Inf',a.length]);return result([frame('Observed latency',['Request','Milliseconds'],a.map((v,i)=>[i,v]),'bars'),frame('Cumulative histogram',['Upper bound','Count'],rows,'bars'),frame('Latency summary',['Quantile','Milliseconds'],[['p50',percentile(a,.5)],['p95',percentile(a,.95)],['p99',percentile(a,.99)]],'bars')],{requestRate:round(a.length/num(p.seconds,.001,1e9)),p50:percentile(a,.5),p95:percentile(a,.95),p99:percentile(a,.99)});
}

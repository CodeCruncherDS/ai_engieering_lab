import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "requests": [
    "A",
    "B",
    "A",
    "C",
    "B",
    "A"
  ],
  "capacity": 2,
  "cold": 100,
  "warm": 10
};
export const alternate={
  "capacity": 1
};
export function run(p=defaults){
const a=array(p.requests,1,100),cap=int(p.capacity,1,20),cold=num(p.cold,0,1e6),warm=num(p.warm,0,1e6),cache=[],rows=[];let hits=0;for(const id of a){if(typeof id!=='string')throw Error('Model IDs must be strings');const i=cache.indexOf(id);if(i>=0){hits++;cache.splice(i,1)}else if(cache.length===cap)cache.shift();cache.push(id);rows.push([id,i>=0?'hit':'miss',cache.join(', '),i>=0?warm:cold])}return report('LRU residency',['Model','State','Resident','Latency'],rows,{hits,hitRate:round(hits/a.length),p95:percentile(rows.map(r=>r[3]),.95)});
}

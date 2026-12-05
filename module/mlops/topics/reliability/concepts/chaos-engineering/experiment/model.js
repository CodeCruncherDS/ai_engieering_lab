import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "normalCapacity": 600,
  "demand": [
    300,
    350,
    400,
    450,
    350
  ],
  "removedCapacity": 150,
  "start": 2,
  "duration": 2,
  "maxDrop": 0.02
};
export const alternate={
  "removedCapacity": 400
};
export function run(p=defaults){
const cap=num(p.normalCapacity,1,1e7),removed=num(p.removedCapacity,0,cap),d=array(p.demand,1,50),start=int(p.start,0,d.length-1),duration=int(p.duration,1,50),limit=num(p.maxDrop,0,1);let aborted=false,worst=0;const rows=d.map((x,i)=>{num(x,1,1e7);const active=!aborted&&i>=start&&i<start+duration,c=active?cap-removed:cap,drop=Math.max(0,x-c)/x;worst=Math.max(worst,drop);if(active&&drop>limit)aborted=true;return [i,x,c,round(drop,6),active?'fault injected':'normal']});return report('Steady-state and abort guard',['Step','Demand','Capacity','Drop fraction','State'],rows,{aborted,worstDrop:round(worst,6)});
}

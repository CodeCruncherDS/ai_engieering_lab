import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "values": [
    10,
    12,
    11,
    13,
    20,
    22,
    21,
    23,
    30,
    32,
    31,
    33
  ],
  "end": 12,
  "window": 4,
  "reference": "fixed"
};
export const alternate={
  "reference": "previous"
};
export function run(p=defaults){
const a=array(p.values,2,100).map(v=>num(v,-1e9,1e9)),end=int(p.end,2,a.length),w=int(p.window,1,Math.floor(end/2));if(!['fixed','previous'].includes(p.reference))throw Error('Choose reference type');const start=end-w,refStart=p.reference==='fixed'?0:start-w,ref=a.slice(refStart,refStart+w),cur=a.slice(start,end),x=mean(ref),y=mean(cur);return report('Window membership',['Index','Value','Window'],a.slice(0,end).map((v,i)=>[i,v,i>=start?'current':i>=refStart&&i<refStart+w?'reference':'unused']),{referenceMean:round(x),currentMean:round(y),relativeChange:x?round((y-x)/x):null,referenceStart:refStart});
}

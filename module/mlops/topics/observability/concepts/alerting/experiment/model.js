import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "values": [
    80,
    120,
    130,
    140,
    90,
    70,
    60
  ],
  "threshold": 100,
  "recovery": 80,
  "required": 2,
  "healthy": 2
};
export const alternate={
  "required": 4
};
export function run(p=defaults){
const a=array(p.values,1,100).map(v=>num(v,-1e9,1e9)),t=num(p.threshold,-1e9,1e9),r=num(p.recovery,-1e9,t),n=int(p.required,1,100),m=int(p.healthy,1,100);let bad=0,good=0,firing=false,fires=0,resolves=0;const rows=a.map((v,i)=>{bad=v>t?bad+1:0;good=v<=r?good+1:0;if(!firing&&bad>=n){firing=true;fires++;good=0}if(firing&&good>=m){firing=false;resolves++;bad=0}return [i,v,bad,good,firing?'firing':bad?'pending':'inactive']});return report('Alert state machine',['Evaluation','Signal','Bad streak','Healthy streak','State'],rows,{fired:fires,resolved:resolves,state:rows.at(-1)[4]});
}

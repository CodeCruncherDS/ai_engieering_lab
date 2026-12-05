import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "workMinutes": 100,
  "checkpointEvery": 20,
  "checkpointCost": 2,
  "interruptions": [
    35,
    75
  ],
  "restartMinutes": 5,
  "spotRate": 1,
  "onDemandRate": 3
};
export const alternate={
  "checkpointEvery": 50
};
export function run(p=defaults){
const work=int(p.workMinutes,1,500),every=int(p.checkpointEvery,1,500),cp=num(p.checkpointCost,0,100),restart=num(p.restartMinutes,0,100),spot=num(p.spotRate,0,1000),od=num(p.onDemandRate,0,1000);const interruptions=array(p.interruptions,0,20).map(x=>int(x,1,5000));unique(interruptions);interruptions.sort((a,b)=>a-b);let done=0,saved=0,t=0,lost=0,j=0,checks=0;const rows=[];while(done<work){if(j<interruptions.length&&interruptions[j]<=t){const loss=done-saved;lost+=loss;done=saved;t+=restart;rows.push(['interrupt',t,done,lost]);j++;continue}done++;t++;if(done%every===0&&done<work){t+=cp;saved=done;checks++;rows.push(['checkpoint',t,done,lost])}}rows.push(['complete',t,done,lost]);return report('Training progress',['Event','Elapsed min','Work min','Lost work'],rows,{elapsedMinutes:t,lostWorkMinutes:lost,checkpoints:checks,spotCost:round(t*spot/60,6),onDemandCost:round(work*od/60,6)});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "version": "v9",
  "required": [
    "train",
    "evaluate",
    "approve",
    "deploy"
  ],
  "events": [
    [
      "e1",
      "v9",
      "train",
      "job",
      1
    ],
    [
      "e2",
      "v9",
      "evaluate",
      "evaluator",
      2
    ],
    [
      "e3",
      "v9",
      "approve",
      "reviewer",
      3
    ],
    [
      "e4",
      "v9",
      "deploy",
      "release",
      4
    ]
  ]
};
export const alternate={
  "events": [
    [
      "e1",
      "v9",
      "train",
      "job",
      1
    ],
    [
      "e2",
      "v9",
      "evaluate",
      "evaluator",
      2
    ],
    [
      "e4",
      "v9",
      "deploy",
      "release",
      4
    ]
  ]
};
export function run(p=defaults){
const required=unique(validStrings(p.required)),a=array(p.events,0,100);validStrings([p.version]);unique(a.map(x=>x[0]));let last=-1,ordered=true,cursor=0;const rows=a.map(([id,v,stage,actor,t])=>{validStrings([id,v,stage,actor]);num(t,0,1e9);if(t<last)ordered=false;last=t;if(v===p.version&&stage===required[cursor])cursor++;return [id,v,stage,actor,t]});return report('Version-scoped audit events',['Event','Version','Stage','Actor','Time'],rows,{ordered,matched:cursor,coverage:ratio(cursor,required.length),complete:ordered&&cursor===required.length});
}

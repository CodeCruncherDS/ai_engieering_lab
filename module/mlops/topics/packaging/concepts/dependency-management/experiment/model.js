import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "catalog": {
    "runtime": [
      {
        "version": 2,
        "deps": {
          "numeric": [
            2,
            3
          ]
        }
      },
      {
        "version": 1,
        "deps": {
          "numeric": [
            1,
            1
          ]
        }
      }
    ],
    "eval": [
      {
        "version": 1,
        "deps": {
          "numeric": [
            1,
            1
          ]
        }
      }
    ],
    "numeric": [
      {
        "version": 3,
        "deps": {}
      },
      {
        "version": 2,
        "deps": {}
      },
      {
        "version": 1,
        "deps": {}
      }
    ]
  },
  "requirements": {
    "runtime": [
      1,
      2
    ],
    "eval": [
      1,
      1
    ]
  }
};
export const alternate={
  "requirements": {
    "runtime": [
      2,
      2
    ],
    "eval": [
      1,
      1
    ]
  }
};
export function run(p=defaults){
const catalog=p.catalog,roots=p.requirements;if(!catalog||typeof catalog!=='object'||!roots||typeof roots!=='object')throw Error('Use catalog and requirements objects');const names=Object.keys(catalog);if(names.length<1||names.length>10)throw Error('Use 1–10 packages');const range=r=>{array(r,2,2);int(r[0],0,1000);int(r[1],r[0],1000);return r};for(const n of names){array(catalog[n],1,8);for(const v of catalog[n]){int(v.version,0,1000);for(const r of Object.values(v.deps||{}))range(r)}}for(const r of Object.values(roots))range(r);const events=[];let attempts=0;function solve(assign,constraints){if(++attempts>5000)throw Error('Search limit exceeded; reduce catalog size');for(const [n,v] of Object.entries(assign))if(!(constraints[n]||[]).every(([a,b])=>v>=a&&v<=b))return null;const unresolved=Object.keys(constraints).find(n=>!Object.hasOwn(assign,n));if(!unresolved)return assign;const options=(catalog[unresolved]||[]).filter(v=>constraints[unresolved].every(([a,b])=>v.version>=a&&v.version<=b)).sort((a,b)=>b.version-a.version);if(!options.length){events.push([unresolved,'—','conflict']);return null}for(const v of options){events.push([unresolved,v.version,'try']);const next=clone(constraints);for(const [n,r] of Object.entries(v.deps||{}))(next[n]??=[]).push(r);const sol=solve({...assign,[unresolved]:v.version},next);if(sol)return sol;events.push([unresolved,v.version,'backtrack'])}return null}const constraints=Object.fromEntries(Object.entries(roots).map(([k,v])=>[k,[v]])),lock=solve({},constraints);return result([frame('Direct requirements',['Package','Minimum','Maximum'],Object.entries(roots).map(([k,v])=>[k,...v]),'table','Every selected version must satisfy all direct and transitive ranges.'),frame('Candidate distributions',['Package','Version','Dependencies'],names.flatMap(n=>catalog[n].map(v=>[n,v.version,JSON.stringify(v.deps)])),'table','Candidates are searched from newer to older versions.'),frame('Backtracking trace',['Package','Version','Action'],events.slice(0,80),'table','A conflict triggers a search of alternative assignments.'),frame('Resolved lock',['Package','Pinned version'],lock?Object.entries(lock):[['resolution','conflict']],'registry','Only a globally consistent assignment is a valid lock.')],{resolved:lock!==null,lock,attempts,backtracks:events.filter(e=>e[2]==='backtrack').length});
}

import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "model": "prod.ml.forecast",
  "aliases": {
    "Champion": 7,
    "Challenger": 8
  },
  "alias": "Champion",
  "versions": [
    [
      7,
      true,
      true
    ],
    [
      8,
      false,
      true
    ]
  ],
  "executeAllowed": true,
  "endpointVersion": 6,
  "reconcile": true
};
export const alternate={
  "executeAllowed": false
};
export function run(p=defaults){
validStrings([p.model,p.alias]);if(p.model.split('.').length!==3)throw Error('Expected catalog.schema.model');const v=array(p.versions,1,50).map(([n,valid,sig])=>[int(n,1,1e6),truth(valid),truth(sig)]);unique(v.map(r=>r[0]));if(!p.aliases||!Object.hasOwn(p.aliases,p.alias))throw Error('Alias not found');const desired=int(p.aliases[p.alias],1,1e6),rec=v.find(r=>r[0]===desired),current=int(p.endpointVersion,1,1e6),allowed=truth(p.executeAllowed),update=truth(p.reconcile),eligible=!!rec&&rec[1]&&rec[2]&&allowed,observed=eligible&&update?desired:current;return report('Version and endpoint reconciliation',['Stage','Version','State'],[['Alias target',desired,'desired'],['Registry validation',desired,eligible?'pass':'blocked'],['Observed before',current,'loaded'],['Observed after',observed,observed===desired?'reconciled':'stale']],{desiredVersion:desired,endpointVersion:observed,eligible,reconciled:observed===desired});
}

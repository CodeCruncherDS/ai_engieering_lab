import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "roles": {
    "alice": "trainer",
    "bob": "reviewer",
    "release-bot": "deployer",
    "service": "consumer"
  },
  "actions": [
    {
      "actor": "alice",
      "action": "register",
      "version": 2,
      "lineage": true
    },
    {
      "actor": "bob",
      "action": "approve",
      "version": 2
    },
    {
      "actor": "release-bot",
      "action": "promote",
      "version": 2
    },
    {
      "actor": "service",
      "action": "load",
      "version": 2
    }
  ],
  "champion": 1
};
export const alternate={
  "actions": [
    {
      "actor": "alice",
      "action": "register",
      "version": 2,
      "lineage": true
    },
    {
      "actor": "alice",
      "action": "approve",
      "version": 2
    },
    {
      "actor": "alice",
      "action": "promote",
      "version": 2
    },
    {
      "actor": "release-bot",
      "action": "promote",
      "version": 2
    }
  ]
};
export function run(p=defaults){
const roles=p.roles,actions=array(p.actions,1,40);if(!roles||typeof roles!=='object'||Array.isArray(roles))throw Error('roles object required');let champion=int(p.champion,1,1e6);const models=new Map(),audit=[];for(const [i,q] of actions.entries()){const role=Object.hasOwn(roles,q.actor)?roles[q.actor]:'none',v=int(q.version,1,1e6),action=choice(q.action,['register','approve','promote','load']);let reason='';const entry=models.get(v);if(action==='register'){if(role!=='trainer')reason='trainer role required';else if(q.lineage!==true)reason='lineage missing';else if(entry||v===champion)reason='version already exists';else models.set(v,{owner:q.actor,approvedBy:null})}else if(action==='approve'){if(role!=='reviewer')reason='reviewer role required';else if(!entry)reason='unknown candidate';else if(entry.owner===q.actor)reason='independent approval required';else entry.approvedBy=q.actor}else if(action==='promote'){if(role!=='deployer')reason='deployer role required';else if(!entry?.approvedBy)reason='approval missing';else champion=v}else if(action==='load'){if(role!=='consumer')reason='consumer role required';else if(v!==champion)reason='not production champion'}audit.push([i+1,q.actor,action,v,reason?'deny':'allow',reason||'policy satisfied'])}return result([frame('Illustrative RBAC policy',['Actor','Role'],Object.entries(roles),'table','Use independent identities for training, review and release.'),frame('Authorization and audit events',['#','Actor','Action','Version','Decision','Reason'],audit,'table','Every allowed and denied action contributes evidence.'),frame('Candidate review state',['Version','Requester','Approver'],[...models].map(([v,x])=>[v,x.owner,x.approvedBy]),'registry','The approval record must be independent of the requester.'),frame('Production reference',['Alias','Version'],[['Champion',champion]],'aliases','Only a permitted promotion advances production intent.',{versions:[...new Set([p.champion,...models.keys()])],aliases:{Champion:champion}})],{champion,allowed:audit.filter(r=>r[4]==='allow').length,denied:audit.filter(r=>r[4]==='deny').length,audit});
}

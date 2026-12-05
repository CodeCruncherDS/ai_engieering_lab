import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "versions": [
    1,
    2,
    3
  ],
  "aliases": {
    "Champion": 1,
    "Challenger": 2
  },
  "target": 2,
  "pinned": 1,
  "refresh": true
};
export const alternate={
  "refresh": false
};
export function run(p=defaults){
const versions=array(p.versions,1,30).map(v=>int(v,1,1e6)),alias=clone(p.aliases),target=int(p.target,1,1e6),pinned=int(p.pinned,1,1e6);if(!alias||typeof alias!=='object'||Array.isArray(alias)||!versions.includes(alias.Champion)||!versions.includes(pinned)||Object.values(alias).some(v=>!versions.includes(v)))throw Error('Alias and pinned versions must exist');const before=alias.Champion,valid=versions.includes(target);const after={...alias};if(valid)after.Champion=target;const loaded=p.refresh===true?after.Champion:before;const snap=(label,a)=>frame(label,['Alias','Version'],Object.entries(a),'aliases','Named references point to registered versions; numeric references remain pinned.',{versions,aliases:a});return result([snap('Registry before update',alias),frame('Release request',['Requested target','Validation'],[[target,valid?'exists':'missing version']],'table','Reject references to nonexistent versions.'),snap('Registry after update',after),frame('Consumer resolution',['Consumer','Version'],[['Alias read',after.Champion],['Pinned batch',pinned],['Loaded service',loaded]],'registry','Only an explicit refresh changes the model already loaded in memory.')],{updated:valid,champion:after.Champion,pinned,loaded,drift:loaded!==after.Champion});
}

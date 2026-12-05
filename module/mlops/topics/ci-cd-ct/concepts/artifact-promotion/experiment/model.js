import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,queue,distribution,prob,percentile,gate,paired} from '../../../../../../common/simulation/production.js';
export const defaults={
  "digest": "sha256:abc",
  "environmentDigests": [
    "sha256:abc",
    "sha256:abc",
    "sha256:abc"
  ]
};
export const alternate={
  "environmentDigests": [
    "sha256:abc",
    "sha256:def",
    "sha256:abc"
  ]
};
export function run(p=defaults){
const ds=array(p.environmentDigests,1,10),rows=[];let pass=true;for(const [i,d] of ds.entries()){if(typeof d!=='string'||typeof p.digest!=='string')throw Error('Digest identifiers must be strings');const ok=d===p.digest;rows.push([i,d,pass?(ok?'verified':'mismatch'):'blocked']);pass=pass&&ok}return report('Artifact identity chain',['Environment','Digest','State'],rows,{promoted:pass,verified:rows.filter(r=>r[2]==='verified').length});
}

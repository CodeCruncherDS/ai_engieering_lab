import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "expected": {
    "model": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "signature": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  },
  "observed": {
    "model": "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa",
    "signature": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  }
};
export const alternate={
  "observed": {
    "model": "cccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccccc",
    "signature": "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb"
  }
};
export function run(p=defaults){
const e=p.expected,o=p.observed;if(!e||!o||Array.isArray(e)||Array.isArray(o)||typeof e!=='object'||typeof o!=='object')throw Error('Digest maps required');const ids=[...new Set([...Object.keys(e),...Object.keys(o)])];array(ids,1,50);for(const v of [...Object.values(e),...Object.values(o)])if(typeof v!=='string'||!(/^[a-f0-9]{64}$/i.test(v)))throw Error('SHA-256 hex digest required');const rows=ids.map(k=>[k,e[k]?.slice(0,12)??null,o[k]?.slice(0,12)??null,Object.hasOwn(e,k)&&Object.hasOwn(o,k)&&e[k].toLowerCase()===o[k].toLowerCase()]);return report('Manifest comparison',['Artifact','Expected prefix','Observed prefix','Match'],rows,{verified:rows.filter(r=>r[3]).length,failed:rows.filter(r=>!r[3]).map(r=>r[0]),passed:rows.every(r=>r[3])});
}

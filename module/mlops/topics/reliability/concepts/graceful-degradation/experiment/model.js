import {frame,result,num,int,array,mean,round,rng,choice,fingerprint} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {truth,unique,validStrings,reachable} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "requests": 1000,
  "primaryCapacity": 700,
  "fallbackCapacity": 250,
  "primaryQuality": 0.92,
  "fallbackQuality": 0.7,
  "fallbackAllowed": true
};
export const alternate={
  "fallbackAllowed": false
};
export function run(p=defaults){
const n=int(p.requests,1,1e7),primary=Math.min(n,int(p.primaryCapacity,0,1e7)),fallbackCapacity=int(p.fallbackCapacity,0,1e7),f=truth(p.fallbackAllowed)?Math.min(n-primary,fallbackCapacity):0,q=num(p.primaryQuality,0,1),fq=num(p.fallbackQuality,0,1),served=primary+f;return series('Request outcomes',[['Primary',primary],['Fallback',f],['Rejected',n-served]],{served,rejected:n-served,coverage:round(served/n,6),servedQuality:served?round((primary*q+f*fq)/served,6):null});
}

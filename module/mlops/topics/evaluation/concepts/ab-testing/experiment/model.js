import {frame,result,num,int,array,mean,round,rng,schedule,timeline,fingerprint,choice} from '../../../../../../common/simulation/training.js';
import {report,series,gate} from '../../../../../../common/simulation/production.js';
import {binary,ratio,unique,truth,exactPermutation,normalInterval,reachable,evidence,validStrings} from '../../../../../../common/simulation/assurance.js';
export const defaults={
  "aN": 10000,
  "aSuccess": 1200,
  "bN": 10000,
  "bSuccess": 1350,
  "minEffect": 0.005,
  "minN": 1000
};
export const alternate={
  "aN": 200,
  "aSuccess": 24,
  "bN": 200,
  "bSuccess": 27
};
export function run(p=defaults){
const a=int(p.aN,1,1000000),b=int(p.bN,1,1000000),x=int(p.aSuccess,0,a),y=int(p.bSuccess,0,b),m=num(p.minEffect,0,1),n=int(p.minN,1,1000000),pa=x/a,pb=y/b,ci=normalInterval(pa,a,pb,b),adequate=a>=n&&b>=n&&Math.min(x,a-x,y,b-y)>=10;return report('Randomized cohorts',['Arm','Users','Conversions','Rate'],[['A',a,x,round(pa,6)],['B',b,y,round(pb,6)]],{...ci,adequate,promote:adequate&&ci.lower>=m});
}

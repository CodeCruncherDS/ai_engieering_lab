import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "championVersion": 1,
  "candidateVersion": 2,
  "championAUC": 0.82,
  "candidateAUC": 0.85,
  "minAUC": 0.8,
  "minGain": 0.01,
  "latency": 70,
  "maxLatency": 100,
  "disparity": 0.04,
  "maxDisparity": 0.05,
  "signatureValid": true,
  "integrityValid": true,
  "approved": true
};
export const alternate={
  "latency": 140
};
export function run(p=defaults){
const cv=int(p.championVersion,1,1e6),nv=int(p.candidateVersion,1,1e6),a=num(p.championAUC,0,1),b=num(p.candidateAUC,0,1),min=num(p.minAUC,0,1),gain=num(p.minGain,-1,1),lat=num(p.latency,0,1e6),maxLat=num(p.maxLatency,0,1e6),disp=num(p.disparity,0,1),maxDisp=num(p.maxDisparity,0,1);const gates=[['Absolute AUC',round(b),'>= '+min,b>=min],['Relative gain',round(b-a),'>= '+gain,b-a+1e-12>=gain],['p95 latency',lat,'<= '+maxLat,lat<=maxLat],['Disparity',disp,'<= '+maxDisp,disp<=maxDisp],['Signature',p.signatureValid,'true',p.signatureValid===true],['Integrity',p.integrityValid,'true',p.integrityValid===true],['Approval',p.approved,'true',p.approved===true]];const pass=gates.every(g=>g[3]);return result([frame('Candidate comparison',['Version','AUC'],[['Champion v'+cv,a],['Candidate v'+nv,b]],'bars','Evaluate on comparable held-out evidence.'),frame('Gate results',['Gate','Observed','Requirement','Decision'],gates.map(g=>[g[0],g[1],g[2],g[3]?'pass':'fail']),'table','All mandatory gates must pass.'),frame('Release decision',['Gate','State'],gates.map(g=>[g[0],g[3]?'pass':'fail']),'gates','A failed gate prevents the pointer update.',{gates:gates.map(g=>({label:g[0],pass:g[3]}))}),frame('Registry after decision',['Reference','Version'],[['Champion',pass?nv:cv],['Candidate',nv]],'aliases','Registry promotion is not proof of runtime deployment.',{versions:[...new Set([cv,nv])],aliases:{Champion:pass?nv:cv,Candidate:nv}})],{promoted:pass,champion:pass?nv:cv,failedGates:gates.filter(g=>!g[3]).map(g=>g[0])});
}

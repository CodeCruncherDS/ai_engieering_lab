import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "weights": [
    2,
    -1
  ],
  "bias": 0.5,
  "input": [
    3,
    4
  ],
  "schemaVersion": 1,
  "expectedVersion": 1,
  "tamper": false
};
export const alternate={
  "tamper": true
};
export function run(p=defaults){
const w=array(p.weights,1,12).map(v=>num(v,-1000,1000)),x=array(p.input,w.length,w.length).map(v=>num(v,-1000,1000)),b=num(p.bias,-1000,1000),v=int(p.schemaVersion,1,10),expected=int(p.expectedVersion,1,10);const state={version:v,weights:w,bias:b},serialized=JSON.stringify(state),hash=fingerprint(serialized),modified=clone(state);if(p.tamper===true)modified.weights[0]+=.25;const received=JSON.stringify(modified),integrity=hash===fingerprint(received),compatible=v===expected,source=w.reduce((s,a,i)=>s+a*x[i],b),output=integrity&&compatible?JSON.parse(received).weights.reduce((s,a,i)=>s+a*x[i],b):null;return result([frame('Model state',['Field','Value'],[['Version',v],['Weights',JSON.stringify(w)],['Bias',b]],'table','Store architecture and ordered state in a documented format.'),frame('Immutable artifact',['Bytes','Teaching fingerprint'],[[serialized.length,hash]],'layers','The small JSON example is safe to parse as data; the fingerprint is not cryptographic.'),frame('Load gate',['Check','Result'],[['Integrity',integrity?'pass':'fail'],['Schema',compatible?'pass':'fail']],'registry','Reject mismatched bytes or schema before restoration.'),frame('Prediction parity',['Source','Restored'],[[round(source),output===null?'blocked':round(output)]],'table','No restored output is available when the load gate fails.')],{integrity,compatible,output:output===null?null:round(output),parity:output!==null&&Math.abs(output-source)<1e-12});
}

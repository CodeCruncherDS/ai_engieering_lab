import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "input": [
    2,
    -1
  ],
  "weights": [
    [
      1.5,
      0.5
    ],
    [
      -1,
      2
    ]
  ],
  "bias": [
    0.2,
    0.1
  ],
  "opset": 17,
  "runtimeOpset": 17,
  "supportedOps": [
    "MatMul",
    "Add",
    "Relu"
  ],
  "tolerance": 1e-06
};
export const alternate={
  "supportedOps": [
    "MatMul",
    "Add"
  ]
};
export function run(p=defaults){
const x=array(p.input,2,2).map(v=>num(v,-1000,1000)),W=array(p.weights,2,2).map(r=>array(r,2,2).map(v=>num(v,-1000,1000))),b=array(p.bias,2,2).map(v=>num(v,-1000,1000)),opset=int(p.opset,1,30),runtime=int(p.runtimeOpset,1,30),tol=num(p.tolerance,0,1),ops=array(p.supportedOps,0,20);const names=['MatMul','Add','Relu'],bad=names.filter(n=>!ops.includes(n));const nodes=[{id:'Input',state:'success'},...names.map(n=>({id:n,state:bad.includes(n)?'failed':'pending'})),{id:'Output',state:'pending'}],edges=[['Input','MatMul'],['MatMul','Add'],['Add','Relu'],['Relu','Output']];const frames=[dagFrame('Computational graph',nodes,edges,'Operators consume and produce tensors in dependency order.'),frame('Runtime compatibility',['Check','Required','Available'],[['Opset',opset,runtime],...names.map(n=>[n,'yes',ops.includes(n)?'yes':'no'])],'table','Reject unsupported operators or operator sets before inference.')];if(runtime<opset||bad.length){frames.push(frame('Execution blocked',['Reason','Value'],[['Opset mismatch',runtime<opset],['Unsupported operators',bad.join(', ')]],'registry','No valid target prediction is produced.'));return result(frames,{compatible:false,parity:null,output:null})}const z=W.map(r=>r.reduce((s,v,i)=>s+v*x[i],0)),biased=z.map((v,i)=>v+b[i]),y=biased.map(v=>Math.max(0,v)),source=W.map((r,i)=>Math.max(0,x[0]*r[0]+x[1]*r[1]+b[i])),err=Math.max(...y.map((v,i)=>Math.abs(v-source[i])));frames.push(frame('Matrix multiplication',['Tensor','Value 0','Value 1'],[['Input',...x],['MatMul',...z]],'tensor','Each row of W contributes a dot product with the input vector.',{tensor:W,vector:x,output:z}),frame('Bias and activation',['Tensor','Value 0','Value 1'],[['Linear',...biased],['ReLU',...y]],'bars2','Negative activations are clipped to zero.'),frame('Prediction parity',['Output','Source','Target'],source.map((v,i)=>[i,round(v),round(y[i])]),'table','Compare representative outputs using a declared tolerance.'));return result(frames,{compatible:true,output:y.map(v=>round(v)),maxError:err,parity:err<=tol});
}

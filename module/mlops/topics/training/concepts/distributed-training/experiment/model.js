import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "data": [
    [
      1,
      2
    ],
    [
      2,
      4
    ],
    [
      3,
      6
    ],
    [
      4,
      8
    ],
    [
      5,
      10
    ],
    [
      6,
      12
    ],
    [
      7,
      14
    ]
  ],
  "workers": 3,
  "weight": 1,
  "learningRate": 0.01,
  "aggregation": "weighted",
  "gradientMB": 100,
  "bandwidthGBps": 10,
  "latencyMs": 0.2,
  "computeMsPerSample": 3
};
export const alternate={
  "aggregation": "naive"
};
export function run(p=defaults){
const a=samples(p.data),k=int(p.workers,1,Math.min(8,a.length)),w=num(p.weight,-100,100),lr=num(p.learningRate,.00001,1),mode=choice(p.aggregation,['weighted','naive']),mb=num(p.gradientMB,0,100000),bw=num(p.bandwidthGBps,.01,1000),lat=num(p.latencyMs,0,1000),comp=num(p.computeMsPerSample,.01,1000);const shards=Array.from({length:k},(_,i)=>a.filter((_,j)=>j%k===i)),gs=shards.map(s=>grad(w,s)),actual=grad(w,a),weighted=gs.reduce((s,g,i)=>s+g*shards[i].length,0)/a.length,naive=mean(gs),g=mode==='weighted'?weighted:naive,bytes=2*(k-1)*mb/k,comm=bytes/bw+2*(k-1)*lat,compute=Math.max(...shards.map(s=>s.length))*comp,step=compute+comm;return result([frame('Replica sharding',['Worker','Samples'],shards.map((s,i)=>['GPU '+i,s.length]),'bars','Every replica begins from the same weight; data shards may be uneven.'),frame('Local backward gradients',['Worker','Batch size','Local mean'],gs.map((g,i)=>['GPU '+i,shards[i].length,round(g)]),'table','Each worker computes the gradient on its own shard.'),frame('Ring collective',['Worker','Gradient'],gs.map((g,i)=>['GPU '+i,round(g)]),'ring','The collective combines partial gradients; arrows show the logical ring.',{nodes:gs.map((g,i)=>({label:'GPU '+i,value:round(g)})),aggregate:round(g)}),frame('Aggregation comparison',['Method','Gradient'],[['Global exact',round(actual)],['Weighted',round(weighted)],['Naive',round(naive)]],'bars','Equal-weight worker averaging is not generally equal-weight example averaging.'),frame('Step time budget',['Cost','Milliseconds'],[['Compute',round(compute)],['Communication',round(comm)]],'bars','Idealized sequential compute and communication; no overlap.')],{gradient:round(g),globalGradient:round(actual),gradientError:round(Math.abs(g-actual)),newWeight:round(w-lr*g),transferMBPerRank:round(bytes),stepMs:round(step),efficiency:round(a.length*comp/(k*step))});
}

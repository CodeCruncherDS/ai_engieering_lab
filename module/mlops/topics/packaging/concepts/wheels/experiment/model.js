import {round,num,int,array,choice,clone,frame,result,rng,shuffled,fingerprint,mean,samples,mse,grad,train,fitSlope,dagFrame,schedule,timeline} from '../../../../../../common/simulation/training.js';
export const defaults={
  "wheels": [
    "preprocess-1.0-cp311-cp311-manylinux_2_17_x86_64.whl",
    "preprocess-1.0-cp311-cp311-manylinux_2_17_aarch64.whl",
    "preprocess-1.0-py3-none-any.whl"
  ],
  "targetTags": [
    "cp311-cp311-manylinux_2_17_x86_64",
    "py3-none-any"
  ]
};
export const alternate={
  "targetTags": [
    "cp311-cp311-manylinux_2_17_aarch64",
    "py3-none-any"
  ]
};
export function run(p=defaults){
const wheels=array(p.wheels,1,20),tags=array(p.targetTags,1,40).map(String);const parsed=wheels.map(filename=>{if(typeof filename!=='string'||!filename.endsWith('.whl'))throw Error('Invalid wheel filename');const parts=filename.slice(0,-4).split('-');if(parts.length!==5&&parts.length!==6)throw Error('Expected wheel filename with optional build tag');const [py,abi,plat]=parts.slice(-3);const triples=py.split('.').flatMap(a=>abi.split('.').flatMap(b=>plat.split('.').map(c=>`${a}-${b}-${c}`)));if(triples.length>100)throw Error('Too many expanded tags');const ranks=triples.map(t=>tags.indexOf(t)).filter(i=>i>=0);return {filename,name:parts[0],version:parts[1],triples,rank:ranks.length?Math.min(...ranks):null}});if(new Set(parsed.map(x=>x.name+'@'+x.version)).size!==1)throw Error('This lab compares one package version at a time');const ranked=parsed.filter(x=>x.rank!==null).sort((a,b)=>a.rank-b.rank||a.filename.localeCompare(b.filename));return result([frame('Distribution candidates',['Wheel','Expanded tags'],parsed.map(x=>[x.filename,x.triples.join(', ')]),'table','Compressed tags expand into supported Python/ABI/platform combinations.'),frame('Target preference order',['Rank','Supported tag'],tags.map((t,i)=>[i,t]),'table','The ordered list stands in for tags produced by the target packaging library.'),frame('Tag intersection',['Wheel','Match','Preference'],parsed.map(x=>[x.filename,x.rank===null?'incompatible':'compatible',x.rank]),'table','Only candidates whose triples intersect the environment are eligible.'),frame('Selected built distribution',['Decision','Wheel'],[[ranked.length?'compatible wheel':'no compatible wheel',ranked[0]?.filename??'none']],'registry','Dependency resolution and import testing are separate checks.')],{selected:ranked[0]?.filename??null,compatible:ranked.length});
}

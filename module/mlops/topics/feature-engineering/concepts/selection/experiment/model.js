const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"features": {"usage": [1, 2, 3, 4, 5], "noise": [3, 1, 5, 2, 4], "inverse": [5, 4, 3, 2, 1]}, "target": [1, 2, 3, 4, 5], "k": 2};
export const visual="bars";
export function run(p=defaults){const scores=Object.entries(p.features).map(([k,v])=>[k,Math.abs(corr(v,p.target))]).sort((a,b)=>b[1]-a[1]);const chosen=scores.slice(0,p.k);return result([frame('Candidate feature vectors',Object.entries(p.features).map(([k,v])=>[k,v.join(', ')]),['Feature','Values']),frame('Absolute Pearson ranking',scores,['Feature','Score']),frame('Selected subset',chosen,['Feature','Score'])],{selected:chosen.map(r=>r[0]),discarded:scores.length-chosen.length});}

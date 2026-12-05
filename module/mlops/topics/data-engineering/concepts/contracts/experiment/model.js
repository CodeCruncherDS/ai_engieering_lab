const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"old": {"id": "string", "price": "number INR"}, "next": {"id": "string", "price": "number paise", "category": "string?"}};
export const visual="grid";
export function run(p=defaults){const rows=Object.entries(p.old).map(([k,v])=>[k,v,p.next[k]??'removed',p.next[k]===v?'compatible':'breaking']);for(const [k,v] of Object.entries(p.next))if(!(k in p.old))rows.push([k,'new',v,v.endsWith('?')?'compatible':'breaking']);return result([frame('Producer schema',Object.entries(p.old),['Field','Type/meaning']),frame('Proposed schema',Object.entries(p.next),['Field','Type/meaning']),frame('Consumer compatibility',rows,['Field','Old','New','Verdict'])],{breaking:rows.filter(r=>r[3]==='breaking').length});}

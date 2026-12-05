const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"events": [{"user": "A", "ts": 1, "type": "click"}, {"user": "B", "ts": 2, "type": "view"}, {"user": "A", "ts": 3, "type": "click"}, {"user": "B", "ts": 4, "type": "click"}], "since": 2};
export const visual="grid";
export function run(p=defaults){const raw=p.events.map(r=>[r.user,r.ts,r.type]);const groups=new Map();for(const e of p.events.filter(e=>e.ts>=p.since&&e.type==='click'))groups.set(e.user,(groups.get(e.user)||0)+1);const out=[...groups];return result([frame('Raw immutable events',raw,['User','Time','Type']),frame('Incremental filter',raw.filter(r=>r[1]>=p.since&&r[2]==='click'),['User','Time','Type']),frame('SQL GROUP BY user',out,['User','Click count'])],{raw:raw.length,groups:out.length,clicks:out.reduce((a,r)=>a+r[1],0)});}

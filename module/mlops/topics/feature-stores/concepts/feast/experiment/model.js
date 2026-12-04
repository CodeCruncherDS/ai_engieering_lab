const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"history": [{"key": "A", "event": 1, "available": 2, "value": 10}, {"key": "A", "event": 5, "available": 6, "value": 20}, {"key": "B", "event": 3, "available": 4, "value": 7}], "materialize": 6, "request": 8, "ttl": 4, "key": "A"};
export const visual="timeline";
export function run(p=defaults){const eligible=p.history.filter(r=>r.event<=p.materialize&&r.available<=p.materialize);const latest=new Map();for(const r of eligible)if(!latest.has(r.key)||latest.get(r.key).event<=r.event)latest.set(r.key,r);const r=latest.get(p.key);const fresh=r&&p.request-r.event<=p.ttl;return result([frame('Registered feature history',p.history.map(r=>[r.key,r.event,r.available,r.value]),['Entity','Event','Available','Value']),frame('Materialized online values',[...latest.values()].map(r=>[r.key,r.event,r.value]),['Entity','Event','Value']),frame('Online lookup',[[p.key,fresh?r.value:null,fresh?'fresh':'missing/stale']],['Entity','Value','Status'])],{value:fresh?r.value:null,age:r?p.request-r.event:null});}

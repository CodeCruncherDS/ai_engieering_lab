const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"history": [{"key": "A", "event": 1, "available": 1, "value": 10}, {"key": "A", "event": 5, "available": 6, "value": 20}], "sync": 4, "ttl": 5, "requests": [{"key": "A", "time": 5}, {"key": "A", "time": 8}, {"key": "B", "time": 8}]};
export const visual="timeline";
export function run(p=defaults){const online=new Map();for(const r of p.history.filter(r=>r.available<=p.sync))if(!online.has(r.key)||online.get(r.key).event<=r.event)online.set(r.key,r);const out=p.requests.map(r=>{const f=online.get(r.key);return [r.key,r.time,f?.value??null,f?r.time-f.event:null,f&&r.time-f.event<=p.ttl?'fresh':'stale/missing']});return result([frame('Offline historical records',p.history.map(r=>[r.key,r.event,r.available,r.value]),['Key','Event','Available','Value']),frame('Online cache at sync time',[...online.values()].map(r=>[r.key,r.event,r.value]),['Key','Event','Value']),frame('Serving requests',out,['Key','Request','Value','Age','Status'])],{stale:out.filter(r=>r[4]!=='fresh').length,requests:out.length});}

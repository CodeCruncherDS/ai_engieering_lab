const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"history": [{"key": "A", "event": 1, "available": 2, "value": 10}, {"key": "A", "event": 4, "available": 7, "value": 20}, {"key": "A", "event": 9, "available": 10, "value": 30}], "labels": [{"key": "A", "cutoff": 5}, {"key": "A", "cutoff": 8}, {"key": "B", "cutoff": 8}], "ttl": 10};
export const visual="timeline";
export function run(p=defaults){const out=p.labels.map(l=>{const candidates=p.history.filter(r=>r.key===l.key&&r.event<=l.cutoff&&r.available<=l.cutoff&&l.cutoff-r.event<=p.ttl).sort((a,b)=>b.event-a.event||b.available-a.available);const r=candidates[0];return [l.key,l.cutoff,r?.event??null,r?.value??null]});return result([frame('Feature history',p.history.map(r=>[r.key,r.event,r.available,r.value]),['Entity','Event','Available','Value']),frame('Prediction cutoffs',p.labels.map(r=>[r.key,r.cutoff]),['Entity','Cutoff']),frame('As-of join result',out,['Entity','Cutoff','Matched time','Value'])],{matched:out.filter(r=>r[2]!==null).length,missing:out.filter(r=>r[2]===null).length});}

const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"records": [{"id": "A", "event": 2, "available": 4, "cutoff": 5}, {"id": "B", "event": 7, "available": 8, "cutoff": 5}, {"id": "C", "event": 3, "available": 6, "cutoff": 5}]};
export const visual="timeline";
export function run(p=defaults){const rows=p.records.map(r=>[r.id,r.event,r.available,r.cutoff,r.available<=r.cutoff&&r.event<=r.cutoff?'eligible':'leaked']);const bad=rows.filter(r=>r[4]==='leaked');return result([frame('Prediction cutoffs',rows.map(r=>r.slice(0,4)),['ID','Event','Available','Cutoff']),frame('Availability audit',rows,['ID','Event','Available','Cutoff','Verdict']),frame('Safe training rows',rows.filter(r=>r[4]==='eligible'),['ID','Event','Available','Cutoff','Verdict'],'accept')],{leaked:bad.length,safe:rows.length-bad.length});}

const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"initial": {"A": 10, "B": 20}, "commits": [{"A": 15, "C": 30}, {"B": null}], "version": 0};
export const visual="grid";
export function run(p=defaults){const states=[new Map(Object.entries(p.initial))];for(const op of p.commits){const next=new Map(states.at(-1));for(const [k,v] of Object.entries(op))v===null?next.delete(k):next.set(k,v);states.push(next)}if(!states[p.version])throw Error('Unknown snapshot');return result([...states.map((s,i)=>frame('Commit v'+i,[...s],['Key','Value'])),frame('Pinned read v'+p.version,[...states[p.version]],['Key','Value'])],{latest:states.length-1,pinned:p.version,rows:states[p.version].size});}

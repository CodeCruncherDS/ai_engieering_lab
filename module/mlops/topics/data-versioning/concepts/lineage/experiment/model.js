const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"edges": [["Raw", "Features"], ["Features", "Train"], ["Train", "Registry"], ["Registry", "Serve"], ["Features", "Audit"]], "start": "Features", "direction": "downstream"};
export const visual="graph";
export function run(p=defaults){const seen=new Set([p.start]),queue=[p.start],frames=[];while(queue.length){const node=queue.shift();for(const [a,b] of p.edges){const from=p.direction==='upstream'?b:a,to=p.direction==='upstream'?a:b;if(from===node&&!seen.has(to)){seen.add(to);queue.push(to)}}frames.push({...frame('Visit '+node,p.edges.map(([a,b])=>[a,b]),['From','To']),active:[...seen]})}return result(frames,{affected:[...seen].filter(x=>x!==p.start)});}

const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"events": [{"time": 2}, {"time": 12}, {"time": 7}, {"time": 26}, {"time": 3}], "window": 10, "delay": 4};
export const visual="timeline";
export function run(p=defaults){let max=-Infinity,late=0;const groups=new Map(),frames=[];for(const e of p.events){const w=max-p.delay;const start=Math.floor(e.time/p.window)*p.window;if(start+p.window<=w){late++;frames.push(frame('Late event '+e.time,[[e.time,w,start]],['Event','Watermark','Window'],'reject'));continue}max=Math.max(max,e.time);groups.set(start,(groups.get(start)||0)+1);frames.push(frame('Event '+e.time+' · watermark '+(max-p.delay),[...groups].sort((a,b)=>a[0]-b[0]),['Window start','Count']))}return result(frames,{late,windows:groups.size,watermark:Number.isFinite(max)?max-p.delay:null});}

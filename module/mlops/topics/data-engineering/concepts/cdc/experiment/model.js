const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"snapshot": {"A": 10, "B": 4}, "offset": 0, "events": [{"offset": 1, "op": "update", "key": "A", "value": 12}, {"offset": 2, "op": "delete", "key": "B"}, {"offset": 2, "op": "delete", "key": "B"}, {"offset": 3, "op": "insert", "key": "C", "value": 7}]};
export const visual="grid";
export function run(p=defaults){const state=new Map(Object.entries(p.snapshot)),frames=[frame('Initial snapshot',[...state],['Key','Quantity'])];let offset=p.offset,skipped=0;for(const e of p.events){if(e.offset<=offset){skipped++;continue}if(e.op==='delete')state.delete(e.key);else if(['insert','update'].includes(e.op))state.set(e.key,e.value);else throw Error('Unknown operation');offset=e.offset;frames.push(frame(e.op+' '+e.key+' @ '+offset,[...state],['Key','Quantity']))}return result(frames,{offset,skipped,keys:state.size});}

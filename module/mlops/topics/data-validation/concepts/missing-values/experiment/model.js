const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"train": [10, 20, null, 30, 100], "test": [null, 40, 80, null], "method": "median", "constant": 0};
export const visual="bars";
export function run(p=defaults){const vals=p.train.filter(v=>v!==null).sort((a,b)=>a-b);if(!vals.length)throw Error('At least one observed training value required');const m=p.method==='median'?(vals[Math.floor((vals.length-1)/2)]+vals[Math.floor(vals.length/2)])/2:p.method==='constant'?p.constant:mean(vals);const out=p.test.map(v=>v===null?m:v);return result([frame('Training distribution',p.train.map((v,i)=>[i,v]),['Row','Value']),frame('Fit imputation statistic',[[p.method,m]],['Strategy','Fitted value']),frame('Transform held-out values',p.test.map((v,i)=>[i,v,out[i],v===null?1:0]),['Row','Before','After','Missing flag'])],{fill:m,missing:p.test.filter(v=>v===null).length,outputMean:mean(out)});}

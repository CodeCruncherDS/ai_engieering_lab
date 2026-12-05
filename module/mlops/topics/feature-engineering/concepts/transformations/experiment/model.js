const frame=(title,rows,columns,tone='normal')=>({title,rows,columns,tone});
const result=(frames,metrics)=>({frames,metrics});
const mean=a=>a.reduce((s,v)=>s+v,0)/a.length;
const corr=(a,b)=>{if(a.length!==b.length||!a.length)throw Error('Equal nonempty vectors required');const x=mean(a),y=mean(b);let n=0,d=0,e=0;for(let i=0;i<a.length;i++){n+=(a[i]-x)*(b[i]-y);d+=(a[i]-x)**2;e+=(b[i]-y)**2}return d&&e?n/Math.sqrt(d*e):0};
const hash=s=>{let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return (h>>>0).toString(16).padStart(8,'0')};
export const defaults={"train": [10, 20, 30, 40, 50], "test": [5, 25, 60], "method": "standard"};
export const visual="bars";
export function run(p=defaults){const mu=mean(p.train),sd=Math.sqrt(mean(p.train.map(x=>(x-mu)**2))),min=Math.min(...p.train),max=Math.max(...p.train);const f=x=>p.method==='minmax'?(x-min)/(max-min||1):(x-mu)/(sd||1);const rows=p.test.map(x=>[x,Number(f(x).toFixed(4))]);return result([frame('Fit training distribution',p.train.map((x,i)=>[i,x]),['Row','Value']),frame('Frozen parameters',[[mu,sd,min,max]],['Mean','SD','Min','Max']),frame('Transform held-out observations',rows,['Raw','Scaled'])],{mean:mu,sd,transformed:rows.map(r=>r[1])});}

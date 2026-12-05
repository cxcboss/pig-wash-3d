import { makePig } from '../src/pig.js';
for(const species of ['pig','rabbit','bear']){
const {g,p}=makePig(species), a=g.index.array,edges=new Map(),winding=new Map(),parents=Array.from({length:p.count},(_,i)=>i);
function root(i){while(i!==parents[i])i=parents[i];return i}
for(let j=0;j<a.length;j+=3)for(let k=0;k<3;k++){let u=a[j+k],v=a[j+(k+1)%3],key=Math.min(u,v)*p.count+Math.max(u,v);edges.set(key,1+(edges.get(key)||0));winding.set(key,(winding.get(key)||0)+(u<v?1:-1));parents[root(u)]=root(v)}
const groups=new Map();for(let i=0;i<p.count;i++){const r=root(i);groups.set(r,1+(groups.get(r)||0))}
console.log(JSON.stringify({species,vertices:p.count,triangles:a.length/3,conflictingWinding:[...winding.values()].filter(x=>x!==0).length,edgesWithoutTwoFaces:[...edges.values()].filter(x=>x!==2).length,components:[...groups.values()].sort((a,b)=>b-a)}));
}


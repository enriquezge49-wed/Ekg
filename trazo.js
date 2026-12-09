/* Trazos en papel con el motor de GCHE2: tira de ritmo y electrocardiograma de 12 derivaciones.
   25 milímetros por segundo y 10 milímetros por milivoltio; usa los colores del papel del tema (claro u oscuro). */
'use strict';
const Trazo=(()=>{
const FS=250,LBL=['DI','DII','DIII','aVR','aVL','aVF','V1','V2','V3','V4','V5','V6'];
const cache=new Map();
function sig(def,p,seed,dur){const key=def.id+JSON.stringify(p||{})+seed+dur;if(cache.has(key))return cache.get(key);
 const g=new ECGM.Gen(def,{...(p||{})},seed||4242),N=Math.round(dur*FS),L=Array.from({length:12},()=>new Float32Array(N)),b=new Float32Array(12);
 for(let i=0;i<N;i++){g.value(i/FS+0.4,b);for(let j=0;j<12;j++)L[j][i]=b[j]}
 if(def.xf)def.xf(L);
 if(cache.size>80)cache.clear();cache.set(key,L);return L}
const path=(a,i0,i1,x0,y0)=>{let d='';for(let i=i0;i<i1;i++)d+=(i===i0?'M':'L')+(x0+(i-i0)/10).toFixed(2)+' '+(y0-Math.max(-14,Math.min(14,a[i]*10))).toFixed(2);return d};
const cal=y=>`<path class="cal" d="M2 ${y}H3V${y-10}H8V${y}H10"/>`;
function doce(def,p,seed){const L=sig(def,p,seed,10),N=2500,rows=[[0,3,6,9],[1,4,7,10],[2,5,8,11]];let s='',lb='';
 rows.forEach((r,ri)=>{const y=20+ri*30;s+=cal(y);r.forEach((l,ci)=>{const x0=10+ci*62.5,i0=ci*625;s+=`<path class="trace" pathLength="1" d="${path(L[l],i0,Math.min(N,i0+626),x0,y)}"/>`;lb+=`<text x="${x0+1.3}" y="${y-10.6}" class="ld">${LBL[l]}</text>`;if(ci)s+=`<path class="tick" d="M${x0} ${y-3}V${y+3}"/>`})});
 s+=cal(110)+`<path class="trace" pathLength="1" d="${path(L[1],0,N,10,110)}"/>`;lb+=`<text x="11.3" y="99.4" class="ld">DII largo (tira de ritmo)</text>`;
 return`<svg class="ecg12" viewBox="0 0 264 126" xmlns="http://www.w3.org/2000/svg"><rect width="264" height="126" class="paper"/><rect width="264" height="126" fill="url(#g5)"/>${s}${lb}</svg>`}
function tira(def,p,{lead=1,dur=8,seed}={}){const L=sig(def,p,seed,Math.max(dur,4)),N=Math.round(dur*FS),W=12+dur*25;
 return`<svg class="strip" viewBox="0 0 ${W} 32" xmlns="http://www.w3.org/2000/svg"><rect width="${W}" height="32" class="paper"/><rect width="${W}" height="32" fill="url(#g5)"/>${cal(19)}<path class="trace" pathLength="1" d="${path(L[lead],0,N,10,19)}"/><text x="11.3" y="4.6" class="ld">${LBL[lead]}</text></svg>`}
return{doce,tira,LBL};
})();

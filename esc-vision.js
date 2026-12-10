/* EKG · escáner para practicar: lectura de la foto en el propio dispositivo (nada se envía a internet).
   Endereza la hoja, mide la cuadrícula, separa el trazo, encuentra la tira de ritmo y propone los latidos.
   Son propuestas: el estudiante siempre las confirma o las corrige.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const Vision=(()=>{
const lienzo=(w,h)=>{w=Math.max(1,Math.round(w));h=Math.max(1,Math.round(h));if(typeof document==='undefined')return new OffscreenCanvas(w,h);const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const datos=c=>c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const mediana=a=>{if(!a.length)return 0;const b=[...a].sort((x,y)=>x-y),n=b.length>>1;return b.length%2?b[n]:(b[n-1]+b[n])/2};
const pct=(a,p)=>{const b=Float32Array.from(a).sort();return b.length?b[clamp(Math.floor(p*(b.length-1)),0,b.length-1)]:0};
function reduce(src,max,de=src){const k=Math.min(1,max/Math.max(src.width,src.height)),c=lienzo(src.width*k,src.height*k),g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(de,0,0,c.width,c.height);return c}

/* Promedio en ventana (imagen integral) */
function caja(a,w,h,r){const S=new Float64Array((w+1)*(h+1)),o=new Float32Array(w*h);
 for(let y=0;y<h;y++){let f=0;for(let x=0;x<w;x++){f+=a[y*w+x];S[(y+1)*(w+1)+x+1]=S[y*(w+1)+x+1]+f}}
 for(let y=0;y<h;y++){const y0=Math.max(0,y-r),y1=Math.min(h,y+r+1);for(let x=0;x<w;x++){const x0=Math.max(0,x-r),x1=Math.min(w,x+r+1);
  o[y*w+x]=(S[y1*(w+1)+x1]-S[y0*(w+1)+x1]-S[y1*(w+1)+x0]+S[y0*(w+1)+x0])/((y1-y0)*(x1-x0))}}return o}

/* ---------- Nitidez y luz ---------- */
function calidad(src){const c=reduce(src,1100),{data:d,width:w,height:h}=datos(c),g=new Float32Array(w*h);let m=0;
 for(let i=0;i<w*h;i++){g[i]=.3*d[i*4]+.59*d[i*4+1]+.11*d[i*4+2];m+=g[i]}m/=w*h;
 let s=0,n=0,e=0;for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x,l=4*g[i]-g[i-1]-g[i+1]-g[i-w]-g[i+w],gx=g[i+1]-g[i-1],gy=g[i+w]-g[i-w];s+=l*l;e+=gx*gx+gy*gy;n++}
 const luz=m,nit=e?Math.sqrt(s/n)/Math.sqrt(e/n):0;                 // proporción de detalle fino: no depende del contraste
 return{luz,nit,ancho:src.width,alto:src.height}}

/* ---------- Esquinas de la hoja ---------- */
function componente(m,w,h){const v=new Int32Array(w*h),q=new Int32Array(w*h);let best=0,bl=0,l=0;
 for(let s=0;s<w*h;s++){if(!m[s]||v[s])continue;l++;let a=0,b=0;q[b++]=s;v[s]=l;while(a<b){const p=q[a++],x=p%w;if(x&&m[p-1]&&!v[p-1]){v[p-1]=l;q[b++]=p-1}if(x<w-1&&m[p+1]&&!v[p+1]){v[p+1]=l;q[b++]=p+1}if(p>=w&&m[p-w]&&!v[p-w]){v[p-w]=l;q[b++]=p-w}if(p<w*(h-1)&&m[p+w]&&!v[p+w]){v[p+w]=l;q[b++]=p+w}}
  if(b>best){best=b;bl=l}}
 return{v,l:bl,n:best}}
function cuatro(co,w,h){let e=[1e9,-1e9,-1e9,1e9],P=[[0,0],[0,0],[0,0],[0,0]];
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){if(co.v[y*w+x]!==co.l)continue;const s=x+y,d=x-y;if(s<e[0]){e[0]=s;P[0]=[x,y]}if(d>e[1]){e[1]=d;P[1]=[x,y]}if(s>e[2]){e[2]=s;P[2]=[x,y]}if(d<e[3]){e[3]=d;P[3]=[x,y]}}
 return P}
const area=P=>Math.abs(P.reduce((s,p,i)=>{const q=P[(i+1)%4];return s+p[0]*q[1]-q[0]*p[1]},0))/2;
const convexo=P=>{let s=0;for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],c=P[(i+2)%4],z=(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(Math.abs(z)<1)return false;if(!s)s=Math.sign(z);else if(Math.sign(z)!==s)return false}return true};
function otsu(a){const H=new Float64Array(256);for(const x of a)H[clamp(Math.round(x),0,255)]++;let t=0,s=0;for(let i=0;i<256;i++)s+=i*H[i];let wb=0,sb=0,mx=0;for(let i=0;i<256;i++){wb+=H[i];if(!wb)continue;const wf=a.length-wb;if(!wf)break;sb+=i*H[i];const v=wb*wf*(sb/wb-(s-sb)/wf)**2;if(v>mx){mx=v;t=i}}return t}
/* Inclinación y contraste de las líneas en un mosaico cuadrado g de lado D */
function lineas(g,D,r2,eje,vale){const en=t=>{const of=Math.ceil(Math.abs(t)*D/2),L=D+2*of,a=new Float32Array(L+2),c=new Float32Array(L+2);for(let u=0;u<D;u+=2){const q=(u-D/2)*t+of,iq=Math.floor(q),f=q-iq;for(let k=0;k<D;k++){const z=eje?g[u*D+k]:g[k*D+u],v=k-iq;if(v<0||v>L)continue;a[v]+=z*(1-f);c[v]+=1-f;if(v>0){a[v-1]+=z*f;c[v-1]+=f}}}
  // Los renglones de suma con pocos datos no cuentan
  const b=[];for(let k=0;k<L;k++)if(c[k]>D*.28)b.push(a[k]/c[k]);let e=0,m=0;for(let k=r2;k<b.length-r2;k++){const z=b[k]-(b[k-r2]+b[k+r2])/2;e+=z*z;m++}return m?e/m:0};
 const E=[];let mj=[0,-1];for(let t=-.2;t<=.2001;t+=.0125){const e=en(t);E.push(e);if(e>mj[1])mj=[t,e]}if(vale)for(const p of[.006,.003,.0015])for(const q of[-p,p]){const e=en(mj[0]+q);if(e>mj[1])mj=[mj[0]+q,e]}
 return{m:mj[0],e:mj[1],con:mj[1]/(mediana(E)+1e-9)}}
/* Recta por mínimos cuadrados que ignora los puntos alejados: ax+by=c */
function recta(p){let w=p.map(()=>1),L=null;for(let it=0;it<6;it++){let s=0,x=0,y=0;p.forEach((q,i)=>{s+=w[i];x+=w[i]*q[0];y+=w[i]*q[1]});if(s<1e-6)return L;x/=s;y/=s;let a=0,b=0,c=0;p.forEach((q,i)=>{const u=q[0]-x,v=q[1]-y;a+=w[i]*u*u;b+=w[i]*u*v;c+=w[i]*v*v});const t=.5*Math.atan2(2*b,a-c),n=[-Math.sin(t),Math.cos(t)];L=[n[0],n[1],n[0]*x+n[1]*y];const d=p.map(q=>Math.abs(n[0]*q[0]+n[1]*q[1]-L[2])),m=Math.max(.6,mediana(d)*2.2);w=d.map(e=>1/(1+(e/m)**4))}return L}
const cruce=(A,B)=>{const d=A[0]*B[1]-B[0]*A[1];return Math.abs(d)<1e-6?null:[(A[2]*B[1]-B[2]*A[1])/d,(A[0]*B[2]-B[0]*A[2])/d]};
/* ¿La cuadrícula sigue del otro lado de este borde? Entonces no es la orilla de la hoja */
function sigueCuad(R,P,ev){const{w,h,G}=R,D=Math.round(Math.max(70,w*.06)),Q=P.map(([x,y])=>[x*w,y*h]);for(let i=0;i<4;i++){if(ev[i]==null)continue;const a=Q[i],b=Q[(i+1)%4],l=dist(a,b)||1,tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l;let si=0,n=0;
  const mos=(f,s)=>{const x0=Math.round(a[0]+tx*l*f+s*ty*(D*.5+8)-D/2),y0=Math.round(a[1]+ty*l*f-s*tx*(D*.5+8)-D/2);if(x0<0||y0<0||x0+D>w||y0+D>h)return null;let m=0;for(let y=0;y<D;y+=2)for(let x=0;x<D;x+=2)m+=G[(y0+y)*w+x0+x];m/=(D*D/4);const g=new Float32Array(D*D);for(let y=0;y<D;y++)for(let x=0;x<D;x++)g[y*D+x]=Math.max(-28,Math.min(18,G[(y0+y)*w+x0+x]-m));return[lineas(g,D,4,0),lineas(g,D,4,1)]};
  for(const f of[.12,.3,.5,.7,.88]){const o=mos(f,1),d=o&&mos(f,-1);if(!o||!d)continue;n++;if(Math.min(o[0].con,o[1].con)>2.1&&o[0].e>Math.max(.3,d[0].e*.3)&&o[1].e>Math.max(.3,d[1].e*.3))si++}
  if(n&&si/n>=.5)return true}return false}
function esquinas(src,rapido){const c=reduce(src,420),{data:d,width:w,height:h}=datos(c),N=w*h,lum=new Float32Array(N),col=new Float32Array(N),R=new Float32Array(N),Gc=new Float32Array(N),B=new Float32Array(N);
 for(let i=0;i<N;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];lum[i]=(r+g+b)/3;col[i]=r-(g+b)/2;R[i]=r;Gc[i]=g;B[i]=b}
 const L=caja(lum,w,h,3),C=caja(col,w,h,3),r3=caja(R,w,h,3),g3=caja(Gc,w,h,3),b3=caja(B,w,h,3);
 // Distancia al color del borde de la foto: separa la hoja de la mesa aunque las dos sean claras
 const bo=[[],[],[]];for(let x=0;x<w;x+=3)for(const y of[2,h-3]){const i=y*w+x;bo[0].push(r3[i]);bo[1].push(g3[i]);bo[2].push(b3[i])}for(let y=0;y<h;y+=3)for(const x of[2,w-3]){const i=y*w+x;bo[0].push(r3[i]);bo[1].push(g3[i]);bo[2].push(b3[i])}
 const m=bo.map(mediana),F=new Float32Array(N);for(let i=0;i<N;i++)F[i]=Math.min(255,1.6*Math.hypot(r3[i]-m[0],g3[i]-m[1],b3[i]-m[2]));
 // Salto de color entre dos puntos cercanos: un borde real es brusco; una sombra cambia poco a poco
 const en=(a,x,y)=>a[clamp(Math.round(y),0,h-1)*w+clamp(Math.round(x),0,w-1)],salto=(x,y,nx,ny,k)=>Math.hypot(en(r3,x+nx*k,y+ny*k)-en(r3,x-nx*k,y-ny*k),en(g3,x+nx*k,y+ny*k)-en(g3,x-nx*k,y-ny*k),en(b3,x+nx*k,y+ny*k)-en(b3,x-nx*k,y-ny*k));
 const mg=w*.016,libre=(a,b)=>{for(const[i,t]of[[0,0],[0,w-1],[1,0],[1,h-1]])if(Math.abs(a[i]-t)<mg&&Math.abs(b[i]-t)<mg)return true;return false};
 const ajusta=P=>{const Ls=[],ev=[];for(let i=0;i<4;i++){const a=P[i],b=P[(i+1)%4],l=dist(a,b)||1,tx=(b[0]-a[0])/l,ty=(b[1]-a[1])/l,nx=-ty,ny=tx;
   if(libre(a,b)){Ls.push([nx,ny,nx*a[0]+ny*a[1]]);ev.push(null);continue}
   const pt=[],n=48,al=w*.035;for(let k=0;k<n;k++){const f=.05+.9*k/(n-1),x=a[0]+tx*l*f,y=a[1]+ty*l*f;let mj=0,mq=0;for(let q=-al;q<=al;q+=1){const X=x+nx*q,Y=y+ny*q;if(X<4||Y<4||X>w-5||Y>h-5)continue;const s=salto(X,Y,nx,ny,4)*(1-.35*Math.abs(q)/al);if(s>mj){mj=s;mq=q}}if(mj>9)pt.push([x+nx*mq,y+ny*mq])}
   if(pt.length<n*.35)return null;const re=recta(pt);if(!re)return null;const ok=pt.filter(q=>Math.abs(re[0]*q[0]+re[1]*q[1]-re[2])<w*.008).length/n;
   // Debe cambiar toda la franja de un lado al otro; una línea delgada (el propio trazo) no cuenta como borde
   let D=[0,0,0],nn=0;for(const q of pt){for(let z=3;z<=w*.03;z+=2){const X1=q[0]+nx*z,Y1=q[1]+ny*z,X2=q[0]-nx*z,Y2=q[1]-ny*z;if(Math.min(X1,Y1,X2,Y2)<0||Math.max(X1,X2)>w-1||Math.max(Y1,Y2)>h-1)continue;[r3,g3,b3].forEach((a,j)=>D[j]+=en(a,X1,Y1)-en(a,X2,Y2));nn++}}
   if(nn<10||Math.hypot(...D)/nn<9)return null;Ls.push(re);ev.push(ok)}
  const Q=[cruce(Ls[3],Ls[0]),cruce(Ls[0],Ls[1]),cruce(Ls[1],Ls[2]),cruce(Ls[2],Ls[3])];if(Q.some(q=>!q||q[0]<-w*.06||q[1]<-h*.06||q[0]>w*1.06||q[1]>h*1.06))return null;return{Q,ev}};
 const forma=P=>{if(!convexo(P))return false;const l=[0,1,2,3].map(i=>dist(P[i],P[(i+1)%4]));if(Math.min(l[0],l[2])/Math.max(l[0],l[2])<.62||Math.min(l[1],l[3])/Math.max(l[1],l[3])<.62)return false;for(let i=0;i<4;i++){const a=P[(i+3)%4],b=P[i],e=P[(i+1)%4],co=((a[0]-b[0])*(e[0]-b[0])+(a[1]-b[1])*(e[1]-b[1]))/(dist(a,b)*dist(b,e)||1);if(Math.abs(co)>.42)return false}return true};
 let mj=null,Rf=null;const ref=()=>{if(Rf)return Rf;const q=reduce(src,1500),z=datos(q),n=q.width*q.height,G=new Float32Array(n);for(let i=0;i<n;i++)G[i]=Math.min(z.data[i*4],z.data[i*4+1],z.data[i*4+2]);return Rf={w:q.width,h:q.height,G}};for(const A of[L,C,F]){const t=otsu(A);let s=0;const M=new Uint8Array(N);for(let i=0;i<N;i++){M[i]=A[i]>t?1:0;s+=M[i]}if(s<N*.15||s>N*.985)continue;const co=componente(M,w,h);if(co.n<N*.15)continue;const a=ajusta(cuatro(co,w,h));if(!a||!forma(a.Q))continue;const ar=area(a.Q)/N,ev=a.ev.filter(x=>x!=null);if(ar<.2||!ev.length)continue;const mn=Math.min(...ev);if(mn<.5)continue;if(!rapido&&sigueCuad(ref(),a.Q.map(([x,y])=>[x/(w-1),y/(h-1)]),a.ev))continue;
  const pu=mn+.35*Math.min(1,ar/.6)+.05*ev.length;if(!mj||pu>mj.pu)mj={pu,P:a.Q,ev:a.ev}}
 if(!mj)return{P:[[0,0],[1,0],[1,1],[0,1]],auto:false};
 return{P:mj.P.map(([x,y])=>[clamp(x/(w-1),0,1),clamp(y/(h-1),0,1)]),auto:true,ev:mj.ev}}

/* ---------- Enderezar (homografía) ---------- */
function resuelve(A,b){const n=b.length;for(let i=0;i<n;i++){let p=i;for(let k=i+1;k<n;k++)if(Math.abs(A[k][i])>Math.abs(A[p][i]))p=k;[A[i],A[p]]=[A[p],A[i]];[b[i],b[p]]=[b[p],b[i]];for(let k=i+1;k<n;k++){const f=A[k][i]/A[i][i];for(let j=i;j<n;j++)A[k][j]-=f*A[i][j];b[k]-=f*b[i]}}
 const x=Array(n).fill(0);for(let i=n-1;i>=0;i--){let s=b[i];for(let j=i+1;j<n;j++)s-=A[i][j]*x[j];x[i]=s/A[i][i]}return x}
function homografia(de,a){const A=[],b=[];for(let i=0;i<4;i++){const[x,y]=de[i],[u,v]=a[i];A.push([x,y,1,0,0,0,-u*x,-u*y]);b.push(u);A.push([0,0,0,x,y,1,-v*x,-v*y]);b.push(v)}return resuelve(A,b)}
const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
function endereza(src,P,max=1900,def=[]){const Q=P.map(([x,y])=>[x*(src.width-1),y*(src.height-1)]);
 let W=Math.max(dist(Q[0],Q[1]),dist(Q[3],Q[2])),H=Math.max(dist(Q[0],Q[3]),dist(Q[1],Q[2]));const k=Math.min(max/Math.max(W,H),W<1100?1.6:1);W=Math.round(W*k);H=Math.round(H*k);
 const r=homografia([[0,0],[W-1,0],[W-1,H-1],[0,H-1]],Q),s=datos(src),sd=s.data,sw=s.width,sh=s.height,c=lienzo(W,H),g=c.getContext('2d',{willReadFrequently:true}),o=g.createImageData(W,H),od=o.data;
 
 // Lo que queda fuera de la foto se rellena con el tono del papel
 const me=[0,1,2].map(j=>{const v=[];for(let k=0;k<400;k++)v.push(sd[(((k*7919)%sh)*sw+((k*104729)%sw))*4+j]);return mediana(v)});
 for(let y0=0;y0<H;y0++)for(let x0=0;x0<W;x0++){let x=x0,y=y0;for(let k=def.length-1;k>=0;k--){const q=curva(def[k],x/W-.5,(y-H/2)/W);x=(q[0]+.5)*W;y=q[1]*W+H/2}const fu=Math.max(0,-x,x-W+1,-y,y-H+1);x=clamp(x,0,W-1);y=clamp(y,0,H-1);const z=r[6]*x+r[7]*y+1,u=clamp((r[0]*x+r[1]*y+r[2])/z,0,sw-1.001),v=clamp((r[3]*x+r[4]*y+r[5])/z,0,sh-1.001),ix=u|0,iy=v|0,fx=u-ix,fy=v-iy,p=(iy*sw+ix)*4,q=(y0*W+x0)*4;
  for(let j=0;j<3;j++)od[q+j]=(sd[p+j]*(1-fx)+sd[p+4+j]*fx)*(1-fy)+(sd[p+sw*4+j]*(1-fx)+sd[p+sw*4+4+j]*fx)*fy;if(fu>0){const k=Math.min(1,fu/(W*.012));for(let j=0;j<3;j++)od[q+j]+=(me[j]-od[q+j])*k}od[q+3]=255}
 g.putImageData(o,0,0);return c}
function gira(src,n){n=((n%4)+4)%4;if(!n)return src;const c=n%2?lienzo(src.height,src.width):lienzo(src.width,src.height),g=c.getContext('2d');g.translate(c.width/2,c.height/2);g.rotate(n*Math.PI/2);g.drawImage(src,-src.width/2,-src.height/2);return c}

/* ---------- Cuadrícula y trazo ---------- */
function capas(c){const{data:d,width:w,height:h}=datos(c),N=w*h,V=new Float32Array(N),G=new Float32Array(N);
 for(let i=0;i<N;i++){const r=d[i*4],g=d[i*4+1],b=d[i*4+2];V[i]=Math.max(r,g,b);G[i]=Math.min(r,g,b)}
 const R=Math.max(8,Math.round(w/70)),mv=caja(V,w,h,R),osc=new Float32Array(N);for(let i=0;i<N;i++)osc[i]=Math.max(0,mv[i]-V[i]);
 // Umbral del trazo: la mitad de lo más oscuro que aparece de forma repetida
 const mu=[];for(let i=0;i<N;i+=7)mu.push(osc[i]);const fon=pct(mu,.86),um=Math.max(14,fon+(pct(mu,.994)-fon)*.38);
 const T=new Uint8Array(N);for(let i=0;i<N;i++)T[i]=osc[i]>um?1:0;
 return{w,h,V,G,T,osc,um}}
/* Tamaño de la cuadrícula: se suma por columnas (o filas) en mosaicos y se busca la distancia cuyos múltiplos se repiten */
function periodo(K,eje){const{w,h,G,T}=K,L=eje==='x'?w:h,O=eje==='x'?h:w,B=Math.min(384,L),D=Math.min(96,O),NF=2048,esp=new Float64Array(NF/2);let n=0;
 const dentro=new Float32Array(B),cu=new Float32Array(B),co=[],si=[];for(let i=0;i<NF;i++){co.push(Math.cos(2*Math.PI*i/NF));si.push(Math.sin(2*Math.PI*i/NF))}
 const pasoO=Math.max(D,Math.floor((O-D)/7)||D),pasoB=Math.max(1,Math.floor((L-B)/5)||B),kmax=Math.floor(NF/4.5);
 for(let o=0;o+D<=O;o+=pasoO)for(let b=0;b+B<=L;b+=pasoB){dentro.fill(0);cu.fill(0);
   for(let j=0;j<D;j++)for(let i=0;i<B;i++){const p=eje==='x'?(o+j)*w+b+i:(b+i)*w+o+j;if(!T[p]){dentro[i]+=G[p];cu[i]++}}
   const a=new Float32Array(B);for(let i=0;i<B;i++)a[i]=cu[i]>D*.3?dentro[i]/cu[i]:NaN;
   let ul=0;for(let i=0;i<B;i++){if(isNaN(a[i]))a[i]=ul||0;ul=a[i]}
   const s=new Float32Array(B),R=Math.max(6,Math.round(B/18));for(let i=0;i<B;i++){let m=0,c=0;for(let k=Math.max(0,i-R);k<=Math.min(B-1,i+R);k++){m+=a[k];c++}s[i]=(a[i]-m/c)*(.5-.5*Math.cos(2*Math.PI*i/(B-1)))}
   const e=new Float64Array(kmax);let tot=0;for(let k=8;k<kmax;k++){let re=0,im=0;for(let i=0;i<B;i++){const q=(k*i)&(NF-1);re+=s[i]*co[q];im+=s[i]*si[q]}e[k]=re*re+im*im;tot+=e[k]}
   if(tot>0){for(let k=8;k<kmax;k++)esp[k]+=e[k]/tot;n++}if(pasoB>=L)break}
 if(!n)return null;
 const A=k=>{if(k<8||k>=kmax-1)return null;const i=Math.floor(k),f=k-i;return Math.sqrt((esp[i]*(1-f)+esp[i+1]*f)/n)};
 const fondo=Math.sqrt(mediana([...esp.slice(8,kmax)])/n);
 let mj={p:0,s:-1};const pun=[];
 for(let p=Math.max(9,w/80);p<=w/9;p*=1.004){let s=0,q=0,ar=[];for(let m=1;m<=6;m++){const a=A(NF*m/p);if(a==null)break;const pe=m===1?1.1:m===5?1.5:1;s+=pe*(a-fondo);q+=pe;ar.push(a-fondo)}
  if(ar.length<2)continue;let v=s/Math.sqrt(q*2.2);
  // Castigo si solo responden los múltiplos pares o cada 5 (la distancia real es menor)
  if(ar.length>=4){const im=(ar[0]+ar[2])/2,pa=(ar[1]+ar[3])/2;if(im<pa*.28)v*=.6}
  pun.push([p,v]);if(v>mj.s)mj={p,s:v}}
 let otro=0;for(const[p,v]of pun)if(Math.abs(p/mj.p-1)>.08)otro=Math.max(otro,v);
 return{mm:mj.p/5,s:mj.s,conf:mj.s>0?mj.s/(otro+1e-9):0,pun,esp,fondo}}
function rejilla(K){const x=periodo(K,'x'),y=periodo(K,'y');if(!x&&!y)return{mx:K.w/270,my:K.w/270,ok:false,s:0};
 let mx=x?x.mm:y.mm,my=y?y.mm:x.mm,ok=true;const d=mx/my;
 // Después de enderezar, los dos lados deben medir casi lo mismo. Si no, se busca la mejor distancia común
 if(x&&y&&(d<.85||d>1.18)){let mj=[0,-1];for(const[p,v]of x.pun){let best=-1,q=p;for(const[r,u]of y.pun)if(Math.abs(r/p-1)<.12&&u>best){best=u;q=r}if(best<0)continue;const t=v/x.s+best/y.s;if(t>mj[1])mj=[p,t,q]}if(mj[1]>0){mx=mj[0]/5;my=mj[2]/5;ok=mj[1]>1.5}else ok=false}
 return{mx,my,ok,cx:x&&x.conf,cy:y&&y.conf,s:(x?x.s:0)+(y?y.s:0)}}

/* ---------- Enderezar con la propia cuadrícula ----------
   Mide la inclinación de las líneas en mosaicos. Con eso corrige la perspectiva que quedó y la curva del papel,
   aunque las esquinas de la hoja no se vean en la foto. Coordenadas: centro de la imagen, en fracción del ancho. */
const curva=(q,x,y)=>{const[a,b,c,d,e]=q.h,[A,B,Cc]=q.v;return[x+A*y+B*y*y/2+Cc*x*y+c*x*x,y+a*x+b*x*x/2+c*x*y+d*x*x*x/3+e*x*x*y/2+Cc*y*y]};
function angulos(K,mm){const{w,h,G,T}=K,D=Math.round(clamp(mm*27,90,260)),nx=Math.max(4,Math.min(7,Math.floor(w/D))),ny=Math.max(3,Math.min(5,Math.floor(h/D))),H=[],V=[];if(h<D||w<D)return{H,V};const g=new Float32Array(D*D),r2=Math.max(2,Math.round(mm*.8));
 for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const x0=Math.round((w-D)*i/(nx-1)),y0=Math.round((h-D)*(ny>1?j/(ny-1):0));let s=0,n=0;for(let y=0;y<D;y++)for(let x=0;x<D;x++){const p=(y0+y)*w+x0+x;if(!T[p]){s+=G[p];n++}}if(n<D*D*.5)continue;s/=n;
   for(let y=0;y<D;y++)for(let x=0;x<D;x++){const p=(y0+y)*w+x0+x;g[y*D+x]=T[p]?0:G[p]-s}
   for(const eje of[0,1]){const{m,con}=lineas(g,D,r2,eje,1);if(con>1.7&&Math.abs(m)<.195)(eje?V:H).push({x:(x0+D/2)/w-.5,y:(y0+D/2-h/2)/w,m,c:Math.min(6,con-1)})}}
 return{H,V}}
function ajuste(P,fs,lam){let w=P.map(p=>p.c),s=null;for(let it=0;it<8;it++){const n=fs.length,A=Array.from({length:n},()=>Array(n).fill(0)),b=Array(n).fill(0);let sw=0;P.forEach((p,i)=>{const f=fs.map(q=>q(p));sw+=w[i];for(let r=0;r<n;r++){b[r]+=w[i]*f[r]*p.m;for(let k=0;k<n;k++)A[r][k]+=w[i]*f[r]*f[k]}});for(let r=0;r<n;r++)A[r][r]+=lam[r]*sw+1e-9;s=resuelve(A,b);const re=P.map(p=>Math.abs(p.m-fs.reduce((a,q,k)=>a+q(p)*s[k],0))),m=Math.max(.003,mediana(re)*2);w=P.map((p,i)=>p.c/(1+(re[i]/m)**4))}
 const re=P.map(p=>Math.abs(p.m-fs.reduce((a,q,k)=>a+q(p)*s[k],0)));return{s,re:mediana(re),n:re.filter(x=>x<.012).length}}
function endCuad(K,mm){const{H,V}=angulos(K,mm),u=()=>1,X=p=>p.x,Y=p=>p.y;if(H.length<6)return null;const a=ajuste(H,[u,X,Y,p=>p.x*p.x,p=>p.x*p.y],[0,.0008,.0008,.002,.002]);if(a.n<H.length*.5||a.n<5)return null;
 let v=[0,0,0];if(V.length>=6){const b=ajuste(V,[u,Y,X],[0,.0015,.0008]);if(b.n>=V.length*.5)v=b.s}
 const q={h:a.s,v};q.max=Math.max(...[-.5,0,.5].flatMap(x=>[-.3,0,.3].map(y=>{const z=curva(q,x,y*K.h/K.w*2);return Math.hypot(z[0]-x,z[1]-y*K.h/K.w*2)})));return q}
/* Recorrido completo: de la foto y sus esquinas a la hoja derecha con su cuadrícula */
function prepara(src,P,max=1900,avisa=()=>{}){let def=[],f=endereza(src,P,max);avisa(1);let K=capas(f),g=rejilla(K);for(let i=0;i<2;i++){const q=endCuad(K,clamp((g.mx+g.my)/2,K.w/420,K.w/70));if(!q||q.max<.0025||q.max>.14)break;const d2=def.concat(q),f2=endereza(src,P,max,d2),K2=capas(f2),g2=rejilla(K2);if(g2.s<g.s*.8)break;def=d2;f=f2;K=K2;g=g2}avisa(2);const ren=renglones(K,g.my);avisa(3);return{foto:f,K,g,def,ren,ri:ren.length?mejorRenglon(K,ren,g):0}}

/* ---------- Renglones del trazo y latidos ---------- */
function renglones(K,mm){const{w,h,T}=K,a=new Float32Array(h),x0=Math.round(w*.08),x1=Math.round(w*.97);
 for(let y=0;y<h;y++){let s=0;for(let x=x0;x<x1;x++)s+=T[y*w+x];a[y]=s/(x1-x0)}
 const r=Math.max(1,Math.round(mm*.9)),s=new Float32Array(h);for(let y=0;y<h;y++){let m=0;for(let k=-r;k<=r;k++)m+=a[clamp(y+k,0,h-1)];s[y]=m}
 const t=Math.max(...s)*.16,out=[];for(let y=Math.round(mm*2);y<h-mm*2;y++){if(s[y]<t)continue;let ok=1;const R=Math.round(mm*6);for(let k=-R;k<=R;k++)if(s[clamp(y+k,0,h-1)]>s[y]||(s[clamp(y+k,0,h-1)]===s[y]&&k<0)){ok=0;break}if(!ok)continue;
   // El renglón debe cruzar casi todo el ancho (descarta letreros)
   let c=0;const n=24;for(let i=0;i<n;i++){const a0=Math.round(x0+(x1-x0)*i/n),a1=Math.round(x0+(x1-x0)*(i+1)/n);let v=0;for(let x=a0;x<a1&&!v;x+=1)for(let k=-Math.round(mm*4);k<=mm*4;k+=1){const yy=clamp(y+k,0,h-1);if(T[yy*w+x]){v=1;break}}c+=v}
   out.push({y,cob:c/n,d:s[y]})}
 // Si dos renglones quedan muy juntos, se conserva el más completo
 const bu=out.filter(o=>o.cob>.7),dm=mediana(bu.map(o=>o.d));const f=[];for(const o of bu.filter(o=>bu.length<3||o.d<dm*1.65)){const u=f[f.length-1];if(u&&o.y-u.y<mm*11){if(o.cob*o.d>u.cob*u.d)f[f.length-1]=o}else f.push(o)}return f}
/* Sigue el trazo dentro de una banda: centro y alto de lo oscuro en cada columna */
function sigue(K,y,mm){const{w,h,T}=K,H=Math.round(mm*13),y0=clamp(Math.round(y-H),0,h-1),y1=clamp(Math.round(y+H),0,h-1),c=new Float32Array(w),al=new Float32Array(w),hu=new Float32Array(w);let prev=y,per=0,ub=null;
 for(let x=0;x<w;x++){const rs=[];let i=y0;while(i<=y1){if(!T[i*w+x]){i++;continue}let j=i;while(j<y1&&(T[(j+1)*w+x]||(j+2<=y1&&T[(j+2)*w+x])))j++;rs.push([i,j]);i=j+1}
  if(!rs.length){c[x]=per>mm*2?NaN:prev;per++;al[x]=0;hu[x]=per>2?9e3:0;continue}
  let b=null,bd=1e9;for(const q of rs){const d=prev<q[0]?q[0]-prev:prev>q[1]?prev-q[1]:0,k=d-Math.min(mm*3,(q[1]-q[0])*.6);if(k<bd){bd=k;b=q}}
  const m=(b[0]+b[1])/2;al[x]=b[1]-b[0]+1;hu[x]=ub?Math.max(0,b[0]-ub[1],ub[0]-b[1]):0;ub=b;c[x]=m;prev=prev*.35+clamp(m,y-mm*9,y+mm*9)*.65;per=0}
 return{c,al,hu,y0,y1}}
/* Rapidez del trazo por columna: alta en el QRS, baja en P y T */
function rapidez(K,y,mm,vel){const{w}=K,S=sigue(K,y,mm),seg=mm*vel,al=S.al,gr=mediana([...al].filter(v=>v>0))||1,f=new Float32Array(w),r=Math.max(1,Math.round(seg*.022)),p=new Float32Array(w);
 // Trazo presente y continuo alrededor de cada columna (fuera de él, la línea brinca entre puntos de la cuadrícula)
 const lh=Math.round(mm*11),A1=new Float32Array(w+1),A2=new Float32Array(w+1);for(let q=0;q<w;q++){A1[q+1]=A1[q]+(S.hu[q]<mm*.5?1:0);A2[q+1]=A2[q]+(al[q]>0?1:0)}const med=(A,a,b)=>{a=clamp(a,0,w);b=clamp(b,0,w);return b>a?(A[b]-A[a])/(b-a):0};
 for(let q=0;q<w;q++)p[q]=Math.max(0,al[q]-gr*1.25)+(q&&(S.hu[q]<mm*.9||med(A1,q-lh,q+lh)>.945)?Math.min(mm*3,Math.abs((S.c[q]||0)-(S.c[q-1]||0)))*.5||0:0);let s=0;for(let k=-r;k<r;k++)s+=p[clamp(k,0,w-1)];for(let x=0;x<w;x++){s+=p[clamp(x+r,0,w-1)];f[x]=s/(2*r+1);s-=p[clamp(x-r,0,w-1)]}
 // Pulso de calibración en cualquiera de los extremos: meseta plana de 3 a 7 milímetros de ancho y 4 a 13 de alto
 const ba=mediana([...S.c].filter(v=>!isNaN(v))),lim=Math.round(mm*24),cal=d=>{let a=-1,mn=0,mx=0,fin=0;for(let n=0;n<lim;n++){const x=d>0?n:w-1-n,alto=ba-S.c[x],plano=al[x]<gr*2.6&&alto>mm*3.6&&alto<mm*13;if(plano&&a>=0&&Math.max(mx,alto)-Math.min(mn,alto)<mm*.9){mn=Math.min(mn,alto);mx=Math.max(mx,alto);if(n-a>mm*(d>0?1.8:2.6)&&n-a<mm*7.5)fin=n+Math.round(mm*(d>0?6.5:1.5))}else if(plano){a=n;mn=mx=alto}else a=-1}return fin};
 const d4=Math.round(mm*4);for(let x=0;x<w;x++)if(med(A2,x-d4,x-1)<.5||med(A2,x+2,x+d4)<.5)f[x]*=.15;
 const pk=[],R=Math.round(seg*.12);for(let x=0;x<w;x++){let ok=f[x]>0;for(let k=-R;k<=R&&ok;k++){const q=x+k;if(q<0||q>=w)continue;if(f[q]>f[x]||(f[q]===f[x]&&k<0))ok=0}if(ok)pk.push(x)}
 const tp=pct(pk.map(x=>f[x]),.8)||1,me=mediana([...f])||0;return{S,f,gr,ini:cal(1),fin:cal(-1),tp,q:tp/(me+gr*.25),pk}}
/* Picos de la señal de rapidez y qué tanto sobresalen del resto */
function picos(f,w,ini,x1,seg){const pk=[],R=Math.round(seg*.13);for(let x=ini;x<=x1;x++){let ok=f[x]>0;for(let k=-R;k<=R&&ok;k++){const q=x+k;if(q<0||q>=w)continue;if(f[q]>f[x]||(f[q]===f[x]&&k<0))ok=0}if(ok)pk.push(x)}
 if(!pk.length)return{sel:[],con:0};const top=pct(pk.map(x=>f[x]),.85);
 // Umbral adaptado: el mayor salto entre picos altos y bajos
 const hs=pk.map(x=>Math.min(f[x],top)).sort((a,b)=>b-a);let um=top*.44,mj=0;for(let k=1;k<hs.length;k++){const a=hs[k-1],b=hs[k];if(a<top*.3||b>top*.8)continue;const s=(a-b)/top*(a>top*.4?1:.8);if(s>mj){mj=s;um=(a+b)/2}}if(mj<.1)um=top*.44;um=clamp(um,top*.28,top*.62);
 const sel=[];for(const x of pk){if(f[x]<=um)continue;const u=sel[sel.length-1];if(u!=null&&x-u<seg*.2){if(f[x]>f[u])sel[sel.length-1]=x}else sel.push(x)}
 // Una marca débil que parte en dos un intervalo regular suele ser una onda T, una letra o una mancha
 for(let v=0;v<3&&sel.length>4;v++){const d=sel.slice(1).map((x,i)=>x-sel[i]),md=mediana(d),fu=mediana(sel.map(x=>f[x]));let q=-1,p=1;for(let i=1;i<sel.length-1;i++){const a=sel[i]-sel[i-1],b=sel[i+1]-sel[i];if(f[sel[i]]<fu*.72&&Math.min(a,b)<md*.72&&Math.abs((a+b)/md-1)<.3&&f[sel[i]]/fu<p){p=f[sel[i]]/fu;q=i}}if(q<0)break;sel.splice(q,1)}
 const fu=mediana(sel.map(x=>f[x])),re=[];for(let x=ini;x<=x1;x++){let c=1;for(const s of sel)if(Math.abs(s-x)<seg*.1){c=0;break}if(c)re.push(f[x])}
 return{sel,con:fu/((re.length?pct(re,.95):0)+.08)}}
const norma=(z,w)=>{const o=new Float32Array(w);for(let x=0;x<w;x++)o[x]=Math.min(1.25,z.f[x]/z.tp);return o};
/* Elige el renglón que se mide: la tira de abajo si se ve bien; si no, el más claro */
function mejorRenglon(K,ren,g,vel=25){const n=ren.length,mm=(g.mx+g.my)/2,w=K.w;if(n<2)return 0;const q=ren.map(r=>{const z=rapidez(K,r.y,mm,vel),p=picos(norma(z,w),w,z.ini,w-1-z.fin,mm*vel);return p.sel.length<3?0:Math.min(5,p.con)*(r.cob||1)});const b=n-1,mx=Math.max(...q);if(q[b]>=1.9||q[b]>mx*.6)return b;for(let i=b;i>=0;i--)if(q[i]>=mx*.85)return i;return b}
function latidos(K,y,mm,vel=25,otros=[]){const{w}=K,seg=mm*vel,A=rapidez(K,y,mm,vel),S=A.S;
 const f0=norma(A,w);let f=f0,ini=A.ini,fin=A.fin,P=picos(f,w,ini,w-1-fin,seg);
 // Si el renglón no se ve claro, se apoya en los demás: se graban al mismo tiempo y un latido verdadero aparece en casi todos
 if(P.con<1.7&&otros.length>1){const R=otros.filter(o=>Math.abs(o-y)>mm*4).map(o=>rapidez(K,o,mm,vel)),ms=Math.round(seg*.03),an=a=>{const o=new Float32Array(w);for(let x=0;x<w;x++){let m=0;for(let k=-ms;k<=ms;k+=2){const v=a[clamp(x+k,0,w-1)];if(v>m)m=v}o[x]=m}return o},F=[f0,...R.map(z=>norma(z,w))].map(an),cor=(a,b)=>{let sa=0,sb=0;for(let x=0;x<w;x++){sa+=a[x];sb+=b[x]}sa/=w;sb/=w;let n=0,p=0,q=0;for(let x=0;x<w;x++){const u=a[x]-sa,v=b[x]-sb;n+=u*v;p+=u*u;q+=v*v}return n/Math.sqrt(p*q+1e-9)};
  const pe=F.map((a,i)=>i?Math.max(0,cor(a,F[0])-.12):1),tot=pe.reduce((a,b)=>a+b,0);if(tot>1.25){const o=new Float32Array(w);for(let x=0;x<w;x++){let s=(F[0][x]+f0[x])/2;for(let i=1;i<F.length;i++)s+=pe[i]*F[i][x]*2;o[x]=s/(1+2*(tot-1))}
   const i2=Math.max(ini,...R.map(z=>z.ini)),f2=Math.max(fin,...R.map(z=>z.fin)),Q=picos(o,w,i2,w-1-f2,seg);if(Q.con>P.con*1.1){P=Q;f=o;ini=i2;fin=f2}}}
 const sel=P.sel;if(!sel.length)return{r:[],S,ini,f,con:0};
 // Coloca cada marca en la punta: del mismo lado en todos los latidos
 const base=x=>mediana([...S.c.slice(Math.max(0,x-Math.round(seg*.35)),Math.min(w,x+Math.round(seg*.35)))].filter(v=>!isNaN(v)));
 const base0=(()=>{const m={};return x=>{const k=Math.round(x/(seg*.1));return m[k]==null?(m[k]=base(Math.round(k*seg*.1))):m[k]}})();
 const punta=x=>{const b=base(x),R=Math.round(seg*.07);let hi=[0,x],lo=[0,x];for(let k=-R;k<=R;k++){const q=clamp(x+k,0,w-1);if(isNaN(S.c[q])||!S.al[q])continue;const a=b-(S.c[q]-S.al[q]/2),z=(S.c[q]+S.al[q]/2)-b;if(a>hi[0])hi=[a,q];if(z>lo[0])lo=[z,q]}return{hi,lo,b}};
 let sal=sel.map(punta);const ah=mediana(sal.map(s=>s.hi[0])),ab=mediana(sal.map(s=>s.lo[0])),arr=ah>=ab*.8;
 // Hueco donde cabría un latido exacto: solo se llena si ahí hay una punta tan alta como las demás. Una pausa verdadera se respeta
 if(sel.length>4){const md=mediana(sel.slice(1).map((x,i)=>x-sel[i])),am=arr?ah:ab,nu=[];for(let i=1;i<sel.length;i++){const d=sel[i]-sel[i-1],k=Math.round(d/md);if(k<2||k>5||Math.abs(d/md-k)>.16*k)continue;for(let j=1;j<k;j++){const e=sel[i-1]+d*j/k;let mj=0,q=0;for(let x=Math.round(e-md*.16);x<=e+md*.16;x++){const z=S.al[x]?(arr?base0(x)-(S.c[x]-S.al[x]/2):(S.c[x]+S.al[x]/2)-base0(x)):0;if(z>mj){mj=z;q=x}}if(mj>am*.55&&mj<am*1.8&&mj>mm*1.2)nu.push(q)}}
  // Primer y último latido, si el ritmo es regular y la punta está donde se espera
  const di=sel.slice(1).map((x,i)=>x-sel[i]);if(di.every(d=>Math.abs(d/md-1)<.14)||(nu.length&&di.filter(d=>Math.abs(d/md-1)<.14).length>=di.length-nu.length)){for(const[e,lo,hi]of[[sel[0]-md,Math.max(2,ini-Math.round(mm*5.5)),w],[sel[sel.length-1]+md,0,w-3]]){let mj=0,q=0;for(let x=Math.round(e-md*.1);x<=e+md*.1;x++){if(x<lo||x>hi||!S.al[x])continue;const z=arr?base0(x)-(S.c[x]-S.al[x]/2):(S.c[x]+S.al[x]/2)-base0(x);if(z>mj){mj=z;q=x}}if(mj>am*.7&&mj<am*1.35&&mj>mm*1.2)nu.push(q)}}
  if(nu.length){sel.push(...nu);sel.sort((a,b)=>a-b);sal=sel.map(punta)}}
 let r2=sal.map((s,i)=>{const z=arr?s.hi:s.lo;return z[0]>mm*.8?z[1]:sel[i]});
 // Una marca suelta en la orilla, cuando el resto es regular, no es un latido
 if(r2.length>4&&r2[0]<mm*13){const a=ritmo(r2,mm,vel),b=ritmo(r2.slice(1),mm,vel);if(a.irregular&&!b.irregular&&b.cv<.07)r2=r2.slice(1)}
 if(r2.length>4&&r2[r2.length-1]>w-mm*8){const a=ritmo(r2,mm,vel),b=ritmo(r2.slice(0,-1),mm,vel);if(r2[r2.length-1]>w-mm*1.2||(a.irregular&&!b.irregular))r2=r2.slice(0,-1)}
 return{r:r2,S,ini,arr,f,con:P.con}}
function ritmo(r,mm,vel=25){if(r.length<2)return null;const d=[];for(let i=1;i<r.length;i++)d.push((r[i]-r[i-1])/mm/vel);const m=d.reduce((a,b)=>a+b,0)/d.length,md=mediana(d),cv=Math.sqrt(d.reduce((s,x)=>s+(x-m)**2,0)/d.length)/m,mx=Math.max(...d.map(x=>Math.abs(x-md)/md));
 return{fc:Math.round(60/m),rr:m,cv,mx,n:r.length,irregular:d.length>1&&(cv>.09||mx>.2)}}
return{homografia,mejorRenglon,rapidez,prepara,endCuad,angulos,lienzo,datos,reduce,calidad,esquinas,endereza,gira,capas,rejilla,renglones,latidos,ritmo,mediana,clamp,dist,convexo,area};
})();
if(typeof self!=='undefined')self.Vision=Vision;

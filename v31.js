/* GECHIEN: EKG · versión 3.1: corazón anatómico en tercera dimensión con el impulso eléctrico, y su vista grande con nombres.
   img/v31/corazon.webp son 20 cuadros de un latido (5 por 4); cor31-datos.js trae los puntos del sistema de conducción en cada cuadro.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const V31=(()=>{
const N=20,COLS_=5,LATIDO=1250,D=window.COR31;
/* Tramos: [clave, inicio, fin] en fracción del latido. La pausa entre .16 y .27 es el retraso del nodo auriculoventricular */
const TR=[['at1',.02,.15],['at2',.02,.16],['at3',.02,.15],['his',.27,.32],['rd',.32,.38],['ria',.32,.38],['rip',.32,.38],['p1',.38,.45],['p3',.36,.43],['p4',.38,.44],['p5',.38,.42],['p6',.38,.44],['p7',.38,.42],['p8',.35,.42],['p2',.40,.44]];
const quieto=()=>getAhorro()||reduced;
const img={};const pide=(k,cb)=>{const i=img[k]||(img[k]=Object.assign(new Image,{src:`img/v31/${k}.webp`}));i.complete&&i.naturalWidth?cb(i):i.addEventListener('load',()=>cb(i),{once:true})};

/* Dibuja un instante del latido en un lienzo */
function pinta(c,im,t,resalta){const x=c.getContext('2d'),W=c.width,H=c.height,q=t*N,i=Math.floor(q)%N,f=q-Math.floor(q),w=im.naturalWidth/COLS_,h=im.naturalHeight/(N/COLS_);
 const cu=(k,a)=>{x.globalAlpha=a;x.drawImage(im,k%COLS_*w,(k/COLS_|0)*h,w,h,0,0,W,H)};x.setTransform(1,0,0,1,0,0);x.clearRect(0,0,W,H);cu(i,1);if(f>.04)cu((i+1)%N,f);
 if(resalta==='anat')return;
 const s=W/400;x.setTransform(s,0,0,s,0,0);x.lineCap=x.lineJoin='round';
 const pts=k=>{const a=D[k][i],b=D[k][(i+1)%N];return a.map((p,j)=>[p[0]+(b[j][0]-p[0])*f,p[1]+(b[j][1]-p[1])*f])};
 for(const [k,t0,t1] of TR){const P=pts(k),av=quieto()?1:t<t0?0:Math.min(1,(t-t0)/(t1-t0)),luz=quieto()?.9:t<t0?0:Math.max(0,1-Math.max(0,t-t1)/.22),fino=k[0]==='p'?.62:k[0]==='a'?.8:1;
  x.beginPath();x.moveTo(...P[0]);for(let j=1;j<P.length-1;j++)x.quadraticCurveTo(P[j][0],P[j][1],(P[j][0]+P[j+1][0])/2,(P[j][1]+P[j+1][1])/2);x.lineTo(...P[P.length-1]);
  let L=0;for(let j=1;j<P.length;j++)L+=Math.hypot(P[j][0]-P[j-1][0],P[j][1]-P[j-1][1]);x.setLineDash([]);
  const tz=(col,an,a)=>{x.globalAlpha=a;x.strokeStyle=col;x.lineWidth=an;x.stroke()};tz('#5a2c00',4.2*fino,.34);tz('#ffe08a',2*fino,.5);
  if(av>0&&luz>0){x.setLineDash([L*av,L*2]);tz('#ffb300',11*fino,.22*luz);tz('#ffd24a',6.5*fino,.45*luz);tz('#fffbe0',2.8*fino,luz)}}
 x.setLineDash([]);const nodo=(k,r,a,b)=>{const p=pts(k)[0],g=quieto()?.5:Math.max(0,Math.sin(Math.PI*Math.min(1,Math.max(0,(t-a)/(b-a)))));
  x.globalAlpha=.25+.5*g;x.fillStyle='#ffc42e';x.beginPath();x.arc(p[0],p[1],r*(1.7+1.2*g),0,7);x.fill();x.globalAlpha=1;x.fillStyle='#fff6d0';x.strokeStyle='#7a4300';x.lineWidth=1.2;x.beginPath();x.arc(p[0],p[1],r*(1+.25*g),0,7);x.fill();x.stroke()};
 nodo('sa',5.2,-.08,.12);nodo('av',4.6,.13,.30);x.globalAlpha=1}

/* Un solo reloj por lienzo: se detiene fuera de la pantalla, en modo ahorro o al salir de la sección */
function late(c,k,modo){let im,ve=true,rid=0,t0=0;const paso=n=>{rid=0;if(!c.isConnected||!im)return;t0=t0||n;pinta(c,im,quieto()?0:((n-t0)%LATIDO)/LATIDO,modo());if(ve&&!quieto()&&!document.hidden)rid=requestAnimationFrame(paso)};
 const va=()=>{if(!rid)rid=requestAnimationFrame(paso)};const vis=()=>{if(!c.isConnected)return document.removeEventListener('visibilitychange',vis);if(!document.hidden)va()};document.addEventListener('visibilitychange',vis);
 if('IntersectionObserver' in window)new IntersectionObserver(e=>{ve=e[0].isIntersecting;if(ve)va()}).observe(c);pide(k,i=>{im=i;va()});return va}

function html(){return`<figure class="anat rise" style="--i:2" id="anat" tabindex="0" role="button" aria-label="Corazón latiendo con el impulso eléctrico. Toca para verlo grande y con nombres."><span class="fl31"><canvas width="560" height="605"></canvas></span><figcaption>Toca para ver los nombres</figcaption></figure>`}
function wire(){const f=$('#anat');if(!f)return;late($('canvas',f),'corazon-m',()=>'');f.onclick=()=>grande();f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();grande()}}}

/* ---------- Vista grande: [punto, lado, nombre, explicación, claves de LIBRO.REF] ---------- */
const medio=k=>{const P=D[k][0];return P[P.length>>1]};
const VISTAS={con:['Conducción',[
 ['sa','i','Nodo sinusal','El marcapasos natural. Está en la aurícula derecha, junto a la entrada de la vena cava superior. Aquí nace cada latido normal.','CCS'],
 ['at2','i','Vías internodales','Rutas preferentes del músculo auricular, no cables aparte, por donde el impulso llega al nodo auriculoventricular. La activación de las aurículas dibuja la onda P.','AUR MEEK'],
 ['av','i','Nodo auriculo­ventricular','Retrasa el impulso para que los ventrículos se llenen. Ese retraso forma parte del intervalo PR.','CCS MEEK'],
 ['rd','i','Rama derecha','Baja por el lado derecho del tabique y activa el ventrículo derecho.','STE'],
 ['p1','i','Fibras de Purkinje','Reparten el impulso por la cara interna de los ventrículos en muy poco tiempo. Por eso el QRS normal es estrecho.','STE CCS MEEK'],
 ['at3','d','Haz de Bachmann','Lleva el impulso de la aurícula derecha a la izquierda.','AUR'],
 ['his','d','Haz de His','Atraviesa el esqueleto fibroso. En el corazón normal es el único paso eléctrico de las aurículas a los ventrículos.','CCS'],
 ['ria','d','Fascículo anterior izquierdo','División delgada de la rama izquierda. Si se bloquea, el eje se desvía a la izquierda.','HEMI'],
 ['rip','d','Fascículo posterior izquierdo','División gruesa de la rama izquierda. Su bloqueo aislado es raro y desvía el eje a la derecha.','HEMI']]],
 anat:['Anatomía',[
 ['L_vcs','i','Vena cava superior','Trae a la aurícula derecha la sangre sin oxígeno de la cabeza y los brazos.','CAVA'],
 ['L_od','i','Orejuela derecha','Saco muscular de la aurícula derecha que abraza la raíz de la aorta.','ANAT OREJ'],
 ['L_ad','i','Aurícula derecha','Forma el borde derecho del corazón. Recibe las venas cavas y el seno coronario.','ANAT AUR'],
 ['L_cd','i','Arteria coronaria derecha','Corre por el surco entre la aurícula y el ventrículo derechos. En la mayoría de las personas riega la cara inferior: DII, DIII y aVF.','ANAT DOM BIR'],
 ['L_vd','i','Ventrículo derecho','Ocupa la mayor parte de la cara anterior. Bombea hacia la arteria pulmonar.','VDE ANAT'],
 ['L_vci','i','Vena cava inferior','Trae a la aurícula derecha la sangre sin oxígeno del abdomen y las piernas.','CAVA'],
 ['L_ao','d','Aorta','Sale del ventrículo izquierdo. De su raíz nacen las dos arterias coronarias.','ANAT'],
 ['L_api','d','Arteria pulmonar izquierda','Lleva sangre sin oxígeno al pulmón izquierdo; por eso se dibuja en azul.','ANAT'],
 ['L_tp','d','Tronco pulmonar','Sale del ventrículo derecho y se divide en las dos arterias pulmonares.','VDE ANAT'],
 ['L_vp','d','Venas pulmonares izquierdas','Regresan sangre oxigenada a la aurícula izquierda, que queda atrás y no se ve de frente.','ANAT'],
 ['L_oi','d','Orejuela izquierda','La parte de la aurícula izquierda visible de frente. En la fibrilación auricular es donde más se forman trombos.','AUR TROM'],
 ['L_da','d','Arteria descendente anterior','Baja por el surco interventricular. Riega la pared anterior y la mayor parte del tabique: V1 a V4.','DESC NIK'],
 ['L_vi','d','Ventrículo izquierdo','Forma el borde izquierdo y la punta. Es la pared más gruesa y la que domina el QRS.','ANAT MEEK']]]};
/* Cita corta con enlace; la completa está en Bibliografía */
const fuente=ks=>`<small>${ks.includes(' ')?'Fuentes':'Fuente'}: ${ks.split(' ').map(k=>{const [t,u]=LIBRO.REF[k];return`<a href="${/^https:/.test(u)?'':'https://doi.org/'}${u}" target="_blank" rel="noopener">${t.match(/^\S+/)[0].replace(/,$/,'')}, ${t.match(/\b(?:19|20)\d\d(?=[;,.])/)[0]}</a>`}).join(' · ')}</small>`;
function grande(v0='con'){if($('.gr31'))return;const g=document.createElement('div');g.className='gr31';g.setAttribute('role','dialog');g.setAttribute('aria-modal','true');g.setAttribute('aria-label','El corazón, vista grande');let v=v0,sel=-1;
 g.innerHTML=`<div class="ca31"><button class="vol31">${svgI('back',18)}Atrás</button><h2>El corazón</h2></div><div class="sg31">${Object.keys(VISTAS).map(k=>`<button data-k="${k}">${VISTAS[k][0]}</button>`).join('')}</div><div class="es31"><canvas width="800" height="864"></canvas><svg aria-hidden="true"></svg><div class="nm31 anc"></div></div><div class="nm31 cel"></div><p class="tx31" aria-live="polite"></p>`;
 document.body.appendChild(g);const antes=document.activeElement,sobre=document.body.style.overflow;document.body.style.overflow='hidden';
 const esc=$('.es31',g),sv=$('.es31 svg',g),tx=$('.tx31',g),va=late($('canvas',g),'corazon',()=>v);
 const elige=i=>{sel=i;$$('.nm31 button',g).forEach(b=>{const on=+b.dataset.i===i;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});$$('g',sv).forEach((e,j)=>e.classList.toggle('on',j===i));const L=VISTAS[v][1][i];tx.innerHTML=L?`<b>${L[2]}</b>${L[3]}${fuente(L[4])}`:'<b>Toca un nombre</b>Se señala en el corazón y te digo qué hace.'};
 const arma=()=>{const cel=innerWidth<=700,L=VISTAS[v][1],box=cel?$('.cel',g):$('.anc',g),y={};$$('.nm31',g).forEach(e=>e.innerHTML='');sv.setAttribute('viewBox',cel?'0 0 400 432':'-150 0 700 432');
  for(const l of 'id'){const M=L.map((e,i)=>[i,medio(e[0])[1]]).filter(e=>L[e[0]][1]===l).sort((a,b)=>a[1]-b[1]),n=M.length,gap=Math.min(62,400/n);let p=M.map(e=>e[1]);for(let r=0;r<60;r++){for(let j=1;j<n;j++){const d=gap-(p[j]-p[j-1]);if(d>0){p[j]+=d/2;p[j-1]-=d/2}}p=p.map(z=>Math.max(18,Math.min(414,z)))}M.forEach((e,j)=>y[e[0]]=p[j])}
  sv.innerHTML=L.map((e,i)=>{const [px,py]=medio(e[0]),iz=e[1]==='i',x0=iz?-6:406,x1=iz?Math.min(22,px-8):Math.max(378,px+8);return`<g><path d="M${x0} ${y[i]}H${x1}L${px} ${py}"/><circle cx="${px}" cy="${py}" r="${cel?9:3.6}"/><text x="${px}" y="${py}">${i+1}</text></g>`}).join('');
  box.innerHTML=L.map((e,i)=>`<button data-i="${i}" class="${e[1]==='i'?'iz':'de'}" style="top:${y[i]/4.32}%">${cel?i+1+'. ':''}${e[2]}</button>`).join('');$$('.sg31 button',g).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===v));elige(sel);va()};
 let an=innerWidth<=700;const mide=()=>{const c=innerWidth<=700;if(c!==an){an=c;arma()}};addEventListener('resize',mide);
 const cierra=()=>{removeEventListener('resize',mide);removeEventListener('hashchange',cierra);document.removeEventListener('keydown',tecla,true);document.body.style.overflow=sobre;g.classList.remove('on');setTimeout(()=>g.remove(),300);if(antes&&antes.focus)antes.focus({preventScroll:true})};
 const tecla=e=>{if(e.key==='Escape'){e.stopPropagation();cierra()}else if(e.key==='Tab'){const F=$$('button,a',g).filter(b=>b.offsetParent),a=document.activeElement;if(e.shiftKey?a===F[0]:a===F[F.length-1]){e.preventDefault();F[e.shiftKey?F.length-1:0].focus()}}};document.addEventListener('keydown',tecla,true);addEventListener('hashchange',cierra);
 g.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.classList.contains('vol31'))cierra();else if(b.dataset.k){if(b.dataset.k!==v){v=b.dataset.k;sel=-1;arma()}}else elige(+b.dataset.i)};
 arma();requestAnimationFrame(()=>g.classList.add('on'));$('.vol31',g).focus({preventScroll:true})}

/* Íconos de las tarjetas de Aprender */
const YA={atlas:'ekg-0',casos:'consultas-0',practica:'practica-0',progreso:'avance-0'},NU=['fundamentos','pasos','algoritmos','variantes','marcapasos','cuestionarios','errores','comparar','bolsillo','glosario','favoritos','biblio'];
const icono=id=>YA[id]?`<img src="img/v30/${YA[id]}.webp" alt="" width="68" height="68">`:NU.includes(id)?`<img src="img/v31/${id}.webp" alt="" width="68" height="68">`:'';
return{html,wire,icono,grande}})();

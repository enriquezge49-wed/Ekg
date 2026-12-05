/* Electrocardiograma · prototipo 1 (pantallas vacías)
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal */
'use strict';
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const store={
  get(k,d){try{const v=localStorage.getItem('ekg_'+k);return v==null?d:JSON.parse(v)}catch(e){return d}},
  set(k,v){try{localStorage.setItem('ekg_'+k,JSON.stringify(v))}catch(e){}}
};
const VERSION='Prototipo 1';

/* ---------- Los 36 ritmos (lista de Juvenal) ---------- */
const RITMOS=[
 ['Ritmos sinusales',['Ritmo sinusal normal','Bradicardia sinusal','Taquicardia sinusal','Arritmia sinusal','Pausa sinusal','Paro sinusal']],
 ['Arritmias supraventriculares',['Fibrilación auricular','Flutter auricular','Taquicardia supraventricular sin especificar','Taquicardia por reentrada intranodal','Taquicardia por reentrada auriculoventricular','Taquicardia auricular','Taquicardia auricular multifocal','Extrasístoles auriculares']],
 ['Arritmias ventriculares',['Taquicardia ventricular monomórfica con pulso','Taquicardia ventricular monomórfica sin pulso','Taquicardia ventricular polimórfica con pulso','Taquicardia ventricular polimórfica sin pulso','Torsade de pointes','Fibrilación ventricular','Extrasístoles ventriculares','Bigeminismo ventricular','Trigeminismo ventricular','Ritmo idioventricular','Ritmo idioventricular acelerado']],
 ['Bloqueos auriculoventriculares',['Bloqueo auriculoventricular de primer grado','Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','Bloqueo auriculoventricular de segundo grado Mobitz II','Bloqueo auriculoventricular de alto grado','Bloqueo auriculoventricular de tercer grado (completo)']],
 ['Ritmos de la unión auriculoventricular',['Ritmo de escape de la unión','Ritmo de la unión acelerado','Taquicardia de la unión automática']],
 ['Ritmos de paro no desfibrilables',['Asistolia','Actividad eléctrica sin pulso','Ritmo agónico sin pulso']]
];
const RITMOS_PLANO=RITMOS.flatMap(([g,l])=>l.map(n=>({g,n})));

/* ---------- Íconos ---------- */
const I={
 book:'<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/><path d="M8 9h3l1.2-2.5L14 12l1.2-3H17"/>',
 monitor:'<rect x="2.5" y="4" width="19" height="13" rx="2.5"/><path d="M8 21h8M12 17v4"/><path d="M5 11h3l1.5-3 2.5 6 2-4h4"/>',
 grid:'<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M9 3v18M15 3v18"/>',
 steps:'<path d="M4 6h2M4 12h2M4 18h2"/><path d="M10 6h10M10 12h10M10 18h10"/>',
 atlas:'<path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.4 3 4.5 6.7 4.5c2.2 0 3.6 1.2 5.3 3 1.7-1.8 3.1-3 5.3-3 3.7 0 5.8 3.9 4.3 7.2C19.5 16.4 12 21 12 21z"/>',
 cases:'<path d="M9 4h6v3H9z"/><rect x="4" y="5.5" width="16" height="16" rx="2.5"/><path d="M12 10v6M9 13h6"/>',
 bolt:'<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
 chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
 refs:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>',
 arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
 back:'<path d="M15 18l-6-6 6-6"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const svgI=(k,s=26)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${I[k]}</svg>`;

/* ---------- Secciones de Aprender a leer ---------- */
const APRENDER=[
 {id:'fundamentos',t:'Fundamentos',d:'El papel, las 12 derivaciones, las caras del corazón y cada onda del latido.',ic:'grid',c:'#0071e3',
  plan:['El papel: cuadritos, cuadros grandes, velocidad y calibración','Las 12 derivaciones con sus territorios coronarios','Ondas, segmentos e intervalos con sus valores normales','Corazón animado sincronizado con el trazo']},
 {id:'pasos',t:'Lectura en 7 pasos',d:'Ritmo, frecuencia, eje, onda P y PR, QRS, ST y T, y QT, con ejemplos interactivos.',ic:'steps',c:'#8668ff',
  plan:['Un paso por pantalla con comparadores de trazos','Deslizador de frecuencia y rueda del eje','Calculadora de QT (intervalo QT) corregido','Resumen final de los 7 pasos']},
 {id:'atlas',t:'Atlas de los 36 ritmos',d:'Una ficha por ritmo: criterios, trazo, clínica, diferenciales y conducta.',ic:'atlas',c:'#e3002b',
  plan:['Las 36 fichas agrupadas como en la lista del Dr. Juvenal','Trazo de 12 derivaciones con hallazgos resaltados','Botón «Verlo en el monitor» en cada ritmo','Buscador por nombre']},
 {id:'casos',t:'Casos clínicos',d:'Los 10 casos del documento de exposición junto con los casos de GCHE2.',ic:'cases',c:'#00a1b3',
  plan:['Viñeta, signos vitales y trazo de 12 derivaciones','Respuesta oculta hasta revelar','Por qué no las otras opciones, conducta y perla clínica','Repetir solo los casos fallados']},
 {id:'practica',t:'Práctica',d:'Cinco modos para entrenar el ojo con trazos al azar.',ic:'bolt',c:'#ff9f0a',
  plan:['Práctica rápida','Modo examen','Contrarreloj','Guardia nocturna','Tarjetas de repaso']},
 {id:'progreso',t:'Mi progreso',d:'Aciertos por tema, racha de estudio y los ritmos que más fallas.',ic:'chart',c:'#03aa49',
  plan:['Porcentaje de aciertos por grupo de ritmos','Racha de días de estudio','Lista de ritmos para repasar','Respaldo del avance en un archivo']},
 {id:'biblio',t:'Bibliografía y créditos',d:'Fuentes médicas usadas en la aplicación y quién la hizo.',ic:'refs',c:'#6e6e73',
  plan:['Libros de texto y guías de práctica clínica','Guías 2025 de la Asociación Americana del Corazón','Guías de Práctica Clínica mexicanas vigentes']}
];

/* ---------- Tema, reloj y pantalla completa ---------- */
function setTheme(t){root.classList.toggle('dark',t==='dark');store.set('theme',t);$('meta[name=theme-color]').setAttribute('content',t==='dark'?'#000000':'#f5f5f7')}
setTheme(store.get('theme',matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#btnTheme').onclick=()=>setTheme(root.classList.contains('dark')?'light':'dark');
function toggleFull(){const d=document,el=d.documentElement;if(!(d.fullscreenElement||d.webkitFullscreenElement)){const rq=el.requestFullscreen||el.webkitRequestFullscreen;if(rq)try{const p=rq.call(el);if(p&&p.catch)p.catch(()=>toast('Este dispositivo no permite pantalla completa desde aquí'))}catch(e){}else toast('Para pantalla completa, instala la aplicación en tu pantalla de inicio')}else{const ex=d.exitFullscreen||d.webkitExitFullscreen;ex&&ex.call(d)}}
$('#btnFull').onclick=toggleFull;
const hh=n=>String(n).padStart(2,'0');
function tickClock(){const c=new Date();$('#clock').textContent=hh(c.getHours())+':'+hh(c.getMinutes())}
tickClock();setInterval(tickClock,10000);
const saludo=()=>{const h=new Date().getHours();return h<12?'Buenos días':h<19?'Buenas tardes':'Buenas noches'};
let toastT;function toast(m,ms=2600){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}

/* ---------- Pantallas ---------- */
const miniEcg=`<svg class="mini-ecg" viewBox="0 0 200 50" fill="none"><path pathLength="1" d="M0 32h40l6-6 6 6h10l4 6 6-34 6 40 5-12h20l10-8 10 8h77" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
function card(href,c,ic,title,desc,i,cls='mod'){return`<a class="card glass ${cls} rise" style="--c:${c};--i:${i}" href="${href}"><span class="glow"></span><span class="ic">${svgI(ic,cls==='mod'?30:24)}</span><span class="go">${svgI('arrow',18)}</span>${cls==='mod'?`<h2>${title}</h2>`:`<h3>${title}</h3>`}<p>${desc}</p>${cls==='mod'?`<span style="color:${c}">${miniEcg}</span>`:''}</a>`}
function vInicio(){
 const f=new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});
 return`<p class="date rise" style="--i:0">${f.charAt(0).toUpperCase()+f.slice(1)}</p>
 <h1 class="rise" style="--i:1">${saludo()},<br><span class="blue">te damos la bienvenida</span></h1>
 <p class="lead rise" style="--i:2">Elige por dónde empezar.</p>
 <div class="mods">
  ${card('#aprender','#0071e3','book','Aprender a leer el electrocardiograma','Fundamentos, lectura en 7 pasos, atlas de 36 ritmos, casos clínicos y práctica.',3)}
  ${card('#monitor','#00a1b3','monitor','Monitor','Monitor de signos vitales interactivo: 36 ritmos, desfibrilador, marcapasos, medicamentos y escenarios.',4)}
 </div>
 <p class="credits rise" style="--i:6">Realizado por <b>Dr. Genaro Chicatti Enríquez</b><br>Colaborador: <b>Dr. Juvenal</b><br>${VERSION}</p>`;}
function vAprender(){return`<a class="back rise" href="#inicio">${svgI('back',18)}Inicio</a>
 <h1 class="rise" style="--i:1">Aprender a leer</h1>
 <p class="lead rise" style="--i:2">De lo básico a lo práctico. Cada sección se llenará en el siguiente prototipo.</p>
 <div class="subs">${APRENDER.map((s,i)=>card('#aprender/'+s.id,s.c,s.ic,s.t,s.d,i+3,'sub')).join('')}</div>`;}
function vSeccion(id){const s=APRENDER.find(x=>x.id===id);if(!s)return vAprender();
 let extra='';
 if(id==='atlas')extra=`<div class="glass empty rise" style="--i:4;text-align:left"><h3 style="text-align:center">Los 36 ritmos</h3>${RITMOS.map(([g,l])=>`<p class="date" style="margin-top:16px">${g}</p><ul class="plan" style="margin:4px 0 0;max-width:none">${l.map(n=>`<li style="--c:${s.c}">${n}</li>`).join('')}</ul>`).join('')}</div>`;
 if(id==='biblio')extra=`<div class="glass empty rise" style="--i:4"><h3>Créditos</h3><p>Realizado por <b>Dr. Genaro Chicatti Enríquez</b>, Médico Interno de Pregrado.<br>Instituto de Estudios Superiores del Istmo de Tehuantepec (IESIT), Licenciatura de Médico Cirujano.</p><p style="margin-top:12px">Colaborador: <b>Dr. Juvenal</b></p></div>`;
 return`<a class="back rise" href="#aprender">${svgI('back',18)}Aprender a leer</a>
 <h1 class="rise" style="--i:1">${s.t}</h1>
 <p class="lead rise" style="--i:2">${s.d}</p>
 <div class="glass empty rise" style="--i:3;--c:${s.c}"><span class="ic" style="--c:${s.c}">${svgI(s.ic,26)}</span><h3>Contenido pendiente</h3><p>Esta pantalla está vacía a propósito: en este prototipo solo revisamos la navegación y el diseño. Aquí irá:</p><ul class="plan">${s.plan.map(p=>`<li>${p}</li>`).join('')}</ul></div>${extra}`;}

/* ---------- Navegación ---------- */
let current='';
function route(){
 const h=(location.hash||'#inicio').slice(1)||'inicio';
 const app=$('#app');
 const hasMon=typeof Monitor!=='undefined';
 if(current==='monitor'&&h!=='monitor'&&hasMon)Monitor.unmount();
 current=h;
 if(h==='monitor'){document.body.classList.add('mon-on');app.innerHTML='';hasMon&&Monitor.mount(app);return}
 document.body.classList.remove('mon-on');
 const[a,b]=h.split('/');
 app.innerHTML=a==='aprender'?(b?vSeccion(b):vAprender()):vInicio();
 window.scrollTo(0,0);
 cardFx();
}
function cardFx(){$$('.card').forEach(c=>{const g=$('.glow',c);c.onpointermove=e=>{const r=c.getBoundingClientRect();g.style.left=(e.clientX-r.left)+'px';g.style.top=(e.clientY-r.top)+'px'}})}
addEventListener('hashchange',route);

/* ---------- Bienvenida: latido que estalla en partículas y forma el nombre ---------- */
const COLS=['#0071e3','#8668ff','#00a1b3','#ff375f','#ff9f0a','#03aa49'];
function welcome(){
 const wel=$('#welcome');
 if(sessionStorage.getItem('ekg_w')){wel.remove();route();return}
 const cv=$('#pc'),cx=cv.getContext('2d');let W,H,P=[],ecg=[],peak,peakI=0,T0,last,burst=false,BT=0,running=true;
 const NP=innerWidth<640?1300:2300,DRAW=.62;
 const size=()=>{const d=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0)};
 size();
 const x0=W*.04,x1=W*.96,cy=H*.36,A=Math.min(H*.2,160),g=(u,m,s,a)=>a*Math.exp(-((u-m)**2)/(2*s*s));
 const f=u=>g(u,.36,.03,.1)+g(u,.475,.007,-.13)+g(u,.5,.01,1)+g(u,.525,.009,-.3)+g(u,.7,.045,.22);
 for(let i=0;i<=900;i++){const u=i/900;ecg.push([x0+u*(x1-x0),cy-A*f(u)])}
 peakI=450;peak=ecg[peakI];
 const o=document.createElement('canvas');o.width=W;o.height=H;const c=o.getContext('2d',{willReadFrequently:true});
 const fs=Math.min(W*.105,H*.15,140);c.font=`800 ${fs}px Inter, system-ui, sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('Electrocardiograma',W/2,H*.36);
 const d=c.getImageData(0,0,W,H).data,st=Math.max(1,Math.round(fs/60)),pts=[];
 for(let y=0;y<H;y+=st)for(let x=0;x<W;x+=st)if(d[(y*W+x)*4+3]>128)pts.push([x,y]);
 for(let i=pts.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[pts[i],pts[k]]=[pts[k],pts[i]]}
 P=Array.from({length:NP},(_,i)=>{const p=pts[i%Math.max(1,pts.length)]||[W/2,H*.36];return{x:peak[0],y:peak[1],tx:p[0],ty:p[1],vx:0,vy:0,c:COLS[i%COLS.length],s:1.1+Math.random()*1.6,r:Math.random()*6.28,vr:(Math.random()-.5)*.08,d:Math.random()*.12,a:0}});
 const tri=(x,y,s,r)=>{cx.beginPath();for(let k=0;k<3;k++){const a=r+k*2.094,px=x+Math.cos(a)*s,py=y+Math.sin(a)*s;k?cx.lineTo(px,py):cx.moveTo(px,py)}cx.closePath();cx.stroke()};
 if(reduced){P.forEach(p=>{p.x=p.tx;p.y=p.ty;p.a=1});burst=true;$('#wtext').classList.add('on')}
 T0=last=performance.now();
 function frame(now){if(!running)return;requestAnimationFrame(frame);
  const dt=Math.min(.05,(now-last)/1000);last=now;const t=(now-T0)/1000;cx.clearRect(0,0,W,H);
  if(!reduced){
   const prog=Math.min(1,.5-Math.cos(Math.min(1,t/DRAW)*Math.PI)/2),head=Math.floor(prog*(ecg.length-1)),fade=Math.max(0,1-Math.max(0,t-DRAW)/.45);
   if(fade>0){const gr=cx.createLinearGradient(x0,0,x1,0);gr.addColorStop(0,'rgba(0,113,227,0)');gr.addColorStop(.35,'#0071e3');gr.addColorStop(1,'#8668ff');
    cx.globalAlpha=fade;cx.strokeStyle=gr;cx.lineWidth=2.4;cx.lineJoin='round';cx.lineCap='round';cx.beginPath();for(let i=0;i<=head;i++)i?cx.lineTo(ecg[i][0],ecg[i][1]):cx.moveTo(ecg[i][0],ecg[i][1]);cx.stroke();cx.globalAlpha=1}
   if(!burst&&head>=peakI){burst=true;BT=t;P.forEach(p=>{const a=Math.random()*6.28,v=240+Math.random()*900;p.vx=Math.cos(a)*v;p.vy=Math.sin(a)*v-120;p.a=1})}
   if(t>1.55)$('#wtext').classList.add('on');
  }
  const ks=1-Math.pow(.0005,dt),tm=now/1000;cx.lineWidth=1.1;
  for(const p of P){if(p.a<=0)continue;
   if(burst){const fly=t-BT;if(fly<.14+p.d){p.vx*=.9;p.vy*=.9;p.x+=p.vx*dt;p.y+=p.vy*dt}else{p.x+=(p.tx+Math.sin(tm*1.3+p.r*9)*1.1-p.x)*ks;p.y+=(p.ty+Math.cos(tm*1.1+p.r*7)*1.1-p.y)*ks}}
   p.r+=p.vr*.5;cx.strokeStyle=p.c;tri(p.x,p.y,p.s,p.r)}
 }
 requestAnimationFrame(frame);
 const enter=()=>{sessionStorage.setItem('ekg_w','1');wel.classList.add('out');route();setTimeout(()=>{running=false;wel.remove()},800)};
 $('#wgreet').textContent=saludo();
 $('#wgo').onclick=enter;
 addEventListener('keydown',function k(e){if(e.key==='Enter'&&document.body.contains(wel)){removeEventListener('keydown',k);enter()}});
}
document.addEventListener('DOMContentLoaded',welcome);

/* ---------- Funcionamiento sin internet ---------- */
if('serviceWorker' in navigator&&location.protocol.startsWith('http'))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));

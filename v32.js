/* GECHIEN: EKG · versión 3.2: lecciones, casos y cuestionarios con el diseño del inicio.
   Solo cambia cómo se ven: arma la portada con paisaje, el avance por partes y los íconos en tercera dimensión sobre lo que ya dibuja cada pantalla.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const V32=(()=>{
const R=document.documentElement,app=document.getElementById('app');
/* Secciones con el diseño nuevo y su ícono */
const ICO={fundamentos:'v31/fundamentos',pasos:'v31/pasos',atlas:'v30/ekg-0',variantes:'v31/variantes',marcapasos:'v31/marcapasos',algoritmos:'v31/algoritmos',casos:'v30/consultas-0',semana:'v30/consultas-0',reto:'v30/practica-0',practica:'v30/practica-0',cuestionario:'v31/cuestionarios',cuestionarios:'v31/cuestionarios',examen:'v30/practica-0',errores:'v31/errores'};
const img=k=>`<img src="img/${k}.webp" alt="" width="300" height="300" draggable="false">`;
const icono=p=>p[1]==='casos'&&p[2]==='guardia'?'v31/guardia':ICO[p[1]];
let previa='';

/* ---------- Portada: el encabezado que ya existe, sobre el paisaje ---------- */
function portada(p,h){
 if(app.querySelector('.po32'))return;
 let e=app.querySelector('.pg-head')||app.querySelector('.sec-head,.step-head');const intro=app.querySelector('.v21-intro');
 if(!e&&intro){/* presentación del cuestionario: su título pasa a la portada */
  e=document.createElement('div');e.className='sec-head';[...intro.children].filter(x=>x.matches('.eyebrow,h2')).slice(0,intro.querySelector(':scope>.eyebrow')?2:1).forEach(x=>e.appendChild(x));const i=intro.querySelector('.v21-ic');if(i)i.remove();intro.before(e)}
 if(!e)return;
 e.classList.add('po32');if(app.querySelector('.v21-dots'))e.classList.add('mini32');
 if(h!==previa)e.classList.add('ent32');previa=h;
 e.insertAdjacentHTML('afterbegin','<i class="fo32" aria-hidden="true"></i>');
 e.insertAdjacentHTML('beforeend',`<span class="ic32" aria-hidden="true">${img(icono(p))}</span><span class="av32" aria-hidden="true" hidden></span>`)}

/* ---------- Avance por partes: temas, casos, etapas o preguntas ---------- */
function partes(e){
 const d=app.querySelectorAll('.v21-dots button');if(d.length)return[...d].map(b=>(b.classList.contains('resp')?'ya':'')+(b.classList.contains('on')?' on':''));
 const g=app.querySelector('#gst');if(g){const t=/Etapa (\d+) de (\d+)/.exec((g.querySelector('.eyebrow')||{}).textContent||''),m=e.et32||(e.et32={n:0,r:[]});
  if(t){m.n=+t[2];const k=t[1]-1,f=g.querySelector('#gfb .dx');if(f)m.r[k]=f.classList.contains('ok')?'ok':'bad';return Array.from({length:m.n},(_,i)=>m.r[i]||(i===k?'on':''))}
  return Array.from({length:m.n},(_,i)=>m.r[i]||'')}
 const c=[...app.querySelectorAll('.lnav .lchip')];if(c.length){const i=c.findIndex(x=>x.classList.contains('on')),casos=/\/casos\//.test(location.hash);return c.map((x,k)=>x.classList.contains('ok')?'ok'+(k===i?' on':''):x.classList.contains('bad')?'bad'+(k===i?' on':''):k===i?'on':!casos&&k<i?'ya':'')}
 return null}
function avance(){const e=app.querySelector('.po32'),b=e&&e.querySelector('.av32');if(!b)return;const L=partes(e);b.hidden=!L||L.length<2;if(b.hidden)return;
 const k=L.join();if(b.k32===k)return;b.k32=k;if(b.children.length!==L.length)b.innerHTML='<i></i>'.repeat(L.length);L.forEach((c,i)=>b.children[i].className=c)}

/* Examen de 20, 40 o 60 preguntas en celular: los números van en una sola fila que se desliza */
function tira(){const d=app.querySelector('.v21-dots:not(.tira32)');if(!d||d.children.length<=14)return;d.classList.add('tira32');const b=d.querySelector('.on');if(b)d.scrollLeft=b.offsetLeft-d.offsetLeft-d.clientWidth/2+20}

/* ---------- Íconos en tercera dimensión en las tarjetas ---------- */
const CAMBIA=[['a.sub[href*="/casos/lectura"] .ic','v30/consultas-0'],['a.sub[href*="/casos/guardia"] .ic','v31/guardia'],['.v21-tarj-ic','v31/cuestionarios'],['a[href="#aprender/examen"] .v21-exa-ic','v30/practica-0'],['a[href="#aprender/cuestionario/repaso"] .v21-exa-ic','v31/errores']];
function iconos(){CAMBIA.forEach(([s,k])=>app.querySelectorAll(s).forEach(e=>{if(e.classList.contains('i32'))return;e.classList.add('i32');e.innerHTML=img(k)}))}

/* Se aplica antes de que la pantalla se dibuje, también cuando un caso o un cuestionario se redibuja solo */
function pon(){const h=current,p=h.split('/'),si=p[0]==='aprender'&&!!ICO[p[1]];R.classList.toggle('d32',si);if(!si){previa=h;return}
 try{portada(p,h);avance();tira();iconos()}catch(e){console.error(e)}}
new MutationObserver(pon).observe(app,{childList:true,subtree:true});

/* El paisaje y el ícono siguen al cursor */
if(matchMedia('(hover:hover)').matches&&!reduced)app.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.po32');if(!c||getAhorro())return;const r=c.getBoundingClientRect();c.style.setProperty('--x',((e.clientX-r.left)/r.width-.5).toFixed(3));c.style.setProperty('--y',((e.clientY-r.top)/r.height-.5).toFixed(3))},{passive:true});
pon();
return{pon}})();
window.V32=V32;

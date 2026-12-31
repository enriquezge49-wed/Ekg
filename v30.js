/* GECHIEN: EKG · versión 3.0: inicio con paisaje (playa y cerros) según la hora y el clima, menú, panel del día,
   botones animados, Personalizar y Aprender ordenado en tres grupos.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const V30=(()=>{
const esc=V16.esc,R=root;
Object.assign(I,{
 casa:'<path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z"/>',pizq:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M9.5 5v14"/>',pder:'<rect x="4" y="5" width="16" height="14" rx="2.5"/><path d="M14.5 5v14"/>',
 perso:'<path d="M4 8h9M17 8h3M4 16h3M11 16h9"/><circle cx="15" cy="8" r="2"/><circle cx="9" cy="16" r="2"/>',crono:'<circle cx="12" cy="13" r="7.5"/><path d="M12 9v4l2.5 2M10 3h4"/>',
 engr:'<circle cx="12" cy="12" r="3.2"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.200 2.200M16.200 16.200l2.200 2.200M18.400 5.6l-2.200 2.200M7.800 16.200l-2.200 2.200"/>',cora:'<path d="M12 20S4 15 4 9.300A4.300 4.300 0 0 1 12 7a4.300 4.300 0 0 1 8 2.300C20 15 12 20 12 20z"/>',flecha:'<path d="M9 5l7 7-7 7"/>'});
const ancho=()=>innerWidth>=1040,conPaneles=h=>h==='inicio'||h==='aprender';
const opc={paisaje:store.get('paisaje','ambos'),botones:store.get('botones','vidrio')};

/* ---------- Datos reales de la app ---------- */
const total=()=>QTEMAS.length,preguntas=()=>QTEMAS.reduce((a,t)=>a+(QB[t.id]||[]).length,0);
const MODS=()=>{const D=V21.datos();return[['aprender','Aprender',total()+' temas','#aprender'],['monitor','Monitor',D.esc_.length+' escenarios','#monitor'],['ekg','Atlas de ritmos',RITMOS_PLANO.length+' ritmos','#aprender/atlas'],
 ['consultas','Casos clínicos',(LEC.CASES.length+ECGC.length)+' casos','#aprender/casos'],['practica','Práctica',preguntas()+' preguntas','#aprender/practica'],['avance','Mi avance',D.aprob+' de '+total()+' temas','#avance']]};
const icono=k=>`<img src="img/v30/${k}-0.webp" alt="" width="320" height="320" draggable="false">`;

/* ---------- Continuar donde te quedaste ---------- */
function anota(h){const p=h.split('/');if(p[0]!=='aprender'||!p[1]||/^(biblio|progreso|errores|favoritos|glosario|bolsillo|semana)$/.test(p[1]))return;
 setTimeout(()=>{if(current!==h)return;const s=APRENDER.find(x=>x.id===p[1]),e=$('#app h1')||$('#app .sec-head h2')||$('#app h2')||$('#app h3');if(!s||!e)return;
  const t=e.textContent.replace(/\s+/g,' ').trim().slice(0,70);store.set('ultimo',{h,t:t||s.t,s:t===s.t?'Sección de Aprender':s.t,k:p[1]==='atlas'?'ekg':p[1]==='casos'?'consultas':/^(practica|cuestionario|examen)/.test(p[1])?'practica':'aprender'})},450)}
function continuar(){const u=store.get('ultimo',null),L=[];
 L.push(u&&u.h?['#'+u.h,u.k,u.t,u.s]:['#aprender/fundamentos','aprender','Empieza por Fundamentos','El papel, las derivaciones y cada onda del latido']);
 try{const c=EX.SEM.caso(EX.SEM.n());if(c)L.push(['#aprender/semana/caso','consultas',c.t,'Caso clínico de la semana'])}catch(e){}
 return L.map(([h,k,t,s])=>`<a class="co30" href="${h}">${icono(k)}<span><b>${esc(t)}</b><small>${esc(s)}</small></span>${svgI('flecha',20)}</a>`).join('')}

/* ---------- Inicio ---------- */
function repasos(){try{return EX.pendientes()}catch(e){return 0}}
vInicio=function(){const n=V16.nombre(),r=repasos();setTimeout(()=>{V16.wireClima();sync()},0);
 return`<div class="ini30 b-${opc.botones}"><div class="top30"><div class="sal30"><div><h1>${saludo()}${n?', '+esc(n):''}.</h1><p>${r?`Tienes ${r} ${r===1?'repaso':'repasos'} para hoy.`:'¿Qué vas a estudiar hoy?'}</p>${n?'':`<button class="per30" onclick="V16.editarNombre()">${svgI('user',18)}¿Cómo te llamas?</button>`}</div><button class="cli30" id="wx" aria-label="Clima. Toca para cambiar de ciudad."></button></div>
 <div class="tit30"><h2>Módulos</h2><button class="per30" data-v30="perso">${svgI('perso',20)}Personalizar</button></div>
 <div class="mods30">${MODS().map(m=>`<a class="m30" href="${m[3]}" data-mod="${m[0]}">${icono(m[0])}<b>${m[1]}</b><small>${m[2]}</small></a>`).join('')}</div>
 <div class="tit30"><h2>Continuar donde te quedaste</h2></div>${continuar()}</div>
 <div class="rdd-row rdd16 rdd30">${rddHTML()}</div>
 <div class="pie30"><p>Realizado por <b>Dr. Genaro Chicatti Enríquez</b><br>Colaborador: <b>Dr. Juvenal Rasgado Gurrion</b><br>GECHIEN: EKG · ${VERSION}</p><p>${AVISO}</p></div></div>`};

/* Clima: lo pide v16.js (Open-Meteo) y aquí se dibuja y se le pasa al paisaje */
const CIE={clear:'desp',partly:'parc',cloudy:'nub',fog:'nub',snow:'nub',rain:'llu',storm:'tor'},ICO={desp:['wsun','wmoon'],parc:['wpar','wparn'],nub:['wcloud','wcloud'],llu:['wrain','wrain'],tor:['wtor','wtor']};
const cieloDe=c=>c?CIE[V16.WMO(c.code)[1]]||'parc':'parc';
const noche=()=>{const h=new Date().getHours()+new Date().getMinutes()/60;return window.CIELO?CIELO.noche(h):h<6.8||h>18};
function alCielo(){const c=store.get('clima',null);if(!window.CIELO)return;/* sin datos recientes (6 horas) no se inventa lluvia */
 const v=c&&Date.now()-c.ts<216e5;CIELO.clima(v?cieloDe(c):'parc',c&&c.sal<c.pue?c.sal:0,c&&c.sal<c.pue?c.pue:0);CIELO.paisaje(opc.paisaje)}
function clima(el,c,estado,msg){alCielo();const k=cieloDe(c),im=`<img src="img/v30/${ICO[k][noche()?1:0]}.webp" alt="">`;
 el.innerHTML=im+(c?`<span><b>${c.t}°</b><small>${esc(V16.WMO(c.code)[0])}</small><small>${esc(c.lugar)}${msg==='offline'?' · sin conexión':''}</small></span>`
  :`<span><b class="ac">${estado==='cargando'?'Buscando…':'Ver el clima'}</b><small>${msg==='permiso'?'Elige tu ciudad':msg==='offline'?'Sin conexión':'Toca para elegir'}</small></span>`);temaAuto()}

/* ---------- Aprender en tres grupos ---------- */
const GRUPOS=[['Estudiar',['fundamentos','pasos','atlas','algoritmos','variantes','marcapasos']],['Practicar',['casos','practica','cuestionarios','errores','progreso']],['Consultar',['comparar','bolsillo','glosario','favoritos','biblio']]];
function grupos(){const puestos=new Set(GRUPOS.flatMap(g=>g[1])),D=V21.datos(),r=repasos();
 const av=id=>{const T=D.temas.filter(x=>id==='atlas'?x.t.grupo:id==='algoritmos'?x.t.cap==='alg':!!x.t.cap&&(x.t.cap===id||x.t.cap.startsWith(id+'/')));return T.length?Math.round(T.reduce((a,x)=>a+x.lec,0)/T.length):null};
 return GRUPOS.map(([t,ids],g)=>{const L=ids.map(id=>APRENDER.find(x=>x.id===id)).filter(Boolean);if(g===2)L.push(...APRENDER.filter(x=>!puestos.has(x.id)));
  return`<h2 class="gt30">${t}</h2><div class="gr30">${L.map(s=>{const p=g===0?av(s.id):null;return`<a class="ap30" data-ap="${s.id}" href="#aprender/${s.id}">${V31.icono(s.id)?`<span class="sq30 i31">${V31.icono(s.id)}</span>`:`<span class="sq30">${svgI(s.ic,23)}</span>`}<span class="tx30"><b>${s.t}</b><small>${s.d}</small>${p!=null?`<span class="pt30" role="img" aria-label="${p} por ciento leído"><i style="width:${p}%"></i></span>`:''}${s.id==='errores'&&r?`<em>${r} para hoy</em>`:''}</span>${svgI('flecha',18)}</a>`}).join('')}</div>`}).join('')}

/* ---------- Menú, panel y barra inferior ---------- */
const crea=(t,c,id)=>{const e=document.createElement(t);e.className=c;e.id=id;document.body.appendChild(e);return e};
const velo=crea('div','velo30 x30','velo30'),pL=crea('nav','pan30 x30 off','pL30'),pR=crea('aside','pan30 x30 off','pR30'),tabs=crea('nav','tabs30 x30','tabs30'),hoja=crea('div','hj30 x30','hj30');
pL.setAttribute('aria-label','Menú');pR.setAttribute('aria-label','Panel del día');tabs.setAttribute('aria-label','Secciones principales');hoja.setAttribute('role','dialog');
const lk=(ic,t,h)=>`<a class="lk30" href="${h}">${svgI(ic,21)}<span>${t}</span></a>`;
pL.innerHTML=`<p class="lh30">Menú</p>${lk('casa','Inicio','#inicio')}<p class="lh30">Módulos</p>${lk('book','Aprender','#aprender')}${lk('monitor','Monitor','#monitor')}${lk('cora','Atlas de ritmos','#aprender/atlas')}${lk('cases','Casos clínicos','#aprender/casos')}${lk('crono','Práctica','#aprender/practica')}${lk('avance','Mi avance','#avance')}
 <p class="lh30">General</p>${lk('star','Favoritos y notas','#aprender/favoritos')}${lk('abc','Glosario','#aprender/glosario')}${lk('note','Guía de bolsillo','#aprender/bolsillo')}${lk('monitor','Instructivo del monitor','#instructivo')}${lk('help','Ayuda y sugerencias','#ayuda')}<button class="lk30" data-v30="ajustes">${svgI('engr',21)}<span>Perfil y ajustes</span></button>`;
tabs.innerHTML=[['casa','Inicio','#inicio'],['book','Aprender','#aprender'],['monitor','Monitor','#monitor'],['avance','Mi avance','#avance']].map(t=>`<a href="${t[2]}">${svgI(t[0],24)}${t[1]}</a>`).join('');
const FR=(Arte&&Arte.FRASES)||['El conocimiento también salva vidas.'];let fi=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%FR.length;
function panelHTML(){const D=V21.datos(),d=rddData(),o=store.get('rdd',{}),T=RDEF[d.ok.n],r=repasos(),p=D.aprob/total(),C=2*Math.PI*31;
 pR.innerHTML=`<p class="lh30" style="margin-left:0">Panel</p><div class="rel30" id="rel30"></div><p class="mu30" id="fec30"></p>
 <div class="ph30"><h2>Tu avance</h2><a href="#avance">Ver todo</a></div><div class="bx30 fi30"><span class="ring30"><svg width="72" height="72"><circle cx="36" cy="36" r="31"/><circle class="v" cx="36" cy="36" r="31" stroke-dasharray="${p*C} ${C}" transform="rotate(-90 36 36)" ${p?'':'style="display:none"'}/></svg><b>${D.aprob}/${total()}</b></span><span><b>temas aprobados</b><small>${D.racha?`Racha de ${D.racha} ${D.racha===1?'día':'días'}`:'Empieza tu racha hoy'}</small></span></div>
 <div class="ph30"><h2>Ritmo del día</h2><button data-v30="ritmo">${o.day===d.k?'Ver respuesta':'Adivínalo'}</button></div><button class="bx30 rd30" data-v30="ritmo" aria-label="Ir al ritmo del día"><span class="lec"><span class="strip-wrap">${Trazo.tira(T.def,T.p,{dur:3,seed:d.seed})}</span></span></button>
 <div class="ph30"><h2>Para repasar hoy</h2></div><div class="bx30 fi30 sb30"><span><b>${r?`${r} ${r===1?'repaso':'repasos'}`:'Vas al día'}</b><small>${r?'de lo que fallaste antes':'No tienes repasos pendientes'}</small></span>${r?'<a class="bt30" href="#aprender/errores">Repasar</a>':''}</div>
 <div class="ph30"><h2>Frase del día</h2></div><button class="bx30 fr30" data-v30="frase" aria-label="Frase del día. Toca para ver otra.">${FR[fi]}</button>`;reloj()}
function reloj(){const e=$('#rel30');if(!e)return;const d=new Date(),f=d.toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'});e.innerHTML=`${d.getHours()%12||12}:${hh(d.getMinutes())}<small>${d.getHours()<12?'a. m.':'p. m.'}</small>`;$('#fec30').textContent=f.charAt(0).toUpperCase()+f.slice(1)}
const btn=(id,ic,l)=>{const b=document.createElement('button');b.className='ib';b.id=id;b.setAttribute('aria-label',l);b.title=l;b.innerHTML=svgI(ic,20);b.setAttribute('aria-expanded','false');return b};
const bL=btn('bL30','pizq','Mostrar u ocultar el menú'),bR=btn('bR30','pder','Mostrar u ocultar el panel del día');$('#logo').before(bL);$('.tools').appendChild(bR);
function panel(q,v,guarda){const p=q==='L'?pL:pR;if(v&&q==='R')panelHTML();p.classList.toggle('off',!v);R.classList.toggle('p'+q,v);(q==='L'?bL:bR).setAttribute('aria-expanded',v);if(guarda&&ancho()&&conPaneles(current))store.set('panel'+q,v);if(window.CIELO)CIELO.centra()}
bL.onclick=()=>{const v=pL.classList.contains('off');if(!ancho()&&v)panel('R',false);panel('L',v,true)};
bR.onclick=()=>{const v=pR.classList.contains('off');if(!ancho()&&v)panel('L',false);panel('R',v,true)};
velo.onclick=()=>{panel('L',false);panel('R',false);cierraHoja()};

/* ---------- Personalizar y ajustes ---------- */
const sg=(k,v,ops)=>`<div class="sg30" data-g="${k}">${ops.map(o=>`<button data-o="${o[0]}" aria-pressed="${o[0]===v}">${o[1]}</button>`).join('')}</div>`;
const cab=t=>`<div class="fi30 sb30"><h2>${t}</h2><button class="bt30" data-v30="cierra">Listo</button></div>`;
const tema=()=>store.get('temaAuto',false)?'auto':R.classList.contains('dark')?'dark':'light';
function perso(){abre('Personalizar',`${cab('Personalizar')}<h3>Paisaje</h3>${sg('paisaje',opc.paisaje,[['ambos','Mar y cerros'],['cerros','Solo cerros'],['mar','Solo playa']])}<h3>Botones</h3>${sg('botones',opc.botones,[['vidrio','Vidrio'],['solido','Sólidos'],['icono','Solo íconos']])}`)}
function ajustes(){const n=V16.nombre(),c=store.get('clima',null),b=(a,ic,t,s)=>`<button class="lk30" data-v30="${a}">${svgI(ic,21)}<span>${t}<small>${s}</small></span></button>`;
 abre('Perfil y ajustes',`${cab('Perfil y ajustes')}${b('nombre','user','Tu nombre',n?esc(n):'Sin nombre')}${b('ciudad','loc','Ubicación del clima',c?esc(c.lugar):'Sin elegir')}${b('letra','textsize','Tamaño de letra','Normal, grande o muy grande')}${b('ahorro','bolt','Modo ahorro',getAhorro()?'Activado: el paisaje se queda quieto':'Apagado')}${b('full','pantalla','Pantalla completa','Entrar o salir')}${b('perso','perso','Personalizar el inicio','Paisaje y botones')}
 <h3>Tema</h3>${sg('tema',tema(),[['light','Claro'],['dark','Oscuro'],['auto','Según la hora']])}`)}
if(!I.pantalla)I.pantalla='<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>';
function abre(l,h){hoja.setAttribute('aria-label',l);hoja.innerHTML=h;if(!ancho()){panel('L',false);panel('R',false)}hoja.classList.add('on');R.classList.add('hoja30')}
function cierraHoja(){hoja.classList.remove('on');R.classList.remove('hoja30')}
function temaAuto(){if(store.get('temaAuto',false)){const t=noche()?'dark':'light';if((t==='dark')!==R.classList.contains('dark'))setTheme(t)}}
$('#btnTheme').addEventListener('click',()=>store.set('temaAuto',false));
function elige(k,o){if(k==='tema'){store.set('temaAuto',o==='auto');o==='auto'?temaAuto():setTheme(o);return}
 opc[k]=o;store.set(k,o);if(k==='paisaje')window.CIELO&&CIELO.paisaje(o);else{const e=$('.ini30');if(e)e.className='ini30 b-'+o}}
const ACC={perso,ajustes,cierra:cierraHoja,nombre(){cierraHoja();V16.editarNombre()},ciudad(){cierraHoja();V16.ciudad()},letra(){cierraHoja();V21.letra()},full(){toggleFull()},
 ahorro(){setAhorro(!getAhorro());ajustes()},frase(){fi=(fi+1)%FR.length;$('.fr30').textContent=FR[fi]},
 ritmo(){const va=()=>{const e=$('#rdd');if(e)e.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'})};if(!ancho())panel('R',false);if(current==='inicio')va();else{location.hash='#inicio';setTimeout(va,350)}}};
document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-v30],[data-o],[data-mod],.pan30 a,.tabs30 a');if(!t)return;
 if(t.dataset.v30)return ACC[t.dataset.v30]();
 if(t.dataset.o&&t.parentNode.dataset.g){elige(t.parentNode.dataset.g,t.dataset.o);$$('button',t.parentNode).forEach(b=>b.setAttribute('aria-pressed',b===t));return}
 if(t.dataset.mod)return anima(e,t);
 if(!ancho()||!conPaneles((t.getAttribute('href')||'').slice(1))){panel('L',false);panel('R',false)}});
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(hoja.classList.contains('on'))cierraHoja();else if(!ancho()||!conPaneles(current)){panel('L',false);panel('R',false)}});

/* ---------- Botones: 34 cuadros en medio segundo y después se abre la sección ---------- */
const N=34,LADO=320,DUR=500,HOJ={};let ocupado=false;
const pide=k=>HOJ[k]||(HOJ[k]=Object.assign(new Image,{src:`img/v30/${k}.webp`}));
function anima(e,a){if(e.ctrlKey||e.metaKey||e.shiftKey)return;const k=a.dataset.mod,im=pide(k);if(ocupado){e.preventDefault();return}
 if(reduced||getAhorro()||!im.complete||!im.naturalWidth)return;e.preventDefault();ocupado=true;const f=$('img',a),c=document.createElement('canvas');c.width=c.height=LADO;const x=c.getContext('2d'),dib=i=>{x.clearRect(0,0,LADO,LADO);x.drawImage(im,i%6*LADO,(i/6|0)*LADO,LADO,LADO,0,0,LADO,LADO)};
 dib(0);f.replaceWith(c);a.classList.add('on');a.parentNode.classList.add('sale');if(navigator.vibrate)try{navigator.vibrate(8)}catch(_){}
 let t0,fin=false;const va=()=>{if(fin)return;fin=true;ocupado=false;c.replaceWith(f);a.classList.remove('on');a.parentNode&&a.parentNode.classList.remove('sale');if(current==='inicio')location.hash=a.getAttribute('href')};
 const p=n=>{t0??=n;const q=Math.min(1,(n-t0)/DUR);dib(Math.round(q*(N-1)));q<1&&!fin?requestAnimationFrame(p):va()};requestAnimationFrame(p);setTimeout(va,DUR+500)}

/* ---------- Encendido: el paisaje solo trabaja en el inicio, ya pasada la bienvenida ---------- */
const wel=$('#welcome');let act=false;
function sync(){const ini=current==='inicio'||!/^(aprender|avance|ayuda|instructivo|monitor)/.test(current)&&!!$('.ini30');R.classList.toggle('cie',ini);const v=ini&&(wel.hidden||wel.classList.contains('out'));
 if(v!==act){act=v;if(window.CIELO){if(v){alCielo();if(!getAhorro()&&!reduced)setTimeout(()=>MODS().forEach(m=>pide(m[0])),900)}CIELO.pon(v)}if(!ini)netLoop()}else if(!ini)netLoop()}
new MutationObserver(sync).observe(wel,{attributes:true,attributeFilter:['class','hidden']});
let previa='';
function ruta(h){const hub=conPaneles(h);cierraHoja();const tr=$('#tour');if(tr&&previa!==h){tr.remove();release('hoja',0)}previa=h;R.classList.toggle('hub30',hub);R.classList.toggle('contabs',hub||h==='avance'||h==='ayuda'||h==='instructivo');
 const w=ancho()&&hub;panel('L',w&&store.get('panelL',true));panel('R',w&&store.get('panelR',true));
 const mejor=[...pL.querySelectorAll('a')].filter(a=>{const x=a.getAttribute('href').slice(1);return h===x||h.startsWith(x+'/')}).sort((a,b)=>b.getAttribute('href').length-a.getAttribute('href').length)[0];
 $$('a',pL).forEach(a=>{const on=a===mejor;a.classList.toggle('on',on);on?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current')});
 $$('a',tabs).forEach(a=>{const x=a.getAttribute('href').slice(1);a.classList.toggle('on',h===x||h.startsWith(x+'/'))});anota(h);sync()}
const ah0=window.setAhorro;window.setAhorro=setAhorro=function(v){ah0(v);if(window.CIELO)CIELO.tapa(0)};
if(window.CIELO)CIELO.margen(()=>ancho()?[pL.classList.contains('off')?0:268,pR.classList.contains('off')?0:336]:[0,0]);
let antes=ancho();addEventListener('resize',()=>{const a=ancho();if(a!==antes){antes=a;const w=a&&conPaneles(current);panel('L',w&&store.get('panelL',true));panel('R',w&&store.get('panelR',true))}});
setInterval(()=>{reloj();temaAuto();if(act&&getAhorro())alCielo()},20000);
return{grupos,clima,ruta,sync,perso,ajustes}})();
window.V30=V30;

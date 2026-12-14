/* EKG · versión 1.6: inicio con clima y frase del día, tarjeta de Aprender solo con la onda, nombre del estudiante,
   corazón anatómico con el sistema de conducción en Aprender y recorrido guiado con todos los botones.
   Clima: Open-Meteo (pronóstico y búsqueda de ciudades) y BigDataCloud (nombre del lugar), servicios gratuitos sin llave.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const V16=(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
I.user='<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4.2 4-6.6 8-6.6s7.2 2.4 8 6.6"/>';
I.pin='<path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>';
I.loc='<path d="M3 11l18-8-8 18-2-8z"/>';
I.scan='<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2"/><path d="M5 12h4l1.500-3.500 3 7 1.500-3.500h4"/>';
I.search='<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>';

/* ---------- Nombre del estudiante (se guarda solo en este dispositivo) ---------- */
const nombre=()=>String(store.get('nombre','')||'').trim();
function editarNombre(){const n=nombre();
 sheet(`<h2>${n?'Tu nombre':'¿Cómo te llamas?'}</h2><p class="muted">Lo usamos para saludarte. Se guarda solo en este dispositivo; más adelante podrás vincularlo con tu cuenta de Google.</p>
 <input class="v16-in" id="v16Nom" maxlength="40" autocomplete="given-name" placeholder="Tu nombre" value="${esc(n)}">
 <div class="qbar" style="margin-top:16px"><button class="pill" id="sheetOk">Guardar</button>${n?'<button class="pill ghost" id="v16Borra">Quitar mi nombre</button>':''}</div>`,null);
 const inp=$('#v16Nom');setTimeout(()=>inp&&inp.focus(),350);
 const guardar=()=>{store.set('nombre',(inp.value||'').trim().slice(0,40));if(current==='inicio'||current==='')route()};
 $('#sheetOk').addEventListener('click',guardar);inp.onkeydown=e=>{if(e.key==='Enter')$('#sheetOk').click()};
 const b=$('#v16Borra');if(b)b.onclick=()=>{inp.value='';$('#sheetOk').click()}}

/* ---------- Clima al estilo de la app del Tiempo ---------- */
const WMO=c=>c===0?['Despejado','clear']:c===1?['Mayormente despejado','clear']:c===2?['Parcialmente nublado','partly']:c===3?['Nublado','cloudy']
 :c===45||c===48?['Niebla','fog']:c>=51&&c<=55?['Llovizna','rain']:c===56||c===57?['Llovizna helada','rain']:c===61?['Lluvia ligera','rain']
 :c===63?['Lluvia','rain']:c===65?['Lluvia intensa','rain']:c===66||c===67?['Lluvia helada','rain']:c>=71&&c<=75?['Nieve','snow']:c===77?['Granizo fino','snow']
 :c>=80&&c<=82?['Chubascos','rain']:c===85||c===86?['Chubascos de nieve','snow']:c>=95?['Tormenta eléctrica','storm']:['Sin dato','cloudy'];
const CK='clima',MEDIA_HORA=30*60*1000;
let cBusy=false,cTimer=null,cMsg='';
const cGet=()=>store.get(CK,null);
async function fetchClima(lat,lon,lugar,manual){
 const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,apparent_temperature,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`;
 const r=await fetch(u);if(!r.ok)throw new Error('clima');const j=await r.json();
 if(!lugar){try{const g=await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=es`).then(x=>x.json());lugar=g.city||g.locality||g.principalSubdivision||''}catch(e){lugar=''}}
 const o={lat,lon,lugar:lugar||'Tu ubicación',manual:!!manual,t:Math.round(j.current.temperature_2m),st:Math.round(j.current.apparent_temperature),code:j.current.weather_code,dia:j.current.is_day===1,
  max:Math.round(j.daily.temperature_2m_max[0]),min:Math.round(j.daily.temperature_2m_min[0]),ts:Date.now()};
 store.set(CK,o);return o}
function ubicar(){return new Promise((ok,no)=>{if(!navigator.geolocation)return no(new Error('sin'));navigator.geolocation.getCurrentPosition(p=>ok(p.coords),no,{maximumAge:15*60*1000,timeout:12000,enableHighAccuracy:false})})}
async function actualizar(forzarUbic){if(cBusy)return;cBusy=true;const c=cGet();pintar('cargando');
 try{if(c&&c.manual&&!forzarUbic)await fetchClima(c.lat,c.lon,c.lugar,true);
  else{const p=await ubicar();await fetchClima(+p.latitude.toFixed(3),+p.longitude.toFixed(3),'',false)}cMsg=''}
 catch(e){cMsg=e&&e.code===1?'permiso':navigator.onLine===false?'offline':'error'}
 cBusy=false;pintar()}
const horaTxt=ts=>{const d=new Date(ts);return hh(d.getHours())+':'+hh(d.getMinutes())};
function capas(sky,dia){let h='';
 if(sky==='clear'||sky==='partly')h+=dia?'<i class="wx-sol"></i>':'<i class="wx-luna"></i>';
 if(!dia&&(sky==='clear'||sky==='partly'))h+='<i class="wx-estrellas"></i><i class="wx-estrellas e2"></i>';
 if(sky==='partly'||sky==='cloudy'||sky==='rain'||sky==='storm'||sky==='snow')h+='<i class="wx-nube n1"></i><i class="wx-nube n2"></i>'+(sky==='partly'?'':'<i class="wx-nube n3"></i>');
 if(sky==='fog')h+='<i class="wx-niebla"></i><i class="wx-niebla f2"></i>';
 if(sky==='rain'||sky==='storm')h+='<i class="wx-lluvia"></i><i class="wx-lluvia l2"></i>';
 if(sky==='snow')h+='<i class="wx-nieve"></i><i class="wx-nieve s2"></i>';
 if(sky==='storm')h+='<i class="wx-rayo"></i>';
 return`<div class="wx-capas" aria-hidden="true">${h}</div>`}
function climaHTML(){return`<section class="wx sky-clear dia rise" style="--i:2" id="wx" role="button" tabindex="0" aria-label="Clima. Toca para cambiar de ciudad."></section>`}
function pintar(estado){const el=$('#wx');if(!el)return;const c=cGet();
 if(!c){const t=estado==='cargando'?'<p class="wx-c">Buscando tu ubicación…</p>':cMsg==='permiso'?'<p class="wx-c">No diste permiso de ubicación.</p><span class="wx-acc">Elegir mi ciudad</span>':cMsg==='offline'?'<p class="wx-c">Sin conexión a internet.</p><span class="wx-acc">Elegir mi ciudad</span>':'<p class="wx-c">Toca para ver el clima de tu ciudad.</p><span class="wx-acc">Elegir ciudad</span>';
  el.className='wx sky-clear dia';el.innerHTML=capas('clear',true)+`<div class="wx-tx"><p class="wx-lug">${svgI('loc',14)}Clima</p><p class="wx-t wx-t0">--°</p>${t}</div>`;return}
 const[desc,sky]=WMO(c.code),dia=c.dia;el.className=`wx sky-${sky} ${dia?'dia':'noche'}${estado==='cargando'?' busy':''}`;
 el.innerHTML=capas(sky,dia)+`<div class="wx-tx"><p class="wx-lug">${c.manual?'':svgI('loc',14)}<span>${esc(c.lugar)}</span></p>
 <p class="wx-t">${c.t}°</p><p class="wx-c">${desc}</p><p class="wx-mm">Máx. ${c.max}°&nbsp;&nbsp;Mín. ${c.min}°</p>
 <p class="wx-pie">${cMsg==='offline'?'Sin conexión · ':''}Actualizado ${horaTxt(c.ts)} · Sensación ${c.st}°</p></div>`}
function wireClima(){const el=$('#wx');if(!el)return;pintar();el.onclick=ciudad;el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ciudad()}};
 const c=cGet();if(!c){if(!store.get('clima_preg',false)){store.set('clima_preg',true);actualizar(true)}}else if(Date.now()-c.ts>MEDIA_HORA)actualizar(false);
 clearInterval(cTimer);cTimer=setInterval(()=>{if(!$('#wx')){clearInterval(cTimer);return}if(document.visibilityState==='visible')actualizar(false)},MEDIA_HORA)}
document.addEventListener('visibilitychange',()=>{const c=cGet();if(document.visibilityState==='visible'&&$('#wx')&&c&&Date.now()-c.ts>MEDIA_HORA)actualizar(false)});
function ciudad(){const c=cGet();
 sheet(`<h2>Clima</h2><p class="muted">${c?`Ahora: <b>${esc(c.lugar)}</b>${c.manual?' (elegida por ti)':' (tu ubicación)'}`:'Elige de dónde quieres ver el clima.'}</p>
 <button class="pill" id="wxUbi">${svgI('loc',16)}Usar mi ubicación</button>
 <div class="v16-buscar">${svgI('search',18)}<input class="v16-in" id="wxQ" placeholder="Buscar ciudad" autocomplete="off" enterkeyhint="search"></div>
 <div class="wx-res" id="wxRes"></div><div class="qbar" style="margin-top:14px"><button class="pill ghost" id="sheetOk">Cerrar</button></div>`,null);
 $('#wxUbi').onclick=()=>{const c0=cGet();if(c0){c0.manual=false;store.set(CK,c0)}$('#sheetOk').click();actualizar(true)};
 const q=$('#wxQ'),res=$('#wxRes');let tm;
 q.oninput=()=>{clearTimeout(tm);const v=q.value.trim();if(v.length<2){res.innerHTML='';return}tm=setTimeout(async()=>{res.innerHTML='<p class="muted small">Buscando…</p>';
  try{const j=await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(v)}&count=8&language=es&format=json`).then(r=>r.json());const L=j.results||[];
   res.innerHTML=L.length?L.map((x,i)=>`<button class="wx-op" data-i="${i}"><b>${esc(x.name)}</b><span>${esc([x.admin1,x.country].filter(Boolean).join(', '))}</span></button>`).join(''):'<p class="muted small">Sin resultados.</p>';
   $$('.wx-op',res).forEach(b=>b.onclick=async()=>{const x=L[+b.dataset.i];$('#sheetOk').click();pintar('cargando');cBusy=true;
    try{await fetchClima(+x.latitude.toFixed(3),+x.longitude.toFixed(3),x.name,true);cMsg=''}catch(e){cMsg='error';toast('No se pudo obtener el clima')}cBusy=false;pintar()})}
  catch(e){res.innerHTML='<p class="muted small">Sin conexión. Intenta de nuevo.</p>'}},350)};
 setTimeout(()=>q.focus(),400)}

/* ---------- Frase del día ---------- */
const FR=()=>(typeof Arte!=='undefined'&&Arte.FRASES)||['El conocimiento también salva vidas.'];
const diaN=()=>{const d=new Date();return Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(2026,0,1))/864e5)};
let fi=null;
function fraseHTML(){const F=FR();if(fi==null)fi=((diaN()%F.length)+F.length)%F.length;
 return`<section class="fr16 rise" style="--i:3" id="fr16" role="button" tabindex="0" aria-label="Frase del día. Toca para ver otra.">
 <p class="fr16-eb"><svg viewBox="0 0 24 22" width="16" height="15" aria-hidden="true"><path d="M12 20.5S1.8 14.4 1.5 7.6C1.3 3.8 4 1.4 7.2 1.4c2.2 0 3.6 1.2 4.8 2.9 1.2-1.7 2.6-2.9 4.8-2.9 3.2 0 5.9 2.4 5.7 6.2C22.2 14.4 12 20.5 12 20.5z"/></svg>Frase del día</p>
 <blockquote id="fr16T" aria-live="polite">${F[fi]}</blockquote>
 <svg class="fr16-ecg" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true"><path id="fr16P" pathLength="1" d="M0 26H70L78 21L86 26H96L102 31L110 4L118 36L124 26H150Q162 16 174 26H300"/></svg>
 <p class="fr16-pie"><span>Toca para otra frase</span><span class="fr16-n">${fi+1} de ${F.length}</span></p></section>`}
function wireFrase(){const b=$('#fr16');if(!b)return;const F=FR(),t=$('#fr16T'),p=$('#fr16P'),n=$('.fr16-n',b);
 const next=()=>{fi=(fi+1)%F.length;t.classList.add('out');p.classList.remove('draw');void p.getBoundingClientRect();
  setTimeout(()=>{t.textContent=F[fi];n.textContent=(fi+1)+' de '+F.length;t.classList.remove('out');p.classList.add('draw')},230);if(navigator.vibrate)try{navigator.vibrate(8)}catch(e){}};
 b.onclick=next;b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next()}};requestAnimationFrame(()=>p.classList.add('draw'))}

/* ---------- Tarjeta de Aprender: solo la onda ---------- */
const ondaArt=`<svg class="card-art onda16" viewBox="0 0 220 110" aria-hidden="true"><defs><linearGradient id="o16g" x1="0" x2="1"><stop offset="0" stop-color="#0071e3" stop-opacity="0"/><stop offset=".25" stop-color="#0071e3"/><stop offset="1" stop-color="#5e5ce6"/></linearGradient></defs>
 <path class="o16-base" d="M6 70H52L60 62L68 70H78L85 78L95 14L105 98L112 70H134Q148 54 162 70H214"/>
 <path class="o16-l" pathLength="1" d="M6 70H52L60 62L68 70H78L85 78L95 14L105 98L112 70H134Q148 54 162 70H214" stroke="url(#o16g)"/>
 <circle class="o16-d" r="4.5"><animateMotion dur="2.4s" repeatCount="indefinite" path="M6 70H52L60 62L68 70H78L85 78L95 14L105 98L112 70H134Q148 54 162 70H214"/></circle></svg>`;

const escArt=`<svg class="card-art" viewBox="0 0 220 120" aria-hidden="true"><g transform="rotate(-4 110 60)"><rect x="34" y="20" width="152" height="80" rx="7" class="fp" stroke="color-mix(in srgb,var(--c) 40%,transparent)" stroke-width="1.6"/><path d="M34 40H186M34 60H186M34 80H186M64 20V100M94 20V100M124 20V100M154 20V100" stroke="color-mix(in srgb,var(--c) 18%,transparent)" stroke-width="1"/><path class="k a-draw" d="M42 66H62L67 61L72 66H77L82 40L88 80L92 66H104Q111 56 118 66H126L131 61L136 66H141L146 40L152 80L156 66H178"/></g><path class="k" d="M22 34V20A10 10 0 0 1 32 10H46M174 10H188A10 10 0 0 1 198 20V34M198 86V100A10 10 0 0 1 188 110H174M46 110H32A10 10 0 0 1 22 100V86" style="stroke-width:4"/><g class="ea-luz"><path d="M28 28H192" stroke="var(--c)" stroke-width="3" stroke-linecap="round"/><path d="M28 28H192V16H28Z" fill="var(--c)" opacity=".13"/></g></svg>`;

/* ---------- Inicio (versión 2.2): panel con reloj, fecha, clima y frase; botones al estilo GECHIEN ---------- */
const CHEV='<svg class="m22-ch" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>';
const m22=(href,c,ic,t,d,st,i,cls='')=>`<a class="m22 rise ${cls}" style="--c:${c};--i:${i}" href="${href}"><span class="m22-ic">${svgI(ic,32)}</span><span class="m22-tx"><b>${t}</b><small>${d}</small>${st?`<span class="m22-st">${st}</span>`:''}</span>${CHEV}</a>`;
let t22=0;
function reloj22(){const e=$('#h22R');if(!e){clearInterval(t22);t22=0;return}const d=new Date();e.innerHTML=`${d.getHours()%12||12}<span>:</span>${hh(d.getMinutes())}<small>${d.getHours()<12?'a. m.':'p. m.'}</small>`}
function inicio(){
 const f=new Date().toLocaleDateString('es-MX',{weekday:'long',day:'numeric',month:'long'}),n=nombre();
 const av=typeof V21!=='undefined'?((V21.miniAvance().match(/<small>([\s\S]*?)<\/small>/)||[])[1]||''):'';
 setTimeout(()=>{reloj22();clearInterval(t22);t22=setInterval(reloj22,10000)},0);
 return`<p class="h22-hola rise" style="--i:0"><span>${saludo()}${n?`, <span class="nom16">${esc(n)}</span>`:''}, <em>te damos la bienvenida</em></span>${n?'':`<button class="nom-ask" onclick="V16.editarNombre()">${svgI('user',16)}¿Cómo te llamas?</button>`}</p>
 <div class="h22 rise" style="--i:1"><div class="h22-izq"><div class="h22-reloj" id="h22R"></div><p class="h22-fecha">${f.charAt(0).toUpperCase()+f.slice(1)}</p>${climaHTML()}</div>${fraseHTML()}</div>
 <div class="m22s">
  ${m22('#aprender','#007aff','book','Aprender a leer el electrocardiograma','Fundamentos, lectura en 7 pasos, atlas de 36 ritmos, casos clínicos y práctica.','Lectura en 7 pasos · 36 ritmos',2)}
  ${m22('#monitor','#00a1b3','monitor','Monitor','36 ritmos, desfibrilador, marcapasos, bomba de infusión, vía aérea, 30 escenarios y casos al azar con 20 minutos.','30 escenarios',3)}
  ${typeof Escaner!=='undefined'?m22('#escanear','#5e5ce6','scan','Escanear para practicar','Fotografía un electrocardiograma en papel, contesta lo que ves y recibe una lectura razonada con sus criterios.','',4):''}
  ${typeof V21!=='undefined'?m22('#avance','#af52de','avance','Mi avance','Lecturas, cuestionarios, ritmos, escenarios, tu constancia y lo que más te cuesta.',av,5,'wide'):''}
 </div>
 <div class="rdd-row rdd16">${rddHTML()}</div>
 <div class="links rise" style="--i:7"><a class="pill ghost" href="#ayuda">${svgI('help',18)}Cómo usar la app y sugerencias</a><a class="pill ghost" href="#instructivo">${svgI('book',18)}Instructivo del monitor</a><button class="pill ghost" onclick="V16.editarNombre()">${svgI('user',18)}${n?esc(n):'Mi nombre'}</button><button class="pill ghost" id="ahBtn" onclick="setAhorro(!getAhorro())">${ahTxt()}</button>${typeof V21!=='undefined'?`<button class="pill ghost" onclick="V21.letra()">${svgI('textsize',18)}Tamaño de letra</button>`:''}</div>
 <p class="credits rise" style="--i:8">Realizado por <b>Dr. Genaro Chicatti Enríquez</b><br>Colaborador: <b>Dr. Juvenal Rasgado Gurrion</b><br>GECHIEN: EKG · ${VERSION}</p>
 <p class="aviso rise" style="--i:9">${AVISO}</p>`}
vInicio=function(){setTimeout(()=>{wireClima();wireFrase()},0);return inicio()};

/* ---------- Corazón anatómico con el sistema de conducción ---------- */
const CORAZON=`<svg class="anat-svg" viewBox="0 0 400 420" role="img" aria-label="Corazón en vista anterior con el sistema de conducción">
<defs>
 <radialGradient id="hRV" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#e0656a"/><stop offset=".45" stop-color="#b52f37"/><stop offset="1" stop-color="#6a0f18"/></radialGradient>
 <radialGradient id="hLV" cx=".3" cy=".35" r=".85"><stop offset="0" stop-color="#b9373e"/><stop offset=".55" stop-color="#861720"/><stop offset="1" stop-color="#43070e"/></radialGradient>
 <radialGradient id="hRA" cx=".35" cy=".35" r=".8"><stop offset="0" stop-color="#d9585e"/><stop offset=".6" stop-color="#9e2430"/><stop offset="1" stop-color="#5a0d16"/></radialGradient>
 <radialGradient id="hAur" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#e46a6f"/><stop offset="1" stop-color="#8c1c26"/></radialGradient>
 <linearGradient id="hAo" x1="0" x2="1"><stop offset="0" stop-color="#7e1d27"/><stop offset=".35" stop-color="#d8676c"/><stop offset=".6" stop-color="#c1454d"/><stop offset="1" stop-color="#6c1420"/></linearGradient>
 <linearGradient id="hPa" x1="0" x2="1"><stop offset="0" stop-color="#2c3d82"/><stop offset=".4" stop-color="#7d8fd6"/><stop offset=".65" stop-color="#5468b6"/><stop offset="1" stop-color="#25336e"/></linearGradient>
 <linearGradient id="hVc" x1="0" x2="1"><stop offset="0" stop-color="#22306a"/><stop offset=".4" stop-color="#6a7cc4"/><stop offset="1" stop-color="#1f2b5f"/></linearGradient>
 <filter id="hTex" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="7"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .55 -.18"/><feComposite in2="SourceGraphic" operator="in"/></filter>
 <filter id="hBlur"><feGaussianBlur stdDeviation="6"/></filter><filter id="hBlur2"><feGaussianBlur stdDeviation="2.2"/></filter>
 <filter id="hGlow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
 <clipPath id="hBody"><path d="M128 150C102 156 88 182 90 210C92 240 102 262 116 280C150 318 222 352 290 368C308 372 322 362 326 346C338 300 342 252 330 214C322 190 306 174 288 168C250 156 196 150 160 146C148 145 136 147 128 150Z"/></clipPath>
</defs>
<ellipse cx="215" cy="392" rx="120" ry="14" fill="#000" opacity=".35" filter="url(#hBlur)"/>
<g class="an-vasos">
 <g fill="none" stroke-linecap="round">
  <path d="M196 54V6M228 44V4M258 50L270 6" stroke="#5e1019" stroke-width="20"/><path d="M196 54V6M228 44V4M258 50L270 6" stroke="url(#hAo)" stroke-width="15"/>
  <path d="M190 52V8M222 42V6M252 50L262 8" stroke="#f3a3a6" stroke-width="3" opacity=".45" filter="url(#hBlur2)"/>
  <path d="M178 178C172 124 166 84 186 58C206 32 258 28 282 50C298 64 302 88 300 124" stroke="#5e1019" stroke-width="46"/>
  <path d="M178 178C172 124 166 84 186 58C206 32 258 28 282 50C298 64 302 88 300 124" stroke="url(#hAo)" stroke-width="40"/>
  <path d="M166 160C162 118 160 86 178 62C196 40 240 32 268 44" stroke="#f6b3b5" stroke-width="7" opacity=".5" filter="url(#hBlur2)"/>
  <path d="M248 106C226 98 198 100 168 110" stroke="#1d275a" stroke-width="26"/><path d="M248 106C226 98 198 100 168 110" stroke="url(#hVc)" stroke-width="21"/>
  <path d="M134 22V158" stroke="#18224f" stroke-width="36" stroke-linecap="butt"/><path d="M134 22V158" stroke="url(#hVc)" stroke-width="31" stroke-linecap="butt"/>
  <path d="M127 26V150" stroke="#aebcf0" stroke-width="5" opacity=".4" filter="url(#hBlur2)" stroke-linecap="butt"/>
  <ellipse cx="134" cy="22" rx="15.5" ry="5" fill="#141c45" stroke="none"/>
 </g>
 <g fill="none" stroke-linecap="round">
  <path d="M216 184C212 150 218 122 238 106C254 94 276 92 296 100C314 106 330 114 346 126" stroke="#1b2658" stroke-width="44"/>
  <path d="M216 184C212 150 218 122 238 106C254 94 276 92 296 100C314 106 330 114 346 126" stroke="url(#hPa)" stroke-width="38"/>
  <path d="M206 170C204 142 212 120 230 106C246 96 264 94 282 96" stroke="#c9d3ff" stroke-width="6" opacity=".45" filter="url(#hBlur2)"/>
  <ellipse cx="352" cy="130" rx="8" ry="19" transform="rotate(-50 352 130)" fill="#151d48"/>
 </g>
</g>
<g class="an-cor">
 <path d="M128 150C102 156 88 182 90 210C92 240 102 262 116 280C150 318 222 352 290 368C308 372 322 362 326 346C338 300 342 252 330 214C322 190 306 174 288 168C250 156 196 150 160 146C148 145 136 147 128 150Z" fill="url(#hLV)"/>
 <g clip-path="url(#hBody)">
  <path class="an-vd" d="M150 158C180 154 230 160 262 172C264 220 270 270 282 318C287 338 291 352 292 366C240 352 170 322 122 286C136 262 146 232 150 206C152 188 152 172 150 158Z" fill="url(#hRV)"/>
  <path class="an-ad" d="M128 150C102 156 88 182 90 210C92 240 102 262 120 284C138 262 148 234 152 206C154 186 152 168 146 156C140 151 134 150 128 150Z" fill="url(#hRA)"/>
  <g fill="none" stroke="#fff" stroke-opacity=".07" stroke-width="1.2">
   <path d="M160 180C190 200 222 240 248 300M170 176C200 196 236 236 262 296M182 172C214 192 248 234 272 290M150 200C176 230 208 270 236 316M146 226C168 254 196 290 220 326"/>
   <path d="M276 190C300 220 316 260 320 300M286 186C306 214 324 252 328 290M272 210C292 246 304 286 304 330"/>
  </g>
  <rect width="400" height="420" filter="url(#hTex)" opacity=".5"/>
  <ellipse cx="205" cy="215" rx="42" ry="26" fill="#ffd2d4" opacity=".28" filter="url(#hBlur)"/>
  <ellipse cx="112" cy="196" rx="12" ry="22" fill="#ffd2d4" opacity=".22" filter="url(#hBlur)"/>
  <path d="M300 200C318 240 324 290 312 344" stroke="#000" stroke-opacity=".28" stroke-width="18" fill="none" filter="url(#hBlur)"/>
 </g>
 <g class="an-surcos" fill="none" stroke-linecap="round">
  <path d="M168 168C156 196 150 230 140 258C132 278 122 290 112 294" stroke="#e6c46b" stroke-width="13" opacity=".85"/>
  <path d="M262 174C264 220 270 270 282 318C288 340 292 356 294 368" stroke="#e6c46b" stroke-width="14" opacity=".85"/>
  <path d="M266 232C284 242 300 254 312 272" stroke="#e6c46b" stroke-width="8" opacity=".7"/>
  <path d="M168 168C156 196 150 230 140 258C132 278 122 290 112 294M140 260C162 282 192 302 222 316" stroke="#b81f26" stroke-width="5"/>
  <path d="M168 168C156 196 150 230 140 258" stroke="#ff9b9b" stroke-width="1.6" opacity=".7"/>
  <path d="M264 174C266 220 272 270 284 318C290 340 293 356 295 368M268 232C286 242 302 254 314 272M266 200C250 210 234 222 222 238" stroke="#b81f26" stroke-width="5"/>
  <path d="M265 176C267 220 273 268 285 314" stroke="#ff9b9b" stroke-width="1.6" opacity=".7"/>
  <path d="M255 182C257 226 261 274 274 320C278 336 282 350 285 362" stroke="#34529e" stroke-width="4.2"/>
 </g>
 <path d="M142 150C150 138 170 140 178 152C184 164 176 176 166 180C156 184 146 178 142 170C138 162 138 156 142 150Z" fill="url(#hAur)"/>
 <path d="M150 158C158 152 168 154 172 162" stroke="#fff" stroke-opacity=".2" stroke-width="3" fill="none" filter="url(#hBlur2)"/>
 <path d="M266 168C272 152 294 150 306 160C314 168 310 180 300 184C290 188 278 186 270 180C264 176 263 172 266 168Z" fill="url(#hAur)"/>
 <path d="M300 168C298 178 292 182 284 182" stroke="#000" stroke-opacity=".25" stroke-width="2" fill="none"/>
 <path d="M200 186C198 172 202 164 216 162C226 162 232 172 232 184" fill="url(#hPa)"/>
 <path d="M104 272L128 286L124 314L98 302Z" fill="url(#hVc)"/>
</g>
<g class="cs" fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#hGlow)">
 <path class="cs-at" pathLength="1" d="M140 160C150 190 168 214 196 232"/>
 <path class="cs-at" pathLength="1" d="M140 160C176 158 230 160 282 172"/>
 <path class="cs-at" pathLength="1" d="M140 160C128 190 128 220 160 228C176 232 188 232 196 232"/>
 <path class="cs-hv" pathLength="1" d="M196 232L216 254"/>
 <path class="cs-rr" pathLength="1" d="M216 254C204 280 190 302 178 322"/>
 <path class="cs-rr" pathLength="1" d="M216 254C238 272 262 298 280 332"/>
 <path class="cs-rr" pathLength="1" d="M218 258C250 268 290 282 314 304"/>
 <path class="cs-pk" pathLength="1" d="M178 322L160 316M178 322L170 340M178 322L192 336M280 332L270 350M280 332L292 352M280 332L300 330M314 304L318 326M314 304L326 300M314 304L302 318"/>
 <circle class="cs-sa" cx="140" cy="160" r="6"/><circle class="cs-av" cx="196" cy="232" r="5"/>
</g>
<g class="an-lab" font-size="11" font-weight="600">
 <g><path d="M140 160L70 128"/><circle cx="140" cy="160" r="2"/><text x="8" y="124">Nodo sinusal</text></g>
 <g><path d="M196 232L112 238"/><circle cx="196" cy="232" r="2"/><text x="8" y="232">Nodo</text><text x="8" y="245">auriculoventricular</text></g>
 <g><path d="M208 246L340 202"/><text x="394" y="200" text-anchor="end">Haz de His</text></g>
 <g><path d="M188 302L80 334"/><text x="8" y="338">Rama derecha</text></g>
 <g><path d="M262 300L330 252"/><text x="394" y="248" text-anchor="end">Rama izquierda</text></g>
 <g><path d="M300 330L340 346"/><text x="394" y="350" text-anchor="end">Purkinje</text></g>
 <g class="an-lab2"><text x="176" y="16" text-anchor="end">Aorta</text><text x="394" y="66" text-anchor="end">Tronco</text><text x="394" y="79" text-anchor="end">pulmonar</text><text x="108" y="40" text-anchor="end">Vena cava</text><text x="108" y="53" text-anchor="end">superior</text></g>
</g>
</svg>`;
function anatHTML(){return`<figure class="anat rise" style="--i:2" id="anat" tabindex="0" role="button" aria-pressed="false" aria-label="Corazón con el sistema de conducción. Toca para ver los nombres.">${CORAZON}<figcaption>Toca para ver los nombres</figcaption></figure>`}
function wireAnat(){const f=$('#anat');if(!f)return;const t=()=>{const on=f.classList.toggle('lab');f.setAttribute('aria-pressed',on);$('figcaption',f).textContent=on?'Toca para ocultar los nombres':'Toca para ver los nombres'};
 f.onclick=t;f.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();t()}}}

/* ---------- Aprender: encabezado con el corazón y recorrido completo ---------- */
const TOUR_TX={
 fundamentos:'Empieza aquí si vas de cero: el papel, las 12 derivaciones y sus caras, dónde van los electrodos, cada onda del latido y los electrolitos.',
 pasos:'El método para leer cualquier electrocardiograma en orden, con calculadoras de frecuencia, eje y QT.',
 atlas:'Una ficha por cada uno de los 36 ritmos, con su trazo, criterios y conducta. Desde cada ficha lo abres en el monitor.',
 casos:'Casos de lectura con 12 derivaciones y casos de guardia donde decides por etapas.',
 practica:'Práctica rápida, modo examen, contrarreloj, guardia nocturna, tarjetas de repaso y examen tipo ENARM (Examen Nacional de Aspirantes a Residencias Médicas).',
 progreso:'Tus aciertos por grupo, tu racha y tus escenarios. Aquí también descargas el respaldo de tu avance.',
 comparar:'Dos ritmos que se confunden, uno sobre el otro, con sus diferencias lado a lado.',
 errores:'Lo que fallas regresa en días espaciados, justo antes de que se te olvide.',
 favoritos:'Marca con estrella cualquier tema y escribe tus propias notas. Aquí los encuentras todos.',
 algoritmos:'Paro, bradicardia y taquicardias paso a paso, con cronómetro y enlazados al monitor.',
 bolsillo:'Valores y criterios para consultar rápido en la guardia, aun sin internet.',
 variantes:'Lo que parece anormal y no lo es: corazón de atleta, repolarización precoz y el electrocardiograma del niño.',
 marcapasos:'Cómo se ve un marcapasos que funciona bien y cómo reconocer sus fallas.',
 biblio:'Las fuentes médicas de la aplicación y los créditos.'};
function tourSteps(){const s=[{t:'Aprender a leer',d:'Aquí está toda la teoría y la práctica. Te enseño dónde está cada cosa.'},
 {sel:'#anat',t:'El corazón',d:'Mira cómo viaja el impulso eléctrico por el sistema de conducción. Tócalo para ver el nombre de cada parte.'}];
 s.push({sel:'#bqCampo',t:'Buscador',d:'Encuentra cualquier ritmo, tema, caso o dosis. También entiende siglas.'},{sel:'#sem16',t:'Esta semana',d:'Un caso clínico y un reto nuevos cada lunes.'});
 APRENDER.forEach((a,i)=>s.push({sel:`.subs .card:nth-child(${i+1})`,t:a.t,d:TOUR_TX[a.id]||a.d}));
 s.push({sel:'#tourBtn',t:'Cuando quieras',d:'Repite este recorrido desde aquí.'});return s}
store.set('tour_aprender',true);
vAprender=function(){setTimeout(()=>{wireAnat();cardFx();setTimeout(()=>tour('aprender16',tourSteps()),500)},0);
 return`<a class="back rise" href="#inicio">${svgI('back',18)}Inicio</a>
 <div class="pg-head h1 apr16"><div class="pg-txt"><h1 class="rise" style="--i:1">Aprender a leer</h1>
 <p class="lead rise" style="--i:2">De lo básico a lo práctico. Si empiezas de cero, sigue el orden de las tarjetas.</p>${EX.campoHTML()}</div>${anatHTML()}</div>
 ${EX.semanaHTML()}
 <div class="subs">${APRENDER.map((s,i)=>card('#aprender/'+s.id,s.c,s.ic,s.t,s.d,i+3,'sub')).join('')}</div>
 <div class="links rise" style="--i:11"><button class="pill ghost" id="tourBtn" onclick="tour('aprender16',V16.tourSteps(),true)">${svgI('help',18)}Ver el recorrido</button></div>`};

return{editarNombre,nombre,tourSteps,actualizar,CORAZON}})();
window.V16=V16;

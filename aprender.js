/* Aprender a leer: atlas de los 36 ritmos, casos de guardia, práctica, progreso y bibliografía.
   Fichas del atlas y casos de guardia: módulo Electrocardiograma de GCHE2. Fundamentos, 7 pasos y casos de lectura: leccion.js. */
'use strict';

/* ---------- Estadísticas guardadas en el dispositivo ---------- */
const Stats=(()=>{
 const K='ekg_stats',hoy=()=>new Date().toISOString().slice(0,10);
 const get=()=>{try{return JSON.parse(localStorage.getItem(K))||{}}catch(e){return{}}};
 const put=o=>{try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}};
 function day(o){o.days=o.days||[];const d=hoy();if(!o.days.includes(d))o.days.push(d);if(o.days.length>400)o.days=o.days.slice(-400)}
 return{get,put,
  ritmo(n,ok){const o=get();o.r=o.r||{};const r=o.r[n]=o.r[n]||{n:0,ok:0};r.n++;if(ok)r.ok++;day(o);put(o)},
  guardia(i,pts){const o=get();o.g=o.g||{};o.g[i]=Math.max(o.g[i]||0,pts);day(o);put(o)},
  esc(id,pct){const o=get();o.e=o.e||{};o.e[id]=Math.max(o.e[id]||0,pct);day(o);put(o)},
  modo(m,pts,tot){const o=get();o.m=o.m||{};const x=o.m[m]=o.m[m]||{best:0,veces:0};x.veces++;x.best=Math.max(x.best,Math.round(pts/Math.max(1,tot)*100));day(o);put(o)},
  visita(){const o=get();day(o);put(o)},
  racha(){const o=get(),s=new Set(o.days||[]);let n=0;const d=new Date();for(;;){const k=d.toISOString().slice(0,10);if(s.has(k)){n++;d.setDate(d.getDate()-1)}else break}return n}
 };
})();

const APR=(()=>{
const E=window.ECGM,F=(window.ECGF||{}).F||{},GPC=(window.ECGF||{}).GPC||{};
const DEFN=id=>E.DEFS.find(d=>d.id===id);
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const back=(h,t)=>`<a class="back rise" href="${h}">${svgI('back',18)}${t}</a>`;
const head=(h,t,sub,i=1)=>`<h1 class="rise" style="--i:${i}">${t}</h1>${sub?`<p class="lead rise" style="--i:${i+1}">${sub}</p>`:''}`;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a};

/* ---------- Atlas: base de GCHE2 y fichas propias para los ritmos que no tenía ---------- */
const BASE={'Ritmo sinusal normal':'normal','Bradicardia sinusal':'bradi_sinusal','Taquicardia sinusal':'taqui_sinusal','Arritmia sinusal':'arritmia_sinusal','Pausa sinusal':'pausa','Paro sinusal':'pausa',
 'Fibrilación auricular':'fa','Flutter auricular':'flutter','Taquicardia supraventricular sin especificar':'tsv','Taquicardia por reentrada intranodal':'tsv','Taquicardia por reentrada auriculoventricular':'tsv','Taquicardia auricular':null,'Taquicardia auricular multifocal':'tam','Extrasístoles auriculares':'esv',
 'Taquicardia ventricular monomórfica con pulso':'tv','Taquicardia ventricular monomórfica sin pulso':'tv','Taquicardia ventricular polimórfica con pulso':null,'Taquicardia ventricular polimórfica sin pulso':null,'Torsade de pointes':'torsade','Fibrilación ventricular':'fv','Extrasístoles ventriculares':'ev','Bigeminismo ventricular':'ev','Trigeminismo ventricular':'ev','Ritmo idioventricular':'riva','Ritmo idioventricular acelerado':'riva',
 'Bloqueo auriculoventricular de primer grado':'bav1','Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)':'wenck','Bloqueo auriculoventricular de segundo grado Mobitz II':'mobitz2','Bloqueo auriculoventricular de alto grado':'bav21','Bloqueo auriculoventricular de tercer grado (completo)':'bav3',
 'Ritmo de escape de la unión':'union','Ritmo de la unión acelerado':'union','Taquicardia de la unión automática':'union','Asistolia':'asistolia','Actividad eléctrica sin pulso':null,'Ritmo agónico sin pulso':null};
const PARO_TX='Algoritmo de paro: reanimación de alta calidad, desfibrilación no sincronizada lo antes posible, adrenalina 1 miligramo después de la segunda descarga fallida y cada 3 a 5 minutos, y amiodarona (300 y luego 150 miligramos) o lidocaína después de la tercera descarga.';
const NODESF_TX='Reanimación de alta calidad, adrenalina 1 miligramo lo antes posible y cada 3 a 5 minutos, y búsqueda de causas reversibles (las H y las T). No se desfibrila.';
const OWN={
 'Paro sinusal':{def:'El nódulo sinusal deja de disparar por un periodo prolongado; la pausa no es múltiplo del ciclo PP y suele terminar con un latido de escape.',crit:['Ausencia súbita de onda P y de QRS','Pausa larga; más de 3 segundos es clínicamente significativa','La pausa no es múltiplo exacto del PP previo (si lo fuera, sería bloqueo sinoauricular)','Puede terminar con un escape de la unión o ventricular'],causas:'Enfermedad del nódulo sinusal, fármacos (betabloqueadores, calcioantagonistas, digoxina), aumento del tono vagal, isquemia, hiperpotasemia, apnea del sueño.',conducta:'Con síntomas o inestabilidad: algoritmo de bradicardia (atropina, marcapasos transcutáneo o infusión de adrenalina o dopamina). Suspender fármacos causales. Pausas sintomáticas por enfermedad del nódulo: marcapasos definitivo.',perla:'Pausas sintomáticas que alternan con taquicardias: síndrome de bradicardia–taquicardia.'},
 'Taquicardia supraventricular sin especificar':{def:'Término general para las taquicardias que nacen por arriba del haz de His. En la práctica: taquicardia regular de QRS estrecho cuyo mecanismo aún no se precisa.',crit:['QRS estrecho (menor de 0.12 segundos), salvo aberrancia','Ritmo regular, habitualmente de 150 a 250 por minuto','Ondas P no visibles o difíciles de identificar'],conducta:'Estable: maniobras vagales, adenosina 6 y luego 12 miligramos, y después betabloqueador o calcioantagonista. Inestable: cardioversión sincronizada (100 joules).',perla:'Primero nómbrala por lo que ves (regular, estrecha y rápida); la adenosina aclara el mecanismo.'},
 'Taquicardia por reentrada auriculoventricular':{def:'Reentrada que usa el nodo auriculoventricular y una vía accesoria. En la forma ortodrómica (la más frecuente) el impulso baja por el nodo y sube por la vía accesoria, por eso el QRS es estrecho.',crit:['Taquicardia regular de QRS estrecho, a menudo de más de 200 por minuto','Onda P retrógrada separada del QRS, dentro del segmento ST (a más de 90 milisegundos del inicio del QRS)','Puede haber alternancia eléctrica del QRS','En ritmo sinusal puede verse preexcitación: PR corto y onda delta'],causas:'Vía accesoria manifiesta (síndrome de Wolff-Parkinson-White) u oculta.',conducta:'Igual que las demás taquicardias regulares de QRS estrecho: maniobras vagales y adenosina; inestable, cardioversión sincronizada. Definitivo: ablación de la vía. En la fibrilación auricular preexcitada no uses bloqueadores del nodo.',perla:'P retrógrada a mitad del segmento ST, a más de 90 milisegundos del inicio del QRS: piensa en una vía accesoria.'},
 'Taquicardia auricular':{def:'Un foco auricular ectópico dispara rápido (100 a 250 por minuto) con ondas P de forma distinta a la sinusal.',crit:['Onda P diferente a la sinusal antes de cada QRS','Línea isoeléctrica entre las P (a diferencia del flutter)','PR normal o largo; puede haber bloqueo auriculoventricular variable','Inicio con calentamiento y fin con enfriamiento'],causas:'Cardiopatía estructural, toxicidad por digoxina (con bloqueo), enfermedad pulmonar, cirugía cardiaca previa, catecolaminas.',conducta:'Tratar la causa; control de frecuencia con betabloqueador o calcioantagonista; la adenosina puede terminarla o solo revelar el bloqueo. Inestable: cardioversión sincronizada. Recurrente: ablación.',perla:'Taquicardia auricular con bloqueo: sospecha intoxicación digitálica.'},
 'Taquicardia ventricular monomórfica sin pulso':{def:'Taquicardia ventricular regular de QRS ancho sin pulso palpable: es un paro cardiaco con ritmo desfibrilable.',conducta:PARO_TX,perla:'El tratamiento depende del pulso, no del trazo: sin pulso, desfibrila.',noF:true},
 'Taquicardia ventricular polimórfica con pulso':{def:'Taquicardia ventricular con QRS que cambian de forma latido a latido. Sin QT largo suele deberse a isquemia aguda.',crit:['QRS anchos de morfología cambiante','Frecuencia muy rápida y a menudo irregular','QT normal en los latidos sinusales previos (si es largo, se trata de torsade de pointes)'],causas:'Isquemia o infarto agudo, miocardiopatías, canalopatías (síndrome de Brugada, taquicardia ventricular polimórfica catecolaminérgica).',conducta:'Siempre es inestable: desfibrilación inmediata no sincronizada a energía máxima (no se puede sincronizar). Tratar la isquemia; amiodarona o betabloqueador para evitar recurrencias.',perla:'Polimórfica es igual a desfibrilar, aunque tenga pulso: el desfibrilador no puede sincronizar con QRS que cambian.'},
 'Taquicardia ventricular polimórfica sin pulso':{def:'Taquicardia ventricular polimórfica sin pulso: paro cardiaco con ritmo desfibrilable.',crit:['QRS anchos que cambian de forma y amplitud','Frecuencia muy rápida e irregular','Sin pulso ni presión'],causas:'Isquemia aguda, canalopatías, QT largo (torsade de pointes).',conducta:PARO_TX,perla:'Si los latidos previos tenían QT largo, agrega sulfato de magnesio.'},
 'Bigeminismo ventricular':{def:'Cada latido sinusal va seguido de una extrasístole ventricular: patrón de 1 a 1.',nota:'Las extrasístoles prematuras casi no generan pulso; el pulso palpado puede ser la mitad de la frecuencia del monitor.'},
 'Trigeminismo ventricular':{def:'Una extrasístole ventricular cada tres latidos: dos sinusales y una extrasístole.'},
 'Ritmo idioventricular':{def:'Ritmo de escape que nace en los ventrículos, de 20 a 40 por minuto, cuando fallan los marcapasos superiores.',crit:['QRS ancho (120 milisegundos o más) y regular','Frecuencia de 20 a 40 por minuto','Sin ondas P relacionadas'],causas:'Paro sinusal o bloqueo completo con escape ventricular, isquemia, hiperpotasemia, intoxicaciones; también en la fase agónica.',conducta:'Es un ritmo de rescate: no lo suprimas con antiarrítmicos. Con pulso y compromiso: algoritmo de bradicardia (marcapasos transcutáneo o infusión). Sin pulso: actividad eléctrica sin pulso.',perla:'Nunca des lidocaína ni amiodarona a un escape ventricular: es lo único que mantiene latiendo al corazón.',noF:true},
 'Bloqueo auriculoventricular de alto grado':{def:'Dos o más ondas P consecutivas no conducen (3:1, 4:1), pero algunas sí conducen con PR constante.',crit:['Ondas P regulares','Dos o más P seguidas sin QRS','Los latidos conducidos tienen PR constante','Frecuencia ventricular baja; QRS a menudo ancho'],causas:'Enfermedad del sistema de conducción, infarto, fármacos, hiperpotasemia.',conducta:'Como el Mobitz II y el bloqueo completo: marcapasos transcutáneo o infusión de adrenalina o dopamina si hay compromiso; suele requerir marcapasos definitivo.',perla:'Si algunas P conducen con PR fijo pero se pierden varias seguidas, no es completo: es de alto grado.'},
 'Ritmo de la unión acelerado':{def:'Ritmo de la unión a 60 a 100 por minuto, más rápido que su frecuencia propia.',causas:'Intoxicación digitálica, infarto inferior, miocarditis, posoperatorio de cirugía cardiaca, catecolaminas.',conducta:'Tratar la causa; suele tolerarse bien.'},
 'Taquicardia de la unión automática':{def:'Foco automático de la unión que dispara a más de 100 por minuto.',causas:'Toxicidad por digoxina, isquemia, posoperatorio de cirugía cardiaca, catecolaminas.',conducta:'Tratar la causa; betabloqueador. No es de reentrada: la adenosina y la cardioversión no la terminan de forma duradera.',perla:'Es automática: no esperes que la cardioversión la corte.'},
 'Actividad eléctrica sin pulso':{def:'Actividad eléctrica organizada en el monitor sin pulso palpable: paro cardiaco con ritmo no desfibrilable.',crit:['Cualquier ritmo organizado, estrecho o ancho','Sin pulso central','Sin presión arterial medible'],causas:'Las H y las T: hipovolemia, hipoxia, hidrogeniones (acidosis), hipo o hiperpotasemia, hipotermia, neumotórax a tensión, taponamiento, tóxicos, trombosis pulmonar o coronaria.',conducta:NODESF_TX,perla:'El monitor cuenta latidos eléctricos, no pulsos: siempre palpa el pulso.'},
 'Ritmo agónico sin pulso':{def:'Complejos ventriculares muy anchos, lentos e irregulares que se van apagando: un corazón que está muriendo.',crit:['QRS muy anchos y deformes','Frecuencia menor de 20 por minuto, irregular','Amplitud que disminuye'],causas:'Fase final de un paro prolongado, hipoxia grave, hiperpotasemia.',conducta:NODESF_TX,perla:'Un trazo agónico sin pulso es paro: no esperes a la asistolia para actuar.'}
};
function ficha(n){const id=BASE[n],d=id?DEFN(id):null,info=(d&&d.info)||{},o=OWN[n]||{},f=o.noF?{}:(id?F[id]||{}:{});
 return{n,def:o.def||info.def||f.def||'',nota:o.nota||'',crit:o.crit||info.crit||[],causas:o.causas||info.causas||'',fis:f.fis||'',cli:f.cli||'',epi:f.epi||'',est:f.est||'',
  conducta:o.conducta||info.conducta||f.ini||'',far:f.far||[],tdef:o.noF?'':(f.def||''),com:f.com||'',dif:(f.dif||[]).map(x=>[DEFN(x[0])?DEFN(x[0]).name:x[0],x[2]]),
  perla:o.perla||info.perla||'',refs:(info.refs||[]).map(k=>E.REFS[k]).filter(Boolean),gpc:[].concat(f.gpc||[]).map(k=>GPC[k]).filter(Boolean)}}
function vAtlas(el){const q=sessionStorage.getItem('ekg_q')||'';
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('','Atlas de los 36 ritmos','Una ficha por ritmo: criterios, causas, clínica, conducta y su trazo. Desde cada ficha puedes abrir el ritmo en el monitor.')}
 <div class="srch rise" style="--i:3"><input id="aq" type="search" placeholder="Buscar un ritmo" value="${esc(q)}" autocomplete="off"></div><div id="alist"></div>`;
 const draw=()=>{const t=$('#aq').value.trim().toLowerCase();sessionStorage.setItem('ekg_q',t);const st=Stats.get().r||{};
  $('#alist').innerHTML=RITMOS.map(([g,l])=>{const it=l.filter(n=>!t||n.toLowerCase().includes(t)||(ficha(n).def||'').toLowerCase().includes(t));if(!it.length)return'';
   return`<p class="date" style="margin:24px 0 10px">${g}</p><div class="alist">${it.map(n=>{const i=RITMOS_PLANO.findIndex(r=>r.n===n),s=st[n];return`<a class="glass arow" href="#aprender/atlas/${i}"><span class="anum">${i+1}</span><span class="atx"><b>${n}</b><small>${esc(ficha(n).def).slice(0,120)}${(ficha(n).def||'').length>120?'…':''}</small></span>${s?`<span class="apct">${Math.round(s.ok/s.n*100)} %</span>`:''}</a>`}).join('')}</div>`}).join('')||'<p class="lead">No hay ritmos con ese nombre.</p>'};
 $('#aq').oninput=draw;draw()}
function vFicha(el,i){const r=RITMOS_PLANO[i];if(!r){vAtlas(el);return}const f=ficha(r.n),d=RDEF[r.n];
 const sec=(t,h)=>h?`<div class="lcard"><h4>${t}</h4>${h}</div>`:'';const ul=a=>a&&a.length?`<ul class="clean">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
 el.innerHTML=`<div class="lec">${back('#aprender/atlas','Atlas')}
 <div class="sec-head"><p class="eyebrow">${r.g} · ${i+1} de 36</p><h2>${r.n}</h2>${f.def?`<p class="lsub">${f.def}</p>`:''}</div>
 <div class="lcard"><div class="ecg-tools"><div class="seg" id="fseg"><button class="on" data-v="tira">Tira de ritmo</button><button data-v="doce">12 derivaciones</button></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-zoom="#ftr">Ampliar</button><button class="btn small" data-caras="${i}">Caras del corazón</button><button class="btn small primary" id="fMon">Verlo en el monitor</button></div></div><div class="ecg-scroll" id="ftr"></div>${f.nota?`<p class="cmp-note">${f.nota}</p>`:''}</div>
 <details class="lcard g7wrap"><summary><h4 style="display:inline">Léelo tú paso a paso</h4><span class="muted small"> · lectura guiada en 7 pasos antes de ver los criterios</span></summary><div id="fGuia"></div></details>
 <div class="grid2">${sec('Criterios electrocardiográficos',ul(f.crit))}${sec('Causas',f.causas?`<p>${f.causas}</p>`:'')}${sec('Fisiopatología',f.fis?`<p>${f.fis}</p>`:'')}${sec('Cuadro clínico',f.cli?`<p>${f.cli}</p>`:'')}${sec('Epidemiología',f.epi?`<p>${f.epi}</p>`:'')}${sec('Estudios',f.est?`<p>${f.est}</p>`:'')}</div>
 ${sec('Conducta inicial',f.conducta?`<p>${f.conducta}</p>`:'')}
 ${f.far.length?sec('Fármacos (dosis de adulto)',`<ul class="clean">${f.far.map(x=>`<li><b>${x[0]}:</b> ${x[1]}</li>`).join('')}</ul>`):''}
 <div class="grid2">${sec('Tratamiento definitivo',f.tdef?`<p>${f.tdef}</p>`:'')}${sec('Complicaciones y pronóstico',f.com?`<p>${f.com}</p>`:'')}</div>
 ${f.dif.length?sec('Diferenciales',`<ul class="clean why">${f.dif.map(x=>`<li><b>${x[0]}.</b> ${x[1]}</li>`).join('')}</ul>`):''}
 ${f.perla?`<div class="lcard pearl"><h4>Perla clínica</h4><p style="margin:0">${f.perla}</p></div>`:''}
 ${f.refs.length||f.gpc.length?`<div class="lcard"><h4>Bibliografía</h4><ul class="refs" style="padding-left:20px">${f.refs.map(x=>`<li>${x}</li>`).join('')}${f.gpc.map(g=>`<li>${g[0]}. <a href="${g[1]}" target="_blank" rel="noopener" style="color:var(--accent)">Abrir guía</a></li>`).join('')}</ul></div>`:''}
 <div class="lfoot">${i>0?`<a class="btn" href="#aprender/atlas/${i-1}">‹ ${RITMOS_PLANO[i-1].n}</a>`:'<span></span>'}${i<35?`<a class="btn primary" href="#aprender/atlas/${i+1}">${RITMOS_PLANO[i+1].n} ›</a>`:'<span></span>'}</div></div>`;
 const show=v=>{$('#ftr').innerHTML=v==='doce'?Trazo.doce(d.def,d.p):Trazo.tira(d.def,d.p,{dur:10});$('#ftr').classList.remove('anim');void $('#ftr').offsetWidth;$('#ftr').classList.add('anim');$$('#fseg button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
 $$('#fseg button').forEach(b=>b.onclick=()=>show(b.dataset.v));show('tira');
 $('#fMon').onclick=()=>{Monitor.preset(i,{back:'#aprender/atlas/'+i,label:'Volver a la ficha'});location.hash='#monitor'};
 guiada(f)}
/* Lectura guiada: los 7 pasos sobre el trazo de la ficha */
const GUIA7=[['Ritmo','¿Hay una P antes de cada QRS? ¿Los R–R son iguales?'],['Frecuencia','Cuenta los QRS en 6 segundos y multiplica por 10, o 300 entre cuadros grandes.'],['Eje','¿DI y aVF son positivos? (usa la vista de 12 derivaciones)'],['P y PR','¿La P es igual en todos los latidos? ¿El PR mide 3 a 5 cuadritos y es constante?'],['QRS','¿Mide menos de 3 cuadritos? ¿Cómo se ve en V1 y V6?'],['ST y T','¿El ST está al nivel del PR? ¿La T va en el mismo sentido que el QRS?'],['QT','¿El QT ocupa menos de la mitad del R–R?']];
function guiada(f){const box=document.getElementById('fGuia');if(!box)return;let k=0;
 const draw=()=>{box.innerHTML=`<div class="g7">${GUIA7.map((g,j)=>`<button class="g7s ${j<k?'ok':j===k?'on':''}" data-j="${j}"><span>${j+1}</span><b>${g[0]}</b>${j===k?`<small>${g[1]}</small>`:''}</button>`).join('')}</div>
  <div class="actions">${k<7?`<button class="btn primary" id="g7n">Hecho: ${GUIA7[k][0].toLowerCase()} ›</button>`:''}<button class="btn" id="g7r">Empezar de nuevo</button></div>
  ${k>=7?`<div class="dx ok" style="margin-top:12px"><span class="ltag">Compara tu lectura</span><h3>${f.n}</h3>${f.crit.length?`<ul class="clean">${f.crit.map(x=>`<li>${x}</li>`).join('')}</ul>`:`<p style="margin:0">${f.def}</p>`}</div>`:''}`;
  const n=document.getElementById('g7n');if(n)n.onclick=()=>{k++;draw()};document.getElementById('g7r').onclick=()=>{k=0;draw()};$$('.g7s',box).forEach(b=>b.onclick=()=>{k=+b.dataset.j;draw()})};draw()}

/* ---------- Casos ---------- */
const GC=window.ECGC||[];
function vCasos(el){const s=LEC.score(),st=Stats.get().g||{};const hechos=Object.keys(st).length;
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('','Casos clínicos','Dos tipos de casos: de lectura, para analizar un trazo de 12 derivaciones, y de guardia, con expediente y decisiones en cinco etapas.')}
 <div class="subs">
  <a class="card glass sub rise" style="--c:#00a1b3;--i:3" href="#aprender/casos/lectura/0"><span class="glow"></span><span class="ic">${svgI('cases',24)}</span><span class="go">${svgI('arrow',18)}</span><h3>Casos de lectura</h3><p>${LEC.CASES.length} casos de nivel medio: viñeta, 12 derivaciones, cuatro opciones y respuesta oculta con hallazgos resaltados. ${s.ok+s.bad?`Llevas ${s.ok} correctos de ${s.ok+s.bad} revelados.`:''}</p></a>
  <a class="card glass sub rise" style="--c:#e3002b;--i:4" href="#aprender/casos/guardia"><span class="glow"></span><span class="ic">${svgI('clock',24)}</span><span class="go">${svgI('arrow',18)}</span><h3>Casos de guardia</h3><p>${GC.length} pacientes con expediente y signos vitales que mejoran o empeoran según tus decisiones. ${hechos?`Has terminado ${hechos}.`:''}</p></a>
 </div>`;cardFx()}
function vGuardiaLista(el){const st=Stats.get().g||{};
 el.innerHTML=`${back('#aprender/casos','Casos clínicos')}${head('','Casos de guardia','Lee el expediente, analiza el trazo y decide en cinco etapas. Cada acierto mejora al paciente; cada error lo empeora.')}
 <div class="alist" style="margin-top:24px">${GC.map((c,i)=>`<a class="glass arow" href="#aprender/casos/guardia/${i}"><span class="anum">${i+1}</span><span class="atx"><b>${c.t}</b><small>${c.edad}. ${c.motivo}</small></span>${st[i]!=null?`<span class="apct">${st[i]} de 5</span>`:''}</a>`).join('')}</div>`}
function vGuardia(el,i){const c=GC[i];if(!c){vGuardiaLista(el);return}const d=DEFN(c.def);
 let k=0,pts=0,sv={...c.sv};const vit=()=>`<div class="vitals"><span>Frecuencia ${Math.round(sv.fc)} por minuto</span><span>Presión ${Math.round(sv.pas)}/${Math.round(sv.pad)} milímetros de mercurio</span><span>Saturación ${Math.round(sv.sat)} %</span><span>Respiración ${Math.round(sv.fr)} por minuto</span></div>`;
 el.innerHTML=`<div class="lec">${back('#aprender/casos/guardia','Casos de guardia')}
 <div class="sec-head"><p class="eyebrow">Caso de guardia ${i+1} de ${GC.length}</p><h2>${c.t}</h2></div>
 <div class="lcard ctx"><div class="ctx-grid">${typeof CaseArt!=='undefined'?CaseArt.html({texto:c.edad+'. '+c.motivo+' '+c.ef,fc:Math.round(c.sv.fc),pa:Math.round(c.sv.pas)+'/'+Math.round(c.sv.pad),sat:Math.round(c.sv.sat)}):''}<div><h4>Expediente</h4><p><b>${c.edad}.</b> ${c.motivo}</p><p><b>Antecedentes:</b> ${c.ant}</p><p><b>Exploración:</b> ${c.ef}</p><p><b>Laboratorio:</b> ${c.lab}</p><div id="gv">${vit()}</div></div></div></div>
 <div class="lcard"><div class="ecg-tools"><span class="muted small">Electrocardiograma de 12 derivaciones · 25 milímetros por segundo</span><button class="btn small" data-zoom="#gtr">Ampliar</button></div><div class="ecg-scroll" id="gtr">${d?Trazo.doce(d,c.par||{}):''}</div></div>
 <div id="gst"></div></div>`;
 const step=()=>{const box=$('#gst');if(k>=c.et.length){Stats.guardia(i,pts);box.innerHTML=`<div class="dx ${pts>=4?'ok':pts>=3?'neutral':'bad'}"><span class="ltag">Caso terminado</span><h3>${pts} de ${c.et.length} decisiones correctas</h3><p style="margin:0">${pts>=4?'El paciente evoluciona bien.':'Repasa las etapas en las que fallaste y vuelve a intentarlo.'}</p></div><div class="actions"><button class="btn" id="gRe">Repetir el caso</button>${i<GC.length-1?`<a class="btn primary" href="#aprender/casos/guardia/${i+1}">Siguiente caso ›</a>`:''}</div>`;$('#gRe').onclick=()=>vGuardia(el,i);return}
  const[q,cor,ops]=c.et[k];const L='ABCD';
  box.innerHTML=`<div class="lcard"><p class="eyebrow">Etapa ${k+1} de ${c.et.length}</p><h4 style="font-size:20px">${q}</h4><div class="opts">${ops.map((o,j)=>`<button class="opt" data-j="${j}"><span class="letter">${L[j]}</span><span class="otext">${o.split('|')[0]}</span></button>`).join('')}</div><div id="gfb"></div></div>`;
  $$('.opt',box).forEach(b=>b.onclick=()=>{if(box.dataset.done)return;box.dataset.done=1;const j=+b.dataset.j,ok=j===cor;if(ok)pts++;
   $$('.opt',box).forEach((x,m)=>x.classList.add(m===cor?'ok':m===j?'bad':'dim'));
   if(ok){for(const x in c.meta)sv[x]=sv[x]+(c.meta[x]-sv[x])*(k===c.et.length-1?1:.45)}else{const m=c.mal||{};sv.fc=Math.max(0,sv.fc+(m.fc||0));sv.pas=Math.max(0,sv.pas+(m.pas||0));sv.pad=Math.max(0,sv.pad+(m.pas||0)*.6);sv.sat=Math.max(0,Math.min(100,sv.sat+(m.sat||0)))}
   $('#gv').innerHTML=vit();
   $('#gfb').innerHTML=`<div class="dx ${ok?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${ok?'Correcto':'Incorrecto'}</span><p style="margin:8px 0 0">${(ops[j].split('|')[1]||'')}</p>${ok?'':`<p style="margin:8px 0 0"><b>Lo correcto:</b> ${ops[cor].split('|')[0]}. ${ops[cor].split('|')[1]||''}</p>`}</div><div class="actions"><button class="btn primary" id="gNext">${k<c.et.length-1?'Siguiente etapa':'Ver resultado'}</button></div>`;
   $('#gNext').onclick=()=>{k++;delete box.dataset.done;step();box.scrollIntoView({behavior:'smooth',block:'start'})}})};
 step()}

/* ---------- Práctica ---------- */
const MODOS=[['rapida','Práctica rápida','10 trazos al azar con explicación inmediata.','bolt','#ff9f0a'],['examen','Modo examen','20 trazos sin pistas; la revisión llega al final.','refs','#0071e3'],['contrarreloj','Contrarreloj','Cuantos trazos aciertes en 3 minutos.','clock','#e3002b'],['guardia','Guardia nocturna','12 pacientes, 20 segundos por trazo y 3 vidas.','monitor','#8668ff'],['tarjetas','Tarjetas de repaso','Repetición espaciada: vuelven más los que fallas.','grid','#03aa49'],['enarm','Examen tipo ENARM','15 casos clínicos con electrocardiograma, 90 segundos cada uno y explicación al final (Examen Nacional de Aspirantes a Residencias Médicas).','cases','#e3002b']];
function vPractica(el){const m=Stats.get().m||{};
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('','Práctica','Entrena el ojo con los 36 ritmos. Cada respuesta cuenta para tu progreso.')}
 <div class="subs">${MODOS.map(([id,t,d,ic,c],i)=>`<a class="card glass sub rise" style="--c:${c};--i:${i+3}" href="#aprender/practica/${id}"><span class="glow"></span><span class="ic">${svgI(ic,24)}</span><span class="go">${svgI('arrow',18)}</span><h3>${t}</h3><p>${d}${m[id]?` Mejor: ${m[id].best} %.`:''}</p></a>`).join('')}</div>`;cardFx()}
function pregunta(excl){let i;do{i=Math.floor(Math.random()*RITMOS_PLANO.length)}while(excl&&excl.includes(i));const r=RITMOS_PLANO[i];
 const mismos=shuffle(RITMOS_PLANO.filter(x=>x.g===r.g&&x.n!==r.n&&distinto(x.n,r.n))).slice(0,2),otros=shuffle(RITMOS_PLANO.filter(x=>x.n!==r.n&&distinto(x.n,r.n)&&!mismos.includes(x)));
 const ops=shuffle([r,...mismos,...otros].slice(0,4));return{i,r,ops,seed:Math.floor(Math.random()*9000)+1}}
function vModo(el,modo){if(modo==='tarjetas')return vTarjetas(el);if(modo==='enarm')return vEnarm(el);const M=MODOS.find(x=>x[0]===modo);if(!M){vPractica(el);return}
 const tot=modo==='rapida'?10:modo==='examen'?20:modo==='guardia'?12:999;let n=0,ok=0,vidas=3,hist=[],q=null,tLeft=modo==='contrarreloj'?180:0,timer=null,qT=0,usados=[];
 el.innerHTML=`<div class="lec">${back('#aprender/practica','Práctica')}<div class="sec-head" style="margin-bottom:14px"><p class="eyebrow">${M[1]}</p><div class="qbar" id="qbar"></div></div><div id="qz"></div></div>`;
 const bar=()=>{$('#qbar').innerHTML=`<span class="ltag">${modo==='contrarreloj'?`${Math.ceil(tLeft)} s`:`${Math.min(n+1,tot)} de ${tot}`}</span><span class="ltag" style="color:var(--green)">${ok} correctas</span>${modo==='guardia'?`<span class="ltag">${'♥'.repeat(vidas)}${'♡'.repeat(3-vidas)}</span><span class="ltag" id="qT">${Math.ceil(qT)} s</span>`:''}`};
 const fin=()=>{clearInterval(timer);timer=null;const tot2=modo==='contrarreloj'?Math.max(n,1):modo==='guardia'?n:tot;Stats.modo(modo,ok,tot2);
  $('#qz').innerHTML=`<div class="dx ${ok/tot2>=.8?'ok':ok/tot2>=.6?'neutral':'bad'}"><span class="ltag">Resultado</span><h3>${ok} de ${modo==='contrarreloj'?n:tot2} correctas${modo==='guardia'&&vidas<=0?' · te quedaste sin vidas':''}</h3><p style="margin:0">${Math.round(ok/Math.max(1,tot2)*100)} % de aciertos.</p></div>
  ${modo==='examen'?`<div class="lcard"><h4>Revisión</h4><ul class="res-list">${hist.map((h,k)=>`<li data-href="#aprender/atlas/${h.i}"><span class="ltag">${k+1}</span><span>${h.r}${h.ok?'':` <small class="muted">(elegiste: ${h.sel})</small>`}</span><span class="st ${h.ok?'ok':'bad'}">${h.ok?'Correcta':'Fallada'}</span></li>`).join('')}</ul></div>`:''}
  <div class="actions"><button class="btn primary" id="qAgain">Otra vez</button><a class="btn" href="#aprender/practica">Otros modos</a><a class="btn" href="#aprender/progreso">Mi progreso</a></div>`;
  $$('.res-list li').forEach(li=>li.onclick=()=>location.hash=li.dataset.href);$('#qAgain').onclick=()=>vModo(el,modo)};
 const next=()=>{if(n>=tot||(modo==='guardia'&&vidas<=0)||(modo==='contrarreloj'&&tLeft<=0)){fin();return}
  q=pregunta(modo==='examen'||modo==='rapida'?usados:null);usados.push(q.i);qT=20;bar();const d=RDEF[q.r.n];
  $('#qz').innerHTML=`<div class="lcard"><div class="ecg-scroll strip-wrap">${Trazo.tira(d.def,d.p,{dur:8,seed:q.seed})}</div><h4 style="margin-top:12px">¿Qué ritmo es?</h4><div class="opts">${q.ops.map((o,j)=>`<button class="opt" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${o.n}</span></button>`).join('')}</div><div id="qfb"></div></div>`;
  $$('#qz .opt').forEach(b=>b.onclick=()=>answer(+b.dataset.j))};
 const answer=j=>{if(!q||q.done)return;q.done=true;const sel=j==null?null:q.ops[j],good=sel&&sel.n===q.r.n;if(good)ok++;else if(modo==='guardia')vidas--;n++;
  Stats.ritmo(q.r.n,good);hist.push({i:q.i,r:q.r.n,ok:good,sel:sel?sel.n:'sin respuesta'});bar();
  if(modo==='examen'){next();return}
  $$('#qz .opt').forEach((b,k)=>b.classList.add(q.ops[k].n===q.r.n?'ok':k===j?'bad':'dim'));
  if(modo==='contrarreloj'){setTimeout(next,good?500:1300);return}
  const f=ficha(q.r.n);$('#qfb').innerHTML=`<div class="dx ${good?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${good?'Correcto':j==null?'Se acabó el tiempo':'Incorrecto'}</span><h3>${q.r.n}</h3>${f.crit.length?`<ul class="clean">${f.crit.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div><div class="actions"><button class="btn primary" id="qNext">${n>=tot||(modo==='guardia'&&vidas<=0)?'Ver resultado':'Siguiente'}</button><a class="btn" href="#aprender/atlas/${q.i}">Ver ficha</a></div>`;
  $('#qNext').onclick=next};
 if(modo==='contrarreloj'||modo==='guardia')timer=setInterval(()=>{if(!document.body.contains($('#qz')||document.createElement('i'))||!$('#qz')){clearInterval(timer);return}
  if(modo==='contrarreloj'){tLeft-=1;bar();if(tLeft<=0)fin()}else if(q&&!q.done){qT-=1;const e=$('#qT');if(e)e.textContent=Math.ceil(qT)+' s';if(qT<=0)answer(null)}},1000);
 next()}
function vTarjetas(el){const K='ekg_cajas';let box;try{box=JSON.parse(localStorage.getItem(K))||{}}catch(e){box={}}
 const save=()=>{try{localStorage.setItem(K,JSON.stringify(box))}catch(e){}};let hechas=0;
 const pick=()=>{const w=RITMOS_PLANO.map((r,i)=>({i,b:box[r.n]||0,x:Math.random()}));w.sort((a,b)=>a.b-b.b||a.x-b.x);return w[Math.floor(Math.random()*Math.min(6,w.length))].i};
 el.innerHTML=`<div class="lec">${back('#aprender/practica','Práctica')}<div class="sec-head"><p class="eyebrow">Tarjetas de repaso</p><p class="lsub">Mira el trazo, piensa el nombre y voltea la tarjeta. Los ritmos que no sabías vuelven más seguido.</p></div><div id="tz"></div></div>`;
 const show=()=>{const i=pick(),r=RITMOS_PLANO[i],d=RDEF[r.n],f=ficha(r.n),seed=Math.floor(Math.random()*9000)+1;
  $('#tz').innerHTML=`<div class="lcard"><div class="ecg-scroll strip-wrap">${Trazo.tira(d.def,d.p,{dur:8,seed})}</div><div id="tb"><div class="actions"><button class="btn primary" id="tFlip">Voltear tarjeta</button><span class="muted small" style="align-self:center">Repasadas hoy: ${hechas} · caja ${box[r.n]||0} de 5</span></div></div></div>`;
  $('#tFlip').onclick=()=>{$('#tb').innerHTML=`<div class="dx neutral" style="margin-top:12px"><span class="ltag">${r.g}</span><h3>${r.n}</h3>${f.crit.length?`<ul class="clean">${f.crit.slice(0,4).map(x=>`<li>${x}</li>`).join('')}</ul>`:''}</div><div class="actions"><button class="btn primary" id="tSi">Lo sabía</button><button class="btn" id="tNo">No lo sabía</button><a class="btn" href="#aprender/atlas/${i}">Ver ficha</a></div>`;
   $('#tSi').onclick=()=>{box[r.n]=Math.min(5,(box[r.n]||0)+1);save();Stats.ritmo(r.n,true);hechas++;show()};$('#tNo').onclick=()=>{box[r.n]=0;save();Stats.ritmo(r.n,false);hechas++;show()}}};
 show()}

/* ---------- Examen tipo ENARM: viñeta, electrocardiograma y cuatro opciones ---------- */
function bancoEnarm(){const B=[];
 LEC.CASES.forEach(c=>B.push({ctx:c.vineta,vit:c.signos,ecg:()=>LEC.ecg12SVG(LEC.getSig(c.cfg)),q:'¿Cuál es el diagnóstico electrocardiográfico más probable?',ops:c.opciones,ok:c.correcta,why:c.explicacion}));
 GC.forEach(c=>{const d=DEFN(c.def);if(!d)return;c.et.forEach((e,k)=>{if(k>2)return;const[q,cor,ops]=e;B.push({ctx:`${c.edad}. ${c.motivo} Antecedentes: ${c.ant} Exploración: ${c.ef}`,vit:[`Frecuencia cardiaca ${Math.round(c.sv.fc)} por minuto`,`Presión arterial ${Math.round(c.sv.pas)}/${Math.round(c.sv.pad)} milímetros de mercurio`,`Saturación de oxígeno ${Math.round(c.sv.sat)} %`],ecg:()=>Trazo.doce(d,c.par||{}),q,ops:ops.map(o=>o.split('|')[0]),ok:cor,why:(ops[cor].split('|')[1]||'')})})});
 return shuffle(B).slice(0,15)}
function vEnarm(el){const Q=bancoEnarm(),R=[];let i=0,t=90,tm=null;
 el.innerHTML=`<div class="lec">${back('#aprender/practica','Práctica')}<div class="sec-head" style="margin-bottom:14px"><p class="eyebrow">Examen tipo ENARM</p><div class="qbar" id="eqb"></div></div><div id="ez"></div></div>`;
 const bar=()=>{$('#eqb').innerHTML=`<span class="ltag">Pregunta ${Math.min(i+1,Q.length)} de ${Q.length}</span><span class="ltag ${t<=15?'r':''}" id="eT">${t} s</span><span class="ltag" style="color:var(--green)">${R.filter(x=>x.ok).length} correctas</span>`};
 const fin=()=>{clearInterval(tm);const ok=R.filter(x=>x.ok).length;Stats.modo('enarm',ok,Q.length);
  $('#ez').innerHTML=`<div class="dx ${ok/Q.length>=.8?'ok':ok/Q.length>=.6?'neutral':'bad'}"><span class="ltag">Resultado</span><h3>${ok} de ${Q.length} correctas · ${Math.round(ok/Q.length*100)} %</h3><p style="margin:0">${ok/Q.length>=.8?'Excelente nivel para el examen.':ok/Q.length>=.6?'Vas bien: repasa las que fallaste.':'Repasa los fundamentos y vuelve a intentarlo.'}</p></div>
  <div class="lcard"><h4>Revisión con explicación</h4><ol class="enrev">${R.map((r,k)=>`<li class="${r.ok?'ok':'bad'}"><p><b>${Q[k].q}</b></p><p>Tu respuesta: ${r.sel==null?'sin respuesta':Q[k].ops[r.sel]}${r.ok?' ✓':''}</p>${r.ok?'':`<p><b>Correcta:</b> ${Q[k].ops[Q[k].ok]}</p>`}<p class="muted">${Q[k].why}</p></li>`).join('')}</ol></div>
  <div class="actions"><button class="btn primary" id="eAg">Otro examen</button><a class="btn" href="#aprender/practica">Otros modos</a></div>`;$('#eAg').onclick=()=>vEnarm(el)};
 const show=()=>{if(i>=Q.length){fin();return}const q=Q[i];t=90;bar();
  $('#ez').innerHTML=`<div class="lcard ctx"><div class="ctx-grid">${typeof CaseArt!=='undefined'?CaseArt.html({texto:q.ctx,vitals:q.vit}):''}<div><h4>Caso clínico</h4><p class="ctx-tx">${q.ctx}</p><div class="vitals">${q.vit.map(v=>`<span>${v}</span>`).join('')}</div></div></div></div>
  <div class="lcard"><div class="ecg-tools"><span class="muted small">Electrocardiograma de 12 derivaciones</span><button class="btn small" data-zoom="#eEcg">Ampliar</button></div><div class="ecg-scroll" id="eEcg">${q.ecg()}</div></div>
  <div class="lcard"><h4>${q.q}</h4><div class="opts">${q.ops.map((o,j)=>`<button class="opt" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${o}</span></button>`).join('')}</div></div>`;
  $$('#ez .opt').forEach(b=>b.onclick=()=>ans(+b.dataset.j));window.scrollTo({top:0,behavior:'smooth'})};
 const ans=j=>{if(R[i])return;R[i]={sel:j,ok:j===Q[i].ok};$$('#ez .opt').forEach((b,k)=>b.classList.add(k===j?'sel':'dim'));setTimeout(()=>{i++;show()},450)};
 tm=setInterval(()=>{if(!document.getElementById('ez')){clearInterval(tm);return}if(i>=Q.length)return;t--;const e=document.getElementById('eT');if(e){e.textContent=t+' s';e.classList.toggle('r',t<=15)}if(t<=0)ans(null)},1000);
 show()}

/* ---------- Comparador de dos ritmos ---------- */
const PARES=[['Flutter auricular','Taquicardia auricular'],['Fibrilación auricular','Taquicardia auricular multifocal'],['Taquicardia ventricular monomórfica con pulso','Taquicardia supraventricular sin especificar'],['Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','Bloqueo auriculoventricular de segundo grado Mobitz II'],['Bloqueo auriculoventricular de alto grado','Bloqueo auriculoventricular de tercer grado (completo)'],['Torsade de pointes','Fibrilación ventricular'],['Ritmo idioventricular','Ritmo de escape de la unión'],['Pausa sinusal','Paro sinusal'],['Extrasístoles auriculares','Extrasístoles ventriculares']];
function vComparar(el){const ix=n=>RITMOS_PLANO.findIndex(r=>r.n===n);let A=ix(PARES[0][0]),B=ix(PARES[0][1]),lead=1;
 const opt=sel=>RITMOS.map(([g,l])=>`<optgroup label="${g}">${l.map(n=>{const i=ix(n);return`<option value="${i}" ${i===sel?'selected':''}>${n}</option>`}).join('')}</optgroup>`).join('');
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('','Comparador de ritmos','Dos ritmos que se confunden: un trazo sobre el otro y sus criterios lado a lado.')}
 <div class="lec" style="margin-top:20px"><div class="lcard"><h4>Pares que más se confunden</h4><div class="chips" id="cPares">${PARES.map((p,k)=>`<button class="chip" data-k="${k}">${p[0].replace(/ \(.*\)/,'')} contra ${p[1].replace(/ \(.*\)/,'')}</button>`).join('')}</div>
 <div class="cmp2sel"><label>Ritmo A<select id="cA">${opt(A)}</select></label><label>Ritmo B<select id="cB">${opt(B)}</select></label><label>Derivación<select id="cL">${[1,6,0,10].map(l=>`<option value="${l}">${Trazo.LBL[l]}</option>`).join('')}</select></label></div></div>
 <div id="cView"></div></div>`;
 const draw=()=>{const fa=ficha(RITMOS_PLANO[A].n),fb=ficha(RITMOS_PLANO[B].n),da=RDEF[fa.n],db=RDEF[fb.n];
  const col=(f,d,L,c)=>`<div class="lcard cmpc" style="--c:${c}"><p class="eyebrow" style="color:${c}">Ritmo ${L}</p><h3>${f.n}</h3><ul class="clean">${(f.crit.length?f.crit:[f.def]).slice(0,5).map(x=>`<li>${x}</li>`).join('')}</ul>${f.conducta?`<p class="muted small" style="margin:6px 0 0"><b>Conducta:</b> ${f.conducta}</p>`:''}<a class="btn small" href="#aprender/atlas/${L==='A'?A:B}" style="margin-top:10px">Ver ficha</a></div>`;
  const tira=(f,d,L,c)=>`<p class="eyebrow" style="color:${c};margin:${L==='B'?'14px':'0'} 0 6px">Ritmo ${L}: ${f.n}</p><div class="ecg-scroll strip-wrap">${Trazo.tira(d.def,d.p,{dur:10,lead})}</div>`;
  $('#cView').innerHTML=`<div class="lcard"><h4>Un trazo sobre el otro</h4>${tira(fa,da,'A','#0a84ff')}${tira(fb,db,'B','#ff375f')}</div><div class="grid2">${col(fa,da,'A','#0a84ff')}${col(fb,db,'B','#ff375f')}</div>`;$('#cView').classList.remove('anim');void $('#cView').offsetWidth;$('#cView').classList.add('anim')};
 $('#cA').onchange=e=>{A=+e.target.value;draw()};$('#cB').onchange=e=>{B=+e.target.value;draw()};$('#cL').onchange=e=>{lead=+e.target.value;draw()};
 $$('#cPares .chip').forEach(b=>b.onclick=()=>{const p=PARES[+b.dataset.k];A=ix(p[0]);B=ix(p[1]);$('#cA').value=A;$('#cB').value=B;$$('#cPares .chip').forEach(x=>x.classList.toggle('on',x===b));draw()});draw()}

/* ---------- Mi progreso ---------- */
function vProgreso(el){const o=Stats.get(),r=o.r||{};let n=0,k=0;Object.values(r).forEach(x=>{n+=x.n;k+=x.ok});const lec=LEC.score(),g=o.g||{},e=o.e||{},m=o.m||{};
 const grupos=RITMOS.map(([gn,l])=>{let a=0,b=0;l.forEach(x=>{if(r[x]){a+=r[x].ok;b+=r[x].n}});return[gn,a,b]});
 const repasar=Object.entries(r).filter(([,x])=>x.n>=1).map(([nm,x])=>[nm,x.ok/x.n,x.n]).sort((a,b)=>a[1]-b[1]||b[2]-a[2]).slice(0,6);
 const escN={fv:'Paro en fibrilación ventricular',asis:'Paro en asistolia',aesp:'Actividad eléctrica sin pulso',bradi:'Bradicardia inestable',tsv_e:'Taquicardia supraventricular estable',tsv_i:'Taquicardia supraventricular inestable',tv:'Taquicardia ventricular con pulso',torsade:'Torsade de pointes',hk:'Hiperpotasemia',iam_ant:'Infarto anterior con elevación del ST',iam_inf:'Infarto inferior con ventrículo derecho',tapon:'Taponamiento cardiaco',tep_m:'Tromboembolia pulmonar de alto riesgo',tca:'Intoxicación por tricíclicos',fa_wpw:'Fibrilación auricular preexcitada',p_fv:'Niño en paro por fibrilación ventricular',p_tsv:'Lactante con taquicardia supraventricular',p_bradi:'Niño con bradicardia por hipoxia'};if(typeof Monitor!=='undefined'&&Monitor.escenarios)Monitor.escenarios().forEach(e=>{if(!escN[e.id])escN[e.id]=e.t});
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('','Mi progreso','Se guarda en este dispositivo. Haz un respaldo para no perderlo.')}
 <div class="lec"><div class="grid3" style="margin-top:22px">
  <div class="lcard stat"><div class="big-num">${n?Math.round(k/n*100):0}<small style="font-size:18px"> %</small></div><div class="muted small">Aciertos en ${n} trazos</div></div>
  <div class="lcard stat"><div class="big-num">${Stats.racha()}</div><div class="muted small">Días seguidos de estudio</div></div>
  <div class="lcard stat"><div class="big-num">${lec.ok}<small style="font-size:18px"> de ${LEC.CASES.length}</small></div><div class="muted small">Casos de lectura correctos</div></div></div>
 <div class="grid2"><div class="lcard"><h4>Por grupo de ritmos</h4>${grupos.map(([gn,a,b])=>`<div class="pbar"><span>${gn}</span><i><b style="width:${b?Math.round(a/b*100):0}%"></b></i><em>${b?Math.round(a/b*100)+' %':'sin datos'}</em></div>`).join('')}</div>
 <div class="lcard"><h4>Para repasar</h4>${repasar.length?`<ul class="res-list">${repasar.map(([nm,p,c])=>`<li data-href="#aprender/atlas/${RITMOS_PLANO.findIndex(x=>x.n===nm)}"><span>${nm}</span><span class="st ${p>=.7?'ok':'bad'}">${Math.round(p*100)} % · ${c}</span></li>`).join('')}</ul>`:'<p class="muted">Practica unos trazos y aquí aparecerán los ritmos que más fallas.</p>'}</div></div>
 <div class="grid2"><div class="lcard"><h4>Escenarios del monitor (mejor puntaje)</h4>${Object.keys(escN).map(id=>`<div class="pbar"><span>${escN[id]}</span><i><b style="width:${e[id]||0}%"></b></i><em>${e[id]!=null?e[id]:'—'}</em></div>`).join('')}</div>
 <div class="lcard"><h4>Casos de guardia y práctica</h4><p>Casos de guardia terminados: <b>${Object.keys(g).length} de ${GC.length}</b>${Object.keys(g).length?` (promedio ${(Object.values(g).reduce((a,b)=>a+b,0)/Object.keys(g).length).toFixed(1)} de 5)`:''}.</p><ul class="clean">${MODOS.filter(x=>x[0]!=='tarjetas').map(([id,t])=>`<li>${t}: ${m[id]?`mejor ${m[id].best} %, ${m[id].veces} ${m[id].veces===1?'vez':'veces'}`:'sin intentos'}</li>`).join('')}</ul></div></div>
 <div class="lcard"><h4>Respaldo</h4><p class="muted">Guarda tu avance en un archivo y restáuralo en otro dispositivo.</p><div class="actions"><button class="btn primary" id="bkOut">Descargar respaldo</button><label class="btn" style="cursor:pointer">Restaurar respaldo<input type="file" id="bkIn" accept=".json,application/json" hidden></label><button class="btn" id="bkDel">Borrar mi progreso</button></div></div></div>`;
 $$('.res-list li').forEach(li=>li.onclick=()=>location.hash=li.dataset.href);
 $('#bkOut').onclick=()=>{const all={};for(let i=0;i<localStorage.length;i++){const k2=localStorage.key(i);if(k2.startsWith('ekg_'))all[k2]=localStorage.getItem(k2)}
  const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify({app:'EKG',fecha:new Date().toISOString(),datos:all},null,1)],{type:'application/json'}));a.download='respaldo-ekg-'+new Date().toISOString().slice(0,10)+'.json';document.body.appendChild(a);a.click();a.remove();toast('Respaldo descargado')};
 $('#bkIn').onchange=ev=>{const f=ev.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const j=JSON.parse(rd.result);if(!j.datos)throw 0;Object.entries(j.datos).forEach(([k2,v])=>{if(k2.startsWith('ekg_'))localStorage.setItem(k2,v)});toast('Respaldo restaurado');setTimeout(()=>location.reload(),900)}catch(e){toast('Ese archivo no es un respaldo válido')}};rd.readAsText(f)};
 $('#bkDel').onclick=()=>{if(!confirm('¿Borrar todo tu progreso de este dispositivo? No se puede deshacer. Tus favoritos y tus notas se conservan.'))return;['ekg_stats','ekg_cajas','ekg_lec_answers','ekg_rdd','ekg_errores','ekg_repaso','ekg_semana','ekg_libro'].forEach(k2=>localStorage.removeItem(k2));toast('Progreso borrado');vProgreso(el)}}

/* ---------- Bibliografía y créditos ---------- */
function vBiblio(el){const refs=[
 'Goldberger AL, Goldberger ZD, Shvilkin A. Goldberger’s Clinical Electrocardiography: A Simplified Approach. 10.ª edición. Elsevier; 2023.',
 'Surawicz B, et al. Recomendaciones AHA/ACCF/HRS para la estandarización e interpretación del electrocardiograma, parte III: trastornos de la conducción intraventricular. Circulation. 2009;119:e235-e240.',
 'Rautaharju PM, et al. Misma serie, parte IV: segmento ST, ondas T y U, e intervalo QT. Circulation. 2009;119:e241-e250.',
 'Hancock EW, et al. Misma serie, parte V: hipertrofia de cavidades. Circulation. 2009.','Wagner GS, et al. Misma serie, parte VI: isquemia e infarto agudos. Circulation. 2009.',
 'Mills NL, et al. Quinta definición universal del infarto de miocardio (2026). Eur Heart J. 2026;47:5911-5958.',
 'Asociación Americana del Corazón. Parte 9: soporte vital avanzado del adulto. Guías 2025 de reanimación cardiopulmonar y atención cardiovascular de emergencia. Circulation. 2025;152(suplemento 2). Con sus algoritmos de paro, bradicardia, taquicardia y cardioversión eléctrica.',
 'Asociación Americana del Corazón. Parte 10: circunstancias especiales de reanimación. Guías 2025. Circulation. 2025.',
 'Byrne RA, et al. Guía 2023 de la Sociedad Europea de Cardiología de síndromes coronarios agudos. Eur Heart J. 2023;44:3720-3826.',
 'Van Gelder IC, et al. Guía 2024 de la Sociedad Europea de Cardiología de fibrilación auricular. Eur Heart J. 2024;45:3314-3414.',
 'Brugada J, et al. Guía 2019 de la Sociedad Europea de Cardiología de taquicardia supraventricular. Eur Heart J. 2020;41:655-720.',
 'Kusumoto FM, et al. Guía 2018 ACC/AHA/HRS de bradicardia y trastornos de la conducción. Circulation. 2019;140:e382-e482.',
 'Zeppenfeld K, et al. Guía 2022 de la Sociedad Europea de Cardiología de arritmias ventriculares y muerte súbita. Eur Heart J. 2022;43:3997-4126.',
 'Glikson M, et al. Guía 2021 de la Sociedad Europea de Cardiología de estimulación cardiaca. Eur Heart J. 2021.',
 'Schulz-Menger J, et al. Guía 2025 de la Sociedad Europea de Cardiología de miocarditis y pericarditis. Eur Heart J. 2025;46:3952-4041.',
 'Konstantinides SV, et al. Guía 2019 de la Sociedad Europea de Cardiología de embolia pulmonar aguda. Eur Heart J. 2020.',
 'Parte 8: Soporte vital avanzado pediátrico. Guías 2025 de la Asociación Americana del Corazón y la Academia Americana de Pediatría para reanimación cardiopulmonar y atención cardiovascular de emergencia. Circulation. 2025;152(supl 2).'];
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('','Bibliografía y créditos','Valores normales, criterios y dosis tomados de bibliografía médica. Verifica siempre las dosis con la guía vigente de tu institución.')}
 <div class="lec" style="margin-top:22px"><div class="lcard"><h4>Referencias</h4><ol class="refs" style="padding-left:22px">${refs.map(x=>`<li>${x}</li>`).join('')}</ol></div>
 <div class="lcard"><h4>Guías de Práctica Clínica mexicanas</h4><ul class="refs" style="padding-left:20px">${Object.values(GPC).map(g=>`<li>${g[0]}. <a href="${g[1]}" target="_blank" rel="noopener" style="color:var(--accent)">Abrir guía</a></li>`).join('')}<li>Catálogo Maestro de Guías de Práctica Clínica, Centro Nacional de Excelencia Tecnológica en Salud, Secretaría de Salud.</li></ul></div>
 <div class="lcard" style="text-align:center"><p class="muted" style="margin-bottom:4px">Realizado por</p><h3 style="font-size:22px">Dr. Genaro Chicatti Enríquez</h3><p class="muted">Médico Interno de Pregrado · Instituto de Estudios Superiores del Istmo de Tehuantepec (IESIT) · Licenciatura de Médico Cirujano</p><p style="margin-top:14px">Colaborador: <b>Dr. Juvenal Rasgado Gurrion</b></p><p class="muted small" style="margin-top:14px">Los trazos son sintéticos, generados con un modelo vectorial del corazón. ${AVISO} Tampoco sustituye la formación certificada en soporte vital.</p></div></div>`}

/* ---------- Enrutador de Aprender ---------- */
function route(el,parts){const[sec,a,b]=parts;
 if(sec==='fundamentos'||sec==='pasos'){LEC.mount(el,sec,+(a||0),'#aprender/'+sec);return}
 if(sec==='atlas'){a!=null&&a!==''?vFicha(el,+a):vAtlas(el);return}
 if(sec==='casos'){if(a==='lectura'){LEC.mount(el,'lectura',+(b||0),'#aprender/casos/lectura');return}if(a==='guardia'){b!=null&&b!==''?vGuardia(el,+b):vGuardiaLista(el);return}vCasos(el);return}
 if(sec==='practica'){a?vModo(el,a):vPractica(el);return}
 if(sec==='progreso'){vProgreso(el);return}
 if(sec==='biblio'){vBiblio(el);return}
 if(sec==='comparar'){vComparar(el);return}
 return false}
return{route,ficha};
})();

/* EKG · versión 1.4: repaso de errores, medallas y logros, algoritmos de urgencia con cronómetro, taquicardia de QRS ancho paso a paso,
   guía de bolsillo, variantes normales y marcapasos definitivo.
   Dosis y energías: guías 2025 de la Asociación Americana del Corazón (soporte vital avanzado del adulto), como el resto de la aplicación.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
(()=>{
if(typeof APR==='undefined')return;
window.Stats=Stats;
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const back=(h,t)=>`<a class="back rise" href="${h}">${svgI('back',18)}${t}</a>`;
const head=(t,sub)=>`<h1 class="rise" style="--i:1">${t}</h1>${sub?`<p class="lead rise" style="--i:2">${sub}</p>`:''}`;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a};
const ul=a=>`<ul class="clean">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const idx=n=>RITMOS_PLANO.findIndex(r=>r.n===n);
const DEF=id=>ECGM.DEFS.find(d=>d.id===id);
I.repeat='<path d="M4 12a8 8 0 0 1 13.7-5.7L20 8.6M20 4v4.6h-4.6M20 12a8 8 0 0 1-13.7 5.7L4 15.4M4 20v-4.6h4.6"/>';
I.flow='<rect x="8" y="2.5" width="8" height="5" rx="1.5"/><rect x="2.5" y="16.5" width="8" height="5" rx="1.5"/><rect x="13.5" y="16.5" width="8" height="5" rx="1.5"/><path d="M12 7.5v4.5M6.5 16.5V12h11v4.5"/>';
I.pocket='<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>';
I.users='<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.6-3.4 3-5.4 6-5.4s5.4 2 6 5.4"/><circle cx="17" cy="9" r="2.4"/><path d="M15.5 14.6c2.6.2 4.6 2 5 5.2"/>';
I.pace='<rect x="3" y="7" width="9" height="11" rx="3"/><path d="M12 12h3l1.5-4 2 8 1.5-4H22"/>';
I.medal='<circle cx="12" cy="14.5" r="5.5"/><path d="M8.5 9.8 6 3h4l2 4.5L14 3h4l-2.5 6.8"/><path d="M12 12.2v4.6M10.3 13.4 12 12.2"/>';

/* ---------- Tarjetas nuevas en Aprender (antes de Bibliografía) ---------- */
const NUEVAS=[
 {id:'errores',t:'Repaso de mis errores',d:'Los ritmos que fallas vuelven a salir hasta que los domines, y los casos que te salieron mal.',ic:'repeat',c:'#ff375f'},
 {id:'algoritmos',t:'Algoritmos de urgencia',d:'Paro, bradicardia, taquicardia y taquicardia de QRS ancho paso a paso, con cronómetro.',ic:'flow',c:'#ff9f0a'},
 {id:'bolsillo',t:'Guía de bolsillo',d:'Criterios y valores para consultar rápido en la guardia, sin internet.',ic:'pocket',c:'#0a84ff'},
 {id:'variantes',t:'Variantes normales',d:'Corazón de atleta, repolarización precoz y el electrocardiograma del niño por edades.',ic:'users',c:'#30b0c7'},
 {id:'marcapasos',t:'Marcapasos definitivo',d:'Cómo se ve un marcapasos que funciona y sus fallas: captura, detección y sobredetección.',ic:'pace',c:'#5e5ce6'}
];
{const bi=APRENDER.findIndex(x=>x.id==='biblio');APRENDER.splice(bi<0?APRENDER.length:bi,0,...NUEVAS)}

/* ---------- Registro de errores: cada fallo suma 2; cada acierto resta 1; en 0 queda dominado ---------- */
const EK='ekg_errores';
const eGet=()=>{try{return JSON.parse(localStorage.getItem(EK))||{r:{},ok:0}}catch(e){return{r:{},ok:0}}};
const ePut=o=>{try{localStorage.setItem(EK,JSON.stringify(o))}catch(e){}};
{const orig=Stats.ritmo;Stats.ritmo=(n,ok)=>{orig(n,ok);const o=eGet();if(!ok)o.r[n]=Math.min(6,(o.r[n]||0)+2);else if(o.r[n]){o.r[n]--;if(o.r[n]<=0){delete o.r[n];o.ok=(o.ok||0)+1;try{toast('Dominaste: '+n)}catch(e){}}}ePut(o)}}

function vErrores(el){const o=eGet(),lista=Object.entries(o.r).sort((a,b)=>b[1]-a[1]),lec=(LEC.failedIdx&&LEC.failedIdx())||[],st=Stats.get().g||{},GC=window.ECGC||[];
 const guar=Object.entries(st).filter(([,p])=>p<4).map(([i,p])=>[+i,p]).filter(([i])=>GC[i]);
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('Repaso de mis errores','Cada ritmo que fallas en cualquier práctica entra aquí. Sale cuando lo aciertas las veces necesarias.')}
 <div class="lec" style="margin-top:22px">
 <div class="grid3"><div class="lcard stat"><div class="big-num">${lista.length}</div><div class="muted small">Ritmos por dominar</div></div><div class="lcard stat"><div class="big-num">${o.ok||0}</div><div class="muted small">Ritmos que ya dominaste</div></div><div class="lcard stat"><div class="big-num">${lec.length+guar.length}</div><div class="muted small">Casos por repetir</div></div></div>
 ${lista.length?`<div class="lcard"><h4>Ritmos por dominar</h4><div class="chips">${lista.map(([n,c])=>`<a class="chip" href="#aprender/atlas/${idx(n)}">${n} <b style="opacity:.6">· ${c}</b></a>`).join('')}</div><div class="actions"><button class="btn primary" id="erGo">Empezar el repaso</button></div></div>`
  :`<div class="lcard" style="text-align:center">${typeof Arte!=='undefined'?Arte.fig('vacio','mini'):''}<h4>Sin ritmos pendientes</h4><p class="muted">Practica en <a href="#aprender/practica" style="color:var(--accent)">Práctica</a> o en el ritmo del día; lo que falles aparecerá aquí.</p></div>`}
 <div id="erQz"></div>
 ${lec.length||guar.length?`<div class="lcard"><h4>Casos que te salieron mal</h4><ul class="res-list">${lec.map(i=>`<li data-href="#aprender/casos/lectura/${i}"><span>Caso de lectura ${i+1}: ${esc(LEC.CASES[i].titulo)}</span><span class="st bad">Fallado</span></li>`).join('')}${guar.map(([i,p])=>`<li data-href="#aprender/casos/guardia/${i}"><span>Caso de guardia ${i+1}: ${esc(GC[i].t)}</span><span class="st bad">${p} de 5</span></li>`).join('')}</ul></div>`:''}
 </div>`;
 $$('.res-list li',el).forEach(li=>li.onclick=()=>location.hash=li.dataset.href);
 const go=$('#erGo');if(go)go.onclick=()=>{go.closest('.lcard').hidden=true;quiz()};
 function quiz(){const box=$('#erQz');let n=0;
  const next=()=>{const r=eGet(),l=Object.entries(r.r);if(!l.length){box.innerHTML=`${typeof Arte!=='undefined'?Arte.fig('vacio','mini'):''}<div class="dx ok"><span class="ltag">Repaso terminado</span><h3>Ya no tienes ritmos pendientes</h3><p style="margin:0">Dominaste todo lo que habías fallado.</p></div><div class="actions"><a class="btn primary" href="#aprender/progreso">Ver mis medallas</a></div>`;return}
   const bag=l.flatMap(([nm,c])=>Array(c).fill(nm)),nm=bag[Math.floor(Math.random()*bag.length)],r0=RITMOS_PLANO.find(x=>x.n===nm);if(!r0){delete r.r[nm];ePut(r);next();return}
   const mismos=shuffle(RITMOS_PLANO.filter(x=>x.g===r0.g&&x.n!==nm)).slice(0,2),otros=shuffle(RITMOS_PLANO.filter(x=>x.n!==nm&&!mismos.includes(x)));const ops=shuffle([r0,...mismos,...otros].slice(0,4)),d=RDEF[nm],seed=Math.floor(Math.random()*9000)+1;
   box.innerHTML=`<div class="lcard"><p class="eyebrow">Repaso ${++n} · quedan ${l.length} ritmo${l.length===1?'':'s'}</p><div class="ecg-scroll strip-wrap">${Trazo.tira(d.def,d.p,{dur:8,seed})}</div><h4 style="margin-top:12px">¿Qué ritmo es?</h4><div class="opts">${ops.map((x,j)=>`<button class="opt" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${x.n}</span></button>`).join('')}</div><div id="erFb"></div></div>`;
   $$('.opt',box).forEach(b=>b.onclick=()=>{if(box.dataset.done)return;box.dataset.done=1;const sel=ops[+b.dataset.j],ok=sel.n===nm;Stats.ritmo(nm,ok);
    $$('.opt',box).forEach((x,k)=>x.classList.add(ops[k].n===nm?'ok':x===b?'bad':'dim'));const f=APR.ficha(nm),q=eGet().r[nm]||0;
    $('#erFb').innerHTML=`<div class="dx ${ok?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${ok?'Correcto':'Incorrecto'}</span><h3>${nm}</h3>${f.crit.length?ul(f.crit.slice(0,4)):''}<p class="muted small" style="margin:8px 0 0">${q?`Te faltan ${q} acierto${q===1?'':'s'} para dominarlo.`:'¡Dominado!'}</p></div><div class="actions"><button class="btn primary" id="erN">Siguiente</button><a class="btn" href="#aprender/atlas/${idx(nm)}">Ver ficha</a></div>`;
    $('#erN').onclick=()=>{delete box.dataset.done;next();box.scrollIntoView({behavior:'smooth',block:'start'})}})};
  next()}}

/* ---------- Medallas y logros (se agregan a Mi progreso) ---------- */
function logros(){const o=Stats.get(),r=o.r||{},e=o.e||{},m=o.m||{},g=o.g||{},lec=LEC.score(),GC=window.ECGC||[],er=eGet(),rdd=store.get('rdd',{}),racha=Stats.racha();
 const tot=Object.values(r).reduce((a,x)=>a+x.n,0),vistos=RITMOS_PLANO.filter(x=>r[x.n]).length,dom=RITMOS_PLANO.filter(x=>r[x.n]&&r[x.n].n>=3&&r[x.n].ok/r[x.n].n>=.8).length,
  esc80=Object.values(e).filter(x=>x>=80).length,perf=Object.values(e).some(x=>x>=100),gu=Object.keys(g).length;
 return[['Primer trazo','Lee tu primer electrocardiograma',Math.min(tot,1),1],['Ojo entrenado','Lee 100 trazos',tot,100],['Ojo clínico','Lee 500 trazos',tot,500],
  ['Explorador','Ve los 36 ritmos al menos una vez',vistos,36],['Maestro del ritmo','Domina los 36 ritmos (80 % en 3 intentos o más)',dom,36],
  ['Constancia','Estudia 7 días seguidos',racha,7],['Disciplina de residente','Estudia 30 días seguidos',racha,30],['Ritmo del día','Racha de 7 días en el ritmo del día',rdd.streak||0,7],
  ['Lector fino','Resuelve bien todos los casos de lectura',lec.ok,LEC.CASES.length],['Guardia completa','Termina todos los casos de guardia',gu,GC.length],
  ['Código perfecto','Saca 100 en un escenario del monitor',perf?1:0,1],['Líder del código','Saca 80 o más en 10 escenarios',esc80,10],
  ['Listo para el ENARM','Saca 80 % o más en el examen tipo ENARM',(m.enarm&&m.enarm.best>=80)?1:0,1],['Aprendo de mis errores','Domina 10 ritmos que habías fallado',er.ok||0,10]]}
function logrosHTML(){const L=logros(),n=L.filter(x=>x[2]>=x[3]).length;
 return`<div class="lcard"><h4>Medallas y logros <span class="muted small">· ${n} de ${L.length}</span></h4><div class="medals">${L.map(([t,d,v,meta])=>{const ok=v>=meta,p=Math.min(100,Math.round(v/meta*100));
  return`<div class="medal ${ok?'ok':''}"><span class="mic">${svgI('medal',26)}</span><b>${t}</b><small>${d}</small>${ok?'<em>Conseguida</em>':`<i><s style="width:${p}%"></s></i><em>${Math.min(v,meta)} de ${meta}</em>`}</div>`}).join('')}</div>
  <div class="actions"><a class="btn" href="#aprender/errores">Repaso de mis errores</a></div></div>`}

/* ---------- Algoritmos de urgencia con cronómetro ---------- */
const CAUSAS='Busca y trata las causas reversibles: hipovolemia, hipoxia, hidrogeniones (acidosis), hipo o hiperpotasemia, hipotermia, neumotórax a tensión, taponamiento cardiaco, tóxicos y trombosis pulmonar o coronaria.';
const INEST=['Hipotensión','Alteración aguda del estado mental','Signos de choque','Dolor torácico isquémico','Insuficiencia cardiaca aguda'];
const ALG={
 paro:{t:'Paro cardiaco del adulto',mon:'Fibrilación ventricular',crono:true,ini:'p0',n:{
  p0:{t:'Inicia la reanimación',d:['Confirma que no responde, no respira con normalidad y no tiene pulso (máximo 10 segundos)','Pide ayuda y el desfibrilador','Compresiones de alta calidad: 100 a 120 por minuto, 5 a 6 centímetros de profundidad, deja que el tórax regrese y no te detengas más de 10 segundos','Ventila con bolsa-válvula-mascarilla y oxígeno: 30 compresiones por 2 ventilaciones','Coloca el monitor desfibrilador'],o:[['Monitor colocado: revisa el ritmo','p1']],ev:'inicio'},
  p1:{t:'¿El ritmo es desfibrilable?',d:['Desfibrilable: fibrilación ventricular o taquicardia ventricular sin pulso','No desfibrilable: asistolia o actividad eléctrica sin pulso'],o:[['Sí: fibrilación o taquicardia ventricular','pD'],['No: asistolia o actividad eléctrica sin pulso','pN']]},
  pD:{t:'Descarga',d:['Desfibrilador bifásico: la energía que recomienda el fabricante (120 a 200 J); si no la conoces, la máxima. Monofásico: 360 J','Todos fuera antes de descargar','Reanuda las compresiones de inmediato, sin revisar el pulso'],o:[['Descarga dada: 2 minutos de reanimación','pC']],ev:'descarga'},
  pC:{t:'Reanimación por 2 minutos',dyn:s=>s.desc<=1?['Acceso intravenoso o intraóseo','Sigue con compresiones de alta calidad y cambia de compresor al terminar el ciclo']:s.desc===2?['Adrenalina 1 miligramo intravenoso o intraóseo; repite cada 3 a 5 minutos','Considera vía aérea avanzada y capnografía (si el dióxido de carbono espirado es menor de 10, mejora la calidad)']:['Amiodarona 300 miligramos (segunda dosis de 150) o lidocaína 1 a 1.5 miligramos por kilogramo (luego 0.5 a 0.75)','Adrenalina cada 3 a 5 minutos',CAUSAS],o:[['Termina el ciclo: revisa el ritmo','p2']],ciclo:true},
  pN:{t:'Ritmo no desfibrilable',d:['Adrenalina 1 miligramo lo antes posible; repite cada 3 a 5 minutos','Reanimación por 2 minutos','Considera vía aérea avanzada y capnografía',CAUSAS],o:[['Termina el ciclo: revisa el ritmo','p2']],ciclo:true},
  p2:{t:'Revisión del ritmo',d:['Pausa de menos de 10 segundos','Si hay un ritmo organizado, palpa el pulso'],o:[['Desfibrilable','pD'],['No desfibrilable','pN'],['Hay pulso: retorno de la circulación','pR']]},
  pR:{t:'Retorno de la circulación espontánea',d:['Saturación de 92 a 98 % y dióxido de carbono espirado de 35 a 45','Presión sistólica de 90 o más y presión media de 65 o más: líquidos y vasopresor (norepinefrina)','Electrocardiograma de 12 derivaciones: con elevación del ST, coronariografía urgente','Control de la temperatura, glucosa y busca la causa del paro'],o:[['Empezar de nuevo','p0']],ev:'rosc'}}},
 bradi:{t:'Bradicardia con pulso',mon:'Bloqueo auriculoventricular de tercer grado (completo)',ini:'b0',n:{
  b0:{t:'Frecuencia menor de 50 con síntomas',d:['Vía aérea; oxígeno si la saturación es menor de 90 %','Monitor, presión arterial y acceso intravenoso','Electrocardiograma de 12 derivaciones sin retrasar el tratamiento','Busca la causa: hipoxia, fármacos (betabloqueador, calcioantagonista, digoxina), hiperpotasemia, isquemia inferior'],o:[['Evalúa la perfusión','b1']]},
  b1:{t:'¿La bradicardia causa compromiso?',d:INEST,o:[['No','bV'],['Sí','bA']]},
  bV:{t:'Vigila y busca la causa',d:['Monitor continuo','Consulta con cardiología si es un bloqueo Mobitz II o completo: puede necesitar marcapasos'],o:[['Empezar de nuevo','b0']]},
  bA:{t:'Atropina',d:['1 miligramo intravenoso en bolo; repite cada 3 a 5 minutos, máximo 3 miligramos','Suele no funcionar en bloqueos por debajo del nodo (Mobitz II o completo con QRS ancho): no retrases el marcapasos'],o:[['Respondió','bV'],['No respondió','bM']],ev:'atropina'},
  bM:{t:'Marcapasos o infusión',d:['Marcapasos transcutáneo: sedación y analgesia, frecuencia de 60 a 80, sube los miliamperios hasta la captura eléctrica y confirma el pulso','O dopamina de 5 a 20 microgramos por kilogramo por minuto','O adrenalina de 2 a 10 microgramos por minuto','Consulta con cardiología para marcapasos transvenoso'],o:[['Empezar de nuevo','b0']]}}},
 taqui:{t:'Taquicardia con pulso',mon:'Taquicardia por reentrada intranodal',ini:'t0',n:{
  t0:{t:'Taquicardia con pulso',d:['Si la arritmia causa los síntomas, la frecuencia suele ser de 150 o más','Vía aérea; oxígeno si la saturación es menor de 90 %','Monitor, presión arterial y acceso intravenoso','Electrocardiograma de 12 derivaciones si no retrasa el tratamiento'],o:[['Evalúa la estabilidad','t1']]},
  t1:{t:'¿La taquicardia causa inestabilidad?',d:INEST,o:[['Sí: inestable','tC'],['No: estable','t2']]},
  tC:{t:'Cardioversión sincronizada',d:['Sedación siempre que sea posible','Fibrilación o flutter auricular: 200 J','Otras taquicardias regulares, estrechas o anchas monomórficas: 100 J, y sube si no responde','Taquicardia polimórfica o de QRS ancho irregular: desfibrilación no sincronizada','En la regular de QRS estrecho puedes dar adenosina mientras preparas la cardioversión'],o:[['Empezar de nuevo','t0']],ev:'cardioversión'},
  t2:{t:'¿El QRS es ancho (120 milisegundos o más)?',o:[['No: QRS estrecho','tN'],['Sí: QRS ancho','tW']]},
  tN:{t:'QRS estrecho: ¿regular o irregular?',o:[['Regular','tNr'],['Irregular','tNi']]},
  tNr:{t:'Taquicardia regular de QRS estrecho',d:['Maniobra vagal (Valsalva modificada)','Adenosina 6 miligramos en bolo rápido con lavado; si no cede, 12 miligramos','Si no cede: betabloqueador o calcioantagonista (diltiazem)','Si la adenosina deja ver ondas F o P, es flutter o taquicardia auricular: controla la frecuencia'],o:[['Empezar de nuevo','t0']]},
  tNi:{t:'Taquicardia irregular de QRS estrecho',d:['Probable fibrilación auricular, flutter con conducción variable o taquicardia auricular multifocal','Control de la frecuencia con betabloqueador o diltiazem; en insuficiencia cardiaca con fracción reducida, amiodarona o digoxina','Anticoagulación según el riesgo embólico'],o:[['Empezar de nuevo','t0']]},
  tW:{t:'QRS ancho: ¿regular y monomórfica?',o:[['Sí: regular y monomórfica','tWr'],['No: irregular o polimórfica','tWi'],['No sé si es ventricular o supraventricular','@qrs']]},
  tWr:{t:'Taquicardia regular de QRS ancho',d:['Trátala como taquicardia ventricular hasta demostrar lo contrario','Adenosina solo si es regular y monomórfica','Antiarrítmico: procainamida de 20 a 50 miligramos por minuto (máximo 17 miligramos por kilogramo) o amiodarona 150 miligramos en 10 minutos','Sin calcioantagonistas ni betabloqueadores','Cardioversión sincronizada si se vuelve inestable; consulta con cardiología'],o:[['Empezar de nuevo','t0']]},
  tWi:{t:'Taquicardia irregular o polimórfica de QRS ancho',d:['Fibrilación auricular con bloqueo de rama: control de la frecuencia como en la estrecha','Fibrilación auricular preexcitada: procainamida o cardioversión; nunca adenosina, betabloqueador, calcioantagonista, digoxina ni amiodarona','Torsade de pointes: sulfato de magnesio de 1 a 2 gramos','Taquicardia ventricular polimórfica inestable: desfibrilación'],o:[['Empezar de nuevo','t0']]}}},
 qrs:{t:'Taquicardia de QRS ancho: algoritmo de Brugada',mon:'Taquicardia ventricular monomórfica con pulso',ini:'q0',qrs:true,n:{
  q0:{t:'Mira el trazo de arriba',d:['Cuatro preguntas en orden. Al primer «sí», es taquicardia ventricular','Si contestas «no» a las cuatro, es taquicardia supraventricular con conducción aberrante'],o:[['Empezar','q1']]},
  q1:{t:'1. ¿Falta el complejo RS en todas las precordiales?',d:['Busca de V1 a V6 algún complejo con R seguida de S','Si todas son solo positivas o solo negativas (concordancia), no hay RS'],o:[['Sí, no hay RS en ninguna','qTV'],['No, hay RS en alguna','q2']]},
  q2:{t:'2. ¿El intervalo RS mide más de 100 milisegundos en alguna precordial?',d:['Del inicio de la R al punto más bajo de la S','Más de 2.5 cuadritos'],o:[['Sí','qTV'],['No','q3']]},
  q3:{t:'3. ¿Hay disociación auriculoventricular?',d:['Ondas P que «marchan» a su ritmo, sin relación con los QRS','Latidos de captura o de fusión'],o:[['Sí','qTV'],['No','q4']]},
  q4:{t:'4. ¿Hay criterios morfológicos de taquicardia ventricular en V1–V2 y V6?',d:['Con imagen de bloqueo de rama derecha: R monofásica o qR en V1; R/S menor de 1 o QS en V6','Con imagen de bloqueo de rama izquierda: R de más de 30 milisegundos o inicio de la S lento en V1–V2; qR o QS en V6'],o:[['Sí','qTV'],['No','qTSV']]},
  qTV:{t:'Taquicardia ventricular',d:['Trátala como taquicardia ventricular','Estable: procainamida o amiodarona 150 miligramos en 10 minutos','Inestable: cardioversión sincronizada'],o:[['Empezar de nuevo','q0']],fin:'tv'},
  qTSV:{t:'Taquicardia supraventricular con conducción aberrante',d:['Solo si las cuatro respuestas fueron «no»','Ante la duda, y sobre todo con cardiopatía o infarto previo, trátala como ventricular'],o:[['Empezar de nuevo','q0']],fin:'tsv'}}}
};
const QRS_EJ=[{n:'Ejemplo 1',def:'tv',p:{rate:170},es:'tv',txt:'Taquicardia ventricular monomórfica'},{n:'Ejemplo 2',def:'bri',p:{rate:150},es:'tsv',txt:'Taquicardia sinusal con bloqueo de rama izquierda previo (aberrancia)'}];
let AT=null;
function vAlg(el,which){which=ALG[which]?which:'paro';const A=ALG[which];clearInterval(AT);
 const s={k:A.ini,desc:0,t0:null,cic:null,adr:null,log:[],ej:0};
 el.innerHTML=`<div class="lec">${back('#aprender','Aprender a leer')}<div class="sec-head"><p class="eyebrow">Algoritmos de urgencia</p><h2>${A.t}</h2></div>
 <div class="chips" style="margin-bottom:14px">${Object.entries(ALG).map(([k,x])=>`<a class="chip ${k===which?'on':''}" href="#aprender/algoritmos/${k}">${x.t.replace(' del adulto','').replace(': algoritmo de Brugada','')}</a>`).join('')}</div>
 ${A.crono?`<div class="crono"><div><small>Tiempo total</small><b id="aTot">0:00</b></div><div><small>Ciclo de 2 minutos</small><b id="aCic">—</b></div><div><small>Desde la última adrenalina</small><b id="aAdr">sin dosis</b></div></div>
  <div class="actions" style="margin-top:0"><button class="btn" id="aAd">Adrenalina dada</button><button class="btn" id="aAm">Antiarrítmico dado</button></div>`:''}
 ${A.qrs?`<div class="lcard"><div class="ecg-tools"><div class="seg" id="qEj">${QRS_EJ.map((x,i)=>`<button class="${i?'':'on'}" data-i="${i}">${x.n}</button>`).join('')}</div><button class="btn small" data-zoom="#qTr">Ampliar y medir</button></div><div class="ecg-scroll" id="qTr"></div></div>`:''}
 <div id="aNode"></div><div class="lcard" id="aLogC" hidden><h4>Lo que llevas</h4><ol class="alog" id="aLog"></ol></div>
 <div class="actions"><button class="btn" id="aRe">Empezar de nuevo</button><button class="btn primary" id="aMon">Practicar en el monitor</button></div>
 <p class="muted small" style="margin-top:12px">Basado en los algoritmos de soporte vital avanzado del adulto de la Asociación Americana del Corazón (guías 2025). Es material de estudio: sigue los protocolos de tu hospital.</p></div>`;
 const fm=x=>Math.floor(x/60)+':'+String(Math.floor(x%60)).padStart(2,'0');
 const now=()=>Date.now()/1000,el2=id=>document.getElementById(id);
 const log=t=>{s.log.push([s.t0==null?0:now()-s.t0,t]);el2('aLogC').hidden=false;el2('aLog').innerHTML=s.log.map(([x,y])=>`<li><time>${fm(x)}</time>${y}</li>`).join('')};
 const draw=()=>{const nd=A.n[s.k],det=nd.dyn?nd.dyn(s):nd.d;
  el2('aNode').innerHTML=`<div class="lcard anode ${nd.fin?(nd.fin==='tv'?'tv':'ok'):''}"><h3>${nd.t}</h3>${det?ul(det):''}<div class="aops">${nd.o.map(([l,k],i)=>`<button class="btn ${i===0?'primary':''}" data-k="${k}">${l}</button>`).join('')}</div>
   ${nd.fin&&A.qrs?`<p class="muted small" style="margin:12px 0 0">Para este ejemplo: <b>${QRS_EJ[s.ej].txt}</b>. ${QRS_EJ[s.ej].es===nd.fin?'Tu lectura coincide.':'Tu lectura no coincide: revisa cada paso en el trazo ampliado.'}</p>`:''}</div>`;
  $$('#aNode [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;if(k[0]==='@'){location.hash='#aprender/algoritmos/'+k.slice(1);return}log(b.textContent);go(k)})};
 const go=k=>{s.k=k;const nd=A.n[k];if(A.crono){if(nd.ev==='inicio'&&s.t0==null)s.t0=now();if(k==='p1'&&s.t0==null)s.t0=now();if(nd.ev==='descarga')s.desc++;if(nd.ciclo)s.cic=now()+120}draw();el2('aNode').scrollIntoView({behavior:'smooth',block:'nearest'})};
 if(A.crono){el2('aAd').onclick=()=>{if(s.t0==null)s.t0=now();s.adr=now();log('Adrenalina 1 miligramo')};el2('aAm').onclick=()=>{if(s.t0==null)s.t0=now();log(s.desc>=3||s.log.some(x=>/Antiarr/.test(x[1]))?'Antiarrítmico':'Antiarrítmico (normalmente después de la tercera descarga)')};
  AT=setInterval(()=>{if(!el2('aTot')){clearInterval(AT);return}if(s.t0!=null)el2('aTot').textContent=fm(now()-s.t0);
   if(s.cic){const r=s.cic-now();el2('aCic').textContent=r>0?fm(r):'Revisa el ritmo';el2('aCic').parentNode.classList.toggle('warn',r<=10)}
   if(s.adr){const d=now()-s.adr;el2('aAdr').textContent=fm(d);el2('aAdr').parentNode.classList.toggle('warn',d>=180&&d<300);el2('aAdr').parentNode.classList.toggle('late',d>=300)}},500)}
 if(A.qrs){const sh=i=>{s.ej=i;const x=QRS_EJ[i];el2('qTr').innerHTML=Trazo.doce(DEF(x.def),x.p,77+i);$$('#qEj button').forEach(b=>b.classList.toggle('on',+b.dataset.i===i));s.k=A.ini;s.log=[];el2('aLogC').hidden=true;draw()};$$('#qEj button').forEach(b=>b.onclick=()=>sh(+b.dataset.i));sh(0)}
 el2('aRe').onclick=()=>vAlg(el,which);
 el2('aMon').onclick=()=>{const i=idx(A.mon);if(i>=0&&typeof Monitor!=='undefined')Monitor.preset(i,{back:'#aprender/algoritmos/'+which,label:'Volver al algoritmo'});location.hash='#monitor'};
 draw()}

/* ---------- Guía de bolsillo ---------- */
const BOLS=[
 ['Valores normales',[['Onda P','Menos de 120 milisegundos y menos de 2.5 milímetros de alto; positiva en DI, DII y aVF'],['Intervalo PR','120 a 200 milisegundos (3 a 5 cuadritos)'],['QRS','Menos de 120 milisegundos (menos de 3 cuadritos); normal hasta 100'],['QT corregido','Largo: más de 450 milisegundos en hombres y más de 460 en mujeres; más de 500 es de alto riesgo. Corto: menos de 340'],['Fórmula de Bazett','QT corregido = QT entre la raíz cuadrada del intervalo R–R en segundos'],['Eje','−30 a +90 grados']]],
 ['Frecuencia',[['Regla de 300','300 entre el número de cuadros grandes entre dos R: 1 = 300, 2 = 150, 3 = 100, 4 = 75, 5 = 60, 6 = 50'],['Ritmo irregular','Cuenta los QRS en 6 segundos (30 cuadros grandes) y multiplica por 10'],['Regla de 1500','1500 entre el número de cuadritos entre dos R']]],
 ['Eje con DI y aVF',[['DI positivo y aVF positivo','Eje normal'],['DI positivo y aVF negativo','Mira DII: positivo, normal (hasta −30); negativo, desviación a la izquierda'],['DI negativo y aVF positivo','Desviación a la derecha'],['DI y aVF negativos','Desviación extrema («tierra de nadie»)']]],
 ['Crecimientos',[['Aurícula izquierda','P de 120 milisegundos o más, mellada en DII; componente negativo de la P en V1 de 1 milímetro por 40 milisegundos'],['Aurícula derecha','P de 2.5 milímetros o más en DII, DIII y aVF'],['Ventrículo izquierdo, Sokolow-Lyon','S en V1 más R en V5 o V6 de 35 milímetros o más'],['Ventrículo izquierdo, Cornell','R en aVL más S en V3: más de 28 milímetros en hombres, más de 20 en mujeres'],['Ventrículo derecho','R en V1 de 7 milímetros o más, R/S en V1 mayor de 1, eje a la derecha y sobrecarga en V1–V3']]],
 ['Bloqueos de rama y fasciculares',[['Rama derecha','QRS de 120 milisegundos o más, rsR\' en V1–V2 y S ancha en DI y V6'],['Rama izquierda','QRS de 120 milisegundos o más, R ancha y mellada en DI, aVL, V5 y V6, sin q septal; QS o rS en V1'],['Hemibloqueo anterior izquierdo','Eje de −45 a −90; qR en aVL y rS en DII, DIII y aVF'],['Hemibloqueo posterior izquierdo','Eje de +90 a +180; rS en DI y qR en DIII (descarta antes la hipertrofia derecha)']]],
 ['Infarto con elevación del ST',[['Umbral en V2–V3','2 milímetros en hombres de 40 años o más; 2.5 en hombres menores de 40; 1.5 en mujeres'],['Umbral en las demás','1 milímetro en dos derivaciones contiguas'],['Derivaciones posteriores (V7–V9)','0.5 milímetros o más'],['Derivaciones derechas (V3R–V4R)','0.5 milímetros o más (1 en hombres menores de 30)'],['Anterior','V1–V4: descendente anterior'],['Inferior','DII, DIII y aVF: coronaria derecha (o circunfleja)'],['Lateral','DI, aVL, V5 y V6: circunfleja o diagonal'],['Posterior','Descenso del ST de 1 milímetro o más en V1–V3 con R dominante; confirmar con V7–V9'],['Onda Q patológica','40 milisegundos o más, o un cuarto de la R o más, en dos derivaciones contiguas'],['Fuente','Quinta definición universal del infarto (2026)']]],
 ['Equivalentes de oclusión',[['Wellens','T profundas y simétricas (tipo B) o bifásicas (tipo A) en V2–V3, sin dolor: estenosis crítica de la descendente anterior. No hacer prueba de esfuerzo'],['De Winter','Descenso del ST ascendente de 1 a 3 milímetros en V1–V6 con T altas y simétricas: oclusión de la descendente anterior'],['Elevación en aVR','Descenso del ST en 8 o más derivaciones con elevación en aVR: isquemia difusa, tronco o tres vasos'],['Sgarbossa (bloqueo de rama izquierda o marcapasos)','ST elevado concordante de 1 milímetro o más (5 puntos), ST descendido de 1 milímetro o más en V1–V3 (3 puntos), ST discordante de 5 milímetros o más (2 puntos). Tres puntos o más sugieren infarto. Smith: ST discordante de 25 % o más de la S']]],
 ['Electrolitos',[['Hiperpotasemia','T picudas → PR largo y P plana → QRS ancho → onda sinusoidal → fibrilación ventricular o asistolia'],['Hipopotasemia','ST descendido, T plana y onda U prominente; intervalo QU largo'],['Hipercalcemia','QT corto a expensas del ST'],['Hipocalcemia','QT largo a expensas del ST, con T normal'],['Hipotermia','Ondas J de Osborn, bradicardia, PR, QRS y QT largos, temblor en la línea de base']]],
 ['Otros patrones que no se olvidan',[['Pericarditis','ST elevado difuso y cóncavo con descenso del PR (y PR elevado en aVR), sin territorio coronario'],['Tromboembolia pulmonar','Taquicardia sinusal; S1Q3T3; T negativas en V1–V4; bloqueo de rama derecha nuevo'],['Preexcitación','PR menor de 120 milisegundos, onda delta y QRS ancho'],['Brugada tipo 1','ST elevado en domo de 2 milímetros o más en V1–V2 con T negativa'],['Efecto digitálico','ST en cubeta, T plana y QT corto'],['Derrame con taponamiento','Bajo voltaje, taquicardia y alternancia eléctrica']]],
 ['Dosis del soporte vital avanzado (adulto)',[['Adrenalina en el paro','1 miligramo cada 3 a 5 minutos'],['Amiodarona en el paro','300 miligramos y luego 150'],['Lidocaína en el paro','1 a 1.5 miligramos por kilogramo y luego 0.5 a 0.75'],['Atropina','1 miligramo cada 3 a 5 minutos, máximo 3'],['Adenosina','6 miligramos y luego 12, en bolo rápido con lavado'],['Amiodarona con pulso','150 miligramos en 10 minutos'],['Procainamida','20 a 50 miligramos por minuto, máximo 17 miligramos por kilogramo'],['Sulfato de magnesio','1 a 2 gramos (torsade de pointes)'],['Dopamina','5 a 20 microgramos por kilogramo por minuto'],['Adrenalina en infusión','2 a 10 microgramos por minuto']]]
];
function vBolsillo(el){el.innerHTML=`${back('#aprender','Aprender a leer')}${head('Guía de bolsillo','Lo que más se consulta en la guardia, en una sola pantalla. Toca un tema para abrirlo.')}
 <div class="srch rise" style="--i:3"><input id="bq" type="search" placeholder="Buscar: QT, Sokolow, Sgarbossa, potasio…" autocomplete="off"></div>
 <div class="lec bols" id="bList" style="margin-top:14px"></div>`;
 const draw=()=>{const q=$('#bq').value.trim().toLowerCase();
  $('#bList').innerHTML=BOLS.map(([t,l],i)=>{const it=q?l.filter(([a,b])=>(t+' '+a+' '+b).toLowerCase().includes(q)):l;if(!it.length)return'';
   return`<details class="lcard" ${q||i===0?'open':''}><summary><h4>${t}</h4><span class="muted small">${it.length} dato${it.length===1?'':'s'}</span></summary><dl>${it.map(([a,b])=>`<dt>${a}</dt><dd>${b}</dd>`).join('')}</dl></details>`}).join('')||'<p class="lead">Sin resultados.</p>'};
 $('#bq').oninput=draw;draw()}

/* ---------- Variantes normales ---------- */
const VAR=[
 {id:'atleta',t:'Corazón de atleta',p:{rate:46},seed:41,extra:'Hallazgos que obligan a estudiar a un deportista: ondas T negativas fuera de V1–V3 (salvo en algunos deportistas de raza negra hasta V4 con ST elevado), ondas Q patológicas, bloqueo de rama izquierda, preexcitación, QT largo, patrón de Brugada o extrasístoles ventriculares frecuentes.'},
 {id:'repol_precoz',t:'Repolarización precoz',p:{rate:56},seed:42,extra:'Se distingue de la pericarditis porque no hay dolor ni descenso del PR, y en V6 el ST mide menos de 25 % de la altura de la T. Se estudia más solo si hay síncope o muerte súbita en la familia.'},
 {id:'nino',t:'Electrocardiograma del niño',p:{rate:118},seed:43,extra:'La onda T de V1 se vuelve negativa a partir de la primera semana de vida. Una T positiva en V1 entre la primera semana y la adolescencia sugiere hipertrofia del ventrículo derecho.'}];
const EDADES=[['Recién nacido (0 a 1 mes)','100 a 205 por minuto','+110 grados (de +30 a +180)'],['Lactante (1 mes a 1 año)','100 a 180','+70 (de +10 a +125)'],['De 1 a 3 años','98 a 140','+60 (de +10 a +110)'],['Preescolar (3 a 5 años)','80 a 120','+60 (de +20 a +120)'],['Escolar (6 a 11 años)','75 a 118','+60 (de +20 a +120)'],['Adolescente (12 a 15 años)','60 a 100','+60 (de +20 a +120)'],['Adulto','60 a 100','+50 (de −30 a +105)']];
function vVariantes(el){el.innerHTML=`${back('#aprender','Aprender a leer')}${head('Variantes normales','Trazos que asustan pero son normales. Saber reconocerlos evita estudios y tratamientos de más.')}
 <div class="lec" style="margin-top:20px">${VAR.map((v,i)=>{const d=DEF(v.id),inf=d.info;return`<div class="lcard"><p class="eyebrow">Variante ${i+1}</p><h3 style="font-size:22px;margin:2px 0 6px">${v.t}</h3><p class="lsub" style="margin:0 0 10px">${inf.def}</p>
  <div class="ecg-tools"><span class="muted small">12 derivaciones</span><button class="btn small" data-zoom="#vTr${i}">Ampliar y medir</button></div><div class="ecg-scroll" id="vTr${i}">${Trazo.doce(d,v.p,v.seed)}</div>
  <div class="grid2" style="margin-top:12px"><div><h4>Criterios</h4>${ul(inf.crit)}</div><div><h4>En la práctica</h4><p>${v.extra}</p></div></div></div>`}).join('')}
 <div class="lcard"><h4>El niño por edades</h4><p class="muted small">Frecuencia cardiaca despierto y eje del QRS promedio (rango). Fuente: Park, Pediatric Cardiology for Practitioners, y valores de soporte vital avanzado pediátrico de la Asociación Americana del Corazón.</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Edad</th><th>Frecuencia</th><th>Eje del QRS</th></tr></thead><tbody>${EDADES.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}</tbody></table></div>
  ${ul(['El PR y el QRS son más cortos cuanto menor es el niño','Predominio del ventrículo derecho al nacer: R alta en V1 y S profunda en V6, que se invierten en los primeros años','Patrón juvenil: T negativas de V1 a V3 hasta la adolescencia','Arritmia sinusal respiratoria marcada: normal en niños y jóvenes'])}</div></div>`}

/* ---------- Marcapasos definitivo ---------- */
function vMP(el,i){const L=window.MP_RITMOS||[];
 if(i==null||!L[i]){el.innerHTML=`${back('#aprender','Aprender a leer')}${head('Marcapasos definitivo','Cómo se ve un marcapasos que funciona bien y cómo reconocer sus fallas. Cada ficha se abre también en el monitor.')}
  <div class="alist" style="margin-top:24px">${L.map((x,j)=>`<a class="glass arow" href="#aprender/marcapasos/${j}"><span class="anum">${j+1}</span><span class="atx"><b>${x.n}</b><small>${esc(x.def.info.def).slice(0,120)}${x.def.info.def.length>120?'…':''}</small></span></a>`).join('')}</div>
  <div class="lec"><div class="lcard" style="margin-top:20px"><h4>El código de tres letras</h4>${ul(['Primera letra: cámara que estimula (A aurícula, V ventrículo, D ambas)','Segunda letra: cámara que detecta','Tercera letra: respuesta al detectar (I se inhibe, T dispara, D ambas)','Un imán sobre el generador lo pasa a modo asincrónico (estimula sin detectar)'])}</div></div>`;return}
 const x=L[i],inf=x.def.info,f=x.f;
 el.innerHTML=`<div class="lec">${back('#aprender/marcapasos','Marcapasos definitivo')}<div class="sec-head"><p class="eyebrow">Marcapasos definitivo · ${i+1} de ${L.length}</p><h2>${x.n}</h2><p class="lsub">${inf.def}</p></div>
 <div class="lcard"><div class="ecg-tools"><div class="seg" id="mseg"><button class="on" data-v="tira">Tira de ritmo</button><button data-v="doce">12 derivaciones</button></div><div style="display:flex;gap:8px;flex-wrap:wrap"><button class="btn small" data-zoom="#mtr">Ampliar y medir</button><button class="btn small primary" id="mMon">Verlo en el monitor</button></div></div><div class="ecg-scroll" id="mtr"></div></div>
 <div class="grid2"><div class="lcard"><h4>Criterios electrocardiográficos</h4>${ul(inf.crit)}</div><div class="lcard"><h4>Causas</h4><p>${f.causas}</p></div></div>
 <div class="lcard"><h4>Conducta inicial</h4><p>${f.conducta}</p></div><div class="lcard pearl"><h4>Perla clínica</h4><p style="margin:0">${f.perla}</p></div>
 <div class="lfoot">${i>0?`<a class="btn" href="#aprender/marcapasos/${i-1}">‹ ${L[i-1].n}</a>`:'<span></span>'}${i<L.length-1?`<a class="btn primary" href="#aprender/marcapasos/${i+1}">${L[i+1].n} ›</a>`:'<span></span>'}</div></div>`;
 const show=v=>{$('#mtr').innerHTML=v==='doce'?Trazo.doce(x.def,x.p,91):Trazo.tira(x.def,x.p,{dur:10,seed:91});$$('#mseg button').forEach(b=>b.classList.toggle('on',b.dataset.v===v))};
 $$('#mseg button').forEach(b=>b.onclick=()=>show(b.dataset.v));show('tira');
 $('#mMon').onclick=()=>{if(Monitor.presetExtra)Monitor.presetExtra(x,{back:'#aprender/marcapasos/'+i,label:'Volver a la ficha'});location.hash='#monitor'}}

/* ---------- Enrutador: secciones nuevas y medallas en Mi progreso ---------- */
const orig=APR.route;
APR.route=(el,parts)=>{const[sec,a]=parts;if(sec!=='algoritmos')clearInterval(AT);
 if(sec==='errores'){vErrores(el);return}
 if(sec==='algoritmos'){vAlg(el,a||'paro');return}
 if(sec==='bolsillo'){vBolsillo(el);return}
 if(sec==='variantes'){vVariantes(el);return}
 if(sec==='marcapasos'){vMP(el,a!=null&&a!==''?+a:null);return}
 const r=orig(el,parts);
 if(sec==='progreso'){const bk=$('#bkOut',el);const card=bk&&bk.closest('.lcard');if(card)card.insertAdjacentHTML('beforebegin',logrosHTML())}
 return r};
addEventListener('hashchange',()=>{if(!/^#aprender\/algoritmos/.test(location.hash))clearInterval(AT)});
})();

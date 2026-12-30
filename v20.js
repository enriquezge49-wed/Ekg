/* EKG · versión 2.0
   Botón Atrás visible en todas las pantallas, avisos de «toca aquí», aviso de deslizar, caras del corazón en la ficha y en el ritmo del día,
   instrucciones completas de la app y guía de órdenes al equipo del monitor.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';

/* ---------- Guía de órdenes al equipo (se abre en el monitor y aparece en el instructivo) ---------- */
const GUIA_ORD=(()=>{
 const g=(t,c,items)=>`<p class="grp" style="color:${c}">${t}</p><ul class="loglist go-list">${items.map(([n,h])=>`<li><time>${n}</time><span>${h}</span></li>`).join('')}</ul>`;
 return`<div class="go-intro"><p><b>Cómo se usa:</b> en el monitor toca <b>Órdenes al equipo</b>, en el panel «Código y equipo» de la columna derecha. Se abre un panel junto al trazo con cinco pestañas: <b>Código, Vía aérea, Descarga, Fármacos y Estudios</b>. Toca una orden y el equipo la ejecuta mientras sigues viendo el monitor.</p>
 <p><b>Comunicación de circuito cerrado:</b> la enfermera repite la orden al empezar («Pasando adrenalina, 1 miligramo») y avisa al terminar. Una barra en el panel muestra cuánto falta para que esté lista. Después te dice si el paciente mejora, sigue igual o empeora.</p>
 <p><b>Botones iluminados:</b> una orden encendida está en uso, por ejemplo el oxígeno, la ventilación o una infusión que corre en la bomba.</p>
 <p><b>De libro o realista:</b> en modo de libro lo correcto funciona a la primera; en modo realista hay probabilidades y la dosis que pongas importa. Las dosis son las de la guía 2025 de la Asociación Americana del Corazón y se calculan por peso en el niño.</p></div>`+
 g('Código','#ff375f',[
  ['Iniciar compresiones','Empieza un ciclo de 2 minutos a 110 por minuto con metrónomo. Verás el artefacto de las compresiones en el trazo y la curva de capnografía. Se usa en todo paciente sin pulso. Vuelve a tocar para <b>detener y revisar el ritmo</b> (menos de 10 segundos).'],
  ['Cambiar de compresor','Cada 2 minutos o antes si se cansa. Evita que bajen la profundidad y la frecuencia.'],
  ['Revisar el pulso','En menos de 10 segundos. Te dice si hay pulso; si hay ritmo organizado sin pulso, es actividad eléctrica sin pulso.'],
  ['¿Cómo va el paciente?','La enfermera te da presión, frecuencia y saturación del momento.'],
  ['Causas reversibles','Las 5 H (hipovolemia, hipoxia, hidrogeniones o acidosis, hipo e hiperpotasemia, hipotermia) y las 5 T (neumotórax a tensión, taponamiento, tóxicos, trombosis pulmonar y trombosis coronaria), con pistas del caso.']])+
 g('Vía aérea','#5e5ce6',[
  ['Puntas nasales','Oxígeno a 3 litros por minuto. Para el paciente que respira solo con saturación algo baja.'],
  ['Mascarilla con reservorio','Oxígeno a 15 litros por minuto. Hipoxemia importante en un paciente que respira solo.'],
  ['Presión positiva no invasiva','Para el paciente despierto que respira solo pero con mucho trabajo, como en el edema agudo pulmonar. No en el paro ni en el paciente que no protege su vía aérea.'],
  ['Ventilar con bolsa','Bolsa-válvula-mascarilla con oxígeno: 30 compresiones por 2 ventilaciones mientras no haya vía aérea avanzada. También en el paciente que no respira o respira mal (por ejemplo, intoxicado por opioides).'],
  ['Dispositivo supraglótico','Vía aérea avanzada que se coloca sin pausar las compresiones. Después, una ventilación cada 6 segundos.'],
  ['Intubar','Tubo orotraqueal. La enfermera avisa «Intubando» y luego hay que <b>confirmar el tubo</b>. En modo realista el tubo puede quedar en el esófago.'],
  ['Confirmar el tubo','Capnografía continua: si hay curva cuadrada, el tubo está en la tráquea. Sin curva, el tubo está mal colocado.'],
  ['Retirar el tubo','Si no hay curva de capnografía. Ventila con bolsa y vuelve a intentar.']])+
 g('Descarga','#ff9f0a',[
  ['Energía (− y +)','Elige los joules. Adulto con equipo bifásico: 200 joules en la fibrilación ventricular. Niño: 2 joules por kilogramo la primera vez y luego 4.'],
  ['Sincronizar','Enciéndelo para la <b>cardioversión</b> (taquicardia inestable con pulso): la descarga cae sobre la onda R, marcada con un triángulo. Apágalo para <b>desfibrilar</b> (fibrilación ventricular y taquicardia ventricular sin pulso).'],
  ['Cargar','El desfibrilador sube hasta la energía elegida con su sonido. Mientras carga, siguen las compresiones.'],
  ['¡Todos fuera! Descargar','Solo cuando está cargado. Sale el aviso «¡Todos fuera!» y luego la descarga. Reanuda las compresiones de inmediato.'],
  ['Desarmar','Anula la carga si ya no está indicada la descarga.'],
  ['Analizar el ritmo','Funciona como desfibrilador automático: analiza y te dice si la descarga está indicada.'],
  ['Colocar marcapasos','Marcapasos transcutáneo para la bradicardia inestable que no responde a la atropina. Empieza a 70 por minuto; sube los miliamperios hasta ver la captura eléctrica (espiga seguida de QRS ancho) y comprueba el pulso.']])+
 g('Fármacos','#00a1b3',[
  ['Paro','Adrenalina 1 miligramo cada 3 a 5 minutos (en ritmos no desfibrilables, lo antes posible). Amiodarona 300 miligramos y después 150, o lidocaína, en la fibrilación ventricular que no cede con las descargas. Sulfato de magnesio en la torsade de pointes.'],
  ['Ritmo','Adenosina 6 y luego 12 miligramos en la taquicardia regular de QRS estrecho. Atropina 1 miligramo en la bradicardia (máximo 3). Diltiazem, metoprolol o digoxina para controlar la frecuencia. Procainamida, amiodarona o lidocaína en infusión, en la bomba.'],
  ['Presión','Solución Hartmann en bolo o carga rápida, adrenalina intramuscular en la anafilaxia, norepinefrina, adrenalina o dopamina en infusión, concentrado eritrocitario en la hemorragia, antibiótico de amplio espectro en la sepsis e hidrocortisona.'],
  ['Corazón y pulmón','Ácido acetilsalicílico, ticagrelor o clopidogrel y heparina en el infarto. Nitroglicerina sublingual o en infusión (no con presión sistólica menor de 90 ni infarto del ventrículo derecho). Furosemida en el edema agudo pulmonar. Fibrinolítico. Salbutamol nebulizado en la hiperpotasemia.'],
  ['Electrolitos y antídotos','Gluconato o cloruro de calcio, bicarbonato, insulina con glucosa, glucosa al 10 o al 50 %, cloruro de potasio en infusión, naloxona y flumazenil.'],
  ['Procedimientos','Sedación y analgesia antes de la cardioversión o del marcapasos. Maniobra vagal en la taquicardia regular de QRS estrecho estable. Pericardiocentesis en el taponamiento. Descompresión con aguja en el neumotórax a tensión. Recalentamiento activo en la hipotermia.'],
  ['Cada botón','Dice la dosis que se va a pasar, ya calculada para el peso del paciente, y cuántas veces la has dado. Para otra dosis o vía, toca <b>Elegir otra dosis o vía</b>: se abre la lista completa con un campo para escribir la cantidad.']])+
 g('Estudios','#bf5af2',[
  ['Tomar la presión','Infla el brazalete y da una lectura nueva.'],
  ['Electrocardiograma','12 derivaciones como en un electrocardiógrafo real, con mediciones automáticas. En el infarto, la meta es tenerlo en menos de 10 minutos.'],
  ['Derivaciones derechas','V3R y V4R: buscan el infarto del ventrículo derecho cuando hay infarto inferior.'],
  ['Avisar a hemodinamia','Transmite el electrocardiograma para activar el código infarto.'],
  ['Laboratorios','Glucosa capilar, gasometría arterial, electrolitos, biometría hemática y troponina. Tardan unos segundos, como en la vida real; cuando están listos, tócalos para ver el resultado.']])+
 `<p class="note">Todo es una simulación para estudiar. Confirma las dosis con la guía vigente y el protocolo de tu hospital.</p>`})();
/* El instructivo del monitor muestra la guía como una sección más, después de «Código y equipo» */
try{if(typeof GUIA!=='undefined'&&!GUIA.some(x=>x[0]==='Órdenes al equipo, una por una')){const i=GUIA.findIndex(x=>x[0]==='Código y equipo');GUIA.splice(i<0?GUIA.length:i+1,0,['Órdenes al equipo, una por una','cases','#2f8bff',GUIA_ORD])}}catch(e){}

/* ---------- Botón Atrás: grande, siempre visible y que regresa a la página anterior ---------- */
const Atras=(()=>{
 const H=[];let prev=location.hash||'#inicio';
 addEventListener('hashchange',()=>{const h=location.hash||'#inicio';if(H.length&&H[H.length-1]===h)H.pop();else if(prev!==h){H.push(prev);if(H.length>40)H.shift()}prev=h});
 const flecha='<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 18l-6-6 6-6"/></svg>';
 function mejora(){document.querySelectorAll('#app .back:not(.b2)').forEach(a=>{const dest=(a.textContent||'').trim(),href=a.getAttribute('href')||'#inicio';a.classList.add('b2');a.dataset.dest=dest;
   a.innerHTML=`${flecha}<span>Atrás</span><small>${dest}</small>`;a.setAttribute('aria-label','Atrás');
   a.addEventListener('click',e=>{const top=H[H.length-1];if(top&&top!==location.hash&&top!==href&&!/^#monitor/.test(top)){e.preventDefault();history.back()}})})
  /* Si vienes de otra parte de la app, el letrero dice a dónde regresas de verdad */
  document.querySelectorAll('#app .back.b2').forEach(a=>{const top=H[H.length-1],href=a.getAttribute('href'),s=a.querySelector('small');if(!s)return;s.textContent=top&&top!==href&&!/^#monitor/.test(top)?nombre(top):a.dataset.dest})}
 /* Nombre corto de una pantalla para el letrero de Atrás */
 function nombre(h){const p=h.replace(/^#/,'').split('/');if(p[0]==='inicio'||!p[0])return'Inicio';if(p[0]==='ayuda')return'Cómo usar EKG';if(p[0]==='instructivo')return'Instructivo';if(p[0]==='avance')return'Mi avance';if(p[0]==='aprender'&&p[1]==='cuestionario')return p[2]==='repaso'?'Repaso de preguntas':typeof V21!=='undefined'&&V21.tema(p[2])?'Cuestionario: '+V21.tema(p[2]).t:'Cuestionario';if(p[0]==='aprender'&&p[1]==='examen')return'Examen general';if(p[0]==='aprender'&&p[1]==='comparar')return'Comparador de ritmos';
  if(p[0]==='aprender'){if(!p[1])return'Aprender';if(p[1]==='atlas'&&p[2]!=null&&typeof RITMOS_PLANO!=='undefined'&&RITMOS_PLANO[+p[2]])return RITMOS_PLANO[+p[2]].n;const s=typeof APRENDER!=='undefined'&&APRENDER.find(x=>x.id===p[1]);if(s)return s.t}return'página anterior'}
 let t=0;new MutationObserver(()=>{if(!t)t=requestAnimationFrame(()=>{t=0;mejora()})}).observe(document.getElementById('app'),{childList:true,subtree:true});
 mejora();return{mejora,pila:()=>H.slice()}})();

/* ---------- Avisos de «toca aquí» en las partes interactivas (se quitan cuando ya las usaste) ---------- */
const Pistas=(()=>{
 const L=[
  {k:'zoom',sel:'[data-zoom]',t:'Toca para ampliar el trazo y medirlo'},
  {k:'anat',sel:'#anat',t:'Toca el corazón: aparecen los nombres'},
  {k:'term',sel:'.lb-tm',t:'Toca el término: se ilumina en el dibujo'},
  {k:'apart',sel:'.lb-q',t:'Toca para abrir el apartado',der:1},
  {k:'compas',sel:'.cp-btn',t:'Toca para medir con el compás'},
  {k:'latido',sel:'#beat [data-w], .wave-chips .chip, #waveChips .chip',t:'Toca cada parte del latido'},
  {k:'caras',sel:'#terr .chip, .heart-faces .hf',t:'Toca una cara del corazón'},
  {k:'electrodo',sel:'.eld',t:'Toca un electrodo para ver dónde va'},
  {k:'desliza',sel:'.lec input[type=range]',t:'Desliza y mira cómo cambia el trazo'},
  {k:'seg',sel:'#fseg button:not(.on), #mseg button:not(.on)',t:'Toca para ver las 12 derivaciones'},
  {k:'cara-rdd',sel:'[data-caras]',t:'Nuevo: las caras del corazón'},
  {k:'frase',sel:'.fr16 blockquote, .frase blockquote',t:'Toca para otra frase'},
  {k:'rdd',sel:'.rdd-op',t:'Toca la respuesta que creas correcta'}];
 let usadas=store.get('pistas',{}),vivas=[];
 const visible=e=>{const r=e.getBoundingClientRect();return r.width>8&&r.height>8&&getComputedStyle(e).visibility!=='hidden'&&e.offsetParent!==null};
 function quita(){vivas.forEach(v=>v.b.remove());vivas=[]}
 function pon(){quita();if(/^#monitor/.test(location.hash)||document.body.classList.contains('mon-on'))return;let n=0;
  for(const p of L){if(usadas[p.k]||n>=3)continue;const e=[...document.querySelectorAll('#app '+p.sel.split(',').join(',#app '))].find(visible);if(!e)continue;
   const b=document.createElement('div');b.className='pista';b.setAttribute('role','note');b.innerHTML=`<i></i><span>${p.t}</span>`;document.body.appendChild(b);vivas.push({b,e,p});n++}
  coloca()}
 function coloca(){vivas.forEach(({b,e,p})=>{if(!document.body.contains(e)||!visible(e)){b.style.display='none';return}b.style.display='';const r=e.getBoundingClientRect(),bw=b.offsetWidth,bh=b.offsetHeight;
  let x=p.der?r.right-bw-6:r.left+r.width/2-bw/2;x=Math.max(8,Math.min(innerWidth-bw-8,x));let y=r.top-bh-8;if(y<70)y=r.bottom+8;b.style.left=(x+scrollX)+'px';b.style.top=(y+scrollY)+'px';b.classList.toggle('abajo',y>r.top);b.classList.toggle('der',!!p.der)})}
 document.addEventListener('click',e=>{const t=e.target;if(!t||!t.closest)return;for(const p of L){if(t.closest(p.sel)){if(!usadas[p.k]){usadas[p.k]=1;store.set('pistas',usadas)}vivas.filter(v=>v.p.k===p.k).forEach(v=>v.b.remove());vivas=vivas.filter(v=>v.p.k!==p.k)}}},true);
 document.addEventListener('input',e=>{if(e.target&&e.target.matches&&e.target.matches('.lec input[type=range]')&&!usadas.desliza){usadas.desliza=1;store.set('pistas',usadas);vivas.filter(v=>v.p.k==='desliza').forEach(v=>v.b.remove())}},true);
 let T;const tarde=()=>{clearTimeout(T);quita();T=setTimeout(pon,900)};
 addEventListener('hashchange',tarde);addEventListener('resize',()=>coloca());
 try{new ResizeObserver(()=>coloca()).observe(document.getElementById('app'))}catch(e){}
 document.addEventListener('toggle',()=>setTimeout(coloca,50),true);
 setTimeout(pon,1600);
 return{pon,quita,reiniciar(){usadas={};store.set('pistas',usadas);pon()}}})();

/* ---------- Aviso de que hay más contenido abajo (solo las primeras veces en cada pantalla) ---------- */
const Desliza=(()=>{
 let el=null,T=0;const vistos=store.get('deslizar',{});
 function quita(){if(el){el.classList.remove('on');const x=el;setTimeout(()=>x.remove(),400);el=null}removeEventListener('scroll',alDeslizar)}
 function alDeslizar(){if(scrollY>60)quita()}
 function revisa(){quita();const h=location.hash||'#inicio';if(/^#monitor/.test(h)||document.body.classList.contains('mon-on'))return;
  const k=h.split('/').slice(0,3).join('/');if((vistos[k]||0)>=2)return;
  const resto=document.documentElement.scrollHeight-innerHeight-scrollY;if(resto<320||scrollY>40)return;
  vistos[k]=(vistos[k]||0)+1;store.set('deslizar',vistos);
  el=document.createElement('button');el.className='desliza';el.setAttribute('aria-label','Hay más contenido abajo');el.innerHTML='<span>Desliza para ver más</span><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
  el.onclick=()=>{window.scrollBy({top:innerHeight*.6,behavior:'smooth'});quita()};document.body.appendChild(el);requestAnimationFrame(()=>el&&el.classList.add('on'));
  addEventListener('scroll',alDeslizar,{passive:true});clearTimeout(T);T=setTimeout(quita,7000)}
 addEventListener('hashchange',()=>{quita();setTimeout(revisa,1300)});setTimeout(revisa,2200);
 return{revisa}})();

/* ---------- Caras del corazón: en la ficha del atlas y en el ritmo del día ---------- */
const Caras=(()=>{
 const CARA={II:'inf',III:'inf',aVF:'inf',I:'lat',aVL:'lat',V5:'latb',V6:'latb',V1:'sep',V2:'sep',V3:'ant',V4:'ant',aVR:'avr'};
 const nom=id=>({I:'DI',II:'DII',III:'DIII'})[id]||id;
 /* Dónde se reconoce mejor cada ritmo (no es una cara «dañada»: las arritmias se ven en todas las derivaciones) */
 function mejor(n){
  if(/Flutter/.test(n))return[['II','III','aVF','V1'],'Los dientes de sierra se ven mejor en la cara inferior (DII, DIII y aVF). En V1 las ondas de flutter suelen verse positivas y bien separadas.'];
  if(/Fibrilación auricular/.test(n))return[['V1','II'],'Las ondas f se buscan en V1 y en DII. La irregularidad de los QRS se comprueba en la tira larga de DII.'];
  if(/Fibrilación ventricular|Torsade|polimórfica/.test(n))return[[],'Es caótico en todas las derivaciones. Confírmalo en al menos dos derivaciones, revisa al paciente y descarta electrodos sueltos.'];
  if(/Asistolia/.test(n))return[['II'],'Confírmala en otra derivación y con más ganancia: una fibrilación ventricular fina puede parecer línea plana. Revisa también los cables.'];
  if(/Actividad eléctrica sin pulso|agónico/.test(n))return[['II'],'El trazo se lee en la tira de DII, pero el diagnóstico es clínico: hay actividad eléctrica y no hay pulso.'];
  if(/reentrada intranodal/.test(n))return[['II','III','aVF','V1'],'La onda P retrógrada cae al final del QRS: parece una S en la cara inferior (DII, DIII y aVF) y una r’ en V1.'];
  if(/reentrada auriculoventricular/.test(n))return[['II','III','aVF','V1'],'La onda P retrógrada aparece separada del QRS, sobre el segmento ST. Búscala en DII y en V1.'];
  if(/multifocal/.test(n))return[['II','V1'],'Hay tres o más formas distintas de onda P. Se comparan latido a latido en la tira de DII.'];
  if(/Taquicardia auricular|Extrasístoles auriculares/.test(n))return[['II','V1'],'La onda P tiene una forma distinta a la sinusal. Se compara en DII y en V1.'];
  if(/Taquicardia supraventricular/.test(n))return[['II','V1'],'Busca la onda P en DII y en V1. Si no se ve, puede estar escondida dentro del QRS.'];
  if(/ventricular|idioventricular|Bigeminismo|Trigeminismo/.test(n))return[['V1','V6','aVR','II'],'La forma del QRS ancho se analiza en V1 y V6. En la taquicardia de QRS ancho, aVR ayuda a distinguir la ventricular (algoritmo de Vereckei). La tira de DII muestra el patrón.'];
  if(/unión/.test(n))return[['II','III','aVF'],'Si se ve la onda P, es negativa en la cara inferior (DII, DIII y aVF), porque la aurícula se activa de abajo hacia arriba.'];
  if(/Bloqueo/.test(n))return[['II','V1'],'La relación entre ondas P y QRS se sigue en una tira larga de DII. En V1 también se ven bien las ondas P.'];
  return[['II','aVR'],'La onda P sinusal es positiva en DII y negativa en aVR. DII es la tira de ritmo.']}
 function abre(i){const r=RITMOS_PLANO[+i];if(!r||typeof LEC==='undefined'||!LEC.heartSVG)return;const[leads,tx]=mejor(r.n),T=LEC.TERR,caras=[...new Set(leads.map(l=>CARA[l]))];
  const filas=T.map(t=>`<button class="cz-f ${caras.includes(t.f)?'on':''}" data-f="${t.f}" style="--c:${t.c}"><b>${t.n}</b><span>${t.l.map(nom).join(', ')}</span></button>`).join('');
  sheet(`<div class="lec cz"><p class="date">Caras del corazón</p><h2>${r.n}</h2>
   <div class="cz-g"><div class="cz-h">${LEC.heartSVG()}</div><div class="cz-l">${filas}</div></div>
   <div class="cz-b"><p class="grp">Dónde se reconoce mejor</p><p>${leads.length?`<b>${leads.map(nom).join(', ')}.</b> `:'<b>En todas las derivaciones.</b> '}${tx}</p></div>
   <p class="muted small">Las arritmias no dañan una cara como el infarto: se ven en todas las derivaciones. Aquí se iluminan las caras donde este ritmo se reconoce mejor. Toca una cara para ver qué derivaciones la miran.</p>
   <button class="pill" id="sheetOk">Cerrar</button></div>`,null,true);
  const box=document.querySelector('#sheet .cz');if(!box)return;const pinta=on=>{box.querySelectorAll('.hf').forEach(g=>{const t=T.find(x=>x.f===g.dataset.f),o=on.includes(g.dataset.f);g.style.fill=o?t.c:'';g.classList.toggle('on',o)});box.querySelectorAll('.hfl text').forEach(t=>t.classList.toggle('on',on.includes(t.dataset.f)));box.querySelectorAll('.cz-f').forEach(b=>b.classList.toggle('on',on.includes(b.dataset.f)))};
  let sel=caras.slice();pinta(sel);const toca=f=>{sel=sel.length===1&&sel[0]===f?caras.slice():[f];pinta(sel)};
  box.querySelectorAll('.cz-f').forEach(b=>b.onclick=()=>toca(b.dataset.f));box.querySelectorAll('.hf').forEach(g=>g.addEventListener('click',()=>toca(g.dataset.f)))}
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-caras]');if(b){e.preventDefault();abre(b.dataset.caras)}});
 return{abre,mejor}})();

/* ---------- Cómo usar EKG: instrucciones completas de la app ---------- */
const Ayuda=(()=>{
 const S=[
  ['Todo es interactivo','help','#0071e3',`<p>Casi todo en EKG se toca: los dibujos, los trazos, los términos resaltados, las caras del corazón, los electrodos y las tarjetas. <b>Si algo tiene color, borde o una etiqueta azul que dice «Toca…», tócalo.</b> Las etiquetas desaparecen cuando ya usaste esa parte.</p><ul class="plan"><li>Cuando una pantalla sigue hacia abajo, aparece <b>«Desliza para ver más»</b> las primeras veces.</li><li>Puedes volver a ver todas las etiquetas con el botón de abajo.</li></ul><button class="pill ghost" onclick="Pistas.reiniciar();toast('Las etiquetas de «Toca» volverán a aparecer')">Volver a mostrar las etiquetas</button>`],
  ['Moverte por la app','arrow','#8668ff',`<ul class="plan"><li><b>Atrás</b> (arriba a la izquierda, en azul): regresa a la página anterior. Se queda fijo mientras bajas.</li><li>El <b>búho</b> de la barra superior te lleva al inicio.</li><li>En el monitor, cuando una ventana abre otra, <b>Atrás</b> regresa a la ventana anterior y la <b>X</b> las cierra todas.</li><li>El botón atrás del teléfono también funciona.</li><li>En la barra superior: la <b>lupa</b> busca ritmos, temas, casos, dosis y tus notas; el <b>sol o la luna</b> cambian entre modo claro y oscuro; el <b>cuadro</b> pone pantalla completa.</li></ul>`],
  ['El inicio','monitor','#00a1b3',`<ul class="plan"><li><b>Clima</b> de tu ciudad y <b>frase del día</b>: toca la frase para ver otra.</li><li><b>Ritmo del día:</b> un trazo nuevo cada día. Elige tu respuesta; si aciertas sube tu racha. Después puedes ver la ficha, las <b>caras del corazón</b> donde se reconoce mejor y abrirlo en el monitor. El botón <b>Compás</b> mide sobre el trazo.</li><li>Dos tarjetas grandes: <b>Aprender a leer el electrocardiograma</b> y <b>Monitor</b>.</li><li><b>Modo ahorro:</b> apaga el fondo animado para celulares sencillos.</li></ul>`],
  ['Aprender a leer','book','#0071e3',`<ul class="plan"><li><b>Fundamentos:</b> el papel, las 12 derivaciones y sus caras, la colocación de electrodos, cada onda del latido y los electrolitos en vivo. Arriba de cada tema hay pestañas: tócalas para pasar de una a otra.</li><li><b>Lectura en 7 pasos:</b> ritmo, frecuencia, eje, onda P y PR, QRS, ST y T, y QT, con calculadoras y comparadores.</li><li><b>Atlas de los 36 ritmos:</b> cada ficha tiene su trazo (tira o 12 derivaciones), criterios, clínica y conducta, las <b>caras del corazón</b> y el botón <b>Verlo en el monitor</b>.</li><li><b>Casos clínicos</b> de lectura y de guardia, con decisiones por etapas.</li><li><b>Práctica:</b> rápida, examen, contrarreloj, guardia nocturna, tarjetas y examen tipo ENARM (Examen Nacional de Aspirantes a Residencias Médicas).</li><li><b>Mi progreso</b>, <b>Repaso de mis errores</b>, <b>Comparador de ritmos</b> y <b>Bibliografía</b>.</li></ul>`],
  ['Cuestionarios, examen y glosario','quiz','#8668ff',`<ul class="plan"><li>Al final de cada tema hay un <b>cuestionario de 10 preguntas</b>, elegidas al azar de un banco de unas 20. No tiene tiempo ni bloquea nada.</li><li>Contesta las 10 (puedes regresar y cambiar tus respuestas) y toca <b>Ver calificación</b>: verás cuál era la correcta, por qué y de qué fuente sale.</li><li>Lo que falles regresa en tu <b>Repaso de mis errores</b> a los 1, 3, 7, 14 y 30 días.</li><li>El <b>examen general</b> mezcla preguntas de todos los temas: un minuto por pregunta, sin pistas, y se entrega solo si se acaba el tiempo.</li><li>Todos están en Aprender, en <b>Cuestionarios y examen</b>.</li><li>En las lecturas, las palabras <b>subrayadas con puntos</b> abren su definición. El <b>Glosario</b> tiene todos los términos con buscador.</li></ul>`],
  ['Mi avance y ajustes','avance','#03aa49',`<ul class="plan"><li><b>Mi avance</b> (en el inicio y en el menú) junta todo: cuánto has leído, tus cuestionarios, los ritmos, los escenarios del monitor, tu constancia y <b>lo que más te cuesta</b>, con un botón para repasarlo.</li><li><b>Tamaño de letra</b> (en el menú, «Perfil y ajustes»): normal, grande o muy grande. El monitor conserva su tamaño para que quepan los cuatro canales.</li><li>El <b>comparador de ritmos</b> se abre desde cualquier ficha del atlas, con «Comparar con otro ritmo»: los dos trazos van sincronizados y abajo están sus diferencias medidas.</li></ul>`],
  ['Cómo se lee cada tema','steps','#ff9f0a',`<ul class="plan"><li>Primero viene la información, como en el libro, y abajo los dibujos.</li><li>Los <b>términos resaltados</b> (como «cara lateral») se tocan: se ilumina esa parte del dibujo.</li><li>Los apartados con flecha se abren y se cierran al tocarlos.</li><li><b>Ampliar</b> abre el trazo en grande con su compás.</li><li>Los números entre corchetes llevan a la bibliografía.</li><li>Cada tema tiene <b>favoritos y notas</b>; entran en tu respaldo.</li></ul>`],
  ['El compás','compas','#0a84ff',`<ul class="plan"><li>Toca <b>Compás</b> sobre cualquier trazo. Arrastra las dos líneas hasta lo que quieres medir: R–R, PR, QRS, QT o voltaje.</li><li>Te da los milisegundos, la frecuencia o los milímetros. En el monitor pausa todo mientras mides.</li></ul>`],
  ['Monitor','monitor','#00a1b3',`<ul class="plan"><li>Un monitor desfibrilador para practicar: 36 ritmos, desfibrilador, marcapasos, medicamentos, bomba de infusión, vía aérea, laboratorios y 30 escenarios.</li><li>Al elegir un escenario, el monitor <b>espera</b>: lee la presentación y toca <b>Iniciar el caso</b> cuando estés listo.</li><li><b>Modo examen:</b> actívalo arriba de la lista de escenarios. La enfermera no avisa ni orienta, no hay dosis sugeridas ni pistas, y el puntaje aparece al terminar.</li><li><b>Repaso del escenario:</b> al terminar, toca «Ver el repaso»: una línea de tiempo con lo que hiciste, contra el algoritmo, con un puntaje de 0 a 100.</li><li><b>Órdenes al equipo:</b> un panel por grupos; el botón <b>?</b> explica cada orden.</li><li><b>Panel de instructor:</b> nada cambia hasta tocar <b>Aplicar cambios</b>; luego hay una cuenta de 3 segundos que también ve el alumno.</li></ul><div class="qbar"><a class="pill ghost" href="#instructivo">Instructivo completo del monitor</a><button class="pill ghost" onclick="Ayuda.guia()">Guía de órdenes al equipo</button></div>`],
  ['Sin internet y en tu teléfono','phone','#03aa49',`<ul class="plan"><li>EKG funciona <b>sin internet</b> después de abrirla una vez. El clima es lo único que necesita conexión.</li><li>Instálala desde el navegador («Agregar a la pantalla de inicio») para abrirla como aplicación.</li><li>Cuando hay una versión nueva, la pestañita <b>Nueva actualización</b> te avisa y te dice qué cambió.</li><li>En <b>Mi progreso</b> puedes guardar un respaldo de tu avance en un archivo.</li></ul>`]];
 function vista(){return`<a class="back rise" href="#inicio">${svgI('back',18)}Inicio</a>
  <h1 class="rise" style="--i:1">Cómo usar EKG</h1>
  <p class="lead rise" style="--i:2">Todo lo que puedes hacer en la aplicación, en un solo lugar.</p>
  <div class="guide">${S.map(([t,ic,c,h],i)=>`<section class="glass gsec rise" style="--i:${i+3};--c:${c}"><div class="gh"><span class="ic">${svgI(I[ic]?ic:'help',22)}</span><h3>${t}</h3></div>${h}</section>`).join('')}</div>`}
 function guia(){sheet(`<div class="go-sheet"><p class="date">Monitor</p><h2>Guía de órdenes al equipo</h2>${GUIA_ORD}<button class="pill" id="sheetOk">Cerrar</button></div>`,null,true)}
 return{vista,guia}})();
if(!I.compas)I.compas='<circle cx="12" cy="5" r="2"/><path d="M11 7L6 21M13 7l5 14M8 15h8"/>';
/* Si la app abrió directo en #ayuda antes de cargar este archivo, se vuelve a dibujar */
if(/^#ayuda/.test(location.hash)&&typeof route==='function')setTimeout(route,0);

/* Versión 2.1: cuestionarios por tema, examen general, glosario, Mi avance, tamaño de letra y comparador sincronizado.
   Datos: v21-preguntas.js (QB, QTEMAS) y v21-glosario.js (GLOS).
   Claves nuevas en el dispositivo: ekg_cuest (cuestionarios y exámenes) y ekg_letra (tamaño de letra).
   Cobro (cuando exista): los cuestionarios siguen a su tema (gratis hasta Derivaciones: QTEMAS[].gratis); el examen general y las estadísticas completas de Mi avance son de pago (V21.COBRO). Hoy no se bloquea nada. */
const V21=(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const mezcla=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a};
const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const hoy=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const COBRO={cuestionarios:'sigue al tema',examen:'pago',avanceCompleto:'pago'};
const I_=(n,s)=>typeof svgI==='function'?svgI(n,s):'';
I.quiz='<path d="M9 11l2 2 4-4"/><rect x="4" y="3" width="16" height="18" rx="3"/><path d="M8 17h8"/>';
I.abc='<path d="M4 19l4-12 4 12M5.5 15h5"/><path d="M15 7h3a2 2 0 0 1 0 4h-3zM15 11h3.5a2 2 0 0 1 0 4H15z"/>';
I.textsize='<path d="M3 19l4.5-12L12 19M4.6 15h5.8"/><path d="M14 19l3.5-9 3.5 9M15.2 16h4.6"/>';
I.avance='<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>';

/* ---------- Datos y guardado ---------- */
const K='cuest';
const get=()=>{const o=store.get(K,null)||{};o.t=o.t||{};o.ex=o.ex||[];o.q=o.q||{};return o};
const put=o=>store.set(K,o);
const tema=id=>QTEMAS.find(t=>t.id===id);
const preg=qid=>{const[t,n]=qid.split('-');const q=(QB[t]||[])[+n];if(!q)return null;return{id:qid,t,p:q[0],ok:q[1],o:[q[1],q[2],q[3],q[4]],e:q[5],r:q[6]}};
const banco=t=>(QB[t]||[]).map((_,i)=>preg(t+'-'+i));
const refHTML=k=>typeof LIBRO!=='undefined'&&LIBRO.REF[k]?LIBRO.refHTML(k):'';
const ruta=t=>{if(t.h)return t.h;const i=typeof RITMOS_PLANO!=='undefined'?RITMOS_PLANO.findIndex(r=>r.g===t.grupo):-1;return i>=0?'#aprender/atlas/'+i:'#aprender/atlas'};
const mejor=id=>(get().t[id]||{}).best;
const anillo=(p,sz=44,cls='')=>{const C=2*Math.PI*17,v=p==null?0:p;return`<svg class="v21-ring ${cls}${p==null?' vacio':v>=80?' ok':v>=60?' mid':' bad'}" width="${sz}" height="${sz}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="17"/><circle class="a" cx="20" cy="20" r="17" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-v/100)}"/><text x="20" y="24.5">${p==null?'–':v}</text></svg>`};
/* Registra cada respuesta para Mi avance y el repaso */
function anota(lista){const o=get();lista.forEach(({q,bien})=>{const x=o.q[q.id]||[0,0];x[0]++;if(bien)x[1]++;o.q[q.id]=x});put(o);
 if(typeof EX!=='undefined'&&EX.REP)lista.forEach(({q,bien})=>{try{bien?EX.REP.acierto('q:'+q.id):EX.REP.fallo('q:'+q.id)}catch(e){}});
 try{Stats.visita()}catch(e){}}

/* ---------- Motor de preguntas (cuestionario, repaso y examen) ---------- */
/* o: {el, titulo, sub, qs, tiempo (segundos) , volver:[href,texto], fin(res)} */
function juego(o){const N=o.qs.length,R=o.qs.map(q=>({q,ops:mezcla(q.o),sel:null}));let i=0,fin=false,tq=null,lim=o.tiempo?Date.now()+o.tiempo*1000:0;const el=o.el;
 const hdr=()=>`<a class="back rise" href="${o.volver[0]}">${I_('back',18)}${o.volver[1]}</a><div class="sec-head" style="margin-bottom:12px"><p class="eyebrow">${esc(o.sub)}</p><h2 style="margin:0">${esc(o.titulo)}</h2></div>`;
 const puntos=()=>`<div class="v21-dots" role="tablist" aria-label="Preguntas">${R.map((x,k)=>`<button class="${k===i?'on':''}${x.sel!=null?' resp':''}" data-k="${k}" aria-label="Pregunta ${k+1}${x.sel!=null?', contestada':''}">${k+1}</button>`).join('')}</div>`;
 const reloj=()=>{if(!lim)return'';const s=Math.max(0,Math.round((lim-Date.now())/1000));return`<span class="ltag v21-reloj${s<=60?' poco':''}" id="v21T">${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}</span>`};
 function pinta(){const x=R[i],res=R.filter(r=>r.sel!=null).length;
  el.innerHTML=`<div class="lec v21">${hdr()}<div class="qbar"><span class="ltag">${i+1} de ${N}</span><span class="ltag">${res} contestadas</span>${reloj()}</div>${puntos()}
  <div class="lcard v21-q"><h3 class="v21-p">${esc(x.q.p)}</h3><div class="opts">${x.ops.map((t,j)=>`<button class="opt${x.sel===j?' sel':''}" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${esc(t)}</span></button>`).join('')}</div>
  <p class="muted small v21-nota">${o.tiempo?'Sin pistas. Puedes cambiar tus respuestas hasta entregar.':'La calificación y las explicaciones aparecen al final. Puedes cambiar tu respuesta.'}</p></div>
  <div class="actions v21-nav">${i>0?'<button class="btn" id="v21Ant">‹ Anterior</button>':''}${i<N-1?`<button class="btn primary" id="v21Sig">Siguiente ›</button>`:''}<button class="btn ${i===N-1?'primary':''}" id="v21Fin">${o.tiempo?'Entregar':'Ver calificación'}</button></div></div>`;
  $$('.opt',el).forEach(b=>b.onclick=()=>{x.sel=+b.dataset.j;$$('.opt',el).forEach(c=>c.classList.toggle('sel',c===b));const d=$(`.v21-dots [data-k="${i}"]`,el);if(d)d.classList.add('resp');const rc=$('.qbar .ltag:nth-child(2)',el);if(rc)rc.textContent=R.filter(r=>r.sel!=null).length+' contestadas';
   if(i<N-1&&!o.tiempo)setTimeout(()=>{if(!fin&&R[i]===x){i++;pinta();arriba()}},380)});
  $$('.v21-dots button',el).forEach(b=>b.onclick=()=>{i=+b.dataset.k;pinta()});
  const a=$('#v21Ant'),s=$('#v21Sig');if(a)a.onclick=()=>{i--;pinta()};if(s)s.onclick=()=>{i++;pinta();arriba()};
  const fb=$('#v21Fin');fb.onclick=()=>{const f=R.filter(r=>r.sel==null).length;if(f&&!fb.dataset.ya){fb.dataset.ya=1;fb.classList.add('primary');fb.textContent=`${f===1?'Falta 1':'Faltan '+f}: toca otra vez para ${o.tiempo?'entregar':'terminar'}`;return}termina()}}
 const arriba=()=>{const q=$('.v21-q',el);if(q&&q.getBoundingClientRect().top<70)window.scrollTo({top:scrollY+q.getBoundingClientRect().top-90,behavior:'smooth'})};
 function termina(){if(fin)return;fin=true;clearInterval(tq);const lista=R.map(x=>({q:x.q,elegida:x.sel==null?null:x.ops[x.sel],bien:x.sel!=null&&x.ops[x.sel]===x.q.ok}));anota(lista);
  const ok=lista.filter(x=>x.bien).length,pct=Math.round(ok/N*100);o.fin&&o.fin({ok,pct,lista});resultado(lista,ok,pct)}
 function resultado(lista,ok,pct){const msg=pct>=90?'Excelente: dominas el tema.':pct>=80?'Muy bien. Repasa las que fallaste.':pct>=60?'Vas bien. Lee otra vez los apartados de las que fallaste.':'Vuelve a leer el tema y repite el cuestionario.';
  el.innerHTML=`<div class="lec v21">${hdr()}<div class="lcard v21-res rise"><div class="v21-res-top">${anillo(pct,96,'grande')}<div><p class="eyebrow" style="margin:0">Calificación</p><h3 style="margin:2px 0 6px">${ok} de ${N} correctas</h3><p class="muted" style="margin:0">${msg}${lista.some(x=>!x.bien)?' Las que fallaste ya están en tu Repaso de mis errores.':''}</p></div></div>${o.extra?o.extra(lista):''}</div>
  <div class="lcard"><h4>Revisión, pregunta por pregunta</h4><ol class="v21-rev">${lista.map((x,k)=>`<li class="${x.bien?'ok':'bad'}"><p class="v21-rp"><b>${k+1}.</b> ${esc(x.q.p)}</p>
   ${x.bien?`<p class="v21-tu ok">✓ ${esc(x.q.ok)}</p>`:`<p class="v21-tu bad">✗ ${x.elegida==null?'Sin contestar':esc(x.elegida)}</p><p class="v21-tu ok">Correcta: ${esc(x.q.ok)}</p>`}
   <p class="v21-ex">${esc(x.q.e)}</p>${refHTML(x.q.r)?`<p class="v21-fu"><span>Fuente:</span> ${refHTML(x.q.r)}</p>`:''}${o.tema?'':`<p class="v21-fu"><a href="${ruta(tema(x.q.t))}">Estudiar: ${esc(tema(x.q.t).t)} ›</a></p>`}</li>`).join('')}</ol></div>
  <div class="actions">${o.otra?`<button class="btn primary" id="v21Otra">${o.otraTx||'Otra vez'}</button>`:''}${o.tema?`<a class="btn" href="${ruta(o.tema)}">Leer el tema</a>`:''}<a class="btn" href="#aprender/errores">Repaso de mis errores</a><a class="btn" href="#aprender/cuestionarios">Todos los cuestionarios</a></div></div>`;
  const b=$('#v21Otra');if(b)b.onclick=o.otra;window.scrollTo(0,0)}
 if(lim){tq=setInterval(()=>{if(!el.isConnected){clearInterval(tq);return}const t=$('#v21T',el);if(Date.now()>=lim){toast('Se acabó el tiempo: el examen se entregó solo',3200);termina();return}if(t){const s=Math.max(0,Math.round((lim-Date.now())/1000));t.textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');t.classList.toggle('poco',s<=60)}},500)}
 pinta()}

/* ---------- Cuestionario de un tema ---------- */
function vCuest(el,id){if(id==='repaso')return vRepaso(el);const t=tema(id);if(!t){vHub(el);return}const B=banco(id),x=get().t[id]||{};
 el.innerHTML=`<div class="lec v21"><a class="back rise" href="${ruta(t)}">${I_('back',18)}${esc(t.t)}</a>
 <div class="lcard v21-intro rise" style="--i:1"><div class="v21-ic">${I_('quiz',30)}</div><p class="eyebrow">${esc(t.s)} · Cuestionario del tema</p><h2>${esc(t.t)}</h2>
 <ul class="v21-reglas"><li><b>10 preguntas</b> al azar de un banco de ${B.length}: cada intento es distinto.</li><li>Sin tiempo y sin bloqueos: puedes hacerlo cuantas veces quieras.</li><li>La calificación y la explicación de cada respuesta, con su fuente, aparecen <b>al final</b>.</li><li>Lo que falles pasa a tu <b>Repaso de mis errores</b>.</li></ul>
 ${x.n?`<p class="muted">Tu mejor calificación: <b>${x.best} %</b> · ${x.n} ${x.n===1?'intento':'intentos'}</p>`:''}
 <div class="actions"><button class="btn primary" id="v21Go">Empezar</button><a class="btn" href="${ruta(t)}">Leer el tema primero</a></div></div></div>`;
 $('#v21Go').onclick=()=>jugar(el,t)}
function jugar(el,t){const B=banco(t.id),o=get(),vis=o.q;
 /* Primero las que nunca ha visto o más falla: así el banco completo sale en pocos intentos */
 const peso=q=>{const v=vis[q.id];return v?(v[1]/v[0])+Math.random()*.6:-1+Math.random()*.6};
 const qs=mezcla(B.slice().sort((a,b)=>peso(a)-peso(b)).slice(0,10));
 juego({el,titulo:t.t,sub:t.s+' · Cuestionario',qs,volver:[ruta(t),t.t],tema:t,otra:()=>jugar(el,t),otraTx:'Otras 10 preguntas',
  fin:({pct})=>{const g=get(),x=g.t[t.id]||{best:0,n:0,h:[]};x.best=Math.max(x.best||0,pct);x.last=pct;x.n=(x.n||0)+1;x.h=(x.h||[]).concat([[hoy(),pct]]).slice(-20);g.t[t.id]=x;put(g)}})}

/* Preguntas que tocan hoy en el Repaso de mis errores */
const pendientes=()=>typeof EX!=='undefined'&&EX.REP?EX.REP.hoy().filter(x=>x.k.startsWith('q:')).map(x=>preg(x.k.slice(2))).filter(Boolean):[];
function vRepaso(el){const P=pendientes();
 if(!P.length){el.innerHTML=`<div class="lec v21"><a class="back rise" href="#aprender/errores">${I_('back',18)}Repaso de mis errores</a><div class="lcard v21-intro"><h2>Vas al día</h2><p class="muted">Hoy no te toca repasar ninguna pregunta. Las que falles en los cuestionarios regresan en 1, 3, 7, 14 y 30 días.</p><div class="actions"><a class="btn primary" href="#aprender/cuestionarios">Ir a los cuestionarios</a></div></div></div>`;return}
 juego({el,titulo:'Preguntas para repasar hoy',sub:'Repaso de mis errores',qs:mezcla(P).slice(0,15),volver:['#aprender/errores','Repaso de mis errores']})}

/* ---------- Todos los cuestionarios ---------- */
function vHub(el){const o=get(),secs=[...new Set(QTEMAS.map(t=>t.s))],P=pendientes().length,ex=o.ex,mx=ex.length?Math.max(...ex.map(x=>x.pct)):null,hechos=QTEMAS.filter(t=>o.t[t.id]).length;
 el.innerHTML=`<a class="back rise" href="#aprender">${I_('back',18)}Aprender a leer</a>
 <div class="pg-head h1"><div class="pg-txt"><h1 class="rise" style="--i:1">Cuestionarios y examen</h1><p class="lead rise" style="--i:2">Diez preguntas al final de cada tema, con su explicación y su fuente. Llevas ${hechos} de ${QTEMAS.length} temas.</p></div></div>
 <div class="lec v21" style="margin-top:18px">
 <a class="lcard v21-exa rise" style="--i:3" href="#aprender/examen"><div class="v21-exa-ic">${I_('clock',28)}</div><div><p class="eyebrow" style="margin:0">Modo examen</p><h3 style="margin:2px 0 4px">Examen general</h3><p class="muted small" style="margin:0">Preguntas de todos los temas, con tiempo y sin pistas.${mx!=null?` Tu mejor: <b>${mx} %</b>.`:''}</p></div><span class="go">${I_('arrow',18)}</span></a>
 ${P?`<a class="lcard v21-exa rise" style="--i:4;--c:#ff9f0a" href="#aprender/cuestionario/repaso"><div class="v21-exa-ic">${I_('repeat',26)}</div><div><p class="eyebrow" style="margin:0;color:#ff9f0a">Repaso de mis errores</p><h3 style="margin:2px 0 4px">${P} ${P===1?'pregunta toca':'preguntas tocan'} hoy</h3><p class="muted small" style="margin:0">Las que fallaste regresan justo antes de que se te olviden.</p></div><span class="go">${I_('arrow',18)}</span></a>`:''}
 ${secs.map((s,k)=>`<p class="date" style="margin:24px 0 10px">${s}</p><div class="v21-lista">${QTEMAS.filter(t=>t.s===s).map(t=>{const x=o.t[t.id];return`<a class="glass v21-fila rise" style="--i:${k+5}" href="#aprender/cuestionario/${t.id}">${anillo(x?x.best:null)}<span class="atx"><b>${esc(t.t)}</b><small>${QB[t.id].length} preguntas en el banco${x?` · ${x.n} ${x.n===1?'intento':'intentos'} · último ${x.last} %`:' · sin intentos'}</small></span><span class="go">${I_('arrow',16)}</span></a>`}).join('')}</div>`).join('')}
 </div>`}

/* ---------- Examen general ---------- */
function vExamen(el){const o=get(),ex=o.ex.slice(-5).reverse();
 el.innerHTML=`<div class="lec v21"><a class="back rise" href="#aprender/cuestionarios">${I_('back',18)}Cuestionarios y examen</a>
 <div class="lcard v21-intro rise" style="--i:1"><div class="v21-ic" style="--c:#ff375f">${I_('clock',30)}</div><p class="eyebrow">Modo examen</p><h2>Examen general</h2>
 <ul class="v21-reglas"><li>Preguntas mezcladas de los ${QTEMAS.length} temas: fundamentos, los 7 pasos, el atlas, variantes, marcapasos y algoritmos.</li><li><b>Un minuto por pregunta</b>. Si se acaba el tiempo, se entrega solo.</li><li><b>Sin pistas</b>: no sabrás si acertaste hasta entregar.</li><li>Al final verás tu calificación por sección y la explicación de cada pregunta. Lo que falles pasa a tu Repaso de mis errores.</li></ul>
 <p class="eyebrow" style="margin-top:14px">¿Cuántas preguntas?</p><div class="chips" id="v21N"><button class="chip" data-n="20">20 preguntas · 20 minutos</button><button class="chip on" data-n="40">40 preguntas · 40 minutos</button><button class="chip" data-n="60">60 preguntas · 60 minutos</button></div>
 <div class="actions"><button class="btn primary" id="v21Go">Empezar el examen</button></div></div>
 ${ex.length?`<div class="lcard"><h4>Tus últimos exámenes</h4><ul class="res-list">${ex.map(x=>`<li><span>${new Date(x.d).toLocaleDateString('es-MX',{day:'numeric',month:'short'})} · ${x.n} preguntas</span><span class="st ${x.pct>=80?'ok':x.pct>=60?'':'bad'}">${x.pct} %</span></li>`).join('')}</ul></div>`:''}</div>`;
 let n=40;$$('#v21N .chip').forEach(b=>b.onclick=()=>{n=+b.dataset.n;$$('#v21N .chip').forEach(c=>c.classList.toggle('on',c===b))});
 $('#v21Go').onclick=()=>examen(el,n)}
function examen(el,n){/* Reparte las preguntas entre todos los temas, de forma pareja */
 const porT=QTEMAS.map(t=>mezcla(banco(t.id)));let qs=[],k=0;while(qs.length<n){const l=porT[k%porT.length];if(l.length)qs.push(l.pop());k++;if(k>5000)break}qs=mezcla(qs);const t0=Date.now();
 juego({el,titulo:'Examen general',sub:'Modo examen · '+n+' preguntas',qs,tiempo:n*60,volver:['#aprender/examen','Examen general'],otra:()=>vExamen(el),otraTx:'Otro examen',
  extra:lista=>{const S={};lista.forEach(x=>{const s=tema(x.q.t).s;(S[s]=S[s]||[0,0])[0]++;if(x.bien)S[s][1]++});return`<div class="v21-secs">${Object.entries(S).map(([s,[a,b]])=>{const p=Math.round(b/a*100);return`<div class="v21-sec"><span>${esc(s)}</span><i><b style="width:${p}%" class="${p>=80?'ok':p>=60?'mid':'bad'}"></b></i><em>${b} de ${a}</em></div>`}).join('')}</div>`},
  fin:({pct})=>{const g=get();g.ex.push({d:Date.now(),n,pct,min:Math.round((Date.now()-t0)/60000)});g.ex=g.ex.slice(-30);put(g)}})}

/* ---------- Tarjeta del cuestionario al final de cada tema ---------- */
function tarjeta(t){const x=get().t[t.id];return`<div class="lcard v21-tarj" data-v21="${t.id}"><div class="v21-tarj-ic">${I_('quiz',26)}</div><div class="v21-tarj-tx"><p class="eyebrow" style="margin:0">Cuestionario del tema</p><h4 style="margin:2px 0 4px">${esc(t.t)}: 10 preguntas</h4><p class="muted small" style="margin:0">${x?`Tu mejor calificación: <b>${x.best} %</b>.`:'¿Ya lo leíste? Comprueba lo que aprendiste.'}</p></div><a class="btn primary" href="#aprender/cuestionario/${t.id}">${x?'Repetir':'Empezar'}</a></div>`}
function insertaTarjeta(el,parts){const[sec,a]=parts;let t=null;
 if(sec==='fundamentos'||sec==='pasos'){const L=$('.libro[data-cap]',el);if(L)t=QTEMAS.find(x=>x.cap===L.dataset.cap)}
 else if(sec==='atlas'&&a!=null&&a!==''){const r=RITMOS_PLANO[+a];if(r)t=QTEMAS.find(x=>x.grupo===r.g)}
 else if(sec==='variantes')t=tema('o1');else if(sec==='marcapasos'&&(a==null||a===''))t=tema('o2');else if(sec==='algoritmos')t=tema('o3');
 if(!t||$('.v21-tarj',el))return;const f=$('.lfoot',el),h=tarjeta(t);
 if(f)f.insertAdjacentHTML('beforebegin',h);else{const l=$$('.lec',el).pop()||el;l.insertAdjacentHTML('beforeend',h)}}
/* En la lista del atlas: un botón de cuestionario debajo de cada grupo */
function atlasLista(el){const L=$('#alist',el);if(!L)return;const pon=()=>{$$('p.date',L).forEach(p=>{const t=QTEMAS.find(x=>x.grupo===p.textContent.trim());const l=p.nextElementSibling;if(t&&l&&!(l.nextElementSibling&&l.nextElementSibling.classList.contains('v21-ag')))l.insertAdjacentHTML('afterend',`<a class="v21-ag" href="#aprender/cuestionario/${t.id}">${I_('quiz',18)}<span>Cuestionario: ${esc(t.t.toLowerCase())}</span>${mejor(t.id)!=null?`<em>${mejor(t.id)} %</em>`:''}</a>`)})};pon();new MutationObserver(pon).observe(L,{childList:true})}

/* ---------- Glosario ---------- */
const GL=()=>(window.GLOS||[]).map(([t,d,h,r,al])=>({t,d,h,r,al:al?al.split('|'):[],slug:norm(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')})).sort((a,b)=>a.t.localeCompare(b.t,'es'));
const destino=h=>{if(!h)return'';if(h[0]==='@'){const i=typeof RITMOS_PLANO!=='undefined'?RITMOS_PLANO.findIndex(r=>r.n===h.slice(1)):-1;return i>=0?'#aprender/atlas/'+i:'#aprender/atlas'}return h};
const nomDestino=h=>{if(!h)return'';if(h[0]==='@')return h.slice(1);const p=h.slice(1).split('/');if(p[0]==='monitor')return'Monitor';if(p[0]!=='aprender')return'';
 try{if(p[1]==='fundamentos')return LEC.FUND[+p[2]].t;if(p[1]==='pasos')return LEC.PASOS[+p[2]].t.replace(/^\d+\. /,'');if(p[1]==='algoritmos')return p[2]&&V14.ALG[p[2]]?V14.ALG[p[2]].t:'Algoritmos de urgencia';const s=APRENDER.find(x=>x.id===p[1]);if(s)return s.t;if(p[1]==='variantes')return'Variantes normales';if(p[1]==='marcapasos')return'Marcapasos definitivo'}catch(e){}return''};
function vGlosario(el,sel){const L=GL(),letras=[...new Set(L.map(x=>norm(x.t)[0].toUpperCase()))];
 el.innerHTML=`<a class="back rise" href="#aprender">${I_('back',18)}Aprender a leer</a>
 <div class="pg-head h1"><div class="pg-txt"><h1 class="rise" style="--i:1">Glosario</h1><p class="lead rise" style="--i:2">${L.length} términos de la aplicación, explicados en pocas palabras, con su fuente y dónde estudiarlos.</p></div></div>
 <div class="lec v21" style="margin-top:16px"><div class="srch rise" style="--i:3"><input id="glQ" type="search" placeholder="Buscar un término (por ejemplo, Wellens o punto J)" autocomplete="off"></div>
 <div class="v21-abc rise" style="--i:4">${letras.map(l=>`<button data-l="${l}">${l}</button>`).join('')}</div><div id="glL"></div></div>`;
 const pinta=()=>{const q=norm($('#glQ').value.trim());const rk=x=>{const t=norm(x.t);return t.startsWith(q)?0:t.includes(q)?1:x.al.some(a=>norm(a).includes(q))?2:norm(x.d).includes(q)?3:9};const it=q?L.filter(x=>rk(x)<9).sort((a,b)=>rk(a)-rk(b)):L;let ult='';
  $('#glL').innerHTML=it.length?it.map(x=>{const l=norm(x.t)[0].toUpperCase(),cab=!q&&l!==ult?(ult=l,`<p class="date v21-let" id="glL-${l}">${l}</p>`):'';const h=destino(x.h);
   return`${cab}<div class="lcard v21-gl" id="gl-${x.slug}"><h4>${esc(x.t)}${x.al.length?` <small class="muted">(${x.al.map(esc).join(', ')})</small>`:''}</h4><p>${esc(x.d)}</p><p class="v21-fu">${h?`<a href="${h}">Estudiarlo${nomDestino(x.h)?': '+esc(nomDestino(x.h)):''} ›</a>`:''}${refHTML(x.r)?`<span class="v21-src"><span>Fuente:</span> ${refHTML(x.r)}</span>`:''}</p></div>`}).join(''):'<p class="lead">No hay términos con esa palabra. Prueba con el buscador general (la lupa de arriba).</p>'};
 $('#glQ').oninput=pinta;pinta();
 $$('.v21-abc button',el).forEach(b=>b.onclick=()=>{$('#glQ').value='';pinta();const t=$('#glL-'+b.dataset.l);if(t)window.scrollTo({top:scrollY+t.getBoundingClientRect().top-90,behavior:'smooth'})});
 if(sel)setTimeout(()=>{const c=$('#gl-'+sel);if(c){window.scrollTo({top:scrollY+c.getBoundingClientRect().top-100,behavior:'smooth'});c.classList.add('v21-luz')}},250)}

/* Términos del glosario dentro de las lecturas: se subrayan y al tocarlos explican qué significan */
const NO_LIGAR=new Set(['derivacion','derivaciones','auricula','auriculas','taquicardia','bradicardia','electrolitos','electrolitos','frecuencia cardiaca','escape','extrasistole','extrasistoles','isquemia','repolarizacion','precordiales','marcapasos','hipotermia','joules','joule','espejo','calibracion','concordancia','captura','fusion','delta','magnesio','supraventricular','transicion','eje','eje electrico','reentrada','st','pr','qt','rr','qrs','qtc','jt','wpw','aesp','his','v4r','onda p','onda t','onda q','complejo qrs','segmento st','intervalo pr','intervalo qt','espicula','espiga','artefacto','artefactos','digoxina','atropina','adrenalina','epinefrina','amiodarona','adenosina','asistolia','velocidad del papel','torsade','torsades']);
let RX=null,MAPA=null;
function patron(){if(RX)return RX;MAPA=new Map();const fs=[];GL().forEach(x=>{[x.t,...x.al].forEach(f=>{const n=norm(f);if(f.length<5||NO_LIGAR.has(n)||MAPA.has(n))return;MAPA.set(n,x);fs.push(f)})});
 fs.sort((a,b)=>b.length-a.length);const e=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');RX=new RegExp('(?<![\\p{L}\\d])('+fs.map(e).join('|')+')(?![\\p{L}\\d])','giu');return RX}
function liga(root){if(!window.GLOS)return;$$('.libro',root).forEach(L=>{if(L.dataset.v21gl)return;L.dataset.v21gl=1;const rx=patron(),usados=new Set(),cap=L.dataset.cap||'';let n=0;
  const w=document.createTreeWalker(L,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentElement;if(!p||p.closest('a,button,.lb-tm,.lb-h,.refs,h3,h4,h5,.v21-gt,summary,.lb-q,figure,svg'))return NodeFilter.FILTER_REJECT;return t.nodeValue.trim().length>3?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT}});
  const nodos=[];while(w.nextNode())nodos.push(w.currentNode);
  nodos.forEach(t=>{if(n>=24)return;const s=t.nodeValue;rx.lastIndex=0;let m,ult=0,frag=null;
   while((m=rx.exec(s))&&n<24){const x=MAPA.get(norm(m[1]));if(!x||usados.has(x.slug)||(cap&&destino(x.h)===location.hash))continue;usados.add(x.slug);n++;
    frag=frag||document.createDocumentFragment();frag.appendChild(document.createTextNode(s.slice(ult,m.index)));const sp=document.createElement('span');sp.className='v21-gt';sp.tabIndex=0;sp.setAttribute('role','button');sp.dataset.gl=x.slug;sp.textContent=m[1];frag.appendChild(sp);ult=m.index+m[1].length}
   if(frag){frag.appendChild(document.createTextNode(s.slice(ult)));t.parentNode.replaceChild(frag,t)}})})}
let pop=null;
function cierraPop(){if(pop){pop.remove();pop=null}}
function abrePop(sp){cierraPop();const x=GL().find(g=>g.slug===sp.dataset.gl);if(!x)return;const h=destino(x.h);
 pop=document.createElement('div');pop.className='v21-pop';pop.setAttribute('role','dialog');pop.setAttribute('aria-label',x.t);
 pop.innerHTML=`<button class="v21-pop-x" aria-label="Cerrar">×</button><p class="v21-pop-t">${esc(x.t)}</p><p class="v21-pop-d">${esc(x.d)}</p><div class="v21-pop-b"><a href="#aprender/glosario/${x.slug}">Ver en el glosario</a>${h&&h!==location.hash?`<a href="${h}">Estudiarlo ›</a>`:''}</div>`;
 document.body.appendChild(pop);const r=sp.getBoundingClientRect(),pw=Math.min(340,innerWidth-24),ph=pop.offsetHeight;let x0=Math.min(Math.max(12,r.left+r.width/2-pw/2),innerWidth-pw-12),y0=r.bottom+10;if(y0+ph>innerHeight-12)y0=Math.max(12,r.top-ph-10);
 pop.style.width=pw+'px';pop.style.left=x0+'px';pop.style.top=y0+'px';requestAnimationFrame(()=>pop&&pop.classList.add('on'));$('.v21-pop-x',pop).onclick=cierraPop;$$('a',pop).forEach(a=>a.addEventListener('click',cierraPop))}
document.addEventListener('click',e=>{const sp=e.target.closest&&e.target.closest('.v21-gt');if(sp){e.preventDefault();e.stopPropagation();abrePop(sp);return}if(pop&&!e.target.closest('.v21-pop'))cierraPop()},true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')cierraPop();const sp=e.target.closest&&e.target.closest('.v21-gt');if(sp&&(e.key==='Enter'||e.key===' ')){e.preventDefault();abrePop(sp)}});
addEventListener('scroll',()=>{if(pop)cierraPop()},{passive:true});addEventListener('hashchange',cierraPop);

/* ---------- Mi avance ---------- */
function lectura(t){const C=LIBRO.CAP,v=(()=>{try{return JSON.parse(localStorage.getItem('ekg_libro'))||{}}catch(e){return{}}})();
 let ids=[];if(t.cap==='alg')ids=Object.keys(C).filter(k=>k.startsWith('alg/'));else if(t.cap)ids=[t.cap];else if(t.grupo)ids=RITMOS_PLANO.filter(r=>r.g===t.grupo).map(r=>'r/'+r.n).filter(k=>C[k]);
 let a=0,b=0;ids.forEach(k=>{a+=(v[k]||[]).length;b+=C[k].s.length});return b?Math.round(a/b*100):0}
function datos(){const o=get(),st=Stats.get(),r=st.r||{},e=st.e||{};
 const temas=QTEMAS.map(t=>({t,lec:lectura(t),q:o.t[t.id]?o.t[t.id].best:null}));
 const lecProm=Math.round(temas.reduce((a,x)=>a+x.lec,0)/temas.length);
 const conQ=temas.filter(x=>x.q!=null),qProm=conQ.length?Math.round(conQ.reduce((a,x)=>a+x.q,0)/conQ.length):null,aprob=temas.filter(x=>x.q!=null&&x.q>=80).length;
 let rn=0,rk=0;Object.values(r).forEach(x=>{rn+=x.n;rk+=x.ok});const ritPct=rn?Math.round(rk/rn*100):null;
 const esc_=typeof Monitor!=='undefined'&&Monitor.escenarios?Monitor.escenarios():[],hechos=esc_.filter(x=>e[x.id]!=null),escProm=hechos.length?Math.round(hechos.reduce((a,x)=>a+e[x.id],0)/hechos.length):null;
 const debilT=temas.filter(x=>x.q!=null&&x.q<70).sort((a,b)=>a.q-b.q).slice(0,4);
 const debilR=Object.entries(r).filter(([n,x])=>x.n>=3&&x.ok/x.n<.7).sort((a,b)=>a[1].ok/a[1].n-b[1].ok/b[1].n).slice(0,4);
 const debilE=hechos.filter(x=>e[x.id]<70).sort((a,b)=>e[a.id]-e[b.id]).slice(0,3);
 const sinLeer=temas.filter(x=>x.lec<50&&x.q==null).slice(0,3);
 const dias=new Set(st.days||[]);return{o,temas,lecProm,qProm,aprob,ritPct,rn,esc_,hechos,escProm,e,debilT,debilR,debilE,sinLeer,dias,racha:Stats.racha(),rep:typeof EX!=='undefined'?EX.pendientes():0}}
function vAvance(){const D=datos(),ix=n=>RITMOS_PLANO.findIndex(x=>x.n===n);
 const tile=(ic,c,v,l,s)=>`<div class="lcard v21-tile" style="--c:${c}"><span class="v21-tile-ic">${I_(ic,20)}</span><b>${v}</b><span>${l}</span>${s?`<small>${s}</small>`:''}</div>`;
 const hoyD=new Date(),cal=Array.from({length:28},(_,i)=>{const d=new Date(hoyD);d.setDate(d.getDate()-27+i);const k=d.toISOString().slice(0,10);return`<i class="${D.dias.has(k)?'on':''}${i===27?' hoy':''}" title="${d.toLocaleDateString('es-MX',{day:'numeric',month:'short'})}"></i>`}).join('');
 const secs=[...new Set(QTEMAS.map(t=>t.s))];
 const debil=[...D.debilT.map(x=>`<li data-href="#aprender/cuestionario/${x.t.id}"><span><b>${esc(x.t.t)}</b><small>Cuestionario: mejor ${x.q} %</small></span><span class="st bad">Repasar ›</span></li>`),
  ...D.debilR.map(([n,x])=>`<li data-href="#aprender/atlas/${ix(n)}"><span><b>${esc(n)}</b><small>Ritmo: ${Math.round(x.ok/x.n*100)} % de aciertos en ${x.n} intentos</small></span><span class="st bad">Ver ficha ›</span></li>`),
  ...D.debilE.map(x=>`<li data-esc="${x.id}"><span><b>${esc(x.t)}</b><small>Escenario del monitor: ${D.e[x.id]} de 100</small></span><span class="st bad">Repetir ›</span></li>`)];
 setTimeout(()=>{$$('#app .v21-av [data-href]').forEach(l=>l.onclick=()=>location.hash=l.dataset.href);$$('#app .v21-av [data-esc]').forEach(l=>l.onclick=()=>{if(Monitor.abrirEscenario)Monitor.abrirEscenario(l.dataset.esc)})},0);
 return`<a class="back rise" href="#inicio">${I_('back',18)}Inicio</a>
 <div class="pg-head h1"><div class="pg-txt"><h1 class="rise" style="--i:1">Mi avance</h1><p class="lead rise" style="--i:2">Todo lo que has estudiado y practicado, en un solo lugar: Aprender, el monitor y lo que más te cuesta.</p></div></div>
 <div class="lec v21 v21-av" style="margin-top:18px">
 <div class="v21-tiles rise" style="--i:3">${tile('book','#0071e3',D.lecProm+' %','de las lecturas','Apartados leídos de los '+QTEMAS.length+' temas')}${tile('quiz','#8668ff',D.aprob+' de '+QTEMAS.length,'temas aprobados',D.qProm!=null?'Promedio de cuestionarios: '+D.qProm+' %':'Aún sin cuestionarios')}${tile('atlas','#e3002b',D.ritPct!=null?D.ritPct+' %':'–','aciertos en ritmos',D.rn?D.rn+' ritmos contestados':'Practica para empezar')}${tile('monitor','#00a1b3',D.hechos.length+' de '+D.esc_.length,'escenarios hechos',D.escProm!=null?'Promedio: '+D.escProm+' de 100':'Aún sin escenarios')}</div>
 <div class="lcard v21-racha rise" style="--i:4"><div><p class="eyebrow" style="margin:0">Constancia</p><h3 style="margin:2px 0">${D.racha} ${D.racha===1?'día seguido':'días seguidos'}</h3><p class="muted small" style="margin:0">Últimas cuatro semanas. ${D.rep?`Hoy tienes <a href="#aprender/errores">${D.rep} ${D.rep===1?'repaso pendiente':'repasos pendientes'}</a>.`:'Hoy no tienes repasos pendientes.'}</p></div><div class="v21-cal" aria-hidden="true">${cal}</div></div>
 <div class="lcard rise" style="--i:5"><h4>Lo que más te cuesta</h4>${debil.length?`<ul class="res-list">${debil.join('')}</ul>`:`<p class="muted" style="margin:0">${D.temas.some(x=>x.q!=null)||D.rn||D.hechos.length?'Nada por debajo de 70 %. ¡Sigue así!':'Cuando hagas cuestionarios, practiques ritmos o resuelvas escenarios, aquí aparecerá lo que más necesitas repasar.'}</p>`}
 ${D.sinLeer.length?`<p class="muted small" style="margin:12px 0 6px">Temas que aún no empiezas:</p><div class="chips" style="margin:0">${D.sinLeer.map(x=>`<a class="chip" href="${ruta(x.t)}">${esc(x.t.t)}</a>`).join('')}</div>`:''}</div>
 <div class="lcard rise" style="--i:6"><h4>Aprender, tema por tema</h4><p class="muted small" style="margin:-4px 0 10px"><span class="v21-ley l"></span>Lectura <span class="v21-ley q"></span>Mejor cuestionario</p>
 ${secs.map(s=>`<p class="eyebrow" style="margin:14px 0 6px">${esc(s)}</p>${D.temas.filter(x=>x.t.s===s).map(x=>`<a class="v21-bar" href="#aprender/cuestionario/${x.t.id}"><span class="v21-bar-t">${esc(x.t.t)}</span><span class="v21-bar-g"><i class="l" style="width:${x.lec}%"></i><i class="q ${x.q==null?'':x.q>=80?'ok':x.q>=60?'mid':'bad'}" style="width:${x.q||0}%"></i></span><span class="v21-bar-n">${x.q==null?'–':x.q+' %'}</span></a>`).join('')}`).join('')}</div>
 <div class="lcard rise" style="--i:7"><h4>Monitor</h4>${D.esc_.length?`<div class="v21-escs">${D.esc_.map(x=>{const p=D.e[x.id];return`<button class="v21-esc ${p==null?'':p>=80?'ok':p>=60?'mid':'bad'}" data-esc="${x.id}" title="${esc(x.t)}"><b>${p==null?'–':p}</b><span>${esc(x.t)}</span></button>`}).join('')}</div><p class="muted small" style="margin:10px 0 0">Tu mejor puntaje en cada escenario. Toca uno para practicarlo.</p>${(()=>{const X=store.get('monExamRes',{}),k=Object.keys(X);if(!k.length)return'';const b=Math.max(...k.map(i=>X[i].best));return`<p class="muted small" style="margin:6px 0 0">Modo examen: ${k.length} ${k.length===1?'escenario':'escenarios'} presentados · mejor puntaje ${b} de 100.</p>`})()}`:'<p class="muted">El monitor no está disponible.</p>'}</div>
 <div class="lcard rise" style="--i:8"><h4>Exámenes generales</h4>${D.o.ex.length?`<div class="v21-exh">${D.o.ex.slice(-12).map(x=>`<span style="--h:${x.pct}" class="${x.pct>=80?'ok':x.pct>=60?'mid':'bad'}" title="${x.pct} %"><b>${x.pct}</b></span>`).join('')}</div>`:'<p class="muted" style="margin:0">Todavía no haces ningún examen general.</p>'}<div class="actions" style="margin-top:12px"><a class="btn primary" href="#aprender/examen">Hacer un examen</a></div></div>
 <div class="actions rise" style="--i:9"><a class="btn" href="#aprender/progreso">Medallas, racha y respaldo de mi progreso</a></div>
 </div>`}
function miniAvance(){const D=datos();return`<a class="glass v21-mini rise" style="--i:6" href="#avance"><span class="v21-mini-ic">${I_('avance',22)}</span><span class="atx"><b>Mi avance</b><small>${D.aprob} de ${QTEMAS.length} temas aprobados · ${D.hechos.length} escenarios · racha de ${D.racha} ${D.racha===1?'día':'días'}</small></span><span class="go">${I_('arrow',16)}</span></a>`}

/* ---------- Tamaño de letra ---------- */
const TAM=[['Normal',''],['Grande','fs1'],['Muy grande','fs2']];
const aplicaLetra=n=>{root.classList.remove('fs1','fs2');if(TAM[n]&&TAM[n][1])root.classList.add(TAM[n][1])};
aplicaLetra(store.get('letra',0));
function letra(){let w=$('#v21Fs');if(w)w.remove();w=document.createElement('div');w.id='v21Fs';w.className='v21-modal';const n0=store.get('letra',0);
 w.innerHTML=`<div class="v21-modal-in" role="dialog" aria-label="Tamaño de letra"><p class="eyebrow" style="margin:0">Ajustes</p><h3 style="margin:2px 0 6px">Tamaño de letra</h3><p class="muted small" style="margin:0 0 12px">Cambia el tamaño de todo el texto de Aprender, del inicio y de las demás pantallas. El monitor conserva el suyo para que quepan los cuatro canales.</p>
 <div class="v21-fs">${TAM.map((t,i)=>`<button class="${i===n0?'on':''}" data-n="${i}"><span style="font-size:${[17,19,21][i]}px">Aa</span><small>${t[0]}</small></button>`).join('')}</div>
 <p class="v21-fs-ej">La onda P es la activación de las aurículas.</p><div class="actions" style="justify-content:flex-end;margin:12px 0 0"><button class="btn primary" id="v21FsOk">Listo</button></div></div>`;
 document.body.appendChild(w);requestAnimationFrame(()=>w.classList.add('on'));const ej=$('.v21-fs-ej',w),pr=n=>{ej.style.fontSize=[17,19,21][n]+'px'};pr(n0);
 $$('.v21-fs button',w).forEach(b=>b.onclick=()=>{const n=+b.dataset.n;store.set('letra',n);aplicaLetra(n);pr(n);$$('.v21-fs button',w).forEach(c=>c.classList.toggle('on',c===b))});
 const cierra=()=>{w.classList.remove('on');setTimeout(()=>w.remove(),250)};$('#v21FsOk').onclick=cierra;w.onclick=e=>{if(e.target===w)cierra()}}

/* ---------- Comparador: elegir desde la ficha, trazos sincronizados y diferencias medidas ---------- */
function mide(n){try{const d=RDEF[n];const g=new ECGM.Gen(d.def,{...(d.p||{})},4242);g.ensure(12);const V=g.Vn.filter(e=>e.t>.5&&e.t<11.5),A=g.A.filter(e=>e.t>.5&&e.t<11.5);
  const rr=V.slice(1).map((e,i)=>e.t-V[i].t),m=rr.length?rr.reduce((a,b)=>a+b,0)/rr.length:0,sd=rr.length?Math.sqrt(rr.reduce((a,b)=>a+(b-m)**2,0)/rr.length):0;
  const pp=A.slice(1).map((e,i)=>e.t-A[i].t),pm=pp.length?pp.reduce((a,b)=>a+b,0)/pp.length:0;
  const mo=e=>e.m||g.morph(e.k),qrs=V.length?Math.round(V.reduce((a,e)=>a+(mo(e).qrsDur||90),0)/V.length):null;
  const prs=V.map(e=>{const p=A.filter(a=>a.t<e.t&&e.t-a.t<.45).pop();return p?Math.round((e.t-p.t)*1000):null}).filter(x=>x!=null);
  const prM=prs.length?Math.round(prs.reduce((a,b)=>a+b,0)/prs.length):null,prV=prs.length>1?Math.max(...prs)-Math.min(...prs):0;
  if(V.length<2)return{caos:1};const cont=/Flutter/.test(n)?'Ondas F, unos 300 por minuto':/Fibrilación auricular/.test(n)?'Ondas f caóticas, 350 a 600 por minuto':null;
  return{cont,fv:m?Math.round(60/m):0,fa:pm&&A.length>2?Math.round(60/pm):null,reg:!rr.length?'Sin latidos':sd/m<.06?'Regular':sd/m<.15?'Algo irregular':'Irregular',pq:A.length>2&&V.length?(A.length/V.length<.85?'Menos de una (disociadas)':(A.length/V.length).toFixed(1).replace('.0','')):null,pr:A.length<3?'Sin onda P':prs.length>=V.length*.6?(prV>40?'Variable':prM+' milisegundos'):'Sin relación fija',qrs}}catch(e){return null}}
function comparar(el,parts){const[,a,b]=parts;const sA=$('#cA',el),sB=$('#cB',el);if(!sA)return;
 if(a!=null&&a!==''&&RITMOS_PLANO[+a]){sA.value=+a;let j=b!=null&&b!==''?+b:null;if(j==null){const n=RITMOS_PLANO[+a].n,P=(typeof PARES!=='undefined'?PARES:[]).find(p=>p.includes(n));j=P?RITMOS_PLANO.findIndex(r=>r.n===(P[0]===n?P[1]:P[0])):(+a+1)%RITMOS_PLANO.length}sB.value=j;sA.onchange({target:sA});sB.onchange({target:sB})}
 const V=$('#cView',el);const pon=()=>{if(!V.firstElementChild||$('.v21-sync',V))return;const A=RITMOS_PLANO[+sA.value].n,B=RITMOS_PLANO[+sB.value].n,ma0=mide(A),mb0=mide(B);
  const strips=$$('.ecg-scroll',V).slice(0,2);if(strips.length===2){const box=strips[0].closest('.lcard');box.classList.add('v21-cmpbox');box.insertAdjacentHTML('afterbegin',`<div class="v21-sync"><button class="chip on" id="v21Play">${I_('clock',14)} Barrido sincronizado</button><span class="muted small">Desliza un trazo y el otro se mueve igual.</span></div>`);
   let lock=0;strips.forEach((s,k)=>s.addEventListener('scroll',()=>{if(lock)return;lock=1;strips[1-k].scrollLeft=s.scrollLeft;requestAnimationFrame(()=>lock=0)},{passive:true}));
   strips.forEach(s=>{const w=document.createElement('div');w.className='v21-curw';while(s.firstChild)w.appendChild(s.firstChild);s.appendChild(w);const c=document.createElement('i');c.className='v21-cur';w.appendChild(c)});
   const p=$('#v21Play',V);p.onclick=()=>{const on=!box.classList.toggle('v21-quieto');p.classList.toggle('on',on)}}
  const C={fv:'–',fa:null,cont:'Actividad caótica, sin complejos organizados',reg:'Caótica',pq:'No aplica',pr:'No aplica',qrs:'–'};const ma=ma0&&ma0.caos?C:ma0,mb=mb0&&mb0.caos?C:mb0;
  if(ma&&mb){const fil=[['Frecuencia ventricular',ma.fv==='–'?'–':ma.fv+' por minuto',mb.fv==='–'?'–':mb.fv+' por minuto',Math.abs(ma.fv-mb.fv)>10],['Actividad auricular',ma.cont||(ma.fa?'P a '+ma.fa+' por minuto':'Sin ondas P'),mb.cont||(mb.fa?'P a '+mb.fa+' por minuto':'Sin ondas P'),(ma.fa||0)!==(mb.fa||0)&&Math.abs((ma.fa||0)-(mb.fa||0))>10],['Regularidad',ma.reg,mb.reg,ma.reg!==mb.reg],['Ondas P por cada QRS',ma.cont?'No aplica':ma.pq||'Sin P',mb.cont?'No aplica':mb.pq||'Sin P',ma.pq!==mb.pq],['Intervalo PR',ma.pr,mb.pr,ma.pr!==mb.pr],['Duración del QRS',ma.qrs==='–'?'–':ma.qrs+' milisegundos',mb.qrs==='–'?'–':mb.qrs+' milisegundos',Math.abs((+ma.qrs||0)-(+mb.qrs||0))>=20]];
   const g=$('.grid2',V);const h=`<div class="lcard v21-dif"><h4>Diferencias medidas en el trazo</h4><p class="muted small" style="margin:-4px 0 10px">Medidas sobre los trazos del simulador. En amarillo, lo que más los separa.</p><table><thead><tr><th></th><th style="color:#0a84ff">Ritmo A</th><th style="color:#ff375f">Ritmo B</th></tr></thead><tbody>${fil.map(f=>`<tr class="${f[3]?'dif':''}"><th>${f[0]}</th><td>${esc(f[1])}</td><td>${esc(f[2])}</td></tr>`).join('')}</tbody></table></div>`;if(g)g.insertAdjacentHTML('beforebegin',h);else V.insertAdjacentHTML('beforeend',h)}};
 pon();new MutationObserver(pon).observe(V,{childList:true})}
/* Botón «Comparar con otro ritmo» en cada ficha del atlas */
function fichaCmp(el,a){if($('.v21-fcmp',el))return;const f=$('.lfoot',el);if(!f)return;f.insertAdjacentHTML('beforebegin',`<a class="lcard v21-fcmp" href="#aprender/comparar/${a}">${I_('steps',22)}<span><b>Comparar con otro ritmo</b><small>Un trazo sobre el otro, sincronizados, con sus diferencias medidas.</small></span><span class="go">${I_('arrow',16)}</span></a>`)}

/* ---------- Tarjetas nuevas en Aprender y enrutador ---------- */
{const i=APRENDER.findIndex(x=>x.id==='favoritos');APRENDER.splice(i<0?APRENDER.length:i,0,{id:'cuestionarios',t:'Cuestionarios y examen',d:'Diez preguntas al final de cada tema, con explicación y fuente, y un examen general con tiempo.',ic:'quiz',c:'#8668ff'},{id:'glosario',t:'Glosario',d:'Los términos de la aplicación explicados en pocas palabras, con buscador.',ic:'abc',c:'#5e5ce6'});
 const c=APRENDER.find(x=>x.id==='comparar');if(c)c.d='Dos ritmos cualesquiera, uno sobre otro y sincronizados, con sus criterios y sus diferencias medidas.'}
{const orig=APR.route;APR.route=(el,p)=>{const[sec,a,b]=p;let r;
 if(sec==='cuestionarios'){vHub(el);r=undefined}else if(sec==='cuestionario'){vCuest(el,a);r=undefined}else if(sec==='examen'){vExamen(el);r=undefined}else if(sec==='glosario'){vGlosario(el,a);r=undefined}
 else r=orig(el,p);
 if(r!==false){try{insertaTarjeta(el,p);if(sec==='atlas'&&(a==null||a===''))atlasLista(el);if(sec==='atlas'&&a!=null&&a!=='')fichaCmp(el,+a);if(sec==='comparar')comparar(el,p);liga(el);setTimeout(()=>{if(el.isConnected)liga(el)},450)}catch(e){console.error(e)}}
 return r}}

return{COBRO,datos,vAvance,miniAvance,letra,pendientes,preg,tema,get,GL,banco}})();
window.V21=V21;
/* Si la app abrió antes de cargar este archivo, se vuelve a dibujar la pantalla actual */
if(typeof route==='function'&&/^(#?$|#inicio$|#avance|#aprender)/.test(location.hash))setTimeout(route,0);

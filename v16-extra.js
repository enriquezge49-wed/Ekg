/* EKG · versión 1.6 (parte 3): repaso inteligente con días espaciados, favoritos y notas, caso clínico de la semana, reto semanal y buscador general.
   Todo se guarda en el dispositivo con claves «ekg_…», así que entra solo en el respaldo de Mi progreso.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const EX=(()=>{
const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const back=(h,t)=>`<a class="back rise" href="${h}">${svgI('back',18)}${t}</a>`;
const head=(t,sub)=>`<h1 class="rise" style="--i:1">${t}</h1>${sub?`<p class="lead rise" style="--i:2">${sub}</p>`:''}`;
const mezcla=(a,r=Math.random)=>{a=a.slice();for(let i=a.length-1;i>0;i--){const k=Math.floor(r()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a};
const ul=a=>`<ul class="clean">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`;
const idx=n=>RITMOS_PLANO.findIndex(r=>r.n===n);
const DEF=id=>ECGM.DEFS.find(d=>d.id===id);
const vib=p=>{if(navigator.vibrate)try{navigator.vibrate(p)}catch(e){}};
const masDias=(n,d=new Date())=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate()+n);return hoyLocal(x)};
const fecha=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)};
const dist=s=>Math.round((fecha(s)-fecha(hoyLocal()))/864e5);
const cuando=s=>{const n=dist(s);return n<=0?'hoy':n===1?'mañana':n<7?`en ${n} días`:fecha(s).toLocaleDateString('es-MX',{day:'numeric',month:'long'})};
I.star='<path d="M12 3.2l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 17l-5.4 2.9 1.1-6.1L3.2 9.6l6.1-.8z"/>';
I.note='<path d="M4 20l1-4.5L16.5 4a2.1 2.1 0 0 1 3 3L8 18.5z"/><path d="M14.5 6l3 3"/>';
I.cal='<rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 2.8v4M16 2.8v4"/>';
I.trofeo='<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5.5H3.8c0 3 1.2 4.8 3.6 5M17 5.5h3.2c0 3-1.2 4.8-3.6 5M12 14v3.5M8.5 20.5h7M9.5 20.5c0-2 1-3 2.5-3s2.5 1 2.5 3"/>';
I.trash='<path d="M4 7h16M9.5 7V4.5h5V7M6.5 7l1 13h9l1-13M10 11v5.5M14 11v5.5"/>';

/* =====================================================================
   Repaso inteligente: cada acierto aleja el siguiente repaso; un fallo lo regresa al principio
   ===================================================================== */
const PLAZOS=[1,3,7,14,30];
const REP=(()=>{
 const get=()=>{const o=store.get('repaso',null)||{};o.t=o.t||{};o.lec=o.lec||{};o.dom=o.dom||0;return o},put=o=>store.set('repaso',o);
 if(!store.get('repaso',null)){const o=get(),v=store.get('errores',{r:{}});Object.keys(v.r||{}).forEach(n=>{if(idx(n)>=0)o.t['r:'+n]={c:0,d:hoyLocal(),f:1}});put(o)}
 const fallo=k=>{const o=get(),x=o.t[k]||{f:0};o.t[k]={c:0,d:hoyLocal(),f:x.f+1};put(o);return o.t[k]};
 const acierto=k=>{const o=get(),x=o.t[k];if(!x)return null;if(dist(x.d)>0)return x;
  if(x.c>=PLAZOS.length){delete o.t[k];o.dom++;put(o);try{toast('Dominado: '+nombre(k))}catch(e){}return{fin:1}}
  x.d=masDias(PLAZOS[x.c]);x.c++;put(o);return x};
 const nombre=k=>{const t=k[0],v=k.slice(2);if(t==='r')return v;if(t==='q'){const q=window.V21&&V21.preg(v);return q?'Pregunta: '+V21.tema(q.t).t:''}if(t==='l'){const c=LEC.CASES.find(c=>c.id===v);return c?'Caso de lectura: '+c.titulo:''}if(t==='g'){const c=(window.ECGC||[])[+v];return c?'Caso de guardia: '+c.t:''}const c=SEMANA_CASOS.find(c=>c.id===v);return c?'Caso de la semana: '+c.t:''};
 const ruta=k=>{const t=k[0],v=k.slice(2);return t==='q'?'#aprender/cuestionario/repaso':t==='r'?'#aprender/atlas/'+idx(v):t==='l'?'#aprender/casos/lectura/'+LEC.CASES.findIndex(c=>c.id===v):t==='g'?'#aprender/casos/guardia/'+v:'#aprender/semana/caso-'+v};
 /* Los casos de lectura guardan su respuesta aparte: aquí se revisa cuáles se acaban de contestar */
 const leerCasos=()=>{const a=LEC.answers(),o=get();let cambio=0;const nuevos=[];LEC.CASES.forEach(c=>{const x=a[c.id];if(x&&x.revealed){if(!o.lec[c.id]){o.lec[c.id]=1;cambio=1;nuevos.push([c.id,x.sel===c.correcta])}}else if(o.lec[c.id]){delete o.lec[c.id];cambio=1}});
  if(cambio)put(o);nuevos.forEach(([id,ok])=>ok?acierto('l:'+id):fallo('l:'+id))};
 const lista=()=>Object.entries(get().t).map(([k,x])=>({k,n:nombre(k),...x})).filter(x=>x.n).sort((a,b)=>a.d<b.d?-1:a.d>b.d?1:a.c-b.c);
 return{get,put,fallo,acierto,nombre,ruta,leerCasos,lista,hoy:()=>lista().filter(x=>dist(x.d)<=0)}})();
{const r0=Stats.ritmo,g0=Stats.guardia;Stats.ritmo=(n,ok)=>{r0(n,ok);ok?REP.acierto('r:'+n):REP.fallo('r:'+n)};Stats.guardia=(i,p)=>{g0(i,p);p>=4?REP.acierto('g:'+i):REP.fallo('g:'+i)}}
addEventListener('hashchange',()=>{try{REP.leerCasos()}catch(e){}});

const pasosHTML=(c,nuevo)=>`<span class="rp-pasos" role="img" aria-label="${c} de ${PLAZOS.length} repasos logrados">${PLAZOS.map((_,i)=>`<i class="${i<c?'on':''}${nuevo&&i===c-1?' nuevo':''}"></i>`).join('')}</span>`;
function vRepaso(el){REP.leerCasos();const L=REP.lista(),H=REP.hoy(),o=REP.get(),antes=(store.get('errores',{}).ok)||0,rit=H.filter(x=>x.k[0]==='r'),cas=H.filter(x=>x.k[0]!=='r'&&x.k[0]!=='q'),pq=H.filter(x=>x.k[0]==='q');
 const dias=Array.from({length:14},(_,i)=>{const d=masDias(i);return{d,n:L.filter(x=>i===0?dist(x.d)<=0:x.d===d)}}),mx=Math.max(1,...dias.map(x=>x.n.length));
 el.innerHTML=`${back('#aprender','Aprender a leer')}${head('Repaso de mis errores','Lo que fallas regresa justo antes de que se te olvide: en 1, 3, 7, 14 y 30 días.')}
 <div class="lec rp" style="margin-top:22px">
 <div class="lcard rp-hoy ${H.length?'':'libre'}"><div class="rp-num"><b>${H.length}</b><span>${H.length===1?'repaso para hoy':'repasos para hoy'}</span></div>
  <div class="rp-tx">${H.length?`<p>${[rit.length?`${rit.length} ${rit.length===1?'ritmo':'ritmos'}`:'',cas.length?`${cas.length} ${cas.length===1?'caso':'casos'}`:'',pq.length?`${pq.length} ${pq.length===1?'pregunta':'preguntas'}`:''].filter(Boolean).join(', ').replace(/, ([^,]*)$/,' y $1')}. Te toma cerca de ${Math.max(1,Math.round(rit.length*.5+cas.length*3+pq.length*.5))} ${Math.round(rit.length*.5+cas.length*3+pq.length*.5)<=1?'minuto':'minutos'}.</p>${rit.length?'<button class="btn primary" id="rpGo">Empezar el repaso</button>':''}`
   :L.length?`<p>Vas al día. El siguiente es ${cuando(L[0].d)}.</p>`:'<p>Aquí aparecerá lo que falles en la práctica, los casos y el ritmo del día.</p><a class="btn primary" href="#aprender/practica">Ir a practicar</a>'}</div>
  <div class="rp-dom"><b>${o.dom+antes}</b><span>${o.dom+antes===1?'dominado':'dominados'}</span></div></div>
 <div id="rpQ"></div>
 ${pq.length?`<div class="lcard"><h4>Preguntas que tocan hoy</h4><p class="muted small" style="margin:-4px 0 10px">Las que fallaste en los cuestionarios y el examen general.</p><a class="btn primary" href="#aprender/cuestionario/repaso">Responder ${pq.length} ${pq.length===1?'pregunta':'preguntas'}</a></div>`:''}
 ${cas.length?`<div class="lcard"><h4>Casos que tocan hoy</h4><ul class="res-list">${cas.map(x=>`<li data-k="${esc(x.k)}"><span>${esc(x.n)}</span><span class="st">Repetir ›</span></li>`).join('')}</ul></div>`:''}
 ${L.length?`<div class="lcard"><h4>Tus próximas dos semanas</h4><div class="rp-cal">${dias.map((x,i)=>{const f=fecha(x.d);return`<button class="rp-dia${i===0?' hoy':''}" data-i="${i}" ${x.n.length?'':'disabled'} aria-label="${f.toLocaleDateString('es-MX',{weekday:'long',day:'numeric'})}: ${x.n.length}"><em>${x.n.length||''}</em><i style="--h:${x.n.length/mx};--d:${i*35}ms"></i><span>${i===0?'Hoy':f.toLocaleDateString('es-MX',{weekday:'short'}).replace('.','').slice(0,3)}</span><small>${f.getDate()}</small></button>`}).join('')}</div><div id="rpDia"></div></div>
 <details class="lcard"><summary><h4 style="display:inline">Todo lo que estás repasando</h4><span class="muted small"> · ${L.length}</span></summary><ul class="res-list" style="margin-top:12px">${L.map(x=>`<li data-href="${REP.ruta(x.k)}"><span>${esc(x.n)}</span>${pasosHTML(x.c)}<span class="st">${cuando(x.d)}</span></li>`).join('')}</ul></details>`:''}
 </div>`;
 $$('[data-href]',el).forEach(li=>li.onclick=()=>location.hash=li.dataset.href);
 $$('[data-k]',el).forEach(li=>li.onclick=()=>{const k=li.dataset.k;if(k[0]==='l'){const a=LEC.answers(),id=k.slice(2);delete a[id];try{localStorage.setItem('ekg_lec_answers',JSON.stringify(a))}catch(e){}REP.leerCasos()}location.hash=REP.ruta(k)+(k[0]==='w'?'/otra':'')});
 $$('.rp-dia',el).forEach(b=>b.onclick=()=>{$$('.rp-dia',el).forEach(x=>x.classList.toggle('on',x===b));const x=dias[+b.dataset.i];$('#rpDia').innerHTML=`<ul class="res-list rp-ent">${x.n.map((y,i)=>`<li data-href="${REP.ruta(y.k)}" style="--d:${i*50}ms"><span>${esc(y.n)}</span>${pasosHTML(y.c)}</li>`).join('')}</ul>`;$$('#rpDia li').forEach(li=>li.onclick=()=>location.hash=li.dataset.href)});
 const go=$('#rpGo');if(go)go.onclick=()=>{go.closest('.lcard').classList.add('usado');sesion()};
 function sesion(){let cola=mezcla(rit.map(x=>x.k.slice(2))),hechos=0;const tot=cola.length,fall=new Set(),box=$('#rpQ');
  const sig=()=>{if(!cola.length){box.innerHTML=`<div class="dx ok rp-fin"><span class="ltag">Repaso terminado</span><h3>${tot} ${tot===1?'ritmo repasado':'ritmos repasados'}</h3><p style="margin:0">${fall.size?`${fall.size} ${fall.size===1?'regresa':'regresan'} mañana porque ${fall.size===1?'lo fallaste':'los fallaste'} en el camino.`:'Todos al primer intento.'}</p></div><div class="actions" style="margin-bottom:18px"><button class="btn primary" id="rpOk">Ver mi calendario</button></div>`;$('#rpOk').onclick=()=>{vRepaso(el);scrollTo({top:0,behavior:'smooth'})};return}
   const nm=cola[0],r=RITMOS_PLANO[idx(nm)],mis=mezcla(RITMOS_PLANO.filter(x=>x.g===r.g&&x.n!==nm&&distinto(x.n,nm))).slice(0,2),ot=mezcla(RITMOS_PLANO.filter(x=>x.n!==nm&&distinto(x.n,nm)&&!mis.includes(x))),ops=mezcla([r,...mis,...ot].slice(0,4)),d=RDEF[nm];let hecho=0;
   box.innerHTML=`<div class="lcard rp-q"><div class="rt-barra"><i style="width:${hechos/tot*100}%"></i></div><div class="ecg-tools"><span class="muted small">Quedan ${cola.length}</span><button class="btn small" data-zoom="#rpTr">Ampliar</button></div><div class="ecg-scroll strip-wrap" id="rpTr">${Trazo.tira(d.def,d.p,{dur:8,seed:Math.floor(Math.random()*9000)+1})}</div><h4 style="margin-top:12px">¿Qué ritmo es?</h4><div class="opts">${ops.map((x,j)=>`<button class="opt" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${x.n}</span></button>`).join('')}</div><div id="rpFb"></div></div>`;
   $$('.opt',box).forEach(b=>b.onclick=()=>{if(hecho)return;hecho=1;const ok=ops[+b.dataset.j].n===nm;Stats.ritmo(nm,ok);cola.shift();if(ok)hechos++;else{fall.add(nm);cola.splice(Math.min(2,cola.length),0,nm)}vib(ok?14:[10,50,10]);
    $$('.opt',box).forEach((x,k)=>x.classList.add(ops[k].n===nm?'ok':x===b?'bad':'dim'));const t=REP.get().t['r:'+nm],f=APR.ficha(nm);$('.rt-barra i',box).style.width=hechos/tot*100+'%';
    $('#rpFb').innerHTML=`<div class="dx ${ok?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${ok?'Correcto':'Incorrecto'}</span><h3>${nm}</h3>${f.crit.length?ul(f.crit.slice(0,4)):''}<div class="rp-mov">${pasosHTML(t?t.c:PLAZOS.length,ok)}<span>${ok?(t?`Vuelve ${cuando(t.d)}`:'Dominado: ya no regresa'):'Vuelve en un momento'}</span></div></div><div class="actions"><button class="btn primary" id="rpN">Siguiente</button><a class="btn" href="#aprender/atlas/${idx(nm)}">Ver ficha</a></div>`;
    $('#rpN').onclick=()=>{sig();box.scrollIntoView({behavior:'smooth',block:'start'})}})};
  sig();box.scrollIntoView({behavior:'smooth',block:'start'})}}

/* =====================================================================
   Favoritos y notas
   ===================================================================== */
const FN=(()=>{
 const fav=()=>store.get('fav',{}),not=()=>store.get('notas',{});
 const SEC={fundamentos:'Fundamentos',pasos:'Lectura en 7 pasos',atlas:'Atlas de ritmos',casos:'Casos clínicos',marcapasos:'Marcapasos definitivo',algoritmos:'Algoritmos de urgencia',variantes:'Variantes normales',bolsillo:'Guía de bolsillo',comparar:'Comparador de ritmos',semana:'Caso de la semana'};
 function clave(p){const[s,a,b]=p;if(!SEC[s])return null;if(s==='fundamentos'||s==='pasos')return`${s}/${a||0}`;if(s==='atlas'||s==='marcapasos')return a!=null&&a!==''?`${s}/${a}`:null;if(s==='casos')return a==='lectura'?(+(b||0)<LEC.CASES.length?`casos/lectura/${b||0}`:null):a==='guardia'&&b!=null&&b!==''?`casos/guardia/${b}`:null;
  if(s==='algoritmos')return`algoritmos/${a||'paro'}`;if(s==='semana'){const c=SEM.de(a);return c?`semana/caso-${c.id}`:null}return s}
 function barra(el,p){const k=clave(p);if(!k||$('.fn-bar',el))return;const ref=$('.sec-head,.step-head',el)||$('.lead',el)||$('h1',el);if(!ref)return;const t=($('h2',ref)||$('h2,h1',el)||ref).textContent.trim();
  const w=document.createElement('div');w.className='lec fn';w.innerHTML=`<div class="fn-bar"><button class="fn-b fav"></button><button class="fn-b nota"></button></div><div class="fn-caja"><div><div class="fn-hoja"><textarea id="fnTx" maxlength="4000" aria-label="Mi nota sobre ${esc(t)}" placeholder="Escribe con tus palabras lo que quieras recordar…"></textarea><p class="fn-pie"><span class="fn-es">Se guarda sola en este dispositivo</span><button class="fn-del">Borrar nota</button></p></div></div></div>`;ref.insertAdjacentElement('afterend',w);
  const bf=$('.fav',w),bn=$('.nota',w),cj=$('.fn-caja',w),tx=$('textarea',w),es=$('.fn-es',w);let tm;
  const pf=()=>{const on=!!fav()[k];bf.classList.toggle('on',on);bf.setAttribute('aria-pressed',on);bf.innerHTML=svgI('star',18)+(on?'En favoritos':'Agregar a favoritos')};
  const pn=()=>{const on=!!not()[k];bn.classList.toggle('on',on);bn.innerHTML=svgI('note',18)+(on?'Mi nota':'Agregar nota')};
  const alto=()=>{tx.style.height='auto';tx.style.height=Math.max(96,tx.scrollHeight)+'px'};
  const abre=on=>{cj.classList.toggle('on',on);bn.setAttribute('aria-expanded',on);if(on)setTimeout(alto,20)};
  bf.onclick=()=>{const o=fav();if(o[k])delete o[k];else{o[k]={t,s:SEC[p[0]],ts:Date.now()};bf.classList.add('salta');setTimeout(()=>bf.classList.remove('salta'),600);vib(10)}store.set('fav',o);pf()};
  bn.onclick=()=>{const on=!cj.classList.contains('on');abre(on);if(on)setTimeout(()=>tx.focus({preventScroll:true}),260)};
  const guarda=()=>{const o=not(),v=tx.value.trim();if(v)o[k]={t,s:SEC[p[0]],x:tx.value,ts:Date.now()};else delete o[k];store.set('notas',o);es.textContent=v?'Guardada':'Se guarda sola en este dispositivo';es.classList.toggle('ok',!!v);pn()};
  tx.oninput=()=>{alto();es.textContent='Guardando…';es.classList.remove('ok');clearTimeout(tm);tm=setTimeout(guarda,400)};tx.onblur=()=>{if(tm){clearTimeout(tm);tm=0;guarda()}};
  $('.fn-del',w).onclick=()=>{const v=tx.value;if(!v){abre(false);return}tx.value='';guarda();abre(false);toast('Nota borrada')};
  const n=not()[k];if(n){tx.value=n.x;abre(true)}pf();pn()}
 function vista(el){const sel=sessionStorage.getItem('ekg_fnv')||'fav';
  el.innerHTML=`${back('#aprender','Aprender a leer')}${head('Favoritos y notas','Lo que marcaste y lo que escribiste, en un solo lugar. Va incluido en tu respaldo.')}
  <div class="lec fnv"><div class="fnv-h"><div class="cp-modos" id="fnSeg"><i class="cp-pas"></i><button data-v="fav">Favoritos <small></small></button><button data-v="not">Notas <small></small></button></div><input id="fnQ" type="search" class="fnv-q" placeholder="Buscar aquí" autocomplete="off"></div><div id="fnL"></div></div>`;
  let v=sel;const seg=$('#fnSeg');
  const draw=()=>{if(!document.contains(seg))return;const F=Object.entries(fav()),N=Object.entries(not());$$('button',seg).forEach(b=>{b.classList.toggle('on',b.dataset.v===v);$('small',b).textContent=b.dataset.v==='fav'?F.length||'':N.length||''});const on=$('.on',seg),i=$('.cp-pas',seg);i.style.width=on.offsetWidth+'px';i.style.transform=`translateX(${on.offsetLeft}px)`;
   const q=norm($('#fnQ').value.trim()),L=(v==='fav'?F:N).filter(([,x])=>!q||norm(x.t+' '+x.s+' '+(x.x||'')).includes(q)).sort((a,b)=>b[1].ts-a[1].ts);
   $('#fnL').innerHTML=L.length?`<div class="fnv-g">${L.map(([k,x],i)=>`<article class="lcard fnv-c" style="--d:${Math.min(i,10)*45}ms"><a href="#aprender/${k}"><p class="eyebrow">${esc(x.s)}</p><h3>${esc(x.t)}</h3>${v==='not'?`<p class="fnv-x">${esc(x.x)}</p>`:not()[k]?`<p class="muted small">Con nota</p>`:''}<p class="muted small fnv-f">${new Date(x.ts).toLocaleDateString('es-MX',{day:'numeric',month:'long'})}</p></a><button class="fnv-b" data-k="${esc(k)}" aria-label="${v==='fav'?'Quitar de favoritos':'Borrar la nota'}">${svgI(v==='fav'?'star':'trash',19)}</button></article>`).join('')}</div>`
    :`<div class="fnv-vacio">${svgI(v==='fav'?'star':'note',44)}<h3>${q?'Sin resultados':v==='fav'?'Todavía no tienes favoritos':'Todavía no tienes notas'}</h3><p class="muted">${q?'Prueba con otra palabra.':v==='fav'?'Abre un ritmo, una lectura o un caso y toca «Agregar a favoritos».':'En cada tema hay un botón «Agregar nota» para escribir con tus palabras.'}</p>${q?'':'<a class="btn primary" href="#aprender/atlas">Abrir el atlas</a>'}</div>`;
   $$('.fnv-b').forEach(b=>b.onclick=()=>{const K=v==='fav'?'fav':'notas',o=store.get(K,{}),x=o[b.dataset.k],c=b.closest('.fnv-c');if(c.classList.contains('va')){o[b.dataset.k]=c._x;store.set(K,o);c.classList.remove('va');b.innerHTML=svgI(v==='fav'?'star':'trash',19);return}c._x=x;delete o[b.dataset.k];store.set(K,o);c.classList.add('va');b.innerHTML='Deshacer'})};
  $$('button',seg).forEach(b=>b.onclick=()=>{v=b.dataset.v;sessionStorage.setItem('ekg_fnv',v);draw()});$('#fnQ').oninput=draw;draw();setTimeout(draw,350)}
 return{barra,vista,fav,not,SEC}})();

/* =====================================================================
   Esta semana: caso clínico y reto
   ===================================================================== */
const SEM=(()=>{
 const BASE=Date.UTC(2026,11,7),C=SEMANA_CASOS;           // lunes 7 de diciembre de 2026
 const n=()=>{const d=new Date();return Math.max(0,Math.floor((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-BASE)/6048e5))};
 const faltan=()=>{const d=new Date();return 7-((d.getDay()+6)%7)};
 const lunes=k=>{const d=new Date(BASE+k*6048e5);return new Date(d.getUTCFullYear(),d.getUTCMonth(),d.getUTCDate())};
 const rango=k=>{const a=lunes(k),b=new Date(a.getFullYear(),a.getMonth(),a.getDate()+6),m=x=>x.toLocaleDateString('es-MX',{month:'long'});return a.getMonth()===b.getMonth()?`${a.getDate()} al ${b.getDate()} de ${m(a)}`:`${a.getDate()} de ${m(a)} al ${b.getDate()} de ${m(b)}`};
 const caso=k=>C[k%C.length];
 const de=a=>{if(a==null||a==='')return caso(n());const m=/^caso-(.+)$/.exec(a);return m?C.find(c=>c.id===m[1]):null};
 const get=()=>{const o=store.get('semana',{});o.c=o.c||{};o.r=o.r||{};return o},put=o=>store.set('semana',o);
 const hecho=(c,act)=>{const x=get().c[c.id];return x&&(!act||n()-x.n<C.length)?x:null};
 return{n,faltan,rango,caso,de,get,put,hecho,C}})();

const ACTO=()=>{const d=SEM.faltan();return d===1?'Cambia mañana':`Cambia en ${d} días`};
function semanaHTML(){const k=SEM.n(),c=SEM.caso(k),o=SEM.get(),hc=SEM.hecho(c,true),R=RETOS[k%RETOS.length],hr=o.r[k],at=hr?hr.at:0,C=2*Math.PI*26;
 return`<section class="sem16 glass rise" style="--i:3" id="sem16" aria-label="Esta semana">
 <header class="sem-h"><h2>Esta semana</h2><span>${svgI('cal',15)}${ACTO()}</span></header>
 <div class="sem-g"><a class="sem-p" href="#aprender/semana"><div class="sem-tr" aria-hidden="true">${Trazo.tira(c.def,c.p,{dur:6,seed:c.seed})}</div><p class="sem-e">Caso clínico</p><h3>${c.t}</h3><p class="sem-d">${esc(c.vin.split('.')[0])}.</p><span class="sem-b">${hc?`Resuelto: ${hc.pts} de 4`:'Resolver el caso'}${svgI('arrow',15)}</span></a>
 <i class="sem-sep" aria-hidden="true"></i>
 <a class="sem-p reto" href="#aprender/reto"><svg class="sem-aro" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="26"/><circle class="a" cx="32" cy="32" r="26" style="--c:${C};--o:${C*(1-(hr?hr.best:0)/10)}"/><text x="32" y="38" text-anchor="middle">${hr?hr.best:0}<tspan>/10</tspan></text></svg><p class="sem-e">Reto semanal</p><h3>${R.t}</h3><p class="sem-d">${R.d}</p><span class="sem-b">${at>=3?medTx(hr.best)||'Terminado':at?`Te ${3-at===1?'queda 1 intento':'quedan '+(3-at)+' intentos'}`:'Aceptar el reto'}${svgI('arrow',15)}</span></a></div></section>`}
const medTx=b=>b>=10?'Medalla de oro':b>=9?'Medalla de plata':b>=8?'Medalla de bronce':'';
const medCl=b=>b>=10?'oro':b>=9?'plata':b>=8?'bronce':'';

function vSemana(el,a,otra){const c=SEM.de(a);if(!c){location.hash='#aprender/semana';return}const k=SEM.n(),act=SEM.caso(k)===c,o=SEM.get(),prev=SEM.hecho(c,act);
 const ant=Array.from({length:Math.min(k,SEM.C.length-1)},(_,i)=>k-1-i);
 el.innerHTML=`<div class="lec sc">${back('#aprender','Aprender a leer')}
 <div class="sec-head"><p class="eyebrow">${act?`Caso clínico de la semana · ${SEM.rango(k)}`:'Caso clínico de una semana anterior'}</p><h2>${c.t}</h2></div>
 <div class="lcard ctx"><div class="ctx-grid">${CaseArt.html({texto:c.vin,vitals:c.sig})}<div><h4>El paciente</h4><p class="ctx-tx">${c.vin}</p><div class="vitals">${c.sig.map(s=>`<span>${s}</span>`).join('')}</div></div></div></div>
 <div class="lcard"><div class="ecg-tools"><span class="muted small">Electrocardiograma de 12 derivaciones · 25 milímetros por segundo</span><button class="btn small" data-zoom="#scTr">Ampliar</button></div><div class="ecg-scroll anim" id="scTr">${Trazo.doce(c.def,c.p,c.seed)}</div></div>
 <div id="scQ"></div>
 ${ant.length?`<div class="lcard"><h4>Semanas anteriores</h4><ul class="res-list">${ant.map(i=>{const x=SEM.caso(i),h=o.c[x.id];return`<li data-href="#aprender/semana/caso-${x.id}"><span>${x.t}<small class="muted" style="display:block">${SEM.rango(i)}</small></span><span class="st ${h?(h.pts>=3?'ok':'bad'):''}">${h?`${h.pts} de 4`:'Sin resolver'}</span></li>`}).join('')}</ul></div>`:''}</div>`;
 $$('[data-href]',el).forEach(li=>li.onclick=()=>location.hash=li.dataset.href);
 const Q=$('#scQ');let i=0,res=[];
 const puntos=()=>`<div class="sc-pts">${c.et.map((_,j)=>`<i class="${j<res.length?(res[j]?'ok':'no'):j===i?'on':''}"></i>`).join('')}</div>`;
 const pide=()=>{const e=c.et[i];let h=0;Q.innerHTML=`<div class="lcard sc-q">${puntos()}<p class="eyebrow">${['Lee el trazo','Interpreta','Investiga','Decide'][i]} · ${i+1} de 4</p><h4 class="sc-t">${e.q}</h4><div class="opts">${e.ops.map((x,j)=>`<button class="opt" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${x[0]}</span></button>`).join('')}</div><div id="scF"></div></div>`;
  $$('.opt',Q).forEach(b=>b.onclick=()=>{if(h)return;h=1;const j=+b.dataset.j,ok=j===e.ok;res.push(ok);vib(ok?14:[10,50,10]);$$('.opt',Q).forEach((x,m)=>x.classList.add(m===e.ok?'ok':m===j?'bad':'dim'));$('.sc-pts',Q).outerHTML=puntos();
   $('#scF').innerHTML=`<div class="dx ${ok?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${ok?'Correcto':'Incorrecto'}</span><p style="margin:8px 0 0">${e.ops[j][1]}</p>${ok?'':`<p style="margin:8px 0 0"><b>Lo correcto:</b> ${e.ops[e.ok][0]}. ${e.ops[e.ok][1]}</p>`}</div><div class="actions"><button class="btn primary" id="scN">${i<3?'Continuar':'Ver la resolución'}</button></div>`;
   $('#scN').onclick=()=>{i++;if(i<4){pide();Q.scrollIntoView({behavior:'smooth',block:'start'})}else fin(true)}})};
 const fin=nuevo=>{const pts=nuevo?res.filter(Boolean).length:prev.pts;if(nuevo){const s=SEM.get(),x=s.c[c.id];s.c[c.id]={pts:x&&x.n===k?Math.max(x.pts,pts):pts,n:k,ts:Date.now()};SEM.put(s);Stats.visita();pts>=3?REP.acierto('w:'+c.id):REP.fallo('w:'+c.id)}
  const R=[],tx=LIBRO.texto(c.res,R);
  Q.innerHTML=`<div class="dx ${pts>=3?'ok':pts===2?'neutral':'bad'} sc-fin"><span class="ltag">${pts} de 4 decisiones correctas</span><h3>${c.dx}</h3><div class="libro sc-l">${tx}</div></div>
  <div class="lcard pearl"><h4>Perla clínica</h4><p style="margin:0">${c.per}</p></div>
  <div class="lcard"><h4>Para profundizar</h4><div class="chips" style="margin:0">${c.ir.map(([h,t])=>`<a class="chip" href="${h}">${t} ›</a>`).join('')}</div><h4 style="margin-top:20px">Bibliografía</h4><ol class="refs" style="padding-left:20px">${R.map(q=>`<li data-ref="${q}">${LIBRO.refHTML(q)}</li>`).join('')}</ol></div>
  <div class="actions" style="margin-bottom:18px"><button class="btn" id="scR">Resolverlo otra vez</button><a class="btn primary" href="#aprender/reto">Ir al reto semanal</a></div>`;
  $$('.lb-ct',Q).forEach(b=>b.onclick=()=>{const l=$(`li[data-ref="${b.dataset.ref}"]`,Q);l.scrollIntoView({behavior:'smooth',block:'center'});l.classList.add('lb-foco');setTimeout(()=>l.classList.remove('lb-foco'),2400)});
  $('#scR').onclick=()=>{i=0;res=[];pide();Q.scrollIntoView({behavior:'smooth',block:'start'})};if(nuevo)Q.scrollIntoView({behavior:'smooth',block:'start'})};
 prev&&!otra?fin(false):pide()}

/* ---------- Reto semanal ---------- */
const DN=id=>({k:id,n:DEF(id).name.replace(/ \((congénito o por fármacos|digoxina|onda J de Osborn|patrón S1Q3T3|P mitral|P pulmonar|bloqueo fascicular)\)/,'').replace('Hemibloqueo (bloqueo fascicular)','Hemibloqueo'),def:DEF(id),p:{},doce:1,ver:null});
const RN=n=>({k:n,n,def:RDEF[n].def,p:RDEF[n].p,ver:'#aprender/atlas/'+idx(n),ritmo:1});
const RETOS=[
 {id:'medir',t:'Mide como cardiólogo',d:'Diez intervalos con el compás: PR, QRS, R–R y QT.',medir:1},
 {id:'bav',t:'Bloqueos auriculoventriculares',d:'Encuentra las P, mide el PR y decide el grado.',l:()=>['Bloqueo auriculoventricular de primer grado','Bloqueo auriculoventricular de segundo grado Mobitz I (Wenckebach)','Bloqueo auriculoventricular de segundo grado Mobitz II','Bloqueo auriculoventricular de alto grado','Bloqueo auriculoventricular de tercer grado (completo)','Ritmo sinusal normal','Bradicardia sinusal'].map(RN)},
 {id:'isq',t:'Isquemia e infarto',d:'Localiza la cara y no te dejes engañar por los imitadores.',l:()=>['iam_inf','iam_ant','iam_lat','iam_post','subendo','wellens','pericarditis','repol_precoz'].map(DN)},
 {id:'estrecho',t:'Taquicardias de QRS estrecho',d:'¿Regular o irregular? ¿Dónde está la P?',l:()=>['Taquicardia sinusal','Fibrilación auricular','Flutter auricular','Taquicardia por reentrada intranodal','Taquicardia por reentrada auriculoventricular','Taquicardia auricular multifocal'].map(RN)},
 {id:'elec',t:'Electrolitos y fármacos',d:'La química también se ve en el papel.',l:()=>['hiperk','hipok','hiperca','hipoca','qtlargo','digital','hipotermia','tca'].map(DN)},
 {id:'vent',t:'Ritmos ventriculares',d:'Anchos, rápidos o adelantados: ponles nombre.',l:()=>['Taquicardia ventricular monomórfica con pulso','Taquicardia ventricular polimórfica con pulso','Torsade de pointes','Fibrilación ventricular','Extrasístoles ventriculares','Bigeminismo ventricular','Trigeminismo ventricular','Ritmo idioventricular','Ritmo idioventricular acelerado'].map(RN)},
 {id:'forma',t:'Ramas, cavidades y síndromes',d:'El ritmo es normal; la forma no.',l:()=>['brd','bri','hai','hpi','hvi','hvd','cai','cad','brugada','wpw','tep','derrame'].map(DN)},
 {id:'paro',t:'Ritmos de paro',d:'¿Se desfibrila o no? Reconócelo en segundos.',l:()=>['Fibrilación ventricular','Taquicardia ventricular monomórfica sin pulso','Torsade de pointes','Asistolia','Ritmo agónico sin pulso'].map(RN)},
 {id:'pausas',t:'Extrasístoles y pausas',d:'Latidos que se adelantan y latidos que faltan.',l:()=>['Extrasístoles auriculares','Extrasístoles ventriculares','Bigeminismo ventricular','Trigeminismo ventricular','Pausa sinusal','Arritmia sinusal','Ritmo de escape de la unión','Bradicardia sinusal'].map(RN)}];
function preguntasMedir(r){const M=[['pr','bav1',()=>({rate:66,pr:240+Math.floor(r()*5)*20})],['rr','bradi_sinusal',()=>({rate:42+Math.floor(r()*12)})],['qrs','brd',()=>({rate:66+Math.floor(r()*10)})],['pr','normal',()=>({rate:66+Math.floor(r()*14)})],['qt','qtlargo',()=>({rate:58+Math.floor(r()*8),qtc:500+Math.floor(r()*5)*15})],
  ['rr','taqui_sinusal',()=>({rate:112+Math.floor(r()*28)})],['qrs','bri',()=>({rate:64+Math.floor(r()*12)})],['pr','bav1',()=>({rate:60,pr:300})],['qt','normal',()=>({rate:64+Math.floor(r()*10)})],['qrs','normal',()=>({rate:68+Math.floor(r()*10)})],['rr','normal',()=>({rate:62+Math.floor(r()*30)})],['qt','hipoca',()=>({rate:66+Math.floor(r()*10)})]];
 return mezcla(M,r).slice(0,10).map(([m,id,p])=>({m,def:DEF(id),p:p(),seed:Math.floor(r()*9000)+1}))}
const MED={pr:['el intervalo PR',40],qrs:['el QRS',40],rr:['un intervalo R–R',50],qt:['el intervalo QT',60]};
function vReto(el){const k=SEM.n(),R=RETOS[k%RETOS.length],o=SEM.get(),h=o.r[k]||{best:0,at:0},r=rng(k*7919+h.at*131+17),med=Object.values(o.r).filter(x=>x.best>=8).length;
 const port=()=>{const x=SEM.get().r[k]||h;el.innerHTML=`<div class="lec rt">${back('#aprender','Aprender a leer')}<div class="sec-head"><p class="eyebrow">Reto semanal · ${SEM.rango(k)}</p><h2>${R.t}</h2><p class="lsub">${R.d}</p></div>
  <div class="lcard rt-port"><div class="rt-med ${medCl(x.best)}">${svgI('trofeo',54)}</div><div><h3>${x.at?`Tu mejor resultado: ${x.best} de 10`:'10 preguntas, 3 intentos'}</h3><p class="muted">${medTx(x.best)||'Con 8 aciertos ganas bronce; con 9, plata; con 10, oro.'}${medCl(x.best)&&x.best<10&&x.at<3?' Puedes mejorarla.':''}</p>
  <div class="rt-vid" aria-label="${3-x.at} intentos disponibles">${[0,1,2].map(i=>`<i class="${i<3-x.at?'on':''}"></i>`).join('')}<span>${x.at>=3?`Sin intentos. ${ACTO().replace('Cambia','Hay reto nuevo')}`:`${3-x.at} ${3-x.at===1?'intento disponible':'intentos disponibles'}`}</span></div>
  <div class="actions">${x.at<3?`<button class="btn primary" id="rtGo">${x.at?'Intentarlo otra vez':'Empezar'}</button>`:`<button class="btn primary" id="rtLib">Practicarlo sin contar</button>`}${R.medir?'<button class="btn" id="rtEns">Aprender a usar el compás</button>':''}</div></div></div>
  <p class="muted small" style="text-align:center">Llevas ${med} ${med===1?'medalla':'medallas'} de retos semanales.</p></div>`;
  const g=$('#rtGo'),l=$('#rtLib'),e=$('#rtEns');if(g)g.onclick=()=>juega(true);if(l)l.onclick=()=>juega(false);if(e)e.onclick=ensena};
 const ensena=()=>sheet(`<h2>Cómo usar el compás</h2><ul class="plan"><li><b>Arrastra cada línea</b> hasta donde empieza y termina lo que vas a medir. La lupa te ayuda a ver debajo del dedo.</li><li><b>Arrastra el centro</b> para mover las dos líneas juntas sin perder la medida.</li><li><b>‹ y ›</b> mueven la última línea que tocaste 10 milisegundos a la vez.</li><li><b>Caminar</b> repite la distancia a lo largo del trazo: sirve para ver si el ritmo es regular o para encontrar ondas P escondidas.</li></ul><button class="pill" id="sheetOk">Entendido</button>`);
 function juega(cuenta){const semilla=cuenta?r:Math.random,P=R.medir?preguntasMedir(semilla):(()=>{const L=R.l();let q=[];while(q.length<10)q=q.concat(mezcla(L,semilla));q=q.slice(0,10);for(let i=1;i<10;i++)if(q[i].k===q[i-1].k&&i<9)[q[i],q[i+1]]=[q[i+1],q[i]];return q.map(x=>({...x,seed:Math.floor(semilla()*9000)+1,ops:mezcla([x,...mezcla(L.filter(y=>y.k!==x.k),semilla).slice(0,3)],semilla)}))})();
  let i=0,ok=0;const hist=[];if(cuenta){const s=SEM.get();s.r[k]=s.r[k]||{best:0,at:0};s.r[k].at++;SEM.put(s)}
  el.innerHTML=`<div class="lec rt">${back('#aprender','Aprender a leer')}<div class="sec-head" style="margin-bottom:14px"><p class="eyebrow">${R.t}</p><div class="rt-barra"><i></i></div></div><div id="rtQ"></div></div>`;const Q=$('#rtQ');
  const bar=()=>$('.rt-barra i',el).style.width=i*10+'%';
  const pon=()=>{bar();if(i>=10){fin();return}R.medir?mide(P[i]):nombra(P[i])};
  const sigue=b=>{const s=$('#rtS');s.onclick=()=>{i++;pon();scrollTo({top:0,behavior:'smooth'})}};
  function nombra(q){let hecho=0;Q.innerHTML=`<div class="lcard rp-q"><div class="ecg-tools"><span class="muted small">${i+1} de 10 · ${ok} ${ok===1?'acierto':'aciertos'}</span><button class="btn small" data-zoom="#rtTr">Ampliar</button></div><div class="ecg-scroll${q.doce?'':' strip-wrap'} anim" id="rtTr">${q.doce?Trazo.doce(q.def,q.p,q.seed):Trazo.tira(q.def,q.p,{dur:8,seed:q.seed})}</div><div class="opts" style="margin-top:14px">${q.ops.map((x,j)=>`<button class="opt" data-j="${j}"><span class="letter">${'ABCD'[j]}</span><span class="otext">${x.n}</span></button>`).join('')}</div><div id="rtF"></div></div>`;
   $$('.opt',Q).forEach(b=>b.onclick=()=>{if(hecho)return;hecho=1;const x=q.ops[+b.dataset.j],bien=x.k===q.k;if(bien)ok++;hist.push([q.n,bien,x.n]);vib(bien?14:[10,50,10]);if(q.ritmo)Stats.ritmo(q.k,bien);else Stats.visita();$$('.opt',Q).forEach((y,m)=>y.classList.add(q.ops[m].k===q.k?'ok':y===b?'bad':'dim'));
    const cr=q.ritmo?APR.ficha(q.k).crit:(q.def.info&&q.def.info.crit)||[];$('#rtF').innerHTML=`<div class="dx ${bien?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${bien?'Correcto':'Incorrecto'}</span><h3>${q.n}</h3>${cr.length?ul(cr.slice(0,3)):''}</div><div class="actions"><button class="btn primary" id="rtS">${i<9?'Siguiente':'Ver resultado'}</button></div>`;sigue()})}
  function mide(q){const[nm,tol]=MED[q.m];Q.innerHTML=`<div class="lcard rp-q"><p class="muted small" style="margin:0 0 4px">${i+1} de 10 · ${ok} ${ok===1?'acierto':'aciertos'}</p><h4 class="sc-t">Mide ${nm}</h4><div class="ecg-scroll strip-wrap anim" id="rtTr">${Trazo.tira(q.def,q.p,{dur:4,seed:q.seed})}</div><div id="rtF"><div class="actions"><button class="btn primary" id="rtV">Esta es mi medida</button></div></div></div>`;
   const box=$('#rtTr');Compas.abrir(box,{solo:q.m,ciego:true,fijo:true});
   $('#rtV').onclick=()=>{const v=Compas.valor(q.m),T=LIBRO.tiempos(q.m.toUpperCase(),{def:q.def,p:q.p,seed:q.seed}).filter(([a,b])=>b<4&&b-a>.03),med=T.map(([a,b])=>(b-a)*1000).sort((a,b)=>a-b),real=Math.round(med[Math.floor(med.length/2)]/10)*10,bien=Math.abs(v-real)<=Math.max(tol,q.m==='rr'?real*.05:0);if(bien)ok++;hist.push([`${nm[0].toUpperCase()+nm.slice(1)}: ${real} milisegundos`,bien,v+' milisegundos']);vib(bien?14:[10,50,10]);Stats.visita();
    Compas.cerrar();const sv=$('svg',box),H=sv.viewBox.baseVal.height,g=document.createElementNS('http://www.w3.org/2000/svg','g');g.setAttribute('class','lb-mk');g.innerHTML=T.map(([a,b],j)=>`<rect style="--d:${j*90}ms" x="${(10+a*25).toFixed(2)}" y="3" width="${((b-a)*25).toFixed(2)}" height="${H-6}" rx=".8" fill="#30b158" fill-opacity="${q.m==='rr'&&j%2?'.1':'.22'}" stroke="#30b158" stroke-width=".28"/>`).join('');sv.appendChild(g);
    const lec={pr:real>200?'Es un PR largo.':real<120?'Es un PR corto.':'Es un PR normal.',qrs:real>=120?'Es un QRS ancho.':'Es un QRS estrecho.',rr:`Equivale a ${Math.round(60000/real)} por minuto.`,qt:'Recuerda corregirlo con la frecuencia.'}[q.m];
    $('#rtF').innerHTML=`<div class="dx ${bien?'ok':'bad'}" style="margin-top:14px"><span class="ltag">${bien?'Buena medida':'Fuera de rango'}</span><h3>${real} milisegundos</h3><p style="margin:0">Tú mediste ${v}. ${lec} ${bien?'':`Se acepta una diferencia de ${Math.max(tol,q.m==='rr'?Math.round(real*.05):0)} milisegundos. `}En verde está la medida correcta.</p></div><div class="actions"><button class="btn primary" id="rtS">${i<9?'Siguiente':'Ver resultado'}</button></div>`;sigue()}}
  function fin(){if(cuenta){const s=SEM.get();s.r[k].best=Math.max(s.r[k].best,ok);s.r[k].id=R.id;SEM.put(s)}const m=medCl(ok);
   Q.innerHTML=`<div class="lcard rt-port fin"><div class="rt-med ${m}">${svgI('trofeo',54)}</div><div><h3>${ok} de 10</h3><p class="muted">${medTx(ok)||(ok>=6?'Muy cerca del bronce.':'Repasa el tema y vuelve a intentarlo.')}${cuenta?'':' Esta vuelta no contó.'}</p><div class="actions"><button class="btn primary" id="rtO">Volver al reto</button></div></div></div>
   <div class="lcard"><h4>Revisión</h4><ul class="res-list">${hist.map(([n,b,s],j)=>`<li><span class="ltag">${j+1}</span><span>${n}${b?'':`<small class="muted" style="display:block">Tu respuesta: ${s}</small>`}</span><span class="st ${b?'ok':'bad'}">${b?'Correcta':'Fallada'}</span></li>`).join('')}</ul></div>`;$('#rtO').onclick=()=>vReto(el)}
  pon()}
 port()}

/* =====================================================================
   Buscador general
   ===================================================================== */
const norm=s=>String(s).normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase();
const limpio=s=>String(s).replace(/\{([^{}>]+)>[^{}]+\}/g,'$1').replace(/(\^[A-Z]+)+/g,'').replace(/\*\*/g,'').replace(/<[^>]+>/g,'').replace(/^[-!] /gm,'').replace(/\s+/g,' ').trim();
const SIGLAS={fa:'fibrilación auricular',fv:'fibrilación ventricular',tv:'taquicardia ventricular',tsv:'taquicardia supraventricular',bav:'bloqueo auriculoventricular',brd:'bloqueo de rama derecha',brdhh:'bloqueo de rama derecha',bri:'bloqueo de rama izquierda',brihh:'bloqueo de rama izquierda',iam:'infarto',iamcest:'infarto elevación del st',scacest:'infarto elevación del st',wpw:'wolff-parkinson-white',hvi:'hipertrofia ventricular izquierda',hvd:'hipertrofia ventricular derecha',tep:'tromboembolia pulmonar',aesp:'actividad eléctrica sin pulso',riva:'ritmo idioventricular acelerado',tam:'taquicardia auricular multifocal',epoc:'enfermedad pulmonar obstructiva',rcp:'reanimación',esv:'extrasístoles auriculares',ev:'extrasístoles ventriculares',trin:'reentrada intranodal',trav:'reentrada auriculoventricular',mp:'marcapasos',k:'potasio',ca:'calcio',bav1:'bloqueo auriculoventricular de primer grado',bav2:'bloqueo auriculoventricular de segundo grado',bav3:'bloqueo auriculoventricular de tercer grado',adrenalina:'adrenalina',epinefrina:'adrenalina',noradrenalina:'norepinefrina',levofed:'norepinefrina',qtc:'qt corregido',temprana:'precoz',hiperkalemia:'hiperpotasemia',hiperkaliemia:'hiperpotasemia',hipercalemia:'hiperpotasemia',hipercaliemia:'hiperpotasemia',hipokalemia:'hipopotasemia',hipokaliemia:'hipopotasemia',hipocalemia:'hipopotasemia',hipocaliemia:'hipopotasemia',aleteo:'flutter',helicoidal:'torsade',torcida:'torsade',torsion:'torsade',marcapaso:'marcapasos',sca:'infarto',xilocaina:'lidocaína'};
const BUS=(()=>{let IX=null,VOC=null,w=null,sel=-1,pend=null;
 const jun=a=>a.filter(Boolean).map(x=>String(x).trim().replace(/[.;]+$/,'')).join('. ')+'.';
 const G=[['r','Ritmos','atlas','#e3002b'],['l','Lecturas','book','#0071e3'],['b','Guía de bolsillo','pocket','#0a84ff'],['a','Algoritmos','flow','#ff9f0a'],['c','Casos clínicos','cases','#00a1b3'],['e','Escenarios del monitor','monitor','#00a1b3'],['n','Mis notas','note','#bf5af2'],['g','Glosario','abc','#5e5ce6'],['s','Secciones','grid','#6e6e73']];
 function indice(){if(IX)return IX;const L=[],add=(g,t,s,x,h,o)=>L.push({g,t,s,x:limpio(x||''),h,...o});
  RITMOS_PLANO.forEach((r,i)=>{const f=APR.ficha(r.n);add('r',r.n,r.g,jun([f.def,...f.crit,f.causas,f.conducta,f.perla]),'#aprender/atlas/'+i,{mon:i})});
  (window.MP_RITMOS||[]).forEach((m,i)=>add('r',m.n,'Marcapasos definitivo',jun([m.def.info.def,...m.def.info.crit,m.f.causas,m.f.conducta]),'#aprender/marcapasos/'+i));
  Object.entries(LIBRO.CAP).forEach(([id,c])=>{let h,de;const[s,k]=id.split('/');if(s==='fundamentos'){const i=LEC.FUND.findIndex(x=>x.id===k);if(i<0)return;h='#aprender/fundamentos/'+i;de=LEC.FUND[i].t}else if(s==='pasos'){const i=LEC.PASOS.findIndex(x=>x.id===k);if(i<0)return;h='#aprender/pasos/'+i;de=LEC.PASOS[i].t.replace(/^\d+\. /,'')}else if(s==='r'){const n=id.slice(2);h='#aprender/atlas/'+idx(n);de=n}else if(s==='mp'){h='#aprender/marcapasos/'+k;de=window.MP_RITMOS[+k].n}else if(s==='alg'){h='#aprender/algoritmos/'+k;de=V14.ALG[k]?V14.ALG[k].t:'Algoritmos'}else{h='#aprender/'+id;de=FN.SEC[id]||c.t}
   c.s.forEach(([t,r,x],i)=>add('l',t,de,r.replace(/[.]$/,'')+'. '+x,h,{ap:i}))});
  V14.BOLS.forEach(([t,l])=>l.forEach(([a,b])=>add('b',a,t,b,'#aprender/bolsillo',{bq:a})));
  Object.entries(V14.ALG).forEach(([k,a])=>Object.values(a.n).forEach(n=>add('a',n.t,a.t,jun(n.d||[]),'#aprender/algoritmos/'+k)));
  LEC.CASES.forEach((c,i)=>add('c',c.titulo,'Caso de lectura '+(i+1),c.vineta,'#aprender/casos/lectura/'+i));(window.ECGC||[]).forEach((c,i)=>add('c',c.t,'Caso de guardia '+(i+1),jun([c.edad,c.motivo,c.ant]),'#aprender/casos/guardia/'+i));
  {const k=SEM.n();for(let i=0;i<=Math.min(k,SEM.C.length-1);i++){const c=SEM.caso(k-i);add('c',c.t,i?'Caso de una semana anterior':'Caso de la semana',c.vin,'#aprender/semana/caso-'+c.id)}}
  if(Monitor.escenarios)Monitor.escenarios().forEach(e=>add('e',e.t,'Escenario del monitor',e.d,'#monitor',{esc:e.id}));
  APRENDER.forEach(a=>add('s',a.t,'Aprender a leer',a.d,'#aprender/'+a.id));add('s','Monitor','Inicio','Monitor de signos vitales, desfibrilador, marcapasos y medicamentos','#monitor');if(typeof Escaner!=='undefined')add('s','Escanear para practicar','Inicio','Escáner: foto del electrocardiograma en papel con la cámara, lectura guiada, ejemplos y tus lecturas guardadas','#escanear');add('s','Instructivo del monitor','Inicio','Cómo usar cada botón del monitor','#instructivo');add('s','Reto semanal','Esta semana',RETOS[SEM.n()%RETOS.length].t,'#aprender/reto');
  [['Práctica rápida','rapida'],['Modo examen','examen'],['Contrarreloj','contrarreloj'],['Guardia nocturna','guardia'],['Tarjetas de repaso','tarjetas'],['Examen tipo ENARM','enarm']].forEach(([t,k])=>add('s',t,'Práctica','','#aprender/practica/'+k));
  if(window.GLOS)GLOS.forEach(([t,d,h,r,al])=>add('g',t,'Glosario',d+(al?'. '+al.replace(/\|/g,', '):''),'#aprender/glosario/'+norm(t).replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')));
  if(window.V21){add('s','Examen general','Cuestionarios y examen','Preguntas de todos los temas con tiempo y sin pistas','#aprender/examen');add('s','Mi avance','Inicio','Estadísticas de avance: lecturas, cuestionarios, ritmos, escenarios y puntos débiles','#avance')}
  L.forEach(x=>{x.T=norm(x.t);x.S=norm(x.s);x.X=norm(x.x);if(x.s==='Crecimientos'){const d=/derech/.test(x.T);x.X+=/^ventr/.test(x.T)?` hipertrofia crecimiento ventricular ${d?'derecha derecho':'izquierda izquierdo'}`:` crecimiento dilatacion auricular ${d?'derecha derecho':'izquierda izquierdo'}`}});VOC=new Set();L.forEach(x=>(x.T+' '+x.S+' '+(x.g==='l'?'':x.X)).split(/[^a-z0-9]+/).forEach(p=>{if(p.length>3)VOC.add(p)}));return IX=L}
 const conNotas=()=>{const N=FN.not();return indice().concat(Object.entries(N).map(([k,n])=>({g:'n',t:n.t,s:'Mi nota',x:n.x,h:'#aprender/'+k,T:norm(n.t),S:'mi nota',X:norm(n.x)})))};
 function lev(a,b,m){if(Math.abs(a.length-b.length)>m)return 9;let p=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const c=[i];for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1));p=c}return p[b.length]}
 const VACIAS=new Set('de del la el los las en un una y o a con por para que es al se'.split(' '));
 function tokens(q){return norm(q).split(/[^a-z0-9]+/).filter(x=>x&&!VACIAS.has(x))}
 function puntua(L,tk){const out=[];const fr=tk.join(' ');for(const x of L){let s=0,falla=0;for(const t of tk){const it=x.T.indexOf(t);let v=0;if(it===0)v=60;else if(it>0)v=/[^a-z0-9]/.test(x.T[it-1])?42:(t.length>3?16:0);if(!v){const is=x.S.indexOf(t);if(is>=0&&(is===0||/[^a-z0-9]/.test(x.S[is-1])))v=14}if(!v){const re=x.X.search(new RegExp('(^|[^a-z0-9])'+t));if(re>=0)v=6}if(!v){falla=1;break}s+=v}
   if(falla)continue;if(x.T.includes(fr))s+=30;if(x.T===fr)s+=60;s+=(s>=14?{r:14,b:8,a:6,n:20,s:4,e:2,c:1,l:0}:{r:1,b:7,a:3,n:20,s:2,e:1,c:0,l:5})[x.g]-x.T.length*.08;out.push([s,x])}return out.sort((a,b)=>b[0]-a[0])}
 function busca(q){const L=conNotas();let tk=tokens(q),nota='';if(!tk.length)return{R:[],tk,nota};
  const exp=tk.flatMap(t=>SIGLAS[t]&&SIGLAS[t]!==t?tokens(SIGLAS[t]):[t]);if(exp.join()!==tk.join()){nota='Buscando: '+tk.map(t=>SIGLAS[t]||t).join(' ');tk=exp}
  let R=puntua(L,tk);if(!R.length){const c=tk.map(t=>{if(t.length<4)return t;const m=t.length>6?2:1;let b=t,bd=9;for(const v of VOC){const d=lev(t,v.slice(0,Math.max(t.length,v.length<=t.length+m?v.length:t.length)),m);if(d<bd&&d<=m){bd=d;b=v;if(d<1)break}}return b});if(c.join()!==tk.join()){R=puntua(L,c);if(R.length){nota='Resultados para: '+c.join(' ');tk=c}}}
  return{R,tk,nota}}
 function marca(txt,tk){const n=norm(txt);if(n.length!==txt.length)return esc(txt);const m=new Uint8Array(txt.length);tk.forEach(t=>{let i=-1;while((i=n.indexOf(t,i+1))>=0){if(i&&/[a-z0-9]/.test(n[i-1])&&t.length<4)continue;m.fill(1,i,i+t.length)}});let h='',on=0;for(let i=0;i<txt.length;i++){if(m[i]&&!on){h+='<mark>';on=1}else if(!m[i]&&on){h+='</mark>';on=0}h+=esc(txt[i])}return h+(on?'</mark>':'')}
 function trozo(x,tk){const X=x.X;let p=-1;for(const t of tk){const i=X.search(new RegExp('(^|[^a-z0-9])'+t));if(i>=0){p=i;break}}if(p<0)p=0;let a=Math.max(0,p-45);if(a)a=x.x.indexOf(' ',a)+1;const b=a+135;return(a?'…':'')+marca(x.x.slice(a,b),tk)+(b<x.x.length?'…':'')}
 const rec=()=>store.get('busquedas',[]);
 const SUG=['Fibrilación auricular','QT largo','Sgarbossa','Hiperpotasemia','V4R','Mobitz II','Adrenalina','Wellens'];
 function vacio(){const r=rec();return`${r.length?`<div class="bq-s"><h4>Recientes <button id="bqLim">Borrar</button></h4><div class="bq-ch">${r.map(x=>`<button data-q="${esc(x)}">${svgI('clock',15)}${esc(x)}</button>`).join('')}</div></div>`:''}<div class="bq-s"><h4>Prueba con</h4><div class="bq-ch">${SUG.map(x=>`<button data-q="${x}">${x}</button>`).join('')}</div></div><p class="bq-ay">También entiende siglas como FA, BAV o WPW, y busca dentro de las lecturas y de tus notas.</p>`}
 function pinta(mas){const q=$('#bqI').value.trim(),o=$('#bqR');sel=-1;$('#bqX').hidden=!q;if(!q){o.innerHTML=vacio();$$('[data-q]',o).forEach(b=>b.onclick=()=>{$('#bqI').value=b.dataset.q;pinta()});const l=$('#bqLim');if(l)l.onclick=()=>{store.set('busquedas',[]);pinta()};return}
  const{R,tk,nota}=busca(q);if(!R.length){o.innerHTML=`<div class="bq-no">${svgI('search',40)}<h3>No encontré «${esc(q)}»</h3><p>Prueba con otra palabra o con menos letras.</p></div>`;return}
  const gr=G.map(g=>({g,l:R.filter(x=>x[1].g===g[0]),m:0})).filter(x=>x.l.length);gr.forEach(x=>x.m=x.l[0][0]);gr.sort((a,b)=>b.m-a.m);let n=0;
  o.innerHTML=(nota?`<p class="bq-nota">${esc(nota)}</p>`:'')+gr.map(({g,l})=>{const lim=mas===g[0]?30:4;return`<section class="bq-g"><h4 style="--c:${g[3]}">${svgI(g[2],16)}${g[1]}<span>${l.length}</span></h4>${l.slice(0,lim).map(([,x])=>`<div class="bq-it" style="--d:${Math.min(n,12)*26}ms" data-n="${n++}"><button class="bq-a" data-ix="${R.findIndex(y=>y[1]===x)}"><b>${marca(x.t,tk)}</b><small>${marca(x.s,tk)}</small>${x.x&&(x.g==='l'||x.g==='b'||x.g==='n'||x.g==='a'||!tk.every(t=>x.T.includes(t)))?`<span>${trozo(x,tk)}</span>`:''}</button>${x.mon!=null?`<button class="bq-m" data-mon="${x.mon}" aria-label="Abrir ${esc(x.t)} en el monitor">${svgI('monitor',18)}</button>`:''}</div>`).join('')}${l.length>lim?`<button class="bq-mas" data-mas="${g[0]}">Ver ${Math.min(30,l.length)-lim} más</button>`:''}</section>`}).join('');
  $$('.bq-a',o).forEach(b=>b.onclick=()=>ir(R[+b.dataset.ix][1],q));$$('[data-mon]',o).forEach(b=>b.onclick=()=>{guarda(q);Monitor.preset(+b.dataset.mon,{back:location.hash||'#inicio',label:'Regresar'});sal('#monitor')});$$('[data-mas]',o).forEach(b=>b.onclick=()=>pinta(b.dataset.mas))}
 const guarda=q=>{const r=rec().filter(x=>norm(x)!==norm(q));r.unshift(q);store.set('busquedas',r.slice(0,6))};
 function sal(h){const mismo=(location.hash||'#inicio')===h,p=history.state&&history.state.bus;cerrar(true);if(mismo){if(p)history.back();setTimeout(route,60);return}if(p)location.replace(h);else location.hash=h}
 function ir(x,q){guarda(q);if(x.esc){if(current==='monitor')return;Monitor.abrirEscenario(x.esc);return sal('#monitor')}pend=x.ap!=null||x.bq?x:null;sal(x.h)}
 /* Al llegar: abre el apartado exacto de la lectura y lo hace brillar */
 function llega(el){if(!pend)return;const x=pend;pend=null;setTimeout(()=>{if(x.bq){const i=$('#bq');if(i){i.value=x.bq;i.oninput();const d=$('#bList dt');if(d){d.scrollIntoView({behavior:'smooth',block:'center'});d.classList.add('lb-foco')}}return}
  const s=$(`.lb-s[data-i="${x.ap}"]`,el);if(!s)return;$$('.lb-s.on',el).forEach(y=>{if(y!==s)$('.lb-q',y).click()});if(!s.classList.contains('on'))$('.lb-q',s).click();setTimeout(()=>{const y=s.getBoundingClientRect().top+scrollY-84;scrollTo({top:y,behavior:reduced?'auto':'smooth'});s.classList.add('lb-foco');setTimeout(()=>s.classList.remove('lb-foco'),2600)},520)},380)}
 function mueve(k){const L=$$('.bq-a');if(!L.length)return;sel=(sel+k+L.length)%L.length;L.forEach((b,i)=>b.parentNode.classList.toggle('sel',i===sel));L[sel].scrollIntoView({block:'nearest'})}
 function abrir(q=''){if(w||!$('#welcome').hidden)return;w=document.createElement('div');w.id='bq16';w.className='bq';w.setAttribute('role','dialog');w.setAttribute('aria-label','Buscar en EKG');
  w.innerHTML=`<div class="bq-c"><div class="bq-h"><label>${svgI('search',21)}<input id="bqI" type="text" inputmode="search" enterkeyhint="search" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Ritmos, temas, casos, dosis…" value="${esc(q)}"><button id="bqX" aria-label="Borrar" hidden>${svgI('x16',16)}</button></label><button class="bq-can" id="bqC">Cancelar</button></div><div class="bq-r" id="bqR"></div></div>`;
  document.body.appendChild(w);hold('buscar');try{history.pushState({bus:1},'')}catch(e){}requestAnimationFrame(()=>w&&w.classList.add('on'));const i=$('#bqI');i.focus();let t;i.oninput=()=>{clearTimeout(t);t=setTimeout(()=>w&&pinta(),70)};
  i.onkeydown=e=>{if(e.key==='ArrowDown'){e.preventDefault();mueve(1)}else if(e.key==='ArrowUp'){e.preventDefault();mueve(-1)}else if(e.key==='Enter'){clearTimeout(t);if(sel<0)pinta();const L=$$('.bq-a');if(L.length){e.preventDefault();L[Math.max(0,sel)].click()}}};
  $('#bqX').onclick=()=>{i.value='';pinta();i.focus()};$('#bqC').onclick=()=>cerrar();w.onclick=e=>{if(e.target===w)cerrar()};setTimeout(()=>{indice();if(w)pinta()},30)}
 function cerrar(sin){if(!w)return;const v=w;w=null;v.classList.remove('on');release('buscar',300);setTimeout(()=>v.remove(),320);if(!sin&&history.state&&history.state.bus)history.back()}
 addEventListener('popstate',()=>{if(w)cerrar(true)});
 document.addEventListener('keydown',e=>{if(w&&e.key==='Escape'){cerrar();return}if(w||current==='monitor')return;const c=e.target.closest&&e.target.closest('input,textarea,select');if((e.key==='k'&&(e.ctrlKey||e.metaKey))||(e.key==='/'&&!c)){e.preventDefault();abrir()}});
 return{abrir,cerrar,busca,llega,indice}})();
I.x16='<path d="M6 6l12 12M18 6L6 18"/>';
{const b=document.createElement('button');b.className='ib';b.id='btnBus';b.setAttribute('aria-label','Buscar');b.title='Buscar';b.innerHTML=svgI('search',20);b.onclick=()=>BUS.abrir();$('#btnTheme').before(b)}

/* ---------- Tarjeta nueva, buscador en Aprender y enrutador ---------- */
{const i=APRENDER.findIndex(x=>x.id==='biblio');APRENDER.splice(i<0?APRENDER.length:i,0,{id:'favoritos',t:'Favoritos y notas',d:'Lo que marcaste con estrella y lo que escribiste con tus palabras.',ic:'star',c:'#ff9f0a'});
 const e=APRENDER.find(x=>x.id==='errores');if(e)e.d='Lo que fallas regresa en 1, 3, 7, 14 y 30 días, hasta que lo domines.'}
const campoHTML=()=>`<button class="bq-campo rise" style="--i:3" id="bqCampo" onclick="EX.buscar()">${svgI('search',20)}<span>Buscar un ritmo, un tema, un caso o una dosis</span></button>`;
{const orig=APR.route;APR.route=(el,p)=>{const[sec,a,b]=p;let r;
 if(sec==='errores')vRepaso(el);else if(sec==='favoritos')FN.vista(el);else if(sec==='semana')vSemana(el,a,b==='otra');else if(sec==='reto')vReto(el);else r=orig(el,p);
 if(r!==false){try{FN.barra(el,p);BUS.llega(el)}catch(e){console.error(e)}}return r}}
const pendientes=()=>REP.hoy().length;
return{buscar:BUS.abrir,busca:BUS.busca,indice:BUS.indice,semanaHTML,campoHTML,REP,SEM,FN,RETOS,pendientes}})();
window.EX=EX;

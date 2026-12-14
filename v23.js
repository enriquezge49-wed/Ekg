/* GECHIEN: EKG · versión 2.3: apartado de Sugerencias dentro de Ayuda.
   La sugerencia se arma aquí y se envía por correo a gechien.2026@gmail.com: se abre la app de correo del usuario con todo ya escrito.
   No usa servidor ni guarda nada fuera del dispositivo. Si la app de correo no abre, se puede copiar el texto.
   Realizado por Dr. Genaro Chicatti Enríquez · Colaborador: Dr. Juvenal Rasgado Gurrion */
'use strict';
const Sugerencias=(()=>{
 const CORREO='gechien.2026@gmail.com',MAX=1500,KEY='sugBorrador';
 const TIPOS=[
  ['error','Error médico','Un dato, una dosis o un criterio que no es correcto','#ff375f','<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="4"/>'],
  ['falla','Falla de la app','Algo se traba, no carga o se ve mal','#ff9f0a','<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>'],
  ['idea','Idea nueva','Algo que te gustaría tener','#0071e3','<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/>'],
  ['otro','Otro','Un comentario general','#8668ff','<path d="M4 5h16v11H9l-5 4z"/>']];
 const SECC=['Toda la aplicación','Inicio y ritmo del día','Aprender: fundamentos','Aprender: lectura en 7 pasos','Aprender: atlas de ritmos','Aprender: casos clínicos','Aprender: práctica','Cuestionarios y examen','Glosario','Mi avance','Monitor','Monitor: escenarios','Monitor: panel de instructor','Monitor: medicamentos y dosis'];
 const ESTR=['','Muy mala','Mala','Regular','Buena','Excelente'];
 const STAR='<svg viewBox="0 0 24 24" width="34" height="34" aria-hidden="true"><path d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/></svg>';
 const esc=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 let ultimo='',n=0;

 /* Borrador: si el usuario sale a mitad de la sugerencia, la encuentra igual al volver */
 const borrador=()=>Object.assign({tipo:'',sec:'',det:'',estr:0,msg:'',nom:''},store.get(KEY,{})||{});
 const guarda=f=>store.set(KEY,leer(f));
 function leer(f){return{tipo:f.dataset.tipo||'',estr:+f.dataset.estr||0,sec:$('[data-sg=sec]',f).value,det:$('[data-sg=det]',f).value.trim(),msg:$('[data-sg=msg]',f).value.trim(),nom:$('[data-sg=nom]',f).value.trim()}}

 function form(ctx={}){const d=borrador(),id='sg'+(++n);
  if(ctx.sec&&!d.msg){d.sec=ctx.sec;if(ctx.det)d.det=ctx.det}
  if(!d.sec)d.sec=SECC[0];
  return`<div class="sg-form" data-tipo="${esc(d.tipo)}" data-estr="${d.estr}">
  <div class="sg-campo"><p class="sg-lbl" id="${id}t">¿Qué nos quieres contar?</p>
   <div class="sg-tipos" role="radiogroup" aria-labelledby="${id}t">${TIPOS.map(([k,t,s,c,ic])=>`<button type="button" class="sg-tipo${d.tipo===k?' on':''}" role="radio" aria-checked="${d.tipo===k}" data-sgt="${k}" style="--c:${c}"><span class="sg-ti"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ic}</svg></span><b>${t}</b><small>${s}</small></button>`).join('')}</div></div>
  <div class="sg-campo"><label class="sg-lbl" for="${id}s">¿En qué parte de la app?</label>
   <div class="sg-fila"><select id="${id}s" data-sg="sec">${SECC.map(s=>`<option${s===d.sec?' selected':''}>${s}</option>`).join('')}</select>
   <input type="text" data-sg="det" maxlength="80" value="${esc(d.det)}" placeholder="Tema, ritmo o escenario (opcional)" aria-label="Tema, ritmo o escenario"></div></div>
  <div class="sg-campo"><p class="sg-lbl" id="${id}e">¿Qué tan contento estás con la app?</p>
   <div class="sg-estr" role="radiogroup" aria-labelledby="${id}e">${[1,2,3,4,5].map(i=>`<button type="button" class="${i<=d.estr?'on':''}" role="radio" aria-checked="${i===d.estr}" aria-label="${i} de 5: ${ESTR[i]}" data-sge="${i}">${STAR}</button>`).join('')}<span class="sg-etx" aria-hidden="true">${d.estr?ESTR[d.estr]:'Toca una estrella'}</span></div></div>
  <div class="sg-campo"><label class="sg-lbl" for="${id}m">Tu sugerencia</label>
   <textarea id="${id}m" data-sg="msg" maxlength="${MAX}" rows="5" placeholder="Cuéntanos con detalle: qué viste, dónde y qué esperabas. Si es un error médico, di cuál es el dato correcto y de qué fuente sale.">${esc(d.msg)}</textarea>
   <span class="sg-cont"><span data-sg="cont">${d.msg.length}</span> de ${MAX}</span></div>
  <div class="sg-campo"><label class="sg-lbl" for="${id}n">Tu nombre o correo <em>(opcional)</em></label>
   <input id="${id}n" type="text" data-sg="nom" maxlength="80" value="${esc(d.nom)}" placeholder="Solo si quieres que te respondamos" autocomplete="email"></div>
  <p class="sg-falta" data-sg="falta" role="alert"></p>
  <div class="sg-acc"><a class="pill sg-env" href="mailto:${CORREO}" data-sg="enviar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18v14H3z"/><path d="m3 6 9 7 9-7"/></svg>Enviar por correo</a></div>
  <p class="sg-nota">Se abrirá tu app de correo con la sugerencia ya escrita, dirigida a <b>${CORREO}</b>: solo revisa y toca Enviar. Se agregan la versión de la app y el tipo de dispositivo para ayudarnos a resolver fallas.</p>
  <div class="sg-ok" data-sg="ok" hidden></div></div>`}

 function dispositivo(){const u=navigator.userAgent||'';
  const so=/Android/i.test(u)?'Android':/iPhone|iPod/.test(u)?'iPhone':/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'iPad':/Windows/.test(u)?'Computadora con Windows':/Macintosh/.test(u)?'Mac':/Linux/.test(u)?'Computadora con Linux':'Otro';
  const inst=matchMedia('(display-mode: standalone)').matches||navigator.standalone?'app instalada':'en el navegador';
  return`${so} · ${inst} · pantalla de ${innerWidth} × ${innerHeight} · modo ${root.classList.contains('dark')?'oscuro':'claro'}`}
 function armar(d){const tipo=(TIPOS.find(t=>t[0]===d.tipo)||[])[1]||'Sin tipo',sec=d.sec+(d.det?` (${d.det})`:'');
  const f=new Date(),fecha=f.toLocaleDateString('es-MX',{day:'numeric',month:'long',year:'numeric'})+', '+f.toLocaleTimeString('es-MX',{hour:'2-digit',minute:'2-digit'});
  const asunto=`GECHIEN: EKG · ${tipo} · ${d.sec}${d.estr?` · ${d.estr} de 5`:''}`;
  const cuerpo=['Sugerencia para GECHIEN: EKG','',`Tipo: ${tipo}`,`Sección: ${sec}`,`Calificación: ${d.estr?'★'.repeat(d.estr)+'☆'.repeat(5-d.estr)+` (${d.estr} de 5, ${ESTR[d.estr]})`:'Sin calificar'}`,'','Sugerencia:',d.msg,'',`Nombre o correo para responder: ${d.nom||'No lo dejó'}`,'','Datos para revisar fallas:',`${VERSION} · ${dispositivo()}`,`Fecha: ${fecha}`].join('\n');
  return{asunto,cuerpo,url:`mailto:${CORREO}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(cuerpo.replace(/\n/g,'\r\n'))}`}}

 function revisa(f){const p=$('[data-sg=falta]',f);if(p&&p.textContent)falta(f,leer(f),true)}
 function falta(f,d,quieto){const m=[];$$('.sg-mal',f).forEach(x=>x.classList.remove('sg-mal'));
  if(!d.tipo){m.push('elige qué nos quieres contar');$('.sg-tipos',f).classList.add('sg-mal')}
  if(d.msg.length<10){m.push(d.msg?'escribe un poco más en tu sugerencia':'escribe tu sugerencia');$('[data-sg=msg]',f).classList.add('sg-mal')}
  const p=$('[data-sg=falta]',f);p.textContent=m.length?'Falta: '+m.join(' y ')+'.':'';if(m.length&&!quieto){p.classList.remove('in');void p.offsetWidth;p.classList.add('in');const x=$('.sg-mal',f);if(x)x.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'})}
  return m.length>0}

 function enviado(f,d,a){ultimo=`Para: ${CORREO}\nAsunto: ${a.asunto}\n\n${a.cuerpo}`;store.set(KEY,null);store.set('sugEnviadas',(store.get('sugEnviadas',0)||0)+1);
  const ok=$('[data-sg=ok]',f);ok.innerHTML=`<span class="sg-okic"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg></span><h3>¡Gracias${d.nom&&!/@/.test(d.nom)?', '+esc(d.nom.split(' ')[0]):''}!</h3><p>Se abrió tu app de correo con la sugerencia ya escrita. <b>Revísala y toca Enviar</b> para que nos llegue.</p><p class="sg-nota">¿No se abrió ninguna app de correo? Copia el texto y mándalo desde tu correo a <b>${CORREO}</b>.</p><div class="sg-acc"><button type="button" class="pill ghost" data-sg="copiar">Copiar el texto</button><button type="button" class="pill ghost" data-sg="otra">Escribir otra sugerencia</button></div>`;
  ok.hidden=false;f.classList.add('sg-hecho');ok.scrollIntoView({behavior:reduced?'auto':'smooth',block:'center'})}

 function copiar(){const fin=()=>toast('Texto copiado. Pégalo en un correo a '+CORREO,3600);
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(ultimo).then(fin,viejo);else viejo();
  function viejo(){const t=document.createElement('textarea');t.value=ultimo;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0;top:0';document.body.appendChild(t);t.select();try{document.execCommand('copy');fin()}catch(e){toast('No se pudo copiar: escribe a '+CORREO,4200)}t.remove()}}

 function estrellas(f,v){f.dataset.estr=v;$$('[data-sge]',f).forEach(b=>{const i=+b.dataset.sge;b.classList.toggle('on',i<=v);b.setAttribute('aria-checked',i===v)});$('.sg-etx',f).textContent=v?ESTR[v]:'Toca una estrella'}

 /* Un solo juego de eventos para todos los formularios (en Ayuda y en la hoja que abre el monitor) */
 document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-sgt],[data-sge],[data-sg=enviar],[data-sg=copiar],[data-sg=otra],[data-sg-ir]');if(!t)return;
  if(t.dataset.sgIr!=null){e.preventDefault();ir();return}
  const f=t.closest('.sg-form');if(!f)return;
  if(t.dataset.sgt){f.dataset.tipo=t.dataset.sgt;$$('[data-sgt]',f).forEach(b=>{const on=b===t;b.classList.toggle('on',on);b.setAttribute('aria-checked',on)});$('.sg-tipos',f).classList.remove('sg-mal');guarda(f);revisa(f);return}
  if(t.dataset.sge){const v=+t.dataset.sge;estrellas(f,+f.dataset.estr===v?0:v);guarda(f);return}
  const q=t.dataset.sg;
  if(q==='enviar'){const d=leer(f);if(falta(f,d)){e.preventDefault();return}const a=armar(d);t.href=a.url;setTimeout(()=>enviado(f,d,a),350);return}
  if(q==='copiar'){copiar();return}
  if(q==='otra'){const w=document.createElement('div');w.innerHTML=form();f.replaceWith(w.firstElementChild);return}});
 document.addEventListener('input',e=>{const f=e.target.closest&&e.target.closest('.sg-form');if(!f)return;
  if(e.target.dataset.sg==='msg'){$('[data-sg=cont]',f).textContent=e.target.value.length;revisa(f)}
  guarda(f)});
 document.addEventListener('change',e=>{const f=e.target.closest&&e.target.closest('.sg-form');if(f)guarda(f)});

 function seccion(){return`<section class="glass gsec sg-sec rise" style="--i:13;--c:#03aa49" id="sugerencias"><div class="gh"><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg></span><h3>Sugerencias</h3></div>
  <p class="muted">¿Encontraste un error, algo falla o se te ocurre una mejora? Escríbenos: cada sugerencia la lee el equipo que hace GECHIEN: EKG.</p>${form()}</section>`}
 function aviso(){return`<button type="button" class="sg-banner glass rise" style="--i:3" data-sg-ir><span class="ic"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 9.5h8M8 12.5h5"/></svg></span><span><b>Sugerencias</b><small>¿Un error, una falla o una idea? Cuéntanos.</small></span><svg class="sg-fl" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>`}
 function ir(){const s=$('#sugerencias');if(!s)return;s.scrollIntoView({behavior:reduced?'auto':'smooth',block:'start'});s.classList.remove('sg-luz');void s.offsetWidth;s.classList.add('sg-luz')}

 /* Ayuda: aviso arriba y el apartado completo al final */
 if(typeof Ayuda!=='undefined'){const base=Ayuda.vista;
  Ayuda.vista=()=>{const h=base(),i=h.indexOf('<div class="guide">');const x=i<0?h+seccion():h.slice(0,i)+aviso()+h.slice(i)+seccion();
   if(/^#ayuda\/sugerencias/.test(location.hash))setTimeout(ir,350);return x}}

 /* Hoja con el formulario, para abrirla desde el monitor u otra pantalla */
 function abrir(ctx,alCerrar){sheet(`<div class="sg-hoja"><p class="date">Sugerencias</p><h2>Cuéntanos</h2>${form(ctx)}<button class="pill ghost sg-cerrar" id="sheetOk">Cerrar</button></div>`,alCerrar)}
 return{abrir,ir,CORREO}})();
if(/^#ayuda/.test(location.hash)&&typeof route==='function')setTimeout(route,0);

/* Funcionamiento sin internet: guarda la aplicación en el dispositivo.
   La app abre siempre con la copia guardada, completa y de una sola versión: no espera a la red ni mezcla archivos viejos con nuevos.
   Para publicar cambios hay que subir CACHE: el navegador descarga la versión nueva aparte y la app avisa con la pestañita. */
const CACHE='ekg-3.2.2';
const APP=['./','index.html','app.css','fuentes/inter-latin.woff2','monitor.css','app.js','motor.js','ritmos.js','monitor.js','trazo.js','leccion.js','leccion.css','v13.css','v14.css','v14-datos.js','v14-guardia.js','v14.js','v15.js','v15.css','v16.js','v16-libro.js','v16-fundamentos.js','v16-pasos.js','v16-atlas.js','v16-otros.js','v16.css','v16-compas.js','v16-casos.js','v16-extra.js','v16-extra.css','v17.css','v20.css','v20.js','v21.css','v22.css','v23.css','v23.js','v21.js','v21-preguntas.js','v21-glosario.js','ilustra.js','fichas.js','casos-guardia.js','aprender.js','v30.css','v30.js','v31.css','v31.js','v32.css','v32.js','img/v32/dia.webp','img/v32/noche.webp','cor31-datos.js','cielo.js','cielo-datos.js','img/v30/aprender.webp','img/v30/aprender-0.webp','img/v30/monitor.webp','img/v30/monitor-0.webp','img/v30/ekg.webp','img/v30/ekg-0.webp','img/v30/consultas.webp','img/v30/consultas-0.webp','img/v30/practica.webp','img/v30/practica-0.webp','img/v30/avance.webp','img/v30/avance-0.webp','img/v30/wsun.webp','img/v30/wpar.webp','img/v30/wparn.webp','img/v30/wcloud.webp','img/v30/wrain.webp','img/v30/wtor.webp','img/v30/wmoon.webp','img/v31/ajustes.webp','img/v31/algoritmos.webp','img/v31/biblio.webp','img/v31/bolsillo.webp','img/v31/comparar.webp','img/v31/corazon-m.webp','img/v31/corazon.webp','img/v31/cuestionarios.webp','img/v31/errores.webp','img/v31/favoritos.webp','img/v31/fundamentos.webp','img/v31/glosario.webp','img/v31/guardia.webp','img/v31/marcapasos.webp','img/v31/pasos.webp','img/v31/variantes.webp','manifest.webmanifest','icons/v5/icon-192.png','icons/v5/icon-512.png','icons/v5/maskable-512.png','icons/v5/apple-touch-icon.png','icons/v5/favicon-48.png'];
/* Cloudflare redirige index.html a /; Chrome no abre una página guardada como respuesta redirigida, así que se guarda limpia */
const limpia=r=>r.redirected?r.blob().then(b=>new Response(b,{status:r.status,statusText:r.statusText,headers:r.headers})):Promise.resolve(r);
/* cache:'reload' evita guardar una copia vieja del navegador */
const llenar=(c,l)=>Promise.all(l.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok||new URL(r.url).origin!==location.origin)throw new Error(u);return limpia(r).then(x=>c.put(u,x))})));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>llenar(c,APP)).then(()=>self.skipWaiting()))});
/* Solo borra copias de EKG: otras aplicaciones publicadas en el mismo sitio guardan las suyas aquí */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ekg-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* Si falta algún archivo en la copia (por ejemplo, el sistema liberó espacio), lo repone */
const reponer=()=>caches.open(CACHE).then(c=>Promise.all(APP.map(u=>c.match(u).then(r=>r?null:u))).then(f=>llenar(c,f.filter(Boolean)))).catch(()=>{});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),nav=e.request.mode==='navigate';
  if(u.origin===location.origin){
    if(!u.href.startsWith(self.registration.scope))return;
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(x=>{if(!nav)throw x;return c.match('index.html').then(i=>{if(i)return i;throw x})}))));
    if(nav)e.waitUntil(reponer());
  }
});

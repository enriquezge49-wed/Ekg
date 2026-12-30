/* Funcionamiento sin internet: guarda la aplicación en el dispositivo.
   La app abre siempre con la copia guardada, completa y de una sola versión: no espera a la red ni mezcla archivos viejos con nuevos.
   Para publicar cambios hay que subir CACHE: el navegador descarga la versión nueva aparte y la app avisa con la pestañita. */
const CACHE='ekg-2.3.2',FUENTES='ekg-fuentes';
const APP=['./','app.css','monitor.css','app.js','motor.js','ritmos.js','monitor.js','trazo.js','leccion.js','leccion.css','v13.css','v14.css','v14-datos.js','v14-guardia.js','v14.js','v15.js','v15.css','v16.js','v16-libro.js','v16-fundamentos.js','v16-pasos.js','v16-atlas.js','v16-otros.js','v16.css','v16-compas.js','v16-casos.js','v16-extra.js','v16-extra.css','v17.css','v20.css','v20.js','v21.css','v22.css','v23.css','v23.js','v21.js','v21-preguntas.js','v21-glosario.js','ilustra.js','fichas.js','casos-guardia.js','aprender.js','manifest.webmanifest','icons/v5/icon-192.png','icons/v5/icon-512.png','icons/v5/maskable-512.png','icons/v5/apple-touch-icon.png','icons/v5/favicon-48.png'];
/* En la lista va './' y no index.html: Cloudflare redirige index.html a la raíz, y una respuesta redirigida no se puede guardar */
/* cache:'reload' evita guardar una copia vieja del navegador */
const llenar=(c,l)=>Promise.all(l.map(u=>fetch(new Request(u,{cache:'reload'})).then(r=>{if(!r.ok||r.redirected)throw new Error(u);return c.put(u,r)})));
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>llenar(c,APP)).then(()=>self.skipWaiting()))});
/* Solo borra copias de EKG: otras aplicaciones publicadas en el mismo sitio guardan las suyas aquí */
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ekg-')&&k!==CACHE&&k!==FUENTES).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
/* Si falta algún archivo en la copia (por ejemplo, el sistema liberó espacio), lo repone */
const reponer=()=>caches.open(CACHE).then(c=>Promise.all(APP.map(u=>c.match(u).then(r=>r?null:u))).then(f=>llenar(c,f.filter(Boolean)))).catch(()=>{});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url),nav=e.request.mode==='navigate';
  if(u.origin===location.origin){
    /* Acceso con código (Cloudflare Access): su dirección propia y el regreso a entrar van siempre a la red */
    if(u.pathname.startsWith('/cdn-cgi/')||nav&&u.searchParams.has('entrar'))return;
    if(!u.href.startsWith(self.registration.scope))return;
    e.respondWith(caches.open(CACHE).then(c=>c.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request).catch(x=>{if(!nav)throw x;return c.match('./').then(i=>{if(i)return i;throw x})}))));
    if(nav)e.waitUntil(reponer());
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open(FUENTES).then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok||n.type==='opaque')c.put(e.request,n.clone());return n}))));
  }
});

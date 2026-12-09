/* Funcionamiento sin internet: guarda la aplicación en el dispositivo */
const CACHE='ekg-1.5';
const APP=['./','index.html','app.css','monitor.css','app.js','motor.js','ritmos.js','monitor.js','trazo.js','leccion.js','leccion.css','v13.css','v14.css','v14-datos.js','v14-guardia.js','v14.js','v15.js','v15.css','v16.js','v16-libro.js','v16-fundamentos.js','v16-pasos.js','v16-atlas.js','v16-otros.js','v16.css','v16-compas.js','v16-casos.js','v16-extra.js','v16-extra.css','ilustra.js','fichas.js','casos-guardia.js','aprender.js','manifest.webmanifest','icons/v4/icon-192.png','icons/v4/icon-512.png','icons/v4/maskable-512.png','icons/v4/apple-touch-icon.png','icons/v4/favicon-48.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(APP)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url);
  if(u.origin===location.origin){
    e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const cp=n.clone();caches.open(CACHE).then(c=>c.put(e.request,cp));return n})));
  }
});

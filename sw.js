/* Mise en cache pour un usage hors ligne. Change VERSION à chaque mise à jour du site. */
const VERSION='fluo-v8';
const FILES=['./','index.html','icon.svg','favicon-32.png','apple-touch-icon.png','icon-192.png','icon-512.png','icon-maskable-512.png','manifest.webmanifest'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname==='api.languagetool.org')return;
  /* réseau d'abord pour le site (mises à jour), cache en secours ; cache d'abord pour les polices */
  const font=/fonts\.(googleapis|gstatic)\.com/.test(u.hostname);
  e.respondWith(font?caches.match(e.request).then(r=>r||fetch(e.request).then(res=>{const c=res.clone();caches.open(VERSION).then(k=>k.put(e.request,c));return res}))
    :fetch(e.request).then(res=>{if(u.origin===location.origin){const c=res.clone();caches.open(VERSION).then(k=>k.put(e.request,c))}return res}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});

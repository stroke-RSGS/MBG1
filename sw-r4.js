const CACHE='mbg-r4-offline-v1';
const games=['mbg-simulator','kopdes-simulator','nyelip-tol-jakarta','sling-orbit','flow-lock','slipstream-dash'];
const paths=['./index.html','./index-v4.html','./tes-grafis-r4.html','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./shared/mbg-sdk-r4.js','./shared/mbg-r4.js','./shared/three-fx-r4.js','./shared/three-r128-r4.min.js',...games.map(g=>'./games/'+g+'-r4.html'),...games.map(g=>'./thumbnails/'+g+'.png')];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(paths)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('mbg-r4-offline-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const req=e.request;if(req.method!=='GET'||new URL(req.url).origin!==location.origin)return;
 if(req.mode==='navigate'){
  e.respondWith(fetch(req).catch(async()=>{const cache=await caches.open(CACHE);return (await cache.match(req,{ignoreSearch:true}))||(await cache.match('./index-v4.html'));}));return;
 }
 e.respondWith(caches.match(req).then(cached=>cached||fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy));}return res;})));
});

// Petri: guarda a app no telemóvel para abrir sem internet.
// Ao mudar o index.html, sobe o número da versão para os telemóveis receberem a nova.
const V='petri-curso-v5';
const F=['./','index.html','manifest.json','icon-192.png','icon-512.png'];
const FONTES=['https://fonts.googleapis.com','https://fonts.gstatic.com'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const o=new URL(e.request.url).origin;
  if(FONTES.includes(o)){ // letras: primeiro a cópia guardada
    e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{const c=n.clone();caches.open(V).then(x=>x.put(e.request,c));return n})));return}
  if(o!==location.origin)return;
  // resto: primeiro a internet (para ver sempre a versão nova), sem rede usa a cópia
  e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r})
    .catch(()=>caches.match(e.request).then(r=>r||(e.request.mode==='navigate'?caches.match(new URL('index.html',self.registration.scope).href):undefined))));
});

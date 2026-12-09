/* Kota KAMO: simpan game di perangkat supaya bisa dibuka tanpa internet */
const V='kota-kamo-v1';
const SHELL=['./','manifest.webmanifest','ikon/ikon-192.png','ikon/ikon-512.png','https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>Promise.all(SHELL.map(u=>c.add(u).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||r.headers.has('range'))return;
  const u=new URL(r.url),page=r.mode==='navigate'||u.pathname.endsWith('/')||u.pathname.endsWith('.html');
  if(page){ // halaman: ambil yang terbaru, pakai simpanan kalau offline
    e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))));return}
  e.respondWith(caches.match(r).then(m=>m||fetch(r).then(x=>{if(x.ok&&(u.origin===location.origin||u.host==='cdnjs.cloudflare.com'||u.host.startsWith('fonts.'))){const y=x.clone();caches.open(V).then(c=>c.put(r,y))}return x})))});

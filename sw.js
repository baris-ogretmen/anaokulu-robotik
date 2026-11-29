/* Anaokulu Robotik ve Kodlama · çevrimdışı önbellek (Sürüm 4)
   Sayfa/kod: önce internet (güncel kalsın), yoksa önbellek. Resim: önce önbellek, PDF: önce internet. Firestore'a dokunulmaz. */
const ONBELLEK='ar-v6';
const TEMEL=['stil.css?v=4','ortak.js?v=4','okul.js?v=5','uygulama.js?v=5','ortak.js?v=5','stil.css?v=5','mudire.html','tugcem.html','melisa.html','ornek.html','okul.html','img/tugcem.png','img/melisa.png','img/ornek.png','img/genel.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(ONBELLEK).then(c=>Promise.all(TEMEL.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==ONBELLEK&&x.startsWith('ar-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const varlik=/\.(png|jpe?g|webp|svg|woff2?)$/i.test(u.pathname); /* PDF'ler önce internetten (güncel kitapçık) */
 if(varlik){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(y=>{if(y.ok&&y.status===200){const k=y.clone();caches.open(ONBELLEK).then(c=>c.put(r,k)).catch(()=>{})}return y})));return}
 e.respondWith(fetch(r).then(y=>{if(y.ok&&y.status===200){const k=y.clone();caches.open(ONBELLEK).then(c=>c.put(r,k)).catch(()=>{})}return y}).catch(()=>caches.match(r,{ignoreSearch:false}).then(h=>h||caches.match(r,{ignoreSearch:true}))));
});

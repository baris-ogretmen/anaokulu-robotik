/* Anaokulu Robotik ve Kodlama · çevrimdışı önbellek (Sürüm 4)
   Sayfa/kod: önce internet (güncel kalsın), yoksa önbellek. Resim: önce önbellek, PDF: önce internet. Firestore'a dokunulmaz. */
const ONBELLEK='ar-v14';
const TEMEL=['stil.css?v=4','ortak.js?v=12','okul.js?v=13','uygulama.js?v=13','kasa.js?v=10','ortak.js?v=5','stil.css?v=5','mudire.html','tugcem.html','melisa.html','ornek.html','okul.html','img/tugcem.png','img/melisa.png','img/ornek.png','img/genel.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(ONBELLEK).then(c=>Promise.all(TEMEL.map(u=>c.add(u).catch(()=>null)))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==ONBELLEK&&x!=='ar-video'&&x.startsWith('ar-')).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);if(u.origin!==location.origin)return;
 const varlik=/\.(png|jpe?g|webp|svg|woff2?)$/i.test(u.pathname); /* PDF'ler önce internetten (güncel kitapçık) */
 if(varlik){e.respondWith(caches.match(r).then(h=>h||fetch(r).then(y=>{if(y.ok&&y.status===200){const k=y.clone();caches.open(ONBELLEK).then(c=>c.put(r,k)).catch(()=>{})}return y})));return}
 e.respondWith(fetch(r).then(y=>{if(y.ok&&y.status===200){const k=y.clone();caches.open(ONBELLEK).then(c=>c.put(r,k)).catch(()=>{})}return y}).catch(()=>caches.match(r,{ignoreSearch:false}).then(h=>h||caches.match(r,{ignoreSearch:true}))));
});
/* Sürüm 6: bildirimler (baris-kasa, uyg 'anaokulu') — uygulama kapalıyken de gelir */
self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={baslik:'Robotik ve Kodlama',govde:e.data?e.data.text():''}}
 const opt={body:d.govde||d.body||'',icon:d.icon||'img/app/genel-192.png',badge:'img/app/genel-192.png',data:{url:d.url||self.registration.scope}};if(d.etiket){opt.tag=d.etiket;opt.renotify=true}
 e.waitUntil(Promise.all([self.registration.showNotification(d.baslik||d.title||'Robotik ve Kodlama',opt),(self.navigator&&self.navigator.setAppBadge)?self.navigator.setAppBadge(1).catch(()=>{}):null]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.registration.getNotifications().then(l=>l.forEach(n=>n.close())).catch(()=>{}));const url=(e.notification.data&&e.notification.data.url)||self.registration.scope;
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>{for(const c of l){if(c.url.indexOf(self.registration.scope)===0&&'focus' in c){c.navigate&&c.navigate(url).catch(()=>{});return c.focus()}}return self.clients.openWindow?self.clients.openWindow(url):null}))});

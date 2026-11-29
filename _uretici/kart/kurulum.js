/* Okul başına "Uygulamayı ekle" kurulum kartı (1080×1350 PNG) → img/app/{okul}-kurulum.png */
'use strict';
const fs=require('fs'),path=require('path'),QR=require('../pdf/node_modules/qrcode');
const KOK=path.join(__dirname,'..','..');
const DEPO='https://baris-ogretmen.github.io/anaokulu-robotik/';
const OK={tugcem:['Tuğçem Anaokulu','Tuğçem Robotik','#16a34a'],melisa:['Melisa Çocuk Dünyası Anaokulu','Melisa Robotik','#e11d48'],ornek:['Örnek Anaokulu','Örnek Robotik','#9333ea']};
const fnt=f=>'file://'+path.join(KOK,'_uretici/pdf/fonts',f);
function qr(t){const q=QR.create(t,{errorCorrectionLevel:'M'}),n=q.modules.size,d=q.modules.data,m=2,T=n+4;let p='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(d[y*n+x])p+=`M${x+m},${y+m}h1v1h-1z`;return `<svg viewBox="0 0 ${T} ${T}" width="250" height="250" shape-rendering="crispEdges"><rect width="${T}" height="${T}" fill="#fff"/><path d="${p}" fill="#0f172a"/></svg>`}
function html(k){const [ad,uyg,renk]=OK[k],ikon='data:image/png;base64,'+fs.readFileSync(path.join(KOK,`img/app/${k}-512.png`)).toString('base64'),url=DEPO+k+'.html';
const diger=['#f97316','#38bdf8','#a78bfa','#facc15','#22c55e','#f472b6','#94a3b8','#fb7185'];
const izgara=Array.from({length:12},(_,i)=>i===5?`<div class="ap biz"><img src="${ikon}"><span>${uyg}</span></div>`:`<div class="ap"><i style="background:${diger[i%8]}"></i><span></span></div>`).join('');
return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;font-weight:800;src:url(${fnt('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:B;font-weight:800;src:url(${fnt('baloo-2-latin-800-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:N;font-weight:700;src:url(${fnt('nunito-latin-ext-700-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:N;font-weight:700;src:url(${fnt('nunito-latin-700-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:N;font-weight:900;src:url(${fnt('nunito-latin-ext-900-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:N;font-weight:900;src:url(${fnt('nunito-latin-900-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
*{box-sizing:border-box}body{margin:0;width:1080px;height:1350px;font-family:N,'Noto Color Emoji';font-weight:700;color:#0f172a;background:linear-gradient(160deg,#eff6ff,#fdf4ff 55%,#fff7ed);overflow:hidden;position:relative}
.ust{background:linear-gradient(130deg,${renk},#1e3a8a);color:#fff;padding:56px 64px 120px;border-radius:0 0 70px 70px}
.ust small{font-size:30px;opacity:.9}.ust h1{font-family:B;font-weight:800;font-size:64px;line-height:1.04;margin:10px 0 14px;max-width:600px}.ust p{font-size:31px;margin:0;opacity:.93;max-width:600px}
.renk{display:flex;gap:10px;margin-top:26px}.renk i{width:90px;height:14px;border-radius:9px}
.tel{position:absolute;right:58px;top:170px;width:330px;height:600px;border-radius:52px;background:#0f172a;padding:14px;box-shadow:0 30px 60px #1e3a8a55}
.ekran{width:100%;height:100%;border-radius:40px;background:linear-gradient(170deg,#7dd3fc,#c4b5fd);padding:60px 18px 0;display:grid;grid-template-columns:repeat(3,1fr);gap:24px 10px;align-content:start}
.ap{display:flex;flex-direction:column;align-items:center;gap:6px}.ap i{width:72px;height:72px;border-radius:18px;opacity:.75}.ap span{font-size:15px;color:#fff;font-weight:900;text-shadow:0 1px 3px #0005;white-space:nowrap}
.biz img{width:88px;height:88px;border-radius:22px;background:#fff;box-shadow:0 0 0 6px #facc15,0 10px 24px #0005}.biz span{font-size:13px;max-width:100px;overflow:hidden;text-overflow:ellipsis}
.ok{position:absolute;right:300px;top:395px;font-size:70px;transform:rotate(-20deg)}
.adim{position:absolute;left:56px;top:540px;width:560px;display:flex;flex-direction:column;gap:18px}
.k{background:#fff;border-radius:30px;padding:22px 26px;box-shadow:0 8px 24px #0f172a14}.k b{font-family:B;font-weight:800;font-size:36px;display:block;margin-bottom:6px}
.k div{font-size:28px;line-height:1.4;color:#334155}.k em{font-style:normal;display:inline-flex;width:40px;height:40px;border-radius:50%;background:#2563eb;color:#fff;align-items:center;justify-content:center;font-weight:900;font-size:24px;margin-right:10px}
.q{position:absolute;right:60px;top:790px;width:350px;background:#fff;border-radius:36px;padding:26px;text-align:center;box-shadow:0 10px 30px #0f172a1f}.q b{display:block;font-family:B;font-size:34px;margin-top:8px}.q span{font-size:22px;color:#64748b;word-break:break-all}
.alt{position:absolute;left:0;right:0;bottom:0;padding:30px 64px 40px;display:flex;justify-content:space-between;align-items:center;font-size:27px;color:#334155}
.alt b{font-family:B;font-size:34px;color:#1e293b}
.not{position:absolute;left:60px;width:540px;top:1075px;font-size:25px;line-height:1.45;color:#475569}
</style></head><body>
<div class="ust"><small>🤖 Robotik ve Kodlama · Barış Öğretmen</small><h1>${ad}<br>uygulaması hazır!</h1><p>Her işlediğimiz ders uygulamada kendiliğinden açılır. Bir kez ekleyin, yeter.</p><div class="renk"><i style="background:#16a34a"></i><i style="background:#dc2626"></i><i style="background:#facc15"></i><i style="background:#2563eb"></i><i style="background:#f97316"></i></div></div>
<div class="tel"><div class="ekran">${izgara}</div></div>
<div class="adim">
<div class="k"><b>📱 iPhone</b><div><em>1</em>Linki ya da QR'ı açın<br><em>2</em>Paylaş ⬆️ düğmesine dokunun<br><em>3</em>“Ana Ekrana Ekle” → <b style="display:inline;font-size:28px">Ekle</b><br><em>4</em>Simgeden açın → 🔔 Aç → İzin Ver</div></div>
<div class="k"><b>🤖 Android</b><div><em>1</em>Linki ya da QR'ı açın<br><em>2</em>⋮ menü → “Ana ekrana ekle”<br><em>3</em>🔔 Aç → İzin Ver</div></div>
</div>
<div class="q">${qr(url)}<b>Okutun ve ekleyin</b><span>${url.replace('https://','')}</span></div>
<div class="not">🔔 Yeni ders ve ders günü bildirimi<br>✅ Ücretsiz · mağaza gerekmez<br>💬 Sorun olursa bana yazın</div>
<div class="alt"><div><b>Barış Öğretmen</b><br>Robotik ve Kodlama</div><div style="text-align:right">💬 WhatsApp<br><b>0507 631 92 87</b></div></div>
</body></html>`}
function mudireHtml(k){const [ad,uyg,renk]=OK[k],ikon='data:image/png;base64,'+fs.readFileSync(path.join(KOK,`img/app/${k}-512.png`)).toString('base64'),url=DEPO+'mudire.html?o='+k;
let h=html(k);
h=h.replace(/<body>[\s\S]*<\/body>/,`<body><img src="${ikon}" style="position:absolute;right:64px;top:56px;width:190px;height:190px;border-radius:46px;background:#fff;box-shadow:0 10px 30px #0005;z-index:2"><div class="ust" style="padding-bottom:90px"><small>🏫 Müdire Paneli · Robotik ve Kodlama</small><h1>${ad}</h1><p>Barış Öğretmen'in derslerini tek ekrandan izleyin.</p><div class="renk"><i style="background:#16a34a"></i><i style="background:#dc2626"></i><i style="background:#facc15"></i><i style="background:#2563eb"></i><i style="background:#f97316"></i></div></div>
<div class="adim" style="top:470px;width:580px"><div class="k"><b>Panelinizde neler var?</b><div>✅ İşlenen her ders, tarihi ve kazanımı<br>📚 Haftanın 6 sayfalık kitapçığı (3–6 yaş)<br>🎬 Sözün Özü videoları<br>📢 Velilere giden duyurular<br>👪 Bildirim açan veli sayısı<br>📄 Yazdırılabilir dönem raporu<br>📲 Velilere iletilecek uygulama kartı</div></div></div>
<div class="q" style="top:500px">${qr(url)}<b>Okutun ve ana ekrana ekleyin</b><span>${url.replace('https://','')}</span></div>
<div class="not" style="top:1080px;width:960px">Barış Öğretmen "İşledim" dediği an ders panelinize ve veli uygulamasına kendiliğinden gelir; sizin ayrıca bir şey göndermeniz gerekmez.</div>
<div class="alt"><div><b>Barış Öğretmen</b><br>Robotik ve Kodlama</div><div style="text-align:right">💬 WhatsApp<br><b>0507 631 92 87</b></div></div></body>`);
return h}
(async()=>{const {chromium}=require('../pdf/node_modules/playwright-core');const b=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
for(const k of Object.keys(OK)){const pm=await b.newPage({viewport:{width:1080,height:1350}});const fm=path.join(__dirname,k+'-mudire.html');fs.writeFileSync(fm,mudireHtml(k));await pm.goto('file://'+fm);await pm.evaluate(()=>document.fonts.ready);await pm.waitForTimeout(300);await pm.screenshot({path:path.join(KOK,`img/app/${k}-mudire-kart.png`)});await pm.close();const p=await b.newPage({viewport:{width:1080,height:1350}});const f=path.join(__dirname,k+'.html');fs.writeFileSync(f,html(k));await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(300);await p.screenshot({path:path.join(KOK,`img/app/${k}-kurulum.png`)});await p.close();console.log(k)}
await b.close()})();

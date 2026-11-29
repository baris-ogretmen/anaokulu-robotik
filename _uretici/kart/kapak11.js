'use strict';const fs=require('fs'),path=require('path');const KOK=path.join(__dirname,'..','..');
const u=f=>'data:image/'+(f.endsWith('png')?'png':'jpeg')+';base64,'+fs.readFileSync(f).toString('base64');
const fnt=f=>'file://'+path.join(KOK,'_uretici/pdf/fonts',f);
const tel=u('/home/claude/test/t1top.png'),p1=u(path.join(KOK,'pdf/onizleme/tugcem-hafta-15-1.jpg')),p2=u(path.join(KOK,'pdf/onizleme/konu-15-2.jpg')),p3=u('/home/claude/test/t2top.png'),l1=u(path.join(KOK,'img/app/tugcem-192.png')),l2=u(path.join(KOK,'img/app/melisa-192.png'));
const h=`<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:B;src:url(${fnt('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:B;src:url(${fnt('baloo-2-latin-800-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
@font-face{font-family:N;font-weight:700;src:url(${fnt('nunito-latin-ext-700-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:N;font-weight:700;src:url(${fnt('nunito-latin-700-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
body{margin:0;width:1600px;height:1000px;overflow:hidden;font-family:N,'Noto Color Emoji';font-weight:700;background:linear-gradient(135deg,#0f172a,#1e3a8a 55%,#7c3aed);color:#fff;position:relative}
.t{position:absolute;left:80px;top:90px;width:640px}.t small{font-size:28px;opacity:.85}.t h1{font-family:B;font-size:78px;line-height:1.02;margin:16px 0 22px}.t p{font-size:30px;line-height:1.4;opacity:.92;margin:0 0 14px}
.renk{display:flex;gap:10px;margin:26px 0}.renk i{width:80px;height:14px;border-radius:9px}
.lg{display:flex;gap:18px;margin-top:30px}.lg img{width:96px;height:96px;border-radius:24px;box-shadow:0 8px 24px #0006}
.tel{position:absolute;left:760px;top:70px;width:390px;height:845px;border-radius:56px;background:#000;padding:14px;box-shadow:0 30px 70px #0008}.tel img{width:100%;height:100%;border-radius:44px;object-fit:cover;object-position:top}
.pg{position:absolute;width:330px;border-radius:10px;box-shadow:0 20px 50px #0007;background:#fff}
.et{position:absolute;right:70px;bottom:60px;background:#facc15;color:#1e293b;font-family:B;font-size:30px;padding:10px 26px;border-radius:40px}
</style></head><body>
<div class="t"><small>🤖 Barış Öğretmen · Robotik ve Kodlama</small><h1>Okulunuz için Robotik ve Kodlama</h1><p>📲 Amblemli veli uygulaması · 🏫 müdire paneli</p><p>📄 Haftalık 3–6 yaş kitapçık · 38 konuluk program</p><div class="renk"><i style="background:#16a34a"></i><i style="background:#dc2626"></i><i style="background:#facc15"></i><i style="background:#2563eb"></i><i style="background:#f97316"></i></div><div class="lg"><img src="${l1}"><img src="${l2}"></div></div>
<div class="tel"><img src="${tel}"></div>
<img class="pg" src="${p3}" style="left:1200px;top:110px;width:330px;border-radius:30px;transform:rotate(5deg)"><img class="pg" src="${p1}" style="left:1180px;top:560px;width:260px;transform:rotate(-8deg)">
<div class="et">Barış Öğretmen</div></body></html>`;
(async()=>{const {chromium}=require('../pdf/node_modules/playwright-core');const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1600,height:1000}});fs.writeFileSync(path.join(__dirname,'kapak11.html'),h);await p.goto('file://'+path.join(__dirname,'kapak11.html'));await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(KOK,'img/app/kapak-tanitim.png')});await b.close()})();

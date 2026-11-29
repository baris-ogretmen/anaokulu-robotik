'use strict';const fs=require('fs'),path=require('path');const KOK=path.join(__dirname,'..','..');
const vm=require('vm');const c={};vm.createContext(c);vm.runInContext(fs.readFileSync(path.join(KOK,'ortak.js'),'utf8')+';this.H=HAFTALAR;this.D=DONEM;',c);
const fnt=f=>'file://'+path.join(KOK,'_uretici/pdf/fonts',f);
const OK={tugcem:'Tuğçem Anaokulu',melisa:'Melisa Çocuk Dünyası Anaokulu',ornek:'Örnek Anaokulu',genel:'Robotik ve Kodlama'};
(async()=>{const {chromium}=require('../pdf/node_modules/playwright-core');const b=await chromium.launch({executablePath:'/usr/bin/google-chrome'});const p=await b.newPage({viewport:{width:1200,height:630}});
for(const k of Object.keys(OK)){const logo='data:image/png;base64,'+fs.readFileSync(path.join(KOK,`img/app/${k}-512.png`)).toString('base64');
 for(let n=29;n<=38;n++){const h=c.H[n-1],dc=c.D[h.d];
  const html=`<!doctype html><html><head><meta charset="utf-8"><style>@font-face{font-family:B;src:url(${fnt('baloo-2-latin-ext-800-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:B;src:url(${fnt('baloo-2-latin-800-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}@font-face{font-family:N;src:url(${fnt('nunito-latin-ext-700-normal.woff2')});unicode-range:U+0100-02AF}@font-face{font-family:N;src:url(${fnt('nunito-latin-700-normal.woff2')});unicode-range:U+0000-00FF,U+2000-206F}
body{margin:0;width:1200px;height:630px;background:linear-gradient(135deg,${dc[1]},#1e3a8a);color:#fff;font-family:N,'Noto Color Emoji';position:relative;overflow:hidden}
img{position:absolute;right:70px;top:70px;width:220px;height:220px;border-radius:50%;background:#fff;box-shadow:0 10px 30px #0005}
.t{position:absolute;left:70px;top:70px;width:780px}.t small{font-size:30px;opacity:.9}.t h1{font-family:B;font-size:72px;line-height:1.05;margin:20px 0}.t p{font-size:28px;opacity:.92;margin:0}
.r{position:absolute;left:70px;bottom:60px;display:flex;gap:12px}.r i{width:110px;height:16px;border-radius:9px}</style></head><body><img src="${logo}"><div class="t"><small>🤖 ${OK[k]} · Robotik ve Kodlama</small><h1>${h.ad}</h1><p>${h.neden}</p></div><div class="r"><i style="background:#16a34a"></i><i style="background:#dc2626"></i><i style="background:#facc15"></i><i style="background:#2563eb"></i><i style="background:#f97316"></i></div></body></html>`;
  const f=path.join(__dirname,'og.html');fs.writeFileSync(f,html);await p.goto('file://'+f);await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:path.join(KOK,`d/img/${k}-${n}.jpg`),type:'jpeg',quality:80})}}
await b.close();console.log('ok')})();

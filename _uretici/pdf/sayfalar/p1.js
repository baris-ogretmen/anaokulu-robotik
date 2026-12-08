/* Sayfa 1 · Kapak + Veli Bülteni */
'use strict';
const QR = require('qrcode');
const DEPO = 'https://baris-ogretmen.github.io/anaokulu-robotik/';
function qrSvg(metin, boy) {
  const q = QR.create(metin, { errorCorrectionLevel: 'M' }); const n = q.modules.size, d = q.modules.data, m = 2, t = n + m * 2;
  let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x]) p += `M${x + m},${y + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" width="${boy}mm" height="${boy}mm" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${p}" fill="#0f172a"/></svg>`;
}
module.exports = {
  html(k, { C, okul, toplam }) {
    const O = okul, kod = O.kod;
    const uygulama = DEPO + (['tugcem', 'melisa', 'ornek'].includes(kod) ? kod + '.html' : 'okul.html');
    const oyun = DEPO + 'o/' + k.no + '.html';
    const kartlar = ['I', 'G', 'L', 'S', 'B'].map((c, i) => C.okKart(c, .5 + i * 14.3, .5, 12.4, {})).join('');
    const yaslar = [3, 4, 5, 6].map(y => { const Y = C.YAS[y]; return `<div class="ky" style="--y:${Y.renk};--ya:${Y.acik}"><b>${y}</b><span>yaş</span><i>${'★'.repeat(Y.yildiz)}</i></div>`; }).join('');
    const sayfalar = [['✏️', 'Çizgi Ustası', 'üzerinden geç, yol izle'], ['🧩', 'Kod Kartları', 'sırala, kodla'], ['🔁', 'Örüntü Avcısı', 'tekrarı bul'], ['🔍', 'Hata Avcısı', 'bul ve düzelt'], ['✂️', 'Robot Atölyesi', 'aileyle yap, oyna']].slice(0, toplam - 1);
    if (k.no >= 29) sayfalar[0] = ['🎯', 'Haftanın konusu', 'konuya özel'];
    const SL = arguments[1].sayfaListe; if (SL) SL.forEach((x, i) => { sayfalar[i] = x; }); /* Sürüm 16: konuya özel sayfa adları */
    const kopru = arguments[1].kopru;
    // dekor: köşelerde küçük robotlar ve yol
    const sahne = C.svg(70, 56, `<path d="M6,54 C20,40 26,58 40,44 S58,30 64,14" fill="none" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="2.6 2.2" stroke-linecap="round"/>` + C.basla(6, 54, 2.4) + C.ikon(k.tema[0], 63, 11, 13, {}) + C.robot(34, 32, 34, {}) + C.ikon(k.tema[1], 12, 14, 9, {}) + C.ikon(k.tema[2], 56, 52, 9, {}));
    return `<div class="page kapak" style="--d:${k.donemRenk}">
<style>
.kapak .kh{flex:none;display:flex;gap:5mm;align-items:center;padding:5mm 6mm 4mm;border-radius:7mm;background:linear-gradient(135deg,var(--d),#1e3a8a);color:#fff;position:relative;overflow:hidden}
.kapak .kh:after{content:'';position:absolute;right:-20mm;top:-25mm;width:70mm;height:70mm;border-radius:50%;background:#ffffff14}
.kapak .kl{width:27mm;height:27mm;border-radius:50%;background:#fff;flex:none;display:flex;align-items:center;justify-content:center;overflow:hidden;border:1mm solid #ffffff80}
.kapak .kl img{width:100%;height:100%;object-fit:contain}
.kapak .kt{flex:1;min-width:0;z-index:1}
.kapak .ko{font-size:3.6mm;opacity:.92;letter-spacing:.2mm}
.kapak .kn{display:inline-block;margin:2mm 0 1mm;background:#ffffff26;border:.4mm solid #ffffff66;border-radius:4mm;padding:.4mm 3mm;font-size:3.4mm}
.kapak h1{margin:0;font-family:'Baloo 2';font-weight:800;font-size:10mm;line-height:1.02}
.kapak .kd{font-size:3.4mm;opacity:.9;margin-top:1.5mm}
.kapak .ana{flex:none;display:flex;gap:5mm;margin-top:2.6mm}
.kapak .sol{flex:1;display:flex;flex-direction:column;gap:2.2mm}
.kapak .sat{border-radius:4mm;padding:2.2mm 3.4mm;border:.5mm solid var(--c);background:var(--bg)}
.kapak .sat h3{margin:0 0 .6mm;font-family:'Baloo 2';font-weight:800;font-size:4.4mm;color:var(--c)}
.kapak .sat p{margin:0;font-size:3.3mm;line-height:1.3}
.kapak .sag{width:72mm;flex:none;display:flex;flex-direction:column;align-items:center}
.kapak h2{font-family:'Baloo 2';font-weight:800;font-size:5.2mm;margin:2.4mm 0 1.2mm;color:#1e293b}
.kapak .yy{display:flex;gap:3mm}
.kapak .ky{flex:1;display:flex;align-items:center;gap:1.6mm;border:.5mm solid var(--y);background:var(--ya);border-radius:3mm;padding:1.6mm 2.4mm}
.kapak .ky b{font-family:'Baloo 2';font-weight:800;font-size:8mm;line-height:1;color:var(--y)}.kapak .ky span{font-size:3.2mm;color:var(--y)}.kapak .ky i{font-style:normal;color:var(--y);margin-left:auto;font-size:3.4mm}
.kapak .ic{display:grid;grid-template-columns:repeat(5,1fr);gap:2.4mm}
.kapak .ic div{border:.45mm solid #e2e8f0;border-radius:3.4mm;padding:1.2mm 1.4mm;text-align:center;background:#fff}
.kapak .ic em{display:block;font-style:normal;font-size:5.6mm;line-height:1}.kapak .ic b{display:block;font-family:'Baloo 2';font-weight:800;font-size:3.4mm;line-height:1.08;margin-top:.6mm}.kapak .ic small{display:block;font-size:2.6mm;line-height:1.2;color:#64748b}
.kapak .ic div:before{content:attr(data-n);display:block;font-size:2.6mm;color:#94a3b8}
.kapak .alt{display:flex;gap:4mm;margin-top:2.4mm;align-items:stretch}
.kapak .qr{display:flex;gap:2.6mm;align-items:center;border:.5mm solid #e2e8f0;border-radius:4mm;padding:2.4mm 3mm;background:#fff;flex:1}
.kapak .qr svg{flex:none}.kapak .qr p{margin:0;font-size:2.9mm;line-height:1.3;color:#334155}.kapak .qr b{font-family:'Baloo 2';font-size:4.2mm;color:#1e293b;display:block}
.kapak .pas{flex:1.15;border:.6mm dashed #f59e0b;border-radius:4mm;padding:2.4mm 3mm;background:#fffbeb}
.kapak .pas b{font-family:'Baloo 2';font-size:4.4mm;color:#b45309}
.kapak .pas .yl{font-size:7.5mm;color:#fcd34d;letter-spacing:1mm;-webkit-text-stroke:.25mm #b45309;line-height:1.1}
.kapak .pas p{margin:0;font-size:2.9mm;color:#78350f}
.kapak .yaz{margin-top:2mm;font-size:3.1mm;line-height:1.4;color:#14532d;background:#f0fdf4;border-radius:3mm;padding:2.4mm 3.4mm;border:.5mm solid #86efac}
.kapak .not{margin-top:2mm;font-size:2.85mm;line-height:1.4;color:#475569;background:#f8fafc;border-radius:3mm;padding:2.4mm 3.4mm;border:.4mm solid #e2e8f0}
</style>
<div class="kh"><div class="kl">${O.logoURI ? `<img src="${O.logoURI}" alt="">` : ''}</div><div class="kt"><div class="ko">${C.esc(O.ad)} · Robotik ve Kodlama</div><div class="kn">Konu ${k.no} · ${k.d}. dönem: ${C.esc(k.donem)}</div><h1 style="${k.ad.length>26?'font-size:8.4mm':''}">${C.esc(k.ad)}</h1><div class="kd">Haftalık veli bülteni ve 3–6 yaş etkinlik kitapçığı · ${toplam} sayfa</div></div></div>
<div class="ana"><div class="sol">
 ${k.neden?`<div class="sat" style="--c:#a21caf;--bg:#fdf4ff"><h3>💡 Bu dersi neden yapıyoruz?</h3><p>${C.esc(k.neden)}</p></div>`:''}
 <div class="sat" style="--c:#1d4ed8;--bg:#eff6ff"><h3>🧩 Derste ne yaptık?</h3><p>${C.esc(k.ne)}</p></div>
 <div class="sat" style="--c:#15803d;--bg:#f0fdf4"><h3>🎯 Kazanım</h3><p>${C.esc(k.kaz)}</p></div>
 <div class="sat" style="--c:#c2410c;--bg:#fff7ed"><h3>🏠 Evde 5 dakika</h3><p>${C.esc(k.ev)}</p></div>
</div><div class="sag">${sahne}<div style="margin-top:2mm">${C.svg(72, 17, kartlar)}</div><div style="font-size:2.7mm;color:#64748b;text-align:center;margin-top:1mm">Tale-Bot düğme renkleri · İLERİ (yukarı) · GERİ (aşağı)</div></div></div>
<h2>📖 Bu kitapçık nasıl kullanılır?</h2>
<div class="yy">${yaslar}</div>
<p style="font-size:3.1mm;color:#475569;margin:1.6mm 0 2.4mm;line-height:1.35">Çocuğunuz <b>kendi yaşının bölümünden</b> başlasın; kolay gelirse sonrakine geçebilir. Yaş yalnızca bir başlangıç önerisidir, her çocuk kendi hızında ilerler.</p>
<div class="ic">${sayfalar.map((s, i) => `<div data-n="Sayfa ${i + 2}"><em>${s[0]}</em><b>${s[1]}</b><small>${s[2]}</small></div>`).join('')}</div>
<div class="alt">
 <div class="qr">${qrSvg(uygulama, 19)}<p><b>📲 Okulumuzun uygulaması</b>Okutun, “Ana ekrana ekle”ye dokunun. İşlenen her ders uygulamada kendiliğinden açılır.</p></div>
 <div class="qr">${qrSvg(oyun, 19)}<p><b>🎮 Bu haftanın oyunu</b>Okutun, oyun açılsın. Bir büyükle birlikte, 10–15 dakika.</p></div>
 <div class="pas"><b>🏅 Robotçu Pasaportum</b><div class="yl">★★★★★</div><p>Bitirdiğin her sayfa için bir yıldız boya. Kitapçığı derse getir, Barış Öğretmen damgasını vursun!</p></div>
</div>
${kopru ? `<div class="kopru" style="margin:2mm 0 0;padding:1.6mm 3.2mm;border-radius:3.4mm;background:#f5f3ff;border:.4mm solid #c4b5fd;font-size:2.8mm;line-height:1.3;color:#3b0764">🔗 <b>Öğrenme zinciri:</b> ${C.esc(kopru)}</div>` : ''}<div class="yaz">🖨️ <b>Evde yazıcınız varsa</b> bu kitapçığı A4 kâğıda yazdırın; çocuğunuz üzerine kalemle yazıp çizsin, boyasın. Yazıcınız yoksa sayfaları ekrandan birlikte inceleyip cevapları parmakla gösterebilirsiniz.</div>
<div class="not">💡 Kalem tutmak, çizgide kalmak ve sırayla düşünmek zamanla gelişir. Çocuğunuzu bitirmesi için zorlamayın; birlikte konuşarak, oyun gibi yapın. Cevaplar her bölümün altındaki “Veliye” notunda yazılıdır. Kâğıttaki oklar harita gibidir: SAĞ = bir kare sağa, SOL = bir kare sola. Gerçek Tale-Bot'ta SAĞ/SOL robotu yerinde döndürür; derste ikisini de öğreniyoruz.</div>
<footer class="sf" style="margin-top:auto"><span>${C.esc(O.ad)} · Robotik ve Kodlama · <b>Barış Öğretmen</b> · WhatsApp 0507 631 92 87</span><span>baris-ogretmen.github.io/site-1</span></footer>
</div>`;
  }
};

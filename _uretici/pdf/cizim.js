/* Sürüm 16 · Ortak çizim yardımcıları (konu-ozel.js'den alındı). Konu modülleri (konular/kNN.js) bunları kullanır.
   Çizimler: emoji (Noto Color Emoji) + basit SVG. W=172, H=44 (mm). */
'use strict';
const C = require('./core');
const W = 172, H = 44;
const em = (x, y, ch, s) => `<text x="${C.f(x)}" y="${C.f(y)}" text-anchor="middle" dominant-baseline="central" font-family="Noto Color Emoji" font-size="${C.f(s || 11)}">${ch}</text>`;
const yz = (x, y, t, o) => C.yazi(x, y, t, Object.assign({ boy: 3.4, font: 'Baloo 2' }, o || {}));
const kes = (x1, y1, x2, y2, kalin) => C.kesik(`M${C.f(x1)},${C.f(y1)} L${C.f(x2)},${C.f(y2)}`, { kalin: kalin || 1.3 });
const kesEgri = (x1, y1, x2, y2, kalin) => { const mx = (x1 + x2) / 2; return C.kesik(`M${C.f(x1)},${C.f(y1)} C${C.f(mx)},${C.f(y1)} ${C.f(mx)},${C.f(y2)} ${C.f(x2)},${C.f(y2)}`, { kalin: kalin || 1.2 }); };
const nokta = (x, y) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="1.5" fill="#0f172a"/>`;
const yuvarlak = (x, y, r) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="${C.f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const sayiKutu = (x, y, s) => C.kutu(x - (s || 7) / 2, y - (s || 7) / 2, s || 7, s || 7, { kesik: 1 });
const B = (yas, yonerge, beceri, g, veliNotu) => ({ yas, yonerge, beceri, icerik: C.svg(W, H, g), veliNotu });

/* Sol sütun → sağ sütun eşleştirme. iz: true ise kesik çizgi hazır (üzerinden geç), değilse noktalar (çocuk çizer). */
function eslestir(sol, sag, perm, iz, o) {
  o = o || {}; const n = sol.length, ara = H / n; let g = '';
  const xs = o.xs || 22, xg = o.xg || 150;
  sol.forEach((a, i) => {
    const y = ara * i + ara / 2, j = perm[i], y2 = ara * j + ara / 2;
    g += em(xs, y, a, o.s || 10) + (o.solYazi ? yz(xs, y + 7.2, o.solYazi[i], { boy: 2.6, renk: '#475569' }) : '');
    if (iz) g += kesEgri(xs + 8, y, xg - 8, y2) + C.basla(xs + 8, y, 1.6);
    else g += nokta(xs + 8, y);
  });
  sag.forEach((b, j) => { const y = ara * j + ara / 2; g += em(xg, y, b, o.s || 10) + (o.sagYazi ? yz(xg, y + 7.2, o.sagYazi[j], { boy: 2.6, renk: '#475569' }) : '') + (iz ? '' : nokta(xg - 8, y)); });
  return g;
}
/* Sıra: resimler karışık, altında boş sayı kutuları */
function siraKutulu(items, sira, s) {
  const n = items.length, ara = W / n; let g = '';
  items.forEach((it, i) => { const x = ara * i + ara / 2; g += C.kutu(x - ara / 2 + 2, 2, ara - 4, H - 4, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x, 15, it[0], s || 12) + yz(x, 27, it[1], { boy: 2.7, renk: '#475569' }) + sayiKutu(x, 35.5, 7); });
  return g;
}
/* Daire içine al: sıra halinde resimler */
function daireSira(items, s) {
  const n = items.length, ara = W / n; let g = '';
  items.forEach((it, i) => { const x = ara * i + ara / 2; g += yuvarlak(x, H / 2 - 2, 10.5) + em(x, H / 2 - 2, it, s || 13); });
  return g;
}
/* Robot ızgarası: kod verilir, yolu çiz */
function kodOku(r, komut, ikonAd, o) {
  o = o || {}; const sut = o.sut || 7, sat = 4, hu = 9.6, X = o.x == null ? 3 : o.x, Y = (H - sat * hu) / 2;
  const bas = o.bas || [0, 3]; const yol = C.calistir(bas, komut); const son = yol[yol.length - 1];
  let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, yol: o.yolGoster ? yol : [], robot: o.kedi ? null : { x: bas[0], y: bas[1] }, hedef: o.hedefGizli ? null : { x: son[0], y: son[1], ikon: ikonAd } });
  if (o.kedi) g += em(X + bas[0] * hu + hu / 2, Y + bas[1] * hu + hu / 2, '🐱', hu * .8);
  return { g, yol, son, sag: X + sut * hu };
}
function yesilBayrak(x, y, s) { s = s || 8; return `<g><rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(s)}" height="${C.f(s)}" rx="${C.f(s * .2)}" fill="#facc15" stroke="#ca8a04" stroke-width=".4"/><line x1="${C.f(x + s * .3)}" y1="${C.f(y + s * .18)}" x2="${C.f(x + s * .3)}" y2="${C.f(y + s * .85)}" stroke="#14532d" stroke-width="${C.f(s * .08)}"/><path d="M${C.f(x + s * .3)},${C.f(y + s * .2)} L${C.f(x + s * .8)},${C.f(y + s * .32)} L${C.f(x + s * .3)},${C.f(y + s * .5)} Z" fill="#16a34a"/></g>`; }
function blok(x, y, renk, ok, s) { s = s || 8; return `<g><rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(s)}" height="${C.f(s)}" rx="${C.f(s * .2)}" fill="${renk}"/><text x="${C.f(x + s / 2)}" y="${C.f(y + s * .7)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${C.f(s * .6)}" fill="#fff">${ok}</text></g>`; }


/* Ek yardımcılar (Sürüm 16) */
const yaziKutusu = (x, y, w, h, t) => C.kutu(x, y, w, h, { kesik: 1, dolgu: '#fff' }) + (t ? yz(x + w / 2, y + h - 1.6, t, { boy: 2.4, renk: '#94a3b8' }) : '');
const cizgiSatir = (x, y, w) => `<line x1="${C.f(x)}" y1="${C.f(y)}" x2="${C.f(x + w)}" y2="${C.f(y)}" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
const ayrac = (x) => `<line x1="${C.f(x)}" y1="2" x2="${C.f(x)}" y2="${H - 2}" stroke="#e2e8f0" stroke-width=".5"/>`;
module.exports = { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B, eslestir, siraKutulu, daireSira, kodOku, yesilBayrak, blok, yaziKutusu, cizgiSatir, ayrac };

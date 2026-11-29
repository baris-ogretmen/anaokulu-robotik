/* Konu 29–38 için konuya özel sayfa (p2'nin yerine geçer). Her konu: 3-4-5-6 yaş bantları.
   Çizimler: emoji (Noto Color Emoji) + basit SVG. W=172, H=44 (mm). */
'use strict';
const C = require('../core');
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

const KONU = {
  /* 29 · Niçin Robotik ve Kodlama? */
  29(r) {
    return [
      B(3, 'Robotları bul! Her robotun etrafındaki yuvarlağın üzerinden geç.', 'dikkat · ince motor', daireSira(['🤖', '🍎', '🤖', '🌳', '🐱', '🤖']), 'Robotlar 1., 3. ve 6. resimde. "Robot bir makinedir, söyleneni yapar" diye konuşun.'),
      B(4, 'Robot kendi kendine düşünmez, komutu biz veririz. Çocuktan robota giden yolu çiz.', 'komut · ince motor', eslestir(['🧒', '👧', '🧒🏽'], ['🤖', '🤖', '🤖'], [0, 1, 2], true, { sagYazi: ['', '', ''] }), 'Çizerken sorun: "Robot ne yapacağını nereden biliyor?" Cevap: Biz söylüyoruz, yani kodluyoruz.'),
      B(5, 'Kendi robotunu çiz. Robotun hangi işte yardım etsin? Yanına o işin resmini çiz.', 'hayal gücü · tasarım', C.kutu(4, 3, 78, 38, { kesik: 1.2 }) + yz(43, 10, 'Robotum', { renk: '#94a3b8' }) + em(43, 26, '🤖', 9) + C.kutu(90, 3, 78, 38, { kesik: 1.2 }) + yz(129, 10, 'Yaptığı iş', { renk: '#94a3b8' }), 'Fikri o bulsun; sulayan, toplayan, taşıyan robot… Hepsi doğru. Robotun adını birlikte yazın.'),
      B(6, 'Robotuna 3 adımlık bir kod ver: her kutuya bir ok çiz. Sonra kodu yüksek sesle oku.', 'kodlama · sembol', em(16, 22, '🤖', 14) + [0, 1, 2].map(i => C.okKart('I', 38 + i * 22, 9, 16, { bos: true })).join('') + yz(140, 18, 'Robotum nereye', { renk: '#64748b' }) + yz(140, 24, 'gidecek?', { renk: '#64748b' }) + em(140, 34, '⭐', 8), 'Her ok bir komut: İLERİ, GERİ, SAĞ, SOL. Kod yazmak, robota adım adım ne yapacağını söylemektir.')
    ];
  },
  /* 30 · Algoritma */
  30(r) {
    const s4 = [['🌷', 'çiçek'], ['🌰', 'tohum'], ['🌱', 'filiz']];
    let g4 = siraKutulu(s4, null, 13);
    const s5 = [['😁', 'fırçala'], ['🪥', 'fırçayı al'], ['💧', 'çalkala'], ['🧴', 'macun sür']];
    const s6 = [['🎒', 'çantayı al'], ['🛏️', 'uyan'], ['🥣', 'kahvaltı'], ['👕', 'giyin'], ['🚿', 'yıkan']];
    return [
      B(3, 'Hangisi önce olur? Önce olanın yuvarlağının üzerinden geç.', 'sıra · önce-sonra', [['🧦', '👟'], ['🥚', '🐣'], ['🧼', '🙌']].map((p, i) => { const x = 14 + i * 58, sw = i === 1; const a = sw ? p[1] : p[0], b = sw ? p[0] : p[1]; return em(x, 22, a, 12) + yz(x + 15, 23.5, '→', { boy: 5, renk: '#94a3b8' }) + em(x + 30, 22, b, 12) + yuvarlak(x, 22, 9.5) + yuvarlak(x + 30, 22, 9.5); }).join(''), 'Önce çorap, sonra ayakkabı; önce yumurta, sonra civciv; önce sabun, sonra temiz eller. "Önce… sonra…" diye söyleyin.'),
      B(4, 'Tohumdan çiçeğe: kutulara 1, 2, 3 yaz ya da o kadar nokta koy.', 'algoritma · sıralama', g4, 'Cevap: tohum 1, filiz 2, çiçek 3. "Algoritma, bir işin adımlarının sırasıdır."'),
      B(5, 'Diş fırçalama algoritması! Adımları sırala: kutulara 1, 2, 3, 4 yaz.', 'algoritma · sıralama', siraKutulu(s5, null, 12), 'Cevap: fırçayı al 1, macun sür 2, fırçala 3, çalkala 4. Akşam fırçalarken adımları birlikte sayın.'),
      B(6, 'Sabah algoritması: 5 adımı sırala. Bir adımın yeri değişirse ne olur? Konuşalım.', 'algoritma · sıra hatası', siraKutulu(s6, null, 11), 'Bir öneri sıra: uyan 1, yıkan 2, giyin 3, kahvaltı 4, çantayı al 5. Yıkanma/giyinme yer değiştirebilir; çantayı uyanmadan alamayız!')
    ];
  },
  /* 31 · Eğer… ise */
  31(r) {
    const isik = (x, y, renk) => `<rect x="${C.f(x - 13)}" y="${C.f(y - 5)}" width="26" height="10" rx="3" fill="#1f2937"/>` + ['#ef4444', '#facc15', '#22c55e'].map((c, i) => `<circle cx="${C.f(x - 8 + i * 8)}" cy="${C.f(y)}" r="3" fill="${c === renk ? c : '#4b5563'}"/>`).join('');
    let g = '';
    g += isik(24, 12, '#ef4444') + kes(40, 12, 132, 12) + C.basla(40, 12, 1.6) + em(146, 12, '🧍', 10) + yz(158, 13.5, 'dur', { boy: 3, renk: '#dc2626', hiza: 'start' });
    g += isik(24, 32, '#22c55e') + kes(40, 32, 132, 32) + C.basla(40, 32, 1.6) + em(146, 32, '🚶', 10) + yz(158, 33.5, 'geç', { boy: 3, renk: '#16a34a', hiza: 'start' });
    const meyve = ['🍎', '🍏', '🍎', '🍏'];
    let g5 = em(150, 10, '🧺', 11) + yz(150, 19, 'kırmızı', { boy: 2.8, renk: '#dc2626' }) + em(150, 30, '📦', 11) + yz(150, 39, 'yeşil', { boy: 2.8, renk: '#16a34a' }) + nokta(141, 10) + nokta(141, 30);
    meyve.forEach((m, i) => { const x = 16 + i * 26; g5 += em(x, 22, m, 11) + nokta(x, 31); });
    g5 += C.kutu(4, 2, 108, 8, { dolgu: '#fef9c3', cizgi: '#fde047' }) + yz(58, 7.6, 'EĞER kırmızı İSE sepete, EĞER yeşil İSE kutuya', { boy: 2.9 });
    const kural = [['#ef4444', 'kırmızı'], ['#22c55e', 'yeşil'], ['#facc15', 'sarı']];
    let g6 = ''; kural.forEach((k, i) => { const x = 4 + i * 56; g6 += yz(x + 1, 9, 'EĞER', { boy: 3, hiza: 'start', renk: '#7c3aed' }) + `<circle cx="${C.f(x + 18)}" cy="8" r="4" fill="${k[0]}"/>` + yz(x + 26, 9, 'İSE', { boy: 3, hiza: 'start', renk: '#7c3aed' }) + C.kutu(x + 4, 14, 44, 27, { kesik: 1.2 }) + yz(x + 26, 38, 'Robi ne yapsın?', { boy: 2.5, renk: '#94a3b8' }); });
    return [
      B(3, 'Kırmızı ışık yanarsa dururuz, yeşil yanarsa geçeriz. Işıktan insana giden yolu çiz.', 'eğer–ise · ince motor', g, '"Eğer kırmızı yanarsa ne yaparız?" "Dururuz!" Bu, bilgisayarların kullandığı eğer–ise kuralıdır.'),
      B(4, 'Eğer hava böyle ise ne giyeriz? Havayı doğru eşyayla eşleştir, çizgi çek.', 'eğer–ise · eşleştirme', eslestir(['🌧️', '☀️', '❄️'], ['🧤', '☂️', '🧢'], [1, 2, 0], false, { solYazi: ['yağmur', 'güneş', 'kar'] }), 'Cevap: yağmur–şemsiye, güneş–şapka, kar–eldiven. "Eğer yağmur yağarsa şemsiye alırım" cümlesini kurdurun.'),
      B(5, 'Kurala bak! Her meyveden sepete ya da kutuya çizgi çek.', 'kural uygulama · dikkat', g5, 'Kırmızı elmalar sepete, yeşiller kutuya. Kural değişirse (ör. yeşiller sepete) yeniden oynayın.'),
      B(6, 'Robi için kural yaz: Her renkte Robi ne yapsın? Kutuya çiz (dur, git, bekle…).', 'eğer–ise · kural yazma', g6, 'Örnek cevap: kırmızı–dur, yeşil–ileri git, sarı–bekle. Farklı ama mantıklı kurallar da doğrudur; nedenini sorun.')
    ];
  },
  /* 32 · Olaylar */
  32(r) {
    const { g: kg, son } = kodOku(r, ['I', 'I', 'S', 'S', 'S'], 'yildiz', { x: 88 });
    let g5 = `<circle cx="16" cy="22" r="10" fill="#f97316"/>` + yz(16, 23.5, 'BAŞLAT', { boy: 3, renk: '#fff' }) + yz(29, 23.5, '→', { boy: 5, renk: '#94a3b8' });
    ['I', 'I', 'S', 'S', 'S'].forEach((c, i) => { g5 += C.okKart(c, 32 + i * 10, 17, 9, { yazisiz: true }); });
    g5 += kg;
    let g6 = ''; [0, 1].forEach(i => { const x = 4 + i * 85; g6 += C.kutu(x, 4, 36, 36, { kesik: 1.2 }) + yz(x + 18, 10, 'Düğmem', { boy: 2.8, renk: '#94a3b8' }) + yz(x + 41, 23.5, '→', { boy: 6, renk: '#94a3b8' }) + C.kutu(x + 46, 4, 36, 36, { kesik: 1.2 }) + yz(x + 64, 10, 'Basınca ne olur?', { boy: 2.6, renk: '#94a3b8' }); });
    return [
      B(3, 'Düğmeye basınca ne olur? Düğmeden sonuca giden yolun üzerinden geç.', 'olay · neden-sonuç', eslestir(['🔘', '👏', '🔔'], ['💡', '💃', '🚪'], [0, 1, 2], true, { solYazi: ['düğme', 'alkış', 'zil'], sagYazi: ['ışık yanar', 'dans', 'kapı açılır'] }), 'Bir olay olunca bir şey başlar: düğmeye basınca ışık yanar. Evde birlikte "olay avı" yapın.'),
      B(4, 'Ne olunca ne olur? Olayı sonucuyla eşleştir, çizgi çek.', 'olay · eşleştirme', eslestir(['⏰', '🟠', '🔔'], ['🤖', '🛏️', '🧒'], [1, 0, 2], false, { solYazi: ['alarm çalınca', 'BAŞLAT\'a basınca', 'okul zili çalınca'], sagYazi: ['robot yürür', 'uyanırız', 'sıraya gireriz'] }), 'Cevap: alarm–uyanırız, BAŞLAT–robot yürür, zil–sıraya gireriz. Robi de BAŞLAT olayını bekler.'),
      B(5, 'BAŞLAT\'a basınca Robi bu kodu yapar. Kodu oku, Robi\'nin yolunu ızgaraya çiz.', 'kod okuma · olay', g5, 'Kod: İLERİ, İLERİ, SAĞ, SAĞ, SAĞ. Robi yıldıza ulaşır. Basmadan Robi hiç kıpırdamaz: olay başlatır.'),
      B(6, 'Kendi düğmeni icat et! Düğmeni çiz, basınca ne olacağını yan kutuya çiz.', 'tasarım · olay', g6, 'Örnek: "Kırmızı düğmeye basınca oyuncak araba kornaya basar." Olay → sonuç cümlesi kurdurun.')
    ];
  },
  /* 33 · Büyük işi küçük parçalara böl */
  33(r) {
    const ev = `<path d="M20,22 L44,6 L68,22 Z" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="2 1.6"/>` + `<rect x="24" y="22" width="40" height="20" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="2 1.6"/>` + `<rect x="39" y="30" width="10" height="12" fill="none" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="1.6 1.2"/>` + C.basla(20, 22, 1.5);
    const ev3 = ev + yz(118, 14, '1 üçgen çatı', { boy: 3.2, renk: '#dc2626' }) + yz(118, 24, '1 kare duvar', { boy: 3.2, renk: '#2563eb' }) + yz(118, 34, '1 kapı', { boy: 3.2, renk: '#16a34a' });
    const rob = `<rect x="34" y="4" width="20" height="13" rx="2" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="2 1.5"/><rect x="30" y="19" width="28" height="18" rx="2" fill="none" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="2 1.5"/><path d="M30,24 L20,30 M58,24 L68,30 M38,37 L38,42 M50,37 L50,42" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="2 1.5"/><circle cx="40" cy="10" r="1.8" fill="none" stroke="#94a3b8" stroke-width=".9"/><circle cx="48" cy="10" r="1.8" fill="none" stroke="#94a3b8" stroke-width=".9"/>`;
    const parca = ['baş', 'gövde', '2 kol', '2 bacak'];
    const rob4 = rob + parca.map((p, i) => yz(112, 8 + i * 9.5, p, { boy: 3.2, hiza: 'start' }) + sayiKutu(104, 7 + i * 9.5 - 1, 6)).join('');
    /* 5 yaş: iki parçalı yol */
    const k1 = ['I', 'I', 'S', 'S'], k2 = ['S', 'I', 'S'];
    const sut = 8, sat = 4, hu = 9.6, X = 3, Y = 2.8;
    const yol = C.calistir([0, 3], k1.concat(k2)); const ara = yol[k1.length], son = yol[yol.length - 1];
    let g5 = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, yol, robot: { x: 0, y: 3 }, hedef: { x: son[0], y: son[1], ikon: 'bayrak' }, engeller: [{ x: ara[0], y: ara[1], ikon: 'yildiz' }] });
    const bx = X + sut * hu + 6;
    g5 += yz(bx, 7, '1. parça: Robi → ⭐', { boy: 3, hiza: 'start' }) + k1.map((c, i) => C.okKart(c, bx + i * 10, 9.5, 8.5, { bos: true })).join('');
    g5 += yz(bx, 27, '2. parça: ⭐ → 🚩', { boy: 3, hiza: 'start' }) + k2.map((c, i) => C.okKart(c, bx + i * 10, 29.5, 8.5, { bos: true })).join('');
    /* 6 yaş: üç parça, uzun yol */
    let y6 = null, bas6 = [0, 3];
    for (let d = 0; d < 80 && !y6; d++) y6 = C.yolUret(r, { sut: 9, sat: 4, bas: bas6, uzunluk: 9, yonler: ['I', 'S', 'G'], donusMax: 4 });
    const s6 = y6.yol[y6.yol.length - 1], c1 = y6.yol[3], c2 = y6.yol[6];
    let g6 = C.izgara({ x: 2, y: 2.8, sut: 9, sat: 4, hucre: 9.4, yol: y6.yol, robot: { x: 0, y: 3 }, hedef: { x: s6[0], y: s6[1], ikon: 'hediye' }, engeller: [{ x: c1[0], y: c1[1], ikon: 'yildiz' }, { x: c2[0], y: c2[1], ikon: 'kalp' }] });
    const b6 = 2 + 9 * 9.4 + 5;
    ['Robi → ⭐', '⭐ → ❤️', '❤️ → 🎁'].forEach((t, i) => { g6 += yz(b6, 5 + i * 13.5, (i + 1) + '. ' + t, { boy: 2.8, hiza: 'start' }) + [0, 1, 2].map(j => C.okKart('I', b6 + j * 9, 6.5 + i * 13.5, 7.4, { bos: true, yazisiz: true })).join(''); });
    return [
      B(3, 'Ev, küçük parçalardan oluşur! Kesik çizgilerin üzerinden geç, her parçayı başka renge boya.', 'parçalara ayırma · ince motor', ev3, 'Çatı, duvar, kapı: büyük resim küçük parçalardan oluşur. Oyuncakları toplarken de "önce arabalar, sonra bloklar" deyin.'),
      B(4, 'Robotu parça parça çiz: kesik çizgilerin üzerinden geç. Her parçayı yaptıkça kutuya ✓ koy.', 'parçalara ayırma · ince motor', rob4, 'Büyük bir işi küçük parçalara bölünce kolaylaşır. Her parçada durup "Bitti mi? ✓" diye kontrol edin.'),
      B(5, 'Uzun yolu ikiye böl! Önce yıldıza, sonra bayrağa giden kodu kutulara ok olarak çiz.', 'ayrıştırma · kodlama', g5, 'Cevap: 1. parça İLERİ, İLERİ, SAĞ, SAĞ · 2. parça SAĞ, İLERİ, SAĞ. Kutu sayısı ipucudur.'),
      B(6, 'Bu yol çok uzun: üç parçaya böl. Her parçanın kodunu ok olarak yaz.', 'ayrıştırma · kodlama', g6, 'Cevap: ' + [y6.komut.slice(0, 3), y6.komut.slice(3, 6), y6.komut.slice(6)].map((p, i) => (i + 1) + '. parça ' + p.map(c => C.YON[c].ad).join(', ')).join(' · ') + '.')
    ];
  },
  /* 34 · Sensörler */
  34(r) {
    const sat = 4, hu = 9.6; let g5 = '';
    [0, 1, 2].forEach(i => { const X = 3 + i * 57, sut = 5, uz = [3, 2, 4][i]; g5 += C.izgara({ x: X, y: (H - 1 * hu) / 2, sut, sat: 1, hucre: hu, yol: [], robot: { x: 0, y: 0 }, engeller: [{ x: uz, y: 0, ikon: 'tas' }] }); });
    const sahne = [['🌙', 'gece'], ['☀️', 'gündüz'], ['🌑', 'karanlık oda'], ['🌤️', 'öğle']];
    let g6 = ''; sahne.forEach((s, i) => { const x = 22 + i * 43; g6 += em(x - 8, 14, s[0], 10) + yz(x - 8, 25, s[1], { boy: 2.6, renk: '#475569' }) + em(x + 10, 15, '💡', 9) + yuvarlak(x + 10, 15, 6.5) + yz(x + 1, 37, 'yansın mı?', { boy: 2.6, renk: '#94a3b8' }); });
    return [
      B(3, 'Biz neyle algılarız? Göz, kulak, burun ve elden giden yolun üzerinden geç.', 'duyular · ince motor', eslestir(['👀', '👂', '👃', '✋'], ['🌈', '🔔', '🌸', '🧊'], [0, 1, 2, 3], true, { s: 8.5 }), 'Gözle renkleri görürüz, kulakla sesi duyarız… Robotlar da benzer işler için sensör kullanır.'),
      B(4, 'Robotun sensörleri: her sensörü bizdeki karşılığıyla eşleştir, çizgi çek.', 'sensör · eşleştirme', eslestir(['📷', '🎤', '🌡️'], ['👂', '✋', '👀'], [2, 0, 1], false, { solYazi: ['kamera', 'mikrofon', 'sıcaklık sensörü'], sagYazi: ['kulak', 'el (sıcak/soğuk)', 'göz'] }), 'Cevap: kamera–göz, mikrofon–kulak, sıcaklık sensörü–el. Sensör, robotun çevresini algılamasını sağlar.'),
      B(5, 'Robi\'nin engel sensörü var: taşı görünce durur. Robi hangi karede durur? O kareye X koy.', 'sensör · tahmin', g5, 'Robi, taştan hemen önceki karede durur. Duvara doğru yürüyüp "sensör!" deyince durma oyunu oynayın.'),
      B(6, 'Işık sensörlü lamba: EĞER karanlık İSE yanar. Yanması gereken lambaları sarıya boya.', 'sensör · eğer–ise', g6, 'Cevap: gece ve karanlık odada yanar; gündüz ve öğlen yanmaz. Sokak lambaları da böyle çalışır.')
    ];
  },
  /* 35 · Hayatımızdaki robotlar */
  35(r) {
    let g6 = C.kutu(4, 3, 70, 38, { kesik: 1.2 }) + yz(39, 9, 'Yardımcı robotum', { boy: 2.8, renk: '#94a3b8' });
    g6 += yz(80, 9, 'Adı:', { boy: 3.2, hiza: 'start' }) + `<line x1="92" y1="9.5" x2="168" y2="9.5" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.5 1"/>`;
    g6 += yz(80, 22, 'Kime yardım eder?', { boy: 3, hiza: 'start' }) + ['👵', '🧒', '🐶', '🌱'].map((e, i) => em(88 + i * 20, 32, e, 9) + yuvarlak(88 + i * 20, 32, 6.5)).join('');
    return [
      B(3, 'Robotları bul! Robotların etrafındaki yuvarlağın üzerinden geç.', 'robot tanıma · dikkat', daireSira(['🦾', '🍌', '🤖', '🐶', '🛰️', '🌳']), 'Robot kol (fabrika), robot ve uydu makinedir; muz, köpek ve ağaç canlı ya da doğal. "Canlı mı, makine mi?" diye sorun.'),
      B(4, 'Hangi robot ne iş yapar? Robotu işiyle eşleştir, çizgi çek.', 'robotlar · eşleştirme', eslestir(['🦾', '🛰️', '🤖'], ['🌍', '🧹', '🚗'], [2, 0, 1], false, { solYazi: ['robot kol', 'uydu', 'süpürge robotu'], sagYazi: ['Dünya\'yı izler', 'yer temizler', 'araba yapar'] }), 'Cevap: robot kol–araba, uydu–Dünya, süpürge robotu–temizlik. Evde ya da çarşıda gördüğünüz makineleri konuşun.'),
      B(5, 'Robotlar yardım eder ama düşünen biziz. Robotun yapabildiği işleri yuvarlak içine al.', 'robot ve insan · ayırt etme', daireSira(['🧹', '😢', '📦', '🎨', '🚗']) + [['yer silmek', 0], ['arkadaşı teselli', 1], ['kutu taşımak', 2], ['resim fikri bulmak', 3], ['araba yapmak', 4]].map(([t, i]) => yz(W / 5 * i + W / 10, 41, t, { boy: 2.5, renk: '#475569' })).join(''), 'Robotlar yer siler, kutu taşır, araba yapar. Arkadaşı teselli etmek ve yeni fikir bulmak insana özgüdür; konuşarak karar verin.'),
      B(6, 'Bir yardımcı robot tasarla: çiz, adını yaz, kime yardım edeceğini yuvarlak içine al.', 'tasarım · problem çözme', g6, 'Önce "Kimin neye ihtiyacı var?" diye sorun, sonra robotu tasarlasın. Mühendisler de önce problemi düşünür.')
    ];
  },
  /* 36 · ScratchJr ile tanışma */
  36(r) {
    const mavi = '#2563eb';
    let g3 = `<rect x="4" y="3" width="164" height="38" rx="3" fill="#f0f9ff" stroke="#bae6fd" stroke-width=".6"/>` + em(18, 30, '🐱', 11) + C.kesik('M28,30 C60,30 60,14 92,14 S130,30 150,26', { kalin: 1.4 }) + C.basla(28, 30, 1.6) + em(156, 22, '🍎', 10) + yz(86, 8, 'sahne', { boy: 2.8, renk: '#0284c7' });
    const bloklar = [[mavi, '→'], ['#facc15', '▶'], [mavi, '↑'], ['#a855f7', '♪'], [mavi, '←'], ['#ef4444', '■'], [mavi, '↓'], ['#a855f7', '♪']];
    let g4 = bloklar.map((b, i) => blok(8 + i * 20, 10, b[0], b[1], 13)).join('') + yz(86, 38, 'Kaç mavi blok var?', { boy: 3.2 }) + sayiKutu(130, 36.5, 7);
    const kod5 = ['S', 'S', 'I', 'I'];
    const { g: k5 } = kodOku(r, kod5, 'elma', { x: 90, hedefGizli: true, kedi: true });
    let g5 = yesilBayrak(10, 17, 10) + kod5.map((c, i) => blok(22 + i * 12, 17, mavi, ({ I: '↑', G: '↓', S: '→', L: '←' })[c], 10)).join('') + k5;
    let g6 = yesilBayrak(4, 4, 9) + [0, 1, 2, 3, 4].map(i => C.kutu(15 + i * 11, 4, 9, 9, { kesik: 1 })).join('');
    const { g: k6, son: s6 } = kodOku(r, ['S', 'S', 'S', 'I', 'I'], 'elma', { x: 90, kedi: true });
    g6 += k6 + yz(38, 24, 'Kedi elmaya', { boy: 3, renk: '#64748b' }) + yz(38, 30, 'nasıl gider?', { boy: 3, renk: '#64748b' });
    return [
      B(3, 'Karakterimiz sahnede yürüyor! Kediyi elmaya götüren yolun üzerinden geç.', 'ince motor · sahne', g3, 'ScratchJr\'da karakterler sahnede hareket eder. Bu hafta tabletle, öğretmen eşliğinde kısa süre denedik.'),
      B(4, 'ScratchJr\'da mavi bloklar karakteri yürütür. Kaç mavi blok var? Say, kutuya yaz.', 'renk · sayma', g4, 'Cevap: 4 mavi blok. Mavi bloklar hareket, mor bloklar ses içindir.'),
      B(5, 'Bayrak basılınca kedi bu blokları yapar. Kodu oku, kedinin yolunu ızgaraya çiz.', 'kod okuma', g5, 'Kod: sağ, sağ, yukarı, yukarı. Ekran başında süre kısa tutulsun; aynı oyunu kâğıtla da oynayabilirsiniz.'),
      B(6, 'Kediyi elmaya götüren programı yaz: bayraktan sonra her kutuya bir ok çiz.', 'program yazma', g6, 'Cevap: sağ, sağ, sağ, yukarı, yukarı (5 blok). Farklı sırayla da ulaşılabilir; ulaşıyorsa doğrudur.')
    ];
  },
  /* 37 · ScratchJr: bayrağa basınca başlasın */
  37(r) {
    const mavi = '#2563eb';
    const serit = (x, y, bayrakli, oklar, s) => (bayrakli ? yesilBayrak(x, y, s) : '') + oklar.map((o, i) => blok(x + (bayrakli ? s + 1.5 : 0) + i * (s + 1.5), y, mavi, o, s)).join('');
    let g3 = yesilBayrak(10, 14, 16) + C.kesik('M30,22 C60,4 90,40 128,22', { kalin: 1.5 }) + C.basla(30, 22, 1.8) + em(144, 22, '🐱', 12) + yz(18, 38, 'yeşil bayrak', { boy: 2.8, renk: '#16a34a' });
    let g4 = ''; [[true, ['→', '→', '↑']], [false, ['→', '↑', '↑']], [true, ['↑', '→']]].forEach(([b, o], i) => { const y = 3 + i * 13.5; g4 += serit(20, y, b, o, 10) + yuvarlak(10, y + 5, 5); });
    g4 += yz(140, 22, 'Hangisi', { boy: 3, renk: '#64748b' }) + yz(140, 28, 'başlar?', { boy: 3, renk: '#64748b' });
    let g5 = ''; [['→', '→'], ['↑', '→', '↑'], ['←', '↓']].forEach((o, i) => { const y = 3 + i * 13.5; g5 += C.kutu(10, y, 10, 10, { kesik: 1 }) + o.map((a, j) => blok(22 + j * 11.5, y, mavi, a, 10)).join(''); });
    g5 += em(130, 22, '🐱', 12) + yz(130, 36, 'Bayrak eksik!', { boy: 3, renk: '#dc2626' });
    const { g: k6 } = kodOku(r, ['S', 'S', 'I', 'S', 'I'], 'yildiz', { x: 88, kedi: true });
    let g6 = C.kutu(4, 4, 10, 10, { kesik: 1 }) + [0, 1, 2, 3, 4].map(i => C.kutu(16 + i * 12, 4, 10, 10, { kesik: 1 })).join('') + yz(40, 26, 'Önce bayrak, sonra', { boy: 3, renk: '#64748b' }) + yz(40, 32, 'hareket blokları', { boy: 3, renk: '#64748b' }) + k6;
    return [
      B(3, 'Yeşil bayrağa basınca kedi yola çıkar! Bayraktan kediye giden çizginin üzerinden geç.', 'başlatma olayı · ince motor', g3, 'Yeşil bayrak "başla" demektir; Robi\'nin turuncu BAŞLAT düğmesi gibi. Birlikte "Bayrak, başla!" oyunu oynayın.'),
      B(4, 'Hangi kod bayrağa basınca başlar? Başında yeşil bayrak olanların yuvarlağını boya.', 'dikkat · olay', g4, 'Cevap: 1. ve 3. satır. 2. satırda bayrak yok; o kod kendiliğinden başlamaz.'),
      B(5, 'Bu kodların başlangıcı eksik! Her satırın ilk kutusuna yeşil bayrak çiz.', 'program başlatma', g5, 'Her satırın başına bayrak çizilmeli. Bayrak olmadan program beklemede kalır.'),
      B(6, 'Kediyi yıldıza götür: ilk kutuya bayrak, sonra her kutuya bir ok çiz.', 'program yazma · olay', g6, 'Cevap: bayrak, sağ, sağ, yukarı, sağ, yukarı. Önce olay (bayrak), sonra hareketler.')
    ];
  },
  /* 38 · Evet mi, hayır mı? Sınıflandırma */
  38(r) {
    let g4 = em(152, 11, '🐾', 9) + yz(152, 19, 'hayvan', { boy: 2.8 }) + em(152, 32, '🧺', 9) + yz(152, 40, 'meyve', { boy: 2.8 }) + nokta(142, 11) + nokta(142, 32);
    ['🐱', '🍌', '🐟', '🍓', '🐦', '🍐'].forEach((e, i) => { const x = 12 + i * 21; g4 += em(x, 20, e, 10) + nokta(x, 29); });
    let g5 = C.kutu(48, 2, 76, 9, { dolgu: '#ede9fe', cizgi: '#c4b5fd' }) + yz(86, 8, 'Uçabilir mi?', { boy: 3.4 }) + C.kutu(6, 30, 38, 12, { dolgu: '#dcfce7', cizgi: '#86efac' }) + yz(25, 38, 'EVET', { boy: 3.6, renk: '#16a34a' }) + C.kutu(128, 30, 38, 12, { dolgu: '#fee2e2', cizgi: '#fca5a5' }) + yz(147, 38, 'HAYIR', { boy: 3.6, renk: '#dc2626' });
    ['🐦', '🐟', '🦋', '🐶', '✈️'].forEach((e, i) => { const x = 56 + i * 15; g5 += em(x, 21, e, 8.5) + nokta(x, 27.5); });
    const items6 = ['🐦', '🍎', '🐟', '🦋', '🥕', '🐶'];
    let g6 = items6.map((e, i) => em(10 + i * 13, 10, e, 8) + yz(10 + i * 13, 18, String(i + 1), { boy: 2.8, renk: '#64748b' })).join('');
    g6 += C.kutu(84, 2, 50, 8, { dolgu: '#ede9fe', cizgi: '#c4b5fd' }) + yz(109, 7.4, '1) Canlı bir hayvan mı?', { boy: 2.8 });
    g6 += C.kutu(4, 24, 50, 18, { kesik: 1 }) + yz(29, 28.5, 'Hayır: hayvan değil', { boy: 2.5, renk: '#dc2626' });
    g6 += C.kutu(60, 24, 52, 18, { kesik: 1 }) + yz(86, 28.5, 'Evet + uçar', { boy: 2.5, renk: '#16a34a' });
    g6 += C.kutu(118, 24, 50, 18, { kesik: 1 }) + yz(143, 28.5, 'Evet + uçmaz', { boy: 2.5, renk: '#2563eb' });
    g6 += yz(150, 16, '2) Uçar mı?', { boy: 2.8, renk: '#7c3aed' });
    return [
      B(3, 'Kırmızı mı? Evet ise yuvarlağın üzerinden geç. Hayır ise geç git!', 'sınıflandırma · renk', daireSira(['🍎', '🍌', '🍓', '🍏', '🚒', '💧']), 'Kırmızılar: elma, çilek, itfaiye. "Evet mi, hayır mı?" sorusu bilgisayarların karar vermesinin temelidir.'),
      B(4, 'Hayvan mı, meyve mi? Her resimden doğru gruba çizgi çek.', 'sınıflandırma · eşleştirme', g4, 'Hayvanlar: kedi, balık, kuş. Meyveler: muz, çilek, armut. Evde çorapları eşleştirip ayırmak da sınıflandırmadır.'),
      B(5, 'Soru: Uçabilir mi? Her resimden EVET ya da HAYIR kutusuna çizgi çek.', 'evet–hayır · karar', g5, 'EVET: kuş, kelebek, uçak · HAYIR: balık, köpek. Uçak canlı değil ama uçabilir; bunu konuşmak iyi bir düşünme fırsatı.'),
      B(6, 'İki soru sor, numaraları doğru kutuya yaz: Önce "Hayvan mı?", sonra "Uçar mı?"', 'karar ağacı · sınıflandırma', g6, 'Hayvan değil: 2 (elma), 5 (havuç) · Hayvan ve uçar: 1 (kuş), 4 (kelebek) · Hayvan ve uçmaz: 3 (balık), 6 (köpek).')
    ];
  }
};

module.exports = {
  var: no => !!KONU[no],
  olustur(no, ctx) { return KONU[no](ctx.r); }
};

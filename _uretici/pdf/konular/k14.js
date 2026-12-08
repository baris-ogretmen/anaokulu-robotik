/* Konu 14 · Robotla çizgi — Sürüm 16 konuya özel kitapçık */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;

/* ---- yerel yardımcılar ---- */
const ADI = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kodMetin = ks => ks.map(k => ADI[k]).join(', ');
const anah = p => p[0] + ',' + p[1];
const etiket = (x, y, t, renk, boy) => yz(x, y, t, { boy: boy || 2.7, renk: renk || '#475569' });
const bosKutu = (x, y, w, h) => `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="${C.f(h)}" rx="1.6" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
const bosKartlar = (n, x, y, boy, ara) => Array.from({ length: n }, (_, i) => C.okKart('I', x + i * (boy + ara), y, boy, { bos: true, yazisiz: true })).join('');
const kartlar = (ks, x, y, boy, ara) => ks.map((k, i) => C.okKart(k, x + i * (boy + ara), y, boy, { yazisiz: true })).join('');
const kose = kom => { let n = 0; for (let i = 1; i < kom.length; i++) if (kom[i] !== kom[i - 1]) n++; return n; };
function dogrula(bas, kom, o) {
  const y = C.calistir(bas, kom);
  y.forEach(p => { if (p[0] < 0 || p[1] < 0 || p[0] >= o.sut || p[1] >= o.sat) throw new Error('k14 ızgara dışı: ' + kom.join('')); });
  if (o.hedef && anah(y[y.length - 1]) !== anah(o.hedef)) throw new Error('k14 hedef: ' + kom.join(''));
  return y;
}
/* yol çizgisi (hücre merkezlerinden) */
const yolCiz = (X, Y, hu, yol, renk, kalin) => `<path d="${yol.map((p, i) => (i ? 'L' : 'M') + C.f(X + p[0] * hu + hu / 2) + ',' + C.f(Y + p[1] * hu + hu / 2)).join(' ')}" fill="none" stroke="${renk}" stroke-width="${kalin || 1.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
const hayalet = (X, Y, hu, hucreler) => hucreler.map(p => `<rect x="${C.f(X + p[0] * hu + .5)}" y="${C.f(Y + p[1] * hu + .5)}" width="${C.f(hu - 1)}" height="${C.f(hu - 1)}" rx="1" fill="#ede9fe"/>`).join('');
const kalem = (x, y, s) => em(x, y, '✏️', s || 7);
const daire = (x, y, r) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="${C.f(r)}" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;

module.exports = {
  kopru: 'Kodla yol bulmayı öğrendik → şimdi Robi\'nin yolunu çizgi olarak görüyoruz → sırada kare çizmek var.',
  sayfalar: [
    /* ---------------- 1 · Kalem Takan Robi ---------------- */
    {
      baslik: 'Kalem Takan Robi', emoji: '✏️', kisa: 'yol çizgi bırakır', alt: 'Robi\'ye kalem takınca gittiği her yer kâğıtta çizgi olarak kalır.',
      olustur() {
        /* 3 yaş */
        let g3 = C.robot(14, 26, 18, {}) + kalem(22, 33, 7) + C.kesik('M26,34 L76,34', { kalin: 1.8 }) + C.basla(26, 34, 1.8) + C.ikon('yildiz', 82, 34, 11)
          + `<line x1="94" y1="3" x2="94" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`
          + C.robot(108, 30, 16, {}) + kalem(115, 37, 6.5) + C.kesik('M118,38 L150,38 L150,12', { kalin: 1.8 }) + C.basla(118, 38, 1.8) + C.ikon('cicek', 150, 7, 9);
        /* 4 yaş */
        const k4 = ['I', 'S', 'S']; dogrula([0, 2], k4, { sut: 5, sat: 3 });
        let g4 = C.izgara({ x: 6, y: 3, sut: 5, sat: 3, hucre: 12.5, robot: { x: 0, y: 2 } }) + kalem(6 + 12.5 * .85, 3 + 12.5 * 2.85, 5.5) + yz(80, 8, 'Robi\'nin kodu:', { boy: 3, hiza: 'start' }) + kartlar(k4, 80, 12, 15, 3.5) + yz(80, 38, 'Kalem çizgi bıraksın!', { boy: 2.8, hiza: 'start', renk: '#64748b' }) + C.robot(150, 28, 14, {}) + kalem(157, 34, 6);
        /* 5 yaş: iki robot, iki kalem, kesişme */
        const ka = ['S', 'S', 'S', 'S'], kb = ['I', 'I', 'I'];
        const ya = dogrula([0, 1], ka, { sut: 6, sat: 4 }), yb = dogrula([2, 3], kb, { sut: 6, sat: 4 });
        const ortak = ya.filter(p => yb.some(q => anah(q) === anah(p))); if (ortak.length !== 1 || anah(ortak[0]) !== '2,1') throw new Error('k14 s2/5 kesişme');
        const hu = 9.6;
        let g5 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu }) + C.robot(4 + hu / 2, 2.8 + 1.5 * hu + .4, hu * .82, {}) + C.robot(4 + 2.5 * hu, 2.8 + 3.5 * hu + .4, hu * .82, { renk: '#f472b6' })
          + `<rect x="72" y="3" width="94" height="17" rx="3" fill="#fff7ed" stroke="#fdba74" stroke-width=".5"/>` + C.robot(79, 12, 9, {}) + yz(85, 9, 'Mavi Robi · turuncu kalem', { boy: 2.6, hiza: 'start' }) + kartlar(ka, 85, 11, 7, 1.4)
          + `<rect x="72" y="22" width="94" height="17" rx="3" fill="#f5f3ff" stroke="#c4b5fd" stroke-width=".5"/>` + C.robot(79, 31, 9, { renk: '#f472b6' }) + yz(85, 28, 'Pembe Robi · mor kalem', { boy: 2.6, hiza: 'start' }) + kartlar(kb, 85, 30, 7, 1.4);
        /* 6 yaş: çizgiden kod */
        const k6 = ['I', 'I', 'S', 'S', 'G', 'S', 'S'], y6 = dogrula([0, 3], k6, { sut: 6, sat: 4 });
        let g6 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu }) + yolCiz(4, 2.8, hu, y6, '#f97316', 1.8) + C.robot(4 + hu / 2, 2.8 + 3.5 * hu + .4, hu * .82, {})
          + `<circle cx="${4 + 4.5 * hu}" cy="${2.8 + 2.5 * hu}" r="1.6" fill="#f97316" stroke="#0f172a" stroke-width=".3"/>`
          + yz(70, 8, 'Bu çizgiyi çizen kod:', { boy: 3, hiza: 'start' }) + bosKartlar(7, 70, 12, 10.5, 1.6) + C.okKart('B', 70 + 7 * 12.1, 12, 10.5, { yazisiz: true }) + etiket(70 + 7 * 12.1 + 5.25, 27, 'BAŞLAT', '#64748b', 2.5)
          + yz(70, 36, 'Turuncu nokta: Robi\'nin durduğu yer.', { boy: 2.6, hiza: 'start', renk: '#64748b' });
        return [
          B(3, 'Robi\'nin kalemi yürüdüğü yere çizgi bırakıyor. İki kesik çizginin üzerinden geç.', 'çizgi · ince motor', g3, 'Birinci çizgi düz, ikincisi köşeli. Parmağıyla "Robi böyle yürüdü" diyerek izlesin, sonra kalemle geçsin.'),
          B(4, 'Robi kalemle yürüyor! Kodu takip et, Robi\'nin bıraktığı çizgiyi ızgaraya çiz.', 'kod okuma · çizgi', g4, 'Kod: İLERİ (yukarı), SAĞ, SAĞ. Çizgi bir kare yukarı çıkar, sonra iki kare sağa gider: köşeli bir çizgi.'),
          B(5, 'İki Robi, iki kalem! Çizgileri kendi renginde çiz; kesiştikleri kareye yıldız koy.', 'kod okuma · karşılaştırma', g5, 'Turuncu çizgi 2. satırda sağa, mor çizgi 3. sütunda yukarı gider. Kesişme: soldan 3., üstten 2. kare.'),
          B(6, 'Robi bu turuncu çizgiyi çizdi. Çizgiyi izle, onu çizen 7 kartlık kodu yaz.', 'çizgiden kod · ters düşünme', g6, 'Cevap: ' + kodMetin(k6) + ', BAŞLAT (İLERİ = yukarı, GERİ = aşağı). Her kare bir kart.')
        ];
      }
    },
    /* ---------------- 2 · Düz mü, Köşeli mi? ---------------- */
    {
      baslik: 'Düz mü, Köşeli mi?', emoji: '📐', kisa: 'çizgileri ayır', alt: 'Robi hep aynı yöne giderse çizgi düz olur; yön değiştirirse köşe oluşur.',
      olustur() {
        /* 3 yaş */
        let g3 = `<circle cx="14" cy="22" r="2.2" fill="#0f172a"/><circle cx="70" cy="22" r="2.2" fill="#0f172a"/>` + C.kesik('M14,22 L70,22', { kalin: 1.8 }) + etiket(42, 33, 'düz çizgi', '#0f172a', 3)
          + `<line x1="86" y1="3" x2="86" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`
          + `<circle cx="102" cy="8" r="2.2" fill="#0f172a"/><circle cx="160" cy="34" r="2.2" fill="#0f172a"/>` + C.kesik('M102,8 L102,34 L160,34', { kalin: 1.8 }) + etiket(132, 26, 'köşeli çizgi', '#0f172a', 3) + `<circle cx="102" cy="34" r="3.6" fill="none" stroke="#7c3aed" stroke-width=".6" stroke-dasharray="1 .6"/>` + etiket(112, 41.5, 'köşe', '#7c3aed', 2.6);
        /* 4 yaş */
        const cizg = ['M8,22 L34,22', 'M48,32 L56,12 L64,32 L72,12', 'M90,8 L90,30 L112,30', 'M136,6 L136,34'];
        const duz = [true, false, false, true];
        let g4 = '';
        cizg.forEach((d, i) => { const x = 22 + i * 42 - 21; g4 += `<rect x="${x + 1}" y="2" width="40" height="40" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>`; });
        const cz4 = ['M8,16 L36,16', 'M50,25 L56,8 L62,25 L68,8 L74,25', 'M94,7 L94,25 L116,25', 'M148,6 L148,26'];
        cz4.forEach(d => { g4 += `<path d="${d}" fill="none" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`; });
        [0, 1, 2, 3].forEach(i => { const x = 22 + i * 42; g4 += daire(x - 7, 32.5, 3.6) + etiket(x - 7, 39.4, 'düz', '#64748b', 2.5) + daire(x + 7, 32.5, 3.6) + etiket(x + 7, 39.4, 'köşeli', '#64748b', 2.5); });
        /* 5 yaş: kod → çizgi türü */
        const k5 = [['S', 'S', 'S'], ['I', 'S', 'I'], ['I', 'I', 'I'], ['S', 'S', 'I']];
        let g5 = '';
        k5.forEach((k, i) => { const x = 3 + i * 42.5; g5 += `<rect x="${x}" y="2" width="40" height="40" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + kartlar(k, x + 3.5, 7, 10, 1.5) + daire(x + 11, 28, 4.2) + etiket(x + 11, 37.5, 'düz', '#64748b', 2.6) + daire(x + 29, 28, 4.2) + etiket(x + 29, 37.5, 'köşeli', '#64748b', 2.6); });
        /* 6 yaş: kendi düz ve köşeli kodunu yaz */
        const hu6 = 7.4;
        let g6 = '';
        [['4 kare düz çizgi', 4], ['tam 2 köşeli çizgi', 5]].forEach(([t, n], i) => {
          const x = 3 + i * 85;
          g6 += yz(x, 5.5, t + ':', { boy: 2.8, hiza: 'start' }) + C.izgara({ x, y: 9, sut: 5, sat: 4, hucre: hu6, robot: { x: 0, y: 3 } }) + bosKartlar(n, x + 40, 12, 7.2, 1.4) + yz(x + 40, 25, 'kodum', { boy: 2.5, hiza: 'start', renk: '#94a3b8' });
        });
        return [
          B(3, 'Biri düz, biri köşeli! İki çizginin de üzerinden geç. Köşeyi parmağınla göster.', 'çizgi türleri · ince motor', g3, 'Düz çizgide yön hiç değişmez; köşeli çizgide yön değişir, orada bir köşe oluşur. Odada köşe avına çıkın.'),
          B(4, 'Her çizgiye bak: düz mü, köşeli mi? Doğru kelimenin yuvarlağını boya.', 'sınıflandırma · çizgi', g4, 'Cevap: 1. düz, 2. köşeli (zikzak), 3. köşeli, 4. düz. "Kalem hiç dönmeden gitti mi?" diye sorun.'),
          B(5, 'Kodu oku, kafanda çiz: bu kod düz çizgi mi çizer, köşeli mi? Doğru yuvarlağı boya.', 'kod okuma · tahmin', g5, 'Cevap: 1. düz, 2. köşeli, 3. düz, 4. köşeli. Kural: kartların hepsi aynıysa çizgi düzdür; yön değişince köşe olur.'),
          B(6, 'İki kod yaz: biri 4 karelik düz çizgi, öbürü tam 2 köşeli çizgi. Çizgileri ızgarada da çiz.', 'kod üretme · çizgi', g6, 'Örnek: SAĞ, SAĞ, SAĞ, SAĞ ve İLERİ (yukarı), SAĞ, SAĞ, SAĞ, İLERİ. Köşeleri saysın; tam 2 olmalı.')
        ];
      }
    },
    /* ---------------- 3 · Köşeleri Say ---------------- */
    {
      baslik: 'Köşeleri Say', emoji: '📍', kisa: 'köşe say', alt: 'Robi her yön değiştirdiğinde çizgide bir köşe oluşur: köşeleri sayarız.',
      olustur() {
        /* 3 yaş */
        let g3 = `<path d="M16,6 L16,34 L52,34" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` + yz(34, 42, 'Kaç köşe?', { boy: 2.8, renk: '#475569' })
          + `<path d="M96,34 L96,8 L126,8 L126,34 L156,34" fill="none" stroke="#0f172a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` + yz(126, 42, 'Kaç köşe?', { boy: 2.8, renk: '#475569' })
          + [1, 2, 3].map((n, i) => daire(60, 12 + i * 9, 3.6) + yz(60, 13.3 + i * 9, String(n), { boy: 3 })).join('') + [1, 2, 3].map((n, i) => daire(164, 8 + i * 9, 3.6) + yz(164, 9.3 + i * 9, String(n), { boy: 3 })).join('');
        /* 4 yaş */
        const k4 = [['I', 'I', 'S', 'S'], ['S', 'I', 'I', 'S'], ['I', 'S', 'I', 'S']];
        const hu4 = 10; let g4 = '';
        k4.forEach((k, i) => { const X = 4 + i * 56, y = dogrula([0, 2], k, { sut: 4, sat: 3 }); g4 += C.izgara({ x: X, y: 7, sut: 4, sat: 3, hucre: hu4 }) + yolCiz(X, 7, hu4, y, '#f97316', 1.8) + C.basla(X + hu4 / 2, 7 + 2.5 * hu4, 1.5) + yz(X + 43, 15, 'Kaç', { boy: 2.8, hiza: 'start' }) + yz(X + 43, 19.5, 'köşe?', { boy: 2.8, hiza: 'start' }) + bosKutu(X + 43, 23, 9, 8); });
        if (k4.map(kose).join('') !== '123') throw new Error('k14 s4/4 köşe');
        /* 5 yaş */
        const k5 = ['I', 'I', 'S', 'S', 'G', 'S']; dogrula([0, 3], k5, { sut: 6, sat: 4 }); if (kose(k5) !== 3) throw new Error('k14 s4/5');
        const hu = 9.6;
        let g5 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 } }) + yz(70, 8, 'Kod:', { boy: 3, hiza: 'start' }) + kartlar(k5, 80, 3, 10.5, 1.8)
          + yz(70, 25, '1) Çizmeden tahmin et:', { boy: 2.8, hiza: 'start' }) + bosKutu(132, 20, 10, 7.5) + yz(144, 25, 'köşe', { boy: 2.8, hiza: 'start', renk: '#64748b' })
          + yz(70, 36, '2) Çiz ve say:', { boy: 2.8, hiza: 'start' }) + bosKutu(132, 31, 10, 7.5) + yz(144, 36, 'köşe', { boy: 2.8, hiza: 'start', renk: '#64748b' });
        /* 6 yaş: tam 3 köşeli yol */
        const o6 = { sut: 6, sat: 4, hedef: [4, 0] }, ornek = ['I', 'S', 'S', 'I', 'I', 'S', 'S'];
        dogrula([0, 3], ornek, o6); if (kose(ornek) !== 3) throw new Error('k14 s4/6');
        let g6 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, hedef: { x: 4, y: 0, ikon: 'roket' } })
          + yz(70, 7, 'Tam 3 köşeli yolun kodu:', { boy: 2.9, hiza: 'start' }) + bosKartlar(7, 70, 10, 10.5, 1.6) + C.okKart('B', 70 + 7 * 12.1, 10, 10.5, { yazisiz: true })
          + yz(70, 33, 'En az kaç köşeyle varılır?', { boy: 2.8, hiza: 'start' }) + bosKutu(128, 28.5, 10, 7.5);
        return [
          B(3, 'Robi\'nin çizgisinde köşeler var! Her köşeye bir nokta koy, sayıyı yuvarlak içine al.', 'köşe · sayma', g3, 'Cevap: birinci çizgide 1 köşe, ikincide 3 köşe. Köşeye dokunup "bir, iki, üç" diye yüksek sesle sayın.'),
          B(4, 'Robi üç çizgi çizdi. Her çizginin köşelerini say, sayıyı kutuya yaz ya da nokta koy.', 'köşe · sayma', g4, 'Cevap: 1. çizgi 1 köşe, 2. çizgi 2 köşe, 3. çizgi 3 köşe. Köşe sayısı arttıkça çizgi daha çok kıvrılır.'),
          B(5, 'Önce çizmeden tahmin et: bu kod kaç köşeli çizgi çizer? Sonra çiz ve say.', 'tahmin · kontrol', g5, 'Cevap: 3 köşe. Kodda yön her değiştiğinde bir köşe olur (İLERİ→SAĞ, SAĞ→GERİ, GERİ→SAĞ; İLERİ = yukarı, GERİ = aşağı).'),
          B(6, 'Roketi bul! Robi\'yi tam 3 köşeli bir yolla rokete götüren kodu yaz.', 'planlama · koşul', g6, 'Örnek: İLERİ (yukarı), SAĞ, SAĞ, İLERİ, İLERİ, SAĞ, SAĞ. En az 1 köşeyle de gidilir: önce hep İLERİ, sonra hep SAĞ.')
        ];
      }
    },
    /* ---------------- 4 · Harf Yolları ---------------- */
    {
      baslik: 'Harf Yolları', emoji: '🔤', kisa: 'L, U, T çiz', alt: 'Robi\'nin çizgisi harflere benzeyebilir: L, U ve T harflerini kodla çiziyoruz.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kesik('M30,5 L30,37 L58,37', { kalin: 2.2 }) + C.basla(30, 5, 2) + yz(72, 26, 'L', { boy: 12, renk: '#c4b5fd' })
          + C.kesik('M110,5 L110,37', { kalin: 2.2 }) + C.basla(110, 5, 2) + yz(124, 26, 'I', { boy: 12, renk: '#c4b5fd' }) + C.robot(152, 24, 16, {}) + kalem(160, 31, 6);
        /* 4 yaş: L */
        const kL = ['G', 'G', 'S']; const yL = dogrula([0, 0], kL, { sut: 3, sat: 3 });
        const hu4 = 12;
        let g4 = C.izgara({ x: 6, y: 3, sut: 3, sat: 3, hucre: hu4 }) + hayalet(6, 3, hu4, yL) + C.robot(6 + hu4 / 2, 3 + hu4 / 2 + .5, hu4 * .8, {}) + yz(54, 10, 'L harfinin kodu:', { boy: 3, hiza: 'start' }) + bosKartlar(3, 54, 14, 15, 3.5) + yz(126, 26, 'L', { boy: 22, renk: '#ede9fe', font: 'Baloo 2' });
        /* 5 yaş: U */
        const kU = ['G', 'S', 'S', 'I']; const yU = dogrula([0, 0], kU, { sut: 3, sat: 2 });
        let g5 = C.izgara({ x: 6, y: 5, sut: 3, sat: 2, hucre: 15 }) + hayalet(6, 5, 15, yU) + C.robot(6 + 7.5, 5 + 7.5 + .6, 15 * .8, {}) + yz(62, 10, 'U harfinin kodu:', { boy: 3, hiza: 'start' }) + bosKartlar(4, 62, 14, 15, 3.5) + yz(150, 26, 'U', { boy: 22, renk: '#ede9fe', font: 'Baloo 2' });
        /* 6 yaş: T (aynı yoldan geri dönerek) */
        const kT = ['S', 'S', 'L', 'G', 'G', 'G']; const yT = dogrula([0, 0], kT, { sut: 3, sat: 4 });
        const hu6 = 9.4;
        let g6 = C.izgara({ x: 6, y: 3, sut: 3, sat: 4, hucre: hu6 }) + hayalet(6, 3, hu6, yT) + C.robot(6 + hu6 / 2, 3 + hu6 / 2 + .4, hu6 * .8, {}) + yz(42, 8, 'T harfinin kodu:', { boy: 3, hiza: 'start' }) + bosKartlar(6, 42, 12, 12, 2.4) + C.okKart('B', 42 + 6 * 14.4, 12, 12, { yazisiz: true })
          + yz(42, 34, 'İpucu: Robi bir yerde aynı çizginin üzerinden geri döner.', { boy: 2.7, hiza: 'start', renk: '#64748b' }) + yz(160, 26, 'T', { boy: 20, renk: '#ede9fe', font: 'Baloo 2' });
        return [
          B(3, 'Robi harf çiziyor! L ve I harflerinin kesik çizgilerinin üzerinden geç.', 'harf · ince motor', g3, 'Yeşil noktadan başlasın. L köşeli, I düz bir çizgidir. Havada parmakla da çizebilirsiniz.'),
          B(4, 'Robi mor karelerden geçerek L harfi çizecek. Kutulara kodu ok olarak çiz.', 'harf yolu · kodlama', g4, 'Cevap: GERİ (aşağı), GERİ, SAĞ. Robi önce aşağı iner, sonra sağa döner: L harfi çıkar.'),
          B(5, 'Robi mor karelerden U harfi çizecek. U\'nun 4 kartlık kodunu kutulara çiz.', 'harf yolu · kodlama', g5, 'Cevap: GERİ (aşağı), SAĞ, SAĞ, İLERİ (yukarı). Aşağı in, sağa geç, yukarı çık: U! Ortadaki üst kare boş kalır.'),
          B(6, 'T harfi zor: Robi bir yerden geri dönmeli! T\'nin kodunu yaz, sonuna BAŞLAT ekle.', 'harf yolu · planlama', g6, 'Cevap: SAĞ, SAĞ, SOL, GERİ (aşağı), GERİ, GERİ, BAŞLAT. SOL ile T\'nin ortasına geri döner, sonra aşağı iner.')
        ];
      }
    },
    /* ---------------- 5 · Noktaları Robi Birleştirsin ---------------- */
    {
      baslik: 'Noktaları Birleştir', emoji: '🔢', kisa: 'sırayla birleştir', alt: 'Numaralı noktaları sırayla birleştirince Robi\'nin çizgisi bir resme dönüşür.',
      olustur() {
        const nk = (x, y, n, r) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="${r || 1.8}" fill="#0f172a"/>` + yz(x, y - 2.8, String(n), { boy: 3.2, renk: '#7c3aed' });
        /* 3 yaş: dağlar */
        const p3 = [[18, 38], [46, 10], [74, 38], [102, 10]];
        let g3 = p3.map((p, i) => nk(p[0], p[1] + (i % 2 ? 3 : 0), i + 1, 2.4)).join('') + C.robot(140, 26, 18, {}) + kalem(149, 34, 7);
        /* 4 yaş: ev */
        const L = 7.5, X4 = 10, Y4 = 7.5;
        const p4 = [[0, 4], [0, 2], [2, 0], [4, 2], [4, 4], [0, 4]];
        let g4 = ''; for (let r = 0; r <= 4; r++) for (let c = 0; c <= 6; c++) g4 += `<circle cx="${X4 + c * L}" cy="${Y4 + r * L}" r=".5" fill="#cbd5e1"/>`;
        p4.slice(0, 5).forEach((p, i) => { g4 += nk(X4 + p[0] * L, Y4 + p[1] * L, i + 1); });
        g4 += yz(70, 14, 'Hangi resim çıktı?', { boy: 3, hiza: 'start' }) + [['ev', '🏠'], ['dağ', '⛰️'], ['araba', '🚗']].map((e, i) => daire(80 + i * 22, 28, 7) + em(80 + i * 22, 28, e[1], 9.5)).join('') + C.robot(156, 26, 13, {});
        /* 5 yaş: yön + uzaklık */
        const hu = 8.6, X5 = 4, Y5 = 3;
        const seg = [['I', 2], ['S', 3], ['G', 1], ['S', 1]];
        let kom5 = []; seg.forEach(([k, n]) => { for (let i = 0; i < n; i++) kom5.push(k); });
        const y5 = dogrula([0, 3], kom5, { sut: 6, sat: 4 });
        let g5 = C.izgara({ x: X5, y: Y5, sut: 6, sat: 4, hucre: hu });
        let idx = 0; const durak = [y5[0]]; seg.forEach(([, n]) => { idx += n; durak.push(y5[idx]); });
        durak.forEach((p, i) => { g5 += `<circle cx="${X5 + p[0] * hu + hu / 2}" cy="${Y5 + p[1] * hu + hu / 2}" r="1.8" fill="#0f172a"/>` + yz(X5 + p[0] * hu + hu / 2 + 2.8, Y5 + p[1] * hu + hu / 2 - 1.4, String(i + 1), { boy: 3, renk: '#7c3aed' }); });
        seg.forEach((s, i) => { const x = 62 + i * 27; g5 += `<rect x="${x}" y="3" width="24" height="38" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + yz(x + 12, 9.5, (i + 1) + ' → ' + (i + 2), { boy: 3, renk: '#7c3aed' }) + C.okKart('I', x + 5.5, 13, 13, { bos: true, yazisiz: true }) + yz(x + 12, 33, 'kaç kare?', { boy: 2.5, renk: '#64748b' }) + bosKutu(x + 7.5, 34.5, 9, 5.5); });
        /* 6 yaş: kendi noktaların */
        let g6 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } }) + yz(70, 7, '1) Izgaraya 1\'den 5\'e nokta koy.', { boy: 2.9, hiza: 'start' }) + yz(70, 14, '2) Noktaları birleştiren kodu yaz:', { boy: 2.9, hiza: 'start' })
          + bosKartlar(8, 70, 18, 9.4, 1.6) + C.okKart('B', 70, 31, 9.4, { yazisiz: true }) + yz(82, 37, '3) Ailen kodu çizsin, aynı resim mi çıktı?', { boy: 2.6, hiza: 'start', renk: '#64748b' });
        return [
          B(3, 'Robi noktaları sırayla birleştirecek: 1, 2, 3, 4. Sen de birleştir; ne çıktı?', 'sayı sırası · ince motor', g3, 'Noktalar 1\'den 4\'e birleşince sivri dağlar çıkar. Sayıları birlikte yüksek sesle söyleyin.'),
          B(4, 'Noktaları 1\'den 5\'e birleştir, sonra 5\'ten 1\'e çiz. Hangi resim çıktı? Yuvarla.', 'sayı sırası · şekil', g4, 'Cevap: ev (kare duvar ve üçgen çatı). 5\'ten 1\'e çizgi evin tabanını kapatır. Sayıları gösterip saysın.'),
          B(5, 'Robi noktadan noktaya düz gidiyor. Her parça için yönü kutuya çiz, kaç kare gittiğini yaz.', 'yön · uzaklık', g5, 'Cevap: 1→2 İLERİ (yukarı) 2 kare, 2→3 SAĞ 3 kare, 3→4 GERİ (aşağı) 1 kare, 4→5 SAĞ 1 kare.'),
          B(6, 'Kendi nokta resmini yap: noktaları koy, numarala, birleştiren kodu yaz.', 'tasarım · kodlama', g6, 'Noktaları komşu karelere koyması kodu kolaylaştırır. Kodu siz çizin; aynı resim çıktıysa kod doğru demektir.')
        ];
      }
    }
  ]
};

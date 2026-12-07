/* Konu 23 · Tekrar bloğu — Barış Öğretmen (Sürüm 16). Döngü 5 ve 6 yaşta. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak, kes } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k23: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const son = (bas, kom) => { const y = C.calistir(bas, kom); return y[y.length - 1]; };
const ad = c => C.YON[c].ad + (C.YON[c].alt ? ' ' + C.YON[c].alt : '');

/* Tekrar bloğu (yatay): solda turuncu "N kez" etiketi, sağda içerik çerçevesi. sayi: 3 | '' (boş kutu) */
function tekrar(x, y, w, h, sayi) {
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(2.4, h * .25))}" fill="#fff7ed" stroke="#ea580c" stroke-width=".7"/>`;
  g += `<rect x="${f(x)}" y="${f(y)}" width="15" height="${f(h)}" rx="${f(Math.min(2.4, h * .25))}" fill="#ea580c"/>`;
  if (sayi === '' || sayi == null) g += `<rect x="${f(x + 2)}" y="${f(y + h / 2 - 4.2)}" width="6.4" height="5.6" rx="1" fill="#fff" stroke="#fff" stroke-width=".3"/>` + yz(x + 11.6, y + h / 2 + 1, 'kez', { boy: 2.6, renk: '#fff' });
  else g += yz(x + 7.5, y + h / 2 + 1.1, sayi + ' kez', { boy: 3.2, renk: '#fff' });
  g += `<path d="M${f(x + 4.5)},${f(y + h - 1.6)} a2.6,1.4 0 1,0 5,0" fill="none" stroke="#fff" stroke-width=".5"/>`;
  return g;
}
/* İp üzerinde boncuk konumları (sarkık kolye) */
function kolyeNoktalar(x1, x2, yUst, sark, n) {
  const pts = [];
  for (let i = 0; i < n; i++) { const t = (i + .5) / n; const x = x1 + (x2 - x1) * t; const y = yUst + sark * 4 * t * (1 - t); pts.push([x, y]); }
  return pts;
}
const ip = (x1, x2, yUst, sark) => `<path d="M${f(x1 - 4)},${f(yUst - 2)} Q${f((x1 + x2) / 2)},${f(yUst + sark * 2)} ${f(x2 + 4)},${f(yUst - 2)}" fill="none" stroke="#a16207" stroke-width=".7"/>`;
/* Boncuk şekilleri: y=yuvarlak, k=kare, u=üçgen (siyah-beyazda da ayırt edilsin) */
function boncuk(t, x, y, r, renk, bos) {
  const fill = bos ? '#fff' : renk, st = bos ? '#64748b' : '#0f172a', d = bos ? ' stroke-dasharray="1 .8"' : '';
  if (t === 'y') return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${fill}" stroke="${st}" stroke-width=".5"${d}/>`;
  if (t === 'k') return `<rect x="${f(x - r * .9)}" y="${f(y - r * .9)}" width="${f(r * 1.8)}" height="${f(r * 1.8)}" rx=".5" fill="${fill}" stroke="${st}" stroke-width=".5"${d}/>`;
  return `<path d="M${f(x)},${f(y - r)} L${f(x + r)},${f(y + r * .8)} L${f(x - r)},${f(y + r * .8)}Z" fill="${fill}" stroke="${st}" stroke-width=".5" stroke-linejoin="round"${d}/>`;
}
const RENK = { y: '#ef4444', k: '#facc15', u: '#22c55e' };
const SEKIL = { y: 'yuvarlak', k: 'kare', u: 'üçgen' };

module.exports = {
  kopru: 'Blokları dizip kısa kodlar yazdık → bugün aynı komut tekrar edince “kaç kez” diyerek kodu kısaltıyoruz → kendi robot görevimizi planlarken işimize yarayacak.',
  sayfalar: [
    /* 1 · Üç Kez Zıpla */
    { baslik: 'Üç Kez Zıpla', emoji: '🐸', kisa: 'say, eşle, dans et', alt: 'Aynı hareket tekrar ediyorsa onu sayarız: “3 kez zıpla!”',
      olustur() {
        /* 3 yaş: kurbağa üç yay */
        let g3 = em(16, 32, '🐸', 13);
        const xs = [26, 66, 106, 146];
        for (let i = 0; i < 3; i++) {
          const a = xs[i], b = xs[i + 1];
          g3 += C.kesik(`M${a},34 Q${(a + b) / 2},-6 ${b},34`, { kalin: 1.3 });
          g3 += `<ellipse cx="${b}" cy="37.5" rx="9" ry="3" fill="#bbf7d0" stroke="#15803d" stroke-width=".5"/>`;
          g3 += yz((a + b) / 2, 20, 'zıp', { boy: 4, renk: '#16a34a' });
        }
        g3 += C.basla(26, 34, 1.7) + em(160, 30, '💧', 7);
        /* 4 yaş: alkış ve ayak say */
        let g4 = C.kutu(3, 4, 86, 36, { dolgu: '#fff7ed', cizgi: '#fdba74' });
        ['👏', '👏', '👏', '🦶', '🦶'].forEach((e, i) => { g4 += em(14 + i * 16, 18, e, 10); g4 += yz(14 + i * 16, 33, i < 3 ? 'şak' : 'güm', { boy: 3, renk: '#9a3412' }); });
        [['👏', 12], ['🦶', 32]].forEach(([e, y]) => { g4 += em(100, y, e, 8.5); for (let j = 0; j < 5; j++) g4 += `<circle cx="${f(114 + j * 11)}" cy="${y}" r="4" fill="#fff" stroke="#64748b" stroke-width=".5"/>`; });
        /* 5 yaş: tekrar bloğu ↔ resim */
        const bloklar = [[2, '🐸', 'zıpla'], [3, '👏', 'alkışla'], [4, '👋', 'el salla']];
        const resim = [['👋', 4], ['🐸', 2], ['👏', 3]];
        let g5 = '';
        bloklar.forEach(([n, e, s], i) => {
          const y = 2 + i * 14.3; g5 += tekrar(4, y, 44, 11, n) + em(26, y + 5.5, e, 7.5) + yz(39, y + 6.6, s, { boy: 2.6, renk: '#9a3412' }) + nokta(52, y + 5.5);
        });
        resim.forEach(([e, n], j) => { const y = 7.5 + j * 14.3; g5 += nokta(92, y); for (let k = 0; k < n; k++) g5 += em(102 + k * 15, y, e, 9); });
        const dogru5 = bloklar.map(b => resim.findIndex(r => r[0] === b[1] && r[1] === b[0]));
        dogrula(dogru5.join() === '1,2,0', 's1-5 eşleme');
        /* 6 yaş: kendi tekrar dansı */
        let g6 = tekrar(4, 3, 60, 17, '') + C.kutu(22, 5, 40, 13, { kesik: 1, dolgu: '#fff' }) + tekrar(4, 24, 60, 17, '') + C.kutu(22, 26, 40, 13, { kesik: 1, dolgu: '#fff' });
        g6 += yz(70, 15, '+', { boy: 6, renk: '#94a3b8' }) + yz(70, 36, '+', { boy: 6, renk: '#94a3b8' });
        g6 += C.kutu(78, 3, 50, 38, { kesik: 1, dolgu: '#fff' }) + yz(103, 9, 'en sonda ne yapalım?', { boy: 2.6, renk: '#94a3b8' }) + em(103, 26, '🙇', 11);
        g6 += C.kutu(134, 3, 35, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(151.5, 9, 'Fikirler', { boy: 2.8, renk: '#475569' });
        ['👏', '🐸', '🦶', '🙌', '🌀', '👋'].forEach((e, i) => { g6 += em(143 + (i % 2) * 17, 16 + Math.floor(i / 2) * 9.5, e, 7); });
        return [
          B(3, 'Kurbağa zıp, zıp, zıp! Yayların üzerinden geç, her yayda “zıp” de.', 'tekrar · ince motor', g3, 'Üç yay, üç zıplama. Sonra birlikte üç kez zıplayın: aynı hareketin yeniden yapılmasına “tekrar” deriz.'),
          B(4, 'Alkış mı, ayak mı? Hareketleri say; her biri için o kadar yuvarlağı boya.', 'sayma · tekrar', g4, 'Cevap: 3 alkış (3 yuvarlak), 2 ayak vuruşu (2 yuvarlak). Dizini birlikte yapın: şak şak şak, güm güm.'),
          B(5, 'Tekrar bloğunu oku: kaç kez, ne yapılıyor? Doğru resimle çizgiyle birleştir.', 'döngü okuma · eşleme', g5, 'Cevap: 2 kez zıpla → 2 kurbağa, 3 kez alkışla → 3 alkış, 4 kez el salla → 4 el. Sonra blokları bedeninizle oynayın.'),
          B(6, 'Kendi tekrar dansını yaz: kutulara sayı, çerçevelere hareket çiz; sonra ailenle oyna.', 'döngü · kendi üretimi', g6, 'Örnek: 3 kez alkış + 2 kez zıpla + selam. Siz oynarken o saysın: blokta yazan kadar mı yaptınız?')
        ];
      } },
    /* 2 · Uzun Kodu Kısalt */
    { baslik: 'Uzun Kodu Kısalt', emoji: '✂️', kisa: 'grupla ve kısalt', alt: 'Yan yana aynı kartlar varsa kodu kısaltabiliriz.',
      olustur() {
        /* 3 yaş */
        let g3 = '';
        [0, 1, 2].forEach(i => { g3 += C.okKart('I', 14 + i * 22, 6, 17, { boya: true }); });
        g3 += yz(88, 25, '→', { boy: 8, renk: '#94a3b8' });
        const y3 = C.calistir([0, 3], ['I', 'I', 'I']); dogrula(ayni(y3[3], [0, 0]), 's2-3');
        g3 += C.izgara({ x: 110, y: 1.5, sut: 1, sat: 4, hucre: 10.2, yol: y3, robot: { x: 0, y: 3 }, hedef: { x: 0, y: 0, ikon: 'yildiz' } });
        ['1', '2', '3'].forEach((n, i) => { g3 += yz(127, 34.5 - i * 10.2 - 8, n, { boy: 4, renk: '#16a34a' }); });
        g3 += em(150, 22, '🖍️', 10);
        /* 4 yaş */
        const k4 = ['I', 'I', 'I', 'S', 'S'];
        let g4 = '';
        k4.forEach((c, i) => { g4 += C.okKart(c, 4 + i * 16 + (i > 2 ? 6 : 0), 2, 13); });
        g4 += C.kutu(10, 32, 30, 9, { kesik: 1 }) + C.kutu(62, 32, 24, 9, { kesik: 1 });
        g4 += yz(25, 30.2, 'kaç tane?', { boy: 2.5, renk: '#94a3b8' }) + yz(74, 30.2, 'kaç tane?', { boy: 2.5, renk: '#94a3b8' });
        const y4 = C.calistir([0, 3], k4); const s4 = y4[y4.length - 1]; dogrula(ayni(s4, [2, 0]), 's2-4');
        g4 += C.izgara({ x: 118, y: 2, sut: 3, sat: 4, hucre: 10, yol: y4, yolStil: 'ok', robot: { x: 0, y: 3 }, hedef: { x: 2, y: 0, ikon: 'balik' } });
        /* 5 yaş */
        const k5 = ['I', 'I', 'I', 'S', 'S', 'S', 'S'];
        const y5 = C.calistir([0, 3], k5); const s5 = y5[y5.length - 1]; dogrula(ayni(s5, [4, 0]), 's2-5');
        let g5 = C.izgara({ x: 2, y: 2.8, sut: 5, sat: 4, hucre: 9.6, yol: y5, robot: { x: 0, y: 3 }, hedef: { x: 4, y: 0, ikon: 'balik' } });
        g5 += yz(56, 6.5, 'Uzun kod:', { boy: 2.8, hiza: 'start', renk: '#475569' });
        k5.forEach((c, i) => { g5 += C.okKart(c, 74 + i * 9.6, 1, 8.4, { yazisiz: true }); });
        g5 += yz(56, 22.5, 'Kısa kod:', { boy: 2.8, hiza: 'start', renk: '#475569' });
        g5 += tekrar(74, 14, 44, 13, '') + C.okKart('I', 98, 15, 11, { bos: true, yazisiz: true });
        g5 += tekrar(124, 14, 44, 13, '') + C.okKart('I', 148, 15, 11, { bos: true, yazisiz: true });
        g5 += yz(121, 38, '7 kart yerine 2 blok!', { boy: 3, renk: '#ea580c' });
        /* 6 yaş: merdiven */
        const k6 = ['S', 'I', 'S', 'I', 'S', 'I'];
        const y6 = C.calistir([0, 3], k6); const s6 = y6[y6.length - 1]; dogrula(ayni(s6, [3, 0]), 's2-6');
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 4, sat: 4, hucre: 9.6, yol: y6, robot: { x: 0, y: 3 }, hedef: { x: 3, y: 0, ikon: 'yildiz' } });
        g6 += em(60, 10, '🪜', 9) + yz(60, 20, 'tekrar eden', { boy: 2.6, renk: '#475569' }) + yz(60, 24, 'parça ne?', { boy: 2.6, renk: '#475569' });
        g6 += tekrar(76, 8, 64, 22, '') + C.okKart('I', 96, 10.5, 13, { bos: true }) + C.okKart('I', 114, 10.5, 13, { bos: true });
        g6 += yz(150, 13, 'Uzun kod', { boy: 2.8, renk: '#475569' }) + yz(150, 17.5, 'kaç kart?', { boy: 2.8, renk: '#475569' }) + C.kutu(144, 23, 12, 10, { kesik: 1 });
        return [
          B(3, 'Üç İLERİ (yukarı) kartını yeşile boya; Robi ile yukarı say: bir, iki, üç!', 'aynıyı fark etme · boyama', g3, 'Aynı kart üç kez tekrar ediyor; Robi üç kare yukarı çıkıp yıldıza varır. Merdivende de birlikte sayın.'),
          B(4, 'Aynı kartları bir çember içine al; her gruptaki kartları say, kutuya o kadar nokta koy.', 'gruplama · sayma', g4, 'Cevap: 3 tane İLERİ (yukarı), 2 tane SAĞ. Aynı kartları gruplamak, kodu kısaltmanın ilk adımıdır.'),
          B(5, 'Uzun kodu kısalt: tekrar bloklarına kaç kez yazacağını ve hangi oku çizeceğini bul.', 'döngü · kodu kısaltma', g5, 'Cevap: 3 kez İLERİ (yukarı), 4 kez SAĞ. Robi balığa varır. Kartları birlikte sayıp kontrol edin.'),
          B(6, 'Merdiven yolunda tekrar eden parçayı bul: bloğa çiz, kaç kez tekrar ettiğini yaz.', 'döngü · örüntü bulma', g6, 'Cevap: 3 kez [SAĞ, İLERİ (yukarı)]. Uzun kod 6 kart olurdu; tekrar bloğuyla yalnız 2 kart yazarız.')
        ];
      } },
    /* 3 · Kaç Kez Tekrar? */
    { baslik: 'Kaç Kez Tekrar?', emoji: '🔁', kisa: 'say ve sayıyı bul', alt: 'Tekrar bloğuna doğru sayıyı yazarsak Robi tam hedefte durur.',
      olustur() {
        /* 3 yaş */
        let g3 = '';
        ['balik', 'top', 'balik', 'balik'].forEach((a, i) => { g3 += C.ikon(a, 24 + i * 40, 20, 24, { boya: true }); });
        g3 += yz(86, 41, 'balıkları boya, sonra say: 1, 2, 3', { boy: 2.8, renk: '#94a3b8' });
        /* 4 yaş */
        const y4 = C.calistir([0, 3], ['I', 'I', 'I']); dogrula(ayni(y4[3], [0, 0]), 's3-4');
        let g4 = C.izgara({ x: 14, y: 1.5, sut: 1, sat: 4, hucre: 10.2, yol: y4, yolStil: 'ok', robot: { x: 0, y: 3 }, hedef: { x: 0, y: 0, ikon: 'top' } });
        g4 += yz(52, 23, '→', { boy: 8, renk: '#94a3b8' });
        [2, 3, 4].forEach((n, i) => {
          const x = 70 + i * 34; g4 += C.kutu(x, 8, 26, 26, { dolgu: '#fff', cizgi: '#94a3b8' }) + yuvarlak(x + 13, 21, 16);
          const pos = { 2: [[-5, -5], [5, 5]], 3: [[-6, -6], [0, 0], [6, 6]], 4: [[-5, -5], [5, -5], [-5, 5], [5, 5]] }[n];
          pos.forEach(p => { g4 += `<circle cx="${f(x + 13 + p[0])}" cy="${f(21 + p[1])}" r="2.2" fill="#0f172a"/>`; });
        });
        /* 5 yaş: üç mini yol */
        let g5 = '';
        const a1 = C.calistir([0, 3], ['I', 'I', 'I']); dogrula(ayni(a1[3], [0, 0]), 's3-5a');
        g5 += C.izgara({ x: 4, y: 3, sut: 1, sat: 4, hucre: 9.5, robot: { x: 0, y: 3 }, hedef: { x: 0, y: 0, ikon: 'balik' } });
        g5 += tekrar(17, 15, 34, 13, '') + C.okKart('I', 35, 16, 11, { yazisiz: true });
        const a2 = C.calistir([0, 0], ['S', 'S', 'S', 'S']); dogrula(ayni(a2[4], [4, 0]), 's3-5b');
        g5 += C.izgara({ x: 60, y: 4, sut: 5, sat: 1, hucre: 9.5, robot: { x: 0, y: 0 }, hedef: { x: 4, y: 0, ikon: 'top' } });
        g5 += tekrar(66, 22, 34, 13, '') + C.okKart('S', 84, 23, 11, { yazisiz: true });
        const a3 = C.calistir([0, 0], ['G', 'G']); dogrula(ayni(a3[2], [0, 2]), 's3-5c');
        g5 += C.izgara({ x: 118, y: 7.75, sut: 1, sat: 3, hucre: 9.5, robot: { x: 0, y: 0 }, hedef: { x: 0, y: 2, ikon: 'yildiz' } });
        g5 += tekrar(131, 15, 34, 13, '') + C.okKart('G', 149, 16, 11, { yazisiz: true });
        g5 += Z.ayrac(56) + Z.ayrac(113);
        /* 6 yaş: döngüyü çalıştır */
        const govde = ['I', 'S', 'S'], k6 = govde.concat(govde, ['I']);
        const y6 = C.calistir([0, 3], k6); const s6 = y6[y6.length - 1];
        y6.forEach(p => dogrula(p[0] >= 0 && p[0] < 6 && p[1] >= 0 && p[1] < 4, 's3-6 ızgara dışı'));
        dogrula(ayni(s6, [4, 0]), 's3-6 son');
        const hed = [{ x: 4, y: 0, ikon: 'balik' }, { x: 5, y: 2, ikon: 'top' }, { x: 2, y: 0, ikon: 'yildiz' }];
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, ikonlar: hed });
        hed.forEach(h => { g6 += yuvarlak(3 + h.x * 9.6 + 4.8, 2.8 + h.y * 9.6 + 4.8, 4.6); });
        g6 += C.okKart('B', 68, 13, 11) + yz(83, 22, '→', { boy: 5, renk: '#94a3b8' });
        g6 += tekrar(88, 10, 52, 16, 2) + govde.map((c, i) => C.okKart(c, 105 + i * 11.5, 12, 10, { yazisiz: true })).join('');
        g6 += yz(144, 21, '→', { boy: 5, renk: '#94a3b8' }) + C.okKart('I', 150, 12.5, 11);
        g6 += yz(118, 37, 'Önce bloğun içi 2 kez, sonra son kart.', { boy: 2.7, renk: '#475569' });
        return [
          B(3, 'Aynı balık tekrar ediyor! Yalnız balıkları boya, topu boyama. Sonra balıkları say.', 'aynıyı bulma · sayma', g3, 'Cevap: 3 balık (1., 3. ve 4. resim). Top farklıdır. “Aynı şey yeniden geldi, tekrar etti” diye konuşun.'),
          B(4, 'Robi topa kaç kez İLERİ (yukarı) gitti? Okları say, doğru nokta kartını yuvarlak içine al.', 'sayma · eşleme', g4, 'Cevap: 3 nokta (ortadaki kart). Robi aynı komutu 3 kez tekrar etti. Merdiven çıkarken basamakları sayın.'),
          B(5, 'Robi hedefe tam varsın: her tekrar bloğundaki boş kutuya kaç yazmalısın?', 'döngü · sayı bulma', g5, 'Cevap: 3 kez İLERİ (yukarı), 4 kez SAĞ, 2 kez GERİ (aşağı). Robi\'nin durduğu kareyi saymayın, yalnız adımları sayın.'),
          B(6, 'Kodu çalıştır: Robi hangi hedefe varır? Yolunu çiz, vardığı hedefi yuvarlak içine al.', 'döngü · kod okuma', g6, 'Kod: 2 kez [İLERİ (yukarı), SAĞ, SAĞ], sonra bir İLERİ daha. 7 adım: Robi en üst sıradaki balığa varır.')
        ];
      } },
    /* 4 · Tekrar Kolyesi */
    { baslik: 'Tekrar Kolyesi', emoji: '📿', kisa: 'boncukla tekrar', alt: 'Kolyede bir parça tekrar eder; tekrar bloğu da öyle çalışır.',
      olustur() {
        /* 3 yaş: tavşan 3 kez zıpladı → 3 boncuk */
        let g3 = em(14, 33, '🐇', 12);
        [0, 1, 2].forEach(i => { const a = 22 + i * 16; g3 += `<path d="M${a},36 Q${a + 8},16 ${a + 16},36" fill="none" stroke="#64748b" stroke-width=".8"/>`; });
        g3 += yz(46, 12, 'zıp zıp zıp', { boy: 3.6, renk: '#64748b' });
        const p3 = kolyeNoktalar(86, 164, 8, 24, 5);
        g3 += ip(86, 164, 8, 24) + p3.map(p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="5" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`).join('');
        /* 4 yaş: kes-yapıştır */
        let g4 = C.kutu(3, 4, 30, 24, { dolgu: '#fff7ed', cizgi: '#fdba74' }) + yz(18, 9.5, 'tekrar eden', { boy: 2.6, renk: '#9a3412' }) + yz(18, 13, 'parça', { boy: 2.6, renk: '#9a3412' });
        g4 += boncuk('y', 12, 20, 4, RENK.y) + boncuk('k', 24, 20, 4, RENK.k);
        g4 += yz(18, 36, '2 kere', { boy: 3.2, renk: '#9a3412' });
        const p4 = kolyeNoktalar(42, 112, 8, 22, 4);
        g4 += ip(42, 112, 8, 22) + p4.map(p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .8"/>`).join('');
        g4 += em(126, 4, '✂️', 6);
        ['y', 'k', 'y', 'k'].forEach((t, i) => { const x = 122 + (i % 2) * 24, y = 9 + Math.floor(i / 2) * 17; g4 += C.kesik(`M${x},${y} h20 v15 h-20 Z`, { kalin: .6 }) + boncuk(t, x + 10, y + 7.5, 4.5, RENK[t]); });
        /* 5 yaş */
        let g5 = tekrar(3, 10, 54, 18, 3) + boncuk('y', 28, 19, 4.4, RENK.y) + boncuk('u', 46, 19.5, 4.6, RENK.u);
        g5 += yz(28, 34, 'kırmızı', { boy: 2.6, renk: '#475569' }) + yz(28, 37.5, 'yuvarlak', { boy: 2.6, renk: '#475569' }) + yz(46, 34, 'yeşil', { boy: 2.6, renk: '#475569' }) + yz(46, 37.5, 'üçgen', { boy: 2.6, renk: '#475569' });
        const p5 = kolyeNoktalar(62, 166, 8, 26, 6);
        g5 += ip(62, 166, 8, 26) + p5.map(p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="5.4" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .8"/>`).join('');
        /* 6 yaş: hatalı boncuk */
        const dizi = ['y', 'k', 'u', 'y', 'k', 'u', 'y', 'y', 'u'];
        const dogruDizi = ['y', 'k', 'u', 'y', 'k', 'u', 'y', 'k', 'u'];
        const hata = dizi.map((t, i) => t !== dogruDizi[i] ? i + 1 : 0).filter(Boolean); dogrula(hata.join() === '8', 's4-6 hata');
        const p6 = kolyeNoktalar(4, 98, 6, 22, 9);
        let g6 = ip(4, 98, 6, 22) + dizi.map((t, i) => boncuk(t, p6[i][0], p6[i][1], 3.8, RENK[t])).join('');
        p6.forEach((p, i) => { g6 += yz(p[0], p[1] + 8.5, String(i + 1), { boy: 2.5, renk: '#94a3b8' }); });
        g6 += tekrar(104, 13, 66, 18, '') + [0, 1, 2].map(i => `<circle cx="${f(128 + i * 14)}" cy="22" r="5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .8"/>`).join('');
        return [
          B(3, 'Tavşan kaç kez zıpladı? Kolyede o kadar boncuğu boya.', 'sayma · boyama', g3, 'Cevap: 3 zıplama, 3 boncuk. Parmağıyla yayları sayarken siz de “zıp” deyin; 2 boncuk boş kalır.'),
          B(4, 'Boncukları kes ve tekrar eden parçayı iki kere yapıştır: yuvarlak, kare, yuvarlak, kare.', 'tekrar · kes-yapıştır', g4, 'Makası bir büyük kullansın. Cevap: kırmızı yuvarlak, sarı kare, kırmızı yuvarlak, sarı kare.'),
          B(5, 'Tekrar bloğunu oku ve kolyeyi tamamla: boş yerlere doğru boncuğu çiz ve boya.', 'döngü · uygulama', g5, 'Cevap: 3 kez [kırmızı yuvarlak, yeşil üçgen] = yuvarlak, üçgen, yuvarlak, üçgen, yuvarlak, üçgen.'),
          B(6, 'Kolyenin tekrar eden parçasını bloğa çiz. Bir boncuk hatalı: onu bul, X koy.', 'döngü · hata ayıklama', g6, 'Cevap: 3 kez [kırmızı yuvarlak, sarı kare, yeşil üçgen]. 8. boncuk hatalı: yuvarlak değil, kare olmalı.')
        ];
      } },
    /* 5 · Tekrarla Kare */
    { baslik: 'Tekrarla Kare', emoji: '🟦', kisa: 'tekrar bloğuyla kare', alt: 'Karenin dört kenarı eşittir; her kenarda aynı sayıda adım tekrar eder.',
      olustur() {
        /* 3 yaş */
        const k3 = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L'];
        const y3 = C.calistir([0, 2], k3); dogrula(ayni(y3[8], [0, 2]), 's5-3');
        let g3 = C.izgara({ x: 36, y: 2.5, sut: 3, sat: 3, hucre: 13, yol: y3, kalin: 1.6, robot: { x: 0, y: 2 } });
        g3 += em(112, 22, '🖍️', 12) + yz(140, 18, 'kare', { boy: 5, renk: '#2563eb' }) + `<rect x="131" y="21" width="18" height="18" fill="none" stroke="#2563eb" stroke-width="1"/>`;
        /* 4 yaş */
        const k4 = ['I', 'S', 'G', 'L'];
        const y4 = C.calistir([0, 1], k4); dogrula(ayni(y4[4], [0, 1]), 's5-4');
        let g4 = C.izgara({ x: 12, y: 3, sut: 2, sat: 2, hucre: 19, yol: y4, yolStil: 'ok', robot: { x: 0, y: 1 } });
        g4 += yz(66, 24, '→', { boy: 8, renk: '#94a3b8' });
        k4.forEach((c, i) => { g4 += C.okKart(c, 80 + i * 22, 6, 18, { boya: true }); });
        /* 5 yaş */
        const k5 = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L'];
        const y5 = C.calistir([0, 2], k5); dogrula(ayni(y5[8], [0, 2]), 's5-5');
        let g5 = C.izgara({ x: 4, y: 2.5, sut: 3, sat: 3, hucre: 13, yol: y5, robot: { x: 0, y: 2 } });
        [[52, 3], [112, 3], [52, 24], [112, 24]].forEach(([x, y], i) => { g5 += yz(x - 4, y + 9, String(i + 1) + '.', { boy: 3.2, renk: '#475569' }) + tekrar(x, y, 52, 17, 2) + C.okKart('I', x + 24, y + 2.5, 12, { bos: true, yazisiz: true }); });
        /* 6 yaş: hata ayıklama */
        const yanlis = ['I', 'I', 'I', 'S', 'S', 'S', 'G', 'G', 'L', 'L', 'L'];
        const dogru = ['I', 'I', 'I', 'S', 'S', 'S', 'G', 'G', 'G', 'L', 'L', 'L'];
        const yw = C.calistir([0, 3], yanlis), yd = C.calistir([0, 3], dogru);
        dogrula(!ayni(yw[yw.length - 1], [0, 3]) && ayni(yd[yd.length - 1], [0, 3]), 's5-6');
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 4, sat: 4, hucre: 9.6, yol: yd, robot: { x: 0, y: 3 } });
        g6 += yz(48, 6, 'Kod:', { boy: 3, hiza: 'start', renk: '#475569' });
        [['3', 'I'], ['3', 'S'], ['2', 'G'], ['3', 'L']].forEach(([n, c], i) => { const x = 48 + (i % 2) * 58, y = 9 + Math.floor(i / 2) * 17; g6 += tekrar(x, y, 40, 14, n) + C.okKart(c, x + 20, y + 1.5, 11, { yazisiz: true }) + C.kutu(x + 43, y + 2, 10, 10, { kesik: .9 }); });
        g6 += yz(96, 7.5, '✓ / ✗', { boy: 2.6, renk: '#94a3b8' }) + yz(154, 7.5, '✓ / ✗', { boy: 2.6, renk: '#94a3b8' });
        return [
          B(3, 'Robi kare çiziyor: kesik çizginin üzerinden geç, sonra karenin içini boya.', 'kare · ince motor', g3, 'Robi\'den başlayıp kalemi kaldırmadan dönün. Karenin 4 kenarını parmağıyla birlikte sayın.'),
          B(4, 'Kartları boya: İLERİ (yukarı) yeşil, SAĞ mavi, GERİ (aşağı) kırmızı, SOL sarı.', 'renk–komut · kare', g4, 'Kod: İLERİ (yukarı), SAĞ, GERİ (aşağı), SOL. Robi bir kare çizip başladığı yere döner.'),
          B(5, 'Her kenar 2 adım: dört tekrar bloğunun içine kenarın okunu sırayla çiz.', 'döngü · kare kodu', g5, 'Cevap: 1. İLERİ (yukarı), 2. SAĞ, 3. GERİ (aşağı), 4. SOL; hepsi 2 kez. Robi başladığı kareye döner.'),
          B(6, 'Bu kod kareyi kapatmıyor! Her bloğu dene, hatalı sayıyı bul ve düzelt.', 'döngü · hata ayıklama', g6, 'Cevap: “2 kez GERİ (aşağı)” hatalı, 3 kez olmalı. Kenarlar eşit: 3 yukarı, 3 sağ, 3 aşağı, 3 sol.')
        ];
      } }
  ]
};

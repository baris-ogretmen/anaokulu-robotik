'use strict';
/* Konu 5 · Robot matında kare kare (Sürüm 16 konu modülü) — sayma ve karşılaştırma; rakamla toplama yok */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k05 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const halka = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const kisa = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' };
const kodYaz = k => k.map(c => kisa[c]).join(', ').replace('İLERİ', 'İLERİ (yukarı)').replace('GERİ', 'GERİ (aşağı)');
const yuvarlaklar = (x, y, n, r, ara) => { let g = ''; for (let i = 0; i < n; i++) g += `<circle cx="${f(x + i * ara)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#64748b" stroke-width=".5"/>`; return g; };
const sayilar = (x, y, n, ara) => { let g = ''; for (let i = 1; i <= n; i++) g += halka(x + (i - 1) * ara, y, 3.2) + yz(x + (i - 1) * ara, y + 1.2, String(i), { boy: 3.2 }); return g; };
/* Yol çizgisi (ızgara üstünde): renk ve kesik desen */
const yolCiz = (X, Y, hu, yol, renk, desen) => `<path d="${yol.map((p, i) => (i ? 'L' : 'M') + f(X + p[0] * hu + hu / 2) + ',' + f(Y + p[1] * hu + hu / 2)).join(' ')}" fill="none" stroke="${renk}" stroke-width="1.3" stroke-dasharray="${desen}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* En kısa yol (BFS) */
function enKisa(sut, sat, bas, hedef, engel) {
  const k = p => p.join(','), q = [[bas, 0]], gor = new Set([k(bas)]);
  while (q.length) { const [p, d] = q.shift(); if (ayni(p, hedef)) return d; ['I', 'G', 'S', 'L'].forEach(c => { const n = [p[0] + C.YON[c].dx, p[1] + C.YON[c].dy]; if (n[0] < 0 || n[1] < 0 || n[0] >= sut || n[1] >= sat || gor.has(k(n)) || engel.some(e => ayni(e, n))) return; gor.add(k(n)); q.push([n, d + 1]); }); }
  return -1;
}
/* Sayı şeridi: hücreler, numaralar alt satırda */
function serit(x, y, n, hu, bas) { let g = ''; for (let i = 0; i < n; i++) g += `<rect x="${f(x + i * hu)}" y="${f(y)}" width="${f(hu)}" height="${f(hu)}" fill="#fff" stroke="#64748b" stroke-width=".4"/>` + yz(x + i * hu + hu / 2, y + hu + 4, String((bas || 0) + i), { boy: 3, renk: '#334155' }); return g + `<rect x="${f(x)}" y="${f(y)}" width="${f(n * hu)}" height="${f(hu)}" fill="none" stroke="#0f172a" stroke-width=".55"/>`; }
const kemer = (x1, x2, y, h, kesik) => `<path d="M${f(x1)},${f(y)} Q${f((x1 + x2) / 2)},${f(y - h)} ${f(x2)},${f(y)}" fill="none" stroke="${kesik ? '#94a3b8' : '#7c3aed'}" stroke-width="${kesik ? 1 : .8}" ${kesik ? 'stroke-dasharray="1.6 1.2"' : ''}/><path d="M${f(x2)},${f(y)} l-1.6,-1.6 M${f(x2)},${f(y)} l.4,-2.2" stroke="${kesik ? '#94a3b8' : '#7c3aed'}" stroke-width=".7"/>`;

module.exports = {
  kopru: 'Robot gibi komutla yürüdük → bu hafta robot matında kareleri sayıyor, yolları kare kare karşılaştırıyoruz → sonra Tale-Bot\'un her basışta bir kare gittiğini göreceğiz.',
  sayfalar: [
    /* 1 · Kaç Kare? */
    {
      baslik: 'Kaç Kare?', emoji: '🔢', kisa: 'say, sayıyı boya', alt: 'Robi her adımda bir kare gider. Robi\'nin karesi sayılmaz, gideceği kareler sayılır.',
      olustur() {
        // 3 yaş: iki dikey şerit (1 ve 2 kare)
        const dik = (x, n, ikon) => C.izgara({ x, y: 43 - (n + 1) * 10.4, sut: 1, sat: n + 1, hucre: 10.4, robot: { x: 0, y: n }, ikonlar: [{ x: 0, y: 0, ikon: ikon }] }) + yuvarlaklar(x + 17, 38, 3, 3.2, 8.6);
        const g3 = dik(26, 1, 'elma') + Z.ayrac(86) + dik(104, 2, 'elma');
        // 4 yaş: yatay şeritler 2, 3, 4
        const u4 = [2, 4, 3];
        let g4 = '';
        u4.forEach((n, i) => { const y = 1 + i * 14.4, hu = 11; g4 += C.izgara({ x: 4, y, sut: n + 1, sat: 1, hucre: hu, robot: { x: 0, y: 0 }, ikonlar: [{ x: n, y: 0, ikon: 'havuc' }] }) + sayilar(82, y + hu / 2, 5, 9); });
        // 5 yaş: iki köşeli yol
        const yolA = C.calistir([0, 3], ['I', 'I', 'S', 'S', 'S']), yolB = C.calistir([0, 3], ['S', 'S', 'I', 'I', 'I', 'S', 'S']);
        let g5 = C.izgara({ x: 4, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, yol: yolA, ikonlar: [{ x: 3, y: 1, ikon: 'tavsan' }] }) + C.kutu(55, 16, 14, 11, { kesik: 1 }) + etk(62, 33, 'kare', { boy: 2.8 });
        g5 += C.izgara({ x: 88, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, yol: yolB, ikonlar: [{ x: 4, y: 0, ikon: 'cicek' }] }) + C.kutu(140, 16, 14, 11, { kesik: 1 }) + etk(147, 33, 'kare', { boy: 2.8 });
        kontrol(yolA.length - 1 === 5 && yolB.length - 1 === 7 && ayni(yolB[7], [4, 0]), 'kaç kare 5 yaş');
        // 6 yaş: en kısa uzaklık tablosu
        const n6 = [{ p: [3, 3], ik: 'top' }, { p: [2, 1], ik: 'elma' }, { p: [4, 0], ik: 'yildiz' }];
        const u6 = n6.map(n => enKisa(5, 4, [0, 3], n.p, []));
        kontrol(u6.join() === '3,4,7', 'kaç kare 6 yaş');
        let g6 = C.izgara({ x: 4, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: n6.map(n => ({ x: n.p[0], y: n.p[1], ikon: n.ik })) });
        g6 += yz(110, 6, 'Robi kaç kare gider?', { boy: 2.8, renk: '#1e3a8a' });
        n6.forEach((n, i) => { const y = 10.5 + i * 11; g6 += C.ikon(n.ik, 70, y + 4, 8, {}) + etk(77, y + 5, '→', { boy: 3, hiza: 'start' }) + C.kutu(84, y, 14, 8.6, { kesik: .9 }) + etk(101, y + 5.6, 'kare', { boy: 2.6, hiza: 'start' }); });
        g6 += etk(150, 21, 'En yakını', { boy: 2.6 }) + etk(150, 25.4, 'yuvarla!', { boy: 2.6 });
        return [
          B(3, 'Robi elmaya kaç kare gidecek? Parmağınla say, o kadar yuvarlağı boya.', 'sayma · bire bir', g3, 'Cevap: sol 1 kare, sağ 2 kare. Robi\'nin durduğu kare sayılmaz. Merdivende "bir, iki" diye sayarak çıkın.'),
          B(4, 'Robi havuca kaç kare gider? Kareleri say, yanındaki doğru sayıyı yuvarla.', 'sayma · rakam tanıma', g4, 'Cevap: 1. şerit 2, 2. şerit 4, 3. şerit 3. Her karede parmağını bir kez değdirerek saysın.'),
          B(5, 'Kesik çizgili yolları kare kare say. Her yolun kare sayısını kutuya yaz.', 'sayma · yol izleme', g5, 'Cevap: tavşana 5 kare, çiçeğe 7 kare. Köşede dönülen kare de sayılır. Çiçeğin yolu daha uzun.'),
          B(6, 'Robi her şeye en kısa yoldan gitsin. Kaç kare gider? Kutulara yaz, en yakını yuvarla.', 'en kısa yol · sayma', g6, 'Cevap: top 3, elma 4, yıldız 7 kare; en yakın top. Kesin cevap için yolu parmakla çizip saysın.')
        ];
      }
    },
    /* 2 · Sayı Yolu Zıplayışı */
    {
      baslik: 'Sayı Yolu Zıplayışı', emoji: '🦘', kisa: 'sayı şeridinde zıpla', alt: 'Robi sayı yolunda her zıplayışta bir kare gider; sayarak buluruz.',
      olustur() {
        // 3 yaş: 1→3, iki zıplayış hazır
        const hu3 = 20, X3 = 36;
        let g3 = serit(X3, 18, 5, hu3, 1) + C.robot(X3 + hu3 / 2, 28, 13, {});
        g3 += kemer(X3 + hu3 / 2, X3 + hu3 * 1.5, 17, 12, true) + kemer(X3 + hu3 * 1.5, X3 + hu3 * 2.5, 17, 12, true);
        // 4 yaş: 2'den 3 kez SAĞ
        const hu4 = 13.4, X4 = 4, bas4 = 2, k4 = ['S', 'S', 'S'], var4 = bas4 + k4.length;
        let g4 = serit(X4, 22, 9, hu4, 0) + C.robot(X4 + bas4 * hu4 + hu4 / 2, 29, 10, {}) + k4.map((c, i) => C.okKart(c, 128 + i * 13, 4, 11, {})).join('');
        kontrol(var4 === 5, 'sayı yolu 4 yaş');
        // 5 yaş: 0'dan SAĞ ×4, SOL ×1
        const hu5 = 12.4, X5 = 3, k5 = ['S', 'S', 'S', 'S', 'L'];
        const var5 = C.calistir([0, 0], k5).pop()[0];
        kontrol(var5 === 3, 'sayı yolu 5 yaş');
        let g5 = serit(X5, 23, 11, hu5, 0) + C.robot(X5 + hu5 / 2, 29.6, 9.4, {}) + k5.map((c, i) => C.okKart(c, 104 + i * 13, 2, 10.4, {})).join('') + etk(52, 9, 'Zıplayışları yay olarak çiz.', { boy: 2.8 });
        // 6 yaş: kanguru 2'şer, Robi 1'er
        const hu6 = 12, X6 = 34;
        let g6 = em(16, 8, '🦘', 8) + serit(X6, 4, 7, hu6, 0).replace(/<text[^>]*>[^<]*<\/text>/g, '') + em(16, 30, '🤖', 8) + serit(X6, 26, 7, hu6, 0);
        for (let i = 0; i < 7; i++) g6 += yz(X6 + i * hu6 + hu6 / 2, 22, String(i), { boy: 2.8, renk: '#334155' });
        g6 += kemer(X6 + hu6 / 2, X6 + hu6 * 2.5, 4, 7, true) + etk(132, 9, 'kanguru 2 kare zıplar', { hiza: 'start', boy: 2.5 }) + etk(132, 31, 'Robi 1 kare zıplar', { hiza: 'start', boy: 2.5 }) + C.kutu(134, 12, 10, 7, { kesik: .8 }) + etk(146, 17, 'zıplayış', { hiza: 'start', boy: 2.4 }) + C.kutu(134, 34, 10, 7, { kesik: .8 }) + etk(146, 39, 'zıplayış', { hiza: 'start', boy: 2.4 });
        const kz = 6 / 2, rz = 6;
        kontrol(kz < rz, 'sayı yolu 6 yaş');
        return [
          B(3, 'Robi iki kez zıpladı. Yayların üzerinden geç; Robi hangi sayıya kondu? O kareyi boya.', 'sayma · sayı şeridi', g3, 'Cevap: 3. Robi 1\'den başladı, iki zıplayışla 3\'e vardı. Yerde sek sek çizip birlikte zıplayın.'),
          B(4, 'Robi 2\'de duruyor. Üç SAĞ kartı kadar zıplayışı yay olarak çiz. Hangi sayıya kondu?', 'sayma · ileri sayma', g4, 'Cevap: 5. Her SAĞ kartı bir zıplayış, bir kare. "2… 3, 4, 5" diye sayarak gitsin; toplama işlemi yazmayın.'),
          B(5, 'Robi 0\'dan başlıyor. Kartları sırayla yap, zıplayışları çiz. Son olarak hangi sayıdasın?', 'kod okuma · ileri-geri sayma', g5, 'Cevap: 3. Dört kez SAĞ ile 4\'e, bir kez SOL ile 3\'e döner. SOL kartı sayı yolunda geri gitmektir.'),
          B(6, 'Kanguru ile Robi 0\'dan 6\'ya gidiyor. İkisinin zıplayışlarını çiz, say. Kim daha az zıpladı?', 'karşılaştırma · ritmik sayma', g6, 'Cevap: kanguru 3 kez, Robi 6 kez zıplar; kanguru daha az zıplar çünkü her seferinde 2 kare gider. "0, 2, 4, 6" diye sayın.')
        ];
      }
    },
    /* 3 · Tahmin Et, Say */
    {
      baslik: 'Tahmin Et, Say', emoji: '🤔', kisa: 'tahmin, say, karşılaştır', alt: 'Önce bakıp tahmin et, sonra tek tek say. Tahminin çok mu, az mı, eşit mi?',
      olustur() {
        // 3 yaş: hangi matta çok elma?
        const mat = (x, y, sut, sat, hu, dolu) => { let g = C.izgara({ x, y, sut, sat, hucre: hu }); dolu.forEach(([c, r]) => { g += C.ikon('elma', x + c * hu + hu / 2, y + r * hu + hu / 2, hu * .7, {}); }); return g; };
        const g3 = mat(18, 6, 3, 2, 14, [[0, 0], [2, 1]]) + halka(39, 39.5, 3.6) + mat(110, 6, 3, 2, 14, [[0, 0], [1, 0], [2, 0], [0, 1], [2, 1]]) + halka(131, 39.5, 3.6);
        // 4 yaş: tahmin / say tablosu
        let g4 = yz(108, 6, 'Tahminim', { boy: 2.8, renk: '#9d174d' }) + yz(148, 6, 'Saydım', { boy: 2.8, renk: '#9d174d' });
        [3, 5].forEach((n, i) => { const y = 10 + i * 17; g4 += C.izgara({ x: 4, y, sut: n + 1, sat: 1, hucre: 12, robot: { x: 0, y: 0 }, ikonlar: [{ x: n, y: 0, ikon: 'yildiz' }] }) + C.kutu(90, y, 36, 12, { kesik: 1 }) + C.kutu(132, y, 36, 12, { kesik: 1 }); });
        // 5 yaş: üç yol, tahmin karşılaştırması
        const u5 = [4, 6, 5];
        let g5 = yz(92, 5, 'tahmin', { boy: 2.6, renk: '#5b21b6' }) + yz(110, 5, 'saydım', { boy: 2.6, renk: '#5b21b6' }) + yz(146, 5, 'tahminim…', { boy: 2.6, renk: '#5b21b6' });
        u5.forEach((n, i) => { const y = 7.5 + i * 12, hu = 10; g5 += C.izgara({ x: 4, y, sut: n + 1, sat: 1, hucre: hu, robot: { x: 0, y: 0 }, ikonlar: [{ x: n, y: 0, ikon: 'havuc' }] }) + C.kutu(85, y + 1, 14, 8, { kesik: .9 }) + C.kutu(103, y + 1, 14, 8, { kesik: .9 }) + ['çok', 'az', 'eşit'].map((t, j) => halka(128 + j * 14, y + 5, 5.4) + yz(128 + j * 14, y + 6, t, { boy: 2.5 })).join(''); });
        // 6 yaş: bölgelerin kare sayısı
        const bolge = { gol: [[1, 0], [2, 0], [1, 1], [2, 1], [3, 1], [2, 2]], orman: [[5, 0], [6, 0], [7, 0], [5, 1], [6, 1], [7, 1], [6, 2], [7, 2]], kum: [[0, 3], [1, 3], [2, 3], [3, 3], [4, 3]] };
        const renk = { gol: '#bae6fd', orman: '#bbf7d0', kum: '#fef08a' };
        const hu6 = 9.6, X6 = 3, Y6 = 2.8;
        let g6 = C.izgara({ x: X6, y: Y6, sut: 8, sat: 4, hucre: hu6 });
        Object.keys(bolge).forEach(b => bolge[b].forEach(([c, r]) => { g6 += `<rect x="${f(X6 + c * hu6 + .4)}" y="${f(Y6 + r * hu6 + .4)}" width="${f(hu6 - .8)}" height="${f(hu6 - .8)}" fill="${renk[b]}"/>`; }));
        g6 += em(X6 + 2 * hu6 + hu6 / 2, Y6 + hu6 / 2, '🦆', 6) + em(X6 + 6 * hu6 + hu6 / 2, Y6 + hu6 * 1.5, '🌲', 6) + em(X6 + 2 * hu6 + hu6 / 2, Y6 + 3.5 * hu6, '🐚', 6);
        g6 += yz(126, 5, 'tahmin', { boy: 2.5, renk: '#1e3a8a' }) + yz(150, 5, 'saydım', { boy: 2.5, renk: '#1e3a8a' });
        [['göl', 'gol'], ['orman', 'orman'], ['kum', 'kum']].forEach(([ad, b], i) => { const y = 8 + i * 11.4; g6 += `<rect x="85" y="${y + 1}" width="7" height="7" fill="${renk[b]}" stroke="#64748b" stroke-width=".3"/>` + etk(94, y + 6, ad, { hiza: 'start', boy: 2.6 }) + C.kutu(118, y, 16, 9, { kesik: .9 }) + C.kutu(142, y, 16, 9, { kesik: .9 }); });
        kontrol(bolge.orman.length > bolge.gol.length && bolge.gol.length > bolge.kum.length, 'bölge 6 yaş');
        return [
          B(3, 'Hangi matta çok elma var? Önce bak, sonra parmağınla say. Çok olanın yuvarlağını boya.', 'çok-az · sayma', g3, 'Cevap: sağdaki mat (5 elma); soldakinde 2 elma var. Önce "Bakınca hangisi çok?" diye sorun, sonra birlikte sayın.'),
          B(4, 'Robi yıldıza kaç kare gider? Önce tahminini nokta ile yaz, sonra say ve yaz.', 'tahmin · sayma', g4, 'Cevap: üst yol 3 kare, alt yol 5 kare. Tahmin yanlış olabilir, hiç sorun değil; saymak tahmini kontrol eder.'),
          B(5, 'Her yol için tahmin et, sonra say. Tahminin saydığından çok mu, az mı, eşit mi? Yuvarla.', 'tahmin · karşılaştırma', g5, 'Gerçek sayılar: 4, 6, 5 kare. Son sütunu çocuğun kendi tahminine göre birlikte doldurun; doğru tek cevap yok.'),
          B(6, 'Göl, orman ve kum kaç kare? Önce tahmin et, sonra say. En büyük bölgeyi yuvarla.', 'alan · tahmin', g6, 'Cevap: göl 6, orman 8, kum 5 kare; en büyük orman. Saydığı kareye nokta koyarak iki kez saymayı önleyin.')
        ];
      }
    },
    /* 4 · Hangi Yol Daha Kısa? */
    {
      baslik: 'Hangi Yol Daha Kısa?', emoji: '📏', kisa: 'yolları karşılaştır', alt: 'İki yolun karelerini sayıp karşılaştır: hangisi kısa, hangisi uzun, eşit mi?',
      olustur() {
        // 3 yaş
        const yatay = (y, n, ikon) => C.izgara({ x: 22, y, sut: n + 1, sat: 1, hucre: 12, robot: { x: 0, y: 0 }, ikonlar: [{ x: n, y: 0, ikon: ikon }] });
        const g3 = yatay(4, 2, 'elma') + halka(16, 10, 4) + yatay(26, 5, 'elma') + halka(16, 32, 4);
        // 4 yaş: iki renkli yol
        const hu4 = 9.6, X4 = 8, Y4 = 3;
        const A = C.calistir([0, 3], ['I', 'I', 'S']), Bp = C.calistir([0, 3], ['S', 'S', 'S', 'I', 'I', 'L', 'L']);
        kontrol(ayni(A[3], [1, 1]) && ayni(Bp[7], [1, 1]), 'kısa yol 4 yaş');
        let g4 = C.izgara({ x: X4, y: Y4, sut: 5, sat: 4, hucre: hu4, robot: { x: 0, y: 3 }, ikonlar: [{ x: 1, y: 1, ikon: 'ev' }] }) + yolCiz(X4 - .8, Y4, hu4, A, '#16a34a', '1.4 1') + yolCiz(X4 + .8, Y4 + .8, hu4, Bp, '#7c3aed', '.4 1.2');
        g4 += em(80, 14, '🐞', 7) + `<path d="M86,14 h12" stroke="#16a34a" stroke-width="1.3" stroke-dasharray="1.4 1"/>` + C.kutu(104, 9.5, 12, 9, { kesik: .9 }) + etk(120, 15.4, 'kare', { hiza: 'start', boy: 2.6 }) + halka(140, 14, 4);
        g4 += em(80, 32, '🦋', 7) + `<path d="M86,32 h12" stroke="#7c3aed" stroke-width="1.3" stroke-dasharray=".4 1.2" stroke-linecap="round"/>` + C.kutu(104, 27.5, 12, 9, { kesik: .9 }) + etk(120, 33.4, 'kare', { hiza: 'start', boy: 2.6 }) + halka(140, 32, 4);
        // 5 yaş: üç yol, ikisi eşit
        const uz5 = [['A', ['I', 'S', 'S', 'S', 'I']], ['B', ['S', 'I', 'S', 'I', 'S']], ['C', ['I', 'S', 'I', 'S', 'G', 'S', 'I']]];
        let g5 = '';
        const son5 = uz5.map(([, k]) => C.calistir([0, 2], k).pop());
        kontrol(son5.every(p => ayni(p, [3, 0])), 'eşit yollar 5 yaş');
        uz5.forEach(([h, k], i) => { const x = 4 + i * 57, hu = 9.4, yol = C.calistir([0, 2], k); g5 += C.izgara({ x, y: 4, sut: 4, sat: 3, hucre: hu, robot: { x: 0, y: 2 }, ikonlar: [{ x: 3, y: 0, ikon: 'yildiz' }], yol }) + yz(x + 2, 40.5, h, { boy: 3.4, hiza: 'start', renk: '#5b21b6' }) + C.kutu(x + 9, 35, 12, 8, { kesik: .9 }) + etk(x + 23, 40.5, 'kare', { hiza: 'start', boy: 2.6 }); });
        // 6 yaş: en kısa yolu bul
        const tas6 = [[1, 3], [1, 2], [3, 1], [3, 0], [4, 3]], hedef6 = [5, 0];
        const uzunB = ['I', 'I', 'I', 'S', 'S', 'G', 'G', 'S', 'S', 'I', 'I', 'S'];
        const yB = C.calistir([0, 3], uzunB);
        kontrol(!yB.some(p => tas6.some(t => ayni(t, p))) && ayni(yB[yB.length - 1], hedef6) && yB.every(p => p[0] >= 0 && p[0] < 6 && p[1] >= 0 && p[1] < 4), 'uzun yol 6 yaş');
        const kisa6 = enKisa(6, 4, [0, 3], hedef6, tas6);
        kontrol(kisa6 === 10 && uzunB.length === 12, 'en kısa 6 yaş');
        const hu6 = 9.4, X6 = 3, Y6 = 3;
        let g6 = C.izgara({ x: X6, y: Y6, sut: 6, sat: 4, hucre: hu6, robot: { x: 0, y: 3 }, hedef: { x: 5, y: 0, ikon: 'bayrak' }, engeller: tas6.map(t => ({ x: t[0], y: t[1] })) }) + yolCiz(X6, Y6, hu6, yB, '#7c3aed', '.4 1.3');
        g6 += etk(66, 9, 'Mor noktalı yol:', { hiza: 'start', boy: 2.7 }) + C.kutu(108, 4, 12, 8, { kesik: .9 }) + etk(122, 9, 'kare', { hiza: 'start', boy: 2.6 }) + etk(66, 24, 'Benim kısa yolum:', { hiza: 'start', boy: 2.7 }) + C.kutu(108, 19, 12, 8, { kesik: .9 }) + etk(122, 24, 'kare', { hiza: 'start', boy: 2.6 }) + etk(66, 38, 'Kısa yolunu kalemle ızgaraya çiz.', { hiza: 'start', boy: 2.5 });
        return [
          B(3, 'Hangi yol daha kısa? Kısa yolun yanındaki yuvarlağı boya.', 'kısa-uzun · gözlem', g3, 'Cevap: üstteki yol (2 kare); alttaki 5 kare. Evde iki ip ya da iki sıra blokla "hangisi kısa?" oynayın.'),
          B(4, 'Uğur böceği ile kelebek eve farklı yoldan gidiyor. Kareleri say, kısa yolu yuvarla.', 'sayma · karşılaştırma', g4, 'Cevap: uğur böceğinin yeşil yolu 3 kare, kelebeğin mor yolu 7 kare. Kısa yol yeşil. Saydırarak karar versin.'),
          B(5, 'Üç yol da yıldıza varıyor. Kareleri say, kutulara yaz. Hangi iki yol eşit uzunlukta?', 'eşitlik · sayma', g5, 'Cevap: A 5, B 5, C 7 kare; A ile B eşit. Görünüşleri farklı ama kare sayıları aynı: eşit demek bu.'),
          B(6, 'Mor yol dolambaçlı! Taşlara basmadan bayrağa giden en kısa yolu çiz, iki yolun karelerini yaz.', 'en kısa yol · planlama', g6, 'Mor yol 12 kare. En kısa 10 kare: 2 İLERİ (yukarı), 2 SAĞ, GERİ (aşağı), 2 SAĞ, 2 İLERİ, SAĞ. Başka 10 karelik yol da doğru.')
        ];
      }
    },
    /* 5 · Kendi Matımı Çiziyorum */
    {
      baslik: 'Kendi Matımı Çiziyorum', emoji: '🎨', kisa: 'kendi matını tasarla', alt: 'Boş mata resimler çiz, Robi\'nin yolunu kare kare anlat.',
      olustur() {
        // 3 yaş
        const g3 = C.izgara({ x: 56, y: 2, sut: 2, sat: 2, hucre: 20, robot: { x: 0, y: 1 } }) + `<circle cx="66" cy="12" r="6" fill="none" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.4 1"/>` + C.okKart('I', 106, 6, 16, {}) + etk(114, 34, 'Robi\'nin önü', { boy: 2.8 });
        // 4 yaş
        const g4 = C.izgara({ x: 8, y: 3.5, sut: 4, sat: 3, hucre: 12.4, robot: { x: 0, y: 2 } }) + yz(116, 8, 'Matına çiz:', { boy: 3, renk: '#9d174d' }) + ['ev', 'agac', 'cicek'].map((ik, i) => C.ikon(ik, 88 + i * 26, 24, 14, { boya: true }) + Z.yaziKutusu(78 + i * 26, 33, 20, 8)).join('');
        // 5 yaş: yönergelere göre yerleştir
        const yer5 = [[['I', 'I'], 'agac'], [['S', 'S', 'S'], 'ev'], [['S', 'I', 'I', 'I'], 'yildiz']];
        const yerler = yer5.map(([k]) => C.calistir([0, 3], k).pop());
        kontrol(ayni(yerler[0], [0, 1]) && ayni(yerler[1], [3, 3]) && ayni(yerler[2], [1, 0]), 'mat 5 yaş');
        let g5 = C.izgara({ x: 3, y: 2.8, sut: 5, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } });
        yer5.forEach(([k, ik], i) => { const y = 2 + i * 14; g5 += `<rect x="56" y="${y}" width="112" height="12" rx="2" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".4"/>` + etk(59, y + 7.4, 'Robi\'den:', { hiza: 'start', boy: 2.5 }) + k.map((c, j) => C.okKart(c, 74 + j * 10.4, y + 1.6, 8.8, { yazisiz: true })).join('') + yz(124, y + 7.6, '→', { boy: 4, renk: '#94a3b8' }) + C.ikon(ik, 136, y + 6, 9, { boya: true }) + etk(146, y + 7.4, 'çiz', { hiza: 'start', boy: 2.6 }); });
        // 6 yaş: tam tasarım
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 6, sat: 4, hucre: 9.6 });
        g6 += etk(66, 6, '1) Robi\'yi bir kareye çiz (başla).', { hiza: 'start', boy: 2.6 }) + etk(66, 11, '2) Bir hedef ve 2 taş çiz.', { hiza: 'start', boy: 2.6 }) + etk(66, 16, '3) Robi\'nin kodunu yaz:', { hiza: 'start', boy: 2.6 });
        for (let i = 0; i < 8; i++) g6 += C.okKart('I', 66 + i * 12.6, 19, 10.4, { bos: true, yazisiz: true });
        g6 += etk(66, 38, 'Yol kaç kare?', { hiza: 'start', boy: 2.7 }) + C.kutu(88, 33, 12, 8, { kesik: .9 }) + etk(104, 38, 'Arkadaşın da kodunu denesin!', { hiza: 'start', boy: 2.5 });
        return [
          B(3, 'Robi\'nin önündeki kareye bir elma çiz. Robi bir kare İLERİ (yukarı) gidip elmayı alsın!', 'çizim · yön', g3, 'Kesik yuvarlak ipucudur; yuvarlağı elmaya çevirsin. Sonra parmağıyla Robi\'yi bir kare yukarı yürütsün.'),
          B(4, 'Kendi matını yap: boş karelere bir ev, bir ağaç, bir çiçek çiz. Robi hangisine yakın?', 'tasarım · uzamsal', g4, 'Resimleri istediği karelere çizsin. Sonra "Robi eve kaç kare gider?" diye sorun ve birlikte sayın.'),
          B(5, 'Robi\'den başla, okları say: ağacı, evi ve yıldızı mattaki doğru karelere çiz.', 'yerleştirme · kod okuma', g5, 'Cevap: ağaç Robi\'nin 2 kare üstüne, ev 3 kare sağına, yıldız 1 sağ ve 3 yukarı (en üst sıra, soldan 2.) kareye.'),
          B(6, 'Kendi mat görevini tasarla: Robi\'yi, hedefi ve iki taşı çiz; sonra Robi\'nin kodunu yaz.', 'tasarım · kod yazma', g6, 'Çocuk kendi oyununu kuruyor. Kodunu siz parmakla deneyin; taşa çarparsa birlikte düzeltin. İLERİ (yukarı) karta dikkat.')
        ];
      }
    }
  ]
};

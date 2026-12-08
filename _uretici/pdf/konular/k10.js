/* Konu 10 · Hedefe git — başlangıçtan hedefe ulaşan komut sırası (harita okları + BAŞLAT). */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kes, kesEgri, nokta, yuvarlak, sayiKutu } = Z;
const f = C.f;
const T = (x, y, t, boy, renk, o) => yz(x, y, t, Object.assign({ boy: boy || 3, renk: renk || '#0f172a' }, o || {}));
const dogrula = (k, m) => { if (!k) throw new Error('k10: ' + m); };
const kz = '#0f172a';
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kartlar = (kom, x, y, s, ara, o) => kom.map((c, i) => C.okKart(c, x + i * (s + ara), y, s, o)).join('');
const boslar = (n, x, y, s, ara) => Array.from({ length: n }, (_, i) => C.okKart('I', x + i * (s + ara), y, s, { bos: true })).join('');
function adlar(kom) { let i1 = false, g1 = false; return kom.map(c => { if (c === 'I' && !i1) { i1 = true; return 'İLERİ (yukarı)'; } if (c === 'G' && !g1) { g1 = true; return 'GERİ (aşağı)'; } return AD[c]; }).join(', '); }
const yon = kom => kom.filter(c => c !== 'B');
const son = (bas, kom) => { const y = C.calistir(bas, yon(kom)); return y[y.length - 1]; };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
function enKisa(bas, hedef, sut, sat, engel) {
  const K = p => p.join(','), on = new Map([[K(bas), null]]), kuyruk = [bas];
  while (kuyruk.length) {
    const p = kuyruk.shift(); if (ayni(p, hedef)) break;
    ['I', 'S', 'G', 'L'].forEach(c => { const q = [p[0] + C.YON[c].dx, p[1] + C.YON[c].dy]; if (q[0] < 0 || q[1] < 0 || q[0] >= sut || q[1] >= sat || (engel || []).some(e => ayni(e, q)) || on.has(K(q))) return; on.set(K(q), [p, c]); kuyruk.push(q); });
  }
  if (!on.has(K(hedef))) return null; const kom = []; let p = hedef; while (on.get(K(p))) { const [o, c] = on.get(K(p)); kom.unshift(c); p = o; } return kom;
}
function yolDogru(bas, kom, hedef, sut, sat, engel) { const y = C.calistir(bas, yon(kom)); return y.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat && !(engel || []).some(e => ayni(e, p))) && ayni(y[y.length - 1], hedef); }
const hedefKart = (x, y, w, ikon, o) => C.kutu(x, y, w, w * 1.2, { dolgu: '#fff', cizgi: kz, kalin: .5, rx: 2 }) + `<circle cx="${f(x + w / 2)}" cy="${f(y + w * .55)}" r="${f(w * .38)}" fill="#fff" stroke="#f59e0b" stroke-width=".5" stroke-dasharray="1.2 .8"/>` + C.ikon(ikon, x + w / 2, y + w * .55, w * .56, o || {});
const etiket = (x, y, t, renk) => `<circle cx="${f(x)}" cy="${f(y)}" r="2.6" fill="${renk || '#7c3aed'}"/>` + T(x, y + 1, t, 2.8, '#fff');
const ayr = x => `<line x1="${f(x)}" y1="3" x2="${f(x)}" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`;
/* Ev planı */
const ODA = [[['🛏️', 'yatak'], ['🛁', 'banyo'], ['🧸', 'oyun'], ['📚', 'çalışma']], [['🪴', 'balkon'], ['🛋️', 'salon'], ['🍽️', 'yemek'], ['🍳', 'mutfak']], [['🚪', 'giriş'], ['👟', 'ayakkabı'], ['🧺', 'çamaşır'], ['🥫', 'kiler']]];
function plan(x, y, cw, ch, odalar, o) {
  o = o || {}; let g = `<rect x="${f(x - .8)}" y="${f(y - .8)}" width="${f(odalar[0].length * cw + 1.6)}" height="${f(odalar.length * ch + 1.6)}" rx="1.5" fill="#fef3c7" stroke="#92400e" stroke-width="1"/>`;
  odalar.forEach((sat, r) => sat.forEach((od, c) => { const X = x + c * cw, Y = y + r * ch; g += `<rect x="${f(X)}" y="${f(Y)}" width="${f(cw)}" height="${f(ch)}" fill="#fff" stroke="#92400e" stroke-width=".5"/>`; if (!(o.robot && o.robot[0] === c && o.robot[1] === r)) g += em(X + cw / 2, Y + ch * .42, od[0], Math.min(cw, ch) * .46); g += T(X + cw / 2, Y + ch - 1.3, od[1], 2.4, '#64748b'); }));
  if (o.robot) g += C.robot(x + o.robot[0] * cw + cw / 2, y + o.robot[1] * ch + ch * .42, Math.min(cw, ch) * .58, {});
  if (o.yol) g += C.kesik('M' + o.yol.map(p => f(x + p[0] * cw + cw / 2) + ',' + f(y + p[1] * ch + ch * .42)).join(' L'), { kalin: 1.1 });
  return g;
}
const tencere = (x, y, s) => `<g transform="translate(${f(x)},${f(y)}) scale(${f(s / 20)})"><path d="M-9,-2 H9 V5 Q9,9 5,9 H-5 Q-9,9 -9,5Z" fill="#fff" stroke="${kz}" stroke-width="1.1"/><rect x="-10" y="-4.5" width="20" height="2.6" rx="1.2" fill="#fff" stroke="${kz}" stroke-width="1"/><path d="M-12,0 H-9 M9,0 H12" stroke="${kz}" stroke-width="1.4" stroke-linecap="round"/><path d="M-2,-4.5 Q0,-8 2,-4.5" fill="#fff" stroke="${kz}" stroke-width="1"/></g>`;
const sekil = (x, y, t) => t === 'daire' ? `<circle cx="${f(x)}" cy="${f(y)}" r="2.2" fill="${kz}"/>` : `<path d="M${f(x)},${f(y - 2.4)} L${f(x + 2.4)},${f(y + 1.8)} L${f(x - 2.4)},${f(y + 1.8)}Z" fill="${kz}"/>`;

module.exports = {
  kopru: 'Komut girip BAŞLAT\'a basmayı öğrendik → bugün hedefe giden yolu planlıyoruz → sırada engellerden kaçmak var.',
  sayfalar: [
    /* ---------- S2 · Hedef Kartını Seç ---------- */
    { baslik: 'Hedef Kartını Seç', emoji: '🎯', kisa: 'yol hangi hedefe?', alt: 'Robot matında her görevin bir hedef kartı vardır: yol ya da kod, bizi hangi hedefe götürür?',
      olustur() {
        /* 3 yaş */
        const y3 = C.calistir([0, 1], ['I', 'S']);
        dogrula(ayni(y3[2], [1, 0]), 's2 3 yaş');
        let g3 = C.izgara({ x: 8, y: 6, sut: 3, sat: 2, hucre: 15, robot: { x: 0, y: 1 }, ikonlar: [{ x: 1, y: 0, ikon: 'elma' }, { x: 2, y: 1, ikon: 'yildiz' }], yol: y3 });
        g3 += T(98, 7, 'Hedef kartları', 2.8, '#64748b') + hedefKart(74, 10, 22, 'yildiz', { boya: true }) + hedefKart(104, 10, 22, 'elma', { boya: true }) + em(150, 22, '🎯', 12);
        /* 4 yaş */
        const t4 = { ev: [2, 1], sandik: [4, 0], bayrak: [3, 2] }, k4 = ['I', 'S', 'S', 'B'], s4 = son([0, 2], k4);
        const c4 = Object.keys(t4).find(k => ayni(t4[k], s4)); dogrula(c4 === 'ev', 's2 4 yaş ' + c4);
        let g4 = C.izgara({ x: 4, y: 6, sut: 5, sat: 3, hucre: 10.5, robot: { x: 0, y: 2 }, ikonlar: Object.keys(t4).map(k => ({ x: t4[k][0], y: t4[k][1], ikon: k })) });
        g4 += kartlar(k4, 62, 3, 9, 1.5) + ['sandik', 'bayrak', 'ev'].map((k, i) => hedefKart(66 + i * 25, 17, 18, k)).join('') + em(155, 22, '🎯', 11);
        /* 5 yaş */
        const kod5 = [['I', 'I', 'S', 'S', 'I'], ['S', 'S', 'S', 'S', 'I'], ['S', 'I', 'I', 'I']];
        const hed5 = { kupa: [2, 0], top: [4, 2], kalp: [1, 0] };
        const c5 = kod5.map(k => { const p = son([0, 3], k); dogrula(C.calistir([0, 3], k).every(q => q[0] >= 0 && q[1] >= 0 && q[0] < 5 && q[1] < 4), 's2 5 yaş içinde'); return Object.keys(hed5).find(h => ayni(hed5[h], p)); });
        dogrula(c5.every(Boolean), 's2 5 yaş hedef');
        const sag5 = ['kalp', 'kupa', 'top'];
        let g5 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: Object.keys(hed5).map(k => ({ x: hed5[k][0], y: hed5[k][1], ikon: k })) });
        g5 += kod5.map((k, i) => { const y = 3 + i * 13.5; return etiket(55, y + 4, String(i + 1)) + kartlar(k.concat('B'), 60, y, 6.4, .7) + nokta(60 + 6 * 7.1 + 2, y + 4); }).join('');
        g5 += sag5.map((k, i) => nokta(140, 8 + i * 13.5) + C.ikon(k, 153, 8 + i * 13.5, 10)).join('');
        /* 6 yaş */
        const e6 = [[1, 2], [2, 0], [4, 1], [4, 2]], tA = [3, 0], tB = [6, 2];
        const kA = enKisa([0, 3], tA, 7, 4, e6), kB = enKisa([0, 3], tB, 7, 4, e6);
        dogrula(kA && kB && kA.length >= 5 && kA.length <= 8 && kB.length >= 5 && kB.length <= 8, 's2 6 yaş uzunluk ' + (kA && kA.length) + ' ' + (kB && kB.length));
        let g6 = C.izgara({ x: 2, y: 3, sut: 7, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: [{ x: tA[0], y: tA[1], ikon: 'yildiz' }, { x: tB[0], y: tB[1], ikon: 'ev' }], engeller: e6.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        g6 += [[kA, 'yildiz'], [kB, 'ev']].map(([k, ik], i) => { const y = 3 + i * 20; return hedefKart(70, y, 11, ik) + boslar(k.length, 84, y + 1, 7.4, .9) + C.okKart('B', 84 + k.length * 8.3, y + 1, 7.4); }).join('');
        return [
          B(3, 'Robi\'nin yolu hangi hedefe gidiyor? O hedef kartını boya.', 'hedef · yol izleme', g3, 'Kesik yol elmaya gidiyor: elma kartı boyanır. Yolu parmakla birlikte izleyin; "Robi neye vardı?" diye sorun.'),
          B(4, 'Kodu oku, Robi\'yi parmağınla yürüt. Vardığı hedefin kartını yuvarlak içine al.', 'kod okuma · hedef', g4, `Cevap: ev kartı. Kod: ${adlar(yon(k4))}, sonra BAŞLAT.`),
          B(5, 'Her kod hangi hedefe gider? Kodun sonundaki noktayı doğru hedefe çizgiyle bağla.', 'kod okuma · eşleme', g5, `Cevap: 1. kod ${c5[0]}, 2. kod ${c5[1]}, 3. kod ${c5[2]}. İLERİ (yukarı) bir kare yukarı götürür.`),
          B(6, 'İki hedef kartı çektin! Taşlardan kaçarak her hedefe giden kodu kutulara yaz.', 'planlama · engel', g6, `Yıldız: ${adlar(kA)}. Ev: ${kB.map(c => AD[c]).join(', ')}. Taşsız, aynı uzunlukta yollar da doğru.`)
        ];
      } },
    /* ---------- S3 · Bir Yol, İki Hedef ---------- */
    { baslik: 'Bir Yol, İki Hedef', emoji: '✌️', kisa: 'önce biri, sonra öbürü', alt: 'Bazen bir görevde iki hedef olur: önce birine uğra, sonra ötekine git',
      olustur() {
        /* 3 yaş */
        const y3 = C.calistir([0, 1], ['I', 'S']);
        let g3 = C.izgara({ x: 20, y: 6, sut: 2, sat: 2, hucre: 16, robot: { x: 0, y: 1 }, ikonlar: [{ x: 0, y: 0, ikon: 'elma', boya: true }, { x: 1, y: 0, ikon: 'ev', boya: true }], yol: y3 });
        g3 += etiket(98, 14, '1') + C.ikon('elma', 110, 14, 10, { boya: true }) + T(122, 15.5, '→', 4.4, '#94a3b8') + etiket(134, 14, '2') + C.ikon('ev', 146, 14, 10, { boya: true }) + T(122, 33, 'önce elma, sonra ev', 3, '#475569');
        /* 4 yaş */
        const k4 = ['S', 'I', 'S'], y4 = C.calistir([0, 2], k4);
        const t4 = { kalp: [1, 2], top: [2, 1], araba: [3, 0] };
        const ziyaret = Object.keys(t4).map(k => [k, y4.findIndex(p => ayni(p, t4[k]))]).filter(a => a[1] > 0).sort((a, b) => a[1] - b[1]).map(a => a[0]);
        dogrula(ziyaret.join() === 'kalp,top', 's3 4 yaş ' + ziyaret);
        let g4 = C.izgara({ x: 4, y: 6, sut: 5, sat: 3, hucre: 10.5, robot: { x: 0, y: 2 }, ikonlar: Object.keys(t4).map(k => ({ x: t4[k][0], y: t4[k][1], ikon: k })) });
        g4 += kartlar(k4.concat('B'), 64, 4, 9, 1.5) + ['araba', 'top', 'kalp'].map((k, i) => C.ikon(k, 72 + i * 22, 25, 10) + sayiKutu(72 + i * 22, 37, 7)).join('');
        /* 5 yaş */
        const A5 = [0, 1], B5 = [2, 0], k51 = enKisa([0, 3], A5, 5, 4), k52 = enKisa(A5, B5, 5, 4);
        dogrula(k51.length + k52.length === 5, 's3 5 yaş');
        let g5 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: [{ x: A5[0], y: A5[1], ikon: 'elma' }, { x: B5[0], y: B5[1], ikon: 'yildiz' }] });
        g5 += T(56, 8, '1. parça: Robi → elma', 2.8, kz, { hiza: 'start' }) + boslar(k51.length, 56, 10.5, 8.4, 1.5);
        g5 += T(56, 27, '2. parça: elma → yıldız', 2.8, kz, { hiza: 'start' }) + boslar(k52.length, 56, 29.5, 8.4, 1.5) + C.okKart('B', 56 + k52.length * 9.9 + 3, 29.5, 8.4);
        g5 += em(150, 22, '✌️', 12);
        /* 6 yaş: hangi sıra daha kısa */
        const R = [0, 3], E = [1, 2], Y = [3, 1];
        const u1 = enKisa(R, E, 5, 4).length + enKisa(E, Y, 5, 4).length, u2 = enKisa(R, Y, 5, 4).length + enKisa(Y, E, 5, 4).length;
        dogrula(u1 < u2 && u1 >= 5 && u1 <= 8, 's3 6 yaş ' + u1 + ' ' + u2);
        const kod6 = enKisa(R, E, 5, 4).concat(enKisa(E, Y, 5, 4));
        let g6 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: [{ x: E[0], y: E[1], ikon: 'elma' }, { x: Y[0], y: Y[1], ikon: 'yildiz' }] });
        g6 += etiket(57, 6, '1') + T(61, 7.2, 'önce elma, sonra yıldız: kaç kart?', 2.7, kz, { hiza: 'start' }) + sayiKutu(142, 6, 7);
        g6 += etiket(57, 15, '2') + T(61, 16.2, 'önce yıldız, sonra elma: kaç kart?', 2.7, kz, { hiza: 'start' }) + sayiKutu(142, 15, 7);
        g6 += T(56, 26.5, 'Kısa olanın kodunu yaz:', 2.8, '#1e3a8a', { hiza: 'start' }) + boslar(u1, 56, 29, 8, 1.4) + C.okKart('B', 56 + u1 * 9.4 + 2, 29, 8);
        return [
          B(3, 'Robi önce elmaya, sonra eve gidiyor. Yolun üzerinden geç, iki hedefi de boya.', 'sıralı hedef · ince motor', g3, 'Robi önce yukarıdaki elmaya, sonra sağdaki eve varır. "Önce… sonra…" diye birlikte anlatın.'),
          B(4, 'Kodu oku. Robi önce hangi resme uğrar? Altına 1 yaz, sonra uğradığına 2 yaz.', 'sıra · kod okuma', g4, `Cevap: kalp 1, top 2; araba yolda değil, boş kalır. Kod: ${adlar(k4)}, BAŞLAT.`),
          B(5, 'Yolu ikiye böl: önce elmaya, sonra yıldıza giden kartları kutulara çiz.', 'iki parçalı plan', g5, `Cevap: 1. parça ${adlar(k51)} · 2. parça ${k52.map(c => AD[c]).join(', ')}, BAŞLAT. Aynı uzunlukta başka yollar da doğru.`),
          B(6, 'Hangi sırayla gitmek daha kısa? Kartları say, kutulara yaz, kısa olanın kodunu çiz.', 'karşılaştırma · verimlilik', g6, `Cevap: 1. sıra ${u1} kart, 2. sıra ${u2} kart; 1. sıra daha kısa. Örnek kod: ${adlar(kod6)}, BAŞLAT.`)
        ];
      } },
    /* ---------- S4 · Sandık Avı ---------- */
    { baslik: 'Sandık Avı', emoji: '🗝️', kisa: 'önce anahtar', alt: 'Sandık kilitli! Robi önce anahtarı almalı, sonra sandığa gitmeli',
      olustur() {
        /* 3 yaş: şekilli anahtar ↔ kilit */
        let g3 = C.ikon('anahtar', 26, 11, 18, { boya: true }) + sekil(12, 11, 'daire') + C.ikon('anahtar', 26, 33, 18, { boya: true }) + sekil(12, 33, 'ucgen');
        g3 += C.ikon('sandik', 140, 11, 18, { boya: true }) + sekil(155, 11, 'ucgen') + C.ikon('sandik', 140, 33, 18, { boya: true }) + sekil(155, 33, 'daire');
        g3 += kesEgri(38, 11, 128, 33, 1.3) + C.basla(38, 11, 1.6) + kesEgri(38, 33, 128, 11, 1.3) + C.basla(38, 33, 1.6);
        /* 4 yaş */
        const Ak4 = [0, 0], Sd4 = [2, 0], k4 = enKisa(Ak4, Sd4, 5, 3);
        dogrula(k4.length === 2, 's4 4 yaş');
        let g4 = C.izgara({ x: 4, y: 6, sut: 5, sat: 3, hucre: 10.5, robot: { x: 0, y: 2 }, ikonlar: [{ x: 0, y: 0, ikon: 'anahtar' }, { x: 2, y: 0, ikon: 'sandik' }], yol: C.calistir([0, 2], ['I', 'I']) });
        g4 += T(64, 9, 'Anahtardan sandığa:', 2.9, kz, { hiza: 'start' }) + boslar(2, 64, 13, 12, 2.5) + C.okKart('B', 93, 13, 12) + em(140, 22, '🔐', 11);
        /* 5 yaş */
        const R5 = [0, 3], A5 = [1, 2], S5 = [3, 1], e5 = [[2, 2], [0, 1]];
        const k5a = enKisa(R5, A5, 6, 4, e5), k5b = enKisa(A5, S5, 6, 4, e5), k5 = k5a.concat(k5b);
        dogrula(k5.length === 5 && yolDogru(R5, k5, S5, 6, 4, e5), 's4 5 yaş ' + k5.length);
        let g5 = C.izgara({ x: 3, y: 3, sut: 6, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: [{ x: A5[0], y: A5[1], ikon: 'anahtar' }, { x: S5[0], y: S5[1], ikon: 'sandik' }], engeller: e5.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        g5 += boslar(5, 66, 6, 9, 1.6) + C.okKart('B', 66 + 5 * 10.6 + 1, 6, 9) + T(66, 31, 'Önce anahtar, sonra sandık!', 2.9, '#475569', { hiza: 'start' }) + em(158, 31, '🗝️', 7);
        /* 6 yaş */
        const R6 = [0, 3], A6 = [2, 1], S6 = [5, 0], e6 = [[4, 1], [1, 3], [3, 2], [2, 2]];
        const k6a = enKisa(R6, A6, 7, 4, e6), k6b = enKisa(A6, S6, 7, 4, e6), k6 = k6a.concat(k6b);
        dogrula(k6.length === 8 && yolDogru(R6, k6, S6, 7, 4, e6) && C.calistir(R6, k6).some(p => ayni(p, A6)), 's4 6 yaş ' + k6.length);
        let g6 = C.izgara({ x: 2, y: 3, sut: 7, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: [{ x: A6[0], y: A6[1], ikon: 'anahtar' }, { x: S6[0], y: S6[1], ikon: 'sandik' }], engeller: e6.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        g6 += [0, 1, 2, 3, 4, 5, 6, 7].map(i => C.okKart('I', 72 + (i % 4) * 9.6, 3 + Math.floor(i / 4) * 12.5, 8, { bos: true })).join('') + C.okKart('B', 112, 9, 9);
        g6 += T(72, 34, 'Kaç kartta anahtarı aldın?', 2.7, '#475569', { hiza: 'start' }) + sayiKutu(132, 33, 7);
        return [
          B(3, 'Anahtar, aynı işaretli sandığı açar. İşaretleri göster, yolların üzerinden geç.', 'eşleme · ince motor', g3, 'Yuvarlak işaretli anahtar alttaki, üçgen işaretli anahtar üstteki sandığa gider. Sonra anahtarları sarıya boyayabilir.'),
          B(4, 'Robi anahtarı aldı! Şimdi anahtardan sandığa giden kodu kutulara çiz.', 'kodlama · iki adım', g4, `Cevap: ${k4.map(c => AD[c]).join(', ')}, sonra BAŞLAT. Önceki yol İLERİ (yukarı), İLERİ ile anahtara gitti.`),
          B(5, 'Taşlara çarpmadan önce anahtarı al, sonra sandığa git. 5 kartlık kodu çiz.', 'sıralı hedef · plan', g5, `Örnek: ${adlar(k5)}, BAŞLAT. İlk ${k5a.length} kart anahtara götürür. Anahtara uğramayan kod yanlıştır.`),
          B(6, 'Sandık avı: taşlardan kaçarak anahtarı al, sandığa git. 8 kartlık kodu yaz.', 'uzun plan · engel', g6, `Örnek: ${adlar(k6)}, BAŞLAT. Anahtar ${k6a.length}. kartta alınır. Başka 8 kartlık yollar da doğru.`)
        ];
      } },
    /* ---------- S5 · Evde Mutfağa Git ---------- */
    { baslik: 'Evde Mutfağa Git', emoji: '🏠', kisa: 'ev planında yol', alt: 'Evimizin planı da bir robot matıdır: her oda bir kare',
      olustur() {
        /* 3 yaş */
        const oda3 = [[['🛏️', 'yatak'], ['🛋️', 'salon'], ['', 'mutfak']]];
        let g3 = plan(8, 8, 30, 28, oda3, { robot: [1, 0], yol: [[1, 0], [2, 0]] }) + tencere(83, 19, 16) + `<circle cx="83" cy="19" r="9" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
        g3 += C.okKart('S', 112, 12, 13) + T(140, 18, 'Bir kare', 3, '#475569', { hiza: 'start' }) + T(140, 23, 'sağa!', 3, '#475569', { hiza: 'start' });
        /* 4 yaş */
        const oda4 = [[['🛁', 'banyo'], ['🧸', 'oyun'], ['🍳', 'mutfak']], [['🛏️', 'yatak'], ['🛋️', 'salon'], ['🚪', 'giriş']]];
        const k4 = enKisa([0, 1], [2, 0], 3, 2); dogrula(k4.length === 3, 's5 4 yaş');
        let g4 = plan(6, 3, 17, 18.5, oda4, { robot: [0, 1] }) + T(66, 9, 'Mutfağa giden kod:', 2.9, kz, { hiza: 'start' }) + boslar(3, 66, 13, 12, 2.5) + C.okKart('B', 108, 13, 12) + em(150, 24, '🍳', 12);
        /* 5 yaş */
        const k5 = ['S', 'S', 'I', 'S', 'I'], s5 = son([0, 2], k5); dogrula(C.calistir([0, 2], k5).every(p => p[0] >= 0 && p[1] >= 0 && p[0] < 4 && p[1] < 3), 's5 5 yaş içinde');
        let g5 = plan(4, 2.5, 15, 13, ODA, { robot: [0, 2] }) + kartlar(k5.concat('B'), 72, 6, 9.4, 1.5) + T(72, 30, 'Robi hangi odaya vardı?', 2.9, '#475569', { hiza: 'start' }) + T(72, 35, 'O odayı boya.', 2.9, '#475569', { hiza: 'start' });
        const oda5 = ODA[s5[1]][s5[0]][1];
        /* 6 yaş: iki parçalı görev */
        const k6a = enKisa([1, 1], [3, 1], 4, 3), k6b = enKisa([3, 1], [0, 0], 4, 3); const k6 = k6a.concat(k6b);
        dogrula(k6.length === 6, 's5 6 yaş');
        let g6 = plan(4, 2.5, 15, 13, ODA, { robot: [1, 1] }) + T(70, 7, '1. salondan mutfağa (su al):', 2.7, kz, { hiza: 'start' }) + boslar(k6a.length, 70, 9.5, 8.4, 1.4);
        g6 += T(70, 27, '2. mutfaktan yatak odasına:', 2.7, kz, { hiza: 'start' }) + boslar(k6b.length, 70, 29.5, 8.4, 1.4) + C.okKart('B', 70 + k6b.length * 9.8 + 3, 29.5, 8.4) + em(150, 12, '🥛', 9);
        return [
          B(3, 'Robi salonda. Mutfaktaki tencereye giden yolun üzerinden geç, tencereyi boya.', 'yön · ev planı', g3, 'Mutfak salonun sağında: tek SAĞ kartı yeter. Evde de oyuncağı bir odadan ötekine "yürütün".'),
          B(4, 'Robi yatak odasında. Mutfağa giden 3 kartı kutulara çiz, en son BAŞLAT.', 'ev planı · kod', g4, `Örnek: ${adlar(k4)}, BAŞLAT. SAĞ, SAĞ, İLERİ (yukarı) da doğrudur; ikisi de 3 kart.`),
          B(5, 'Robi girişte. Kodu oku, odaları parmağınla geç. Vardığı odayı boya.', 'kod okuma · ev planı', g5, `Cevap: ${oda5} odası. Kod: ${adlar(k5)}, BAŞLAT. Her oda bir kare.`),
          B(6, 'Salondan mutfağa git, su al, yatak odasındaki büyüğüne götür. Kodu iki parça yaz.', 'iki parçalı görev', g6, `Cevap: 1. ${k6a.map(c => AD[c]).join(', ')} · 2. ${adlar(k6b)}, BAŞLAT. Evde gerçekten yürüyerek deneyin.`)
        ];
      } },
    /* ---------- S6 · Hedefi Sen Koy ---------- */
    { baslik: 'Hedefi Sen Koy', emoji: '✏️', kisa: 'hedefi sen çiz', alt: 'Bu kez hedefi sen seçiyorsun: mata çiz, yolu kodla, ailene denet',
      olustur() {
        const isaret = (x, y, w) => `<rect x="${f(x + 1)}" y="${f(y + 1)}" width="${f(w - 2)}" height="${f(w - 2)}" rx="1.4" fill="#fef9c3" stroke="#eab308" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
        /* 3 yaş */
        let g3 = C.izgara({ x: 8, y: 6, sut: 3, sat: 2, hucre: 15, robot: { x: 0, y: 1 } }) + isaret(8, 6, 15) + T(15.5, 15, 'çiz', 2.6, '#a16207');
        g3 += T(110, 8, 'Fikir:', 2.8, '#64748b') + ['elma', 'top', 'cicek', 'kalp'].map((k, i) => C.ikon(k, 80 + i * 20, 20, 11)).join('') + T(110, 36, 'ya da istediğin bir şey', 2.7, '#64748b');
        /* 4 yaş */
        let g4 = C.izgara({ x: 4, y: 3, sut: 4, sat: 3, hucre: 12, robot: { x: 0, y: 2 } });
        g4 += T(60, 8, 'Büyüğün kodu yazsın:', 2.8, kz, { hiza: 'start' }) + boslar(4, 60, 11, 10, 2) + C.okKart('B', 108, 11, 10) + T(60, 35, 'Sen kontrol et:', 2.9, '#475569', { hiza: 'start' }) + em(96, 34, '👍', 7) + yuvarlak(96, 34, 4.8) + em(110, 34, '👎', 7) + yuvarlak(110, 34, 4.8) + em(150, 22, '🕵️', 12);
        /* 5 yaş */
        let g5 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 } }) + T(56, 8, 'Hedefim:', 2.8, kz, { hiza: 'start' }) + C.kutu(72, 3, 14, 14, { kesik: 1, dolgu: '#fff' });
        g5 += T(56, 24, 'Kodum:', 2.8, kz, { hiza: 'start' }) + boslar(5, 56, 26.5, 8.4, 1.5) + C.okKart('B', 56 + 5 * 9.9 + 2, 26.5, 8.4) + T(140, 10, 'Büyüğün denedi:', 2.7, '#64748b') + em(132, 18, '👍', 6) + em(148, 18, '👎', 6);
        /* 6 yaş */
        const e6 = [[2, 1], [4, 3]];
        let g6 = C.izgara({ x: 2, y: 3, sut: 6, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, engeller: e6.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        g6 += [0, 1, 2, 3, 4, 5, 6, 7].map(i => C.okKart('I', 63 + (i % 4) * 9.6, 3 + Math.floor(i / 4) * 12.5, 8, { bos: true })).join('') + C.okKart('B', 103, 9, 9);
        g6 += T(63, 33, 'Benim kartım:', 2.7, '#475569', { hiza: 'start' }) + sayiKutu(92, 32, 7) + T(102, 33, 'Arkadaşımın:', 2.7, '#475569', { hiza: 'start' }) + sayiKutu(130, 32, 7) + T(63, 41, 'Kimin kodu daha kısa?', 2.7, '#1e3a8a', { hiza: 'start' }) + em(156, 22, '🏁', 10);
        return [
          B(3, 'Robi\'nin üstündeki sarı kareye bir hedef çiz. Sonra parmağınla Robi\'yi oraya götür.', 'hedef koyma · yön', g3, 'Hedef Robi\'nin bir kare yukarısında: İLERİ (yukarı) kartıyla varılır. Çocuk istediği resmi çizebilir.'),
          B(4, 'Mata bir hedef çiz. Büyüğün kodu yazsın, sen Robi\'yi yürütüp kontrol et!', 'kontrol · rol değişimi', g4, 'Bir kez bilerek yanlış kart yazın; çocuk bulsun. Cevap çocuğun çizdiği hedefe göre değişir; yürüterek kontrol edin.'),
          B(5, 'Hedefini mata çiz, ona giden kodu yaz. Büyüğün parmağıyla denesin.', 'kodlama · üretme', g5, 'Kutuların hepsini doldurmak gerekmez; hedef uzaktaysa 5 karta sığacak bir yer seçmesini önerin.'),
          B(6, 'Mata bir hedef ve bir taş daha çiz. Kodunu yaz, kartları say. Arkadaşınla karşılaştır!', 'tasarım · karşılaştırma', g6, 'Taşlardan geçen kod yanlıştır. Kart sayısını karşılaştırın: az kart, kısa yol demektir. En çok 8 kart.')
        ];
      } }
  ]
};

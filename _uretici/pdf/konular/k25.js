/* Konu 25 · Görevlerimizi deniyoruz (planla · dene · düzelt) — Barış Öğretmen (Sürüm 16). Döngü yalnız 6 yaşta. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak } = Z;
const f = C.f;
const D = ['I', 'G', 'S', 'L'];
const dogrula = (k, m) => { if (!k) throw new Error('k25: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const son = (b, k) => { const y = C.calistir(b, k); return y[y.length - 1]; };
const icinde = (y, s, t) => y.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < s && p[1] < t);
/* Tek kart değiştirerek hedefe varan düzeltmeler */
function tekDuzeltme(b, k, h, s, t) { const n = []; k.forEach((c, i) => D.forEach(d => { if (d === c) return; const k2 = k.slice(); k2[i] = d; const y = C.calistir(b, k2); if (icinde(y, s, t) && ayni(y[y.length - 1], h)) n.push(i + d); })); return n; }
function ikiDuzeltme(b, k, h, s, t) { const n = []; for (let i = 0; i < k.length; i++) for (let j = i + 1; j < k.length; j++) for (const a of D) for (const c of D) { if (a === k[i] || c === k[j]) continue; const k2 = k.slice(); k2[i] = a; k2[j] = c; const y = C.calistir(b, k2); if (icinde(y, s, t) && ayni(y[y.length - 1], h)) n.push(i + a + j + c); } return n; }
function fazlaKart(b, k, h, s, t) { const n = []; k.forEach((c, i) => { const k2 = k.slice(); k2.splice(i, 1); const y = C.calistir(b, k2); if (icinde(y, s, t) && ayni(y[y.length - 1], h)) n.push(i); }); return n; }
/* Basit yüz (boyanacak) */
function yuz(x, y, r, tur) {
  const agiz = tur === 'gul' ? `<path d="M${f(x - r * .45)},${f(y + r * .2)} Q${f(x)},${f(y + r * .7)} ${f(x + r * .45)},${f(y + r * .2)}" fill="none" stroke="#0f172a" stroke-width=".6" stroke-linecap="round"/>` : `<path d="M${f(x - r * .45)},${f(y + r * .55)} Q${f(x)},${f(y + r * .05)} ${f(x + r * .45)},${f(y + r * .55)}" fill="none" stroke="#0f172a" stroke-width=".6" stroke-linecap="round"/>`;
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/><circle cx="${f(x - r * .35)}" cy="${f(y - r * .25)}" r="${f(r * .1)}" fill="#0f172a"/><circle cx="${f(x + r * .35)}" cy="${f(y - r * .25)}" r="${f(r * .1)}" fill="#0f172a"/>` + agiz;
}
/* Küçük tekrar etiketi (6 yaş kod satırlarında) */
const kezEt = (x, y, n) => `<rect x="${f(x)}" y="${f(y)}" width="12" height="7" rx="1.5" fill="#ea580c"/>` + yz(x + 6, y + 5, n + ' kez', { boy: 2.7, renk: '#fff' });
const tik = (x, y, s) => C.kutu(x, y, s || 6, s || 6, { kesik: .8 });
/* Kasıtlı yanlış renkli İLERİ kartı (3 yaş) */
function yanlisKart(x, y, s) {
  return `<g transform="translate(${f(x)},${f(y)})"><rect width="${f(s)}" height="${f(s * 1.28)}" rx="${f(s * .16)}" fill="#fff" stroke="#0f172a" stroke-width="${f(s * .03)}"/><rect x="${f(s * .06)}" y="${f(s * .06)}" width="${f(s * .88)}" height="${f(s * .88)}" rx="${f(s * .12)}" fill="#dc2626"/><path d="M${f(s / 2)},${f(s * .18)} L${f(s * .77)},${f(s * .48)} L${f(s * .6)},${f(s * .48)} L${f(s * .6)},${f(s * .8)} L${f(s * .4)},${f(s * .8)} L${f(s * .4)},${f(s * .48)} L${f(s * .23)},${f(s * .48)}Z" fill="#fff"/></g>` + C.yazi(x + s / 2, y + s * 1.11, 'İLERİ', { boy: s * .17, font: 'Baloo 2' }) + C.yazi(x + s / 2, y + s * 1.25, '(yukarı)', { boy: s * .13, renk: '#475569' });
}

module.exports = {
  kopru: 'Görevimizi planladık → bugün deniyor, hatayı bulup düzeltiyoruz → sırada tahtada kendi robotumuza dönüşmek var.',
  sayfalar: [
    /* 1 · Planla, Dene, Düzelt */
    { baslik: 'Planla, Dene, Düzelt', emoji: '🔄', kisa: 'üç adımlı çark', alt: 'Robotçular hata yapınca üzülmez: planlar, dener, düzeltir ve yeniden dener.',
      olustur() {
        /* 3 yaş: çark */
        const ad3 = [['🤔', 'planla', 36], ['▶️', 'dene', 86], ['🔧', 'düzelt', 136]];
        let g3 = '';
        ad3.forEach(([e, t, x]) => { g3 += `<circle cx="${x}" cy="19" r="15" fill="#fff" stroke="#0f172a" stroke-width=".7"/>` + em(x, 17, e, 12) + yz(x, 40, t, { boy: 3.6, renk: '#475569' }); });
        g3 += `<path d="M53,19 h14 m-3,-3 l3,3 l-3,3 M103,19 h14 m-3,-3 l3,3 l-3,3" fill="none" stroke="#94a3b8" stroke-width="1" stroke-linecap="round"/>`;
        g3 += `<path d="M150,10 C166,-2 168,40 150,34" fill="none" stroke="#94a3b8" stroke-width=".8" stroke-dasharray="1.6 1.2"/>` + yz(165, 22, '↻', { boy: 5, renk: '#94a3b8' });
        /* 4 yaş: hikâye sırası */
        const kare4 = [
          ['düzeltiyor', x => em(x - 6, 17, '🧒', 9) + em(x + 6, 15, '✏️', 7) + C.okKart('S', x + 1, 20, 6, { yazisiz: true })],
          ['planlıyor', x => em(x - 7, 17, '🤔', 9) + C.okKart('I', x + 1, 11, 6, { yazisiz: true }) + C.okKart('S', x + 8, 11, 6, { yazisiz: true })],
          ['deniyor', x => C.robot(x - 6, 17, 12) + C.ikon('yildiz', x + 9, 12, 7) + yz(x + 9, 24, '✗', { boy: 5, renk: '#dc2626' })]
        ];
        let g4 = '';
        kare4.forEach(([t, fn], i) => { const x = 30 + i * 56; g4 += C.kutu(x - 25, 2, 50, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + fn(x) + yz(x, 31, t, { boy: 2.8, renk: '#475569' }) + Z.sayiKutu(x, 37, 6.5); });
        /* 5 yaş: plan · dene · düzelt kartı */
        const k5 = ['I', 'I', 'L'], h5 = [2, 1];
        const y5 = C.calistir([1, 3], k5); dogrula(icinde(y5, 3, 4) && !ayni(y5[3], h5), 's1-5 yanlış');
        const d5 = tekDuzeltme([1, 3], k5, h5, 3, 4); dogrula(d5.join() === '2S', 's1-5 tek düzeltme: ' + d5);
        let g5 = C.kutu(3, 2, 46, 40, { dolgu: '#f5f3ff', cizgi: '#c4b5fd' }) + yz(26, 8, '1. PLAN', { boy: 3.2, renk: '#6d28d9' }) + k5.map((c, i) => C.okKart(c, 7 + i * 13.5, 13, 11)).join('');
        g5 += yz(52, 23, '›', { boy: 6, renk: '#94a3b8' });
        g5 += C.kutu(56, 2, 60, 40, { dolgu: '#fff', cizgi: '#c4b5fd' }) + yz(70, 8, '2. DENE', { boy: 3.2, renk: '#6d28d9' }) + C.izgara({ x: 84, y: 4.5, sut: 3, sat: 4, hucre: 9, robot: { x: 1, y: 3 }, hedef: { x: 2, y: 1, ikon: 'kupa' } }) + yz(70, 22, 'Robi', { boy: 2.6, renk: '#94a3b8' }) + yz(70, 26, 'nerede', { boy: 2.6, renk: '#94a3b8' }) + yz(70, 30, 'durdu?', { boy: 2.6, renk: '#94a3b8' });
        g5 += yz(119, 23, '›', { boy: 6, renk: '#94a3b8' });
        g5 += C.kutu(123, 2, 46, 40, { dolgu: '#f5f3ff', cizgi: '#c4b5fd' }) + yz(146, 8, '3. DÜZELT', { boy: 3.2, renk: '#6d28d9' }) + C.okKart('I', 126, 13, 11) + C.okKart('I', 139.5, 13, 11) + C.okKart('I', 153, 13, 11, { bos: true });
        /* 6 yaş: taşa çarpma */
        const k6 = ['S', 'S', 'I', 'I', 'S', 'S'], tas6 = [[2, 2], [4, 3], [1, 1]], h6 = [4, 1];
        const y6 = C.calistir([0, 3], k6); const carp = y6.findIndex(p => tas6.some(t => ayni(t, p)));
        dogrula(carp === 3 && ayni(y6[6], h6), 's1-6 çarpma adımı');
        const dz6 = ['S', 'S', 'S', 'I', 'I', 'S'], yd6 = C.calistir([0, 3], dz6);
        dogrula(ayni(yd6[6], h6) && !yd6.some(p => tas6.some(t => ayni(t, p))), 's1-6 düzeltme');
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, hedef: { x: h6[0], y: h6[1], ikon: 'pil' }, engeller: tas6.map(t => ({ x: t[0], y: t[1], ikon: 'tas' })) });
        g6 += yz(66, 6.5, 'Kod:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + k6.map((c, i) => C.okKart(c, 66 + i * 13.5, 8.5, 10.4, { yazisiz: true }) + yz(71.2 + i * 13.5, 23.5, String(i + 1), { boy: 2.6, renk: '#94a3b8' })).join('');
        g6 += yz(66, 31, 'Düzeltilmiş kod:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + [0, 1, 2, 3, 4, 5].map(i => C.okKart('I', 92 + i * 12.6, 27, 8.6, { bos: true, yazisiz: true })).join('');
        return [
          B(3, 'Çarkın her dairesini başka renge boya; adlarını söyle: planla, dene, düzelt!', 'öz düzenleme · boyama', g3, 'Bir şeyi kurarken de söyleyin: “Önce düşündük, denedik, olmadı, düzelttik!” Hata, öğrenmenin parçasıdır.'),
          B(4, 'Resimleri sırala: önce plan, sonra deneme, en son düzeltme. Kutulara 1, 2, 3 yaz.', 'sıralama · süreç', g4, 'Cevap: planlıyor 1, deniyor 2, düzeltiyor 3 (soldan: 3, 1, 2). Bir yapbozda da aynı adımları konuşun.'),
          B(5, 'Planı dene: Robi nerede durur, X koy. Kupaya varmadıysa son kartı değiştirip yeniden çiz.', 'dene · düzelt', g5, 'Robi kupayla aynı sırada, en soldaki karede durur (X). Son kart SOL değil SAĞ olmalı: İLERİ (yukarı), İLERİ, SAĞ → kupa.'),
          B(6, 'Bu kod Robi\'yi taşa çarptırıyor. Kaçıncı adımda çarpar? O sayıyı yuvarla, kodu düzelt.', 'hata ayıklama · plan', g6, 'Cevap: 3. adımda taşa çarpar. Bir düzeltme: SAĞ, SAĞ, SAĞ, İLERİ (yukarı), İLERİ, SAĞ. Taşa basmayan başka yollar da olur.')
        ];
      } },
    /* 2 · Deneme Tablom */
    { baslik: 'Deneme Tablom', emoji: '📊', kisa: 'tahmin et, sonucu yaz', alt: 'Bilim insanları gibi: önce tahmin et, sonra dene ve sonucu tabloya yaz.',
      olustur() {
        let g3 = C.kutu(12, 3, 66, 38, { dolgu: '#fff', cizgi: '#e2e8f0' }) + C.ikon('yildiz', 32, 17, 20) + C.robot(32, 18, 16) + yuz(56, 33, 4.6, 'gul') + yuz(68, 33, 4.6, 'uz');
        g3 += C.kutu(94, 3, 66, 38, { dolgu: '#fff', cizgi: '#e2e8f0' }) + C.ikon('yildiz', 136, 17, 18) + C.robot(112, 18, 16) + yuz(138, 33, 4.6, 'gul') + yuz(150, 33, 4.6, 'uz');
        const k4 = ['I', 'I', 'I']; const y4 = C.calistir([0, 3], k4); dogrula(ayni(y4[3], [0, 0]), 's2-4');
        let g4 = k4.map((c, i) => C.okKart(c, 6 + i * 17, 9, 14)).join('') + C.izgara({ x: 62, y: 2, sut: 1, sat: 4, hucre: 10, robot: { x: 0, y: 3 } });
        g4 += C.kutu(88, 4, 36, 36, { dolgu: '#fff7ed', cizgi: '#fdba74' }) + yz(106, 10, 'Tahminim', { boy: 3, renk: '#9a3412' }) + em(106, 18, '🤔', 6) + C.kutu(95, 22, 22, 15, { kesik: 1 });
        g4 += C.kutu(130, 4, 36, 36, { dolgu: '#f0fdf4', cizgi: '#86efac' }) + yz(148, 10, 'Saydım', { boy: 3, renk: '#166534' }) + em(148, 18, '👆', 6) + C.kutu(137, 22, 22, 15, { kesik: 1 });
        /* 5 yaş: tahmin–sonuç tablosu */
        const hed5 = [{ x: 1, y: 1, ikon: 'roket' }, { x: 2, y: 2, ikon: 'pil' }, { x: 3, y: 1, ikon: 'kupa' }];
        const kod5 = [['I', 'I', 'S'], ['S', 'S', 'I'], ['I', 'I', 'S', 'S', 'S']];
        const cev5 = kod5.map(k => { const s = son([0, 3], k); const h = hed5.find(t => ayni([t.x, t.y], s)); dogrula(h, 's2-5 hedef yok'); return h.ikon; });
        dogrula(cev5.join() === 'roket,pil,kupa', 's2-5');
        let g5 = C.izgara({ x: 3, y: 2.8, sut: 4, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, ikonlar: hed5.map(h => Object.assign({ boy: .72 }, h)) });
        g5 += yz(94, 5, 'Kod', { boy: 2.8, renk: '#475569' }) + yz(140, 5, 'Tahminim', { boy: 2.8, renk: '#475569' }) + yz(160, 5, 'Sonuç', { boy: 2.8, renk: '#475569' });
        kod5.forEach((k, i) => { const y = 7.5 + i * 12; g5 += C.kutu(48, y, 121, 11, { dolgu: i % 2 ? '#fff' : '#f5f3ff', cizgi: '#ddd6fe' }) + k.map((c, j) => C.okKart(c, 51 + j * 10.5, y + 1.3, 8.4, { yazisiz: true })).join('') + C.kutu(133, y + 1.3, 14, 8.4, { kesik: .8 }) + C.kutu(153, y + 1.3, 14, 8.4, { kesik: .8 }); });
        /* 6 yaş: hatalı satırı bul */
        const hed6 = [{ x: 0, y: 0, ikon: 'yildiz' }, { x: 2, y: 2, ikon: 'pil' }, { x: 2, y: 1, ikon: 'kupa' }, { x: 4, y: 1, ikon: 'roket' }];
        const kod6 = [{ k: ['I', 'I', 'I'], g: [['3', 'I']] }, { k: ['S', 'S', 'I'], g: [['2', 'S'], ['', 'I']] }, { k: ['S', 'I', 'I', 'S'], g: [['', 'S'], ['2', 'I'], ['', 'S']] }];
        const yazili = ['yildiz', 'kupa', 'kupa'];
        const gercek = kod6.map(r => { const s = son([0, 3], r.k); const h = hed6.find(t => ayni([t.x, t.y], s)); dogrula(h, 's2-6 hedef'); return h.ikon; });
        dogrula(gercek.join() === 'yildiz,pil,kupa' && yazili.map((y, i) => y === gercek[i]).join() === 'true,false,true', 's2-6');
        kod6.forEach(r => { const ac = []; r.g.forEach(([n, c]) => { for (let i = 0; i < (n ? +n : 1); i++) ac.push(c); }); dogrula(ac.join() === r.k.join(), 's2-6 gösterim'); });
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 5, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, ikonlar: hed6.map(h => Object.assign({ boy: .72 }, h)) });
        g6 += yz(85, 5, 'Kod', { boy: 2.8, renk: '#475569' }) + yz(133, 5, 'Yazılan sonuç', { boy: 2.8, renk: '#475569' }) + yz(160, 5, '✓ / ✗', { boy: 2.8, renk: '#475569' });
        kod6.forEach((r, i) => {
          const y = 7.5 + i * 12; let x = 57; g6 += C.kutu(54, y, 115, 11, { dolgu: i % 2 ? '#fff' : '#eff6ff', cizgi: '#bfdbfe' });
          r.g.forEach(([n, c]) => { if (n) { g6 += kezEt(x, y + 2, n); x += 13; } g6 += C.okKart(c, x, y + 1.3, 8.4, { yazisiz: true }); x += 11; });
          g6 += C.ikon(yazili[i], 133, y + 5.5, 7.5) + C.kutu(155, y + 1.6, 10, 8, { kesik: .8 });
        });
        return [
          B(3, 'Robi yıldıza vardı mı? Vardıysa gülen yüzü, varmadıysa üzgün yüzü boya.', 'sonuç · gözlem', g3, 'Cevap: soldaki resimde vardı (gülen yüz), sağdakinde varmadı (üzgün yüz). “Ne yapsın da varsın?” diye sorun.'),
          B(4, 'Robi kaç kare gider? Önce tahmin et, sonra say; iki kutuya da o kadar nokta koy.', 'tahmin · sayma', g4, 'Cevap: 3 kare. Tahmin farklıysa sorun değil: “Tahmin ettim, saydım, şimdi biliyorum” desin.'),
          B(5, 'Her kodu önce tahmin et, sonra parmağınla dene; vardığı yeri iki kutuya çiz.', 'tahmin · test etme', g5, 'Sonuçlar: 1. kod roket, 2. kod pil, 3. kod kupa. Tahmin tutmadıysa nedenini birlikte bulun.'),
          B(6, 'Tabloya bir sonuç yanlış yazılmış. Kodları dene, yanlış satıra X koy.', 'veri kontrolü · döngü', g6, 'Cevap: 2. satır yanlış. “2 kez SAĞ, İLERİ (yukarı)” Robi\'yi kupaya değil pile götürür. Diğer ikisi doğru.')
        ];
      } },
    /* 3 · Kaç Denemede? */
    { baslik: 'Kaç Denemede?', emoji: '🔢', kisa: 'denemeleri say', alt: 'Bir görev birkaç denemede olabilir. Denemeleri saymak, gelişimimizi gösterir.',
      olustur() {
        const nok = (x, y, n, r) => Array.from({ length: n }, (_, i) => `<circle cx="${f(x + i * (r * 2.8))}" cy="${f(y)}" r="${f(r)}" fill="#0f172a"/>`).join('');
        let g3 = yuvarlak(46, 18, 15) + em(46, 18, '🐰', 18) + nok(37, 38, 3, 2.2) + yuvarlak(126, 18, 15) + em(126, 18, '🐻', 18) + nok(126, 38, 1, 2.2);
        const dn4 = [['🐰', 2], ['🐻', 4], ['🐱', 1]];
        let g4 = '';
        dn4.forEach(([e, n], i) => { const x = 30 + i * 56; g4 += C.kutu(x - 24, 2, 48, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x, 14, e, 14) + Array.from({ length: n }, (_, j) => C.ikon('yildiz', x - (n - 1) * 4.2 + j * 8.4, 32, 7)).join(''); });
        dogrula(dn4.reduce((a, b) => b[1] > a[1] ? b : a)[0] === '🐻' && dn4.reduce((a, b) => b[1] < a[1] ? b : a)[0] === '🐱', 's3-4');
        /* 5 yaş: üç deneme yolu */
        const den = [['I', 'I'], ['S', 'S', 'I'], ['I', 'I', 'S', 'S']], h5 = [2, 1];
        const sonlar = den.map(k => son([0, 3], k)); dogrula(sonlar.map(s => ayni(s, h5)).join() === 'false,false,true', 's3-5');
        const X = 3, Y = 2.8, hu = 9.6, renk = ['#f97316', '#7c3aed', '#0d9488'], kay = [[-2.2, 0], [0, 2.2], [2.2, -2.2]];
        let g5 = C.izgara({ x: X, y: Y, sut: 4, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, hedef: { x: h5[0], y: h5[1], ikon: 'kupa' } });
        den.forEach((k, i) => {
          const y = C.calistir([0, 3], k); const d = y.map((p, j) => (j ? 'L' : 'M') + f(X + p[0] * hu + hu / 2 + kay[i][0]) + ',' + f(Y + p[1] * hu + hu / 2 + kay[i][1])).join(' ');
          g5 += `<path d="${d}" fill="none" stroke="${renk[i]}" stroke-width=".9" stroke-dasharray="${i === 0 ? '2 1' : i === 1 ? '.8 .8' : 'none'}" stroke-linecap="round"/>`;
          const s = y[y.length - 1]; g5 += `<circle cx="${f(X + s[0] * hu + hu / 2 + kay[i][0] + 3)}" cy="${f(Y + s[1] * hu + 2.4)}" r="2" fill="${renk[i]}"/>` + yz(X + s[0] * hu + hu / 2 + kay[i][0] + 3, Y + s[1] * hu + 3.4, String(i + 1), { boy: 2.6, renk: '#fff' });
        });
        g5 += yz(52, 8, 'Denemeler:', { boy: 2.8, hiza: 'start', renk: '#475569' });
        den.forEach((k, i) => { const y = 11 + i * 10; g5 += `<circle cx="55" cy="${y + 3.5}" r="2.4" fill="${renk[i]}"/>` + yz(55, y + 4.5, String(i + 1), { boy: 2.8, renk: '#fff' }) + k.map((c, j) => C.okKart(c, 60 + j * 9, y, 7, { yazisiz: true })).join(''); });
        g5 += C.kutu(110, 6, 58, 32, { dolgu: '#fff', cizgi: '#e2e8f0' }) + yz(139, 13, 'Kaçıncı denemede', { boy: 2.8, renk: '#475569' }) + yz(139, 17.5, 'kupaya vardı?', { boy: 2.8, renk: '#475569' }) + C.kutu(124, 21, 30, 13, { kesik: 1 });
        /* 6 yaş: haftalık deneme çizelgesi */
        let g6 = '';
        [['Görev', 4], ['Denemelerim (örnek: |||| = 4 deneme)', 40], ['Başardım', 128], ['En çok ne değişti?', 147]].forEach(([t, x]) => { g6 += yz(x, 5, t, { boy: 2.6, hiza: 'start', renk: '#475569' }); });
        ['roket', 'pil', 'kupa'].forEach((a, i) => { const y = 7.5 + i * 12; g6 += C.kutu(3, y, 166, 11, { dolgu: i % 2 ? '#fff' : '#eff6ff', cizgi: '#bfdbfe' }) + C.ikon(a, 12, y + 5.5, 8) + yz(18, y + 6.5, ['roket görevi', 'pil görevi', 'kupa görevi'][i], { boy: 2.5, hiza: 'start' }) + Z.cizgiSatir(42, y + 8.5, 80) + C.kutu(131, y + 1.5, 8, 8, { kesik: .8 }) + C.kutu(146, y + 1.2, 21, 8.6, { kesik: .8 }); });
        return [
          B(3, 'Kim daha çok denedi? Noktaları say, daha çok deneyenin yuvarlağının üzerinden geç.', 'çok–az · karşılaştırma', g3, 'Cevap: tavşan (3 nokta). Ayı 1 kez denedi. “Denemek güzeldir, tekrar denemek cesarettir” diye konuşun.'),
          B(4, 'Her yıldız bir deneme. En çok deneyeni yuvarlak içine al, en az deneyenin altını çiz.', 'çok–az · sayma', g4, 'Cevap: en çok ayı (4 yıldız), en az kedi (1 yıldız). Önce yıldızları birlikte sayın.'),
          B(5, 'Robi üç kez denedi. Hangi deneme kupaya vardı? Kutuya o kadar nokta koy.', 'deneme · yol izleme', g5, 'Cevap: 3. deneme (İLERİ (yukarı), İLERİ, SAĞ, SAĞ), 3 nokta. 1. deneme yukarıda, 2. deneme kupanın altında kaldı.'),
          B(6, 'Bu hafta denediğin görevleri kaydet: her denemede bir çentik at, başarınca ✓ koy.', 'veri kaydı · öz izleme', g6, 'Okulda ya da evde denedikçe çentik atsın. Sonunda sorun: “En çok hangisini denedin? Neyi değiştirince oldu?”')
        ];
      } },
    /* 4 · Düzeltme Kalemi */
    { baslik: 'Düzeltme Kalemi', emoji: '✏️', kisa: 'yanlışı bul, düzelt', alt: 'Düzeltme kalemiyle yanlış kartın üstünü çiz, doğrusunu yaz: kod tekrar çalışsın!',
      olustur() {
        let g3 = C.okKart('I', 22, 4, 22) + yanlisKart(56, 4, 22) + C.okKart('I', 90, 4, 22) + C.okKart('I', 134, 4, 22, { boya: true }) + yz(118, 20, '→', { boy: 7, renk: '#94a3b8' }) + em(158, 6, '🖍️', 7);
        /* 4 yaş */
        const k4 = ['I', 'S', 'L'], h4 = [2, 1];
        const y4 = C.calistir([0, 2], k4); dogrula(icinde(y4, 3, 3) && !ayni(y4[3], h4), 's4-4');
        const d4 = tekDuzeltme([0, 2], k4, h4, 3, 3); dogrula(d4.join() === '2S', 's4-4 tek: ' + d4);
        let g4 = k4.map((c, i) => C.okKart(c, 8 + i * 19, 2, 15) + C.okKart('I', 10 + i * 19, 24.5, 11, { bos: true, yazisiz: true })).join('');
        g4 += yz(68, 31, '← düzeltme', { boy: 2.6, hiza: 'start', renk: '#94a3b8' });
        g4 += C.izgara({ x: 110, y: 2.5, sut: 3, sat: 3, hucre: 13, yol: y4, robot: { x: 0, y: 2 }, hedef: { x: 2, y: 1, ikon: 'kupa' } });
        /* 5 yaş: fazla kart */
        const k5 = ['S', 'S', 'L', 'S', 'I'], h5 = [3, 2];
        const y5 = C.calistir([0, 3], k5); dogrula(icinde(y5, 5, 4) && !ayni(y5[5], h5), 's4-5 yanlış');
        const fz = fazlaKart([0, 3], k5, h5, 5, 4); dogrula(fz.join() === '2' && tekDuzeltme([0, 3], k5, h5, 5, 4).length === 0, 's4-5 fazla: ' + fz);
        let g5 = C.izgara({ x: 3, y: 2.8, sut: 5, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, hedef: { x: h5[0], y: h5[1], ikon: 'pil' } });
        g5 += yz(58, 8, 'Bu kodda bir kart fazla:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + k5.map((c, i) => C.okKart(c, 58 + i * 21, 12, 15) + yz(65.5 + i * 21, 36, String(i + 1), { boy: 2.8, renk: '#94a3b8' })).join('');
        /* 6 yaş: iki hata */
        const k6 = ['I', 'I', 'I', 'G', 'S', 'L', 'S'], h6 = [4, 0];
        const y6 = C.calistir([0, 3], k6); dogrula(icinde(y6, 6, 4) && !ayni(y6[7], h6), 's4-6 yanlış');
        dogrula(tekDuzeltme([0, 3], k6, h6, 6, 4).length === 0, 's4-6 tek düzeltme olmamalı');
        const d6 = ikiDuzeltme([0, 3], k6, h6, 6, 4); dogrula(d6.join() === '3S5S', 's4-6 iki: ' + d6);
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, hedef: { x: h6[0], y: h6[1], ikon: 'roket' } });
        g6 += yz(66, 6.5, 'İki kart yanlış:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + k6.map((c, i) => C.okKart(c, 66 + i * 14.6, 9, 11.5, { yazisiz: true }) + yz(71.75 + i * 14.6, 24.5, String(i + 1), { boy: 2.6, renk: '#94a3b8' })).join('');
        g6 += yz(66, 33.5, 'Kısa yazılışı:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + [0, 1].map(i => `<rect x="${92 + i * 36}" y="28" width="14" height="9" rx="1.6" fill="#ea580c"/><rect x="${93.4 + i * 36}" y="29.6" width="5.4" height="5.6" rx="1" fill="#fff"/>` + yz(103.5 + i * 36, 34.2, 'kez', { boy: 2.4, renk: '#fff' }) + C.okKart('I', 108 + i * 36, 27.5, 10, { bos: true, yazisiz: true })).join('');
        return [
          B(3, 'Bir İLERİ (yukarı) kartı yanlış renkte! Onu X ile işaretle, boş kartı doğru renge boya.', 'renk–komut · dikkat', g3, 'Cevap: ortadaki kart kırmızı ama İLERİ (yukarı) yeşildir. Boş kartı yeşile boyasın. Renk hatasını o bulsun.'),
          B(4, 'Robi kupaya varamadı. Yanlış kartın üstünü çiz, altındaki boş karta doğrusunu çiz.', 'hata bulma · düzeltme', g4, 'Cevap: 3. kart yanlış; SOL değil SAĞ olmalı. Doğru kod: İLERİ (yukarı), SAĞ, SAĞ → kupa.'),
          B(5, 'Bu kodda bir kart fazla! Fazla kartın üstünü çiz, kodu dene: Robi pile varıyor mu?', 'fazla adım · hata ayıklama', g5, 'Cevap: 3. kart (SOL) fazla. Kalan kod SAĞ, SAĞ, SAĞ, İLERİ (yukarı) Robi\'yi pile götürür.'),
          B(6, 'Bu kodda iki kart yanlış. İkisini bul ve düzelt; sonra kodu tekrar bloklarıyla kısa yaz.', 'çoklu hata · döngü', g6, 'Cevap: 4. kart (GERİ, aşağı) ve 6. kart (SOL) SAĞ olmalı. Kısa yazılış: 3 kez İLERİ (yukarı), 4 kez SAĞ.')
        ];
      } },
    /* 5 · Arkadaşıma Yıldız */
    { baslik: 'Arkadaşıma Yıldız', emoji: '⭐', kisa: 'güzel geri bildirim', alt: 'Arkadaşının görevine nazikçe bak: beğendiğini söyle, bir de dilek ekle.',
      olustur() {
        let g3 = C.kutu(8, 3, 70, 38, { dolgu: '#fffbeb', cizgi: '#fcd34d' }) + yz(43, 9, 'arkadaşımın görevi', { boy: 2.8, renk: '#92400e' }) + C.robot(22, 27, 16) + C.kesik('M32,30 Q46,16 58,28', { kalin: 1 }) + C.ikon('ev', 64, 27, 14);
        g3 += [0, 1, 2].map(i => C.ikon('yildiz', 102 + i * 24, 22, 22, { boya: true })).join('');
        /* 4 yaş */
        const k4 = ['I', 'S', 'S']; const y4 = C.calistir([0, 2], k4);
        let g4 = C.izgara({ x: 3, y: 4, sut: 3, sat: 3, hucre: 12, yol: y4, robot: { x: 0, y: 2 }, hedef: { x: y4[3][0], y: y4[3][1], ikon: 'cicek' } });
        [['🎨', 'renkli'], ['🎯', 'hedefe vardı'], ['📏', 'kısa yol']].forEach(([e, t], i) => { const x = 54 + i * 26; g4 += yuvarlak(x, 16, 10) + em(x, 15, e, 9) + yz(x, 33, t, { boy: 2.6, renk: '#475569' }) + C.ikon('yildiz', x, 39.5, 4.6, { boya: true }); });
        g4 += C.kutu(132, 3, 37, 38, { kesik: 1, dolgu: '#fff' }) + yz(150.5, 9, 'bir dilek', { boy: 2.8, renk: '#94a3b8' }) + em(150.5, 25, '💭', 9);
        /* 5 yaş */
        const k5 = ['I', 'S', 'S', 'I', 'S'], h5 = son([0, 3], k5);
        dogrula(ayni(h5, [3, 1]), 's5-5');
        let g5 = C.izgara({ x: 3, y: 2.8, sut: 5, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, hedef: { x: 3, y: 1, ikon: 'kupa' } });
        g5 += yz(58, 8, 'Arkadaşımın kodu:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + k5.map((c, i) => C.okKart(c, 58 + i * 15, 11, 12)).join('');
        g5 += C.ikon('yildiz', 148, 18, 20, { boya: true }) + yz(148, 33, 'varırsa boya', { boy: 2.6, renk: '#94a3b8' }) + yz(148, 37.5, 'varmazsa düzelt', { boy: 2.6, renk: '#94a3b8' });
        /* 6 yaş: aile değiş tokuşu */
        let g6 = '';
        [['Görevi hazırlayan', 4], ['Çözen', 44], ['Kaç denemede?', 76], ['Yıldızlar', 110], ['Bir dilek', 140]].forEach(([t, x]) => { g6 += yz(x, 5, t, { boy: 2.6, hiza: 'start', renk: '#475569' }); });
        const kisi = (x, y, k) => k === 'aile' ? em(x - 3, y, '👩', 7) + em(x + 3.5, y, '👨', 7) : em(x, y, '🧒', 9);
        [['ben', 'aile'], ['aile', 'ben']].forEach(([a, b], i) => { const y = 8 + i * 17; g6 += C.kutu(3, y, 166, 15, { dolgu: i ? '#fff' : '#eff6ff', cizgi: '#bfdbfe' }) + kisi(18, y + 7.5, a) + yz(28, y + 9, i ? 'ailem' : 'ben', { boy: 2.6, hiza: 'start' }) + kisi(50, y + 7.5, b) + yz(60, y + 9, i ? 'ben' : 'ailem', { boy: 2.6, hiza: 'start' }) + C.kutu(80, y + 2.5, 20, 10, { kesik: .8 }) + [0, 1, 2].map(j => C.ikon('yildiz', 114 + j * 8, y + 7.5, 7, { boya: true })).join('') + C.kutu(140, y + 2.5, 27, 10, { kesik: .8 }); });
        return [
          B(3, 'Arkadaşının görevine bak: yıldızları boya, ona “Çok güzel olmuş!” de.', 'geri bildirim · boyama', g3, 'Güzel söz söylemeyi oyunla öğretin: siz bir resim çizin, o size yıldız versin; sonra yer değiştirin.'),
          B(4, 'İki yıldız, bir dilek: beğendiğin iki şeyi yuvarlak içine al, bir dileğini kutuya çiz.', 'nazik geri bildirim', g4, '“İki yıldız, bir dilek”: önce iki güzel şey, sonra bir öneri. Örnek dilek: “Bir de taş koysaydın!”'),
          B(5, 'Arkadaşının kodunu dene: kupaya varırsa yıldızı boya, varmazsa düzeltmeyi çiz.', 'akran kodu · test', g5, 'Cevap: kod kupaya varır; yıldız boyanır. Başkasının kodunu denemek de bir robotçu becerisidir.'),
          B(6, 'Ailenle görev değiş tokuşu yap: birbirinize görev hazırlayın, tabloyu doldurun.', 'aile görevi · değerlendirme', g6, 'Görev kâğıda çizilebilir ya da halıda yürünebilir. Deneme sayısını o yazsın; yıldızları birbirinize siz verin.')
        ];
      } }
  ]
};

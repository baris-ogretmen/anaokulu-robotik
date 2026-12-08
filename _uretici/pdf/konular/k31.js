/* Konu 31 · Eğer… ise: robot karar verir — kurala göre karar (harita okları + BAŞLAT). */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kes, kesEgri, nokta, yuvarlak, sayiKutu, eslestir } = Z;
const f = C.f;
const T = (x, y, t, boy, renk, o) => yz(x, y, t, Object.assign({ boy: boy || 3, renk: renk || '#0f172a' }, o || {}));
const dogrula = (k, m) => { if (!k) throw new Error('k31: ' + m); };
const kz = '#0f172a';
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kartlar = (kom, x, y, s, ara, o) => kom.map((c, i) => C.okKart(c, x + i * (s + ara), y, s, o)).join('');
const boslar = (n, x, y, s, ara) => Array.from({ length: n }, (_, i) => C.okKart('I', x + i * (s + ara), y, s, { bos: true })).join('');
function adlar(kom) { let i1 = false, g1 = false; return kom.map(c => { if (c === 'I' && !i1) { i1 = true; return 'İLERİ (yukarı)'; } if (c === 'G' && !g1) { g1 = true; return 'GERİ (aşağı)'; } return AD[c]; }).join(', '); }
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
function enKisa(bas, hedef, sut, sat, engel) {
  const K = p => p.join(','), on = new Map([[K(bas), null]]), kuyruk = [bas];
  while (kuyruk.length) {
    const p = kuyruk.shift(); if (ayni(p, hedef)) break;
    ['I', 'S', 'G', 'L'].forEach(c => { const q = [p[0] + C.YON[c].dx, p[1] + C.YON[c].dy]; if (q[0] < 0 || q[1] < 0 || q[0] >= sut || q[1] >= sat || (engel || []).some(e => ayni(e, q)) || on.has(K(q))) return; on.set(K(q), [p, c]); kuyruk.push(q); });
  }
  if (!on.has(K(hedef))) return null; const kom = []; let p = hedef; while (on.get(K(p))) { const [o, c] = on.get(K(p)); kom.unshift(c); p = o; } return kom;
}
/* Trafik ışığı: durum 'k' (kırmızı, üstte) | 'y' | 'g' (yeşil, altta) | null; boya: lambalar beyaz kontur */
function isik(cx, y, h, durum, o) {
  o = o || {}; const w = h * .42, r = h * .12;
  let g = `<rect x="${f(cx - w / 2)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(w * .3)}" fill="#334155" stroke="${kz}" stroke-width=".5"/>`;
  [['k', '#ef4444'], ['y', '#facc15'], ['g', '#22c55e']].forEach(([d, c], i) => {
    const ly = y + h * (.2 + i * .3), yan = durum === d;
    g += `<circle cx="${f(cx)}" cy="${f(ly)}" r="${f(r)}" fill="${o.boya ? '#fff' : yan ? c : '#64748b'}" stroke="${kz}" stroke-width=".4"/>`;
    if (yan && !o.boya) g += [0, 60, 120, 180, 240, 300].map(a => { const ra = a * Math.PI / 180; return `<line x1="${f(cx + Math.cos(ra) * r * 1.25)}" y1="${f(ly + Math.sin(ra) * r * 1.25)}" x2="${f(cx + Math.cos(ra) * r * 1.6)}" y2="${f(ly + Math.sin(ra) * r * 1.6)}" stroke="${c}" stroke-width=".45"/>`; }).join('');
  });
  return g;
}
/* Kapı: acik → ✓ yeşil, değil → ✗ kırmızı (boya: beyaz) */
function kapi(x, y, w, h, acik, o) {
  o = o || {}; const renk = o.boya ? '#fff' : acik ? '#22c55e' : '#ef4444';
  let g = `<path d="M${f(x)},${f(y + h)} V${f(y + w / 2)} A${f(w / 2)},${f(w / 2)} 0 0,1 ${f(x + w)},${f(y + w / 2)} V${f(y + h)}Z" fill="${renk}" stroke="${kz}" stroke-width=".6"/><circle cx="${f(x + w * .8)}" cy="${f(y + h * .62)}" r="${f(w * .06)}" fill="${kz}"/>`;
  const cx = x + w / 2, cy = y + h * .45, r = w * .28;
  g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" stroke="${kz}" stroke-width=".5"/>`;
  g += acik ? `<path d="M${f(cx - r * .5)},${f(cy)} L${f(cx - r * .1)},${f(cy + r * .45)} L${f(cx + r * .55)},${f(cy - r * .45)}" fill="none" stroke="${kz}" stroke-width="${f(r * .25)}" stroke-linecap="round" stroke-linejoin="round"/>` :
    `<path d="M${f(cx - r * .45)},${f(cy - r * .45)} L${f(cx + r * .45)},${f(cy + r * .45)} M${f(cx + r * .45)},${f(cy - r * .45)} L${f(cx - r * .45)},${f(cy + r * .45)}" stroke="${kz}" stroke-width="${f(r * .25)}" stroke-linecap="round"/>`;
  return g;
}
const elmas = (cx, cy, w, h, t1, t2) => `<path d="M${f(cx)},${f(cy - h / 2)} L${f(cx + w / 2)},${f(cy)} L${f(cx)},${f(cy + h / 2)} L${f(cx - w / 2)},${f(cy)}Z" fill="#ede9fe" stroke="#7c3aed" stroke-width=".6"/>` + T(cx, cy + (t2 ? -.4 : 1), t1, 2.6) + (t2 ? T(cx, cy + 3, t2, 2.6) : '');
const ok = (x1, y1, x2, y2) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="#64748b" stroke-width=".6"/><g transform="translate(${f(x2)},${f(y2)}) rotate(${f(a + 90)})"><path d="M0,0 L1.4,2.4 L-1.4,2.4Z" fill="#64748b"/></g>`; };
const etk = (x, y, t, renk) => T(x, y, t, 2.6, renk, {});
const cizgi = (x, y, w) => `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + w)}" y2="${f(y)}" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
const ayr = x => `<line x1="${f(x)}" y1="3" x2="${f(x)}" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`;
/* Trafik yolu: n kare, ışıklar {indeks: durum}; Robi sağa gider, kırmızı ışıklı karenin önünde durur */
function yolDur(n, isiklar) { for (let i = 1; i < n; i++) if (isiklar[i] === 'k') return i - 1; return n - 1; }
function yolCiz(x, y, n, hu, isiklar, ih) {
  let g = C.izgara({ x, y, sut: n, sat: 1, hucre: hu, robot: { x: 0, y: 0 } });
  Object.keys(isiklar).forEach(i => { const cx = x + i * hu + hu / 2; g += `<line x1="${f(cx)}" y1="${f(y - 1)}" x2="${f(cx)}" y2="${f(y - ih * .25)}" stroke="#334155" stroke-width=".6"/>` + isik(cx, y - ih * 1.2, ih, isiklar[i]); });
  return g;
}
/* Saksı: kuru (çatlak) ya da ıslak (damla) */
function saksi(x, y, kuru) {
  let g = `<path d="M${f(x - 6)},${f(y - 3)} L${f(x + 6)},${f(y - 3)} L${f(x + 4.5)},${f(y + 6)} L${f(x - 4.5)},${f(y + 6)}Z" fill="#fdba74" stroke="${kz}" stroke-width=".5"/><rect x="${f(x - 6.8)}" y="${f(y - 4.6)}" width="13.6" height="2.2" rx=".6" fill="#fdba74" stroke="${kz}" stroke-width=".5"/><ellipse cx="${f(x)}" cy="${f(y - 4.6)}" rx="5.6" ry="1.1" fill="${kuru ? '#d6b98c' : '#78350f'}" stroke="${kz}" stroke-width=".35"/>`;
  g += `<path d="M${f(x)},${f(y - 5)} V${f(y - 10)} M${f(x)},${f(y - 8)} q2,-2 3.5,-1 M${f(x)},${f(y - 9)} q-2,-2 -3.5,-1" fill="none" stroke="#16a34a" stroke-width=".7" stroke-linecap="round"/>`;
  g += kuru ? `<path d="M${f(x - 3)},${f(y - 4.8)} l1.2,.6 l1,-.7 M${f(x + 1)},${f(y - 4.4)} l1.2,-.5" stroke="#78350f" stroke-width=".35" fill="none"/>` :
    [-3.2, 0, 3.2].map(d => `<path d="M${f(x + d)},${f(y - 14)} q-1,1.6 0,2.2 q1,-.6 0,-2.2Z" fill="#38bdf8" stroke="${kz}" stroke-width=".25"/>`).join('');
  return g;
}
function pil(x, y, seviye) { let g = `<rect x="${f(x - 4)}" y="${f(y - 7)}" width="8" height="14" rx="1.2" fill="#fff" stroke="${kz}" stroke-width=".6"/><rect x="${f(x - 1.6)}" y="${f(y - 8.4)}" width="3.2" height="1.4" fill="${kz}"/>`; for (let i = 0; i < 3; i++) g += `<rect x="${f(x - 2.8)}" y="${f(y + 3.4 - i * 4.2)}" width="5.6" height="3.2" rx=".5" fill="${i < seviye ? (seviye === 1 ? '#ef4444' : '#22c55e') : '#fff'}" stroke="#94a3b8" stroke-width=".3"/>`; return g; }
const kartCer = (x, y, w, h) => C.kutu(x, y, w, h, { kesik: 1, dolgu: '#fff', rx: 2 });

module.exports = {
  kopru: 'Yolu planlamayı öğrendik → bugün kurala göre karar veriyoruz: "eğer… ise…" → ileride sensörlü robotlar da böyle karar verecek.',
  sayfalar: [
    /* ---------- S2 · Trafik Işığı Kuralı ---------- */
    { baslik: 'Trafik Işığı Kuralı', emoji: '🚦', kisa: 'ışığa göre davran', alt: 'EĞER ışık kırmızı İSE dururuz, EĞER yeşil İSE geçeriz: ilk eğer–ise kuralımız',
      olustur() {
        /* 3 yaş */
        let g3 = isik(30, 3, 38, null, { boya: true }) + em(52, 16, '🧍', 12) + T(52, 32, 'DUR', 4.4, '#dc2626');
        g3 += isik(112, 3, 38, null, { boya: true }) + em(134, 16, '🚶', 12) + T(134, 32, 'GEÇ', 4.4, '#16a34a') + ayr(86) + T(160, 12, 'üst', 2.6, '#64748b') + T(160, 16, 'kırmızı', 2.6, '#dc2626') + T(160, 34, 'alt', 2.6, '#64748b') + T(160, 38, 'yeşil', 2.6, '#16a34a');
        /* 4 yaş */
        const d4 = ['k', 'g', 'g', 'k'];
        let g4 = d4.map((d, i) => { const cx = 4 + i * 41 + 20; return isik(cx - 9, 2, 26, d) + em(cx + 7, 8, '✋', 7) + yuvarlak(cx + 7, 8, 5) + em(cx + 7, 22, '🚶', 7) + yuvarlak(cx + 7, 22, 5) + T(cx - 9, 36, (i + 1) + '.', 3, '#64748b'); }).join('') + ayr(45) + ayr(86) + ayr(127);
        /* 5 yaş */
        const i5 = { 3: 'g', 6: 'k' }, d5 = yolDur(8, i5);
        dogrula(d5 === 5, 's2 5 yaş ' + d5);
        let g5 = yolCiz(3, 28, 8, 12, i5, 14) + C.kutu(104, 3, 65, 22, { dolgu: '#fef9c3', cizgi: '#fde047' }) + T(136.5, 10, 'EĞER kırmızı İSE dur', 2.9, '#dc2626') + T(136.5, 16, 'EĞER yeşil İSE geç', 2.9, '#16a34a') + T(136.5, 21.5, 'Robi hep SAĞA gider', 2.6, '#475569');
        /* 6 yaş */
        const i6a = { 2: 'g', 5: 'k' }, i6b = { 2: 'k', 5: 'g' }, d6a = yolDur(8, i6a), d6b = yolDur(8, i6b);
        dogrula(d6a === 4 && d6b === 1, 's2 6 yaş');
        let g6 = T(3, 7, 'Sabah', 2.8, '#475569', { hiza: 'start' }) + yolCiz(18, 10.5, 8, 9, i6a, 10) + T(3, 29, 'Akşam', 2.8, '#475569', { hiza: 'start' }) + yolCiz(18, 32, 8, 9, i6b, 10);
        g6 += C.kutu(98, 4, 71, 36, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + T(133.5, 11, 'Robi hangi sefer', 2.9, '#475569') + T(133.5, 16, 'daha uzağa gitti?', 2.9, '#475569') + T(118, 30, 'Sabah', 3.2) + yuvarlak(118, 29, 7) + T(149, 30, 'Akşam', 3.2) + yuvarlak(149, 29, 7);
        return [
          B(3, 'DUR yazan ışığın üst lambasını kırmızıya, GEÇ yazan ışığın alt lambasını yeşile boya.', 'eğer–ise · renk', g3, 'Trafik ışığında kırmızı hep üstte, yeşil hep altta. "Eğer kırmızı yanarsa ne yaparız?" "Dururuz!"'),
          B(4, 'Hangi lamba yanıyor? Kırmızı ise ✋ dur, yeşil ise 🚶 geç resmini yuvarlak içine al.', 'kural uygulama', g4, 'Cevap: 1. dur, 2. geç, 3. geç, 4. dur. Renk görünmezse yerine bakın: üstteki lamba kırmızı, alttaki yeşil.'),
          B(5, 'Robi sağa gidiyor ve ışık kuralına uyuyor. Robi nerede durur? O kareye X koy.', 'eğer–ise · kod izleme', g5, 'Robi yeşil ışıktan geçer, kırmızı ışıklı karenin hemen önünde durur: soldan 6. kare. Işık yeşile dönerse yoluna devam eder.'),
          B(6, 'Sabah ve akşam ışıklar farklı yanıyor. İki yolda da Robi\'nin durduğu kareye X koy.', 'koşul değişince sonuç', g6, 'Sabah: soldan 5. karede durur. Akşam: soldan 2. karede durur. Sabah daha uzağa gider. Kural aynı, durum farklı!')
        ];
      } },
    /* ---------- S3 · Eğer Yağmur Yağarsa ---------- */
    { baslik: 'Eğer Yağmur Yağarsa', emoji: '☔', kisa: 'havaya göre seç', alt: 'EĞER yağmur yağıyor İSE şemsiye alırız: hava durumu bir koşul, eşya bir karar',
      olustur() {
        /* 3 yaş */
        let g3 = eslestir(['🌧️', '☀️'], ['🕶️', '☂️'], [1, 0], true, { s: 13, xs: 30, xg: 142, solYazi: ['yağmur', 'güneş'], sagYazi: ['güneş gözlüğü', 'şemsiye'] });
        /* 4 yaş */
        let g4 = eslestir(['❄️', '🌬️', '☀️'], ['🪁', '🧢', '🧤'], [2, 0, 1], false, { s: 10, xs: 26, xg: 146, solYazi: ['kar', 'rüzgâr', 'güneş'], sagYazi: ['uçurtma', 'şapka', 'eldiven'] }) + T(86, 21, 'EĞER … İSE …', 3.4, '#7c3aed');
        /* 5 yaş */
        const s5 = [['🌧️', 'yağmur', [['☂️', 1], ['🕶️', 0], ['👢', 1], ['🩴', 0]]], ['❄️', 'kar', [['🧤', 1], ['🩳', 0], ['🧣', 1], ['🕶️', 0]]]];
        let g5 = s5.map((r, i) => { const y = 11 + i * 22; return C.kutu(3, y - 9, 40, 18, { dolgu: '#eff6ff', cizgi: '#bfdbfe' }) + em(13, y, r[0], 10) + T(31, y - 1, 'EĞER', 2.6, '#7c3aed') + T(31, y + 3.5, r[1], 2.8) + T(50, y + 1.4, 'İSE', 3, '#7c3aed') + r[2].map((e, j) => em(72 + j * 26, y, e[0], 10) + yuvarlak(72 + j * 26, y, 7)).join(''); }).join('');
        const c5 = s5.map(r => r[2].filter(e => e[1]).map(e => e[0]).join(' '));
        /* 6 yaş: karar tablosu */
        const es = ['☂️', '🕶️', '🧤', '🧢', '🧣'], hv = [['🌧️', 'yağmur', [1, 0, 0, 0, 0]], ['☀️', 'güneş', [0, 1, 0, 1, 0]], ['❄️', 'kar', [0, 0, 1, 0, 1]]];
        let g6 = es.map((e, j) => em(64 + j * 19, 5.5, e, 7.5)).join('') + T(22, 6.5, 'EĞER hava…', 2.8, '#7c3aed');
        hv.forEach((h, i) => { const y = 16 + i * 10.5; g6 += em(10, y, h[0], 7.5) + T(26, y + 1, h[1], 2.8, kz, { hiza: 'start' }) + es.map((e, j) => `<rect x="${f(64 + j * 19 - 4)}" y="${f(y - 4)}" width="8" height="8" rx="1" fill="#fff" stroke="${kz}" stroke-width=".5"/>`).join(''); });
        g6 += T(161, 6.5, 'İSE ✓', 2.8, '#7c3aed');
        const c6 = hv.map(h => h[1] + ': ' + es.filter((e, j) => h[2][j]).join(' '));
        return [
          B(3, 'Eğer yağmur yağarsa ne alırız? Eğer güneş varsa ne takarız? Yolların üzerinden geç.', 'eğer–ise · eşleme', g3, 'Yağmur → şemsiye, güneş → güneş gözlüğü. "Eğer yağmur yağarsa şemsiye alırım" cümlesini birlikte kurun.'),
          B(4, 'Hava böyle İSE ne gerekir? Her havayı doğru eşyayla çizgiyle eşleştir.', 'eğer–ise · eşleme', g4, 'Cevap: kar–eldiven, rüzgâr–uçurtma, güneş–şapka. Sabah pencereden bakıp "Eğer… ise…" cümlesi kurun.'),
          B(5, 'Kurala uyan bütün eşyaları yuvarlak içine al. Her satırda birden çok doğru var!', 'çoklu karar', g5, `Cevap: yağmur İSE ${c5[0]}; kar İSE ${c5[1]}. Terlik ve şort kara uymaz; "Neden?" diye sorun.`),
          B(6, 'Karar tablosu: her hava için gereken eşyaların kutusuna ✓ koy.', 'tablo · karar', g6, `Cevap: ${c6.join(' · ')}. Mantıklı başka seçimleri (ör. yağmurda şapka) konuşarak kabul edebilirsiniz.`)
        ];
      } },
    /* ---------- S4 · Renkli Kapılar ---------- */
    { baslik: 'Renkli Kapılar', emoji: '🚪', kisa: 'kapıya göre yol', alt: 'EĞER kapı yeşil (✓) İSE geçilir, kırmızı (✗) İSE geçilmez: Robi yolunu kapıya göre seçer',
      olustur() {
        const lej = (x, y) => kapi(x, y, 8, 12, true) + T(x + 10, y + 6, 'açık: geç', 2.6, kz, { hiza: 'start' }) + kapi(x, y + 15, 8, 12, false) + T(x + 10, y + 21, 'kapalı: geçme', 2.6, kz, { hiza: 'start' });
        /* 3 yaş */
        let g3 = C.robot(20, 33, 14, {}) + C.kesik('M20,24 L20,16', { kalin: 1.3 }) + C.basla(20, 24, 1.4) + kapi(14, 2, 12, 14, false) + em(42, 9, '🍪', 8);
        g3 += C.kesik('M29,33 L62,33', { kalin: 1.3 }) + C.basla(29, 33, 1.4) + kapi(64, 25, 12, 16, true) + em(92, 33, '🧸', 10);
        g3 += lej(118, 6);
        /* 4 yaş */
        const k4 = [[true, '🍦'], [false, '🎈'], [true, '🧩']];
        let g4 = k4.map((k, i) => { const x = 6 + i * 36; return kapi(x, 6, 14, 22, k[0], { boya: true }) + em(x + 24, 17, k[1], 9) + yuvarlak(x + 24, 17, 6.4); }).join('') + lej(120, 6);
        /* 5 yaş */
        const kir = [[0, 2], [2, 3], [3, 2]], yes = [[1, 3], [1, 2], [2, 1]], hed = [3, 1];
        const k5 = enKisa([0, 3], hed, 6, 4, kir);
        dogrula(k5 && k5.length === 5, 's4 5 yaş ' + (k5 && k5.length));
        const hu = 9.4, X = 3, Y = 3;
        let g5 = C.izgara({ x: X, y: Y, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, hedef: { x: hed[0], y: hed[1], ikon: 'yildiz' } });
        kir.forEach(p => { g5 += kapi(X + p[0] * hu + 2, Y + p[1] * hu + .8, 5.4, 7.8, false); }); yes.forEach(p => { g5 += kapi(X + p[0] * hu + 2, Y + p[1] * hu + .8, 5.4, 7.8, true); });
        g5 += boslar(5, 66, 4, 8.4, 1.5) + C.okKart('B', 66 + 5 * 9.9 + 2, 4, 8.4) + lej(70, 21);
        /* 6 yaş: kural labirenti */
        const kapilar = { '0,1': 'S', '3,1': 'G', '3,2': 'S', '5,2': 'I', '6,1': 'L', '1,3': 'I' }, hedefler = { '5,0': ['hediye', 'hediye'], '7,2': ['elma', 'elma'], '2,3': ['yildiz', 'yıldız'] };
        let p = [0, 3], yon = 'I', iz = [p], bulunan = null;
        for (let adim = 0; adim < 30 && !bulunan; adim++) {
          p = [p[0] + C.YON[yon].dx, p[1] + C.YON[yon].dy]; dogrula(p[0] >= 0 && p[1] >= 0 && p[0] < 8 && p[1] < 4, 's4 6 yaş matta kalmalı');
          iz.push(p); const k = p.join(','); if (hedefler[k]) bulunan = hedefler[k]; else if (kapilar[k]) yon = kapilar[k];
        }
        dogrula(bulunan && bulunan[0] === 'hediye', 's4 6 yaş hedef');
        dogrula(JSON.stringify(C.calistir([0, 3], iz.slice(1).map((q, i) => SIRA_BUL(iz[i], q)))) === JSON.stringify(iz), 's4 6 yaş harita');
        let g6 = C.izgara({ x: 3, y: 3, sut: 8, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, ikonlar: Object.keys(hedefler).map(k => ({ x: +k.split(',')[0], y: +k.split(',')[1], ikon: hedefler[k][0] })) });
        Object.keys(kapilar).forEach(k => { const [cx, cy] = k.split(',').map(Number); g6 += C.okKart(kapilar[k], 3 + cx * hu + 1.6, 3 + cy * hu + 1.6, hu - 3.2, { yazisiz: true }); });
        g6 += C.kutu(83, 3, 86, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + T(126, 9.5, 'Robi önce yukarı yürür.', 2.8, '#475569') + T(126, 15.5, 'EĞER oklu kapıya gelirse', 2.8, '#7c3aed') + T(126, 20.5, 'İSE okun yönüne döner.', 2.8, '#7c3aed') + T(126, 28, 'Bir ödüle varınca durur.', 2.8, '#475569') + T(126, 36, 'Hangi ödül? Yuvarlak içine al.', 2.7, '#1e3a8a');
        return [
          B(3, 'Kırmızı kapı kapalı, yeşil kapı açık. Robi\'yi açık kapıdan geçiren yolun üzerinden geç.', 'eğer–ise · yol seçme', g3, 'Doğru yol sağdaki yeşil (✓) kapıdan oyuncağa gider. Yukarıdaki kırmızı (✗) kapı kapalı: o yoldan gidilmez.'),
          B(4, 'Kapıları boya: ✓ olanı yeşile, ✗ olanı kırmızıya. Robi hangi ödüllere ulaşır? Yuvarlak içine al.', 'kural · sınıflama', g4, 'Cevap: 1. ve 3. kapı yeşil, 2. kapı kırmızı. Robi dondurmaya ve yapboza ulaşır; balona ulaşamaz.'),
          B(5, 'Kırmızı kapılardan geçmeden yıldıza giden 5 kartlık kodu yaz. Yeşil kapılardan geçebilirsin.', 'kurala uyan plan', g5, `Örnek: ${adlar(k5)}, BAŞLAT. Kırmızı (✗) kapılı karelere girilmez.`),
          B(6, 'Robi kurala uyarak yürüyor. Yolunu parmağınla izle, çiz. Hangi ödüle varır?', 'kural izleme · simülasyon', g6, `Yukarı çıkar, sağ oklu kapıda sağa, aşağı oklu kapıda aşağı, sonra sağa ve yukarı döner: ${bulunan[1]}. Yolda başka ödül yoktur.`)
        ];
      } },
    /* ---------- S5 · Kural Kartı Oyunu ---------- */
    { baslik: 'Kural Kartı Oyunu', emoji: '🃏', kisa: 'kes, kurala uy', alt: 'Aileyle: kartları kesin; büyük işareti verir, çocuk kurala uyar (ve sonra rolleri değiştirin)',
      olustur() {
        const kural = (x, y, w, h, a, aT, b, bT, s) => kartCer(x, y, w, h) + T(x + 5, y + 6, 'EĞER', 2.6, '#7c3aed', { hiza: 'start' }) + em(x + w * .26, y + h * .48, a, s) + T(x + w * .26, y + h - 3, aT, 2.7) + T(x + w * .5, y + h * .5 + 1.4, 'İSE', 3, '#7c3aed') + (b ? em(x + w * .74, y + h * .48, b, s) + T(x + w * .74, y + h - 3, bT, 2.7) : C.kutu(x + w * .74 - s * .8, y + h * .48 - s * .8, s * 1.6, s * 1.6, { kesik: 1, dolgu: '#fff' }) + T(x + w * .74, y + h - 3, bT, 2.5, '#94a3b8'));
        /* 3 yaş */
        let g3 = kural(4, 3, 80, 38, '👏', 'alkış', '🦘', 'zıpla', 14) + kural(88, 3, 80, 38, '👋', 'el sallama', '🪑', 'otur', 14);
        /* 4 yaş */
        let g4 = [['🥁', 'davul', '🚶', 'yürü'], ['🤫', 'sus işareti', '🗿', 'heykel ol'], ['🎵', 'müzik', '💃', 'dans et']].map((k, i) => kural(3 + i * 56.3, 3, 53, 38, k[0], k[1], k[2], k[3], 11)).join('');
        /* 5 yaş */
        let g5 = [['👏', 'alkış'], ['🔔', 'zil'], ['🙌', 'eller yukarı']].map((k, i) => kural(3 + i * 56.3, 3, 53, 38, k[0], k[1], null, 'sen çiz', 11)).join('');
        /* 6 yaş: DEĞİLSE */
        const degilse = (x, ornek) => { let g = kartCer(x, 3, 81, 38) + T(x + 4, 10, 'EĞER', 2.7, '#7c3aed', { hiza: 'start' }) + T(x + 30, 10, 'İSE', 2.7, '#7c3aed', { hiza: 'start' }) + T(x + 54, 10, 'DEĞİLSE', 2.7, '#dc2626', { hiza: 'start' });
          if (ornek) g += em(x + 13, 24, '👏', 12) + em(x + 38, 24, '🦘', 12) + em(x + 66, 24, '🪑', 12) + T(x + 13, 37, 'alkış', 2.6) + T(x + 38, 37, 'zıpla', 2.6) + T(x + 66, 37, 'otur', 2.6) + T(x + 76, 7, 'örnek', 2.3, '#94a3b8');
          else g += [x + 13, x + 38, x + 66].map(cx => C.kutu(cx - 9, 15, 18, 18, { kesik: 1, dolgu: '#fff' })).join('') + T(x + 40.5, 38, 'kendi kuralını çiz', 2.5, '#94a3b8');
          return g; };
        let g6 = degilse(4, true) + degilse(88, false);
        return [
          B(3, 'İşareti görünce kurala uy! Alkış olursa zıpla, el sallanırsa otur. Kartları büyüğün kessin.', 'eğer–ise · beden', g3, 'Makası bir büyük kullansın. Önce yavaş oynayın; çocuk kurala uydukça hızlanın. Sonra çocuk işaret versin, siz uyun.'),
          B(4, 'Üç kural kartı! Büyüğün bir işaret versin; sen kartına bakıp kurala uy.', 'kural · dikkat', g4, 'Makası bir büyük kullansın. Davul sesi: yürü · sus işareti: heykel ol · müzik: dans et. Kartları karıştırıp yeni kural seçin.'),
          B(5, 'Kartların İSE yarısı boş: her işarette ne yapılacağını sen çiz. Sonra ailenle oyna!', 'kural yazma · üretme', g5, 'Makası bir büyük kullansın. Örnek: zil olunca el çırp. Çocuğun kuralını oynayın; uygulanabilir mi, birlikte deneyin.'),
          B(6, 'DEĞİLSE kartı: eğer işaret varsa bir şey, yoksa başka bir şey yap. Kendi kuralını çiz.', 'eğer–ise–değilse', g6, 'Makası bir büyük kullansın. Örnek: alkış varsa zıpla, yoksa otur. Robotlar da "değilse" ile ikinci yolu seçer.')
        ];
      } },
    /* ---------- S6 · Robi'nin Karar Ağacı ---------- */
    { baslik: 'Robi\'nin Karar Ağacı', emoji: '🌳', kisa: 'evet mi, hayır mı?', alt: 'Bir soru sor, cevaba göre dala git: robotlar karar ağaçlarıyla seçim yapar',
      olustur() {
        /* 3 yaş */
        const sahne = (x, y, tasli) => C.kutu(x - 13, y - 9.5, 26, 19, { dolgu: '#fff', cizgi: '#e2e8f0', rx: 2 }) + C.robot(x, y + 3.5, 10, {}) + (tasli ? C.ikon('tas', x, y - 5, 8) : `<line x1="${f(x)}" y1="${f(y - 2.5)}" x2="${f(x)}" y2="${f(y - 8)}" stroke="#cbd5e1" stroke-width=".6" stroke-dasharray="1 .8"/>`);
        let g3 = sahne(18, 11, true) + nokta(34, 11) + sahne(18, 33, false) + nokta(34, 33) + elmas(86, 22, 40, 20, 'Önünde taş', 'var mı?');
        g3 += nokta(132, 11) + em(144, 11, '🔄', 9) + T(160, 12, 'dön', 3, kz, { hiza: 'start' }) + nokta(132, 33) + C.okKart('I', 139.5, 27.5, 9, { yazisiz: true }) + T(152, 34, 'ilerle', 3, kz, { hiza: 'start' }) + T(118, 9, 'EVET', 2.5, '#16a34a') + T(118, 37, 'HAYIR', 2.5, '#dc2626');
        /* 4 yaş */
        const p4 = [1, 3, 1];
        let g4 = p4.map((s, i) => pil(14, 8 + i * 14, s) + nokta(24, 8 + i * 14)).join('') + elmas(76, 22, 34, 18, 'Pil az mı?');
        g4 += T(108, 11, 'EVET', 2.6, '#16a34a') + nokta(120, 11) + em(132, 11, '🔌', 8) + T(140, 12, 'şarja git', 2.9, kz, { hiza: 'start' }) + T(108, 35, 'HAYIR', 2.6, '#dc2626') + nokta(120, 33) + em(132, 33, '🎲', 8) + T(140, 34, 'oyna', 2.9, kz, { hiza: 'start' });
        /* 5 yaş: iki katlı ağaç */
        const karar = engeller => { const bos = p => !engeller.some(e => ayni(e, p)); return bos([1, 1]) ? 'I' : bos([2, 2]) ? 'S' : 'L'; };
        const d5 = [[], [[1, 1]], [[1, 1], [2, 2]]], c5 = d5.map(karar);
        dogrula(c5.join('') === 'ISL', 's6 5 yaş');
        let g5 = elmas(20, 9, 34, 15, 'Önü boş mu?') + ok(20, 16.5, 20, 23) + T(24, 21.5, 'EVET', 2.3, '#16a34a', { hiza: 'start' }) + C.okKart('I', 15.5, 24, 9, { yazisiz: true });
        g5 += ok(37, 9, 46, 9) + T(41.5, 7, 'HAYIR', 2.3, '#dc2626') + elmas(62, 9, 32, 15, 'Sağı boş mu?') + ok(55, 16.5, 51, 23) + T(48, 21, 'EVET', 2.3, '#16a34a') + C.okKart('S', 45, 24, 9, { yazisiz: true }) + ok(69, 16.5, 73, 23) + T(77, 21, 'HAYIR', 2.3, '#dc2626') + C.okKart('L', 69, 24, 9, { yazisiz: true });
        g5 += d5.map((e, i) => { const x = 90 + i * 27; return C.izgara({ x, y: 3, sut: 3, sat: 3, hucre: 7, robot: { x: 1, y: 2 }, engeller: e.map(q => ({ x: q[0], y: q[1], ikon: 'tas' })) }) + C.okKart('I', x + 6, 27, 9, { bos: true }); }).join('');
        /* 6 yaş: sulama */
        const s6 = [true, false, true, true, false, true];
        const sul = s6.filter(Boolean).length, gec = s6.length - sul;
        let g6 = elmas(18, 10, 34, 16, 'Toprak', 'kuru mu?') + ok(12, 18, 9, 25) + T(5, 23, 'EVET', 2.3, '#16a34a', { hiza: 'start' }) + em(9, 31, '💧', 6.5) + T(9, 39, 'sula', 2.6) + ok(24, 18, 27, 25) + T(31, 23, 'HAYIR', 2.3, '#dc2626', { hiza: 'start' }) + T(28, 32, '➜', 4.4, '#64748b') + T(28, 39, 'geç', 2.6);
        g6 += C.robot(46, 22, 12, {}) + s6.map((k, i) => saksi(62 + i * 17, 20, k) + C.kutu(62 + i * 17 - 4.5, 30, 9, 9, { kesik: .9, dolgu: '#fff' })).join('');
        return [
          B(3, 'Robi önüne bakıp karar verir. Taş varsa dön, yoksa ilerle! Resimleri doğru karara bağla.', 'karar ağacı · eşleme', g3, 'Üstteki (taşlı) resim → dön; alttaki (yolu boş) resim → ilerle. Evde "önünde engel var mı?" oyunu oynayın.'),
          B(4, 'Robi\'nin pili az mı? Az ise şarja gider, değilse oynar. Her pili doğru dala bağla.', 'karar · evet-hayır', g4, 'Cevap: 1. pil az → şarj, 2. pil dolu → oyna, 3. pil az → şarj. Tek kırmızı çubuk "az" demektir.'),
          B(5, 'Karar ağacını kullan: her matta Robi ne yapar? Altındaki kutuya kartı çiz.', 'iki katlı karar', g5, 'Cevap: 1. önü boş → İLERİ (yukarı); 2. önü dolu, sağı boş → SAĞ; 3. önü ve sağı dolu → SOL. Önce üstteki soruyu sorun.'),
          B(6, 'Robi saksıları geziyor. Toprağı kuru olanın kutusuna 💧 çiz. Sulanan mı çok, geçilen mi?', 'karar · sayma-karşılaştırma', g6, `Cevap: kuru (çatlak) toprak: 1., 3., 4. ve 6. saksı. ${sul} saksı sulanır, ${gec} saksı geçilir; sulanan çok.`)
        ];
      } }
  ]
};
/* İki komşu kare arasındaki harita oku */
function SIRA_BUL(a, b) { return b[0] > a[0] ? 'S' : b[0] < a[0] ? 'L' : b[1] < a[1] ? 'I' : 'G'; }

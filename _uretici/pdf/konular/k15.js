/* Konu 15 · Robotla kare çizelim — Sürüm 16 konuya özel kitapçık (döngü yalnız 6 yaşta) */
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
const daire = (x, y, r) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="${C.f(r)}" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
const kesKutu = (x, y, w, h) => C.kesik(`M${C.f(x)},${C.f(y)} h${C.f(w)} v${C.f(h)} h${C.f(-w)} Z`, { kalin: .45, renk: '#64748b' });
function dogrula(bas, kom, o) {
  const y = C.calistir(bas, kom);
  y.forEach(p => { if (p[0] < 0 || p[1] < 0 || p[0] >= o.sut || p[1] >= o.sat) throw new Error('k15 ızgara dışı: ' + kom.join('')); });
  return y;
}
/* kod kare çizer mi? kapanır mı, 4 eşit kenar mı */
function kareMi(kom) {
  const y = C.calistir([0, 0], kom); const kapali = anah(y[0]) === anah(y[y.length - 1]);
  const parca = []; kom.forEach((k, i) => { if (i && k === kom[i - 1]) parca[parca.length - 1]++; else parca.push(1); });
  return { kapali, kare: kapali && parca.length === 4 && parca.every(n => n === parca[0]), parca };
}
const yolCiz = (X, Y, hu, yol, renk, kalin) => `<path d="${yol.map((p, i) => (i ? 'L' : 'M') + C.f(X + p[0] * hu + hu / 2) + ',' + C.f(Y + p[1] * hu + hu / 2)).join(' ')}" fill="none" stroke="${renk}" stroke-width="${kalin || 1.6}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* ayak izi (boyanacak) */
const ayak = (x, y, aci, s, bos) => `<g transform="translate(${C.f(x)},${C.f(y)}) rotate(${aci}) scale(${C.f(s / 10)})"><ellipse cx="0" cy="1" rx="2.4" ry="3.6" fill="${bos ? 'none' : '#fff'}" stroke="${bos ? '#94a3b8' : '#0f172a'}" stroke-width=".6" ${bos ? 'stroke-dasharray="1 .7"' : ''}/>${[-1.8, -.6, .6, 1.8].map((dx, i) => `<circle cx="${dx}" cy="${-3.6 - (i === 1 || i === 2 ? .4 : 0)}" r=".7" fill="${bos ? 'none' : '#fff'}" stroke="${bos ? '#94a3b8' : '#0f172a'}" stroke-width=".4"/>`).join('')}</g>`;
/* kare kenarı boyunca ayak izleri: dört köşe arası n adım */
function izKare(x, y, a, n, o) {
  o = o || {}; let g = ''; const st = a / n;
  for (let i = 0; i < n; i++) {
    if (o.eksik !== 0) g += ayak(x + st * (i + .5), y, 90, o.s || 6, false);
    if (o.eksik !== 1) g += ayak(x + a, y + st * (i + .5), 180, o.s || 6, false);
    if (o.eksik !== 2) g += ayak(x + a - st * (i + .5), y + a, 270, o.s || 6, false);
    if (o.eksik !== 3) g += ayak(x, y + a - st * (i + .5), 0, o.s || 6, false);
  }
  if (o.eksik != null) for (let i = 0; i < n; i++) { const e = o.eksik; const p = e === 0 ? [x + st * (i + .5), y, 90] : e === 1 ? [x + a, y + st * (i + .5), 180] : e === 2 ? [x + a - st * (i + .5), y + a, 270] : [x, y + a - st * (i + .5), 0]; g += ayak(p[0], p[1], p[2], o.s || 6, true); }
  return g;
}

module.exports = {
  kopru: 'Çizgi ve köşeyi öğrendik → şimdi kare çizip tekrar eden parçayı buluyoruz → sırada desenler var.',
  sayfalar: [
    /* ---------------- 1 · Dört Kenar, Dört Köşe ---------------- */
    {
      baslik: 'Dört Kenar, Dört Köşe', emoji: '🟦', kisa: 'karenin özellikleri', alt: 'Karenin dört kenarı eşit uzunluktadır ve dört köşesi vardır.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kesik('M50,5 L84,5 L84,39 L50,39 Z', { kalin: 2 }) + C.basla(50, 5, 2) + [[50, 5], [84, 5], [84, 39], [50, 39]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r="3.6" fill="none" stroke="#7c3aed" stroke-width=".6" stroke-dasharray="1 .6"/>`).join('')
          + C.robot(20, 24, 20, {}) + yz(130, 16, '4 kenar', { boy: 4, renk: '#0f172a' }) + yz(130, 26, '4 köşe', { boy: 4, renk: '#7c3aed' }) + [0, 1, 2, 3].map(i => `<circle cx="${118 + i * 8}" cy="34" r="2.4" fill="#fff" stroke="#7c3aed" stroke-width=".5"/>`).join('');
        /* 4 yaş: şekiller arasından kareler */
        const sek = [
          x => `<rect x="${x - 11}" y="8" width="22" height="22" fill="#fff" stroke="#0f172a" stroke-width=".8"/>`,
          x => `<rect x="${x - 14}" y="13" width="28" height="12" fill="#fff" stroke="#0f172a" stroke-width=".8"/>`,
          x => `<path d="M${x},7 L${x + 12},30 L${x - 12},30 Z" fill="#fff" stroke="#0f172a" stroke-width=".8" stroke-linejoin="round"/>`,
          x => `<circle cx="${x}" cy="19" r="11" fill="#fff" stroke="#0f172a" stroke-width=".8"/>`,
          x => `<rect x="${x - 7}" y="12" width="14" height="14" fill="#fff" stroke="#0f172a" stroke-width=".8"/>`
        ];
        let g4 = sek.map((f, i) => f(18 + i * 34) + etiket(18 + i * 34, 40, String(i + 1), '#94a3b8')).join('');
        /* 5 yaş: kenar say, kare mi */
        const panel = (X, en, boy, ad) => { const L = 6.6, y0 = 4 + (5 - boy) * L / 2; let g = ''; for (let r = 0; r < boy; r++) for (let c = 0; c < en; c++) g += `<rect x="${C.f(X + c * L)}" y="${C.f(y0 + r * L)}" width="${L}" height="${L}" fill="#f5f3ff" stroke="#c4b5fd" stroke-width=".35"/>`; g += `<rect x="${X}" y="${C.f(y0)}" width="${C.f(en * L)}" height="${C.f(boy * L)}" fill="none" stroke="#0f172a" stroke-width=".9"/>`; const T = X + 38; g += yz(T, 9, ad, { boy: 3.2, hiza: 'start', renk: '#7c3aed' }) + yz(T, 16, 'en:', { boy: 2.8, hiza: 'start' }) + bosKutu(T + 9, 12, 8, 6) + yz(T, 24, 'boy:', { boy: 2.8, hiza: 'start' }) + bosKutu(T + 9, 20, 8, 6) + yz(T, 32.5, 'Kare mi?', { boy: 2.8, hiza: 'start' }) + daire(T + 4, 38.5, 3) + etiket(T + 4, 39.4, 'E', '#64748b', 2.5) + daire(T + 14, 38.5, 3) + etiket(T + 14, 39.4, 'H', '#64748b', 2.5); return g; };
        let g5 = panel(4, 3, 3, 'A') + `<line x1="86" y1="3" x2="86" y2="41" stroke="#e2e8f0" stroke-width=".5"/>` + panel(90, 5, 2, 'B');
        /* 6 yaş: hangi kod kare çizer */
        const A = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L'], Bk = ['I', 'S', 'S', 'S', 'G', 'L', 'L', 'L'], Ck = ['I', 'I', 'S', 'S', 'G', 'L', 'L'];
        const ka = kareMi(A), kb = kareMi(Bk), kc = kareMi(Ck);
        if (!ka.kare || !kb.kapali || kb.kare || kc.kapali) throw new Error('k15 s2/6 kod türleri');
        let g6 = '';
        [['A', A], ['B', Bk], ['C', Ck]].forEach(([h, k], i) => { const y = 3 + i * 13.5; g6 += yz(6, y + 6.4, h, { boy: 3.6 }) + kartlar(k, 11, y, 8, 1) + daire(91, y + 4, 3.8); });
        g6 += etiket(91, 43, 'kare?', '#64748b', 2.5) + yz(104, 6, 'Dene:', { boy: 2.8, hiza: 'start' }) + C.izgara({ x: 104, y: 8, sut: 7, sat: 4, hucre: 8.4, robot: { x: 0, y: 3 } });
        return [
          B(3, 'Karenin kenarlarının üzerinden geç. Dört köşesindeki yuvarlaklara birer nokta koy.', 'kare · ince motor', g3, 'Köşeleri sayarak nokta koysun: 1, 2, 3, 4. Odada kare biçimli eşyaları birlikte arayın (pencere, kutu, fayans).'),
          B(4, 'Bu şekillerden hangileri kare? Kareleri boya.', 'şekil tanıma · kare', g4, 'Cevap: 1 ve 5 (büyük ve küçük kare). 2 dikdörtgendir: kenarları eşit değil. Büyüklük karenin adını değiştirmez.'),
          B(5, 'Enini ve boyunu kare kare say, yaz. Kare mi? E (evet) ya da H (hayır) yuvarla.', 'ölçme · karşılaştırma', g5, 'Cevap: A 3 ve 3, evet kare. B 5 ve 2, hayır (dikdörtgen). Karede en ile boy eşittir.'),
          B(6, 'Üç kod var. Hangisi kare çizer? Kodları ızgarada dene, kare çizeni yuvarla.', 'kod analizi · test', g6, 'Cevap: A. B kapanır ama uzun bir dikdörtgen çizer; C\'de bir GERİ (aşağı) eksik, şekil kapanmaz. İLERİ = yukarı.')
        ];
      }
    },
    /* ---------------- 2 · Kare Yürüyüşü ---------------- */
    {
      baslik: 'Kare Yürüyüşü', emoji: '👣', kisa: 'ayak izleriyle kare', alt: 'Yere bantla bir kare yapın; çocuk kenarları adım adım yürüyerek kareyi bedeniyle tanısın.',
      olustur() {
        /* 3 yaş */
        let g3 = `<rect x="46" y="5" width="34" height="34" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + izKare(46, 5, 34, 3, { s: 7 }) + [[46, 5], [80, 5], [80, 39], [46, 39]].map(p => C.ikon('yildiz', p[0], p[1], 6, { boya: true })).join('')
          + em(20, 22, '🧒', 16) + yz(126, 18, 'Ayak izlerini boya,', { boy: 3, renk: '#475569' }) + yz(126, 24, 'kareyi yürü!', { boy: 3, renk: '#475569' });
        /* 4 yaş: eksik kenar */
        let g4 = `<rect x="40" y="5" width="34" height="34" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + izKare(40, 5, 34, 3, { s: 7, eksik: 2 }) + C.robot(16, 24, 16, {})
          + yz(100, 15, 'Bir kenarın izleri eksik!', { boy: 2.9, hiza: 'start' }) + yz(100, 22, 'Eksik izleri çiz.', { boy: 2.9, hiza: 'start' }) + em(112, 33, '👣', 9);
        /* 5 yaş: her kenarda kaç adım */
        let g5 = `<rect x="8" y="5" width="34" height="34" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + izKare(8, 5, 34, 3, { s: 6.5 }) + `<circle cx="8" cy="39" r="2" fill="#16a34a"/>` + etiket(8, 43.4, 'başla', '#16a34a', 2.4);
        [['I', '1. kenar'], ['S', '2. kenar'], ['G', '3. kenar'], ['L', '4. kenar']].forEach(([k, t], i) => { const x = 54 + i * 28.5; g5 += `<rect x="${x}" y="3" width="26" height="38" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + etiket(x + 13, 8.5, t, '#0f172a', 2.6) + C.okKart(k, x + 7, 11, 12, { yazisiz: true }) + etiket(x + 13, 30, 'kaç adım?', '#64748b', 2.5) + bosKutu(x + 8.5, 32, 9, 7); });
        /* 6 yaş: küçük ve büyük kare */
        let g6 = '';
        [[2, 'Küçük kare', 6], [3, 'Büyük kare', 92]].forEach(([n, t, x]) => {
          const a = n * 9; g6 += yz(x, 6, t + ' (her kenar ' + n + ' adım)', { boy: 2.8, hiza: 'start' }) + `<rect x="${x + 2}" y="${10 + (27 - a) / 2}" width="${a}" height="${a}" fill="none" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="2 1.4"/>`
            + yz(x + 36, 18, 'Toplam kaç adım?', { boy: 2.7, hiza: 'start' }) + bosKutu(x + 36, 21, 12, 8) + yz(x + 36, 36, 'çentik at:', { boy: 2.5, hiza: 'start', renk: '#64748b' }) + bosKutu(x + 52, 31.5, 26, 7);
        });
        return [
          B(3, 'Ayak izlerini boyayarak karenin etrafında yürü. Her köşedeki yıldızı da boya.', 'kare · beden', g3, 'Yere bantla ya da iple bir kare yapın; ayak izlerine basarak yürüsün. Her köşede durup "köşe!" desin.'),
          B(4, 'Bir kenarın ayak izleri silinmiş! Eksik izleri çiz, sonra parmağınla kareyi yürü.', 'kare · tamamlama', g4, 'Alttaki kenarın 3 izi eksik. Diğer kenarlara bakıp aynı sayıda iz çizsin: karenin kenarları eşittir.'),
          B(5, 'Kare yürüyüşünde her kenarda kaç adım var? Say ve kutulara yaz. Ne fark ettin?', 'sayma · eşitlik', g5, 'Cevap: her kenar 3 adım. Hep aynı sayı: karenin kenarları eşittir. Sırayla İLERİ (yukarı), SAĞ, GERİ (aşağı), SOL.'),
          B(6, 'Evde iki kare yürü: biri kenarı 2, öbürü 3 adım. Her karede toplam adımı çentikle say.', 'sayma · karşılaştırma', g6, 'Küçük kare 8, büyük kare 12 adım. Çentikleri sayarak bulsun; hangisinin daha çok olduğunu karşılaştırın.')
        ];
      }
    },
    /* ---------------- 3 · Tekrar Eden Parça ---------------- */
    {
      baslik: 'Tekrar Eden Parça', emoji: '🔁', kisa: 'kare kodunda tekrar', alt: 'Kare kodunda aynı kartlar ikişer ikişer gelir; bazı şekillerde bütün bir parça tekrar eder.',
      olustur() {
        /* 3 yaş: örüntü devamı */
        const kare = (x, y, a, renk) => `<rect x="${C.f(x - a / 2)}" y="${C.f(y - a / 2)}" width="${a}" height="${a}" rx="1" fill="${renk || '#fff'}" stroke="#0f172a" stroke-width=".7"/>`;
        let g3 = [0, 1, 2].map(i => kare(18 + i * 22, 12, 14, '#bfdbfe')).join('') + `<rect x="77" y="5" width="14" height="14" rx="1" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.2 .8"/>`
          + [0, 1, 2, 3].map(i => kare(18 + i * 22, 32, i % 2 ? 7 : 14, '#fde68a')).join('') + `<rect x="${106 - 7}" y="25" width="14" height="14" rx="1" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.2 .8"/>`
          + C.robot(146, 22, 18, {});
        /* 4 yaş: her kenarda kaç adım */
        const k4 = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L']; const y4 = dogrula([0, 2], k4, { sut: 3, sat: 3 }); if (!kareMi(k4).kare) throw new Error('k15 s4/4');
        const hu4 = 11.5;
        let g4 = '';
        g4 += C.izgara({ x: 18, y: 6, sut: 3, sat: 3, hucre: hu4 }) + yolCiz(18, 6, hu4, y4, '#f97316', 1.8) + C.robot(18 + hu4 / 2, 6 + 2.5 * hu4 + .5, hu4 * .8, {});
        [['1. kenar', 'I'], ['2. kenar', 'S'], ['3. kenar', 'G'], ['4. kenar', 'L']].forEach(([t, k], i) => { const x = 70 + i * 24.5; g4 += etiket(x + 10, 8, t, '#0f172a', 2.6) + C.okKart(k, x + 4, 11, 12, { yazisiz: true }) + etiket(x + 10, 30, 'kaç adım?', '#64748b', 2.5) + bosKutu(x + 5.5, 32, 9, 7); });
        /* 5 yaş: kodda ikişerli tekrar */
        const k5 = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L']; const y5 = dogrula([0, 2], k5, { sut: 3, sat: 3 });
        let g5 = yz(4, 7, 'Kare kodu:', { boy: 2.9, hiza: 'start' }) + kartlar(k5, 4, 10, 11.5, 1.8)
          + yz(4, 32, 'Aynı iki kart = bir kenar. Kaç kenar buldun?', { boy: 2.8, hiza: 'start' }) + bosKutu(92, 27, 10, 7.5)
          + C.izgara({ x: 124, y: 5, sut: 3, sat: 3, hucre: 11 }) + C.robot(124 + 5.5, 5 + 27.5 + .5, 8.8, {});
        /* 6 yaş: kale burcu ve döngü */
        const parca = ['I', 'S', 'G', 'S'], uzun = [].concat(parca, parca, parca);
        const y6 = dogrula([0, 1], uzun, { sut: 7, sat: 2 });
        let g6 = yz(4, 5.5, 'Uzun kod:', { boy: 2.8, hiza: 'start' }) + kartlar(uzun, 22, .8, 6.6, .9)
          + C.dongu(4, 18, 52, 13.5, '?') + bosKartlar(4, 8, 20.5, 9, 2.6) + etiket(30, 37.5, 'kısa kod', '#64748b', 2.5)
          + yz(66, 22, 'Robi\'nin çizgisi:', { boy: 2.8, hiza: 'start' }) + C.izgara({ x: 66, y: 25, sut: 7, sat: 2, hucre: 8 }) + C.robot(66 + 4, 25 + 12 + .4, 6.4, {}) + C.ikon('kale', 155, 32, 12);
        return [
          B(3, 'Kareler sırayla diziliyor! Boş yere sıradaki kareyi çiz ve boya.', 'örüntü · kare', g3, 'Üst sırada hep aynı kare gelir: büyük kare çizilir. Alt sırada büyük–küçük tekrar eder: büyük kare gelir.'),
          B(4, 'Robi turuncu kareyi çizdi. Her kenarda kaç adım attı? Say ve kutulara yaz.', 'sayma · tekrar', g4, 'Cevap: 2, 2, 2, 2. Her kenarda aynı sayı tekrar eder; kod da tekrar eder: iki İLERİ (yukarı), iki SAĞ, iki GERİ (aşağı), iki SOL.'),
          B(5, 'Kare kodunda aynı iki kart yan yana gelir. Her ikiliyi yuvarlak içine al, kenarları say.', 'örüntü · kod okuma', g5, 'Cevap: 4 ikili, yani 4 kenar. Her ikili bir kenar çizer. Kodu sağdaki ızgarada çizip kareyi görsün.'),
          B(6, 'Uzun kodda tekrar eden parçayı bul; döngüye yaz, kaç kez olduğunu yaz, sonra çiz.', 'döngü · tekrar', g6, 'Cevap: 3 kez [İLERİ (yukarı), SAĞ, GERİ (aşağı), SAĞ]. Çizgi kale burcuna benzer. Döngü uzun kodu kısaltır.')
        ];
      }
    },
    /* ---------------- 4 · Kareden Ev Yap ---------------- */
    {
      baslik: 'Kareden Ev Yap', emoji: '🏠', kisa: 'kare + üçgen = ev', alt: 'Bir kare ve bir üçgen birleşince ev olur; şekilleri birleştirip yeni resimler yaparız.',
      olustur() {
        /* 3 yaş */
        let g3 = `<path d="M38,15 L56,2 L74,15 Z" fill="#fff" stroke="#0f172a" stroke-width=".9" stroke-linejoin="round"/><rect x="42" y="15" width="28" height="28" fill="#fff" stroke="#0f172a" stroke-width=".9"/>`
          + yz(104, 14, 'üçgen çatı', { boy: 3.2, hiza: 'start', renk: '#0f172a' }) + `<path d="M98,8 l4,-3 4,3z" fill="none" stroke="#475569" stroke-width=".5"/>` + yz(104, 32, 'kare duvar', { boy: 3.2, hiza: 'start', renk: '#0f172a' }) + `<rect x="98" y="27" width="5" height="5" fill="none" stroke="#475569" stroke-width=".5"/>` + C.robot(152, 25, 16, {});
        /* 4 yaş: kes, yapıştır */
        let g4 = `<path d="M6,17 L22,5 L38,17 Z" fill="#fde68a" stroke="#0f172a" stroke-width=".6"/>` + C.kesik('M3,18.5 L22,3 L41,18.5 Z', { kalin: .45, renk: '#64748b' })
          + `<rect x="12" y="21.5" width="20" height="20" fill="#bfdbfe" stroke="#0f172a" stroke-width=".6"/>` + kesKutu(10, 19.5, 24, 24)
          + `<rect x="47" y="26" width="10" height="10" fill="#fca5a5" stroke="#0f172a" stroke-width=".6"/>` + kesKutu(45, 24, 14, 14) + em(52, 14, '✂️', 7)
          + `<path d="M106,16 L122,4 L138,16 Z" fill="none" stroke="#94a3b8" stroke-width=".7" stroke-dasharray="1.6 1"/><rect x="112" y="16" width="20" height="20" fill="none" stroke="#94a3b8" stroke-width=".7" stroke-dasharray="1.6 1"/>` + etiket(122, 41, 'buraya yapıştır', '#94a3b8', 2.5) + yz(72, 28, '→', { boy: 6, renk: '#94a3b8', font: 'Nunito' });
        /* 5 yaş: şekillerden robot, say */
        let g5 = `<path d="M26,7 L30,1.5 L34,7 Z" fill="#fff" stroke="#0f172a" stroke-width=".6"/><path d="M36,7 L40,1.5 L44,7 Z" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`
          + `<rect x="27" y="7" width="16" height="16" fill="#fff" stroke="#0f172a" stroke-width=".7"/>` + `<rect x="22" y="23" width="26" height="14" fill="#fff" stroke="#0f172a" stroke-width=".7"/>`
          + `<rect x="10" y="25" width="12" height="5" fill="#fff" stroke="#0f172a" stroke-width=".6"/><rect x="48" y="25" width="12" height="5" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`
          + `<rect x="24" y="37" width="6" height="6" fill="#fff" stroke="#0f172a" stroke-width=".6"/><rect x="40" y="37" width="6" height="6" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`
          + `<path d="M31,16 L35,12 L39,16 Z" fill="#fff" stroke="#0f172a" stroke-width=".5"/>`
          + yz(78, 12, 'Kaç kare?', { boy: 3, hiza: 'start' }) + `<rect x="78" y="15" width="6" height="6" fill="none" stroke="#0f172a" stroke-width=".6"/>` + bosKutu(88, 14, 26, 8)
          + yz(78, 30, 'Kaç üçgen?', { boy: 3, hiza: 'start' }) + `<path d="M78,39 L81,33 L84,39 Z" fill="none" stroke="#0f172a" stroke-width=".6"/>` + bosKutu(88, 32, 26, 8) + C.robot(146, 24, 16, {});
        /* 6 yaş: duvarı kodla */
        const k6 = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L']; dogrula([1, 3], k6, { sut: 5, sat: 4 }); if (!kareMi(k6).kare) throw new Error('k15 s5/6');
        const hu = 8.6;
        let g6 = C.izgara({ x: 4, y: 4.5, sut: 5, sat: 4, hucre: hu, robot: { x: 1, y: 3 } }) + `<path d="M${4 + 1.5 * hu},${4.5 + 1.5 * hu} L${4 + 2.5 * hu},${4.5 + .2 * hu} L${4 + 3.5 * hu},${4.5 + 1.5 * hu}" fill="none" stroke="#94a3b8" stroke-width=".7" stroke-dasharray="1.4 1"/>`
          + yz(54, 7, 'Kare duvarın kodu (8 kart):', { boy: 2.9, hiza: 'start' }) + bosKartlar(8, 54, 10, 11, 1.5) + C.okKart('B', 154, 10, 11, { yazisiz: true })
          + yz(54, 33, 'Kodu çizince çatıyı (üçgen) elle ekle.', { boy: 2.7, hiza: 'start', renk: '#64748b' });
        return [
          B(3, 'Ev, bir kare ile bir üçgenden oluşur. Kare duvarı bir renge, üçgen çatıyı başka renge boya.', 'şekil · boyama', g3, 'Boyarken "Bu kare, bu üçgen" diye adlandırın. Kapı ve pencere de çizebilir.'),
          B(4, 'Çatıyı, duvarı ve pencereyi kes. Kesik çizgili eve yapıştırarak evini kur.', 'şekil · kes-yapıştır', g4, 'Makası bir büyük kullansın. Önce yapıştırmadan yerleştirip denesin: "Çatı nereye gelir?" Kare pencereyi istediği yere koysun.'),
          B(5, 'Bu robot şekillerden yapıldı! Kareleri ve üçgenleri say, sayılarını kutulara yaz.', 'şekil · sayma', g5, 'Cevap: 3 kare (baş, iki ayak), 3 üçgen (iki kulak, burun). Gövde ve kollar dikdörtgendir, kare değil.'),
          B(6, 'Robi evin kare duvarını çizecek: 8 kartlık kodu yaz, BAŞLAT\'ı ekle, çatıyı sen çiz.', 'kodlama · şekil birleştirme', g6, 'Cevap: İLERİ (yukarı), İLERİ, SAĞ, SAĞ, GERİ (aşağı), GERİ, SOL, SOL, BAŞLAT. Çatı köşeden köşeye elle çizilir.')
        ];
      }
    },
    /* ---------------- 5 · Kareler Bahçesi ---------------- */
    {
      baslik: 'Kareler Bahçesi', emoji: '🌷', kisa: 'büyük ve küçük kareler', alt: 'Bahçedeki kareler farklı büyüklükte olsa da hepsi karedir; büyük kare küçüklerden oluşur.',
      olustur() {
        /* 3 yaş */
        let g3 = `<rect x="20" y="4" width="36" height="36" rx="1" fill="#fff" stroke="#0f172a" stroke-width=".9"/>` + etiket(38, 43, 'büyük kare') + `<rect x="78" y="22" width="16" height="16" rx="1" fill="#fff" stroke="#0f172a" stroke-width=".9"/>` + etiket(86, 43, 'küçük kare')
          + em(130, 18, '🌷', 10) + yz(140, 19, '= büyük', { boy: 2.8, hiza: 'start' }) + C.ikon('tas', 130, 32, 9) + yz(140, 33, '= küçük', { boy: 2.8, hiza: 'start' });
        /* 4 yaş: küçükten büyüğe */
        const boylar = [[20, 2], [10, 1], [30, 3]];
        let g4 = '';
        boylar.forEach(([a], i) => { const x = 28 + i * 50; g4 += `<rect x="${x - a / 2}" y="${18 - a / 2}" width="${a}" height="${a}" rx="1" fill="#dcfce7" stroke="#0f172a" stroke-width=".8"/>` + em(x, 18, '🌱', a * .4) + bosKutu(x - 4.5, 36.5, 9, 7); });
        /* 5 yaş: içindeki kareleri say */
        const L = 7.4; let g5 = '';
        [1, 2, 3].forEach((n, i) => { const x = 8 + i * 44 + (3 - n) * L / 2, y = 4 + (3 - n) * L / 2; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) g5 += `<rect x="${x + c * L}" y="${y + r * L}" width="${L}" height="${L}" fill="#fef3c7" stroke="#a16207" stroke-width=".4"/>`; g5 += `<rect x="${x}" y="${y}" width="${n * L}" height="${n * L}" fill="none" stroke="#0f172a" stroke-width=".8"/>` + yz(8 + i * 44 + 1.5 * L, 34, 'kaç toprak?', { boy: 2.5, renk: '#64748b' }) + bosKutu(8 + i * 44 + 1.5 * L - 5, 35.5, 10, 7); });
        g5 += em(148, 14, '🧑‍🌾', 12) + C.robot(150, 32, 12, {});
        /* 6 yaş: kaç kare var (gizli büyükler) */
        const L6 = 9; let g6 = '';
        const izgaraSekil = (x, y, sut, sat) => { let g = ''; for (let r = 0; r < sat; r++) for (let c = 0; c < sut; c++) g += `<rect x="${x + c * L6}" y="${y + r * L6}" width="${L6}" height="${L6}" fill="#fff" stroke="#0f172a" stroke-width=".7"/>`; return g; };
        /* kodla sayım */
        const say = (sut, sat) => { let n = 0; for (let a = 1; a <= Math.min(sut, sat); a++) n += (sut - a + 1) * (sat - a + 1); return n; };
        if (say(2, 2) !== 5 || say(3, 2) !== 8) throw new Error('k15 s6/6 sayım');
        g6 += izgaraSekil(12, 8, 2, 2) + yz(48, 17, 'Kaç kare?', { boy: 2.9, hiza: 'start' }) + bosKutu(50, 20, 12, 8)
          + izgaraSekil(84, 8, 3, 2) + yz(116, 17, 'Kaç kare?', { boy: 2.9, hiza: 'start' }) + bosKutu(118, 20, 12, 8)
          + yz(12, 38, 'İpucu: büyük kareleri de say!', { boy: 2.7, hiza: 'start', renk: '#7c3aed' }) + C.robot(156, 24, 14, {});
        return [
          B(3, 'Büyük kareye çiçek, küçük kareye taş çiz. Sonra kareleri istediğin renge boya.', 'büyük–küçük · kare', g3, 'İkisi de karedir; yalnız büyüklükleri farklı. "Hangisi büyük, hangisi küçük?" diye sorun.'),
          B(4, 'Bahçe kareleri karıştı! Küçükten büyüğe sırala: kutulara 1, 2, 3 yaz.', 'sıralama · büyüklük', g4, 'Cevap: ortadaki 1, soldaki 2, sağdaki 3. Kutuya yazamıyorsa o kadar nokta koysun.'),
          B(5, 'Her bahçe küçük toprak karelerinden yapıldı. Her bahçede kaç küçük kare var? Say, yaz.', 'sayma · alan', g5, 'Cevap: 1, 4 ve 9. Kenar büyüdükçe içindeki kareler hızla çoğalır. Parmakla tek tek saydırın.'),
          B(6, 'Dikkat, gizli kareler var! Her şekilde kaç kare görüyorsun? Büyük kareleri de say.', 'görsel analiz · sayma', g6, 'Cevap: soldaki 5 (4 küçük, 1 büyük), sağdaki 8 (6 küçük, 2 büyük). Büyük kareleri parmakla çerçeveleyin.')
        ];
      }
    }
  ]
};

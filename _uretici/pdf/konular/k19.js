/* Konu 19 · 23 Nisan robot oyunları — Sürüm 16 konu modülü
   Türk bayrağı ölçüleri (Türk Bayrağı Kanunu): boy 1,5 G; ay dış çember Ø 1/2 G (merkez 1/2 G),
   iç çember Ø 0,4 G (merkezler arası 1/16 G), yıldız çemberi Ø 1/4 G, iç çemberle arası 1/3 G; yıldızın bir ucu aya bakar. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, yuvarlak, sayiKutu } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k19: ' + m); };
const adlar = kom => kom.map(c => C.YON[c].ad).join(', ');
const cerceve = (x, y, w, h, o) => C.kutu(x, y, w, h, Object.assign({ dolgu: '#fff', cizgi: '#e2e8f0', rx: 2.4 }, o || {}));
const kartlar = (kom, x, y, b, ara) => kom.map((c, i) => C.okKart(c, x + i * (b + (ara == null ? 1.2 : ara)), y, b)).join('');
const bosKart = (n, x, y, b, ara) => [...Array(n).keys()].map(i => C.okKart('I', x + i * (b + (ara == null ? 1.2 : ara)), y, b, { bos: true })).join('');
const icinde = (yol, sut, sat) => yol.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat);

/* Türk bayrağı: x,y sol üst, h = yükseklik (G). bos: boyama için kontur */
function bayrak(x, y, h, o) {
  o = o || {}; const G = h, kirmizi = o.bos ? '#fff' : '#e30a17', beyaz = '#fff', cz = o.bos ? '#0f172a' : 'none', sw = o.bos ? .6 : 0;
  const cy = y + G / 2, dX = x + G / 2, iX = x + G / 2 + G / 16, rD = G / 4, rI = G * .2;
  const yR = G / 8, yX = (iX - rI) + G / 3 + yR; // yıldız çemberi merkezi
  let star = ''; for (let i = 0; i < 10; i++) { const a = Math.PI + i * Math.PI / 5, r = i % 2 ? yR * .382 : yR; star += (i ? 'L' : 'M') + f(yX + Math.cos(a) * r) + ',' + f(cy + Math.sin(a) * r); }
  // Hilal: iki çemberin kesişim noktaları arasında dış yay (sol) + iç yay (sol)
  const xi = ((rD * rD - rI * rI) + (iX * iX - dX * dX)) / (2 * (iX - dX)), hy = Math.sqrt(rD * rD - (xi - dX) * (xi - dX));
  const hilal = `M${f(xi)},${f(cy - hy)} A${f(rD)},${f(rD)} 0 1,0 ${f(xi)},${f(cy + hy)} A${f(rI)},${f(rI)} 0 1,1 ${f(xi)},${f(cy - hy)}Z`;
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(1.5 * G)}" height="${f(G)}" fill="${kirmizi}" stroke="${o.bos ? '#0f172a' : (o.cerceve ? '#7f1d1d' : 'none')}" stroke-width="${o.bos ? .7 : .3}"/>` +
    `<path d="${hilal}" fill="${beyaz}" stroke="${cz}" stroke-width="${sw}" stroke-linejoin="round"/><path d="${star}Z" fill="${beyaz}" stroke="${cz}" stroke-width="${sw}" stroke-linejoin="round"/>`;
}
/* Direkli bayrak: direğin tepesi x,y */
const direkliBayrak = (x, y, h, o) => `<line x1="${f(x)}" y1="${f(y - 1)}" x2="${f(x)}" y2="${f(y + h * 2.4)}" stroke="#64748b" stroke-width="${f(Math.max(.6, h * .07))}" stroke-linecap="round"/><circle cx="${f(x)}" cy="${f(y - 1.2)}" r="${f(Math.max(.6, h * .07))}" fill="#facc15"/>` + bayrak(x + .2, y, h, o);
/* Sade çocuk figürü (kıyafet/ten ayrımı yok; boyamaya açık kontur) */
function cocuk(x, y, s, o) {
  o = o || {}; const k = s / 20; const t = (a, b) => f(x + a * k) + ',' + f(y + b * k);
  return `<circle cx="${f(x)}" cy="${f(y - 6 * k)}" r="${f(3.6 * k)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` +
    `<circle cx="${f(x - 1.2 * k)}" cy="${f(y - 6.4 * k)}" r="${f(.45 * k)}" fill="#0f172a"/><circle cx="${f(x + 1.2 * k)}" cy="${f(y - 6.4 * k)}" r="${f(.45 * k)}" fill="#0f172a"/><path d="M${t(-1.3, -5)} Q${t(0, -3.9)} ${t(1.3, -5)}" fill="none" stroke="#0f172a" stroke-width=".45"/>` +
    `<path d="M${t(-3, -1.8)} L${t(3, -1.8)} L${t(4.2, 6)} L${t(-4.2, 6)}Z" fill="#fff" stroke="#0f172a" stroke-width=".6" stroke-linejoin="round"/>` +
    `<path d="M${t(-1.6, 6)} L${t(-1.6, 10)} M${t(1.6, 6)} L${t(1.6, 10)}" stroke="#0f172a" stroke-width=".7" stroke-linecap="round"/>` +
    (o.kolSol !== false ? `<path d="M${t(-3, -1)} L${t(-o.kolBoy || -7, 1.5)}" stroke="#0f172a" stroke-width=".7" stroke-linecap="round"/>` : '') +
    (o.kolSag !== false ? `<path d="M${t(3, -1)} L${t(o.kolBoy || 7, 1.5)}" stroke="#0f172a" stroke-width=".7" stroke-linecap="round"/>` : '');
}
/* Konfeti parçası: tip 0 kare, 1 daire, 2 üçgen; ok: içinde yön oku */
function konfeti(x, y, r, tip, o) {
  o = o || {}; const dol = o.renk || '#fff', st = 'stroke="#0f172a" stroke-width=".55" stroke-linejoin="round"';
  let g = tip === 0 ? `<rect x="${f(x - r)}" y="${f(y - r)}" width="${f(2 * r)}" height="${f(2 * r)}" rx="${f(r * .25)}" fill="${dol}" ${st} transform="rotate(${o.aci || 12} ${f(x)} ${f(y)})"/>` :
    tip === 1 ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${dol}" ${st}/>` :
      `<path d="M${f(x)},${f(y - r * 1.15)} L${f(x + r * 1.1)},${f(y + r * .8)} L${f(x - r * 1.1)},${f(y + r * .8)}Z" fill="${dol}" ${st}/>`;
  if (o.ok) g += `<g transform="translate(${f(x)},${f(y + (tip === 2 ? r * .15 : 0))}) rotate(${C.YON[o.ok].aci})"><path d="M0,${f(-r * .55)} L${f(r * .42)},${f(-r * .05)} L${f(r * .15)},${f(-r * .05)} L${f(r * .15)},${f(r * .5)} L${f(-r * .15)},${f(r * .5)} L${f(-r * .15)},${f(-r * .05)} L${f(-r * .42)},${f(-r * .05)}Z" fill="#0f172a"/></g>`;
  if (o.no) g += yz(x, y + r * .4, String(o.no), { boy: r * 1.05, renk: '#0f172a' });
  return g;
}
const balon = (x, y, r, renk, ic) => `<path d="M${f(x)},${f(y + r * 1.15)} q${f(-r * .3)},${f(r * .9)} ${f(r * .2)},${f(r * 1.9)}" fill="none" stroke="#64748b" stroke-width=".4"/><ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(r)}" ry="${f(r * 1.18)}" fill="${renk || '#fff'}" stroke="#0f172a" stroke-width=".6"/><path d="M${f(x - r * .25)},${f(y + r * 1.15)} L${f(x + r * .25)},${f(y + r * 1.15)} L${f(x)},${f(y + r * 1.0)}Z" fill="#fff" stroke="#0f172a" stroke-width=".4"/>` + (ic || '');

module.exports = {
  kopru: 'Mühendis gibi tasarlayıp denedik → bugün 23 Nisan\'ı kodlarla kutluyoruz: dans kartları, konfeti kodu, bayrak yolu → sırada robotların duyuları (sensörler) var.',
  sayfalar: [
    /* ---------------- 1 · Bayrak Taşıyan Robi ---------------- */
    {
      baslik: 'Bayrak Taşıyan Robi', emoji: '🎈', kisa: 'bayrağa giden yol',
      alt: '23 Nisan Ulusal Egemenlik ve Çocuk Bayramı · Robi bayrağa gidiyor',
      olustur(k, { yasKomut }) {
        dogrula(yasKomut(3).join('') === 'IS', '3 yaş komutları');
        const hucreBayrak = (X, Y, hu, c, r) => direkliBayrak(X + c * hu + hu * .3, Y + r * hu + hu * .22, hu * .3);
        /* 3 yaş: İLERİ, SAĞ — yolu izle */
        const hu3 = 15, X3 = 30, Y3 = 6.5; const y3 = C.calistir([0, 1], ['I', 'S']); dogrula(y3[2] + '' === '1,0', '3 yaş');
        let g3 = C.izgara({ x: X3, y: Y3, sut: 3, sat: 2, hucre: hu3, robot: { x: 0, y: 1 } }) + hucreBayrak(X3, Y3, hu3, 1, 0);
        g3 += C.kesik(`M${X3 + hu3 / 2},${Y3 + 1.5 * hu3 - 5} L${X3 + hu3 / 2},${Y3 + hu3 / 2} L${X3 + 1.5 * hu3 - 5},${Y3 + hu3 / 2}`, { kalin: 1.5 });
        g3 += bayrak(110, 9, 18, { cerceve: true }) + yz(123.5, 36, '23 Nisan', { boy: 4, renk: '#e30a17' }) + em(158, 14, '🎈', 9) + em(14, 30, '🎈', 9);
        /* 4 yaş: 3 kartlık kodu izle */
        const k4 = ['I', 'S', 'S'], hu4 = 10.5, X4 = 64, Y4 = (H - 3 * hu4) / 2; const y4 = C.calistir([0, 2], k4), s4 = y4[3];
        dogrula(icinde(y4, 5, 3) && s4 + '' === '2,1', '4 yaş');
        let g4 = kartlar(k4, 5, 8, 15, 2) + yz(30, 37, 'Kodu oku, yolu çiz', { boy: 2.8, renk: '#94a3b8' });
        g4 += C.izgara({ x: X4, y: Y4, sut: 5, sat: 3, hucre: hu4, robot: { x: 0, y: 2 } }) + hucreBayrak(X4, Y4, hu4, s4[0], s4[1]) + em(X4 + 3.5 * hu4, Y4 + .5 * hu4, '🎈', 6.5);
        g4 += bayrak(130, 12, 13, { cerceve: true }) + em(158, 30, '🎉', 9);
        /* 5 yaş: önce balon, sonra bayrak */
        const k5 = ['S', 'S', 'I', 'I', 'S'], hu5 = 9.6, X5 = 3, Y5 = (H - 4 * hu5) / 2, bal5 = [2, 3];
        const y5 = C.calistir([0, 3], k5), s5 = y5[5]; dogrula(icinde(y5, 6, 4) && y5[2] + '' === bal5 + '' && s5 + '' === '3,1', '5 yaş');
        let g5 = C.izgara({ x: X5, y: Y5, sut: 6, sat: 4, hucre: hu5, robot: { x: 0, y: 3 }, engeller: [{ x: 1, y: 2, ikon: 'agac' }, { x: 4, y: 2, ikon: 'agac' }] }) + em(X5 + 2.5 * hu5, Y5 + 3.5 * hu5, '🎈', 7.5) + hucreBayrak(X5, Y5, hu5, s5[0], s5[1]);
        g5 += yz(66, 7, '1) Robi → 🎈  2) 🎈 → bayrak', { boy: 2.8, hiza: 'start', renk: '#475569' }) + C.okKart('B', 66, 12, 11) + bosKart(5, 78.6, 12, 11, 1.4) + bayrak(140, 26, 10, { cerceve: true });
        /* 6 yaş: kortej yolu — davul, sonra bayrak; taşlara basma */
        const hu6 = 8.8, X6 = 3, Y6 = (H - 4 * hu6) / 2, davul = [2, 1], hed6 = [5, 0], tas6 = [[1, 2], [2, 2], [3, 1], [4, 2]];
        const ts = new Set(tas6.map(t => t + ''));
        const k6 = ['I', 'I', 'S', 'S', 'I', 'S', 'S', 'S'];
        const y6 = C.calistir([0, 3], k6); dogrula(icinde(y6, 6, 4) && y6.every(p => !ts.has(p + '')) && y6.some(p => p + '' === davul + '') && y6[y6.length - 1] + '' === hed6 + '', '6 yaş kortej');
        let g6 = C.izgara({ x: X6, y: Y6, sut: 6, sat: 4, hucre: hu6, robot: { x: 0, y: 3 }, engeller: tas6.map(t => ({ x: t[0], y: t[1], ikon: 'tas' })) }) + em(X6 + 2.5 * hu6, Y6 + 1.5 * hu6, '🥁', 7) + hucreBayrak(X6, Y6, hu6, hed6[0], hed6[1]);
        g6 += C.okKart('B', 60, 6, 10) + bosKart(8, 71.2, 6, 10, 1.1) + yz(62, 32, 'Kortej: önce davula uğra, sonra bayrağa!', { boy: 2.7, hiza: 'start', renk: '#475569' }) + yz(62, 38, 'Taşlara basma.', { boy: 2.7, hiza: 'start', renk: '#94a3b8' });
        return [
          B(3, 'Robi bayrağa gidiyor! Kesik çizginin üzerinden geç: önce İLERİ (yukarı), sonra SAĞ.', 'yön · ince motor', g3, 'İki adım: İLERİ (yukarı), SAĞ. Bayrağımızı birlikte inceleyin: kırmızı zemin, beyaz ay ve yıldız.'),
          B(4, 'Kodu oku: İLERİ (yukarı), SAĞ, SAĞ. Robi\'nin yolunu ızgaraya çiz, bayrağa ulaştır.', 'kod okuma · yol', g4, 'Robi bir kare yukarı, iki kare sağa gider ve bayrağa varır. Balon şaşırtmacadır.'),
          B(5, 'Robi önce balonu alacak, sonra bayrağa gidecek. Ağaçlara basmadan kodunu yaz.', 'planlama · kod yazma', g5, 'Bir cevap: ' + adlar(k5) + ' (İLERİ=yukarı). Ağaçlara basmayan başka doğru yollar da olabilir.'),
          B(6, 'Bayram korteji! Önce davula, sonra bayrağa git; taşlara basmadan kodu BAŞLAT\'tan sonra yaz.', 'planlama · engel', g6, 'Bir cevap: ' + adlar(k6) + '. İLERİ=yukarı. Davula uğrayıp taşa basmadan bayrağa varan her kod doğru.')
        ];
      }
    },
    /* ---------------- 2 · Robot Dans Kartları ---------------- */
    {
      baslik: 'Robot Dans Kartları', emoji: '💃', kisa: 'kartlarla dans et',
      alt: 'Bayram şenliği: kartlar dans adımı olur, kod müziğe uyar',
      olustur() {
        const nota = (x, y, s) => em(x, y, '🎵', s || 7);
        /* 3 yaş: dans kartlarını boya, dans et */
        let g3 = C.okKart('I', 30, 4, 22, { boya: true }) + C.okKart('S', 64, 4, 22, { boya: true }) + yz(41, 40.5, 'öne adım', { boy: 2.6, renk: '#475569' }) + yz(75, 40.5, 'sağa adım', { boy: 2.6, renk: '#475569' });
        g3 += `<g transform="rotate(-10 128 24)">${C.robot(128, 24, 26, {})}</g>` + nota(108, 10) + nota(150, 8) + nota(155, 34) + em(12, 22, '🎶', 9);
        /* 4 yaş: kendi 3 adımlı dansın */
        let g4 = cerceve(3, 2, 56, 40) + yz(31, 8, 'Seçebileceğin kartlar', { boy: 2.6, renk: '#64748b' }) + kartlar(['I', 'G', 'L', 'S'], 7, 12, 11.4, 1.6);
        g4 += yz(31, 36.5, 'her kart bir dans adımı', { boy: 2.4, renk: '#94a3b8' });
        g4 += yz(66, 8, 'Benim dansım:', { boy: 3, hiza: 'start', renk: '#db2777' }) + bosKart(3, 66, 12, 15, 2.5) + nota(130, 22, 8) + C.robot(152, 24, 18, {});
        /* 5 yaş: dans pistinde Robi nerede durur? */
        const k5 = ['I', 'S', 'G', 'G', 'L'], hu5 = 9.6, X5 = 96, Y5 = (H - 4 * hu5) / 2, b5 = [1, 1];
        const y5 = C.calistir(b5, k5), s5 = y5[5]; dogrula(icinde(y5, 5, 4) && s5 + '' === '1,2', '5 yaş dans');
        let g5 = C.okKart('B', 3, 10, 12) + kartlar(k5, 17, 10, 12, 1.4) + yz(46, 36, 'Robi dans ederek ilerliyor', { boy: 2.7, renk: '#94a3b8' });
        g5 += C.izgara({ x: X5, y: Y5, sut: 5, sat: 4, hucre: hu5, satranc: true, robot: { x: b5[0], y: b5[1] } }) + nota(150, 6, 6.5) + nota(158, 36, 6.5);
        /* 6 yaş: ayna dansı */
        const AYNA = { S: 'L', L: 'S', I: 'I', G: 'G' }, k6 = ['S', 'I', 'S', 'G', 'L'], ayna = k6.map(c => AYNA[c]);
        dogrula(ayna.join('') === 'LILGS', '6 yaş ayna');
        let g6 = yz(4, 7, 'Arkadaşımın dansı:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + kartlar(k6, 4, 9.5, 11, 1.3) + `<line x1="70" y1="3" x2="70" y2="41" stroke="#94a3b8" stroke-width=".8" stroke-dasharray="2 1.4"/>` + yz(70, 43.2, 'ayna', { boy: 2.4, renk: '#94a3b8' });
        g6 += yz(75, 7, 'Benim ayna dansım:', { boy: 2.8, hiza: 'start', renk: '#1e3a8a' }) + bosKart(5, 75, 9.5, 11, 1.3) + C.robot(34, 36, 10, {}) + C.robot(104, 36, 10, {}) + yz(52, 37.5, '↔', { boy: 5, renk: '#94a3b8' });
        g6 += cerceve(141, 6, 27, 32) + yz(154.5, 13, 'SAĞ ↔ SOL', { boy: 2.7, renk: '#1e3a8a' }) + yz(154.5, 21, 'değişir', { boy: 2.5, renk: '#64748b' }) + yz(154.5, 29, 'İLERİ, GERİ', { boy: 2.5, renk: '#1e3a8a' }) + yz(154.5, 34, 'aynı kalır', { boy: 2.5, renk: '#64748b' });
        return [
          B(3, 'Dans kartlarını doğru renge boya: İLERİ (yukarı) yeşil, SAĞ mavi. Sonra kartlara bakıp dans et!', 'renk · beden', g3, 'İLERİ (yukarı) kartında bir adım öne, SAĞ kartında bir adım sağa. Müzik açıp birlikte "robot dansı" yapın.'),
          B(4, 'Kendi dansını yap: soldaki kartlardan seç, 3 boş karta ok çiz. Sonra ailene oynat!', 'kod yazma · beden', g4, 'Her kod doğrudur. Çocuk kodunu okusun, siz robot olun; sonra yer değiştirin. İLERİ yukarı (öne), GERİ aşağı (geriye).'),
          B(5, 'Robi dans pistinde: BAŞLAT\'tan sonra kartları sırayla uygula. Dans bitince durduğu kareye X koy.', 'kod okuma · takip', g5, 'Kod: İLERİ (yukarı), SAĞ, GERİ (aşağı), GERİ, SOL. Robi başladığı karenin hemen altında durur.'),
          B(6, 'Ayna dansı: arkadaşın SAĞ yaparsa sen SOL yaparsın. Arkadaşının dansının ayna kodunu yaz.', 'dönüştürme · simetri', g6, 'Cevap: SOL, İLERİ (yukarı), SOL, GERİ (aşağı), SAĞ. Karşılıklı durup deneyin: ayna gibi görünüyor mu?')
        ];
      }
    },
    /* ---------------- 3 · Bayram Rengârenk ---------------- */
    {
      baslik: 'Bayram Rengârenk', emoji: '🎨', kisa: 'bayram boyaması',
      alt: '23 Nisan için boyuyoruz · özenle, sınırların içinde',
      olustur() {
        /* 3 yaş: Robi ve balonları */
        let g3 = C.robot(86, 27, 30, { boya: true }) + balon(42, 12, 7) + balon(130, 12, 7) + balon(150, 18, 6) + balon(22, 20, 6);
        g3 += `<path d="M42,20.3 Q60,26 72,24 M130,20.3 Q112,26 100,24" fill="none" stroke="#64748b" stroke-width=".4"/>`;
        /* 4 yaş: oka göre balon boya */
        const ren = { I: 'yeşil', S: 'mavi', G: 'kırmızı', L: 'sarı' }, b4 = ['S', 'I', 'G', 'I', 'L', 'S'];
        const okIc = (x, y, c, r) => `<g transform="translate(${f(x)},${f(y)}) rotate(${C.YON[c].aci})"><path d="M0,${f(-r * .6)} L${f(r * .45)},${f(-r * .05)} L${f(r * .16)},${f(-r * .05)} L${f(r * .16)},${f(r * .55)} L${f(-r * .16)},${f(r * .55)} L${f(-r * .16)},${f(-r * .05)} L${f(-r * .45)},${f(-r * .05)}Z" fill="#0f172a"/></g>`;
        let g4 = cerceve(3, 2, 46, 40) + ['I', 'S', 'G', 'L'].map((c, i) => C.okKart(c, 7 + (i % 2) * 21, 4 + Math.floor(i / 2) * 19, 9.5, { yazisiz: true }) + yz(24 + (i % 2) * 21 - 3, 11 + Math.floor(i / 2) * 19, '', {}) + yz(11.75 + (i % 2) * 21, 17.5 + Math.floor(i / 2) * 19, ren[c], { boy: 2.5, renk: '#475569' })).join('');
        b4.forEach((c, i) => { const x = 62 + i * 18.5, y = 13 + (i % 2) * 6; g4 += balon(x, y, 7, '#fff', okIc(x, y, c, 7)); });
        /* 5 yaş: bayrağımızı boya + flamalar */
        let g5 = `<line x1="14" y1="4" x2="14" y2="43" stroke="#64748b" stroke-width="1"/><circle cx="14" cy="3.6" r="1" fill="#facc15" stroke="#0f172a" stroke-width=".3"/>` + bayrak(14.4, 5, 24, { bos: true });
        g5 += `<path d="M66,6 Q117,16 168,6" fill="none" stroke="#64748b" stroke-width=".6"/>`;
        for (let i = 0; i < 6; i++) { const t = (i + .5) / 6, x = 66 + 102 * t, y = (1 - t) * (1 - t) * 6 + 2 * t * (1 - t) * 16 + t * t * 6; g5 += `<g transform="rotate(${(t - .5) * -12} ${f(x)} ${f(y)})">${bayrak(x - 6, y, 8, { bos: true })}</g>`; }
        g5 += yz(117, 38, 'Bayrağımızı ve flamaları boya', { boy: 2.8, renk: '#475569' });
        /* 6 yaş: bayram kartı tasarla — kenar desenini tamamla */
        let g6 = `<rect x="30" y="1.5" width="112" height="41" rx="3" fill="#fff" stroke="#0f172a" stroke-width=".7"/>`;
        const kenar = []; for (let i = 0; i < 14; i++) kenar.push([34 + i * 7.6, 5.3]); for (let i = 0; i < 14; i++) kenar.push([34 + i * 7.6, 38.7]);
        kenar.forEach(([x, y], i) => { const n = i % 14, ust = i < 14, dolu = ust && n < 6; const tip = n % 2 === 0 ? 'o' : 's'; g6 += tip === 'o' ? `<circle cx="${f(x + 1.5)}" cy="${f(y)}" r="2.2" fill="${dolu ? '#ef4444' : '#fff'}" stroke="${dolu ? '#0f172a' : '#94a3b8'}" stroke-width=".45"${dolu ? '' : ' stroke-dasharray="1 .7"'}/>` : `<path d="M${f(x + 1.5)},${f(y - 2.4)} L${f(x + 3.8)},${f(y + 1.8)} L${f(x - .8)},${f(y + 1.8)}Z" fill="${dolu ? '#facc15' : '#fff'}" stroke="${dolu ? '#0f172a' : '#94a3b8'}" stroke-width=".45"${dolu ? '' : ' stroke-dasharray="1 .7"'}/>`; });
        g6 += yz(86, 20, '23 Nisan', { boy: 5.4, renk: '#e30a17' }) + yz(86, 27, 'Kutlu olsun!', { boy: 3.2, renk: '#94a3b8' }) + yz(86, 33, '(ortaya resmini çiz)', { boy: 2.4, renk: '#94a3b8' });
        g6 += em(15, 20, '🖍️', 10) + C.robot(157, 25, 18, {});
        return [
          B(3, 'Robi bayram için balon aldı! Robi\'yi ve balonları istediğin renklere boya.', 'boyama · ince motor', g3, 'Renkleri kendisi seçsin. Boyarken çizgilerin içinde kalmaya çalışsın; taşarsa sorun değil, zamanla gelişir.'),
          B(4, 'Balonlardaki oka bak: yukarı ok yeşil, sağ ok mavi, aşağı ok kırmızı, sol ok sarı. Boya!', 'Tale-Bot renkleri · eşleme', g4, 'Soldan: mavi, yeşil, kırmızı, yeşil, sarı, mavi. Bunlar Tale-Bot\'un düğme renkleridir: İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı.'),
          B(5, 'Bayrağımızı boya: zemin kırmızı, ay ve yıldız beyaz kalsın. Flamaları da aynı özenle boya.', 'özen · boyama', g5, 'Ay ve yıldızın içini boyamadan beyaz bırakması dikkat ister. Bayrağımızın renklerini ve şeklini birlikte konuşun.'),
          B(6, 'Bayram kartı tasarla: kenardaki deseni sürdürerek tamamla, ortaya kendi bayram resmini çiz.', 'desen · tasarım', g6, 'Kenar deseni: kırmızı daire, sarı üçgen, sırayla. Ortaya ne çizeceğine o karar versin; kartı bir büyüğüne hediye edebilir.')
        ];
      }
    },
    /* ---------------- 4 · Çocuklar El Ele ---------------- */
    {
      baslik: 'Çocuklar El Ele', emoji: '🤝', kisa: 'dünya çocukları bir arada',
      alt: '23 Nisan, dünya çocuklarının da bayramı · el ele, birlikte',
      olustur() {
        /* 3 yaş: el ele 5 çocuk */
        let g3 = '';
        for (let i = 0; i < 5; i++) { const x = 26 + i * 30; g3 += cocuk(x, 22, 30, { kolBoy: 12 }); }
        g3 += C.ikon('kalp', 11, 14, 8, { boya: true }) + C.ikon('kalp', 161, 14, 8, { boya: true }) + `<path d="M8,40.5 L164,40.5" stroke="#cbd5e1" stroke-width=".5"/>`;
        /* 4 yaş: kâğıttan el ele çocuk zinciri kalıbı */
        const kx = 6, ky = 3, kw = 46, kh = 38;
        let g4 = `<rect x="${kx}" y="${ky}" width="${kw}" height="${kh}" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + C.kesik(`M${kx + kw},${ky + 8} L${kx + kw},${ky + kh}`, { kalin: .1, renk: '#fff' });
        const yarim = `M${kx + kw},${ky + 4} L${kx + kw - 4},${ky + 4.5} Q${kx + kw - 9},${ky + 5} ${kx + kw - 9},${ky + 10} Q${kx + kw - 9},${ky + 14.5} ${kx + kw - 5},${ky + 15} L${kx + kw - 9},${ky + 17} L${kx},${ky + 17} L${kx},${ky + 21} L${kx + kw - 12},${ky + 21} L${kx + kw - 13},${ky + 33} L${kx + kw - 9},${ky + 33} L${kx + kw - 6},${ky + 25} L${kx + kw - 3},${ky + 25} L${kx + kw - 3},${ky + kh - 1} L${kx + kw},${ky + kh - 1}`;
        g4 += C.kesik(yarim, { kalin: .8, renk: '#0f172a' }) + `<line x1="${kx + kw}" y1="${ky}" x2="${kx + kw}" y2="${ky + kh}" stroke="#db2777" stroke-width=".7" stroke-dasharray="3 1 .6 1"/>` + yz(kx + kw - 2, ky + kh + 3.6, 'katla', { boy: 2.4, renk: '#db2777' }) + em(kx + 6, ky + 30, '✂️', 7);
        [['1', 'Kâğıdı akordeon gibi katla'], ['2', 'Kalıbı en üstteki kata çiz'], ['3', 'Kesik çizgiden kes'], ['4', 'Aç: çocuklar el ele!']].forEach(([n, t], i) => { const y = 7 + i * 9.5; g4 += `<circle cx="62" cy="${y}" r="2.8" fill="#db2777"/>` + yz(62, y + 1.1, n, { boy: 3, renk: '#fff' }) + yz(67, y + 1.1, t, { boy: 3, hiza: 'start' }); });
        for (let i = 0; i < 3; i++) g4 += cocuk(134 + i * 14, 24, 14, { kolBoy: 7 });
        /* 5 yaş: Robi dostluk kartı götürüyor */
        const k5a = ['S', 'S', 'I'], k5b = ['S', 'S', 'I'], hu5 = 9.6, X5 = 3, Y5 = (H - 4 * hu5) / 2;
        const p1 = C.calistir([0, 3], k5a).pop(), p2 = C.calistir(p1, k5b).pop();
        dogrula(p1 + '' === '2,2' && p2 + '' === '4,1', '5 yaş dostluk');
        const mx = c => X5 + c * hu5 + hu5 / 2, my = r => Y5 + r * hu5 + hu5 / 2;
        let g5 = C.izgara({ x: X5, y: Y5, sut: 6, sat: 4, hucre: hu5, robot: { x: 0, y: 3 } }) + [[p1, 1], [p2, 2]].map(([p, n]) => cocuk(mx(p[0]), my(p[1]) + 1.2, 9.6, { kolBoy: 5 }) + `<circle cx="${f(mx(p[0]) + 3.6)}" cy="${f(my(p[1]) - 3.4)}" r="1.8" fill="#7c3aed"/>` + yz(mx(p[0]) + 3.6, my(p[1]) - 2.45, String(n), { boy: 2.5, renk: '#fff' })).join('') + em(mx(0) + 3.4, my(3) - 3.4, '💌', 4.6);
        g5 += yz(66, 7, '1) Robi → 1. çocuk', { boy: 2.8, hiza: 'start', renk: '#475569' }) + bosKart(3, 66, 9, 10, 1.3) + yz(66, 27, '2) 1. çocuk → 2. çocuk', { boy: 2.8, hiza: 'start', renk: '#475569' }) + bosKart(3, 66, 29, 10, 1.3);
        g5 += em(140, 22, '💌', 12) + yz(140, 36, 'dostluk kartı', { boy: 2.6, renk: '#64748b' });
        /* 6 yaş: top kimde? */
        let g6 = '';
        for (let i = 0; i < 6; i++) { const x = 14 + i * 18; g6 += cocuk(x, 14, 16, { kolBoy: 6 }) + yz(x, 30, String(i + 1), { boy: 3, renk: '#1e3a8a' }); }
        g6 += em(14 + 2 * 18, 2.8, '⚽', 5.4);
        const kod6 = ['S', 'S', 'L', 'S']; let poz = 3; kod6.forEach(c => { poz += c === 'S' ? 1 : -1; }); dogrula(poz === 5, '6 yaş top');
        g6 += yz(4, 37.5, 'Top 3\'te:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + kartlar(kod6, 20, 33, 7, .8) + yz(53, 37.5, '→ kimde?', { boy: 2.7, hiza: 'start', renk: '#475569' }) + sayiKutu(72, 36.4, 7);
        g6 += cerceve(118, 3, 50, 38) + yz(143, 9, 'Topu 5\'ten 1\'e', { boy: 2.7, renk: '#1e3a8a' }) + yz(143, 14, 'götüren kodu yaz:', { boy: 2.7, renk: '#1e3a8a' }) + bosKart(4, 121, 19, 10, 1.6);
        return [
          B(3, 'Çocuklar el ele bayram kutluyor! Her çocuğu sevdiğin renklere boya.', 'boyama · birlikte', g3, 'Her çocuğu farklı boyayabilir. "Arkadaşlarınla el ele ne oyunlar oynarsın?" diye sohbet edin.'),
          B(4, 'Kâğıttan el ele çocuklar yapalım: kâğıdı katla, kalıbı çiz, kes ve aç!', 'kes-katla · ince motor', g4, 'Makası bir büyük kullansın. Kâğıdı 4 kez akordeon katlayın; eller katlama çizgisine değmeli ki açınca çocuklar el ele dursun.'),
          B(5, 'Robi dostluk kartı götürüyor: önce 1. çocuğa, sonra 2. çocuğa. İki parçanın kodunu yaz.', 'planlama · kod yazma', g5, 'Cevap: 1) SAĞ, SAĞ, İLERİ (yukarı) · 2) SAĞ, SAĞ, İLERİ. İki parça aynı kod! Bunu fark ederse tebrik edin.'),
          B(6, 'Top 3 numaralı çocukta. Kodla top sağa ya da sola geçer: top kimde biter? Sonra kendi kodunu yaz.', 'kod okuma · konum', g6, 'Cevap: 5 numaralı çocuk. 5\'ten 1\'e kod: SOL, SOL, SOL, SOL. Ailece sıraya dizilip topla oynayın.')
        ];
      }
    },
    /* ---------------- 5 · Konfeti Kodu ---------------- */
    {
      baslik: 'Konfeti Kodu', emoji: '🎉', kisa: 'kod sırasıyla renkler',
      alt: 'Her kartın rengi bir konfeti rengi · kodu sırayla oku, boya',
      olustur() {
        const R = { I: '#16a34a', G: '#dc2626', L: '#facc15', S: '#2563eb' }, RAD = { I: 'yeşil', G: 'kırmızı', L: 'sarı', S: 'mavi' };
        /* 3 yaş: iki kart, iki konfeti */
        let g3 = em(14, 22, '🎉', 14);
        [['I', 1], ['S', 0]].forEach(([c, tip], i) => { const x = 50 + i * 50; g3 += C.okKart(c, x - 9, 2, 18) + `<line x1="${x}" y1="26" x2="${x}" y2="29" stroke="#94a3b8" stroke-width=".6"/>` + konfeti(x, 35.5, 5.6, tip, { ok: c }); });
        g3 += C.robot(152, 26, 20, {});
        /* 4 yaş: 3 kartlık kod → 3 konfeti sırayla */
        const k4 = ['I', 'G', 'S'];
        let g4 = kartlar(k4, 6, 6, 14, 2) + yz(30, 37, 'kod', { boy: 2.8, renk: '#94a3b8' }) + `<path d="M62,22 L72,22" stroke="#94a3b8" stroke-width="1"/><path d="M70,20 L72.4,22 L70,24" fill="none" stroke="#94a3b8" stroke-width="1"/>`;
        g4 += `<path d="M78,22 Q118,8 162,22" fill="none" stroke="#64748b" stroke-width=".6"/>` + [0, 2, 1].map((tip, i) => { const x = 92 + i * 27; return konfeti(x, 22 - (i === 1 ? 4.6 : 0), 6, tip, {}) + yz(x, 35, (i + 1) + '.', { boy: 3, renk: '#475569' }); }).join('');
        /* 5 yaş: Robi her durduğu kareye konfeti bırakır */
        const k5 = ['S', 'I', 'I', 'S', 'G'], hu5 = 9.6, X5 = 86, Y5 = (H - 4 * hu5) / 2, b5 = [0, 3];
        const y5 = C.calistir(b5, k5); dogrula(icinde(y5, 6, 4) && new Set(y5.map(p => p + '')).size === 6, '5 yaş konfeti');
        let g5 = C.okKart('B', 3, 10, 12) + kartlar(k5, 17, 10, 12, 1.4) + yz(46, 36, 'Her kartın rengi = bıraktığı konfeti', { boy: 2.6, renk: '#94a3b8' });
        g5 += C.izgara({ x: X5, y: Y5, sut: 6, sat: 4, hucre: hu5, robot: { x: b5[0], y: b5[1] } });
        const cev5 = y5.slice(1).map((p, i) => `(${p[0] + 1}. sütun, ${p[1] + 1}. satır) ${RAD[k5[i]]}`);
        /* 6 yaş: konfeti izinden kodu yaz */
        const k6 = ['I', 'S', 'S', 'I', 'L', 'I', 'S'], hu6 = 8.8, X6 = 3, Y6 = (H - 4 * hu6) / 2, b6 = [0, 3];
        const y6 = C.calistir(b6, k6); dogrula(icinde(y6, 5, 4) && new Set(y6.map(p => p + '')).size === 8, '6 yaş konfeti izi');
        let g6 = C.izgara({ x: X6, y: Y6, sut: 5, sat: 4, hucre: hu6, robot: { x: b6[0], y: b6[1] } });
        y6.slice(1).forEach((p, i) => { g6 += konfeti(X6 + p[0] * hu6 + hu6 / 2, Y6 + p[1] * hu6 + hu6 / 2, 3, i % 3, { no: i + 1 }); });
        g6 += C.okKart('B', 53, 8, 10) + bosKart(7, 64.2, 8, 10, 1.1) + yz(55, 30, 'Konfetileri 1\'den 7\'ye izle; her adımın kartını yaz,', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(55, 35.5, 'sonra konfetiyi o kartın rengine boya.', { boy: 2.6, hiza: 'start', renk: '#475569' });
        return [
          B(3, 'Her konfeti, üstündeki kartın renginde olacak. İki konfetiyi kartlara bakarak boya.', 'renk eşleme · kart', g3, 'Cevap: soldaki yeşil (İLERİ (yukarı) kartı), sağdaki mavi (SAĞ kartı). Konfetinin içindeki ok da ipucu.'),
          B(4, 'Kodu sırayla oku: 1. kartın rengi 1. konfetiye, 2. kart 2. konfetiye… Üç konfetiyi boya.', 'sıra · renk kodu', g4, 'Cevap: 1. yeşil (İLERİ (yukarı)), 2. kırmızı (GERİ (aşağı)), 3. mavi (SAĞ). Kod sırası = konfeti sırası.'),
          B(5, 'Robi her kartta bir kare gider ve oraya kartın renginde konfeti bırakır. Kareleri boya!', 'kod okuma · renk', g5, 'Robi sırayla: sağa mavi, yukarı yeşil, yukarı yeşil, sağa mavi, aşağı kırmızı. 5 kare boyanır; başladığı kare boş kalır.'),
          B(6, 'Konfeti izi Robi\'nin yolu! Numaraları izle, kodu yaz; her konfetiyi kartın rengine boya.', 'tersine kod · renk', g6, 'Kod: ' + adlar(k6) + '. Renkler: yeşil, mavi, mavi, yeşil, sarı, yeşil, mavi. İLERİ=yukarı.')
        ];
      }
    }
  ]
};

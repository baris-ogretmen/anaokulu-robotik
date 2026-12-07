'use strict';
/* Konu 3 · Ok kartlarıyla yol bulma (Sürüm 16 konu modülü) — harita okları: Robi hep yukarı bakar */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k03 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const AD = { I: 'İLERİ (yukarı)', G: 'GERİ (aşağı)', S: 'SAĞ', L: 'SOL' };
const kisa = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' };
const kodYaz = k => k.map(c => kisa[c]).join(', ');
const son = (bas, k) => { const y = C.calistir(bas, k); return y[y.length - 1]; };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const kumlu = g => g.replace(/fill="#fff" stroke="#64748b"/g, 'fill="#fef3c7" stroke="#d6b26e"');
const hucreEm = (X, Y, hu, c, r, ch, s) => em(X + c * hu + hu / 2, Y + r * hu + hu / 2, ch, s || hu * .66);
const kesCer = (x, y, w, h) => C.kesik(`M${f(x)},${f(y)} h${f(w)} v${f(h)} h${f(-w)}Z`, { kalin: .55 });
const yapistir = (x, y, n, s, ara) => { let g = ''; for (let i = 0; i < n; i++) g += `<rect x="${f(x + i * (s + ara))}" y="${f(y)}" width="${f(s)}" height="${f(s * 1.28)}" rx="${f(s * .16)}" fill="#f1f5f9" stroke="#94a3b8" stroke-width=".45"/>` + yz(x + i * (s + ara) + s / 2, y + s * .8, String(i + 1), { boy: s * .34, renk: '#cbd5e1' }); return g; };
/* Kontur ok (renksiz; çocuk okur ve boyar) */
const okIsaret = (x, y, s, yon) => `<g transform="translate(${f(x)},${f(y)}) rotate(${C.YON[yon].aci}) scale(${f(s / 10)})"><path d="M0,-4 L3.4,-.4 L1.3,-.4 L1.3,4 L-1.3,4 L-1.3,-.4 L-3.4,-.4Z" fill="#fff" stroke="#0f172a" stroke-width=".55" stroke-linejoin="round"/></g>`;
/* Mini hareket resmi: 3×3 ızgara, Robi ortada, hedef komşu karede */
function hareket(x, y, hu, yon) {
  const d = C.YON[yon], bx = 1, by = 1;
  let g = C.izgara({ x, y, sut: 3, sat: 3, hucre: hu, robot: { x: bx, y: by } });
  const cx = x + hu * 1.5, cy = y + hu * 1.5;
  g += `<path d="M${f(cx + d.dx * hu * .35)},${f(cy + d.dy * hu * .35)} L${f(cx + d.dx * hu * .8)},${f(cy + d.dy * hu * .8)}" stroke="#0f172a" stroke-width=".5" stroke-dasharray="1 .6"/>` + C.ikon('yildiz', cx + d.dx * hu, cy + d.dy * hu, hu * .62, {});
  return g;
}

module.exports = {
  kopru: 'Sağımızı, solumuzu, önümüzü ve arkamızı tanıdık → bu hafta ok kartlarını okuyup kartları takip ederek yol buluyoruz → sonra kendimiz robot olup komut alacağız.',
  sayfalar: [
    /* 1 · Ok Sözlüğüm */
    {
      baslik: 'Ok Sözlüğüm', emoji: '📖', kisa: 'ok ↔ hareket eşle', alt: 'Her ok kartı bir hareket demektir. Kartla hareketi buluşturalım.',
      olustur() {
        // 3 yaş: İLERİ/GERİ ↔ şerit resmi (kesik yol hazır)
        const serit = (x, y, hu, yon) => { const by = yon === 'I' ? 1 : 0; return C.izgara({ x, y, sut: 1, sat: 2, hucre: hu, robot: { x: 0, y: by } }) + C.ikon('yildiz', x + hu / 2, y + (1 - by) * hu + hu / 2, hu * .6, {}); };
        let g3 = C.okKart('I', 20, 1, 15, {}) + C.okKart('G', 20, 23.5, 15, {});
        g3 += Z.kesEgri(38, 10, 120, 32, 1.4) + C.basla(38, 10, 1.6) + Z.kesEgri(38, 33, 120, 10, 1.4) + C.basla(38, 33, 1.6);
        g3 += serit(126, 1, 10, 'G').replace(/<g/, '<g') ;
        g3 = C.okKart('I', 20, 1, 15, {}) + C.okKart('G', 20, 23.5, 15, {}) + Z.kesEgri(38, 10.6, 118, 33, 1.4) + C.basla(38, 10.6, 1.6) + Z.kesEgri(38, 33, 118, 10.6, 1.4) + C.basla(38, 33, 1.6);
        g3 += `<g transform="translate(0,0)">${serit(124, .6, 10.6, 'G')}</g>` + `<g transform="translate(26,0)">${serit(124, .6, 10.6, 'I')}</g>`;
        // 4 yaş: 3 kart ↔ 3 resim (karışık)
        const k4 = ['I', 'G', 'S'], r4 = ['S', 'I', 'G'];
        let g4 = '';
        k4.forEach((c, i) => { const y = 1 + i * 14.4; g4 += C.okKart(c, 22, y, 10.4, {}) + Z.nokta(38, y + 6.6); });
        r4.forEach((c, j) => { const y = 1 + j * 14.4; g4 += Z.nokta(122, y + 6.6) + hareket(128, y, 4.4, c); });
        // 5 yaş: 4 kart üstte ↔ 4 resim altta
        const k5 = ['L', 'I', 'S', 'G'], r5 = ['G', 'L', 'I', 'S'];
        let g5 = '';
        k5.forEach((c, i) => { const x = 22 + i * 43; g5 += C.okKart(c, x - 6, .5, 12, {}) + Z.nokta(x, 18.6); });
        r5.forEach((c, j) => { const x = 22 + j * 43; g5 += Z.nokta(x, 22.4) + hareket(x - 10.5, 24, 7, c); });
        // 6 yaş: iki kartlık sözlük: hedefi işaretle
        const ciftler = [['I', 'S'], ['G', 'L'], ['L', 'I'], ['S', 'G']];
        let g6 = '';
        const cev6 = ciftler.map(k => son([1, 1], k));
        kontrol(cev6.map(p => p.join('')).join() === '20,02,00,22', 'ok sözlüğü 6 yaş');
        ciftler.forEach((k, i) => { const x = 4 + i * 42.5; g6 += C.izgara({ x, y: 4, sut: 3, sat: 3, hucre: 9.6, robot: { x: 1, y: 1 } }) + k.map((c, j) => C.okKart(c, x + 30 + 0, 4 + j * 14, 10, { yazisiz: true })).join(''); });
        const yer = p => (p[1] === 0 ? 'üst' : 'alt') + (p[0] === 0 ? '-sol' : '-sağ');
        return [
          B(3, 'Kart ne diyor? Ok kartından aynı hareketi yapan resme giden yolun üzerinden geç.', 'ok okuma · ince motor', g3, 'İLERİ (yukarı) kartı yıldızı yukarıda olan resme, GERİ (aşağı) kartı yıldızı aşağıda olan resme gider.'),
          B(4, 'Her ok kartını, Robi\'nin aynı yöne gittiği resimle çizgiyle eşle.', 'ok okuma · eşleştirme', g4, 'Cevap: İLERİ (yukarı) → 2. resim, GERİ (aşağı) → 3. resim, SAĞ → 1. resim. Yıldızın Robi\'ye göre yerine baksın.'),
          B(5, 'Üstteki dört kartı, alttaki doğru hareket resmiyle çizgiyle birleştir.', 'dört yön · eşleştirme', g5, 'Cevap: SOL → 2., İLERİ (yukarı) → 3., SAĞ → 4., GERİ (aşağı) → 1. resim. Haritada Robi hep yukarı bakar.'),
          B(6, 'İki kart art arda! Robi kartları yapınca nereye varır? O kareye yıldız çiz.', 'iki adım · zihinde canlandırma', g6, 'Cevap: 1. ' + yer(cev6[0]) + ' köşe, 2. ' + yer(cev6[1]) + ', 3. ' + yer(cev6[2]) + ', 4. ' + yer(cev6[3]) + ' köşe. Robi ortadan başlar, üstteki kart önce.')
        ];
      }
    },
    /* 2 · Hazine Haritası */
    {
      baslik: 'Hazine Haritası', emoji: '🗺️', kisa: 'kartları takip et', alt: 'Kartları sırayla takip et: Robi hangi sandığa ulaşıyor?',
      olustur() {
        const harita = (o, kod, sandiklar, ekstra) => {
          const bas = [o.robot.x, o.robot.y], hedef = son(bas, kod);
          kontrol(sandiklar.some(s => ayni(s, hedef)), 'hazine hedefi sandıkta olmalı');
          kontrol(C.calistir(bas, kod).every(p => p[0] >= 0 && p[1] >= 0 && p[0] < o.sut && p[1] < o.sat), 'hazine yolu ızgara içinde');
          return { g: kumlu(C.izgara(Object.assign({}, o, { ikonlar: sandiklar.map(s => ({ x: s[0], y: s[1], ikon: 'sandik' })) }))) + (ekstra || ''), hedef };
        };
        // 3 yaş
        const h3 = harita({ x: 40, y: 3, sut: 3, sat: 3, hucre: 12.6, robot: { x: 1, y: 2 } }, ['I', 'I'], [[1, 0], [0, 1], [2, 2]], hucreEm(40, 3, 12.6, 2, 0, '🌴', 8));
        const g3 = h3.g + C.okKart('I', 104, 4, 16, {}) + C.okKart('I', 124, 4, 16, {}) + etk(122, 32, 'önce 1. kart, sonra 2. kart', { boy: 2.6 });
        // 4 yaş
        const k4 = ['S', 'I', 'I'];
        const h4 = harita({ x: 30, y: 2.8, sut: 4, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } }, k4, [[1, 1], [3, 3], [3, 0]], hucreEm(30, 2.8, 9.6, 2, 2, '🌴', 6.4));
        const g4 = h4.g + k4.map((c, i) => C.okKart(c, 84 + i * 18, 10, 14, {})).join('');
        // 5 yaş
        const k5 = ['S', 'S', 'I', 'I', 'L'];
        const h5 = harita({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } }, k5, [[1, 1], [3, 1], [5, 3]], hucreEm(4, 2.8, 9.6, 4, 2, '🌴', 6.4) + hucreEm(4, 2.8, 9.6, 0, 0, '🦜', 6.4));
        const g5 = h5.g + k5.map((c, i) => C.okKart(c, 70 + i * 20, 9, 15, {})).join('') + yz(70, 37, 'Hazineye X koy!', { boy: 3, hiza: 'start', renk: '#5b21b6' });
        // 6 yaş: altınları say
        const k6 = ['I', 'S', 'S', 'I', 'I', 'S', 'S', 'G'], bas6 = [0, 3];
        const yol6 = C.calistir(bas6, k6), hu6 = 9.4, X6 = 3, Y6 = 3;
        const altin = [[1, 2], [2, 0], [4, 0], [5, 3], [6, 1], [7, 2]];
        const toplanan = altin.filter(a => yol6.some(p => ayni(p, a))).length;
        kontrol(toplanan === 3, 'altın sayısı 3 olmalı');
        let g6 = harita({ x: X6, y: Y6, sut: 8, sat: 4, hucre: hu6, robot: { x: 0, y: 3 } }, k6, [[4, 1], [6, 3]]).g;
        altin.forEach(([c, r]) => { g6 += hucreEm(X6, Y6, hu6, c, r, '🪙', 6); });
        g6 += k6.map((c, i) => C.okKart(c, 82 + (i % 4) * 11, 3 + Math.floor(i / 4) * 14.5, 9.6, {})).join('') + etk(150, 10, 'altın:', { boy: 2.8 }) + C.kutu(144, 13, 12, 9, { kesik: 1 }) + etk(150, 32, 'hazine: X', { boy: 2.8 });
        return [
          B(3, 'Kartları sırayla takip et. Robi hangi sandığa ulaşıyor? O sandığı boya.', 'kart takibi · iki adım', g3, 'Cevap: en üstteki sandık. Parmağını Robi\'nin üstüne koyup her kartta bir kare İLERİ (yukarı) yürütsün.'),
          B(4, 'Üç kartı sırayla takip et, parmağınla yürü. Hazineli sandığa X koy.', 'kart takibi · üç adım', g4, 'Cevap: SAĞ, İLERİ (yukarı), İLERİ → soldan 2., yukarıdan 2. karedeki sandık. Kartları parmakla tek tek gösterin.'),
          B(5, 'Beş kartı sırayla takip et; Robi\'nin yolunu çiz, hazineye X koy.', 'kod okuma · yol çizme', g5, 'Cevap: SAĞ, SAĞ, İLERİ (yukarı), İLERİ, SOL → soldan 2., yukarıdan 2. kare. Son kart SOL: sola bir kare.'),
          B(6, 'Kartları sırayla takip et, yolu çiz. Yolda kaç altın topladın? Hazine nerede?', 'kod okuma · sayma', g6, 'Cevap: 3 altın; hazine soldan 5., yukarıdan 2. karede. Kod: ' + kodYaz(k6).replace('İLERİ', 'İLERİ (yukarı)').replace('GERİ', 'GERİ (aşağı)') + '.')
        ];
      }
    },
    /* 3 · Okları Kes, Yolu Diz */
    {
      baslik: 'Okları Kes, Yolu Diz', emoji: '✂️', kisa: 'kes, yapıştır', alt: 'Kartları kes, doğru sırayla şeride yapıştır: Robi hedefe varsın.',
      olustur() {
        const kesKartlar = (x, y, kartlar, s, ara) => { const w = kartlar.length * (s + ara) + ara, h = s * 1.28 + ara * 2; return kesCer(x, y, w, h) + em(x - 2.6, y + 1, '✂️', 6) + kartlar.map((c, i) => C.okKart(c, x + ara + i * (s + ara), y + ara, s, {})).join('') + kartlar.slice(1).map((c, i) => C.kesik(`M${f(x + ara / 2 + (i + 1) * (s + ara))},${f(y)} v${f(h)}`, { kalin: .45 })).join(''); };
        // 3 yaş
        let g3 = C.izgara({ x: 14, y: 3, sut: 1, sat: 2, hucre: 18, robot: { x: 0, y: 1 }, ikonlar: [{ x: 0, y: 0, ikon: 'elma' }] });
        g3 += yz(58, 9, 'yapıştır:', { boy: 3, renk: '#64748b' }) + yapistir(50, 13, 1, 18, 0) + kesKartlar(98, 7, ['G', 'I'], 18, 4);
        kontrol(ayni(son([0, 1], ['I']), [0, 0]), 'kes 3 yaş');
        // 4 yaş
        const c4 = ['S', 'I', 'I'];
        kontrol(ayni(son([0, 2], c4), [1, 0]), 'kes 4 yaş');
        let g4 = C.izgara({ x: 3, y: 3, sut: 3, sat: 3, hucre: 12.6, robot: { x: 0, y: 2 }, hedef: { x: 1, y: 0, ikon: 'ev' } });
        g4 += yz(44, 7, 'yapıştır:', { boy: 2.8, renk: '#64748b', hiza: 'start' }) + yapistir(44, 10, 3, 12, 2) + kesKartlar(98, 8, ['I', 'G', 'S', 'I'], 12, 3);
        // 5 yaş
        const c5 = ['I', 'I', 'S', 'S', 'S'], tas5 = [[1, 3], [1, 2]];
        const y5 = C.calistir([0, 3], c5);
        kontrol(ayni(y5[5], [3, 1]) && !y5.some(p => tas5.some(t => ayni(t, p))), 'kes 5 yaş');
        let g5 = C.izgara({ x: 3, y: 3, sut: 4, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, hedef: { x: 3, y: 1, ikon: 'kupa' }, engeller: tas5.map(t => ({ x: t[0], y: t[1] })) });
        g5 += yapistir(48, 3, 5, 11, 2) + kesKartlar(48, 22, ['S', 'I', 'S', 'S', 'I'], 11, 2.6);
        // 6 yaş: iki fazla kart
        const c6 = ['I', 'I', 'S', 'S', 'I', 'S'], tas6 = [[1, 3], [1, 2], [3, 1]];
        const y6 = C.calistir([0, 3], c6);
        kontrol(ayni(y6[6], [3, 0]) && !y6.some(p => tas6.some(t => ayni(t, p))), 'kes 6 yaş');
        let g6 = C.izgara({ x: 2, y: 3, sut: 5, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, hedef: { x: 3, y: 0, ikon: 'bayrak' }, engeller: tas6.map(t => ({ x: t[0], y: t[1] })) });
        g6 += yapistir(54, 2, 6, 10, 2.6) + kesKartlar(54, 20, ['S', 'G', 'I', 'S', 'L', 'I', 'S', 'I'], 10, 2.2);
        return [
          B(3, 'Robi elmaya gitsin! Doğru kartı kes, boş kutuya yapıştır.', 'kart seçme · kesme', g3, 'Cevap: İLERİ (yukarı) kartı. GERİ (aşağı) kartı artar. Makası bir büyük kullansın; çocuk kartı seçip yapıştırsın.'),
          B(4, 'Robi evine gitsin. Kartları kes, doğru sırayla yapıştır. Bir kart fazla!', 'sıralama · kesme', g4, 'Cevap: SAĞ, İLERİ (yukarı), İLERİ. GERİ (aşağı) kartı fazla. Makası bir büyük kullansın.'),
          B(5, 'Robi kupaya gitsin ama taşlara basmasın. Kartları kes, sırayla yapıştır.', 'planlama · engel', g5, 'Cevap: İLERİ (yukarı), İLERİ, SAĞ, SAĞ, SAĞ. Önce SAĞ derse taşa çarpar. Makası bir büyük kullansın.'),
          B(6, 'Bayrağa giden 6 kartı seç, kes ve sırayla yapıştır. İki kart fazla, taşlara dikkat!', 'planlama · ayıklama', g6, 'Örnek: İLERİ (yukarı), İLERİ, SAĞ, SAĞ, İLERİ, SAĞ. Taşa basmayan başka sıra da doğru. GERİ (aşağı) ve SOL fazla. Makası bir büyük kullansın.')
        ];
      }
    },
    /* 4 · Arkadaşıma Yol Tarifi */
    {
      baslik: 'Arkadaşıma Yol Tarifi', emoji: '🧭', kisa: 'kartları sen çiz', alt: 'Arkadaşına yol tarif et: boş kartlara okları sen çiz.',
      olustur() {
        const bosKart = (x, y, s, izYon) => C.okKart('I', x, y, s, { bos: true }) + (izYon ? `<g transform="translate(${f(x + s / 2)},${f(y + s / 2)}) rotate(${C.YON[izYon].aci})">${C.kesik(`M0,${f(s * .3)} L0,${f(-s * .3)} M${f(-s * .22)},${f(-s * .08)} L0,${f(-s * .3)} L${f(s * .22)},${f(-s * .08)}`, { kalin: .8 })}</g>` : '');
        // 3 yaş: iki küçük sahne, kesik oku izle
        const sahne3 = (x, ust, alt, yon) => C.izgara({ x, y: 3, sut: 1, sat: 2, hucre: 18, ikonlar: [{ x: 0, y: 0, ikon: ust }, { x: 0, y: 1, ikon: alt }] }) + bosKart(x + 24, 9, 20, yon);
        const g3 = sahne3(14, 'havuc', 'tavsan', 'I') + Z.ayrac(86) + sahne3(100, 'kedi', 'balik', 'I').replace('', '');
        // 4 yaş
        const k4 = ['S', 'S', 'I'];
        kontrol(ayni(son([0, 2], k4), [2, 1]), 'tarif 4 yaş');
        const g4 = C.izgara({ x: 8, y: 3, sut: 3, sat: 3, hucre: 12.6, ikonlar: [{ x: 0, y: 2, ikon: 'kedi' }, { x: 2, y: 1, ikon: 'kopek' }] }) + [0, 1, 2].map(i => bosKart(66 + i * 24, 8, 18)).join('') + etk(100, 40, 'kedi → köpek arkadaşı', { boy: 2.8 });
        // 5 yaş
        const k5 = ['I', 'I', 'S', 'S'];
        kontrol(ayni(son([0, 3], k5), [2, 1]), 'tarif 5 yaş');
        const g5 = C.izgara({ x: 4, y: 2.8, sut: 5, sat: 4, hucre: 9.6, ikonlar: [{ x: 0, y: 3, ikon: 'tavsan' }, { x: 2, y: 1, ikon: 'ev' }], engeller: [{ x: 1, y: 3 }, { x: 1, y: 2 }] }) + [0, 1, 2, 3].map(i => bosKart(60 + i * 26, 7, 20)).join('') + etk(112, 40, 'tavşan → evi (taşlara basmadan)', { boy: 2.8 });
        // 6 yaş: iki karakter buluşuyor
        const kus = ['S', 'S', 'S', 'G'], tav = ['L', 'L', 'I', 'I'];
        kontrol(ayni(son([0, 0], kus), [3, 1]) && ayni(son([5, 3], tav), [3, 1]), 'tarif 6 yaş');
        let g6 = C.izgara({ x: 3, y: 3, sut: 6, sat: 4, hucre: 9.4, ikonlar: [{ x: 0, y: 0, ikon: 'kus' }, { x: 5, y: 3, ikon: 'tavsan' }, { x: 3, y: 1, ikon: 'cicek' }] });
        g6 += C.ikon('kus', 70, 9.5, 8, {}) + [0, 1, 2, 3].map(i => bosKart(78 + i * 15, 2.5, 12)).join('') + C.ikon('tavsan', 70, 31, 8, {}) + [0, 1, 2, 3].map(i => bosKart(78 + i * 15, 24, 12)).join('');
        return [
          B(3, 'Tavşan havuca, balık kediye gitsin! Boş kartlardaki kesik okun üzerinden geç.', 'ok çizme · ince motor', g3, 'İki kart da İLERİ (yukarı): hem tavşan hem balık bir kare yukarı gider. Ok çizerken "İLERİ!" diye söylesin.'),
          B(4, 'Kedi, köpek arkadaşına gitsin. Boş kartlara sırayla okları çiz.', 'kod yazma · üç adım', g4, 'Cevap: SAĞ, SAĞ, İLERİ (yukarı). SAĞ okları maviye, İLERİ okunu yeşile boyayabilir. Başka doğru sıra da olabilir.'),
          B(5, 'Tavşan evine gitsin ama taşlara basmasın. Dört boş karta okları çiz.', 'kod yazma · engel', g5, 'Cevap: İLERİ (yukarı), İLERİ, SAĞ, SAĞ. Önce SAĞ giderse taşa basar. Kodu yazınca parmakla deneyin.'),
          B(6, 'Kuş ile tavşan çiçekte buluşacak. İkisine de ayrı yol tarifi yaz.', 'iki kod · planlama', g6, 'Kuş: SAĞ, SAĞ, SAĞ, GERİ (aşağı). Tavşan: SOL, SOL, İLERİ (yukarı), İLERİ. Farklı sıralar da doğru olabilir; parmakla deneyin.')
        ];
      }
    },
    /* 5 · Oklu Gizli Resim */
    {
      baslik: 'Oklu Gizli Resim', emoji: '🖼️', kisa: 'oklara göre boya', alt: 'Kareleri oklarına göre boya: gizli resim ortaya çıksın!',
      olustur(k, { r }) {
        const ciz = (X, Y, hu, desen, bos) => {
          let g = '';
          desen.forEach((satir, rr) => [...satir].forEach((ch, c) => {
            g += `<rect x="${f(X + c * hu)}" y="${f(Y + rr * hu)}" width="${f(hu)}" height="${f(hu)}" fill="#fff" stroke="#94a3b8" stroke-width=".35"/>`;
            const yon = ch === '.' ? bos(c, rr) : ch;
            if (yon) g += okIsaret(X + c * hu + hu / 2, Y + rr * hu + hu / 2, hu * .7, yon);
          }));
          return g + `<rect x="${f(X)}" y="${f(Y)}" width="${f(desen[0].length * hu)}" height="${f(desen.length * hu)}" fill="none" stroke="#0f172a" stroke-width=".5"/>`;
        };
        const anahtar = (x, y, ciftler) => ciftler.map(([o, renk, ad], i) => okIsaret(x + 4, y + i * 9, 6, o) + `<rect x="${f(x + 9)}" y="${f(y + i * 9 - 3)}" width="6" height="6" rx="1" fill="${renk}" stroke="#0f172a" stroke-width=".35"/>` + etk(x + 17, y + i * 9 + 1, ad, { hiza: 'start', boy: 2.5 })).join('');
        // 3 yaş: çam ağacı
        const d3 = ['..I..', '.III.', 'IIIII', '..I..'];
        const g3 = ciz(50, 2.5, 9.7, d3, () => 'G') + anahtar(112, 12, [['I', '#16a34a', 'yukarı ok: yeşil'], ['G', '#fff', 'aşağı ok: boyama']]);
        // 4 yaş: balık ve yosun
        const d4 = ['I.S.SS..', 'I.SSSSS.', 'I.S.SS.I', 'I......I'];
        const g4 = ciz(10, 3, 9.4, d4, () => 'G') + anahtar(98, 8, [['I', '#16a34a', 'İLERİ (yukarı): yeşil'], ['S', '#2563eb', 'SAĞ: mavi'], ['G', '#fff', 'GERİ (aşağı): boyama']]);
        // 5 yaş: saksıda çiçek, 4 renk
        const d5 = ['...GGG...', '...GLG...', '...GGG...', '..III....', '....III..', '...SSS...'];
        const g5 = ciz(8, 1.6, 6.8, d5, () => null) + anahtar(80, 6, [['G', '#dc2626', 'GERİ (aşağı): kırmızı'], ['L', '#facc15', 'SOL: sarı'], ['I', '#16a34a', 'İLERİ (yukarı): yeşil'], ['S', '#2563eb', 'SAĞ: mavi']]) + etk(108, 42, 'Boş kareler beyaz kalır.', { hiza: 'start', boy: 2.5 });
        // 6 yaş: ok zinciri — merdiven
        const kod6 = ['S', 'I', 'S', 'I', 'S', 'I', 'S', 'I', 'S', 'S', 'S'], bas6 = [0, 4];
        const yol6 = C.calistir(bas6, kod6);
        kontrol(yol6.every(p => p[0] >= 0 && p[0] < 8 && p[1] >= 0 && p[1] < 5) && new Set(yol6.map(p => p.join())).size === yol6.length, 'ok zinciri 6 yaş');
        const zincir = {}; yol6.forEach((p, i) => { zincir[p.join()] = kod6[i] || '*'; });
        const satirlar = []; for (let rr = 0; rr < 5; rr++) { let s = ''; for (let c = 0; c < 8; c++) s += zincir[c + ',' + rr] && zincir[c + ',' + rr] !== '*' ? zincir[c + ',' + rr] : '.'; satirlar.push(s); }
        const hu6 = 8.2, X6 = 4, Y6 = 1.5, sonH = yol6[yol6.length - 1];
        let g6 = ciz(X6, Y6, hu6, satirlar, (c, rr) => (c === sonH[0] && rr === sonH[1]) ? null : r.sec(['I', 'G', 'S', 'L']));
        g6 += C.ikon('yildiz', X6 + sonH[0] * hu6 + hu6 / 2, Y6 + sonH[1] * hu6 + hu6 / 2, hu6 * .7, {}) + C.basla(X6 + 1.6, Y6 + 4 * hu6 + 1.6, 1.3);
        g6 += etk(76, 9, 'Yeşil noktalı kareden başla.', { hiza: 'start', boy: 2.7 }) + etk(76, 15, 'Karedeki ok seni bir sonraki', { hiza: 'start', boy: 2.7 }) + etk(76, 20, 'kareye götürür. Boyayarak git,', { hiza: 'start', boy: 2.7 }) + etk(76, 25, 'yıldızda dur.', { hiza: 'start', boy: 2.7 }) + etk(76, 35, 'Gizli şekil:', { hiza: 'start', boy: 2.9 }) + Z.cizgiSatir(96, 35.5, 70);
        return [
          B(3, 'Yukarı bakan okların karelerini yeşile boya. Gizli resmi buldun mu?', 'ok tanıma · boyama', g3, 'Cevap: çam ağacı. Yalnız yukarı oklu kareler (İLERİ, yukarı) boyanır; aşağı oklu (GERİ, aşağı) kareler beyaz kalır.'),
          B(4, 'İLERİ (yukarı) oklu kareleri yeşile, SAĞ oklu kareleri maviye boya. Ne çıktı?', 'ok tanıma · renk kodu', g4, 'Cevap: sağa yüzen mavi balık ve yeşil yosunlar. GERİ (aşağı) oklu kareler boyanmaz. Her oku tek tek okusun.'),
          B(5, 'Renk anahtarına bak, her kareyi okunun rengine boya. Gizli resim ne?', 'ok tanıma · anahtar okuma', g5, 'Cevap: saksıda çiçek (kırmızı yapraklar, sarı orta, yeşil sap, mavi saksı). İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı.'),
          B(6, 'Yeşil noktadan başla; karedeki okun gösterdiği kareye geç, boyayarak yıldıza kadar git.', 'ok zinciri · takip', g6, 'Cevap: boyanan kareler merdiven çizer (yukarı-sağ basamaklar, en üstte düz yol). Öbür oklar şaşırtmacadır; yalnız zinciri izlesin.')
        ];
      }
    }
  ]
};

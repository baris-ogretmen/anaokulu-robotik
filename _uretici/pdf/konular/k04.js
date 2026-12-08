'use strict';
/* Konu 4 · Ben robotum! (Sürüm 16 konu modülü) — harita okları: Robi hep yukarı bakar */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k04 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const halka = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const kisa = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' };
const kodYaz = k => k.map(c => kisa[c]).join(', ').replace('İLERİ', 'İLERİ (yukarı)').replace('GERİ', 'GERİ (aşağı)');
const son = (bas, k) => { const y = C.calistir(bas, k); return y[y.length - 1]; };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const kesCer = (x, y, w, h) => C.kesik(`M${f(x)},${f(y)} h${f(w)} v${f(h)} h${f(-w)}Z`, { kalin: .55 });
const makas = (x, y) => em(x, y, '✂️', 6);

/* Kutu robot kostümü (karton kutu). dugme: [{yon, x, y}] panel içi göreli konum; boş: kesik yerler */
function kostum(x, y, s, panel) {
  const k = s / 40, c = '#0f172a';
  const kafa = `<rect x="-9" y="-30" width="18" height="13" rx="1" fill="#fff" stroke="${c}" stroke-width=".9"/><path d="M-9,-30 l3,-3 h18 l-3,3 M9,-30 l3,-3 v13 l-3,3" fill="#fff" stroke="${c}" stroke-width=".7"/><circle cx="-3.6" cy="-24" r="2.2" fill="#fff" stroke="${c}" stroke-width=".7"/><circle cx="3.6" cy="-24" r="2.2" fill="#fff" stroke="${c}" stroke-width=".7"/><path d="M-3,-20 h6" stroke="${c}" stroke-width=".7"/><path d="M0,-33 v-4" stroke="${c}" stroke-width=".7"/><circle cx="0" cy="-38" r="1.4" fill="#fff" stroke="${c}" stroke-width=".6"/>`;
  const govde = `<rect x="-13" y="-16" width="26" height="24" rx="1" fill="#fff" stroke="${c}" stroke-width=".9"/><path d="M13,-16 l3,-3 v24 l-3,3" fill="#fff" stroke="${c}" stroke-width=".7"/><rect x="-10" y="-13" width="20" height="18" rx="1.5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
  const kol = d => `<path d="M${d * 13},-12 ${[1, 2, 3, 4].map(i => `L${d * (13 + i * 2.2)},${-12 + i * 2.6 + (i % 2 ? -1.2 : 1.2)}`).join(' ')}" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/>`;
  const bacak = `<rect x="-10" y="8" width="7" height="11" fill="#fff" stroke="${c}" stroke-width=".8"/><rect x="3" y="8" width="7" height="11" fill="#fff" stroke="${c}" stroke-width=".8"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})">${bacak}${kol(-1)}${kol(1)}${govde}${kafa}${panel || ''}</g>`;
}
/* kostüm paneline düğme (göreli koordinat, kostüm ölçeğinde) */
const dugme = (yon, px, py, boyut, bos) => bos ? `<rect x="${px - boyut / 2}" y="${py - boyut / 2}" width="${boyut}" height="${boyut}" rx="1.4" fill="#fff" stroke="#94a3b8" stroke-width=".45" stroke-dasharray="1 .6"/>` : `<g transform="translate(${px - boyut / 2},${py - boyut / 2})">${C.okKart(yon, 0, 0, boyut, { boya: true, yazisiz: true })}</g>`;
const renkAnahtar = (x, y, yonler) => yonler.map((o, i) => C.okKart(o, x, y + i * 11, 9, { yazisiz: true }) + etk(x + 12, y + i * 11 + 5.6, ({ I: 'İLERİ (yukarı): yeşil', G: 'GERİ (aşağı): kırmızı', S: 'SAĞ: mavi', L: 'SOL: sarı' })[o], { hiza: 'start', boy: 2.6 })).join('');
/* Konuşma balonu */
const balon = (x, y, w, h, ic, kuyrukSol) => `<path d="M${f(x + 2)},${f(y)} h${f(w - 4)} a2,2 0 0 1 2,2 v${f(h - 4)} a2,2 0 0 1 -2,2 h${f(-(w - 4) + (kuyrukSol ? 6 : 0))} ${kuyrukSol ? `l-3,3 v-3 h-1` : `h-1`} a2,2 0 0 1 -2,-2 v${f(-(h - 4))} a2,2 0 0 1 2,-2Z" fill="#fff" stroke="#64748b" stroke-width=".5"/>` + (ic || '');
/* Mini kostümlü çocuk (ızgara içi) */
const robotCocuk = (cx, cy, boy) => kostum(cx, cy + 9.5 * boy * .7 / 40, boy * .7);

module.exports = {
  kopru: 'Ok kartlarını okuyup yol bulduk → bu hafta biri komut verir, öteki robot olur; komutları sırasıyla yapıyoruz → sonra aynı komutları Tale-Bot\'a vereceğiz.',
  sayfalar: [
    /* 1 · Kutu Robot Kostümüm */
    {
      baslik: 'Kutu Robot Kostümüm', emoji: '📦', kisa: 'kostüm boya', alt: 'Karton kutudan robot kostümü: düğmeleri Tale-Bot renklerine boyayalım.',
      olustur() {
        const g3 = kostum(56, 29.5, 30, dugme('I', 0, -9, 7) + dugme('G', 0, 0, 7)) + renkAnahtar(112, 10, ['I', 'G']);
        const g4 = kostum(50, 29.5, 30, dugme('I', -4.5, -9, 6.6) + dugme('G', -4.5, -.6, 6.6) + dugme('S', 4.6, -4.8, 6.6)) + renkAnahtar(104, 6, ['I', 'G', 'S']);
        const g5 = kostum(50, 29.5, 30, dugme('I', 0, -10.4, 5.6) + dugme('L', -6.2, -4.6, 5.6) + dugme('S', 6.2, -4.6, 5.6) + dugme('G', 0, 1.2, 5.6)) + etk(122, 14, 'Renkleri hatırla!', { boy: 3.2, renk: '#5b21b6' }) + etk(122, 21, 'Anahtar yok: düğmeye', { boy: 2.7 }) + etk(122, 25.4, 'bakıp rengini bul.', { boy: 2.7 }) + em(122, 34, '🎨', 8);
        const g6 = kostum(38, 29.5, 30, dugme('I', 0, -10.4, 5.6, true) + dugme('L', -6.2, -4.6, 5.6, true) + dugme('S', 6.2, -4.6, 5.6, true) + dugme('G', 0, 1.2, 5.6, true))
          + Z.yaziKutusu(76, 3, 44, 38, 'yeni parçam 1') + Z.yaziKutusu(124, 3, 44, 38, 'yeni parçam 2');
        return [
          B(3, 'Kostümü boya! Yukarı ok düğmesini yeşile, aşağı ok düğmesini kırmızıya boya.', 'renk · eşleme', g3, 'İLERİ (yukarı) düğmesi yeşil, GERİ (aşağı) düğmesi kırmızı. Evde bir kutuyla gerçek kostüm yapabilirsiniz.'),
          B(4, 'Kostümün üç düğmesini renk anahtarına bakarak boya.', 'renk · sembol', g4, 'İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı, SAĞ mavi. Düğmeye dokununca kostümlü çocuk o yöne bir adım atar.'),
          B(5, 'Dört düğmenin rengini hatırla ve boya. Sonra her düğmeye basıp yönünü göster.', 'hatırlama · yön', g5, 'İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı, SOL sarı, SAĞ mavi. Bakmadan söyleyebiliyor mu? Birkaç kez deneyin.'),
          B(6, 'Kesik yerlere dört yön düğmesini çiz ve boya. Kostümüne iki yeni parça tasarla.', 'tasarım · yön düzeni', g6, 'Üst İLERİ (yukarı), alt GERİ (aşağı), sol SOL, sağ SAĞ. Yeni parça: ışık, anten, sepet… Ne işe yaradığını anlattırın.')
        ];
      }
    },
    /* 2 · Kim Komut Verdi? */
    {
      baslik: 'Kim Komut Verdi?', emoji: '🗣️', kisa: 'komut ↔ hareket', alt: 'Bir çocuk komut verir, kostümlü çocuk robot olur ve komutu yapar.',
      olustur() {
        const serit = (x, y, hu, yon) => { const by = yon === 'I' ? 1 : 0; return C.izgara({ x, y, sut: 1, sat: 2, hucre: hu }) + robotCocuk(x + hu / 2, y + by * hu + hu / 2, hu * .9) + C.ikon('yildiz', x + hu / 2, y + (1 - by) * hu + hu / 2, hu * .55, {}); };
        // 3 yaş
        let g3 = em(10, 11, '🧒', 9) + balon(17, 2, 18, 18, C.okKart('I', 21, 4, 10, { yazisiz: true })) + em(10, 33, '👧', 9) + balon(17, 24, 18, 18, C.okKart('G', 21, 26, 10, { yazisiz: true }));
        g3 += Z.kesEgri(40, 11, 118, 32, 1.4) + C.basla(40, 11, 1.6) + Z.kesEgri(40, 33, 118, 11, 1.4) + C.basla(40, 33, 1.6) + serit(124, .6, 10.6, 'G') + serit(124, 22.4, 10.6, 'I');
        // 4 yaş
        const k4 = ['I', 'G', 'S'], r4 = ['G', 'S', 'I'];
        const mini = (x, y, hu, yon) => { const yat = yon === 'S' || yon === 'L', d = C.YON[yon]; const rx = yon === 'L' ? 1 : 0, ry = yon === 'I' ? 1 : 0; return C.izgara({ x, y, sut: yat ? 2 : 1, sat: yat ? 1 : 2, hucre: hu }) + robotCocuk(x + rx * hu + hu / 2, y + ry * hu + hu / 2, hu * .9) + C.ikon('yildiz', x + (rx + d.dx) * hu + hu / 2, y + (ry + d.dy) * hu + hu / 2, hu * .6, {}); };
        let g4 = '';
        k4.forEach((c, i) => { const y = .5 + i * 14.6; g4 += em(8, y + 6.5, ['🧒', '👧', '🧒🏽'][i], 7) + balon(14, y, 15, 13.4, C.okKart(c, 17.5, y + 2, 8, { yazisiz: true })) + Z.nokta(36, y + 6.5); });
        r4.forEach((c, j) => { g4 += Z.nokta(124, 6.6 + j * 14.6); });
        r4.forEach((c, j) => { g4 += mini(c === 'S' ? 129 : 132.4, .5 + j * 14.6 + (c === 'S' ? 3.4 : 0), 6.8, c); });
        // 5 yaş: iki sahne, varış harfi
        const sahne = (x0, kod, aday) => {
          const hu = 9.2, X = x0 + 40, Y = 6.5, bas = [0, 2], s = son(bas, kod);
          kontrol(aday.filter(a => ayni(a[1], s)).length === 1, 'komut 5 yaş varış');
          let g = em(x0 + 6, 13, '🧒', 9) + balon(x0 + 12, 2, 26, 15, kod.map((c, i) => C.okKart(c, x0 + 14.5 + i * 7.5, 4.5, 6.8, { yazisiz: true })).join(''));
          g += C.izgara({ x: X, y: Y, sut: 3, sat: 3, hucre: hu }) + robotCocuk(X + hu / 2, Y + 2 * hu + hu / 2, hu * .9);
          aday.forEach(([h, p]) => { g += `<circle cx="${f(X + p[0] * hu + hu / 2)}" cy="${f(Y + p[1] * hu + hu / 2)}" r="3.2" fill="#fff" stroke="#7c3aed" stroke-width=".5"/>` + yz(X + p[0] * hu + hu / 2, Y + p[1] * hu + hu / 2 + 1.2, h, { boy: 3.2, renk: '#7c3aed' }); });
          return { g, cevap: aday.find(a => ayni(a[1], s))[0] };
        };
        const s1 = sahne(2, ['S', 'I'], [['A', [2, 2]], ['B', [1, 1]], ['C', [0, 0]]]), s2 = sahne(88, ['I', 'I', 'S'], [['A', [1, 0]], ['B', [2, 1]], ['C', [1, 2]]]);
        const g5 = s1.g + Z.ayrac(86) + s2.g;
        // 6 yaş: izden balona
        const k6 = ['I', 'I', 'S', 'S', 'I', 'S'], y6 = C.calistir([0, 3], k6), hu6 = 9.4;
        kontrol(ayni(y6[6], [3, 0]), 'komut 6 yaş');
        let g6 = C.izgara({ x: 3, y: 3, sut: 4, sat: 4, hucre: hu6, yol: y6, yolStil: 'izle', hedef: { x: 3, y: 0, ikon: 'bayrak' } }) + robotCocuk(3 + hu6 / 2, 3 + 3 * hu6 + hu6 / 2, hu6 * .9);
        g6 += em(52, 22, '🧒', 11) + balon(60, 4, 108, 36, [0, 1, 2, 3, 4, 5].map(i => C.okKart('I', 66 + i * 16.4, 11, 13, { bos: true })).join('') + etk(114, 37.5, 'Robot çocuğa ne dedin?', { boy: 2.6 }), true);
        return [
          B(3, 'Kim ne dedi? Konuşma balonundan, aynı hareketi yapan robot çocuğa giden yolu izle.', 'komut · ince motor', g3, 'İLERİ (yukarı) diyen çocuk alttaki resme (yıldız yukarıda), GERİ (aşağı) diyen üstteki resme gider.'),
          B(4, 'Her konuşma balonunu, robot çocuğun yaptığı hareketle çizgiyle eşle.', 'komut · eşleştirme', g4, 'Cevap: İLERİ (yukarı) → 3. resim, GERİ (aşağı) → 1. resim, SAĞ → 2. resim. Yıldız, robot çocuğun gideceği kare.'),
          B(5, 'Komutçu konuştu, robot çocuk yaptı. Robot çocuk hangi harfe vardı? O harfi yuvarla.', 'komut takibi · sıra', g5, 'Cevap: 1. sahne ' + s1.cevap + ', 2. sahne ' + s2.cevap + '. Komutları sırayla, tek tek yaptırın; son kareye bakın.'),
          B(6, 'Robot çocuk kesik yoldan bayrağa yürüdü. Komutçu ne demişti? Balona okları çiz.', 'tersine düşünme · kod', g6, 'Cevap: ' + kodYaz(k6) + '. Yolu kare kare izleyip her adımı bir okla yazsın.')
        ];
      }
    },
    /* 3 · Sıra Değişince */
    {
      baslik: 'Sıra Değişince', emoji: '🔀', kisa: 'aynı kartlar, farklı yol', alt: 'Aynı kartlar farklı sırada dizilince Robi başka karelerden geçer.',
      olustur() {
        // 3 yaş: ilk kart
        const sutun = (x, ilk, etiket) => C.izgara({ x, y: 2.5, sut: 1, sat: 3, hucre: 13, robot: { x: 0, y: 1 }, ikonlar: [{ x: 0, y: 0, ikon: 'elma', boya: true }, { x: 0, y: 2, ikon: 'top', boya: true }] }) + C.okKart(ilk, x + 17, 8, 14, {}) + etk(x + 24, 34, etiket, { boy: 2.8 });
        const g3 = sutun(28, 'I', 'ilk kart') + Z.ayrac(86) + sutun(108, 'G', 'ilk kart');
        // 4 yaş: [S,I] ve [I,S]
        const mini4 = (x, kod, ad) => {
          const hu = 13, yol = C.calistir([0, 1], kod);
          kontrol(ayni(yol[2], [1, 0]), 'sıra 4 yaş son kare');
          return C.izgara({ x, y: 2.5, sut: 2, sat: 2, hucre: hu, robot: { x: 0, y: 1 }, ikonlar: [{ x: 1, y: 1, ikon: 'cicek', boya: true }, { x: 0, y: 0, ikon: 'kedi', boya: true }, { x: 1, y: 0, ikon: 'ev' }] }) + kod.map((c, i) => C.okKart(c, x + 31 + i * 15, 6, 12, {})).join('') + yz(x + 3, 37.5, ad, { boy: 3.2, renk: '#9d174d', hiza: 'start' });
        };
        const g4 = mini4(6, ['S', 'I'], 'A') + Z.ayrac(86) + mini4(92, ['I', 'S'], 'B');
        // 5 yaş: üç sıra, su birikintisi
        const kod5 = [['I', 'I', 'S'], ['I', 'S', 'I'], ['S', 'I', 'I']], su = [1, 1];
        const temiz = kod5.map(k => !C.calistir([0, 2], k).some(p => ayni(p, su)));
        kontrol(temiz.join() === 'true,false,false', 'sıra 5 yaş');
        let g5 = '';
        kod5.forEach((k, i) => { const x = 6 + i * 57, hu = 10; g5 += C.izgara({ x, y: 2, sut: 2, sat: 3, hucre: hu, robot: { x: 0, y: 2 }, ikonlar: [{ x: 1, y: 0, ikon: 'ev' }] }) + em(x + 1.5 * hu, 2 + 1.5 * hu, '💧', 6.5) + k.map((c, j) => C.okKart(c, x + 23, 2 + j * 11.6, 8.4, { yazisiz: true })).join('') + yz(x + 10, 40.5, String(i + 1), { boy: 3, renk: '#5b21b6' }) + halka(x + 10, 39.4, 3.4); });
        // 6 yaş: kartları sen sırala (tek doğru sıra)
        const kartlar6 = ['I', 'I', 'S', 'S', 'S'], tas6 = [[1, 2], [2, 0]], yil6 = [[1, 1], [3, 1]];
        const perm = []; const rec = (a, cur) => { if (!a.length) { perm.push(cur); return; } [...new Set(a)].forEach(x => { const i = a.indexOf(x); rec(a.slice(0, i).concat(a.slice(i + 1)), cur.concat(x)); }); }; rec(kartlar6, []);
        const gecerli = perm.filter(p => { const y = C.calistir([0, 2], p); return !y.some(q => tas6.some(t => ayni(t, q))) && yil6.every(s => y.some(q => ayni(q, s))); });
        kontrol(gecerli.length === 1 && gecerli[0].join('') === 'ISSSI', 'sıra 6 yaş tek çözüm');
        let g6 = C.izgara({ x: 3, y: 3, sut: 4, sat: 3, hucre: 12.4, robot: { x: 0, y: 2 }, hedef: { x: 3, y: 0, ikon: 'ev' }, engeller: tas6.map(t => ({ x: t[0], y: t[1] })), ikonlar: yil6.map(s => ({ x: s[0], y: s[1], ikon: 'yildiz' })) });
        g6 += etk(60, 6, 'Kartlarım:', { hiza: 'start', boy: 2.8 }) + kartlar6.map((c, i) => C.okKart(c, 76 + i * 12, 1.5, 9.4, {})).join('') + etk(60, 23, 'Benim sıram:', { hiza: 'start', boy: 2.8 }) + [0, 1, 2, 3, 4].map(i => C.okKart('I', 82 + i * 14.6, 18, 11.6, { bos: true })).join('');
        return [
          B(3, 'İlk karta bak: Robi ilk adımda hangi resme varır? O resmi boya.', 'sıra · ilk adım', g3, 'Sol: ilk kart İLERİ (yukarı) → elma. Sağ: ilk kart GERİ (aşağı) → top. Hangi kart önce gelirse Robi oraya gider.'),
          B(4, 'İki kodda kartlar aynı, sıra farklı. Robi yolda hangi resme uğrar? Her kodda onu boya.', 'sıra · karşılaştırma', g4, 'A (SAĞ, İLERİ) çiçeğe, B (İLERİ (yukarı), SAĞ) kediye uğrar. İkisi de eve varır: son kare aynı, yol farklı!'),
          B(5, 'Üç kodun kartları aynı. Hangi sıra Robi\'yi suya bastırmadan eve götürür? Numarasını yuvarla.', 'sıra · engel', g5, 'Cevap: 1 (İLERİ (yukarı), İLERİ, SAĞ). 2 ve 3 su birikintisinden geçer. Hepsi eve varır ama yolları farklıdır.'),
          B(6, 'Beş kartı öyle sırala ki Robi iki yıldızı alsın, taşlara basmadan eve varsın.', 'planlama · sıralama', g6, 'Tek doğru sıra: İLERİ (yukarı), SAĞ, SAĞ, SAĞ, İLERİ. Kartları kesip deneyerek sıralamasına izin verin.')
        ];
      }
    },
    /* 4 · Robi Oyuncak Topluyor */
    {
      baslik: 'Robi Oyuncak Topluyor', emoji: '🧸', kisa: 'kodu izle, topla', alt: 'Robi komutları sırayla yapar; üzerinden geçtiği oyuncakları toplar.',
      olustur() {
        const topla = (bas, kod, oyuncak) => { const y = C.calistir(bas, kod).slice(1); return oyuncak.filter(o => y.some(p => ayni(p, o.p))).map(o => o.ad); };
        // 3 yaş
        const o3 = [{ p: [0, 0], ik: 'top', ad: 'top' }, { p: [0, 2], ik: 'araba', ad: 'araba' }];
        kontrol(topla([0, 1], ['I'], o3).join() === 'top', 'oyuncak 3 yaş');
        const g3 = C.izgara({ x: 50, y: 2.5, sut: 1, sat: 3, hucre: 13, robot: { x: 0, y: 1 }, ikonlar: o3.map(o => ({ x: o.p[0], y: o.p[1], ikon: o.ik, boya: true })) }) + C.okKart('I', 90, 8, 18, {}) + em(134, 22, '🧺', 14);
        // 4 yaş
        const o4 = [{ p: [1, 2], ik: 'araba', ad: 'araba' }, { p: [2, 1], ik: 'top', ad: 'top' }, { p: [3, 2], ik: 'kitap', ad: 'kitap' }, { p: [0, 0], ik: 'hediye', ad: 'hediye' }], k4 = ['S', 'S', 'I'];
        const c4 = topla([0, 2], k4, o4);
        kontrol(c4.join() === 'araba,top', 'oyuncak 4 yaş');
        const g4 = C.izgara({ x: 14, y: 3, sut: 4, sat: 3, hucre: 12.4, robot: { x: 0, y: 2 }, ikonlar: o4.map(o => ({ x: o.p[0], y: o.p[1], ikon: o.ik, boya: true })) }) + k4.map((c, i) => C.okKart(c, 78 + i * 18, 9, 14, {})).join('') + em(150, 34, '🧺', 9);
        // 5 yaş
        const o5 = [{ p: [1, 2], ik: 'top', ad: 'top' }, { p: [3, 2], ik: 'araba', ad: 'araba' }, { p: [3, 1], ik: 'kitap', ad: 'kitap' }, { p: [2, 0], ik: 'hediye', ad: 'hediye' }, { p: [5, 3], ik: 'roket', ad: 'roket' }, { p: [4, 1], ik: 'dondurma', ad: 'dondurma' }], k5 = ['I', 'S', 'S', 'S', 'I'];
        const c5 = topla([0, 3], k5, o5);
        kontrol(c5.length === 3, 'oyuncak 5 yaş');
        const g5 = C.izgara({ x: 3, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, ikonlar: o5.map(o => ({ x: o.p[0], y: o.p[1], ikon: o.ik, boya: true })) }) + k5.map((c, i) => C.okKart(c, 66 + i * 14, 4, 11, {})).join('') + em(78, 33, '🧺', 10) + C.kutu(88, 27, 46, 13, { kesik: 1 }) + etk(111, 43, 'sepete topladığın kadar nokta koy', { boy: 2.4 });
        // 6 yaş: toplama sırası
        const o6 = [{ p: [1, 3], ik: 'top', ad: 'top' }, { p: [2, 2], ik: 'araba', ad: 'araba' }, { p: [4, 1], ik: 'roket', ad: 'roket' }, { p: [5, 2], ik: 'hediye', ad: 'hediye' }, { p: [3, 3], ik: 'kitap', ad: 'kitap' }, { p: [6, 0], ik: 'dondurma', ad: 'dondurma' }, { p: [0, 0], ik: 'kupa', ad: 'kupa' }], k6 = ['S', 'S', 'I', 'I', 'S', 'S', 'G', 'S'];
        const yol6 = C.calistir([0, 3], k6).slice(1);
        const sira6 = []; yol6.forEach(p => { const o = o6.find(q => ayni(q.p, p)); if (o && !sira6.includes(o.ad)) sira6.push(o.ad); });
        kontrol(sira6.join() === 'top,araba,roket,hediye', 'oyuncak 6 yaş');
        const g6 = C.izgara({ x: 2, y: 3, sut: 7, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: o6.map(o => ({ x: o.p[0], y: o.p[1], ikon: o.ik })) }) + k6.map((c, i) => C.okKart(c, 72 + (i % 4) * 12.4, 2 + Math.floor(i / 4) * 14.4, 10.4, {})).join('') + etk(124, 38, 'Topladığın oyuncağın üstüne sırasını yaz: 1, 2, 3…', { boy: 2.5 });
        return [
          B(3, 'Robi İLERİ (yukarı) gidiyor. Hangi oyuncağı topladı? O oyuncağı boya.', 'kod okuma · tek adım', g3, 'Cevap: top (üstteki). Araba Robi\'nin arkasında kaldı. Evde bir oyuncağı bir adım öne koyup "İLERİ (yukarı)!" oynayın.'),
          B(4, 'Kartları sırayla takip et. Robi hangi oyuncakların üstünden geçti? Onları boya.', 'kod okuma · takip', g4, 'Cevap: ' + c4.join(' ve ') + '. Kitaba ve hediyeye uğramaz. Kod: SAĞ, SAĞ, İLERİ (yukarı).'),
          B(5, 'Robi beş kartı yapınca hangi oyuncakları topluyor? Onları boya, sepete o kadar nokta koy.', 'takip · sayma', g5, 'Cevap: ' + c5.join(', ') + ' (3 oyuncak, 3 nokta). Kod: ' + kodYaz(k5) + '.'),
          B(6, 'Kodu takip et: Robi oyuncakları hangi sırayla topluyor? Oyuncakların üstüne 1, 2, 3, 4 yaz.', 'takip · sıra numarası', g6, 'Cevap: 1 top, 2 araba, 3 roket, 4 hediye. Kitap, dondurma ve kupa yolda değil. Kod: ' + kodYaz(k6) + '.')
        ];
      }
    },
    /* 5 · Rol Değiştirme Oyunu */
    {
      baslik: 'Rol Değiştirme Oyunu', emoji: '🔄', kisa: 'aile görev kartları', alt: 'Sırayla oynayın: çocuk komut verir, büyük robot olur; sonra roller değişir.',
      olustur() {
        // 3 yaş: rozetler
        const rozet = (x, y, r, ic, t) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#0f172a" stroke-width=".7"/>` + C.kesik(`M${f(x - r - 2)},${f(y)} a${f(r + 2)},${f(r + 2)} 0 1,0 ${f(2 * r + 4)},0 a${f(r + 2)},${f(r + 2)} 0 1,0 ${f(-2 * r - 4)},0`, { kalin: .5 }) + ic + yz(x, y + r - 4, t, { boy: 3, renk: '#0f172a' });
        const g3 = makas(12, 5) + rozet(52, 22, 18, em(52, 18, '📣', 14), 'KOMUTÇU') + rozet(120, 22, 18, C.robot(120, 19, 20, { boya: true }), 'ROBOT');
        // 4 yaş: görev kartları
        const gorev = [['🧦', 'çorabı getir'], ['🧸', 'ayıcığı yatağa koy'], ['🚪', 'kapıya git']];
        let g4 = makas(4, 4);
        gorev.forEach(([e, t], i) => { const x = 8 + i * 55; g4 += C.kesik(`M${x},2 h51 v40 h-51Z`, { kalin: .55 }) + em(x + 25.5, 15, e, 13) + etk(x + 25.5, 31, t, { boy: 2.9 }) + etk(x + 25.5, 37, 'GÖREV ' + (i + 1), { boy: 2.5, renk: '#db2777' }); });
        // 5 yaş: oyun tablosu
        const bas5 = ['Tur', 'Robot kim?', 'Görev ne?', 'Ulaştı mı?'], gx = [4, 24, 76, 132, 168];
        let g5 = `<rect x="4" y="2" width="164" height="40" rx="2" fill="#fff" stroke="#c4b5fd" stroke-width=".5"/><rect x="4" y="2" width="164" height="7" rx="2" fill="#ede9fe"/>`;
        bas5.forEach((b, i) => { g5 += yz((gx[i] + gx[i + 1]) / 2, 7, b, { boy: 2.8, renk: '#5b21b6' }); });
        [0, 1, 2].forEach(r => { const y = 9 + r * 11; g5 += `<line x1="4" y1="${y}" x2="168" y2="${y}" stroke="#e2e8f0" stroke-width=".4"/>` + yz(14, y + 7, String(r + 1), { boy: 3.2 }) + `<circle cx="50" cy="${y + 5.5}" r="4.2" fill="#fff" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .7"/>` + Z.cizgiSatir(80, y + 8, 48) + C.kutu(138, y + 2, 7, 7, { kesik: .8 }) + yz(141.5, y + 7.2, '✓', { boy: 3, renk: '#16a34a' }) + C.kutu(152, y + 2, 7, 7, { kesik: .8 }) + yz(155.5, y + 7.2, '✗', { boy: 3, renk: '#dc2626' }); });
        [24, 76, 132].forEach(x => { g5 += `<line x1="${x}" y1="2" x2="${x}" y2="42" stroke="#e2e8f0" stroke-width=".4"/>`; });
        // 6 yaş: komut defteri
        let g6 = '';
        [0, 1].forEach(t => { const y = 3 + t * 20.5; g6 += yz(4, y + 8, (t + 1) + '. tur', { boy: 3, hiza: 'start', renk: '#1e3a8a' }) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => C.okKart('I', 24 + i * 13.6, y, 11.6, { bos: true, yazisiz: true })).join('') + etk(140, y + 4, 'yanlış yapılan', { hiza: 'start', boy: 2.4 }) + etk(140, y + 8, 'komutu yuvarla', { hiza: 'start', boy: 2.4 }); });
        return [
          B(3, 'Rozetleri boya, büyüğün kessin. Sen KOMUTÇU ol, annen ya da baban ROBOT olsun!', 'rol oyunu · boyama', g3, 'Makası bir büyük kullansın. Çocuk "İLERİ (yukarı)!" deyince robot öne bir adım atar, "GERİ (aşağı)!" deyince geri.'),
          B(4, 'Görev kartlarını kesin. Bir kart çek, robot olan büyüğüne adım adım komut ver.', 'komut verme · plan', g4, 'Makası bir büyük kullansın. Robot yalnız söyleneni yapsın: "öne 2 adım, sağa dön…" Sonra roller değişsin.'),
          B(5, 'Üç tur oynayın. Her turda robotun yüzünü çiz, görevi yazdır, ulaştıysa ✓ koy.', 'kayıt tutma · iş birliği', g5, 'Robot olan büyük bazen bilerek küçük hata yapsın; çocuk fark edip düzeltsin. Görevi siz yazın.'),
          B(6, 'Büyüğüne verdiğin komutları sırayla oklarla yaz. Robot hangi komutta şaşırdı? Yuvarla.', 'kod yazma · hata ayıklama', g6, 'Oyun sırasında komutları birlikte yazın, sonra oku-yap: "Burada SOL dedin ama SAĞ\'a gittim." Hata bulmak da kodlamadır.')
        ];
      }
    }
  ]
};

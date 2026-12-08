/* Konu 26 · Minik Robotçular: Ben ekrandayım! — Barış Öğretmen (Sürüm 16).
   Öğretmen telefonunu QR ile tahtaya bağlar; çocuğun fotoğrafı tahtada robota dönüşür; çocuk adım atınca tahtadaki robotu da gider.
   (Tören, şenlik, veli daveti YOK.) Döngü yalnız 6 yaşta; 3 yaşta yalnız İLERİ ve SAĞ. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k26: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const son = (b, k) => { const y = C.calistir(b, k); return y[y.length - 1]; };

/* Tahta çerçevesi (koyu kenar, ayaklı) */
function tahta(x, y, w, h) {
  return `<rect x="${f(x + w * .42)}" y="${f(y + h)}" width="${f(w * .16)}" height="2" fill="#94a3b8"/><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="1.8" fill="#1e293b"/><rect x="${f(x + 1.4)}" y="${f(y + 1.4)}" width="${f(w - 2.8)}" height="${f(h - 2.8)}" rx="1" fill="#f0f9ff"/>`;
}
/* Yüzü boş (çocuk kendi yüzünü çizer) robot gövdesi; boya: renksiz */
function benRobot(x, y, s, o) {
  o = o || {}; const k = s / 54, st = '#0f172a';
  let g = `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})">`;
  g += `<line x1="0" y1="-24" x2="0" y2="-19" stroke="${st}" stroke-width="1.2"/><circle cx="0" cy="-25" r="2" fill="#fff" stroke="${st}" stroke-width="1"/>`;
  g += `<rect x="-15" y="-1" width="30" height="20" rx="5" fill="#fff" stroke="${st}" stroke-width="1.3"/>`;
  g += `<rect x="-21" y="2" width="6" height="12" rx="3" fill="#fff" stroke="${st}" stroke-width="1"/><rect x="15" y="2" width="6" height="12" rx="3" fill="#fff" stroke="${st}" stroke-width="1"/>`;
  g += `<rect x="-9" y="19" width="6" height="6" rx="2" fill="#fff" stroke="${st}" stroke-width="1"/><rect x="3" y="19" width="6" height="6" rx="2" fill="#fff" stroke="${st}" stroke-width="1"/>`;
  g += `<circle cx="0" cy="-10" r="10" fill="#fff" stroke="${st}" stroke-width="1.3"/>`;
  if (o.dugme) ['I', 'G', 'S', 'L'].forEach((c, i) => { const bx = -10.5 + i * 7; g += `<circle cx="${bx}" cy="9" r="3.1" fill="#fff" stroke="${st}" stroke-width=".7"/><g transform="translate(${bx},9) rotate(${C.YON[c].aci})"><path d="M0,-2 L1.5,0 L.55,0 L.55,1.9 L-.55,1.9 L-.55,0 L-1.5,0Z" fill="${st}"/></g>`; });
  return g + '</g>';
}
/* Süs amaçlı QR görünümü (okutulamaz; tohumlu desen) */
function qr(x, y, s, tohum) {
  const n = 13, m = s / n, r = C.rng(tohum || 7); let g = `<rect x="${f(x - m)}" y="${f(y - m)}" width="${f(s + 2 * m)}" height="${f(s + 2 * m)}" fill="#fff" stroke="#0f172a" stroke-width=".3"/>`;
  const bul = (cx, cy) => `<rect x="${f(x + cx * m)}" y="${f(y + cy * m)}" width="${f(4 * m)}" height="${f(4 * m)}" fill="none" stroke="#0f172a" stroke-width="${f(m * .9)}"/><rect x="${f(x + (cx + 1.3) * m)}" y="${f(y + (cy + 1.3) * m)}" width="${f(1.4 * m)}" height="${f(1.4 * m)}" fill="#0f172a"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const kose = (i < 5 && j < 5) || (i > 7 && j < 5) || (i < 5 && j > 7); if (kose) continue;
    if (r() < .48) g += `<rect x="${f(x + i * m)}" y="${f(y + j * m)}" width="${f(m)}" height="${f(m)}" fill="#0f172a"/>`;
  }
  return g + bul(0, 0) + bul(n - 4.5, 0) + bul(0, n - 4.5);
}
/* Ayak izi kartı: öne/geri/sağa/sola adım */
function adimKart(c, x, y, s) {
  const Y = C.YON[c]; let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${f(s * .15)}" fill="#fff" stroke="#0f172a" stroke-width=".5"/>`;
  g += `<g transform="translate(${f(x + s / 2)},${f(y + s / 2)}) rotate(${Y.aci})"><ellipse cx="${f(-s * .14)}" cy="${f(s * .08)}" rx="${f(s * .09)}" ry="${f(s * .16)}" fill="${Y.renk}" stroke="#0f172a" stroke-width=".3"/><ellipse cx="${f(s * .14)}" cy="${f(-s * .12)}" rx="${f(s * .09)}" ry="${f(s * .16)}" fill="${Y.renk}" stroke="#0f172a" stroke-width=".3"/><path d="M0,${f(-s * .42)} l${f(s * .08)},${f(s * .1)} h${f(-s * .16)}Z" fill="#0f172a"/></g>`;
  return g;
}
const ADIM = { I: 'öne', G: 'geriye', S: 'sağa', L: 'sola' };
const okCiz = (x1, y1, x2, y2, renk) => { const a = Math.atan2(y2 - y1, x2 - x1), u = 2.4; return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${renk}" stroke-width="1.1" stroke-linecap="round"/><path d="M${f(x2)},${f(y2)} L${f(x2 - u * Math.cos(a - .5))},${f(y2 - u * Math.sin(a - .5))} L${f(x2 - u * Math.cos(a + .5))},${f(y2 - u * Math.sin(a + .5))}Z" fill="${renk}"/>`; };
const tekrarBos = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2" fill="#fff7ed" stroke="#ea580c" stroke-width=".7"/><rect x="${f(x)}" y="${f(y)}" width="14" height="${f(h)}" rx="2" fill="#ea580c"/><rect x="${f(x + 1.8)}" y="${f(y + h / 2 - 3)}" width="6" height="5.4" rx="1" fill="#fff"/>` + yz(x + 11, y + h / 2 + 1.6, 'kez', { boy: 2.5, renk: '#fff' });

module.exports = {
  kopru: 'Görevleri denedik → bugün tahtada robota dönüşüp bedenimizle komut veriyoruz → sırada QR kartları var.',
  sayfalar: [
    /* 1 · Fotoğraf Çerçevem */
    { baslik: 'Fotoğrafım', emoji: '🖼️', kisa: 'kendini robot çiz', alt: 'Tahtada fotoğrafın bir robota dönüşür. Önce o robotu kendin çiz!',
      olustur() {
        let g3 = tahta(44, 2, 84, 38) + benRobot(86, 22, 34) + yz(112, 37, 'tahtadaki ben', { boy: 2.6, renk: '#94a3b8' }) + em(22, 20, '📸', 12) + em(150, 20, '🖍️', 12);
        let g4 = tahta(30, 2, 84, 38) + benRobot(72, 22, 35, { dugme: true });
        g4 += C.kutu(124, 4, 44, 34, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(146, 10, 'Düğme renkleri', { boy: 2.7, renk: '#475569' }) + ['I', 'G', 'S', 'L'].map((c, i) => C.okKart(c, 128 + i * 9.6, 14, 8)).join('');
        let g5 = C.kutu(6, 2, 62, 40, { kesik: 1.1, dolgu: '#fff' }) + yz(37, 8, 'Fotoğrafım (ben)', { boy: 2.8, renk: '#475569' });
        g5 += em(86, 18, '✨', 9) + okCiz(74, 26, 98, 26, '#94a3b8');
        g5 += tahta(104, 2, 64, 38) + yz(136, 8.5, 'Tahtadaki robotum', { boy: 2.8, renk: '#475569' });
        let g6 = '';
        [['😊', 'hedefe varınca'], ['😮', 'taşa çarpınca'], ['🤔', 'sıra beklerken']].forEach(([e, t], i) => { const x = 4 + i * 56; g6 += tahta(x, 2, 52, 31) + `<circle cx="${x + 26}" cy="17.5" r="11" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + em(x + 47, 7, e, 5.5) + yz(x + 26, 41, t, { boy: 2.8, renk: '#475569' }); });
        return [
          B(3, 'Tahtadaki robotun yüzü boş! Yüzüne kendi yüzünü çiz, gövdesini boya.', 'kendini tanıma · çizim', g3, 'Derste fotoğrafı tahtada robota dönüşür. Çizerken sorun: “Saçın nasıl? Gözlerin ne renk?”'),
          B(4, 'Kendini robot olarak çiz: yüzünü çiz, gövdedeki düğmeleri örnekteki renklere boya.', 'beden · renk–komut', g4, 'Düğmeler: yukarı ok yeşil (İLERİ, yukarı), aşağı ok kırmızı (GERİ, aşağı), sağ mavi, sol sarı.'),
          B(5, 'Solda kendini, sağda tahtadaki robot hâlini çiz. İkisinde de aynı kalan bir şey olsun.', 'dönüşüm · tasarım', g5, 'Aynı kalan şey saç rengi, gülüş ya da sevdiği renk olabilir. “Robot hâlin seni nasıl anlatıyor?” diye sorun.'),
          B(6, 'Robotunun üç yüz ifadesini çiz: hedefe varınca, taşa çarpınca, sıra beklerken.', 'geri bildirim · tasarım', g6, 'Ekranlar, olan şeyi yüz ifadesiyle de gösterir. Her yüzü çizince o anı bedeniyle canlandırsın.')
        ];
      } },
    /* 2 · Tahtadaki Ben */
    { baslik: 'Tahtadaki Ben', emoji: '📺', kisa: 'ben yürürsem robot da', alt: 'Ben bir adım atınca tahtadaki robotum da aynı yöne bir kare gider.',
      olustur() {
        /* 3 yaş */
        let g3 = em(16, 11, '🧍', 11) + adimKart('I', 26, 5, 11) + em(16, 33, '🧍', 11) + adimKart('S', 26, 27, 11);
        g3 += Z.kesEgri(40, 10.5, 126, 32.5, 1.4) + C.basla(40, 10.5, 1.7) + Z.kesEgri(40, 32.5, 126, 10.5, 1.4) + C.basla(40, 32.5, 1.7);
        g3 += tahta(130, 1.5, 38, 18) + C.robot(142, 11, 10) + okCiz(150, 11, 162, 11, '#2563eb');
        g3 += tahta(130, 23.5, 38, 18) + C.robot(142, 33, 10) + okCiz(156, 37, 156, 28, '#16a34a');
        /* 4 yaş */
        const sol4 = ['I', 'G', 'S', 'L'], sag4 = ['S', 'I', 'L', 'G'];
        let g4 = '';
        sol4.forEach((c, i) => { const y = 1 + i * 10.8; g4 += adimKart(c, 8, y, 9.5) + yz(21, y + 6.4, ADIM[c] + ' adım', { boy: 2.7, hiza: 'start' }) + nokta(48, y + 4.75); });
        sag4.forEach((c, j) => { const y = 1 + j * 10.8; const Y = C.YON[c]; g4 += nokta(116, y + 4.75) + `<rect x="122" y="${y}" width="30" height="9.5" rx="1.2" fill="#1e293b"/><rect x="123" y="${y + 1}" width="28" height="7.5" rx=".8" fill="#f0f9ff"/>` + C.robot(131, y + 4.9, 6.4) + (Y.dx ? okCiz(146 - Y.dx * 6, y + 4.75, 146 + Y.dx * 6, y + 4.75, Y.renk) : okCiz(146, y + 4.75 - Y.dy * 3, 146, y + 4.75 + Y.dy * 3, Y.renk)); });
        dogrula(sol4.map(c => sag4.indexOf(c)).join() === '1,3,0,2', 's2-4');
        /* 5 yaş: ayak izinden tahtaya */
        const k5 = ['I', 'S', 'S', 'I'], s5 = son([0, 3], k5); dogrula(ayni(s5, [2, 1]), 's2-5');
        let g5 = k5.map((c, i) => adimKart(c, 4 + i * 15, 10, 13) + yz(10.5 + i * 15, 29, (i + 1) + '.', { boy: 2.8, renk: '#64748b' })).join('');
        g5 += yz(33, 37, 'benim adımlarım', { boy: 2.6, renk: '#94a3b8' });
        g5 += tahta(78, 1, 52, 41) + C.izgara({ x: 81, y: 3.4, sut: 5, sat: 4, hucre: 9.1, robot: { x: 0, y: 3 } });
        g5 += yz(150, 18, 'Robotum', { boy: 2.8, renk: '#475569' }) + yz(150, 22.5, 'nerede durdu?', { boy: 2.8, renk: '#475569' }) + yz(150, 28, 'X koy', { boy: 2.8, renk: '#94a3b8' });
        /* 6 yaş: hatalı adım */
        const plan = ['I', 'I', 'S', 'S', 'S', 'I'], hata = ['I', 'I', 'S', 'L', 'S', 'I'];
        const sp = son([1, 3], plan), sh = son([1, 3], hata);
        dogrula(ayni(sp, [4, 0]) && ayni(sh, [2, 0]) && Math.abs(sp[0] - sh[0]) === 2, 's2-6');
        let g6 = tahta(2, 1, 64, 41) + C.izgara({ x: 4.5, y: 3.4, sut: 6, sat: 4, hucre: 9.4, robot: { x: 1, y: 3 }, hedef: { x: 4, y: 0, ikon: 'yildiz' } });
        g6 += yz(72, 7, 'Plan:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + plan.map((c, i) => C.okKart(c, 88 + i * 13, 2.5, 9.6, { yazisiz: true })).join('');
        g6 += yz(72, 22, 'Attığım:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + hata.map((c, i) => adimKart(c, 88 + i * 13, 16.5, 9.6)).join('');
        g6 += yz(72, 36.5, 'Robot hedefe kaç kare uzakta kaldı?', { boy: 2.8, hiza: 'start', renk: '#475569' }) + C.kutu(155, 30.5, 12, 9, { kesik: 1 });
        return [
          B(3, 'Ben yürürsem robotum da yürür! Adımdan tahtaya giden yolların üzerinden geç.', 'beden–ekran · eşleme', g3, 'Öne adım → robot yukarı gider (İLERİ, yukarı); sağa adım → robot sağa gider. Evde birlikte adım atarak deneyin.'),
          B(4, 'Her adımı tahtadaki robotun hareketiyle çizgiyle birleştir.', 'beden–ekran · eşleme', g4, 'Cevap: öne → yukarı (İLERİ), geriye → aşağı (GERİ, aşağı), sağa → sağa, sola → sola. Tahtaya dönük dururuz.'),
          B(5, 'Ayak izlerime bak: robotum nereye gider? Yolunu çiz, durduğu kareye X koy.', 'adım → yol · kod okuma', g5, 'Adımlar: öne, sağa, sağa, öne. Robot alttan 3. sıra, soldan 3. kareye gelir. Adımları evde yürüyerek deneyin.'),
          B(6, 'Planda 4. adım SAĞ idi, ama SOL adım atıldı. İki yolu da çiz: robot nerede kaldı?', 'hata etkisi · karşılaştırma', g6, 'Plan yıldıza gider. Yanlış adımla robot en üst sırada, yıldızın 2 kare solunda kalır. Cevap: 2 kare.')
        ];
      } },
    /* 3 · Komut Ver, Hareket Et */
    { baslik: 'Komut Ver, Yürü', emoji: '🗣️', kisa: 'komut ver, oyna', alt: 'Sırayla biri komut verir, öbürü robot olur: sözle kodlama!',
      olustur() {
        let g3 = `<rect x="6" y="6" width="34" height="14" rx="6" fill="#fff" stroke="#0f172a" stroke-width=".6"/><path d="M16,20 L13,25 L22,20" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + yz(23, 15, 'SAĞ!', { boy: 5, renk: '#2563eb' }) + em(14, 34, '🧑‍🏫', 10);
        [['S', 70], ['I', 110], [null, 150]].forEach(([c, x]) => { g3 += yuvarlak(x, 20, 15) + em(x, 18, c ? '🧍' : '🧎', 14) + (c ? (c === 'S' ? okCiz(x + 5, 26, x + 13, 26, C.YON[c].renk) : okCiz(x + 8, 24, x + 8, 15, C.YON[c].renk)) : ''); });
        let g4 = em(8, 6, '✂️', 6);
        ['I', 'G', 'S', 'L'].forEach((c, i) => { const x = 8 + i * 30; g4 += C.kesik(`M${x},3 h26 v38 h-26 Z`, { kalin: .6 }) + C.okKart(c, x + 4.5, 6, 17); });
        g4 += em(140, 14, '🙋', 10) + em(158, 14, '🚶', 10) + yz(149, 30, 'biri gösterir,', { boy: 2.6, renk: '#475569' }) + yz(149, 34.5, 'öbürü yürür', { boy: 2.6, renk: '#475569' });
        /* 5 yaş */
        const k5 = ['I', 'I', 'S', 'S'], s5 = son([0, 3], k5); dogrula(ayni(s5, [2, 1]), 's3-5');
        let g5 = tahta(3, 1, 44, 41) + C.izgara({ x: 5.5, y: 3.5, sut: 4, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, hedef: { x: 2, y: 1, ikon: 'yildiz' } });
        [0, 1, 2, 3].forEach(i => { const x = 56 + i * 28; g5 += `<rect x="${x}" y="6" width="24" height="20" rx="7" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.2 .9"/><path d="M${x + 6},26 L${x + 4},31 L${x + 11},26" fill="#fff" stroke="#94a3b8" stroke-width=".6"/>` + yz(x + 12, 38, (i + 1) + '. komut', { boy: 2.6, renk: '#94a3b8' }); });
        /* 6 yaş: tekrarlı komut */
        const k6 = ['S', 'S', 'S', 'I', 'I', 'L', 'L'], y6 = C.calistir([0, 3], k6), s6 = y6[y6.length - 1];
        dogrula(ayni(s6, [1, 1]) && y6.every(p => p[0] >= 0 && p[0] < 5 && p[1] >= 0 && p[1] < 4), 's3-6');
        let g6 = tahta(3, 1, 53, 41) + C.izgara({ x: 5.5, y: 3.5, sut: 5, sat: 4, hucre: 9.4, yol: y6, robot: { x: 0, y: 3 }, hedef: { x: 1, y: 1, ikon: 'kalp' } });
        [0, 1, 2].forEach(i => { const x = 62 + i * 36; g6 += `<rect x="${x}" y="6" width="33" height="20" rx="7" fill="#fff" stroke="#0f172a" stroke-width=".6"/><path d="M${x + 7},26 L${x + 5},31 L${x + 12},26" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + tekrarBos(x + 2, 9, 29, 13) + C.okKart('I', x + 18, 10, 9.5, { bos: true, yazisiz: true }) + yz(x + 16.5, 38, (i + 1) + '. söz', { boy: 2.6, renk: '#94a3b8' }); });
        return [
          B(3, 'Öğretmen “SAĞ!” dedi. Sağa adım atan çocuğu bul, yuvarlağının üzerinden geç.', 'komutu dinleme · eşleme', g3, 'Cevap: sağa adım atan (ilk çocuk). Evde “SAĞ!”, “İLERİ (yukarı)!” deyin, o adım atsın; sonra siz yapın.'),
          B(4, 'Komut kartlarını kes. Biri kartı göstersin, öbürü o yöne bir adım atsın.', 'komut oyunu · kes-oyna', g4, 'Makası bir büyük kullansın. İLERİ (yukarı) = öne adım, GERİ (aşağı) = geriye adım. Sıra değiştirerek oynayın.'),
          B(5, 'Arkadaşın robot olsun: yıldıza gitmesi için söyleyeceğin 4 komutu balonlara çiz.', 'sözle kodlama · plan', g5, 'Bir cevap: İLERİ (yukarı), İLERİ, SAĞ, SAĞ. Başka sıralar da olur; önemli olan robotun yıldızda durması.'),
          B(6, 'Uzun komutu kısa söyle: yolu üç sözle anlat. Her balona kaç kez ve hangi yön, yaz.', 'döngü · sözle kodlama', g6, 'Cevap: “3 kez SAĞ”, “2 kez İLERİ (yukarı)”, “2 kez SOL”. Robot kalbe varır. Sonra evde siz robot olun.')
        ];
      } },
    /* 4 · QR Ne İşe Yarar? */
    { baslik: 'QR Ne İşe Yarar?', emoji: '📱', kisa: 'QR kodu tanı', alt: 'QR, bir sayfanın adresini saklayan karelerdir. Okutunca o sayfa açılır.',
      olustur() {
        let g3 = em(20, 22, '📱', 20) + qr(13.5, 15.5, 13, 3) + Z.kesEgri(34, 22, 112, 22, 1.5) + C.basla(34, 22, 1.8);
        g3 += tahta(116, 4, 52, 34) + C.robot(142, 21, 20);
        const sec4 = [['qr', 26], ['satranc', 68], ['barkod', 110], ['qr2', 152]];
        let g4 = '';
        sec4.forEach(([t, x]) => {
          g4 += yuvarlak(x, 21, 17);
          if (t === 'qr') g4 += qr(x - 10, 11, 20, 11);
          else if (t === 'satranc') { for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) if ((i + j) % 2) g4 += `<rect x="${x - 10 + i * 4}" y="${11 + j * 4}" width="4" height="4" fill="#0f172a"/>`; g4 += `<rect x="${x - 10}" y="11" width="20" height="20" fill="none" stroke="#0f172a" stroke-width=".4"/>`; }
          else if (t === 'barkod') { [1, 2, .6, 1.4, .6, 2, 1, .6, 1.6, .8, 1.2].reduce((xx, w, i) => { if (i % 2 === 0) g4 += `<rect x="${f(xx)}" y="12" width="${w}" height="16" fill="#0f172a"/>`; return xx + w + .5; }, x - 9); g4 += yz(x, 31.5, '8 691234', { boy: 2.4, renk: '#475569' }); }
          else { for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) g4 += `<rect x="${x - 10 + i * 4}" y="${11 + j * 4}" width="4" height="4" fill="${(i * 7 + j * 3) % 5 === 0 ? '#0f172a' : '#fff'}" stroke="#94a3b8" stroke-width=".2"/>`; }
        });
        const kare5 = [
          ['tahtada açılır', x => `<rect x="${x - 12}" y="8" width="24" height="16" rx="1" fill="#1e293b"/><rect x="${x - 11}" y="9" width="22" height="14" fill="#f0f9ff"/>` + C.robot(x, 16.5, 10)],
          ['kamerayı aç', x => em(x, 16, '📱', 13) + em(x + 7, 10, '📷', 6)],
          ['oynarız', x => em(x - 5, 16, '🧒', 11) + em(x + 6, 16, '👧', 11)],
          ['QR\'a tut', x => em(x - 6, 16, '📱', 11) + qr(x + 2, 11, 9, 5)]
        ];
        let g5 = '';
        kare5.forEach(([t, fn], i) => { const x = 22 + i * 43; g5 += C.kutu(x - 20, 2, 40, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + fn(x) + yz(x, 31, t, { boy: 2.8, renk: '#475569' }) + Z.sayiKutu(x, 37.5, 6); });
        let g6 = yz(4, 6, 'QR\'ı nerede gördün?', { boy: 2.8, hiza: 'start', renk: '#475569' });
        [['🍽️', 'menü'], ['📦', 'paket'], ['🏛️', 'müze'], ['🚌', 'durak']].forEach(([e, t], i) => { const x = 13 + i * 22; g6 += em(x, 17, e, 10) + yz(x, 27.5, t, { boy: 2.6, renk: '#475569' }) + C.kutu(x - 3.5, 31, 7, 7, { kesik: .8 }); });
        g6 += Z.ayrac(96) + yz(134, 6, 'Hangisi güvenli?', { boy: 2.8, renk: '#475569' });
        g6 += yuvarlak(116, 24, 15) + em(110, 24, '👧', 11) + em(121, 22, '👩', 12) + em(116, 34, '📱', 5);
        g6 += yuvarlak(152, 24, 15) + em(150, 24, '👧', 11) + em(160, 22, '📱', 6) + yz(160, 31, '?', { boy: 4, renk: '#dc2626' });
        return [
          B(3, 'QR okununca tahtada robot açılır: telefondan tahtaya giden yolun üzerinden geç.', 'neden–sonuç · ince motor', g3, 'Derste öğretmen telefonuyla QR\'ı okutur; tahtada robotlar açılır. “QR bir kapı gibi, sayfayı açar” diyebilirsiniz.'),
          B(4, 'Hangisi QR kod? Üç köşesinde çerçeveli kare olanı bul, yuvarlağının üzerinden geç.', 'ayırt etme · dikkat', g4, 'Cevap: en soldaki. Diğerleri satranç tahtası, barkod ve kareli bir desen. İpucu: QR\'ın üç köşesinde çerçeveli kare vardır.'),
          B(5, 'QR\'la tahtaya nasıl bağlanırız? Resimleri sırala, kutulara 1, 2, 3, 4 yaz.', 'algoritma · sıralama', g5, 'Cevap: kamerayı aç 1, QR\'a tut 2, tahtada açılır 3, oynarız 4 (soldan: 3, 1, 4, 2).'),
          B(6, 'QR\'ı nerelerde gördün? İşaretle. Sonra güvenli okutan resmi yuvarlak içine al.', 'günlük hayat · güvenlik', g6, 'Gördükleri yerler kişiye göre değişir. Güvenli olan: bir büyüğüyle birlikte okutmak. Tanımadığı QR\'ı tek başına okutmasın.')
        ];
      } },
    /* 5 · Sıra Bende */
    { baslik: 'Sıra Bende', emoji: '🙋', kisa: 'sıra bekle, komut ver', alt: 'Tahtada herkesin sırası gelir: beklemek, dinlemek ve komut vermek.',
      olustur() {
        let g3 = tahta(4, 4, 36, 28) + C.robot(22, 18, 14);
        [['🧒', 56], ['👧', 90], ['🧒🏽', 124], ['👦', 156]].forEach(([e, x], i) => { g3 += em(x, 18, e, 13) + C.ikon('yildiz', x, 36, 9, { boya: true }); if (i === 0) g3 += yz(x, 5, 'oynuyor', { boy: 2.6, renk: '#64748b' }); });
        const kisi4 = [['👩', 0], ['👨', 1], ['👵', 2], [null, 3]];
        const cx = 50, cy = 22, R = 15;
        let g4 = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="2 1.5"/>`;
        kisi4.forEach(([e, i]) => { const a = -Math.PI / 2 + i * Math.PI / 2, x = cx + R * Math.cos(a), y = cy + R * Math.sin(a); g4 += `<circle cx="${f(x)}" cy="${f(y)}" r="6.2" fill="#fff" stroke="${e ? '#0f172a' : '#94a3b8'}" stroke-width=".5"${e ? '' : ' stroke-dasharray="1 .8"'}/>` + (e ? em(x, y, e, 8) : yz(x, y + 1, 'ben', { boy: 2.6, renk: '#94a3b8' })); const a2 = a + Math.PI / 4; g4 += `<g transform="translate(${f(cx + R * Math.cos(a2))},${f(cy + R * Math.sin(a2))}) rotate(${f(a2 * 180 / Math.PI + 90)})"><path d="M-1.6,-1.6 L1.6,0 L-1.6,1.6Z" fill="#64748b"/></g>`; });
        g4 += yz(112, 14, 'Senden sonra', { boy: 3, renk: '#475569' }) + yz(112, 19, 'kim oynar?', { boy: 3, renk: '#475569' });
        ['👩', '👨', '👵'].forEach((e, i) => { g4 += yuvarlak(100 + i * 20, 31, 7) + em(100 + i * 20, 31, e, 8); });
        dogrula(kisi4[(3 + 1) % 4][0] === '👩', 's5-4');
        let g5 = yz(4, 5, 'Tur', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(22, 5, 'Komutu veren', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(66, 5, 'Komut', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(110, 5, 'Robot doğru yaptı mı?', { boy: 2.6, hiza: 'start', renk: '#475569' });
        [0, 1, 2, 3].forEach(i => { const y = 7 + i * 9.2; g5 += C.kutu(3, y, 166, 8.4, { dolgu: i % 2 ? '#fff' : '#f5f3ff', cizgi: '#ddd6fe' }) + yz(8, y + 5.9, String(i + 1), { boy: 3, renk: '#6d28d9' }) + (i % 2 ? em(26, y + 4.2, '👩', 5.5) + em(32, y + 4.2, '👨', 5.5) + yz(37, y + 5.6, 'ailem', { boy: 2.5, hiza: 'start' }) : em(28, y + 4.2, '🧒', 6) + yz(34, y + 5.6, 'ben', { boy: 2.5, hiza: 'start' })) + C.okKart('I', 66, y + .8, 6.8, { bos: true, yazisiz: true }) + C.okKart('I', 75, y + .8, 6.8, { bos: true, yazisiz: true }) + C.okKart('I', 84, y + .8, 6.8, { bos: true, yazisiz: true }) + em(126, y + 4.2, '🙂', 5) + C.kutu(132, y + 1.2, 6, 6, { kesik: .7 }) + em(148, y + 4.2, '🔁', 5) + C.kutu(154, y + 1.2, 6, 6, { kesik: .7 }); });
        const kural = [['🙋', 'parmak kaldırır', true], ['👂', 'dinler', true], ['🗣️', 'bağırır', false], ['👏', 'alkışlar', true]];
        let g6 = '';
        kural.forEach(([e, t], i) => { const x = 16 + i * 30; g6 += em(x, 14, e, 12) + yz(x, 29, t, { boy: 2.7, renk: '#475569' }) + C.kutu(x - 4, 32, 8, 8, { kesik: .8 }); });
        g6 += C.kutu(126, 3, 43, 38, { kesik: 1.1, dolgu: '#fff' }) + yz(147.5, 9, 'Benim kuralım', { boy: 2.8, renk: '#94a3b8' });
        dogrula(kural.filter(k => !k[2]).length === 1, 's5-6');
        return [
          B(3, 'Tahtada bir arkadaşın oynuyor. Sıradaki kim? Onun altındaki yıldızı boya.', 'sıra bekleme · sıra', g3, 'Cevap: soldan ikinci çocuk (oynayanın hemen arkasındaki). Evde de “Şimdi kimin sırası?” oyunu oynayın.'),
          B(4, 'Sıra çarkında oklar sırayı gösterir. Boş yere kendini çiz; senden sonra oynayanı yuvarla.', 'sıra · yön takibi', g4, 'Oklar saat yönünde: anne → baba → büyükanne → sen → anne. Cevap: senden sonra anne oynar.'),
          B(5, 'Ailenle sırayla oyna: komutu veren kartları çizsin, robot olan yürüsün.', 'aile oyunu · kayıt', g5, 'Tek turda 2–3 komut yeter. Doğru yaparsa gülen yüze ✓, yanlışsa “tekrar” kutusuna ✓ koyup yeniden deneyin.'),
          B(6, 'Sırada nasıl davranırız? Doğru davranışa ✓, yanlışa X koy; kendi kuralını kutuya çiz.', 'iş birliği · kural', g6, 'Cevap: parmak kaldırır ✓, dinler ✓, alkışlar ✓, bağırır X. Kendi kuralını o söylesin, siz yazın.')
        ];
      } }
  ]
};

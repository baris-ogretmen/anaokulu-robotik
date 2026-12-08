/* Konu 36 · ScratchJr ile tanışma (Sürüm 16 · konuya özel kitapçık)
   Not: ScratchJr'ın kedi karakteri, logosu ve arayüzü çizilmez. Özgün karakter "Pofi" ve sade, özgün bir tablet şeması kullanılır. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B } = Z;
const f = C.f;
const K = '#0f172a';
const dogrula = (k, m) => { if (!k) throw new Error('Konu 36 doğrulama: ' + m); };
const EKRAN_AD = { I: 'yukarı', G: 'aşağı', S: 'sağa', L: 'sola' };

/* Pofi: özgün, yuvarlak, iki kulaklı minik karakter. (x,y) merkez, s ≈ yükseklik */
function pofi(x, y, s, o) {
  o = o || {}; const b = o.boya, q = v => f(v * s / 20), op = o.silik ? ' opacity=".3"' : '';
  const govde = b ? '#fff' : '#86efac', ic = b ? '#fff' : '#dcfce7';
  return `<g transform="translate(${f(x)},${f(y)})"${op}>` +
    `<ellipse cx="${q(-5.5)}" cy="${q(-8)}" rx="${q(3)}" ry="${q(3.4)}" fill="${govde}" stroke="${K}" stroke-width="${q(.8)}"/><ellipse cx="${q(5.5)}" cy="${q(-8)}" rx="${q(3)}" ry="${q(3.4)}" fill="${govde}" stroke="${K}" stroke-width="${q(.8)}"/>` +
    `<ellipse cx="${q(-4)}" cy="${q(9)}" rx="${q(2.8)}" ry="${q(1.6)}" fill="${b ? '#fff' : '#fb923c'}" stroke="${K}" stroke-width="${q(.7)}"/><ellipse cx="${q(4)}" cy="${q(9)}" rx="${q(2.8)}" ry="${q(1.6)}" fill="${b ? '#fff' : '#fb923c'}" stroke="${K}" stroke-width="${q(.7)}"/>` +
    `<ellipse cx="0" cy="${q(1)}" rx="${q(8.5)}" ry="${q(8.3)}" fill="${govde}" stroke="${K}" stroke-width="${q(.9)}"/><ellipse cx="0" cy="${q(4)}" rx="${q(4.5)}" ry="${q(3.6)}" fill="${ic}" stroke="${K}" stroke-width="${q(.5)}"/>` +
    `<circle cx="${q(-3)}" cy="${q(-1.5)}" r="${q(1.9)}" fill="#fff" stroke="${K}" stroke-width="${q(.5)}"/><circle cx="${q(3)}" cy="${q(-1.5)}" r="${q(1.9)}" fill="#fff" stroke="${K}" stroke-width="${q(.5)}"/><circle cx="${q(-2.7)}" cy="${q(-1.2)}" r="${q(.9)}" fill="${K}"/><circle cx="${q(3.3)}" cy="${q(-1.2)}" r="${q(.9)}" fill="${K}"/>` +
    `<path d="M${q(-1.6)},${q(1.6)} Q0,${q(3)} ${q(1.6)},${q(1.6)}" fill="none" stroke="${K}" stroke-width="${q(.6)}" stroke-linecap="round"/>` +
    `<circle cx="${q(-5.5)}" cy="${q(1.5)}" r="${q(1)}" fill="${b ? '#fff' : '#fda4af'}"/><circle cx="${q(5.5)}" cy="${q(1.5)}" r="${q(1)}" fill="${b ? '#fff' : '#fda4af'}"/></g>`;
}
/* Blok (yapboz biçimli, resimli). s yükseklik */
const BG = s => s * 1.12;
function hblok(x, y, s, o) {
  o = o || {}; const w = BG(s), t = s * .17, ym = y + s / 2, solDuz = o.sol === 'duz', sagDuz = o.sag === 'duz';
  const d = `M${f(x)},${f(y)} H${f(x + w)} ${sagDuz ? '' : `V${f(ym - t)} A${f(t)},${f(t)} 0 0 1 ${f(x + w)},${f(ym + t)} `}V${f(y + s)} H${f(x)} ${solDuz ? '' : `V${f(ym + t)} A${f(t)},${f(t)} 0 0 0 ${f(x)},${f(ym - t)} `}Z`;
  const renk = o.bos || o.boya ? '#fff' : (o.renk || (o.yon ? C.YON[o.yon].renk : '#fff'));
  let g = `<path d="${d}" fill="${renk}" stroke="${o.bos ? '#94a3b8' : K}" stroke-width="${f(Math.max(.45, s * .045))}" stroke-linejoin="round"${o.bos ? ` stroke-dasharray="${f(s * .1)} ${f(s * .07)}"` : ''}/>`;
  if (o.yon && !o.bos) {
    const cx = x + w / 2, cy = ym - (o.sayi != null ? s * .08 : 0), a = s * (o.sayi != null ? .24 : .3), ic = o.boya ? '#fff' : (C.YON[o.yon].koyu ? '#1e293b' : '#fff');
    g += `<g transform="translate(${f(cx)},${f(cy)}) rotate(${C.YON[o.yon].aci})"><path d="M0,${f(-a)} L${f(a * .85)},${f(-a * .05)} L${f(a * .32)},${f(-a * .05)} L${f(a * .32)},${f(a * .95)} L${f(-a * .32)},${f(a * .95)} L${f(-a * .32)},${f(-a * .05)} L${f(-a * .85)},${f(-a * .05)}Z" fill="${ic}" stroke="${o.boya ? K : 'none'}" stroke-width="${f(s * .035)}"/></g>`;
    if (o.sayi != null) g += `<rect x="${f(cx - s * .22)}" y="${f(y + s * .62)}" width="${f(s * .44)}" height="${f(s * .3)}" rx="${f(s * .06)}" fill="#fff" stroke="${K}" stroke-width="${f(s * .025)}" ${o.sayi === '' ? `stroke-dasharray="${f(s * .05)} ${f(s * .04)}"` : ''}/>` + (o.sayi !== '' ? `<text x="${f(cx)}" y="${f(y + s * .85)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${f(s * .27)}" fill="${K}">${o.sayi}</text>` : '');
  }
  return g;
}
/* Özgün tablet şeması: sol şerit = karakterler, üst = sahne, alt = blok alanı */
function tablet(x, y, w, h, o) {
  o = o || {}; const p = 2.2, kx = x + p, ky = y + p, kw = w * .17, sx = kx + kw + 1.2, sw = x + w - p - sx, sh = (h - 2 * p) * .62, by = ky + sh + 1.2, bh = y + h - p - by;
  const r = { kar: [kx, ky, kw, h - 2 * p], sah: [sx, ky, sw, sh], blk: [sx, by, sw, bh] };
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="3.2" fill="${o.boya ? '#fff' : '#475569'}" stroke="${K}" stroke-width=".8"/>`;
  g += `<rect x="${f(r.kar[0])}" y="${f(r.kar[1])}" width="${f(r.kar[2])}" height="${f(r.kar[3])}" rx="1.2" fill="${o.bos ? '#fff' : '#f3e8ff'}" stroke="#a78bfa" stroke-width=".4"${o.bos ? ' stroke-dasharray="1.2 .9"' : ''}/>`;
  g += `<rect x="${f(r.sah[0])}" y="${f(r.sah[1])}" width="${f(r.sah[2])}" height="${f(r.sah[3])}" rx="1.2" fill="${o.bos ? '#fff' : '#e0f2fe'}" stroke="#38bdf8" stroke-width=".4"${o.bos ? ' stroke-dasharray="1.2 .9"' : ''}/>`;
  g += `<rect x="${f(r.blk[0])}" y="${f(r.blk[1])}" width="${f(r.blk[2])}" height="${f(r.blk[3])}" rx="1.2" fill="${o.bos ? '#fff' : '#fef9c3'}" stroke="#facc15" stroke-width=".4"${o.bos ? ' stroke-dasharray="1.2 .9"' : ''}/>`;
  return { g, r };
}
/* Mini sahne ızgarası */
function sahneIzgara(x, y, sut, sat, hu, o) {
  o = o || {}; let g = '';
  for (let r = 0; r < sat; r++) for (let c = 0; c < sut; c++) g += `<rect x="${f(x + c * hu)}" y="${f(y + r * hu)}" width="${f(hu)}" height="${f(hu)}" fill="${o.dolgu || '#f0f9ff'}" stroke="#bae6fd" stroke-width=".35"/>`;
  return g + `<rect x="${f(x)}" y="${f(y)}" width="${f(sut * hu)}" height="${f(sat * hu)}" fill="none" stroke="#0284c7" stroke-width=".6" rx=".8"/>`;
}
const hm = (x, y, hu, c, r) => [x + c * hu + hu / 2, y + r * hu + hu / 2];

module.exports = {
  kopru: 'Kâğıt bloklarla program dizdik → bugün tablette resimli bloklarla bir karakteri sahnede yürütmeyi tanıyoruz → sonra bloklarla kendi hikâyemizi kuracağız.',
  sayfalar: [
    /* ---------- S2 · Ekranın Parçaları ---------- */
    {
      baslik: 'Ekran Parçaları', emoji: '📱', kisa: 'sahne, karakter, blok', alt: 'Blokla kodlama uygulamalarında (ör. ScratchJr) ekranın üç bölümü: sahne, karakterler, bloklar.',
      olustur() {
        /* 3 yaş */
        const t3 = tablet(36, 1, 100, 42); let g3 = t3.g + pofi(98, 15, 20, { boya: true }) + em(70, 18, '🌳', 9) + em(124, 9, '☀️', 6) + pofi(36 + 2.2 + 8.5, 9, 10);
        g3 += [0, 1, 2].map(i => hblok(t3.r.blk[0] + 4 + i * 13, t3.r.blk[1] + 2, 9.5, { yon: ['S', 'S', 'I'][i] })).join('');
        g3 += em(15, 22, '👆', 11) + yz(158, 22, 'Pofi', { boy: 3.4, renk: '#16a34a' }) + C.kesik('M150,21 C140,18 130,15 112,15', { kalin: .9 });
        /* 4 yaş */
        const t4 = tablet(44, 1, 84, 42); let g4 = t4.g + pofi(t4.r.kar[0] + t4.r.kar[2] / 2, 10, 9) + em(t4.r.kar[0] + t4.r.kar[2] / 2, 22, '🐢', 7) + pofi(100, 14, 13) + em(78, 15, '🌳', 8);
        g4 += [0, 1, 2].map(i => hblok(t4.r.blk[0] + 4 + i * 11, t4.r.blk[1] + 2, 8.5, { yon: ['S', 'I', 'S'][i] })).join('');
        const et = [['🏞️', 'sahne', 6], ['🧩', 'bloklar', 22], ['🐾', 'karakterler', 38]];
        et.forEach(e => { g4 += em(8, e[2], e[0], 7) + yz(14, e[2] + 1.1, e[1], { boy: 2.7, hiza: 'start' }) + nokta(38, e[2]); });
        g4 += nokta(t4.r.kar[0] + t4.r.kar[2] / 2, 33) + nokta(t4.r.sah[0] + t4.r.sah[2] - 6, t4.r.sah[1] + 5) + nokta(t4.r.blk[0] + t4.r.blk[2] - 5, t4.r.blk[1] + t4.r.blk[3] / 2);
        /* 5 yaş */
        const t5 = tablet(4, 1, 100, 42); let g5 = t5.g;
        g5 += pofi(t5.r.kar[0] + t5.r.kar[2] / 2, 8.5, 8.5) + em(t5.r.kar[0] + t5.r.kar[2] / 2, 19.5, '🐢', 6.5) + em(t5.r.kar[0] + t5.r.kar[2] / 2, 30.5, '🐞', 6.5);
        g5 += em(44, 12, '🌳', 9) + em(86, 10, '🌳', 9) + pofi(66, 16, 12) + em(96, 6.5, '☁️', 6);
        g5 += [0, 1, 2, 3].map(i => hblok(t5.r.blk[0] + 3 + i * 11.2, t5.r.blk[1] + 2, 8.5, { yon: ['S', 'S', 'I', 'G'][i], sag: i === 3 ? 'duz' : '' })).join('');
        [['Kaç karakter var?', 7], ['Sahnede kaç ağaç var?', 21], ['Kaç blok var?', 35]].forEach(q => { g5 += yz(112, q[1] + 1, q[0], { boy: 2.7, hiza: 'start' }) + sayiKutu(162, q[1], 7.5); });
        /* 6 yaş */
        const t6 = tablet(30, 1, 112, 42, { bos: true, boya: true }); let g6 = t6.g;
        g6 += yz(t6.r.kar[0] + t6.r.kar[2] / 2, t6.r.kar[1] + 4, 'karakter', { boy: 2.4, renk: '#a78bfa' }) + yz(t6.r.sah[0] + 3, t6.r.sah[1] + 4, 'sahnem (arka plan)', { boy: 2.4, hiza: 'start', renk: '#0284c7' }) + yz(t6.r.blk[0] + 3, t6.r.blk[1] + 4, '3 bloğum', { boy: 2.4, hiza: 'start', renk: '#a16207' });
        g6 += em(15, 14, '✏️', 9) + em(157, 14, '🖍️', 9) + yz(157, 30, 'sen tasarla!', { boy: 2.6, renk: '#64748b' });
        return [
          B(3, 'Ekrandaki karakterimiz Pofi! Sahnedeki büyük Pofi\'yi bul ve boya.', 'dikkat · boyama', g3, 'Bu tablet bir örnek çizimdir. Pofi, Barış Öğretmen\'in karakteridir; uygulamada başka karakterler de seçilebilir.'),
          B(4, 'Ekranın üç bölümü var. Soldaki adları ekrandaki doğru bölüme çizgiyle bağla.', 'bölümler · eşleştirme', g4, 'Cevap: sahne–büyük mavi alan, bloklar–alttaki sarı şerit, karakterler–soldaki mor şerit. Bölümleri parmakla gösterin.'),
          B(5, 'Ekrana iyi bak, say ve yaz: kaç karakter, sahnede kaç ağaç, kaç blok var?', 'gözlem · sayma', g5, 'Cevap: 3 karakter (Pofi, kaplumbağa, uğur böceği), 2 ağaç, 4 blok. Saymadan önce her bölümü adıyla söyletin.'),
          B(6, 'Kendi ekranını tasarla: sahneyi çiz, bir karakter ekle, alttaki alana 3 blok çiz.', 'tasarım · kendi üretimi', g6, 'Örnek: deniz sahnesi, balık karakteri, sağa–sağa–yukarı blokları. Tasarımını anlatırken bölüm adlarını kullansın.')
        ];
      }
    },
    /* ---------- S3 · Hareket Blokları ---------- */
    {
      baslik: 'Hareket Blokları', emoji: '➡️', kisa: 'blok ↔ hareket', alt: 'Ekranda karakteri yürüten bloklar: sağa, sola, yukarı, aşağı. Ok, karakterin gideceği yönü gösterir.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kutu(3, 2, 82, 40, { dolgu: '#f0f9ff', cizgi: '#bae6fd' }) + hblok(7, 6, 12, { yon: 'S', sol: 'duz', sag: 'duz' }) + yz(13.7, 22, 'sağa', { boy: 2.7 }) + pofi(32, 28, 15) + C.kesik('M41,28 L70,28', { kalin: 1.4 }) + C.basla(41, 28, 1.6) + em(76, 28, '🍎', 8);
        g3 += C.kutu(89, 2, 80, 40, { dolgu: '#f0f9ff', cizgi: '#bae6fd' }) + hblok(93, 6, 12, { yon: 'I', sol: 'duz', sag: 'duz' }) + yz(99.7, 22, 'yukarı', { boy: 2.7 }) + pofi(140, 33, 13) + C.kesik('M140,25 L140,10', { kalin: 1.4 }) + C.basla(140, 25, 1.6) + em(152, 7, '☁️', 8);
        /* 4 yaş */
        const sol4 = ['I', 'L', 'G']; let g4 = '';
        sol4.forEach((c, i) => { const y = 2 + i * 14; g4 += hblok(6, y, 11, { yon: c, sol: 'duz', sag: 'duz' }) + yz(22, y + 7, EKRAN_AD[c], { boy: 2.8, hiza: 'start' }) + nokta(40, y + 5.5); });
        const sahne4 = ['G', 'I', 'L'];
        sahne4.forEach((c, i) => { const x = 66 + i * 35, cx = x + 16, cy = 22; g4 += C.kutu(x, 2, 32, 40, { dolgu: '#f0f9ff', cizgi: '#bae6fd' }) + nokta(x - 3, 22); const d = C.YON[c]; g4 += pofi(cx, cy, 10, { silik: true }) + pofi(cx + d.dx * 11, cy + d.dy * 11, 10); });
        /* 5 yaş */
        const k5 = ['S', 'S', 'I']; const y5 = C.calistir([0, 2], k5), s5 = y5[y5.length - 1]; dogrula(s5[0] === 2 && s5[1] === 1, 'k36 5 yaş');
        let g5 = yesil(4, 13, 11) + k5.map((c, i) => hblok(16 + i * BG(11), 13, 11, { yon: c, sag: i === 2 ? 'duz' : '' })).join('') + yz(4, 34, 'Pofi nereye varır?', { boy: 2.8, hiza: 'start' });
        const sec5 = [[2, 1], [1, 2], [2, 0]]; const hu5 = 6.2;
        sec5.forEach((p, i) => { const x = 66 + i * 35, y = 6; g5 += sahneIzgara(x, y, 4, 3, hu5) + C.ikon('yildiz', ...hm(x, y, hu5, 0, 2), 4.4) + pofi(...hm(x, y, hu5, p[0], p[1]), 5.6) + yuvarlak(x + 12.4, y + 9.3, 15.5); });
        dogrula(sec5[0][0] === s5[0] && sec5[0][1] === s5[1], 'k36 5 yaş seçenek');
        /* 6 yaş */
        const hu6 = 7.6, X6 = 4, Y6 = 3.2, sut6 = 7, sat6 = 4;
        const A = [['S', 3], ['I', 2], ['L', 1]]; let p = [0, 3]; A.forEach(([c, n]) => { p = [p[0] + C.YON[c].dx * n, p[1] + C.YON[c].dy * n]; }); dogrula(p[0] === 2 && p[1] === 1, 'k36 6 yaş A');
        const elma = [5, 0];
        let g6 = sahneIzgara(X6, Y6, sut6, sat6, hu6) + pofi(...hm(X6, Y6, hu6, 0, 3), 6.6) + em(...hm(X6, Y6, hu6, elma[0], elma[1]), '🍎', 5.6);
        g6 += yz(64, 6, 'A) Pofi nereye varır? X koy:', { boy: 2.7, hiza: 'start' }) + yesil(64, 9, 10) + A.map(([c, n], i) => hblok(75 + i * BG(10), 9, 10, { yon: c, sayi: n, sag: i === 2 ? 'duz' : '' })).join('');
        g6 += yz(64, 27, 'B) Elmaya gitsin: sayıları yaz.', { boy: 2.7, hiza: 'start' }) + yesil(64, 30, 10) + [['S', ''], ['I', '']].map(([c, n], i) => hblok(75 + i * BG(10), 30, 10, { yon: c, sayi: n, sag: i === 1 ? 'duz' : '' })).join('');
        g6 += yz(132, 12, 'Bloğun altındaki', { boy: 2.5, hiza: 'start', renk: '#64748b' }) + yz(132, 15.5, 'sayı = kaç kare', { boy: 2.5, hiza: 'start', renk: '#64748b' });
        return [
          B(3, 'Blok Pofi\'yi okun gösterdiği yöne götürür. İki kesik yolun üzerinden geç.', 'yön · ince motor', g3, 'Sağa bloğu Pofi\'yi sağdaki elmaya, yukarı bloğu bulutlara götürür. Bloğun okunu parmakla gösterip "sağa!" deyin.'),
          B(4, 'Hangi blok Pofi\'yi nereye götürdü? Bloğu doğru resme çizgiyle bağla.', 'blok · sonuç eşleme', g4, 'Silik Pofi başladığı yer. Cevap: yukarı–ortadaki, sola–sağdaki, aşağı–soldaki resim.'),
          B(5, 'Yeşil başla bloğundan sonra Pofi bu blokları yapar. Yıldızdan başlar: nereye varır? Doğru resmi seç.', 'kod okuma · tahmin', g5, 'Cevap: soldaki resim. Pofi yıldızdan 2 kare sağa, 1 kare yukarı gider. Kareleri parmakla sayın.'),
          B(6, 'Blok altındaki sayı kaç kare gideceğini söyler. A\'da Pofi nereye varır? B\'de sayıları yaz.', 'sayılı blok · planlama', g6, 'A: 3 sağa, 2 yukarı, 1 sola → soldan 3., alttan 3. kare. B: sağa 5, yukarı 3. Sayıları değiştirip yeni görevler verin.')
        ];
      }
    },
    /* ---------- S4 · Kâğıt Tablet ---------- */
    {
      baslik: 'Kâğıt Tablet', emoji: '📝', kisa: 'kâğıtta blok dizme', alt: 'Aile sayfası: ekransız kodlama. Kâğıt tablette karakteri parmakla ya da kesilmiş Pofi ile yürütün.',
      olustur() {
        /* 3 yaş */
        const t3 = tablet(4, 1, 104, 42, { boya: true, bos: true }); let g3 = t3.g + em(t3.r.sah[0] + 14, t3.r.sah[1] + 8, '☀️', 7);
        g3 += em(118, 6, '✂️', 6) + `<rect x="122" y="5" width="40" height="36" rx="5" fill="none" stroke="#94a3b8" stroke-width=".7" stroke-dasharray="2 1.4"/>` + pofi(142, 22, 24, { boya: true });
        /* 4 yaş */
        const t4 = tablet(4, 1, 100, 42); let g4 = t4.g + sahneIzgara(t4.r.sah[0] + 3, t4.r.sah[1] + 2, 6, 2, 9.4, { dolgu: '#fff' }) + pofi(...hm(t4.r.sah[0] + 3, t4.r.sah[1] + 2, 9.4, 0, 1), 7.5);
        g4 += yz(t4.r.blk[0] + 3, t4.r.blk[1] + 6, 'blokları buraya koy', { boy: 2.5, hiza: 'start', renk: '#a16207' });
        g4 += em(113, 5, '✂️', 6); ['S', 'S', 'I'].forEach((c, i) => { const x = 118 + (i % 2) * 25, y = 3 + Math.floor(i / 2) * 20; g4 += `<rect x="${f(x - 1.5)}" y="${f(y - 1.5)}" width="${f(BG(14) + 5)}" height="17" rx="1" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.6 1.1"/>` + hblok(x, y, 14, { yon: c }) + yz(x + 7.8, y + 18.8, '', {}); });
        /* 5 yaş */
        const t5 = tablet(4, 1, 116, 42); const sx = t5.r.sah[0] + 4, sy = t5.r.sah[1] + 1.6, hu5 = 7.5;
        const k5 = ['S', 'S', 'I', 'I'], y5 = C.calistir([0, 2], k5), s5 = y5[y5.length - 1]; dogrula(s5[0] === 2 && s5[1] === 0, 'k36 kâğıt 5');
        let g5 = t5.g + sahneIzgara(sx, sy, 8, 3, hu5, { dolgu: '#fff' }) + pofi(...hm(sx, sy, hu5, 0, 2), 6.2) + em(...hm(sx, sy, hu5, s5[0], s5[1]), '🌷', 5.6) + em(...hm(sx, sy, hu5, 5, 1), '🌳', 5.6);
        g5 += yesil(t5.r.blk[0] + 3, t5.r.blk[1] + 1.8, 9) + [0, 1, 2, 3].map(i => hblok(t5.r.blk[0] + 13 + i * BG(9), t5.r.blk[1] + 1.8, 9, { bos: true, sag: i === 3 ? 'duz' : '' })).join('');
        g5 += yz(126, 10, 'Pofi çiçeğe', { boy: 2.8, hiza: 'start' }) + yz(126, 14, 'gitsin!', { boy: 2.8, hiza: 'start' }) + yz(126, 24, 'Boş bloklara', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + yz(126, 27.5, 'okları çiz.', { boy: 2.6, hiza: 'start', renk: '#64748b' });
        /* 6 yaş */
        const t6 = tablet(4, 1, 116, 42); const sx6 = t6.r.sah[0] + 4, sy6 = t6.r.sah[1] + 1.6;
        let g6 = t6.g + sahneIzgara(sx6, sy6, 8, 3, hu5, { dolgu: '#fff' }) + pofi(...hm(sx6, sy6, hu5, 0, 2), 6.2);
        g6 += yesil(t6.r.blk[0] + 2, t6.r.blk[1] + 1.8, 8.6) + [0, 1, 2, 3, 4, 5].map(i => hblok(t6.r.blk[0] + 11.5 + i * BG(8.6), t6.r.blk[1] + 1.8, 8.6, { bos: true, sag: i === 5 ? 'duz' : '' })).join('');
        g6 += yz(124, 7, '1. Sahneye bir hedef', { boy: 2.6, hiza: 'start' }) + yz(124, 10.6, 'çiz (✗ ya da resim).', { boy: 2.6, hiza: 'start' }) + yz(124, 18, '2. Programı yaz.', { boy: 2.6, hiza: 'start' }) + yz(124, 25.4, '3. Arkadaşın denesin:', { boy: 2.6, hiza: 'start' });
        g6 += C.kutu(126, 29, 8, 8, { kesik: .9 }) + yz(136, 34.6, 'vardı!', { boy: 2.6, hiza: 'start', renk: '#16a34a' });
        return [
          B(3, 'Kâğıt tabletin çerçevesini boya. Pofi\'yi kes; o senin oyun karakterin olsun.', 'boyama · kesme', g3, 'Makası bir büyük kullansın. Kesilen Pofi\'yi sahnede gezdirerek "sağa, yukarı" diye oynayın; ekran gerekmez.'),
          B(4, 'Üç bloğu kes, tabletin blok alanına diz. Büyüğün Pofi\'yi bloklara göre sahnede yürütsün.', 'kesme · program dizme', g4, 'Makası bir büyük kullansın. Her dizilişte Pofi başka yere gider; sağa, sağa, yukarı dizilirse 2 sağ, 1 yukarı gider.'),
          B(5, 'Pofi çiçeğe gitsin! Tabletin blok alanındaki boş bloklara doğru okları çiz.', 'program yazma · kâğıt tablet', g5, 'Bir cevap: sağa, sağa, yukarı, yukarı. Ağaca uğramadan çiçeğe varan her sıra doğrudur. Sonra kesilmiş Pofi ile deneyin.'),
          B(6, 'Arkadaşına görev ver: sahneye bir hedef çiz, programını yaz; arkadaşın denesin, vardıysa ✓ koy.', 'görev tasarlama · test', g6, 'Hedefi çocuk seçer. Program hedefe ulaşmıyorsa birlikte hatayı bulun; bu, gerçek programcıların "test" adımıdır.')
        ];
      }
    },
    /* ---------- S5 · Karakterimi Seçiyorum ---------- */
    {
      baslik: 'Karakterim', emoji: '🦊', kisa: 'karakterimi seçiyorum', alt: 'Uygulamada hikâyeye uygun karakter ve sahne seçilir. Karakter, sahnesine uymalı.',
      olustur() {
        let g3 = ''; [['pofi', 'Pofi'], ['🐢', 'kaplumbağa'], ['🐞', 'uğur böceği'], ['🦊', 'tilki']].forEach((c, i) => { const x = 22 + i * 42; g3 += (c[0] === 'pofi' ? pofi(x, 18, 18) : em(x, 18, c[0], 15)) + yuvarlak(x, 18, 13) + yz(x, 39.5, c[1], { boy: 2.7, renk: '#475569' }); });
        let g4 = ''; [['🐟', 'balık'], ['🐦', 'kuş'], ['🐰', 'tavşan']].forEach((c, i) => { const y = 7.3 + i * 14.7; g4 += em(26, y, c[0], 9) + yz(36, y + 1, c[1], { boy: 2.8, hiza: 'start' }) + nokta(58, y); });
        [['#fef3c7', '🌻', 'çayır'], ['#dbeafe', '🌊', 'deniz'], ['#e0f2fe', '☁️', 'gökyüzü']].forEach((s, i) => { const y = 1 + i * 14.7; g4 += nokta(104, y + 6.3) + `<rect x="110" y="${f(y)}" width="44" height="12.6" rx="2" fill="${s[0]}" stroke="#cbd5e1" stroke-width=".4"/>` + em(119, y + 6.3, s[1], 7.5) + yz(128, y + 7.3, s[2], { boy: 2.8, hiza: 'start' }); });
        let g5 = ''; [['#dbeafe', 'deniz', ['🐠', '🐙', '🐫']], ['#e0f2fe', 'gökyüzü', ['🐦', '🐢', '🦋']], ['#dcfce7', 'orman', ['🐳', '🦊', '🦔']]].forEach((s, i) => { const x = 3 + i * 56.3; g5 += `<rect x="${f(x)}" y="2" width="54" height="40" rx="3" fill="${s[0]}" stroke="#cbd5e1" stroke-width=".5"/>` + yz(x + 27, 8, s[1], { boy: 3, renk: '#334155' }); s[2].forEach((e, j) => { g5 += em(x + 10 + j * 17, 22, e, 10) + C.kutu(x + 6.5 + j * 17, 32, 7, 7, { kesik: .9 }); }); });
        let g6 = C.kutu(3, 2, 48, 40, { kesik: 1.1 }) + yz(27, 7.5, 'Karakterim', { boy: 2.6, renk: '#94a3b8' });
        g6 += yz(57, 8, 'Adı:', { boy: 2.8, hiza: 'start' }) + `<line x1="67" y1="8.5" x2="114" y2="8.5" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
        g6 += yz(57, 17, 'Sahnesi:', { boy: 2.8, hiza: 'start' }) + C.kutu(57, 19, 57, 22, { kesik: .9 });
        g6 += yz(120, 8, 'İlk 3 bloğu:', { boy: 2.8, hiza: 'start' }) + yesil(120, 13, 9.5) + [0, 1, 2].map(i => hblok(131 + i * BG(9.5), 13, 9.5, { bos: true, sag: i === 2 ? 'duz' : '' })).join('') + yz(120, 33, 'Ne yapacak?', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + `<line x1="120" y1="39" x2="168" y2="39" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
        return [
          B(3, 'Hangi karakterle oynamak istersin? Onun yuvarlağının üzerinden geç.', 'seçme · ifade', g3, 'Her seçim doğrudur. "Bu karakter nasıl yürür?" diye sorup birlikte onun gibi hareket edin.'),
          B(4, 'Her karakter kendi sahnesine gider. Karakteri doğru sahneyle çizgiyle eşleştir.', 'eşleştirme · mantık', g4, 'Cevap: balık–deniz, kuş–gökyüzü, tavşan–çayır. Uygulamada da karaktere uygun arka plan seçeriz.'),
          B(5, 'Her sahnede bir karakter yanlış yere gelmiş! Onun altındaki kutuya ✗ koy.', 'sınıflama · uyumsuzu bul', g5, 'Cevap: denizde deve, gökyüzünde kaplumbağa, ormanda balina uymaz. "Bu karakter nerede yaşar?" diye sorun.'),
          B(6, 'Kendi karakterini tasarla: çiz, adını koy, sahnesini çiz ve ilk 3 bloğunu yaz.', 'karakter tasarımı · plan', g6, 'Örnek: "Yıldız Balığı Pıtpıt, denizde; sağa, sağa, yukarı yüzer." Yazıları siz yazın, çizimi çocuk yapsın.')
        ];
      }
    },
    /* ---------- S6 · Ekran Süremiz Kısa ---------- */
    {
      baslik: 'Ekran Süresi', emoji: '⌛', kisa: 'kısa ve birlikte', alt: 'Aile sayfası: tablette kodlama kısa sürer ve büyükle birlikte yapılır; sonra oyun kâğıtta sürer.',
      olustur() {
        const tab = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="1.4" fill="#334155" stroke="${K}" stroke-width=".5"/><rect x="${f(x + w * .1)}" y="${f(y + h * .12)}" width="${f(w * .8)}" height="${f(h * .76)}" rx=".8" fill="#bae6fd"/>`;
        let g3 = C.kutu(10, 2, 70, 34, { dolgu: '#eef2ff', cizgi: '#c7d2fe' }) + em(30, 18, '🧒', 15) + tab(42, 15, 14, 10) + em(68, 9, '🌙', 7) + yz(45, 33, 'tek başına, gece', { boy: 2.6, renk: '#475569' });
        g3 += C.kutu(92, 2, 70, 34, { dolgu: '#fff7ed', cizgi: '#fed7aa' }) + em(108, 18, '👩', 14) + em(146, 18, '🧒', 14) + tab(120, 15, 14, 10) + yz(127, 33, 'büyükle birlikte', { boy: 2.6, renk: '#475569' });
        g3 += C.ikon('kalp', 45, 40.5, 6.5, { boya: true }) + C.ikon('kalp', 127, 40.5, 6.5, { boya: true });
        let g4 = ''; [['masada oturarak', '🪑', 1], ['yatarak, çok yakından', '🛏️', 0], ['yürürken bakarak', '🚶', 0]].forEach((d, i) => { const x = 3 + i * 56.3; g4 += C.kutu(x, 2, 54, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x + 17, 15, d[1], 13) + tab(x + 30, 10, 14, 10) + yz(x + 27, 29, d[0], { boy: 2.6, renk: '#475569' }) + em(x + 18, 36.5, '👍', 6.5) + yuvarlak(x + 18, 36.5, 4.6) + em(x + 36, 36.5, '👎', 6.5) + yuvarlak(x + 36, 36.5, 4.6); });
        let g5 = em(8, 6, '✂️', 6) + `<path d="M40,3 H132 a4,4 0 0 1 4,4 V39 a4,4 0 0 1 -4,4 H40 a4,4 0 0 1 -4,-4 V7 a4,4 0 0 1 4,-4z" fill="#fff" stroke="#94a3b8" stroke-width=".7" stroke-dasharray="2 1.4"/>`;
        g5 += `<circle cx="50" cy="13" r="5" fill="#fff" stroke="#94a3b8" stroke-width=".6"/>` + em(50, 29, '⌛', 11) + yz(98, 12, 'Ekran bitti,', { boy: 4.4, renk: '#7c3aed' }) + yz(98, 19, 'şimdi oyun!', { boy: 4.4, renk: '#7c3aed' }) + C.kutu(66, 23, 64, 17, { kesik: 1 }) + yz(98, 38, 'en sevdiğim oyun', { boy: 2.4, renk: '#94a3b8' });
        g5 += yz(152, 16, 'Kartı', { boy: 2.7, renk: '#64748b' }) + yz(152, 20, 'tabletin', { boy: 2.7, renk: '#64748b' }) + yz(152, 24, 'yanına koy.', { boy: 2.7, renk: '#64748b' });
        let g6 = C.kutu(3, 2, 56, 40, { kesik: 1.1 }) + yz(31, 7.5, 'Bugün tablette ne yaptık?', { boy: 2.5, renk: '#94a3b8' });
        [['Büyüğümle birlikte miydim?', '👩'], ['Kum saati bitince kapattık mı?', '⌛'], ['Sonra kâğıtta oynadık mı?', '📝']].forEach((q, i) => { const y = 5 + i * 11; g6 += em(68, y + 3, q[1], 6) + yz(74, y + 4.2, q[0], { boy: 2.7, hiza: 'start' }) + C.kutu(150, y, 7, 7, { kesik: .9 }) + yz(161, y + 5, '✓', { boy: 3, renk: '#16a34a', font: 'Nunito' }); });
        g6 += yz(68, 40, 'Bugünkü yıldızım:', { boy: 2.7, hiza: 'start' }) + [0, 1, 2].map(i => C.ikon('yildiz', 122 + i * 10, 38.5, 7.5, { boya: true })).join('');
        return [
          B(3, 'Tablete nasıl bakarız? Büyüğümüzle birlikte bakılan resmin altındaki kalbi boya.', 'güvenli kullanım · seçme', g3, 'Doğrusu: büyükle birlikte. Tablette kodlamayı kısa tutun ve yanında olun; ekransız kâğıt oyunlarıyla sürdürün.'),
          B(4, 'Tablete nasıl otururuz? Doğru oturuşta 👍, yanlış olanlarda 👎 işaretini yuvarlak içine al.', 'duruş · karar', g4, 'Doğru: masada oturarak, ekran gözden uzakta. Yatarak çok yakından bakmak ve yürürken bakmak uygun değildir.'),
          B(5, '"Ekran bitti" kartını kes; boş kutuya en sevdiğin oyunu çiz. Ekran bitince bu kartı göster.', 'öz düzenleme · kesme', g5, 'Makası bir büyük kullansın. Kart, ekrandan oyuna geçişi kolaylaştırır. Ekranı kapatınca karttaki oyunu birlikte oynayın.'),
          B(6, 'Bugün tablette ne yaptınız? Çiz; soruları büyüğünle cevapla, ✓ koy ve yıldızını boya.', 'değerlendirme · aile', g6, 'Tablet yoksa bu sayfayı kâğıt tablet oyunu için doldurun. Uygulamayı denediyseniz kısa ve birlikte kullanmayı sürdürün.')
        ];
      }
    }
  ]
};
/* Başlangıç bayrağı yerine özgün "başla" bloğu (yeşil daire + üçgen); yükseklik s */
function yesil(x, y, s) {
  const w = BG(s), t = s * .17, ym = y + s / 2;
  return `<path d="M${f(x + s * .2)},${f(y)} H${f(x + w)} V${f(ym - t)} A${f(t)},${f(t)} 0 0 1 ${f(x + w)},${f(ym + t)} V${f(y + s)} H${f(x + s * .2)} Q${f(x)},${f(y + s)} ${f(x)},${f(y + s * .8)} V${f(y + s * .2)} Q${f(x)},${f(y)} ${f(x + s * .2)},${f(y)}Z" fill="#fde68a" stroke="${K}" stroke-width="${f(Math.max(.45, s * .045))}"/>` +
    `<circle cx="${f(x + w / 2)}" cy="${f(ym)}" r="${f(s * .3)}" fill="#22c55e" stroke="${K}" stroke-width="${f(s * .03)}"/><path d="M${f(x + w / 2 - s * .1)},${f(ym - s * .15)} L${f(x + w / 2 + s * .16)},${f(ym)} L${f(x + w / 2 - s * .1)},${f(ym + s * .15)}Z" fill="#fff"/>`;
}

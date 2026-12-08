/* Konu 18 · Küçük mühendisler — Sürüm 16 konu modülü */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, yuvarlak, sayiKutu, nokta } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k18: ' + m); };
const adlar = kom => kom.map(c => C.YON[c].ad).join(', ');
const cerceve = (x, y, w, h, o) => C.kutu(x, y, w, h, Object.assign({ dolgu: '#fff', cizgi: '#e2e8f0', rx: 2.4 }, o || {}));
const onay = (x, y, s) => C.kutu(x - s / 2, y - s / 2, s, s, { kesik: .9, rx: 1 });
const ok = (x, y, w) => `<path d="M${f(x)},${f(y)} L${f(x + w)},${f(y)}" stroke="#94a3b8" stroke-width="1"/><path d="M${f(x + w - 2.2)},${f(y - 2)} L${f(x + w + .4)},${f(y)} L${f(x + w - 2.2)},${f(y + 2)}" fill="none" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
const kartlar = (kom, x, y, b, ara) => kom.map((c, i) => C.okKart(c, x + i * (b + (ara == null ? 1.2 : ara)), y, b)).join('');
const bosKart = (n, x, y, b, ara) => [...Array(n).keys()].map(i => C.okKart('I', x + i * (b + (ara == null ? 1.2 : ara)), y, b, { bos: true })).join('');
const icinde = (yol, sut, sat) => yol.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat);
const gulen = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/><circle cx="${f(x - r * .35)}" cy="${f(y - r * .2)}" r="${f(r * .1)}" fill="#0f172a"/><circle cx="${f(x + r * .35)}" cy="${f(y - r * .2)}" r="${f(r * .1)}" fill="#0f172a"/>`;
const yuz = (x, y, r, tip) => gulen(x, y, r) + (tip === 'g' ? `<path d="M${f(x - r * .45)},${f(y + r * .2)} Q${f(x)},${f(y + r * .65)} ${f(x + r * .45)},${f(y + r * .2)}" fill="none" stroke="#0f172a" stroke-width=".55"/>` : tip === 'd' ? `<line x1="${f(x - r * .4)}" y1="${f(y + r * .35)}" x2="${f(x + r * .4)}" y2="${f(y + r * .35)}" stroke="#0f172a" stroke-width=".55"/>` : `<path d="M${f(x - r * .45)},${f(y + r * .5)} Q${f(x)},${f(y + r * .1)} ${f(x + r * .45)},${f(y + r * .5)}" fill="none" stroke="#0f172a" stroke-width=".55"/>`);
/* Malzeme simgeleri */
const MAL = {
  kutu: (x, y, s) => `<rect x="${f(x - s / 2)}" y="${f(y - s * .4)}" width="${f(s)}" height="${f(s * .8)}" rx="${f(s * .06)}" fill="#fde68a" stroke="#92400e" stroke-width=".5"/><line x1="${f(x - s / 2)}" y1="${f(y - s * .15)}" x2="${f(x + s / 2)}" y2="${f(y - s * .15)}" stroke="#92400e" stroke-width=".4"/>`,
  rulo: (x, y, s) => `<rect x="${f(x - s * .28)}" y="${f(y - s * .45)}" width="${f(s * .56)}" height="${f(s * .9)}" fill="#e2e8f0" stroke="#475569" stroke-width=".5"/><ellipse cx="${f(x)}" cy="${f(y - s * .45)}" rx="${f(s * .28)}" ry="${f(s * .12)}" fill="#fff" stroke="#475569" stroke-width=".5"/>`,
  kapak: (x, y, s) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * .35)}" fill="#fca5a5" stroke="#b91c1c" stroke-width=".5"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(s * .18)}" fill="none" stroke="#b91c1c" stroke-width=".35"/>`
};
/* Köprü çizimleri (kitap yığınları arasında kâğıt) */
const yigin = (x, y, w) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="4" rx=".6" fill="#93c5fd" stroke="#1e3a8a" stroke-width=".4"/><rect x="${f(x + .6)}" y="${f(y + 4)}" width="${f(w - 1.2)}" height="4" rx=".6" fill="#fca5a5" stroke="#7f1d1d" stroke-width=".4"/><rect x="${f(x)}" y="${f(y + 8)}" width="${f(w)}" height="4" rx=".6" fill="#86efac" stroke="#14532d" stroke-width=".4"/>`;
function kopru(x, y, w, tip) {
  // x,y: sol yığının sol üstü; w: toplam genişlik
  const yw = 8, a = x + yw, b = x + w - yw;
  let g = yigin(x, y, yw) + yigin(x + w - yw, y, yw);
  if (tip === 'duz') g += `<path d="M${f(a - 3)},${f(y)} L${f(a)},${f(y)} Q${f((a + b) / 2)},${f(y + 9)} ${f(b)},${f(y)} L${f(b + 3)},${f(y)}" fill="none" stroke="#0f172a" stroke-width=".9"/>`;
  else if (tip === 'kenar') g += `<path d="M${f(a - 3)},${f(y)} L${f(b + 3)},${f(y)}" stroke="#0f172a" stroke-width=".9"/><path d="M${f(a)},${f(y)} L${f(a)},${f(y + 3)} M${f(b)},${f(y)} L${f(b)},${f(y + 3)}" stroke="#0f172a" stroke-width=".7"/><path d="M${f(a)},${f(y + .2)} L${f(b)},${f(y + .2)}" stroke="#0f172a" stroke-width=".3"/><path d="M${f(a + 1)},${f(y)} L${f(a + 1)},${f(y + 3)} L${f(b - 1)},${f(y + 3)} L${f(b - 1)},${f(y)}" fill="none" stroke="#0f172a" stroke-width=".6"/>`;
  else { let d = `M${f(a - 3)},${f(y)} L${f(a)},${f(y)}`; const n = 8, st = (b - a) / n; for (let i = 0; i < n; i++) d += ` L${f(a + (i + .5) * st)},${f(y + 2.6)} L${f(a + (i + 1) * st)},${f(y)}`; d += ` L${f(b + 3)},${f(y)}`; g += `<path d="${d}" fill="none" stroke="#0f172a" stroke-width=".7" stroke-linejoin="round"/>`; }
  return g;
}

module.exports = {
  kopru: 'Sınıflandırmayı öğrendik → bugün mühendis gibi planlıyor ve deniyoruz → sırada 23 Nisan oyunları var.',
  sayfalar: [
    /* ---------------- 1 · Parkur Tasarla ---------------- */
    {
      baslik: 'Parkur Tasarla', emoji: '🚧', kisa: 'parkur kur',
      alt: 'Mühendisler önce tasarlar: başlangıç, engeller, bitiş',
      olustur() {
        /* 3 yaş: parkura ne koyalım? */
        let g3 = cerceve(3, 1.5, 98, 41, { dolgu: '#f0fdf4', cizgi: '#bbf7d0' }) + C.robot(14, 30, 15, {}) + C.kesik('M22,32 C40,40 52,14 72,22 S86,30 90,18', { kalin: 1.3 }) + C.ikon('bayrak', 92, 13, 11);
        g3 += C.kutu(36, 27, 9, 9, { kesik: 1, rx: 4.5 }) + C.kutu(64, 15, 9, 9, { kesik: 1, rx: 4.5 }) + yz(52, 8, 'parkurum', { boy: 2.8, renk: '#16a34a' });
        [['🌉', 'köprü'], ['🚧', 'engel'], ['📦', 'kutu'], ['🛝', 'kaydırak']].forEach(([e, t], i) => { const x = 114 + (i % 2) * 28, y = 11 + Math.floor(i / 2) * 20; g3 += em(x, y, e, 9) + yuvarlak(x, y, 7.4) + yz(x, y + 10.5, t, { boy: 2.5, renk: '#64748b' }); });
        /* 4 yaş: iki taş koy, yol açık kalsın */
        const hu4 = 11.5, X4 = 4, Y4 = (H - 3 * hu4) / 2;
        let g4 = C.izgara({ x: X4, y: Y4, sut: 6, sat: 3, hucre: hu4, robot: { x: 0, y: 2 }, hedef: { x: 5, y: 0, ikon: 'bayrak' } });
        g4 += cerceve(80, 3, 88, 38) + C.ikon('tas', 94, 14, 13) + C.ikon('tas', 110, 14, 13) + yz(124, 15.4, '2 taşı ızgaraya çiz', { boy: 2.8, hiza: 'start' });
        g4 += yz(86, 31, 'Robi bayrağa gidebiliyor mu?', { boy: 2.8, hiza: 'start', renk: '#475569' }) + `<circle cx="146" cy="30" r="4.2" fill="#fff" stroke="#16a34a" stroke-width=".7"/>` + yz(146, 31.4, '✓', { boy: 4, renk: '#16a34a' }) + `<circle cx="159" cy="30" r="4.2" fill="#fff" stroke="#dc2626" stroke-width=".7"/>` + yz(159, 31.4, '✗', { boy: 4, renk: '#dc2626' });
        /* 5 yaş: istasyonlu parkur */
        const kom5 = ['S', 'S', 'I', 'I', 'S', 'S'], ist1 = [2, 3], ist2 = [2, 1], son5 = [4, 1];
        const y5 = C.calistir([0, 3], kom5); dogrula(icinde(y5, 6, 4) && y5[2] + '' === ist1 + '' && y5[4] + '' === ist2 + '' && y5[6] + '' === son5 + '', '5 yaş parkur');
        const hu5 = 9.6, X5 = 3, Y5 = (H - 4 * hu5) / 2;
        const mx = c => X5 + c * hu5 + hu5 / 2, my = r => Y5 + r * hu5 + hu5 / 2;
        let g5 = C.izgara({ x: X5, y: Y5, sut: 6, sat: 4, hucre: hu5, robot: { x: 0, y: 3 }, hedef: { x: son5[0], y: son5[1], ikon: 'bayrak' }, engeller: [{ x: 1, y: 2, ikon: 'tas' }, { x: 3, y: 2, ikon: 'tas' }] });
        g5 += em(mx(ist1[0]), my(ist1[1]), '🌉', 7.4) + em(mx(ist2[0]), my(ist2[1]), '🚧', 7.4);
        [[ist1, 1], [ist2, 2]].forEach(([p, n]) => { g5 += `<circle cx="${f(mx(p[0]) + 3.6)}" cy="${f(my(p[1]) - 3.4)}" r="1.9" fill="#7c3aed"/>` + yz(mx(p[0]) + 3.6, my(p[1]) - 2.4, String(n), { boy: 2.6, renk: '#fff' }); });
        g5 += C.okKart('B', 67, 8, 11) + bosKart(6, 79.6, 8, 11, 1.2) + yz(115, 33, 'Önce köprü (1), sonra engel (2), en son bayrak!', { boy: 2.7, renk: '#475569' });
        /* 6 yaş: kendi parkurunu tasarla + kontrol listesi */
        const hu6 = 8.6; let g6 = C.izgara({ x: 3, y: (H - 4 * hu6) / 2, sut: 6, sat: 4, hucre: hu6 });
        g6 += C.okKart('B', 58, 4, 9) + bosKart(8, 68, 4, 9, 1);
        const liste = ['başlangıç (Robi)', 'bitiş (bayrak)', '3 engel', 'kod yazıldı', 'ailem denedi'];
        liste.forEach((t, i) => { const x = 58 + (i % 3) * 37, y = 26 + Math.floor(i / 3) * 9; g6 += onay(x + 2.5, y - 1, 4.5) + yz(x + 6.5, y, t, { boy: 2.7, hiza: 'start', renk: '#475569' }); });
        return [
          B(3, 'Robi\'nin parkuruna ne koyalım? Sağdan en sevdiğin iki şeyi seç, yuvarlak içine al.', 'tasarım · seçim', g3, 'Seçtiklerini parkurdaki boş yuvarlaklara çizebilir. Evde yastık köprü, kutu tünel yapıp birlikte oynayın.'),
          B(4, 'Parkura 2 taş çiz ama Robi yine bayrağa gidebilsin. Sonra yolu parmakla göster.', 'tasarım · kural', g4, 'Taşları istediği kareye koyabilir; yeter ki Robi\'nin bayrağa giden bir yolu kalsın. "Robi buradan geçebilir mi?" diye sorun.'),
          B(5, 'Önce köprüye (1), sonra engele (2), sonra bayrağa git. Yolu çiz, kodu yaz.', 'planlama · kod yazma', g5, 'Bir cevap: ' + adlar(kom5) + ' (İLERİ=yukarı). Taşa basmadan istasyonlara sırayla uğruyorsa başka yol da doğru.'),
          B(6, 'Kendi parkurunu tasarla: başlangıç, bitiş, 3 engel çiz; kodunu yaz. Listeyi işaretle.', 'mühendislik · tasarım', g6, 'Mühendisler bir kontrol listesiyle çalışır. Ailece kodu deneyin: Robi engele çarpıyor mu? Çarparsa birlikte düzeltin.')
        ];
      }
    },
    /* ---------------- 2 · Malzeme Listem ---------------- */
    {
      baslik: 'Malzeme Listem', emoji: '📝', kisa: 'ne lazım?',
      alt: 'Yapmadan önce düşün: hangi malzeme, kaç tane?',
      olustur() {
        /* kutu robot çizimi */
        const kutuRobot = (x, y, s) => {
          const k = s / 30;
          return `<rect x="${f(x - 6 * k)}" y="${f(y - 15 * k)}" width="${f(12 * k)}" height="${f(9 * k)}" rx="${f(k)}" fill="#fde68a" stroke="#92400e" stroke-width=".6"/>` +
            `<circle cx="${f(x - 2.5 * k)}" cy="${f(y - 11 * k)}" r="${f(1.2 * k)}" fill="#0f172a"/><circle cx="${f(x + 2.5 * k)}" cy="${f(y - 11 * k)}" r="${f(1.2 * k)}" fill="#0f172a"/>` +
            `<rect x="${f(x - 9 * k)}" y="${f(y - 5.5 * k)}" width="${f(18 * k)}" height="${f(13 * k)}" rx="${f(k)}" fill="#fde68a" stroke="#92400e" stroke-width=".6"/>` +
            [-4.5, 0, 4.5].map(d => MAL.kapak(x + d * k, y + .5 * k, 3.6 * k)).join('') +
            MAL.rulo(x - 4.5 * k, y + 11.5 * k, 8 * k) + MAL.rulo(x + 4.5 * k, y + 11.5 * k, 8 * k);
        };
        /* 3 yaş: gerekenleri seç */
        let g3 = cerceve(3, 1.5, 46, 41) + kutuRobot(26, 21, 36);
        [['📦', 'kutu'], ['🍌', 'muz'], ['🧻', 'rulo'], ['🧸', 'ayıcık']].forEach(([e, t], i) => { const x = 66 + i * 28; g3 += em(x, 18, e, 11) + yuvarlak(x, 18, 9.4) + yz(x, 34, t, { boy: 2.8, renk: '#475569' }); });
        /* 4 yaş: kaç tane? */
        let g4 = cerceve(3, 1.5, 46, 41) + kutuRobot(26, 21, 36);
        [['kutu', 'kutu'], ['kapak', 'kapak'], ['rulo', 'rulo']].forEach(([m, t], i) => { const x = 60 + i * 37; g4 += cerceve(x, 3, 33, 38) + MAL[m](x + 16.5, 12, 11) + yz(x + 16.5, 24, t, { boy: 2.9 }) + C.kutu(x + 4, 27, 25, 10, { kesik: 1, rx: 1.6 }); });
        /* 5 yaş: evde malzeme avı */
        const av = [['📦', 'karton kutu'], ['🧻', 'rulo'], ['🥤', 'plastik bardak'], ['🔘', 'şişe kapağı'], ['🖍️', 'boya'], ['🧴', 'yapıştırıcı']];
        let g5 = '';
        av.forEach(([e, t], i) => { const x = 3 + i * 28; g5 += cerceve(x, 1.5, 26, 41) + em(x + 13, 11, e, 10) + yz(x + 13, 22.5, t, { boy: 2.45, renk: '#475569' }) + onay(x + 13, 30, 6) + yz(x + 13, 40, 'buldum', { boy: 2.4, renk: '#94a3b8' }); });
        /* 6 yaş: elimizdekiyle hangisi yapılır? */
        const stok = { kutu: 3, rulo: 2, kapak: 4 };
        const tasarim = [['A', { kutu: 2, rulo: 1, kapak: 2 }], ['B', { kutu: 4, rulo: 1, kapak: 1 }], ['C', { kutu: 1, rulo: 3, kapak: 2 }]];
        const olur = tasarim.map(([, ih]) => Object.keys(ih).every(m => ih[m] <= stok[m]));
        dogrula(olur.join() === 'true,false,false', '6 yaş stok');
        const dizi = (m, n, x, y, s, ara) => [...Array(n).keys()].map(i => MAL[m](x + i * ara, y, s)).join('');
        let g6 = cerceve(3, 1.5, 44, 41, { dolgu: '#eff6ff', cizgi: '#bfdbfe' }) + yz(25, 7, 'Elimizde', { boy: 3, renk: '#1e3a8a' });
        ['kutu', 'rulo', 'kapak'].forEach((m, i) => { g6 += dizi(m, stok[m], 10, 15 + i * 10, 6.4, 8.2); });
        tasarim.forEach(([ad, ih], j) => {
          const x = 51 + j * 39.5; g6 += cerceve(x, 1.5, 37, 41) + yz(x + 18.5, 7, ad + ' robotu', { boy: 2.9 });
          ['kutu', 'rulo', 'kapak'].forEach((m, i) => { g6 += dizi(m, ih[m], x + 6, 14 + i * 8, 5.4, 6.6); });
          g6 += yz(x + 12, 40, 'yapılır mı?', { boy: 2.5, renk: '#64748b' }) + onay(x + 29, 38.8, 5);
        });
        return [
          B(3, 'Kutu robot yapacağız! Hangi malzemeler gerekir? İkisini bul, yuvarlak içine al.', 'malzeme · seçim', g3, 'Cevap: kutu ve rulo. Muz ve ayıcık malzeme değil. Evde boş kutu ve rulo biriktirmeye başlayın.'),
          B(4, 'Bu robot için kaç kutu, kaç kapak, kaç rulo gerekir? Say, o kadar çizgi çiz.', 'sayma · malzeme listesi', g4, 'Cevap: 2 kutu (baş ve gövde), 3 kapak (düğmeler), 2 rulo (bacaklar). Robotta parmakla gösterip sayın.'),
          B(5, 'Evde malzeme avı! Listedekileri ailenle bul; bulduklarının kutusuna ✓ koy.', 'malzeme · aile', g5, 'Bulduklarınızı bir kutuda saklayın; gelecek derslerde robot yapımında işe yarar. Makas ve yapıştırıcı yetişkin gözetiminde.'),
          B(6, 'Elimizdekilerle hangi robot yapılır? Say, karşılaştır; yapılabilene ✓ koy.', 'karşılaştırma · planlama', g6, 'Cevap: yalnız A. B için kutu az (4 gerek, 3 var), C için rulo az (3 gerek, 2 var). Toplama yok; tek tek eşleyerek karşılaştırın.')
        ];
      }
    },
    /* ---------------- 3 · Arkadaşımın Yolunu Dene ---------------- */
    {
      baslik: 'Arkadaşımın Yolunu Dene', emoji: '🤝', kisa: 'dene, öner',
      alt: 'Mühendisler birbirinin işini dener ve nazikçe öneri verir',
      olustur() {
        /* 3 yaş: hangi yol bayrağa ulaşıyor? */
        let g3 = cerceve(3, 1.5, 164, 19.5) + C.robot(14, 11.5, 12, {}) + C.kesik('M22,12 C50,2 70,20 100,10 S130,12 140,11', { kalin: 1.3 }) + C.ikon('bayrak', 147, 10.5, 10) + C.ikon('yildiz', 160, 11, 7.5, { boya: true });
        g3 += cerceve(3, 22.5, 164, 19.5) + C.robot(14, 32.5, 12, {}) + C.kesik('M22,33 C40,42 56,24 76,32', { kalin: 1.3 }) + C.ikon('agac', 84, 31, 11) + C.ikon('bayrak', 147, 31.5, 10) + C.ikon('yildiz', 160, 32, 7.5, { boya: true });
        /* 4 yaş: iki ekibin kodu — ulaşıyor mu? */
        const hu4 = 10, X4 = 4, Y4 = (H - 3 * hu4) / 2, hedef4 = [2, 1];
        const e1 = ['I', 'S', 'S'], e2 = ['S', 'I', 'I'];
        const s1 = C.calistir([0, 2], e1).pop(), s2 = C.calistir([0, 2], e2).pop();
        dogrula(s1 + '' === hedef4 + '' && s2 + '' !== hedef4 + '', '4 yaş ekipler');
        let g4 = C.izgara({ x: X4, y: Y4, sut: 4, sat: 3, hucre: hu4, robot: { x: 0, y: 2 }, hedef: { x: hedef4[0], y: hedef4[1], ikon: 'bayrak' } });
        [[e1, '1. ekip'], [e2, '2. ekip']].forEach(([k, t], i) => { const y = 3 + i * 20; g4 += yz(54, y + 8, t, { boy: 3, hiza: 'start' }) + kartlar(k, 74, y, 11, 1.5) + yz(126, y + 4, 'ulaştı mı?', { boy: 2.5, renk: '#64748b' }) + `<g transform="translate(0,${y - 3})">${''}</g>`; g4 += `<circle cx="140" cy="${f(y + 10)}" r="4.4" fill="#fff" stroke="#16a34a" stroke-width=".7"/>` + yz(140, y + 11.4, '✓', { boy: 4, renk: '#16a34a' }) + `<circle cx="154" cy="${f(y + 10)}" r="4.4" fill="#fff" stroke="#dc2626" stroke-width=".7"/>` + yz(154, y + 11.4, '✗', { boy: 4, renk: '#dc2626' }); });
        /* 5 yaş: hangi kartta taşa çarpıyor? */
        const hu5 = 9.6, X5 = 3, Y5 = (H - 4 * hu5) / 2, tas5 = [2, 2], hed5 = [3, 1];
        const kod5 = ['S', 'S', 'I', 'I', 'S'], yol5 = C.calistir([0, 3], kod5);
        const carp = yol5.findIndex(p => p + '' === tas5 + '');
        dogrula(carp === 3, '5 yaş çarpma kartı');
        const dz5 = ['I', 'I', 'S', 'S', 'S'], ydz = C.calistir([0, 3], dz5);
        dogrula(ydz.every(p => p + '' !== tas5 + '') && ydz.pop() + '' === hed5 + '', '5 yaş düzeltme');
        let g5 = C.izgara({ x: X5, y: Y5, sut: 5, sat: 4, hucre: hu5, robot: { x: 0, y: 3 }, hedef: { x: hed5[0], y: hed5[1], ikon: 'kupa' }, engeller: [{ x: tas5[0], y: tas5[1], ikon: 'tas' }] });
        g5 += yz(58, 6, 'Arkadaşımın kodu:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + C.okKart('B', 58, 9, 10.5) + kartlar(kod5, 70, 9, 10.5, 1.2);
        g5 += yz(58, 32.5, 'Önerim:', { boy: 2.8, hiza: 'start', renk: '#7c3aed' }) + bosKart(5, 76, 25, 9.6, 1.2);
        /* 6 yaş: iki doğru kod — hangisi kısa? */
        const hu6 = 8.6, X6 = 3, Y6 = (H - 4 * hu6) / 2, hed6 = [3, 0];
        const k61 = ['S', 'S', 'S', 'I', 'I', 'I'], k62 = ['I', 'I', 'I', 'S', 'S', 'G', 'S', 'I'];
        const tas6 = [[1, 2], [2, 2]], ts = new Set(tas6.map(t => t + ''));
        [k61, k62].forEach((k, i) => { const y = C.calistir([0, 3], k); dogrula(icinde(y, 5, 4) && y.every(p => !ts.has(p + '')) && y[y.length - 1] + '' === hed6 + '', '6 yaş ekip ' + (i + 1)); });
        const kisa62 = k62.filter((_, i) => i !== 5 && i !== 7); const yk = C.calistir([0, 3], kisa62);
        dogrula(yk[yk.length - 1] + '' === hed6 + '' && yk.every(p => !ts.has(p + '')), '6 yaş kısaltma');
        let g6 = C.izgara({ x: X6, y: Y6, sut: 5, sat: 4, hucre: hu6, robot: { x: 0, y: 3 }, hedef: { x: hed6[0], y: hed6[1], ikon: 'hediye' }, engeller: tas6.map(t => ({ x: t[0], y: t[1], ikon: 'tas' })) });
        [[k61, '1. ekip'], [k62, '2. ekip']].forEach(([k, t], i) => { const y = 3 + i * 20; g6 += yz(50, y + 3, t, { boy: 2.8, hiza: 'start' }) + kartlar(k, 50, y + 5, 9, 1) + C.ikon('yildiz', 155, y + 9, 8.5, { boya: true }) + yz(163, y + 10, '', {}); });
        g6 += yz(110, 43, '', {});
        return [
          B(3, 'Arkadaşın iki yol çizdi. Parmağınla dene: bayrağa ulaşan yolun yıldızını boya.', 'deneme · ince motor', g3, 'Cevap: üstteki yol bayrağa ulaşır; alttaki ağaçta biter. "Alttaki yola ne önerirsin?" diye sorun: "Uzatalım!"'),
          B(4, 'İki ekip kod yazdı. Robi her kodla bayrağa ulaşıyor mu? ✓ ya da ✗ yuvarlağını boya.', 'kod deneme · kontrol', g4, 'Cevap: 1. ekip (İLERİ (yukarı), SAĞ, SAĞ) ✓ ulaşır; 2. ekip (SAĞ, İLERİ, İLERİ) ✗ ulaşmaz, bayrağın sol üst çaprazında kalır.'),
          B(5, 'Robi taşa çarpıyor! Çarptığı kartı yuvarlak içine al; kendi önerini yaz.', 'hata bulma · öneri', g5, 'Cevap: BAŞLAT\'tan sonraki 3. kart (İLERİ) taşa çarpar. Öneri: İLERİ, İLERİ (yukarı), SAĞ, SAĞ, SAĞ. Öneriyi nazikçe sunsun.'),
          B(6, 'İkisi de hediyeye varıyor. Kısa koda yıldız ver; uzunda 2 gereksiz kartı X yap.', 'karşılaştırma · iyileştirme', g6, 'Cevap: 1. ekip 6 kart, 2. ekip 8 kart; yıldız 1. ekibe. 2. ekipte GERİ (aşağı) ve son İLERİ (yukarı) gereksiz.')
        ];
      }
    },
    /* ---------------- 4 · Kâğıt Köprü Deneyi ---------------- */
    {
      baslik: 'Kâğıt Köprü Deneyi', emoji: '🌉', kisa: 'aileyle deney',
      alt: 'Aileyle deney: aynı kâğıt katlanınca daha çok yük taşır mı?',
      olustur() {
        /* 3 yaş: hangi köprü taşıyor? */
        let g3 = cerceve(6, 2, 74, 40) + kopru(14, 22, 58, 'duz') + em(43, 26.5, '🚗', 7) + yz(34, 38.5, 'düz kâğıt', { boy: 2.8, renk: '#475569' }) + `<circle cx="66" cy="37" r="3.6" fill="#fff" stroke="#0d9488" stroke-width=".7"/>`;
        g3 += cerceve(92, 2, 74, 40) + kopru(100, 22, 58, 'akordeon') + em(129, 18.6, '🚗', 7) + yz(122, 38.5, 'katlanmış kâğıt', { boy: 2.8, renk: '#475569' }) + `<circle cx="152" cy="37" r="3.6" fill="#fff" stroke="#0d9488" stroke-width=".7"/>`;
        /* 4 yaş: tahmin et, dene */
        const kare = (x, y) => `<rect x="${f(x)}" y="${f(y)}" width="5.6" height="5.6" rx=".8" fill="#fff" stroke="#94a3b8" stroke-width=".45"/>`;
        let g4 = '';
        [['duz', 'düz'], ['akordeon', 'katlı']].forEach(([t, ad], i) => {
          const y = 2 + i * 21; g4 += cerceve(3, y, 165, 19.5) + kopru(7, y + 6, 34, t) + yz(24, y + 18, ad, { boy: 2.6, renk: '#475569' });
          ['tahmin', 'sonuç'].forEach((s, j) => { const yy = y + 3 + j * 8; g4 += yz(50, yy + 4.4, s, { boy: 2.7, hiza: 'start', renk: j ? '#db2777' : '#64748b' }) + [...Array(10).keys()].map(k => kare(66 + k * 7.2, yy)).join(''); });
          g4 += em(150, y + 10, i ? '🧱' : '🧱', 7) + yz(159, y + 11, '', {});
        });
        /* 5 yaş: üç köprü — sonuç sütunları */
        let g5 = '';
        [['duz', 'düz'], ['kenar', 'kenarları katlı'], ['akordeon', 'akordeon']].forEach(([t, ad], i) => {
          const x = 3 + i * 46; g5 += cerceve(x, 1.5, 43, 41) + kopru(x + 4, 6, 35, t) + yz(x + 21.5, 23, ad, { boy: 2.6, renk: '#475569' });
          g5 += [...Array(8).keys()].map(k => `<rect x="${f(x + 3.5 + k * 4.6)}" y="27" width="4" height="4" rx=".6" fill="#fff" stroke="#94a3b8" stroke-width=".4"/>`).join('') + yz(x + 21.5, 37.5, 'kaç blok?', { boy: 2.5, renk: '#94a3b8' }) + `<circle cx="${f(x + 38)}" cy="37" r="2.6" fill="#fff" stroke="#7c3aed" stroke-width=".6"/>`;
        });
        g5 += yz(157, 12, 'Tahminim:', { boy: 2.6, renk: '#7c3aed' }) + yz(157, 17, 'en güçlüsü', { boy: 2.6, renk: '#7c3aed' }) + yz(157, 22, '○ ile işaretle', { boy: 2.4, renk: '#94a3b8' }) + em(157, 32, '🤔', 9);
        /* 6 yaş: mühendislik döngüsü */
        let g6 = '';
        [['📝', 'Planla: çiz'], ['✂️', 'Yap'], ['🧱', 'Dene: kaç blok?'], ['🔧', 'Geliştir']].forEach(([e, t], i) => { const x = 3 + i * 42; g6 += C.kutu(x, 1.5, 38, 41, { kesik: 1.2, rx: 2.4 }) + em(x + 6, 7.5, e, 6.5) + yz(x + 12, 8.6, t, { boy: 2.8, hiza: 'start', renk: '#1e3a8a' }); if (i < 3) g6 += ok(x + 38.4, 22, 3.2); });
        g6 += C.kutu(130.5, 33, 34, 7.5, { kesik: .9, rx: 1.4 }) + yz(147.5, 38, 'yeni sonuç: …', { boy: 2.5, renk: '#94a3b8' });
        return [
          B(3, 'Hangi kâğıt köprü arabayı taşıyor? O köprünün yanındaki yuvarlağı boya.', 'gözlem · neden-sonuç', g3, 'Cevap: katlanmış kâğıt. Evde iki kitap yığını ve bir A4 kâğıtla deneyin: düz kâğıt eğilir, akordeon gibi katlanan dayanır.'),
          B(4, 'Düz ve katlı kâğıt köprü kaç blok taşır? Önce tahmin et, sonra dene; kareleri boya.', 'tahmin · deney', g4, 'Büyük oyuncak bloklar kullanın. Genelde katlı köprü daha çok taşır; çocuğun kendi sonucu ne çıkarsa onu boyasın.'),
          B(5, 'Üç köprü yap, hangisi en güçlü? Önce tahmin et (○), sonra her birine blok koy, boya.', 'deney · karşılaştırma', g5, 'Aynı kâğıt, farklı katlama. Çoğunlukla akordeon en güçlü çıkar. Sıraları karşılaştırın: en çok, en az, eşit.'),
          B(6, 'Mühendis gibi çalış: köprünü planla, yap, dene; sonra daha güçlü yap.', 'mühendislik döngüsü', g6, 'Her kutuya çizsin, sayıları siz yazın. "Neyi değiştirince güçlendi?" sorusu asıl öğrenmedir. Küçük parçalarda gözetim.')
        ];
      }
    },
    /* ---------------- 5 · Mühendis Kartım ---------------- */
    {
      baslik: 'Mühendis Kartım', emoji: '🪪', kisa: 'kartını yap',
      alt: 'Bu hafta küçük bir mühendistin · kartını hazırla',
      olustur() {
        const baret = (x, y, s, bos) => `<path d="M${f(x - s * .5)},${f(y)} Q${f(x - s * .5)},${f(y - s * .55)} ${f(x)},${f(y - s * .58)} Q${f(x + s * .5)},${f(y - s * .55)} ${f(x + s * .5)},${f(y)} Z" fill="${bos ? '#fff' : '#facc15'}" stroke="#0f172a" stroke-width=".7"/><rect x="${f(x - s * .62)}" y="${f(y - s * .04)}" width="${f(s * 1.24)}" height="${f(s * .12)}" rx="${f(s * .05)}" fill="${bos ? '#fff' : '#facc15'}" stroke="#0f172a" stroke-width=".7"/><path d="M${f(x)},${f(y - s * .58)} L${f(x)},${f(y - s * .1)}" stroke="#0f172a" stroke-width=".5"/>`;
        /* 3 yaş: kimlik kartı */
        let g3 = `<rect x="34" y="2" width="104" height="40" rx="4" fill="#fff" stroke="#0f172a" stroke-width=".7"/><rect x="34" y="2" width="104" height="8" rx="4" fill="#0d9488"/><rect x="34" y="6" width="104" height="4" fill="#0d9488"/>` + yz(86, 8, 'MÜHENDİS KARTI', { boy: 3.4, renk: '#fff' });
        g3 += C.kutu(40, 13, 30, 27, { kesik: 1, rx: 2 }) + yz(55, 38, 'yüzümü çiziyorum', { boy: 2.4, renk: '#94a3b8' }) + baret(55, 22, 20, true);
        g3 += C.robot(120, 27, 18, {}) + yz(96, 18, 'Adım:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + Z.cizgiSatir(78, 25, 30) + em(20, 22, '🔧', 10) + em(154, 22, '📏', 10);
        /* 4 yaş: rozetler */
        let g4 = '';
        [['✏️', 'Planladım'], ['✂️', 'Yaptım'], ['🔍', 'Denedim']].forEach(([e, t], i) => { const x = 30 + i * 50; g4 += `<circle cx="${x}" cy="18" r="13" fill="#fff" stroke="#db2777" stroke-width=".8" stroke-dasharray="1.6 1"/><circle cx="${x}" cy="18" r="10" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>` + em(x, 18, e, 9) + `<path d="M${x - 7},29 L${x - 9},38 L${x - 4},35 L${x},39 L${x + 4},35 L${x + 9},38 L${x + 7},29" fill="#fff" stroke="#db2777" stroke-width=".6" stroke-linejoin="round"/>` + yz(x, 43, t, { boy: 2.6, renk: '#475569' }); });
        g4 += baret(160, 22, 16, true);
        /* 5 yaş: bu hafta nasıl geçti? */
        let g5 = '';
        [['🚧', 'parkur'], ['🌉', 'köprü'], ['📦', 'kutu robot']].forEach(([e, t], i) => { const x = 3 + i * 55.5; g5 += cerceve(x, 1.5, 52, 41) + em(x + 13, 14, e, 12) + yz(x + 13, 28, t, { boy: 2.8 }) + ['g', 'd', 'u'].map((tp, j) => yuz(x + 32 + (j % 2) * 11, 11 + Math.floor(j / 2) * 13 + (j === 2 ? 0 : 0), 4.4, tp)).join('') + C.ikon('yildiz', x + 13, 36, 7, { boya: true }); });
        /* 6 yaş: mühendislik döngüsü sırası */
        const adim = [['💭', 'Hayal et'], ['🔧', 'Geliştir'], ['❓', 'Sor'], ['🔨', 'Yap'], ['📝', 'Planla']];
        const dogru = ['Sor', 'Hayal et', 'Planla', 'Yap', 'Geliştir'];
        let g6 = '';
        adim.forEach(([e, t], i) => { const x = 3 + i * 30; g6 += cerceve(x, 1.5, 27, 32) + em(x + 13.5, 11, e, 10) + yz(x + 13.5, 23, t, { boy: 2.8 }) + sayiKutu(x + 13.5, 38.5, 7); });
        g6 += `<path d="M156,10 a8,8 0 1,1 -1,14" fill="none" stroke="#ea580c" stroke-width=".9"/><path d="M153,22 l2,3 l2.6,-2.4" fill="none" stroke="#ea580c" stroke-width=".9"/>` + yz(160, 34, 'sonra', { boy: 2.5, renk: '#475569' }) + yz(160, 38.5, 'yine başa!', { boy: 2.5, renk: '#475569' });
        const cev6 = adim.map(([, t]) => dogru.indexOf(t) + 1).join(', ');
        return [
          B(3, 'Mühendis kartını yap: baretini sarıya boya, kutuya kendi yüzünü çiz.', 'kimlik · boyama', g3, 'Adını siz yazın. Kartı kesip boynuna asabilirsiniz; makası bir büyük kullansın.'),
          B(4, 'Bu hafta neler yaptın? Yaptığın her işin rozetini boya: planladım, yaptım, denedim.', 'öz değerlendirme', g4, 'Mühendisler planlar, yapar ve dener. Hangi rozeti boyadıysa "Nasıl yaptın?" diye anlatmasını isteyin.'),
          B(5, 'Nasıl hissettin? Her çalışmada bir yüz seç; en sevdiğinin yıldızını boya.', 'öz değerlendirme · duygu', g5, 'Zorlanmak da öğrenmenin parçasıdır. "En çok neyi sevdin, neyi zor buldun?" diye konuşun.'),
          B(6, 'Mühendisler hangi sırayla çalışır? Kartları 1\'den 5\'e numarala.', 'sıralama · tasarım döngüsü', g6, 'Cevap (soldan): ' + cev6 + '. Sor → hayal et → planla → yap → geliştir; sonra döngü yeniden başlar.')
        ];
      }
    }
  ]
};

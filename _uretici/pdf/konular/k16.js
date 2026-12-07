/* Konu 16 · Desenler ve döngü — Sürüm 16 konu modülü (döngü yalnız 6 yaşta) */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, yuvarlak, sayiKutu } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k16: ' + m); };
const ok = (x, y, w) => `<path d="M${f(x)},${f(y)} L${f(x + w)},${f(y)}" stroke="#94a3b8" stroke-width="1"/><path d="M${f(x + w - 2.2)},${f(y - 2)} L${f(x + w + .4)},${f(y)} L${f(x + w - 2.2)},${f(y + 2)}" fill="none" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
const cerceve = (x, y, w, h) => C.kutu(x, y, w, h, { dolgu: '#fff', cizgi: '#e2e8f0', rx: 2.4 });
/* Desen öğeleri: renk + şekil birlikte (siyah-beyazda da ayırt edilir) */
const RENK = { k: '#ef4444', m: '#3b82f6', s: '#facc15', y: '#22c55e' };
const SEKIL = { k: 'o', m: 's', s: 'd', y: 't' };
const AD = { k: 'kırmızı daire', m: 'mavi kare', s: 'sarı baklava', y: 'yeşil üçgen' };
function oge(x, y, r, tip, o) {
  o = o || {}; const dol = o.bos ? '#fff' : RENK[tip], sk = o.kesik ? ' stroke-dasharray="1.2 .9"' : '', cz = o.kesik ? '#94a3b8' : '#0f172a', sw = o.kesik ? .55 : .6;
  const sek = o.notr ? 'o' : SEKIL[tip];
  if (sek === 'o') return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${dol}" stroke="${cz}" stroke-width="${sw}"${sk}/>`;
  if (sek === 's') return `<rect x="${f(x - r * .88)}" y="${f(y - r * .88)}" width="${f(r * 1.76)}" height="${f(r * 1.76)}" rx="${f(r * .3)}" fill="${dol}" stroke="${cz}" stroke-width="${sw}"${sk}/>`;
  if (sek === 'd') return `<path d="M${f(x)},${f(y - r * 1.1)} L${f(x + r * 1.05)},${f(y)} L${f(x)},${f(y + r * 1.1)} L${f(x - r * 1.05)},${f(y)}Z" fill="${dol}" stroke="${cz}" stroke-width="${sw}" stroke-linejoin="round"${sk}/>`;
  return `<path d="M${f(x)},${f(y - r * 1.05)} L${f(x + r * 1.1)},${f(y + r * .85)} L${f(x - r * 1.1)},${f(y + r * .85)}Z" fill="${dol}" stroke="${cz}" stroke-width="${sw}" stroke-linejoin="round"${sk}/>`;
}
/* Kolye ipi üzerinde boncuklar (ikinci dereceden eğri) */
function kolye(x0, x1, yUc, yAlt, desen, bosBas, r, o) {
  o = o || {}; const n = desen.length; let g = `<path d="M${f(x0 - 3)},${f(yUc - 2)} Q${f((x0 + x1) / 2)},${f(2 * yAlt - yUc)} ${f(x1 + 3)},${f(yUc - 2)}" fill="none" stroke="#64748b" stroke-width=".7"/>`;
  g += `<circle cx="${f(x0 - 3)}" cy="${f(yUc - 2)}" r="1.3" fill="#facc15" stroke="#0f172a" stroke-width=".4"/><circle cx="${f(x1 + 3)}" cy="${f(yUc - 2)}" r="1.3" fill="#facc15" stroke="#0f172a" stroke-width=".4"/>`;
  desen.forEach((t, i) => {
    const tt = (i + .5) / n, x = x0 + (x1 - x0) * tt;
    const y = (1 - tt) * (1 - tt) * yUc + 2 * tt * (1 - tt) * (2 * yAlt - yUc) + tt * tt * yUc + 1;
    const bos = o.bosIdx ? o.bosIdx.includes(i) : i >= bosBas;
    g += oge(x, y, r, t, { bos, kesik: bos && o.notr, notr: bos && o.notr });
  });
  return g;
}
/* Tekrar bloğu (6 yaş): "N kez" çerçevesi + içinde öğeler */
const dongu = (x, y, w, h, n) => C.dongu(x, y, w, h, n);

module.exports = {
  kopru: 'Büyük işi parçalara böldük → bugün tekrar eden parçayı (deseni) bulup sürdürüyoruz → 6 yaş tekrarı "kez" bloğuyla kısa yazıyor; sırada kodla resim çizmek var.',
  sayfalar: [
    /* ---------------- 1 · Boncuk Kolye ---------------- */
    {
      baslik: 'Boncuk Kolye', emoji: '📿', kisa: 'renk ve şekil deseni',
      alt: 'Boncuklar bir kurala göre dizilir · kuralı bul, kolyeyi tamamla',
      olustur() {
        const d3 = ['k', 'm', 'k', 'm', 'k', 'm', 'k', 'm'];
        const g3 = kolye(24, 160, 7, 33, d3, 6, 6) + C.robot(10, 34, 14, {});
        const d4 = ['k', 'y', 'y', 'k', 'y', 'y', 'k', 'y', 'y'];
        const g4 = kolye(12, 160, 7, 33, d4, 6, 5.6);
        const d5 = ['k', 'm', 's', 'k', 'm', 's', 'k', 'm', 's', 'k', 'm', 's'], b5 = [4, 6, 10, 11];
        const g5 = kolye(10, 162, 7, 33, d5, 99, 5, { bosIdx: b5, notr: true });
        const cev5 = b5.map(i => AD[d5[i]]).join(', ');
        /* 6 yaş: [kırmızı daire, mavi kare, mavi kare] 3 kez */
        const birim = ['k', 'm', 'm'], tekrar = 3;
        let g6 = dongu(4, 13, 46, 18, tekrar) + birim.map((t, i) => oge(15 + i * 12, 22, 4.4, t)).join('');
        g6 += yz(27, 38.5, 'kolyenin kodu', { boy: 2.6, renk: '#94a3b8' }) + ok(53, 22, 6);
        const d6 = [].concat(...Array(tekrar).fill(birim));
        g6 += kolye(64, 140, 6, 33, d6, 0, 3.7, { notr: true });
        g6 += yz(156, 9, 'Kaç boncuk?', { boy: 2.7, renk: '#475569' }) + sayiKutu(156, 17, 8) + yz(156, 29, 'Kaç mavi?', { boy: 2.7, renk: '#475569' }) + sayiKutu(156, 36.5, 8);
        dogrula(d6.length === 9 && d6.filter(t => t === 'm').length === 6, '6 yaş sayıları');
        return [
          B(3, 'Kırmızı, mavi, kırmızı, mavi… Kolyenin son iki boş boncuğunu doğru renge boya.', 'desen · renk', g3, 'Cevap: kırmızı daire, mavi kare. Desen "bir kırmızı, bir mavi". Evde makarna boncuklarla aynı kolyeyi dizin.'),
          B(4, 'Bu kolyede bir kırmızı, iki yeşil var. Boş boncukları desene göre boya.', 'desen · ABB', g4, 'Cevap: kırmızı daire, yeşil üçgen, yeşil üçgen. Deseni sesli söyleyin: "kırmızı, yeşil, yeşil…"'),
          B(5, 'Kolyenin ortasında ve sonunda boşluklar var! Boşluklara doğru boncuğu çiz ve boya.', 'desen · eksik bulma', g5, 'Kural: kırmızı daire, mavi kare, sarı baklava. Soldan boşluklar: ' + cev5 + '.'),
          B(6, 'Kolyenin kodu solda: bu üç boncuk 3 kez tekrar ediyor. Kolyeyi koda göre boya, say.', 'döngü · kod okuma', g6, 'Sıra: kırmızı, mavi, mavi (3 kez). Cevap: 9 boncuk, 6 mavi. "Kez" bloğu aynı parçayı tekrar etmenin kısa yoludur.')
        ];
      }
    },
    /* ---------------- 2 · Renk Halısı ---------------- */
    {
      baslik: 'Renk Halısı', emoji: '🧶', kisa: 'iki boyutlu desen',
      alt: 'Desen yalnız yan yana değil, alt alta da tekrar eder',
      olustur() {
        const hucre = (x, y, s, tip, bos) => bos ? `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="#fff" stroke="#94a3b8" stroke-width=".45"/>` : `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="${RENK[tip]}" stroke="#0f172a" stroke-width=".45"/>` + oge(x + s / 2, y + s / 2, s * .2, tip, {}).replace(RENK[tip], '#fff');
        const puskul = (x, y, h, n) => { let s = ''; for (let i = 0; i < n; i++) s += `<line x1="${f(x)}" y1="${f(y + (i + .5) * h / n)}" x2="${f(x - 2.4)}" y2="${f(y + (i + .5) * h / n)}" stroke="#94a3b8" stroke-width=".5"/>`; return s; };
        /* 3 yaş: çizgili halı */
        let g3 = '';
        const hx = 42, hw = 88, sh = 7.6;
        ['k', null, 'k', null, 'k'].forEach((t, i) => {
          const y = 3 + i * sh, son = i === 4;
          g3 += `<rect x="${hx}" y="${f(y)}" width="${hw}" height="${f(sh)}" fill="${son ? '#fff' : t ? RENK.k : '#fff'}" stroke="${son ? '#94a3b8' : '#0f172a'}" stroke-width=".5"${son ? ' stroke-dasharray="1.4 1"' : ''}/>`;
          if (t && !son) for (let j = 0; j < 8; j++) g3 += `<circle cx="${f(hx + 5.5 + j * 11)}" cy="${f(y + sh / 2)}" r="1.1" fill="#fff"/>`;
        });
        g3 += puskul(hx, 3, 5 * sh, 9) + puskul(hx + hw + 2.4, 3, 5 * sh, 9).replace(/x2="([\d.]+)"/g, (m, v) => `x2="${f(+v + 4.8)}"`);
        g3 += C.robot(20, 25, 22, {}) + em(152, 26, '🐈', 13);
        /* 4 yaş: dama halı, son satır boş */
        const s4 = 8.6, x4 = 38, y4 = 4.5; let g4 = '';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) { const dolu = (r + c) % 2 === 0, bos = r === 3 || (r === 2 && c >= 6); g4 += dolu ? hucre(x4 + c * s4, y4 + r * s4, s4, 'm', bos) : `<rect x="${f(x4 + c * s4)}" y="${f(y4 + r * s4)}" width="${s4}" height="${s4}" fill="#fff" stroke="${bos ? '#94a3b8' : '#0f172a'}" stroke-width=".45"/>`; }
        g4 += `<rect x="${x4}" y="${y4}" width="${f(9 * s4)}" height="${f(4 * s4)}" fill="none" stroke="#0f172a" stroke-width=".7"/>` + puskul(x4, y4, 4 * s4, 8);
        g4 += C.robot(18, 25, 22, {}) + em(150, 24, '🧹', 12);
        /* 5 yaş: kayan üç renk (her satır bir kare kayar) */
        const T5 = ['k', 's', 'm'], s5 = 8, x5 = 34, y5 = 4; let g5 = '';
        const bos5 = (r, c) => r === 3 || (r === 2 && c >= 7);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) g5 += hucre(x5 + c * s5, y5 + r * s5, s5, T5[(c + r) % 3], bos5(r, c));
        g5 += `<rect x="${x5}" y="${y5}" width="${10 * s5}" height="${4 * s5}" fill="none" stroke="#0f172a" stroke-width=".7"/>`;
        g5 += yz(18, 12, 'Her satır', { boy: 2.8, renk: '#475569' }) + yz(18, 17, 'bir kare', { boy: 2.8, renk: '#475569' }) + yz(18, 22, 'kayıyor!', { boy: 2.8, renk: '#475569' }) + em(18, 32, '🔎', 9);
        const son5 = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(c => T5[(c + 3) % 3]);
        dogrula(son5.join('') === [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(c => T5[c % 3]).join(''), '5 yaş son satır');
        g5 += C.robot(150, 25, 20, {});
        /* 6 yaş: satır kodu [● ▲ ▲] 2 kez, 4 satır */
        const birim = ['k', 'y', 'y'], s6 = 7.6, x6 = 78, y6 = 4.5; let g6 = '';
        g6 += dongu(4, 11, 40, 14, 2) + birim.map((t, i) => hucre(11 + i * 9.5, 13.8, s6 * 1.05, t)).join('') + yz(24, 32.5, '= bir satır', { boy: 2.8, renk: '#475569' }) + yz(24, 38.5, 'halıda 4 satır', { boy: 2.8, renk: '#475569' });
        g6 += ok(56, 22, 14);
        const satir = [].concat(birim, birim);
        for (let r = 0; r < 4; r++) satir.forEach((t, c) => { g6 += hucre(x6 + c * s6, y6 + r * s6, s6, t, r > 0); });
        g6 += `<rect x="${x6}" y="${y6}" width="${f(6 * s6)}" height="${f(4 * s6)}" fill="none" stroke="#0f172a" stroke-width=".7"/>` + puskul(x6, y6, 4 * s6, 7);
        const daireSay = 4 * satir.filter(t => t === 'k').length;
        dogrula(daireSay === 8, '6 yaş daire sayısı');
        g6 += yz(150, 12, 'Kaç kırmızı', { boy: 2.7, renk: '#475569' }) + yz(150, 16.5, 'daire?', { boy: 2.7, renk: '#475569' }) + sayiKutu(150, 26, 9);
        return [
          B(3, 'Çizgili halı: kırmızı, beyaz, kırmızı, beyaz… En alttaki kesik şerit hangi renk olmalı? Boya.', 'desen · çizgi', g3, 'Cevap: kırmızı. Şeritleri parmakla yukarıdan aşağı sayarak "kırmızı, beyaz…" deyin.'),
          B(4, 'Dama halısı: mavi, beyaz sırayla! Boş karelerden doğru olanları maviye boya.', 'iki boyutlu desen', g4, 'Mavi kareler çapraz komşudur; her mavinin yanında (sağ, sol, üst, alt) beyaz vardır. Son satır soldan "boş, mavi, boş…" diye gider.'),
          B(5, 'Halıda her satır bir kare kayıyor. Boş kareleri desene göre boya, şeklini de çiz.', 'desen · kural bulma', g5, 'Kural: kırmızı daire, sarı baklava, mavi kare; alt satır bir kare sola kayar. Son satır, 1. satırın aynısıdır.'),
          B(6, 'Halı ustası Robi her satırı aynı kodla örüyor. Kodu oku, halının boş satırlarını ör.', 'döngü · iki boyutlu', g6, 'Her satır: kırmızı daire, yeşil üçgen, yeşil üçgen (2 kez). 4 satırın hepsi aynı. Cevap: 8 kırmızı daire.')
        ];
      }
    },
    /* ---------------- 3 · Ok Deseni Devam ---------------- */
    {
      baslik: 'Ok Deseni Devam', emoji: '➡️', kisa: 'oklarla desen ve yol',
      alt: 'Tekrar eden okların yolu da desenlidir: merdiven, zikzak…',
      olustur(k, { yasKomut }) {
        dogrula(yasKomut(3).join('') === 'IS', '3 yaş komutları');
        /* 3 yaş: İLERİ, SAĞ, İLERİ, SAĞ, ? */
        const d3 = ['I', 'S', 'I', 'S'];
        let g3 = d3.map((c, i) => C.okKart(c, 4 + i * 20, 8, 17.5)).join('') + C.okKart('I', 84, 8, 17.5, { bos: true }) + yz(92.75, 24, '?', { boy: 11, renk: '#94a3b8' });
        g3 += `<line x1="106" y1="4" x2="106" y2="40" stroke="#e2e8f0" stroke-width=".6"/>` + yz(138, 7.5, 'Sıradaki hangisi?', { boy: 3, renk: '#475569' });
        g3 += C.okKart('S', 115, 13, 15) + yuvarlak(122.5, 22.6, 12) + C.okKart('I', 145, 13, 15) + yuvarlak(152.5, 22.6, 12);
        /* 4 yaş: SAĞ, İLERİ, İLERİ … */
        const birim4 = ['S', 'I', 'I'], d4 = [].concat(birim4, birim4);
        let g4 = d4.map((c, i) => C.okKart(c, 4 + i * 16.6, 4, 14.5)).join('') + [0, 1, 2].map(i => C.okKart('I', 4 + (6 + i) * 16.6, 4, 14.5, { bos: true })).join('');
        [0, 1, 2].forEach(p => { const x0 = 4 + p * 3 * 16.6, x1 = x0 + 2 * 16.6 + 14.5; g4 += `<path d="M${f(x0)},27 v2.4 H${f(x1)} v-2.4" fill="none" stroke="#db2777" stroke-width=".6"/>` + yz((x0 + x1) / 2, 35, (p + 1) + '. parça', { boy: 3, renk: '#db2777' }); });
        g4 += C.robot(162, 20, 15, {});
        /* 5 yaş: desen ızgarada merdiven yapar */
        const kom5 = ['I', 'S', 'I', 'S', 'I', 'S'];
        const y5 = C.calistir([0, 3], kom5), s5 = y5[y5.length - 1];
        dogrula(s5 + '' === '3,0', '5 yaş merdiven sonu');
        const hu = 9.6, X5 = 74, Y5 = (H - 4 * hu) / 2;
        let g5 = C.izgara({ x: X5, y: Y5, sut: 8, sat: 4, hucre: hu, yol: y5.slice(0, 3), yolStil: 'ok', robot: { x: 0, y: 3 }, hedef: { x: s5[0], y: s5[1], ikon: 'yildiz' }, ikonlar: [{ x: 6, y: 0, ikon: 'elma' }, { x: 5, y: 2, ikon: 'cicek' }] });
        g5 += ['I', 'S', 'I', 'S'].map((c, i) => C.okKart(c, 3 + i * 14.5, 9, 12)).join('') + yz(64.5, 21, '…', { boy: 7, renk: '#94a3b8' }) + yz(32, 36.5, 'desen böyle sürüyor', { boy: 2.7, renk: '#94a3b8' });
        /* 6 yaş: zikzak yolu tekrar bloğuyla yaz */
        const kom6 = ['S', 'I', 'S', 'I', 'S', 'I'];
        const y6 = C.calistir([0, 3], kom6), s6 = y6[y6.length - 1];
        dogrula(s6 + '' === '3,0', '6 yaş zikzak sonu');
        let g6 = C.izgara({ x: 3, y: Y5, sut: 5, sat: 4, hucre: hu, yol: y6, yolStil: 'renkli', robot: { x: 0, y: 3 }, hedef: { x: s6[0], y: s6[1], ikon: 'balik' } });
        g6 += C.okKart('B', 62, 15, 12) + ok(76, 22, 4);
        g6 += dongu(84, 12, 44, 23, '?') + C.okKart('I', 92, 14.5, 12, { bos: true }) + C.okKart('I', 108, 14.5, 12, { bos: true });
        g6 += yz(150, 15, 'Kaç kez?', { boy: 2.8, renk: '#475569' }) + sayiKutu(150, 24, 9) + yz(150, 36, 'kutuya yaz', { boy: 2.6, renk: '#94a3b8' });
        return [
          B(3, 'İLERİ (yukarı), SAĞ, İLERİ, SAĞ… Sıradaki kart hangisi? Yuvarlağın üzerinden geç.', 'ok deseni · tahmin', g3, 'Cevap: İLERİ (yukarı) kartı (yeşil, yukarı ok). Kartları sırayla söyleyip her İLERİ\'de bir adım öne, SAĞ\'da sağa adım atın.'),
          B(4, 'Ok deseni: SAĞ, İLERİ (yukarı), İLERİ… Boş kartlara sıradaki okları çiz.', 'ok deseni · ABB', g4, 'Cevap: SAĞ, İLERİ (yukarı), İLERİ (yukarı). Kartları kesip yerde dizerek de oynayabilirsiniz.'),
          B(5, 'İLERİ (yukarı), SAĞ deseni merdiven yapar! Robi\'nin yolunu desenle sürdür, yıldıza ulaş.', 'desen · yol çizme', g5, 'Cevap: İLERİ (yukarı), SAĞ, İLERİ, SAĞ, İLERİ, SAĞ. Yol merdiven gibi çıkar, yıldızda biter. Elma ve çiçek şaşırtmacadır.'),
          B(6, 'Zikzağı kısa yaz: tekrar eden 2 oku "kez" bloğuna çiz, kaç kez olduğunu yaz.', 'döngü · kodu kısaltma', g6, 'Cevap: BAŞLAT, sonra [SAĞ, İLERİ (yukarı)] 3 kez. 6 kart yerine 2 kart + "3 kez": tekrar bloğu kodu kısaltır.')
        ];
      }
    },
    /* ---------------- 4 · Desen Şarkısı ---------------- */
    {
      baslik: 'Desen Şarkısı', emoji: '👏', kisa: 'alkış-diz ritmi',
      alt: 'Desen sesle de olur · alkış ve dize vuruşla ritim kodu',
      olustur() {
        const nota = (x, y) => em(x, y, '🎵', 7);
        /* 3 yaş: ritmi yap, yaptıkça boya */
        const r3 = ['👏', '🦵', '👏', '🦵', '👏', '🦵'];
        let g3 = nota(8, 10);
        r3.forEach((e, i) => { const x = 25 + i * 24; g3 += cerceve(x - 10.5, 2, 21, 26) + em(x, 13, e, 13) + yz(x, 25, e === '👏' ? 'alkış' : 'dize vur', { boy: 2.6, renk: '#475569' }) + `<circle cx="${x}" cy="36" r="4.2" fill="#fff" stroke="#0d9488" stroke-width=".7"/>`; });
        g3 += nota(166, 30);
        /* 4 yaş: sembolle yaz */
        const sem = (x, y, t, s, bos) => t === 'a' ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * .45)}" fill="${bos ? '#fff' : '#0f172a'}" stroke="#0f172a" stroke-width=".6"/>` : `<path d="M${f(x)},${f(y - s * .5)} L${f(x + s * .55)},${f(y + s * .45)} L${f(x - s * .55)},${f(y + s * .45)}Z" fill="${bos ? '#fff' : '#0f172a'}" stroke="#0f172a" stroke-width=".6" stroke-linejoin="round"/>`;
        const kare = (x, y, s) => C.kutu(x - s / 2, y - s / 2, s, s, { kesik: 1, rx: 1.4 });
        let g4 = cerceve(3, 3, 36, 38) + em(13, 13, '👏', 9) + yz(22, 14, '=', { boy: 4.5 }) + sem(31, 13, 'a', 7) + em(13, 30, '🦵', 9) + yz(22, 31, '=', { boy: 4.5 }) + sem(31, 30, 'd', 7);
        const d4 = ['a', 'd', 'd', 'a', 'd', 'd'];
        d4.forEach((t, i) => { g4 += sem(50 + i * 13, 22, t, 8); });
        [0, 1, 2].forEach(i => { g4 += kare(50 + (6 + i) * 13, 22, 10); });
        g4 += yz(102, 39, 'alkış, diz, diz, alkış, diz, diz…', { boy: 2.7, renk: '#94a3b8' });
        /* 5 yaş: üç hareketli ritim, sembolle devam */
        const sem3 = (x, y, t, s) => t === 'c' ? `<rect x="${f(x - s * .42)}" y="${f(y - s * .42)}" width="${f(s * .84)}" height="${f(s * .84)}" fill="#0f172a"/>` : sem(x, y, t, s);
        let g5 = cerceve(3, 2, 34, 40);
        [['👏', 'a', 'alkış'], ['🦵', 'd', 'dize vur'], ['🦶', 'c', 'ayak vur']].forEach(([e, t, ad], i) => { const y = 9 + i * 12.5; g5 += em(11, y, e, 8) + sem3(22, y, t, 6) + yz(29.5, y + 1, '', {}) + yz(11, y + 6.3, ad, { boy: 2.4, renk: '#64748b' }); });
        const d5 = ['👏', '👏', '🦵', '🦶', '👏', '👏', '🦵', '🦶'];
        d5.forEach((e, i) => { g5 += em(46 + i * 10.4, 14, e, 8); });
        [0, 1, 2, 3].forEach(i => { g5 += kare(130 + i * 11, 14, 9); });
        g5 += yz(100, 33, 'Boş kutulara sıradaki 4 hareketin sembolünü çiz.', { boy: 2.8, renk: '#475569' });
        /* 6 yaş: uzun ritmi kısa yaz */
        const r6 = ['👏', '👏', '🦵', '👏', '👏', '🦵', '👏', '👏', '🦵'];
        let g6 = '';
        r6.forEach((e, i) => { const x = 10 + i * 17.5; g6 += em(x, 9, e, 9) + (i % 3 === 2 && i < 8 ? `<line x1="${f(x + 8.7)}" y1="3" x2="${f(x + 8.7)}" y2="15" stroke="#e2e8f0" stroke-width=".5"/>` : ''); });
        g6 += yz(6, 36.5, 'Kısa yazalım:', { boy: 3, hiza: 'start', renk: '#475569' });
        g6 += dongu(44, 28.5, 50, 14, '?') + [0, 1, 2].map(i => kare(54 + i * 13, 35.5, 9.5)).join('') + yz(118, 37, 'Kaç kez?', { boy: 2.8, hiza: 'start', renk: '#475569' }) + sayiKutu(147, 35.5, 9);
        return [
          B(3, 'Alkış, dizine vur… Resimlere bakıp yap; her hareketten sonra yuvarlağı boya.', 'ritim · beden', g3, 'Soldan sağa birlikte yapın, yavaş başlayın. Ritim de bir desendir: alkış-diz tekrar eder. Sonra hızlanıp yavaşlayın.'),
          B(4, 'Ritmin kodu: ● alkış, ▲ dize vur. Deseni bul, boş kutulara ● ya da ▲ çiz, sonra çal.', 'ritim · sembol', g4, 'Cevap: ● ▲ ▲ (alkış, diz, diz). Şekiller hareketin kodudur; çocuk kodu okuyup ritmi çalsın.'),
          B(5, 'Üç hareketli şarkı! Ritmi bul ve sıradaki 4 hareketi sembolle yaz: ●, ▲ ya da ■.', 'ritim · kodlama', g5, 'Desen: alkış, alkış, diz, ayak. Cevap: ● ● ▲ ■. Önce birlikte çalın, sonra çocuk kodu yazsın.'),
          B(6, 'Şarkıda tekrar eden parçayı bul: "kez" bloğuna çiz, kaç kez olduğunu yaz.', 'döngü · örüntü bulma', g6, 'Cevap: [alkış, alkış, diz] 3 kez. Sembolle: ● ● ▲. Dokuz hareket yerine üç hareket + "3 kez": bu bir döngüdür.')
        ];
      }
    },
    /* ---------------- 5 · Kendi Desenim ---------------- */
    {
      baslik: 'Kendi Desenim', emoji: '🎨', kisa: 'desen üret, aileye oynat',
      alt: 'Artık kuralı sen koyuyorsun · desenini yap, ailen devam ettirsin',
      olustur() {
        /* 3 yaş: parmak boyası tırtıl */
        let g3 = '';
        for (let i = 0; i < 9; i++) { const x = 22 + i * 14.5, y = 25 + Math.sin(i * .9) * 4; g3 += `<circle cx="${f(x)}" cy="${f(y)}" r="6.6" fill="#fff" stroke="${i < 2 ? '#0f172a' : '#94a3b8'}" stroke-width="${i < 2 ? .7 : .55}"${i < 2 ? '' : ' stroke-dasharray="1.3 .9"'}/>`; if (i < 2) g3 += yz(x, y + 1.2, (i + 1) + '. renk', { boy: 2.4, renk: '#475569' }); }
        const hx = 154, hy = 25 + Math.sin(9 * .9) * 4;
        g3 += `<circle cx="${hx + 2}" cy="${f(hy - 2)}" r="7.5" fill="#bbf7d0" stroke="#0f172a" stroke-width=".7"/><circle cx="${hx}" cy="${f(hy - 3.5)}" r="1" fill="#0f172a"/><circle cx="${hx + 4}" cy="${f(hy - 3.5)}" r="1" fill="#0f172a"/><path d="M${hx - .5},${f(hy)} Q${hx + 2},${f(hy + 2)} ${hx + 4.5},${f(hy)}" fill="none" stroke="#0f172a" stroke-width=".6"/><path d="M${hx},${f(hy - 9)} l-2,-4 M${hx + 4},${f(hy - 9)} l2,-4" stroke="#0f172a" stroke-width=".6"/>`;
        g3 += em(9, 11, '🖐️', 9);
        /* 4 yaş: yılan deseni — iki şeklini seç */
        let g4 = '';
        const yp = i => [12 + i * 13.5, 22 + Math.sin(i * 1.1) * 7];
        g4 += `<path d="${[...Array(11).keys()].map(i => (i ? 'L' : 'M') + yp(i).map(f).join(',')).join(' ')}" fill="none" stroke="#bbf7d0" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>`;
        { const [hx, hy] = yp(10); g4 += `<circle cx="${f(hx + 2)}" cy="${f(hy)}" r="8" fill="#86efac" stroke="#0f172a" stroke-width=".6"/><circle cx="${f(hx + 1)}" cy="${f(hy - 2.5)}" r="1.1" fill="#0f172a"/><circle cx="${f(hx + 5)}" cy="${f(hy - 2.5)}" r="1.1" fill="#0f172a"/><path d="M${f(hx + 9.5)},${f(hy + 1)} l3.5,0 l1.5,-1.5 M${f(hx + 13)},${f(hy + 1)} l1.5,1.5" fill="none" stroke="#dc2626" stroke-width=".6"/><path d="M${f(hx)},${f(hy + 2.5)} q2,2 4,0" fill="none" stroke="#0f172a" stroke-width=".6"/>`; }
        for (let i = 0; i < 10; i++) { const x = 12 + i * 13.5, y = 22 + Math.sin(i * 1.1) * 7; g4 += C.kutu(x - 5.5, y - 5.5, 11, 11, { kesik: i < 2 ? 0 : 1, rx: 3, cizgi: i < 2 ? '#db2777' : '#94a3b8', kalin: i < 2 ? .8 : .5 }); }
        g4 += yz(12, 38.5, '1. şeklim', { boy: 2.6, renk: '#db2777' }) + yz(26, 6.2, '2. şeklim', { boy: 2.6, renk: '#db2777' });
        /* 5 yaş: sıra sende, sıra bende */
        let g5 = '';
        for (let gr = 0; gr < 4; gr++) {
          const x0 = 4 + gr * 42; const ben = gr % 2 === 0;
          g5 += C.kutu(x0, 2, 39, 40, { dolgu: ben ? '#f5f3ff' : '#fff', cizgi: ben ? '#c4b5fd' : '#e2e8f0', rx: 2.4 }) + yz(x0 + 19.5, 8.6, ben ? 'ben' : 'ailem', { boy: 3.2, renk: ben ? '#7c3aed' : '#475569' }) + em(x0 + 19.5, 16.2, ben ? '🧒' : '🏡', 7);
          for (let j = 0; j < 3; j++) g5 += C.kutu(x0 + 2.8 + j * 11.6, 23, 10.4, 10.4, { kesik: 1, rx: 1.6 });
          g5 += yz(x0 + 19.5, 39.5, (gr + 1) + '. tur', { boy: 2.5, renk: '#94a3b8' });
        }
        /* 6 yaş: kendi desenim + döngü kodu */
        let g6 = '';
        for (let i = 0; i < 12; i++) g6 += C.kutu(4 + i * 13.8, 3, 11.4, 11.4, { kesik: 1, rx: 1.6 });
        g6 += yz(6, 23, 'Desenimin kodu:', { boy: 3, hiza: 'start', renk: '#475569' });
        g6 += dongu(40, 22, 46, 17, '?') + [0, 1, 2].map(i => C.kutu(46 + i * 12.5, 25.5, 10.4, 10.4, { kesik: 1, rx: 1.6 })).join('') + yz(95, 32, 'Kaç kez?', { boy: 2.9, hiza: 'start', renk: '#475569' }) + sayiKutu(124, 31, 9) + C.robot(152, 31, 16, {});
        return [
          B(3, 'Parmak boyasıyla tırtıla sırayla iki renk bas. Renkleri sen seç!', 'kendi deseni · ince motor', g3, 'İlk iki halkaya iki renk seçsin, sonra "1. renk, 2. renk" diye sırayla devam etsin. Parmak boyası yoksa keçeli kalem de olur.'),
          B(4, 'Yılan desenim: ilk iki kutuya iki farklı şekil çiz, yılanın gövdesinde sırayla tekrar et.', 'kendi deseni · AB', g4, 'Örnek: kalp, yıldız, kalp, yıldız… Bitince "Senin desenin ne?" diye sorun; kuralı kendi sözleriyle söylesin.'),
          B(5, 'Sıra sende, sıra bende: 1. turda 3 parçalı bir desen çiz; ailen 2. turu çizsin, sen 3. turu…', 'desen · sıra alma', g5, 'Ailece sırayla aynı deseni sürdürün. Bir turda bilerek hata yapın; çocuk hatayı bulsun. Sonra kuralı değiştirin.'),
          B(6, 'Kendi desenini 12 kutuya çiz; sonra kodunu "kez" bloğuyla kısa yaz.', 'döngü · kendi kodu', g6, 'Örnek: [yıldız, kalp, kalp] 4 kez = 12 kutu. Tekrar eden parça 2 kutuysa 6 kez, 4 kutuysa 3 kez olur.')
        ];
      }
    }
  ]
};

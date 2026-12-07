/* Konu 8 · Yön Ustası rozeti — dönem sonu: karma görevler, bingo, öz değerlendirme, anlatma. BAŞLAT kartı yok. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kes, nokta, yuvarlak, sayiKutu } = Z;
const f = C.f;
const T = (x, y, t, boy, renk, o) => yz(x, y, t, Object.assign({ boy: boy || 3, renk: renk || '#0f172a' }, o || {}));
const dogrula = (k, m) => { if (!k) throw new Error('k08: ' + m); };
const kz = '#0f172a';
const SIRA = ['I', 'S', 'G', 'L'];
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' };
const SAYFA_YON = { I: 'yukarı', S: 'sağa', G: 'aşağı', L: 'sola' };
const kartlar = (kom, x, y, s, ara, o) => kom.map((c, i) => C.okKart(c, x + i * (s + ara), y, s, o)).join('');
const boslar = (n, x, y, s, ara) => Array.from({ length: n }, (_, i) => C.okKart('I', x + i * (s + ara), y, s, { bos: true })).join('');
const don = (yon, c) => c === 'S' ? SIRA[(SIRA.indexOf(yon) + 1) % 4] : c === 'L' ? SIRA[(SIRA.indexOf(yon) + 3) % 4] : yon;
function adlar(kom) { let i1 = false, g1 = false; return kom.map(c => { if (c === 'I' && !i1) { i1 = true; return 'İLERİ (yukarı)'; } if (c === 'G' && !g1) { g1 = true; return 'GERİ (aşağı)'; } return AD[c]; }).join(', '); }
const son = (bas, kom) => { const y = C.calistir(bas, kom); return y[y.length - 1]; };
const icinde = (yol, sut, sat) => yol.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat);
/* Üstten Robi (yüz: gözler + turuncu tampon) */
function ust(x, y, s, yon, o) {
  o = o || {}; const k = s / 22;
  let g = o.gozsuz ? '' : `<rect x="-11" y="-5" width="3.2" height="10" rx="1.2" fill="#334155" stroke="${kz}" stroke-width=".8"/><rect x="7.8" y="-5" width="3.2" height="10" rx="1.2" fill="#334155" stroke="${kz}" stroke-width=".8"/>`;
  g += `<rect x="-8.5" y="-9" width="17" height="18" rx="5" fill="${o.gozsuz ? '#fff' : '#38bdf8'}" stroke="${kz}" stroke-width="1.1"/>`;
  if (!o.gozsuz) g += `<rect x="-5.5" y="-10.6" width="11" height="2.4" rx="1.1" fill="#f97316" stroke="${kz}" stroke-width=".7"/><circle cx="-3.3" cy="-4.6" r="1.7" fill="${kz}"/><circle cx="3.3" cy="-4.6" r="1.7" fill="${kz}"/><circle cx="-2.8" cy="-5.1" r=".55" fill="#fff"/><circle cx="3.8" cy="-5.1" r=".55" fill="#fff"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${C.YON[yon].aci}) scale(${f(k)})">${g}</g>`;
}
/* Rozet: tırtıklı daire (+ kurdele) */
function rozet(cx, cy, r, o) {
  o = o || {}; let p = '';
  for (let i = 0; i < 32; i++) { const a = i * Math.PI / 16, rr = i % 2 ? r * .9 : r; p += (i ? 'L' : 'M') + f(cx + rr * Math.sin(a)) + ',' + f(cy - rr * Math.cos(a)); }
  let g = '';
  if (o.kurdele) g += `<path d="M${f(cx - r * .55)},${f(cy + r * .5)} L${f(cx - r * .85)},${f(cy + r * 1.62)} L${f(cx - r * .55)},${f(cy + r * 1.42)} L${f(cx - r * .3)},${f(cy + r * 1.62)} L${f(cx - r * .1)},${f(cy + r * .6)}Z M${f(cx + r * .55)},${f(cy + r * .5)} L${f(cx + r * .85)},${f(cy + r * 1.62)} L${f(cx + r * .55)},${f(cy + r * 1.42)} L${f(cx + r * .3)},${f(cy + r * 1.62)} L${f(cx + r * .1)},${f(cy + r * .6)}Z" fill="${o.boya ? '#fff' : '#ef4444'}" stroke="${kz}" stroke-width=".6" stroke-linejoin="round"/>`;
  g += `<path d="${p}Z" fill="${o.boya ? '#fff' : '#facc15'}" stroke="${kz}" stroke-width=".7" stroke-linejoin="round"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * .74)}" fill="#fff" stroke="${kz}" stroke-width=".5"/>`;
  return g;
}
/* Kontur ok (boyanacak) */
function okK(x, y, s, yon) { return `<g transform="translate(${f(x)},${f(y)}) rotate(${C.YON[yon].aci}) scale(${f(s / 10)})"><path d="M0,-5 L4.5,-.5 L1.8,-.5 L1.8,4.5 L-1.8,4.5 L-1.8,-.5 L-4.5,-.5Z" fill="#fff" stroke="${kz}" stroke-width=".9" stroke-linejoin="round"/></g>`; }
const okD = (x, y, s, yon) => `<g transform="translate(${f(x)},${f(y)}) rotate(${C.YON[yon].aci}) scale(${f(s / 10)})"><path d="M0,-5 L4.5,-.5 L1.8,-.5 L1.8,4.5 L-1.8,4.5 L-1.8,-.5 L-4.5,-.5Z" fill="${kz}"/></g>`;
/* Durak çerçevesi */
function durak(x, w, no) { return C.kutu(x, 1.5, w, 41, { dolgu: '#fff', cizgi: '#cbd5e1', rx: 2.5 }) + T(x + 2.5, 6, no + '. durak', 2.6, '#64748b', { hiza: 'start' }) + C.ikon('yildiz', x + w - 5, 6, 7, { boya: true }); }
/* Yüz (boyanacak) */
function yuz(x, y, r, tip) {
  let a = tip === 'gul' ? `<path d="M${f(x - r * .45)},${f(y + r * .15)} Q${f(x)},${f(y + r * .7)} ${f(x + r * .45)},${f(y + r * .15)}" fill="none" stroke="${kz}" stroke-width=".55" stroke-linecap="round"/>` :
    tip === 'orta' ? `<line x1="${f(x - r * .4)}" y1="${f(y + r * .35)}" x2="${f(x + r * .4)}" y2="${f(y + r * .35)}" stroke="${kz}" stroke-width=".55" stroke-linecap="round"/>` :
      `<path d="M${f(x - r * .45)},${f(y + r * .4)} q${f(r * .22)},${f(-r * .2)} ${f(r * .45)},0 t${f(r * .45)},0" fill="none" stroke="${kz}" stroke-width=".55" stroke-linecap="round"/>`;
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${kz}" stroke-width=".6"/><circle cx="${f(x - r * .33)}" cy="${f(y - r * .2)}" r="${f(r * .1)}" fill="${kz}"/><circle cx="${f(x + r * .33)}" cy="${f(y - r * .2)}" r="${f(r * .1)}" fill="${kz}"/>` + a;
}
const yuzler = (x, y, r, ara) => yuz(x, y, r, 'gul') + yuz(x + ara, y, r, 'orta') + yuz(x + 2 * ara, y, r, 'dus');
const cizgi = (x, y, w) => `<line x1="${f(x)}" y1="${f(y)}" x2="${f(x + w)}" y2="${f(y)}" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
function balon(x, y, w, h, kx, ky) {
  return `<path d="M${f(x + 4)},${f(y)} H${f(x + w - 4)} Q${f(x + w)},${f(y)} ${f(x + w)},${f(y + 4)} V${f(y + h - 4)} Q${f(x + w)},${f(y + h)} ${f(x + w - 4)},${f(y + h)} H${f(x + 14)} L${f(kx)},${f(ky)} L${f(x + 7)},${f(y + h)} H${f(x + 4)} Q${f(x)},${f(y + h)} ${f(x)},${f(y + h - 4)} V${f(y + 4)} Q${f(x)},${f(y)} ${f(x + 4)},${f(y)}Z" fill="#fff" stroke="${kz}" stroke-width=".6" stroke-linejoin="round"/>`;
}
function dugmeK(x, y, r, yon) { return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${kz}" stroke-width=".6"/>` + okK(x, y, r * 1.3, yon); }

module.exports = {
  kopru: 'İleri, geri ve dönüşleri öğrendik → bugün dört yönü oyunlarla tekrar edip rozetimizi alıyoruz → sırada robotun düğmeleri var.',
  sayfalar: [
    /* ---------- S2 · Rozetimi Tasarlıyorum ---------- */
    { baslik: 'Rozetimi Tasarlıyorum', emoji: '🏅', kisa: 'boya, tasarla', alt: 'Dört yönü öğrendin, artık bir Yön Ustasısın! Rozetini kendin hazırla',
      olustur() {
        const serit = (cx, y) => `<rect x="${f(cx - 15)}" y="${f(y)}" width="30" height="5.6" rx="1.4" fill="#fff" stroke="${kz}" stroke-width=".5"/>` + T(cx, y + 4.2, 'YÖN USTASI', 3);
        /* 3 yaş */
        let g3 = rozet(86, 16, 15, { kurdele: true, boya: true }) + C.robot(86, 13.5, 15, { boya: true }) + serit(86, 22.5);
        g3 += C.ikon('yildiz', 38, 22, 17, { boya: true }) + C.ikon('yildiz', 134, 22, 17, { boya: true }) + C.ikon('kalp', 12, 12, 9, { boya: true }) + C.ikon('kalp', 160, 32, 9, { boya: true });
        /* 4 yaş */
        let g4 = rozet(30, 16, 15, { kurdele: true }) + C.robot(30, 13.5, 15, {}) + serit(30, 22.5);
        const kurd = (cx, yon, ad, alt) => `<path d="M${cx - 9},3 H${cx + 9} V37 L${cx},31 L${cx - 9},37Z" fill="#fff" stroke="${kz}" stroke-width=".6" stroke-linejoin="round"/>` + okK(cx, 14, 13, yon) + T(cx, 25, ad, 2.8) + (alt ? T(cx, 28.6, alt, 2.3, '#64748b') : '');
        g4 += kurd(74, 'I', 'İLERİ', '(yukarı)') + kurd(98, 'G', 'GERİ', '(aşağı)') + kurd(122, 'S', 'SAĞ');
        g4 += C.kutu(141, 3, 28, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + T(155, 7.6, 'renkler', 2.5, '#64748b') + ['I', 'G', 'S'].map((c, i) => C.okKart(c, 149.5 + 0, 9.5 + i * 10.4, 7.6, { yazisiz: true }) + T(160, 14.2 + i * 10.4, '', 2)).join('');
        /* 5 yaş */
        let g5 = rozet(30, 22, 19, {});
        g5 += okK(30, 8.5, 8, 'I') + okK(43.5, 22, 8, 'S') + okK(30, 35.5, 8, 'G') + okK(16.5, 22, 8, 'L') + `<circle cx="30" cy="22" r="8" fill="#fff" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1.2 .8"/>`;
        g5 += kartlar(['I', 'G', 'S', 'L'], 64, 4, 11, 4) + T(93, 27, 'Okları kartlardaki renge boya.', 2.9, '#475569') + T(93, 32.5, 'Ortadaki yuvarlağa kendi resmini çiz.', 2.9, '#475569');
        g5 += T(126, 41, 'Adım:', 3, kz, { hiza: 'start' }) + cizgi(137, 41.4, 32);
        /* 6 yaş: rozet şifresi */
        const ornek = ['I', 'I', 'I', 'S', 'S', 'S'];
        dogrula(icinde(C.calistir([0, 3], ornek), 4, 4) && son([0, 3], ornek).join() === '3,0', 's2 6 yaş örnek');
        const hu = 5.6, gx = 30 - 2 * hu, gy = 22 - 2 * hu;
        let g6 = rozet(30, 22, 20, {}) + C.izgara({ x: gx, y: gy, sut: 4, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, hedef: { x: 3, y: 0, ikon: 'yildiz' } });
        g6 += T(58, 8, 'Rozet şifren: Robi\'yi yıldıza götüren 6 kart', 3, kz, { hiza: 'start' }) + boslar(6, 58, 12, 10, 2.2);
        g6 += T(58, 38, 'Arkadaşın şifreni çözdü mü?', 2.9, '#475569', { hiza: 'start' }) + em(140, 37, '👍', 6.5) + yuvarlak(140, 37, 4.5) + em(152, 37, '👎', 6.5) + yuvarlak(152, 37, 4.5);
        return [
          B(3, 'Yön Ustası rozetini boya! Ortadaki Robi\'ye ve yıldızlara en sevdiğin renkleri ver.', 'boyama · ince motor', g3, 'Boyadıktan sonra rozeti keserek kazağına iliştirebilirsiniz (makası bir büyük kullansın). Bu dönem öğrendiklerini konuşun.'),
          B(4, 'Kurdelelerdeki okları doğru renge boya: İLERİ yeşil, GERİ kırmızı, SAĞ mavi.', 'renk-yön · eşleme', g4, 'Cevap: yukarı ok yeşil (İLERİ, yukarı), aşağı ok kırmızı (GERİ, aşağı), sağa ok mavi (SAĞ). Kenardaki kartlar ipucudur.'),
          B(5, 'Rozetin dört okunu Tale-Bot renklerine boya, ortaya kendi resmini çiz, adını yazdır.', 'dört yön · tasarım', g5, 'Yukarı ok yeşil (İLERİ, yukarı), aşağı ok kırmızı (GERİ, aşağı), sağa ok mavi, sola ok sarı. Adını birlikte yazın.'),
          B(6, 'Rozetine bir şifre koy: Robi\'yi yıldıza götüren 6 kartı çiz. Arkadaşın çözsün!', 'kodlama · üretme', g6, 'Örnek: İLERİ (yukarı) 3 kez, SAĞ 3 kez. Sıra değişebilir (ör. SAĞ, İLERİ, SAĞ…); yıldıza 6 kartta varıyorsa doğrudur.')
        ];
      } },
    /* ---------- S3 · Yön Ustası Parkuru ---------- */
    { baslik: 'Yön Ustası Parkuru', emoji: '🏁', kisa: 'durak durak görev', alt: 'Dönemin bütün becerileri bir parkurda: her durağı bitir, yıldızını boya',
      olustur() {
        /* 3 yaş */
        let g3 = durak(2, 82, 1) + C.okKart('I', 14, 14, 13) + C.robot(56, 33, 13, {}) + C.kesik('M56,25 L56,14', { kalin: 1.4 }) + C.basla(56, 25, 1.5) + em(56, 9.5, '🍎', 8);
        g3 += durak(88, 82, 2) + C.okKart('G', 100, 14, 13) + C.robot(142, 11, 13, {}) + C.kesik('M142,19 L142,30', { kalin: 1.4 }) + C.basla(142, 19, 1.5) + em(142, 35, '⚽', 8);
        /* 4 yaş */
        let g4 = durak(2, 54, 1) + C.robot(10, 16, 9, {}) + T(17, 17.2, '→', 3.6, '#94a3b8') + em(25, 16, '🍓', 6.5) + kartlar(['I', 'G', 'S'], 32, 9.5, 6.5, 1) + ['I', 'G', 'S'].map((c, i) => yuvarlak(35.25 + i * 7.5, 13.7, 4.6)).join('') + T(29, 34, 'Sağa götüren kartı', 2.5, '#64748b') + T(29, 37.6, 'yuvarlak içine al', 2.5, '#64748b');
        const s2 = son([0, 2], ['I', 'I']);
        g4 += durak(59, 54, 2) + C.izgara({ x: 66, y: 9, sut: 1, sat: 3, hucre: 10, robot: { x: 0, y: 2 } }) + kartlar(['I', 'I'], 82, 14, 8, 1.5) + T(98, 35, 'Durduğu yere X', 2.5, '#64748b');
        g4 += durak(116, 54, 3) + C.izgara({ x: 120, y: 11, sut: 4, sat: 1, hucre: 10, robot: { x: 0, y: 0 } }) + em(155, 16, '🧀', 7) + T(140, 29, 'Kaç kare gider?', 2.5, '#64748b') + sayiKutu(140, 36, 6.5);
        /* 5 yaş */
        const k51 = ['I', 'S', 'S'], s51 = son([0, 2], k51); dogrula(icinde(C.calistir([0, 2], k51), 3, 3), 's3 5 yaş d1');
        let g5 = durak(2, 54, 1) + C.izgara({ x: 5, y: 9, sut: 3, sat: 3, hucre: 9, robot: { x: 0, y: 2 } }) + kartlar(k51, 34, 10, 6.4, .8) + T(43, 32, 'Durduğu kareye', 2.5, '#64748b') + T(43, 35.6, 'X koy', 2.5, '#64748b');
        const yol52 = C.calistir([0, 2], ['I', 'S', 'I']); dogrula(icinde(yol52, 3, 3), 's3 5 yaş d2');
        g5 += durak(59, 54, 2) + C.izgara({ x: 62, y: 9, sut: 3, sat: 3, hucre: 9, robot: { x: 0, y: 2 }, hedef: { x: 1, y: 0, ikon: 'kalp' }, yol: yol52, yolStil: 'renkli' }) + C.okKart('I', 91, 12, 6.6) + C.okKart('I', 98.2, 12, 6.6, { bos: true }) + C.okKart('I', 105.4, 12, 6.6) + T(100, 32, 'Eksik kartı çiz', 2.5, '#64748b');
        const d53 = don('I', 'L');
        g5 += durak(116, 54, 3) + ust(127, 24, 12, 'I') + C.okKart('L', 136, 18.6, 8) + T(149, 25.5, '→', 3.6, '#94a3b8') + ust(160, 24, 12, 'I', { gozsuz: true }) + T(143, 37.5, 'Gözlerini çiz', 2.5, '#64748b');
        /* 6 yaş */
        const k61 = ['I', 'I', 'S', 'S', 'S']; dogrula(son([0, 2], k61).join() === '3,0', 's3 6 yaş d1');
        let g6 = durak(2, 54, 1) + C.izgara({ x: 5, y: 9, sut: 4, sat: 3, hucre: 7.4, robot: { x: 0, y: 2 }, hedef: { x: 3, y: 0, ikon: 'bayrak' } }) + boslar(5, 4.5, 33, 5.6, 1) + T(46, 14, 'Kodu', 2.5, '#64748b') + T(46, 17.6, 'yaz', 2.5, '#64748b');
        const yol62 = C.calistir([0, 2], ['I', 'I', 'S']), k62 = ['I', 'G', 'S'];
        dogrula(son([0, 2], k62).join() !== yol62[3].join(), 's3 6 yaş d2 hatalı olmalı');
        g6 += durak(59, 54, 2) + C.izgara({ x: 62, y: 9, sut: 3, sat: 3, hucre: 9, robot: { x: 0, y: 2 }, hedef: { x: 1, y: 0, ikon: 'elma' }, yol: yol62, yolStil: 'renkli' }) + kartlar(k62, 91, 11, 6.6, .9) + T(100, 31, 'Yanlış karta', 2.5, '#64748b') + T(100, 34.6, 'X koy', 2.5, '#64748b');
        const d63 = don(don('S', 'S'), 'S');
        g6 += durak(116, 54, 3) + ust(124, 24, 10, 'S') + kartlar(['S', 'S'], 131, 19.2, 7, .8) + T(150.5, 25.5, '→', 3.4, '#94a3b8') + ust(161, 24, 11, 'I', { gozsuz: true }) + T(143, 37.5, 'Gözlerini çiz', 2.5, '#64748b');
        return [
          B(3, 'İki durak var! Kartı oku, Robi\'nin yolunun üzerinden geç. Bitirince yıldızı boya.', 'yön · ince motor', g3, '1. durak: İLERİ (yukarı) ile elmaya, 2. durak: GERİ (aşağı) ile topa gidilir. Her durakta yıldızı boyayıp kutlayın.'),
          B(4, 'Üç durağı sırayla bitir. Her durağı bitirince köşedeki yıldızı boya.', 'karma görev · yön', g4, `1: SAĞ kartı (mavi) · 2: Robi ${3 - s2[1]}. kareye, yani en üste çıkar · 3: 3 kare. İLERİ (yukarı) kartı yukarı götürür.`),
          B(5, 'Üç durak: kodu oku, eksik kartı bul, dönen Robi\'nin gözlerini çiz. Yıldızları boya!', 'karma görev · kod', g5, `1: Robi soldan ${s51[0] + 1}. sütun en üst sırada durur (İLERİ yukarı) · 2: eksik kart SAĞ · 3: SOL dönüşten sonra Robi ${SAYFA_YON[d53]} bakar.`),
          B(6, 'Üç zor durak: kodu yaz, yanlış kartı bul, iki dönüşü çöz. Her durakta yıldızını kazan!', 'karma görev · hata ayıklama', g6, `1: ${adlar(k61)} · 2: GERİ (aşağı) yanlış, yerine İLERİ · 3: SAĞ, SAĞ ile Robi sağdan ${SAYFA_YON[d63]} döner.`)
        ];
      } },
    /* ---------- S4 · Yön Bingosu ---------- */
    { baslik: 'Yön Bingosu', emoji: '🎲', kisa: 'aileyle bingo', alt: 'Büyüğün yönü söylesin, sen kartında bul ve boya: bir sırayı dolduran "Bingo!" der',
      olustur({ r }) {
        const hucre = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" fill="#fff" stroke="#64748b" stroke-width=".4"/>`;
        const cagir = (yon, x, y, s) => C.kutu(x - 1.5, y - 1.5, s + 3, s * 1.28 + 3, { kesik: 1, dolgu: '#fff' }) + C.okKart(yon, x, y, s);
        /* 3 yaş */
        const d3 = ['I', 'G', 'G', 'I'];
        let g3 = ''; d3.forEach((c, i) => { const x = 18 + (i % 2) * 20, y = 2 + Math.floor(i / 2) * 20; g3 += hucre(x, y, 20, 20) + C.okKart(c, x + 4.5, y + 2, 11, { boya: true }); });
        g3 += T(110, 7, 'Büyüğün için çağırma kartları', 2.7, '#64748b') + cagir('I', 90, 12, 14) + cagir('G', 116, 12, 14) + em(78, 22, '✂️', 6) + T(152, 22, 'BİNGO!', 5.5, '#7c3aed') + em(152, 33, '🎉', 8);
        /* 4 yaş */
        const d4 = r.karistir(['I', 'I', 'I', 'G', 'G', 'G', 'S', 'S', 'S']);
        let g4 = ''; d4.forEach((c, i) => { const x = 6 + (i % 3) * 14, y = 1 + Math.floor(i / 3) * 14; g4 += hucre(x, y, 14, 14) + C.okKart(c, x + 2.6, y + 1, 8.8, { boya: true }); });
        g4 += T(92, 7, 'Çağırma kartları', 2.7, '#64748b') + ['I', 'G', 'S'].map((c, i) => cagir(c, 64 + i * 19, 12, 12)).join('') + em(56, 22, '✂️', 6) + T(148, 18, 'Bir sıra', 2.9, '#475569') + T(148, 23, 'dolunca', 2.9, '#475569') + T(148, 30, 'BİNGO!', 5, '#db2777');
        /* 5 yaş: oklu Robi resimleri, sözlü çağrı */
        const d5 = r.karistir(['I', 'I', 'I', 'G', 'G', 'G', 'S', 'S', 'S', 'L', 'L', 'L']);
        let g5 = ''; d5.forEach((c, i) => { const x = 4 + (i % 4) * 15, y = 2 + Math.floor(i / 4) * 13.3; g5 += hucre(x, y, 15, 13.3) + C.robot(x + 7.5 - C.YON[c].dx * 3, y + 6.9 - C.YON[c].dy * 2.6, 7.5, {}) + okD(x + 7.5 + C.YON[c].dx * 4.4, y + 6.7 + C.YON[c].dy * 4, 4.4, c); });
        g5 += T(110, 7, 'Büyüğün sesli okusun:', 2.7, '#64748b') + [['İLERİ', '(yukarı)'], ['GERİ', '(aşağı)'], ['SAĞ', ''], ['SOL', '']].map((w, i) => C.kutu(70 + i * 20, 11, 18, 14, { kesik: 1, dolgu: '#fff' }) + T(79 + i * 20, 18.5, w[0], 3.4) + (w[1] ? T(79 + i * 20, 22.5, w[1], 2.4, '#64748b') : '')).join('') + T(110, 34, 'Kart rengi yok: oka bak!', 3, '#7c3aed') + em(158, 34, '✂️', 5.5);
        /* 6 yaş: iki adımlı yol resimleri */
        const kombi = []; SIRA.forEach(a => SIRA.forEach(b => { if (C.YON[a].dx + C.YON[b].dx !== 0 || C.YON[a].dy + C.YON[b].dy !== 0) kombi.push([a, b]); }));
        dogrula(kombi.length === 12, 's4 6 yaş kombinasyon');
        const d6 = r.karistir(kombi);
        const yolResim = (cx, cy, k, a) => { const p = C.calistir([0, 0], k).map(q => [cx + q[0] * a, cy + q[1] * a]); const x0 = cx - (C.calistir([0, 0], k).reduce((s, q) => s + q[0], 0) / 3) * a, y0 = cy - (C.calistir([0, 0], k).reduce((s, q) => s + q[1], 0) / 3) * a; const pp = p.map(q => [q[0] - cx + x0, q[1] - cy + y0]); const u = pp[2], v = pp[1]; const ang = Math.atan2(u[1] - v[1], u[0] - v[0]) * 180 / Math.PI + 90; return `<path d="M${pp.map(q => f(q[0]) + ',' + f(q[1])).join(' L')}" fill="none" stroke="${kz}" stroke-width=".8" stroke-linejoin="round"/>` + C.basla(pp[0][0], pp[0][1], 1.3) + `<g transform="translate(${f(u[0])},${f(u[1])}) rotate(${f(ang)})"><path d="M0,-1.8 L1.6,1 L-1.6,1Z" fill="${kz}"/></g>`; };
        let g6 = ''; d6.forEach((k, i) => { const x = 4 + (i % 4) * 15, y = 2 + Math.floor(i / 4) * 13.3; g6 += hucre(x, y, 15, 13.3) + yolResim(x + 7.5, y + 6.65, k, 3.6); });
        g6 += C.kutu(70, 3, 98, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + T(119, 9, 'Örnek: büyüğün "İLERİ, SAĞ" der', 2.8, '#475569') + yolResim(96, 24, ['I', 'S'], 7) + T(112, 25.5, '→', 4, '#94a3b8') + T(140, 22, 'yeşil noktadan', 2.6, '#64748b') + T(140, 26, 'önce yukarı,', 2.6, '#64748b') + T(140, 30, 'sonra sağa', 2.6, '#64748b') + T(119, 38.5, 'Bu kareyi boya!', 2.8, '#1e3a8a');
        const ilk = d6[0].map(c => AD[c]).join(', ');
        return [
          B(3, 'Büyüğün "İLERİ!" ya da "GERİ!" desin. Söylenen oklardan birini boya. Hepsi dolunca: Bingo!', 'dinleme · yön', g3, 'Çağırma kartlarını kesin (makası bir büyük kullansın), ters koyup çekin. İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı boyanır.'),
          B(4, 'Büyüğün kart çekip okusun. Kartındaki aynı oklardan birini boya. Bir sıra dolunca: Bingo!', 'dinleme · eşleme', g4, 'Kartları kesip ters çevirin, karıştırın (makası bir büyük kullansın). Çekilen kartı okuyun: İLERİ (yukarı), GERİ (aşağı), SAĞ.'),
          B(5, 'Büyüğün yön adını okusun. Robi\'si o yöne giden bir kareyi boya. Bir sıra dolunca: Bingo!', 'söz-sembol · dinleme', g5, 'Kartlarda renk yok, çocuk okun yönüne bakmalı. İLERİ (yukarı) = yukarı ok, GERİ (aşağı) = aşağı ok. Kartları büyük kessin.'),
          B(6, 'Büyüğün iki yön söylesin. O iki adımlı yolu bul, kareyi boya. Bir sıra dolunca: Bingo!', 'kod okuma · dinleme', g6, `İki yönü sırayla söyleyin (geri dönüş yok). Ör. "İLERİ (yukarı), SAĞ"; sol üst kare: ${ilk}. Her yol yeşil noktadan başlar.`)
        ];
      } },
    /* ---------- S5 · Ne Öğrendim? ---------- */
    { baslik: 'Ne Öğrendim?', emoji: '😊', kisa: 'yüzünü boya', alt: 'Kendini değerlendir: kolay geldiyse gülen yüzü, biraz zor geldiyse ötekileri boya',
      olustur() {
        /* 3 yaş */
        let g3 = C.okKart('I', 8, 1.5, 12) + T(26, 11.5, 'Yeşil İLERİ kartını tanırım.', 3.4, kz, { hiza: 'start' }) + yuzler(124, 9.5, 7, 17);
        g3 += C.robot(14, 33.5, 15, {}) + T(26, 35, 'Robi\'yi yürütebilirim.', 3.4, kz, { hiza: 'start' }) + yuzler(124, 33, 7, 17) + `<line x1="4" y1="21.5" x2="168" y2="21.5" stroke="#e2e8f0" stroke-width=".5"/>`;
        /* 4 yaş */
        const s4 = [[C.okKart('G', 9, 1, 9.6), 'Kırmızı GERİ kartını tanırım.'], [C.okKart('S', 9, 15.2, 9.6), 'Mavi SAĞ kartıyla Robi\'yi sağa yollarım.'], [C.izgara({ x: 6, y: 32, sut: 3, sat: 1, hucre: 5.4 }) + T(14, 31, '1 2 3', 2.4, '#64748b'), 'Robi\'nin gittiği kareleri sayarım.']];
        let g4 = s4.map((s, i) => s[0] + T(28, 8.5 + i * 14.4, s[1], 3.2, kz, { hiza: 'start' }) + yuzler(128, 7 + i * 14.4, 5.6, 15)).join('');
        /* 5 yaş */
        const s5 = [[kartlar(['L', 'S'], 4, 3, 7.4, 1), 'SAĞ ile SOL\'u', 'ayırırım.'], [`<g>${'' }</g>` + `${''}` + `<g>${''}</g>`, '', ''], [kartlar(['I', 'S', 'I'], 4, 24.5, 5.2, .8), 'Kodu okuyup', 'yolu çizerim.'], ['', '', '']];
        let g5 = '';
        const kutu5 = (x, y, ikon, a, b) => C.kutu(x, y, 82, 19.5, { dolgu: '#fff', cizgi: '#e2e8f0', rx: 2 }) + ikon + T(x + 24, y + 8.4, a, 3, kz, { hiza: 'start' }) + T(x + 24, y + 13.4, b, 3, kz, { hiza: 'start' }) + yuzler(x + 56, y + 9.8, 4.6, 10.8);
        g5 += kutu5(2, 2, kartlar(['L', 'S'], 5, 4, 7.2, 1), 'SAĞ ile SOL\'u', 'ayırırım.');
        g5 += kutu5(88, 2, ust(97, 11.8, 9, 'I') + T(105.5, 13, '→', 3, '#94a3b8') + ust(112, 11.8, 9, 'S'), 'Dönünce nereye', 'baktığını bilirim.');
        g5 += kutu5(2, 23, kartlar(['I', 'S', 'I'], 4, 26.5, 5.4, .6), 'Kodu okuyup', 'yolu çizerim.');
        g5 += kutu5(88, 23, em(97, 32.8, '🗣️', 7) + em(107, 32.8, '🧭', 6.5), 'Arkadaşıma', 'yol tarif ederim.');
        /* 6 yaş: beceri merdiveni */
        const bas = ['deniyorum', 'yapıyorum', 'anlatıyorum', 'öğretiyorum'];
        let g6 = bas.map((b, i) => T(36, 39.5 - i * 8.2, b, 2.7, '#475569', { hiza: 'end' })).join('');
        const sut6 = [[kartlar(['I', 'G'], 0, 0, 5, .8), 'yön kartları'], [ust(6, 3.5, 7.5, 'S'), 'dönüş'], [kartlar(['I', 'S', 'S'], -2, 0, 4.4, .5), 'kod yazma']];
        sut6.forEach((s, i) => { const x = 42 + i * 23; g6 += `<g transform="translate(${x + 4},0.5)">${s[0]}</g>` + T(x + 10, 11.5, s[1], 2.5, '#64748b'); for (let k = 0; k < 4; k++) g6 += `<rect x="${x + 2}" y="${f(34.2 - k * 8.2)}" width="16" height="7.4" rx="1" fill="#fff" stroke="${kz}" stroke-width=".5"/>`; });
        g6 += C.kutu(114, 3, 55, 38, { kesik: 1.1, dolgu: '#fff' }) + T(141.5, 9, 'Bir dahaki derste', 2.8, '#475569') + T(141.5, 13.5, 'denemek istediğim:', 2.8, '#475569') + cizgi(118, 23, 47) + cizgi(118, 31, 47) + cizgi(118, 39, 47);
        return [
          B(3, 'Bunları yapabiliyor musun? Her satırda sana uyan yüzü boya.', 'öz değerlendirme', g3, 'Gülen yüz: kolay, düz yüz: biraz zor, dalgalı ağız: henüz zor. Her cevap değerlidir; övgüyle karşılayın.'),
          B(4, 'Her cümleyi büyüğün okusun. Sana uyan yüzü boya.', 'öz değerlendirme', g4, 'GERİ (aşağı) kartını, SAĞ kartını ve kare saymayı soruyoruz. "Zor" diyen yüz için "Birlikte deneyelim mi?" deyin.'),
          B(5, 'Dört beceri: her kutuda sana uyan yüzü boya. En çok hangisini sevdin?', 'öz değerlendirme · ifade', g5, 'Robi\'yi bir kez daha döndürüp "nereye bakıyor?" diye sorabilirsiniz. Zor görülen beceri, sonraki haftalarda da sürecek.'),
          B(6, 'Merdivende ne kadar çıktın? Her beceride ulaştığın basamağa kadar boya.', 'öz değerlendirme · hedef', g6, 'Alttan üste: deniyorum, yapıyorum, anlatıyorum, öğretiyorum. Hedef cümlesini çocuk söylesin, siz yazın.')
        ];
      } },
    /* ---------- S6 · Anlat, Ben Yazayım ---------- */
    { baslik: 'Anlat, Ben Yazayım', emoji: '💬', kisa: 'anlat, yazalım', alt: 'Çocuğunuz anlatsın, siz onun cümleleriyle yazın: kendi sözleri en değerlisi',
      olustur() {
        /* 3 yaş */
        let g3 = `<circle cx="20" cy="20" r="16" fill="#fff" stroke="${kz}" stroke-width=".6"/>` + T(20, 41.5, 'ben', 2.8, '#64748b') + T(20, 21, 'yüzünü çiz', 2.4, '#cbd5e1');
        g3 += balon(44, 2, 124, 36, 38, 22) + T(106, 9, 'Robi ile ne yaptın?', 3.1, '#475569') + cizgi(50, 19, 112) + cizgi(50, 27, 112) + cizgi(50, 35, 112);
        /* 4 yaş */
        let g4 = ['I', 'G', 'S', 'L'].map((c, i) => dugmeK(12 + i * 15, 15, 6.4, c)).join('') + T(34.5, 30, 'En sevdiğin düğmeyi', 2.7, '#64748b') + T(34.5, 34, 'kendi rengine boya', 2.7, '#64748b');
        g4 += balon(76, 2, 92, 36, 70, 26) + T(122, 9, 'Bu düğmeyi seviyorum, çünkü…', 3, '#475569') + cizgi(82, 19, 80) + cizgi(82, 27, 80) + cizgi(82, 35, 80);
        /* 5 yaş */
        let g5 = ['önce', 'sonra', 'en son'].map((t, i) => { const x = 2 + i * 57; return C.kutu(x, 2, 54, 27, { kesik: 1.1, dolgu: '#fff' }) + `<circle cx="${x + 5.5}" cy="7" r="3.4" fill="#7c3aed"/>` + T(x + 5.5, 8.2, String(i + 1), 3, '#fff') + T(x + 27, 7.6, t, 3, '#7c3aed') + cizgi(x + 2, 35, 50) + cizgi(x + 2, 41.5, 50); }).join('');
        /* 6 yaş */
        const k6 = ['I', 'I', 'S', 'S']; dogrula(son([0, 2], k6).join() === '2,0', 's6 6 yaş');
        let g6 = C.izgara({ x: 3, y: 4, sut: 3, sat: 3, hucre: 10, robot: { x: 0, y: 2 }, hedef: { x: 2, y: 0, ikon: 'yildiz' }, yol: C.calistir([0, 2], k6) }) + boslar(4, 37, 4, 8.4, 1.6) + T(57, 22, 'kodu sen çiz', 2.6, '#64748b');
        g6 += balon(80, 2, 88, 36, 72, 20) + T(124, 9, 'Robi\'ye yolu nasıl anlatırsın?', 2.9, '#475569') + cizgi(86, 19, 76) + cizgi(86, 27, 76) + cizgi(86, 35, 76);
        return [
          B(3, 'Kendi yüzünü çiz. Robi ile neler yaptığını anlat, büyüğün balonun içine yazsın.', 'anlatma · dil', g3, 'Çocuğunuzun sözlerini düzeltmeden yazın. "Robi\'yi nereye götürdün?" gibi sorularla anlatmasına yardım edin.'),
          B(4, 'En sevdiğin düğmeyi boya. Neden sevdiğini anlat, büyüğün yazsın.', 'tercih · gerekçe', g4, 'Yukarı ok İLERİ (yukarı), aşağı ok GERİ (aşağı), sağa ok SAĞ, sola ok SOL. "Çünkü…" ile başlayan cümleyi birlikte kurun.'),
          B(5, 'Derste ne yaptın? Önce, sonra, en son olanı çiz. Büyüğün çizgilere yazsın.', 'sıralama · anlatma', g5, 'Kareler çocuğun hikâyesidir; doğru-yanlış yoktur. "Önce… sonra… en son…" kalıbıyla anlatmasını isteyin.'),
          B(6, 'Robi\'nin yolunu kodla kutulara çiz. Sonra bu yolu sözle anlat, büyüğün yazsın.', 'kodlama · sözel ifade', g6, `Kod: ${adlar(k6)}. Anlatım örneği: "İki kare yukarı, sonra iki kare sağa." Kod ile sözün aynı olduğunu fark ettirin.`)
        ];
      } }
  ]
};

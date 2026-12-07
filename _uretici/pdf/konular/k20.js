/* Konu 20 · Hikâye robotu (Sürüm 16 · konuya özel kitapçık) */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B } = Z;
const f = C.f;
const K = '#0f172a';
const dogrula = (k, m) => { if (!k) throw new Error('Konu 20 doğrulama: ' + m); };
const AD = c => C.YON[c].ad;

/* Hikâye: "Robi Kayboldu" — 4 kare */
const HIKAYE = [
  'Robi parkta top oynuyor.',
  'Top kaçtı, Robi kayboldu!',
  'Köpek eve giden yolu gösterdi.',
  'Robi evine döndü, çok mutlu.'
];
/* Kare çizimi: i = 0..3 (4 = ek: Robi uyuyor), (x,y) sol üst, w×h */
function kare(i, x, y, w, h, o) {
  o = o || {}; const s = Math.min(w / 30, h / 32);
  let g = C.kutu(x, y, w, h, { dolgu: o.dolgu || '#fff', cizgi: '#94a3b8', kalin: .6, rx: 2 });
  const cx = x + w / 2, cy = y + h * .44, R = (dx, dy) => [cx + dx * s, cy + dy * s];
  if (i === 0) { const [a, b] = R(-6, 0); const [c, d] = R(7, 5); const [e, ff] = R(9, -8); g += C.robot(a, b, 15 * s, {}) + em(c, d, '⚽', 6 * s) + em(e, ff, '🌳', 8 * s); }
  if (i === 1) { const [a, b] = R(-6, 1); const [c, d] = R(9, 7); g += C.robot(a, b, 15 * s, { ifade: 'sas' }) + em(R(5, -8)[0], R(5, -8)[1], '🌲', 7 * s) + em(R(11, -6)[0], R(11, -6)[1], '🌲', 7 * s) + em(c, d, '⚽', 4.5 * s) + yz(R(-6, -11)[0], R(-6, -11)[1], '?', { boy: 5 * s, renk: '#7c3aed' }); }
  if (i === 2) { const [a, b] = R(-8, 2); const [c, d] = R(2, 4); g += C.robot(a, b, 13 * s, {}) + em(c, d, '🐕', 8 * s) + em(R(9, -8)[0], R(9, -8)[1], '🏠', 7 * s) + yz(R(8, 2)[0], R(8, 2)[1], '↗', { boy: 6 * s, renk: '#94a3b8' }); }
  if (i === 3) { const [a, b] = R(-7, 2); g += em(R(6, -1)[0], R(6, -1)[1], '🏠', 12 * s) + C.robot(a, b, 14 * s, {}) + em(R(-1, -9)[0], R(-1, -9)[1], '💛', 4 * s); }
  if (i === 4) { const [a, b] = R(-3, 2); g += C.robot(a, b, 14 * s, {}) + em(R(9, -8)[0], R(9, -8)[1], '🌙', 6 * s) + yz(R(9, 2)[0], R(9, 2)[1], 'z z', { boy: 4 * s, renk: '#64748b' }); }
  if (o.yazi !== false) { const t = i === 4 ? 'Robi uyudu.' : HIKAYE[i]; const sat = o.yazi === 'kisa' ? [t] : bol(t); sat.forEach((s2, j) => { g += yz(cx, y + h - 2.2 - (sat.length - 1 - j) * 3, s2, { boy: 2.4, renk: '#475569' }); }); }
  return g;
}
function bol(t) { const p = t.split(' '); if (t.length < 18) return [t]; const m = Math.ceil(p.length / 2); return [p.slice(0, m).join(' '), p.slice(m).join(' ')]; }
function enKisa(sut, sat, bas, hedef, yasak) {
  const ks = (x, y) => x + ',' + y; const onceki = new Map([[ks(bas[0], bas[1]), null]]); const q = [bas];
  while (q.length) { const [x, y] = q.shift(); ['I', 'S', 'G', 'L'].forEach(c => { const nx = x + C.YON[c].dx, ny = y + C.YON[c].dy, kk = ks(nx, ny); if (nx < 0 || ny < 0 || nx >= sut || ny >= sat || yasak.has(kk) || onceki.has(kk)) return; onceki.set(kk, [x, y, c]); q.push([nx, ny]); }); }
  const yol = []; let cur = ks(hedef[0], hedef[1]); if (!onceki.has(cur)) return null;
  while (onceki.get(cur)) { const [px, py, c] = onceki.get(cur); yol.unshift(c); cur = ks(px, py); }
  return yol;
}
const icinde = (yol, p) => yol.some(q => q[0] === p[0] && q[1] === p[1]);

module.exports = {
  kopru: 'Robi\'yi hedefe götürmeyi biliyoruz → bugün bir hikâyedeki yerlere sırayla gidip hikâyeyi robotla anlatıyoruz → sonra hikâyeyi bloklarla kodlayacağız.',
  sayfalar: [
    /* ---------- S2 · Robi Kayboldu ---------- */
    {
      baslik: 'Robi Kayboldu', emoji: '📖', kisa: '4 karelik hikâye', alt: 'Hikâyeyi birlikte okuyun: Robi parkta kaybolur, bir köpek ona evinin yolunu gösterir.',
      olustur() {
        let g3 = C.kutu(14, 2, 66, 40, { dolgu: '#f0fdf4', cizgi: '#bbf7d0' }) + em(28, 12, '🌲', 9) + em(68, 14, '🌲', 9) + C.robot(47, 22, 26, { boya: true, ifade: 'uz' }) + yz(47, 40, 'kayboldu', { boy: 2.8, renk: '#475569' });
        g3 += C.kutu(92, 2, 66, 40, { dolgu: '#fff7ed', cizgi: '#fed7aa' }) + C.ikon('ev', 140, 18, 22, { boya: true }) + C.robot(110, 22, 26, { boya: true }) + yz(125, 40, 'evini buldu', { boy: 2.8, renk: '#475569' });
        let g4 = ''; [0, 1, 2, 3].forEach(i => { const x = 3 + i * 29; if (i === 2) g4 += C.kutu(x, 2, 27, 40, { kesik: 1.2 }) + yz(x + 13.5, 23, '?', { boy: 9, renk: '#cbd5e1' }); else g4 += kare(i, x, 2, 27, 40); g4 += yz(x + 4, 6.5, String(i + 1), { boy: 3, renk: '#db2777' }); });
        g4 += yz(149, 6.5, 'Hangisi 3. kare?', { boy: 2.7, renk: '#475569' });
        g4 += kare(2, 122, 9, 24, 33, { yazi: false });
        g4 += kare(4, 147, 9, 24, 33, { yazi: false });
        let g5 = ''; [0, 1, 2, 3].forEach(i => { g5 += kare(i, 3 + i * 23.5, 2, 22.5, 40); });
        const soru = [['Top nereye kaçtı?', [['🌲', 'ormana'], ['🌊', 'denize']]], ['Kim yardım etti?', [['🐈', 'kedi'], ['🐕', 'köpek']]]];
        soru.forEach((s, i) => { const y = 2 + i * 21; g5 += C.kutu(100, y, 69, 19.5, { dolgu: '#faf5ff', cizgi: '#e9d5ff' }) + yz(103, y + 5.5, s[0], { boy: 2.7, hiza: 'start' }); s[1].forEach((o, j) => { const x = 115 + j * 30; g5 += em(x, y + 12.5, o[0], 6.5) + yuvarlak(x, y + 12.5, 4.8) + yz(x + 6, y + 13.6, o[1], { boy: 2.5, hiza: 'start', renk: '#64748b' }); }); });
        let g6 = ''; [0, 1, 2].forEach(i => { g6 += kare(i, 3 + i * 34, 2, 32, 40) + yz(3 + i * 34 + 4, 6.5, String(i + 1), { boy: 3, renk: '#1e3a8a' }); });
        g6 += C.kutu(108, 2, 61, 40, { kesik: 1.2, dolgu: '#fff' }) + yz(112, 6.5, '4', { boy: 3, renk: '#1e3a8a' }) + yz(138.5, 7, 'Benim sonum', { boy: 2.8, renk: '#94a3b8' }) + yz(103.5, 23.5, '→', { boy: 5, renk: '#94a3b8' });
        return [
          B(3, 'Robi kaybolunca üzüldü, evini bulunca sevindi. Sevinen Robi\'yi boya.', 'duygular · boyama', g3, 'Sağdaki mutlu Robi boyanır. Hikâyeyi anlatıp "Kaybolunca ne hissetti? Sen kaybolursan ne yaparsın?" diye konuşun.'),
          B(4, 'Hikâyenin 3. karesi boş! Sağdaki iki resimden hangisi oraya uyar? Yuvarlak içine al.', 'hikâye · çıkarım', g4, 'Cevap: köpeğin yol gösterdiği resim (soldaki), çünkü 4. karede Robi evde. Uyuyan Robi hikâyeye uymaz.'),
          B(5, 'Hikâyeyi dinle, sonra soruları cevapla: doğru resmi yuvarlak içine al.', 'dinleme · anlama', g5, 'Kareleri birlikte okuyun. Cevap: top ormana kaçtı; köpek yardım etti. "Sonra ne oldu?" sorusuyla yeniden anlattırın.'),
          B(6, 'Hikâyenin sonunu sen değiştir! 4. kutuya Robi\'nin başka bir macerasını çiz ve anlat.', 'hikâye kurma · kendi üretimi', g6, 'Her son doğrudur: Robi topu bulur, yeni bir arkadaş edinir… Çocuğun anlattığını kutunun altına siz yazın.')
        ];
      }
    },
    /* ---------- S3 · Hikâye Haritası ---------- */
    {
      baslik: 'Hikâye Haritası', emoji: '🗺️', kisa: 'hikâyedeki yerler', alt: 'Bir hikâyenin geçtiği yerleri haritada buluyoruz: park, orman, köprü ve Robi\'nin evi.',
      olustur() {
        let g3 = `<rect x="3" y="2" width="166" height="40" rx="4" fill="#f0fdf4" stroke="#bbf7d0" stroke-width=".6"/>`;
        g3 += `<path d="M88,2 C84,14 94,28 88,42" fill="none" stroke="#93c5fd" stroke-width="6" stroke-linecap="round"/><rect x="80" y="18" width="16" height="7" rx="1" fill="#d6a46b" stroke="${K}" stroke-width=".5"/>`;
        g3 += em(18, 12, '🌳', 9) + C.robot(22, 28, 16) + C.kesik('M32,30 C50,34 60,22 80,21.5 L96,21.5 C112,21 118,34 134,28', { kalin: 1.4 }) + C.basla(32, 30, 1.8) + em(150, 24, '🏠', 15);
        let g4 = `<rect x="3" y="2" width="166" height="40" rx="4" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".6"/>`;
        const yer4 = [['🌳', 'park', 22, 30], ['🌲', 'orman', 70, 12], ['🏞️', 'göl', 112, 31], ['🏠', 'ev', 150, 13]];
        yer4.forEach(y => { g4 += em(y[2], y[3], y[0], 11) + yz(y[2], y[3] + 9.5, y[1], { boy: 2.6, renk: '#475569' }) + nokta(y[2] + 8, y[3]); });
        g4 += C.robot(8.5, 33, 9);
        let g5 = `<rect x="3" y="2" width="104" height="40" rx="4" fill="#f0fdf4" stroke="#bbf7d0" stroke-width=".6"/><path d="M55,13 C50,22 60,32 55,42" fill="none" stroke="#93c5fd" stroke-width="7" stroke-linecap="round"/><rect x="45" y="23" width="20" height="7" rx="1" fill="#d6a46b" stroke="${K}" stroke-width=".5"/>` + yz(55, 33.6, 'köprü', { boy: 2.4, renk: '#78350f' }) + em(55, 10.5, '💧', 5);
        g5 += `<circle cx="24" cy="28" r="9" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.4 1"/><circle cx="86" cy="28" r="9" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.4 1"/><circle cx="86" cy="9" r="5.8" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.4 1"/>`;
        const ipucu = [['🏠', 'ev köprünün SAĞINDA'], ['🌳', 'park köprünün SOLUNDA'], ['🌲', 'orman EN ÜSTTE, sağda']];
        ipucu.forEach((p, i) => { const y = 9 + i * 12.5; g5 += em(117, y, p[0], 7) + yz(124, y + 1.1, p[1], { boy: 2.5, hiza: 'start' }); });
        let g6 = C.kutu(3, 2, 110, 40, { kesik: 1.2 }) + yz(58, 7.5, 'Benim hikâye haritam', { boy: 2.8, renk: '#94a3b8' }) + yz(108, 38, '✗ = hazine', { boy: 2.5, hiza: 'end', renk: '#94a3b8' });
        g6 += yz(119, 7, 'İşaretlerim:', { boy: 2.8, hiza: 'start' });
        [0, 1, 2].forEach(i => { const y = 11 + i * 10.5; g6 += C.kutu(119, y, 9, 8.5, { kesik: .9 }) + C.kutu(131, y + 1, 38, 7, { kesik: .9 }); });
        return [
          B(3, 'Robi parkta kayboldu. Onu köprüden geçirip evine götüren yolun üzerinden geç.', 'yol izleme · ince motor', g3, 'Parmağıyla önce yolu izlesin, sonra kalemle geçsin. "Robi şimdi nereden geçiyor?" diye yerlerin adını söyletin.'),
          B(4, 'Robi önce parka, sonra ormana, en son eve gitti. Yerleri bu sırayla çizgiyle birleştir.', 'sıra · harita okuma', g4, 'Doğru sıra: park → orman → ev. Göl hikâyede yok, oraya çizgi gitmez. Yerleri birlikte parmakla gezin.'),
          B(5, 'İpuçlarını oku, her yeri haritadaki doğru daireye çiz: ev, park ve orman.', 'konum · sağ-sol', g5, 'Cevap: park soldaki dairede, ev sağdaki büyük dairede, orman en üstteki küçük dairede. Sağ-sol köprüye göre düşünülür.'),
          B(6, 'Kendi hikâye haritanı çiz: 3 yer, aralarında yollar ve gizli bir hazine. İşaretleri yan tarafa çiz.', 'harita · kendi üretimi', g6, 'Sağdaki kutulara harita işaretlerini (ör. 🌳 = park) çizsin. Sonra haritasıyla size hikâye anlatsın.')
        ];
      }
    },
    /* ---------- S4 · Önce, Sonra, En Son ---------- */
    {
      baslik: 'Önce ve Sonra', emoji: '⏩', kisa: 'önce, sonra, en son', alt: 'Hikâyeler bir sırayla akar. Olayların sırasını bulmak, kodun sırasını bulmaya hazırlık.',
      olustur() {
        let g3 = kare(3, 20, 2, 46, 32, { yazi: 'kisa' }) + kare(0, 106, 2, 46, 32, { yazi: 'kisa' }) + C.ikon('yildiz', 43, 39.5, 8, { boya: true }) + C.ikon('yildiz', 129, 39.5, 8, { boya: true });
        const s4 = [3, 0, 2]; let g4 = '';
        s4.forEach((i, j) => { const x = 6 + j * 37; g4 += kare(i, x, 2, 33, 28, { yazi: false }) + nokta(x + 16.5, 33.5); });
        [['önce', 0], ['sonra', 1], ['en son', 2]].forEach((w, j) => { const y = 8 + j * 13; g4 += C.kutu(130, y - 5, 36, 9, { dolgu: '#fdf2f8', cizgi: '#f9a8d4' }) + yz(148, y + 1.3, w[0], { boy: 3.2, renk: '#9d174d' }) + nokta(126, y - .5); });
        const s5 = [2, 0, 3, 1]; let g5 = '';
        s5.forEach((i, j) => { const x = 3 + j * 42; g5 += kare(i, x, 2, 40, 31) + sayiKutu(x + 20, 38, 7); });
        const s6 = [0, 2, 1, 3, 4]; let g6 = '';
        s6.forEach((i, j) => { const x = 3 + j * 33.6; g6 += kare(i, x, 2, 31.6, 33) + yz(x + 4, 6.5, String(j + 1), { boy: 3, renk: '#1e3a8a' }) + C.kutu(x + 12.3, 36.5, 7, 6.5, { kesik: .9 }); });
        return [
          B(3, 'Hangisi önce oldu: topla oynamak mı, eve dönmek mi? Önce olan resmin yıldızını boya.', 'önce-sonra · seçme', g3, 'Cevap: sağdaki resim (Robi parkta top oynuyor) önce olur. Gün içinde "önce… sonra…" cümleleri kurun.'),
          B(4, 'Her kelimeyi doğru resme bağla: önce, sonra, en son.', 'sıra sözcükleri · eşleştirme', g4, 'Cevap: önce–ortadaki (top oyunu), sonra–sağdaki (köpek yol gösteriyor), en son–soldaki (Robi evde).'),
          B(5, 'Hikâye kareleri karıştı! Olay sırasına göre kutulara 1, 2, 3, 4 yaz.', 'sıralama · hikâye', g5, 'Cevap (soldan): köpek 3, top oyunu 1, evde 4, kayboldu 2. Sıralayınca hikâyeyi baştan anlattırın.'),
          B(6, 'Bir resim yanlış yerde! Onu bul, altına ✗ koy; doğru yerini söyle.', 'hata ayıklama · sıra', g6, 'Cevap: köpek resmi (2.) "kayboldu" resminden (3.) sonra gelmeli; ikisi yer değiştirir. Kodda da sıra hatası böyle bulunur.')
        ];
      }
    },
    /* ---------- S5 · Karakterin Yolculuğu ---------- */
    {
      baslik: 'Yolculuk Kodu', emoji: '🐕', kisa: 'hikâyeye göre yol', alt: 'Karakterin yolculuğunu robot matında kodluyoruz: hikâyedeki her durak bir hedef.',
      olustur() {
        /* 3 yaş */
        const k3 = ['I', 'S'], y3 = C.calistir([0, 1], k3); dogrula(y3[2][0] === 1 && y3[2][1] === 0, '3 yaş');
        let g3 = C.izgara({ x: 42, y: 2, sut: 3, sat: 2, hucre: 20, yol: y3, robot: { x: 0, y: 1 }, ikonlar: [{ x: 1, y: 0, ikon: 'ev', boya: true, boy: .75 }] });
        g3 += C.okKart('I', 120, 6, 15) + C.okKart('S', 140, 6, 15) + em(20, 22, '🐕', 14) + yz(20, 34, 'köpek yol', { boy: 2.6, renk: '#475569' }) + yz(20, 37.5, 'gösteriyor', { boy: 2.6, renk: '#475569' });
        /* 4 yaş */
        const k4 = ['I', 'S', 'S'], y4 = C.calistir([0, 2], k4), s4 = y4[3]; dogrula(s4[0] === 2 && s4[1] === 1, '4 yaş');
        let g4 = C.izgara({ x: 6, y: 2.5, sut: 5, sat: 3, hucre: 13 , robot: { x: 0, y: 2 } }) + em(6 + 2 * 13 + 6.5, 2.5 + 13 + 6.5, '🐕', 9) + em(6 + 13 + 6.5, 2.5 + 6.5, '🐈', 9) + em(6 + 3 * 13 + 6.5, 2.5 + 26 + 6.5, '🐦', 9);
        g4 += yz(90, 9, 'Robi\'nin kartları:', { boy: 2.8, hiza: 'start' }) + k4.map((c, i) => C.okKart(c, 92 + i * 17, 13, 14)).join('');
        /* 5 yaş */
        const k5 = ['I', 'S', 'S', 'I', 'S'], y5 = C.calistir([0, 3], k5), s5 = y5[y5.length - 1]; dogrula(s5[0] === 3 && s5[1] === 1, '5 yaş');
        let g5 = C.izgara({ x: 76, y: 3.2, sut: 7, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, ikonlar: [{ x: 3, y: 1, ikon: 'top' }, { x: 5, y: 3, ikon: 'ev' }, { x: 1, y: 0, ikon: 'kopek' }, { x: 6, y: 0, ikon: 'agac' }] });
        g5 += yz(4, 7, 'Kod:', { boy: 3, hiza: 'start' }) + k5.map((c, i) => C.okKart(c, 4 + i * 10.8, 10, 9.6)).join('') + C.okKart('B', 4 + 5 * 10.8, 10, 9.6);
        g5 += yz(4, 33, 'Robi ne buldu?', { boy: 2.8, hiza: 'start' }) + [['top', 'top'], ['ev', 'ev'], ['kopek', 'köpek']].map((o, i) => C.ikon(o[0], 42 + i * 11, 32, 7.5) + yuvarlak(42 + i * 11, 32, 5)).join('');
        /* 6 yaş */
        const sut = 7, sat = 4, hu = 9.4, X6 = 3, Y6 = 3.2, top6 = [2, 2], kop6 = [4, 1], ev6 = [5, 0];
        const agac6 = [[1, 2], [3, 2], [3, 3], [4, 0], [1, 0], [6, 2]]; const yas = new Set(agac6.map(p => p[0] + ',' + p[1]));
        const p1 = enKisa(sut, sat, [0, 3], top6, yas), p2 = enKisa(sut, sat, top6, kop6, yas), p3 = enKisa(sut, sat, kop6, ev6, yas);
        const kod6 = p1.concat(p2, p3); dogrula(kod6.length === 8, '6 yaş uzunluk ' + kod6.length);
        let g6 = C.izgara({ x: X6, y: Y6, sut, sat, hucre: hu, robot: { x: 0, y: 3 }, engeller: agac6.map(p => ({ x: p[0], y: p[1], ikon: 'agac' })), ikonlar: [{ x: top6[0], y: top6[1], ikon: 'top' }, { x: kop6[0], y: kop6[1], ikon: 'kopek' }, { x: ev6[0], y: ev6[1], ikon: 'ev' }] });
        const bx = X6 + sut * hu + 5;
        g6 += yz(bx, 6, 'Önce top, sonra köpek, en son ev:', { boy: 2.7, hiza: 'start' });
        for (let i = 0; i < 8; i++) g6 += C.okKart('I', bx + (i % 4) * 11.5, 9 + Math.floor(i / 4) * 12.5, 9.5, { bos: true, yazisiz: true });
        g6 += C.okKart('B', bx + 46, 15, 9.5, { yazisiz: true }) + yz(bx, 39.5, 'Ağaçlardan geçilmez.', { boy: 2.6, hiza: 'start', renk: '#475569' });
        return [
          B(3, 'Köpek Robi\'ye yolu gösteriyor. Kesik yolun üzerinden geç, sonra evi boya.', 'yol izleme · ok kartı', g3, 'Robi İLERİ (yukarı) bir kare, sonra SAĞ bir kare gider ve eve varır. Kartlara dokunarak birlikte söyleyin.'),
          B(4, 'Robi kartları sırayla yaparsa kimi bulur? Onu yuvarlak içine al.', 'kod okuma · tahmin', g4, 'Kod: İLERİ (yukarı), SAĞ, SAĞ. Robi köpeği bulur. Parmağıyla kare kare yürütmesine izin verin.'),
          B(5, 'Kodu oku, Robi\'nin yolunu çiz. Yolun sonunda ne buldu? Aşağıda yuvarlak içine al.', 'kod okuma · yol çizme', g5, 'Kod: İLERİ (yukarı), SAĞ, SAĞ, İLERİ (yukarı), SAĞ. Robi topu bulur. Yolu çizdikten sonra hikâyesini anlatsın.'),
          B(6, 'Hikâyedeki sırayla git: önce topa, sonra köpeğe, en son eve. Kodu 8 karta ok olarak çiz.', 'planlama · kod yazma', g6, 'Bir cevap: ' + kod6.map(AD).join(', ') + '. İLERİ = yukarı, GERİ = aşağı. Sıraya uyan ve ağaca çarpmayan her yol doğrudur.')
        ];
      }
    },
    /* ---------- S6 · Masalımı Kodluyorum ---------- */
    {
      baslik: 'Masal Kodum', emoji: '🏰', kisa: 'aileyle masal kodlama', alt: 'Aile sayfası: çocuğunuzun sevdiği masalı birlikte çizip robotla ya da oyuncakla canlandırın.',
      olustur() {
        let g3 = `<rect x="30" y="2" width="112" height="40" rx="5" fill="#fff" stroke="#f59e0b" stroke-width="1.2"/><rect x="33" y="5" width="106" height="34" rx="3.5" fill="none" stroke="#fcd34d" stroke-width=".6" stroke-dasharray="1.6 1.1"/>` + yz(86, 11, 'Masalımın kahramanı', { boy: 2.8, renk: '#b45309' });
        g3 += em(16, 12, '👑', 10) + em(16, 32, '📖', 10) + em(156, 12, '⭐', 9) + em(156, 32, '🏰', 10);
        let g4 = ''; [['başı', '🌅'], ['ortası', '🌤️'], ['sonu', '🌙']].forEach((p, i) => { const x = 3 + i * 56.3; g4 += C.kutu(x, 2, 54, 40, { kesik: 1.2 }) + em(x + 7, 8, p[1], 6.5) + yz(x + 13, 9.3, 'Masalın ' + p[0], { boy: 2.8, hiza: 'start', renk: '#94a3b8' }); if (i < 2) g4 += yz(x + 55.2, 23, '›', { boy: 5, renk: '#cbd5e1' }); });
        let g5 = C.izgara({ x: 14, y: 2.3, sut: 3, sat: 3, hucre: 13.1 }) + C.ikon('yildiz', 14 + 6.55, 2.3 + 2 * 13.1 + 6.55, 8) ;
        g5 += yz(66, 8, 'Masal matım', { boy: 3.2, hiza: 'start', renk: '#7c3aed' });
        [['1. yer', ''], ['2. yer', ''], ['3. yer', '']].forEach((p, i) => { const y = 14 + i * 9; g5 += C.kutu(66, y, 6, 6, { kesik: .8 }) + yz(75, y + 4.6, p[0] + ' çizildi', { boy: 2.7, hiza: 'start', renk: '#475569' }); });
        g5 += em(140, 16, '🧸', 11) + yz(140, 28, 'Robot yoksa', { boy: 2.5, renk: '#64748b' }) + yz(140, 31.5, 'oyuncakla', { boy: 2.5, renk: '#64748b' }) + yz(140, 35, 'yürüt.', { boy: 2.5, renk: '#64748b' });
        let g6 = C.izgara({ x: 3, y: 4, sut: 4, sat: 3, hucre: 12 }) + C.ikon('yildiz', 3 + 6, 4 + 2 * 12 + 6, 7);
        const bx = 58;
        g6 += yz(bx, 6.5, '⭐ → 1. yer:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2, 3, 4].map(i => C.okKart('I', bx + i * 10.5, 9, 9, { bos: true, yazisiz: true })).join('');
        g6 += yz(bx, 26, '1. yer → 2. yer:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2, 3, 4].map(i => C.okKart('I', bx + i * 10.5, 28.5, 9, { bos: true, yazisiz: true })).join('');
        g6 += C.okKart('B', 118, 18, 10, { yazisiz: true }) + C.kutu(134, 4, 35, 36, { dolgu: '#eff6ff', cizgi: '#bfdbfe' }) + yz(151.5, 10, 'Masalımın', { boy: 2.6, renk: '#1e3a8a' }) + yz(151.5, 13.5, 'adı:', { boy: 2.6, renk: '#1e3a8a' }) + `<line x1="137" y1="22" x2="166" y2="22" stroke="#93c5fd" stroke-width=".4" stroke-dasharray="1.4 1"/><line x1="137" y1="31" x2="166" y2="31" stroke="#93c5fd" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
        return [
          B(3, 'Sevdiğin masalın kahramanını bu çerçeveye çiz ve boya.', 'masal · resim', g3, 'Masalı önce siz anlatın, sonra o kahramanı çizsin. Çizim karalama gibi olabilir; anlatması asıl önemli olan.'),
          B(4, 'Masalının başını, ortasını ve sonunu üç kutuya çiz.', 'hikâye yapısı · çizim', g4, 'Örnek: başı–kahraman yola çıkar, ortası–bir sorun çıkar, sonu–sorun çözülür. Çizdiklerini sırayla anlattırın.'),
          B(5, 'Masal matı yap: üç kareye masalındaki üç yeri çiz. Sonra yıldızdan başlayıp oyuncağınla gez.', 'mat tasarımı · canlandırma', g5, 'Çocuk yerleri çizer; siz "Kahraman şimdi nereye gidiyor?" diye sorarsınız. Her adımda "İLERİ (yukarı)", "SAĞ" gibi söyleyin.'),
          B(6, 'Matına masalından iki yer çiz. Yıldızdan 1. yere, oradan 2. yere giden kodu oklarla yaz.', 'masal kodlama · plan', g6, 'Kutuların hepsi dolmak zorunda değil. Kodu siz okuyun, çocuk parmağıyla yürütsün; yanlışsa birlikte düzeltin.')
        ];
      }
    }
  ]
};

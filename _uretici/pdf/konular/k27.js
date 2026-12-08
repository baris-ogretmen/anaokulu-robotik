/* Konu 27 · QR görev kartları ve robot matı — Barış Öğretmen (Sürüm 16).
   Matlar ve görevler Barış'ın Tale-Bot matlarından (../../../matlar/gorevler.json): 4×4, A–D soldan sağa, 1–4 aşağıdan yukarıya.
   Kitapçıkta oklar harita yönüdür (robot hep yukarı bakar). Döngü yalnız 6 yaşta; 3 yaşta yalnız İLERİ ve SAĞ. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak } = Z;
const f = C.f;
const G = require('../../../matlar/gorevler.json');
const dogrula = (k, m) => { if (!k) throw new Error('k27: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
/* "B3" → [sütun, satır(üst=0)] */
const kare = s => ['ABCD'.indexOf(s[0]), 4 - parseInt(s.slice(1), 10)];
const EMO = { AHIR: '🛖', ELMA: '🍎', GOL: '💧' };
const kareEmo = (tema, s) => { const k = G.temalar[tema].kareler.find(q => q[0] === s); return EMO[k[2]] || k[2]; };
const kareAd = (tema, s) => G.temalar[tema].kareler.find(q => q[0] === s)[1];
const gorev = n => G.gorevler.find(g => g.k === n);
/* Görevin izinden harita komutları (I/G/S/L) */
function izKomut(iz) {
  const k = [];
  for (let i = 1; i < iz.length; i++) { const a = kare(iz[i - 1]), b = kare(iz[i]); k.push(b[0] > a[0] ? 'S' : b[0] < a[0] ? 'L' : b[1] < a[1] ? 'I' : 'G'); }
  return k;
}
/* Mat: 4×4 temalı kareler + A–D / 1–4 etiketleri. o: {robot:'A1', yol:[...kareler], engel:['A3'], isaret:{A1:'1'}, soluk:true, etiketYok} */
function mat(tema, x, y, hu, o) {
  o = o || {}; const T = G.temalar[tema]; let g = `<rect x="${f(x - .8)}" y="${f(y - .8)}" width="${f(4 * hu + 1.6)}" height="${f(4 * hu + 1.6)}" rx="1.6" fill="${T.renk}"/>`;
  T.kareler.forEach(([s]) => {
    const [c, r] = kare(s), cx = x + c * hu, cy = y + r * hu;
    g += `<rect x="${f(cx)}" y="${f(cy)}" width="${f(hu)}" height="${f(hu)}" fill="${(c + r) % 2 ? '#fff' : T.acik}" stroke="${T.renk}" stroke-width=".3"/>`;
    if (!(o.engel || []).includes(s) && !(o.gizle || []).includes(s)) g += em(cx + hu / 2, cy + hu / 2 + .2, kareEmo(tema, s), hu * .62);
  });
  (o.engel || []).forEach(s => { const [c, r] = kare(s); g += C.ikon('tas', x + c * hu + hu / 2, y + r * hu + hu / 2, hu * .7); });
  if (o.yol && o.yol.length > 1) {
    const d = o.yol.map((s, i) => { const [c, r] = kare(s); return (i ? 'L' : 'M') + f(x + c * hu + hu / 2) + ',' + f(y + r * hu + hu / 2); }).join(' ');
    g += `<path d="${d}" fill="none" stroke="#f97316" stroke-width="${f(hu * .1)}" stroke-dasharray="${f(hu * .14)} ${f(hu * .1)}" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  }
  if (o.robot) { const [c, r] = kare(o.robot); g += `<circle cx="${f(x + c * hu + hu / 2)}" cy="${f(y + r * hu + hu / 2)}" r="${f(hu * .46)}" fill="#fff" opacity=".85"/>` + C.robot(x + c * hu + hu / 2, y + r * hu + hu * .54, hu * .8); }
  Object.entries(o.isaret || {}).forEach(([s, t]) => { const [c, r] = kare(s); g += `<circle cx="${f(x + c * hu + hu * .8)}" cy="${f(y + r * hu + hu * .2)}" r="${f(hu * .17)}" fill="#0f172a"/>` + yz(x + c * hu + hu * .8, y + r * hu + hu * .2 + hu * .08, t, { boy: hu * .24, renk: '#fff' }); });
  if (!o.etiketYok) {
    for (let c = 0; c < 4; c++) g += yz(x + c * hu + hu / 2, y - 1.6, 'ABCD'[c], { boy: Math.max(2.4, hu * .24), renk: '#64748b' });
    for (let r = 0; r < 4; r++) g += yz(x - 2.6, y + r * hu + hu / 2 + 1, String(4 - r), { boy: Math.max(2.4, hu * .24), renk: '#64748b' });
  }
  return g;
}
/* Süs amaçlı QR görünümü (okutulamaz) */
function qr(x, y, s, tohum) {
  const n = 11, m = s / n, r = C.rng(tohum || 5); let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="#fff"/>`;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { if ((i < 4 && j < 4) || (i > 6 && j < 4) || (i < 4 && j > 6)) continue; if (r() < .5) g += `<rect x="${f(x + i * m)}" y="${f(y + j * m)}" width="${f(m)}" height="${f(m)}" fill="#0f172a"/>`; }
  const b = (cx, cy) => `<rect x="${f(x + (cx + .4) * m)}" y="${f(y + (cy + .4) * m)}" width="${f(2.8 * m)}" height="${f(2.8 * m)}" fill="none" stroke="#0f172a" stroke-width="${f(m * .7)}"/><rect x="${f(x + (cx + 1.3) * m)}" y="${f(y + (cy + 1.3) * m)}" width="${f(m)}" height="${f(m)}" fill="#0f172a"/>`;
  return g + b(0, 0) + b(n - 3.6, 0) + b(0, n - 3.6);
}
/* Mini görev kartı: QR + başlık + başla→hedef resmi */
function kart(x, y, w, h, n, o) {
  o = o || {}; const g0 = gorev(n), T = G.temalar[g0.tema];
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2" fill="#fff" stroke="${T.renk}" stroke-width=".7"/><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="5.4" rx="2" fill="${T.renk}"/><rect x="${f(x)}" y="${f(y + 3)}" width="${f(w)}" height="2.4" fill="${T.renk}"/>`;
  g += yz(x + w / 2, y + 4.1, (o.baslik || g0.baslik), { boy: 2.6, renk: '#fff' });
  const q = Math.min(h - 17, w * .5); g += qr(x + (w - q) / 2, y + 7, q, n * 13);
  if (!o.resimYok) { const yy = y + h - 5; g += em(x + w * .25, yy, kareEmo(g0.tema, g0.bas), 6.5) + yz(x + w / 2, yy + 1.2, '→', { boy: 3.6, renk: '#64748b' }) + em(x + w * .75, yy, kareEmo(g0.tema, g0.hedefler[g0.hedefler.length - 1]), 6.5); }
  return g;
}
const tekrarBos = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="1.8" fill="#fff7ed" stroke="#ea580c" stroke-width=".7"/><rect x="${f(x)}" y="${f(y)}" width="13" height="${f(h)}" rx="1.8" fill="#ea580c"/><rect x="${f(x + 1.6)}" y="${f(y + h / 2 - 2.8)}" width="5.6" height="5.2" rx="1" fill="#fff"/>` + yz(x + 10.2, y + h / 2 + 1.4, 'kez', { boy: 2.4, renk: '#fff' });
/* Komutları kareden kareye yürüt (mat koordinatlarıyla) */
function yurut(bas, kom) { const y = C.calistir(kare(bas), kom); return y.map(p => 'ABCD'[p[0]] + (4 - p[1])); }

module.exports = {
  mat, kare, kareEmo, kareAd, gorev, izKomut, qr, kart, yurut, tekrarBos,
  kopru: 'Bedenimizle komut verdik → bugün QR görev kartıyla matta Tale-Bot\'u kodluyoruz → sonra matlar birleşecek.',
  sayfalar: [
    /* 1 · Çiftlik Matı Görevi */
    { baslik: 'Çiftlik Matı', emoji: '🐄', kisa: 'çiftlikte görev', alt: 'Çiftlik matında görev kartlarını çözüyoruz. Matta A–D soldan sağa, 1–4 aşağıdan yukarıya.',
      olustur() {
        const g2 = gorev(2), k2 = izKomut(g2.iz); dogrula(k2.join() === 'I', 's1-3');
        let g3 = mat('ciftlik', 40, 4.5, 9.6, { robot: g2.bas, yol: g2.iz }) + kart(3, 6, 32, 30, 2) + C.okKart('I', 100, 5, 20, { boya: true }) + yz(110, 39, 'yeşile boya', { boy: 2.8, renk: '#94a3b8' }) + em(140, 22, '🐥', 14);
        const g16 = gorev(16), k16 = izKomut(g16.iz); dogrula(k16.join() === 'I,I,S', 's1-4');
        let g4 = kart(3, 6, 36, 32, 16) + mat('ciftlik', 50, 4.5, 9.6, { robot: g16.bas }) + [0, 1, 2].map(i => C.okKart('I', 100 + i * 22, 9, 18, { bos: true })).join('') + yz(132, 40, '3 kart', { boy: 2.8, renk: '#94a3b8' });
        const g19 = gorev(19), k19 = izKomut(g19.iz); dogrula(k19.join() === 'G,G,G,S' && ayni(kare(g19.iz[g19.iz.length - 1]), kare('B1')), 's1-5');
        let g5 = kart(3, 6, 36, 32, 19) + mat('ciftlik', 50, 4.5, 9.6, { robot: g19.bas }) + [0, 1, 2, 3].map(i => C.okKart('I', 98 + i * 15, 11, 12.5, { bos: true })).join('') + C.okKart('B', 158, 11, 12.5) + yz(130, 38, 'en sonda BAŞLAT', { boy: 2.8, renk: '#ea580c' });
        const g21 = gorev(21), k21 = izKomut(g21.iz); dogrula(k21.join() === 'I,I,I,L,S,G,G,G', 's1-6 ' + k21);
        let g6 = kart(3, 6, 36, 32, 21, { baslik: 'Elma topla, eve dön' }) + mat('ciftlik', 50, 4.5, 9.6, { robot: g21.bas, isaret: { C4: '1', D1: '2' } });
        g6 += yz(98, 5, 'Kısa kod:', { boy: 2.8, hiza: 'start', renk: '#475569' });
        [0, 1, 2, 3].forEach(i => { const y = 7.5 + i * 9; g6 += yz(98, y + 6, (i + 1) + '.', { boy: 2.8, renk: '#475569', hiza: 'start' }) + tekrarBos(103, y, 34, 7.8) + C.okKart('I', 121, y + .6, 6.6, { bos: true, yazisiz: true }); });
        g6 += yz(155, 20, 'Kez gerekmeyen', { boy: 2.4, renk: '#94a3b8' }) + yz(155, 23.5, 'bloğa 1 yaz', { boy: 2.4, renk: '#94a3b8' });
        return [
          B(3, 'Turuncu yolun üzerinden geç, sonra İLERİ (yukarı) kartını yeşile boya.', 'mat · yol izleme', g3, 'Görev kartı “Civcive git!”: Robi B1\'den bir kare yukarı çıkar. Gerçek matta da önce çocuk yürür, sonra robot.'),
          B(4, 'Görev kartı: Elmayı topla! Robi\'yi elmaya götüren 3 kartı boş kutulara çiz.', 'mat · kodlama', g4, 'Cevap: İLERİ (yukarı), İLERİ, SAĞ. Robi B2\'den elma ağacına (C4) varır. Parmakla kare kare yürütün.'),
          B(5, 'Ahırdan havuca! Robi\'nin kodunu yaz, en sona BAŞLAT\'ı unutma.', 'mat · kodlama', g5, 'Cevap: GERİ (aşağı), GERİ, GERİ, SAĞ, BAŞLAT. Robi A4\'teki ahırdan B1\'deki havuca varır.'),
          B(6, 'Önce elmaya (1), sonra çiftlik evine (2): kodu tekrar bloklarıyla kısa yaz.', 'çift hedef · döngü', g6, 'Cevap: 3 kez İLERİ (yukarı), 1 kez SOL (elma), 1 kez SAĞ, 3 kez GERİ (aşağı) → ev. Kitapta oklar harita yönüdür.')
        ];
      } },
    /* 2 · Orman Matı Görevi */
    { baslik: 'Orman Matı', emoji: '🌲', kisa: 'ormanda kod oku', alt: 'Orman matında kodu okuyup Robi\'nin hangi hayvana vardığını buluyoruz.',
      olustur() {
        const s3 = yurut('C1', ['I']); dogrula(s3[1] === 'C2' && kareAd('orman', 'C2') === 'Kelebek', 's2-3');
        let g3 = C.okKart('I', 20, 5, 22) + yz(56, 24, '→', { boy: 8, renk: '#94a3b8' }) + mat('orman', 74, 4.5, 9.6, { robot: 'C1' }) + em(140, 22, '🦋', 14) + yz(140, 38, 'kelebek mi?', { boy: 2.8, renk: '#94a3b8' });
        const k4 = ['I', 'I', 'S'], s4 = yurut('A1', k4); dogrula(s4[3] === 'B3' && kareAd('orman', 'B3') === 'Palamut', 's2-4');
        let g4 = k4.map((c, i) => C.okKart(c, 8 + i * 20, 9, 16)).join('') + mat('orman', 92, 4.5, 9.6, { robot: 'A1' }) + C.okKart('B', 70, 12, 12);
        const k5a = ['L', 'L', 'L', 'I'], k5b = ['S', 'G', 'G'];
        const s5a = yurut('D1', k5a), s5b = yurut('B4', k5b);
        dogrula(s5a[4] === 'A2' && s5b[3] === 'C2' && kareAd('orman', 'A2') === 'Mantar' && kareAd('orman', 'C2') === 'Kelebek', 's2-5');
        let g5 = mat('orman', 8, 4.5, 9.6, { isaret: { D1: '1', B4: '2' } });
        [[k5a, '1', 'Tilkiden:'], [k5b, '2', 'Baykuştan:']].forEach(([k, t, b], i) => { const y = 5 + i * 18; g5 += `<circle cx="58" cy="${y + 5}" r="3" fill="#0f172a"/>` + yz(58, y + 6.1, t, { boy: 3.2, renk: '#fff' }) + yz(64, y + 6.2, b, { boy: 2.7, hiza: 'start', renk: '#475569' }) + k.map((c, j) => C.okKart(c, 84 + j * 12, y, 10, { yazisiz: true })).join('') + yz(140, y + 6.2, '→', { boy: 4, renk: '#94a3b8' }) + C.kutu(146, y, 16, 11, { kesik: 1 }); });
        const g22 = gorev(22), k22 = izKomut(g22.iz); dogrula(k22.join() === 'S,I,I,I,L', 's2-6 ' + k22);
        const taşsız = yurut('A1', ['I', 'I', 'I']); dogrula(taşsız.includes('A3'), 's2-6 taş');
        let g6 = kart(3, 6, 36, 32, 22) + mat('orman', 50, 4.5, 9.6, { robot: 'A1', engel: g22.engeller });
        g6 += yz(98, 6, 'Taşın üstünden geçilmez!', { boy: 2.8, hiza: 'start', renk: '#475569' }) + C.okKart('I', 98, 10, 9, { bos: true, yazisiz: true }) + tekrarBos(110, 10, 34, 9) + C.okKart('I', 128, 10.8, 7.4, { bos: true, yazisiz: true }) + C.okKart('I', 147, 10, 9, { bos: true, yazisiz: true });
        g6 += yz(98, 30, 'Taş olmasaydı kod nasıl olurdu?', { boy: 2.6, hiza: 'start', renk: '#94a3b8' }) + tekrarBos(98, 33, 34, 9) + C.okKart('I', 116, 33.8, 7.4, { bos: true, yazisiz: true });
        return [
          B(3, 'Robi bir kare İLERİ (yukarı) gider. Vardığı hayvanı matta bul, yuvarlak içine al.', 'mat · kod okuma', g3, 'Cevap: kelebek (C2). Robi C1\'deki çiçekten bir kare yukarı çıkar. Evde de “bir kare yukarı” diye yürüyün.'),
          B(4, 'Kodu oku: Robi matta hangi şeye varır? Onu matta yuvarlak içine al.', 'mat · kod okuma', g4, 'Kod: İLERİ (yukarı), İLERİ, SAĞ, BAŞLAT. Robi A1\'deki kütükten palamuda (B3) varır.'),
          B(5, 'İki robot, iki kod: 1 ve 2 numaralı kareden başla. Her robot hangi hayvana varır? Çiz.', 'mat · kod okuma', g5, 'Cevap: 1 numara (tilkiden) mantara (A2), 2 numara (baykuştan) kelebeğe (C2) varır.'),
          B(6, 'Taşı dolaş, ağaca git: kodu tekrar bloğuyla yaz. Taş olmasaydı kod nasıl olurdu?', 'engel · döngü', g6, 'Cevap: SAĞ, 3 kez İLERİ (yukarı), SOL. Taş olmasaydı: 3 kez İLERİ yeterdi. Kitapta oklar harita yönüdür.')
        ];
      } },
    /* 3 · Şehir Matı Görevi */
    { baslik: 'Şehir Matı', emoji: '🏙️', kisa: 'şehirde yol bul', alt: 'Şehir matında okula, markete, hastaneye: kareleri sayıp yolu planlıyoruz.',
      olustur() {
        const s3 = yurut('C3', ['S']); dogrula(s3[1] === 'D3' && kareAd('sehir', 'D3') === 'Market', 's3-3');
        let g3 = mat('sehir', 12, 4.5, 9.6, { robot: 'C3' }) + yz(68, 12, 'Markete hangi', { boy: 3, renk: '#475569' }) + yz(68, 17, 'kart götürür?', { boy: 3, renk: '#475569' });
        g3 += C.okKart('I', 92, 6, 22, { boya: true }) + C.okKart('S', 126, 6, 22, { boya: true }) + em(162, 20, '🏪', 10);
        const g5_ = gorev(5), k5_ = izKomut(g5_.iz); dogrula(k5_.join() === 'I,I,I', 's3-4');
        let g4 = mat('sehir', 12, 4.5, 9.6, { robot: 'A1' }) + kart(62, 6, 36, 32, 5) + C.kutu(110, 8, 50, 28, { kesik: 1 }) + yz(135, 14, 'kaç kare?', { boy: 2.8, renk: '#94a3b8' });
        const g29 = gorev(29), k29 = izKomut(g29.iz); dogrula(k29.join() === 'S,I,I,I,S', 's3-5 ' + k29);
        let g5 = kart(3, 6, 36, 32, 29, { baslik: 'Hastaneye git!' }) + mat('sehir', 50, 4.5, 9.6, { robot: 'A1', engel: g29.engeller }) + [0, 1, 2, 3, 4].map(i => C.okKart('I', 96 + i * 14.6, 12, 12, { bos: true })).join('');
        const k6 = ['I', 'I', 'L', 'L', 'L'], y6 = yurut('D1', k6);
        dogrula(y6[3] === 'C3' && y6[5] === 'A3' && kareAd('sehir', 'C3') === 'Fırın' && kareAd('sehir', 'A3') === 'Ev', 's3-6');
        let g6 = mat('sehir', 8, 4.5, 9.6, { robot: 'D1', isaret: { C3: '1', A3: '2' } });
        g6 += yz(56, 7, '1. Fırına (ekmek al):', { boy: 2.8, hiza: 'start', renk: '#475569' }) + tekrarBos(56, 10, 34, 10) + C.okKart('I', 74, 10.8, 8.4, { bos: true, yazisiz: true }) + C.okKart('I', 94, 10.6, 8.6, { bos: true, yazisiz: true });
        g6 += yz(56, 29, '2. Eve:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + tekrarBos(56, 32, 34, 10) + C.okKart('I', 74, 32.8, 8.4, { bos: true, yazisiz: true });
        g6 += C.kutu(118, 4, 51, 36, { dolgu: '#f5f3ff', cizgi: '#c4b5fd' }) + em(130, 14, '🚓', 8) + em(143.5, 14, '🍞', 8) + em(157, 14, '🏠', 8) + yz(136.8, 15.4, '→', { boy: 3, renk: '#7c3aed' }) + yz(150.3, 15.4, '→', { boy: 3, renk: '#7c3aed' }) + yz(143.5, 28, 'Polis arabasının', { boy: 2.6, renk: '#6d28d9' }) + yz(143.5, 32, 'karesinden başla', { boy: 2.6, renk: '#6d28d9' });
        return [
          B(3, 'Robi markete gidecek. Hangi kart onu markete götürür? O kartı kendi rengine boya.', 'mat · kart seçme', g3, 'Cevap: SAĞ kartı (mavi). Robi fırından (C3) bir kare sağa, markete (D3) gider.'),
          B(4, 'Görev kartı: Okula git! Robi okula kaç kare İLERİ (yukarı) gider? Kutuya o kadar nokta koy.', 'mat · sayma', g4, 'Cevap: 3 kare (3 nokta). Robi A1\'deki bisikletten A4\'teki okula çıkar. Kareleri parmakla sayın.'),
          B(5, 'Taşlara basmadan hastaneye git! Kodu boş kartlara çiz.', 'engel · kodlama', g5, 'Cevap: SAĞ, İLERİ (yukarı), İLERİ, İLERİ, SAĞ. Taşlar A3 ve C2\'de; Robi B sütunundan çıkıp C4\'e varır.'),
          B(6, 'Önce fırından ekmek al, sonra eve git: iki parçanın kodunu tekrar bloklarıyla yaz.', 'çift hedef · döngü', g6, 'Cevap: 1. parça 2 kez İLERİ (yukarı) + SOL → fırın; 2. parça 2 kez SOL → ev. Toplam 5 adım.')
        ];
      } },
    /* 4 · Kartımı Buldum */
    { baslik: 'Kartımı Buldum', emoji: '🔎', kisa: 'QR kartı ↔ görev', alt: 'Her QR görev kartı bir matın bir görevidir. Kartın resmine bakıp doğru matı ve kareyi bul.',
      olustur() {
        let g3 = C.kutu(10, 2, 34, 18, { dolgu: '#f3fae6', cizgi: '#65a30d' }) + qr(13, 5, 12, 31) + em(34, 11, '🐄', 9) + C.kutu(10, 24, 34, 18, { dolgu: '#f5f3ff', cizgi: '#7c3aed' }) + qr(13, 27, 12, 77) + em(34, 33, '🏫', 9);
        g3 += Z.kesEgri(48, 11, 120, 33, 1.4) + C.basla(48, 11, 1.7) + Z.kesEgri(48, 33, 120, 11, 1.4) + C.basla(48, 33, 1.7);
        g3 += mat('sehir', 126, 2.5, 4.6, { etiketYok: true }) + mat('ciftlik', 126, 24.5, 4.6, { etiketYok: true }) + yz(157, 11, 'Şehir', { boy: 2.8, hiza: 'start' }) + yz(157, 33, 'Çiftlik', { boy: 2.8, hiza: 'start' });
        const kartlar4 = [['🦊', 'orman'], ['🚒', 'sehir'], ['🐴', 'ciftlik']], matlar4 = ['ciftlik', 'orman', 'sehir'];
        let g4 = '';
        kartlar4.forEach(([e, t], i) => { const y = 2 + i * 14.3; g4 += C.kutu(10, y, 34, 12, { dolgu: '#fff', cizgi: '#94a3b8' }) + qr(12, y + 1.5, 9, 40 + i) + em(32, y + 6, e, 8) + nokta(48, y + 6); });
        matlar4.forEach((t, j) => { const y = 2 + j * 14.3; g4 += nokta(116, y + 6) + mat(t, 122, y + .5, 2.8, { etiketYok: true }) + yz(137, y + 7.2, G.temalar[t].ad, { boy: 3, hiza: 'start' }); });
        dogrula(kartlar4.map(([e, t]) => G.temalar[t].kareler.some(k => k[2] === e)).every(Boolean), 's4-4 resim matta');
        const g17 = gorev(17); dogrula(g17.bas === 'C1' && g17.hedefler[0] === 'D2', 's4-5');
        let g5 = kart(3, 6, 40, 32, 17) + yz(23, 42.5, 'başla → hedef', { boy: 2.4, renk: '#94a3b8' }) + mat('orman', 60, 4.5, 9.6) + C.kutu(112, 6, 56, 32, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(140, 13, 'Başlangıç: X', { boy: 3, renk: '#475569' }) + yz(140, 21, 'Hedef: yuvarlak', { boy: 3, renk: '#475569' }) + yz(140, 31, 'Kaç adım?', { boy: 3, renk: '#475569' }) + C.kutu(158, 26, 8, 7, { kesik: .8 });
        dogrula(izKomut(g17.iz).length === 2, 's4-5 adım');
        const g26 = gorev(26), k26 = izKomut(g26.iz); dogrula(k26.join() === 'I,S,S,S,I,I', 's4-6 ' + k26);
        let g6 = mat('ciftlik', 8, 4.5, 9.6, { robot: g26.bas, yol: g26.iz, engel: g26.engeller });
        g6 += `<rect x="56" y="2" width="113" height="40" rx="2" fill="#fff" stroke="#65a30d" stroke-width=".7"/><rect x="56" y="2" width="113" height="5.4" rx="2" fill="#65a30d"/><rect x="56" y="5" width="113" height="2.4" fill="#65a30d"/>` + yz(112.5, 6.1, 'KAYIP KART: yeniden yap', { boy: 2.6, renk: '#fff' });
        g6 += qr(59, 10, 14, 88) + yz(77, 14, 'Hedef:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + C.kutu(93, 9.5, 14, 8, { kesik: .8 }) + yz(112, 14, 'Başla:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + C.kutu(126, 9.5, 14, 8, { kesik: .8 });
        g6 += yz(59, 30, 'Kod:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + C.okKart('I', 68, 25.5, 8.4, { bos: true, yazisiz: true }) + tekrarBos(79, 25, 32, 9.4) + C.okKart('I', 96, 25.5, 8.4, { bos: true, yazisiz: true }) + tekrarBos(114, 25, 32, 9.4) + C.okKart('I', 131, 25.5, 8.4, { bos: true, yazisiz: true });
        return [
          B(3, 'İnek çiftlikte, okul şehirde: karttan mata giden yolların üzerinden geç.', 'kart–mat · eşleme', g3, 'İnekli kart çiftlik matına, okullu kart şehir matına gider. Derste QR okutunca görev tahtada açılır.'),
          B(4, 'Her kartın resmi hangi matta var? Kartı kendi matıyla çizgiyle birleştir.', 'sınıflama · eşleme', g4, 'Cevap: tilki → Orman, itfaiye → Şehir, at → Çiftlik. Kartın resmi, matın adını ele verir.'),
          B(5, 'Kartın başlangıç ve hedef resmini matta bul: başlangıca X, hedefe yuvarlak.', 'kart okuma · mat', g5, 'Cevap: başlangıç C1 (çiçek), hedef D2 (geyik). 2 adım: İLERİ (yukarı), SAĞ.'),
          B(6, 'Kart kaybolmuş! Yola bakıp kartı yeniden yap: hedef, başlangıç ve kod.', 'tersine düşünme · döngü', g6, 'Cevap: başla A1 (traktör), hedef D4 (ayçiçeği). Kod: İLERİ (yukarı), 3 kez SAĞ, 2 kez İLERİ.')
        ];
      } },
    /* 5 · Tahmin, Kod, BAŞLAT */
    { baslik: 'Tahmin·Kod·BAŞLAT', emoji: '🔮', kisa: 'üç adımlı düzen', alt: 'Matta her görevde aynı düzen: önce tahmin, sonra kod, en son BAŞLAT ve kontrol.',
      olustur() {
        let g3 = '';
        [['🤔', 'tahmin'], ['kod', 'kod'], ['B', 'BAŞLAT']].forEach(([e, t], i) => { const x = 32 + i * 54; g3 += C.kutu(x - 22, 2, 44, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + (e === 'kod' ? C.okKart('I', x - 11, 10, 10, { yazisiz: true }) + C.okKart('S', x + 1, 10, 10, { yazisiz: true }) : e === 'B' ? C.okKart('B', x - 9, 6, 18, { boya: true }) : em(x, 17, e, 14)) + yz(x, 37, (i + 1) + '. ' + t, { boy: 3.2, renk: '#475569' }) + (i < 2 ? yz(x + 27, 23, '›', { boy: 7, renk: '#94a3b8' }) : ''); });
        let g4 = em(8, 6, '✂️', 6);
        [['B', 'bas'], ['🤔', 'tahmin'], ['kod', 'kod']].forEach(([e, t], i) => { const x = 10 + i * 30; g4 += C.kesik(`M${x},4 h26 v36 h-26 Z`, { kalin: .6 }) + (e === 'kod' ? C.okKart('I', x + 3, 12, 9.5, { yazisiz: true }) + C.okKart('S', x + 13.5, 12, 9.5, { yazisiz: true }) : e === 'B' ? C.okKart('B', x + 5, 7, 16) : em(x + 13, 18, e, 13)) + yz(x + 13, 35, t, { boy: 2.8, renk: '#475569' }); });
        g4 += [0, 1, 2].map(i => C.kutu(106 + i * 21, 8, 18, 28, { kesik: 1 }) + yz(115 + i * 21, 40.5, String(i + 1), { boy: 3, renk: '#94a3b8' })).join('');
        const g12 = gorev(12), k12 = izKomut(g12.iz); dogrula(k12.join() === 'I,S,S', 's5-5');
        let g5 = mat('sehir', 8, 4.5, 9.6, { robot: g12.bas });
        g5 += C.kutu(54, 2, 36, 40, { dolgu: '#fff7ed', cizgi: '#fdba74' }) + yz(72, 8, '1. Tahmin', { boy: 3, renk: '#9a3412' }) + em(72, 19, '🚒', 11) + yz(72, 32, 'İtfaiyeye kaç', { boy: 2.5, renk: '#9a3412' }) + yz(72, 35.5, 'kare? Matta işaretle', { boy: 2.5, renk: '#9a3412' });
        g5 += C.kutu(93, 2, 46, 40, { dolgu: '#f5f3ff', cizgi: '#c4b5fd' }) + yz(116, 8, '2. Kod', { boy: 3, renk: '#6d28d9' }) + [0, 1, 2].map(i => C.okKart('I', 96 + i * 14, 13, 12, { bos: true })).join('');
        g5 += C.kutu(142, 2, 27, 40, { dolgu: '#f0fdf4', cizgi: '#86efac' }) + yz(155.5, 8, '3. BAŞLAT', { boy: 3, renk: '#166534' }) + C.okKart('B', 149, 11, 13) + yz(155.5, 33, 'vardı mı?', { boy: 2.5, renk: '#166534' }) + C.kutu(151.5, 35, 8, 6, { kesik: .8 });
        const g18 = gorev(18), g15 = gorev(15), k18 = izKomut(g18.iz), k15 = izKomut(g15.iz);
        dogrula(k18.join() === 'L,L,I,I' && k15.join() === 'S,S,S', 's5-6');
        let g6 = mat('sehir', 8, 4.5, 9.6, { isaret: { D2: '1', A3: '2' } });
        [['Tahmin (adım)', 70], ['Kod (tekrar bloğuyla)', 106], ['BAŞLAT ✓', 155]].forEach(([t, x]) => { g6 += yz(x, 5, t, { boy: 2.6, renk: '#475569' }); });
        [[g18, '1', '📚'], [g15, '2', '🏪']].forEach(([g0, t, e], i) => { const y = 8 + i * 17; g6 += C.kutu(52, y, 117, 15, { dolgu: i ? '#fff' : '#eff6ff', cizgi: '#bfdbfe' }) + `<circle cx="57" cy="${y + 7.5}" r="2.6" fill="#0f172a"/>` + yz(57, y + 8.6, t, { boy: 3, renk: '#fff' }) + yz(61, y + 8.6, '→', { boy: 3, hiza: 'start', renk: '#64748b' }) + em(67, y + 7.5, e, 6) + C.kutu(73, y + 3, 10, 9, { kesik: .8 }) + tekrarBos(88, y + 2.5, 30, 10) + C.okKart('I', 104, y + 3.2, 8.4, { bos: true, yazisiz: true }) + tekrarBos(121, y + 2.5, 30, 10) + C.okKart('I', 137, y + 3.2, 8.4, { bos: true, yazisiz: true }) + C.kutu(155, y + 4, 8, 7, { kesik: .8 }); });
        return [
          B(3, 'Üç adım: düşün, kartları diz, BAŞLAT\'a bas. BAŞLAT kartını turuncuya boya.', 'çalışma düzeni · boyama', g3, 'Derste her görevde bu sırayı söyleriz: “Tahmin, kod, BAŞLAT!” Evde bir oyuncakla siz de deneyin.'),
          B(4, 'Resimleri kes, çalışma sırasına göre kutulara yapıştır: tahmin, kod, BAŞLAT.', 'sıralama · kes-yapıştır', g4, 'Makası bir büyük kullansın. Cevap: 1 tahmin (düşünen yüz), 2 kod (kartlar), 3 BAŞLAT.'),
          B(5, 'İtfaiyeye git: tahmin et, kodu yaz, BAŞLAT\'a bas ve vardı mı kontrol et.', 'tahmin · kod · kontrol', g5, 'İtfaiye C2\'de; Robi A1\'den 3 adımda varır. Kod: İLERİ (yukarı), SAĞ, SAĞ, sonra BAŞLAT.'),
          B(6, 'İki görev: kütüphaneye (1\'den) ve markete (2\'den). Adımları tahmin et, kodu kısa yaz.', 'plan · döngü', g6, 'Cevap: 1) 4 adım: 2 kez SOL, 2 kez İLERİ (yukarı). 2) 3 adım: 3 kez SAĞ (ikinci blok boş kalır).')
        ];
      } }
  ]
};

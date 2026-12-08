/* Konu 28 · Büyük mat görevi: kendi yolumu kodlarım — Barış Öğretmen (Sürüm 16).
   Matlar birleşir (Çiftlik + Orman + Şehir). Tören/şenlik/veli daveti YOK. Döngü yalnız 6 yaşta; 3 yaşta yalnız İLERİ ve SAĞ. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak } = Z;
const K = require('./k27');
const f = C.f;
const G = require('../../../matlar/gorevler.json');
const dogrula = (k, m) => { if (!k) throw new Error('k28: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const son = (b, k) => { const y = C.calistir(b, k); return y[y.length - 1]; };
/* Birleşik mat: temalar yan yana. Küresel kare: [sütun 0..4n-1, satır 0(üst)..3] */
function birlesik(temalar, x, y, hu, o) {
  o = o || {}; let g = '';
  temalar.forEach((t, i) => { g += K.mat(t, x + i * 4 * hu, y, hu, { etiketYok: true, engel: (o.engel || []).filter(e => Math.floor(e[0] / 4) === i).map(e => 'ABCD'[e[0] % 4] + (4 - e[1])) }) + yz(x + i * 4 * hu + 2 * hu, y - 1.4, G.temalar[t].ad, { boy: 2.6, renk: G.temalar[t].renk }); });
  return g;
}
/* Küresel kare → emoji/ad */
const kEmo = (temalar, p) => K.kareEmo(temalar[Math.floor(p[0] / 4)], 'ABCD'[p[0] % 4] + (4 - p[1]));
const kAd = (temalar, p) => K.kareAd(temalar[Math.floor(p[0] / 4)], 'ABCD'[p[0] % 4] + (4 - p[1]));
const merkez = (x, y, hu, p) => [x + p[0] * hu + hu / 2, y + p[1] * hu + hu / 2];
function robotKoy(x, y, hu, p) { const [cx, cy] = merkez(x, y, hu, p); return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(hu * .46)}" fill="#fff" opacity=".85"/>` + C.robot(cx, cy + hu * .04, hu * .8); }
function yolCiz(x, y, hu, yol) { const d = yol.map((p, i) => { const [cx, cy] = merkez(x, y, hu, p); return (i ? 'L' : 'M') + f(cx) + ',' + f(cy); }).join(' '); return `<path d="${d}" fill="none" stroke="#f97316" stroke-width="${f(hu * .11)}" stroke-dasharray="${f(hu * .15)} ${f(hu * .1)}" stroke-linecap="round" stroke-linejoin="round"/>`; }
const tik = (x, y, s) => C.kutu(x, y, s || 6, s || 6, { kesik: .8 });
const yildizBos = (x, y, s) => C.ikon('yildiz', x, y, s, { boya: true });

module.exports = {
  kopru: 'Tek matta görev çözdük → bugün matlar birleşti; görevimi seçip kodluyor, nasıl çözdüğümü anlatıyorum → yazın oyunla tekrar.',
  sayfalar: [
    /* 1 · Birleşen Matlar */
    { baslik: 'Birleşen Matlar', emoji: '🧩', kisa: 'matlar arası yol', alt: 'Çiftlik, Orman ve Şehir matları yan yana: Robi bir mattan ötekine geçebilir.',
      olustur() {
        const T3 = ['ciftlik', 'orman'], hu3 = 9.6, X3 = 14, Y3 = 4;
        const y3 = C.calistir([3, 2], ['S', 'S']); dogrula(kAd(T3, y3[2]) === 'Kirpi', 's1-3');
        let g3 = birlesik(T3, X3, Y3, hu3) + yolCiz(X3, Y3, hu3, y3) + robotKoy(X3, Y3, hu3, [3, 2]) + C.okKart('S', 106, 6, 15) + C.okKart('S', 124, 6, 15) + em(152, 18, '🦔', 12) + yz(152, 30, 'kim?', { boy: 3, renk: '#94a3b8' });
        const T4 = ['orman', 'sehir'], hu4 = 9.6, X4 = 74, Y4 = 4;
        const k4 = ['S', 'S', 'I'], s4 = son([3, 3], k4); dogrula(kAd(T4, s4) === 'Trafik lambası', 's1-4');
        let g4 = k4.map((c, i) => C.okKart(c, 6 + i * 18, 9, 15)).join('') + C.okKart('B', 60, 12, 11) + birlesik(T4, X4, Y4, hu4) + robotKoy(X4, Y4, hu4, [3, 3]);
        const T = ['ciftlik', 'orman', 'sehir'], hu = 9.4, X = 3, Y = 4;
        const k5 = ['S', 'S', 'S', 'I'], s5 = son([3, 3], k5); dogrula(kAd(T, s5) === 'Kelebek', 's1-5');
        let g5 = birlesik(T, X, Y, hu) + robotKoy(X, Y, hu, [3, 3]) + `<circle cx="${f(merkez(X, Y, hu, s5)[0])}" cy="${f(merkez(X, Y, hu, s5)[1])}" r="${f(hu * .47)}" fill="none" stroke="#f59e0b" stroke-width=".6" stroke-dasharray="1 .7"/>`;
        g5 += [0, 1, 2, 3].map(i => C.okKart('I', 121 + i * 12.2, 10, 10.4, { bos: true })).join('') + yz(145, 32, 'Robi → kelebek', { boy: 2.8, renk: '#475569' });
        const tas6 = [[6, 3], [7, 2]], k6 = ['I', 'I', 'S', 'S', 'S', 'S', 'S', 'S', 'S'];
        const y6 = C.calistir([2, 3], k6), s6 = y6[y6.length - 1];
        dogrula(kAd(T, s6) === 'Park' && !y6.some(p => tas6.some(t => ayni(t, p))), 's1-6');
        let g6 = birlesik(T, X, Y, hu, { engel: tas6 }) + robotKoy(X, Y, hu, [2, 3]) + `<circle cx="${f(merkez(X, Y, hu, s6)[0])}" cy="${f(merkez(X, Y, hu, s6)[1])}" r="${f(hu * .47)}" fill="none" stroke="#f59e0b" stroke-width=".6" stroke-dasharray="1 .7"/>`;
        g6 += [0, 1].map(i => `<rect x="121" y="${6 + i * 12}" width="46" height="10" rx="1.8" fill="#fff7ed" stroke="#ea580c" stroke-width=".7"/><rect x="121" y="${6 + i * 12}" width="13" height="10" rx="1.8" fill="#ea580c"/><rect x="122.6" y="${8.4 + i * 12}" width="5.6" height="5.2" rx="1" fill="#fff"/>` + yz(131.2, 12.4 + i * 12, 'kez', { boy: 2.4, renk: '#fff' }) + C.okKart('I', 140, 6.8 + i * 12, 8.4, { bos: true, yazisiz: true })).join('') + yz(132, 37, 'Kaç adım?', { boy: 2.8, renk: '#475569' }) + C.kutu(148, 32, 14, 8, { kesik: .8 });
        return [
          B(3, 'Robi çiftlikten ormana geçiyor! Turuncu yolun üzerinden geç: Robi hangi hayvana vardı?', 'mat · yol izleme', g3, 'Cevap: kirpi. Robi köpeğin karesinden 2 kare sağa gidip ormana geçer. Matların arasında boşluk yoktur.'),
          B(4, 'Kodu oku: Robi ormandan şehre geçiyor. Vardığı yeri matta yuvarlak içine al.', 'birleşik mat · kod okuma', g4, 'Kod: SAĞ, SAĞ, İLERİ (yukarı), BAŞLAT. Robi tilkiden çıkar, şehirde trafik lambasına varır.'),
          B(5, 'Üç mat birleşti! Robi\'yi çiftlikten ormandaki kelebeğe götüren 4 kartı çiz.', 'birleşik mat · kodlama', g5, 'Cevap: SAĞ, SAĞ, SAĞ, İLERİ (yukarı). Robi çiftlik evinden ormana geçip kelebeğe varır.'),
          B(6, 'Uzun yol: Robi çiftlikten şehirdeki parka gidecek. Taşlara basmadan kodu kısa yaz.', 'uzun yol · döngü', g6, 'Bir cevap: 2 kez İLERİ (yukarı), 7 kez SAĞ (9 adım). Taşlara basmayan başka yollar da doğrudur.')
        ];
      } },
    /* 2 · Görevimi Seçtim */
    { baslik: 'Görevimi Seçtim', emoji: '🎯', kisa: 'görevini seç', alt: 'Her robotçu kendine uygun görevi seçer: kolay, orta ya da zor.',
      olustur() {
        let g3 = '';
        ['kupa', 'bayrak', 'sandik'].forEach((a, i) => { const x = 32 + i * 54; g3 += `<rect x="${x - 20}" y="3" width="40" height="38" rx="3" fill="#fff" stroke="#0f172a" stroke-width=".6"/><rect x="${x - 20}" y="3" width="40" height="6" rx="3" fill="#f97316"/><rect x="${x - 20}" y="6" width="40" height="3" fill="#f97316"/>` + yz(x, 7.6, 'GÖREV', { boy: 2.6, renk: '#fff' }) + C.ikon(a, x, 25, 24, { boya: true }); });
        let g4 = K.mat('sehir', 8, 4.5, 9.6, { robot: 'A1' }) + yz(56, 9, 'Robi\'den tam 3 kare uzakta', { boy: 2.8, hiza: 'start', renk: '#475569' }) + yz(56, 13.5, 'bir yer seç, yuvarlak içine al:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + [0, 1, 2].map(i => C.okKart('I', 58 + i * 20, 17, 16, { bos: true })).join('') + em(145, 25, '🤔', 12);
        const sec5 = [['C4', 'Ayı'], ['C2', 'Kelebek'], ['D2', 'Geyik']].map(([s, a]) => { const p = K.kare(s); return { s, a, d: Math.abs(p[0] - 0) + Math.abs(p[1] - 3) }; });
        dogrula(sec5.filter(x => x.d === 3).map(x => x.a).join() === 'Kelebek', 's2-5');
        let g5 = K.mat('orman', 8, 4.5, 9.6, { robot: 'A1' });
        sec5.forEach((x, i) => { const cx = 72 + i * 33; g5 += `<rect x="${cx - 14}" y="5" width="28" height="34" rx="2.5" fill="#fff" stroke="#0f766e" stroke-width=".6"/><rect x="${cx - 14}" y="5" width="28" height="5.4" rx="2.5" fill="#0f766e"/><rect x="${cx - 14}" y="8" width="28" height="2.4" fill="#0f766e"/>` + yz(cx, 9.2, x.a + 'e git', { boy: 2.5, renk: '#fff' }) + em(cx, 22, K.kareEmo('orman', x.s), 11) + yz(cx, 35, x.s, { boy: 3, renk: '#64748b' }); });
        let g6 = birlesik(['ciftlik', 'sehir'], 3, 4, 9.4) + yz(82, 7, 'Benim büyük görevim', { boy: 2.8, hiza: 'start', renk: '#1e3a8a' });
        [['Başla', 'Durak 1'], ['Durak 1', 'Durak 2']].forEach(([a, b], i) => { const y = 11 + i * 15; g6 += yz(82, y + 4, a + ' → ' + b + ':', { boy: 2.6, hiza: 'start', renk: '#475569' }) + [0, 1].map(j => `<rect x="${82 + j * 44}" y="${y + 6}" width="41" height="8" rx="1.6" fill="#fff7ed" stroke="#ea580c" stroke-width=".6"/><rect x="${82 + j * 44}" y="${y + 6}" width="12" height="8" rx="1.6" fill="#ea580c"/><rect x="${83.4 + j * 44}" y="${y + 7.5}" width="5" height="5" rx=".8" fill="#fff"/>` + yz(91.2 + j * 44, y + 11.5, 'kez', { boy: 2.4, renk: '#fff' }) + C.okKart('I', 99 + j * 44, y + 6.6, 6.8, { bos: true, yazisiz: true })).join(''); });
        return [
          B(3, 'Bir görev kartı seç: kartın yuvarlak içine al, hedefin resmini boya.', 'seçim · boyama', g3, 'Kupa, bayrak ya da sandık: hepsi doğru. Seçtiği hedefe evde bir oyuncakla birlikte “gidin”.'),
          B(4, 'Robi\'den tam 3 kare uzaktaki bir yeri seç, yuvarlak içine al; oraya giden 3 kartı çiz.', 'seçim · kodlama', g4, 'Birçok doğru cevap var: okul (3 İLERİ (yukarı)), polis (3 SAĞ), park (İLERİ, İLERİ, SAĞ)… Kartları parmakla deneyin.'),
          B(5, 'Hangi görev tam 3 adımda biter? Kareleri say, o kartı yuvarlak içine al.', 'mesafe · karşılaştırma', g5, 'Cevap: Kelebeğe git (3 adım). Ayı 5, geyik 4 adım uzakta. Sayıyla işlem değil, kareleri sayarak bulsun.'),
          B(6, 'Kendi büyük görevini kur: matta başla ve 2 durak işaretle, kodu tekrar bloklarıyla yaz.', 'görev tasarlama · döngü', g6, 'Cevabı kendi görevidir. Siz kodu okuyun, o parmakla yürütsün: duraklara sırayla varıyor mu? Gerekirse düzeltsin.')
        ];
      } },
    /* 3 · Nasıl Çözdüm? */
    { baslik: 'Nasıl Çözdüm?', emoji: '💬', kisa: 'çözümünü anlat', alt: 'Robotçular yalnız kodlamaz, nasıl çözdüklerini de anlatır.',
      olustur() {
        const kol = (x, rb) => C.izgara({ x, y: 4, sut: 1, sat: 3, hucre: 11.5, robot: { x: 0, y: rb }, ikonlar: rb === 2 ? [{ x: 0, y: 0, ikon: 'kalp', boy: .6 }] : [] }) + (rb === 0 ? '' : '');
        let g3 = C.kutu(20, 2, 40, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + yz(30, 9, 'önce', { boy: 3, renk: '#64748b' }) + kol(38, 2);
        g3 += C.kutu(110, 2, 40, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + yz(120, 9, 'sonra', { boy: 3, renk: '#64748b' }) + C.izgara({ x: 128, y: 4, sut: 1, sat: 3, hucre: 11.5, robot: { x: 0, y: 0 } });
        g3 += C.kutu(68, 12, 34, 20, { kesik: 1, dolgu: '#fff' }) + yz(85, 38, 'ok çiz', { boy: 2.8, renk: '#94a3b8' });
        const k4 = ['I', 'S', 'I'], y4 = C.calistir([0, 2], k4); dogrula(ayni(y4[3], [1, 0]), 's3-4');
        let g4 = C.izgara({ x: 6, y: 3, sut: 3, sat: 3, hucre: 12.5, yol: y4, robot: { x: 0, y: 2 }, hedef: { x: 1, y: 0, ikon: 'kupa' } });
        ['Önce', 'Sonra', 'En son'].forEach((t, i) => { const x = 54 + i * 39; g4 += `<rect x="${x}" y="4" width="34" height="26" rx="8" fill="#fff" stroke="#0f172a" stroke-width=".6"/><path d="M${x + 7},30 L${x + 5},35 L${x + 12},30" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + yz(x + 17, 10.5, t + '…', { boy: 3, renk: '#db2777' }) + C.okKart('I', x + 11, 13, 12, { bos: true, yazisiz: true }); });
        const str = [['👆', 'parmakla izledim'], ['🔢', 'kareleri saydım'], ['🚶', 'robot gibi yürüdüm'], ['🗣️', 'arkadaşıma sordum'], ['🔁', 'yeniden denedim']];
        let g5 = '';
        str.forEach(([e, t], i) => { const x = 18 + i * 34; g5 += yuvarlak(x, 16, 12) + em(x, 16, e, 12) + yz(x, 34, t.split(' ')[0], { boy: 2.7, renk: '#475569' }) + yz(x, 38, t.split(' ').slice(1).join(' '), { boy: 2.7, renk: '#475569' }); });
        const kA = ['I', 'I', 'I', 'S', 'S'], kB = ['S', 'S', 'I', 'I', 'I'];
        const sA = son(K.kare('A1'), kA), sB = son(K.kare('A1'), kB);
        dogrula(ayni(sA, K.kare('C4')) && ayni(sB, K.kare('C4')) && K.kareAd('orman', 'C4') === 'Ayı', 's3-6');
        let g6 = K.mat('orman', 8, 4.5, 9.6, { robot: 'A1' });
        [['🧒', kA], ['👧', kB]].forEach(([e, k], i) => { const y = 5 + i * 14; g6 += em(57, y + 5, e, 8) + k.map((c, j) => C.okKart(c, 64 + j * 11, y, 9.6, { yazisiz: true })).join('') + yz(124, y + 6.5, 'ayıya vardı mı?', { boy: 2.5, hiza: 'start', renk: '#475569' }) + tik(155, y + 1.5, 7); });
        g6 += yz(57, 39, 'En kısa yazılış:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + `<rect x="80" y="33.5" width="40" height="9" rx="1.6" fill="#fff7ed" stroke="#ea580c" stroke-width=".6"/><rect x="80" y="33.5" width="12" height="9" rx="1.6" fill="#ea580c"/><rect x="81.4" y="35.3" width="5" height="5" rx=".8" fill="#fff"/>` + yz(89.2, 39.6, 'kez', { boy: 2.4, renk: '#fff' }) + C.okKart('I', 97, 34.2, 7.4, { bos: true, yazisiz: true }) + `<rect x="124" y="33.5" width="40" height="9" rx="1.6" fill="#fff7ed" stroke="#ea580c" stroke-width=".6"/><rect x="124" y="33.5" width="12" height="9" rx="1.6" fill="#ea580c"/><rect x="125.4" y="35.3" width="5" height="5" rx=".8" fill="#fff"/>` + yz(133.2, 39.6, 'kez', { boy: 2.4, renk: '#fff' }) + C.okKart('I', 141, 34.2, 7.4, { bos: true, yazisiz: true });
        return [
          B(3, 'Robi önce aşağıdaydı, sonra yukarı çıktı. Ortadaki kutuya Robi\'nin gittiği yönü ok olarak çiz.', 'anlatma · yön', g3, 'Cevap: yukarı ok (İLERİ, yukarı). Çizdikten sonra “Robi İLERİ gitti” diye cümleyle anlatsın.'),
          B(4, 'Çözümünü anlat: önce, sonra, en son balonlarına Robi\'nin kartlarını çiz.', 'sıralı anlatım · kod', g4, 'Cevap: önce İLERİ (yukarı), sonra SAĞ, en son İLERİ → kupa. “Önce… sonra… en son…” diye söyletin.'),
          B(5, 'Görevi çözerken neler yaptın? Yaptıklarını yuvarlak içine al, en çok işine yarayana yıldız çiz.', 'üstbiliş · öz değerlendirme', g5, 'Doğru cevap yoktur; çocuk kendi yolunu fark eder. “Bir dahaki sefere hangisini yine yaparsın?” diye sorun.'),
          B(6, 'İki arkadaş aynı göreve farklı kod yazdı. İkisini de dene, sonra en kısa yazılışı yaz.', 'çözüm karşılaştırma · döngü', g6, 'Cevap: ikisi de ayıya varır (✓ ✓). Kısa yazılış: 3 kez İLERİ (yukarı), 2 kez SAĞ. Bir görevin birden çok çözümü olabilir.')
        ];
      } },
    /* 4 · Robotçu Rozetim */
    { baslik: 'Robotçu Rozetim', emoji: '🏅', kisa: 'yılı değerlendir', alt: 'Bir yıl boyunca öğrendiklerimize bakıyoruz: rozetini hak ettin!',
      olustur() {
        const rozet = (cx, cy, r) => `<path d="M${f(cx - r * .55)},${f(cy + r * .7)} L${f(cx - r * .8)},${f(cy + r * 1.55)} L${f(cx - r * .35)},${f(cy + r * 1.3)} L${f(cx - r * .15)},${f(cy + r * 1.65)} L${f(cx)},${f(cy + r * .85)}Z M${f(cx + r * .55)},${f(cy + r * .7)} L${f(cx + r * .8)},${f(cy + r * 1.55)} L${f(cx + r * .35)},${f(cy + r * 1.3)} L${f(cx + r * .15)},${f(cy + r * 1.65)} L${f(cx)},${f(cy + r * .85)}Z" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + Array.from({ length: 16 }, (_, i) => { const a = i * Math.PI / 8; return `<circle cx="${f(cx + r * Math.cos(a))}" cy="${f(cy + r * Math.sin(a))}" r="${f(r * .2)}" fill="#fff" stroke="#0f172a" stroke-width=".5"/>`; }).join('') + `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/><circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * .78)}" fill="#fff" stroke="#0f172a" stroke-width=".4" stroke-dasharray="1 .7"/>`;
        let g3 = rozet(86, 17, 13) + C.robot(86, 18, 15, { boya: true }) + yz(86, 8.4, 'ROBOTÇU', { boy: 2.6 }) + em(30, 22, '🖍️', 12) + em(142, 22, '🎉', 12);
        let g4 = rozet(28, 16, 12) + C.robot(28, 17, 14, { boya: true });
        ['I', 'G', 'S', 'L'].forEach((c, i) => { const x = 60 + i * 28; g4 += C.okKart(c, x, 3, 13) + yildizBos(x + 6.5, 30, 12); });
        const yil = [['🧭', 'yönler'], ['🤖', 'Tale-Bot'], ['✏️', 'çizgi ve kare'], ['🧩', 'bloklar'], ['🗺️', 'robot matı']];
        let g5 = '';
        yil.forEach(([e, t], i) => { const x = 18 + i * 34; g5 += yuvarlak(x, 17, 13) + em(x, 17, e, 13) + yz(x, 37, t, { boy: 2.8, renk: '#475569' }); if (i < 4) g5 += yz(x + 17, 18, '›', { boy: 5, renk: '#cbd5e1' }); });
        const bec = [['📝', 'Plan yaparım'], ['🔍', 'Hatayı bulurum'], ['🔁', 'Tekrar bloğu kullanırım'], ['💬', 'Nasıl çözdüğümü anlatırım']];
        let g6 = '';
        bec.forEach(([e, t], i) => { const y = 2 + i * 10; g6 += C.kutu(3, y, 120, 9, { dolgu: i % 2 ? '#fff' : '#eff6ff', cizgi: '#bfdbfe' }) + em(9, y + 4.5, e, 6) + yz(15, y + 6, t, { boy: 2.8, hiza: 'start' }) + [0, 1, 2].map(j => yildizBos(98 + j * 8.5, y + 4.5, 7)).join(''); });
        g6 += rozet(147, 16, 10) + yz(147, 17.2, 'BEN', { boy: 2.8 }) + yz(147, 36.5, 'Robotçu:', { boy: 2.7, renk: '#475569' }) + Z.cizgiSatir(128, 42, 38);
        return [
          B(3, 'Bu senin Robotçu rozetin! Rozeti ve içindeki Robi\'yi istediğin renklere boya.', 'aidiyet · boyama', g3, 'Bütün yıl Robi ile çalıştı. Boyarken “En çok neyi sevdin?” diye sorun; cevabını rozetin yanına yazın.'),
          B(4, 'Bildiğin her komutun altındaki yıldızı boya: İLERİ (yukarı), GERİ (aşağı), SAĞ, SOL.', 'öz değerlendirme · komut', g4, 'Her kartı gösterip “Bu ne yaptırır?” diye sorun. Bildiklerini boyasın; zorlandığını evde birlikte oynayın.'),
          B(5, 'Bu yıl neler öğrendik? Sevdiklerinin yuvarlağının üzerinden geç, en sevdiğine yıldız çiz.', 'yıl değerlendirmesi', g5, 'Yön → Tale-Bot → çizgi ve kare → bloklar → robot matı. Sevdiği bölümü anlatsın, siz dinleyin.'),
          B(6, 'Kendini değerlendir: her cümle için 1, 2 ya da 3 yıldız boya; rozetine adını yaz.', 'öz değerlendirme · yıldız', g6, '1 yıldız: “biraz”, 3 yıldız: “çok iyi”. Kendi değerlendirmesine saygı gösterin; eksik gördüğünü yazın birlikte oynayın.')
        ];
      } },
    /* 5 · Yaz Oyunları */
    { baslik: 'Yaz Oyunları', emoji: '☀️', kisa: 'yazın aileyle oyna', alt: 'Yaz tatilinde 5 dakikalık robot oyunlarıyla öğrendiklerimizi taze tutalım.',
      olustur() {
        let g3 = '';
        for (let i = 0; i < 3; i++) g3 += `<rect x="70" y="${2 + i * 13.3}" width="30" height="12.3" fill="#fff" stroke="#0f172a" stroke-width=".7"/>`;
        g3 += em(52, 33, '🧒', 14) + C.okKart('I', 112, 10, 17) + em(30, 15, '🖍️', 10) + em(140, 22, '☀️', 12);
        const oyun = [['🏖️', 'kumda ok'], ['🧺', 'piknik yolu'], ['🛒', 'market sırası'], ['🎈', 'balon dansı'], ['🧸', 'oyuncak robot']];
        let g4 = '';
        oyun.forEach(([e, t], i) => { const x = 18 + i * 34; g4 += C.kutu(x - 15, 2, 30, 40, { dolgu: '#fff', cizgi: '#fde68a' }) + em(x, 12, e, 11) + yz(x, 24, t, { boy: 2.6, renk: '#475569' }) + C.ikon('gunes', x, 34, 11, { boya: true }); });
        let g5 = C.izgara({ x: 4, y: 2.8, sut: 5, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } }) + yz(58, 8, 'Hazinemi nereye sakladım?', { boy: 2.8, hiza: 'start', renk: '#475569' }) + em(58, 15, '💎', 6) + yz(64, 16.2, '= hazine (sen çiz)', { boy: 2.6, hiza: 'start', renk: '#94a3b8' });
        g5 += [0, 1, 2, 3, 4].map(i => C.okKart('I', 58 + i * 15, 21, 12, { bos: true })).join('') + yz(150, 31, 'ailem bulsun', { boy: 2.6, renk: '#94a3b8' });
        const kab = [[2, 3], [2, 1], [5, 1]], yen = [[3, 2], [4, 3]], sem = [5, 0];
        const k6 = ['S', 'S', 'I', 'I', 'S', 'S', 'S', 'I'], y6 = C.calistir([0, 3], k6);
        dogrula(ayni(y6[y6.length - 1], sem) && kab.every(k => y6.some(p => ayni(p, k))) && !y6.some(p => yen.some(t => ayni(t, p))), 's5-6');
        const X = 3, Y = 2.8, hu = 9.6;
        let g6 = C.izgara({ x: X, y: Y, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 } }) + `<rect x="${X}" y="${Y}" width="${6 * hu}" height="${4 * hu}" fill="#fef3c7" opacity=".35"/>`;
        kab.forEach(p => { g6 += em(X + p[0] * hu + hu / 2, Y + p[1] * hu + hu / 2, '🐚', 6.4); });
        yen.forEach(p => { g6 += em(X + p[0] * hu + hu / 2, Y + p[1] * hu + hu / 2, '🦀', 6.4); });
        g6 += em(X + sem[0] * hu + hu / 2, Y + sem[1] * hu + hu / 2, '⛱️', 6.4);
        g6 += yz(66, 6, 'Üç deniz kabuğunu topla, şemsiyeye git. Yengeçlere basma!', { boy: 2.6, hiza: 'start', renk: '#475569' });
        [0, 1, 2, 3].forEach(i => { const x = 66 + (i % 2) * 52, y = 11 + Math.floor(i / 2) * 15; g6 += yz(x, y + 6.5, (i + 1) + '.', { boy: 2.8, hiza: 'start', renk: '#475569' }) + `<rect x="${x + 4}" y="${y}" width="40" height="10" rx="1.8" fill="#fff7ed" stroke="#ea580c" stroke-width=".6"/><rect x="${x + 4}" y="${y}" width="12" height="10" rx="1.8" fill="#ea580c"/><rect x="${x + 5.4}" y="${y + 2.4}" width="5" height="5" rx=".8" fill="#fff"/>` + yz(x + 13.2, y + 6.4, 'kez', { boy: 2.4, renk: '#fff' }) + C.okKart('I', x + 21, y + .8, 8.4, { bos: true, yazisiz: true }); });
        return [
          B(3, 'Yazın yere tebeşirle 3 kare çiz, Robi gibi İLERİ (yukarı) zıpla! Burada da kareleri boya.', 'beden · yön', g3, 'Balkonda, parkta ya da bahçede tebeşirle 3 kare çizin. Her zıplamada “İLERİ (yukarı)!” deyin.'),
          B(4, 'Yaz oyunlarımız: her oyunu ailenle oynadıkça altındaki güneşi boya.', 'aile oyunu · takip', g4, 'Örnek: kumda ok çizip izleyin, pikniğe giderken yolu kartlarla anlatın, market listesini sıraya koyun.'),
          B(5, 'Evde hazine sakla: haritaya hazineyi çiz, ailen bulsun diye kodunu kartlara yaz.', 'harita · aile oyunu', g5, 'Haritayı odanıza benzetebilirsiniz. Kodu siz yürüyerek deneyin; hazineyi bulamazsanız birlikte düzeltin.'),
          B(6, 'Plaj görevi: üç kabuğu toplayıp şemsiyeye git, yengeçlere basma. Kodu tekrar bloklarıyla yaz.', 'çok hedef · döngü', g6, 'Bir cevap: 2 kez SAĞ, 2 kez İLERİ (yukarı), 3 kez SAĞ, 1 kez İLERİ. Gerçek plajda kumda da oynayabilirsiniz.')
        ];
      } }
  ]
};

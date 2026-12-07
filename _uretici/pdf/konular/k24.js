/* Konu 24 · Benim robot görevim — Barış Öğretmen (Sürüm 16). Döngü yalnız 6 yaşta. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k24: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const ad = c => C.YON[c].ad;
/* Tekrar bloğu (yatay, boş sayı kutulu) */
function tekrar(x, y, w, h) {
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2" fill="#fff7ed" stroke="#ea580c" stroke-width=".7"/><rect x="${f(x)}" y="${f(y)}" width="14" height="${f(h)}" rx="2" fill="#ea580c"/><rect x="${f(x + 1.8)}" y="${f(y + h / 2 - 4)}" width="6" height="5.4" rx="1" fill="#fff"/>` + yz(x + 11, y + h / 2 + 1, 'kez', { boy: 2.5, renk: '#fff' });
}
/* Görev kartı çerçevesi (kartvizit gibi) */
const kart = (x, y, w, h, renk) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2.5" fill="#fff" stroke="${renk || '#0f172a'}" stroke-width=".7"/><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="5" rx="2.5" fill="${renk || '#0f172a'}"/><rect x="${f(x)}" y="${f(y + 2.5)}" width="${f(w)}" height="2.5" fill="${renk || '#0f172a'}"/>`;
const tik = (x, y, s) => C.kutu(x, y, s || 6, s || 6, { kesik: .8 });
const yildizBos = (x, y, s) => C.ikon('yildiz', x, y, s, { boya: true });
/* Eşleme (3 satır, yazılar taşmasın) */
function esle(sol, sag, o) {
  o = o || {}; let g = ''; const ys = [5, 19, 33], xs = o.xs || 24, xg = o.xg || 148;
  sol.forEach(([e, t], i) => { g += em(xs, ys[i], e, 8.5) + yz(xs, ys[i] + 7.3, t, { boy: 2.6, renk: '#475569' }) + nokta(xs + 10, ys[i]); });
  sag.forEach(([e, t], j) => { g += em(xg, ys[j], e, 8.5) + yz(xg, ys[j] + 7.3, t, { boy: 2.6, renk: '#475569' }) + nokta(xg - 10, ys[j]); });
  return g;
}

module.exports = {
  kopru: 'Tekrar bloğuyla kodu kısalttık → bugün kendi robot görevimizi tasarlıyoruz: nereye gidecek, ne taşıyacak → sonra görevleri deneyeceğiz.',
  sayfalar: [
    /* 1 · Görev Kartım */
    { baslik: 'Görev Kartım', emoji: '🎨', kisa: 'görevini çiz', alt: 'Her görevin bir başlangıcı ve bir hedefi var. Kendi görev kartını tasarla!',
      olustur() {
        let g3 = C.robot(18, 23, 30, { boya: true }) + yz(40, 24, '→', { boy: 7, renk: '#94a3b8' });
        ['ev', 'agac', 'sandik'].forEach((a, i) => { const x = 70 + i * 36; g3 += yuvarlak(x, 22, 15) + C.ikon(a, x, 22, 22); });
        let g4 = kart(4, 2, 164, 40, '#db2777') + yz(86, 5.9, 'GÖREV KARTIM', { boy: 3, renk: '#fff' });
        g4 += C.kutu(12, 10, 40, 29, { dolgu: '#f8fafc', cizgi: '#cbd5e1' }) + yz(32, 15, 'Başlangıç', { boy: 2.8, renk: '#475569' }) + C.robot(32, 28, 16);
        g4 += C.kesik('M56,25 L84,25', { kalin: 1.3 }) + `<path d="M84,21.5 L89,25 L84,28.5Z" fill="#94a3b8"/>`;
        g4 += C.kutu(93, 10, 44, 29, { kesik: 1.1, dolgu: '#fff' }) + yz(115, 15, 'Hedef', { boy: 2.8, renk: '#475569' }) + em(115, 28, '❓', 8);
        g4 += C.kutu(141, 10, 22, 29, { kesik: 1.1, dolgu: '#fff' }) + yz(152, 15, 'Taşıdığı', { boy: 2.6, renk: '#475569' }) + em(152, 28, '🎒', 7);
        let g5 = '';
        [['🤖', 'Kim gidiyor?'], ['📍', 'Nereye?'], ['🎒', 'Ne taşıyor?']].forEach(([e, t], i) => { const x = 3 + i * 57; g5 += C.kutu(x, 2, 53, 40, { kesik: 1.1, dolgu: '#fff' }) + em(x + 6, 8, e, 6.5) + yz(x + 12, 9.3, t, { boy: 3, hiza: 'start', renk: '#475569' }); });
        let g6 = kart(3, 2, 108, 40, '#1e3a8a') + yz(57, 5.9, 'GÖREVİMİN ADI', { boy: 2.8, renk: '#fff' }) + Z.cizgiSatir(8, 12.5, 98) + C.kutu(8, 15, 98, 25, { kesik: 1, dolgu: '#fff' }) + yz(57, 37.5, 'görevimin resmi', { boy: 2.5, renk: '#cbd5e1' });
        g6 += C.kutu(116, 2, 53, 18, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(130, 12.5, 'Kaç adım?', { boy: 3, renk: '#475569' }) + C.kutu(149, 5.5, 14, 11, { kesik: 1 });
        g6 += C.kutu(116, 23, 53, 19, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(142.5, 28, 'Zorluk', { boy: 3, renk: '#475569' }) + [0, 1, 2].map(i => yildizBos(130 + i * 12.5, 35.5, 10)).join('');
        return [
          B(3, 'Robi nereye gitsin? Bir yer seç, yuvarlağının üzerinden geç; sonra Robi\'yi boya.', 'seçim · boyama', g3, 'Ev, ağaç ya da sandık: hepsi doğru. “Robi oraya neden gitsin?” diye sorun, cevabını dinleyin.'),
          B(4, 'Görev kartını tamamla: hedefe gideceği yeri, yan kutuya taşıdığı şeyi çiz.', 'görev tasarlama · çizim', g4, 'Doğru cevap yoktur. Çizimi bitince sorun: “Robi oraya varınca ne yapacak?” Cevabını kartın altına yazın.'),
          B(5, 'Görevinin üç parçasını çiz: kim gidiyor, nereye gidiyor, ne taşıyor?', 'problem kurma · çizim', g5, 'Bir görev üç sorunun cevabıdır. Örnek: Robi, ağaca, sepet. Siz çizimin altına kısa notlar yazın.'),
          B(6, 'Görev kartını tasarla: resmini çiz, adım sayısını yaz, zorluğu kadar yıldız boya.', 'tasarım · öz değerlendirme', g6, 'Görevin adını o söylesin, siz yazın. Kolaysa 1, zorsa 3 yıldız. “Neden bu kadar zor?” diye sorun.')
        ];
      } },
    /* 2 · Ne Taşıyacak? */
    { baslik: 'Ne Taşıyacak?', emoji: '📦', kisa: 'yükü eşle ve planla', alt: 'Robot görevlerinde çoğu zaman bir şey taşınır: kime, ne, kaç kez?',
      olustur() {
        let g3 = Z.eslestir(['🥕', '🦴'], ['🐶', '🐰'], [1, 0], true, { s: 14, xs: 30, xg: 142 });
        let g4 = esle([['💧', 'su'], ['🥛', 'süt'], ['🧦', 'çorap']], [['🧺', 'çamaşır sepeti'], ['🌱', 'fidan'], ['🐈', 'kedi']]);
        /* 5 yaş: ikişer grupla */
        let g5 = C.robot(15, 17, 22) + C.ikon('elma', 5, 37, 5.5) + C.ikon('elma', 11, 37, 5.5) + yz(15, 38.2, '= 1 sefer', { boy: 2.5, hiza: 'start', renk: '#475569' });
        g5 += C.kutu(32, 5, 100, 34, { dolgu: '#fff', cizgi: '#e2e8f0' });
        for (let i = 0; i < 6; i++) g5 += C.ikon('elma', 42 + i * 16, 22, 12);
        g5 += yz(152, 12, 'Kaç sefer?', { boy: 3, renk: '#475569' }) + C.kutu(140, 16, 24, 20, { kesik: 1 });
        dogrula(6 / 2 === 3, 's2-5');
        /* 6 yaş: teslimat */
        const evler = [[['🥛', '🥛'], 76], [['🍎'], 114], [['🍞'], 152]];
        const sepet = ['🥛', '🍎', '🍎', '🍞'];
        const iste = evler.flatMap(e => e[0]);
        const eksik = iste.filter((e, i) => iste.filter(x => x === e).length > sepet.filter(x => x === e).length && iste.indexOf(e) === i);
        const fazla = sepet.filter((e, i) => sepet.filter(x => x === e).length > iste.filter(x => x === e).length && sepet.indexOf(e) === i);
        dogrula(eksik.join() === '🥛' && fazla.join() === '🍎', 's2-6 sepet');
        let g6 = `<rect x="4" y="34" width="164" height="7" rx="3.5" fill="#e2e8f0"/><path d="M8,37.5 H164" stroke="#fff" stroke-width=".6" stroke-dasharray="3 2"/>`;
        g6 += C.kutu(3, 2, 48, 15, { dolgu: '#fff7ed', cizgi: '#fdba74' }) + yz(27, 6.2, 'Robi\'nin sepeti', { boy: 2.5, renk: '#9a3412' }) + sepet.map((e, i) => em(9 + i * 8.5, 11.5, e, 6)).join('') + C.kutu(42.5, 7.5, 7, 7, { kesik: .8 });
        g6 += C.robot(18, 27, 14) + `<path d="M28,28 h18 m-3,-2.5 l3,2.5 l-3,2.5" fill="none" stroke="#94a3b8" stroke-width=".8" stroke-linecap="round"/>`;
        evler.forEach(([es, x]) => { const w = 7 + es.length * 7; g6 += em(x, 26, '🏠', 11) + `<rect x="${x - w / 2}" y="3" width="${w}" height="10" rx="4" fill="#fff" stroke="#0f172a" stroke-width=".5"/><path d="M${x - 2},13 L${x},16 L${x + 2},13" fill="#fff" stroke="#0f172a" stroke-width=".5"/>` + es.map((e, i) => em(x - (es.length - 1) * 3.5 + i * 7, 8, e, 5.5)).join('') + Z.sayiKutu(x + 12, 26, 6.5); });
        return [
          B(3, 'Robi kime ne götürsün? Yiyecekten hayvana giden yolların üzerinden geç.', 'eşleme · ince motor', g3, 'Havuç tavşana, kemik köpeğe. “Robi havucu kime götürüyor?” diye sorup cevabı söyletin.'),
          B(4, 'Robi neyi nereye taşısın? Her eşyayı gideceği yerle çizgiyle birleştir.', 'eşleme · mantık', g4, 'Cevap: su → fidan, süt → kedi, çorap → çamaşır sepeti. Evde de “bunu nereye götürelim?” oyunu oynayın.'),
          B(5, 'Robi bir seferde 2 elma taşır. Elmaları ikişer ikişer halkaya al: Robi kaç sefer gider?', 'gruplama · sayma', g5, 'Cevap: 3 halka, 3 sefer. Kutuya 3 nokta koyabilir. Sayıyla işlem yapmadan, halkaları sayarak bulsun.'),
          B(6, 'Sepet yeterli mi? Eksiği boş kutuya çiz; evlere uğrama sırasını 1, 2, 3 diye yaz.', 'planlama · karşılaştırma', g6, 'Cevap: 1 süt eksik (kutuya süt çizilir), 1 elma fazla. Sıra: iki süt isteyen ev 1, elma 2, ekmek 3.')
        ];
      } },
    /* 3 · Görev Haritam */
    { baslik: 'Görev Haritam', emoji: '🗺️', kisa: 'haritada yol bul', alt: 'Görevini haritaya taşı: Robi nerede başlar, nereye varır, hangi kartlarla?',
      olustur() {
        const k3 = ['I', 'S']; const y3 = C.calistir([0, 2], k3); dogrula(ayni(y3[2], [1, 1]), 's3-3');
        let g3 = C.izgara({ x: 30, y: 2.5, sut: 3, sat: 3, hucre: 13, yol: y3, kalin: 1.6, robot: { x: 0, y: 2 }, hedef: { x: 1, y: 1, ikon: 'sandik' } });
        g3 += C.okKart('I', 88, 6, 20) + C.okKart('S', 116, 6, 20) + yz(98, 40.5, 'önce', { boy: 3.2, renk: '#64748b' }) + yz(126, 40.5, 'sonra', { boy: 3.2, renk: '#64748b' });
        const k4 = ['I', 'I', 'S']; const y4 = C.calistir([0, 3], k4); const s4 = y4[3]; dogrula(ayni(s4, [1, 1]), 's3-4');
        const ik4 = [{ x: 1, y: 1, ikon: 'anahtar' }, { x: 2, y: 0, ikon: 'kale' }, { x: 0, y: 0, ikon: 'sandik' }];
        dogrula(ik4.filter(i => ayni([i.x, i.y], s4)).length === 1, 's3-4 tek');
        let g4 = k4.map((c, i) => C.okKart(c, 8 + i * 20, 9, 16)).join('');
        g4 += C.izgara({ x: 92, y: 2, sut: 4, sat: 4, hucre: 10, robot: { x: 0, y: 3 }, ikonlar: ik4 });
        ik4.forEach(i => { g4 += yuvarlak(92 + i.x * 10 + 5, 2 + i.y * 10 + 5, 4.8); });
        let g5 = C.izgara({ x: 3, y: 2.8, sut: 5, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } });
        g5 += yz(56, 8, 'Haritama çizdiklerim:', { boy: 2.8, hiza: 'start', renk: '#475569' }) + C.ikon('yildiz', 60, 15, 7) + yz(66, 16.2, 'hedef', { boy: 2.6, hiza: 'start' }) + C.ikon('tas', 84, 15, 7) + yz(90, 16.2, 'taş', { boy: 2.6, hiza: 'start' });
        g5 += [0, 1, 2, 3, 4].map(i => C.okKart('I', 56 + i * 15, 23, 12, { bos: true })).join('') + yz(150, 31, 'en çok 5 kart', { boy: 2.6, renk: '#94a3b8' });
        /* 6 yaş */
        const k6 = ['S', 'S', 'S', 'I', 'I', 'I', 'S', 'S'];
        const tas6 = [[1, 2], [4, 1], [4, 3], [0, 1]];
        const iki = C.calistir([0, 3], ['I', 'I', 'I', 'S', 'S', 'S', 'S', 'S']); dogrula(iki.some(p => tas6.some(t => ayni(t, p))), 's3-6 iki bloklu yol kapalı olmalı');
        const y6 = C.calistir([0, 3], k6); const s6 = y6[y6.length - 1];
        dogrula(ayni(s6, [5, 0]), 's3-6 son');
        y6.forEach(p => dogrula(!tas6.some(t => ayni(t, p)) && p[0] >= 0 && p[0] < 6 && p[1] >= 0 && p[1] < 4, 's3-6 taş'));
        let g6 = C.izgara({ x: 3, y: 2.8, sut: 6, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 }, hedef: { x: 5, y: 0, ikon: 'kale' }, engeller: tas6.map(t => ({ x: t[0], y: t[1], ikon: 'tas' })) });
        [0, 1, 2].forEach(i => { g6 += yz(66, 9.5 + i * 13.5, (i + 1) + '.', { boy: 3, renk: '#475569' }) + tekrar(70, 3 + i * 13.5, 40, 11) + C.okKart('I', 90, 3.8 + i * 13.5, 9.4, { bos: true, yazisiz: true }); });
        g6 += C.kutu(116, 3, 53, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(142.5, 10, 'Taşlara basmak yok!', { boy: 2.8, renk: '#475569' }) + C.ikon('tas', 130, 22, 10) + em(144, 22, '🚫', 7) + C.ikon('kale', 157, 22, 10) + yz(142.5, 36, '3 parça, 3 blok', { boy: 2.8, renk: '#ea580c' });
        return [
          B(3, 'Robi sandığa gidiyor: kesik yolun üzerinden geç, “İLERİ (yukarı), SAĞ” diye söyle.', 'yol izleme · komut', g3, 'Robi önce 1 kare yukarı, sonra 1 kare sağa gider ve sandığa varır. Kartlara parmakla dokunarak söylesin.'),
          B(4, 'Kodu oku: Robi hangi eşyaya varır? Onun yuvarlağının üzerinden geç.', 'kod okuma · harita', g4, 'Kod: İLERİ (yukarı), İLERİ, SAĞ. Robi anahtara varır. Parmağıyla kare kare yürüterek kontrol etsin.'),
          B(5, 'Haritana bir hedef ve bir taş çiz. Robi\'nin yolunu çiz, kartları kutulara yaz.', 'harita tasarlama · kod', g5, 'Kendi görevi olduğu için cevabı odur. Kartları siz okuyun, o parmakla yürütsün: taşa çarpmadan hedefe varıyor mu?'),
          B(6, 'Kaleye giden yolu üç parçaya böl; her parçayı tekrar bloğuyla yaz.', 'döngü · planlama', g6, 'Bir cevap: 3 kez SAĞ, 3 kez İLERİ (yukarı), 2 kez SAĞ. Taşlara basmayan başka yollar da doğrudur.')
        ];
      } },
    /* 4 · Robotuma İsim */
    { baslik: 'Robotuma İsim', emoji: '🏷️', kisa: 'robotunu tanıt', alt: 'Görevini yapacak robotun adı, özellikleri ve parçaları senin seçimin.',
      olustur() {
        let g3 = C.robot(86, 19, 34, { boya: true }) + `<rect x="60" y="36" width="52" height="7.5" rx="3" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + yz(86, 41.4, 'adı: ............', { boy: 2.8, renk: '#94a3b8' });
        g3 += em(30, 20, '🖍️', 12) + em(142, 20, '🎨', 12);
        let g4 = `<circle cx="28" cy="22" r="18" fill="#fff" stroke="#0f172a" stroke-width=".7" stroke-dasharray="1.5 1"/>` + yz(28, 23, 'robotumun yüzü', { boy: 2.5, renk: '#cbd5e1' });
        [['🐇', 'hızlı'], ['💪', 'güçlü'], ['💗', 'nazik'], ['🤫', 'sessiz']].forEach(([e, t], i) => { const x = 68 + i * 27; g4 += yuvarlak(x, 18, 10) + em(x, 17, e, 9) + yz(x, 35, t, { boy: 3, renk: '#475569' }); });
        const is5 = [['💧', 'su taşıyacak'], ['🌙', 'karanlıkta gezecek'], ['🏖️', 'kum kazacak']];
        const par5 = [['🔦', 'fener'], ['⛏️', 'kazma'], ['🪣', 'kova']];
        const per5 = [2, 0, 1];
        dogrula(per5.map(j => par5[j][1]).join() === 'kova,fener,kazma', 's4-5');
        let g5 = Z.eslestir(is5.map(i => i[0]), par5.map(p => p[0]), per5, false, { s: 9, xs: 18, xg: 104, solYazi: is5.map(i => i[1]), sagYazi: par5.map(p => p[1]) });
        g5 += C.robot(140, 20, 22, { boya: true }) + yz(140, 41, 'parçayı robota çiz', { boy: 2.5, renk: '#94a3b8' });
        let g6 = kart(3, 2, 166, 40, '#1e3a8a') + yz(86, 5.9, 'ROBOT EHLİYETİ', { boy: 2.8, renk: '#fff' });
        g6 += C.kutu(8, 9, 30, 30, { kesik: 1, dolgu: '#fff' }) + yz(23, 36, 'resmi', { boy: 2.5, renk: '#cbd5e1' });
        g6 += yz(43, 14, 'Adı:', { boy: 3, hiza: 'start', renk: '#475569' }) + Z.cizgiSatir(55, 14.5, 46);
        g6 += yz(43, 24, 'Bildiği komutlar:', { boy: 3, hiza: 'start', renk: '#475569' });
        ['I', 'G', 'S', 'L', 'B'].forEach((c, i) => { const x = 43 + i * 17; g6 += C.okKart(c, x, 27, 8, { yazisiz: true }) + tik(x + 9.2, 29, 5.4); });
        g6 += `<rect x="128" y="27" width="14" height="8" rx="1.6" fill="#ea580c"/>` + yz(135, 32.4, 'kez', { boy: 3, renk: '#fff' }) + tik(143.2, 28.3, 5.4);
        g6 += yz(112, 14, 'Ne taşır?', { boy: 2.8, hiza: 'start', renk: '#475569' }) + C.kutu(128, 8, 36, 12, { kesik: 1 });
        return [
          B(3, 'Bu senin robotun! Onu istediğin renklere boya; adını söyle, büyüğün yazsın.', 'kimlik · boyama', g3, 'Adı çocuk koysun, siz etikete yazın. Boyarken “Robotun ne iş yapacak?” diye sohbet edin.'),
          B(4, 'Robotun nasıl olsun? İki özelliği seç, yuvarlak içine al; robotunun yüzünü çiz.', 'seçim · tasarım', g4, 'Doğru cevap yoktur. Seçtiği özelliği sorun: “Nazik robot nasıl davranır?” Kendi özellikleriyle karşılaştırın.'),
          B(5, 'Her iş için hangi parça gerekir? İşi parçayla birleştir, sonra parçayı robotuna çiz.', 'işe uygun parça · eşleme', g5, 'Cevap: su taşıyacak → kova, karanlıkta gezecek → fener, kum kazacak → kazma. Mühendisler de işe göre parça seçer.'),
          B(6, 'Robot ehliyetini doldur: resmini çiz, adını yaz, bildiği komutlara ✓ koy.', 'öz değerlendirme · tasarım', g6, 'Bu yıl öğrendiği komutları birlikte hatırlayın: İLERİ (yukarı), GERİ (aşağı), SAĞ, SOL, BAŞLAT ve tekrar bloğu.')
        ];
      } },
    /* 5 · Görev Planım */
    { baslik: 'Görev Planım', emoji: '📋', kisa: 'planla, ailenle dene', alt: 'Planı önce kâğıda yaz, sonra evde ailenle dene.',
      olustur() {
        let g3 = C.kutu(6, 4, 40, 36, { dolgu: '#ecfdf5', cizgi: '#6ee7b7' }) + yz(26, 12, 'ÖNCE', { boy: 4, renk: '#047857' }) + C.kutu(52, 4, 40, 36, { dolgu: '#eff6ff', cizgi: '#93c5fd' }) + yz(72, 12, 'SONRA', { boy: 4, renk: '#1d4ed8' });
        g3 += nokta(26, 30) + nokta(72, 30);
        g3 += C.kutu(110, 3, 56, 18, { dolgu: '#fff', cizgi: '#e2e8f0' }) + C.robot(124, 12.5, 13) + C.ikon('elma', 140, 12, 9) + em(154, 12, '🤲', 7) + nokta(113, 12);
        g3 += C.kutu(110, 24, 56, 18, { dolgu: '#fff', cizgi: '#e2e8f0' }) + C.robot(124, 33.5, 13) + `<path d="M132,33 h14 m-3,-2.5 l3,2.5 l-3,2.5" fill="none" stroke="#16a34a" stroke-width="1" stroke-linecap="round"/>` + C.ikon('elma', 155, 33, 9) + nokta(113, 33);
        let g4 = '';
        [['Nereye?', ['ev', 'agac', 'kale']], ['Ne taşıyacak?', ['elma', 'anahtar', 'top']], ['Kaç adım?', [1, 2, 3]]].forEach(([t, ops], i) => {
          const y = 2 + i * 14.2; g4 += C.kutu(3, y, 166, 12.6, { dolgu: i % 2 ? '#fff' : '#fdf2f8', cizgi: '#fbcfe8' }) + yz(8, y + 7.6, t, { boy: 3.2, hiza: 'start', renk: '#9d174d' });
          ops.forEach((o, j) => { const x = 74 + j * 34; g4 += yuvarlak(x, y + 6.3, 5.6) + (typeof o === 'number' ? Array.from({ length: o }, (_, k) => `<circle cx="${f(x - (o - 1) * 1.7 + k * 3.4)}" cy="${f(y + 6.3)}" r="1.3" fill="#0f172a"/>`).join('') : C.ikon(o, x, y + 6.3, 8)); });
        });
        let g5 = '';
        [['Gideceği yer', 40], ['Taşıyacağı şey', 40]].forEach(([t, w], i) => { const x = 3 + i * 44; g5 += C.kutu(x, 2, w, 40, { kesik: 1.1, dolgu: '#fff' }) + yz(x + w / 2, 8, t, { boy: 2.8, renk: '#475569' }); });
        g5 += C.kutu(91, 2, 78, 40, { dolgu: '#f5f3ff', cizgi: '#c4b5fd' }) + yz(130, 8, 'Kodum', { boy: 3, renk: '#6d28d9' }) + [0, 1, 2, 3].map(i => C.okKart('I', 96 + i * 18, 14, 14, { bos: true })).join('') + yz(130, 38.5, 'en çok 4 kart', { boy: 2.6, renk: '#94a3b8' });
        let g6 = '';
        [['Başlangıç', 30], ['Hedef', 30]].forEach(([t, w], i) => { const x = 3 + i * 33; g6 += C.kutu(x, 2, w, 40, { kesik: 1.1, dolgu: '#fff' }) + yz(x + w / 2, 8, t, { boy: 2.8, renk: '#475569' }); });
        g6 += em(18, 28, '🧍', 10) + C.kutu(69, 2, 72, 40, { dolgu: '#eff6ff', cizgi: '#93c5fd' }) + yz(105, 8, 'Kod (tekrar bloğuyla)', { boy: 2.8, renk: '#1e3a8a' });
        g6 += [0, 1].map(i => yz(77, 19.5 + i * 14.5, (i + 1) + '.', { boy: 3, renk: '#475569' }) + tekrar(82, 12 + i * 14.5, 52, 12) + C.okKart('I', 106, 13 + i * 14.5, 10, { bos: true, yazisiz: true })).join('');
        g6 += C.kutu(144, 2, 25, 40, { dolgu: '#f0fdf4', cizgi: '#86efac' }) + yz(156.5, 8, 'Denedik', { boy: 2.8, renk: '#15803d' }) + tik(151, 15, 11) + [0, 1, 2].map(i => yildizBos(149 + i * 7.6, 36, 6.4)).join('');
        return [
          B(3, 'Robi önce elmaya gider, sonra elmayı alır. Resimleri ÖNCE ve SONRA kutularına bağla.', 'önce–sonra · plan', g3, 'Cevap: yürüyen Robi (alt resim) ÖNCE, elmayı alan Robi (üst resim) SONRA. Siz söyleyin, o bağlasın.'),
          B(4, 'Görev planını seç: her satırda bir resmi yuvarlak içine al.', 'plan · seçim', g4, 'Her satırdan bir seçim. Sonra evde bir oyuncakla deneyin: o yere, o kadar adımda taşıyın.'),
          B(5, 'Planını yaz: gideceği yeri ve taşıyacağı şeyi çiz, kodunu kartlara yaz.', 'plan · kod', g5, 'Kodu siz yüksek sesle okuyun, o bir oyuncağı halıda kare kare yürütsün. Plan tutmazsa birlikte düzeltin.'),
          B(6, 'Ailen robot olsun! Evde bir görev planla, kodu tekrar bloğuyla yaz, birlikte deneyin.', 'döngü · aile görevi', g6, 'Örnek: 3 kez İLERİ (yukarı) + 2 kez SAĞ → mutfak kapısı. Siz robot olun; o komut versin, sonra yıldız versin.')
        ];
      } }
  ]
};

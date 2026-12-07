/* Konu 11 · Engelden kaçış — Sürüm 16 konuya özel kitapçık */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;

/* ---- yerel yardımcılar ---- */
const ADI = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kodMetin = ks => ks.map(k => ADI[k]).join(', ');
const kartlar = (ks, x, y, boy, o) => { o = o || {}; const ara = o.ara == null ? boy * .2 : o.ara; return ks.map((k, i) => C.okKart(k, x + i * (boy + ara), y, boy, o)).join(''); };
const bosKart = (n, x, y, boy, ara) => { let g = ''; for (let i = 0; i < n; i++) g += C.okKart('I', x + i * (boy + (ara == null ? boy * .2 : ara)), y, boy, { bos: true, yazisiz: true }); return g; };
const anah = p => p[0] + ',' + p[1];
function dogrula(bas, kom, o) {
  const y = C.calistir(bas, kom), E = new Set((o.engel || []).map(anah));
  y.forEach(p => { if (p[0] < 0 || p[1] < 0 || p[0] >= o.sut || p[1] >= o.sat) throw new Error('k11 ızgara dışı: ' + kom.join('')); if (E.has(anah(p))) throw new Error('k11 engele çarpıyor: ' + kom.join('')); });
  const s = y[y.length - 1]; if (o.hedef && anah(s) !== anah(o.hedef)) throw new Error('k11 hedefe varmıyor: ' + kom.join(''));
  return y;
}
/* bütün en kısa yollar (BFS + geri izleme) */
function enKisalar(bas, hedef, o) {
  const E = new Set((o.engel || []).map(anah)); const ust = { [anah(bas)]: 0 }; let kat = [bas];
  while (kat.length && ust[anah(hedef)] == null) {
    const yeni = [];
    kat.forEach(p => ['I', 'G', 'L', 'S'].forEach(k => { const n = [p[0] + C.YON[k].dx, p[1] + C.YON[k].dy]; if (n[0] < 0 || n[1] < 0 || n[0] >= o.sut || n[1] >= o.sat || E.has(anah(n)) || ust[anah(n)] != null) return; ust[anah(n)] = ust[anah(p)] + 1; yeni.push(n); }));
    kat = yeni;
  }
  const L = ust[anah(hedef)]; if (L == null) throw new Error('k11 yol yok');
  const sonuc = [];
  (function git(p, kom) {
    if (kom.length === L) { if (anah(p) === anah(hedef)) sonuc.push(kom.slice()); return; }
    ['I', 'G', 'L', 'S'].forEach(k => { const n = [p[0] + C.YON[k].dx, p[1] + C.YON[k].dy]; if (ust[anah(n)] === kom.length + 1) { kom.push(k); git(n, kom); kom.pop(); } });
  })(bas, []);
  return { L, yollar: sonuc };
}
const mx = (X, hu, c) => X + c * hu + hu / 2;
/* su hücresi ve köprü hücresi */
const suHucre = (x, y, s) => `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(s)}" height="${C.f(s)}" fill="#bfdbfe"/>` + [0.3, 0.62].map(t => `<path d="M${C.f(x + s * .12)},${C.f(y + s * t)} q${C.f(s * .13)},${C.f(-s * .12)} ${C.f(s * .26)},0 t${C.f(s * .26)},0 t${C.f(s * .26)},0" fill="none" stroke="#3b82f6" stroke-width="${C.f(s * .04)}" stroke-linecap="round"/>`).join('');
const kopruHucre = (x, y, s, yatay) => {
  let g = `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(s)}" height="${C.f(s)}" fill="#bfdbfe"/>`;
  for (let i = 0; i < 4; i++) g += yatay
    ? `<rect x="${C.f(x + s * .04 + i * s * .24)}" y="${C.f(y + s * .14)}" width="${C.f(s * .2)}" height="${C.f(s * .72)}" rx=".4" fill="#d6a46b" stroke="#78350f" stroke-width="${C.f(s * .03)}"/>`
    : `<rect x="${C.f(x + s * .14)}" y="${C.f(y + s * .04 + i * s * .24)}" width="${C.f(s * .72)}" height="${C.f(s * .2)}" rx=".4" fill="#d6a46b" stroke="#78350f" stroke-width="${C.f(s * .03)}"/>`;
  return g;
};
const yastik = (x, y, w, h, renk) => `<rect x="${C.f(x - w / 2)}" y="${C.f(y - h / 2)}" width="${C.f(w)}" height="${C.f(h)}" rx="${C.f(h * .38)}" fill="${renk || '#fff'}" stroke="#0f172a" stroke-width=".6"/><path d="M${C.f(x - w / 2 + 2)},${C.f(y - h / 2 + 1.6)} Q${C.f(x)},${C.f(y - h / 2 + 3.2)} ${C.f(x + w / 2 - 2)},${C.f(y - h / 2 + 1.6)}" fill="none" stroke="#94a3b8" stroke-width=".4"/>`;
const etiket = (x, y, t, renk) => yz(x, y, t, { boy: 2.7, renk: renk || '#475569' });

module.exports = {
  kopru: 'Hedefe giden yolu kodladık → şimdi engelin etrafından dolaşıyoruz → sırada hatalı kodu düzeltmek var.',
  sayfalar: [
    /* ---------------- 1 · Taşın Etrafından ---------------- */
    {
      baslik: 'Taşın Etrafından', emoji: '🪨', kisa: 'dolaş, seç, kodla', alt: 'Robi engelin içinden geçemez; etrafından dolaşan yolu buluruz.',
      olustur() {
        /* 3 yaş: iki engelli büyük sahne */
        let g3 = C.robot(16, 25, 22, {}) + C.kesik('M30,31 C42,31 46,12 62,12 C78,12 80,39 96,39 L118,39 C132,39 136,26 146,26', { kalin: 1.6 }) + C.basla(30, 31, 1.8)
          + C.ikon('tas', 62, 31, 17) + C.ikon('agac', 108, 16, 19)
          + `<circle cx="156" cy="26" r="9.5" fill="#fef3c7" stroke="#f59e0b" stroke-width=".5" stroke-dasharray="1 .7"/>` + C.ikon('elma', 156, 26, 14);
        /* 4 yaş: iki kod, biri taşa çarpar */
        const b4 = [0, 2], e4 = [[0, 1]], h4 = [1, 0];
        const A = ['I', 'I', 'S'], Bk = ['S', 'I', 'I'];
        if (C.calistir(b4, A).some(p => anah(p) === anah(e4[0])) === false) throw new Error('k11 s2/4: A kodu taşa çarpmalı');
        dogrula(b4, Bk, { sut: 3, sat: 3, engel: e4, hedef: h4 });
        const hu4 = 13, X4 = 6, Y4 = 2.5;
        let g4 = C.izgara({ x: X4, y: Y4, sut: 3, sat: 3, hucre: hu4, robot: { x: 0, y: 2 }, engeller: [{ x: 0, y: 1 }], hedef: { x: 1, y: 0, ikon: 'elma' } });
        [['A', A, 3], ['B', Bk, 23]].forEach(([h, k, y]) => { g4 += `<ellipse cx="${62}" cy="${y + 8.5}" rx="5" ry="5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .8"/>` + yz(62, y + 10, h, { boy: 4.6 }) + kartlar(k, 72, y, 14, { ara: 3 }); });
        g4 += C.robot(140, 25, 18, { ifade: 'sas' }) + `<rect x="122" y="2" width="44" height="9" rx="3" fill="#fff7ed" stroke="#fdba74" stroke-width=".5"/>` + yz(144, 7.8, 'Taşa çarpmak istemem!', { boy: 2.7, renk: '#9a3412' });
        /* 5 yaş: iki taş + bir ağaç, 5 adımlık tek kısa yol */
        const b5 = [0, 3], h5 = [3, 1], e5 = [[1, 3], [0, 1], [2, 2]];
        const r5 = enKisalar(b5, h5, { sut: 6, sat: 4, engel: e5 });
        if (r5.L !== 5 || r5.yollar.length !== 1) throw new Error('k11 s2/5 tek 5 adımlık yol olmalı');
        const k5 = r5.yollar[0]; dogrula(b5, k5, { sut: 6, sat: 4, engel: e5, hedef: h5 });
        const hu = 9.6;
        let g5 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, engeller: e5.map((p, i) => ({ x: p[0], y: p[1], ikon: i === 1 ? 'agac' : 'tas' })), hedef: { x: 3, y: 1, ikon: 'elma' } });
        g5 += yz(72, 8, 'Kodu yaz:', { boy: 3, hiza: 'start' }) + bosKart(5, 72, 12, 13, 2.2) + C.okKart('B', 148, 12, 13, { yazisiz: true }) + etiket(154.5, 30, 'BAŞLAT') + yz(72, 38, 'Her kutuya bir ok çiz.', { boy: 2.6, renk: '#64748b', hiza: 'start' });
        /* 6 yaş: duvarın arkasındaki yıldız, GERİ gerekir */
        const b6 = [0, 0], h6 = [4, 0], e6 = [[2, 0], [2, 1], [4, 1], [3, 3]];
        const r6 = enKisalar(b6, h6, { sut: 6, sat: 4, engel: e6 });
        if (r6.L !== 8) throw new Error('k11 s2/6 en kısa 8 olmalı: ' + r6.L);
        const k6 = r6.yollar[0]; dogrula(b6, k6, { sut: 6, sat: 4, engel: e6, hedef: h6 });
        let g6 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 0 }, engeller: e6.map((p, i) => ({ x: p[0], y: p[1], ikon: i === 3 ? 'agac' : 'tas' })), hedef: { x: 4, y: 0, ikon: 'yildiz' } });
        g6 += yz(70, 7, 'En kısa kod (8 kart):', { boy: 3, hiza: 'start' }) + bosKart(4, 70, 10, 12, 2) + bosKart(4, 70, 25, 12, 2) + C.okKart('B', 128, 17, 13, { yazisiz: true }) + etiket(134.5, 35, 'BAŞLAT') + C.robot(158, 24, 16, {});
        return [
          B(3, 'Robi taşa ve ağaca çarpmasın! Etraflarından dolaşan kesik çizginin üzerinden geç.', 'engel · ince motor', g3, 'Parmağıyla önce yolu izlesin, sonra kalemle geçsin. "Taşın üstünden mi geçtik, yanından mı?" diye sorun.'),
          B(4, 'Bir kod taşa çarpıyor! Taşa çarpmadan elmaya giden kodun harfini yuvarlak içine al.', 'kod seçme · engel', g4, 'Cevap: B (SAĞ, İLERİ, İLERİ). A kodu ilk İLERİ (yukarı) adımda taşa çarpar. Parmakla iki kodu da yürütün.'),
          B(5, 'Taşlara ve ağaca basmadan Robi\'yi elmaya götür. Kodu kutulara ok olarak çiz.', 'engelden kaçış · kodlama', g5, 'Cevap: ' + kodMetin(k5) + ', sonra BAŞLAT (İLERİ = yukarı). Bu ızgarada 5 adımlık tek yol budur.'),
          B(6, 'Yıldız duvarın arkasında! En kısa yolu bul, 8 kartlık kodu yaz ve BAŞLAT\'ı unutma.', 'planlama · engel', g6, 'Bir cevap: ' + kodMetin(k6) + ' (GERİ = aşağı, İLERİ = yukarı). Başka 8 adımlık yollar da doğrudur.')
        ];
      }
    },
    /* ---------------- 2 · Kaç Farklı Yol Var? ---------------- */
    {
      baslik: 'Kaç Farklı Yol Var?', emoji: '🔀', kisa: 'farklı yolları bul ve say', alt: 'Bir yere giden tek yol yoktur; engelin iki yanından da dolaşabiliriz.',
      olustur() {
        /* 3 yaş */
        let g3 = C.robot(16, 24, 22, {}) + C.ikon('tas', 86, 23, 20)
          + C.kesik('M30,22 C50,22 58,5 86,5 C114,5 122,22 142,22', { kalin: 1.5 }) + C.kesik('M30,26 C50,26 58,41 86,41 C114,41 122,26 142,26', { kalin: 1.5 }) + C.basla(30, 22, 1.6) + C.basla(30, 26, 1.6)
          + `<circle cx="156" cy="24" r="10" fill="#fef3c7" stroke="#f59e0b" stroke-width=".5" stroke-dasharray="1 .7"/>` + C.ikon('yildiz', 156, 24, 15)
          + `<circle cx="64" cy="9.5" r="3" fill="#fff" stroke="#0f172a" stroke-width=".5"/>` + yz(64, 10.7, '1', { boy: 3.4 }) + `<circle cx="64" cy="37" r="3" fill="#fff" stroke="#0f172a" stroke-width=".5"/>` + yz(64, 38.2, '2', { boy: 3.4 });
        /* 4 yaş: iki yol iki kod */
        const b4 = [0, 1], h4 = [1, 0]; const k4 = [['I', 'S'], ['S', 'I']];
        k4.forEach(k => dogrula(b4, k, { sut: 2, sat: 2, hedef: h4 }));
        let g4 = '';
        k4.forEach((k, i) => {
          const X = 4 + i * 86;
          g4 += C.izgara({ x: X, y: 6, sut: 2, sat: 2, hucre: 15, robot: { x: 0, y: 1 }, hedef: { x: 1, y: 0, ikon: 'yildiz' } }) + kartlar(k, X + 36, 4, 14, { ara: 3 })
            + yz(X + 36, 30, 'Kaç adım?', { boy: 2.8, hiza: 'start', renk: '#475569' }) + `<rect x="${X + 36}" y="32" width="12" height="9" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>` + C.robot(X + 66, 34, 11, {});
        });
        /* 5 yaş: 3x3, ortada taş */
        const b5 = [0, 2], h5 = [2, 0], e5 = [[1, 1]];
        const r5 = enKisalar(b5, h5, { sut: 3, sat: 3, engel: e5 });
        if (r5.L !== 4 || r5.yollar.length !== 2) throw new Error('k11 s3/5: 2 kısa yol olmalı');
        let g5 = '';
        [0, 1, 2].forEach(i => { g5 += C.izgara({ x: 4 + i * 37, y: 4, sut: 3, sat: 3, hucre: 11.5, robot: { x: 0, y: 2 }, engeller: [{ x: 1, y: 1 }], hedef: { x: 2, y: 0, ikon: 'yildiz' } }); });
        g5 += C.robot(127, 22, 16, {}) + yz(154, 12, 'Kaç kısa yol', { boy: 2.9 }) + yz(154, 16.5, 'buldun?', { boy: 2.9 }) + `<rect x="145" y="20" width="18" height="12" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
        /* 6 yaş: 4x3, iki engel */
        const b6 = [0, 2], h6 = [3, 0], e6 = [[0, 1], [2, 2]];
        const r6 = enKisalar(b6, h6, { sut: 4, sat: 3, engel: e6 });
        if (r6.L !== 5 || r6.yollar.length !== 3) throw new Error('k11 s3/6: 3 kısa yol bekleniyor, ' + r6.yollar.length);
        let g6 = '';
        [0, 1, 2].forEach(i => { g6 += C.izgara({ x: 3 + i * 41, y: 6, sut: 4, sat: 3, hucre: 9.4, robot: { x: 0, y: 2 }, engeller: e6.map(p => ({ x: p[0], y: p[1] })), hedef: { x: 3, y: 0, ikon: 'kupa' } }) + yz(3 + i * 41 + 18.8, 40, (i + 1) + '. yol', { boy: 2.7, renk: '#64748b' }); });
        g6 += yz(150, 10, 'Kaç en kısa yol?', { boy: 2.8 }) + `<rect x="142" y="12" width="16" height="8" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>` + yz(150, 27, 'Her biri kaç adım?', { boy: 2.8 }) + `<rect x="142" y="29" width="16" height="8" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
        return [
          B(3, 'Robi yıldıza iki yoldan gidebilir! 1. yolu bir renkle, 2. yolu başka bir renkle çiz.', 'farklı yollar · renk', g3, 'Üstten de alttan da yıldıza varılır. "Taşın üstünden mi gidelim, altından mı?" diye seçim yaptırın.'),
          B(4, 'Kodlar farklı ama hedef aynı! Her kodun yolunu kendi ızgarasına çiz, adımları say.', 'farklı yollar · sayma', g4, 'Birinci yol önce İLERİ (yukarı) sonra SAĞ; ikinci yol önce SAĞ sonra İLERİ. İkisi de 2 adım: yollar farklı, hedef aynı.'),
          B(5, 'Taşa basmadan yıldıza git; her ızgaraya başka bir yol çiz. Kaç kısa yol var?', 'alternatif yol · karşılaştırma', g5, 'En kısa (4 adım) 2 yol var: İLERİ, İLERİ, SAĞ, SAĞ ve SAĞ, SAĞ, İLERİ, İLERİ (İLERİ = yukarı). Daha uzun yollar da olur.'),
          B(6, 'Taşlara basmadan kupaya giden bütün en kısa yolları bul. Her yolu ayrı ızgaraya çiz.', 'sistemli arama · sayma', g6, '3 yol, 5\'er adım (İLERİ = yukarı): ' + r6.yollar.map(k => k.map(c => ADI[c]).join('-')).join(' · '))
        ];
      }
    },
    /* ---------------- 3 · Göl ve Köprü ---------------- */
    {
      baslik: 'Göl ve Köprü', emoji: '🌉', kisa: 'köprüyü bul, geç', alt: 'Su da bir engeldir: Robi yüzemez, köprüyü bulup oradan geçer.',
      olustur() {
        const nehir = (x1, w) => `<path d="M${x1},0 C${x1 - 4},11 ${x1 + 4},22 ${x1},33 S${x1 - 3},42 ${x1},44 L${x1 + w},44 C${x1 + w + 3},33 ${x1 + w - 4},22 ${x1 + w},11 S${x1 + w + 2},2 ${x1 + w},0Z" fill="#bfdbfe" stroke="#60a5fa" stroke-width=".5"/>` + [8, 20, 33].map(y => `<path d="M${x1 + 3},${y} q2.5,-2 5,0 t5,0 t5,0" fill="none" stroke="#3b82f6" stroke-width=".5" stroke-linecap="round"/>`).join('');
        const kopru = (x, y, w, kirik, boya) => { let g = ''; const n = 6, pw = w / n; for (let i = 0; i < n; i++) { if (kirik && (i === 2 || i === 3)) continue; g += `<rect x="${C.f(x + i * pw + .3)}" y="${C.f(y - 3.5)}" width="${C.f(pw - .6)}" height="7" rx=".6" fill="${boya ? '#fff' : '#d6a46b'}" stroke="#78350f" stroke-width=".45"/>`; } if (kirik) g += `<path d="M${C.f(x + 2 * pw)},${y - 3.5} l1.2,2 -1,1.6 1.4,2 -1.4,1.4" fill="none" stroke="#78350f" stroke-width=".5"/><path d="M${C.f(x + 4 * pw)},${y - 3.5} l-1.2,2 1,1.6 -1.4,2 1.4,1.4" fill="none" stroke="#78350f" stroke-width=".5"/>`; return g; };
        /* 3 yaş */
        let g3 = nehir(76, 22) + kopru(70, 22, 34, false, true) + C.robot(24, 24, 22, {}) + C.ikon('ev', 148, 22, 26)
          + C.kesik('M38,24 C52,24 56,22 70,22 L104,22 C118,22 124,24 134,24', { kalin: 1.5 }) + C.basla(38, 24, 1.6);
        /* 4 yaş: üç köprü, ikisi kırık */
        let g4 = nehir(76, 22) + kopru(70, 7, 34, true) + kopru(70, 22, 34, true) + kopru(70, 37, 34, false) + C.robot(22, 24, 20, {}) + C.ikon('ev', 150, 22, 24);
        /* 5 yaş: ızgarada nehir sütunu */
        const hu = 9.6, X = 4, Y = 2.8;
        const su5 = [[2, 0], [2, 1], [2, 3]], kop5 = [2, 2], b5 = [0, 3], h5 = [3, 3];
        const r5 = enKisalar(b5, h5, { sut: 6, sat: 4, engel: su5 });
        if (r5.L !== 5) throw new Error('k11 s4/5 uzunluk');
        const k5 = ['I', 'S', 'S', 'S', 'G']; dogrula(b5, k5, { sut: 6, sat: 4, engel: su5, hedef: h5 });
        let g5 = C.izgara({ x: X, y: Y, sut: 6, sat: 4, hucre: hu });
        su5.forEach(p => { g5 += suHucre(X + p[0] * hu, Y + p[1] * hu, hu); }); g5 += kopruHucre(X + kop5[0] * hu, Y + kop5[1] * hu, hu, true);
        g5 += `<rect x="${X}" y="${Y}" width="${6 * hu}" height="${4 * hu}" fill="none" stroke="#0f172a" stroke-width=".5" rx=".8"/>`;
        g5 += C.robot(mx(X, hu, 0), mx(Y, hu, 3) + .4, hu * .82, {}) + `<circle cx="${mx(X, hu, 3)}" cy="${mx(Y, hu, 3)}" r="${hu * .45}" fill="#fef3c7" stroke="#f59e0b" stroke-width=".3" stroke-dasharray=".6 .4"/>` + C.ikon('cicek', mx(X, hu, 3), mx(Y, hu, 3), hu * .66);
        g5 += yz(72, 8, 'Köprüden geçen kod:', { boy: 3, hiza: 'start' }) + bosKart(5, 72, 12, 13, 2.2) + C.okKart('B', 148, 12, 13, { yazisiz: true }) + etiket(154.5, 30, 'BAŞLAT') + yz(72, 38, 'Mavi kareler su: oraya basılmaz.', { boy: 2.6, renk: '#64748b', hiza: 'start' });
        /* 6 yaş: iki köprü, hangisi kısa? */
        const su6 = [[2, 1], [2, 2]], b6 = [0, 1], h6 = [4, 1];
        const ust = ['I', 'S', 'S', 'S', 'S', 'G'], alt = ['G', 'G', 'S', 'S', 'S', 'S', 'I', 'I'];
        dogrula(b6, ust, { sut: 6, sat: 4, engel: su6.concat([[2, 3]].slice(1)), hedef: h6 });
        dogrula(b6, alt, { sut: 6, sat: 4, engel: su6, hedef: h6 });
        if (enKisalar(b6, h6, { sut: 6, sat: 4, engel: su6 }).L !== 6) throw new Error('k11 s4/6');
        let g6 = C.izgara({ x: X, y: Y, sut: 6, sat: 4, hucre: hu });
        su6.forEach(p => { g6 += suHucre(X + p[0] * hu, Y + p[1] * hu, hu); }); g6 += kopruHucre(X + 2 * hu, Y, hu, true) + kopruHucre(X + 2 * hu, Y + 3 * hu, hu, true);
        g6 += `<rect x="${X}" y="${Y}" width="${6 * hu}" height="${4 * hu}" fill="none" stroke="#0f172a" stroke-width=".5" rx=".8"/>`;
        g6 += C.robot(mx(X, hu, 0), mx(Y, hu, 1) + .4, hu * .82, {}) + `<circle cx="${mx(X, hu, 4)}" cy="${mx(Y, hu, 1)}" r="${hu * .45}" fill="#fef3c7" stroke="#f59e0b" stroke-width=".3" stroke-dasharray=".6 .4"/>` + C.ikon('sandik', mx(X, hu, 4), mx(Y, hu, 1), hu * .66);
        g6 += yz(68, 7, 'Üst köprü:', { boy: 2.8, hiza: 'start' }) + `<rect x="84" y="2.5" width="10" height="6.5" rx="1.5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>` + yz(96, 7, 'adım', { boy: 2.8, hiza: 'start', renk: '#64748b' })
          + yz(112, 7, 'Alt köprü:', { boy: 2.8, hiza: 'start' }) + `<rect x="128" y="2.5" width="10" height="6.5" rx="1.5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>` + yz(140, 7, 'adım', { boy: 2.8, hiza: 'start', renk: '#64748b' })
          + yz(68, 15.5, 'Kısa yolun kodu:', { boy: 2.8, hiza: 'start' }) + bosKart(6, 68, 18, 11, 2) + C.okKart('B', 148, 18, 11, { yazisiz: true }) + etiket(153.5, 33.5, 'BAŞLAT');
        return [
          B(3, 'Robi yüzemez! Köprüyü boya, sonra köprüden eve giden kesik çizginin üzerinden geç.', 'engel · ince motor', g3, 'Su da bir engeldir. Banyoda ya da parkta "Su birikintisinden nasıl geçeriz?" diye konuşun: etrafından ya da köprüden.'),
          B(4, 'Kırık köprüden geçilmez! Sağlam köprüyü bul, Robi\'yi oradan eve götüren yolu çiz.', 'dikkat · yol bulma', g4, 'Cevap: en alttaki köprü sağlam; üstteki iki köprünün ortası kırık. Önce köprüleri parmakla gezin, sonra çizsin.'),
          B(5, 'Mavi kareler su. Robi\'yi köprüden geçirip çiçeğe götüren kodu kutulara çiz.', 'engelden kaçış · kodlama', g5, 'Cevap: İLERİ (yukarı), SAĞ, SAĞ, SAĞ, GERİ (aşağı) ya da SAĞ, İLERİ, SAĞ, SAĞ, GERİ. İkisi de köprüden geçer.'),
          B(6, 'İki köprü var. Her köprüden giden yolun adımlarını say, kısa olanın kodunu yaz.', 'karşılaştırma · planlama', g6, 'Üst köprü 6, alt köprü 8 adım. Kısa kod: İLERİ (yukarı), SAĞ, SAĞ, SAĞ, SAĞ, GERİ (aşağı), sonra BAŞLAT.')
        ];
      }
    },
    /* ---------------- 4 · Engelini Kendin Koy ---------------- */
    {
      baslik: 'Engelini Kendin Koy', emoji: '🚧', kisa: 'engel çiz, yol bul', alt: 'Bu kez engeli çocuk koyuyor; sonra kendi koyduğu engelden kaçan yolu buluyor.',
      olustur() {
        /* 3 yaş */
        let g3 = `<rect x="4" y="16" width="164" height="12" rx="6" fill="#f1f5f9" stroke="#cbd5e1" stroke-width=".5"/>` + `<line x1="10" y1="22" x2="162" y2="22" stroke="#cbd5e1" stroke-width=".8" stroke-dasharray="3 2.5"/>`
          + C.robot(20, 21, 22, {}) + C.kutu(72, 8, 28, 28, { kesik: 1.2, dolgu: '#fff' }) + yz(86, 24, '?', { boy: 9, renk: '#cbd5e1' }) + yz(86, 41, 'engel buraya', { boy: 2.7, renk: '#94a3b8' })
          + `<circle cx="154" cy="22" r="10" fill="#fef3c7" stroke="#f59e0b" stroke-width=".5" stroke-dasharray="1 .7"/>` + C.ikon('yildiz', 154, 22, 15);
        /* 4 yaş */
        const hu4 = 12, X4 = 4, Y4 = 4;
        let g4 = C.izgara({ x: X4, y: Y4, sut: 5, sat: 3, hucre: hu4, robot: { x: 0, y: 1 }, hedef: { x: 4, y: 1, ikon: 'elma' } }) + C.kutu(X4 + 2 * hu4 + 1, Y4 + hu4 + 1, hu4 - 2, hu4 - 2, { kesik: .9, dolgu: '#fff7ed', cizgi: '#f97316' }) + yz(X4 + 2.5 * hu4, Y4 + 1.5 * hu4 + 1.4, '?', { boy: 5, renk: '#f97316' });
        g4 += yz(118, 8, 'Ne çizebilirsin?', { boy: 3, renk: '#475569' }) + C.ikon('tas', 92, 22, 14) + C.ikon('agac', 118, 22, 14) + C.ikon('kale', 144, 22, 13) + etiket(92, 34, 'taş') + etiket(118, 34, 'ağaç') + etiket(144, 34, 'kule');
        /* 5 yaş */
        const hu = 9.6, X = 4, Y = 2.8;
        let g5 = C.izgara({ x: X, y: Y, sut: 5, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, hedef: { x: 3, y: 0, ikon: 'kupa' } });
        g5 += yz(62, 8, '1) Yola 2 engel çiz.', { boy: 3, hiza: 'start' }) + yz(62, 15, '2) Çarpmayan kodu yaz:', { boy: 3, hiza: 'start' }) + bosKart(6, 62, 19, 12, 2) + C.okKart('B', 148, 19, 12, { yazisiz: true }) + etiket(154, 36, 'BAŞLAT');
        /* 6 yaş */
        let g6 = C.izgara({ x: X, y: Y, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 } });
        g6 += yz(70, 6.5, 'Bulmacamı arkadaşım çözsün:', { boy: 2.9, hiza: 'start' }) + bosKart(8, 70, 9, 9.6, 1.8) + C.okKart('B', 70, 21, 9.6, { yazisiz: true }) + etiket(74.8, 35, 'BAŞLAT')
          + yz(90, 27, 'Çözdü mü?', { boy: 2.9, hiza: 'start' }) + `<circle cx="120" cy="26" r="3.6" fill="#fff" stroke="#16a34a" stroke-width=".6"/>` + yz(120, 27.3, '✓', { boy: 3.6, renk: '#16a34a' }) + `<circle cx="130" cy="26" r="3.6" fill="#fff" stroke="#dc2626" stroke-width=".6"/>` + yz(130, 27.3, '✗', { boy: 3.6, renk: '#dc2626' })
          + C.robot(150, 31, 15, {});
        return [
          B(3, 'Yolun ortasına bir engel çiz, sonra Robi\'nin etrafından dolaşan yolunu çiz.', 'hayal gücü · ince motor', g3, 'Engeli o seçsin. Dolaşırken "Üstünden mi, altından mı gideceksin?" diye sorun; ikisi de doğru.'),
          B(4, 'Turuncu kareye bir engel çiz. Sonra Robi\'yi engelin etrafından elmaya götüren yolu çiz.', 'engel · yol bulma', g4, 'Engelin üstünden ya da altından dolaşan her yol doğrudur. Örnek: İLERİ (yukarı), SAĞ, SAĞ, SAĞ, SAĞ, GERİ (aşağı).'),
          B(5, 'Yola iki engel çiz, sonra engellere çarpmadan kupaya giden kodu kartlara yaz.', 'tasarım · kodlama', g5, 'Cevap engellere göre değişir. Kodu parmakla yürütüp birlikte kontrol edin; engele değiyorsa kartı düzeltsin.'),
          B(6, 'Arkadaşına bulmaca yap: hedef ve üç engel çiz; kodu o yazsın, sen kontrol et.', 'bulmaca kurma · test', g6, 'Bulmaca çözülebilir olmalı: hedefe giden en az bir yol açık kalsın. Kodu kendisi yürütüp ✓ ya da ✗ koysun.')
        ];
      }
    },
    /* ---------------- 5 · Yastık Parkuru ---------------- */
    {
      baslik: 'Yastık Parkuru', emoji: '🛋️', kisa: 'evde parkur kur, oyna', alt: 'Aileyle: yere yastıkları koyun, çocuk robot olsun ve engellere çarpmadan yürüsün.',
      olustur() {
        /* 3 yaş: yastığın etrafında tur */
        let g3 = `<ellipse cx="52" cy="22" rx="36" ry="17" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="2.4 2"/>` + yastik(52, 22, 30, 15, '#fde68a') + em(18, 14, '🧒', 11)
          + `<path d="M84,10 l3,1.2 -2.6,2" fill="none" stroke="#94a3b8" stroke-width="1"/>`
          + yz(126, 9, 'Her tur bir yıldız:', { boy: 3, renk: '#475569' }) + [0, 1, 2].map(i => C.ikon('yildiz', 108 + i * 18, 25, 15, { boya: true })).join('') + [1, 2, 3].map((n, i) => etiket(108 + i * 18, 39, n + '. tur')).join('');
        /* 4 yaş: slalom haritası */
        let g4 = `<rect x="3" y="3" width="166" height="38" rx="4" fill="#fafaf9" stroke="#e7e5e4" stroke-width=".5"/>` + C.robot(15, 24, 16, {}) + etiket(15, 39, 'BAŞLA')
          + yastik(50, 14, 18, 10, '#bfdbfe') + yastik(82, 30, 18, 10, '#fbcfe8') + yastik(114, 14, 18, 10, '#bbf7d0') + em(152, 22, '🏁', 13) + etiket(152, 37, 'BİTİŞ')
          + `<path d="M26,30 C38,32 42,28 50,28 C62,28 70,16 82,17 C96,18 102,29 114,29 C126,29 132,24 142,23" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="0.01 2.4" stroke-linecap="round"/>` + C.basla(26, 30, 1.4);
        /* 5 yaş: kesilecek kartlar */
        let g5 = ''; const k5 = ['I', 'I', 'G', 'S', 'L', 'B'];
        k5.forEach((k, i) => { const x = 5 + i * 23; g5 += C.okKart(k, x, 6, 17, {}) + C.kesik(`M${x - 2},4 h21 v26 h-21 Z`, { kalin: .5, renk: '#64748b' }); });
        g5 += C.kesik('M141,4 h28 v26 h-28 Z', { kalin: .5, renk: '#64748b' }) + yastik(155, 17, 22, 13, '#fde68a') + etiket(155, 28, 'YASTIK') + em(8, 38, '✂️', 7) + yz(15, 39, 'Kesik çizgilerden kes, yere diz, robot ol!', { boy: 2.8, hiza: 'start', renk: '#475569' });
        /* 6 yaş: plan + deneme tablosu */
        let g6 = C.kutu(4, 3, 62, 38, { kesik: 1.2 }) + yz(35, 9, 'Parkurumun planı', { boy: 2.8, renk: '#94a3b8' }) + yastik(35, 25, 20, 10, '#fde68a');
        g6 += yz(72, 8, 'Deneme', { boy: 2.8, hiza: 'start' }) + yz(102, 8, 'Kaç adım?', { boy: 2.8 }) + yz(140, 8, 'Yastığa çarptım mı?', { boy: 2.8 });
        [1, 2, 3].forEach((n, i) => { const y = 12 + i * 10; g6 += `<line x1="70" y1="${y - 1}" x2="168" y2="${y - 1}" stroke="#e2e8f0" stroke-width=".4"/>` + yz(78, y + 5.4, n + '.', { boy: 3.2 }) + C.kutu(94, y + .5, 16, 7, { kesik: 1 }) + em(132, y + 4, '😀', 6.4) + em(148, y + 4, '😬', 6.4) + `<circle cx="132" cy="${y + 4}" r="4" fill="none" stroke="#cbd5e1" stroke-width=".4"/><circle cx="148" cy="${y + 4}" r="4" fill="none" stroke="#cbd5e1" stroke-width=".4"/>`; });
        return [
          B(3, 'Yere bir yastık koyun. Yastığın etrafında dolaş; her turdan sonra bir yıldız boya.', 'beden · engel', g3, 'Önce yavaş yürüsün, sonra emekleyerek ya da zıplayarak dolaşsın. Yastığa basmamak kuraldır.'),
          B(4, 'Yastıklara çarpmadan bitişe giden kıvrımlı yolu çiz, sonra evde aynısını yürü.', 'parkur · planlama', g4, 'Üç yastığı yere sırayla koyun. Kâğıttaki yolu çizdikten sonra evde yürüsün: yastığın bir sağından, bir solundan dolaşsın.'),
          B(5, 'Kartları kes. Ailen kartları dizsin; sen robot ol, yastığa çarpmadan yürü.', 'kodlama · beden oyunu', g5, 'Makası bir büyük kullansın. Her kart bir adım; İLERİ (yukarı) = öne, GERİ (aşağı) = arkaya. Yastığa basarsa kod düzeltilir.'),
          B(6, 'Kendi yastık parkurunu planla ve çiz. Üç kez dene; adımlarını say, tabloya yaz.', 'tasarım · deneme kaydı', g6, 'Kendi kurduğu parkuru üç kez denesin. Çarptıysa kodu ya da parkuru değiştirsin: "Neyi değiştirdin?" diye sorun.')
        ];
      }
    }
  ]
};

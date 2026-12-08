/* Konu 22 · Bloklarla hikâye (Sürüm 16 · konuya özel kitapçık) */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B, cizgiSatir } = Z;
const f = C.f;
const K = '#0f172a';
const dogrula = (k, m) => { if (!k) throw new Error('Konu 22 doğrulama: ' + m); };
const AD1 = c => C.YON[c].ad;

/* Minik Blok (yapboz): s yükseklik */
const BG = s => s * 1.12;
function pblok(x, y, s, o) {
  o = o || {}; const w = BG(s), t = s * .17, ym = y + s / 2, solDuz = o.sol === 'duz' || (o.yon === 'B' && o.sol !== 'yuvarlak'), sagDuz = o.sag === 'duz';
  const d = `M${f(x)},${f(y)} H${f(x + w)} ${sagDuz ? '' : `V${f(ym - t)} A${f(t)},${f(t)} 0 0 1 ${f(x + w)},${f(ym + t)} `}V${f(y + s)} H${f(x)} ${solDuz ? '' : `V${f(ym + t)} A${f(t)},${f(t)} 0 0 0 ${f(x)},${f(ym - t)} `}Z`;
  const renk = o.bos || o.boya ? '#fff' : (o.yon ? C.YON[o.yon].renk : '#fff');
  let g = `<path d="${d}" fill="${renk}" stroke="${o.bos ? '#94a3b8' : K}" stroke-width="${f(Math.max(.45, s * .045))}" stroke-linejoin="round"${o.bos ? ` stroke-dasharray="${f(s * .1)} ${f(s * .07)}"` : ''}/>`;
  if (o.yon && !o.bos) {
    const cx = x + w / 2, cy = ym, a = s * .3, ic = o.boya ? '#fff' : (C.YON[o.yon].koyu ? '#1e293b' : '#fff');
    if (o.yon === 'B') g += `<path d="M${f(cx - a * .6)},${f(cy - a * .85)} L${f(cx + a * .85)},${f(cy)} L${f(cx - a * .6)},${f(cy + a * .85)}Z" fill="${ic}" stroke="${o.boya ? K : 'none'}" stroke-width="${f(s * .035)}" stroke-linejoin="round"/>`;
    else g += `<g transform="translate(${f(cx)},${f(cy)}) rotate(${C.YON[o.yon].aci})"><path d="M0,${f(-a)} L${f(a * .85)},${f(-a * .05)} L${f(a * .32)},${f(-a * .05)} L${f(a * .32)},${f(a * .95)} L${f(-a * .32)},${f(a * .95)} L${f(-a * .32)},${f(-a * .05)} L${f(-a * .85)},${f(-a * .05)}Z" fill="${ic}" stroke="${o.boya ? K : 'none'}" stroke-width="${f(s * .035)}" stroke-linejoin="round"/></g>`;
  }
  return g;
}
/* Program şeridi: komut dizisi (B ile başlayabilir), bos: boş blok indeksleri */
function program(x, y, s, komut, o) {
  o = o || {}; let g = '';
  komut.forEach((c, i) => { g += pblok(x + i * BG(s), y, s, { yon: c, bos: o.bos && (o.bos === 'hepsi' ? c !== 'B' : o.bos.includes(i)), sag: i === komut.length - 1 ? 'duz' : '' }); });
  return g;
}
function enKisa(sut, sat, bas, hedef, yasak) {
  yasak = yasak || new Set(); const ks = (x, y) => x + ',' + y; const onceki = new Map([[ks(bas[0], bas[1]), null]]); const q = [bas];
  while (q.length) { const [x, y] = q.shift(); ['I', 'S', 'G', 'L'].forEach(c => { const nx = x + C.YON[c].dx, ny = y + C.YON[c].dy, kk = ks(nx, ny); if (nx < 0 || ny < 0 || nx >= sut || ny >= sat || yasak.has(kk) || onceki.has(kk)) return; onceki.set(kk, [x, y, c]); q.push([nx, ny]); }); }
  const yol = []; let cur = ks(hedef[0], hedef[1]); if (!onceki.has(cur)) return null;
  while (onceki.get(cur)) { const [px, py, c] = onceki.get(cur); yol.unshift(c); cur = ks(px, py); }
  return yol;
}
const son = (bas, k) => { const y = C.calistir(bas, k); return y[y.length - 1]; };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
const hm = (x, y, hu, c, r) => [x + c * hu + hu / 2, y + r * hu + hu / 2];
const yer = (p, sat) => `soldan ${p[0] + 1}., alttan ${sat - p[1]}.`;
const ay = (x, y, r) => `<path d="M${f(x + r * .3)},${f(y - r)} A${f(r)},${f(r)} 0 1 0 ${f(x + r * .3)},${f(y + r)} A${f(r * 1.3)},${f(r * 1.3)} 0 0 1 ${f(x + r * .3)},${f(y - r)}Z" fill="#fff" stroke="${K}" stroke-width=".8"/>`;

module.exports = {
  kopru: 'Resimli bloklarla karakter yürüttük → bugün blokları dizerek bir hikâyeyi baştan sona anlatıyoruz → sonra başla işaretiyle çalışan, konuşan karakterler yapacağız.',
  sayfalar: [
    /* ---------- S2 · Üç Durak ---------- */
    {
      baslik: 'Üç Durak', emoji: '🚏', kisa: 'hikâyenin üç durağı', alt: 'Tavşanın hikâyesi üç durakta geçer. Her durağa giden yol, bir parça program.',
      olustur() {
        /* 3 yaş */
        const k3 = ['I', 'S', 'S']; const y3 = C.calistir([0, 1], k3);
        let g3 = C.izgara({ x: 6, y: 4, sut: 3, sat: 2, hucre: 18, yol: y3, ikonlar: [{ x: 0, y: 1, ikon: 'tavsan', boy: .8 }, { x: 0, y: 0, ikon: 'havuc', boya: true, boy: .75 }, { x: 1, y: 0, ikon: 'cicek', boya: true, boy: .75 }, { x: 2, y: 0, ikon: 'ev', boya: true, boy: .8 }] });
        ['havuç', 'çiçek', 'ev'].forEach((d, i) => { const x = 74 + i * 32; g3 += yz(x + 8, 9, (i + 1) + '. durak', { boy: 2.7, renk: '#475569' }) + pblok(x, 13, 15, { yon: k3[i], sol: 'duz', sag: 'duz' }) + yz(x + 8.4, 36, d, { boy: 2.8 }); });
        /* 4 yaş */
        const k4 = ['S', 'I', 'S']; const y4 = C.calistir([0, 2], k4); dogrula(ayni(y4[3], [2, 1]), 'k22 4');
        let g4 = C.izgara({ x: 4, y: 2.5, sut: 4, sat: 3, hucre: 13, ikonlar: [{ x: 0, y: 2, ikon: 'tavsan', boy: .78 }, { x: 1, y: 2, ikon: 'havuc' }, { x: 1, y: 1, ikon: 'cicek' }, { x: 2, y: 1, ikon: 'ev' }] });
        const sec4 = [['S', 'I'], ['L', 'I'], ['G', 'S']];
        sec4.forEach((s, i) => { const y = 2 + i * 14; g4 += yz(64, y + 7, (i + 1) + '. durağa:', { boy: 2.8, hiza: 'start' }) + C.ikon(['havuc', 'cicek', 'ev'][i], 90, y + 5.5, 7) + s.map((c, j) => pblok(102 + j * 22, y, 11, { yon: c, sol: 'duz', sag: 'duz' }) + `<circle cx="${f(102 + j * 22 + 6.2)}" cy="${f(y + 5.5)}" r="7.6" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>`).join(''); });
        dogrula(sec4.every((s, i) => s.includes(k4[i])), 'k22 4 seçenek');
        /* 5 yaş */
        const bas5 = [0, 3], d5 = [[2, 3], [2, 1], [3, 0]]; const p5 = [enKisa(6, 4, bas5, d5[0]), enKisa(6, 4, d5[0], d5[1]), enKisa(6, 4, d5[1], d5[2])];
        dogrula(p5.map(p => p.length).join() === '2,2,2', 'k22 5 uzunluk');
        let g5 = C.izgara({ x: 4, y: 3.2, sut: 6, sat: 4, hucre: 9.4, ikonlar: [{ x: 0, y: 3, ikon: 'tavsan', boy: .8 }, { x: 2, y: 3, ikon: 'havuc' }, { x: 2, y: 1, ikon: 'kopek' }, { x: 3, y: 0, ikon: 'ev' }] });
        [['havuc', 'havuca'], ['kopek', 'köpeğe'], ['ev', 'eve']].forEach((d, i) => { const y = 2.5 + i * 13.8; g5 += yz(68, y + 6.5, (i + 1) + '. durak:', { boy: 2.7, hiza: 'start' }) + C.ikon(d[0], 92, y + 5, 7) + yz(98, y + 6.5, '→', { boy: 3.6, hiza: 'start', renk: '#94a3b8' }) + [0, 1].map(j => pblok(104 + j * BG(10), y, 10, { bos: true, sag: j === 1 ? 'duz' : '' })).join(''); });
        /* 6 yaş */
        const bas6 = [0, 3], hav = [2, 3], kap = [2, 1], gol = [0, 0];
        const A = enKisa(6, 4, bas6, hav).length + enKisa(6, 4, hav, kap).length + enKisa(6, 4, kap, gol).length;
        const Bb = enKisa(6, 4, bas6, kap).length + enKisa(6, 4, kap, hav).length + enKisa(6, 4, hav, gol).length;
        dogrula(A === 7 && Bb === 11, 'k22 6 uzunluk ' + A + '/' + Bb);
        let g6 = C.izgara({ x: 4, y: 3.2, sut: 6, sat: 4, hucre: 9.4, ikonlar: [{ x: 0, y: 3, ikon: 'tavsan', boy: .8 }, { x: hav[0], y: hav[1], ikon: 'havuc' }, { x: gol[0], y: gol[1], ikon: 'balik' }] }) + em(...hm(4, 3.2, 9.4, kap[0], kap[1]), '🐢', 6.5);
        [['A', '🥕', '🐢'], ['B', '🐢', '🥕']].forEach((r, i) => { const y = 3 + i * 19; g6 += C.kutu(66, y, 103, 17, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(70, y + 7, r[0] + ')', { boy: 3.6, hiza: 'start', renk: '#1e3a8a' }) + em(84, y + 6, '🐰', 6) + yz(90, y + 7, '→', { boy: 3.4, renk: '#94a3b8' }) + em(97, y + 6, r[1], 6) + yz(103, y + 7, '→', { boy: 3.4, renk: '#94a3b8' }) + em(110, y + 6, r[2], 6) + yz(116, y + 7, '→', { boy: 3.4, renk: '#94a3b8' }) + em(123, y + 6, '🐟', 6) + yz(131, y + 7.2, 'kaç adım?', { boy: 2.5, hiza: 'start', renk: '#64748b' }) + sayiKutu(160, y + 6, 7.5) + yuvarlak(73.5, y + 6, 5) ; });
        return [
          B(3, 'Tavşan üç durağa gidiyor. Kesik yolun üzerinden geç, sonra havucu, çiçeği ve evi boya.', 'yol izleme · boyama', g3, 'Her durağa bir blok: İLERİ (yukarı) havuca, SAĞ çiçeğe, SAĞ eve. Durakları sırayla söyleyerek parmakla yürütün.'),
          B(4, 'Tavşan her durağa tek blokla gider. Her satırda doğru bloğu yuvarlak içine al.', 'blok seçme · durak', g4, 'Cevap: 1. durak SAĞ, 2. durak İLERİ (yukarı), 3. durak SAĞ. Her satırda tavşanın bir önceki duraktan başladığını hatırlatın.'),
          B(5, 'Hikâyeyi duraklara böl: her durağa giden iki bloğa ok çiz. Önce havuç, sonra köpek, en son ev.', 'parçalara bölme · kod', g5, 'Cevap: havuca SAĞ, SAĞ · köpeğe İLERİ, İLERİ (yukarı) · eve İLERİ (yukarı), SAĞ (ya da SAĞ, İLERİ). Her parça ayrı bir küçük programdır.'),
          B(6, 'Tavşan en son balığa gidecek. A ve B yolunun adımlarını say, yaz. Kısa olanın harfini yuvarlak içine al.', 'planlama · karşılaştırma', g6, 'Cevap: A 7 adım, B 11 adım; A daha kısa. Toplama yapmadan yolu çizip kare kare sayın. Sıra değişince yol uzar ya da kısalır.')
        ];
      }
    },
    /* ---------- S3 · Hikâye Bloğu Dizisi ---------- */
    {
      baslik: 'Hikâye Blokları', emoji: '🧱', kisa: 'cümle ↔ blok dizisi', alt: 'Hikâyedeki her hareket bir bloktur. Cümleyi bloğa, bloğu cümleye çeviriyoruz.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kutu(6, 3, 86, 38, { dolgu: '#f0fdf4', cizgi: '#bbf7d0' }) + C.ikon('tavsan', 24, 22, 20) + C.kesik('M38,22 L68,22', { kalin: 1.4 }) + `<path d="M68,18 L74,22 L68,26" fill="none" stroke="#94a3b8" stroke-width="1.4" stroke-linecap="round"/>` + C.ikon('ev', 82, 20, 16);
        g3 += pblok(108, 9, 20, { yon: 'I', boya: true, sol: 'duz', sag: 'duz' }) + pblok(140, 9, 20, { yon: 'S', boya: true, sol: 'duz', sag: 'duz' });
        /* 4 yaş */
        const pr4 = [['I', 'I'], ['S', 'S'], ['S', 'I']]; const sah4 = [1, 2, 0];
        let g4 = ''; pr4.forEach((p, i) => { const y = 2 + i * 14; g4 += program(8, y + 1, 10.5, p) + nokta(38, y + 6.2); });
        sah4.forEach((pi, j) => { const x = 66 + j * 35, y = 3; const yol = C.calistir([0, 2], pr4[pi]); g4 += nokta(x - 4, 22) + C.izgara({ x, y, sut: 3, sat: 3, hucre: 11.5, yol, ikonlar: [{ x: 0, y: 2, ikon: 'tavsan', boy: .78 }] }); });
        /* 5 yaş */
        const cum = [['Tavşan 2 kare', 'sağa zıpladı.', 'S', 2], ['Sonra 1 kare', 'yukarı çıktı.', 'I', 1], ['En son 1 kare', 'sağa gitti.', 'S', 1]];
        let g5 = ''; cum.forEach((c, i) => { const x = 3 + i * 32; g5 += C.kutu(x, 2, 30, 22, { dolgu: '#fff7ed', cizgi: '#fed7aa' }) + yz(x + 15, 6.5, (i + 1) + '.', { boy: 2.8, renk: '#c2410c' }) + yz(x + 15, 12, c[0], { boy: 2.5 }) + yz(x + 15, 15.5, c[1], { boy: 2.5 }) + C.ikon('tavsan', x + 8, 20, 5.5) + yz(x + 19, 21.4, c[2] === 'S' ? '→' : '↑', { boy: 4.2, renk: C.YON[c[2]].renk }); });
        const k5 = ['B', 'S', 'S', 'I', 'S'];
        g5 += yz(3, 31, 'Program:', { boy: 2.8, hiza: 'start' }) + program(27, 26.5, 12, k5, { bos: 'hepsi' });
        g5 += C.izgara({ x: 102, y: 3.2, sut: 5, sat: 3, hucre: 11, ikonlar: [{ x: 0, y: 2, ikon: 'tavsan', boy: .78 }, { x: 3, y: 1, ikon: 'havuc' }] });
        dogrula(ayni(son([0, 2], k5.slice(1)), [3, 1]), 'k22 5 hedef');
        /* 6 yaş */
        const k6 = ['B', 'I', 'I', 'S', 'S', 'G', 'S']; const y6 = C.calistir([0, 3], k6.slice(1));
        const yerler = [[0, 1, 'havuc'], [2, 1, 'kopek'], [3, 2, 'ev']]; dogrula(yerler.every(p => y6.some(q => ayni(q, p))), 'k22 6 yerler');
        const sira6 = yerler.map(p => y6.findIndex(q => ayni(q, p))); dogrula(sira6[0] < sira6[1] && sira6[1] < sira6[2], 'k22 6 sıra');
        let g6 = program(3, 4, 10.5, k6) + yz(3, 25, 'Yolu çiz; uğradığı yerlerin', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(3, 29, 'yanına 1, 2, 3 yaz. Sonra', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(3, 33, 'hikâyesini anlat!', { boy: 2.6, hiza: 'start', renk: '#475569' });
        g6 += C.izgara({ x: 100, y: 3.2, sut: 5, sat: 4, hucre: 9.4, ikonlar: [{ x: 0, y: 3, ikon: 'tavsan', boy: .8 }, { x: 4, y: 0, ikon: 'agac' }, { x: 1, y: 3, ikon: 'cicek' }].concat(yerler.map(p => ({ x: p[0], y: p[1], ikon: p[2] }))) });
        dogrula(!y6.some(q => ayni(q, [4, 0]) || ayni(q, [1, 3])), 'k22 6 çeldirici');
        return [
          B(3, 'Tavşan sağdaki evine gidiyor. Bunu anlatan bloğu bul ve boya.', 'cümle → blok · boyama', g3, 'Cevap: SAĞ bloğu (sağ ok). Mavi boyanır. "Tavşan sağa gitti" cümlesini birlikte söyleyip bloğu gösterin.'),
          B(4, 'Her blok dizisi bir hikâye anlatır. Diziyi, aynı yolu gösteren resme çizgiyle bağla.', 'blok → yol · eşleştirme', g4, 'Cevap: İLERİ, İLERİ (yukarı)–sağdaki; SAĞ, SAĞ–soldaki; SAĞ, İLERİ (yukarı)–ortadaki resim.'),
          B(5, 'Hikâyeyi bloklara çevir: BAŞLAT\'tan sonraki boş bloklara okları çiz. Tavşan havuca varsın.', 'cümle → kod · çeviri', g5, 'Cevap: BAŞLAT, SAĞ, SAĞ, İLERİ (yukarı), SAĞ. Cümleleri siz okuyun; "2 kare" iki blok demektir.'),
          B(6, 'Bu program bir hikâye anlatıyor! Tavşanın yolunu çiz, uğradığı yerleri sırayla numarala.', 'kod → hikâye · anlatma', g6, 'Cevap: 1 havuç, 2 köpek, 3 ev. Çiçek ve ağaç yolda değil. Hikâyeyi kendi cümleleriyle anlatsın: "Önce havuç topladı…"')
        ];
      }
    },
    /* ---------- S4 · Tavşanın Günü ---------- */
    {
      baslik: 'Tavşanın Günü', emoji: '🐰', kisa: 'sabah, öğle, akşam', alt: 'Tavşanın bir günü sabahtan akşama sırayla akar; her zamanın kendi yolu ve programı var.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kutu(8, 2, 74, 40, { dolgu: '#fffbeb', cizgi: '#fde68a' }) + C.ikon('gunes', 22, 13, 16, { boya: true }) + C.ikon('tavsan', 48, 26, 18) + C.ikon('havuc', 66, 28, 12) + yz(45, 40, 'gündüz: havuç topluyor', { boy: 2.5, renk: '#92400e' });
        g3 += C.kutu(90, 2, 74, 40, { dolgu: '#eef2ff', cizgi: '#c7d2fe' }) + ay(104, 13, 6.5) + C.ikon('tavsan', 130, 26, 18) + yz(146, 18, 'z z', { boy: 4, renk: '#64748b' }) + yz(127, 40, 'gece: uyuyor', { boy: 2.5, renk: '#3730a3' });
        /* 4 yaş */
        const cx = 40, cy = 22, R = 19; let g4 = '';
        const dilim = [['☀️', 'sabah', '#fef9c3'], ['🌤️', 'öğle', '#e0f2fe'], ['🌙', 'akşam', '#e0e7ff']];
        dilim.forEach((d, i) => { const a0 = -90 + i * 120, a1 = a0 + 120, r = a => a * Math.PI / 180; const p0 = [cx + R * Math.cos(r(a0)), cy + R * Math.sin(r(a0))], p1 = [cx + R * Math.cos(r(a1)), cy + R * Math.sin(r(a1))]; g4 += `<path d="M${cx},${cy} L${f(p0[0])},${f(p0[1])} A${R},${R} 0 0 1 ${f(p1[0])},${f(p1[1])}Z" fill="${d[2]}" stroke="${K}" stroke-width=".6"/>`; const am = r(a0 + 60); g4 += em(cx + 10.5 * Math.cos(am), cy + 10.5 * Math.sin(am) - 2, d[0], 6.5) + yz(cx + 10.5 * Math.cos(am), cy + 10.5 * Math.sin(am) + 4.6, d[1], { boy: 2.5 }); });
        g4 += nokta(67, 8) + nokta(67, 22) + nokta(67, 36);
        [['🛏️', 'uyur'], ['🥕', 'havuç toplar'], ['🐢', 'arkadaşıyla oynar']].forEach((a, i) => { const y = 8 + i * 14; g4 += nokta(100, y) + em(110, y, a[0], 8) + yz(118, y + 1, a[1], { boy: 2.8, hiza: 'start' }); });
        /* 5 yaş */
        const ev5 = [0, 3]; const pr5 = [['☀️', ['I', 'I', 'S']], ['🌤️', ['S', 'S', 'S', 'I']], ['🌙', ['I', 'S']]];
        const yerler5 = { havuc: [1, 1], kopek: [3, 2], cicek: [1, 2] };
        const cev5 = pr5.map(p => { const s = son(ev5, p[1]); return Object.keys(yerler5).find(k => ayni(yerler5[k], s)); });
        dogrula(cev5.join() === 'havuc,kopek,cicek', 'k22 4 5 yaş ' + cev5);
        let g5 = ''; pr5.forEach((p, i) => { const y = 2 + i * 14; g5 += em(6, y + 5, p[0], 6.5) + program(13, y, 10, ['B'].concat(p[1])) + ['havuc', 'kopek', 'cicek'].map((ik, j) => C.ikon(ik, 81 + j * 10, y + 5, 7) + yuvarlak(81 + j * 10, y + 5, 4.6)).join(''); });
        g5 += C.izgara({ x: 118, y: 3.2, sut: 5, sat: 4, hucre: 9.4, ikonlar: [{ x: 0, y: 3, ikon: 'ev' }].concat(Object.keys(yerler5).map(k => ({ x: yerler5[k][0], y: yerler5[k][1], ikon: k }))) });
        /* 6 yaş */
        const sut6 = 5, sat6 = 4, oda = [['🛏️', [0, 3]], ['🚿', [0, 0]], ['🍳', [2, 0]], ['🚪', [4, 1]]];
        const dolap = [[1, 1], [1, 2], [2, 3], [3, 2]]; const yas = new Set(dolap.map(p => p.join(',')));
        let kod6 = []; for (let i = 0; i < 3; i++) kod6 = kod6.concat(enKisa(sut6, sat6, oda[i][1], oda[i + 1][1], yas));
        dogrula(kod6.length === 8, 'k22 6 uzunluk ' + kod6.length);
        let g6 = C.izgara({ x: 3, y: 3.2, sut: sut6, sat: sat6, hucre: 9.4, satranc: false, engeller: dolap.map(p => ({ x: p[0], y: p[1], ikon: 'tas' })) });
        oda.forEach(o => { g6 += em(...hm(3, 3.2, 9.4, o[1][0], o[1][1]), o[0], 6.5); });
        g6 += yz(56, 6, 'Yatak → banyo → mutfak → kapı', { boy: 2.7, hiza: 'start' }) + program(56, 10, 10, ['B', 'I', 'I', 'I', 'I'], { bos: 'hepsi' }) + program(56, 25, 10, ['I', 'I', 'I', 'I'], { bos: 'hepsi' }).replace(/<path d="M56,/, '<path d="M56,');
        g6 += yz(110, 33, 'taş = eşya, geçilmez', { boy: 2.5, hiza: 'start', renk: '#64748b' });
        return [
          B(3, 'Tavşan gündüz havuç toplar, gece uyur. Güneşi sarıya, ayı maviye boya.', 'zaman · boyama', g3, 'Gündüz ve gece resimlerini konuşun: "Sen gündüz ne yaparsın, gece ne yaparsın?" Bu, olay sırasının ilk adımıdır.'),
          B(4, 'Tavşanın günü: her işi, yapıldığı zamanın dilimine çizgiyle bağla.', 'zaman · eşleştirme', g4, 'Cevap: sabah–havuç toplar, öğle–arkadaşıyla oynar, akşam–uyur. Kendi gününüzü de çarka yerleştirerek konuşun.'),
          B(5, 'Tavşan her zaman evinden çıkar. Her programın sonunda nereye varır? O resmi yuvarlak içine al.', 'kod okuma · zaman', g5, 'Cevap: sabah havuca, öğle köpeğe, akşam çiçeğe. Her satırda tavşan evden yeniden başlar; parmakla yürütün.'),
          B(6, 'Senin sabahın: yataktan banyoya, mutfağa, sonra kapıya giden 8 bloğu ok çizerek yaz.', 'planlama · kendi günü', g6, 'Bir cevap: ' + kod6.map(AD1).join(', ') + '. İLERİ = yukarı, GERİ = aşağı. Taşa basmayan her yol doğrudur.')
        ];
      }
    },
    /* ---------- S5 · Kim Nereye Gidiyor? ---------- */
    {
      baslik: 'Kim Nereye?', emoji: '🧭', kisa: 'her karakterin programı', alt: 'Hikâyede birden çok karakter olabilir; her birinin kendi programı vardır.',
      olustur() {
        /* 3 yaş */
        let g3 = C.izgara({ x: 52, y: 3, sut: 2, sat: 2, hucre: 19, ikonlar: [{ x: 0, y: 1, ikon: 'tavsan', boy: .78 }, { x: 0, y: 0, ikon: 'havuc', boy: .7 }, { x: 1, y: 1, ikon: 'cicek', boy: .7 }] });
        g3 += yuvarlak(52 + 9.5, 3 + 9.5, 8.5) + yuvarlak(52 + 28.5, 3 + 28.5, 8.5) + pblok(110, 12, 18, { yon: 'I', sol: 'duz', sag: 'duz' }) + yz(120, 36, 'İLERİ (yukarı)', { boy: 2.8, renk: '#16a34a' });
        /* 4 yaş */
        const t4 = ['I', 'S'], k4 = ['I', 'I']; const st = [0, 2], sk = [3, 2];
        dogrula(ayni(son(st, t4), [1, 1]) && ayni(son(sk, k4), [3, 0]), 'k22 kim 4');
        let g4 = em(8, 9, '🐰', 7) + program(15, 4, 10, t4) + nokta(42, 9) + em(8, 30, '🐢', 7) + program(15, 25, 10, k4) + nokta(42, 30);
        g4 += C.izgara({ x: 88, y: 2.5, sut: 4, sat: 3, hucre: 13 }) + em(...hm(88, 2.5, 13, st[0], st[1]), '🐰', 8) + em(...hm(88, 2.5, 13, sk[0], sk[1]), '🐢', 8) + C.ikon('havuc', ...hm(88, 2.5, 13, 1, 1), 8) + em(...hm(88, 2.5, 13, 3, 0), '🍓', 8) + C.ikon('ev', ...hm(88, 2.5, 13, 0, 0), 8);
        /* 5 yaş */
        const kar5 = [['🐰', [0, 3], ['I', 'I', 'S']], ['🐢', [5, 3], ['L', 'L', 'I']], ['🦔', [2, 0], ['S', 'G', 'G', 'S']]];
        const s5 = kar5.map(k => son(k[1], k[2])); dogrula(new Set(s5.map(p => p.join())).size === 3, 'k22 kim 5');
        let g5 = ''; kar5.forEach((k, i) => { const y = 2 + i * 14; g5 += em(7, y + 5, k[0], 7) + program(14, y, 10, k[2]); });
        g5 += C.izgara({ x: 106, y: 3.2, sut: 6, sat: 4, hucre: 9.4 }); kar5.forEach(k => { g5 += em(...hm(106, 3.2, 9.4, k[1][0], k[1][1]), k[0], 6.5); });
        g5 += yz(64, 40, 'Varacağı kareye karakterini çiz.', { boy: 2.4, hiza: 'start', renk: '#64748b' });
        /* 6 yaş */
        const kar6 = [['🐰', [0, 3], ['I', 'S', 'S', 'I']], ['🐢', [5, 3], ['I', 'L', 'L', 'L', 'I']], ['🦔', [3, 0], ['S', 'G', 'G', 'G']]];
        const s6 = kar6.map(k => son(k[1], k[2])); const carp = [];
        for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (ayni(s6[i], s6[j])) carp.push(i + '-' + j);
        dogrula(carp.join() === '0-1', 'k22 kim 6 çarpışma ' + carp + ' ' + JSON.stringify(s6));
        let g6 = ''; kar6.forEach((k, i) => { const y = 2 + i * 14; g6 += em(7, y + 5, k[0], 7) + program(14, y, 9.5, k[2]); });
        g6 += C.izgara({ x: 112, y: 3.2, sut: 6, sat: 4, hucre: 9.2 }); kar6.forEach(k => { g6 += em(...hm(112, 3.2, 9.2, k[1][0], k[1][1]), k[0], 6.3); });
        return [
          B(3, 'Tavşan İLERİ (yukarı) bloğunu yaparsa nereye gider? Gideceği yerin yuvarlağının üzerinden geç.', 'blok okuma · tahmin', g3, 'Cevap: havuç (yukarıdaki kare). Çiçek sağda; oraya SAĞ bloğu götürür. Parmakla bir kare yürütün.'),
          B(4, 'Tavşanın ve kaplumbağanın programı var. Her programı, karakterin varacağı yere çizgiyle bağla.', 'kod okuma · eşleştirme', g4, 'Cevap: tavşan (İLERİ, SAĞ) havuca; kaplumbağa (İLERİ, İLERİ) çileğe varır. Ev boşta kalır. İLERİ = yukarı.'),
          B(5, 'Üç karakter, üç program! Her karakterin varacağı kareye onun resmini çiz.', 'çoklu karakter · kod okuma', g5, 'Cevap: tavşan ' + yer(s5[0], 4) + ', kaplumbağa ' + yer(s5[1], 4) + ', kirpi ' + yer(s5[2], 4) + ' kareye varır. GERİ = aşağı, İLERİ = yukarı.'),
          B(6, 'İki karakter aynı kareye gidip çarpışıyor! Onları bul; birinin programında bir bloğu değiştir.', 'hata ayıklama · çarpışma', g6, 'Tavşan ile kaplumbağa ' + yer(s6[0], 4) + ' karede buluşur. Örnek düzeltme: kaplumbağanın son İLERİ (yukarı) bloğunu SOL yapın.')
        ];
      }
    },
    /* ---------- S6 · Kendi Blok Hikâyem ---------- */
    {
      baslik: 'Blok Hikâyem', emoji: '✨', kisa: 'kendi hikâyemi kodlarım', alt: 'Hikâyeyi çocuk kurar: kahraman, yerler, olaylar ve onları anlatan bloklar.',
      olustur() {
        let g3 = `<rect x="8" y="2" width="84" height="40" rx="5" fill="#fff" stroke="#f59e0b" stroke-width="1"/>` + yz(50, 8, 'Hikâyemin kahramanı', { boy: 2.8, renk: '#b45309' });
        g3 += pblok(108, 12, 20, { yon: 'B', boya: true }) + pblok(108 + BG(20), 12, 20, { yon: 'I', boya: true, sag: 'duz' }) + yz(132, 40, 'BAŞLAT ve İLERİ (yukarı)', { boy: 2.6, renk: '#475569' });
        let g4 = yz(6, 7, 'Kahramanım nereye gitsin?', { boy: 2.8, hiza: 'start' }) + [['🏠', 'ev'], ['🌳', 'park'], ['🏖️', 'deniz']].map((p, i) => em(18 + i * 26, 22, p[0], 12) + yuvarlak(18 + i * 26, 22, 9) + yz(18 + i * 26, 38, p[1], { boy: 2.7, renk: '#475569' })).join('');
        g4 += yz(96, 12, 'İki bloğumu çiziyorum:', { boy: 2.8, hiza: 'start' }) + program(100, 17, 14, ['B', 'I', 'I'], { bos: [1, 2] });
        let g5 = ''; [0, 1, 2].forEach(i => { const x = 3 + i * 56.3; g5 += C.kutu(x, 2, 54, 25, { kesik: 1.1 }) + yz(x + 4, 7, String(i + 1), { boy: 3, renk: '#7c3aed' }) + yz(x + 27, 7, ['başı', 'ortası', 'sonu'][i], { boy: 2.6, renk: '#94a3b8' }) + program(x + 10, 30, 10.5, ['I', 'I', 'I'], { bos: 'hepsi' }); });
        let g6 = yz(4, 6.5, 'Hikâyemin adı:', { boy: 2.8, hiza: 'start' }) + cizgiSatir(36, 7, 54);
        [0, 1, 2].forEach(i => { const x = 3 + i * 31; g6 += C.kutu(x, 10, 29, 20, { kesik: 1 }) + yz(x + 3.5, 14.5, String(i + 1), { boy: 2.8, renk: '#1e3a8a' }); });
        g6 += yz(4, 37.5, 'Programım:', { boy: 2.8, hiza: 'start' }) + program(30, 33, 8.4, ['B', 'I', 'I', 'I', 'I', 'I', 'I'], { bos: [1, 2, 3, 4, 5, 6] });
        g6 += C.kutu(98, 2, 71, 40, { dolgu: '#eff6ff', cizgi: '#bfdbfe' }) + yz(133.5, 8, 'Hikâyemi anlatıyorum', { boy: 2.7, renk: '#1e3a8a' }) + [0, 1, 2, 3].map(i => cizgiSatir(102, 16 + i * 7, 63)).join('');
        return [
          B(3, 'Hikâyenin kahramanını çerçeveye çiz. Sonra BAŞLAT bloğunu turuncuya, İLERİ (yukarı) bloğunu yeşile boya.', 'kahraman · boyama', g3, 'Kahraman bir hayvan, bir oyuncak, hatta kendisi olabilir. "Kahramanın BAŞLAT\'a basınca nereye gidiyor?" diye sorun.'),
          B(4, 'Kahramanın nereye gitsin? Bir yeri yuvarlak içine al, sonra iki boş bloğa ok çiz.', 'seçme · blok çizme', g4, 'Her seçim doğrudur. Blokları çizince kahramanı oyuncakla iki adım yürütüp hikâyeyi bir cümleyle anlattırın.'),
          B(5, 'Üç kareli hikâyeni çiz: başı, ortası, sonu. Her karenin altındaki bloklara kahramanın hareketini çiz.', 'hikâye planı · kod', g5, 'Her karede kahraman bir yere gider; altına o yolun blokları çizilir. Blokların hepsi dolmak zorunda değil.'),
          B(6, 'Kendi blok hikâyeni yaz: adını koy, 3 kareyi çiz, 6 bloğu tamamla ve hikâyeni anlat.', 'hikâye kodlama · sunum', g6, 'Çocuk anlatır, siz sağdaki satırlara yazarsınız. Programı oyuncakla deneyip hikâyeyle uyuşuyor mu birlikte kontrol edin.')
        ];
      }
    }
  ]
};

/* Konu 33 · Büyük işi küçük parçalara böl (ayrıştırma) — Sürüm 16 konu modülü */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kesEgri, nokta, yuvarlak, sayiKutu } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k33: ' + m); };
const ad = c => C.YON[c].ad;
const adlar = kom => kom.map(ad).join(', ');
const rr = (x, y, w, h, dolgu, o) => { o = o || {}; return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(o.rx == null ? 1.2 : o.rx)}" fill="${dolgu}" stroke="${o.cizgi || '#0f172a'}" stroke-width="${f(o.kalin || .6)}"${o.kesik ? ` stroke-dasharray="${o.kesik}"` : ''}/>`; };
const ucgen = (cx, yTaban, w, h, dolgu, o) => { o = o || {}; return `<path d="M${f(cx - w / 2)},${f(yTaban)} L${f(cx)},${f(yTaban - h)} L${f(cx + w / 2)},${f(yTaban)}Z" fill="${dolgu}" stroke="${o.cizgi || '#0f172a'}" stroke-width="${f(o.kalin || .6)}" stroke-linejoin="round"${o.kesik ? ` stroke-dasharray="${o.kesik}"` : ''}/>`; };
const ok = (x, y, w) => `<path d="M${f(x)},${f(y)} L${f(x + w)},${f(y)}" stroke="#94a3b8" stroke-width="1" marker-end="none"/><path d="M${f(x + w - 2.2)},${f(y - 2)} L${f(x + w + .4)},${f(y)} L${f(x + w - 2.2)},${f(y + 2)}" fill="none" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
const cerceve = (x, y, w, h) => C.kutu(x, y, w, h, { dolgu: '#fff', cizgi: '#e2e8f0', rx: 2.4 });
const onay = (x, y, s) => C.kutu(x - s / 2, y - s / 2, s, s, { kesik: .9, rx: 1 });

module.exports = {
  kopru: 'Kare çizerken aynı adımları tekrar ettik → bugün büyük bir işi küçük parçalara bölüyoruz → sırada desenlerde tekrar eden parçayı bulmak var.',
  sayfalar: [
    /* ---------------- 1 · Kule Katları ---------------- */
    {
      baslik: 'Kule Katları', emoji: '🏰', kisa: 'kat kat kur, say, sırala',
      alt: 'Büyük bir kule tek seferde değil, kat kat kurulur',
      olustur() {
        /* 3 yaş: kule kat kat yükseliyor — yeni katı boya */
        const renk = ['#fca5a5', '#fde68a', '#93c5fd'];
        let g3 = '';
        [1, 2, 3].forEach((n, i) => {
          const x = 8 + i * 46;
          g3 += cerceve(x, 1.5, 38, 41);
          for (let k = 0; k < n; k++) {
            const yeni = k === n - 1;
            g3 += rr(x + 7, 33 - k * 9.5, 24, 8.5, yeni ? '#fff' : renk[k], { kalin: yeni ? .9 : .6 });
          }
          if (n < 3) g3 += ok(x + 39.5, 22, 4.5);
          g3 += yz(x + 19, 6.6, n + ' katlı', { boy: 3, renk: '#475569' });
        });
        g3 += C.robot(158, 24, 26, { ifade: 'gul' });
        /* 4 yaş: kale kurulum aşamaları karışık — 1, 2, 3 */
        const asama = n => (x) => {
          let s = rr(x + 8, 33, 32, 7.5, '#e2e8f0');
          if (n >= 2) s += rr(x + 12, 22, 24, 11, '#fde68a') + rr(x + 21.5, 26, 5, 7, '#92400e', { kalin: .5 });
          if (n >= 3) s += ucgen(x + 24, 22, 30, 12, '#f87171') + `<line x1="${f(x + 24)}" y1="10" x2="${f(x + 24)}" y2="4" stroke="#0f172a" stroke-width=".6"/><path d="M${f(x + 24)},4 L${f(x + 29)},5.5 L${f(x + 24)},7Z" fill="#16a34a" stroke="#0f172a" stroke-width=".4"/>`;
          return s;
        };
        const sira4 = [3, 1, 2];
        let g4 = '';
        sira4.forEach((n, i) => { const x = 6 + i * 55; g4 += cerceve(x, 1.5, 48, 41) + asama(n)(x) + sayiKutu(x + 43, 7.5, 7); });
        /* 5 yaş: kulenin parça listesi — say */
        const X5 = 30, u = 7;
        let g5 = cerceve(4, 1.5, 54, 41);
        g5 += rr(X5 - 14, 34, 28, u, '#93c5fd');                       // 1. kat uzun
        g5 += rr(X5 - 14, 27, u, u, '#fde68a') + rr(X5 + 7, 27, u, u, '#fde68a'); // 2. kat iki kare
        g5 += rr(X5 - 14, 20, 28, u, '#93c5fd');                       // 3. kat uzun
        g5 += rr(X5 - 3.5, 13, u, u, '#fde68a');                       // 4. kat kare
        g5 += ucgen(X5, 13, 14, 9, '#fca5a5');                         // çatı
        const parca5 = [['kare', rr(0, 0, u, u, '#fff')], ['uzun', rr(0, 0, 21, u, '#fff')], ['üçgen', ucgen(5, 9, 12, 9, '#fff')]];
        g5 += yz(115, 7.5, 'Hangi parçadan kaç tane?', { boy: 3.2, renk: '#475569' });
        [[74, 'kare', rr(74 - 3.5, 15, u, u, '#fff')], [113, 'uzun', rr(113 - 10.5, 15, 21, u, '#fff')], [153, 'üçgen', ucgen(153, 23, 12, 9, '#fff')]].forEach(([x, t, s]) => {
          g5 += s + yz(x, 28.5, t, { boy: 2.7, renk: '#64748b' }) + sayiKutu(x, 36, 8);
        });
        void parca5;
        /* 6 yaş: devrilen kule — parçaları alttan üste numarala */
        let g6 = cerceve(3, 1.5, 37, 41) + '<g transform="translate(1.5,6.5) scale(.84)">';
        g6 += `<g transform="rotate(-28 16 38)">${rr(8, 31, 10, 7, '#fde68a')}${rr(6, 23, 14, 7, '#bbf7d0')}</g>` + rr(22, 34, 22, 7, '#93c5fd') + `<g transform="rotate(35 36 20)">${ucgen(36, 25, 12, 8, '#fca5a5')}</g>` + rr(9, 37, 13, 4, '#fbcfe8');
        g6 += C.robot(14, 13, 15, { ifade: 'sas' }) + yz(34, 4, 'Hay aksi!', { boy: 3.2, renk: '#dc2626' }) + '</g>';
        const parca6 = [{ w: 20 }, { w: 15.5 }, { w: 11 }, { w: 7 }, { cati: true }];
        const sira6 = [2, 4, 0, 3, 1];
        sira6.forEach((p, i) => {
          const x = 54.5 + i * 26.2, P = parca6[p];
          g6 += cerceve(x - 12, 1.5, 24, 41);
          g6 += P.cati ? ucgen(x, 21, 15, 10, '#fff', { kalin: .8 }) : rr(x - P.w / 2, 13, P.w, 8, '#fff', { kalin: .8 });
          g6 += sayiKutu(x, 33, 8);
        });
        const cev6 = sira6.map(p => p + 1).join(', ');
        return [
          B(3, 'Kule kat kat yükseliyor! Her resimde yeni eklenen beyaz katı boya.', 'parça-bütün · boyama', g3, 'Her resimde en üstteki beyaz kat yenidir. "Önce 1 kat, sonra 2 kat, sonra 3 kat" diye parmakla sayın; bloklarla da kurun.'),
          B(4, 'Bu yapı nasıl kuruldu? Resimleri sırala: kutulara 1, 2, 3 yaz ya da o kadar nokta koy.', 'sıralama · parça-bütün', g4, 'Cevap: soldan 3, 1, 2. Önce zemin, sonra kapılı duvar, en son bayraklı çatı. Büyük iş, küçük adımlarla biter.'),
          B(5, 'Bu kuleyi yapmak için hangi parçadan kaç tane gerekir? Say, kutulara yaz.', 'sayma · parça listesi', g5, 'Cevap: kare 3, uzun parça 2, üçgen 1. Saydığı parçayı kulede parmakla işaretlesin; evde bloklarla aynısını kurun.'),
          B(6, 'Robi kuleyi çatıdan başlattı, devrildi! Parçaları alttan üste 1–5 numarala.', 'planlama · hata ayıklama', g6, 'Cevap (soldan): ' + cev6 + '. En geniş parça en altta (1), çatı en üstte (5). "Neden devrildi?" diye konuşun.')
        ];
      }
    },
    /* ---------------- 2 · Yapboz Robi ---------------- */
    {
      baslik: 'Yapboz Robi', emoji: '🧩', kisa: 'parçala, birleştir',
      alt: 'Bütün, parçalardan oluşur · parçaları doğru yere koyunca resim tamamlanır',
      olustur() {
        /* 3 yaş: Robi'nin eksik üst parçası hangisi? */
        const kirp = (id, x, y, w, h) => `<defs><clipPath id="${id}"><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}"/></clipPath></defs>`;
        const ROB = (x, y, b) => C.robot(x, y, b, {});
        let g3 = kirp('k33ya', 0, 24.5, 70, 30) + kirp('k33yb', 80, 0, 30, 24);
        g3 += cerceve(6, 1.5, 58, 41) + `<g clip-path="url(#k33ya)">${ROB(35, 24.5, 38)}</g>` + C.kutu(19, 3.5, 32, 20.5, { kesik: 1.2, rx: 4, dolgu: '#f8fafc' }) + yz(35, 17, '?', { boy: 9, renk: '#94a3b8' });
        g3 += `<g clip-path="url(#k33yb)">${ROB(95, 24, 38)}</g>` + yuvarlak(95, 15, 13);
        g3 += em(126, 16, '🌼', 14) + yuvarlak(126, 16, 11);
        g3 += em(155, 16, '⚽', 13) + yuvarlak(155, 16, 11);
        g3 += yz(125, 39, 'Hangisi Robi\'nin parçası?', { boy: 3, renk: '#475569' });
        /* 4 yaş: 4 parçalı yapboz — kes, karıştır, birleştir */
        const kx = 8, ky = 3, ks = 38;
        let g4 = C.kutu(kx, ky, ks, ks, { dolgu: '#f0f9ff', cizgi: '#0f172a', rx: 1.5, kalin: .6 }) + C.robot(kx + ks / 2, ky + ks / 2 + 1.5, 32, {});
        g4 += C.kesik(`M${kx + ks / 2},${ky} L${kx + ks / 2},${ky + ks} M${kx},${ky + ks / 2} L${kx + ks},${ky + ks / 2}`, { kalin: .9, renk: '#0f172a' });
        g4 += em(kx + ks + 4, ky + 3, '✂️', 7);
        g4 += ok(52, 22, 9);
        g4 += C.kutu(66, 3, ks, ks, { kesik: 1.2, rx: 1.5 }) + `<path d="M${66 + ks / 2},3 L${66 + ks / 2},${3 + ks} M66,${3 + ks / 2} L${66 + ks},${3 + ks / 2}" stroke="#cbd5e1" stroke-width=".5"/>` + yz(66 + ks / 4, 13, 'buraya', { boy: 2.6, renk: '#94a3b8' }) + yz(66 + ks / 4, 16.5, 'yapıştır', { boy: 2.6, renk: '#94a3b8' });
        [['✂️', '1. kes'], ['🔀', '2. karıştır'], ['🧩', '3. birleştir']].forEach(([e, t], i) => { const y = 8 + i * 13.5; g4 += em(120, y, e, 8) + yz(129, y + 1.2, t, { boy: 3.2, hiza: 'start' }); });
        /* 5 yaş: resim yapbozu — parçaların yerini bul */
        const sahne = () => `<rect x="0" y="0" width="48" height="32" fill="#e0f2fe"/><rect x="0" y="24" width="48" height="8" fill="#bbf7d0"/>` + C.ikon('gunes', 8, 7, 11) + C.ikon('bulut', 25, 6, 12) + C.ikon('kus', 41, 8, 9) + C.ikon('agac', 8, 21, 14) + C.robot(24, 22, 16, {}) + C.ikon('ev', 40, 22, 14);
        const sx = 4, sy = 7;
        let g5 = `<g transform="translate(${sx},${sy})">${sahne()}<rect x="0" y="0" width="48" height="32" fill="none" stroke="#0f172a" stroke-width=".6"/>${[16, 32].map(x => `<line x1="${x}" y1="0" x2="${x}" y2="32" stroke="#0f172a" stroke-width=".4" stroke-dasharray="1.2 .8"/>`).join('')}<line x1="0" y1="16" x2="48" y2="16" stroke="#0f172a" stroke-width=".4" stroke-dasharray="1.2 .8"/></g>`;
        for (let i = 0; i < 6; i++) { const cx = sx + (i % 3) * 16 + 2.6, cy = sy + Math.floor(i / 3) * 16 + 2.6; g5 += `<circle cx="${cx}" cy="${cy}" r="2.2" fill="#0f172a"/>` + yz(cx, cy + 1.05, String(i + 1), { boy: 2.8, renk: '#fff' }); }
        g5 += yz(28, 4.2, 'resim', { boy: 2.7, renk: '#475569' });
        g5 += `<defs>${[0, 1, 2, 3, 4, 5].map(i => `<clipPath id="k33p${i}"><rect x="${(i % 3) * 16}" y="${Math.floor(i / 3) * 16}" width="16" height="16"/></clipPath>`).join('')}</defs>`;
        const karisik = [3, 0, 5, 1, 4, 2];
        karisik.forEach((p, j) => {
          const px = 62 + j * 18, py = 5, ox = (p % 3) * 16, oy = Math.floor(p / 3) * 16;
          g5 += `<g transform="translate(${px - ox},${py - oy})"><g clip-path="url(#k33p${p})">${sahne()}</g></g><rect x="${px}" y="${py}" width="16" height="16" fill="none" stroke="#0f172a" stroke-width=".6"/>` + sayiKutu(px + 8, 31, 8);
        });
        const cev5 = karisik.map(p => p + 1).join(', ');
        /* 6 yaş: kod yapbozu — parçaları sırala (tek doğru sıra kodla kontrol edilir) */
        const P = [['I', 'I'], ['S', 'S', 'S'], ['I', 'S']], ISARET = ['★', '■', '▲'];
        const bas = [0, 3], hedef = [4, 0], sut = 6, sat = 4;
        const engel = [[2, 3], [1, 0], [4, 2]], eset = new Set(engel.map(e => e + ''));
        const gecer = sira => { const y = C.calistir(bas, [].concat(...sira.map(i => P[i]))); const s = y[y.length - 1]; return y.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat && !eset.has(p + '')) && s[0] === hedef[0] && s[1] === hedef[1]; };
        const izinler = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]].filter(gecer);
        dogrula(izinler.length === 1 && izinler[0].join() === '0,1,2', 'kod yapbozu tek çözümlü değil: ' + JSON.stringify(izinler));
        const hu = 9.6, gx = 3, gy = (H - sat * hu) / 2;
        let g6 = C.izgara({ x: gx, y: gy, sut, sat, hucre: hu, robot: { x: bas[0], y: bas[1] }, hedef: { x: hedef[0], y: hedef[1], ikon: 'kupa' }, engeller: engel.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        const gost = [2, 0, 1]; // karışık gösterim
        let xx = 63;
        gost.forEach((p) => {
          const x = xx, n = P[p].length, kb = 8.4, gw = n * (kb + 1) + 7; xx += gw + 5;
          g6 += `<path d="M${f(x)},4 h${f(gw)} v6 a2.6,2.6 0 0 1 0,5.2 v9.4 h${f(-gw)} v-9.4 a2.6,2.6 0 0 0 0,-5.2 Z" fill="#fff7ed" stroke="#ea580c" stroke-width=".6"/>`;
            P[p].forEach((c, i) => { g6 += C.okKart(c, x + 4.4 + i * (kb + 1), 6.2, kb, { yazisiz: false }); });
          g6 += yz(x + gw / 2 - 6, 37.6, ISARET[p], { boy: 6, renk: '#ea580c' }) + sayiKutu(x + gw / 2 + 4, 35.5, 8);
        });
        return [
          B(3, 'Robi\'nin üst parçası kayıp! Doğru parçayı bul, yuvarlağın üzerinden geç.', 'parça-bütün · dikkat', g3, 'Cevap: Robi\'nin yüzü ve anteni olan parça (soldan ilk). Çiçek ve top başka resimlerin parçasıdır.'),
          B(4, 'Robi yapbozu: kesik çizgilerden 4 parçaya kes, karıştır, sonra kutuda birleştir.', 'kes-yapıştır · parça-bütün', g4, 'Makası bir büyük kullansın. Önce dış çerçeveyi, sonra çizgileri kesin. Birleştirirken yüzü ve tekerlekleri ipucu yapın.'),
          B(5, 'Parçalar karıştı! Her parça resimde hangi numaralı yerde? Kutuya yaz.', 'görsel ayrıştırma · eşleme', g5, 'Cevap (soldan): ' + cev5 + '. Güneş, bulut, ağaç gibi ipuçlarını birlikte arayın.'),
          B(6, 'Kod yapbozu: parçaları sırala, Robi taşlara çarpmadan kupaya varsın. 1, 2, 3 yaz.', 'kod parçaları · planlama', g6, 'Cevap: ★ 1 (İLERİ, İLERİ), ■ 2 (SAĞ, SAĞ, SAĞ), ▲ 3 (İLERİ, SAĞ). Başka sıra taşa çarpar; parmakla deneyin. İLERİ = yukarı.')
        ];
      }
    },
    /* ---------------- 3 · Uzun Yolu Böl ---------------- */
    {
      baslik: 'Uzun Yolu Böl', emoji: '🛤️', kisa: 'durak durak kodla',
      alt: 'Uzun bir yol, duraklara bölününce kolay kodlanır',
      olustur(k, { yasKomut }) {
        /* 3 yaş: iki parçalı yolu iki renge boya (İLERİ, SAĞ) */
        dogrula(yasKomut(3).includes('I') && yasKomut(3).includes('S'), '3 yaş komutları');
        const hu3 = 15, X3 = 8, Y3 = 6.5;
        const y3 = C.calistir([0, 1], ['I', 'S']);
        dogrula(y3[1] + '' === '0,0' && y3[2] + '' === '1,0', '3 yaş yolu');
        const m = (c, r) => [X3 + c * hu3 + hu3 / 2, Y3 + r * hu3 + hu3 / 2];
        let g3 = C.izgara({ x: X3, y: Y3, sut: 3, sat: 2, hucre: hu3 });
        const [ax, ay] = m(0, 1), [bx, by] = m(0, 0), [cx, cy] = m(1, 0);
        g3 += `<rect x="${f(ax - 3)}" y="${f(by)}" width="6" height="${f(ay - by)}" rx="3" fill="#fff" stroke="#0f172a" stroke-width=".6" stroke-dasharray="1.3 .9"/>`;
        g3 += `<rect x="${f(bx)}" y="${f(by - 3)}" width="${f(cx - bx)}" height="6" rx="3" fill="#fff" stroke="#0f172a" stroke-width=".6" stroke-dasharray="1.3 .9"/>`;
        g3 += C.robot(ax, ay + .5, 12, {}) + C.ikon('elma', bx, by, 9) + C.ikon('ev', cx, cy, 10);
        g3 += yz(m(0, 0)[0] - 10, by + 9, '1', { boy: 4, renk: '#dc2626' }) + yz(bx + 9, by + 9.5, '2', { boy: 4, renk: '#2563eb' });
        const sx3 = 70;
        g3 += cerceve(sx3, 3, 98, 18) + C.robot(sx3 + 8, 12.5, 10) + ok(sx3 + 15, 12, 6) + C.ikon('elma', sx3 + 29, 12, 9) + yz(sx3 + 48, 13.4, '1. parça', { boy: 3.2 }) + `<circle cx="${sx3 + 80}" cy="12" r="5.5" fill="#fff" stroke="#dc2626" stroke-width=".9"/>`;
        g3 += cerceve(sx3, 23, 98, 18) + C.ikon('elma', sx3 + 8, 32, 9) + ok(sx3 + 15, 32, 6) + C.ikon('ev', sx3 + 29, 32, 10) + yz(sx3 + 48, 33.4, '2. parça', { boy: 3.2 }) + `<circle cx="${sx3 + 80}" cy="32" r="5.5" fill="#fff" stroke="#2563eb" stroke-width=".9"/>`;
        /* 4 yaş: iki parçada kaç kare var? */
        const hu4 = 10.5, X4 = 4, Y4 = (H - 3 * hu4) / 2, k4a = ['S', 'S', 'S'], k4b = ['I', 'I'];
        const y4 = C.calistir([0, 2], k4a.concat(k4b)), d4 = y4[k4a.length], s4 = y4[y4.length - 1];
        dogrula(d4 + '' === '3,2' && s4 + '' === '3,0', '4 yaş yolu');
        let g4 = C.izgara({ x: X4, y: Y4, sut: 6, sat: 3, hucre: hu4, yol: y4, yolStil: 'ok', robot: { x: 0, y: 2 }, hedef: { x: s4[0], y: s4[1], ikon: 'ev' }, ikonlar: [{ x: d4[0], y: d4[1], ikon: 'agac', boy: .75 }] });
        const sx4 = X4 + 6 * hu4 + 8;
        g4 += cerceve(sx4, 3, 168 - sx4, 18) + C.robot(sx4 + 7, 12.5, 10) + ok(sx4 + 13, 12, 5) + C.ikon('agac', sx4 + 25, 12, 10) + yz(sx4 + 52, 13.4, 'kaç kare?', { boy: 3, renk: '#475569' }) + sayiKutu(sx4 + 80, 12, 9);
        g4 += cerceve(sx4, 23, 168 - sx4, 18) + C.ikon('agac', sx4 + 7, 32, 10) + ok(sx4 + 13, 32, 5) + C.ikon('ev', sx4 + 25, 32, 10) + yz(sx4 + 52, 33.4, 'kaç kare?', { boy: 3, renk: '#475569' }) + sayiKutu(sx4 + 80, 32, 9);
        /* 5 yaş: üç duraklı yol — her parçanın kodunu yaz */
        const p5 = [['S', 'S'], ['I', 'I'], ['S', 'I']];
        const y5 = C.calistir([0, 3], [].concat(...p5));
        const d51 = y5[2], d52 = y5[4], s5 = y5[6];
        dogrula(d51 + '' === '2,3' && d52 + '' === '2,1' && s5 + '' === '3,0', '5 yaş yolu');
        const hu5 = 9.6, X5 = 3, Y5 = (H - 4 * hu5) / 2;
        let g5 = C.izgara({ x: X5, y: Y5, sut: 6, sat: 4, hucre: hu5, yol: y5, robot: { x: 0, y: 3 }, hedef: { x: s5[0], y: s5[1], ikon: 'kupa' }, ikonlar: [{ x: d51[0], y: d51[1], ikon: 'yildiz' }, { x: d52[0], y: d52[1], ikon: 'elma' }] });
        const sx5 = X5 + 6 * hu5 + 7;
        [['Robi', 'yildiz'], ['yildiz', 'elma'], ['elma', 'kupa']].forEach(([a, b], i) => {
          const y = 2 + i * 14;
          g5 += cerceve(sx5, y, 168 - sx5, 12.6) + yz(sx5 + 3, y + 7.6, (i + 1) + '.', { boy: 3.4, hiza: 'start' }) + (a === 'Robi' ? C.robot(sx5 + 13, y + 6.5, 8.5) : C.ikon(a, sx5 + 13, y + 6.3, 7.5)) + ok(sx5 + 18.5, y + 6.3, 4.5) + C.ikon(b, sx5 + 29, y + 6.3, 7.5);
          [0, 1].forEach(j => { g5 += C.kutu(sx5 + 40 + j * 12, y + 1.6, 10, 9.4, { kesik: 1, rx: 1.5 }); });
          g5 += yz(sx5 + 72, y + 7.6, p5[i].length + ' kart', { boy: 2.6, renk: '#94a3b8', hiza: 'start' });
        });
        /* 6 yaş: yol çizilmemiş; engelleri dolaş, 3 durağa böl, kodla */
        const p6 = [['I', 'I', 'S'], ['S', 'S', 'G'], ['S', 'I']];
        const bas6 = [0, 3], t6 = [[1, 1], [3, 2], [4, 1]];
        const engel6 = [[1, 3], [2, 2], [2, 0], [4, 3], [3, 0]], e6 = new Set(engel6.map(e => e + ''));
        let pos = bas6;
        p6.forEach((p, i) => { const y = C.calistir(pos, p); y.forEach(q => dogrula(q[0] >= 0 && q[1] >= 0 && q[0] < 6 && q[1] < 4 && !e6.has(q + ''), '6 yaş yol engele çarpıyor')); pos = y[y.length - 1]; dogrula(pos + '' === t6[i] + '', '6 yaş durak ' + i); });
        const hu6 = 9.6, X6 = 3, Y6 = (H - 4 * hu6) / 2;
        let g6 = C.izgara({ x: X6, y: Y6, sut: 6, sat: 4, hucre: hu6, robot: { x: 0, y: 3 }, hedef: { x: t6[2][0], y: t6[2][1], ikon: 'hediye' }, ikonlar: [{ x: t6[0][0], y: t6[0][1], ikon: 'yildiz' }, { x: t6[1][0], y: t6[1][1], ikon: 'kalp' }], engeller: engel6.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        const sx6 = X6 + 6 * hu6 + 7;
        [['Robi', 'yildiz'], ['yildiz', 'kalp'], ['kalp', 'hediye']].forEach(([a, b], i) => {
          const y = 2 + i * 14;
          g6 += cerceve(sx6, y, 168 - sx6, 12.6) + yz(sx6 + 3, y + 7.6, (i + 1) + '.', { boy: 3.4, hiza: 'start' }) + (a === 'Robi' ? C.robot(sx6 + 13, y + 6.5, 8.5) : C.ikon(a, sx6 + 13, y + 6.3, 7.5)) + ok(sx6 + 18.5, y + 6.3, 4.5) + C.ikon(b, sx6 + 29, y + 6.3, 7.5);
          [0, 1, 2, 3].forEach(j => { g6 += C.kutu(sx6 + 40 + j * 12, y + 1.6, 10, 9.4, { kesik: 1, rx: 1.5 }); });
        });
        return [
          B(3, 'Robi önce elmaya, sonra eve gider. 1. parçayı kırmızıya, 2. parçayı maviye boya.', 'parçalara ayırma · boyama', g3, '1. parça İLERİ (yukarı) elmaya, 2. parça SAĞ eve. Sağdaki yuvarlakları da aynı renklere boyasın.'),
          B(4, 'Yol iki parça. Her parçada Robi kaç kare gidiyor? Say, kutuya yaz.', 'sayma · parçalara ayırma', g4, 'Cevap: 1. parça 3 kare SAĞ, 2. parça 2 kare İLERİ (yukarı). Robi\'nin durduğu kare sayılmaz; her oku bir adım sayın.'),
          B(5, 'Yolu duraklara böldük. Her parçanın kodunu kutulara ok çizerek yaz.', 'ayrıştırma · kod yazma', g5, 'Cevap: 1. SAĞ, SAĞ · 2. İLERİ, İLERİ (yukarı) · 3. SAĞ, İLERİ (yukarı). Her durakta durup "bu parça bitti" deyin.'),
          B(6, 'Yolu sen bul! Taşlara basmadan yıldıza, kalbe, hediyeye git; her parçanın kodunu yaz.', 'planlama · ayrıştırma', g6, 'Örnek: 1. ' + adlar(p6[0]) + ' · 2. ' + adlar(p6[1]) + ' · 3. ' + adlar(p6[2]) + '. İLERİ=yukarı, GERİ=aşağı. Taşa basmıyorsa başka yol da doğru.')
        ];
      }
    },
    /* ---------------- 4 · Resmi Parça Parça Çiz ---------------- */
    {
      baslik: 'Resmi Parça Parça Çiz', emoji: '✏️', kisa: 'adım adım çizim',
      alt: 'Zor görünen bir resim, küçük adımlarla kolayca çizilir',
      olustur() {
        const kes = 'stroke-dasharray="1.6 1.2"';
        /* 3 yaş: güneş 3 adımda */
        const gun = (cx, cy, adim) => {
          let s = `<circle cx="${cx}" cy="${cy}" r="8" fill="#fff" stroke="${adim === 1 ? '#94a3b8' : '#0f172a'}" stroke-width="${adim === 1 ? 1.3 : .8}" ${adim === 1 ? kes : ''}/>`;
          if (adim >= 2) for (let a = 0; a < 8; a++) { const t = a * Math.PI / 4, x1 = cx + Math.cos(t) * 10.5, y1 = cy + Math.sin(t) * 10.5, x2 = cx + Math.cos(t) * 15, y2 = cy + Math.sin(t) * 15; s += `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${adim === 2 ? '#94a3b8' : '#0f172a'}" stroke-width="${adim === 2 ? 1.3 : .9}" stroke-linecap="round" ${adim === 2 ? kes : ''}/>`; }
          if (adim >= 3) s += `<circle cx="${cx - 3}" cy="${cy - 1.5}" r="1" fill="#0f172a"/><circle cx="${cx + 3}" cy="${cy - 1.5}" r="1" fill="#0f172a"/><path d="M${cx - 3.5},${cy + 2.5} Q${cx},${cy + 5.5} ${cx + 3.5},${cy + 2.5}" fill="none" stroke="#0f172a" stroke-width=".8" stroke-linecap="round"/>`;
          return s;
        };
        let g3 = '';
        [1, 2, 3].forEach((a, i) => { const x = 10 + i * 54; g3 += cerceve(x, 1.5, 44, 41) + yz(x + 5, 7.5, String(a), { boy: 4.4, renk: '#0d9488' }) + gun(x + 22, 23, a); if (a < 3) g3 += ok(x + 45.5, 22, 6); });
        g3 += C.robot(162, 25, 16, {});
        /* 4 yaş: kedi yüzü 3 adım + sen çiz */
        const kedi = (cx, cy, adim) => {
          let s = `<circle cx="${cx}" cy="${cy + 2}" r="10" fill="#fff" stroke="#0f172a" stroke-width=".8"/>`;
          if (adim >= 2) s += `<path d="M${cx - 9},${cy - 2} L${cx - 8},${cy - 13} L${cx - 2},${cy - 7.6}" fill="#fff" stroke="#0f172a" stroke-width=".8" stroke-linejoin="round"/><path d="M${cx + 9},${cy - 2} L${cx + 8},${cy - 13} L${cx + 2},${cy - 7.6}" fill="#fff" stroke="#0f172a" stroke-width=".8" stroke-linejoin="round"/>`;
          if (adim >= 3) s += `<circle cx="${cx - 3.6}" cy="${cy}" r="1.2" fill="#0f172a"/><circle cx="${cx + 3.6}" cy="${cy}" r="1.2" fill="#0f172a"/><path d="M${cx - 1},${cy + 3} L${cx + 1},${cy + 3} L${cx},${cy + 4.2}Z" fill="#0f172a"/><path d="M${cx - 3},${cy + 4.5} L${cx - 9},${cy + 3.6} M${cx - 3},${cy + 5.5} L${cx - 9},${cy + 6.6} M${cx + 3},${cy + 4.5} L${cx + 9},${cy + 3.6} M${cx + 3},${cy + 5.5} L${cx + 9},${cy + 6.6}" stroke="#0f172a" stroke-width=".5"/>`;
          return s;
        };
        let g4 = '';
        [1, 2, 3].forEach((a, i) => { const x = 4 + i * 42; g4 += cerceve(x, 1.5, 37, 41) + yz(x + 4.5, 7.5, String(a), { boy: 4.4, renk: '#db2777' }) + kedi(x + 18.5, 22, a) + ok(x + 37.5, 22, 3.4); });
        g4 += C.kutu(130, 1.5, 38, 41, { kesik: 1.2, rx: 2.4 }) + yz(149, 39, 'Sen çiz!', { boy: 3, renk: '#94a3b8' });
        /* 5 yaş: balık adım kartları + büyük çizim alanı */
        const balik = (cx, cy, adim, s) => {
          const t = (x, y) => f(cx + x * s) + ',' + f(cy + y * s);
          let q = `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(8 * s)}" ry="${f(5 * s)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`;
          if (adim >= 2) q += `<path d="M${t(-7.5, 0)} L${t(-12.5, -4.5)} L${t(-12.5, 4.5)}Z" fill="#fff" stroke="#0f172a" stroke-width=".6" stroke-linejoin="round"/>`;
          if (adim >= 3) q += `<circle cx="${f(cx + 4.4 * s)}" cy="${f(cy - 1.2 * s)}" r="${f(1 * s)}" fill="#0f172a"/><path d="M${t(-1, -4.8)} Q${t(1, -8)} ${t(3, -4.6)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`;
          if (adim >= 4) q += `<path d="M${t(-3, -2)} q${f(1.5 * s)},${f(2 * s)} 0,${f(4 * s)} M${t(0, -2.6)} q${f(1.5 * s)},${f(2.6 * s)} 0,${f(5.2 * s)}" fill="none" stroke="#0f172a" stroke-width=".5"/>`;
          return q;
        };
        let g5 = '';
        [1, 2, 3, 4].forEach((a, i) => { const x = 4 + (i % 2) * 37, y = 1.5 + Math.floor(i / 2) * 21; g5 += cerceve(x, y, 35, 19.5) + yz(x + 4, y + 6, String(a), { boy: 3.6, renk: '#7c3aed' }) + balik(x + 22.5, y + 10.5, a, 1); });
        g5 += ok(80, 22, 6);
        g5 += C.kutu(90, 1.5, 78, 41, { kesik: 1.2, rx: 2.4 });
        for (let i = 0; i < 9; i++) for (let j = 0; j < 4; j++) g5 += `<circle cx="${f(96 + i * 8.3)}" cy="${f(8 + j * 9)}" r=".35" fill="#cbd5e1"/>`;
        g5 += yz(129, 40, 'Balığını burada çiz', { boy: 2.6, renk: '#94a3b8' });
        /* 6 yaş: kendi resmini 4 adımda planla */
        let g6 = '';
        ['en büyük parça', 'ikinci parça', 'küçük parçalar', 'süsler, renkler'].forEach((t, i) => { const x = 3 + i * 42.5; g6 += C.kutu(x, 1.5, 37, 41, { kesik: 1.2, rx: 2.4 }) + `<circle cx="${x + 5}" cy="6.8" r="3.2" fill="#1e3a8a"/>` + yz(x + 5, 8.3, String(i + 1), { boy: 3.6, renk: '#fff' }) + yz(x + 18.5, 39.8, t, { boy: 2.6, renk: '#94a3b8' }); if (i < 3) g6 += ok(x + 37.6, 22, 3.6); });
        return [
          B(3, 'Güneşi 3 adımda çiziyoruz! Kesik çizgilerin üzerinden geç, sonra güneşi sarıya boya.', 'adım adım · ince motor', g3, '1. adım daire, 2. adım ışınlar, 3. adım yüz. "Önce büyük daire, sonra ışınlar" diye adımları söyleyin.'),
          B(4, 'Kedi 3 adımda çizildi. Adımlara bak, son kutuya sen de aynı sırayla bir kedi çiz.', 'adım adım · çizim', g4, 'Sıra: 1 baş (daire), 2 kulaklar, 3 göz, burun, bıyık. Yanlış olmaz; sırayı takip etmesi önemli.'),
          B(5, 'Balık kartlarını 1\'den 4\'e takip et, büyük kutuya kendi balığını adım adım çiz.', 'ayrıştırma · çizim planı', g5, 'Her adımda yalnız bir parça eklenir: gövde, kuyruk, göz ve yüzgeç, pullar. Bir adımı bitirmeden ötekine geçmesin.'),
          B(6, 'Bir resim seç, 4 adıma böl: her kutuya bir parça ekle; 4. kutuda resim bitsin.', 'planlama · kendi üretimi', g6, 'Örnek: roket — 1 gövde, 2 burun ve kanatlar, 3 pencere ve ateş, 4 renkler. Her kutu bir öncekinin aynısı + yeni parça.')
        ];
      }
    },
    /* ---------------- 5 · Oda Toplama Planı ---------------- */
    {
      baslik: 'Oda Toplama Planı', emoji: '🧸', kisa: 'aileyle: işi parçalara böl',
      alt: 'Aileyle: koca bir dağınıklık, küçük işlere bölünce kolayca toplanır',
      olustur() {
        /* 3 yaş: oyuncağı yerine götür */
        let g3 = cerceve(4, 1.5, 164, 41);
        const sol3 = ['🚗', '📘', '🧸'], sag3 = [['📚', 'kitaplık'], ['🛏️', 'yatak'], ['📦', 'oyuncak kutusu']], es3 = [2, 0, 1];
        sol3.forEach((e, i) => { const y = 8.5 + i * 13.5, y2 = 8.5 + es3[i] * 13.5; g3 += em(26, y, e, 10) + Z.kesEgri(34, y, 116, y2) + C.basla(34, y, 1.6); });
        sag3.forEach(([e, t], i) => { const y = 8.5 + i * 13.5; g3 += em(124, y, e, 10) + yz(132, y + 1.2, t, { boy: 3, hiza: 'start', renk: '#475569' }); });
        /* 4 yaş: dağınık oda — önce topları, sonra kitapları bul */
        let g4 = `<rect x="4" y="1.5" width="164" height="41" rx="2.4" fill="#fff7ed" stroke="#e2e8f0" stroke-width=".5"/><rect x="4" y="27" width="164" height="15.5" fill="#fde68a" opacity=".45"/><ellipse cx="88" cy="35" rx="34" ry="5.5" fill="#fbcfe8" opacity=".7"/>`;
        g4 += `<rect x="10" y="5" width="26" height="20" rx="1" fill="#fff" stroke="#92400e" stroke-width=".6"/><line x1="10" y1="15" x2="36" y2="15" stroke="#92400e" stroke-width=".6"/>`;
        const esya = [['⚽', 52, 33], ['📘', 74, 10], ['🧦', 98, 36], ['⚽', 120, 14], ['🚗', 140, 34], ['📘', 66, 34], ['🧸', 160, 18], ['⚽', 112, 37], ['🚗', 30, 34], ['🧦', 92, 12]];
        esya.forEach(([e, x, y]) => { g4 += em(x, y, e, 8.5); });
        g4 += em(152, 7, '🖼️', 7) + em(17, 10.4, '🪴', 6.5) + em(29, 19.8, '🧩', 6);
        /* 5 yaş: 4 küçük iş — sırala, bitince yıldızı boya */
        const isler = [['🧸', 'oyuncaklar kutuya'], ['📚', 'kitaplar rafa'], ['👕', 'giysiler dolaba'], ['🛏️', 'yatak düzelt']];
        let g5 = '';
        isler.forEach(([e, t], i) => { const x = 3 + i * 42; g5 += cerceve(x, 1.5, 39.5, 41) + sayiKutu(x + 6, 7.5, 7) + em(x + 27, 12, e, 11) + yz(x + 19.75, 26, t, { boy: 2.8 }) + C.ikon('yildiz', x + 19.75, 35, 9.5, { boya: true }); });
        /* 6 yaş: kendi büyük işini böl */
        let g6 = yz(4, 6.2, 'Büyük iş:', { boy: 3.2, hiza: 'start' }) + Z.cizgiSatir(22, 6.4, 60) + yz(96, 6.2, 'Kim yapacak? ben 🙋 · birlikte 🤝', { boy: 2.8, hiza: 'start', renk: '#475569' });
        [1, 2, 3, 4].forEach((n, i) => { const x = 3 + i * 42.5; g6 += C.kutu(x, 9, 39, 33.5, { kesik: 1.2, rx: 2.4 }) + `<circle cx="${x + 4.6}" cy="13.6" r="3" fill="#1e3a8a"/>` + yz(x + 4.6, 15, String(n), { boy: 3.4, renk: '#fff' }) + onay(x + 17, 38, 4.5) + em(x + 23, 38, '🙋', 6) + onay(x + 29.5, 38, 4.5) + em(x + 35, 38, '🤝', 6); });
        return [
          B(3, 'Toplama zamanı! Her oyuncağı yerine götüren yolun üzerinden geç.', 'eşleme · sınıflama', g3, 'Araba oyuncak kutusuna, kitap kitaplığa, ayıcık yatağa. Evde toplarken "önce arabalar" diye tek tek gidin.'),
          B(4, 'Bir seferde tek iş: önce bütün topları yuvarlak içine al, sonra kitapları X ile işaretle.', 'ayrıştırma · dikkat', g4, 'Cevap: 3 top, 2 kitap. Karışık odayı tek seferde değil, "önce toplar, sonra kitaplar" diye toplamak çok daha kolay.'),
          B(5, 'Odayı 4 küçük işe böldük. Hangi sırayla yapacağını kutulara yaz; bitince yıldızı boya.', 'planlama · öz denetim', g5, 'Sırayı çocuk seçsin, her sıra doğrudur. Her iş bitince yıldızı birlikte boyayın; bu, bir işin bitişini görmeyi öğretir.'),
          B(6, 'Evde büyük bir iş seç (sofra kurmak gibi). 4 küçük işe böl, çiz; kim yapacak, işaretle.', 'ayrıştırma · ekip planı', g6, 'Büyük işi siz yazın, adımları çocuk çizsin. Örnek: tabaklar, çatallar, bardaklar, peçeteler. Sonra planla birlikte yapın.')
        ];
      }
    }
  ]
};

/* Konu 9 · Robotun düğmeleri — BAŞLAT burada başlar: komutları gir, sonra BAŞLAT. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kes, nokta, yuvarlak, sayiKutu } = Z;
const f = C.f;
const T = (x, y, t, boy, renk, o) => yz(x, y, t, Object.assign({ boy: boy || 3, renk: renk || '#0f172a' }, o || {}));
const dogrula = (k, m) => { if (!k) throw new Error('k09: ' + m); };
const kz = '#0f172a';
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kartlar = (kom, x, y, s, ara, o) => kom.map((c, i) => C.okKart(c, x + i * (s + ara), y, s, o)).join('');
const boslar = (n, x, y, s, ara) => Array.from({ length: n }, (_, i) => C.okKart('I', x + i * (s + ara), y, s, { bos: true })).join('');
function adlar(kom) { let i1 = false, g1 = false; return kom.map(c => { if (c === 'I' && !i1) { i1 = true; return 'İLERİ (yukarı)'; } if (c === 'G' && !g1) { g1 = true; return 'GERİ (aşağı)'; } return AD[c]; }).join(', '); }
const yon = kom => kom.filter(c => c !== 'B');
const son = (bas, kom) => { const y = C.calistir(bas, yon(kom)); return y[y.length - 1]; };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
/* En kısa yol (engelden kaçarak) — cevap anahtarı için */
function enKisa(bas, hedef, sut, sat, engel) {
  const K = p => p.join(','), on = new Map([[K(bas), null]]), kuyruk = [bas];
  while (kuyruk.length) {
    const p = kuyruk.shift(); if (ayni(p, hedef)) break;
    ['I', 'S', 'G', 'L'].forEach(c => { const q = [p[0] + C.YON[c].dx, p[1] + C.YON[c].dy]; if (q[0] < 0 || q[1] < 0 || q[0] >= sut || q[1] >= sat || (engel || []).some(e => ayni(e, q)) || on.has(K(q))) return; on.set(K(q), [p, c]); kuyruk.push(q); });
  }
  if (!on.has(K(hedef))) return null; const kom = []; let p = hedef; while (on.get(K(p))) { const [o, c] = on.get(K(p)); kom.unshift(c); p = o; } return kom;
}
function yolDogru(bas, kom, hedef, sut, sat, engel) { const y = C.calistir(bas, kom); return y.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat && !(engel || []).some(e => ayni(e, p))) && ayni(y[y.length - 1], hedef); }
/* Tale-Bot düğmesi: renkli ya da kontur; B = üçgen */
function dug(x, y, r, c, o) {
  o = o || {}; const Y = C.YON[c], dolu = !o.boya, ic = dolu ? (Y.koyu ? kz : '#fff') : '#fff';
  const sek = c === 'B' ? `<path d="M${f(x - r * .32)},${f(y - r * .42)} L${f(x + r * .48)},${f(y)} L${f(x - r * .32)},${f(y + r * .42)}Z" fill="${ic}" stroke="${dolu ? 'none' : kz}" stroke-width=".5" stroke-linejoin="round"/>` :
    `<g transform="translate(${f(x)},${f(y)}) rotate(${Y.aci}) scale(${f(r / 10)})"><path d="M0,-6.5 L5.5,0 L2,0 L2,6 L-2,6 L-2,0 L-5.5,0Z" fill="${ic}" stroke="${dolu ? 'none' : kz}" stroke-width="${dolu ? 0 : 1}" stroke-linejoin="round"/></g>`;
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${dolu ? Y.renk : '#fff'}" stroke="${kz}" stroke-width=".6"/>` + sek;
}
/* Haç biçimli düğme paneli */
function panel(cx, cy, r, ara, o) {
  o = o || {}; const P = { I: [0, -1], G: [0, 1], L: [-1, 0], S: [1, 0], B: [0, 0] };
  let g = o.govde === false ? '' : `<rect x="${f(cx - ara - r - 3)}" y="${f(cy - ara - r - 3)}" width="${f(2 * (ara + r + 3))}" height="${f(2 * (ara + r + 3))}" rx="${f(r + 2)}" fill="${o.boya ? '#fff' : '#e0f2fe'}" stroke="${kz}" stroke-width=".6"/>`;
  Object.keys(P).forEach(c => { g += dug(cx + P[c][0] * ara, cy + P[c][1] * ara, r, c, o); });
  return g;
}
const cer = (x, y, w, h, no) => C.kutu(x, y, w, h, { dolgu: '#fff', cizgi: '#cbd5e1', rx: 2.5 }) + (no ? `<circle cx="${f(x + 4)}" cy="${f(y + 4)}" r="2.8" fill="#7c3aed"/>` + T(x + 4, y + 5, String(no), 2.8, '#fff') : '');
const tik = (x, y, t) => `<rect x="${f(x)}" y="${f(y - 3)}" width="4" height="4" rx=".6" fill="#fff" stroke="${kz}" stroke-width=".5"/>` + T(x + 6, y + .4, t, 2.7, '#475569', { hiza: 'start' });
const hareket = (x, y) => `<path d="M${f(x)},${f(y - 3)} h-4 M${f(x - 1)},${f(y)} h-5 M${f(x)},${f(y + 3)} h-4" stroke="#94a3b8" stroke-width=".7" stroke-linecap="round"/>`;

module.exports = {
  kopru: 'Dört yönü öğrendik → bugün komutları girip BAŞLAT\'a basıyoruz → sırada hedefe yol planlamak var.',
  sayfalar: [
    /* ---------- S2 · Düğme Paneli ---------- */
    { baslik: 'Düğme Paneli', emoji: '🎛️', kisa: 'doğru renge boya', alt: 'Robi\'nin düğme paneli: dört yön düğmesi ve turuncu BAŞLAT düğmesi',
      olustur() {
        /* 3 yaş */
        let g3 = C.robot(22, 22, 32, {}) + dug(70, 18, 11, 'B', { boya: true }) + T(70, 37, 'BAŞLAT', 3.4) + dug(112, 18, 11, 'I', { boya: true }) + T(112, 37, 'İLERİ', 3.4);
        g3 += C.kutu(138, 6, 31, 32, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + T(153.5, 11.5, 'renkler', 2.6, '#64748b') + dug(146, 20, 4, 'B') + T(152, 21.2, 'turuncu', 2.6, kz, { hiza: 'start' }) + dug(146, 31, 4, 'I') + T(152, 32.2, 'yeşil', 2.6, kz, { hiza: 'start' });
        /* 4 yaş */
        let g4 = panel(46, 22, 5.8, 13.2, { boya: true });
        const ads = [['I', 'İLERİ (yukarı)', 'yeşil'], ['G', 'GERİ (aşağı)', 'kırmızı'], ['L', 'SOL', 'sarı'], ['S', 'SAĞ', 'mavi'], ['B', 'BAŞLAT', 'turuncu']];
        g4 += C.kutu(88, 2, 80, 40, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + ads.map((a, i) => dug(96, 6.5 + i * 7.6, 3.2, a[0]) + T(102, 7.6 + i * 7.6, a[1], 2.8, kz, { hiza: 'start' }) + T(162, 7.6 + i * 7.6, a[2], 2.6, '#64748b', { hiza: 'end' })).join('');
        /* 5 yaş */
        const s5 = ['S', 'B', 'G', 'L', 'I'];
        let g5 = s5.map((c, i) => dug(20 + i * 33, 17, 10, c, { boya: true }) + C.kutu(20 + i * 33 - 12, 32, 24, 9, { kesik: 1, dolgu: '#fff' })).join('');
        /* 6 yaş */
        let g6 = panel(30, 22, 5.4, 11.6, {});
        g6 += [0, 1].map(i => `<circle cx="${74 + i * 22}" cy="16" r="8" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.4 1"/>` + T(74 + i * 22, 31, 'yeni düğmem', 2.5, '#64748b')).join('');
        g6 += C.kutu(112, 3, 57, 38, { kesik: 1.1, dolgu: '#fff' }) + T(140.5, 9, 'Yeni düğmen ne yapar?', 2.8, '#475569') + [20, 28, 36].map(y => `<line x1="116" y1="${y}" x2="165" y2="${y}" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.4 1"/>`).join('');
        return [
          B(3, 'BAŞLAT düğmesini turuncuya, İLERİ (yukarı) düğmesini yeşile boya.', 'renk · düğme tanıma', g3, 'Turuncu BAŞLAT ortadaki üçgenli düğme, yeşil İLERİ (yukarı) oklu düğme. Gerçek Tale-Bot\'ta da gösterin.'),
          B(4, 'Paneldeki beş düğmeyi kendi rengine boya. Yandaki listeye bak.', 'renk · eşleme', g4, 'Yukarı ok yeşil İLERİ (yukarı), aşağı ok kırmızı GERİ (aşağı), sol sarı, sağ mavi, ortadaki üçgen turuncu BAŞLAT.'),
          B(5, 'Düğmelerin yeri karıştı! Okuna bakıp her birini doğru renge boya, adını söyle.', 'sembol · renk', g5, 'Soldan: SAĞ mavi, BAŞLAT turuncu, GERİ (aşağı) kırmızı, SOL sarı, İLERİ (yukarı) yeşil. Büyüğünüz kutulara adlarını yazabilir.'),
          B(6, 'Robi\'ye yeni bir düğme icat et! Kesik yuvarlağa çiz, ne işe yaradığını anlat.', 'tasarım · hayal gücü', g6, 'Ses, ışık, dans düğmesi… Fikir çocuğun. "Bu düğmeye basınca Robi tam olarak ne yapar?" diye sorup adım adım anlatmasını isteyin.')
        ];
      } },
    /* ---------- S3 · Önce Plan, Sonra BAŞLAT ---------- */
    { baslik: 'Önce Plan, Sonra BAŞLAT', emoji: '📋', kisa: 'planla, başlat', alt: 'Robi komutları sırayla hafızasına alır; ancak BAŞLAT\'a basınca yola çıkar',
      olustur() {
        /* 3 yaş: İLERİ / SAĞ */
        const p3 = [['I', '🍎'], ['S', '🍎']];
        const ik3 = { '0,0': '🍎', '1,1': '⚽' };
        const c3 = p3.map(p => ik3[son([0, 1], [p[0]]).join()]);
        dogrula(c3.join() === '🍎,⚽', 's3 3 yaş');
        let g3 = p3.map((p, i) => { const x = i * 86; let g = C.izgara({ x: x + 6, y: 6, sut: 2, sat: 2, hucre: 15, robot: { x: 0, y: 1 } }); g += em(x + 13.5, 13.5, '🍎', 9) + yuvarlak(x + 13.5, 13.5, 6.4) + em(x + 28.5, 28.5, '⚽', 9) + yuvarlak(x + 28.5, 28.5, 6.4); return g + C.okKart(p[0], x + 44, 12, 13) + C.okKart('B', x + 62, 12, 13, { boya: true }); }).join('') + `<line x1="86" y1="3" x2="86" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`;
        /* 4 yaş */
        const b4 = [0, 2], h4 = [1, 0], k4 = enKisa(b4, h4, 4, 3);
        dogrula(k4.length === 3, 's3 4 yaş uzunluk');
        let g4 = C.izgara({ x: 6, y: 5, sut: 4, sat: 3, hucre: 11, robot: { x: b4[0], y: b4[1] }, hedef: { x: h4[0], y: h4[1], ikon: 'cicek' } });
        g4 += T(60, 9, 'Plan:', 3, kz, { hiza: 'start' }) + boslar(3, 60, 13, 12, 2) + C.okKart('B', 104, 13, 12) + T(110, 34, 'en son', 2.6, '#64748b') + T(148, 19, 'Önce plan,', 3.2, '#475569') + T(148, 25, 'sonra BAŞLAT!', 3.2, '#f97316');
        /* 5 yaş */
        const b5 = [0, 3], h5 = [3, 1], e5 = [[1, 2], [2, 3]], k5 = enKisa(b5, h5, 5, 4, e5);
        dogrula(k5.length === 5, 's3 5 yaş ' + k5.length);
        let g5 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.5, robot: { x: 0, y: 3 }, hedef: { x: h5[0], y: h5[1], ikon: 'kupa' }, engeller: e5.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        g5 += boslar(5, 55, 3, 9, 1.6) + C.okKart('B', 108, 3, 9) + tik(58, 24, 'Planımı çizdim') + tik(58, 31, 'Parmağımla denedim') + tik(58, 38, 'BAŞLAT\'a bastım') + em(150, 30, '🤔', 11);
        /* 6 yaş */
        const b6 = [0, 3], h6 = [5, 0], e6 = [[1, 1], [3, 0], [3, 1], [3, 3], [5, 2]], k6 = enKisa(b6, h6, 7, 4, e6);
        dogrula(k6 && k6.length === 8 && yolDogru(b6, k6, h6, 7, 4, e6), 's3 6 yaş ' + (k6 && k6.length));
        let g6 = C.izgara({ x: 2, y: 3, sut: 7, sat: 4, hucre: 9.5, robot: { x: 0, y: 3 }, hedef: { x: h6[0], y: h6[1], ikon: 'roket' }, engeller: e6.map(e => ({ x: e[0], y: e[1], ikon: e[0] === 3 ? 'agac' : 'tas' })) });
        g6 += [0, 1, 2, 3, 4, 5, 6, 7].map(i => C.okKart('I', 72 + (i % 4) * 9.6, 3 + Math.floor(i / 4) * 12.5, 8, { bos: true })).join('') + C.okKart('B', 72 + 4 * 9.6 + 2, 9, 9);
        g6 += tik(72, 34, 'Plan') + tik(90, 34, 'Kontrol') + tik(116, 34, 'BAŞLAT') + T(145, 41, '8 kart + BAŞLAT', 2.5, '#64748b');
        return [
          B(3, 'Plan kartını oku, BAŞLAT\'ı turuncuya boya. Robi hangi resme varır? Yuvarlak içine al.', 'plan · BAŞLAT', g3, 'İLERİ (yukarı) planında elmaya, SAĞ planında topa varır. BAŞLAT\'a basmadan Robi kıpırdamaz.'),
          B(4, 'Robi\'yi çiçeğe götürecek planı kutulara çiz. BAŞLAT en sonda!', 'planlama · sıra', g4, `Örnek plan: ${adlar(k4)}, BAŞLAT. Başka bir sırayla da çiçeğe 3 kartta varılıyorsa doğrudur.`),
          B(5, 'Taşlardan kaçıp kupaya giden planı çiz; kontrol et, kutuları işaretle, sonra BAŞLAT!', 'planlama · kontrol', g5, `Örnek plan: ${adlar(k5)}, BAŞLAT. Taş karelerine girilmez. Önce parmakla denemek planı kontrol etmektir.`),
          B(6, 'Ağaç ve taşlardan kaçıp rokete giden 8 kartlık planı yaz, en sona BAŞLAT koy.', 'uzun plan · kontrol', g6, `Örnek plan: ${adlar(k6)}, BAŞLAT. Engelden geçmeyen başka 8 kartlık yol da doğrudur.`)
        ];
      } },
    /* ---------- S4 · BAŞLAT'ı Unutan Robi ---------- */
    { baslik: 'BAŞLAT\'ı Unutan Robi', emoji: '😴', kisa: 'hikâye kareleri', alt: 'Kartlar girildi ama BAŞLAT\'a basılmazsa ne olur? Robi beklemede kalır',
      olustur() {
        /* 3 yaş */
        let g3 = cer(4, 2, 80, 40) + kartlar(['I', 'S'], 10, 7, 9, 1.5) + `<g opacity=".35">${C.okKart('B', 31, 7, 9)}</g>` + T(36, 24, 'basılmadı', 2.6, '#94a3b8') + C.robot(62, 24, 22, { ifade: 'uz' }) + em(74, 9, '💤', 7);
        g3 += cer(88, 2, 80, 40) + kartlar(['I', 'S'], 94, 7, 9, 1.5) + C.okKart('B', 115, 7, 9) + em(120, 23, '👆', 7) + C.robot(150, 24, 22, {}) + hareket(138, 24) + em(162, 9, '🎉', 7);
        /* 4 yaş: karışık sıra */
        const kareler = [
          ['yürür', x => C.robot(x + 26, 18, 20, {}) + hareket(x + 15, 18) + C.ikon('yildiz', x + 44, 14, 9)],
          ['girer', x => kartlar(['I', 'I', 'S'], x + 8, 8, 10, 1.6) + em(x + 26, 26, '✋', 7)],
          ['basar', x => C.okKart('B', x + 20, 6, 13) + em(x + 31, 25, '👆', 8)]
        ];
        let g4 = kareler.map((k, i) => { const x = 3 + i * 56.3; return cer(x, 2, 53, 40) + k[1](x) + sayiKutu(x + 46, 35, 7); }).join('');
        /* 5 yaş */
        let g5 = cer(2, 2, 40, 40, 1) + kartlar(['I', 'S', 'I'], 6, 10, 9, 1.4) + em(22, 31, '✋', 7);
        g5 += cer(44, 2, 40, 40, 2) + C.robot(64, 22, 18, {}) + em(77, 10, '⏳', 6.5);
        g5 += cer(86, 2, 40, 40, 3) + C.robot(106, 24, 18, { ifade: 'uz' }) + em(118, 10, '💤', 6.5) + em(96, 10, '❓', 6);
        g5 += C.kutu(128, 2, 42, 40, { kesik: 1.1, dolgu: '#fff' }) + `<circle cx="132" cy="6" r="2.8" fill="#7c3aed"/>` + T(132, 7, '4', 2.8, '#fff') + T(149, 39.5, 'Robi\'yi uyandır!', 2.6, '#94a3b8');
        /* 6 yaş */
        const sat6 = [['I', 'S', 'S', 'B'], ['S', 'I', 'I'], ['I', 'I', 'S', 'B']];
        const ca = sat6.map(k => k.includes('B') ? son([0, 2], k) : null);
        sat6.forEach(k => dogrula(C.calistir([0, 2], yon(k)).every(p => p[0] >= 0 && p[1] >= 0 && p[0] < 3 && p[1] < 3), 's4 6 yaş içinde'));
        let g6 = sat6.map((k, i) => { const x = 3 + i * 56.3; return kartlar(k, x + 2, 1, 6.4, .8) + C.izgara({ x: x + 13, y: 12, sut: 3, sat: 3, hucre: 9.6, robot: { x: 0, y: 2 } }) + em(x + 48, 30, '💤', 5.5) + yuvarlak(x + 48, 30, 4.2); }).join('');
        const yer = p => `soldan ${p[0] + 1}., alttan ${3 - p[1]}. kare`;
        return [
          B(3, 'Hangi resimde Robi yola çıktı? O resmi yuvarlak içine al.', 'neden-sonuç · BAŞLAT', g3, 'Sağdaki resim: BAŞLAT\'a basıldı, Robi yürüdü. Soldakinde kartlar girildi ama BAŞLAT basılmadı; Robi uyuyor.'),
          B(4, 'Hikâyenin kareleri karıştı. Kutulara 1, 2, 3 yaz: hangisi önce oldu?', 'sıralama · algoritma', g4, 'Cevap: kartları girmek 1, BAŞLAT\'a basmak 2, Robi\'nin yürümesi 3. Yani soldan sağa: 3, 1, 2.'),
          B(5, 'Robi kodu aldı ama hiç kıpırdamadı! 4. kareye Robi\'yi uyandıracak şeyi çiz.', 'problem çözme · hikâye', g5, 'Cevap: BAŞLAT\'a basmak (turuncu düğme). Kartlar Robi\'nin hafızasına girer; BAŞLAT gelmeden çalışmaz.'),
          B(6, 'Hangi kod çalışır? BAŞLAT\'lı kodların yolunu çiz; BAŞLAT\'sız kodda 💤 yuvarlak içine al.', 'kod okuma · BAŞLAT', g6, `1. kod: ${yer(ca[0])} · 2. kodda BAŞLAT yok: Robi bekler 💤 · 3. kod: ${yer(ca[2])}. İLERİ (yukarı) çıkar.`)
        ];
      } },
    /* ---------- S5 · Robi'nin Hafızası ---------- */
    { baslik: 'Robi\'nin Hafızası', emoji: '🧠', kisa: 'kaç komut aldı?', alt: 'Bastığın her düğme Robi\'nin hafızasına bir kutu olarak girer',
      olustur() {
        const bulut = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h / 2)}" fill="#f5f3ff" stroke="#a78bfa" stroke-width=".6"/>`;
        /* 3 yaş */
        let g3 = [['I'], ['S', 'I']].map((k, i) => { const x = i * 86; return C.robot(x + 16, 26, 24, {}) + bulut(x + 30, 3, 28, 17) + kartlar(k, x + 33 + (2 - k.length) * 5.5, 5, 9.5, 1.5, { yazisiz: false }) + [0, 1, 2].map(j => `<circle cx="${x + 38 + j * 10}" cy="35" r="3.6" fill="#fff" stroke="${kz}" stroke-width=".55"/>`).join(''); }).join('') + `<line x1="86" y1="3" x2="86" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`;
        /* 4 yaş */
        const k4 = ['I', 'S', 'S'], y4 = C.calistir([0, 2], k4), s4 = y4[3];
        let g4 = C.izgara({ x: 6, y: 5, sut: 4, sat: 3, hucre: 11, robot: { x: 0, y: 2 }, hedef: { x: s4[0], y: s4[1], ikon: 'elma' }, yol: y4 });
        g4 += bulut(60, 5, 92, 26) + T(106, 11, 'Robi\'nin hafızası', 2.8, '#7c3aed') + boslar(3, 72, 13.5, 12, 3) + C.okKart('B', 123, 13.5, 12);
        /* 5 yaş: çok/az/eşit */
        const ciftler = [[['I', 'S', 'S'], ['I', 'I', 'S', 'G', 'S']], [['S', 'I', 'L', 'I'], ['I', 'S', 'I', 'S']]];
        let g5 = ciftler.map((c, i) => { const y = 2 + i * 21; return C.robot(8, y + 9, 13, {}) + kartlar(c[0], 16, y + 3, 6.6, .8) + `<circle cx="84" cy="${y + 9}" r="5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .8"/>` + C.robot(98, y + 9, 13, { renk: '#a78bfa' }) + kartlar(c[1], 106, y + 3, 6.6, .8); }).join('') + `<line x1="4" y1="22" x2="168" y2="22" stroke="#e2e8f0" stroke-width=".5"/>`;
        const n5 = ciftler.map(c => [c[0].length, c[1].length]);
        /* 6 yaş: hafızaya hangisi sığar */
        const bas6 = [0, 3], hed6 = [3, 1], e6 = [[1, 2], [2, 2]];
        const KA = ['S', 'S', 'S', 'S', 'I', 'I', 'L'], KB = ['S', 'S', 'S', 'I', 'I'];
        const hedef6 = son(bas6, KB);
        dogrula(yolDogru(bas6, KB, hedef6, 5, 4, e6) && yolDogru(bas6, KA, hedef6, 5, 4, e6), 's5 6 yaş iki kod hedefe varmalı');
        dogrula(enKisa(bas6, hedef6, 5, 4, e6).length === KB.length, 's5 6 yaş B en kısa');
        let g6 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.5, robot: { x: 0, y: 3 }, hedef: { x: hedef6[0], y: hedef6[1], ikon: 'hediye' }, engeller: e6.map(e => ({ x: e[0], y: e[1], ikon: 'tas' })) });
        g6 += T(56, 6.5, 'A', 3.4, '#1e3a8a', { hiza: 'start' }) + kartlar(KA, 61, 1.5, 6.6, .6) + `<circle cx="${61 + 7 * 7.2 + 4}" cy="5.5" r="3.6" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .8"/>`;
        g6 += T(56, 19.5, 'B', 3.4, '#1e3a8a', { hiza: 'start' }) + kartlar(KB, 61, 14.5, 6.6, .6) + `<circle cx="${61 + 7 * 7.2 + 4}" cy="18.5" r="3.6" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .8"/>`;
        g6 += bulut(56, 28, 112, 13) + T(62, 33.4, 'Hafıza:', 2.6, '#7c3aed', { hiza: 'start' }) + [0, 1, 2, 3, 4, 5].map(i => `<rect x="${80 + i * 10.5}" y="30" width="8.5" height="8.5" rx="1.2" fill="#fff" stroke="#a78bfa" stroke-width=".5"/>`).join('') + T(146, 37.4, '6 kutu', 2.6, '#7c3aed', { hiza: 'start' });
        return [
          B(3, 'Robi\'nin hafızasında kaç kart var? O kadar yuvarlağı boya.', 'sayma · bire bir', g3, 'Birinci Robi\'de 1, ikincide 2 kart var. Her düğmeye basış hafızaya bir kart ekler; BAŞLAT\'la hepsi çalışır.'),
          B(4, 'Robi elmaya bu yoldan gitti. Hafızasındaki kartları sırayla kutulara çiz.', 'yoldan koda', g4, `Cevap: ${adlar(k4)}, sonra BAŞLAT. Yolu parmakla izleyip her adımda bir kart söyleyin.`),
          B(5, 'Hafızaları karşılaştır: çok kartlı Robi\'yi yuvarlak içine al, eşitse ortaya = çiz.', 'çok-az-eşit · sayma', g5, `Cevap: 1. satırda ${n5[0][0]} ile ${n5[0][1]}: mor Robi\'de çok. 2. satırda ${n5[1][0]} ile ${n5[1][1]}: eşit (=). Toplama yapmadan kart kart eşleyin.`),
          B(6, 'Hafızada 6 kutu var. İki kod da hediyeye gider: hangisi sığar? Yuvarlak içine al.', 'verimlilik · karşılaştırma', g6, `Cevap: B (${KB.length} kart) sığar; A ${KA.length} kart, sığmaz. İkisi de hediyeye varır; daha kısa kod daha az hafıza ister. Yolları çizdirin.`)
        ];
      } },
    /* ---------- S6 · Kâğıt Kumandam ---------- */
    { baslik: 'Kâğıt Kumandam', emoji: '✂️', kisa: 'kes, yapıştır', alt: 'Aileyle: düğmeleri kes, kumandaya yapıştır; büyüğün robot olsun, sen komut ver',
      olustur() {
        const kum = (x, y, w, h) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="5" fill="#fff" stroke="${kz}" stroke-width=".7"/><circle cx="${f(x + w / 2)}" cy="${f(y + 3.4)}" r="1.1" fill="#f97316"/>`;
        const yer = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#cbd5e1" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
        const kesDug = (x, y, r, c) => C.kutu(x - r - 2, y - r - 2, 2 * r + 4, 2 * r + 4, { kesik: 1, dolgu: '#fff', rx: 1 }) + dug(x, y, r, c, { boya: true });
        /* 3 yaş */
        let g3 = kum(16, 2, 30, 40) + yer(31, 15, 7) + yer(31, 31, 7) + T(31, 24, 'yapıştır', 2.4, '#94a3b8');
        g3 += em(66, 22, '✂️', 7) + kesDug(92, 22, 9, 'B') + kesDug(124, 22, 9, 'I') + T(92, 40, 'BAŞLAT', 2.8) + T(124, 40, 'İLERİ', 2.8) + em(154, 22, '🖍️', 8);
        /* 4 yaş */
        let g4 = kum(4, 2, 40, 40) + yer(24, 10, 4.6) + yer(24, 34, 4.6) + yer(12, 22, 4.6) + yer(36, 22, 4.6) + yer(24, 22, 4.6);
        g4 += em(52, 22, '✂️', 6) + ['I', 'G', 'L', 'S', 'B'].map((c, i) => kesDug(70 + i * 21, 20, 7.2, c) + T(70 + i * 21, 37, AD[c], 2.6)).join('');
        /* 5 yaş */
        let g5 = C.kutu(2, 2, 168, 15, { dolgu: '#f5f3ff', cizgi: '#c4b5fd' }) + T(5, 7.4, 'Program', 2.6, '#7c3aed', { hiza: 'start' }) + T(5, 11.4, 'şeridi', 2.6, '#7c3aed', { hiza: 'start' }) + [0, 1, 2, 3, 4].map(i => `<rect x="${24 + i * 13}" y="4" width="11" height="11" rx="1.6" fill="#fff" stroke="#a78bfa" stroke-width=".5" stroke-dasharray="1.2 .8"/>`).join('') + C.okKart('B', 92, 4, 8.6, { yazisiz: true }) + T(130, 11, 'kartları yapıştır', 2.6, '#7c3aed');
        g5 += em(8, 30, '✂️', 6) + ['I', 'I', 'G', 'S', 'L', 'I', 'S'].map((c, i) => C.kutu(16 + i * 15, 20.5, 13, 21, { kesik: .9, dolgu: '#fff', rx: 1 }) + C.okKart(c, 17.4 + i * 15, 22, 10.2)).join('') + em(140, 30, '🧑', 9) + T(150, 31.4, '= robot', 2.8, '#475569', { hiza: 'start' });
        /* 6 yaş */
        const gorev = [['🍳', 'Mutfağa git'], ['🛏️', 'Yatağına git'], ['🧸', 'Oyuncağını getir']];
        let g6 = gorev.map((g, i) => { const x = 2 + i * 56.5; return C.kutu(x, 2, 53, 40, { kesik: 1, dolgu: '#fff' }) + em(x + 9, 10, g[0], 9) + T(x + 18, 11.2, g[1], 3, kz, { hiza: 'start' }) + [0, 1, 2, 3, 4].map(j => `<rect x="${f(x + 3 + j * 8.6)}" y="20" width="7.4" height="7.4" rx="1" fill="#fff" stroke="#94a3b8" stroke-width=".45" stroke-dasharray="1.1 .8"/>`).join('') + C.okKart('B', x + 46, 19.6, 6.2, { yazisiz: true }) + T(x + 26.5, 37, 'kodu yaz, büyüğün yürüsün', 2.4, '#64748b'); }).join('');
        return [
          B(3, 'Düğmeleri boya ve kumandaya yapıştır. BAŞLAT\'a basınca büyüğün yürüsün!', 'el becerisi · oyun', g3, 'Makası bir büyük kullansın. Oyun: çocuk İLERİ (yukarı) düğmesine basar; siz ancak BAŞLAT\'a basılınca bir adım atarsınız.'),
          B(4, 'Beş düğmeyi boya ve kes. Kumandada doğru yerine yapıştır: BAŞLAT ortaya!', 'konum · eşleme', g4, 'Makası bir büyük kullansın. Yukarıya İLERİ (yukarı), aşağıya GERİ (aşağı), sola SOL, sağa SAĞ, ortaya BAŞLAT.'),
          B(5, 'Kartları kes, şeride diz, BAŞLAT\'a bas: büyüğün robot olup kodu yürüsün!', 'program yazma · oyun', g5, 'Makası bir büyük kullansın. Ebeveyn kodu adım adım yürür; yanlış çıkarsa kart değiştirip yeniden deneyin.'),
          B(6, 'Görev kartlarını kes. Her görevin kodunu kutulara çiz; büyüğün robot gibi yürüsün.', 'gerçek hayatta kodlama', g6, 'Makası bir büyük kullansın. Önce yolu birlikte yürüyün, sonra kodu yazsın. Bir adım = bir büyük adım; dönüşlerde yerinizde dönün.')
        ];
      } }
  ]
};

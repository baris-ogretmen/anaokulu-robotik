'use strict';
/* Konu 2 · Sağım nerede, solum nerede? — mavi bileklik = sağ, sarı bileklik = sol (Sürüm 16 konu modülü) */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k02 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const halka = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const SARI = '#facc15', MAVI = '#2563eb';
const renkNokta = (x, y, r, c) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${c}" stroke="#0f172a" stroke-width=".35"/>`;

/* ---- El: yan 'L'|'R', gorunum 'sirt' (tırnaklı, elin üstü) | 'avuc' (çizgili). Parmaklar yukarı, bilek aşağıda. ----
   Sırttan bakınca sol elin başparmağı sağda; avuçtan bakınca sol elin başparmağı solda. */
function el(x, y, s, yan, gorunum, o) {
  o = o || {}; const k = s / 30, c = '#0f172a';
  const basSagda = (yan === 'L' && gorunum === 'sirt') || (yan === 'R' && gorunum === 'avuc');
  const parm = [[-6.6, -16], [-3, -18.4], [.6, -18], [4.1, -15.4]].map(([px, py]) => `<rect x="${px - 1.6}" y="${py}" width="3.4" height="${-py - 2}" rx="1.7" fill="#fff" stroke="${c}" stroke-width=".7"/>` + (gorunum === 'sirt' ? `<path d="M${px - .7},${py + 1.9} q.9,-1.2 1.8,0" fill="none" stroke="${c}" stroke-width=".45"/>` : '')).join('');
  const avuc = `<path d="M-8,-4 C-8.4,4 -7,8 -5,10 L5,10 C7,8 8,4 7.8,-4 C7.8,-6 6,-7 4,-7 L-6,-7 C-7.4,-7 -8,-6 -8,-4Z" fill="#fff" stroke="${c}" stroke-width=".8"/>`;
  const bas = `<path d="M7,1 C10,-1 12.6,-5 13.6,-7.4 C14.4,-9 16.4,-8.2 15.8,-6.4 C14.8,-2.6 12,3 8,6" fill="#fff" stroke="${c}" stroke-width=".75" stroke-linejoin="round"/>` + (gorunum === 'sirt' ? `<path d="M13.8,-6.6 q1,-.8 1.6,.2" fill="none" stroke="${c}" stroke-width=".4"/>` : '');
  const cizgi = gorunum === 'avuc' ? `<path d="M-6,0 C-2,-2 2,-1 6,-3 M-6,4 C-2,2 1,3 4,1 M-1,9 C-2,5 0,1 3,-1" fill="none" stroke="#94a3b8" stroke-width=".5"/>` : '';
  const bilek = `<rect x="-5.6" y="10" width="11" height="4.4" rx="1" fill="${o.bileklik || '#fff'}" stroke="${c}" stroke-width=".7"/><path d="M-4.4,14.4 v3.4 M4.2,14.4 v3.4" stroke="${c}" stroke-width=".7"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(basSagda ? k : -k)},${f(k)})">${parm}${avuc}${bas}${cizgi}${bilek}</g>`;
}
/* Ayak (üstten): yan 'R' → başparmak solda */
function ayak(x, y, s, yan, o) {
  o = o || {}; const k = s / 20, c = '#0f172a', sag = yan === 'R';
  const g = `<path d="M0,-6 C5,-6 5.6,1 4.4,5 C3.4,8 -3.4,8 -4.4,5 C-5.6,1 -5,-6 0,-6Z" fill="#fff" stroke="${c}" stroke-width=".7"/>` + [[-3.2, -8.2, 1.7], [-.7, -9.4, 1.2], [1.4, -9.2, 1.05], [3.1, -8.3, .9], [4.4, -6.9, .75]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="#fff" stroke="${c}" stroke-width=".55"/>`).join('') + `<rect x="-3.8" y="7.6" width="7.6" height="2.8" rx="1" fill="${o.bileklik || '#fff'}" stroke="${c}" stroke-width=".6"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(sag ? k : -k)},${f(k)})">${g}</g>`;
}
/* Eldiven (elin üstünden görünüm): sol eldivenin başparmağı sağda */
const DESEN = {
  yildiz: (c) => `<path d="M0,-3.4 L1,-1 L3.4,-1 L1.4,.6 L2.2,3 L0,1.6 L-2.2,3 L-1.4,.6 L-3.4,-1 L-1,-1Z" fill="${c || '#fde047'}" stroke="#0f172a" stroke-width=".35"/>`,
  cizgi: (c) => `<path d="M-5.6,-4 h11 M-6,0 h12 M-6,4 h12" stroke="${c || '#ef4444'}" stroke-width="1.3"/>`,
  nokta: (c) => [[-3, -3], [2.6, -2.4], [-2.4, 2.4], [3, 3]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="1.2" fill="${c || '#22c55e'}"/>`).join(''),
  kalp: (c) => `<path d="M0,3 C-5,-.4 -3.6,-4.6 0,-2 C3.6,-4.6 5,-.4 0,3Z" fill="${c || '#f472b6'}" stroke="#0f172a" stroke-width=".3"/>`
};
function eldiven(x, y, s, yan, desen) {
  const k = s / 20, c = '#0f172a', basSagda = yan === 'L';
  const g = `<path d="M-7,6 L-7,-4 C-7,-11 6,-11 6,-4 L6,-1 C8,-3 10.4,-2.6 10,0 C9.6,2 8,3.6 6,5 L6,6Z" fill="#fff" stroke="${c}" stroke-width=".8" stroke-linejoin="round"/><rect x="-7.6" y="6" width="14.2" height="4" rx="1" fill="#fff" stroke="${c}" stroke-width=".7"/><g transform="translate(-.6,-2)">${DESEN[desen]()}</g>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(basSagda ? k : -k)},${f(k)})">${g}</g>`;
}
/* Ayakkabı (üstten): sağ ayakkabının iç (başparmak) tarafı solda şişkin */
function ayakkabi(x, y, s, yan) {
  const k = s / 20, c = '#0f172a', sag = yan === 'R';
  const g = `<path d="M-1.6,-9.6 C-4,-9.6 -5,-7 -5,-4 L-4.6,5 C-4.4,8.6 -2.6,9.8 -.4,9.8 C2,9.8 3.6,8.4 3.8,5 C4,1.6 5.2,-1.6 4.8,-4.4 C4.4,-7.6 1.4,-9.6 -1.6,-9.6Z" fill="#fff" stroke="${c}" stroke-width=".8"/><path d="M-3.4,-1.6 C-2,-2.6 1.2,-2.4 2.8,-1.2 L2.4,4.6 C1,5.6 -2,5.6 -3.2,4.6Z" fill="#fff" stroke="${c}" stroke-width=".55"/><path d="M-2.8,0.4 h5 M-2.8,2.2 h5 M-2.8,4 h4.6" stroke="${c}" stroke-width=".45"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(sag ? k : -k)},${f(k)})">${g}</g>`;
}
/* Kelebek: kanat konturu (sol kanat; sağ için ayna) */
const kanat = (cx, cy, s, sag) => `<g transform="translate(${f(cx)},${f(cy)}) scale(${f(sag ? s : -s)},${f(s)})"><path d="M1,-1 C6,-14 22,-16 22,-4 C22,2 12,2 8,1 C14,4 18,12 10,15 C5,16 2,9 1,3Z" fill="#fff" stroke="#0f172a" stroke-width="${f(.7 / s)}"/></g>`;
const govde = (cx, cy, s) => `<ellipse cx="${f(cx)}" cy="${f(cy + 1 * s)}" rx="${f(1.6 * s)}" ry="${f(10 * s)}" fill="#7c3aed" stroke="#0f172a" stroke-width=".4"/><path d="M${f(cx - .6)},${f(cy - 8.4 * s)} q-2,-4 -4,-4.4 M${f(cx + .6)},${f(cy - 8.4 * s)} q2,-4 4,-4.4" fill="none" stroke="#0f172a" stroke-width=".5"/>`;
/* Lokomotif: yon 1 sağa gider (burun sağda) */
function lokomotif(x, y, s, yon) {
  const k = s / 20, c = '#0f172a';
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k * yon)},${f(k)})"><rect x="-9" y="-10" width="8" height="12" rx="1" fill="#fff" stroke="${c}" stroke-width=".8"/><rect x="-7.6" y="-8" width="5" height="4" fill="#bae6fd" stroke="${c}" stroke-width=".5"/><rect x="-1" y="-5" width="10" height="7" rx="1" fill="#fff" stroke="${c}" stroke-width=".8"/><rect x="3" y="-9.6" width="3" height="4.6" fill="#fff" stroke="${c}" stroke-width=".7"/><path d="M9,2 L12,4 L9,-1Z" fill="#fff" stroke="${c}" stroke-width=".6"/><circle cx="4.6" cy="-12.4" r="1.6" fill="#e2e8f0"/><circle cx="2" cy="-15" r="1.2" fill="#e2e8f0"/><circle cx="-6" cy="4.4" r="2.4" fill="#334155" stroke="${c}" stroke-width=".5"/><circle cx="4" cy="4.4" r="2.4" fill="#334155" stroke="${c}" stroke-width=".5"/></g>`;
}
function vagon(x, y, w, h, ic) { return `<rect x="${f(x - w / 2)}" y="${f(y - h / 2)}" width="${f(w)}" height="${f(h)}" rx="1.4" fill="#fff" stroke="#0f172a" stroke-width=".7"/><circle cx="${f(x - w * .28)}" cy="${f(y + h / 2 + 1.6)}" r="2" fill="#fff" stroke="#0f172a" stroke-width=".6"/><circle cx="${f(x + w * .28)}" cy="${f(y + h / 2 + 1.6)}" r="2" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + (ic || ''); }
const kanca = (x1, x2, y) => `<line x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}" stroke="#0f172a" stroke-width=".8"/>`;

module.exports = {
  kopru: 'Önümüzü, arkamızı; İLERİ (yukarı) ve GERİ (aşağı) yönlerini öğrendik → bu hafta sağımızı (mavi) ve solumuzu (sarı) tanıyoruz → sonra ok kartlarıyla yol bulacağız.',
  sayfalar: [
    /* 1 · Bileklik Boyama */
    {
      baslik: 'Bileklik Boyama', emoji: '💙', kisa: 'sağ mavi, sol sarı', alt: 'Sağ bileğimize mavi, sol bileğimize sarı bileklik takıyoruz.',
      olustur() {
        const g3 = el(56, 20, 36, 'L', 'sirt') + yz(56, 42.4, 'SOL', { boy: 3.4 }) + renkNokta(44, 41.2, 2, SARI) + el(116, 20, 36, 'R', 'sirt') + yz(116, 42.4, 'SAĞ', { boy: 3.4 }) + renkNokta(104, 41.2, 2, MAVI);
        const g4 = el(24, 19, 30, 'L', 'sirt') + el(62, 19, 30, 'R', 'sirt') + Z.ayrac(86) + ayak(112, 22, 30, 'L') + ayak(148, 22, 30, 'R') + etk(43, 42.4, 'ellerim', { boy: 2.8 }) + etk(130, 42.4, 'ayaklarım', { boy: 2.8 });
        const s5 = ['R', 'L', 'L', 'R', 'L'];
        let g5 = ''; s5.forEach((y, i) => { g5 += el(18 + i * 34, 21, 30, y, 'sirt') + yz(18 + i * 34, 42.6, String(i + 1), { boy: 2.6, renk: '#94a3b8' }); });
        const s6 = [['L', 'avuc'], ['R', 'sirt'], ['R', 'avuc'], ['L', 'sirt']];
        let g6 = ''; s6.forEach(([y, v], i) => { g6 += el(16 + i * 32, 21, 30, y, v) + yz(16 + i * 32, 42.6, String(i + 1), { boy: 2.6, renk: '#94a3b8' }); });
        g6 += C.kutu(135, 6, 34, 32, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + etk(152, 13, 'tırnak görünür:', { boy: 2.5 }) + etk(152, 17.4, 'elin üstü', { boy: 2.5 }) + etk(152, 26, 'çizgi görünür:', { boy: 2.5 }) + etk(152, 30.4, 'avuç içi', { boy: 2.5 });
        const yaz = a => a.map((y, i) => (i + 1) + (y === 'R' || y[0] === 'R' ? ' sağ' : ' sol')).join(', ');
        return [
          B(3, 'Sağ bilekliği maviye, sol bilekliği sarıya boya.', 'sağ-sol · boyama', g3, 'Ellerini resmin üstüne koysun: sağ eli sağdaki ele denk gelir. Gün içinde "Mavi bileklikli elini kaldır!" deyin.'),
          B(4, 'Ellerini ve ayaklarını resimlerin üstüne koy. Sağdakilerin bandını maviye, soldakileri sarıya boya.', 'sağ-sol · beden', g4, 'Sağ el ve sağ ayak mavi, sol el ve sol ayak sarı. Başparmak içe bakar: iki el yan yana iken başparmaklar birbirine yakındır.'),
          B(5, 'Eller karışmış! Her elin sağ mı sol mu olduğunu bul; bilekliğini doğru renge boya.', 'sağ-sol · ayırt etme', g5, 'Cevap: ' + yaz(s5) + '. İpucu: elini resmin üstüne koyup başparmak yerini karşılaştırsın.'),
          B(6, 'Kimi elin avucu, kiminin üstü görünüyor. Sağ elleri maviye, sol elleri sarıya boya.', 'sağ-sol · bakış açısı', g6, 'Cevap: 1 sol (avuç), 2 sağ (üst), 3 sağ (avuç), 4 sol (üst). Elini çevirince başparmak öbür yana geçer; deneyerek bulsun.')
        ];
      }
    },
    /* 2 · Ayna Kelebek */
    {
      baslik: 'Ayna Kelebek', emoji: '🦋', kisa: 'simetri tamamla', alt: 'Kelebeğin sol kanadı neyse, sağ kanadı da onun aynasıdır.',
      olustur() {
        // 3 yaş
        const cx = 86, cy = 22, s = 1.35;
        let g3 = kanat(cx, cy, s, false) + kanat(cx, cy, s, true) + govde(cx, cy, 1.4);
        [[-13, -7, MAVI], [-12, 9, SARI]].forEach(([dx, dy, c]) => { g3 += renkNokta(cx + dx * s, cy + dy * s, 4, c) + halka(cx - dx * s, cy + dy * s, 4); });
        g3 += `<line x1="${cx}" y1="1" x2="${cx}" y2="43" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1.4 1"/>`;
        // 4 yaş: yarım resimler
        const yarim = (x, y, d) => `<g transform="translate(${f(x)},${f(y)})"><path d="${d}" fill="#fff" stroke="#0f172a" stroke-width=".8" stroke-linejoin="round"/></g><g transform="translate(${f(x)},${f(y)}) scale(-1,1)">${C.kesik(d, { kalin: .8 })}</g><line x1="${f(x)}" y1="${f(y - 18)}" x2="${f(x)}" y2="${f(y + 18)}" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.2 1"/>`;
        let g4 = yarim(30, 23, 'M0,14 C-10,6 -16,-2 -14,-8 C-12,-14 -4,-14 0,-8') + yarim(86, 23, 'M0,-17 L-7,-8 L-4,-8 L-10,0 L-6,0 L-13,9 L-2,9 L-2,16 L0,16') + yarim(142, 23, 'M0,-14 L-14,-2 L-10,-2 L-10,14 L0,14');
        // 5 yaş: kanat ızgarası 3×4, sol dolu
        const hu5 = 8.6, X5 = 86, Y5 = 5;
        const desen5 = [[0, 0, MAVI], [2, 0, SARI], [1, 1, SARI], [0, 2, MAVI], [2, 3, MAVI], [1, 3, SARI]]; // [sütun (dıştan içe 0..2), satır, renk]
        let g5 = '';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) {
          const sol = X5 - 2 - (3 - c) * hu5, sag = X5 + 2 + (2 - c) * hu5; const d = desen5.find(q => q[0] === c && q[1] === r);
          g5 += `<rect x="${f(sol)}" y="${f(Y5 + r * hu5)}" width="${hu5}" height="${hu5}" fill="${d ? d[2] : '#fff'}" stroke="#64748b" stroke-width=".35"/><rect x="${f(sag)}" y="${f(Y5 + r * hu5)}" width="${hu5}" height="${hu5}" fill="#fff" stroke="#64748b" stroke-width=".35"/>`;
        }
        g5 += govde(X5, 22, 1.7) + em(X5 - 50, 22, '🦋', 9) + yz(X5 + 50, 23, '?', { boy: 7, renk: '#7c3aed' });
        // 6 yaş: ayna çizgili 4×4, oklar
        const hu6 = 8.6, X6 = 86, Y6 = 4.5;
        const sol6 = [[0, 0, 'L'], [2, 1, 'I'], [1, 2, 'L'], [3, 3, 'G'], [0, 3, 'S']]; // [sütun soldan, satır, ok]
        const ayna = { L: 'S', S: 'L', I: 'I', G: 'G' };
        let g6 = '';
        for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) { g6 += `<rect x="${f(X6 - 2 - 4 * hu6 + c * hu6)}" y="${f(Y6 + r * hu6)}" width="${hu6}" height="${hu6}" fill="#fff" stroke="#64748b" stroke-width=".35"/><rect x="${f(X6 + 2 + c * hu6)}" y="${f(Y6 + r * hu6)}" width="${hu6}" height="${hu6}" fill="#fff" stroke="#64748b" stroke-width=".35"/>`; }
        sol6.forEach(([c, r, o]) => { g6 += C.okKart(o, X6 - 2 - 4 * hu6 + c * hu6 + .8, Y6 + r * hu6 + .8, hu6 - 1.6, { yazisiz: true }); });
        g6 += `<line x1="${X6}" y1="1.5" x2="${X6}" y2="42.5" stroke="#7c3aed" stroke-width=".7" stroke-dasharray="1.6 1"/>` + etk(X6, 42.9, '', {});
        g6 += etk(22, 14, 'mor kesik çizgi', { boy: 2.6, renk: '#7c3aed' }) + etk(22, 18.6, '= ayna', { boy: 2.8, renk: '#7c3aed' }) + etk(152, 16, 'SOL ok', { boy: 2.6 }) + etk(152, 20.6, 'aynada ne olur?', { boy: 2.6 });
        const cev6 = sol6.map(([c, r, o]) => [3 - c, r, ayna[o]]);
        kontrol(cev6.find(q => q[1] === 0)[2] === 'S' && cev6.find(q => q[1] === 0)[0] === 3, 'ayna 6 yaş');
        return [
          B(3, 'Kelebeğin sol kanadındaki beneklerin aynısını sağ kanatta aynı renge boya.', 'simetri · renk', g3, 'Mavi benek sağda da mavi, sarı benek sağda da sarı olmalı. Kâğıdı ortadan katlayıp kelebeğin iki kanadını karşılaştırın.'),
          B(4, 'Resimlerin yarısı kayıp! Kesik çizgilerin üzerinden geçerek öbür yarıyı tamamla.', 'simetri · ince motor', g4, 'Kalp, ağaç ve ev: sol yarıyı aynada görür gibi sağa tamamlasın. Kalemi kesik çizgiden ayırmamaya çalışsın.'),
          B(5, 'Sol kanattaki renkli kareleri sağ kanatta aynada görür gibi boya.', 'simetri · uzamsal', g5, 'Gövdeye bitişik kareler gövdeye bitişik, en dıştakiler en dışta kalır. Ayna ile kontrol edebilirsiniz.'),
          B(6, 'Ayna çizgisinin sağına sol tarafın aynasını çiz. Dikkat: SOL ok aynada neye döner?', 'simetri · yön', g6, 'Aynada SOL ok SAĞ oka, SAĞ ok SOL oka döner; İLERİ (yukarı) ve GERİ (aşağı) oklar aynı kalır. Her ok çizgiye aynı uzaklıkta olmalı.')
        ];
      }
    },
    /* 3 · Ağacın Sağı, Ağacın Solu */
    {
      baslik: 'Ağacın Sağı, Ağacın Solu', emoji: '🌳', kisa: 'konuma göre bul', alt: 'Kâğıtta ağaca bak: sağ eline yakın taraf sağı, sol eline yakın taraf solu.',
      olustur() {
        const zemin = `<path d="M2,38 H170" stroke="#86efac" stroke-width="1.2"/>`;
        const g3 = zemin + C.ikon('agac', 86, 21, 34, {}) + C.ikon('kedi', 36, 28, 22, { boya: true }) + C.ikon('kus', 136, 28, 22, { boya: true }) + C.okKart('L', 54, 32, 9, { yazisiz: true }) + C.okKart('S', 109, 32, 9, { yazisiz: true });
        // 4 yaş: say ve karşılaştır
        const g4 = zemin + C.ikon('agac', 86, 20, 30, {}) + ['top', 'elma', 'kalp'].map((ik, i) => C.ikon(ik, 14 + i * 18, 30, 13, { boya: true })).join('') + ['cicek', 'kopek'].map((ik, i) => C.ikon(ik, 116 + i * 20, 30, 13, { boya: true })).join('')
          + etk(32, 8, 'solunda:', { boy: 2.8 }) + C.kutu(48, 3, 9, 8, { kesik: .9 }) + etk(124, 8, 'sağında:', { boy: 2.8 }) + C.kutu(140, 3, 9, 8, { kesik: .9 });
        // 5 yaş: iki ölçüt
        const sira5 = [['kedi', 0], ['agac', 1], ['top', 0], ['kopek', 0], ['ev', 1], ['kus', 0]];
        let g5 = zemin; sira5.forEach(([ik, buyuk], i) => { const x = 14 + i * 28.8; g5 += C.ikon(ik, x, buyuk ? 22 : 29, buyuk ? 30 : 14, { boya: !buyuk }); });
        kontrol(sira5.findIndex(q => q[0] === 'agac') < 2 && sira5.findIndex(q => q[0] === 'ev') === 4, 'sahne 5 yaş');
        // 6 yaş: ağaçtan kartlarla git
        const hu = 13, X = 3, Y = 3;
        const hucre6 = ['balik', 'elma', 'kedi', 'agac', 'top', 'yildiz', 'kus'];
        let g6 = C.izgara({ x: X, y: Y, sut: 7, sat: 1, hucre: hu, ikonlar: hucre6.map((ik, c) => ({ x: c, y: 0, ikon: ik, boya: ik !== 'agac', boy: ik === 'agac' ? .85 : .66 })) });
        const bilmece = [[['S', 'S'], 'maviye boya'], [['L'], 'sarıya boya'], [['L', 'L', 'L'], 'yuvarla']];
        const cev = bilmece.map(([k]) => hucre6[C.calistir([3, 0], k).pop()[0]]);
        kontrol(cev.join() === 'yildiz,kedi,balik', '6 yaş bilmece');
        bilmece.forEach(([k, t], i) => { const x = 98 + 0; const y = 4 + i * 13.4; g6 += C.kutu(96, y - 1, 74, 12, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + C.ikon('agac', 101, y + 5, 7, {}) + k.map((c, j) => C.okKart(c, 107 + j * 9.4, y + .6, 8.4, { yazisiz: true })).join('') + etk(168, y + 6, '→ ' + t, { boy: 2.6, hiza: 'end' }); });
        return [
          B(3, 'Ağacın sağındaki hayvanı maviye, solundaki hayvanı sarıya boya.', 'sağ-sol · konum', g3, 'Cevap: kuş sağda (mavi), kedi solda (sarı). Sağ bilekliği mavi olan eli sağdaki hayvana koysun.'),
          B(4, 'Ağacın solunda kaç şey var, sağında kaç şey var? Say, kutulara yaz. Hangi tarafta çok?', 'sağ-sol · sayma', g4, 'Cevap: solunda 3 (top, elma, kalp), sağında 2 (çiçek, köpek). Sol taraf çok. Toplama yok, yalnız say ve karşılaştır.'),
          B(5, 'Ağacın sağında ve evin solunda olanları yuvarla. Evin sağındakini maviye boya.', 'iki ölçüt · konum', g5, 'Cevap: ağacın sağında ve evin solunda top ile köpek var. Evin sağında kuş (mavi). Kedi ağacın solunda kalır.'),
          B(6, 'Ağaçtan başla, kartlar kadar sağa ya da sola git. Vardığın resme kartın yanındaki işi yap.', 'konum · kod okuma', g6, 'Cevap: SAĞ, SAĞ → yıldız (mavi); SOL → kedi (sarı); SOL, SOL, SOL → balık (yuvarlak). Her kartta bir kare git.')
        ];
      }
    },
    /* 4 · Eşini Bul: Sağ-Sol */
    {
      baslik: 'Eşini Bul: Sağ-Sol', emoji: '🧤', kisa: 'sağ-sol eşleri', alt: 'Eldiven, çorap, ayakkabı: her eşin biri sağ, biri sol olur.',
      olustur() {
        // 3 yaş: desen eşleme
        const g3 = eldiven(36, 21, 34, 'L', 'yildiz') + yz(86, 24, '?', { boy: 8, renk: '#0d9488' }) + eldiven(120, 21, 28, 'R', 'cizgi') + halka(120, 21, 15) + eldiven(154, 21, 28, 'R', 'yildiz') + halka(154, 21, 15);
        // 4 yaş: sol üst sıra ↔ sağ alt sıra
        const ust = ['yildiz', 'kalp', 'nokta'], alt = ['nokta', 'yildiz', 'kalp'];
        let g4 = ''; ust.forEach((d, i) => { const x = 30 + i * 56; g4 += eldiven(x, 9.5, 17, 'L', d) + Z.nokta(x, 19.5); });
        alt.forEach((d, i) => { const x = 30 + i * 56; g4 += Z.nokta(x, 25.5) + eldiven(x, 35, 17, 'R', d); });
        // 5 yaş: ayakkabılar sağ mı sol mu
        const a5 = ['L', 'R', 'R', 'L', 'R', 'L'];
        let g5 = ''; a5.forEach((y, i) => { g5 += ayakkabi(16 + i * 28, 19, 30, y) + yz(16 + i * 28, 42.6, String(i + 1), { boy: 2.6, renk: '#94a3b8' }); });
        // 6 yaş: eşi olmayanı bul
        const e6 = [['R', 'nokta'], ['L', 'cizgi'], ['L', 'yildiz'], ['L', 'nokta'], ['L', 'cizgi'], ['R', 'yildiz'], ['R', 'cizgi']];
        let g6 = ''; e6.forEach(([y, d], i) => { g6 += eldiven(14 + i * 24, 18, 22, y, d) + yz(14 + i * 24, 40, String(i + 1), { boy: 2.6, renk: '#94a3b8' }); });
        const say = {}; e6.forEach(([y, d]) => { say[d] = say[d] || { L: 0, R: 0 }; say[d][y]++; });
        kontrol(say.cizgi.L === 2 && say.cizgi.R === 1 && say.nokta.L === 1 && say.yildiz.R === 1, 'eldiven 6 yaş');
        const yaz5 = a5.map((y, i) => (i + 1) + (y === 'R' ? ' sağ' : ' sol')).join(', ');
        return [
          B(3, 'Eldivenin eşi hangisi? Aynı desenli olanı yuvarla.', 'eşleme · desen', g3, 'Cevap: yıldızlı eldiven. Eşler aynı desenlidir; biri sol, biri sağ ele takılır. Evde çorapları birlikte eşleyin.'),
          B(4, 'Üstteki sol eldivenleri alttaki eşleriyle çizgiyle birleştir.', 'eşleme · sağ-sol', g4, 'Cevap: yıldız–yıldız, kalp–kalp, nokta–nokta. Eşler yan yana konunca başparmaklar birbirine bakar.'),
          B(5, 'Ayakkabılar karışmış. Sağ ayakkabıları maviye, sol ayakkabıları sarıya boya.', 'sağ-sol · ayırt etme', g5, 'Cevap: ' + yaz5 + '. İpucu: ayağını üstüne koysun; ayakkabının şişkin tarafı başparmak tarafıdır.'),
          B(6, 'Eldivenlerin eşlerini çizgiyle birleştir. Hangi eldiven eşsiz kaldı? Sağ mı, sol mu?', 'eşleme · iki ölçüt', g6, 'Eşler: 1–4 (nokta), 3–6 (yıldız), 7 ile 2 ya da 5 (çizgili). Bir çizgili sol eldiven eşsiz kalır: iki sol eş olmaz!')
        ];
      }
    },
    /* 5 · Sağ-Sol Treni */
    {
      baslik: 'Sağ-Sol Treni', emoji: '🚂', kisa: 'vagon sırası', alt: 'Treni soldan ya da sağdan sayınca vagonların sırası değişir.',
      olustur() {
        // 3 yaş: Robi iki vagon çekiyor
        let g3 = vagon(36, 24, 40, 22) + kanca(56, 72, 30) + vagon(92, 24, 40, 22) + kanca(112, 126, 30) + C.robot(142, 24, 30, {}) + `<path d="M2,40 H170" stroke="#94a3b8" stroke-width=".8"/>`;
        // 4 yaş: dört vagon, hayvanlar
        const h4 = ['tavsan', 'kedi', 'kopek', 'kus'];
        let g4 = `<path d="M2,38 H170" stroke="#94a3b8" stroke-width=".8"/>`;
        h4.forEach((ik, i) => { const x = 20 + i * 34; g4 += vagon(x, 23, 28, 20, C.ikon(ik, x, 23, 15, { boya: ik !== 'kedi' })) + (i < 3 ? kanca(x + 14, x + 20, 28) : ''); });
        g4 += kanca(148, 152, 28) + lokomotif(160, 26, 20, 1);
        // 5 yaş: iki tren, iki yön
        const tren5 = (y, yon) => { let g = ''; const xs = yon > 0 ? [28, 50, 72] : [44, 66, 88]; xs.forEach((x, i) => { g += vagon(x, y, 18, 10) + (i < 2 ? kanca(x + 9, x + 13, y + 2) : ''); }); g += yon > 0 ? kanca(81, 88, y + 2) + lokomotif(97, y + 1, 15, 1) : kanca(28, 35, y + 2) + lokomotif(23, y + 1, 15, -1); return g; };
        let g5 = yz(6, 12, 'A', { boy: 3.4, renk: '#5b21b6', hiza: 'start' }) + tren5(10, 1) + yz(6, 33, 'B', { boy: 3.4, renk: '#5b21b6', hiza: 'start' }) + tren5(31, -1);
        g5 += C.okKart('L', 124, 2.5, 10, { boya: true }) + C.okKart('S', 146, 2.5, 10, { boya: true }) + C.okKart('L', 124, 24, 10, { boya: true }) + C.okKart('S', 146, 24, 10, { boya: true });
        // 6 yaş: altı vagon, soldan/sağdan
        const h6 = ['elma', 'top', 'yildiz', 'kalp', 'cicek', 'balik'];
        let g6 = `<path d="M2,29 H170" stroke="#94a3b8" stroke-width=".8"/>`;
        h6.forEach((ik, i) => { const x = 13 + i * 23.4; g6 += vagon(x, 17.5, 20, 15, C.ikon(ik, x, 17.5, 10.5, { boya: true })) + (i < 5 ? kanca(x + 10, x + 13.4, 21) : ''); });
        g6 += kanca(150, 152, 21) + lokomotif(160, 19, 17, 1);
        const sol3 = h6[2], sag2 = h6[h6.length - 2], sol4 = 4, sagdan = h6.length - sol4 + 1;
        kontrol(sol3 === 'yildiz' && sag2 === 'cicek' && sagdan === 3, 'tren 6 yaş');
        g6 += etk(4, 37, 'soldan 3. → sarı', { hiza: 'start', boy: 2.8 }) + etk(56, 37, 'sağdan 2. → mavi', { hiza: 'start', boy: 2.8 }) + etk(108, 37, 'soldan 4. = sağdan', { hiza: 'start', boy: 2.8 }) + C.kutu(149, 32, 8, 7, { kesik: .9 }) + etk(158, 37, '.', { hiza: 'start', boy: 2.8 }) + etk(86, 42.8, '(Lokomotifi sayma, yalnız vagonları say.)', { boy: 2.4, renk: '#94a3b8' });
        return [
          B(3, 'Robi iki vagon çekiyor. En soldaki vagonu sarıya, en sağdaki vagonu maviye boya.', 'sağ-sol · boyama', g3, 'Sol vagon sarı, Robi\'ye yakın olan sağ vagon mavi. Sağ bilekliği mavi olan eliyle sağdaki vagona dokunsun.'),
          B(4, 'Kedinin vagonunu bul. Kedinin solundaki vagonu sarıya, sağındaki vagonu maviye boya.', 'konum · sağ-sol', g4, 'Cevap: kedinin solunda tavşan (sarı), sağında köpek (mavi). Sırada dururken "Solunda kim var?" diye oynayın.'),
          B(5, 'Her tren hangi yöne gidiyor? Doğru ok kartını boya; en arkadaki vagonu yuvarla.', 'yön · ön-arka', g5, 'A sağa gider (SAĞ kart); en arka vagonu en soldaki. B sola gider (SOL kart); en arka vagonu en sağdaki. Lokomotif öndedir.'),
          B(6, 'Vagonları say: soldan 3. vagonu sarıya, sağdan 2. vagonu maviye boya; kutuyu doldur.', 'sıra sayısı · sağ-sol', g6, 'Cevap: soldan 3. yıldız (sarı), sağdan 2. çiçek (mavi). Soldan 4. vagon (kalp) sağdan 3. vagondur.')
        ];
      }
    }
  ]
};

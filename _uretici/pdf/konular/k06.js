/* Konu 6 · Tale-Bot ile ilk adım — yalnız İLERİ (yukarı) / GERİ (aşağı); BAŞLAT kartı yok. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kes, nokta, yuvarlak, sayiKutu } = Z;
const f = C.f;
const T = (x, y, t, boy, renk, o) => yz(x, y, t, Object.assign({ boy: boy || 3, renk: renk || '#0f172a' }, o || {}));
const dogrula = (k, m) => { if (!k) throw new Error('k06: ' + m); };
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kartlar = (kom, x, y, s, ara, o) => kom.map((c, i) => C.okKart(c, x + i * (s + ara), y, s, o)).join('');
const kz = '#0f172a';

/* Dikey robot matı: n kare, üstten 0. ik: {indeks: emoji}. robot: indeks. dolgu: {indeks: renk} */
function sutun(x, y, n, hu, o) {
  o = o || {}; let g = '';
  for (let i = 0; i < n; i++) g += `<rect x="${f(x)}" y="${f(y + i * hu)}" width="${f(hu)}" height="${f(hu)}" fill="${(o.dolgu && o.dolgu[i]) || '#fff'}" stroke="#64748b" stroke-width=".35"/>`;
  g += `<rect x="${f(x)}" y="${f(y)}" width="${f(hu)}" height="${f(n * hu)}" fill="none" stroke="${kz}" stroke-width=".6" rx=".8"/>`;
  Object.keys(o.ik || {}).forEach(i => { g += em(x + hu / 2, y + i * hu + hu / 2, o.ik[i], hu * .6); });
  if (o.isaret) o.isaret.forEach(i => { g += yuvarlak(x + hu / 2, y + i * hu + hu / 2, hu * .47); });
  if (o.basla != null) g += C.basla(x + hu / 2, y + o.basla * hu + hu / 2, 1.8);
  if (o.robot != null) g += C.robot(x + hu / 2, y + o.robot * hu + hu / 2 + hu * .04, hu * .82, {});
  return g;
}
/* Sütunda kodu çalıştır (C.calistir ile): bas indeksinden son indeks */
function kos(bas, kom, n) {
  const yol = C.calistir([0, bas], kom);
  yol.forEach(p => dogrula(p[1] >= 0 && p[1] < n, 'sütun dışına çıktı ' + kom.join('')));
  return yol[yol.length - 1][1];
}
/* Parçaları ayrı çizilebilen Robi (C.robot ile aynı biçim). eksik: 'tekerlek'|'dugme'|'goz' */
function robiP(x, y, boy, o) {
  o = o || {}; const s = boy / 40, b = o.boya, e = o.eksik;
  const iz = (d) => `<g fill="none" stroke="#94a3b8" stroke-width="1" stroke-dasharray="1.6 1.2">${d}</g>`;
  let g = `<line x1="0" y1="-19" x2="0" y2="-15" stroke="${kz}" stroke-width="1.4"/><circle cx="0" cy="-19.5" r="2" fill="${b ? '#fff' : '#f97316'}" stroke="${kz}" stroke-width="1"/>`;
  if (e === 'tekerlek') g += iz('<rect x="-15" y="5" width="7" height="11" rx="3"/><rect x="8" y="5" width="7" height="11" rx="3"/>');
  else g += `<rect x="-15" y="5" width="7" height="11" rx="3" fill="${b ? '#fff' : '#334155'}" stroke="${kz}" stroke-width="1.2"/><rect x="8" y="5" width="7" height="11" rx="3" fill="${b ? '#fff' : '#334155'}" stroke="${kz}" stroke-width="1.2"/>`;
  g += `<rect x="-12" y="-15" width="24" height="29" rx="9" fill="${b ? '#fff' : '#38bdf8'}" stroke="${kz}" stroke-width="1.6"/><rect x="-9" y="-12" width="18" height="12" rx="5" fill="${b ? '#fff' : '#e0f2fe'}" stroke="${kz}" stroke-width="1.2"/>`;
  if (e === 'goz') g += iz('<circle cx="-4" cy="-7" r="2"/><circle cx="4" cy="-7" r="2"/>');
  else g += `<circle cx="-4" cy="-7" r="2" fill="${kz}"/><circle cx="4" cy="-7" r="2" fill="${kz}"/><circle cx="-3.3" cy="-7.7" r=".7" fill="#fff"/><circle cx="4.7" cy="-7.7" r=".7" fill="#fff"/>`;
  g += `<path d="M-3.4,-4 Q0,-.8 3.4,-4" fill="none" stroke="${kz}" stroke-width="1.3" stroke-linecap="round"/>`;
  if (e === 'dugme') g += iz('<circle cx="-6" cy="9" r="1.6"/><circle cx="0" cy="9" r="1.6"/><circle cx="6" cy="9" r="1.6"/>');
  else g += ['#16a34a', '#facc15', '#dc2626'].map((c, i) => `<circle cx="${-6 + i * 6}" cy="9" r="1.6" fill="${b ? '#fff' : c}" stroke="${kz}" stroke-width=".6"/>`).join('');
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">${g}</g>`;
}
const teker = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#334155" stroke="${kz}" stroke-width=".5"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .4)}" fill="#cbd5e1"/>`;
const anten = (x, y, s) => `<line x1="${f(x)}" y1="${f(y - s * .1)}" x2="${f(x)}" y2="${f(y + s * .5)}" stroke="${kz}" stroke-width="${f(s * .1)}"/><circle cx="${f(x)}" cy="${f(y - s * .25)}" r="${f(s * .22)}" fill="#f97316" stroke="${kz}" stroke-width=".4"/>`;
const ucDugme = (x, y, r) => ['#16a34a', '#facc15', '#dc2626'].map((c, i) => `<circle cx="${f(x + (i - 1) * r * 2.6)}" cy="${f(y)}" r="${f(r)}" fill="${c}" stroke="${kz}" stroke-width=".4"/>`).join('');
const nk = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.3" fill="${kz}" stroke="#fff" stroke-width=".4"/>`;
/* Tale-Bot düğmesi: yuvarlak, içinde ok. boya: beyaz kontur */
function dugme(x, y, r, yon, o) {
  o = o || {}; const Y = C.YON[yon];
  const ok = `<g transform="translate(${f(x)},${f(y)}) rotate(${Y.aci}) scale(${f(r / 10)})"><path d="M0,-6.5 L5.5,0 L2,0 L2,6 L-2,6 L-2,0 L-5.5,0Z" fill="${o.boya ? '#fff' : '#fff'}" stroke="${kz}" stroke-width="${o.boya ? 1 : .5}" stroke-linejoin="round"/></g>`;
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.boya ? '#fff' : Y.renk}" stroke="${kz}" stroke-width=".6"/>` + ok;
}
const parmak = (x, y, n, s) => Array.from({ length: n }, (_, i) => em(x + i * (s || 5.5), y, '👆', (s || 5.5) * 1.1)).join('');
/* Gizli düğme: kontur yuvarlak + ok (boyanacak) */
function gizli(x, y, r, yon, no) {
  let g = `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${kz}" stroke-width=".55"/>` +
    `<g transform="translate(${f(x)},${f(y)}) rotate(${yon === 'I' ? 0 : 180}) scale(${f(r / 10)})"><path d="M0,-6.5 L5.5,0 L2,0 L2,6 L-2,6 L-2,0 L-5.5,0Z" fill="#fff" stroke="${kz}" stroke-width="1.1" stroke-linejoin="round"/></g>`;
  if (no) g += `<circle cx="${f(x + r * .85)}" cy="${f(y - r * .85)}" r="2" fill="${kz}"/>` + T(x + r * .85, y - r * .85 + 1, String(no), 2.6, '#fff');
  return g;
}
const topSade = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${kz}" stroke-width=".55"/>`;
const raf = (x1, x2, y) => `<rect x="${f(x1)}" y="${f(y)}" width="${f(x2 - x1)}" height="1.6" rx=".6" fill="#d6a46b" stroke="#92400e" stroke-width=".3"/>`;
const kutuK = (x, y, w, h) => C.kutu(x, y, w, h, { kesik: 1, dolgu: '#fff' });
const elOk = (x, y, ok) => T(x, y, ok, 4.4, '#94a3b8');

module.exports = {
  kopru: 'Ok kartlarını ve kare saymayı öğrendik → bugün gerçek robotla tahmin edip deniyoruz → sırada dönüşler var.',
  sayfalar: [
    /* ---------- S2 · Tale-Bot'un Parçaları ---------- */
    { baslik: "Tale-Bot'un Parçaları", emoji: '🔩', kisa: 'parça ↔ adı eşle', alt: "Robotumuzu yakından tanıyalım: gözü, düğmeleri, tekerlekleri, pili…",
      olustur() {
        /* 3 yaş */
        let g3 = C.kutu(3, 3, 30, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + C.robot(18, 21, 26, {}) + T(18, 38.5, 'örnek', 2.6, '#64748b');
        g3 += robiP(68, 23, 41, { boya: true });
        g3 += em(112, 12, '👀', 9) + T(112, 21.5, 'göz', 3) + '<g>' + [0, 1].map(i => `<circle cx="${124 + i * 7}" cy="12" r="2.6" fill="#fff" stroke="${kz}" stroke-width=".5"/>`).join('') + '</g>';
        g3 += teker(112, 33, 4) + T(112, 41.5, 'tekerlek', 3) + [0, 1].map(i => `<circle cx="${124 + i * 7}" cy="33" r="2.6" fill="#fff" stroke="${kz}" stroke-width=".5"/>`).join('');
        g3 += T(156, 20, 'Kaç tane?', 3, '#64748b') + T(156, 26, 'Yuvarlakları', 2.6, '#94a3b8') + T(156, 30, 'boya.', 2.6, '#94a3b8');
        /* 4 yaş */
        const rx = 86, ry = 23;
        let g4 = C.robot(rx, ry, 40, {});
        const P = { anten: [rx, ry - 19.5], goz: [rx - 4, ry - 7], dugme: [rx, ry + 9], tekerlek: [rx + 11.5, ry + 13] };
        g4 += Object.values(P).map(p => nk(p[0], p[1])).join('');
        g4 += teker(16, 11, 4.2) + T(16, 20, 'tekerlek', 2.9) + nk(30, 11);
        g4 += em(16, 31, '👀', 8) + T(16, 40, 'göz', 2.9) + nk(30, 31);
        g4 += ucDugme(156, 11, 1.8) + T(156, 20, 'düğme', 2.9) + nk(142, 11);
        g4 += anten(156, 31, 9) + T(156, 40, 'anten', 2.9) + nk(142, 31);
        /* 5 yaş */
        const sol = [[teker(14, 0, 3.6), 'tekerlek'], [ucDugme(14, 0, 1.6), 'düğmeler'], [C.ikon('pil', 14, 0, 8), 'pil'], [em(14, 0, '🔊', 7.5), 'hoparlör']];
        const sag = [['🎵', 'ses çıkarır'], ['👣', 'yürütür'], ['⚡', 'güç verir'], ['👆', 'komut alır']];
        let g5 = '';
        sol.forEach((s, i) => { const y = 5.5 + i * 11; g5 += `<g transform="translate(0,${f(y)})">${s[0]}</g>` + T(24, y + 1.1, s[1], 3, kz, { hiza: 'start' }) + nk(56, y); });
        sag.forEach((s, i) => { const y = 5.5 + i * 11; g5 += nk(112, y) + T(117, y + 1.1, s[1], 3, kz, { hiza: 'start' }) + em(160, y, s[0], 7.5); });
        /* 6 yaş */
        const eks = ['tekerlek', 'dugme', 'goz'];
        let g6 = eks.map((e, i) => { const x = 32 + i * 54; return T(x - 21, 8, String(i + 1), 5, '#64748b') + robiP(x, 24, 37, { boya: true, eksik: e }) + em(x + 17, 8, '❓', 6); }).join('');
        return [
          B(3, "Robi'yi örneğe bakarak boya. Kaç gözü, kaç tekerleği var? O kadar yuvarlağı boya.", 'tanıma · sayma', g3, 'Robi\'nin 2 gözü, 2 tekerleği var: iki yuvarlak boyanır. Gerçek Tale-Bot\'un da gözlerini ve tekerleklerini gösterin.'),
          B(4, "Her resmi Robi'nin üzerindeki parçasıyla birleştir: noktadan noktaya çizgi çek.", 'parça adları · eşleme', g4, 'Tekerlek: alttaki koyu parça · göz: yüzdeki yuvarlaklar · düğme: karnındaki renkliler · anten: başındaki çubuk.'),
          B(5, 'Her parça ne işe yarar? Parçayı yaptığı işle eşleştir, çizgi çek.', 'parça · işlev', g5, 'Cevap: tekerlek–yürütür, düğmeler–komut alır, pil–güç verir, hoparlör–ses çıkarır. Tale-Bot bu parçalarla çalışır.'),
          B(6, "Eksik parçaları çiz. Hangi Robi yürüyemez? Onun numarasını yuvarlak içine al.", 'parça-işlev · akıl yürütme', g6, '1: tekerlek, 2: düğmeler, 3: gözler eksik. Tekerleksiz Robi (1) yürüyemez; düğmesiz Robi\'ye komut veremeyiz.')
        ];
      } },
    /* ---------- S3 · Tahmin Et, Sonra Dene ---------- */
    { baslik: 'Tahmin Et, Sonra Dene', emoji: '🤔', kisa: 'tahmin et, dene', alt: 'Bilim insanları gibi: önce "Sence ne olur?" diye düşün, sonra dene ve bak',
      olustur() {
        /* 3 yaş: iki pano */
        const p3 = [{ k: 'I', ik: { 0: '🍎', 2: '🎈' } }, { k: 'G', ik: { 0: '🧸', 2: '🍪' } }];
        const cev3 = p3.map(p => p.ik[kos(1, [p.k], 3)]);
        dogrula(cev3[0] === '🍎' && cev3[1] === '🍪', 's3 3 yaş');
        let g3 = p3.map((p, i) => { const x = 4 + i * 86; return C.okKart(p.k, x + 2, 12, 14) + sutun(x + 26, 4, 3, 12, { ik: p.ik, robot: 1, isaret: [0, 2] }) + em(x + 52, 12, '💭', 8) + T(x + 66, 13.5, 'tahmin', 3, '#64748b') + em(x + 52, 30, '👆', 8) + T(x + 66, 31.5, 'dene', 3, '#64748b'); }).join('') + `<line x1="88" y1="4" x2="88" y2="40" stroke="#e2e8f0" stroke-width=".5"/>`;
        /* 4 yaş: kule ve tahmin tablosu */
        const ik4 = { 0: '⭐', 1: '🎈', 2: '🍎' };
        const kod4 = [['I', 'I'], ['I', 'I', 'I'], ['I', 'I', 'G']];
        const cev4 = kod4.map(k => ik4[kos(3, k, 4)]);
        let g4 = sutun(8, 2, 4, 10, { ik: ik4, robot: 3 });
        kod4.forEach((k, i) => { const y = 2 + i * 14; g4 += T(26, y + 7.5, (i + 1) + '.', 3.4, '#64748b') + kartlar(k, 32, y, 9, 2) + em(80, y + 5.5, '💭', 6) + kutuK(86, y + .5, 26, 11) + em(122, y + 5.5, '👆', 6) + kutuK(128, y + .5, 12, 11); });
        /* 5 yaş: üç Robi, hangisi yıldıza varır */
        const kod5 = [['I', 'I', 'G', 'I', 'I'], ['I', 'I', 'I', 'G'], ['I', 'I', 'I']];
        const var5 = kod5.map(k => kos(3, k, 4) === 0);
        dogrula(var5.join() === 'true,false,true', 's3 5 yaş ' + var5);
        let g5 = kod5.map((k, i) => {
          const x = 3 + i * 57; let g = sutun(x, 3, 4, 9.5, { ik: { 0: '⭐' }, robot: 3 });
          g += kartlar(k.slice(0, 3), x + 13, 3, 7, 1) + kartlar(k.slice(3), x + 13, 14, 7, 1);
          g += em(x + 17, 31, '💭', 5.5) + kutuK(x + 21.5, 27, 8, 8) + em(x + 35, 31, '👆', 5.5) + kutuK(x + 39.5, 27, 8, 8);
          return g;
        }).join('');
        /* 6 yaş: iki uzun kod */
        const ik6 = { 0: '🏠', 1: '🌳', 2: '🌼' };
        const kod6 = [['I', 'I', 'I', 'G', 'G', 'I', 'G'], ['I', 'G', 'I', 'I', 'G', 'I', 'I', 'G']];
        const son6 = kod6.map(k => kos(3, k, 4));
        const adS = { 0: 'ev', 1: 'ağaç', 2: 'çiçek', 3: 'başlangıç' };
        let g6 = sutun(4, 2, 4, 10, { ik: ik6, robot: 3 });
        kod6.forEach((k, i) => { const y = 2 + i * 21.5; g6 += T(20, y + 8, (i + 1) + '.', 3.4, '#64748b') + kartlar(k, 24, y, 8.2, .9) + em(108, y + 5.2, '💭', 6) + kutuK(113, y, 14, 11) + em(134, y + 5.2, '👆', 6) + kutuK(139, y, 14, 11) + T(162, y + 4, 'tuttu', 2.5, '#64748b') + T(162, y + 8.4, 'mu?', 2.5, '#64748b') + T(162, y + 15, '👍 👎', 3.2); });
        return [
          B(3, 'Robi bu kartla nereye gider? Tahmin et, parmağınla dene, resmi yuvarlak içine al.', 'tahmin · yön', g3, 'İLERİ (yukarı) kartında elmaya, GERİ (aşağı) kartında kurabiyeye gider. Önce "Sence nereye?" diye sorun, sonra denesin.'),
          B(4, 'Robi nereye varır? 💭 kutusuna tahminini çiz, parmağınla dene, doğruysa ✓ koy.', 'tahmin · deneme', g4, `Cevap: 1. kod ${cev4[0]} balon, 2. kod ${cev4[1]} yıldız, 3. kod ${cev4[2]} elma. İLERİ (yukarı) bir kare çıkar, GERİ (aşağı) bir kare iner.`),
          B(5, 'Hangi Robi yıldıza varır? Tahminini 💭 kutusuna işaretle, sonra kartları tek tek dene.', 'tahmin · kod okuma', g5, '1. ve 3. Robi yıldıza varır. 2. Robi yıldıza uğrar ama son kart GERİ (aşağı) olduğu için bir kare aşağıda kalır.'),
          B(6, 'Uzun kodda Robi en son nerede durur? Önce tahmin et, sonra dene. Tuttu mu?', 'tahmin · uzun kod', g6, `Cevap: 1. kod ${adS[son6[0]]}, 2. kod ${adS[son6[1]]}. Tahmin tutmazsa sorun yok; "Nerede şaşırdık?" diye kartları birlikte izleyin.`)
        ];
      } },
    /* ---------- S4 · Kaç Kez Bastım? ---------- */
    { baslik: 'Kaç Kez Bastım?', emoji: '👆', kisa: 'bir basış = bir kare', alt: 'Düğmeye her basışta Robi bir kare gider: basışları say, kareleri say',
      olustur() {
        /* 3 yaş */
        let g3 = [1, 2].map((n, i) => { const x = 6 + i * 86; return dugme(x + 9, 16, 8, 'I') + T(x + 9, 31, n + ' kez', 3.4) + parmak(x + 6 - (n - 1) * 2.8, 38, n, 5.5) + T(x + 27, 21, '→', 5, '#94a3b8') + sutun(x + 36, 2, 4, 10, { robot: 3 }) + T(x + 64, 20, 'Her basışa', 2.8, '#64748b') + T(x + 64, 24.5, 'bir kare', 2.8, '#64748b') + T(x + 64, 29, 'boya', 2.8, '#64748b'); }).join('') + `<line x1="88" y1="4" x2="88" y2="40" stroke="#e2e8f0" stroke-width=".5"/>`;
        /* 4 yaş: basış ↔ kule */
        const per = [2, 0, 1]; // sol i (i+1 basış) → sağ per[i]
        const sagN = [0, 0, 0]; per.forEach((j, i) => { sagN[j] = i + 1; });
        let g4 = [1, 2, 3].map((n, i) => { const y = 7 + i * 14.5; return dugme(12, y, 5.5, 'I') + parmak(24, y, n, 5.2) + nk(44, y); }).join('');
        g4 += sagN.map((n, j) => { const x = 82 + j * 30; const son = kos(3, Array(n).fill('I'), 4); return nk(x - 7, 22) + sutun(x, 2, 4, 10, { robot: son, basla: 3 }); }).join('');
        /* 5 yaş: başla → son, kaç basış ve hangi düğme */
        const d5 = [[3, 0], [0, 2], [2, 1]];
        const c5 = d5.map(([a, b]) => { const n = Math.abs(a - b), k = b < a ? 'I' : 'G'; dogrula(kos(a, Array(n).fill(k), 4) === b, 's4 5 yaş'); return [n, k]; });
        let g5 = d5.map(([a, b], i) => { const x = 4 + i * 57; return sutun(x, 2, 4, 10, { robot: b, basla: a }) + dugme(x + 22, 11, 6, 'I', { boya: true }) + T(x + 22, 21.2, 'İLERİ', 2.5) + dugme(x + 38, 11, 6, 'G', { boya: true }) + T(x + 38, 21.2, 'GERİ', 2.5) + T(x + 30, 29, 'kaç kez?', 2.7, '#64748b') + sayiKutu(x + 30, 36, 8); }).join('');
        /* 6 yaş */
        const k6 = ['I', 'I', 'G', 'I', 'I', 'G', 'I'];
        const ys = k6.filter(c => c === 'I').length, ks = k6.length - ys, s6 = kos(3, k6, 4);
        let g6 = sutun(4, 2, 4, 10, { robot: 3 }) + kartlar(k6, 20, 3, 9.6, 1.2);
        g6 += dugme(28, 31, 5, 'I') + T(36, 32.4, 'kaç?', 3, kz, { hiza: 'start' }) + sayiKutu(54, 31, 8) + dugme(72, 31, 5, 'G') + T(80, 32.4, 'kaç?', 3, kz, { hiza: 'start' }) + sayiKutu(98, 31, 8);
        g6 += T(140, 25, 'Hangisine', 2.9, '#64748b') + T(140, 29.5, 'daha çok', 2.9, '#64748b') + T(140, 34, 'basıldı?', 2.9, '#64748b') + T(140, 40.5, 'yeşil / kırmızı', 2.7, kz);
        return [
          B(3, 'Yeşil düğmeye kaç kez basıldı? Robi o kadar kare yukarı gider: o kareleri yeşile boya.', 'sayma · bire bir', g3, 'İLERİ (yukarı) düğmesi: 1 basışta 1 kare, 2 basışta 2 kare boyanır. Her basışta birlikte "bir!" diye sayın.'),
          B(4, 'Kaç kez basıldı? Her düğmeyi Robi\'nin vardığı yerle eşleştir, çizgi çek.', 'sayma · eşleme', g4, `Cevap: 1 basış ${per[0] + 1}. kule, 2 basış ${per[1] + 1}. kule, 3 basış ${per[2] + 1}. kule. Yeşil nokta başlangıç; İLERİ (yukarı) her basışta bir kare.`),
          B(5, 'Robi yeşil noktadan çıktı. Hangi düğmeye kaç kez basıldı? Düğmeyi boya, sayıyı yaz.', 'ters düşünme · sayma', g5, `Cevap: 1. İLERİ (yukarı) ${c5[0][0]} kez, 2. GERİ (aşağı) ${c5[1][0]} kez, 3. İLERİ ${c5[2][0]} kez. Kareleri parmakla sayarak kontrol edin.`),
          B(6, 'Yeşil ve kırmızı kartları say, kutulara yaz. Hangisi çok? Robi\'nin durduğu kareye X koy.', 'sayma · karşılaştırma', g6, `Cevap: İLERİ (yukarı) ${ys}, GERİ (aşağı) ${ks}; yeşil daha çok. Robi en üstteki kareye varır. Toplama yapmadan kareleri izleyin.`)
        ];
      } },
    /* ---------- S5 · Kapıya Varır mı? ---------- */
    { baslik: 'Kapıya Varır mı?', emoji: '🚪', kisa: 'evet mi, hayır mı?', alt: 'Kodu oku, Robi\'yi aklında yürüt: kapıya varıyor mu, varmıyor mu?',
      olustur() {
        const ev = (x, y) => em(x, y, '👍', 7) + yuvarlak(x, y, 5) + em(x + 13, y, '👎', 7) + yuvarlak(x + 13, y, 5);
        /* 3 yaş */
        const p3 = [{ k: 'I', bas: 1 }, { k: 'G', bas: 1 }];
        const c3 = p3.map(p => kos(p.bas, [p.k], 3) === 0);
        dogrula(c3.join() === 'true,false', 's5 3 yaş');
        let g3 = p3.map((p, i) => { const x = 6 + i * 86; return C.okKart(p.k, x, 12, 14) + sutun(x + 22, 4, 3, 12, { ik: { 0: '🚪' }, robot: 1 }) + ev(x + 50, 22); }).join('') + `<line x1="88" y1="4" x2="88" y2="40" stroke="#e2e8f0" stroke-width=".5"/>`;
        /* 4 yaş */
        const k4 = [['I', 'I'], ['I'], ['I', 'G', 'I']];
        const c4 = k4.map(k => kos(2, k, 4) === 0);
        let g4 = sutun(6, 2, 4, 10, { ik: { 0: '🚪' }, robot: 2 }) + k4.map((k, i) => { const y = 2 + i * 14.2; return T(26, y + 7.5, (i + 1) + '.', 3.4, '#64748b') + kartlar(k, 32, y, 9, 2) + ev(88, y + 5.8); }).join('');
        g4 += C.robot(142, 17, 20, {}) + T(142, 34, 'Tam kapıda', 2.9, '#64748b') + T(142, 38.5, 'duruyor mu?', 2.9, '#64748b');
        /* 5 yaş */
        const k5 = [['I', 'I', 'I'], ['I', 'I', 'G', 'I'], ['I', 'I', 'I', 'G', 'I']];
        const c5 = k5.map(k => kos(3, k, 4) === 0);
        dogrula(c5.join() === 'true,false,true', 's5 5 yaş');
        let g5 = sutun(6, 2, 4, 10, { ik: { 0: '🚪' }, robot: 3 }) + k5.map((k, i) => { const y = 2 + i * 14.2; return T(26, y + 7.5, (i + 1) + '.', 3.4, '#64748b') + kartlar(k, 32, y, 9, 1.6) + ev(102, y + 5.8); }).join('');
        g5 += C.robot(148, 17, 20, { ifade: 'sas' }) + T(148, 36, 'Aklında yürüt!', 2.9, '#64748b');
        /* 6 yaş: varmayan kodu bir kartla düzelt */
        const A = { k: ['I', 'I', 'G', 'I'], bas: 3, kapi: 0 }, Bk = { k: ['G', 'G', 'I', 'G'], bas: 0, kapi: 3 };
        dogrula(kos(A.bas, A.k, 4) !== A.kapi && kos(Bk.bas, Bk.k, 4) !== Bk.kapi, 's5 6 yaş varmamalı');
        dogrula(kos(A.bas, A.k.concat('I'), 4) === A.kapi && kos(Bk.bas, Bk.k.concat('G'), 4) === Bk.kapi, 's5 6 yaş düzeltme');
        let g6 = [A, Bk].map((p, i) => { const x = 4 + i * 86; return sutun(x, 2, 4, 10, { ik: { [p.kapi]: '🚪' }, robot: p.bas }) + kartlar(p.k, x + 14, 4, 9, 1.3) + C.okKart('I', x + 14 + 4 * 10.3, 4, 9, { bos: true }) + T(x + 14, 26, 'Varır mı?', 2.9, kz, { hiza: 'start' }) + ev(x + 41, 25) + T(x + 14, 38, 'Varmıyorsa boş kutuya kart çiz.', 2.6, '#64748b', { hiza: 'start' }); }).join('') + `<line x1="88" y1="4" x2="88" y2="40" stroke="#e2e8f0" stroke-width=".5"/>`;
        return [
          B(3, 'Robi bu kartla kapıya varır mı? Varırsa 👍, varmazsa 👎 resmini yuvarlak içine al.', 'evet-hayır · yön', g3, 'İLERİ (yukarı) kartıyla kapıya varır: 👍. GERİ (aşağı) kartıyla kapıdan uzaklaşır: 👎.'),
          B(4, 'Her kodda Robi tam kapıda durur mu? Durursa 👍, durmazsa 👎 işaretle.', 'karar · kod okuma', g4, `Cevap: 1. ${c4[0] ? '👍' : '👎'}, 2. ${c4[1] ? '👍' : '👎'}, 3. ${c4[2] ? '👍' : '👎'}. İLERİ (yukarı) bir kare çıkar, GERİ (aşağı) bir kare iner; parmakla izleyin.`),
          B(5, 'Robi\'yi aklında yürüt: kapıya varır mı? 👍 ya da 👎 işaretle, sonra parmakla dene.', 'karar · zihinden izleme', g5, '1. 👍, 2. 👎 (kapının bir altında kalır), 3. 👍 (kapıyı geçip geri döner). İLERİ (yukarı) çıkar, GERİ (aşağı) iner.'),
          B(6, 'Robi kapıya varıyor mu? 👍/👎 işaretle; varmıyorsa boş kutuya bir kart çizip düzelt.', 'hata ayıklama · karar', g6, 'İkisi de 👎. Düzeltme: 1. koda bir İLERİ (yukarı), 2. koda bir GERİ (aşağı) eklenir. Başka doğru düzeltmeyi de konuşun.')
        ];
      } },
    /* ---------- S6 · Saklanan Düğmeler ---------- */
    { baslik: 'Saklanan Düğmeler', emoji: '🔍', kisa: 'bul, boya, say', alt: 'Oyuncak odasına Robi\'nin düğmeleri saklandı: yukarı oklu ve aşağı oklu düğmeleri bul',
      olustur() {
        const oda = (x1, x2) => raf(x1, x2, 15) + raf(x1, x2, 31);
        /* 3 yaş */
        let g3 = oda(30, 142) + em(42, 9, '🧸', 9) + em(72, 9.5, '🚂', 8) + em(128, 25, '🪀', 7) + em(96, 25, '🎨', 8) + em(46, 38, '🧩', 7) + em(118, 38, '⚽', 7);
        g3 += gizli(104, 8, 6, 'I') + gizli(76, 37, 6, 'G');
        g3 += dugme(14, 14, 5, 'I') + T(14, 23, 'yeşil', 2.7) + dugme(158, 14, 5, 'G') + T(158, 23, 'kırmızı', 2.7);
        /* 4 yaş */
        const d4 = [[38, 8, 'I'], [118, 24, 'G'], [70, 37, 'I'], [150, 8, 'G']];
        let g4 = oda(4, 168) + em(14, 8, '🪁', 8) + em(62, 8, '🚗', 8) + em(96, 8, '🧸', 8) + em(126, 8, '📚', 7) + em(24, 24, '🎲', 7) + topSade(52, 24, 4) + em(86, 24, '🦆', 8) + topSade(146, 24, 4) + em(20, 38, '🥁', 7) + topSade(104, 38, 4) + em(134, 38, '🎈', 8) + em(160, 38, '🧩', 7);
        d4.forEach(d => { g4 += gizli(d[0], d[1], 4.6, d[2]); });
        /* 5 yaş */
        const d5 = [[12, 8, 'I'], [44, 23, 'G'], [70, 8, 'I'], [26, 37, 'I'], [96, 37, 'G'], [86, 23, 'I'], [110, 8, 'G']];
        const yuk = d5.filter(d => d[2] === 'I').length, asg = d5.length - yuk;
        let g5 = oda(2, 120) + em(28, 8, '🪀', 6.5) + em(54, 8, '🚂', 7) + em(92, 8, '🎨', 6.5) + em(14, 23, '🧸', 7) + em(64, 23, '🦆', 7) + em(106, 23, '🎲', 6.5) + em(46, 37, '⚽', 6.5) + em(72, 37, '🧩', 6.5) + em(112, 37, '🥁', 6.5) + topSade(28, 23, 3.4) + topSade(58, 37, 3.4);
        d5.forEach(d => { g5 += gizli(d[0], d[1], 4, d[2]); });
        g5 += `<line x1="124" y1="3" x2="124" y2="41" stroke="#e2e8f0" stroke-width=".5"/>` + gizli(133, 10, 4, 'I') + sayiKutu(147, 10, 9) + gizli(133, 27, 4, 'G') + sayiKutu(147, 27, 9);
        /* 6 yaş: numaralı düğmeler = gizli kod */
        const d6 = [[40, 37, 'I', 1], [12, 8, 'I', 2], [70, 23, 'G', 3], [92, 8, 'I', 4], [22, 23, 'I', 5], [58, 8, 'G', 6]];
        const kod6 = d6.slice().sort((a, b) => a[3] - b[3]).map(d => d[2]);
        const ik6 = { 0: '🏆', 1: '🎁', 2: '🍦' }, son6 = kos(3, kod6, 4);
        let g6 = oda(2, 102) + em(30, 8, '🧸', 7) + em(76, 8, '🎨', 6.5) + em(46, 23, '🦆', 7) + em(92, 23, '🚂', 7) + em(16, 37, '🧩', 6.5) + em(70, 37, '⚽', 6.5) + em(94, 37, '🎲', 6.5);
        d6.forEach(d => { g6 += gizli(d[0], d[1], 4.2, d[2], d[3]); });
        g6 += [0, 1, 2, 3, 4, 5].map(i => C.okKart('I', 106 + (i % 3) * 10.5, 5 + Math.floor(i / 3) * 18, 8.6, { bos: true }) + T(110.3 + (i % 3) * 10.5, 4 + Math.floor(i / 3) * 18, String(i + 1), 2.6, '#64748b')).join('');
        g6 += sutun(146, 2, 4, 10, { ik: ik6, robot: 3 }) + T(146, 42.4, '', 2.4);
        return [
          B(3, 'İki düğme saklandı! Yukarı oklu düğmeyi yeşile, aşağı oklu düğmeyi kırmızıya boya.', 'dikkat · renk-yön', g3, 'Yukarı oklu düğme raf üstünde, aşağı oklu düğme yerde. Yukarı ok İLERİ (yukarı), aşağı ok GERİ (aşağı) demektir.'),
          B(4, 'Dört düğme saklandı: yukarı oklu yeşil, aşağı oklu kırmızı boyanır. Toplar boyanmaz!', 'görsel ayırt etme', g4, 'Yeşil: 2 düğme, kırmızı: 2 düğme. Oksuz yuvarlaklar top, düğme değil. Yukarı ok İLERİ (yukarı), aşağı ok GERİ (aşağı).'),
          B(5, 'Düğmeleri boya. Yukarı oklu kaç, aşağı oklu kaç? Yaz ve çok olanı yuvarlak içine al.', 'sayma · çok-az', g5, `Cevap: yukarı oklu ${yuk}, aşağı oklu ${asg}; yukarı oklular çok. Yukarı ok İLERİ (yukarı), aşağı ok GERİ (aşağı) düğmesidir.`),
          B(6, 'Düğmeleri 1\'den 6\'ya sırayla bul, oklarını kutulara çiz. Robi hangi ödüle varır?', 'şifre çözme · kod okuma', g6, `Gizli kod: ${kod6.map(c => c === 'I' ? 'İLERİ' : 'GERİ').join(', ')}. İLERİ (yukarı) çıkar, GERİ (aşağı) iner; Robi ${ik6[son6] === '🎁' ? 'hediyeye' : ik6[son6] === '🏆' ? 'kupaya' : 'dondurmaya'} varır.`)
        ];
      } }
  ]
};

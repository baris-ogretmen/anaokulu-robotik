/* Konu 7 · Tale-Bot sağa-sola döner — dönüş: Robi yerinde döner, yüzünün yönü değişir. BAŞLAT kartı yok. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, kes, nokta, yuvarlak, sayiKutu } = Z;
const f = C.f;
const T = (x, y, t, boy, renk, o) => yz(x, y, t, Object.assign({ boy: boy || 3, renk: renk || '#0f172a' }, o || {}));
const dogrula = (k, m) => { if (!k) throw new Error('k07: ' + m); };
const kz = '#0f172a';
const SIRA = ['I', 'S', 'G', 'L'];
const SAYFA_YON = { I: 'yukarı', S: 'sağa', G: 'aşağı', L: 'sola' };
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' };
const kartlar = (kom, x, y, s, ara, o) => kom.map((c, i) => C.okKart(c, x + i * (s + ara), y, s, o)).join('');
/* Dönüş: SAĞ saat yönünde çeyrek, SOL tersine */
const don = (yon, c) => c === 'S' ? SIRA[(SIRA.indexOf(yon) + 1) % 4] : c === 'L' ? SIRA[(SIRA.indexOf(yon) + 3) % 4] : yon;
const donler = (yon, kom) => kom.reduce(don, yon);
/* Gerçek robot modeli: İLERİ yüzünün baktığı yöne, GERİ tersine bir kare; SAĞ/SOL yerinde döner.
   Her adım harita okuna çevrilip C.calistir ile karşılaştırılır. */
function yuru(bas, yon, kom, sut, sat) {
  let [x, y] = bas, y0 = yon; const harita = [], yol = [[x, y]];
  kom.forEach(c => {
    if (c === 'S' || c === 'L') { y0 = don(y0, c); return; }
    const hareket = c === 'I' ? y0 : SIRA[(SIRA.indexOf(y0) + 2) % 4];
    harita.push(hareket); x += C.YON[hareket].dx; y += C.YON[hareket].dy; yol.push([x, y]);
    dogrula(x >= 0 && y >= 0 && x < sut && y < sat, 'mat dışına çıktı ' + kom.join(''));
  });
  const kontrol = C.calistir(bas, harita);
  dogrula(JSON.stringify(kontrol) === JSON.stringify(yol), 'harita karşılığı tutmadı');
  return { yol, son: yol[yol.length - 1], yon: y0, harita };
}
/* Üstten görünen Robi: yüz (gözler + tampon) baktığı yanda. gozsuz: çocuk çizsin */
function ust(x, y, s, yon, o) {
  o = o || {}; const k = s / 22, b = o.boya;
  let g = o.gozsuz ? '' : `<rect x="-11" y="-5" width="3.2" height="10" rx="1.2" fill="${b ? '#fff' : '#334155'}" stroke="${kz}" stroke-width=".8"/><rect x="7.8" y="-5" width="3.2" height="10" rx="1.2" fill="${b ? '#fff' : '#334155'}" stroke="${kz}" stroke-width=".8"/>`;
  g += `<rect x="-8.5" y="-9" width="17" height="18" rx="5" fill="${b ? '#fff' : '#38bdf8'}" stroke="${kz}" stroke-width="1.1"/>`;
  if (!o.gozsuz) g += `<rect x="-5.5" y="-10.6" width="11" height="2.4" rx="1.1" fill="${b ? '#fff' : '#f97316'}" stroke="${kz}" stroke-width=".7"/><circle cx="-3.3" cy="-4.6" r="1.7" fill="${kz}"/><circle cx="3.3" cy="-4.6" r="1.7" fill="${kz}"/><circle cx="-2.8" cy="-5.1" r=".55" fill="#fff"/><circle cx="3.8" cy="-5.1" r=".55" fill="#fff"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${C.YON[yon].aci}) scale(${f(k)})">${g}</g>`;
}
/* Bakış oku (yüzünden dışarı) */
function bakis(x, y, yon, d1, d2, renk) {
  const a = C.YON[yon]; const x1 = x + a.dx * d1, y1 = y + a.dy * d1, x2 = x + a.dx * d2, y2 = y + a.dy * d2;
  return `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${renk}" stroke-width=".9" stroke-dasharray="1.6 1.1"/><g transform="translate(${f(x2)},${f(y2)}) rotate(${a.aci})"><path d="M0,-1.6 L2,1.6 L-2,1.6Z" fill="${renk}"/></g>`;
}
/* Yerinde dönüş yayı (üzerinden geçilecek) */
function yay(cx, cy, r, saat) {
  const a0 = saat ? -150 : -30, a1 = saat ? 150 : -330; const rad = d => d * Math.PI / 180;
  const p = d => [cx + r * Math.cos(rad(d)), cy + r * Math.sin(rad(d))];
  const [x0, y0] = p(a0), [x1, y1] = p(a1);
  const uc = saat ? a1 + 90 : a1 - 90;
  return C.kesik(`M${f(x0)},${f(y0)} A${f(r)},${f(r)} 0 1,${saat ? 1 : 0} ${f(x1)},${f(y1)}`, { kalin: 1.2 }) + C.basla(x0, y0, 1.5) +
    `<g transform="translate(${f(x1)},${f(y1)}) rotate(${f(uc)})"><path d="M0,-2.6 L2.2,1.4 L-2.2,1.4Z" fill="#94a3b8"/></g>`;
}
/* Önden/arkadan figür (Robi ya da çocuk). kalk: 'L'|'R' (sayfanın solu/sağı), bant: bileklik konturu */
function figur(x, y, boy, o) {
  o = o || {}; const s = boy / 40;
  const kol = (sx) => {
    const yuk = o.kalk === (sx < 0 ? 'L' : 'R');
    const [hx, hy] = yuk ? [sx * 15, -17] : [sx * 14, 10];
    const [bx, by] = yuk ? [sx * 13.6, -13.4] : [sx * 13, 6.6];
    return `<line x1="${sx * 8.5}" y1="-1" x2="${hx}" y2="${hy}" stroke="${kz}" stroke-width="3.6" stroke-linecap="round"/><line x1="${sx * 8.5}" y1="-1" x2="${hx}" y2="${hy}" stroke="${o.cocuk ? '#fde68a' : '#7dd3fc'}" stroke-width="2.2" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="2.3" fill="${o.cocuk ? '#fde68a' : '#e0f2fe'}" stroke="${kz}" stroke-width=".6"/>` +
      (o.bant ? `<circle cx="${bx}" cy="${by}" r="2.5" fill="#fff" stroke="${kz}" stroke-width=".7"/>` : '');
  };
  let g = kol(-1) + kol(1);
  g += `<rect x="-6.5" y="11" width="5" height="8" rx="1.5" fill="#334155" stroke="${kz}" stroke-width=".6"/><rect x="1.5" y="11" width="5" height="8" rx="1.5" fill="#334155" stroke="${kz}" stroke-width=".6"/>`;
  if (o.cocuk) {
    g += `<rect x="-8.5" y="-4" width="17" height="16" rx="4" fill="#fca5a5" stroke="${kz}" stroke-width=".8"/><circle cx="0" cy="-11" r="7" fill="${o.arka ? '#92400e' : '#fde68a'}" stroke="${kz}" stroke-width=".8"/>`;
    if (!o.arka) g += `<path d="M-7,-13 Q0,-21 7,-13 Q0,-16 -7,-13Z" fill="#92400e"/><circle cx="-2.4" cy="-10.5" r=".9" fill="${kz}"/><circle cx="2.4" cy="-10.5" r=".9" fill="${kz}"/><path d="M-2,-7.6 Q0,-6 2,-7.6" fill="none" stroke="${kz}" stroke-width=".6"/>`;
  } else {
    g += `<line x1="0" y1="-20" x2="0" y2="-17" stroke="${kz}" stroke-width="1"/><circle cx="0" cy="-20.5" r="1.6" fill="#f97316" stroke="${kz}" stroke-width=".6"/>`;
    g += `<rect x="-9" y="-4" width="18" height="16" rx="4" fill="#38bdf8" stroke="${kz}" stroke-width="1"/><rect x="-8" y="-17.5" width="16" height="13" rx="4.5" fill="${o.arka ? '#7dd3fc' : '#e0f2fe'}" stroke="${kz}" stroke-width="1"/>`;
    if (o.arka) g += `<rect x="-5" y="-1" width="10" height="9" rx="1.2" fill="#e2e8f0" stroke="${kz}" stroke-width=".6"/>` + [[-3.8, .2], [3.8, .2], [-3.8, 6.8], [3.8, 6.8]].map(p => `<circle cx="${p[0]}" cy="${p[1]}" r=".5" fill="${kz}"/>`).join('');
    else g += `<circle cx="-3.2" cy="-11.5" r="1.5" fill="${kz}"/><circle cx="3.2" cy="-11.5" r="1.5" fill="${kz}"/><path d="M-2.6,-8 Q0,-6 2.6,-8" fill="none" stroke="${kz}" stroke-width=".8" stroke-linecap="round"/>` + ['#16a34a', '#facc15', '#dc2626'].map((c, i) => `<circle cx="${-4 + i * 4}" cy="4" r="1.3" fill="${c}" stroke="${kz}" stroke-width=".4"/>`).join('');
  }
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">${g}</g>`;
}
/* Dönüş çarkı: 4 dilim, resimler ikon (boya: kontur) */
const CARK = { I: 'elma', S: 'top', G: 'kedi', L: 'cicek' };
const CARK_TR = { I: 'elma', S: 'top', G: 'kedi', L: 'çiçek' };
function cark(cx, cy, r, o) {
  o = o || {}; const d = r * .707;
  let g = `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" stroke="${kz}" stroke-width=".6"/><line x1="${f(cx - d)}" y1="${f(cy - d)}" x2="${f(cx + d)}" y2="${f(cy + d)}" stroke="#94a3b8" stroke-width=".4"/><line x1="${f(cx - d)}" y1="${f(cy + d)}" x2="${f(cx + d)}" y2="${f(cy - d)}" stroke="#94a3b8" stroke-width=".4"/>`;
  SIRA.forEach(k => { g += C.ikon(CARK[k], cx + C.YON[k].dx * r * .64, cy + C.YON[k].dy * r * .64, r * .5, { boya: o.boya }); });
  g += `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r * .09)}" fill="#fff" stroke="${kz}" stroke-width=".5"/>`;
  if (o.kes) g += C.kesik(`M${f(cx - r - 1.6)},${f(cy)} a${f(r + 1.6)},${f(r + 1.6)} 0 1,0 ${f(2 * (r + 1.6))},0 a${f(r + 1.6)},${f(r + 1.6)} 0 1,0 ${f(-2 * (r + 1.6))},0`, { kalin: .8 });
  return g;
}
const ayr = x => `<line x1="${f(x)}" y1="3" x2="${f(x)}" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`;
const mat = (x, y, n, hu) => { let g = ''; for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) g += `<rect x="${f(x + c * hu)}" y="${f(y + r * hu)}" width="${f(hu)}" height="${f(hu)}" fill="#fff" stroke="#64748b" stroke-width=".35"/>`; return g + `<rect x="${f(x)}" y="${f(y)}" width="${f(n * hu)}" height="${f(n * hu)}" fill="none" stroke="${kz}" stroke-width=".6"/>`; };

module.exports = {
  kopru: 'İleri-geri yürümeyi öğrendik → bugün Robi yerinde dönüyor → sonra dönüp ilerleyerek yol bulacağız.',
  sayfalar: [
    /* ---------- S2 · Robi Nereye Bakıyor? ---------- */
    { baslik: 'Robi Nereye Bakıyor?', emoji: '👀', kisa: 'bakış yönünü bul', alt: 'Robi\'ye yukarıdan bakıyoruz: gözleri ve turuncu tamponu baktığı yanı gösterir',
      olustur() {
        /* 3 yaş */
        const p3 = [{ y: 'I', a: '🍎', b: '⚽' }, { y: 'S', a: '🧸', b: '🌼' }, { y: 'G', a: '🎈', b: '🍪' }];
        let g3 = p3.map((p, i) => {
          const cx = 4 + i * 57 + 28; let g = ust(cx, 22, 15, p.y);
          const yatay = p.y === 'S' || p.y === 'L';
          const A = yatay ? [cx - 20, 22] : [cx, 6], Bp = yatay ? [cx + 20, 22] : [cx, 38];
          return g + em(A[0], A[1], p.a, 8) + yuvarlak(A[0], A[1], 5.6) + em(Bp[0], Bp[1], p.b, 8) + yuvarlak(Bp[0], Bp[1], 5.6);
        }).join('') + ayr(61) + ayr(118);
        const c3 = p3.map(p => p.y === 'I' || p.y === 'L' ? p.a : p.b);
        /* 4 yaş */
        const y4 = ['I', 'S', 'G', 'L'];
        let g4 = y4.map((y, i) => { const cx = 4 + i * 41 + 20; return C.kutu(cx - 19, 2, 38, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + ust(cx, 22, 13, y) + (i === 0 ? bakis(cx, 22, y, 8.5, 18, '#94a3b8') + T(cx + 11, 39, 'örnek', 2.5, '#94a3b8') : ''); }).join('');
        /* 5 yaş: 3x3 mat */
        const p5 = [{ y: 'L', ik: { I: '🍓', S: '🚗', G: '🐟', L: '🎁' } }, { y: 'G', ik: { I: '🌙', S: '🍌', G: '🐣', L: '🪁' } }, { y: 'S', ik: { I: '🥕', S: '🏠', G: '⭐', L: '🧦' } }];
        let g5 = p5.map((p, i) => { const x = 8 + i * 56, hu = 12, cx = x + 18, cy = 22; let g = mat(x, 4, 3, hu) + ust(cx, cy, 10, p.y); SIRA.forEach(k => { g += em(cx + C.YON[k].dx * hu, cy + C.YON[k].dy * hu, p.ik[k], 7); }); return g; }).join('');
        const c5 = p5.map(p => p.ik[p.y]);
        /* 6 yaş: gözleri sen çiz */
        const p6 = [{ y: 'S', e: '🍦' }, { y: 'I', e: '🐞' }, { y: 'L', e: '🎂' }, { y: 'G', e: '🦆' }];
        let g6 = p6.map((p, i) => { const cx = 4 + i * 41 + 20; const yat = p.y === 'S' || p.y === 'L'; const ex = cx + C.YON[p.y].dx * 13, ey = 22 + C.YON[p.y].dy * 15; return C.kutu(cx - 19, 2, 38, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + ust(yat ? cx - 4 * C.YON[p.y].dx : cx, yat ? 22 : 22 - 3 * C.YON[p.y].dy, 13, 'I', { gozsuz: true, boya: true }) + em(ex, ey, p.e, 8); }).join('');
        return [
          B(3, 'Robi\'nin yüzü hangi yana bakıyor? Baktığı resmi yuvarlak içine al.', 'bakış yönü · dikkat', g3, `Cevap: ${c3.join(' · ')}. Gözler ve turuncu tampon Robi\'nin önüdür. Siz de bir oyuncağın "yüzünü" çevirip sorun.`),
          B(4, 'Her Robi\'nin yüzünden çıkan bir bakış oku çiz. İlki örnek!', 'yön · ince motor', g4, 'Oklar sırayla yukarıyı, sağı, aşağıyı ve solu göstermeli. Ok her zaman gözlerin olduğu yandan çıkar.'),
          B(5, 'Robi neye bakıyor? Her matta Robi\'nin yüzünün önündeki resmi yuvarlak içine al.', 'bakış yönü · konum', g5, `Cevap: ${c5.join(' · ')}. Robi dönünce matta yeri değişmez; yalnız yüzü başka kareye bakar.`),
          B(6, 'Robi\'ler resme baksın! Her Robi\'ye resme bakacak biçimde gözlerini ve tamponunu çiz.', 'yön · üretme', g6, 'Gözler: 1. sağ yanına, 2. üst yanına, 3. sol yanına, 4. alt yanına çizilir. Tampon gözlerin önündedir.')
        ];
      } },
    /* ---------- S3 · Çeyrek Dönüş ---------- */
    { baslik: 'Çeyrek Dönüş', emoji: '🔄', kisa: 'yeni bakış yönü', alt: 'SAĞ kartı Robi\'yi yerinde saat yönünde, SOL kartı ters yönde çeyrek döndürür',
      olustur() {
        /* 3 yaş */
        let g3 = ust(34, 22, 17, 'I') + yay(34, 22, 15, true) + ust(138, 22, 17, 'S') + yay(138, 22, 15, false);
        g3 += T(86, 10, 'Robi yerinde döner,', 3.1, '#475569') + T(86, 15, 'yeri değişmez.', 3.1, '#475569') + SIRA.map((k, i) => ust(68 + i * 12, 30, 8, k)).join('') + T(86, 41, 'yukarı · sağ · aşağı · sol', 2.5, '#94a3b8');
        /* 4 yaş: yalnız SAĞ */
        const q4 = [{ bas: 'I', sec: ['L', 'S', 'G'] }, { bas: 'S', sec: ['G', 'I', 'L'] }];
        const c4 = q4.map(q => { const c = don(q.bas, 'S'); dogrula(q.sec.includes(c), 's3 4 yaş seçenek'); return q.sec.indexOf(c) + 1; });
        let g4 = q4.map((q, i) => { const x = i * 86; return ust(x + 10, 22, 13, q.bas) + C.okKart('S', x + 19, 15.6, 10) + T(x + 35, 23.5, '→', 4.6, '#94a3b8') + q.sec.map((s, j) => ust(x + 45 + j * 15.5, 22, 11, s) + yuvarlak(x + 45 + j * 15.5, 22, 7.4)).join(''); }).join('') + ayr(86);
        /* 5 yaş: bir dönüş, gözleri çiz */
        const q5 = [['I', 'L'], ['S', 'S'], ['G', 'L'], ['L', 'S']];
        const c5 = q5.map(q => don(q[0], q[1]));
        let g5 = q5.map((q, i) => { const x = 2 + i * 43; return ust(x + 8, 22, 13, q[0]) + C.okKart(q[1], x + 16, 15.9, 9.5) + T(x + 28.5, 23.5, '→', 4, '#94a3b8') + ust(x + 35.5, 22, 13, 'I', { gozsuz: true, boya: true }); }).join('') + ayr(44) + ayr(87) + ayr(130);
        /* 6 yaş: iki dönüş */
        const q6 = [['I', ['S', 'S']], ['S', ['L', 'L']], ['I', ['S', 'L']], ['L', ['L', 'L']]];
        const c6 = q6.map(q => donler(q[0], q[1]));
        let g6 = q6.map((q, i) => { const x = 2 + (i % 2) * 86, y = 11.5 + Math.floor(i / 2) * 21.5; return T(x + 3, y + 1.2, (i + 1) + '.', 3.2, '#64748b') + ust(x + 16, y, 14, q[0]) + kartlar(q[1], x + 27, y - 6.4, 10, 1.5) + T(x + 57, y + 1.5, '→', 4.6, '#94a3b8') + ust(x + 70, y, 14, 'I', { gozsuz: true, boya: true }); }).join('') + ayr(86) + `<line x1="4" y1="22" x2="168" y2="22" stroke="#e2e8f0" stroke-width=".5"/>`;
        return [
          B(3, 'Robi yerinde fırıldak gibi döner! Robi\'lerin etrafındaki yuvarlak okların üzerinden geç.', 'dönme · ince motor', g3, 'Dönünce Robi\'nin yeri değişmez, yalnız yüzü başka yana bakar. Siz de yerinizde dönüp "Şimdi neye bakıyorum?" oynayın.'),
          B(4, 'Robi SAĞA dönünce yüzü nereye bakar? Doğru Robi\'yi yuvarlak içine al.', 'çeyrek dönüş · SAĞ', g4, `Cevap: 1. soruda ${c4[0]}. resim (sağa bakan), 2. soruda ${c4[1]}. resim (aşağı bakan). SAĞ dönüş saat yönündedir.`),
          B(5, 'Robi bu kartla döndü. Boş Robi\'ye yeni bakış yönüne göre gözlerini çiz.', 'çeyrek dönüş · SAĞ-SOL', g5, `Cevap: ${c5.map(c => SAYFA_YON[c]).join(', ')} bakar. SAĞ saat yönünde, SOL ters yönde bir çeyrek döndürür; Robi yerinde kalır.`),
          B(6, 'İki kez döndü! İki karttan sonra Robi nereye bakar? Boş Robi\'ye gözlerini çiz.', 'art arda dönüş · akıl yürütme', g6, `Cevap: ${c6.map(c => SAYFA_YON[c]).join(', ')}. SAĞ ve SOL birbirini götürür (3. soru); iki SAĞ ya da iki SOL, Robi\'yi tam ters çevirir.`)
        ];
      } },
    /* ---------- S4 · Senin Sağın, Robi'nin Sağı ---------- */
    { baslik: 'Senin Sağın, Robi\'nin Sağı', emoji: '🪞', kisa: 'kimin sağı?', alt: 'Robi sırtını dönünce sağı senin sağınla aynı yanda; sana bakınca ters yanda',
      olustur() {
        /* 3 yaş */
        let g3 = figur(54, 23, 40, { cocuk: true, arka: true, bant: true }) + figur(118, 23, 40, { arka: true, bant: true });
        g3 += T(86, 12, 'İkisi de', 2.8, '#64748b') + T(86, 16.5, 'arkası dönük', 2.8, '#64748b') + `<circle cx="15" cy="18" r="4.5" fill="#2563eb" stroke="${kz}" stroke-width=".5"/>` + T(15, 28, 'sağ', 3.2) + T(15, 32.5, '= mavi', 2.7, '#64748b') + em(158, 20, '✋', 9);
        /* 4 yaş */
        let g4 = figur(44, 21, 36, { arka: true, bant: true }) + T(44, 42, 'sırtı sana dönük', 2.8, '#475569') + figur(128, 21, 36, { bant: true }) + T(128, 42, 'sana bakıyor', 2.8, '#475569') + ayr(86);
        /* 5 yaş */
        const p5 = [{ arka: false, k: 'L' }, { arka: true, k: 'L' }, { arka: false, k: 'R' }, { arka: true, k: 'R' }];
        const c5 = p5.map(p => (p.arka ? p.k === 'R' : p.k === 'L') ? 'SAĞ' : 'SOL');
        let g5 = p5.map((p, i) => { const cx = 4 + i * 41 + 20; return figur(cx, 19, 30, { arka: p.arka, kalk: p.k }) + T(cx - 7, 41, 'SAĞ', 3.2) + T(cx + 7, 41, 'SOL', 3.2); }).join('') + ayr(45) + ayr(86) + ayr(127);
        /* 6 yaş: üstten; Robi sana bakıyor */
        const p6 = [{ y: 'G', c: 'S', a: '🍐', b: '🧁' }, { y: 'G', c: 'L', a: '🐸', b: '🚲' }, { y: 'I', c: 'S', a: '🥨', b: '🦋' }];
        const c6 = p6.map(p => { const yeni = don(p.y, p.c); dogrula(yeni === 'L' || yeni === 'S', 's4 6 yaş'); return yeni === 'L' ? p.a : p.b; });
        let g6 = p6.map((p, i) => { const cx = 4 + i * 57 + 28; return ust(cx, 15, 14, p.y) + C.okKart(p.c, cx - 4.5, 27.5, 9) + em(cx - 20, 15, p.a, 8) + yuvarlak(cx - 20, 15, 5.6) + em(cx + 20, 15, p.b, 8) + yuvarlak(cx + 20, 15, 5.6); }).join('') + ayr(61) + ayr(118);
        return [
          B(3, 'Sağ elini kaldır! İkisinin de senin sağ elinin yanındaki bilekliğini maviye boya.', 'sağ-sol · beden', g3, 'İkisi de sırtı dönük durduğu için sağ elleri sayfanın sağ yanında. Önce çocuğunuz kendi sağ elini kaldırsın.'),
          B(4, 'İki Robi\'nin de SAĞ bilekliğini maviye, SOL bilekliğini sarıya boya.', 'bakış açısı · sağ-sol', g4, 'Sırtı dönük Robi: sağı sayfanın sağında. Sana bakan Robi: sağı sayfanın solunda! Karşınıza geçip el sıkışarak deneyin.'),
          B(5, 'Hangi elini kaldırdı: sağını mı, solunu mu? SAĞ ya da SOL yazısını yuvarlak içine al.', 'bakış açısı · ayırt etme', g5, `Cevap: ${c5.join(', ')}. Yüzü görünen Robi bize bakıyor; onun sağı bizim solumuza düşer.`),
          B(6, 'Robi\'ye bu kartı verdin. Kendi sağına ya da soluna döner. Hangi resme bakar?', 'dönüş · bakış açısı', g6, `Cevap: ${c6.join(' · ')}. Sana bakan Robi SAĞA dönünce senin soluna bakar! 3. Robi sırtı dönük: sağı senin sağın.`)
        ];
      } },
    /* ---------- S5 · Dönüş Çarkı Yapalım ---------- */
    { baslik: 'Dönüş Çarkı Yapalım', emoji: '✂️', kisa: 'kes, tak, çevir', alt: 'Aileyle: çarkı ve Robi\'yi kesin, Robi\'yi ortaya kalemle tutturun, kartlarla çevirin',
      olustur() {
        /* 3 yaş */
        let g3 = cark(30, 22, 19, { boya: true, kes: true }) + em(56, 6, '✂️', 6);
        g3 += cark(84, 22, 12, {}) + T(84, 41, 'örnek', 2.5, '#94a3b8');
        g3 += [['🖍️', '1. boya'], ['✂️', '2. büyüğün kessin'], ['🔄', '3. çevir, söyle']].map((s, i) => em(110, 9 + i * 13, s[0], 6.5) + T(117, 10.2 + i * 13, s[1], 3, kz, { hiza: 'start' })).join('');
        /* 4 yaş: Robi göstergesi + SAĞ kartları */
        const gosterge = (x, y) => C.kutu(x - 11, y - 18, 22, 37, { kesik: 1.1, dolgu: '#fff' }) + `<path d="M${f(x)},${f(y - 16)} L${f(x + 3.5)},${f(y - 10)} L${f(x + 1.4)},${f(y - 10)} L${f(x + 1.4)},${f(y - 6)} L${f(x - 1.4)},${f(y - 6)} L${f(x - 1.4)},${f(y - 10)} L${f(x - 3.5)},${f(y - 10)}Z" fill="#fff" stroke="${kz}" stroke-width=".6"/>` + ust(x, y + 4, 17, 'I', { boya: true });
        let g4 = gosterge(16, 22) + em(33, 6, '✂️', 6);
        g4 += cark(58, 20.5, 17, {}) + ust(58, 20.5, 9, 'S') + T(58, 42.3, 'böyle olacak', 2.5, '#94a3b8');
        g4 += [0, 1].map(i => C.kutu(87 + i * 20, 8, 17, 21, { kesik: 1, dolgu: '#fff' }) + C.okKart('S', 89 + i * 20, 10, 13)).join('') + T(106, 35, 'SAĞ kartları', 2.8, '#475569');
        g4 += T(150, 14, 'SAĞ kartını', 2.9, '#475569') + T(150, 18.8, 'çekince Robi\'yi', 2.9, '#475569') + T(150, 23.6, 'bir çeyrek', 2.9, '#475569') + T(150, 28.4, 'saat yönünde', 2.9, '#475569') + T(150, 33.2, 'çevir.', 2.9, '#475569');
        /* 5 yaş: SAĞ/SOL kartları + puan yıldızları */
        let g5 = ['S', 'S', 'L', 'L', 'S', 'L'].map((c, i) => C.kutu(3 + i * 17.5, 6, 15.5, 19, { kesik: 1, dolgu: '#fff' }) + C.okKart(c, 4.8 + i * 17.5, 7.6, 12)).join('') + em(110, 5, '✂️', 6);
        g5 += T(55, 33, 'Kart çek → Robi\'yi çevir', 3.1, '#475569') + T(55, 39, '→ baktığı resmi söyle', 3.1, '#475569');
        g5 += [0, 1, 2, 3, 4].map(i => C.ikon('yildiz', 118 + i * 10.5, 18, 9.5, { boya: true })).join('') + T(139, 32, 'Her doğru tura', 2.8, '#64748b') + T(139, 37, 'bir yıldız boya', 2.8, '#64748b');
        /* 6 yaş: görev kartları */
        const g6v = [['I', 'S', 1], ['I', 'L', 1], ['S', 'G', 1], ['I', 'G', 2]];
        const cev6 = g6v.map(([a, b, n]) => { const yol = n === 1 ? [don(a, 'S') === b ? 'S' : 'L'] : ['S', 'S']; dogrula(donler(a, yol) === b && yol.length === n, 's5 6 yaş'); return `${CARK_TR[a]}→${CARK_TR[b]}: ${yol.map(c => AD[c]).join(', ')}${n === 2 ? ' (ya da SOL, SOL)' : ''}`; });
        let g6 = g6v.map(([a, b], i) => { const x = 3 + i * 42.5; return C.kutu(x, 2, 39.5, 40, { kesik: 1, dolgu: '#fff' }) + C.ikon(CARK[a], x + 9, 10, 9) + T(x + 19.7, 11.5, '→', 4.4, '#94a3b8') + C.ikon(CARK[b], x + 30, 10, 9) + C.okKart('S', x + 8, 19, 9, { bos: true }) + C.okKart('S', x + 22, 19, 9, { bos: true }) + T(x + 19.7, 38.5, 'en az kaç dönüş?', 2.5, '#64748b'); }).join('');
        return [
          B(3, 'Çarkın resimlerini boya. Büyüğün kessin, sonra çevirip resimlerin adını söyle.', 'boyama · el becerisi', g3, 'Makası bir büyük kullansın. Çark: yukarıda elma, sağda top, aşağıda kedi, solda çiçek. Bu çarkı 4–6 yaş da kullanacak.'),
          B(4, 'Robi göstergesini boya ve kesin. SAĞ kartı çekince Robi\'yi bir çeyrek sağa çevir.', 'çeyrek dönüş · oyun', g4, 'Makası bir büyük kullansın. Robi\'yi çarkın ortasına koyup ortadan kalem ucuyla bastırın; Robi kâğıt üzerinde döner.'),
          B(5, 'SAĞ-SOL kartlarını kesin, karıştırın. Kart çek, Robi\'yi çevir, baktığı resmi söyle.', 'SAĞ-SOL dönüş · oyun', g5, 'Makası bir büyük kullansın. Robi elmaya bakarak başlar. SAĞ: saat yönünde çeyrek, SOL: ters yönde çeyrek. Sırayla oynayın.'),
          B(6, 'Robi ilk resme bakıyor; ikinciye baksın diye hangi dönüşler gerekir? Kutulara çiz.', 'dönüş planlama', g6, 'Cevap: ' + cev6.join(' · ') + '.')
        ];
      } },
    /* ---------- S6 · Dönerek Yürü ---------- */
    { baslik: 'Dönerek Yürü', emoji: '🚶', kisa: 'dön ve ilerle', alt: 'Gerçek Robi gibi: önce yerinde döner, sonra İLERİ ile yüzünün baktığı yana yürür',
      olustur() {
        /* 3 yaş: dönmüş Robi + İLERİ */
        const p3 = [{ y: 'S', a: '🌻', b: '🍉' }, { y: 'L', a: '🐢', b: '🧃' }];
        const c3 = p3.map(p => { const r = yuru([1, 0], p.y, ['I'], 3, 1); return r.son[0] === 0 ? p.a : p.b; });
        let g3 = p3.map((p, i) => { const x = i * 86, hu = 17, rx = x + 24; let g = C.okKart('I', x + 4, 12.4, 15); for (let c = 0; c < 3; c++) g += `<rect x="${f(rx + c * hu)}" y="13.5" width="${hu}" height="${hu}" fill="#fff" stroke="#64748b" stroke-width=".35"/>`; g += `<rect x="${f(rx)}" y="13.5" width="${3 * hu}" height="${hu}" fill="none" stroke="${kz}" stroke-width=".6"/>`; g += ust(rx + 1.5 * hu, 22, 14, p.y) + em(rx + hu / 2, 22, p.a, 10) + yuvarlak(rx + hu / 2, 22, 7.4) + em(rx + 2.5 * hu, 22, p.b, 10) + yuvarlak(rx + 2.5 * hu, 22, 7.4); return g; }).join('') + ayr(86);
        /* 4 yaş: 3x3 matta dön + ilerle */
        const ik4 = { I: '🍒', S: '🐠', G: '🥥', L: '🦔' };
        const k4 = [['S', 'I'], ['S', 'S', 'I']];
        const c4 = k4.map(k => { const r = yuru([1, 1], 'I', k, 3, 3); const d = SIRA.find(s => r.son[0] === 1 + C.YON[s].dx && r.son[1] === 1 + C.YON[s].dy); dogrula(d, 's6 4 yaş'); return ik4[d]; });
        let g4 = k4.map((k, i) => { const x = 2 + i * 86, hu = 12, cx = x + 18, cy = 22; let g = mat(x, 4, 3, hu) + ust(cx, cy, 10, 'I'); SIRA.forEach(s => { g += em(cx + C.YON[s].dx * hu, cy + C.YON[s].dy * hu, ik4[s], 7); }); return g + kartlar(k, x + 41, 15.6, 10, 1.5); }).join('') + ayr(86);
        /* 5 yaş */
        const k5 = ['I', 'I', 'S', 'I', 'I'], r5 = yuru([0, 3], 'I', k5, 5, 4);
        let g5 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.5 }) + ust(3 + 4.75, 3 + 3 * 9.5 + 4.75, 7.5, 'I') + kartlar(k5, 54, 3, 8.4, 1);
        g5 += T(54, 26, 'En son nereye bakıyor?', 2.8, kz, { hiza: 'start' }) + SIRA.map((s, i) => { const x = 60 + i * 11; return `<g transform="translate(${x},35) rotate(${C.YON[s].aci})"><path d="M0,-3.6 L3,0 L1.1,0 L1.1,3.4 L-1.1,3.4 L-1.1,0 L-3,0Z" fill="${kz}"/></g>` + yuvarlak(x, 35, 4.6); }).join('');
        g5 += C.kutu(113, 3, 56, 38, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + T(141, 9, 'Hatırla: SAĞ = yerinde dön', 2.6, '#475569') + ust(124, 22, 10, 'I') + T(134, 23.5, '→', 4, '#94a3b8') + C.okKart('S', 137.5, 15, 7) + T(149, 23.5, '→', 4, '#94a3b8') + ust(158, 22, 10, 'S') + T(141, 37, 'yer aynı, yüz sağda', 2.6, '#64748b');
        const sonAd5 = `soldan ${r5.son[0] + 1}., alttan ${4 - r5.son[1]}. kare`;
        /* 6 yaş: kendi kodunu yaz */
        const hedef = [3, 1], k6 = ['I', 'I', 'S', 'I', 'I', 'I'], r6 = yuru([0, 3], 'I', k6, 6, 4);
        dogrula(r6.son[0] === hedef[0] && r6.son[1] === hedef[1], 's6 6 yaş hedef');
        let g6 = C.izgara({ x: 3, y: 3, sut: 6, sat: 4, hucre: 9.5, hedef: { x: hedef[0], y: hedef[1], ikon: 'bayrak' }, engeller: [{ x: 4, y: 3, ikon: 'tas' }, { x: 2, y: 2, ikon: 'agac' }] }) + ust(3 + 4.75, 3 + 3 * 9.5 + 4.75, 7.5, 'I');
        g6 += [0, 1, 2, 3, 4, 5].map(i => C.okKart('I', 65 + (i % 3) * 10.5, 3 + Math.floor(i / 3) * 13, 8.6, { bos: true })).join('');
        g6 += T(130, 9, 'Bayrağa varınca', 2.8, '#475569') + T(130, 13.5, 'Robi nereye bakar?', 2.8, '#475569') + ust(130, 28, 13, 'I', { gozsuz: true, boya: true }) + T(130, 41.5, 'gözlerini çiz', 2.6, '#94a3b8');
        return [
          B(3, 'Robi\'nin yüzü yana bakıyor. İLERİ (yukarı oklu) kartla nereye gider? Yuvarlak içine al.', 'bakış · İLERİ', g3, `Cevap: ${c3.join(' · ')}. İLERİ (yukarı oklu kart) Robi\'yi yüzünün baktığı yana götürür. Kâğıt harita oklarında İLERİ hep yukarıdır.`),
          B(4, 'Robi yukarı bakıyor. Önce dön, sonra ilerle. Vardığı resmi yuvarlak içine al.', 'dönüş + ilerleme', g4, `Cevap: ${c4.join(' · ')}. Burada SAĞ, Robi\'yi yerinde döndürür (gerçek robot gibi); İLERİ (yukarı oklu) yüzün baktığı yana yürütür.`),
          B(5, 'Kodu gerçek Robi gibi yap: SAĞ = yerinde dön. Yolu çiz, durduğu kareye X koy.', 'dönüş · kod okuma', g5, `Cevap: ${sonAd5}; Robi sağa bakar. Burada SAĞ yürütmez, yalnız döndürür; İLERİ (yukarı oklu) yürütür.`),
          B(6, 'Robi\'yi gerçek robot gibi bayrağa götür: 6 kutuya dönüş ve ilerleme kartlarını çiz.', 'dönüş · planlama', g6, 'Cevap: İLERİ (yukarı oklu), İLERİ, SAĞ, İLERİ, İLERİ, İLERİ; Robi sağa bakar. Kâğıt haritada aynı yol: İLERİ, İLERİ, SAĞ, SAĞ, SAĞ.')
        ];
      } }
  ]
};

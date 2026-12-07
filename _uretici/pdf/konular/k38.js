/* Konu 38 · Evet mi, hayır mı? Sınıflandırma — Sürüm 16 konu modülü
   Matematik kuralı: rakamla toplama yok; say, sütun boya, çok/az/eşit karşılaştır. */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, yuvarlak, sayiKutu, nokta } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k38: ' + m); };
const cerceve = (x, y, w, h, o) => C.kutu(x, y, w, h, Object.assign({ dolgu: '#fff', cizgi: '#e2e8f0', rx: 2.4 }, o || {}));
const onayDaire = (x, y, r, tip) => tip === 'e'
  ? `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#16a34a" stroke-width=".7"/><path d="M${f(x - r * .45)},${f(y)} l${f(r * .3)},${f(r * .35)} l${f(r * .6)},${f(-r * .65)}" fill="none" stroke="#16a34a" stroke-width=".8" stroke-linecap="round" stroke-linejoin="round"/>`
  : `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#dc2626" stroke-width=".7"/><path d="M${f(x - r * .35)},${f(y - r * .35)} l${f(r * .7)},${f(r * .7)} M${f(x + r * .35)},${f(y - r * .35)} l${f(-r * .7)},${f(r * .7)}" stroke="#dc2626" stroke-width=".8" stroke-linecap="round"/>`;
const etiket = (x, y, t, renk, dolgu) => { const w = t.length * 1.9 + 5; return `<rect x="${f(x - w / 2)}" y="${f(y - 3.6)}" width="${f(w)}" height="6.2" rx="3.1" fill="${dolgu || '#fff'}" stroke="${renk}" stroke-width=".6"/>` + yz(x, y + 1.2, t, { boy: 3, renk }); };
const kutuCiz = (x, y, w, h, renk, ad) => `<path d="M${f(x)},${f(y + 4)} L${f(x + w)},${f(y + 4)} L${f(x + w - 2)},${f(y + h)} L${f(x + 2)},${f(y + h)}Z" fill="#fef3c7" stroke="#92400e" stroke-width=".6"/><path d="M${f(x)},${f(y + 4)} L${f(x - 3)},${f(y)} M${f(x + w)},${f(y + 4)} L${f(x + w + 3)},${f(y)}" stroke="#92400e" stroke-width=".6"/>` + etiket(x + w / 2, y + h / 2 + 2, ad, renk);
const SEKIL = (x, y, tip, s) => {
  const st = 'fill="#fff" stroke="#0f172a" stroke-width=".7" stroke-linejoin="round"';
  if (tip === 'kare') return `<rect x="${f(x - s / 2)}" y="${f(y - s / 2)}" width="${f(s)}" height="${f(s)}" ${st}/>`;
  if (tip === 'daire') return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s / 2)}" ${st}/>`;
  if (tip === 'oval') return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(s * .62)}" ry="${f(s * .38)}" ${st}/>`;
  if (tip === 'ucgen') return `<path d="M${f(x)},${f(y - s * .5)} L${f(x + s * .58)},${f(y + s * .45)} L${f(x - s * .58)},${f(y + s * .45)}Z" ${st}/>`;
  let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? s * .22 : s * .52; d += (i ? 'L' : 'M') + f(x + Math.cos(a) * r) + ',' + f(y + Math.sin(a) * r); }
  return `<path d="${d}Z" ${st}/>`;
};
/* Çorap: desen ve boy (boy 1 = büyük). x,y sol üst; flip: ayak sola */
function corap(x, y, s, desen, o) {
  o = o || {}; const k = s / 18; const t = (a, b) => f(x + (o.ters ? (14 - a) : a) * k) + ',' + f(y + b * k);
  let g = `<path d="M${t(0, 0)} L${t(7, 0)} L${t(7, 10.5)} Q${t(7, 12)} ${t(8.5, 12)} L${t(12, 12)} Q${t(14.5, 12)} ${t(14.5, 15)} Q${t(14.5, 18)} ${t(11.5, 18)} L${t(3, 18)} Q${t(0, 18)} ${t(0, 15)} Z" fill="${o.dolgu || '#fff'}" stroke="#0f172a" stroke-width="${f(.6)}" stroke-linejoin="round"/>`;
  g += `<line x1="${t(0, 2)}".replace(',', '"') />`.slice(0, 0); // (boş)
  const L = (a1, b1, a2, b2) => { const p = t(a1, b1).split(','), q = t(a2, b2).split(','); return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="#0f172a" stroke-width="${f(.5)}"/>`; };
  const D = (a, b, r) => { const p = t(a, b).split(','); return `<circle cx="${p[0]}" cy="${p[1]}" r="${f(r * k)}" fill="#0f172a"/>`; };
  g += L(0, 2, 7, 2);
  if (desen === 'cizgili') g += L(0, 4.5, 7, 4.5) + L(0, 7, 7, 7) + L(0, 9.5, 7, 9.5);
  else if (desen === 'benekli') g += D(2, 4.5, .8) + D(5, 6.5, .8) + D(2.3, 8.8, .8) + D(5, 3.6, .6) + D(9, 15, .8);
  else if (desen === 'yildizli') { const p = t(3.5, 6.5).split(','); let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 1.1 : 2.6) * k; d += (i ? 'L' : 'M') + f(+p[0] + Math.cos(a) * r) + ',' + f(+p[1] + Math.sin(a) * r); } g += `<path d="${d}Z" fill="#0f172a"/>`; }
  else if (desen === 'zikzak') { const pts = [[0, 6], [1.75, 4], [3.5, 6], [5.25, 4], [7, 6]].map(([a, b]) => t(a, b)).join(' '); g += `<polyline points="${pts}" fill="none" stroke="#0f172a" stroke-width="${f(.55)}"/>`; }
  return g;
}

module.exports = {
  kopru: 'Kodla resim çizdik → bugün nesneleri evet–hayır sorularıyla gruplara ayırıp sayıyor, çok–az–eşit diye karşılaştırıyoruz → sırada mühendis gibi tasarlamak var.',
  sayfalar: [
    /* ---------------- 1 · Evet–Hayır Kutusu ---------------- */
    {
      baslik: 'Evet–Hayır Kutusu', emoji: '📦', kisa: 'bir soru, iki grup',
      alt: 'Bilgisayarlar da bilgiyi evet–hayır sorularıyla ayırır',
      olustur() {
        /* 3 yaş: Yenir mi? */
        const it3 = [['🍌', 'muz', 'e'], ['🧸', 'ayıcık', 'h'], ['🥕', 'havuç', 'e'], ['👟', 'ayakkabı', 'h']];
        let g3 = etiket(14, 6, 'Yenir mi?', '#0d9488', '#ccfbf1');
        it3.forEach(([e, t], i) => { const x = 40 + i * 35; g3 += cerceve(x - 15, 1.5, 30, 41) + em(x, 12, e, 12) + yz(x, 23.5, t, { boy: 2.6, renk: '#475569' }) + onayDaire(x - 6.5, 33.5, 4.5, 'e') + onayDaire(x + 6.5, 33.5, 4.5, 'h'); });
        g3 += yz(12, 30, 'evet ✓', { boy: 2.6, renk: '#16a34a' }) + yz(12, 36, 'hayır ✗', { boy: 2.6, renk: '#dc2626' });
        /* 4 yaş: Tekerleği var mı? — EVET / HAYIR kutusu */
        const it4 = ['🚲', '🍎', '🚗', '🐢', '🛴', '🎈'];
        let g4 = kutuCiz(6, 14, 30, 26, '#16a34a', 'EVET') + kutuCiz(136, 14, 30, 26, '#dc2626', 'HAYIR') + etiket(86, 4.5, 'Tekerleği var mı?', '#db2777', '#fce7f3');
        it4.forEach((e, i) => { const x = 58 + (i % 3) * 28, y = 17 + Math.floor(i / 3) * 15; g4 += em(x, y, e, 10) + nokta(x, y + 6.4); });
        /* 5 yaş: Suda yaşar mı? — boya, say, karşılaştır */
        const it5 = [['🐟', 'e'], ['🐄', 'h'], ['🐙', 'e'], ['🐈', 'h'], ['🐬', 'e'], ['🐓', 'h'], ['🐳', 'e'], ['🐑', 'h']];
        const ev5 = it5.filter(x => x[1] === 'e').length, hy5 = it5.length - ev5;
        dogrula(ev5 === 4 && hy5 === 4, '5 yaş sayılar');
        let g5 = etiket(28, 5, 'Suda yaşar mı?', '#7c3aed', '#ede9fe');
        it5.forEach(([e], i) => { const x = 10 + i * 13.2; g5 += em(x, 16, e, 9) + `<circle cx="${f(x)}" cy="16" r="6" fill="none" stroke="#cbd5e1" stroke-width=".4"/>`; });
        g5 += yz(120, 10, 'EVET', { boy: 3, renk: '#16a34a' }) + sayiKutu(120, 18, 8) + yz(140, 10, 'HAYIR', { boy: 3, renk: '#dc2626' }) + sayiKutu(140, 18, 8) + yz(130, 26, '(kaç tane?)', { boy: 2.5, renk: '#94a3b8' });
        g5 += yz(30, 35.5, 'Hangisi çok?', { boy: 3, renk: '#475569' }) + [['EVET çok', 66], ['HAYIR çok', 102], ['eşit', 132]].map(([t, x]) => yz(x, 36.5, t, { boy: 3 }) + `<ellipse cx="${x}" cy="35.3" rx="${f(t.length * 1.15 + 3)}" ry="4.2" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`).join('');
        /* 6 yaş: Gizli soruyu bul */
        const EV6 = ['🍎', '🍓', '🚒'], HY6 = ['🍌', '🥦', '💧'];
        let g6 = cerceve(3, 3, 54, 38, { cizgi: '#86efac', dolgu: '#f0fdf4' }) + yz(30, 8.6, 'EVET', { boy: 3.2, renk: '#16a34a' }) + EV6.map((e, i) => em(12 + i * 14, 19, e, 9.5)).join('') + C.kutu(9, 27, 42, 11, { kesik: 1, rx: 2 }) + yz(30, 36.5, 'bir tane de sen çiz', { boy: 2.4, renk: '#94a3b8' });
        g6 += cerceve(61, 3, 54, 38, { cizgi: '#fca5a5', dolgu: '#fef2f2' }) + yz(88, 8.6, 'HAYIR', { boy: 3.2, renk: '#dc2626' }) + HY6.map((e, i) => em(70 + i * 14, 19, e, 9.5)).join('') + C.kutu(67, 27, 42, 11, { kesik: 1, rx: 2 }) + yz(88, 36.5, 'bir tane de sen çiz', { boy: 2.4, renk: '#94a3b8' });
        g6 += yz(143, 7.5, 'Soru hangisiydi?', { boy: 2.8, renk: '#475569' }) + ['Meyve mi?', 'Kırmızı mı?', 'Yenir mi?'].map((t, i) => etiket(143, 16 + i * 9.5, t, '#1e3a8a')).join('');
        const kirmizi = new Set(['🍎', '🍓', '🚒']), meyve = new Set(['🍎', '🍓', '🍌']), yenir = new Set(['🍎', '🍓', '🍌', '🥦']);
        const uyar = s => EV6.every(e => s.has(e)) && HY6.every(e => !s.has(e));
        dogrula(uyar(kirmizi) && !uyar(meyve) && !uyar(yenir), '6 yaş gizli soru tek değil');
        return [
          B(3, 'Soru: Yenir mi? Yenirse ✓ yuvarlağını, yenmezse ✗ yuvarlağını boya.', 'evet–hayır · karar', g3, 'Cevap: muz ✓, ayıcık ✗, havuç ✓, ayakkabı ✗. Sofrada da sorun: "Bu yenir mi?" Kısa evet–hayır cevaplar yeter.'),
          B(4, 'Soru: Tekerleği var mı? Her resmin noktasından EVET ya da HAYIR kutusuna çizgi çek.', 'sınıflandırma · eşleme', g4, 'EVET: bisiklet, araba, scooter · HAYIR: elma, kaplumbağa, balon. Evde oyuncakları aynı soruyla iki kutuya ayırın.'),
          B(5, 'Soru: Suda yaşar mı? Suda yaşayanları maviye boya. Say, kutulara yaz: hangisi çok?', 'sınıflandırma · karşılaştırma', g5, 'EVET: balık, ahtapot, yunus, balina (4) · HAYIR: inek, kedi, tavuk, koyun (4). Cevap: eşit! Toplama yapmadan, sayıp karşılaştırın.'),
          B(6, 'Robi resimleri bir soruyla ayırdı. Soru hangisiydi? Yuvarlak içine al; her kutuya bir resim ekle.', 'tersine düşünme · kural bulma', g6, 'Cevap: "Kırmızı mı?" Meyve mi? olamaz (itfaiye aracı); Yenir mi? olamaz (brokoli). Eklediği resim kurala uymalı.')
        ];
      }
    },
    /* ---------------- 2 · Çorap Eşleme ---------------- */
    {
      baslik: 'Çorap Eşleme', emoji: '🧦', kisa: 'desen ve boyla eşle',
      alt: 'Eş bulmak da bir sınıflandırmadır: desen aynı mı, boy aynı mı?',
      olustur() {
        /* 3 yaş: 3 çorap ↔ eşi */
        const d3 = ['cizgili', 'yildizli', 'benekli'], s3 = [2, 0, 1];
        let g3 = cerceve(4, 1.5, 164, 41) + `<path d="M8,4 Q86,10 164,4" fill="none" stroke="#94a3b8" stroke-width=".5"/>`;
        d3.forEach((d, i) => { const y = 3 + i * 13.3; g3 += corap(28, y, 12.5, d) + nokta(44, y + 9); });
        s3.forEach((di, j) => { const y = 3 + j * 13.3; g3 += corap(128, y, 12.5, d3[di], { ters: true }) + nokta(124, y + 9); });
        g3 += em(158, 22, '🧺', 12) + C.robot(14, 24, 13, {});
        /* 4 yaş: 8 çorap — eşleri aynı renge boya */
        const d4 = ['benekli', 'zikzak', 'cizgili', 'yildizli', 'zikzak', 'benekli', 'yildizli', 'cizgili'];
        let g4 = `<ellipse cx="86" cy="24" rx="80" ry="19" fill="#fef9c3" stroke="#fde68a" stroke-width=".6"/>`;
        d4.forEach((d, i) => { const x = 14 + (i % 4) * 39 + (i >= 4 ? 14 : 0), y = i < 4 ? 4 : 23, ters = (i * 3) % 2 === 1; g4 += `<g transform="rotate(${(i % 3 - 1) * 10} ${x + 8} ${y + 9})">${corap(x, y, 17, d, { ters })}</g>`; });
        /* 5 yaş: teki kalanı bul, çiftleri say */
        const d5 = [['cizgili', 1], ['benekli', .7], ['benekli', 1], ['cizgili', .7], ['yildizli', .7], ['cizgili', 1], ['benekli', 1], ['yildizli', .7], ['cizgili', .7]];
        const say = {}; d5.forEach(([d, b]) => { const k = d + b; say[k] = (say[k] || 0) + 1; });
        const tek = Object.keys(say).filter(k => say[k] % 2), cift = Object.values(say).reduce((a, n) => a + Math.floor(n / 2), 0);
        dogrula(tek.length === 1 && tek[0] === 'benekli0.7' && cift === 4, '5 yaş tek/çift: ' + JSON.stringify(say));
        let g5 = '';
        d5.forEach(([d, b], i) => { const x = 4 + i * 14.6, s = 22 * b; g5 += corap(x + (1 - b) * 4, 4 + (22 - s), s, d, { ters: i % 2 === 1 }); });
        g5 += yz(56, 37.5, 'Kaç çift var?', { boy: 3, renk: '#475569' }) + sayiKutu(82, 36.3, 8) + yz(122, 37.5, 'Tek kalanı X yap', { boy: 3, renk: '#475569' }) + `<path d="M144,34 l4,4 m0,-4 l-4,4" stroke="#7c3aed" stroke-width=".8"/>`;
        /* 6 yaş: Robi'nin eşlediği çiftler — yanlışları bul */
        const cift6 = [[['cizgili', 1], ['cizgili', 1]], [['benekli', 1], ['benekli', .7]], [['yildizli', .7], ['yildizli', .7]], [['zikzak', 1], ['cizgili', 1]], [['benekli', .7], ['benekli', .7]]];
        const yanlis = cift6.map((c, i) => (c[0][0] !== c[1][0] || c[0][1] !== c[1][1]) ? i + 1 : 0).filter(Boolean);
        dogrula(yanlis.join() === '2,4', '6 yaş yanlış çiftler');
        let g6 = `<path d="M2,5 Q86,11 170,5" fill="none" stroke="#64748b" stroke-width=".6"/>` + C.robot(9, 30, 13, {});
        cift6.forEach((c, i) => {
          const x0 = 20 + i * 30.5;
          c.forEach(([d, b], j) => { const s = 21 * b; g6 += corap(x0 + j * 12.5 + (1 - b) * 3, 7.5, s, d, { ters: j === 1 }) + `<rect x="${f(x0 + j * 12.5 + 2.5)}" y="5.2" width="2.4" height="4.4" rx=".6" fill="#f97316" stroke="#0f172a" stroke-width=".3"/>`; });
          g6 += yz(x0 + 12.5, 38, (i + 1) + '. çift', { boy: 2.6, renk: '#64748b' });
        });
        return [
          B(3, 'Her çorabın eşini bul! Soldaki çorabın noktasından eşinin noktasına çizgi çek.', 'eşleme · desen', g3, 'Cevap: çizgili–çizgili, yıldızlı–yıldızlı, benekli–benekli. Çamaşır katlarken çorap eşlemeyi ona verin.'),
          B(4, 'Sepette 4 çift çorap karıştı. Eş çorapları aynı renge boya: her çift başka renk olsun.', 'eşleme · dikkat', g4, 'Çiftler: 2 benekli, 2 zikzak, 2 çizgili, 2 yıldızlı. Desene dikkat etsin; bulduğu çifti boyayınca sıradakine geçsin.'),
          B(5, 'Eş çoraplar hem desen hem boy olarak aynıdır. Teki kalan çorabı X yap; kaç çift var, yaz.', 'iki özellik · sayma', g5, 'Cevap: 4 çift; tek kalan küçük benekli çorap (büyük benekliler bir çift). İki özelliğe birden bakmayı konuşun.'),
          B(6, 'Robi çorapları eşledi ama iki çift yanlış! Desen ya da boy farklı olan çiftleri X yap.', 'hata ayıklama · iki özellik', g6, 'Cevap: 2. çift (boylar farklı) ve 4. çift (desenler farklı). "Robi neden yanıldı?" diye sorun: tek özelliğe bakmış.')
        ];
      }
    },
    /* ---------------- 3 · İki Soru Ağacı ---------------- */
    {
      baslik: 'İki Soru Ağacı', emoji: '🌳', kisa: 'iki soruyla dört grup',
      alt: 'Bir soru iki grup yapar, iki soru dört grup · karar ağacı',
      olustur() {
        const dal = (x1, y1, x2, y2, t) => `<path d="M${f(x1)},${f(y1)} L${f(x2)},${f(y2)}" stroke="#92400e" stroke-width="1"/>` + (t ? yz((x1 + x2) / 2 + (x2 < x1 ? -3.4 : 3.4), (y1 + y2) / 2 + 1, t, { boy: 2.5, renk: t === 'evet' ? '#16a34a' : '#dc2626' }) : '');
        const soru = (x, y, t, renk) => etiket(x, y, t, renk || '#0f172a', '#fff');
        /* 3 yaş: Büyük mü? */
        let g3 = soru(86, 5, 'Büyük mü?', '#0d9488') + dal(76, 8, 26, 26, 'evet') + dal(96, 8, 146, 26, 'hayır');
        g3 += em(26, 34, '🧺', 15) + yz(26, 43, 'büyükler', { boy: 2.5, renk: '#475569' }) + em(146, 36, '🧺', 9) + yz(146, 43, 'küçükler', { boy: 2.5, renk: '#475569' });
        [['top', 16], ['yildiz', 8], ['top', 8], ['yildiz', 16]].forEach(([ik, b], i) => { const x = 58 + i * 19; g3 += C.ikon(ik, x, 26, b) + nokta(x, 35.5); });
        /* 4 yaş: Köşesi var mı? */
        const s4 = ['kare', 'daire', 'ucgen', 'yildiz', 'oval'];
        let g4 = soru(86, 5, 'Köşesi var mı?', '#db2777') + dal(70, 8, 22, 24, 'evet') + dal(102, 8, 150, 24, 'hayır');
        g4 += C.kutu(6, 25, 32, 17, { dolgu: '#f0fdf4', cizgi: '#86efac', rx: 2.4 }) + yz(22, 40, 'EVET', { boy: 2.8, renk: '#16a34a' }) + C.kutu(134, 25, 32, 17, { dolgu: '#fef2f2', cizgi: '#fca5a5', rx: 2.4 }) + yz(150, 40, 'HAYIR', { boy: 2.8, renk: '#dc2626' });
        s4.forEach((t, i) => { const x = 54 + i * 16; g4 += SEKIL(x, 25, t, 10) + nokta(x, 34); });
        /* 5 yaş: iki soru, dört grup — numaraları yaz */
        const s5 = [['kare', 1], ['daire', 0], ['ucgen', 0], ['daire', 1], ['ucgen', 1], ['kare', 0], ['oval', 1], ['oval', 0]];
        const kose = t => t === 'kare' || t === 'ucgen';
        let g5 = cerceve(3, 1.5, 58, 41);
        s5.forEach(([t, b], i) => { const x = 12 + (i % 4) * 13.5, y = 12 + Math.floor(i / 4) * 19; g5 += SEKIL(x, y, t, b ? 10 : 5.5) + yz(x, y + 9, String(i + 1), { boy: 2.7, renk: '#64748b' }); });
        g5 += soru(116, 5, 'Köşesi var mı?', '#7c3aed') + dal(104, 8, 90, 15, 'evet') + dal(128, 8, 142, 15, 'hayır');
        g5 += soru(90, 18, 'Büyük mü?', '#7c3aed') + soru(142, 18, 'Büyük mü?', '#7c3aed') + dal(84, 21, 77, 29, 'evet') + dal(96, 21, 102, 29, 'hayır') + dal(136, 21, 129, 29, 'evet') + dal(148, 21, 155, 29, 'hayır');
        [77, 102, 129, 155].forEach(x => { g5 += C.kutu(x - 11, 29.5, 22, 12, { kesik: 1, rx: 1.6 }); });
        const grup5 = [[1, 1], [1, 0], [0, 1], [0, 0]].map(([k, b]) => s5.map(([t, bb], i) => (kose(t) === !!k && bb === b) ? i + 1 : 0).filter(Boolean));
        dogrula(grup5.every(g => g.length === 2), '5 yaş gruplar');
        /* 6 yaş: nesneler, iki soru */
        const n6 = [['🤖', 'robot', 1, 1], ['💡', 'lamba', 1, 0], ['🚲', 'bisiklet', 0, 1], ['🪑', 'sandalye', 0, 0], ['🚇', 'metro', 1, 1], ['📺', 'televizyon', 1, 0], ['🪁', 'uçurtma', 0, 1], ['🧸', 'ayıcık', 0, 0]];
        let g6 = cerceve(3, 1.5, 58, 41);
        n6.forEach(([e], i) => { const x = 10 + (i % 4) * 14, y = 10 + Math.floor(i / 4) * 19; g6 += em(x, y, e, 8.5) + yz(x, y + 9, String(i + 1), { boy: 2.7, renk: '#64748b' }); });
        g6 += soru(116, 5, 'Elektrikle çalışır mı?', '#1e3a8a') + dal(100, 8, 90, 15, 'evet') + dal(132, 8, 142, 15, 'hayır');
        g6 += soru(90, 18, 'Hareket eder mi?', '#1e3a8a') + soru(143, 18, 'Hareket eder mi?', '#1e3a8a') + dal(84, 21, 77, 29, 'evet') + dal(96, 21, 102, 29, 'hayır') + dal(137, 21, 129, 29, 'evet') + dal(149, 21, 155, 29, 'hayır');
        [77, 102, 129, 155].forEach(x => { g6 += C.kutu(x - 11, 29.5, 22, 12, { kesik: 1, rx: 1.6 }); });
        const grup6 = [[1, 1], [1, 0], [0, 1], [0, 0]].map(([a, b]) => n6.map((n, i) => (n[2] === a && n[3] === b) ? i + 1 : 0).filter(Boolean));
        dogrula(grup6.every(g => g.length === 2), '6 yaş gruplar');
        return [
          B(3, 'Soru: Büyük mü? Büyükleri büyük sepete, küçükleri küçük sepete çizgiyle götür.', 'büyük-küçük · karar', g3, 'Büyük top ve büyük yıldız büyük sepete; küçükler küçük sepete. Oyuncaklarla "Büyük mü? Evet!" oyunu oynayın.'),
          B(4, 'Soru: Köşesi var mı? Her şekli noktasından EVET ya da HAYIR kutusuna götür.', 'şekiller · sınıflandırma', g4, 'EVET (köşeli): kare, üçgen, yıldız · HAYIR: daire, oval. Köşeleri parmakla sayarak kontrol edin.'),
          B(5, 'İki soru, dört grup! Şekilleri soru ağacında izle; numaralarını doğru kutuya yaz.', 'karar ağacı · iki soru', g5, 'Soldan kutular: ' + grup5.map(g => g.join(' ve ')).join(' · ') + '. Önce 1. soruyu sorun, sonra 2.yi.'),
          B(6, 'Nesneleri iki soruyla ayır: önce elektrik, sonra hareket. Numaraları doğru kutuya yaz.', 'karar ağacı · bilgi', g6, 'Soldan kutular: ' + grup6.map(g => g.join(' ve ')).join(' · ') + '. (Robot, metro · lamba, TV · bisiklet, uçurtma · sandalye, ayıcık)')
        ];
      }
    },
    /* ---------------- 4 · Meyve Sepeti Grafiği ---------------- */
    {
      baslik: 'Meyve Sepeti Grafiği', emoji: '📊', kisa: 'say, sütun boya, karşılaştır',
      alt: 'Saydıklarımızı sütunlarla gösteririz · uzun sütun = çok',
      olustur(k, { r }) {
        const grafik = (x, y, cesit, yuk, s, dolu) => {
          let g = '';
          cesit.forEach(([e], i) => {
            const cx = x + i * (s + 3);
            for (let j = 0; j < yuk; j++) { const boya = dolu && j < dolu[i]; g += `<rect x="${f(cx)}" y="${f(y + (yuk - 1 - j) * s)}" width="${f(s)}" height="${f(s)}" fill="${boya ? dolu.renk[i] : '#fff'}" stroke="#94a3b8" stroke-width=".45"/>`; }
            g += em(cx + s / 2, y + yuk * s + 3.6, e, s * .72);
          });
          g += `<line x1="${f(x - 1.5)}" y1="${f(y + yuk * s)}" x2="${f(x + cesit.length * (s + 3) - 1.5)}" y2="${f(y + yuk * s)}" stroke="#0f172a" stroke-width=".7"/>`;
          return g;
        };
        const dagit = (x, y, w, h, liste, s) => { const n = liste.length, sut = Math.ceil(Math.sqrt(n * w / h)), sat = Math.ceil(n / sut); const yer = r.karistir([...Array(sut * sat).keys()]).slice(0, n); return liste.map((e, i) => { const c = yer[i] % sut, rr = Math.floor(yer[i] / sut); return em(x + (c + .5) * w / sut + (r() - .5) * 2, y + (rr + .5) * h / sat + (r() - .5) * 2, e, s); }).join(''); };
        /* 3 yaş: elma 3, muz 1 */
        const c3 = [['🍎', 3], ['🍌', 1]];
        let g3 = `<path d="M8,18 L62,18 L56,40 L14,40Z" fill="#fde68a" stroke="#92400e" stroke-width=".7"/><path d="M14,18 Q35,0 56,18" fill="none" stroke="#92400e" stroke-width="1"/>`;
        g3 += em(20, 27, '🍎', 9) + em(32, 30, '🍌', 9) + em(44, 26, '🍎', 9) + em(30, 36.5, '🍎', 7.5);
        g3 += grafik(84, 3.5, c3, 4, 8, null) + yz(140, 12, 'Hangisi çok?', { boy: 2.9, renk: '#475569' }) + em(132, 25, '🍎', 9) + yuvarlak(132, 25, 7) + em(152, 25, '🍌', 9) + yuvarlak(152, 25, 7);
        /* 4 yaş: elma 4, armut 2, muz 3 */
        const c4 = [['🍎', 4], ['🍐', 2], ['🍌', 3]];
        const l4 = [].concat(...c4.map(([e, n]) => Array(n).fill(e)));
        let g4 = cerceve(3, 1.5, 64, 41, { dolgu: '#fffbeb', cizgi: '#fde68a' }) + dagit(5, 3, 60, 37, l4, 8.5);
        g4 += grafik(76, 3, c4, 5, 6.8, null) + yz(144, 10, 'En çok hangisi?', { boy: 2.8, renk: '#475569' }) + c4.map(([e], i) => em(130 + i * 13, 22, e, 8) + yuvarlak(130 + i * 13, 22, 6)).join('');
        /* 5 yaş: çilek 3, portakal 5, üzüm 3, kiraz 2 */
        const c5 = [['🍓', 3], ['🍊', 5], ['🍇', 3], ['🍒', 2]];
        const l5 = [].concat(...c5.map(([e, n]) => Array(n).fill(e)));
        let g5 = cerceve(3, 1.5, 62, 41, { dolgu: '#fffbeb', cizgi: '#fde68a' }) + dagit(5, 3, 58, 37, l5, 7.2);
        g5 += grafik(72, 2.5, c5, 6, 5.6, null);
        g5 += cerceve(118, 2, 50, 40) + [['★', 'en çok'], ['●', 'en az'], ['=', 'eşit olan ikisi']].map(([s, t], i) => yz(124, 12 + i * 11, s, { boy: 5, renk: '#7c3aed' }) + yz(131, 11.6 + i * 11, t, { boy: 2.8, hiza: 'start', renk: '#475569' })).join('');
        const mx5 = Math.max(...c5.map(x => x[1])), mn5 = Math.min(...c5.map(x => x[1]));
        dogrula(c5.filter(x => x[1] === mx5).length === 1 && c5.filter(x => x[1] === mn5).length === 1 && c5[0][1] === c5[2][1], '5 yaş karşılaştırma');
        /* 6 yaş: grafiği oku */
        const c6 = [['🍎', 4], ['🍌', 2], ['🍐', 4], ['🍓', 5]];
        const renk6 = ['#fca5a5', '#fde68a', '#bbf7d0', '#f9a8d4']; const dolu6 = c6.map(x => x[1]); dolu6.renk = renk6;
        let g6 = grafik(8, 2.5, c6, 6, 5.6, dolu6) + yz(4, 3.5, '', {});
        g6 += c6.map((_, i) => C.kutu(8 + i * 8.6 + 0.3, 41 - 1.5, 5, 0, {})).join('').slice(0, 0);
        g6 += yz(54, 8, '1) Muzdan çok olanların altına ✓ koy:', { boy: 2.8, hiza: 'start', renk: '#475569' });
        c6.forEach(([e], i) => { const x = 58 + i * 15; g6 += em(x + 3.5, 16, e, 7) + C.kutu(x, 21, 7, 6, { kesik: .9, rx: 1 }); });
        g6 += yz(54, 34.5, '2) Elmayla eşit olanı yuvarlak içine al:', { boy: 2.8, hiza: 'start', renk: '#475569' });
        c6.forEach(([e], i) => { if (i === 0) return; const x = 128 + (i - 1) * 13; g6 += em(x, 39.5, e, 7) + yuvarlak(x, 39.5, 4.6); });
        const muz = c6[1][1], cokMuz = c6.filter((x, i) => i !== 1 && x[1] > muz).map(x => x[0]), esElma = c6.filter((x, i) => i !== 0 && x[1] === c6[0][1]).map(x => x[0]);
        dogrula(cokMuz.join('') === '🍎🍐🍓' && esElma.join('') === '🍐', '6 yaş grafik cevapları');
        return [
          B(3, 'Sepette kaç elma, kaç muz var? Her meyve için kendi sütununa bir kare boya. Hangisi çok?', 'sayma · grafik', g3, 'Cevap: 3 elma, 1 muz; elma sütunu uzun, elma çok. Her meyveye dokunup "bir" deyin, sonra bir kare boyayın.'),
          B(4, 'Meyveleri say, her meyve için sütununa bir kare boya. En uzun sütun hangisi?', 'grafik · çok-az', g4, 'Cevap: elma 4, armut 2, muz 3 kare. En çok elma. Saydığı meyveyi işaretlesin ki iki kez saymasın.'),
          B(5, 'Meyveleri say, sütunları boya. En çoğa ★, en aza ●, eşit olan ikisine = koy.', 'grafik · karşılaştırma', g5, 'Cevap: çilek 3, portakal 5, üzüm 3, kiraz 2. ★ portakal, ● kiraz, = çilek ve üzüm. Toplama yok; sütun boylarını karşılaştırın.'),
          B(6, 'Robi meyve topladı ve grafiğini çizdi. Grafiği oku, iki soruyu cevapla.', 'grafik okuma · çok-az-eşit', g6, 'Cevap: 1) elma, armut, çilek muzdan çok (✓). 2) Armut elmayla eşit. Sütunları kare kare yan yana karşılaştırın.')
        ];
      }
    },
    /* ---------------- 5 · Yanlış Gruptaki Kim? ---------------- */
    {
      baslik: 'Yanlış Gruptaki Kim?', emoji: '🔍', kisa: 'gruba uymayanı bul',
      alt: 'Her grubun bir kuralı var · kurala uymayanı yakala',
      olustur() {
        const cit = (x, y, w, h, renk) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(h, w) / 2.4)}" fill="${renk}" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="2 1.2"/>`;
        /* 3 yaş */
        let g3 = cit(30, 3, 112, 38, '#f0fdfa') + ['🍎', '🍌', '👟', '🍐'].map((e, i) => em(50 + i * 24, 22, e, 13)).join('') + C.robot(14, 24, 16, {}) + em(158, 20, '🤔', 11);
        /* 4 yaş */
        let g4 = cit(3, 8, 80, 34, '#eff6ff') + etiket(43, 5.6, 'Denizde yaşar', '#2563eb') + ['🐟', '🐙', '🐄', '🐬'].map((e, i) => em(15 + i * 18.5, 26, e, 11)).join('');
        g4 += cit(89, 8, 80, 34, '#fff7ed') + etiket(129, 5.6, 'Mutfakta kullanılır', '#c2410c') + ['🥄', '⚽', '🍳', '🥣'].map((e, i) => em(101 + i * 18.5, 26, e, 11)).join('');
        /* 5 yaş: kart kutuları */
        const kI = ['I', 'I', 'G', 'I'], kS = ['S', 'L', 'S', 'S'];
        let g5 = cit(3, 8, 80, 34, '#f0fdf4') + etiket(43, 5.6, 'İLERİ (yukarı) kartları', '#16a34a') + kI.map((c, i) => C.okKart(c, 9 + i * 18.5, 14, 14)).join('');
        g5 += cit(89, 8, 80, 34, '#eff6ff') + etiket(129, 5.6, 'SAĞ kartları', '#2563eb') + kS.map((c, i) => C.okKart(c, 95 + i * 18.5, 14, 14)).join('');
        /* 6 yaş: kuralı yazılmamış 3 grup */
        const gr6 = [[['🚗', '🚌', '🚲', '🚜'], 2, '4 tekerlekli'], [['🐦', '🦋', '🐌', '🐝'], 2, 'uçar'], [['⚽', '🍊', '📐', '🌕'], 2, 'yuvarlak']];
        let g6 = '';
        gr6.forEach(([l], i) => { const x = 3 + i * 56.5; g6 += cit(x, 2, 53, 30, ['#f8fafc', '#fdf4ff', '#fffbeb'][i]) + l.map((e, j) => em(x + 8.5 + (j % 2) * 18 + (j > 1 ? 9 : 0), 10 + Math.floor(j / 2) * 13, e, 9)).join('') + yz(x + 4, 39.5, 'Kural:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + Z.cizgiSatir(x + 16, 40, 34); });
        return [
          B(3, 'Bu grupta hep meyveler var… Ama biri meyve değil! Onu bul, üzerine X koy.', 'gruplama · farkı bulma', g3, 'Cevap: ayakkabı. "Neden bu gruba girmez?" diye sorun: "Çünkü yenmez, meyve değil."'),
          B(4, 'Her grubun bir kuralı var. Kurala uymayanı bul, X ile işaretle.', 'gruplama · kural', g4, 'Cevap: denizde inek, mutfakta top. "İnek nerede yaşar? Top hangi gruba gider?" diye konuşun.'),
          B(5, 'Kart kutuları karışmış! Her kutuda yanlış olan kartı bul, X yap ve hangi kart olduğunu söyle.', 'Tale-Bot kartları · ayırt etme', g5, 'Cevap: İLERİ (yukarı) kutusunda GERİ (aşağı) kartı; SAĞ kutusunda SOL kartı. Okun yönüne ve rengine birlikte bakın.'),
          B(6, 'Grupların kuralı yazılmamış. Uymayanı X yap, kuralı bul ve çizgiye yaz ya da söyle.', 'kural bulma · gerekçe', g6, 'Cevap: 4 tekerlekliler (bisiklet değil) · uçanlar (salyangoz değil) · yuvarlaklar (gönye değil). Kuralı siz yazın.')
        ];
      }
    }
  ]
};

/* Konu 37 · ScratchJr: bayrağa basınca başlasın — Barış Öğretmen (Sürüm 16).
   ScratchJr kedisi/logosu ÇİZİLMEZ: bloklar özgün, sade çizim; karakterler emoji (civciv, kurbağa, uğur böceği). */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, nokta, yuvarlak } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k37: ' + m); };
const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];

/* Ekran bloğu (yap-boz parçası). tur: 'bayrak' | 'I' | 'G' | 'S' | 'L' | 'konus' | 'zipla' | 'bos'. o.boya: renksiz kontur, o.etiket: altına yazı, o.ic: balon içi emoji */
const BR = { bayrak: '#facc15', konus: '#a855f7', zipla: '#0891b2' };
const ET = { bayrak: 'BAYRAK', konus: 'KONUŞ', zipla: 'ZIPLA', I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' };
function blk(tur, x, y, s, o) {
  o = o || {};
  const bos = tur === 'bos', boya = o.boya || bos;
  const renk = boya ? '#fff' : (BR[tur] || C.YON[tur].renk);
  const st = bos ? '#94a3b8' : '#0f172a', sw = f(s * .035), d = bos ? ` stroke-dasharray="${f(s * .08)} ${f(s * .06)}"` : '';
  const r = s * .13, cy = y + s / 2;
  let g = '';
  if (tur !== 'bayrak') g += ''; // bayrak bloğunun solu düz: kodun başı
  g += `<circle cx="${f(x + s)}" cy="${f(cy)}" r="${f(r)}" fill="${renk}" stroke="${st}" stroke-width="${sw}"${d}/>`;
  g += `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${f(s * .16)}" fill="${renk}" stroke="${st}" stroke-width="${sw}"${d}/>`;
  if (tur !== 'bayrak') g += `<path d="M${f(x)},${f(cy - r)} A${f(r)},${f(r)} 0 0 1 ${f(x)},${f(cy + r)}" fill="#fff" stroke="${st}" stroke-width="${sw}"${d}/>`;
  const ink = boya ? '#fff' : '#fff', kont = boya ? '#0f172a' : 'none';
  const cx = x + s / 2;
  if (tur === 'bayrak') {
    g += `<line x1="${f(x + s * .34)}" y1="${f(y + s * .18)}" x2="${f(x + s * .34)}" y2="${f(y + s * .84)}" stroke="#14532d" stroke-width="${f(s * .07)}" stroke-linecap="round"/>`;
    g += `<path d="M${f(x + s * .34)},${f(y + s * .2)} L${f(x + s * .8)},${f(y + s * .34)} L${f(x + s * .34)},${f(y + s * .52)}Z" fill="${boya ? '#fff' : '#16a34a'}" stroke="#14532d" stroke-width="${f(s * .03)}" stroke-linejoin="round"/>`;
  } else if (C.YON[tur] && tur !== 'B') {
    const ic = boya ? '#fff' : (C.YON[tur].koyu ? '#1e293b' : '#fff');
    g += `<g transform="translate(${f(cx)},${f(cy)}) rotate(${C.YON[tur].aci})"><path d="M0,${f(-s * .32)} L${f(s * .27)},${f(-s * .02)} L${f(s * .1)},${f(-s * .02)} L${f(s * .1)},${f(s * .3)} L${f(-s * .1)},${f(s * .3)} L${f(-s * .1)},${f(-s * .02)} L${f(-s * .27)},${f(-s * .02)}Z" fill="${ic}" stroke="${boya ? '#0f172a' : 'none'}" stroke-width="${f(s * .03)}" stroke-linejoin="round"/></g>`;
  } else if (tur === 'konus') {
    g += `<rect x="${f(x + s * .16)}" y="${f(y + s * .18)}" width="${f(s * .68)}" height="${f(s * .48)}" rx="${f(s * .14)}" fill="#fff" stroke="${kont === 'none' ? '#fff' : kont}" stroke-width="${f(s * .03)}"/><path d="M${f(x + s * .3)},${f(y + s * .64)} L${f(x + s * .26)},${f(y + s * .84)} L${f(x + s * .46)},${f(y + s * .64)}Z" fill="#fff" stroke="${kont === 'none' ? '#fff' : kont}" stroke-width="${f(s * .03)}"/>`;
    if (o.ic) g += em(x + s / 2, y + s * .42, o.ic, s * .32);
  } else if (tur === 'zipla') {
    const c = boya ? '#0f172a' : '#fff';
    g += `<path d="M${f(x + s * .2)},${f(y + s * .78)} Q${f(cx)},${f(y + s * .02)} ${f(x + s * .78)},${f(y + s * .72)}" fill="none" stroke="${c}" stroke-width="${f(s * .08)}" stroke-linecap="round"/><path d="M${f(x + s * .66)},${f(y + s * .64)} L${f(x + s * .82)},${f(y + s * .78)} L${f(x + s * .86)},${f(y + s * .56)}" fill="none" stroke="${c}" stroke-width="${f(s * .07)}" stroke-linecap="round" stroke-linejoin="round"/><line x1="${f(x + s * .2)}" y1="${f(y + s * .86)}" x2="${f(x + s * .82)}" y2="${f(y + s * .86)}" stroke="${c}" stroke-width="${f(s * .04)}"/>`;
  }
  if (o.etiket !== false && !bos) g += yz(cx, y + s + Math.max(2.8, s * .26), o.etiket || ET[tur], { boy: Math.max(2.4, Math.min(3.2, s * .2)), renk: '#334155' });
  return g;
}
/* Blok dizisi: soldan sağa, aralık = s*0.18 (çıkıntı kadar) */
function dizi(turler, x, y, s, o) { return turler.map((t, i) => blk(t, x + i * s * 1.2, y, s, o)).join(''); }
const diziGen = (n, s) => n * s * 1.2 - s * .2;
/* Sahne şeridi: 1 sıra kare, numaralı */
function serit(x, y, n, hu, o) {
  o = o || {}; let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(n * hu)}" height="${f(hu)}" rx="1.2" fill="#f0f9ff" stroke="#0f172a" stroke-width=".5"/>`;
  for (let i = 1; i < n; i++) g += `<line x1="${f(x + i * hu)}" y1="${f(y)}" x2="${f(x + i * hu)}" y2="${f(y + hu)}" stroke="#94a3b8" stroke-width=".35"/>`;
  if (o.numara) for (let i = 0; i < n; i++) g += yz(x + i * hu + hu / 2, y + hu + 3.6, String(i + 1), { boy: 2.8, renk: '#64748b' });
  return g;
}
/* Sahne (ekran) çerçevesi: gökyüzü + çimen */
function sahne(x, y, w, h) {
  return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2" fill="#e0f2fe" stroke="#0f172a" stroke-width=".6"/><rect x="${f(x + .3)}" y="${f(y + h * .72)}" width="${f(w - .6)}" height="${f(h * .28 - .3)}" fill="#bbf7d0"/>`;
}
/* Basit ızgara sahne (sut×sat), açık mavi */
function sahneIzgara(x, y, sut, sat, hu) {
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(sut * hu)}" height="${f(sat * hu)}" rx="1.5" fill="#f0f9ff" stroke="#0f172a" stroke-width=".55"/>`;
  for (let i = 1; i < sut; i++) g += `<line x1="${f(x + i * hu)}" y1="${f(y)}" x2="${f(x + i * hu)}" y2="${f(y + sat * hu)}" stroke="#bae6fd" stroke-width=".4"/>`;
  for (let j = 1; j < sat; j++) g += `<line x1="${f(x)}" y1="${f(y + j * hu)}" x2="${f(x + sut * hu)}" y2="${f(y + j * hu)}" stroke="#bae6fd" stroke-width=".4"/>`;
  return g;
}
const balon = (x, y, w, h, t, o) => { o = o || {}; return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h * .35)}" fill="#fff" stroke="${o.kesik ? '#94a3b8' : '#0f172a'}" stroke-width=".5"${o.kesik ? ' stroke-dasharray="1.2 .9"' : ''}/><path d="M${f(x + w * .25)},${f(y + h - .2)} L${f(x + w * .18)},${f(y + h + 3)} L${f(x + w * .4)},${f(y + h - .2)}" fill="#fff" stroke="${o.kesik ? '#94a3b8' : '#0f172a'}" stroke-width=".5"/>` + (t ? yz(x + w / 2, y + h / 2 + 1.1, t, { boy: o.boy || 3, renk: '#0f172a' }) : ''); };
const ziplaYay = (x, y, w) => `<path d="M${f(x - w / 2)},${f(y)} Q${f(x)},${f(y - w * 1.1)} ${f(x + w / 2)},${f(y)}" fill="none" stroke="#0891b2" stroke-width=".8" stroke-dasharray="1.4 1"/>`;

module.exports = {
  kopru: 'Blokları dizdik → bugün kod yeşil bayrakla başlıyor, karakter konuşup zıplıyor → sırada tekrar bloğu var.',
  sayfalar: [
    /* 1 · Yeşil Bayrak = Başla */
    { baslik: 'Bayrak = Başla', emoji: '🚩', kisa: 'bayrak bloğunu tanı', alt: 'Kodun başında yeşil bayrak bloğu varsa, bayrağa dokununca kod başlar.',
      olustur() {
        /* 3 yaş */
        let g3 = blk('bayrak', 14, 9, 18) + yz(23, 6, 'örnek', { boy: 2.8, renk: '#64748b' });
        g3 += blk('bayrak', 52, 4, 32, { boya: true, etiket: false });
        g3 += yz(104, 22, '→', { boy: 8, renk: '#94a3b8' }) + em(118, 25, '👆', 9) + em(146, 24, '🐥', 15);
        g3 += `<path d="M131,20 h-5 M131,25 h-7 M131,30 h-5" stroke="#94a3b8" stroke-width=".7" stroke-linecap="round"/>`;
        /* 4 yaş */
        const k4 = ['S', 'S']; const y4 = C.calistir([0, 0], k4); dogrula(ayni(y4[2], [2, 0]), 's1-4');
        let g4 = em(9, 14, '👆', 8) + dizi(['bayrak', 'S', 'S'], 16, 6, 13);
        g4 += sahne(70, 4, 98, 36) + serit(73, 12, 5, 18.6, { numara: true }) + em(73 + 9.3, 21.3, '🐥', 12);
        /* 5 yaş */
        const sat5 = [['🐥', ['bayrak', 'S', 'S'], true], ['🐸', ['S', 'zipla'], false], ['🐞', ['bayrak', 'zipla', 'konus'], true]];
        let g5 = '';
        sat5.forEach(([e, kod, cal], i) => { const y = 1.5 + i * 14.3; g5 += em(10, y + 5, e, 9) + dizi(kod, 22, y, 9.4, { etiket: false }) + C.kutu(70, y + .6, 8.4, 8.4, { kesik: .9 }); });
        g5 += sahne(90, 3, 78, 38) + em(108, 20, '🐥', 10) + em(129, 20, '🐸', 10) + em(150, 20, '🐞', 10) + yz(129, 37, 'bayrağa dokununca kim kıpırdar?', { boy: 2.6, renk: '#475569' });
        dogrula(sat5.filter(s => s[1][0] === 'bayrak').map(s => s[0]).join() === '🐥,🐞', 's1-5');
        /* 6 yaş */
        const sat6 = [['S', 'S', 'zipla'], ['S', 'bayrak', 'konus'], ['bayrak', 'konus', 'S']];
        let g6 = '';
        sat6.forEach((kod, i) => { const y = 1.5 + i * 14.3; g6 += yz(4, y + 6.4, (i + 1) + '.', { boy: 3.2, hiza: 'start', renk: '#475569' }) + C.kutu(11, y - .3, 10.6, 10.6, { kesik: .9 }) + dizi(kod, 25, y, 9.6, { etiket: false }) + C.kutu(64, y + .4, 9, 9, { kesik: .9 }); });
        g6 += yz(68.5, 43.5, '✓ / ✗', { boy: 2.5, renk: '#94a3b8' }) + yz(16.3, 43.5, 'eksik?', { boy: 2.5, renk: '#94a3b8' });
        g6 += C.kutu(84, 3, 84, 38, { dolgu: '#fefce8', cizgi: '#fde047' }) + blk('bayrak', 90, 8, 12, { etiket: false }) + yz(106, 12, 'Bayrak bloğunun', { boy: 3, hiza: 'start' }) + yz(106, 17, 'solu düzdür:', { boy: 3, hiza: 'start' }) + yz(90, 27, 'yalnız kodun EN BAŞINA', { boy: 3, hiza: 'start', renk: '#a16207' }) + yz(90, 32, 'takılabilir.', { boy: 3, hiza: 'start', renk: '#a16207' });
        dogrula(sat6.map(k => k[0] === 'bayrak' && k.indexOf('bayrak', 1) < 0).join() === 'false,false,true', 's1-6');
        return [
          B(3, 'Bayrak bloğunu örnekteki gibi boya: bayrak yeşil, kare sarı.', 'olay bloğu · boyama', g3, 'Yeşil bayrağa dokununca kod başlar ve civciv yürür. Kumandadaki BAŞLAT düğmesi gibi düşünebilirsiniz.'),
          B(4, 'Bayrağa dokununca civciv kaç kare gider? Vardığı kareye bir yıldız çiz.', 'olay · kod okuma', g4, 'Cevap: 2 SAĞ bloğu var; civciv 1. kareden 3. kareye gider. Yıldız 3. kareye çizilir.'),
          B(5, 'Bayrağa dokununca hangi karakterler hareket eder? Onların kutusuna ✓ koy.', 'olay · karar verme', g5, 'Cevap: civciv ve uğur böceği ✓. Kurbağanın kodunda bayrak bloğu yok; bayrağa dokununca hiç kıpırdamaz.'),
          B(6, 'Hangi kod bayrakla başlamaz? X koy; boş kutuya bayrak çizerek kodu düzelt.', 'olay · hata ayıklama', g6, 'Cevap: 1. kodda bayrak yok, 2. kodda bayrak ortada (X). İkisinde de bayrak en başa gelmeli. 3. kod doğru (✓).')
        ];
      } },
    /* 2 · Konuşan Karakter */
    { baslik: 'Konuşan Karakter', emoji: '💬', kisa: 'konuşma balonu', alt: 'KONUŞ bloğu, karakterin üstünde bir konuşma balonu açar.',
      olustur() {
        /* 3 yaş */
        let g3 = '';
        [['🐥', 30], ['🐸', 86], ['🐞', 142]].forEach(([e, x], i) => { g3 += yuvarlak(x, 28, 12) + em(x, 28, e, 15); if (i === 1) g3 += balon(x + 8, 1.5, 26, 10, 'Merhaba!', { boy: 3.2 }); });
        /* 4 yaş */
        const sol = [['☀️', 'Günaydın!'], ['🍽️', 'Afiyet olsun!'], ['🌙', 'İyi geceler!']];
        const sag = [['🛏️', 'yatma vakti'], ['🐓', 'sabah'], ['🍲', 'yemek']];
        const per = [1, 2, 0];
        let g4 = '';
        sol.forEach(([e, t], i) => { const y = 2 + i * 14.3; g4 += blk('konus', 6, y, 10, { ic: e, etiket: false }) + yz(20, y + 6.4, t, { boy: 3, hiza: 'start' }) + nokta(58, y + 5); });
        sag.forEach(([e, t], j) => { const y = 7 + j * 14.3; g4 += nokta(110, y) + em(124, y, e, 9.5) + yz(134, y + 1, t, { boy: 3, hiza: 'start', renk: '#475569' }); });
        dogrula(per.map(j => sag[j][0]).join() === '🐓,🍲,🛏️', 's2-4');
        /* 5 yaş */
        const y5 = C.calistir([0, 0], ['S', 'S', 'S']); dogrula(ayni(y5[3], [3, 0]), 's2-5');
        let g5 = sahne(4, 3, 78, 38) + serit(7, 20, 4, 18) + em(16, 29, '🐥', 12) + C.ikon('yildiz', 7 + 3 * 18 + 9, 29, 11) + balon(18, 6, 26, 9, 'Merhaba!', { boy: 3, kesik: true });
        g5 += blk('bayrak', 89, 15, 13) + [0, 1, 2, 3].map(i => blk('bos', 89 + (i + 1) * 15.6, 15, 13)).join('');
        g5 += yz(128, 9, '1 konuşma + 3 adım', { boy: 2.8, renk: '#64748b' });
        /* 6 yaş */
        const kur = C.calistir([5, 0], ['L', 'L', 'L', 'L']); dogrula(ayni(kur[4], [1, 0]), 's2-6');
        let g6 = sahne(3, 3, 72, 38) + serit(4.5, 21, 6, 11.5, { numara: true }) + em(4.5 + 5.75, 26.75, '🐥', 8.5) + em(4.5 + 5 * 11.5 + 5.75, 26.75, '🐸', 8.5) + balon(8, 7, 18, 8, 'Gel!', { boy: 3 }) + balon(50, 7, 22, 8, '', { kesik: true });
        g6 += em(84, 9, '🐥', 7) + dizi(['bayrak', 'konus'], 91, 4.5, 9, { etiket: false }) + yz(116, 10.5, '“Gel!”', { boy: 3, hiza: 'start', renk: '#7e22ce' });
        g6 += em(84, 28, '🐸', 7) + blk('bayrak', 91, 23.5, 9, { etiket: false }) + blk('konus', 91 + 10.8, 23.5, 9, { etiket: false });
        g6 += [0, 1, 2, 3].map(i => blk('bos', 91 + (i + 2) * 10.8, 23.5, 9)).join('');
        g6 += yz(126, 41.5, 'kurbağa cevap verip civcivin yanına gitsin', { boy: 2.5, renk: '#64748b' });
        return [
          B(3, 'Hangisi konuşuyor? Konuşma balonu olanı bul, onun yuvarlağının üzerinden geç.', 'konuşma balonu · dikkat', g3, 'Cevap: kurbağa (ortadaki). Balonda söylediği söz yazar. Ekranda KONUŞ bloğu da böyle bir balon açar.'),
          B(4, 'Karakter ne zaman ne söyler? Her KONUŞ bloğunu uygun resimle çizgiyle birleştir.', 'konuş bloğu · eşleme', g4, 'Yazıları siz okuyun. Cevap: Günaydın → sabah (horoz), Afiyet olsun → yemek, İyi geceler → yatma vakti.'),
          B(5, 'Civciv önce “Merhaba!” desin, sonra yıldıza gitsin: boş bloklara doğru blokları çiz.', 'kod yazma · sıra', g5, 'Cevap: bayrak, KONUŞ, SAĞ, SAĞ, SAĞ. Civciv 3 kare sağa gidip yıldıza varır.'),
          B(6, 'Kurbağa cevap verip civcivin yanına gitsin: balona sözünü, boş bloklara kodu çiz.', 'iki karakter · planlama', g6, 'Cevap: KONUŞ balonuna bir cevap (ör. “Geliyorum!”), sonra 4 SOL. Kurbağa 6. kareden 2. kareye, civcivin yanına gelir.')
        ];
      } },
    /* 3 · Zıpla Bloğu */
    { baslik: 'Zıpla Bloğu', emoji: '🦘', kisa: 'zıpla bloğunu oku', alt: 'ZIPLA bloğu karakteri yerinde zıplatır; ileri götürmez.',
      olustur() {
        /* 3 yaş */
        let g3 = blk('zipla', 14, 2, 14) + blk('S', 14, 24, 14, { etiket: false }) + yz(21, 42.5, 'SAĞ', { boy: 3, renk: '#334155' });
        g3 += Z.kesEgri(34, 9, 122, 31, 1.4) + C.basla(34, 9, 1.8) + Z.kesEgri(34, 31, 122, 9, 1.4) + C.basla(34, 31, 1.8);
        g3 += ziplaYay(142, 37, 14) + em(142, 34, '🐥', 9) + `<line x1="132" y1="39" x2="152" y2="39" stroke="#94a3b8" stroke-width=".6"/>`;
        g3 += em(136, 10, '🐥', 9) + `<path d="M144,10 h12 m-3,-2.5 l3,2.5 l-3,2.5" fill="none" stroke="#2563eb" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
        /* 4 yaş */
        const kodlar = [['bayrak', 'zipla', 'zipla'], ['bayrak', 'zipla'], ['bayrak', 'zipla', 'zipla', 'zipla']];
        const resim = [3, 2, 1];
        let g4 = '';
        kodlar.forEach((k, i) => { const y = 2 + i * 14.3; g4 += dizi(k, 6, y, 9.6, { etiket: false }) + nokta(58, y + 4.8); });
        resim.forEach((n, j) => { const y = 7 + j * 14.3; g4 += nokta(100, y); for (let a = 0; a < n; a++) g4 += ziplaYay(118 + a * 14, y + 4.5, 10); g4 += em(110, y + 1, '🐸', 7.5); });
        dogrula(kodlar.map(k => resim.indexOf(k.filter(t => t === 'zipla').length)).join() === '1,2,0', 's3-4');
        /* 5 yaş */
        const kod5 = ['bayrak', 'S', 'zipla', 'S', 'S', 'zipla'];
        let x = 0; const zp = []; kod5.forEach(t => { if (t === 'S') x++; if (t === 'zipla') zp.push(x + 1); });
        dogrula(zp.join() === '2,4', 's3-5');
        let g5 = dizi(kod5, 3, 13, 11.5) + sahne(90, 2, 78, 40) + serit(94, 16, 4, 17.5, { numara: true }) + em(94 + 8.75, 24.75, '🐥', 11);
        /* 6 yaş: resimden koda */
        const kod6 = ['S', 'S', 'zipla', 'I', 'S', 'zipla'];
        let p = [0, 2]; const yol = [p.slice()], zp6 = [];
        kod6.forEach(t => { if (t === 'zipla') zp6.push(p.slice()); else { p = [p[0] + C.YON[t].dx, p[1] + C.YON[t].dy]; yol.push(p.slice()); } });
        dogrula(ayni(p, [3, 1]) && zp6.length === 2, 's3-6');
        const X6 = 3, Y6 = 4, hu = 11.5;
        let g6 = sahneIzgara(X6, Y6, 5, 3, hu);
        const mx = c => X6 + c * hu + hu / 2, my = r => Y6 + r * hu + hu / 2;
        g6 += `<path d="${yol.map((q, i) => (i ? 'L' : 'M') + f(mx(q[0])) + ',' + f(my(q[1]))).join(' ')}" fill="none" stroke="#f97316" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>`;
        zp6.forEach(q => { g6 += `<path d="M${f(mx(q[0]) - 3.6)},${f(my(q[1]) - 3)} Q${f(mx(q[0]))},${f(my(q[1]) - 11)} ${f(mx(q[0]) + 3.6)},${f(my(q[1]) - 3)}" fill="none" stroke="#0891b2" stroke-width="1.1"/>` + yz(mx(q[0]) + 4.4, my(q[1]) + 3.2, 'zıp', { boy: 2.4, renk: '#0891b2', hiza: 'start' }); });
        g6 += em(mx(0), my(2), '🐥', 8) + C.ikon('yildiz', mx(3), my(1) + 1, 6);
        g6 += blk('bayrak', 68, 14, 9.4) + [0, 1, 2, 3, 4, 5].map(i => blk('bos', 68 + (i + 1) * 11.28, 14, 9.4)).join('');
        g6 += yz(116, 34, 'Turuncu çizgi = yürüdü, mavi yay = zıpladı', { boy: 2.6, renk: '#64748b' });
        return [
          B(3, 'ZIPLA zıplatır, SAĞ yürütür. Bloklardan resimlere giden yolların üzerinden geç.', 'blok–hareket · ince motor', g3, 'ZIPLA → yerinde zıplayan civciv, SAĞ → sağa yürüyen civciv. Siz söyleyin, o hareketi bedeniyle de yapsın.'),
          B(4, 'Her kodda kaç ZIPLA var? Kodu, o kadar zıplayan kurbağayla çizgiyle birleştir.', 'sayma · eşleme', g4, 'Cevap: 2 ZIPLA → 2 yay (orta), 1 ZIPLA → 1 yay (alt), 3 ZIPLA → 3 yay (üst). Blokları parmakla sayın.'),
          B(5, 'Kodu oku: civciv hangi karelerde zıplar? O karelerin üstüne bir yay çiz.', 'kod okuma · sıra', g5, 'Cevap: 2. ve 4. karede. Civciv 1. kareden başlar; ZIPLA ileri götürmez, yerinde zıplatır.'),
          B(6, 'Resimdeki hareketi koda çevir: bayraktan sonra 6 boş bloğa doğru blokları çiz.', 'resimden koda · plan', g6, 'Cevap: SAĞ, SAĞ, ZIPLA, İLERİ (yukarı), SAĞ, ZIPLA. Civciv yıldızın olduğu karede ikinci kez zıplar.')
        ];
      } },
    /* 4 · Bayrak Gelince Sırayla */
    { baslik: 'Sırayla Çalışır', emoji: '🔢', kisa: 'blokları sırala', alt: 'Bayrağa dokununca bloklar soldan sağa, sırayla çalışır.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kutu(20, 3, 56, 38, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(36, 20, '🐥', 13) + `<path d="M46,20 h16 m-4,-3 l4,3 l-4,3" fill="none" stroke="#2563eb" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>` + Z.sayiKutu(48, 35, 7);
        g3 += C.kutu(96, 3, 56, 38, { dolgu: '#fff', cizgi: '#e2e8f0' }) + blk('bayrak', 110, 9, 16, { etiket: false }) + em(132, 21, '👆', 11) + Z.sayiKutu(124, 35, 7);
        /* 4 yaş */
        let g4 = sahne(3, 3, 30, 17) + em(18, 10, '🐥', 8) + balon(20, 4, 12, 6, '', {}) + yz(26, 7.9, 'Selam', { boy: 2.4 });
        g4 += sahne(3, 23, 30, 17) + em(10, 31, '🐥', 8) + `<path d="M16,31 h12 m-3,-2.5 l3,2.5 l-3,2.5" fill="none" stroke="#2563eb" stroke-width=".9" stroke-linecap="round"/>`;
        g4 += yz(37, 12, '1', { boy: 3.4, renk: '#64748b' }) + yz(37, 32, '2', { boy: 3.4, renk: '#64748b' });
        g4 += [0, 1, 2].map(i => blk('bos', 46 + i * 15.6, 13, 13)).join('') + yz(70, 9, 'buraya yapıştır', { boy: 2.6, renk: '#94a3b8' });
        g4 += em(103, 5, '✂️', 6);
        ['S', 'bayrak', 'konus'].forEach((t, i) => { const xx = 110 + i * 20; g4 += C.kesik(`M${xx},8 h18 v30 h-18 Z`, { kalin: .6 }) + blk(t, xx + 2.5, 13, 12, { etiket: t === 'S' ? 'SAĞ' : undefined }); });
        /* 5 yaş */
        const kare = [['zıplar', s => ziplaYay(s, 13, 10)], ['konuşur', s => balon(s + 1, 3, 13, 6, '', {})], ['sağa gider', s => `<path d="M${s + 6},14 h10 m-3,-2.5 l3,2.5 l-3,2.5" fill="none" stroke="#2563eb" stroke-width=".9" stroke-linecap="round"/>`]];
        let g5 = '';
        kare.forEach(([t, fn], i) => { const xx = 3 + i * 27; g5 += sahne(xx, 2, 25, 22) + em(xx + 10, 15, '🐥', 8) + fn(xx + 10) + yz(xx + 12.5, 29, (i + 1) + '. ' + t, { boy: 2.6, renk: '#475569' }); });
        const kar5 = ['konus', 'bayrak', 'S', 'zipla'], dogru5 = ['bayrak', 'zipla', 'konus', 'S'];
        kar5.forEach((t, i) => { const xx = 90 + i * 20; g5 += blk(t, xx, 6, 13) + Z.sayiKutu(xx + 6.5, 35.5, 7); });
        dogrula(dogru5.every(t => kar5.includes(t)), 's4-5');
        /* 6 yaş: aynı anda başlarlar */
        const civ = C.calistir([0, 3], ['I', 'S', 'S', 'S']), kur = C.calistir([6, 0], ['L', 'L', 'G', 'G']);
        const cs = civ[civ.length - 1], ks = kur[kur.length - 1];
        dogrula(ayni(cs, [3, 2]) && ayni(ks, [4, 2]), 's4-6');
        let g6 = sahneIzgara(3, 2.4, 7, 4, 9.8) + em(3 + 4.9, 2.4 + 3 * 9.8 + 4.9, '🐥', 7.5) + em(3 + 6 * 9.8 + 4.9, 2.4 + 4.9, '🐸', 7.5);
        g6 += em(80, 10, '🐥', 7) + dizi(['bayrak', 'I', 'S', 'S', 'S'], 87, 5, 8.6, { etiket: false });
        g6 += em(80, 29, '🐸', 7) + dizi(['bayrak', 'L', 'L', 'G', 'G'], 87, 24.5, 8.6, { etiket: false });
        g6 += yz(129, 42, 'Yan yana geldiler mi?  evet / hayır', { boy: 2.6, renk: '#475569' });
        return [
          B(3, 'Önce bayrağa dokun, sonra civciv yürür: kutulara 1 ve 2 yaz ya da o kadar nokta koy.', 'önce–sonra · sıralama', g3, 'Cevap: bayrağa dokunan el 1, yürüyen civciv 2. “Önce dokunduk, sonra başladı” diye anlatsın.'),
          B(4, 'Blokları kes, hikâyedeki sıraya göre boş yerlere yapıştır: önce bayrak!', 'sıralama · kes-yapıştır', g4, 'Makası bir büyük kullansın. Cevap: bayrak, KONUŞ, SAĞ. Civciv önce selam verir, sonra sağa gider.'),
          B(5, 'Hikâye kareleri sırayla çalışsın: blokların altına 1, 2, 3, 4 yaz.', 'algoritma · sıralama', g5, 'Cevap: bayrak 1, ZIPLA 2, KONUŞ 3, SAĞ 4. Bayrak her zaman en baştadır.'),
          B(6, 'Bayrağa dokununca ikisi aynı anda başlar. Kodları oku, ikisinin son yerine X koy.', 'iki kod · eş zamanlı', g6, 'Cevap (sıralar yukarıdan sayılır): civciv 4. sütun 3. sırada, kurbağa 5. sütun 3. sırada durur; yan yana gelirler.')
        ];
      } },
    /* 5 · Mini Hikâyem */
    { baslik: 'Mini Hikâyem', emoji: '🎬', kisa: 'kendi hikâyeni kodla', alt: 'Kendi kısa hikâyeni planla: karakter, sahne ve bayrakla başlayan kod.',
      olustur() {
        /* 3 yaş */
        let g3 = '';
        ['tavsan', 'kopek', 'kus'].forEach((a, i) => { const x = 30 + i * 56; g3 += yuvarlak(x, 22, 17) + C.ikon(a, x, 23, 28, { boya: true }); });
        /* 4 yaş */
        let g4 = '';
        [['🌳', '🍄', 'orman'], ['🌊', '🐚', 'deniz'], ['🏠', '🚗', 'şehir']].forEach(([a, b, t], i) => { const y = 1.5 + i * 14.2; g4 += C.kutu(4, y, 34, 12.4, { dolgu: '#f0f9ff', cizgi: '#bae6fd' }) + em(13, y + 6.2, a, 7.5) + em(23, y + 6.2, b, 7) + yz(31.5, y + 7.3, t, { boy: 2.6, renk: '#475569' }) + C.kutu(41, y + 2.6, 7, 7, { kesik: .9 }); });
        g4 += sahne(58, 2, 110, 40) + yz(113, 9, 'Benim sahnem: karakterimi buraya çiziyorum', { boy: 2.8, renk: '#64748b' });
        /* 5 yaş */
        let g5 = '';
        [['bayrak', 'Kim, nerede?'], ['konus', 'Ne diyor?'], ['S', 'Nereye gidiyor?']].forEach(([t, s], i) => { const xx = 3 + i * 57; g5 += C.kutu(xx, 2, 53, 40, { kesik: 1.1, dolgu: '#fff' }) + blk(t, xx + 3, 4, 9, { etiket: false }) + yz(xx + 15, 10, s, { boy: 2.8, hiza: 'start', renk: '#475569' }) + (i < 2 ? yz(xx + 55.5, 24, '›', { boy: 6, renk: '#94a3b8' }) : ''); });
        /* 6 yaş */
        let g6 = sahne(3, 2, 50, 30) + yz(28, 37.5, 'Hikâyemin adı:', { boy: 2.8, renk: '#475569' }) + Z.cizgiSatir(4, 42.5, 48);
        g6 += blk('bayrak', 58, 6, 10) + [0, 1, 2, 3, 4, 5].map(i => blk('bos', 58 + (i + 1) * 12, 6, 10)).join('');
        g6 += yz(58, 27, 'Kullanabileceğin bloklar:', { boy: 2.7, hiza: 'start', renk: '#475569' });
        ['I', 'G', 'S', 'L', 'zipla', 'konus'].forEach((t, i) => { g6 += blk(t, 60 + i * 17.6, 30, 7.6, { etiket: t === 'I' ? 'İLERİ' : t === 'G' ? 'GERİ' : undefined }); });
        return [
          B(3, 'Hikâyende kim oynasın? Bir karakter seç, yuvarlağının üzerinden geç ve onu boya.', 'seçim · boyama', g3, 'Tavşan, köpek ya da kuş: hepsi doğru. Karakterine bir ad koysun, siz yanına yazın.'),
          B(4, 'Hikâyen nerede geçsin? Bir sahne seç, ✓ koy; karakterini büyük sahneye çiz.', 'sahne seçme · çizim', g4, 'Doğru cevap yoktur. “Karakterin bu sahnede ne yapacak?” diye sorun; cevabını sahnenin altına yazın.'),
          B(5, 'Mini hikâyeni üç karede çiz: başlangıç, konuşma, yolculuk.', 'hikâye planı · çizim', g5, 'Çocuk anlatsın, siz kısa notlar yazın. Her karenin bloğuna dikkat: bayrak → KONUŞ → hareket.'),
          B(6, 'Hikâyenin kodunu yaz: bayraktan sonraki 6 boş bloğu doldur, sahneni de çiz.', 'kendi kodu · üretim', g6, 'Kod bayrakla başlamalı; en az bir KONUŞ ve bir hareket olsun. ScratchJr\'da birlikte deneyip izleyin; “Nasıl yaptın?” diye sorun.')
        ];
      } }
  ]
};

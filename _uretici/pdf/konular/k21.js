/* Konu 21 · Minik Blok ile tanışma (Sürüm 16 · konuya özel kitapçık) */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B } = Z;
const f = C.f;
const K = '#0f172a';
const dogrula = (k, m) => { if (!k) throw new Error('Konu 21 doğrulama: ' + m); };
const AD = c => C.YON[c].ad + (C.YON[c].alt ? ' ' + C.YON[c].alt : '');
const AD1 = c => C.YON[c].ad;

/* ---- Resimli yapboz blok ----
   pblok(x, y, s, {yon:'I'|'G'|'S'|'L'|'B', sol, sag, boya, bos, kesik})
   s = yükseklik; gövde genişliği s*1.12; sağda çıkıntı (sag), solda girinti (sol).
   Şekiller: duz, yuvarlak, ucgen, kare, trapez, ikiz */
const BG = s => s * 1.12;
function kenarSag(sek, x, ym, t) {
  const d = t;
  if (sek === 'yuvarlak') return `V${f(ym - t)} A${f(t)},${f(t)} 0 0 1 ${f(x)},${f(ym + t)} `;
  if (sek === 'ucgen') return `V${f(ym - t)} L${f(x + d * 1.15)},${f(ym)} L${f(x)},${f(ym + t)} `;
  if (sek === 'kare') return `V${f(ym - t * .85)} H${f(x + d)} V${f(ym + t * .85)} H${f(x)} `;
  if (sek === 'trapez') return `V${f(ym - t)} L${f(x + d)},${f(ym - t * .45)} V${f(ym + t * .45)} L${f(x)},${f(ym + t)} `;
  if (sek === 'ikiz') return `V${f(ym - t * 1.3)} A${f(t * .65)},${f(t * .65)} 0 0 1 ${f(x)},${f(ym)} A${f(t * .65)},${f(t * .65)} 0 0 1 ${f(x)},${f(ym + t * 1.3)} `;
  return '';
}
function kenarSol(sek, x, ym, t) {
  const d = t;
  if (sek === 'yuvarlak') return `V${f(ym + t)} A${f(t)},${f(t)} 0 0 0 ${f(x)},${f(ym - t)} `;
  if (sek === 'ucgen') return `V${f(ym + t)} L${f(x + d * 1.15)},${f(ym)} L${f(x)},${f(ym - t)} `;
  if (sek === 'kare') return `V${f(ym + t * .85)} H${f(x + d)} V${f(ym - t * .85)} H${f(x)} `;
  if (sek === 'trapez') return `V${f(ym + t)} L${f(x + d)},${f(ym + t * .45)} V${f(ym - t * .45)} L${f(x)},${f(ym - t)} `;
  if (sek === 'ikiz') return `V${f(ym + t * 1.3)} A${f(t * .65)},${f(t * .65)} 0 0 0 ${f(x)},${f(ym)} A${f(t * .65)},${f(t * .65)} 0 0 0 ${f(x)},${f(ym - t * 1.3)} `;
  return '';
}
function pblok(x, y, s, o) {
  o = o || {}; const w = BG(s), t = s * .17, ym = y + s / 2;
  const sol = o.sol || (o.yon === 'B' ? 'duz' : 'yuvarlak'), sag = o.sag || 'yuvarlak';
  const d = `M${f(x)},${f(y)} H${f(x + w)} ${kenarSag(sag, x + w, ym, t)}V${f(y + s)} H${f(x)} ${kenarSol(sol, x, ym, t)}Z`;
  const renk = o.bos || o.boya ? '#fff' : (o.yon ? C.YON[o.yon].renk : '#fff');
  const cizgi = o.bos ? '#94a3b8' : K;
  let g = `<path d="${d}" fill="${renk}" stroke="${cizgi}" stroke-width="${f(Math.max(.45, s * .045))}" stroke-linejoin="round"${o.bos || o.kesik ? ` stroke-dasharray="${f(s * .1)} ${f(s * .07)}"` : ''}/>`;
  if (o.yon && !o.bos && !o.okYok) {
    const cx = x + w / 2, cy = ym, a = s * .3;
    const ic = o.boya ? '#fff' : (C.YON[o.yon].koyu ? '#1e293b' : '#fff');
    if (o.yon === 'B') g += `<path d="M${f(cx - a * .6)},${f(cy - a * .85)} L${f(cx + a * .85)},${f(cy)} L${f(cx - a * .6)},${f(cy + a * .85)}Z" fill="${ic}" stroke="${o.boya ? K : 'none'}" stroke-width="${f(s * .035)}" stroke-linejoin="round"/>`;
    else g += `<g transform="translate(${f(cx)},${f(cy)}) rotate(${C.YON[o.yon].aci})"><path d="M0,${f(-a)} L${f(a * .85)},${f(-a * .05)} L${f(a * .32)},${f(-a * .05)} L${f(a * .32)},${f(a * .95)} L${f(-a * .32)},${f(a * .95)} L${f(-a * .32)},${f(-a * .05)} L${f(-a * .85)},${f(-a * .05)}Z" fill="${ic}" stroke="${o.boya ? K : 'none'}" stroke-width="${f(s * .035)}" stroke-linejoin="round"/></g>`;
  }
  return g;
}
/* Blok dizisi (birbirine takılı). dizi: [{yon, sol, sag, bos}] */
function dizi(x, y, s, bloklar) { let g = ''; bloklar.forEach((b, i) => { g += pblok(x + i * BG(s), y, s, b); }); return g; }
/* Yön blokları dizisi: ilk blok BAŞLAT (baslat true ise) */
function program(x, y, s, komut, o) {
  o = o || {}; const b = (o.baslat ? [{ yon: 'B' }] : []).concat(komut.map((c, i) => ({ yon: c, bos: o.bos && o.bos.includes(i), sag: i === komut.length - 1 ? 'duz' : 'yuvarlak' })));
  return dizi(x, y, s, b);
}
const yolVar = (yol, p) => yol.some(q => q[0] === p[0] && q[1] === p[1]);
const sinirda = (yol, sut, sat) => yol.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat);

module.exports = {
  kopru: 'Ok kartlarıyla Robi\'yi yönettik → bugün aynı komutları birbirine takılan resimli bloklarla diziyoruz → yakında ekranda bloklarla bir karakter yöneteceğiz.',
  sayfalar: [
    /* ---------- S2 · Blok = Kart ---------- */
    {
      baslik: 'Blok = Kart', emoji: '🧩', kisa: 'kart ↔ blok eşle', alt: 'Minik Blok, ok kartının yapboz gibi takılan hâlidir: aynı renk, aynı ok, aynı komut.',
      olustur() {
        /* 3 yaş */
        let g3 = C.okKart('I', 22, 1.5, 15) + C.okKart('S', 22, 23, 15, { yazisiz: true });
        g3 = C.okKart('I', 20, 1, 14, { yazisiz: true }) + C.okKart('S', 20, 25, 14, { yazisiz: true }) + yz(43, 9.5, 'kart', { boy: 2.6, renk: '#94a3b8' }) + yz(43, 33.5, 'kart', { boy: 2.6, renk: '#94a3b8' });
        g3 += pblok(128, 1, 15, { yon: 'S', sol: 'duz', sag: 'duz' }) + pblok(128, 26, 15, { yon: 'I', sol: 'duz', sag: 'duz' }) + yz(160, 9.5, 'blok', { boy: 2.6, renk: '#94a3b8' }) + yz(160, 34.5, 'blok', { boy: 2.6, renk: '#94a3b8' });
        g3 += kesEgri(52, 8, 124, 33.5, 1.4) + C.basla(52, 8, 1.8) + kesEgri(52, 32, 124, 8.5, 1.4) + C.basla(52, 32, 1.8);
        /* 4 yaş */
        const ust = ['I', 'G', 'S', 'L'], alt = ['S', 'I', 'L', 'G']; let g4 = '';
        ust.forEach((c, i) => { const x = 22 + i * 38; g4 += C.okKart(c, x - 6.5, 1, 13) + nokta(x, 20); });
        alt.forEach((c, i) => { const x = 22 + i * 38; g4 += nokta(x, 27) + pblok(x - 7.5, 30, 12.5, { yon: c, sol: 'duz', sag: 'yuvarlak' }); });
        /* 5 yaş */
        const k5 = ['I', 'S', 'S', 'G', 'S'], bos5 = [1, 3];
        let g5 = yz(4, 6, 'Kartlar:', { boy: 2.8, hiza: 'start' }) + k5.map((c, i) => C.okKart(c, 36 + i * 15, 1, 11.5, { yazisiz: true })).join('');
        g5 += yz(4, 30, 'Bloklar:', { boy: 2.8, hiza: 'start' }) + program(36, 22, 12.5, k5, { bos: bos5 });
        g5 += yz(118, 26, 'Boş blokları', { boy: 2.7, hiza: 'start', renk: '#7c3aed' }) + yz(118, 30, 'boya, okunu çiz.', { boy: 2.7, hiza: 'start', renk: '#7c3aed' });
        /* 6 yaş */
        const k6 = ['I', 'I', 'S', 'G', 'L', 'S'], b6 = ['I', 'I', 'L', 'G', 'L', 'I'];
        const hata6 = k6.map((c, i) => c !== b6[i] ? i + 1 : 0).filter(Boolean); dogrula(hata6.join() === '3,6', 'k21 6 yaş hatalar ' + hata6);
        let g6 = yz(4, 7, 'Kartlar:', { boy: 2.8, hiza: 'start' }) + k6.map((c, i) => C.okKart(c, 34 + i * 15.8, 1, 11.5, { yazisiz: true }) + yz(34 + i * 15.8 + 5.75, 16.6, String(i + 1), { boy: 2.6, renk: '#94a3b8' })).join('');
        g6 += yz(4, 29, 'Bloklar:', { boy: 2.8, hiza: 'start' }) + b6.map((c, i) => pblok(33.5 + i * 15.8, 21, 11.5, { yon: c, sol: 'duz', sag: 'yuvarlak' }) + C.kutu(33.5 + i * 15.8 + 3.2, 35.5, 6.5, 6.5, { kesik: .9 })).join('');
        g6 += yz(132, 22, '✗ = yanlış', { boy: 2.8, hiza: 'start', renk: '#dc2626' }) + yz(132, 27, 'blok', { boy: 2.8, hiza: 'start', renk: '#dc2626' });
        return [
          B(3, 'Kart ile blok aynı şeyi söyler. Kartı, ona benzeyen bloğa bağlayan yolun üzerinden geç.', 'eşleme · ince motor', g3, 'Yeşil yukarı oklu kart, yeşil yukarı oklu bloğa; mavi sağ oklu kart, mavi bloğa gider. "Aynı renk, aynı ok" deyin.'),
          B(4, 'Her kartı aynı bloğa çizgiyle bağla. Rengine ve okun yönüne bak.', 'eşleme · sembol', g4, 'Cevap: İLERİ (yukarı)–2. blok, GERİ (aşağı)–4. blok, SAĞ–1. blok, SOL–3. blok. Okun yönünü parmağıyla göstersin.'),
          B(5, 'Kart dizisini blok dizisine çevir: boş blokları doğru renge boya, içine okunu çiz.', 'dönüştürme · kod', g5, 'Cevap: 2. blok SAĞ (mavi, sağ ok), 4. blok GERİ (aşağı) (kırmızı, aşağı ok). Kart ve blok aynı programdır.'),
          B(6, 'Bloklar kartların aynısı olmalı ama iki blok yanlış! Yanlış blokların altına ✗ koy.', 'karşılaştırma · hata bulma', g6, 'Cevap: 3. blok (SOL olmuş, SAĞ olmalı) ve 6. blok (İLERİ (yukarı) olmuş, SAĞ olmalı). Doğrusunu söyletin.')
        ];
      }
    },
    /* ---------- S3 · Blokları Birleştir ---------- */
    {
      baslik: 'Blok Yapbozu', emoji: '🔗', kisa: 'çentikleri birleştir', alt: 'Bloklar yapboz gibi takılır: çıkıntı, aynı şekildeki girintiye oturur.',
      olustur() {
        /* 3 yaş */
        let g3 = pblok(18, 6, 26, { yon: 'B', sag: 'yuvarlak' }) + yz(64, 22, '+', { boy: 8, renk: '#94a3b8' });
        g3 += pblok(84, 6, 26, { yon: 'I', sol: 'ucgen', sag: 'duz' }) + `<circle cx="98.5" cy="19" r="19" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>`;
        g3 += pblok(128, 6, 26, { yon: 'S', sol: 'yuvarlak', sag: 'duz' }) + `<circle cx="142.5" cy="19" r="19" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>`;
        /* 4 yaş */
        let g4 = pblok(6, 4, 15, { yon: 'B', sag: 'yuvarlak' }) + C.kutu(25, 4, 17, 15, { kesik: 1, rx: 1.5 }) + yz(33.5, 14, '?', { boy: 6, renk: '#cbd5e1' }) + pblok(42.8, 4, 15, { yon: 'S', sol: 'kare', sag: 'duz' });
        g4 += yz(6, 30, 'Hangisi', { boy: 2.8, hiza: 'start', renk: '#64748b' }) + yz(6, 34, 'oturur?', { boy: 2.8, hiza: 'start', renk: '#64748b' });
        const sec4 = [['ucgen', 'kare'], ['yuvarlak', 'kare'], ['yuvarlak', 'ucgen']];
        sec4.forEach((s, i) => { const x = 76 + i * 32; g4 += pblok(x, 14, 15, { yon: 'I', sol: s[0], sag: s[1] }) + `<circle cx="${f(x + 9.4)}" cy="21.5" r="13.5" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>`; });
        /* 5 yaş */
        const parca5 = [{ yon: 'I', sol: 'kare', sag: 'yuvarlak' }, { yon: 'B', sol: 'duz', sag: 'ucgen' }, { yon: 'S', sol: 'yuvarlak', sag: 'duz' }, { yon: 'I', sol: 'ucgen', sag: 'kare' }];
        let g5 = ''; parca5.forEach((p, i) => { const x = 10 + i * 41; g5 += pblok(x, 5, 20, p) + sayiKutu(x + 11.2, 36, 7.5); });
        /* 6 yaş */
        const parca6 = [{ yon: 'S', sol: 'yuvarlak', sag: 'trapez' }, { yon: 'I', sol: 'ikiz', sag: 'duz' }, { yon: 'B', sol: 'duz', sag: 'ucgen' }, { yon: 'S', sol: 'trapez', sag: 'ikiz' }, { yon: 'I', sol: 'kare', sag: 'yuvarlak' }, { yon: 'I', sol: 'ucgen', sag: 'kare' }];
        /* doğru sıra: şekil zincirinden bul */
        let cur = parca6.find(p => p.yon === 'B'), sira = [cur];
        while (cur.sag !== 'duz') { const sag = cur.sag; cur = parca6.find(p => p.sol === sag); sira.push(cur); }
        dogrula(sira.length === 6, 'k21 zincir');
        const no6 = parca6.map(p => sira.indexOf(p) + 1);
        const kom6 = sira.slice(1).map(p => p.yon); const yol6 = C.calistir([0, 3], kom6); const son6 = yol6[yol6.length - 1];
        dogrula(sinirda(yol6, 5, 4), 'k21 6 yaş sınır');
        let g6 = ''; parca6.forEach((p, i) => { const x = 3 + (i % 3) * 30, y = 1 + Math.floor(i / 3) * 22; g6 += pblok(x, y, 12.5, p) + sayiKutu(x + 21.5, y + 6.25, 6.2); });
        const gx = 96, gy = 3.2, hu = 9.4;
        const ikonlar = [{ x: son6[0], y: son6[1], ikon: 'cicek' }, { x: 4, y: 3, ikon: 'elma' }, { x: 1, y: 0, ikon: 'top' }];
        dogrula(!ikonlar.slice(1).some(e => e.x === son6[0] && e.y === son6[1]), 'k21 ikon çakışma');
        g6 += C.izgara({ x: gx, y: gy, sut: 5, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, ikonlar });
        g6 += yz(gx + 5 * hu + 3, 12, 'Robi', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(gx + 5 * hu + 3, 15.5, 'nereye', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(gx + 5 * hu + 3, 19, 'varır?', { boy: 2.6, hiza: 'start', renk: '#475569' });
        return [
          B(3, 'Bu blok hangisine takılır? Çıkıntısı oturan bloğun yuvarlağının üzerinden geç.', 'şekil eşleme · görsel algı', g3, 'Cevap: en sağdaki blok; yuvarlak çıkıntı yuvarlak girintiye oturur. Lego ya da yapbozla da gösterebilirsiniz.'),
          B(4, 'Ortadaki boşluğa hangi blok oturur? İki yanına da uyanı yuvarlak içine al.', 'şekil eşleme · çıkarım', g4, 'Cevap: ortadaki aday (solunda yuvarlak girinti, sağında kare çıkıntı). İki tarafı da kontrol etmek gerekir.'),
          B(5, 'Yapboz blokları karıştı! Şekillerine bakıp takılma sırasına göre 1, 2, 3, 4 yaz.', 'sıralama · görsel mantık', g5, 'Cevap (soldan): 3, 1, 4, 2. Turuncu BAŞLAT bloğu hep ilk sıradadır; sonra şekiller uyan blok gelir.'),
          B(6, 'Blokları şekline göre sırala (1–6), sonra programı Robi\'yle çalıştır: nereye varır? X koy.', 'yapboz · kod okuma', g6, 'Sıra: üst ' + no6.slice(0, 3).join(', ') + ' · alt ' + no6.slice(3).join(', ') + '. Program: ' + kom6.map(AD1).join(', ') + '. Robi çiçeğe varır. İLERİ = yukarı.')
        ];
      }
    },
    /* ---------- S4 · Kes, Diz, Kodla ---------- */
    {
      baslik: 'Kes, Diz, Kodla', emoji: '✂️', kisa: 'kâğıt blokları kes, diz', alt: 'Kâğıt blokları kesip dizerek program yapıyoruz: önce kes, sonra yolu düşün, en son diz.',
      olustur() {
        const kesCerceve = (x, y, s) => `<rect x="${f(x - 1.6)}" y="${f(y - 1.6)}" width="${f(BG(s) + s * .2 + 3.2)}" height="${f(s + 3.2)}" rx="1" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.6 1.1"/>`;
        const serit = (x, y, s, n, bas) => { let g = `<rect x="${f(x - 1.5)}" y="${f(y - 1.5)}" width="${f(n * BG(s) + s * .2 + 3)}" height="${f(s + 3)}" rx="2" fill="#f8fafc" stroke="#cbd5e1" stroke-width=".5"/>`; for (let i = 0; i < n; i++) g += pblok(x + i * BG(s), y, s, { bos: true, sol: i === 0 && bas ? 'duz' : 'yuvarlak', sag: i === n - 1 ? 'duz' : 'yuvarlak' }); return g; };
        /* 3 yaş */
        const k3 = ['I', 'S']; const y3 = C.calistir([0, 1], k3);
        let g3 = em(5, 6, '✂️', 6) + kesCerceve(10, 7, 14) + pblok(10, 7, 14, { yon: 'S' }) + kesCerceve(10, 25, 14) + pblok(10, 25, 14, { yon: 'I' });
        g3 += C.izgara({ x: 52, y: 4, sut: 2, sat: 2, hucre: 17, yol: y3, robot: { x: 0, y: 1 }, hedef: { x: 1, y: 0, ikon: 'gunes' } });
        g3 += yz(130, 9, 'Buraya yapıştır:', { boy: 2.7, renk: '#475569' }) + serit(110, 16, 16, 2);
        /* 4 yaş */
        const k4 = ['S', 'I', 'I']; const y4 = C.calistir([0, 2], k4); dogrula(y4[3][0] === 1 && y4[3][1] === 0, 'k21 4 yaş');
        let g4 = em(5, 6, '✂️', 6); ['I', 'S', 'I'].forEach((c, i) => { g4 += kesCerceve(10 + i * 19, 4, 12) + pblok(10 + i * 19, 4, 12, { yon: c }); });
        g4 += yz(10, 28, 'Buraya diz:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + serit(10, 30, 11, 3);
        g4 += C.izgara({ x: 96, y: 2.5, sut: 3, sat: 3, hucre: 13, yol: y4, robot: { x: 0, y: 2 }, hedef: { x: 1, y: 0, ikon: 'kus' } });
        /* 5 yaş */
        const k5 = ['I', 'S', 'S', 'I']; const y5 = C.calistir([0, 3], k5); const s5 = y5[y5.length - 1];
        const tas5 = [1, 3]; dogrula(!yolVar(y5, tas5), 'k21 5 yaş taş');
        let g5 = em(5, 5, '✂️', 6); ['S', 'B', 'I', 'G', 'S', 'I'].forEach((c, i) => { g5 += kesCerceve(9 + i * 15, 3, 10) + pblok(9 + i * 15, 3, 10, { yon: c }); });
        g5 += yz(9, 25, 'Programım:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + serit(9, 28, 11, 5, true);
        g5 += C.izgara({ x: 112, y: 3.2, sut: 6, sat: 4, hucre: 9.4, robot: { x: 0, y: 3 }, hedef: { x: s5[0], y: s5[1], ikon: 'bulut' }, engeller: [{ x: tas5[0], y: tas5[1], ikon: 'tas' }] });
        /* 6 yaş */
        const k6 = ['I', 'I', 'S', 'S', 'S', 'G']; const sut6 = 6, sat6 = 4; const y6 = C.calistir([0, 3], k6); const s6 = y6[y6.length - 1];
        const tas6 = [[1, 3], [1, 2], [2, 2], [4, 1], [3, 3]]; dogrula(sinirda(y6, sut6, sat6) && !tas6.some(t => yolVar(y6, t)), 'k21 6 yaş yol');
        let g6 = em(4, 4, '✂️', 5.5); ['G', 'S', 'B', 'I', 'L', 'S', 'I', 'S', 'L'].forEach((c, i) => { g6 += kesCerceve(8 + i * 11.6, 2.5, 8) + pblok(8 + i * 11.6, 2.5, 8, { yon: c }); });
        g6 += yz(8, 22, 'Programım:', { boy: 2.7, hiza: 'start', renk: '#475569' }) + serit(8, 25, 9.5, 7, true);
        g6 += C.izgara({ x: 112, y: 3.2, sut: sut6, sat: sat6, hucre: 9.4, robot: { x: 0, y: 3 }, hedef: { x: s6[0], y: s6[1], ikon: 'kus' }, engeller: tas6.map(t => ({ x: t[0], y: t[1], ikon: 'tas' })) });
        return [
          B(3, 'İki bloğu kes. Robi\'nin yoluna bak, blokları yapıştırma yerine sırayla koy.', 'kesme · sıralama', g3, 'Makası bir büyük kullansın (yetişkin de kesebilir). Cevap: önce İLERİ (yukarı) bloğu, sonra SAĞ bloğu.'),
          B(4, 'Üç bloğu kes. Kesik yolu izle ve blokları yolun sırasıyla diz.', 'kesme · kod dizme', g4, 'Makası bir büyük kullansın. Cevap: SAĞ, İLERİ (yukarı), İLERİ (yukarı). Dizdikten sonra yolu parmakla yürütün.'),
          B(5, 'Blokları kes. BAŞLAT\'la başla, Robi\'yi buluta götüren programı diz. Bir blok fazla!', 'kesme · program yazma', g5, 'Makası bir büyük kullansın. Bir cevap: BAŞLAT, İLERİ (yukarı), SAĞ, SAĞ, İLERİ (yukarı). GERİ (aşağı) fazla. Taşa çarpmayan sıra doğrudur.'),
          B(6, 'Blokları kes, BAŞLAT\'la başlayan 7 bloklu bir program kur. Robi kuşa varsın, taşlara çarpmasın.', 'program kurma · eleme', g6, 'Makası bir büyük kullansın. Cevap: BAŞLAT, ' + k6.map(AD1).join(', ') + '. İLERİ = yukarı, GERİ = aşağı. İki SOL fazladır.')
        ];
      }
    },
    /* ---------- S5 · Hangi Blok Eksik? ---------- */
    {
      baslik: 'Eksik Blok', emoji: '❓', kisa: 'hangi blok eksik?', alt: 'Programdaki boşluğu bulmak: Robi\'nin yoluna bakıp eksik bloğu tahmin ediyoruz.',
      olustur() {
        /* 3 yaş */
        const k3 = ['I', 'S']; const y3 = C.calistir([0, 1], k3);
        let g3 = C.izgara({ x: 8, y: 4, sut: 2, sat: 2, hucre: 17, yol: y3, yolStil: 'renkli', robot: { x: 0, y: 1 }, hedef: { x: 1, y: 0, ikon: 'kalp' } });
        g3 += pblok(60, 13, 16, { yon: 'I' }) + pblok(60 + BG(16), 13, 16, { bos: true, sag: 'duz' }) + yz(87.5, 23.5, '?', { boy: 7, renk: '#cbd5e1' });
        g3 += yz(130, 8, 'Hangisi?', { boy: 2.8, renk: '#64748b' }) + pblok(110, 14, 14, { yon: 'S', sol: 'yuvarlak', sag: 'duz' }) + `<circle cx="117.8" cy="21" r="12" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>` + pblok(140, 14, 14, { yon: 'I', sol: 'yuvarlak', sag: 'duz' }) + `<circle cx="147.8" cy="21" r="12" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>`;
        /* 4 yaş */
        const k4 = ['I', 'I', 'S']; const y4 = C.calistir([0, 2], k4);
        let g4 = C.izgara({ x: 6, y: 2.5, sut: 3, sat: 3, hucre: 13, yol: y4, yolStil: 'renkli', robot: { x: 0, y: 2 }, hedef: { x: 1, y: 0, ikon: 'dondurma' } });
        g4 += dizi(56, 13, 13, [{ yon: 'B' }, { yon: 'I' }, { bos: true }, { yon: 'S', sag: 'duz' }]) + yz(56 + 2 * BG(13) + BG(13) / 2, 21.5, '?', { boy: 6, renk: '#cbd5e1' });
        ['S', 'I', 'G'].forEach((c, i) => { const x = 128 + i * 14.5; g4 += pblok(x, 13, 10, { yon: c, sol: 'yuvarlak', sag: 'duz' }) + `<circle cx="${f(x + 5.6)}" cy="18" r="7.4" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.3 1"/>`; });
        /* 5 yaş */
        const k5 = ['I', 'S', 'S', 'I', 'S'], bos5 = [1, 3]; const y5 = C.calistir([0, 3], k5); const s5 = y5[y5.length - 1];
        let g5 = C.izgara({ x: 4, y: 3.2, sut: 6, sat: 4, hucre: 9.4, yol: y5, robot: { x: 0, y: 3 }, hedef: { x: s5[0], y: s5[1], ikon: 'kus' } });
        g5 += yz(70, 12, 'Kesik yol, Robi\'nin yolu. Boş bloklara ok çiz:', { boy: 2.6, hiza: 'start', renk: '#475569' }) + program(70, 18, 13, k5, { baslat: true, bos: bos5 });
        /* 6 yaş */
        const k6 = ['I', 'S', 'S', 'I', 'I', 'S', 'S'], bos6 = [2, 4]; const sut6 = 7, sat6 = 4; const y6 = C.calistir([0, 3], k6); const s6 = y6[y6.length - 1];
        const tas6 = [[2, 3], [1, 1], [3, 3], [4, 1], [3, 2], [5, 1], [1, 0]]; dogrula(!tas6.some(t => yolVar(y6, t)) && sinirda(y6, sut6, sat6), 'k21 6 yaş yol');
        /* tek çözüm mü? */
        let cozum = 0; ['I', 'G', 'S', 'L'].forEach(a => ['I', 'G', 'S', 'L'].forEach(b => { const kk = k6.slice(); kk[bos6[0]] = a; kk[bos6[1]] = b; const yy = C.calistir([0, 3], kk); const ss = yy[yy.length - 1]; if (ss[0] === s6[0] && ss[1] === s6[1] && sinirda(yy, sut6, sat6) && !tas6.some(t => yolVar(yy, t))) cozum++; }));
        dogrula(cozum === 1, 'k21 6 yaş çözüm sayısı ' + cozum);
        let g6 = C.izgara({ x: 3, y: 3.2, sut: sut6, sat: sat6, hucre: 9.4, robot: { x: 0, y: 3 }, hedef: { x: s6[0], y: s6[1], ikon: 'hediye' }, engeller: tas6.map(t => ({ x: t[0], y: t[1], ikon: 'tas' })) });
        g6 += yz(74, 11, 'Taşa çarpmadan hediyeye:', { boy: 2.6, hiza: 'start', renk: '#475569' }) + program(74, 16, 10.2, k6, { baslat: true, bos: bos6 });
        return [
          B(3, 'Robi kalbe gidiyor. Programın ikinci bloğu eksik! Doğru bloğu yuvarlak içine al.', 'eksik bulma · eşleme', g3, 'Robi önce İLERİ (yukarı), sonra SAĞ gider. Cevap: SAĞ bloğu (mavi, sağ ok). Yolu parmakla izleyerek bulsun.'),
          B(4, 'Renkli yol Robi\'nin yolu. Boşluğa hangi blok gelmeli? Doğru olanı yuvarlak içine al.', 'eksik bulma · yol okuma', g4, 'Cevap: İLERİ (yukarı) bloğu (ortadaki). Program: BAŞLAT, İLERİ, İLERİ, SAĞ. Her blokta yolun bir karesini sayın.'),
          B(5, 'Robi\'nin yolu çizili. Programda iki blok boş: yola bakıp boş bloklara doğru oku çiz.', 'eksik bulma · kod tamamlama', g5, 'Cevap: ilk boş blok SAĞ, ikinci boş blok İLERİ (yukarı). Tam program: BAŞLAT, İLERİ, SAĞ, SAĞ, İLERİ, SAĞ.'),
          B(6, 'Yol çizili değil! Taşlara çarpmadan hediyeye gitmesi için iki boş bloğu sen tamamla.', 'akıl yürütme · hata önleme', g6, 'Cevap: ilk boş blok ' + AD1(k6[2]) + ', ikinci boş blok ' + AD1(k6[4]) + '. Tek doğru cevap budur; diğer seçenekler taşa çarpar ya da hedefe varmaz. İLERİ = yukarı.')
        ];
      }
    },
    /* ---------- S6 · Blok Renklerim ---------- */
    {
      baslik: 'Blok Renklerim', emoji: '🎨', kisa: 'renk = komut türü', alt: 'Her blok rengi bir komutu anlatır. Renkleri bilmek, programı okumayı hızlandırır.',
      olustur() {
        let g3 = pblok(28, 5, 30, { yon: 'I', boya: true, sol: 'duz' }) + yz(47, 41.5, 'İLERİ (yukarı)', { boy: 3, renk: '#16a34a' });
        g3 += pblok(108, 5, 30, { yon: 'S', boya: true, sol: 'duz' }) + yz(127, 41.5, 'SAĞ', { boy: 3, renk: '#2563eb' });
        const k4 = ['G', 'S', 'I', 'L']; let g4 = '';
        k4.forEach((c, i) => { const x = 8 + i * 30; g4 += pblok(x, 6, 20, { yon: c, boya: true, sol: 'duz' }) + yz(x + 11.2, 33, C.YON[c].ad, { boy: 2.8 }) + (C.YON[c].alt ? yz(x + 11.2, 36.8, C.YON[c].alt, { boy: 2.4, renk: '#64748b' }) : ''); });
        g4 += C.kutu(130, 4, 39, 36, { dolgu: '#f8fafc', cizgi: '#e2e8f0' }) + yz(149.5, 9.5, 'Renk anahtarı', { boy: 2.6, renk: '#475569' });
        [['I', 'yeşil'], ['G', 'kırmızı'], ['S', 'mavi'], ['L', 'sarı']].forEach((r, i) => { g4 += `<rect x="134" y="${f(13 + i * 6.6)}" width="5" height="5" rx="1" fill="${C.YON[r[0]].renk}" stroke="${K}" stroke-width=".3"/>` + yz(141, 17 + i * 6.6, C.YON[r[0]].ad + ': ' + r[1], { boy: 2.5, hiza: 'start' }); });
        const k5 = ['S', 'I', 'L', 'B', 'G', 'I']; const ren = { I: 'yeşil', G: 'kırmızı', S: 'mavi', L: 'sarı', B: 'turuncu' };
        let g5 = ''; k5.forEach((c, i) => { const x = 6 + i * 27.5; g5 += pblok(x, 6, 19, { yon: c, okYok: true, sol: 'duz' }) + `<circle cx="${f(x + 10.6)}" cy="15.5" r="6" fill="#fff" stroke="#64748b" stroke-width=".4" stroke-dasharray="1 .7"/>` + yz(x + 10.6, 33, ren[c], { boy: 2.8, renk: '#475569' }); });
        let g6 = pblok(6, 6, 20, { sol: 'duz' }).replace('fill="#fff"', 'fill="#c084fc"') + em(17.2, 16, '🎵', 9) + yz(17.2, 34, 'örnek: ses çal', { boy: 2.6, renk: '#7e22ce' }) + yz(17.2, 37.6, '(mor)', { boy: 2.4, renk: '#7e22ce' });
        [0, 1].forEach(i => { const x = 48 + i * 62; g6 += pblok(x, 4, 24, { bos: true, sol: 'duz' }) + yz(x + 32, 9, 'Ne yapar?', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + `<line x1="${f(x + 32)}" y1="16" x2="${f(x + 58)}" y2="16" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.4 1"/>` + yz(x + 32, 24, 'Rengi:', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + `<line x1="${f(x + 32)}" y1="31" x2="${f(x + 58)}" y2="31" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.4 1"/>`; });
        return [
          B(3, 'İLERİ (yukarı) bloğunu yeşile, SAĞ bloğunu maviye boya.', 'renk · boyama', g3, 'Robi\'nin düğmeleriyle aynı renkler: İLERİ (yukarı) yeşil, SAĞ mavi. Boyarken okun yönünü de parmakla gösterin.'),
          B(4, 'Her bloğu okuna göre boya. Unutursan renk anahtarına bak.', 'renk · sembol', g4, 'Cevap: GERİ (aşağı) kırmızı, SAĞ mavi, İLERİ (yukarı) yeşil, SOL sarı. Boyadıktan sonra blokları sesli okuyun.'),
          B(5, 'Bu blokların oku silinmiş! Rengine bakıp her bloğun içine doğru oku çiz.', 'renk → ok · çözümleme', g5, 'Cevap: mavi → sağ ok, yeşil → yukarı ok, sarı → sol ok, turuncu → BAŞLAT üçgeni, kırmızı → aşağı ok, yeşil → yukarı ok.'),
          B(6, 'Yeni bloklar icat et! İki boş bloğa bir resim çiz, ne yaptığını ve rengini yaz.', 'icat · kendi üretimi', g6, 'Örnek: "zıpla" bloğu (pembe, yaylı resim), "ışık yak" bloğu (beyaz, ampul). Programcılar da yeni komutlar tasarlar.')
        ];
      }
    }
  ]
};

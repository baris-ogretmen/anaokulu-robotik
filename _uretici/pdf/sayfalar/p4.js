/* Sayfa 4 · Örüntü Avcısı — örüntü, tekrar, döngünün temeli (algoritmik düşünme) */
'use strict';
const OK_ODAK = ['sagsol', 'kare', 'dans', 'dongu', 'desen', 'blok'];
const DONGU_ODAK = ['kare', 'desen', 'dongu', 'tekrar', 'dans'];

module.exports = {
  baslik: 'Örüntü Avcısı', emoji: '🔁',
  alt: k => k.odak === 'kare' ? 'Tekrar eden parçayı bul · kare = aynı kenar 4 kez' :
    k.odak === 'dans' ? 'Dans da bir örüntüdür · tekrar eden adımları yakala' :
      k.odak === 'dongu' ? 'Tekrar eden parça → tekrar bloğu · uzun kodu kısalt' :
        'Ne tekrar ediyor? Sıradaki ne gelir? · örüntü = kodun temeli',
  olustur(k, { C, r, yasKomut }) {
    const W = 172, H = 44, T = k.tema, f = C.f, out = [];
    const ad = c => C.YON[c].ad + (C.YON[c].alt ? ' ' + C.YON[c].alt : '');
    const kisa = c => C.YON[c].ad;
    const tr = i => C.IKON_TR[i];
    const okMod = OK_ODAK.includes(k.odak);
    /* yan yana kart dizisi; bos: Set(indeks) → kesik boş kart */
    const kartlar = (dizi, x, y, boy, ara, bos) => dizi.map((c, i) => (bos && bos.has(i)) ?
      C.okKart(c, x + i * (boy + ara), y, boy, { bos: true }) + C.yazi(x + i * (boy + ara) + boy / 2, y + boy * .78, '?', { boy: boy * .55, renk: '#cbd5e1', font: 'Baloo 2' }) :
      C.okKart(c, x + i * (boy + ara), y, boy, {})).join('');
    const tekrarla = (birim, n) => { const a = []; for (let i = 0; i < n; i++) a.push(...birim); return a; };
    /* komut dizisinin ızgarası: başlangıcı sığacak şekilde kaydırır */
    const izgaraKur = (komut, x, y, maxW, maxH, ikonAd, yolGoster) => {
      const p0 = C.calistir([0, 0], komut);
      const mnx = Math.min(...p0.map(p => p[0])), mny = Math.min(...p0.map(p => p[1]));
      const mxx = Math.max(...p0.map(p => p[0])), mxy = Math.max(...p0.map(p => p[1]));
      const sut = mxx - mnx + 1, sat = mxy - mny + 1;
      const hu = Math.min(9, maxW / sut, maxH / sat);
      const bas = [-mnx, -mny];
      const yol = C.calistir(bas, komut), son = yol[yol.length - 1];
      const gx = x + (maxW - sut * hu), gy = y + (maxH - sat * hu) / 2;
      const ayni = son[0] === bas[0] && son[1] === bas[1];
      return {
        g: C.izgara({ x: gx, y: gy, sut, sat, hucre: hu, yol: yolGoster ? yol : null, robot: { x: bas[0], y: bas[1] }, hedef: ayni ? null : { x: son[0], y: son[1], ikon: ikonAd } }),
        son, bas, sut, sat
      };
    };

    /* ================= 3 YAŞ: AB örüntüsü, büyük öğeler, son ikisini boya ================= */
    {
      const yk = yasKomut(3); let g = ''; let A, B, metin, yon, not;
      const n = 6, x0 = 22, ara = (W - x0 - 2) / n;
      g += C.robot(9, H / 2 + 2, 15, {});
      const ok3 = okMod && k.no % 3 !== 1; // konudan konuya değişsin: bazı haftalar resimli
      if (ok3) {
        A = yk[k.no % 2]; B = yk[(k.no + 1) % 2];
        const boy = 16.5;
        for (let i = 0; i < n; i++) {
          const c = i % 2 ? B : A, cx = x0 + ara * i + (ara - boy) / 2, cy = (H - boy * 1.28) / 2;
          g += C.okKart(c, cx, cy, boy, { boya: i >= 4 });
        }
        metin = `${kisa(A)}, ${kisa(B)}`;
        yon = 'Yeşil-mavi gibi sıra var! Sıradaki iki kartı doğru renge boya.';
        not = `Örüntü: ${kisa(A)}, ${kisa(B)}, ${kisa(A)}, ${kisa(B)}… Cevap: 5. kart ${kisa(A)} (${C.YON[A].ad === 'SAĞ' ? 'mavi' : C.YON[A].ad === 'SOL' ? 'sarı' : C.YON[A].ad === 'GERİ' ? 'kırmızı' : 'yeşil'}), 6. kart ${kisa(B)}.`;
        if (yk.includes('S') && yk.includes('L')) yon = (A === 'L' ? 'Sol, sağ, sol, sağ…' : 'Sağ, sol, sağ, sol…') + ' Sıradaki iki kartı doğru renge boya!';
        else if (yk.includes('G')) yon = (A === 'G' ? 'Geri, ileri, geri, ileri…' : 'İleri, geri, ileri, geri…') + ' Sıradaki iki kartı doğru renge boya!';
        else yon = (A === 'S' ? 'Sağ, ileri, sağ, ileri…' : 'İleri, sağ, ileri, sağ…') + ' Sıradaki iki kartı doğru renge boya!';
      } else {
        A = T[0]; B = T[1];
        for (let i = 0; i < n; i++) {
          const cx = x0 + ara * i + ara / 2;
          g += C.ikon(i % 2 ? B : A, cx, H / 2 - 1, 21, { boya: i >= 4 });
        }
        metin = `${tr(A)}, ${tr(B)}`;
        yon = `${tr(A)}, ${tr(B)}, ${tr(A)}, ${tr(B)}… Sıradaki ikisini boya! Hangisi geliyor?`.replace(/^./, s => s.toLocaleUpperCase('tr'));
        not = `Cevap: 5. resim ${tr(A)}, 6. resim ${tr(B)}. Söylerken ritim tutun: "${tr(A)}" el çırp, "${tr(B)}" dizine vur.`;
      }
      // boyanacak ikisinin etrafına kesik çerçeve
      g += C.kutu(x0 + ara * 4 + 1, 1.2, ara * 2 - 2, H - 2.4, { kesik: 1.4, cizgi: '#0d9488', kalin: .5, rx: 4, dolgu: 'none' });
      g += C.yazi(x0 + ara * 5, H - 1.8, 'sen boya', { boy: 2.8, renk: '#0d9488', kalin: 800 });
      out.push({ yas: 3, yonerge: yon, beceri: 'AB örüntüsü · boyama', icerik: C.svg(W, H, g), veliNotu: not });
    }

    /* ================= 4 YAŞ: AB / AAB / ABB, boşluğa geleni 3 seçenekten yuvarlak içine al ================= */
    {
      const yk = yasKomut(4); let g = ''; const cev = [];
      const kaliplar = ['AB', r.sec(['AAB', 'ABB']), r.sec(['AAB', 'ABB', 'ABC'].filter(x => x !== 'ABC' || k.seviye >= 3))];
      if (kaliplar[1] === kaliplar[2]) kaliplar[2] = kaliplar[1] === 'AAB' ? 'ABB' : 'AAB';
      const okSatir = okMod ? 2 : 1; // ok kartı satır sayısı
      const satH = H / 3, oX = 108;
      const diger = C.IKON_ADLARI.filter(x => !T.includes(x));
      kaliplar.forEach((kal, si) => {
        const y = satH * si, cy = y + satH / 2;
        const okSat = si >= 3 - okSatir && yk.length >= 2;
        let A, B, Cc, sec;
        if (okSat) {
          const kar = r.karistir(yk); A = kar[0]; B = kar[1]; Cc = kar[2] || null;
          if (kal === 'ABC' && !Cc) kal = 'ABB';
        } else {
          const pool = si === 0 ? [T[0], T[1]] : [T[2], r.sec(diger)];
          A = pool[0]; B = pool[1]; Cc = r.sec(diger.filter(x => x !== B));
        }
        const harf = { A, B, C: Cc };
        const birim = kal.split('').map(h => harf[h]);
        const uz = Math.min(7, r.int(birim.length + 2, 6)); // gösterilecek öğe
        const dizi = []; for (let i = 0; i <= uz; i++) dizi.push(birim[i % birim.length]);
        const dogru = dizi[uz];
        const s = 11.2;
        // satır numarası
        g += `<circle cx="3" cy="${f(cy)}" r="2.4" fill="#db2777"/>` + C.yazi(3, cy + 1.1, String(si + 1), { boy: 3, renk: '#fff' });
        for (let i = 0; i <= uz; i++) {
          const x = 8 + i * (s + 1);
          if (i === uz) g += C.kutu(x, y + 1.3, s, satH - 2.6, { kesik: 1, cizgi: '#db2777', kalin: .5 }) + C.yazi(x + s / 2, cy + 2, '?', { boy: 6, renk: '#f9a8d4', font: 'Baloo 2' });
          else if (okSat) g += C.okKart(dizi[i], x + .9, cy - 9.4 * 1.28 / 2, 9.4, {});
          else g += C.ikon(dizi[i], x + s / 2, cy, 10, {});
        }
        // seçenekler
        g += `<path d="M${f(oX - 8)},${f(cy)} h5 m-2,-2 l2,2 l-2,2" fill="none" stroke="#94a3b8" stroke-width=".7" stroke-linecap="round"/>`;
        if (okSat) sec = r.karistir(yk.filter(c => c !== dogru)).slice(0, 2).concat([dogru]);
        else sec = [A, B, Cc].filter((v, i, a) => a.indexOf(v) === i).slice(0, 3);
        sec = r.karistir(sec);
        sec.forEach((v, j) => {
          const x = oX + j * 21 + 10;
          g += `<circle cx="${f(x)}" cy="${f(cy)}" r="6.6" fill="#fff" stroke="#cbd5e1" stroke-width=".45" stroke-dasharray="1.2 .9"/>`;
          g += okSat ? C.okKart(v, x - 4.1, cy - 4.1 * 1.28, 8.2, {}) : C.ikon(v, x, cy, 9.5, {});
        });
        cev.push(okSat ? kisa(dogru) : tr(dogru));
        if (si < 2) g += `<line x1="7" y1="${f(y + satH)}" x2="${W - 2}" y2="${f(y + satH)}" stroke="#f1f5f9" stroke-width=".4"/>`;
      });
      g += `<line x1="${oX - 1}" y1="1" x2="${oX - 1}" y2="${H - 1}" stroke="#e2e8f0" stroke-width=".4"/>`;
      out.push({ yas: 4, yonerge: 'Her sırada ne tekrar ediyor? Boş kutuya ne gelir? Sağdaki doğru resmi yuvarlak içine al.', beceri: 'örüntü · tahmin', icerik: C.svg(W, H, g), veliNotu: `Cevaplar: 1) ${cev[0]}, 2) ${cev[1]}, 3) ${cev[2]}. Satırı ritimle sesli okuyun; tekrar eden parçayı duysun.` });
    }

    /* ================= 5 YAŞ: (A) büyüyen / ABC örüntüsü, ortadaki eksik  (B) ok kartlarıyla robot dansı + ızgarada çiz ================= */
    {
      let g = ''; const notlar = [];
      const ayrim = 84;
      /* ---- A bölümü ---- */
      if (k.no % 2 === 1) { // büyüyen örüntü: 1, 2, 3, ?, 5
        const ik = T[0], eks = r.sec([2, 3]), cw = 14.5, x0 = 4;
        g += C.yazi(x0, 3.6, 'Her sütunda bir fazla!', { boy: 3, hiza: 'start', renk: '#7c3aed' });
        for (let c = 0; c < 5; c++) {
          const cx = x0 + c * cw + cw / 2;
          if (c === eks) { g += C.kutu(cx - 5.2, 5.5, 10.4, 37.5, { kesik: 1.1, cizgi: '#7c3aed', kalin: .5 }) + C.yazi(cx, 26, '?', { boy: 7, renk: '#ddd6fe', font: 'Baloo 2' }); }
          else for (let j = 0; j <= c; j++) g += C.ikon(ik, cx, 38.8 - j * 7.3, 6.6, {});
          g += `<line x1="${f(cx - 5.5)}" y1="43.2" x2="${f(cx + 5.5)}" y2="43.2" stroke="#94a3b8" stroke-width=".5"/>`;
        }
        notlar.push(`A) boş sütuna ${eks + 1} ${tr(ik)}`);
      } else { // ABC, ortadaki eksik
        const [A, B, Cc] = r.karistir(T), dizi = [A, B, Cc, A, B, Cc, A, B], eks = r.sec([3, 4, 5]);
        const s = 9.4;
        g += C.yazi(4, 3.6, 'Üçlü sıra: boşluğa hangisi gelir?', { boy: 3, hiza: 'start', renk: '#7c3aed' });
        dizi.forEach((v, i) => {
          const x = 4 + i * s + s / 2;
          if (i === eks) g += C.kutu(x - s / 2 + .4, 7.5, s - .8, 11, { kesik: 1, cizgi: '#7c3aed', kalin: .5 }) + C.yazi(x, 15.2, '?', { boy: 5.5, renk: '#ddd6fe', font: 'Baloo 2' });
          else g += C.ikon(v, x, 13, 8, {});
        });
        g += C.yazi(4, 27, 'Doğru olanı yuvarlak içine al:', { boy: 2.8, hiza: 'start', renk: '#64748b', kalin: 700 });
        r.karistir([A, B, Cc]).forEach((v, j) => { const x = 16 + j * 22; g += `<circle cx="${x}" cy="36" r="6.4" fill="#fff" stroke="#cbd5e1" stroke-width=".45" stroke-dasharray="1.2 .9"/>` + C.ikon(v, x, 36, 9, {}); });
        notlar.push(`A) ${tr(dizi[eks])}`);
      }
      g += `<line x1="${ayrim - 2}" y1="1" x2="${ayrim - 2}" y2="${H - 1}" stroke="#e2e8f0" stroke-width=".5"/>`;
      /* ---- B bölümü: robot dansı ---- */
      const yk = yasKomut(5), x0 = ayrim + 1;
      if (!yk.includes('S')) { // yalnız İLERİ/GERİ bilinen konular: beden dansı
        const birim = r.sec([['I', 'I', 'G'], ['I', 'G', 'G']]), dizi = tekrarla(birim, 2).concat([birim[0]]), eks = r.sec([3, 4]);
        g += C.yazi(x0, 3.6, 'Robi\'nin dansı: eksik kartı boş kutuya çiz.', { boy: 3, hiza: 'start', renk: '#7c3aed' });
        g += kartlar(dizi, x0, 8, 10.4, 1.6, new Set([eks]));
        g += C.robot(x0 + 12, 37, 12, {}) + C.yazi(x0 + 22, 37, 'Sonra bedeninle dans et: ileri adım, geri adım!', { boy: 2.8, hiza: 'start', renk: '#64748b', kalin: 700 });
        notlar.push(`B) eksik kart ${ad(dizi[eks])}; örüntü ${birim.map(kisa).join('-')}`);
      } else {
        let dizi, eks, ikonAd = T[1], baslik2, kisaNot = '';
        if (k.odak === 'kare') { dizi = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L']; eks = r.sec([3, 5, 7]); baslik2 = 'Robi kare çiziyor: ikişer adım!'; }
        else if (k.odak === 'dans') { dizi = ['I', 'S', 'I', 'L', 'I', 'S']; eks = r.sec([2, 3]); baslik2 = 'Robi zikzak dansı yapıyor!'; }
        else { const b = r.sec([['I', 'S'], ['S', 'I']]); dizi = tekrarla(b, 3); eks = r.sec([2, 3]); baslik2 = 'Robi merdiven çıkıyor!'; }
        const cb = dizi.length > 6 ? 6 : 7.4, gap = dizi.length > 6 ? 1 : 1.2;
        g += C.yazi(x0, 3.6, baslik2, { boy: 3, hiza: 'start', renk: '#7c3aed' });
        g += kartlar(dizi, x0, 6, cb, gap, new Set([eks]));
        const gx = x0 + dizi.length * (cb + gap) + 2, iz = izgaraKur(dizi, gx, 2, W - 1 - gx, 40, ikonAd, false);
        g += iz.g;
        // doğrulama: son nokta hedefte
        const yolK = C.calistir(iz.bas, dizi), son = yolK[yolK.length - 1];
        if (son[0] !== iz.son[0] || son[1] !== iz.son[1]) throw new Error('p4 5 yaş yol doğrulanamadı');
        if (k.no >= 21) { // tekrar bloğu (5 yaşta yalnız 21+)
          const birim = k.odak === 'kare' ? null : dizi.slice(0, dizi.length === 6 && k.odak === 'dans' ? 4 : 2);
          if (birim && k.odak !== 'dans') {
            g += C.yazi(x0, 25.5, 'Kısalt:', { boy: 3, hiza: 'start', font: 'Baloo 2' });
            g += C.dongu(x0 + 14, 27, Math.max(25, birim.length * 8.6 + 3.4), 13, '?') + kartlar(birim, x0 + 15.7, 28.4, 7.4, 1.2, new Set(birim.map((_, i) => i)));
            kisaNot = ` · kısa kod: 3 kez [${birim.map(kisa).join(', ')}]`;
          } else {
            g += C.yazi(x0, 27, '1) Eksik kartı çiz.', { boy: 2.9, hiza: 'start', kalin: 700, renk: '#334155' }) + C.yazi(x0, 33.5, '2) Robi\'nin yolunu ızgarada çiz.', { boy: 2.9, hiza: 'start', kalin: 700, renk: '#334155' });
          }
        } else {
          g += C.yazi(x0, 27, '1) Eksik kartı çiz.', { boy: 2.9, hiza: 'start', kalin: 700, renk: '#334155' }) + C.yazi(x0, 33.5, '2) Robi\'nin yolunu ızgarada çiz.', { boy: 2.9, hiza: 'start', kalin: 700, renk: '#334155' });
        }
        notlar.push(`B) ${eks + 1}. kart ${ad(dizi[eks])}; ` + (k.odak === 'kare' ? 'Robi başladığı kareye döner' : `yol ${tr(ikonAd)} resminde biter`) + kisaNot);
      }
      out.push({ yas: 5, yonerge: (k.no % 2 ? 'Sütunlar büyüyor! Eksik sütunu çiz. ' : 'Soldaki sırada eksik resmi bul. ') + (yasKomut(5).includes('S') ? 'Sağda eksik kartı çiz, yolu ızgarada çiz.' : 'Sağda Robi\'nin dansındaki eksik kartı çiz.'), beceri: 'örüntü · yön kodu', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + notlar.join(' · ') + '.' });
    }

    /* ================= 6 YAŞ: tekrar eden parçayı bul, kısalt ================= */
    {
      let g = ''; const yk = yasKomut(6);
      const donguOK = k.no >= 13 || DONGU_ODAK.includes(k.odak);
      const bsl = k.no >= 9;
      const B_ = (x, y, boy) => C.okKart('B', x, y, boy, {});
      let yon, not, bec = donguOK ? 'döngü · kısaltma' : 'tekrar · gruplama';

      if (k.odak === 'kare') {
        const dizi = ['I', 'I', 'S', 'S', 'G', 'G', 'L', 'L'], cb = 8.4, gap = 1.3;
        g += C.yazi(2, 3.6, 'Robi\'nin kare kodu (uzun):', { boy: 3, hiza: 'start', font: 'Baloo 2' });
        g += kartlar(dizi, 2, 5, cb, gap) + (bsl ? B_(2 + 8 * (cb + gap) + 1.5, 5, cb) : '');
        g += C.yazi(2, 25, 'Kısa kod: her kenar bir tekrar bloğu', { boy: 3, hiza: 'start', font: 'Baloo 2' });
        for (let i = 0; i < 4; i++) { const x = 2 + i * 27; g += C.dongu(x, 32, 24.5, 11.6, '?') + C.okKart('I', x + 8.25, 32.6, 8, { bos: true }); }
        const iz = izgaraKur(dizi, 138, 3, 32, 38, T[0], true); g += iz.g;
        const yolK = C.calistir(iz.bas, dizi); if (yolK[yolK.length - 1].join() !== iz.bas.join()) throw new Error('p4 kare kapanmadı');
        yon = 'Karede her kenar tekrar ediyor! Her kenarı bir tekrar bloğuna yaz, sayıyı koy.';
        not = 'Cevap: 2 kez İLERİ (yukarı), 2 kez SAĞ, 2 kez GERİ (aşağı), 2 kez SOL' + (bsl ? ', sonra BAŞLAT' : '') + '. 4 kenar eşit → kare. Robi başladığı kareye döner.';
      } else if (k.odak === 'dans') {
        const birim = r.sec([['S', 'L', 'I'], ['I', 'G', 'S'], ['L', 'S', 'S'], ['S', 'S', 'L', 'L'], ['I', 'S', 'G', 'L']]);
        const n = birim.length === 4 ? 2 : r.sec([2, 2]); const dizi = tekrarla(birim, n);
        const cb = 8.6, gap = 1.3;
        g += C.yazi(2, 3.6, 'Bayram dansının kodu:', { boy: 3, hiza: 'start', font: 'Baloo 2' });
        g += kartlar(dizi, 2, 5, cb, gap) + (bsl ? B_(2 + dizi.length * (cb + gap) + 1.5, 5, cb) : '');
        g += C.yazi(2, 30, 'Kısa kod:', { boy: 3, hiza: 'start', font: 'Baloo 2' });
        g += C.dongu(20, 25, Math.max(25, birim.length * 9 + 3), 13, '?') + kartlar(birim, 21.5, 26.2, 7.6, 1.4, new Set(birim.map((_, i) => i)));
        const sx = 118;
        g += `<line x1="${sx - 4}" y1="22" x2="${sx - 4}" y2="${H - 1}" stroke="#e2e8f0" stroke-width=".5"/>`;
        g += C.yazi(sx, 22, 'Senin dansın:', { boy: 3, hiza: 'start', font: 'Baloo 2' }) + C.dongu(sx, 32, 25, 11, '3') + kartlar(['I', 'I'], sx + 2, 32.6, 7.8, 2.2, new Set([0, 1]));
        g += C.robot(sx + 41, 33, 15, { ifade: 'gul' }) + C.yazi(sx + 41, 20, '♪ ♫', { boy: 5, renk: '#7c3aed' });
        yon = 'Danstaki tekrar eden parçayı kısa koda yaz. Sonra 2 kartlık kendi dansını tasarla!';
        not = `Cevap: ${n} kez [${birim.map(kisa).join(', ')}]${bsl ? ' + BAŞLAT' : ''}. Kendi dansında her kart serbest; 3 kez tekrarlayıp birlikte dans edin.`;
      } else {
        // genel: tekrar eden birim (ızgaralı)
        let birimler;
        if (!yk.includes('S')) birimler = [[['I', 'G'], 4], [['I', 'I', 'G', 'G'], 2], [['G', 'I'], 4]];
        else birimler = [[['I', 'S'], 4], [['S', 'I'], 4], [['I', 'I', 'S'], 2], [['S', 'S', 'I'], 2], [['I', 'L'], 3], [['S', 'G'], 3]];
        if (k.seviye >= 4 && yk.includes('S')) birimler.push([['I', 'S', 'S'], 2], [['S', 'I'], 4]);
        const [birim, n] = r.sec(birimler);
        const dogru = tekrarla(birim, n);
        let dizi = dogru.slice(), bosSet = null, hata = null;
        if (k.odak === 'hata') { // bir kart bozuk
          const i = birim.length * r.int(1, n - 1) + r.int(0, birim.length - 1);
          const yeni = r.sec(yk.filter(c => c !== dogru[i])); dizi[i] = yeni; hata = { i, yanlis: yeni, dogru: dogru[i] };
        }
        if (k.odak === 'desen') bosSet = new Set([dizi.length - 2, dizi.length - 1]);
        const izGoster = yk.includes('S') && k.odak !== 'desen';
        const gap = 1.3, cb = izGoster ? 8.6 : Math.min(10.5, 120 / (dizi.length + (bsl ? 1 : 0)) - gap);
        g += C.yazi(2, 3.6, hata ? 'Bozuk kod (bir kart yanlış!):' : k.odak === 'desen' ? 'Desenli kod (son 2 kart eksik):' : 'Robi\'nin uzun kodu:', { boy: 3, hiza: 'start', font: 'Baloo 2' });
        g += kartlar(dizi, 2, 5, cb, gap, bosSet) + (bsl ? B_(2 + dizi.length * (cb + gap) + 1.5, 5, cb) : '');
        if (donguOK) {
          g += C.yazi(2, 31, 'Kısa kod:', { boy: 3, hiza: 'start', font: 'Baloo 2' });
          g += C.dongu(20, 26, Math.max(25, birim.length * 9 + 3), 13, '?') + kartlar(birim, 21.5, 27.2, 7.6, 1.4, new Set(birim.map((_, i) => i)));
          if (bsl) g += B_(20 + Math.max(25, birim.length * 9 + 3) + 2, 27.2, 7.6);
        } else {
          g += C.yazi(2, 31, 'Tekrar eden parça:', { boy: 3, hiza: 'start', font: 'Baloo 2' });
          g += kartlar(birim, 34, 25.5, 7.6, 1.4, new Set(birim.map((_, i) => i)));
          const xx = 34 + birim.length * 9 + 2;
          g += C.yazi(xx + 2, 33, '×', { boy: 5, font: 'Baloo 2' }) + C.kutu(xx + 6, 26, 10, 11, { kesik: 1, cizgi: '#1e3a8a' }) + C.yazi(xx + 18, 33, 'kez', { boy: 3.4, hiza: 'start', font: 'Baloo 2' });
        }
        if (hata) g += C.yazi(2, 43, 'Yanlış karta X koy, doğrusunu altına çiz.', { boy: 2.8, hiza: 'start', kalin: 700, renk: '#64748b' });
        if (izGoster) {
          const iz = izgaraKur(dogru, 126, 2, 44, 40, T[2], true); g += iz.g;
          const yolK = C.calistir(iz.bas, dogru), s2 = yolK[yolK.length - 1];
          if (s2.join() !== iz.son.join()) throw new Error('p4 6 yaş yol doğrulanamadı');
        } else {
          g += C.robot(150, 22, 22, { ifade: hata ? 'sas' : 'gul' });
        }
        const bText = `${n} kez [${birim.map(kisa).join(', ')}]${bsl ? ' + BAŞLAT' : ''}`;
        if (hata) {
          yon = 'Bir kart deseni bozuyor! Onu bul ve düzelt, sonra tekrar eden parçayı yaz.';
          not = `Cevap: ${hata.i + 1}. kart ${kisa(hata.yanlis)} yanlış, ${kisa(hata.dogru)} olmalı. ` + (donguOK ? `Kısa kod: ${bText}.` : `Tekrar eden parça ${birim.map(kisa).join('-')}, ${n} kez.`);
        } else if (k.odak === 'desen') {
          yon = 'Deseni sürdür: son iki kartı çiz. Sonra tekrar eden parçayı tekrar bloğuna yaz.';
          not = `Cevap: eksik kartlar ${dogru.slice(-2).map(kisa).join(', ')}. Kısa kod: ${bText}.`;
        } else if (donguOK) {
          yon = 'Tekrar eden parçayı yuvarlak içine al, tekrar bloğuna yaz ve kodu kısalt!';
          not = `Cevap: ${bText}. ${dogru.length} kart yerine ${birim.length} kart + sayı; ızgaradaki yolla kontrol edin.`;
        } else {
          yon = 'Tekrar eden parçayı bul, her birini yuvarlak içine al. Kaç kez tekrar ediyor?';
          not = `Cevap: parça ${birim.map(kisa).join('-')}, ${n} kez tekrar ediyor (${n} yuvarlak).` + (izGoster ? ' Izgaradaki yolla kontrol edin.' : ' Sonra birlikte adımlayın.');
        }
      }
      out.push({ yas: 6, yonerge: yon, beceri: bec, icerik: C.svg(W, H, g), veliNotu: not });
    }
    return out;
  }
};

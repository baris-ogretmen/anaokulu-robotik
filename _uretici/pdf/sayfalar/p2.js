/* Sayfa 2 · Çizgi Ustası — üzerinden geç (ince motor + yön + sayma) */
'use strict';
const TRK = require('../core').IKON_TR;
const OZEL = require('./konu-ozel');
module.exports = {
  baslik: k => OZEL.var(k.no) ? '🎯 Bu haftanın konusu' : '✏️ Çizgi Ustası', emoji: '',
  alt: k => OZEL.var(k.no) ? 'Konuya özel etkinlikler · üzerinden geç, eşleştir, sırala, kodla' : 'Kesik çizgilerin üzerinden geç · kalemi kaldırmadan, yavaşça',
  olustur(k, ctx) {
    if (OZEL.var(k.gercekNo || k.no) && (k.gercekNo || k.no) >= 29) return OZEL.olustur(k.gercekNo || k.no, ctx);
    const { C, r, yasKomut } = ctx;
    const W = 172, H = 44, T = k.tema;
    const out = [];

    /* ---- 3 YAŞ: kalın, düz çizgiler. Konu İLERİ/GERİ ise dikey (yukarı), SAĞ/SOL ise yatay ---- */
    {
      const yk = yasKomut(3); let g = '';
      if (yk.includes('I')) { // dikey: robot aşağıda, hedef yukarıda → İLERİ (yukarı)
        const n = 4, ara = W / n;
        for (let i = 0; i < n; i++) {
          const x = ara * i + ara / 2, ikon = T[i % T.length];
          g += C.robot(x, H - 6.5, 11, {}) + C.ikon(ikon, x, 6.5, 11, {});
          g += C.kesik(`M${C.f(x)},${H - 14} L${C.f(x)},${14}`, { kalin: 1.8 }) + C.basla(x, H - 14, 2.2);
          g += `<path d="M${C.f(x - 3)},19 L${C.f(x)},15.5 L${C.f(x + 3)},19" fill="none" stroke="#16a34a" stroke-width="1" stroke-linecap="round"/>`;
        }
        out.push({ yas: 3, yonerge: ['Robi İLERİ (yukarı) gidiyor! Parmağınla, sonra kalemle çizginin üzerinden geç.', `Robi'ler ${TRK[T[0]]} resmine uzanıyor! Aşağıdan yukarı çizgiyi çiz.`, 'Yeşil noktadan başla, oka kadar yukarı çiz. Dört Robi seni bekliyor!'][k.no % 3], beceri: 'ince motor · yukarı', icerik: C.svg(W, H, g), veliNotu: 'Çizerken birlikte söyleyin: "İleri, ileri, yukarı!" Önce parmakla 2 kez, sonra kalemle.' });
      } else { // yatay
        const n = 3, ara = H / n;
        for (let i = 0; i < n; i++) {
          const y = ara * i + ara / 2, sag = (yk[0] === 'S') ? true : (i % 2 === 0);
          const xr = sag ? 9 : W - 9, xi = sag ? W - 9 : 9;
          g += C.robot(xr, y + .5, 11, {}) + C.ikon(T[i % T.length], xi, y, 10.5, {});
          g += C.kesik(`M${sag ? 18 : W - 18},${C.f(y)} L${sag ? W - 18 : 18},${C.f(y)}`, { kalin: 1.8 }) + C.basla(sag ? 18 : W - 18, y, 2.2);
          g += C.yazi(W / 2, y - 3, sag ? 'SAĞA →' : '← SOLA', { boy: 3.4, renk: sag ? '#2563eb' : '#a16207', font: 'Baloo 2' });
        }
        out.push({ yas: 3, yonerge: 'Robi sağa ve sola gidiyor. Çizginin üzerinden geç, oyuncağına ulaştır.', beceri: 'ince motor · sağ-sol', icerik: C.svg(W, H, g), veliNotu: 'Mavi ok sağ elinizin, sarı ok sol elinizin tarafı. Çocuğunuzun sağ eline dokunarak gösterin.' });
      }
    }

    /* ---- 4 YAŞ: dalga, zikzak, merdiven — yumuşaktan köşeliye ---- */
    {
      const turler = r.karistir(['dalga', 'zikzak', 'merdiven', 'tepe', 'kivrim']).slice(0, 3);
      let g = ''; const ara = H / 3, x0 = 19, x1 = W - 17;
      turler.forEach((t, i) => {
        const y = ara * i + ara / 2, a = 4.2, n = 6; let d = `M${x0},${C.f(y)}`; const L = x1 - x0;
        if (t === 'dalga') for (let j = 1; j <= n * 2; j++) d += ` Q${C.f(x0 + L * (j - .5) / (n * 2))},${C.f(y + (j % 2 ? -a : a) * 1.6)} ${C.f(x0 + L * j / (n * 2))},${C.f(y)}`;
        if (t === 'zikzak') for (let j = 1; j <= n * 2; j++) d += ` L${C.f(x0 + L * j / (n * 2))},${C.f(y + (j % 2 ? -a : a) * (j === n * 2 ? 0 : 1))}`;
        if (t === 'merdiven') { for (let j = 0; j < n; j++) { const xa = x0 + L * (j + 1) / n, yy = y + a - (2 * a * (j + 1) / n); d += ` L${C.f(x0 + L * (j + .5) / n)},${C.f(y + a - 2 * a * j / n)} L${C.f(x0 + L * (j + .5) / n)},${C.f(yy)} L${C.f(xa)},${C.f(yy)}`; } }
        if (t === 'tepe') for (let j = 1; j <= n; j++) d += ` C${C.f(x0 + L * (j - 1) / n)},${C.f(y - a * 2.2)} ${C.f(x0 + L * j / n)},${C.f(y - a * 2.2)} ${C.f(x0 + L * j / n)},${C.f(y + a * .8)}`;
        if (t === 'kivrim') for (let j = 1; j <= n; j++) d += ` C${C.f(x0 + L * (j - .2) / n)},${C.f(y - a * 2)} ${C.f(x0 + L * (j - .9) / n)},${C.f(y - a * 2)} ${C.f(x0 + L * j / n)},${C.f(y + a * .6)}`;
        g += C.robot(9, y + .5, 10, {}) + C.basla(x0, y, 1.8) + C.kesik(d, { kalin: 1.1 }) + C.ikon(T[(i + 1) % T.length], W - 7, y, 10, {});
      });
      out.push({ yas: 4, yonerge: ['Robi\'nin yolu kıvrılıyor! Kalemi kaldırmadan çizgilerin üzerinden geç.', `Robi ${TRK[T[1]]} resmine gidiyor: dalgalı yolu kalemle izle!`, 'Tepeler, dalgalar, basamaklar! Her yolu baştan sona kalemi kaldırmadan çiz.', `Üç Robi, üç yol! Her Robi'yi kendi resmine (${TRK[T[1]]}, ${TRK[T[2]]}, ${TRK[T[0]]}) götür.`][k.no % 4], beceri: 'kalem kontrolü', icerik: C.svg(W, H, g), veliNotu: 'Hız değil, çizgide kalmak önemli. Çizgi dışına çıkarsa "Robi yoldan çıktı, geri dönelim" diyerek devam edin.' });
    }

    /* İLERİ/GERİ'nin tek bilindiği konular: sütun düzeni (her robot yukarı gider) */
    const sutunModu = (yas) => {
      const sat = 4, hu = 10, n = 6, ara = W / n; let g = ''; const cev = [];
      for (let i = 0; i < n; i++) {
        const X = ara * i + (ara - hu) / 2 - (yas === 6 ? 3 : 0), Y = 1, adim = r.int(1, 3);
        g += C.izgara({ x: X, y: Y, sut: 1, sat, hucre: hu, yol: [[0, 3], [0, 3 - adim]], robot: { x: 0, y: 3 }, hedef: { x: 0, y: 3 - adim, ikon: T[i % T.length] } });
        if (yas === 5) g += C.kutu(X + hu + .8, Y + 14, 7, 9, { kesik: 1 });
        else g += C.okKart('I', X + hu + 1, Y + 6, 6.5, {}) + C.yazi(X + hu + 4.2, Y + 22, '×', { boy: 4 }) + C.kutu(X + hu + .8, Y + 24, 7, 8, { kesik: 1 });
        cev.push(adim);
      }
      return { g, cev };
    };

    /* ---- 5 YAŞ: mattaki yolu izle ve adımları say ---- */
    if (!yasKomut(5).some(c => c === 'S' || c === 'L')) {
      const { g, cev } = sutunModu(5);
      out.push({ yas: 5, yonerge: 'Her robot İLERİ (yukarı) gidiyor. Yolu çiz, kaç kare gittiğini kutuya yaz ya da nokta koy.', beceri: 'yol izleme · sayma', icerik: C.svg(W, H, g), veliNotu: 'Cevaplar soldan sağa: ' + cev.join(', ') + '. Robi\'nin durduğu ilk kare sayılmaz.' });
    } else {
      const sut = 9, sat = 4, hu = 9.6, X = 4, Y = (H - sat * hu) / 2;
      const yk = yasKomut(5).filter(c => c !== 'G' || k.no <= 2);
      const uz = Math.min(4 + k.seviye, 8);
      let y = null; let bas;
      for (let d = 0; d < 50 && !y; d++) { bas = [r.int(0, 1), r.int(1, sat - 1)]; y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk.length ? yk : ['I', 'S'], donusMax: 3 }); }
      const son = y.yol[y.yol.length - 1];
      let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, yol: y.yol, robot: { x: bas[0], y: bas[1] }, hedef: { x: son[0], y: son[1], ikon: T[0] } });
      const bx = X + sut * hu + 6;
      g += C.yazi(bx + 37, Y + 7, 'Robi kaç kare gitti?', { boy: 3.6, font: 'Baloo 2' });
      for (let i = 0; i < 10; i++) g += `<circle cx="${C.f(bx + 6 + (i % 5) * 9.5)}" cy="${C.f(Y + 15 + Math.floor(i / 5) * 9)}" r="3.4" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>` + C.yazi(bx + 6 + (i % 5) * 9.5, Y + 16.3 + Math.floor(i / 5) * 9, String(i + 1), { boy: 3.4, renk: '#64748b' });
      g += C.yazi(bx + 25, Y + 35, 'Sayıyı yuvarlak içine al', { boy: 2.8, renk: '#64748b', kalin: 700 });
      out.push({ yas: 5, yonerge: 'Kesik yolu kalemle çiz. Robi kaç kare ilerledi? Sayıp doğru sayıyı yuvarlak içine al.', beceri: 'yol izleme · sayma', icerik: C.svg(W, H, g), veliNotu: `Cevap: ${uz} kare. Robi'nin bulunduğu ilk kare sayılmaz.` });
    }

    /* ---- 6 YAŞ: yolu izle, sonra kodunu kutulara yaz (oku renkli kalemle çiz) ---- */
    if (!yasKomut(6).some(c => c === 'S' || c === 'L')) {
      const { g, cev } = sutunModu(6);
      out.push({ yas: 6, yonerge: 'Kodu tamamla: her robot kaç kez İLERİ (yukarı) basmalı? Sayıyı kutuya yaz.', beceri: 'kodlama · sayı', icerik: C.svg(W, H, g), veliNotu: 'Cevaplar soldan sağa: ' + cev.join(', ') + '. "İLERİ × 3" = İLERİ düğmesine 3 kez basmak.' });
    } else {
      const sut = 8, sat = 4, hu = 9.6, X = 2, Y = (H - sat * hu) / 2 + 1;
      const yk = yasKomut(6);
      const uz = Math.min(5 + k.seviye, 8);
      let y = null, bas;
      for (let d = 0; d < 60 && !y; d++) { bas = [0, r.int(0, sat - 1)]; y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk, donusMax: 4 }); }
      const son = y.yol[y.yol.length - 1];
      const eng = []; for (let i = 0; i < 2; i++) { for (let d = 0; d < 30; d++) { const e = [r.int(1, sut - 1), r.int(0, sat - 1)]; if (!y.yol.some(p => p[0] === e[0] && p[1] === e[1]) && !eng.some(q => q.x === e[0] && q.y === e[1])) { eng.push({ x: e[0], y: e[1], ikon: 'tas' }); break; } } }
      let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, yol: y.yol, robot: { x: bas[0], y: bas[1] }, hedef: { x: son[0], y: son[1], ikon: T[1] }, engeller: eng });
      const bx = X + sut * hu + 5, kw = 9.2;
      g += C.yazi(bx, Y + 2.5, 'Robi\'nin kodu:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
      y.komut.forEach((c, i) => { const cx = bx + (i % 5) * (kw + 1.6), cy = Y + 5 + Math.floor(i / 5) * (kw * 1.28 + 2); g += C.okKart(c, cx, cy, kw, { bos: true }); g += C.yazi(cx + kw / 2, cy + kw * .62, String(i + 1), { boy: 2.6, renk: '#cbd5e1' }); });
      g += C.yazi(bx, Y + 37, 'Her kutuya bir ok çiz ve doğru renge boya.', { boy: 2.6, renk: '#64748b', kalin: 700, hiza: 'start' });
      const cevap = y.komut.map(c => C.YON[c].ad).join(', ');
      out.push({ yas: 6, yonerge: 'Yolu çiz, sonra her adımı bir ok kartıyla yaz. Robi taşlara çarpmasın!', beceri: 'kodlama · sembol', icerik: C.svg(W, H, g), veliNotu: `Cevap (${y.komut.length} adım): ${cevap}. Okları çizerken Tale-Bot renklerini kullansın.` });
    }
    return out;
  }
};

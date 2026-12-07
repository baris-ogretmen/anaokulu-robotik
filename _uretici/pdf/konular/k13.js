/* Konu 13 · Tekrar ve oyun haftası — Sürüm 16 konuya özel kitapçık
   Masa oyunu ve hafıza kartları Barış Öğretmen'e özgündür (ticari oyun kopyası değildir). */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;

/* ---- yerel yardımcılar ---- */
const ADI = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const etiket = (x, y, t, renk, boy) => yz(x, y, t, { boy: boy || 2.7, renk: renk || '#475569' });
const bosKutu = (x, y, w, h) => `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="${C.f(h)}" rx="1.6" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
const kesKutu = (x, y, w, h) => C.kesik(`M${C.f(x)},${C.f(y)} h${C.f(w)} v${C.f(h)} h${C.f(-w)} Z`, { kalin: .45, renk: '#64748b' });
const cizgi = (x, y, w) => `<line x1="${C.f(x)}" y1="${C.f(y)}" x2="${C.f(x + w)}" y2="${C.f(y)}" stroke="#94a3b8" stroke-width=".45" stroke-dasharray="1.4 1"/>`;
const kalpBos = (x, y, s) => C.ikon('kalp', x, y, s, { boya: true });
const yildizBos = (x, y, s) => C.ikon('yildiz', x, y, s, { boya: true });
/* çark: n dilim, her dilime icerik(i, cx, cy) */
function cark(cx, cy, r, n, icerik, o) {
  o = o || {}; let g = '';
  for (let i = 0; i < n; i++) {
    const a1 = -Math.PI / 2 + i * 2 * Math.PI / n, a2 = a1 + 2 * Math.PI / n;
    g += `<path d="M${C.f(cx)},${C.f(cy)} L${C.f(cx + r * Math.cos(a1))},${C.f(cy + r * Math.sin(a1))} A${C.f(r)},${C.f(r)} 0 0 1 ${C.f(cx + r * Math.cos(a2))},${C.f(cy + r * Math.sin(a2))} Z" fill="${(o.renkler || [])[i] || '#fff'}" stroke="#0f172a" stroke-width=".55"/>`;
  }
  for (let i = 0; i < n; i++) { const am = -Math.PI / 2 + (i + .5) * 2 * Math.PI / n, rr = r * (o.ic || .6); g += icerik(i, cx + rr * Math.cos(am), cy + rr * Math.sin(am)); }
  g += `<circle cx="${C.f(cx)}" cy="${C.f(cy)}" r="${C.f(r * .1)}" fill="#0f172a"/>`;
  return g;
}
const robiPul = (x, y, r) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="${C.f(r)}" fill="#fff" stroke="#0f172a" stroke-width=".5"/>` + C.robot(x, y + r * .1, r * 1.3, {}) + C.kesik(`M${C.f(x - r - 1)},${C.f(y)} a${C.f(r + 1)},${C.f(r + 1)} 0 1,0 ${C.f(2 * r + 2)},0 a${C.f(r + 1)},${C.f(r + 1)} 0 1,0 ${C.f(-2 * r - 2)},0`, { kalin: .4, renk: '#64748b' });
const egriOk = (x1, y1, x2, y2, renk, buk) => { const mx = (x1 + x2) / 2 + (buk || 0), my = (y1 + y2) / 2; const a = Math.atan2(y2 - my, x2 - mx); return `<path d="M${C.f(x1)},${C.f(y1)} Q${C.f(mx)},${C.f(my)} ${C.f(x2)},${C.f(y2)}" fill="none" stroke="${renk}" stroke-width=".9" stroke-dasharray="1.6 1"/><path d="M${C.f(x2)},${C.f(y2)} l${C.f(-2.6 * Math.cos(a - .45))},${C.f(-2.6 * Math.sin(a - .45))} l${C.f(2.6 * Math.cos(a - .45) - 2.6 * Math.cos(a + .45))},${C.f(2.6 * Math.sin(a - .45) - 2.6 * Math.sin(a + .45))} z" fill="${renk}"/>`; };
/* küçük yol resmi (hafıza kartı): 3×3 ızgara, ortadan başlar */
function minikYol(x, y, hu, kom) {
  let g = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) g += `<rect x="${C.f(x + c * hu)}" y="${C.f(y + r * hu)}" width="${C.f(hu)}" height="${C.f(hu)}" fill="#fff" stroke="#cbd5e1" stroke-width=".3"/>`;
  const yol = C.calistir([1, 1], kom); yol.forEach(p => { if (p[0] < 0 || p[1] < 0 || p[0] > 2 || p[1] > 2) throw new Error('k13 minik yol dışarı'); });
  const m = p => [x + p[0] * hu + hu / 2, y + p[1] * hu + hu / 2];
  g += `<path d="${yol.map((p, i) => (i ? 'L' : 'M') + C.f(m(p)[0]) + ',' + C.f(m(p)[1])).join(' ')}" fill="none" stroke="#f97316" stroke-width="1.1" stroke-linecap="round" stroke-linejoin="round"/>`;
  const s = m(yol[yol.length - 1]); g += C.basla(m(yol[0])[0], m(yol[0])[1], 1.3) + `<circle cx="${C.f(s[0])}" cy="${C.f(s[1])}" r="1.4" fill="#f97316" stroke="#0f172a" stroke-width=".3"/>`;
  return g;
}

module.exports = {
  kopru: 'Engel, hata ve olay konularını öğrendik → bu hafta hepsini oyunlarla tekrar ediyoruz → sırada robotla çizgi çizmek var.',
  sayfalar: [
    /* ---------------- 1 · En Sevdiğim Görev ---------------- */
    {
      baslik: 'En Sevdiğim Görev', emoji: '💖', kisa: 'sevdiğin görevi seç, çiz', alt: 'Bu dönem yaptığımız görevleri hatırlıyor, en sevdiğimizi seçip anlatıyoruz.',
      olustur() {
        /* 3 yaş */
        const g3l = [[x => C.robot(x, 15, 16, {}), 'Robi ile yürümek'], [x => C.okKart('I', x - 7, 5, 14, { yazisiz: true }), 'ok kartları'], [x => C.ikon('tas', x, 14, 16), 'engelden kaçış'], [x => C.okKart('B', x - 7, 5, 14, { yazisiz: true }), 'BAŞLAT düğmesi']];
        let g3 = '';
        g3l.forEach((g, i) => { const x = 22 + i * 43; g3 += g[0](x) + etiket(x, 27, g[1]) + kalpBos(x, 36.5, 11); });
        /* 4 yaş */
        let g4 = C.kutu(4, 3, 82, 38, { kesik: 1.2 }) + etiket(45, 9, 'En sevdiğim görev', '#94a3b8')
          + yz(128, 9, 'Kiminle oynadın?', { boy: 3 }) + [['🧒', 'arkadaşım'], ['👩‍🏫', 'öğretmenim'], ['👨‍👩‍👧', 'ailem']].map((e, i) => { const x = 104 + i * 24; return em(x, 22, e[0], 10) + `<circle cx="${x}" cy="22" r="8" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>` + etiket(x, 36, e[1]); }).join('');
        /* 5 yaş */
        const hu = 9.6;
        let g5 = C.izgara({ x: 4, y: 2.8, sut: 5, sat: 4, hucre: hu, robot: { x: 0, y: 3 } })
          + yz(62, 7, '1) Hedefini ızgaraya çiz.', { boy: 2.9, hiza: 'start' }) + yz(62, 13.5, '2) Robi\'nin yolunu çiz.', { boy: 2.9, hiza: 'start' }) + yz(62, 20, '3) Kodunu yaz:', { boy: 2.9, hiza: 'start' })
          + [0, 1, 2, 3, 4].map(i => C.okKart('I', 62 + i * 14.2, 24, 12, { bos: true, yazisiz: true })).join('') + C.okKart('B', 62 + 5 * 14.2, 24, 12, { yazisiz: true });
        /* 6 yaş: görev kartı */
        let g6 = `<rect x="3" y="2" width="166" height="40" rx="3" fill="#fff" stroke="#1e3a8a" stroke-width=".6"/><rect x="3" y="2" width="166" height="6.5" rx="3" fill="#1e3a8a"/>` + yz(86, 6.8, 'GÖREV KARTI', { boy: 3.2, renk: '#fff' })
          + yz(7, 14.5, 'Görevin adı:', { boy: 2.8, hiza: 'start' }) + cizgi(30, 15, 60)
          + yz(7, 22, 'Başlangıç', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + bosKutu(7, 24, 22, 16) + yz(33, 32.5, '→', { boy: 4, renk: '#94a3b8', font: 'Nunito' }) + yz(40, 22, 'Hedef', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + bosKutu(40, 24, 22, 16)
          + yz(70, 22, 'Kod:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2, 3, 4, 5].map(i => C.okKart('I', 70 + i * 11.4, 25, 10, { bos: true, yazisiz: true })).join('') + C.okKart('B', 70 + 6 * 11.4, 25, 10, { yazisiz: true })
          + yz(120, 14.5, 'Zorluk:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2].map(i => yildizBos(143 + i * 9, 13.2, 7.4)).join('');
        return [
          B(3, 'Bu dönem bunları yaptık! En sevdiğin görevin altındaki kalbi boya.', 'hatırlama · seçim', g3, 'Resimlere bakıp sırayla "Bunu hatırlıyor musun?" diye sorun. Seçtiği görevi neden sevdiğini anlatsın.'),
          B(4, 'En sevdiğin görevi çerçeveye çiz. Kiminle oynadıysan onun yuvarlağını boya.', 'hatırlama · anlatma', g4, 'Çizdiğini anlatırken "Önce ne yaptın, sonra ne oldu?" diye sorun. Birden fazla kişiyi işaretleyebilir.'),
          B(5, 'En sevdiğin görevi ızgarada yeniden kur: hedefini çiz, Robi\'nin yolunu ve kodunu yaz.', 'tekrar · kodlama', g5, 'Kod ızgaradaki yolla aynı olmalı: parmakla yürütüp kontrol edin. Kartlar yetmezse yolu kısaltsın.'),
          B(6, 'Kendi görev kartını hazırla: adını yaz, başlangıç ve hedefi çiz, kodu yaz, zorluğu boya.', 'planlama · tasarım', g6, 'Kartı bir arkadaşına ya da size versin; siz kodu yürütün. Zorluğu kendisi değerlendirsin: 1, 2 ya da 3 yıldız.')
        ];
      }
    },
    /* ---------------- 2 · Robi'nin Masa Oyunu ---------------- */
    {
      baslik: 'Robi\'nin Masa Oyunu', emoji: '🎲', kisa: 'kes, zar at, oyna', alt: 'Barış Öğretmen\'in özgün masa oyunları: yaşına uygun olanı kesin, aileyle oynayın.',
      olustur() {
        /* 3 yaş: pil yolu */
        let g3 = C.robot(12, 13, 16, {});
        const renk3 = ['#fde68a', '#bfdbfe', '#fbcfe8', '#bbf7d0'];
        for (let i = 0; i < 8; i++) { const x = 24 + i * 15; g3 += `<rect x="${x}" y="5" width="13.5" height="15" rx="3" fill="${renk3[i % 4]}" stroke="#0f172a" stroke-width=".5"/>` + etiket(x + 6.75, 14.2, String(i + 1), '#0f172a', 4); }
        g3 += C.ikon('pil', 154, 12.5, 14) + robiPul(40, 33, 6) + robiPul(60, 33, 6) + em(26, 33, '✂️', 7) + yz(74, 31.5, 'Zar yerine parmakla', { boy: 2.8, hiza: 'start', renk: '#475569' }) + yz(74, 36.5, '1 ya da 2 gösterin.', { boy: 2.8, hiza: 'start', renk: '#475569' });
        /* 4 yaş: U biçimli yol, özel kareler */
        const kare4 = []; for (let i = 0; i < 6; i++) kare4.push([30 + i * 14, 4]); for (let i = 5; i >= 0; i--) kare4.push([30 + i * 14, 27]);
        let g4 = C.robot(14, 10, 13, {}) + etiket(14, 22, 'BAŞLA');
        kare4.forEach((p, i) => { const ozel = i === 3 ? 'pil' : i === 8 ? 'su' : null; g4 += `<rect x="${p[0]}" y="${p[1]}" width="13" height="13" rx="2" fill="${ozel === 'pil' ? '#dcfce7' : ozel === 'su' ? '#dbeafe' : '#fff'}" stroke="#0f172a" stroke-width=".5"/>` + (ozel === 'pil' ? C.ikon('pil', p[0] + 6.5, p[1] + 6.5, 9) : ozel === 'su' ? em(p[0] + 6.5, p[1] + 6.5, '💧', 7.5) : etiket(p[0] + 6.5, p[1] + 8.4, String(i + 1), '#94a3b8', 3.2)); });
        g4 += `<path d="M114,10.5 C121,10.5 121,33.5 114,33.5" fill="none" stroke="#94a3b8" stroke-width=".7"/>` + C.ikon('kupa', 14, 33.5, 12) + etiket(14, 43, 'BİTİŞ')
          + `<rect x="124" y="4" width="45" height="36" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + C.ikon('pil', 131, 14, 8) + yz(137, 13, 'Pil: 2 kare', { boy: 2.6, hiza: 'start' }) + yz(137, 17, 'ilerle', { boy: 2.6, hiza: 'start' }) + em(131, 28, '💧', 7) + yz(137, 27, 'Su: 1 kare', { boy: 2.6, hiza: 'start' }) + yz(137, 31, 'geri git', { boy: 2.6, hiza: 'start' });
        /* 5 yaş: kablo ve yağ (merdiven-kaydırak benzeri, özgün) */
        const hu = 12.6, X = 3, Y = 3;
        const mrk = n => { const r = Math.floor((n - 1) / 6), c = r % 2 === 0 ? (n - 1) % 6 : 5 - (n - 1) % 6; return [X + c * hu + hu / 2, Y + (2 - r) * hu + hu / 2]; };
        let g5 = '';
        for (let n = 1; n <= 18; n++) { const [cx, cy] = mrk(n); g5 += `<rect x="${C.f(cx - hu / 2)}" y="${C.f(cy - hu / 2)}" width="${hu}" height="${hu}" fill="${(n % 2) ? '#fff' : '#f8fafc'}" stroke="#94a3b8" stroke-width=".35"/>` + yz(cx - hu / 2 + 1, cy - hu / 2 + 3.2, String(n), { boy: 2.5, hiza: 'start', renk: '#64748b' }); }
        g5 += `<rect x="${X}" y="${Y}" width="${6 * hu}" height="${3 * hu}" fill="none" stroke="#0f172a" stroke-width=".6" rx="1"/>`;
        const kablo = [[4, 9], [8, 15]], yag = [[14, 5], [17, 11]];
        kablo.forEach(([a, b]) => { const p = mrk(a), q = mrk(b); g5 += em(p[0] + 2, p[1] + 1.5, '🔌', 6.5) + egriOk(p[0], p[1] - 2, q[0], q[1] + 2, '#7c3aed', 6); });
        yag.forEach(([a, b]) => { const p = mrk(a), q = mrk(b); g5 += em(p[0] + 2, p[1] + 1.5, '🛢️', 6.5) + egriOk(p[0], p[1] + 2, q[0], q[1] - 2, '#92400e', -6); });
        { const p = mrk(1); g5 += C.robot(p[0] + 2, p[1] + 1.5, 7, {}); const q = mrk(18); g5 += C.ikon('kupa', q[0] + 1.5, q[1] + 1.4, 7.5); }
        g5 += `<rect x="85" y="3" width="84" height="38" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + yz(127, 9, 'Kurallar', { boy: 3 })
          + em(91, 16, '🔌', 6) + yz(96, 17, 'Kablo: okla yukarı çık.', { boy: 2.6, hiza: 'start' }) + em(91, 24, '🛢️', 6) + yz(96, 25, 'Yağ: okla aşağı kay.', { boy: 2.6, hiza: 'start' })
          + em(91, 32, '🎲', 6) + yz(96, 33, 'Zar at, sayı kadar git.', { boy: 2.6, hiza: 'start' }) + yz(96, 38.5, '18. kareye varan kazanır!', { boy: 2.6, hiza: 'start', renk: '#7c3aed' });
        /* 6 yaş: kart çekmeli ızgara oyunu */
        const o6 = { sut: 5, sat: 4 }, tas6 = [[2, 1], [1, 2], [3, 3], [4, 1]];
        let g6 = C.izgara({ x: 3, y: 3, sut: 5, sat: 4, hucre: 9.5, robot: { x: 0, y: 3 }, hedef: { x: 4, y: 0, ikon: 'sandik' }, engeller: tas6.map((p, i) => ({ x: p[0], y: p[1], ikon: i === 2 ? 'agac' : 'tas' })) });
        ['I', 'I', 'S', 'S', 'G', 'L', 'I', 'S'].forEach((k, i) => { const x = 56 + (i % 4) * 12, y = 4 + Math.floor(i / 4) * 13; g6 += C.okKart(k, x + 1, y + 1, 9, { yazisiz: true }) + kesKutu(x, y, 11, 11); });
        g6 += em(60, 34, '✂️', 6.5) + yz(66, 35, '8 kartı kes', { boy: 2.6, hiza: 'start', renk: '#475569' })
          + `<rect x="106" y="3" width="63" height="38" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + yz(137.5, 9, 'Kurallar', { boy: 3 })
          + ['1. Kartları ters koy, birini çek.', '2. Pulunu o yönde 1 kare yürüt.', '3. Taş, ağaç ya da kenar varsa bekle.', '4. Kartı geri koy, karıştır.', '5. Sandığa ilk varan kazanır!'].map((t, i) => yz(109, 15 + i * 5.6, t, { boy: 2.45, hiza: 'start', renk: i === 4 ? '#1e3a8a' : '#0f172a' })).join('');
        /* çözülebilirlik: başlangıçtan sandığa engelsiz yol olmalı */
        { const E = new Set(tas6.map(p => p + '')), gor = new Set(['0,3']); let kat = [[0, 3]]; while (kat.length) { const y = []; kat.forEach(p => ['I', 'G', 'L', 'S'].forEach(k => { const n = [p[0] + C.YON[k].dx, p[1] + C.YON[k].dy]; if (n[0] < 0 || n[1] < 0 || n[0] >= 5 || n[1] >= 4 || E.has(n + '') || gor.has(n + '')) return; gor.add(n + ''); y.push(n); })); kat = y; } if (!gor.has('4,0')) throw new Error('k13 s3/6 sandığa yol yok'); }
        return [
          B(3, 'Pil Yolu: pulları kes. Sırayla 1 ya da 2 kare git; pile ilk varan kazanır!', 'sayma · sıra bekleme', g3, 'Makası bir büyük kullansın. Zar yerine parmakla 1 ya da 2 gösterin; kareleri yüksek sesle sayarak ilerleyin.'),
          B(4, 'Kupa Yolu: zar at, kareleri say. Pile gelirsen 2 kare ilerle, suya gelirsen 1 kare geri git.', 'sayma · kural', g4, 'Piyon olarak düğme ya da bozuk para kullanın. Saymayı parmağıyla kare kare yapsın; kuralları her turda hatırlatın.'),
          B(5, 'Kablo ve Yağ: zar at. Kabloya gelirsen okla yukarı çık, yağa gelirsen okla aşağı kay.', 'sayma · kural takibi', g5, 'Piyon olarak düğme kullanın. 4 ve 8 kabloyla 9 ve 15\'e çıkar; 14 ve 17 yağla 5 ve 11\'e kayar. Sayıları birlikte okuyun.'),
          B(6, 'Kart Çek, Yürü: kartları kes ve ters koy. Çektiğin kartın yönünde yürü; sandığa ilk sen var!', 'kodlama · strateji', g6, 'Makası bir büyük kullansın. Kartlar harita gibi: İLERİ (yukarı), GERİ (aşağı). Taşa çarpacaksa o tur beklenir.')
        ];
      }
    },
    /* ---------------- 3 · Hafıza Kartları ---------------- */
    {
      baslik: 'Hafıza Kartları', emoji: '🧠', kisa: 'kes, kapat, eşini bul', alt: 'Kartları kesin, ters çevirip karıştırın; sırayla iki kart açıp eşini bulun.',
      olustur() {
        /* 3 yaş: 2 çift */
        const r3 = ['robi', 'pil', 'pil', 'robi'];
        let g3 = '';
        r3.forEach((t, i) => { const x = 6 + i * 41; g3 += `<rect x="${x + 1}" y="3" width="34" height="38" rx="3" fill="#fff" stroke="#0f172a" stroke-width=".5"/>` + (t === 'robi' ? C.robot(x + 18, 24, 22, {}) : C.ikon('pil', x + 18, 22, 22)) + kesKutu(x, 2, 36, 40); });
        /* 4 yaş: 3 çift ok kartı */
        const r4 = ['I', 'S', 'G', 'S', 'I', 'G'];
        let g4 = '';
        r4.forEach((k, i) => { const x = 4 + i * 27.4; g4 += `<rect x="${x + 1}" y="3" width="24" height="38" rx="2.5" fill="#fff" stroke="#0f172a" stroke-width=".5"/>` + C.okKart(k, x + 4, 9, 18, {}) + kesKutu(x, 2, 26, 40); });
        /* 5 yaş: ok kartı ↔ hareket resmi */
        const hareket = (x, y, k) => { const d = C.YON[k], cx = x + 10, cy = y + 19; const r0 = [cx - d.dx * 4.5, cy - d.dy * 7], r1 = [cx + d.dx * 4.5, cy + d.dy * 7]; return `<rect x="${C.f(r0[0] - 4)}" y="${C.f(r0[1] - 4)}" width="8" height="8" fill="#fff" stroke="#cbd5e1" stroke-width=".35"/><rect x="${C.f(r1[0] - 4)}" y="${C.f(r1[1] - 4)}" width="8" height="8" fill="#fff7ed" stroke="#f97316" stroke-width=".4" stroke-dasharray="1 .6"/>` + C.robot(r0[0], r0[1] + .4, 6.4, {}) + `<path d="M${C.f(r0[0] + d.dx * 3.6)},${C.f(r0[1] + d.dy * 3.6)} L${C.f(r1[0] - d.dx * 2)},${C.f(r1[1] - d.dy * 2)}" stroke="#0f172a" stroke-width=".6" marker-end=""/><circle cx="${C.f(r1[0])}" cy="${C.f(r1[1])}" r="1.2" fill="#f97316"/>`; };
        const r5 = [['k', 'S'], ['h', 'I'], ['k', 'G'], ['h', 'S'], ['k', 'L'], ['h', 'G'], ['k', 'I'], ['h', 'L']];
        let g5 = '';
        r5.forEach(([t, k], i) => { const x = 3 + i * 20.8; g5 += `<rect x="${x + .8}" y="3" width="18.4" height="38" rx="2" fill="#fff" stroke="#0f172a" stroke-width=".45"/>` + (t === 'k' ? C.okKart(k, x + 3.3, 14, 13.4, { yazisiz: true }) : hareket(x, 3, k)) + kesKutu(x, 2, 20, 40); });
        /* 6 yaş: kod ↔ yol */
        const r6 = [['h', ['I', 'S']], ['k', ['G', 'S']], ['h', ['I', 'L']], ['k', ['I', 'S']], ['h', ['S', 'I']], ['k', ['I', 'L']], ['h', ['G', 'S']], ['k', ['S', 'I']]];
        const say = {}; r6.forEach(([, k]) => { say[k.join('')] = (say[k.join('')] || 0) + 1; }); Object.values(say).forEach(v => { if (v !== 2) throw new Error('k13 s4/6 çift hatası'); });
        let g6 = '';
        r6.forEach(([t, k], i) => { const x = 3 + i * 20.8; g6 += `<rect x="${x + .8}" y="3" width="18.4" height="38" rx="2" fill="#fff" stroke="#0f172a" stroke-width=".45"/>` + (t === 'k' ? C.okKart(k[0], x + 5, 8, 9.6, { yazisiz: true }) + C.okKart(k[1], x + 5, 21, 9.6, { yazisiz: true }) + etiket(x + 10, 36.5, 'kod', '#94a3b8', 2.4) : minikYol(x + 2.75, 11, 4.9, k) + etiket(x + 10, 36.5, 'yol', '#94a3b8', 2.4)); g6 += kesKutu(x, 2, 20, 40); });
        return [
          B(3, 'Dört kartı kes. Kartları kapat, iki kart aç: ikisi aynıysa eşini buldun!', 'hafıza · eşleme', g3, 'Makası bir büyük kullansın. Kartları kalın kâğıda yapıştırın ki arkası görünmesin. Önce açık oynayıp eşleri gösterin.'),
          B(4, 'Altı ok kartını kes. Kartları kapat, sırayla ikişer aç; aynı oku bulan kartları alır.', 'hafıza · ok kartları', g4, 'Eşini bulunca okun adını söylesin: İLERİ (yukarı), GERİ (aşağı), SAĞ. Bir eş bulan bir kez daha oynar.'),
          B(5, 'Ok kartıyla Robi\'nin hareketini eşleştir! Kes, kapat; kartın eşi Robi\'nin o yöne gidişi.', 'hafıza · ok ve hareket', g5, 'Eşler: SAĞ–sağa giden Robi, İLERİ (yukarı)–yukarı giden, GERİ (aşağı)–aşağı giden, SOL–sola giden. Önce açıkta eşleştirin.'),
          B(6, 'Kod kartını, çizdiği yolla eşleştir! Kes, kapat; her iki oklu kodun eşi bir yol resmi.', 'hafıza · kod okuma', g6, 'Yol resminde yeşil nokta başlangıçtır. Eşler: İLERİ–SAĞ, GERİ–SAĞ, İLERİ–SOL, SAĞ–İLERİ (İLERİ = yukarı, GERİ = aşağı).')
        ];
      }
    },
    /* ---------------- 4 · Görev Çarkı ---------------- */
    {
      baslik: 'Görev Çarkı', emoji: '🎡', kisa: 'çarkı çevir, görevi yap', alt: 'Kalem ve ataçla çark yapılır: ataç döner, durduğu dilimdeki görevi yaparız.',
      olustur() {
        const atac = (x, y) => em(x, y, '📎', 8) + em(x + 10, y, '✏️', 8);
        /* 3 yaş */
        const d3 = [['👏', 'alkışla'], ['👋', 'el salla'], ['🧍', 'heykel ol'], ['🕺', 'dans et']];
        let g3 = cark(40, 22, 20, 4, (i, x, y) => em(x, y - 1.5, d3[i][0], 8.5) + etiket(x, y + 6, d3[i][1], '#0f172a', 2.5), { ic: .55 })
          + atac(80, 14) + yz(76, 27, 'Ataç ve kalemle', { boy: 2.8, hiza: 'start', renk: '#475569' }) + yz(76, 32, 'çevir, görevi yap!', { boy: 2.8, hiza: 'start', renk: '#475569' })
          + yz(140, 10, 'Yaptıkça boya:', { boy: 2.8, renk: '#475569' }) + [0, 1, 2, 3].map(i => yildizBos(122 + i * 12, 22, 10)).join('');
        /* 4 yaş: ok çarkı */
        const d4 = ['I', 'S', 'G', 'L'];
        let g4 = cark(32, 22, 20, 4, (i, x, y) => C.okKart(d4[i], x - 5.5, y - 7, 11, { boya: true }), { ic: .52 })
          + atac(64, 10) + yz(60, 22, 'Çarkta çıkan okun yönünde', { boy: 2.8, hiza: 'start' }) + yz(60, 27, 'bir adım at.', { boy: 2.8, hiza: 'start' })
          + yz(60, 36, 'Dilimleri kartın rengine boya.', { boy: 2.6, hiza: 'start', renk: '#64748b' }) + em(140, 20, '🧒', 16) + em(158, 10, '👣', 8);
        /* 5 yaş: yön çarkı + sayı çarkı + ızgara */
        const d5 = ['I', 'S', 'G', 'L'];
        let g5 = cark(20, 22, 16, 4, (i, x, y) => C.okKart(d5[i], x - 4, y - 4, 8, { yazisiz: true }), { ic: .55 }) + etiket(20, 42, 'yön')
          + cark(56, 22, 16, 3, (i, x, y) => Array.from({ length: i + 1 }, (_, j) => `<circle cx="${C.f(x - i * 1.6 + j * 3.2)}" cy="${C.f(y)}" r="1.2" fill="#0f172a"/>`).join(''), { ic: .55 }) + etiket(56, 42, 'kaç kare')
          + C.izgara({ x: 82, y: 3, sut: 5, sat: 4, hucre: 9.5, robot: { x: 2, y: 2 }, ikonlar: [{ x: 0, y: 0, ikon: 'yildiz' }, { x: 4, y: 1, ikon: 'yildiz' }, { x: 1, y: 3, ikon: 'yildiz' }] })
          + yz(134, 10, 'Topladığım', { boy: 2.8, hiza: 'start' }) + yz(134, 15, 'yıldızlar:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2].map(i => yildizBos(139 + i * 10, 26, 8.5)).join('');
        /* 6 yaş: görev meydan okuma çarkı */
        const d6 = [['✏️', 'kod yaz'], ['🔎', 'hata bul'], ['🪨', 'engel koy'], ['🔔', 'olay seç'], ['🔢', 'yolu say'], ['▶️', 'BAŞLAT de']];
        let g6 = cark(24, 22, 20.5, 6, (i, x, y) => em(x, y - 2, d6[i][0], 6.4) + etiket(x, y + 4.2, d6[i][1], '#0f172a', 2.4), { ic: .62 })
          + atac(54, 10) + yz(50, 22, 'Çevir, görevi', { boy: 2.8, hiza: 'start' }) + yz(50, 27, 'arkadaşınla yap.', { boy: 2.8, hiza: 'start' })
          + `<rect x="96" y="3" width="73" height="38" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + yz(132.5, 9, 'Bitirdiğim görevler', { boy: 2.9 })
          + d6.map((d, i) => { const x = 100 + (i % 2) * 35, y = 13 + Math.floor(i / 2) * 9.5; return `<rect x="${x}" y="${y}" width="6.5" height="6.5" rx="1.2" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>` + yz(x + 8.5, y + 4.9, d[1], { boy: 2.6, hiza: 'start' }); }).join('');
        return [
          B(3, 'Çarkı çevir! Ataç hangi resimde durursa o hareketi yap. Yaptıkça bir yıldız boya.', 'oyun · beden', g3, 'Kalemin ucunu çarkın ortasına, ataçı kaleme takın; ataçı fiskeyle çevirin. Sırayla oynayın, sıra beklemeyi konuşun.'),
          B(4, 'Ok çarkını kartların rengine boya. Çevir; çıkan okun yönünde bir adım at.', 'yön · beden', g4, 'Yeşil İLERİ (yukarı) = öne, kırmızı GERİ (aşağı) = arkaya, mavi SAĞ, sarı SOL. Adımı atarken yönü yüksek sesle söylesin.'),
          B(5, 'İki çarkı çevir: biri yönü, biri kaç kare gideceğini söyler. Robi\'yi yürüt, yıldızları topla.', 'yön · sayma', g5, 'Piyon olarak düğme kullanın, Robi\'nin karesinden başlasın. Izgaradan çıkacaksa o tur bekler. Yıldıza değen onu toplar.'),
          B(6, 'Görev çarkını çevir, çıkan görevi arkadaşınla yap. Bitirdiğin görevin kutusunu işaretle.', 'tekrar · iş birliği', g6, 'Görevler bu dönemin tekrarıdır: kod yazmak, hata bulmak, engel koymak… Hepsini bitirince kitapçıktaki yıldızı boyasın.')
        ];
      }
    },
    /* ---------------- 5 · Oyun Albümüm ---------------- */
    {
      baslik: 'Oyun Albümüm', emoji: '📒', kisa: 'oynadıklarını kaydet', alt: 'Hafta boyunca oynadığımız oyunları albüme kaydediyor, nasıl hissettiğimizi konuşuyoruz.',
      olustur() {
        const polaroid = (x, y, w, h, yazi, aci) => `<g transform="rotate(${aci || 0} ${C.f(x + w / 2)} ${C.f(y + h / 2)})"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="#fff" stroke="#94a3b8" stroke-width=".5"/><rect x="${x + 3}" y="${y + 3}" width="${w - 6}" height="${h - 11}" fill="#f8fafc" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1.2 .8"/>` + yz(x + w / 2, y + h - 2.8, yazi, { boy: 2.8, renk: '#475569' }) + `<rect x="${C.f(x + w / 2 - 6)}" y="${C.f(y - 2)}" width="12" height="4" fill="#fde68a" opacity=".85"/></g>`;
        /* 3 yaş */
        let g3 = polaroid(14, 3, 54, 38, 'Okulda oynarken', -3) + polaroid(96, 3, 54, 38, 'Evde oynarken', 3) + em(82, 22, '🌟', 9);
        /* 4 yaş: oyunlar ve duygular */
        const oy = [['🎲', 'masa oyunu'], ['🧠', 'hafıza kartları'], ['🎡', 'görev çarkı'], [null, 'Robi parkuru']];
        let g4 = '';
        oy.forEach((o, i) => { const x = 4 + i * 42; g4 += `<rect x="${x}" y="2" width="39" height="40" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + (o[0] ? em(x + 19.5, 11, o[0], 9) : C.robot(x + 19.5, 12, 11, {})) + etiket(x + 19.5, 22, o[1], '#0f172a', 2.6) + ['😀', '😐', '😟'].map((e, j) => em(x + 7.5 + j * 12, 33, e, 6.6) + `<circle cx="${x + 7.5 + j * 12}" cy="33" r="5" fill="none" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1 .7"/>`).join(''); });
        /* 5 yaş: çetele tablosu */
        let g5 = yz(30, 6, 'Oyun', { boy: 2.8 }) + yz(90, 6, 'Kaç kez oynadım? (çentik at)', { boy: 2.8 }) + yz(150, 6, 'Kim kazandı?', { boy: 2.8 });
        [['🎲', 'masa oyunu'], ['🧠', 'hafıza kartları'], ['🎡', 'görev çarkı']].forEach((o, i) => { const y = 9 + i * 11.4; g5 += `<line x1="4" y1="${y}" x2="168" y2="${y}" stroke="#e2e8f0" stroke-width=".4"/>` + em(10, y + 5.7, o[0], 6.6) + yz(16, y + 6.8, o[1], { boy: 2.7, hiza: 'start' }) + bosKutu(56, y + 1.6, 68, 8.2) + bosKutu(134, y + 1.6, 32, 8.2); });
        /* 6 yaş: kendi oyunum */
        let g6 = yz(4, 6, 'Oyunumun adı:', { boy: 2.8, hiza: 'start' }) + cizgi(30, 6.5, 50) + C.kutu(4, 10, 58, 31, { kesik: 1.2 }) + etiket(33, 38.5, 'oyun tahtam', '#94a3b8', 2.5)
          + [1, 2, 3].map(n => { const x = 68 + (n - 1) * 26; return bosKutu(x, 10, 23, 23) + etiket(x + 11.5, 38, n + '. kural', '#64748b', 2.6); }).join('')
          + yz(150, 13, 'Kaç kişi?', { boy: 2.8 }) + [2, 3, 4].map((n, i) => `<circle cx="${140 + i * 10}" cy="22" r="4" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>` + yz(140 + i * 10, 23.4, String(n), { boy: 3.2 })).join('') + C.robot(150, 35, 10, {});
        return [
          B(3, 'Oyun albümün! Çerçevelere okulda ve evde oyun oynarken kendini çiz.', 'anlatma · çizim', g3, 'Çizdiğini anlatsın, siz kısa bir not yazın. Çizimin "güzel" olması değil, anlatması önemlidir.'),
          B(4, 'Bu hafta hangi oyunları oynadın? Her oyunda nasıl hissettiysen o yüzü boya.', 'duygu · değerlendirme', g4, 'Oynamadığı oyunu boş bırakabilir. "Neden üzüldün, ne olsa daha iyi olurdu?" diye konuşun; kaybetmek de oyunun parçası.'),
          B(5, 'Her oyunu kaç kez oynadın? Her seferinde bir çentik at, kim kazandıysa yanına çiz.', 'sayma · kayıt', g5, 'Çentikleri birlikte sayın: "Hangisini daha çok oynadık?" Az–çok karşılaştırması yapın; sayıyı toplamak gerekmez.'),
          B(6, 'Kendi oyununu icat et! Adını yaz, tahtasını çiz, üç kuralını resimle anlat.', 'tasarım · kural koyma', g6, 'Oyunu birlikte oynayın; kural eksikse "Burada ne olacak?" diye sorun. Oyun kurmak, kod yazmak gibi kural düzenidir.')
        ];
      }
    }
  ]
};

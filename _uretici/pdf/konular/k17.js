/* Konu 17 · Kod ile resim — Sürüm 16 konu modülü
   Noktalı kâğıtta Robi kalemle yürür: her kart = bir aralık (harita okları: İLERİ yukarı, GERİ aşağı). */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B, yuvarlak, sayiKutu } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('k17: ' + m); };
const adlar = kom => kom.map(c => C.YON[c].ad).join(', ');
const cerceve = (x, y, w, h) => C.kutu(x, y, w, h, { dolgu: '#fff', cizgi: '#e2e8f0', rx: 2.4 });
const ok = (x, y, w) => `<path d="M${f(x)},${f(y)} L${f(x + w)},${f(y)}" stroke="#94a3b8" stroke-width="1"/><path d="M${f(x + w - 2.2)},${f(y - 2)} L${f(x + w + .4)},${f(y)} L${f(x + w - 2.2)},${f(y + 2)}" fill="none" stroke="#94a3b8" stroke-width="1" stroke-linecap="round" stroke-linejoin="round"/>`;
/* Noktalı kâğıt */
const noktalar = (x, y, sut, sat, s) => { let g = ''; for (let i = 0; i < sut; i++) for (let j = 0; j < sat; j++) g += `<circle cx="${f(x + i * s)}" cy="${f(y + j * s)}" r=".75" fill="#475569"/>`; return g; };
/* Köşeden köşeye çizgi (bas: [sütun, satır] nokta) */
const cizgi = (x, y, s, bas, kom, o) => {
  o = o || {}; const yol = C.calistir(bas, kom);
  const d = yol.map((p, i) => (i ? 'L' : 'M') + f(x + p[0] * s) + ',' + f(y + p[1] * s)).join(' ');
  return o.kesik ? C.kesik(d, { kalin: o.kalin || 1.2 }) : `<path d="${d}" fill="none" stroke="${o.renk || '#0f172a'}" stroke-width="${o.kalin || 1.1}" stroke-linecap="round" stroke-linejoin="round"/>`;
};
const icinde = (yol, sut, sat) => yol.every(p => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat);
/* Kare kâğıt (açık çizgiler) */
const kareli = (x, y, w, h, s) => { let g = ''; for (let i = 0; i <= w / s + .01; i++) g += `<line x1="${f(x + i * s)}" y1="${f(y)}" x2="${f(x + i * s)}" y2="${f(y + h)}" stroke="#dbeafe" stroke-width=".35"/>`; for (let j = 0; j <= h / s + .01; j++) g += `<line x1="${f(x)}" y1="${f(y + j * s)}" x2="${f(x + w)}" y2="${f(y + j * s)}" stroke="#dbeafe" stroke-width=".35"/>`; return g; };
/* Hücre boyama ızgarası */
const hucreIzgara = (x, y, sut, sat, s, fn) => { let g = ''; for (let r = 0; r < sat; r++) for (let c = 0; c < sut; c++) g += fn(c, r, x + c * s, y + r * s); g += `<rect x="${f(x)}" y="${f(y)}" width="${f(sut * s)}" height="${f(sat * s)}" fill="none" stroke="#0f172a" stroke-width=".6"/>`; return g; };
const bosHucre = (x, y, s) => `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="#fff" stroke="#94a3b8" stroke-width=".4"/>`;
const isaret = (x, y, s, t) => {
  const cx = x + s / 2, cy = y + s / 2, r = s * .2;
  if (t === 'o') return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#0f172a"/>`;
  if (t === 't') return `<path d="M${f(cx)},${f(cy - r * 1.1)} L${f(cx + r * 1.1)},${f(cy + r * .9)} L${f(cx - r * 1.1)},${f(cy + r * .9)}Z" fill="#0f172a"/>`;
  return `<rect x="${f(cx - r)}" y="${f(cy - r)}" width="${f(2 * r)}" height="${f(2 * r)}" fill="#0f172a"/>`;
};
const kartlar = (kom, x, y, b, ara) => kom.map((c, i) => C.okKart(c, x + i * (b + (ara == null ? 1.2 : ara)), y, b)).join('');
const bosKart = (n, x, y, b, ara) => [...Array(n).keys()].map(i => C.okKart('I', x + i * (b + (ara == null ? 1.2 : ara)), y, b, { bos: true })).join('');
const nokSay = (x, y, n) => [...Array(n).keys()].map(i => `<circle cx="${f(x + (i - (n - 1) / 2) * 2.6)}" cy="${f(y)}" r=".95" fill="#0f172a"/>`).join('');

module.exports = {
  kopru: 'Desenleri ve tekrarı tanıdık → bugün ok kartlarıyla kareli kâğıtta resim çiziyoruz: kod bir resme dönüşüyor → sırada nesneleri evet–hayır sorularıyla ayırmak var.',
  sayfalar: [
    /* ---------------- 1 · Kareli Kâğıtta Ev ---------------- */
    {
      baslik: 'Kareli Kâğıtta Ev', emoji: '🏠', kisa: 'kod ile ev çiz',
      alt: 'Kareli kâğıtta her ok bir aralık çizer · kodu izle, ev ortaya çıksın',
      olustur() {
        /* 3 yaş: kareli kâğıtta ev — kareleri boya */
        const s3 = 8; let g3 = kareli(4, 2, 164, 40, s3);
        const ex = 68, ey = 18; // duvar 3×3 kare
        for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) { const kapi = c === 1 && r >= 1; g3 += `<rect x="${ex + c * s3}" y="${ey + r * s3}" width="${s3}" height="${s3}" fill="#fff" stroke="#0f172a" stroke-width=".6"/>`; if (kapi) g3 += `<rect x="${ex + c * s3 + 1.5}" y="${ey + r * s3 + (r === 1 ? 1.5 : 0)}" width="${s3 - 3}" height="${r === 1 ? s3 - 1.5 : s3}" fill="#fff" stroke="#0f172a" stroke-width=".5"/>`; }
        g3 += `<path d="M${ex - 4},${ey} L${ex + 12},${ey - 14} L${ex + 28},${ey} Z" fill="#fff" stroke="#0f172a" stroke-width=".7" stroke-linejoin="round"/>`;
        g3 += yz(ex - 22, ey - 4, 'çatı', { boy: 3, renk: '#dc2626' }) + `<path d="M${ex - 17},${ey - 5} L${ex + 7},${ey - 5}" stroke="#dc2626" stroke-width=".5"/>` + yz(ex - 22, ey + 19, 'duvar', { boy: 3, renk: '#ca8a04' }) + `<path d="M${ex - 15.5},${ey + 18} L${ex},${ey + 14}" stroke="#ca8a04" stroke-width=".5"/>`;
        g3 += C.robot(132, 25, 22, {}) + C.ikon('gunes', 150, 9, 12) + C.ikon('agac', 25, 28, 18);
        /* 4 yaş: Robi kapı çiziyor: İLERİ, SAĞ, GERİ */
        const k4 = ['I', 'S', 'G'], s4 = 11, X4 = 92, Y4 = 4, b4 = [1, 3];
        const y4 = C.calistir(b4, k4); dogrula(icinde(y4, 6, 4) && y4[3] + '' === '2,3', '4 yaş kapı');
        let g4 = kartlar(k4, 8, 9, 17, 3) + yz(38, 38, 'Robi kalemle yürüyor', { boy: 2.8, renk: '#94a3b8' }) + ok(72, 21, 10);
        g4 += noktalar(X4, Y4, 6, 4, s4) + C.basla(X4 + b4[0] * s4, Y4 + b4[1] * s4, 2.2);
        /* 5 yaş: duvar kodu (sayılı) + çatıyı sen çiz */
        const k5 = [['I', 2], ['S', 3], ['G', 2]], s5 = 7.6, X5 = 86, Y5 = 3.5, b5 = [1, 4];
        const tam5 = [].concat(...k5.map(([c, n]) => Array(n).fill(c)));
        const y5 = C.calistir(b5, tam5); dogrula(icinde(y5, 10, 6) && y5[y5.length - 1] + '' === '4,4', '5 yaş duvar');
        let g5 = '';
        k5.forEach(([c, n], i) => { const x = 4 + i * 23; g5 += C.okKart(c, x, 4, 16) + nokSay(x + 8, 27, n) + yz(x + 8, 33.5, n + ' aralık', { boy: 2.6, renk: '#475569' }); });
        g5 += yz(37, 41, 'sonra çatıyı sen çiz!', { boy: 2.6, renk: '#7c3aed' });
        g5 += noktalar(X5, Y5, 10, 6, s5) + C.basla(X5 + b5[0] * s5, Y5 + b5[1] * s5, 2);
        /* 6 yaş: çizilmiş evin kodunu yaz */
        const k6 = ['I', 'S', 'I', 'S', 'G', 'S', 'G'], s6 = 10, X6 = 6, Y6 = 5, b6 = [0, 3];
        const y6 = C.calistir(b6, k6); dogrula(icinde(y6, 5, 4) && y6[y6.length - 1] + '' === '3,3', '6 yaş ev');
        let g6 = noktalar(X6, Y6, 5, 4, s6) + `<line x1="${X6}" y1="${Y6 + 3 * s6}" x2="${X6 + 3 * s6}" y2="${Y6 + 3 * s6}" stroke="#94a3b8" stroke-width=".8"/>` + cizgi(X6, Y6, s6, b6, k6, { kalin: 1.3 }) + C.basla(X6, Y6 + 3 * s6, 2) + `<rect x="${X6 + 1.2 * s6}" y="${Y6 + 2.1 * s6}" width="${f(.6 * s6)}" height="${f(.9 * s6)}" fill="none" stroke="#0f172a" stroke-width=".6"/>`;
        g6 += C.okKart('B', 56, 8, 11) + bosKart(7, 69, 8, 11, 1.4);
        g6 += yz(110, 34, 'Her köşede yeni bir kart başlar.', { boy: 2.8, renk: '#94a3b8' });
        return [
          B(3, 'Kareli kâğıtta bir ev! Duvarın karelerini sarıya, çatıyı kırmızıya boya.', 'kare · boyama', g3, 'Ev, karelerden ve bir üçgenden oluşur. "Duvarda kaç kare var?" diye birlikte sayın (kapı hariç 7 kare).'),
          B(4, 'Kodu çiz: İLERİ (yukarı), SAĞ, GERİ (aşağı). Yeşil noktadan başla; kapı çıksın!', 'kod okuma · çizim', g4, 'Her kart bir nokta aralığıdır: önce yukarı, sonra sağa, sonra aşağı. Ortaya kapı şekli (∩) çıkar.'),
          B(5, 'Duvarların kodu: kartın altındaki nokta kadar git. Yeşil noktadan çiz, çatıyı sen ekle.', 'kod okuma · ev çizimi', g5, 'Cevap: 2 aralık İLERİ (yukarı), 3 aralık SAĞ, 2 aralık GERİ (aşağı); üstüne üçgen çatı. Kapıyı da çizebilir.'),
          B(6, 'Bu evi Robi çizdi. Yeşil noktadan başlayıp kodunu bul; BAŞLAT\'tan sonra yaz.', 'kod yazma · tersine', g6, 'Cevap: ' + adlar(k6) + '. İLERİ=yukarı, GERİ=aşağı. Çizgiyi parmakla izleyip her köşede kartı söylesin.')
        ];
      }
    },
    /* ---------------- 2 · Merdiven Çiz ---------------- */
    {
      baslik: 'Merdiven Çiz', emoji: '🪜', kisa: 'çıkış ve iniş merdiveni',
      alt: 'Merdiven, aynı iki kartın tekrarıyla çizilir',
      olustur() {
        /* 3 yaş: merdiveni izle */
        const s3 = 11, X3 = 40, Y3 = 5, b3 = [0, 3], k3 = ['I', 'S', 'I', 'S', 'I', 'S'];
        const y3 = C.calistir(b3, k3); dogrula(y3[6] + '' === '3,0', '3 yaş merdiven');
        let g3 = noktalar(X3, Y3, 5, 4, s3) + cizgi(X3, Y3, s3, b3, k3, { kesik: true, kalin: 1.5 }) + C.basla(X3, Y3 + 3 * s3, 2.2) + C.robot(X3 - 12, Y3 + 3 * s3 - 3, 13, {}) + C.ikon('yildiz', X3 + 3 * s3 + 7.5, Y3 + 1, 9);
        g3 += C.ikon('kedi', 132, 22, 16) + em(155, 26, '🪜', 14);
        /* 4 yaş: merdiveni bitir */
        const s4 = 8.5, X4 = 78, Y4 = 4, b4 = [0, 4], k4 = ['I', 'S', 'I', 'S', 'I', 'S', 'I', 'S'];
        const y4 = C.calistir(b4, k4); dogrula(icinde(y4, 9, 5) && y4[8] + '' === '4,0', '4 yaş merdiven');
        let g4 = C.robot(160, 24, 16, {}) + kartlar(['I', 'S'], 6, 7, 15, 2) + yz(52, 16, '… tekrar', { boy: 3, renk: '#94a3b8' }) + yz(26, 34, 'İki kart, sırayla', { boy: 2.7, renk: '#475569' });
        g4 += noktalar(X4, Y4, 9, 5, s4) + cizgi(X4, Y4, s4, b4, k4.slice(0, 2), { kalin: 1.3 }) + C.basla(X4, Y4 + 4 * s4, 2) + C.ikon('bayrak', X4 + 4 * s4 + 3, Y4 - 1, 8);
        /* 5 yaş: iniş merdiveni (kaydırak) */
        const s5 = 8.5, X5 = 104, Y5 = 7, b5 = [0, 0], k5 = ['S', 'G', 'S', 'G', 'S'];
        const y5 = C.calistir(b5, k5); dogrula(icinde(y5, 8, 4) && y5[5] + '' === '3,2', '5 yaş iniş');
        let g5 = C.okKart('B', 4, 9, 12) + kartlar(k5, 18, 9, 12, 1.6) + yz(46, 37, 'Robi aşağı iniyor!', { boy: 2.8, renk: '#475569' });
        g5 += noktalar(X5, Y5, 8, 4, s5) + C.basla(X5, Y5, 2) + C.robot(X5 - 7, Y5 + 1, 8, {});
        /* 6 yaş: bayrağa ulaşan merdiveni tasarla */
        const s6 = 7.4, X6 = 112, Y6 = 5, b6 = [0, 4];
        const orn1 = ['I', 'S', 'I', 'S', 'I', 'S', 'I', 'S'], orn2 = ['I', 'I', 'S', 'S', 'I', 'I', 'S', 'S'];
        [orn1, orn2].forEach(o => { const y = C.calistir(b6, o); dogrula(icinde(y, 8, 5) && y[8] + '' === '4,0', '6 yaş merdiven'); });
        let g6 = C.okKart('B', 3, 6, 9.6) + bosKart(8, 14, 6, 9.6, 1.1) + yz(56, 32, 'küçük basamak mı, büyük basamak mı?', { boy: 2.7, renk: '#94a3b8' }) + yz(56, 38, 'Sen karar ver!', { boy: 2.9, renk: '#1e3a8a' });
        g6 += noktalar(X6, Y6, 8, 5, s6) + C.basla(X6, Y6 + 4 * s6, 2) + C.ikon('bayrak', X6 + 4 * s6 + 2.6, Y6 - 1, 7);
        return [
          B(3, 'Robi merdivenden yıldıza çıkıyor! Kesik çizgilerin üzerinden geç.', 'merdiven · ince motor', g3, 'Merdiven: bir yukarı, bir sağa, yine yukarı… Çizerken "yukarı, sağa" diye birlikte söyleyin.'),
          B(4, 'İLERİ (yukarı), SAĞ, İLERİ, SAĞ… Merdivenin ilk basamağı çizildi. Sen bayrağa kadar bitir.', 'tekrar · çizim', g4, 'Aynı iki kart tekrar eder: yukarı, sağa. Toplam 4 basamak; çizgi bayrağın altındaki noktada biter.'),
          B(5, 'İniş merdiveni: kodu oku; yeşil noktadan başlayıp Robi\'nin çizgisini çiz.', 'kod okuma · çizim', g5, 'Kod: SAĞ, GERİ (aşağı), SAĞ, GERİ, SAĞ. Ortaya aşağı inen bir merdiven çıkar. Çıkış merdiveniyle karşılaştırın.'),
          B(6, 'Bayrağa çıkan kendi merdivenini tasarla: kodunu 8 kutuya yaz, sonra noktalara çiz.', 'tasarım · planlama', g6, 'İki örnek: İLERİ (yukarı), SAĞ ×4 ya da İLERİ, İLERİ, SAĞ, SAĞ ×2. Bayrağa varan her kod doğrudur.')
        ];
      }
    },
    /* ---------------- 3 · Koda Göre Boya ---------------- */
    {
      baslik: 'Koda Göre Boya', emoji: '🖍️', kisa: 'gizli resmi bul',
      alt: 'İşaretler ve kodlar bir resim saklar · koda uy, resmi ortaya çıkar',
      olustur() {
        /* 3 yaş: ● = kırmızı → kalp */
        const KALP = ['.o.o.', 'ooooo', 'ooooo', '.ooo.', '..o..'];
        const s3 = 7.6, X3 = 62;
        let g3 = hucreIzgara(X3, 3, 5, 5, s3, (c, r, x, y) => bosHucre(x, y, s3) + (KALP[r][c] === 'o' ? isaret(x, y, s3, 'o') : ''));
        g3 += cerceve(8, 9, 40, 26) + `<circle cx="20" cy="22" r="3.4" fill="#0f172a"/>` + yz(27, 23.6, '=', { boy: 4.5 }) + `<circle cx="38" cy="22" r="5" fill="#ef4444" stroke="#0f172a" stroke-width=".5"/>` + yz(28, 32.5, 'kırmızı', { boy: 2.7, renk: '#475569' });
        g3 += C.robot(140, 25, 22, {}) + em(158, 10, '🖍️', 9);
        /* 4 yaş: ▲ yeşil, ■ kahverengi → ağaç */
        const AGAC = ['..t..', '.ttt.', 'ttttt', '.ttt.', '..k..', '..k..'];
        const s4 = 6.6, X4 = 70;
        let g4 = hucreIzgara(X4, 2.2, 5, 6, s4, (c, r, x, y) => bosHucre(x, y, s4) + (AGAC[r][c] === 't' ? isaret(x, y, s4, 't') : AGAC[r][c] === 'k' ? isaret(x, y, s4, 's') : ''));
        g4 += cerceve(8, 6, 46, 32) + isaret(12, 9, 8, 't') + yz(27, 14.4, '=', { boy: 4.5 }) + `<rect x="33" y="10" width="7" height="7" rx="1" fill="#22c55e" stroke="#0f172a" stroke-width=".5"/>` + yz(47.5, 15, 'yeşil', { boy: 2.6, renk: '#475569' });
        g4 += isaret(12, 24, 8, 's') + yz(27, 29.4, '=', { boy: 4.5 }) + `<rect x="33" y="25" width="7" height="7" rx="1" fill="#92400e" stroke="#0f172a" stroke-width=".5"/>` + yz(47.5, 30, 'kahve', { boy: 2.6, renk: '#475569' });
        g4 += C.ikon('kus', 128, 12, 12) + C.robot(150, 27, 18, {});
        /* 5 yaş: yelkenli — Robi'nin geçtiği kareleri boya */
        const k5 = ['I', 'I', 'I', 'S', 'G'], b5 = [3, 3];
        const y5 = C.calistir(b5, k5); dogrula(icinde(y5, 7, 5) && y5.map(p => p + '').join(' ') === '3,3 3,2 3,1 3,0 4,0 4,1', '5 yaş yelkenli');
        const s5 = 7.4, X5 = 96, Y5 = 3.5;
        let g5 = hucreIzgara(X5, Y5, 7, 5, s5, (c, r, x, y) => r === 4 && c >= 1 && c <= 5 ? `<rect x="${f(x)}" y="${f(y)}" width="${s5}" height="${s5}" fill="#94a3b8" stroke="#0f172a" stroke-width=".4"/>` : bosHucre(x, y, s5));
        g5 += `<path d="M${X5},${f(Y5 + 5 * s5 + 1.6)} q4,-1.6 8,0 t8,0 t8,0 t8,0 t8,0 t8,0" fill="none" stroke="#38bdf8" stroke-width=".8"/>`;
        g5 += C.robot(X5 + 3.5 * s5, Y5 + 3.5 * s5 + .3, s5 * .85, {});
        g5 += C.okKart('B', 4, 8, 12) + kartlar(k5, 18, 8, 12, 1.5) + yz(46, 34, 'Robi\'nin durduğu kare de boyanır.', { boy: 2.6, renk: '#94a3b8' });
        /* 6 yaş: 8 adımlık kod → hangi resim? */
        const k6 = ['G', 'G', 'G', 'S', 'S', 'I', 'I', 'I'], b6 = [1, 0];
        const y6 = C.calistir(b6, k6); dogrula(icinde(y6, 5, 4) && y6[y6.length - 1] + '' === '3,0', '6 yaş kova');
        const s6 = 8.6, X6 = 62, Y6 = 4.4;
        let g6 = C.okKart('B', 3, 4, 9) + kartlar(k6.slice(0, 4), 13.4, 4, 9, 1.2) + kartlar(k6.slice(4), 13.4, 19.5, 9, 1.2);
        g6 += hucreIzgara(X6, Y6, 5, 4, s6, (c, r, x, y) => bosHucre(x, y, s6)) + C.robot(X6 + 1.5 * s6, Y6 + .5 * s6 + .3, s6 * .8, {});
        g6 += yz(140, 7.5, 'Ne çıktı?', { boy: 2.9, renk: '#475569' }) + [['🪣', 'kova'], ['🪜', 'merdiven'], ['❤️', 'kalp']].map(([e, t], i) => { const x = 117 + i * 19; return em(x, 22, e, 9) + yuvarlak(x, 22, 7.5) + yz(x, 35, t, { boy: 2.5, renk: '#64748b' }); }).join('');
        return [
          B(3, 'Gizli resim! Noktalı kareleri kırmızıya boya, boş kareleri beyaz bırak. Ne çıktı?', 'kod · boyama', g3, 'Cevap: kalp. ● işareti "kırmızı" demek: bu bir koddur. Satır satır, soldan sağa boyamasına yardım edin.'),
          B(4, 'Kodu oku: ▲ olan kareler yeşil, ■ olan kareler kahverengi. Gizli resmi bul!', 'kod · renk eşleme', g4, 'Cevap: ağaç (yeşil yapraklar, kahverengi gövde). Bilgisayar ekranındaki resimler de böyle küçük karelerden oluşur.'),
          B(5, 'Robi bu kodla gider, geçtiği kareleri boyar. Sen de boya: ne çıktı?', 'kod okuma · gizli resim', g5, 'Kod: İLERİ ×3 (yukarı), SAĞ, GERİ (aşağı). Direk ve bayrak boyanır: yelkenli! Robi\'nin başladığı kare de boyanır.'),
          B(6, 'Kodu izle, Robi\'nin geçtiği kareleri boya. Ne çıktı? Yuvarlak içine al.', 'kod okuma · çözümleme', g6, 'Kod: GERİ ×3 (aşağı), SAĞ ×2, İLERİ ×3 (yukarı). U şekli çıkar: kova. 9 kare boyanır (başlangıç dahil).')
        ];
      }
    },
    /* ---------------- 4 · Adımın İlk Harfi ---------------- */
    {
      baslik: 'Adımın İlk Harfi', emoji: '🔤', kisa: 'kodla harf çiz',
      alt: 'Harfler de düz çizgilerden oluşur · Robi ile harf çizelim',
      olustur() {
        /* 3 yaş: veli adın ilk harfini noktalarla işaretler, çocuk boyar */
        const s3 = 6.6; let g3 = cerceve(4, 1.5, 120, 41) + hucreIzgara(9, 4.5, 16, 5, s3, (c, r, x, y) => bosHucre(x, y, s3));
        const T = ['ooo', '.o.', '.o.', '.o.'];
        let ornek = ''; T.forEach((row, r) => [...row].forEach((ch, c) => { ornek += `<rect x="${f(136 + c * 6)}" y="${f(8 + r * 6)}" width="6" height="6" fill="${ch === 'o' ? '#5eead4' : '#fff'}" stroke="#94a3b8" stroke-width=".35"/>`; }));
        g3 += ornek + yz(145, 38, 'örnek: T', { boy: 2.7, renk: '#475569' });
        /* 4 yaş: GERİ, GERİ, SAĞ → L */
        const k4 = ['G', 'G', 'S'], s4 = 11, X4 = 74, Y4 = 4, b4 = [1, 0];
        const y4 = C.calistir(b4, k4); dogrula(icinde(y4, 5, 4) && y4[3] + '' === '2,2', '4 yaş L');
        let g4 = kartlar(k4, 6, 8, 15, 2.5) + noktalar(X4, Y4, 4, 4, s4) + C.basla(X4 + s4, Y4, 2.2);
        g4 += yz(147, 8, 'Hangi harf?', { boy: 2.9, renk: '#475569' }) + ['L', 'T', 'O'].map((h, i) => yz(130 + i * 17, 26, h, { boy: 9, font: 'Baloo 2' }) + yuvarlak(130 + i * 17, 22.8, 6.8)).join('');
        /* 5 yaş: SAĞ, SAĞ, SOL, GERİ, GERİ → T (aynı çizgiden geri döner) */
        const k5 = ['S', 'S', 'L', 'G', 'G'], s5 = 9, X5 = 86, Y5 = 5, b5 = [0, 0];
        const y5 = C.calistir(b5, k5); dogrula(icinde(y5, 4, 4) && y5[5] + '' === '1,2', '5 yaş T');
        let g5 = C.okKart('B', 4, 9, 11.5) + kartlar(k5, 17, 9, 11.5, 1.4) + yz(46, 36, 'Robi aynı çizgiden geri dönebilir!', { boy: 2.6, renk: '#94a3b8' });
        g5 += noktalar(X5, Y5, 4, 4, s5) + C.basla(X5, Y5, 2);
        g5 += yz(147, 8, 'Hangi harf?', { boy: 2.9, renk: '#475569' }) + ['U', 'T', 'E'].map((h, i) => yz(130 + i * 17, 26, h, { boy: 9, font: 'Baloo 2' }) + yuvarlak(130 + i * 17, 22.8, 6.8)).join('');
        /* 6 yaş: kendi harfimi kodla */
        const s6 = 7.4; let g6 = noktalar(8, 5, 6, 5, s6) + yz(26.5, 41.5, 'harfimi çiziyorum', { boy: 2.5, renk: '#94a3b8' });
        g6 += C.okKart('B', 56, 5, 10.2) + bosKart(8, 67.4, 5, 10.2, 1.2);
        g6 += yz(58, 30, 'Örnek: L = GERİ (aşağı), GERİ, SAĞ', { boy: 2.8, hiza: 'start', renk: '#475569' }) + yz(58, 37, 'Köşeli harfler kolay: L, T, U, E, H, F…', { boy: 2.6, hiza: 'start', renk: '#94a3b8' });
        return [
          B(3, 'Ailen adının ilk harfini karelere noktalarla işaretlesin; sen o kareleri boya.', 'harf · boyama', g3, 'Harfi büyük ve köşeli yapın (sağdaki T gibi). Boyarken "Bu senin harfin!" deyin; harfin sesini birlikte söyleyin.'),
          B(4, 'Robi kalemle bu kodu yürüdü. Yeşil noktadan çiz; hangi harf çıktı? Yuvarlak içine al.', 'kod okuma · harf', g4, 'Kod: GERİ (aşağı), GERİ, SAĞ. Ortaya L harfi çıkar. Parmakla havada da çizin.'),
          B(5, 'Kodu çiz, harfi bul! Robi bir yerde geri dönüyor; dikkatli izle.', 'kod okuma · dikkat', g5, 'Kod: SAĞ, SAĞ, SOL, GERİ (aşağı), GERİ. SOL ile çizgi üstünden geri döner, sonra iner: T harfi.'),
          B(6, 'İlk harfini noktalara çiz, kodunu kutulara yaz; ailen kodla çizip denesin.', 'kod yazma · kendi harfi', g6, 'Köşeli harfler kolaydır (L, T, E, H…). Yuvarlak harflerde köşeli çizim yapın (O → kare). Kodu siz de çizin: aynı harf mi?')
        ];
      }
    },
    /* ---------------- 5 · Robot Ressam ---------------- */
    {
      baslik: 'Robot Ressam', emoji: '🖌️', kisa: 'kendi resmini kodla',
      alt: 'Kodu yazan sensin · Robi ressam olur, senin resmini çizer',
      olustur() {
        /* 3 yaş: kart ↔ çizgi */
        let g3 = cerceve(4, 1.5, 164, 41);
        g3 += C.okKart('I', 22, 3.5, 13) + C.okKart('S', 22, 23, 13);
        const dik = `<line x1="128" y1="${f(26)}" x2="128" y2="${f(39)}" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/><circle cx="128" cy="39" r="1.4" fill="#16a34a"/>`;
        const yat = `<line x1="121" y1="10" x2="140" y2="10" stroke="#0f172a" stroke-width="1.4" stroke-linecap="round"/><circle cx="121" cy="10" r="1.4" fill="#16a34a"/>`;
        g3 += dik + yat + Z.kesEgri(38, 12, 112, 32) + C.basla(38, 12, 1.6) + Z.kesEgri(38, 31, 112, 10) + C.basla(38, 31, 1.6) + C.robot(156, 24, 14, {}) + em(162, 12, '🖌️', 7);
        /* 4 yaş: 3 kod ↔ 3 çizim */
        const kod4 = [['I', 'S'], ['I', 'S', 'G'], ['G', 'S']], es4 = [2, 0, 1];
        let g4 = '';
        kod4.forEach((k, i) => { const y = 1.5 + i * 14.2; g4 += kartlar(k, 4, y, 9.8, 1) + `<circle cx="42" cy="${f(y + 6)}" r="1.4" fill="#0f172a"/>`; });
        es4.forEach((ki, j) => {
          const y = 2.5 + j * 14.2, s = 9, k = kod4[ki], bas = k[0] === 'G' ? [0, 0] : [0, 1], X = 126, Y = y;
          g4 += `<circle cx="116" cy="${f(y + 4.5)}" r="1.4" fill="#0f172a"/>` + cizgi(X, Y, s, bas, k, { kalin: 1.3 }) + C.basla(X + bas[0] * s, Y + bas[1] * s, 1.5);
        });
        const cev4 = es4.map(ki => ki).reduce((a, ki, j) => { a[ki] = j + 1; return a; }, []);
        g4 += C.robot(158, 22, 15, {});
        /* 5 yaş: kendi 4 kartlık kodun → çiz */
        const s5 = 7.4; let g5 = C.okKart('B', 4, 6, 12) + bosKart(4, 18, 6, 12, 1.6) + yz(40, 34, '1) Kodu yaz  2) Noktalara çiz', { boy: 2.8, renk: '#475569' });
        g5 += noktalar(86, 4, 9, 5, s5) + C.basla(86 + 4 * s5, 4 + 2 * s5, 2) + C.robot(160, 24, 13, {}) + em(165, 9, '🖌️', 7);
        /* 6 yaş: resmim + kodum + ailemin kopyası */
        const s6 = 6.2; let g6 = noktalar(6, 6, 6, 5, s6) + yz(21.5, 3, 'benim resmim', { boy: 2.5, renk: '#1e3a8a' }) + C.basla(6, 6 + 4 * s6, 1.6);
        g6 += C.okKart('B', 46, 3, 9) + bosKart(8, 56.2, 3, 9, 1) + yz(97, 24, 'Kodu ailene ver: o da çizsin. Resimler aynı mı?', { boy: 2.6, renk: '#475569' });
        g6 += yz(84, 34, 'aynı ✓', { boy: 3 }) + C.kutu(96, 30, 6, 6, { kesik: .9, rx: 1 }) + yz(116, 34, 'farklı ✗', { boy: 3 }) + C.kutu(130, 30, 6, 6, { kesik: .9, rx: 1 });
        g6 += noktalar(144, 6, 4, 5, s6) + yz(153.3, 3, 'ailemin çizimi', { boy: 2.5, renk: '#1e3a8a' }) + C.basla(144, 6 + 4 * s6, 1.6);
        return [
          B(3, 'Robi ressam! Hangi kart hangi çizgiyi çizer? Karttan çizgiye giden yolun üzerinden geç.', 'kod · çizgi eşleme', g3, 'İLERİ (yukarı) kartı dik çizgi, SAĞ kartı yatay çizgi çizer. Yeşil nokta çizginin başladığı yerdir.'),
          B(4, 'Her kod bir resim çizer. Kodun noktasından doğru resmin noktasına çizgi çek.', 'kod okuma · eşleme', g4, 'Cevap: üstteki kod (İLERİ, SAĞ) ' + cev4[0] + '. resim, ortadaki ' + cev4[1] + '., alttaki ' + cev4[2] + '. resim. İLERİ=yukarı, GERİ=aşağı.'),
          B(5, 'Sen kodla, Robi çizsin! 4 kart yaz, sonra yeşil noktadan çizgisini çiz.', 'kod yazma · yaratıcılık', g5, 'Her kod doğrudur; önemli olan çizimin koda uyması. Kartı okuyup birlikte kontrol edin: "Burada SAĞ yazıyor, sağa mı gitti?"'),
          B(6, 'Resmini noktalara çiz, kodunu yaz. Ailen yalnız koda bakıp çizsin: aynı mı?', 'kod yazma · test etme', g6, 'Resmi göstermeden yalnız kodu verin. Çizimler farklıysa kodu birlikte kontrol edin: hata kodda mı, çizimde mi?')
        ];
      }
    }
  ]
};

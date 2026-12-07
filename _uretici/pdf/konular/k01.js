'use strict';
/* Konu 1 · Benim bedenim, benim yönüm — yalnız İLERİ (yukarı) / GERİ (aşağı) (Sürüm 16 konu modülü) */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k01 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const halka = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const AD = { I: 'İLERİ (yukarı)', G: 'GERİ (aşağı)' };
const kodMetni = k => { const p = []; k.forEach(c => { const s = p[p.length - 1]; if (s && s[0] === c) s[1]++; else p.push([c, 1]); }); return p.map(([c, n]) => n + ' ' + (c === 'I' ? 'İLERİ' : 'GERİ')).join(', '); };

/* ---- Çocuk figürü: önden ('on') / arkadan ('arka'), boyanacak kontur ---- */
function cocuk(x, y, s, yuz) {
  const k = s / 40, c = '#0f172a';
  const sac = yuz === 'arka' ? `<path d="M-8,-21 C-9,-31 9,-31 8,-21 C8,-17 6,-14.5 0,-14.5 C-6,-14.5 -8,-17 -8,-21Z" fill="#fff" stroke="${c}" stroke-width="1"/><path d="M-4,-27 C-2,-23 2,-23 4,-27 M-6,-22 C-3,-19 3,-19 6,-22" fill="none" stroke="${c}" stroke-width=".6"/>`
    : `<circle cx="0" cy="-21" r="7.5" fill="#fff" stroke="${c}" stroke-width="1"/><path d="M-7.4,-23 C-6,-30 6,-30 7.4,-23 C4,-25 -4,-25 -7.4,-23Z" fill="#fff" stroke="${c}" stroke-width=".9"/><circle cx="-2.7" cy="-21" r="1" fill="${c}"/><circle cx="2.7" cy="-21" r="1" fill="${c}"/><path d="M-2.6,-17.8 Q0,-15.6 2.6,-17.8" fill="none" stroke="${c}" stroke-width=".8" stroke-linecap="round"/>`;
  const govde = `<path d="M-9,-12 L9,-12 L11,6 L-11,6Z" fill="#fff" stroke="${c}" stroke-width="1" stroke-linejoin="round"/><path d="M-9,-11 L-15,2 M9,-11 L15,2" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M-9,-11 L-15,2 M9,-11 L15,2" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><rect x="-7" y="6" width="5.6" height="13" rx="1.5" fill="#fff" stroke="${c}" stroke-width="1"/><rect x="1.4" y="6" width="5.6" height="13" rx="1.5" fill="#fff" stroke="${c}" stroke-width="1"/>`;
  const on = yuz === 'arka' ? `<path d="M-4,-12 Q0,-9.4 4,-12" fill="none" stroke="${c}" stroke-width=".7"/><line x1="0" y1="-9" x2="0" y2="4" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .8"/>` : `<path d="M-4,-12 L0,-8 L4,-12" fill="none" stroke="${c}" stroke-width=".7"/><circle cx="0" cy="-5" r=".9" fill="none" stroke="${c}" stroke-width=".5"/><circle cx="0" cy="-1" r=".9" fill="none" stroke="${c}" stroke-width=".5"/><rect x="-6.5" y="0" width="4.2" height="3.4" rx=".6" fill="#fff" stroke="${c}" stroke-width=".5"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})">${govde}${on}${sac}</g>`;
}
/* Yandan çocuk: yon 1 = sağa bakar, -1 = sola bakar */
function yanCocuk(x, y, s, yon) {
  const k = s / 40, c = '#0f172a';
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k * yon)},${f(k)})"><path d="M-5,-12 L6,-12 L7,6 L-6,6Z" fill="#fff" stroke="${c}" stroke-width="1"/><path d="M0,-10 L7,-2" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M0,-10 L7,-2" stroke="#fff" stroke-width="1.2" stroke-linecap="round"/><path d="M-3,6 L-6,19 M3,6 L6,19" stroke="${c}" stroke-width="3" stroke-linecap="round"/><path d="M-3,6 L-6,19 M3,6 L6,19" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/><path d="M6,19 h3.4" stroke="${c}" stroke-width="2" stroke-linecap="round"/><path d="M-6,19 h3.4" stroke="${c}" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="-20.5" r="7" fill="#fff" stroke="${c}" stroke-width="1"/><path d="M6.6,-19.5 L9,-18 L6.4,-16.8" fill="#fff" stroke="${c}" stroke-width=".8" stroke-linejoin="round"/><circle cx="3.4" cy="-21.6" r=".95" fill="${c}"/><path d="M-7,-21 C-7,-29 5,-30 6.4,-24 C2,-25.6 -2,-25 -3,-22 C-4.6,-22 -6,-21 -7,-21Z" fill="#fff" stroke="${c}" stroke-width=".8"/><path d="M2.6,-16.4 Q4.4,-15.6 5.6,-16.8" fill="none" stroke="${c}" stroke-width=".6"/></g>`;
}
/* Ayak izi: yon 'I' parmaklar yukarı, 'G' parmaklar aşağı; dolu: renk */
function iz(x, y, s, yon, sag, dolgu) {
  const k = s / 10, c = '#0f172a', d = dolgu || '#fff';
  const ayak = `<path d="M0,-2.4 C2.6,-2.4 2.8,1 2.2,3.2 C1.6,5.2 -1.6,5.2 -2.2,3.2 C-2.8,1 -2.6,-2.4 0,-2.4Z" fill="${d}" stroke="${c}" stroke-width=".45"/>` + [[-1.9, -3.6, .8], [-.7, -4.4, .75], [.5, -4.5, .7], [1.6, -4.1, .6], [2.4, -3.3, .5]].map(([a, b, r]) => `<circle cx="${a}" cy="${b}" r="${r}" fill="${d}" stroke="${c}" stroke-width=".4"/>`).join('');
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(sag ? k : -k)},${f(yon === 'I' ? k : -k)})">${ayak}</g>`;
}
/* DUR işareti (sekizgen) */
function dur(x, y, r, boya) {
  let p = ''; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; p += (i ? 'L' : 'M') + f(x + Math.cos(a) * r) + ',' + f(y + Math.sin(a) * r); }
  return `<path d="${p}Z" fill="${boya ? '#fff' : '#b91c1c'}" stroke="#0f172a" stroke-width="${f(r * .07)}"/>` + `<text x="${f(x)}" y="${f(y + r * .26)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${f(r * .72)}" fill="${boya ? '#0f172a' : '#fff'}">DUR</text>`;
}
/* Kat kat bina: katlar alttan 1'den başlar. kat(i) → y merkezi */
function bina(x, y0, n, kh, w, sakinler, renk) {
  let g = `<path d="M${f(x - 2)},${f(y0)} L${f(x + w / 2)},${f(y0 - 4)} L${f(x + w + 2)},${f(y0)}Z" fill="#fecaca" stroke="#0f172a" stroke-width=".5"/><rect x="${f(x)}" y="${f(y0)}" width="${f(w)}" height="${f(n * kh)}" fill="${renk || '#f8fafc'}" stroke="#0f172a" stroke-width=".55"/>`;
  g += `<rect x="${f(x)}" y="${f(y0)}" width="${f(kh)}" height="${f(n * kh)}" fill="#e2e8f0" stroke="#0f172a" stroke-width=".45"/>`;
  for (let i = 1; i < n; i++) g += `<line x1="${f(x)}" y1="${f(y0 + i * kh)}" x2="${f(x + w)}" y2="${f(y0 + i * kh)}" stroke="#64748b" stroke-width=".4"/>`;
  for (let i = 0; i < n; i++) { const yy = y0 + (n - 1 - i) * kh + kh / 2; g += yz(x + w + 3.4, yy + 1, String(i + 1), { boy: 2.8, renk: '#64748b' }); if (sakinler && sakinler[i]) g += C.ikon(sakinler[i], x + kh + (w - kh) / 2, yy, kh * .72, { boya: true }); }
  return g;
}
const katY = (y0, n, kh, kat) => y0 + (n - kat) * kh + kh / 2; // kat: 1 = en alt
const kesKart = (x, y, w, h) => C.kesik(`M${f(x)},${f(y)} h${f(w)} v${f(h)} h${f(-w)}Z`, { kalin: .55 });

module.exports = {
  kopru: 'Robot gibi adım adım yapmayı konuştuk → bu hafta kendi bedenimizle önü-arkayı, İLERİ (yukarı) ve GERİ (aşağı) yönlerini öğreniyoruz → sırada sağ ve sol var.',
  sayfalar: [
    /* 1 · Önüm, Arkam */
    {
      baslik: 'Önüm, Arkam', emoji: '🧍', kisa: 'boya ve işaretle', alt: 'Yüzümüzün baktığı yer önümüz, sırtımızın olduğu yer arkamızdır.',
      olustur() {
        const g3 = cocuk(54, 26, 37, 'on') + `<circle cx="80" cy="6" r="2.4" fill="#16a34a"/>` + cocuk(118, 26, 37, 'arka') + `<circle cx="144" cy="6" r="2.4" fill="#dc2626"/>`;
        // 4 yaş: iki sahne, yüzün yönü değişince ön değişir
        const sahne = (x0, yon, onIkon, arkaIkon) => yanCocuk(x0 + 40, 25, 34, yon) + C.ikon(onIkon, x0 + 40 + yon * 24, 33, 13, { boya: true }) + C.ikon(arkaIkon, x0 + 40 - yon * 24, 33, 13, { boya: true });
        const g4 = sahne(2, 1, 'top', 'kopek') + Z.ayrac(86) + sahne(88, -1, 'kedi', 'cicek');
        // 5 yaş: kuyruk, hepsi sağa yürüyor
        const ust = ['🍦', '🎈', '⭐', '🎀'];
        let g5 = '';
        ust.forEach((e, i) => { const x = 30 + i * 30; g5 += yanCocuk(x, 26, 30, 1) + em(x + 6, 5, e, 7); });
        g5 += `<path d="M146,24 h14" stroke="#64748b" stroke-width="1.2"/><path d="M160,20.5 l5,3.5 l-5,3.5Z" fill="#64748b"/>` + etk(155, 33, 'yürüyüş', { boy: 2.5 }) + etk(155, 37, 'yönü', { boy: 2.5 });
        // 6 yaş: Robi'nin önü ve arkası (ızgarada)
        const sut6 = [3, 1, 2]; let g6 = '';
        const hu = 8.2;
        sut6.forEach((rr, i) => {
          const X = 14 + i * 55;
          g6 += C.izgara({ x: X, y: 1.5, sut: 1, sat: 5, hucre: hu, robot: { x: 0, y: rr, yon: 'I' } });
          g6 += etk(X + 13, 14, 'önünde', { hiza: 'start', boy: 2.6 }) + C.kutu(X + 13, 16.5, 9, 7, { kesik: .9 }) + etk(X + 13, 30, 'arkasında', { hiza: 'start', boy: 2.6 }) + C.kutu(X + 13, 32.5, 9, 7, { kesik: .9 }) + etk(X + 24, 22, 'kare', { hiza: 'start', boy: 2.4 }) + etk(X + 24, 38, 'kare', { hiza: 'start', boy: 2.4 });
        });
        const c6 = sut6.map(r => [r, 4 - r]);
        kontrol(c6[2][0] === c6[2][1], '3. şerit eşit olmalı');
        return [
          B(3, 'Yüzü görünen çocuğu yeşile, sırtı görünen çocuğu kırmızıya boya.', 'ön–arka · boyama', g3, 'Soldaki çocuğun önünü (yüzünü), sağdakinin arkasını (sırtını) görüyoruz. Çocuğunuza "Önün nerede?" deyip göstersin.'),
          B(4, 'Çocuk hangi yöne bakıyor? Önündeki şeyi yeşile, arkasındakini kırmızıya boya.', 'ön–arka · bakış yönü', g4, 'Sol sahne: önünde top, arkasında köpek. Sağ sahne: önünde kedi, arkasında çiçek. Ön, yüzün baktığı yerdir.'),
          B(5, 'Hepsi sağa yürüyor. Balonlu çocuğun önündekini yeşile, arkasındakini kırmızıya boya.', 'sıra · ön-arka', g5, 'Cevap: önünde yıldızlı çocuk, arkasında dondurmalı çocuk. Evde sıra olup "Önümde kim var?" oyununu oynayın.'),
          B(6, 'Robi yukarı bakıyor. Önündeki kareleri yeşile, arkasındakileri kırmızıya boya; say, yaz.', 'ön–arka · sayma', g6, 'Cevap: 1. şerit önde 3, arkada 1; 2. şerit önde 1, arkada 3; 3. şerit önde 2, arkada 2 (eşit). İLERİ (yukarı) = önü.')
        ];
      }
    },
    /* 2 · Ayak İzi Yolu */
    {
      baslik: 'Ayak İzi Yolu', emoji: '👣', kisa: 'say, yönü işaretle', alt: 'Parmakları yukarı bakan iz İLERİ (yukarı), aşağı bakan iz GERİ (aşağı) gider.',
      olustur() {
        // 3 yaş: iki iz sütunu
        let g3 = '';
        [0, 1, 2].forEach(i => { g3 += iz(56 + (i % 2 ? 6 : -6), 36 - i * 12, 12.5, 'I', i % 2); g3 += iz(116 + (i % 2 ? 6 : -6), 8 + i * 12, 12.5, 'G', i % 2); });
        g3 += em(80, 8, '🍎', 10) + `<path d="M72,8 h-6" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1 .8"/>` + em(136, 36, '⚽', 10) + `<path d="M128,36 h-4" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1 .8"/>`;
        // 4 yaş: sırayla izler, say ve karşılaştır
        const d4 = ['I', 'I', 'G', 'I', 'G', 'I'];
        let g4 = '';
        d4.forEach((d, i) => { g4 += iz(13 + i * 15, 23, 18, d, i % 2); });
        g4 += Z.ayrac(100) + yz(136, 7, 'Hangisi çok?', { boy: 3 }) + C.okKart('I', 112, 12, 15, {}) + halka(119.5, 21.6, 11) + C.okKart('G', 145, 12, 15, {}) + halka(152.5, 21.6, 11);
        const yuk = d4.filter(d => d === 'I').length, asa = d4.length - yuk;
        kontrol(yuk > asa, '4 yaş yukarı izler çok olmalı');
        // 5 yaş: izden koda
        const d5 = ['I', 'I', 'I', 'G', 'G'];
        let g5 = '';
        d5.forEach((d, i) => { const x = 22 + i * 32; g5 += iz(x, 11, 13, d, i % 2, d === 'I' ? '#dcfce7' : '#fee2e2') + C.okKart('I', x - 6.5, 21, 13, { bos: true }); });
        // 6 yaş: kod ↔ iz, iki yanlış iz
        const kod6 = ['I', 'I', 'G', 'I', 'I', 'G', 'I'], iz6 = ['I', 'I', 'I', 'I', 'I', 'G', 'G'];
        const yanlis = kod6.map((k, i) => k !== iz6[i] ? i + 1 : 0).filter(Boolean);
        kontrol(yanlis.join() === '3,7', '6 yaş yanlış izler 3 ve 7 olmalı');
        let g6 = yz(4, 8, 'KOD', { boy: 3, hiza: 'start', renk: '#1e3a8a' }) + yz(4, 31, 'İZLER', { boy: 3, hiza: 'start', renk: '#1e3a8a' });
        kod6.forEach((k, i) => { const x = 34 + i * 19.5; g6 += C.okKart(k, x - 6, 1, 12, {}) + iz(x, 32, 12, iz6[i], i % 2) + yz(x, 43, String(i + 1), { boy: 2.5, renk: '#94a3b8' }); });
        return [
          B(3, 'Yukarı giden izleri parmağınla yürü, sonra o izleri yeşile boya.', 'yön · ince motor', g3, 'Elmaya giden izlerin parmakları yukarı bakar (soldaki sütun). Evde kâğıttan ayak izleri kesip yere dizin.'),
          B(4, 'Yukarı bakan izleri yeşile, aşağı bakanları kırmızıya boya. Hangisi çok? Yuvarla.', 'yön · çok-az', g4, 'Cevap: ' + yuk + ' iz yukarı, ' + asa + ' iz aşağı bakıyor; yukarı bakanlar çok. Saymadan önce "Hangisi çok görünüyor?" diye tahmin ettirin.'),
          B(5, 'İzler sırayla gidiyor. Her izin altındaki kutuya o izin okunu çiz: yukarı ya da aşağı.', 'izden koda · sembol', g5, 'Cevap: ' + kodMetni(d5) + '. Yani İLERİ (yukarı) üç kez, GERİ (aşağı) iki kez. Sonra kodu yürüyerek deneyin.'),
          B(6, 'Kod ile izler aynı olmalı! Koda uymayan iki izi bul, yuvarlak içine al.', 'hata ayıklama · eşleme', g6, 'Cevap: ' + yanlis.join('. ve ') + '. izler yanlış (3. iz aşağı, 7. iz yukarı bakmalı). Her kartı izle tek tek karşılaştırsın; GERİ (aşağı) kartlara dikkat.')
        ];
      }
    },
    /* 3 · Asansör Robi */
    {
      baslik: 'Asansör Robi', emoji: '🛗', kisa: 'kaç kat, hangi kat', alt: 'Robi asansörle bir kat İLERİ (yukarı) çıkar ya da bir kat GERİ (aşağı) iner.',
      olustur() {
        const robiKat = (x, y0, n, kh, kat) => C.robot(x + kh / 2, katY(y0, n, kh, kat) + .4, kh * .78, {});
        // 3 yaş: 3 katlı bina, 1 kat yukarı
        const kh3 = 11.5, y3 = 6.5;
        let g3 = bina(30, y3, 3, kh3, 50, [null, 'kedi', 'kus']) + robiKat(30, y3, 3, kh3, 1) + C.okKart('I', 112, 6, 20, {}) + etk(122, 40.5, '1 kat', { boy: 3 });
        // 4 yaş: iki bina
        const kh4 = 9.5, y4 = 4.5;
        let g4 = bina(8, y4, 4, kh4, 36, [null, 'top', 'tavsan', 'kus']) + robiKat(8, y4, 4, kh4, 1) + C.okKart('I', 56, 9, 10, {}) + C.okKart('I', 56, 23, 10, {});
        g4 += bina(96, y4, 4, kh4, 36, ['balik', 'kopek', null, 'elma']) + robiKat(96, y4, 4, kh4, 3) + C.okKart('G', 144, 16, 10, {});
        kontrol(1 + 2 === 3 && 3 - 1 === 2, 'asansör 4 yaş');
        // 5 yaş: 5 katlı bina, iki yolculuk
        const kh5 = 7.4, y5 = 4.5, sak5 = [null, 'kitap', 'kedi', 'top', 'cicek'];
        let g5 = bina(6, y5, 5, kh5, 34, sak5) + robiKat(6, y5, 5, kh5, 1);
        const y1 = ['I', 'I', 'I'], y2 = ['G', 'G'];
        const k1 = 1 + y1.length, k2 = k1 - y2.length;
        kontrol(k1 === 4 && k2 === 2, 'asansör 5 yaş');
        g5 += yz(58, 9, '1. yolculuk', { boy: 2.8, hiza: 'start' }) + y1.map((c, i) => C.okKart(c, 58 + i * 12, 12, 10, { yazisiz: true })).join('') + yz(100, 19.5, '→', { boy: 5, renk: '#94a3b8' }) + C.kutu(110, 12.5, 14, 10, { kesik: 1 }) + etk(128, 19, '. kat', { hiza: 'start' });
        g5 += yz(58, 30, '2. yolculuk', { boy: 2.8, hiza: 'start' }) + y2.map((c, i) => C.okKart(c, 58 + i * 12, 32, 10, { yazisiz: true })).join('') + yz(100, 39.5, '→', { boy: 5, renk: '#94a3b8' }) + C.kutu(110, 32.5, 14, 10, { kesik: 1 }) + etk(128, 39, '. kat', { hiza: 'start' });
        // 6 yaş: plan — kediyi al, veterinere götür
        const kh6 = 6.6, y6 = 3.4, n6 = 6;
        let g6 = bina(6, y6, n6, kh6, 34, [null, null, null, null, 'kedi', null]) + robiKat(6, y6, n6, kh6, 2) + em(6 + kh6 + 13.5, katY(y6, n6, kh6, 1), '🩺', 5.6);
        const kod6 = ['I', 'I', 'I', 'G', 'G', 'G', 'G'];
        const yol6 = C.calistir([0, n6 - 2], kod6);
        kontrol(yol6[3][1] === n6 - 5 && yol6[7][1] === n6 - 1, 'asansör 6 yaş');
        g6 += yz(54, 8, '2. kattan başla → 5. kattaki kediyi al', { boy: 2.8, hiza: 'start' }) + yz(54, 14, '→ 1. kattaki veterinere götür', { boy: 2.8, hiza: 'start' });
        for (let i = 0; i < 8; i++) g6 += C.okKart('I', 54 + i * 14, 20, 11.5, { bos: true });
        g6 += etk(54, 42, 'Her kutuya bir kat. Gerekmeyen kutuyu boş bırak.', { hiza: 'start', boy: 2.5 });
        return [
          B(3, 'Robi 1 kat İLERİ (yukarı) çıkıyor. Vardığı kattaki hayvanı boya.', 'yukarı · tek adım', g3, 'Cevap: kedi (2. kat). Merdivende her basamak çıkışta "İLERİ (yukarı)!", inişte "GERİ (aşağı)!" deyin.'),
          B(4, 'Kartlara bak: Robi kaç kat çıkar ya da iner? Vardığı kattaki resmi boya.', 'yukarı-aşağı · sayma', g4, 'Sol bina: 2 kat İLERİ (yukarı) → 3. kat, tavşan. Sağ bina: 1 kat GERİ (aşağı) → 2. kat, köpek.'),
          B(5, 'Robi önce 1. yolculuğu, sonra 2. yolculuğu yapıyor. Her yolculuğun sonunda kaçıncı katta?', 'kod okuma · takip', g5, 'Cevap: 1. yolculuk 4. kat (top), 2. yolculuk 2. kat (kitap). Parmağını Robi\'nin asansöründe kat kat yürütsün.'),
          B(6, 'Robi kediyi veterinere götürecek. Kutulara İLERİ (yukarı) ya da GERİ (aşağı) oku çiz.', 'planlama · kod yazma', g6, 'Cevap: 3 İLERİ (yukarı), 4 GERİ (aşağı) = 7 kart; 8. kutu boş kalır. Çıkış 3 kat, iniş 4 kat: hangisi çok?')
        ];
      }
    },
    /* 4 · Dur ve Yürü */
    {
      baslik: 'Dur ve Yürü', emoji: '🛑', kisa: 'DUR işaretinde dur', alt: 'Robot gibi yürürüz; DUR işaretini görünce hemen dururuz.',
      olustur() {
        // 3 yaş
        const g3 = `<g transform="translate(44,0) scale(-1,1)">${em(22, 26, '🚶', 14)}</g>` + Z.kesEgri(34, 30, 120, 22, 1.6) + C.basla(34, 30, 1.8) + dur(140, 21, 15, true);
        // 4 yaş: iki şerit, Robi DUR çizgisinde durur
        const serit = (X, durAra, ikonlar) => {
          const hu = 8, Y = 2; let g = C.izgara({ x: X, y: Y, sut: 1, sat: 5, hucre: hu, robot: { x: 0, y: 4, yon: 'I' }, ikonlar: ikonlar.map((ik, r) => ik ? { x: 0, y: r, ikon: ik, boya: true } : null).filter(Boolean) });
          const yy = Y + durAra * hu; g += `<line x1="${f(X - 3)}" y1="${f(yy)}" x2="${f(X + hu + 3)}" y2="${f(yy)}" stroke="#b91c1c" stroke-width="1"/>` + dur(X + hu + 8, yy, 4.6);
          return g;
        };
        const g4 = serit(40, 1, ['yildiz', 'elma', 'kalp', null, null]) + serit(118, 3, ['balik', 'cicek', null, 'top', null]);
        // 5 yaş: kod içinde DUR, durduğu kareler
        const kod5 = ['I', 'I', 'D', 'I', 'G', 'G', 'D'];
        let x = 0, y = 3; const duruslar = [];
        kod5.forEach(c => { if (c === 'D') duruslar.push(y); else { y += C.YON[c].dy; } });
        kontrol(duruslar.join() === '1,2', '5 yaş duruşlar');
        let g5 = C.izgara({ x: 18, y: 2.8, sut: 1, sat: 4, hucre: 9.6, robot: { x: 0, y: 3 } });
        g5 += etk(40, 9, 'KOD:', { hiza: 'start', boy: 3, renk: '#5b21b6' });
        kod5.forEach((c, i) => { const xx = 56 + i * 15; g5 += c === 'D' ? dur(xx + 5.5, 22, 6) : C.okKart(c, xx, 15, 11, {}); g5 += yz(xx + 5.5, 37, String(i + 1), { boy: 2.5, renk: '#94a3b8' }); });
        // 6 yaş: DUR kartlarının yeri
        const hu6 = 7.8, n6 = 5; let g6 = C.izgara({ x: 14, y: 2.5, sut: 1, sat: n6, hucre: hu6, robot: { x: 0, y: 4, yon: 'I' }, ikonlar: [{ x: 0, y: 2, ikon: 'elma' }, { x: 0, y: 0, ikon: 'elma' }] });
        const kod6 = ['I', 'I', 'I', 'I'], yol6 = C.calistir([0, 4], kod6);
        const durYer = []; yol6.slice(1).forEach((p, i) => { if (p[1] === 2 || p[1] === 0) durYer.push(i + 1); });
        kontrol(durYer.join() === '2,4', '6 yaş DUR yerleri');
        kod6.forEach((c, i) => { const xx = 36 + i * 32; g6 += C.okKart(c, xx, 9, 13, {}) + `<rect x="${f(xx + 15)}" y="11" width="13" height="13" rx="6.5" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .8"/>`; });
        g6 += etk(36, 38, 'Her kartın yanındaki boşluğa gerekiyorsa DUR çiz.', { hiza: 'start', boy: 2.6 });
        return [
          B(3, 'Yolu izle, DUR işaretine gelince dur! Sonra işareti kırmızıya boya.', 'dur–yürü · ince motor', g3, '"Yürü" deyince parmağıyla yolu izlesin, işarette dursun. Evde müzik durunca donma oyunu oynayın.'),
          B(4, 'Robi İLERİ (yukarı) gidiyor, kırmızı DUR çizgisinde duruyor. Durduğu karedeki resmi boya.', 'dur · takip', g4, 'Sol şerit: Robi elmada durur. Sağ şerit: Robi topta durur (DUR çizgisini geçmez). Parmakla kare kare yürütün.'),
          B(5, 'Kodu sırayla oku. Robi her DUR kartında nerede duruyor? O karelere 1 ve 2 yaz.', 'kod okuma · durma', g5, 'Cevap: 1. duruş alttan 3. karede, 2. duruş alttan 2. karede. İLERİ (yukarı) iki kare, sonra bir yukarı, iki aşağı.'),
          B(6, 'Robi yalnız elmalı karelerde dursun. DUR kartını hangi boşluklara çizersin?', 'planlama · kod düzenleme', g6, 'Cevap: 2. ve 4. İLERİ (yukarı) kartından sonra DUR. Başka boşluğa DUR çizerse Robi elmasız karede bekler.')
        ];
      }
    },
    /* 5 · Beden Oyunu Kartları */
    {
      baslik: 'Beden Oyunu Kartları', emoji: '✂️', kisa: 'kes, aileyle oyna', alt: 'Kartları kesin, sırayla çekin: kart ne diyorsa bedeninizle onu yapın.',
      olustur() {
        const makas = (x, y) => em(x, y, '✂️', 6);
        const noktalar = (cx, y, n) => { let g = ''; for (let i = 0; i < n; i++) g += `<circle cx="${f(cx - (n - 1) * 2.4 + i * 4.8)}" cy="${f(y)}" r="1.6" fill="#0f172a"/>`; return g; };
        // 3 yaş: 2 büyük kart (boya + kes)
        let g3 = '';
        [['I', 'öne bir adım'], ['G', 'geriye bir adım']].forEach(([c, t], i) => { const x = 22 + i * 74; g3 += kesKart(x, 1.5, 58, 41) + C.okKart(c, x + 4, 5, 22, { boya: true }) + iz(x + 42, 15, 12, c, 1) + etk(x + 42, 34, t, { boy: 2.8 }); });
        g3 += makas(12, 4);
        // 4 yaş: 4 kart — adım sayısı nokta ile
        const k4 = [['I', 1], ['I', 2], ['G', 1], ['D', 0]];
        let g4 = makas(4, 4);
        k4.forEach(([c, n], i) => { const x = 10 + i * 40.5; g4 += kesKart(x, 2, 36, 40) + (c === 'D' ? dur(x + 18, 18, 11) + etk(x + 18, 36, 'dur, say: 1-2-3') : C.okKart(c, x + 9, 4, 18, {}) + noktalar(x + 18, 33, n) + etk(x + 18, 39.4, n + ' adım', { boy: 2.5 })); });
        // 5 yaş: Ters Gün kartları
        const k5 = [['I', 1], ['G', 1], ['I', 2], ['G', 2]];
        let g5 = makas(4, 4);
        k5.forEach(([c, n], i) => { const x = 8 + i * 30; g5 += kesKart(x, 2, 27, 40) + C.okKart(c, x + 6, 5, 15, {}) + noktalar(x + 13.5, 31, n) + etk(x + 13.5, 38, n + ' adım', { boy: 2.5 }); });
        g5 += kesKart(130, 2, 38, 40) + em(149, 13, '🔄', 11) + yz(149, 27, 'TERS!', { boy: 4, renk: '#7c3aed' }) + etk(149, 33, 'tersini yap:', { boy: 2.5 }) + etk(149, 37.6, 'İLERİ ↔ GERİ', { boy: 2.5 });
        // 6 yaş: kendi kartların
        let g6 = makas(4, 4);
        [0, 1, 2, 3].forEach(i => { const x = 8 + i * 33; g6 += kesKart(x, 2, 30, 40) + C.okKart('I', x + 7, 5, 16, { bos: true, yazisiz: true }) + etk(x + 15, 27, 'kaç adım?', { boy: 2.4, renk: '#94a3b8' }) + C.kutu(x + 7, 30, 16, 9, { kesik: .9 }); });
        g6 += em(151, 12, '🏁', 9) + etk(151, 25, 'Başladığın', { boy: 2.6 }) + etk(151, 29.4, 'yere dönebildin', { boy: 2.6 }) + etk(151, 33.8, 'mi?', { boy: 2.6 }) + halka(151, 39.4, 3);
        return [
          B(3, 'Kartları boya, büyüğün kessin. Yukarı ok çıkınca öne, aşağı ok çıkınca geriye bir adım at!', 'beden · yön', g3, 'Kartta yukarı ok = öne adım (İLERİ, yukarı), aşağı ok = geriye adım (GERİ, aşağı). Makası bir büyük kullansın.'),
          B(4, 'Kartları kesin, karıştırıp çekin: kartta kaç nokta varsa o kadar adım at; DUR\'da dur!', 'beden · sayma', g4, 'Makası bir büyük kullansın. Sırayla çekin; DUR kartında 3\'e kadar sayıp donun. İLERİ (yukarı) ok öne, GERİ (aşağı) ok geriye.'),
          B(5, 'Ters Gün oyunu! TERS kartı açıksa tersini yap: yukarı ok gelince geriye adım at.', 'dikkat · kural değiştirme', g5, 'Makası bir büyük kullansın. Önce normal oynayın, sonra TERS kartını koyun: İLERİ (yukarı) kartı gelince geriye adım (GERİ, aşağı).'),
          B(6, 'Kendi kartlarını yap: ok çiz, adım sayısını yaz. Aileni kartlarla yürüt!', 'kod üretme · deneme', g6, 'Makası bir büyük kullansın. İLERİ (yukarı) ve GERİ (aşağı) adımlar eşit olunca başlangıca dönülür; sayıları karşılaştırıp deneyin.')
        ];
      }
    }
  ]
};

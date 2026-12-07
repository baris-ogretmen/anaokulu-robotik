'use strict';
/* Konu 29 · Niçin Robotik ve Kodlama? (Sürüm 16 konu modülü) */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k29 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const halka = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const nokta = Z.nokta;

/* ---- Özgün robot çizimleri ---- */
function supurge(x, y, s, boya) { // yuvarlak süpürge robotu (üstten-yandan)
  const k = s / 20;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><ellipse cx="0" cy="4" rx="10" ry="3.2" fill="${boya ? '#fff' : '#475569'}" stroke="#0f172a" stroke-width=".8"/><path d="M-10,1 L-10,4 A10,3.2 0 0 0 10,4 L10,1Z" fill="${boya ? '#fff' : '#64748b'}" stroke="#0f172a" stroke-width=".8"/><ellipse cx="0" cy="1" rx="10" ry="3.6" fill="${boya ? '#fff' : '#e2e8f0'}" stroke="#0f172a" stroke-width=".8"/><ellipse cx="0" cy=".6" rx="3" ry="1.2" fill="${boya ? '#fff' : '#38bdf8'}" stroke="#0f172a" stroke-width=".5"/><circle cx="6" cy="1.6" r=".7" fill="#22c55e"/><path d="M-7,7.5 l-2,1.5 M-4,8 l-1,1.8 M7,7.5 l2,1.5" stroke="#94a3b8" stroke-width=".5"/></g>`;
}
function kargo(x, y, s) { // tekerlekli kargo robotu
  const k = s / 20;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><rect x="-8" y="-6" width="16" height="11" rx="2.5" fill="#fde68a" stroke="#0f172a" stroke-width=".8"/><rect x="-6" y="-9" width="12" height="3.4" rx="1" fill="#f59e0b" stroke="#0f172a" stroke-width=".6"/><circle cx="-3" cy="-1" r="1.2" fill="#0f172a"/><circle cx="3" cy="-1" r="1.2" fill="#0f172a"/><path d="M-2.4,2 Q0,3.4 2.4,2" fill="none" stroke="#0f172a" stroke-width=".6"/><line x1="6" y1="-9" x2="7.5" y2="-14" stroke="#0f172a" stroke-width=".6"/><path d="M7.5,-14 l4,1 l-4,1.4Z" fill="#ef4444"/><circle cx="-5" cy="7" r="2.3" fill="#334155" stroke="#0f172a" stroke-width=".6"/><circle cx="5" cy="7" r="2.3" fill="#334155" stroke="#0f172a" stroke-width=".6"/></g>`;
}
function otoKapi(x, y, s) { // algılayıcılı otomatik kapı
  const k = s / 20;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><rect x="-10" y="-10" width="20" height="20" fill="#e2e8f0" stroke="#0f172a" stroke-width=".8"/><rect x="-9" y="-7" width="7" height="16.5" fill="#bae6fd" stroke="#0f172a" stroke-width=".6"/><rect x="2" y="-7" width="7" height="16.5" fill="#bae6fd" stroke="#0f172a" stroke-width=".6"/><path d="M-1,1 l-2.4,-1.6 v3.2Z M1,1 l2.4,-1.6 v3.2Z" fill="#0f172a"/><rect x="-2" y="-9.4" width="4" height="1.8" rx=".6" fill="#ef4444"/></g>`;
}
function kare(x, y, s, d) { return `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" rx="${f(s * .2)}" fill="#fff" stroke="#64748b" stroke-width=".45" ${d ? 'stroke-dasharray="1 .7"' : ''}/>`; }
function dislik(x, y, r) { // dişli çark (makine işareti)
  let p = ''; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; p += `<rect x="${f(x + Math.cos(a) * r * .95 - r * .22)}" y="${f(y + Math.sin(a) * r * .95 - r * .22)}" width="${f(r * .44)}" height="${f(r * .44)}" fill="#fff" stroke="#475569" stroke-width=".35" transform="rotate(${i * 45} ${f(x + Math.cos(a) * r * .95)} ${f(y + Math.sin(a) * r * .95)})"/>`; }
  return p + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .8)}" fill="#fff" stroke="#475569" stroke-width=".4"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .28)}" fill="#fff" stroke="#475569" stroke-width=".35"/>`;
}
function kalpK(x, y, s) { const k = s / 20; return `<path transform="translate(${f(x)},${f(y)}) scale(${f(k)})" d="M0,8 C-12,0 -9,-10 0,-4 C9,-10 12,0 0,8Z" fill="#fff" stroke="#475569" stroke-width="1.1"/>`; }
function tik(x, y, s) { return C.kutu(x - s / 2, y - s / 2, s, s, { kesik: .9 }); }

module.exports = {
  kopru: 'Robotlar söyleneni yapan, insanlara yardım eden makinelerdir → bu hafta robotları ve Robi\'yi tanıyoruz → yıl boyunca robota adım adım komut vermeyi öğreneceğiz.',
  sayfalar: [
    /* 1 · Robotlar Nerede Yardım Eder? */
    {
      baslik: 'Robotlar Nerede Yardımcı?', emoji: '🧹', kisa: 'robot ↔ iş eşleştir', alt: 'Her robotun bir işi var: robotu yaptığı işle buluştur.',
      olustur() {
        // 3 yaş: iki robot, iki iş; kesik yollar çapraz
        let g3 = supurge(30, 9.5, 18) + etk(30, 21.5, 'süpürge robotu') + em(30, 32, '🦾', 11) + etk(30, 41.5, 'robot kol');
        g3 += Z.kesEgri(44, 12, 124, 32, 1.4) + C.basla(44, 12, 1.7) + Z.kesEgri(44, 32, 124, 12, 1.4) + C.basla(44, 32, 1.7);
        g3 += em(140, 12, '🧹', 11) + etk(140, 21.5, 'yeri süpürür') + em(140, 32, '🚗', 11) + etk(140, 41.5, 'araba yapar');
        // 4 yaş: üç robot → üç iş (çocuk çizer)
        const sol4 = [s => supurge(26, s - 1.2, 13), s => otoKapi(26, s, 11.5), s => kargo(26, s + .6, 12)], ad4 = ['süpürge robotu', 'otomatik kapı', 'kargo robotu'];
        const sag4 = [['📦', 'paketi getirir'], ['🧹', 'yeri süpürür'], ['🚶', 'kendi açılır, geçeriz']];
        let g4 = '';
        sol4.forEach((fn, i) => { const y = 6.5 + i * 14.5; g4 += fn(y) + etk(52, y + 1, ad4[i], { hiza: 'start' }) + nokta(48, y); });
        sag4.forEach((s, j) => { const y = 6.5 + j * 14.5; g4 += nokta(110, y) + em(124, y, s[0], 9) + etk(134, y + 1, s[1], { hiza: 'start' }); });
        // 5 yaş: robot (üst) ↔ yer (alt)
        const rob5 = [x => supurge(x, 7, 15), x => em(x, 7, '🦾', 9), x => em(x, 7, '🛰️', 9), x => kargo(x, 7, 12)], adR = ['süpürge robotu', 'robot kol', 'uydu', 'ilaç taşıyan robot'];
        const yer5 = [['🏭', 'fabrika'], ['🌌', 'uzay'], ['🏥', 'hastane'], ['🏠', 'ev']]; // cevap: süpürge→ev, kol→fabrika, uydu→uzay, kargo→hastane
        let g5 = '';
        rob5.forEach((fn, i) => { const x = 21 + i * 43; g5 += fn(x) + etk(x, 16.5, adR[i]) + nokta(x, 19.5); });
        yer5.forEach((p, j) => { const x = 21 + j * 43; g5 += nokta(x, 26.5) + em(x, 33.5, p[0], 9) + etk(x, 42.5, p[1]); });
        // 6 yaş: tablo — nerede? ne yapar?
        let g6 = yz(64, 4.2, 'Nerede çalışır?', { boy: 2.8, renk: '#1e3a8a' }) + yz(132, 4.2, 'Ne yapar?', { boy: 2.8, renk: '#1e3a8a' });
        const sat6 = [[y => supurge(16, y, 14), ['🏠', '🏭', '🌌'], ['🚗', '🧹', '📦']], [y => em(16, y, '🦾', 9), ['🌌', '🏠', '🏭'], ['🧹', '🌍', '🚗']], [y => em(16, y, '🛰️', 9), ['🏭', '🌌', '🏠'], ['🌍', '📦', '🧹']]];
        sat6.forEach((s, i) => {
          const y = 13 + i * 11.6;
          g6 += `<rect x="3" y="${f(y - 5.4)}" width="166" height="10.8" rx="2" fill="${i % 2 ? '#fff' : '#f8fafc'}" stroke="#e2e8f0" stroke-width=".4"/>` + s[0](y);
          s[1].forEach((e, j) => { const x = 46 + j * 18; g6 += em(x, y, e, 7) + halka(x, y, 5); });
          s[2].forEach((e, j) => { const x = 114 + j * 18; g6 += em(x, y, e, 7) + halka(x, y, 5); });
        });
        g6 += Z.ayrac(94).replace('y1="2"', 'y1="7"');
        return [
          B(3, 'Her robot kendi işine gidiyor! Robottan işine giden kesik yolun üzerinden geç.', 'robot · ince motor', g3, 'Süpürge robotu yeri süpürür, robot kol fabrikada araba yapar. "Robotlar insanlara yardım eden makinelerdir" diye konuşun.'),
          B(4, 'Bu robot ne iş yapar? Her robottan yaptığı işe bir çizgi çek.', 'eşleştirme · gözlem', g4, 'Cevap: süpürge robotu–yeri süpürür, otomatik kapı–kendi açılır, kargo robotu–paketi getirir. Çarşıda otomatik kapı arayın.'),
          B(5, 'Robotlar nerede çalışır? Her robotu çalıştığı yere çizgiyle bağla.', 'eşleştirme · çevre', g5, 'Cevap: süpürge robotu–ev, robot kol–fabrika, uydu–uzay, ilaç taşıyan robot–hastane. Uydular Dünya\'yı uzaydan izler.'),
          B(6, 'Robot kartı: her satırda robotun çalıştığı yeri ve yaptığı işi yuvarlak içine al.', 'sınıflandırma · akıl yürütme', g6, 'Süpürge: ev, süpürür · Robot kol: fabrika, araba yapar · Uydu: uzay, Dünya\'yı izler. Neden öyle düşündüğünü anlattırın.')
        ];
      }
    },
    /* 2 · Robot mu, Değil mi? */
    {
      baslik: 'Robot mu, Değil mi?', emoji: '🤔', kisa: 'evet–hayır işaretle', alt: 'Robot bir makinedir: algılar ve komutla kendi hareket eder.',
      olustur() {
        // 3 yaş: üç büyük kontur, yalnız robotu boya
        const g3 = C.ikon('kedi', 30, 21, 30, { boya: true }) + C.robot(86, 23, 40, { boya: true }) + C.ikon('agac', 142, 21, 30, { boya: true });
        // 4 yaş: canlı mı makine mi
        const it4 = [['🐦', 'kuş'], ['🚗', 'araba'], ['🐶', 'köpek'], ['🤖', 'robot'], ['🌻', 'çiçek'], ['⏰', 'saat']];
        let g4 = '';
        it4.forEach((t, i) => { const x = 15 + i * 28.4; g4 += em(x, 10, t[0], 10) + etk(x, 20, t[1]) + C.kutu(x - 12, 24, 11, 11, { kesik: .9 }) + kalpK(x - 6.5, 29.5, 8) + C.kutu(x + 1, 24, 11, 11, { kesik: .9 }) + dislik(x + 6.5, 29.5, 3.3); });
        g4 += etk(43, 41.5, 'kalp = canlı', { renk: '#64748b' }) + etk(129, 41.5, 'dişli = makine', { renk: '#64748b' });
        // 5 yaş: komutla kendi hareket eder mi?
        let g5 = C.kutu(36, 1, 100, 7.2, { dolgu: '#ede9fe', cizgi: '#c4b5fd' }) + yz(86, 6.2, 'Komutla kendi kendine hareket eder mi?', { boy: 3 });
        const it5 = [[x => em(x, 17, '⚽', 9), 'top'], [x => supurge(x, 17, 15), 'süpürge robotu'], [x => C.robot(x, 18, 13, {}), 'Robi'], [x => em(x, 17, '🪑', 9), 'sandalye'], [x => em(x, 17, '🦾', 9), 'robot kol']];
        it5.forEach((t, i) => { const x = 18 + i * 34; g5 += t[0](x) + etk(x, 27.5, t[1]) + tik(x - 7, 36, 7) + yz(x - 7, 42.6, 'EVET', { boy: 2.4, renk: '#16a34a' }) + tik(x + 7, 36, 7) + yz(x + 7, 42.6, 'HAYIR', { boy: 2.4, renk: '#dc2626' }); });
        // 6 yaş: üç şart tablosu
        const bas = ['makine mi?', 'algılar mı?', 'komutla yürür mü?', 'ROBOT mu?'];
        let g6 = '';
        bas.forEach((b, j) => { const x = 66 + j * 29; g6 += yz(x, 5, b, { boy: 2.7, renk: j === 3 ? '#1e3a8a' : '#334155' }); });
        const nes6 = [[y => supurge(20, y, 15), 'süpürge robotu'], [y => em(20, y, '🚲', 8.5), 'bisiklet'], [y => em(20, y, '🐱', 8.5), 'kedi']];
        nes6.forEach((n, i) => {
          const y = 14 + i * 11;
          g6 += `<rect x="3" y="${f(y - 5.2)}" width="166" height="10.4" rx="2" fill="${i % 2 ? '#fff' : '#f8fafc'}" stroke="#e2e8f0" stroke-width=".4"/>` + n[0](y) + etk(31, y + 1, n[1], { hiza: 'start' });
          [0, 1, 2, 3].forEach(j => { const x = 66 + j * 29; g6 += j === 3 ? `<circle cx="${f(x)}" cy="${f(y)}" r="3.8" fill="#fff" stroke="#1e3a8a" stroke-width=".5" stroke-dasharray="1.1 .8"/>` : tik(x, y, 7); });
        });
        return [
          B(3, 'Bunlardan hangisi robot? Yalnız robotu boya.', 'ayırt etme · boyama', g3, 'Cevap: ortadaki Robi. Kedi canlıdır, ağaç bitkidir. "Robot bir makinedir; pil ya da elektrikle çalışır" deyin.'),
          B(4, 'Canlı mı, makine mi? Canlıysa kalbi, makineyse dişliyi boya.', 'sınıflandırma · canlı-makine', g4, 'Canlı: kuş, köpek, çiçek. Makine: araba, robot, saat. Canlılar büyür, beslenir; makineler çalışmak için enerji ister.'),
          B(5, 'Her resme bak: EVET ya da HAYIR kutusuna işaret koy. EVET olanlar robottur!', 'evet–hayır · karar', g5, 'EVET: süpürge robotu, Robi, robot kol (bunlar robot). HAYIR: top (birisi iterse gider), sandalye. Evdeki eşyalarla da sorun.'),
          B(6, 'Robot olmak için üç şart var! Şartları ✓ ya da ✗ ile işaretle, sonra karar ver.', 'ölçüt · mantık', g6, 'Süpürge robotu ✓✓✓ → robot. Bisiklet ✓✗✗ → robot değil. Kedi ✗✓✗ → canlı, robot değil. Üç şart birden gerekir.')
        ];
      }
    },
    /* 3 · Robi ile Tanış */
    {
      baslik: 'Robi ile Tanış', emoji: '🤖', kisa: 'Robi\'nin kimlik kartı', alt: 'Robi bu yıl sınıf arkadaşımız: onu tanıyalım, kimlik kartını dolduralım.',
      olustur() {
        // 3 yaş: büyük Robi boya + pile giden yol
        const g3 = C.robot(52, 24, 42, { boya: true }) + Z.kesEgri(78, 30, 120, 18, 1.5) + C.basla(78, 30, 1.8) + C.ikon('pil', 134, 20, 26, { boya: true }) + etk(134, 41.5, 'Robi pille çalışır');
        // kimlik kartı çerçevesi
        const kart = (renk) => `<rect x="2" y="1" width="168" height="42" rx="4" fill="#fff" stroke="${renk}" stroke-width=".7"/><rect x="2" y="1" width="168" height="6.5" rx="3" fill="${renk}" opacity=".14"/>`;
        let g4 = kart('#db2777') + yz(86, 6, 'KİMLİK KARTI', { boy: 3.2, renk: '#9d174d' });
        g4 += `<rect x="8" y="10" width="34" height="31" rx="3" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>` + C.robot(25, 27, 28, { boya: true });
        g4 += yz(50, 17, 'Adı:', { boy: 3.2, hiza: 'start' }) + Z.cizgiSatir(60, 17.5, 50) + yz(50, 30, 'Düğmeleri:', { boy: 3.2, hiza: 'start' });
        g4 += C.okKart('I', 120, 11, 15, { boya: true }) + C.okKart('G', 145, 11, 15, { boya: true });
        // 5 yaş: boy ölçme (Robi 3 küp)
        const kup = 11, ust = 6; let g5 = kart('#7c3aed') + yz(86, 6, 'KİMLİK KARTI', { boy: 3.2, renk: '#5b21b6' });
        for (let i = 0; i < 3; i++) g5 += `<rect x="12" y="${f(ust + 3 + i * kup)}" width="${kup}" height="${kup}" rx="1" fill="#fde68a" stroke="#0f172a" stroke-width=".5"/>`;
        g5 += `<line x1="23" y1="${ust + 3}" x2="52" y2="${ust + 3}" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .8"/><line x1="23" y1="${ust + 3 + 3 * kup}" x2="52" y2="${ust + 3 + 3 * kup}" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .8"/>`;
        { const boy = 33 / 37.5 * 40, s = boy / 40, top = ust + 3; g5 += C.robot(38, top + 21.5 * s, boy, {}); }
        g5 += yz(64, 17, 'Adı:', { boy: 3.2, hiza: 'start' }) + Z.cizgiSatir(74, 17.5, 60) + yz(64, 32, 'Boyu:', { boy: 3.2, hiza: 'start' }) + C.kutu(78, 25.5, 22, 10, { kesik: 1 }) + yz(103, 32, 'küp', { boy: 3.2, hiza: 'start' });
        g5 += yz(146, 29, 'Sen kaç', { boy: 2.6, renk: '#64748b' }) + yz(146, 33, 'küp boyundasın?', { boy: 2.6, renk: '#64748b' }) + em(146, 21, '🧒', 7);
        // 6 yaş: ilk görev — 3 komut (yalnız İLERİ/GERİ)
        const kod6 = ['I', 'I', 'G'], bas6 = [0, 2], yol6 = C.calistir(bas6, kod6);
        kontrol(yol6[2][1] === 0 && yol6[3][1] === 1, 'Robi elmayı alıp sepete dönmeli');
        let g6 = kart('#1e3a8a') + yz(86, 6, 'ROBİ\'NİN İLK GÖREVİ', { boy: 3.2, renk: '#1e3a8a' });
        const hu = 10.6, GX = 14, GY = 9.5;
        g6 += C.izgara({ x: GX, y: GY, sut: 1, sat: 3, hucre: hu, robot: { x: 0, y: 2 } }) + em(GX + hu / 2, GY + hu / 2, '🍎', 7.5) + em(GX + hu / 2, GY + hu * 1.5, '🧺', 7.5);
        g6 += yz(34, 17, '1) Elmayı al', { boy: 3, hiza: 'start' }) + yz(34, 24, '2) Sepete bırak', { boy: 3, hiza: 'start' }) + yz(34, 34, 'Robi 3 komut alacak:', { boy: 2.6, hiza: 'start', renk: '#64748b' });
        [0, 1, 2].forEach(i => { g6 += C.okKart('I', 96 + i * 23, 11, 19, { bos: true }) + yz(105.5 + i * 23, 41.5, String(i + 1), { boy: 2.8, renk: '#94a3b8' }); });
        return [
          B(3, 'Bu Robi! Robi\'yi boya, sonra Robi\'den pile giden yolun üzerinden geç.', 'tanışma · boyama', g3, 'Robi pil ile çalışır; pili bitince durur. Sınıftaki Tale-Bot\'un adı Robi; evde ona selam verip tanıştırın.'),
          B(4, 'Kimlik kartı: Robi\'yi boya; İLERİ (yukarı) okunu yeşile, GERİ (aşağı) okunu kırmızıya boya.', 'renk · sembol', g4, 'İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızıdır. Çocuk Robi\'ye bir lakap da bulsun, siz "Adı" satırına yazın.'),
          B(5, 'Robi kaç küp boyunda? Küpleri say, sayıyı kutuya yaz ya da o kadar nokta koy.', 'ölçme · sayma', g5, 'Cevap: Robi 3 küp boyunda. Evde bloklar ya da kitaplarla çocuğun boyunu "kaç blok?" diye ölçün; sayıyı karşılaştırın.'),
          B(6, 'Robi elmayı alıp sepete bıraksın. Ona 3 komut yaz: her kutuya bir ok çiz.', 'ilk kod · planlama', g6, 'Cevap: İLERİ (yukarı), İLERİ, GERİ (aşağı). Robi önce sepetin üstünden geçer, elmayı alır, bir kare geri döner.')
        ];
      }
    },
    /* 4 · Robotuma Bir Görev */
    {
      baslik: 'Robotuma Bir Görev', emoji: '🛠️', kisa: 'kendi robotunu tasarla', alt: 'Robotlar bir iş için yapılır. Sen de bir robot tasarla ve ona görev ver.',
      olustur() {
        const kesikRobot = (x, y, s) => { const k = s / 30; return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" fill="none" stroke="#64748b" stroke-width="1.1" stroke-dasharray="2 1.6" stroke-linecap="round"><rect x="-8" y="-15" width="16" height="11" rx="2"/><line x1="0" y1="-15" x2="0" y2="-19"/><circle cx="0" cy="-20" r="1.4"/><rect x="-11" y="-3" width="22" height="15" rx="3"/><path d="M-11,1 L-16,7 M11,1 L16,7 M-5,12 L-5,17 M5,12 L5,17"/></g>` + C.basla(x - 8 * s / 30, y - 15 * s / 30, 1.5); };
        const g3 = kesikRobot(50, 24, 40) + `<circle cx="${f(50 - 3.5 * 40 / 30)}" cy="${f(24 - 10 * 40 / 30)}" r="1.4" fill="#0f172a"/><circle cx="${f(50 + 3.5 * 40 / 30)}" cy="${f(24 - 10 * 40 / 30)}" r="1.4" fill="#0f172a"/>` + em(112, 18, '🧸', 13) + halka(112, 18, 9.5) + etk(112, 35, 'oyuncak toplar') + em(148, 18, '🪴', 13) + halka(148, 18, 9.5) + etk(148, 35, 'çiçek sular');
        // 4 yaş: robotun eline ne verelim?
        const rob4 = (x, y) => `<g transform="translate(${f(x)},${f(y)})" stroke="#0f172a" stroke-width=".7" fill="#fff"><rect x="-9" y="-17" width="18" height="12" rx="3"/><circle cx="-3.5" cy="-11" r="1.4" fill="#0f172a"/><circle cx="3.5" cy="-11" r="1.4" fill="#0f172a"/><rect x="-11" y="-4" width="22" height="16" rx="3"/><path d="M11,-1 L19,-6" fill="none" stroke-width="1.6"/><path d="M-11,-1 L-16,5" fill="none" stroke-width="1.6"/><rect x="-8" y="12" width="5" height="6" rx="1"/><rect x="3" y="12" width="5" height="6" rx="1"/></g><circle cx="${f(x + 22)}" cy="${f(y - 10)}" r="6" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
        let g4 = rob4(34, 22) + yz(84, 8, 'Eline ne versin?', { boy: 3, renk: '#64748b' });
        [['🧹', 'süpürge'], ['🪣', 'kova'], ['📦', 'kutu'], ['🔦', 'fener']].forEach((t, i) => { const x = 80 + i * 24; g4 += em(x, 23, t[0], 10) + halka(x, 23, 8) + etk(x, 37, t[1]); });
        // 5 yaş: robotun + 3 adımlı görev
        let g5 = Z.yaziKutusu(3, 2, 48, 40, 'robotum') ;
        [0, 1, 2].forEach(i => { const x = 58 + i * 38; g5 += Z.yaziKutusu(x, 2, 34, 40, (i + 1) + '. adım') + (i < 2 ? `<path d="M${f(x + 34.6)},20 l3.4,2 l-3.4,2Z" fill="#94a3b8"/>` : ''); });
        // 6 yaş: tasarım kâğıdı
        const teker = (x, y) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.4" fill="#334155" stroke="#0f172a" stroke-width=".5"/><circle cx="${f(x)}" cy="${f(y)}" r="1.3" fill="#cbd5e1"/>`;
        let g6 = Z.yaziKutusu(3, 2, 46, 40, 'robotumu çiziyorum');
        const sec = [['Ne ile görür?', [x => em(x, 0, '👁️', 7), x => em(x, 0, '📷', 7)]], ['Nasıl gider?', [x => teker(x, 0), x => em(x, 0, '🦵', 7)]], ['Ne ile tutar?', [x => em(x, 0, '🦾', 7), x => em(x, 0, '🧲', 7)]]];
        sec.forEach((s, i) => { const y = 8 + i * 12.5; g6 += yz(54, y + 1, s[0], { boy: 2.8, hiza: 'start' }); s[1].forEach((fn, j) => { const x = 92 + j * 13; g6 += `<g transform="translate(0,${f(y)})">${fn(x)}</g>` + halka(x, y, 5); }); });
        g6 += yz(122, 9, 'Adı:', { boy: 2.8, hiza: 'start' }) + Z.cizgiSatir(130, 9.5, 38) + yz(122, 22, 'Görevi:', { boy: 2.8, hiza: 'start' }) + Z.cizgiSatir(122, 31, 46) + Z.cizgiSatir(122, 39, 46);
        return [
          B(3, 'Kesik çizgilerin üzerinden geçip robotunu tamamla. Robotun ne yapsın? Birini yuvarla.', 'ince motor · seçim', g3, 'Yeşil noktadan başlasın. Hangi işi seçerse doğrudur; "Robotun oyuncakları nereye toplayacak?" diye sohbeti uzatın.'),
          B(4, 'Robotunun eline ne verelim? Bir eşya seç, yuvarla ve robotun eline çiz.', 'tasarım · araç seçimi', g4, 'Kova seçerse "Robotun ne sular?", süpürge seçerse "Neresi temizlenecek?" diye sorun. Her seçimin bir görevi var.'),
          B(5, 'Kendi robotunu çiz. Görevini 3 adımda anlat: kutulara sırayla çiz.', 'tasarım · adım adım', g5, 'Örnek: 1. çiçeği bul, 2. kovayı doldur, 3. çiçeği sula. Siz adımların altına kısa not yazın; sırayla okuyun.'),
          B(6, 'Robot mühendisisin! Parçaları seç, robotunu çiz; adını ve görevini söyle.', 'mühendislik · planlama', g6, 'Seçimleri gerekçelendirsin: "Neden tekerlek?" Görev satırına siz yazın. Mühendisler önce ihtiyacı, sonra parçayı düşünür.')
        ];
      }
    },
    /* 5 · Bu Yılki Yolculuğumuz */
    {
      baslik: 'Bu Yılki Yolculuğumuz', emoji: '🗺️', kisa: 'yıl haritası, 5 durak', alt: 'Robotik ve Kodlama yolculuğumuzun 5 durağı: sırayla gezeceğiz.',
      olustur() {
        const DUR = [['🧭', 'Yön'], ['🤖', 'Robot'], ['✏️', 'Çizim'], ['📖', 'Hikâye ve Blok'], ['🏅', 'Minik Robotçular']];
        const durak = (x, y, i, r, no) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/>` + em(x, y, DUR[i][0], r * 1.15) + (no ? `<circle cx="${f(x + r * .8)}" cy="${f(y - r * .8)}" r="2.6" fill="#1e293b"/>` + yz(x + r * .8, y - r * .8 + 1.1, String(i + 1), { boy: 3, renk: '#fff' }) : '');
        const yol = d => `<path d="${d}" fill="none" stroke="#fde68a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>` + C.kesik(d, { kalin: 1.3 });
        // 3 yaş: Robi → ilk iki durak
        const d3 = 'M30,30 C55,30 55,14 80,14 S110,30 132,22';
        const g3 = yol(d3) + C.robot(18, 26, 20, {}) + durak(80, 14, 0, 8) + etk(80, 28, 'Yön') + durak(146, 22, 1, 9) + etk(146, 37.5, 'Robot');
        // 4 yaş: 1-2-3 birleştir (dağınık)
        const p4 = [[34, 28], [138, 14], [88, 30]];
        let g4 = p4.map((p, i) => durak(p[0], p[1], i, 7.5, true) + etk(p[0], p[1] + 12.5, DUR[i][1]) + Z.nokta(p[0] + (i === 1 ? -10 : 10), p[1])).join('') + C.robot(10, 12, 15, {});
        // 5 yaş: 5 durak dağınık, 1→5 birleştir
        let g5 = '';
        const kar5 = [0, 2, 1, 4, 3]; // konum sırası soldan: 1,3,2,5,4 numaralı duraklar
        const KON = [[18, 24], [56, 13], [98, 27], [134, 12], [158, 31]];
        kar5.forEach((di, k) => { const [x, y] = KON[k]; g5 += durak(x, y, di, 6.5, true) + etk(x, y + 10.6, DUR[di][1], { boy: 2.5 }); });
        // 6 yaş: durak ↔ etkinlik
        const akt = [
          x => C.okKart('I', x - 4, 26, 8, { yazisiz: true }),
          x => C.robot(x, 31, 11, {}),
          x => `<rect x="${f(x - 4.5)}" y="${f(26)}" width="9" height="9" fill="none" stroke="#7c3aed" stroke-width="1"/>` + `<path d="M${f(x + 4.5)},${f(26)} l2.6,-2.6" stroke="#0f172a" stroke-width=".9"/>`,
          x => Z.blok(x - 7, 27, '#2563eb', '→', 6.5) + Z.blok(x + .5, 27, '#2563eb', '↑', 6.5),
          x => { let q = `<rect x="${f(x - 4.5)}" y="26" width="9" height="9" fill="#fff" stroke="#0f172a" stroke-width=".5"/>`; const m = [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1]; m.forEach((v, i) => { if (v) q += `<rect x="${f(x - 4 + (i % 4) * 2)}" y="${f(26.5 + Math.floor(i / 4) * 2)}" width="2" height="2" fill="#0f172a"/>`; }); return q; }
        ];
        const aktAd = ['ok kartları', 'Tale-Bot', 'robotla kare', 'blok kodu', 'QR ve mat'];
        const perm6 = [3, 0, 4, 1, 2]; // alt sıradaki konum → hangi etkinlik
        let g6 = '';
        DUR.forEach((d, i) => { const x = 18 + i * 34; g6 += durak(x, 7, i, 5.6, true) + etk(x, 15.8, d[1], { boy: 2.5 }) + Z.nokta(x, 18.6); });
        perm6.forEach((ai, k) => { const x = 18 + k * 34; g6 += Z.nokta(x, 25.4) + `<g transform="translate(0,2.6)">${akt[ai](x)}</g>` + etk(x, 41.8, aktAd[ai], { boy: 2.5 }); });
        const cev6 = DUR.map((d, i) => d[1] + '–' + aktAd[i]).join(', ');
        return [
          B(3, 'Robi yolculuğa çıkıyor! Yolun üzerinden geç, durakların yuvarlağını boya.', 'ince motor · tanışma', g3, 'İlk durak "Yön": önümüzü, arkamızı, sağımızı, solumuzu öğreneceğiz. İkinci durakta robotu tanıyacağız.'),
          B(4, 'Durakları sırayla birleştir: 1\'den 2\'ye, 2\'den 3\'e çizgi çek.', 'sıra · sayı', g4, 'Önce Yön, sonra Robot, sonra Çizim durağı. Sayıları parmağıyla göstererek "bir, iki, üç" diye sayın.'),
          B(5, 'Bu yılın haritası: durakları 1\'den 5\'e kadar sırayla birleştir, ilk durağı boya.', 'sıra · harita', g5, 'Sıra: 1 Yön, 2 Robot, 3 Çizim, 4 Hikâye ve Blok, 5 Minik Robotçular. Şu an 1. duraktayız; çocuk onu boyasın.'),
          B(6, 'Hangi durakta ne yapacağız? Her durağı, alttaki etkinlik resmine çizgiyle bağla.', 'eşleştirme · öngörü', g6, cev6 + '. Hangisini merak ediyor?')
        ];
      }
    }
  ]
};

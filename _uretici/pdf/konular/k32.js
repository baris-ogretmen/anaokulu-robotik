/* Konu 32 · Olaylar: düğmeye basınca ne olur? — Sürüm 16 konuya özel kitapçık */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;

/* ---- yerel yardımcılar ---- */
const ADI = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kodMetin = ks => ks.map(k => ADI[k]).join(', ');
const anah = p => p[0] + ',' + p[1];
const etiket = (x, y, t, renk, boy) => yz(x, y, t, { boy: boy || 2.7, renk: renk || '#475569' });
const bosKutu = (x, y, w, h) => `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="${C.f(h)}" rx="1.6" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
const ok = (x1, y, x2) => `<path d="M${C.f(x1)},${C.f(y)} L${C.f(x2 - 1.6)},${C.f(y)}" stroke="#94a3b8" stroke-width=".8"/><path d="M${C.f(x2)},${C.f(y)} l-2.4,-1.6 v3.2z" fill="#94a3b8"/>`;
const nokta = (x, y) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="1.3" fill="#0f172a"/>`;
function dogrula(bas, kom, o) {
  const y = C.calistir(bas, kom), E = new Set((o.engel || []).map(anah));
  y.forEach(p => { if (p[0] < 0 || p[1] < 0 || p[0] >= o.sut || p[1] >= o.sat || E.has(anah(p))) throw new Error('k32 geçersiz yol: ' + kom.join('')); });
  if (o.hedef && anah(y[y.length - 1]) !== anah(o.hedef)) throw new Error('k32 hedefe varmıyor: ' + kom.join(''));
  return y;
}
/* özgün çizimler */
const anahtar = (x, y, s) => `<rect x="${C.f(x - s / 2)}" y="${C.f(y - s * .65)}" width="${C.f(s)}" height="${C.f(s * 1.3)}" rx="${C.f(s * .12)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/><rect x="${C.f(x - s * .2)}" y="${C.f(y - s * .38)}" width="${C.f(s * .4)}" height="${C.f(s * .76)}" rx="${C.f(s * .08)}" fill="#e2e8f0" stroke="#0f172a" stroke-width=".5"/><rect x="${C.f(x - s * .2)}" y="${C.f(y - s * .38)}" width="${C.f(s * .4)}" height="${C.f(s * .34)}" rx="${C.f(s * .08)}" fill="#94a3b8"/>`;
const zilDugme = (x, y, s) => `<rect x="${C.f(x - s * .4)}" y="${C.f(y - s * .65)}" width="${C.f(s * .8)}" height="${C.f(s * 1.3)}" rx="${C.f(s * .3)}" fill="#fff" stroke="#0f172a" stroke-width=".6"/><circle cx="${C.f(x)}" cy="${C.f(y)}" r="${C.f(s * .22)}" fill="#fde68a" stroke="#0f172a" stroke-width=".5"/>`;
const asansorPanel = (x, y, s) => `<rect x="${C.f(x - s * .35)}" y="${C.f(y - s * .6)}" width="${C.f(s * .7)}" height="${C.f(s * 1.2)}" rx="${C.f(s * .1)}" fill="#e2e8f0" stroke="#0f172a" stroke-width=".6"/>` + [-.25, .25].map((d, i) => `<circle cx="${C.f(x)}" cy="${C.f(y + d * s)}" r="${C.f(s * .17)}" fill="#fff" stroke="#0f172a" stroke-width=".5"/><path d="M${C.f(x - s * .08)},${C.f(y + d * s + (i ? -s * .04 : s * .05))} l${C.f(s * .08)},${C.f(i ? s * .09 : -s * .09)} l${C.f(s * .08)},${C.f(i ? -s * .09 : s * .09)}z" fill="#0f172a"/>`).join('');
const kumanda = (x, y, s) => `<rect x="${C.f(x - s * .22)}" y="${C.f(y - s * .65)}" width="${C.f(s * .44)}" height="${C.f(s * 1.3)}" rx="${C.f(s * .14)}" fill="#334155" stroke="#0f172a" stroke-width=".5"/><circle cx="${C.f(x)}" cy="${C.f(y - s * .42)}" r="${C.f(s * .09)}" fill="#ef4444"/>` + [0, 1, 2].map(r => [-1, 1].map(c => `<circle cx="${C.f(x + c * s * .09)}" cy="${C.f(y - s * .12 + r * s * .2)}" r="${C.f(s * .055)}" fill="#cbd5e1"/>`).join('')).join('');
const baslatDugme = (x, y, s) => `<circle cx="${C.f(x)}" cy="${C.f(y)}" r="${C.f(s / 2)}" fill="#f97316" stroke="#0f172a" stroke-width=".6"/><path d="M${C.f(x - s * .14)},${C.f(y - s * .2)} L${C.f(x + s * .22)},${C.f(y)} L${C.f(x - s * .14)},${C.f(y + s * .2)}Z" fill="#fff"/>`;
const duduk = (x, y, s, boya) => `<g transform="translate(${C.f(x)},${C.f(y)}) scale(${C.f(s / 22)})"><path d="M-11,-7 L4,-7 A8,8 0 1 1 -4,1 L-4,-2 L-11,-2 Z" fill="${boya ? '#fff' : '#cbd5e1'}" stroke="#0f172a" stroke-width="1" stroke-linejoin="round"/><rect x="-1.5" y="-7" width="3.4" height="2.4" fill="#0f172a"/><circle cx="4" cy="1" r="3" fill="none" stroke="${boya ? '#94a3b8' : '#64748b'}" stroke-width=".7"/></g>`;
const domino = (x, y, s, aci, boya) => `<g transform="translate(${C.f(x)},${C.f(y)}) rotate(${aci || 0})"><rect x="${C.f(-s * .25)}" y="${C.f(-s)}" width="${C.f(s * .5)}" height="${C.f(s)}" rx="${C.f(s * .06)}" fill="${boya ? '#fff' : '#1e293b'}" stroke="#0f172a" stroke-width=".6"/><line x1="${C.f(-s * .18)}" y1="${C.f(-s * .5)}" x2="${C.f(s * .18)}" y2="${C.f(-s * .5)}" stroke="${boya ? '#0f172a' : '#fff'}" stroke-width=".4"/>${[[0, -.75], [0, -.25]].map(p => `<circle cx="${C.f(p[0] * s)}" cy="${C.f(p[1] * s)}" r="${C.f(s * .05)}" fill="${boya ? '#0f172a' : '#fff'}"/>`).join('')}</g>`;
const levhaDur = (x, y, r) => { let p = ''; for (let i = 0; i < 8; i++) { const a = Math.PI / 8 + i * Math.PI / 4; p += (i ? 'L' : 'M') + C.f(x + r * Math.cos(a)) + ',' + C.f(y + r * Math.sin(a)); } return `<path d="${p}Z" fill="#fff" stroke="#0f172a" stroke-width=".7"/>` + yz(x, y + 1.6, 'DUR', { boy: r * .55 }); };
const kart = (x, y, w, h, bas, renk) => `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="${C.f(h)}" rx="2" fill="#fff" stroke="${renk}" stroke-width=".6"/><rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="5" rx="2" fill="${renk}"/>` + yz(x + w / 2, y + 3.9, bas, { boy: 2.7, renk: '#fff' });

module.exports = {
  kopru: 'BAŞLAT\'a basınca kodun çalıştığını gördük → şimdi olay ile sonucu keşfediyoruz → sırada bayrakla başlayan bloklar var.',
  sayfalar: [
    /* ---------------- 1 · Düğmeye Basınca ---------------- */
    {
      baslik: 'Düğmeye Basınca', emoji: '🔘', kisa: 'düğme ve sonucu', alt: 'Evdeki düğmeler bir olay başlatır: basınca lamba yanar, zil çalar, robot yürür.',
      olustur() {
        /* 3 yaş */
        let g3 = anahtar(18, 11, 11) + yz(27, 12.6, 'lamba düğmesi', { boy: 2.7, hiza: 'start', renk: '#475569' }) + zilDugme(18, 33, 11) + yz(27, 34.6, 'zil düğmesi', { boy: 2.7, hiza: 'start', renk: '#475569' })
          + C.kesik('M54,11 C80,2 108,20 138,11', { kalin: 1.4 }) + C.basla(54, 11, 1.5) + C.kesik('M54,33 C80,42 108,24 138,33', { kalin: 1.4 }) + C.basla(54, 33, 1.5)
          + em(150, 11, '💡', 12) + em(150, 33, '🔔', 12);
        /* 4 yaş: üç düğme, üç sonuç (karışık) */
        const sol = [[asansorPanel, 'asansör düğmesi'], [kumanda, 'kumanda'], [baslatDugme, 'Robi\'nin BAŞLAT\'ı']];
        const sag = [['📺', 'televizyon açılır'], [null, 'Robi yürür'], ['🛗', 'asansör gelir']];
        let g4 = '';
        sol.forEach((s, i) => { const y = 7 + i * 15; g4 += s[0](14, y, 9.5) + yz(24, y + 1, s[1], { boy: 2.8, hiza: 'start' }) + nokta(66, y); });
        sag.forEach((s, j) => { const y = 7 + j * 15; g4 += nokta(110, y) + (s[0] ? em(122, y, s[0], 9) : C.robot(122, y + 1, 11, {})) + yz(130, y + 1, s[1], { boy: 2.8, hiza: 'start' }); });
        /* 5 yaş: önce → olay → sonra */
        const sat = [['🌑', 'karanlık oda', anahtar, 'lambaya basınca'], ['🚪', 'asansör kapısı kapalı', asansorPanel, 'düğmeye basınca'], ['robi', 'Robi duruyor', baslatDugme, 'BAŞLAT\'a basınca']];
        let g5 = etiket(22, 3.6, 'ÖNCE', '#64748b') + etiket(90, 3.6, 'OLAY', '#64748b') + etiket(146, 3.6, 'SONRA', '#64748b');
        sat.forEach((s, i) => {
          const y = 11 + i * 13;
          g5 += (s[0] === 'robi' ? C.robot(10, y + 1, 10, {}) : em(10, y, s[0], 8)) + yz(18, y + 1, s[1], { boy: 2.6, hiza: 'start' })
            + ok(64, y, 76) + s[2](84, y, 8) + yz(91, y + 1, s[3], { boy: 2.6, hiza: 'start' }) + ok(122, y, 132) + bosKutu(134, y - 5.5, 26, 11);
        });
        /* 6 yaş: BAŞLAT'tan önce / sonra */
        const o6 = { sut: 6, sat: 4, bas: [0, 3] }, k6 = ['S', 'S', 'I', 'I', 'S', 'I'];
        const y6 = dogrula(o6.bas, k6, o6), s6 = y6[y6.length - 1];
        const hu = 7.2;
        let g6 = yz(4, 5.5, 'Robi\'ye girilen kod:', { boy: 2.8, hiza: 'start' }) + k6.map((k, i) => C.okKart(k, 38 + i * 8.6, .6, 7.2, { yazisiz: true })).join('')
          + C.izgara({ x: 4, y: 10, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 } }) + etiket(25.6, 42.6, 'BAŞLAT\'tan önce', '#64748b', 2.5)
          + ok(52, 24.4, 58) + baslatDugme(64, 24.4, 9) + ok(70, 24.4, 76)
          + C.izgara({ x: 78, y: 10, sut: 6, sat: 4, hucre: hu }) + etiket(99.6, 42.6, 'BAŞLAT\'tan sonra', '#64748b', 2.5)
          + C.robot(150, 22, 16, { ifade: 'sas' }) + etiket(150, 38, 'Ben neredeyim?', '#64748b');
        return [
          B(3, 'Düğmeye basınca ne olur? Düğmeden sonucuna giden kesik çizginin üzerinden geç.', 'olay · neden-sonuç', g3, 'Lamba düğmesine basınca ışık yanar, zil düğmesine basınca zil çalar. Evde birlikte düğme avına çıkın.'),
          B(4, 'Hangi düğme neyi başlatır? Her düğmeyi sonucuyla eşleştir: noktaları birleştir.', 'olay · eşleştirme', g4, 'Cevap: asansör düğmesi–asansör gelir, kumanda–televizyon açılır, BAŞLAT–Robi yürür. Robi de BAŞLAT olayını bekler.'),
          B(5, 'Önce ne vardı, düğmeye basınca ne oldu? SONRA kutusuna olanı çiz.', 'tahmin · önce-sonra', g5, 'Örnek: oda aydınlanır, asansör kapısı açılır, Robi yürür. Olay (basmak) olmadan sonuç gelmez; bunu konuşun.'),
          B(6, 'Kodu oku. BAŞLAT\'a basılınca Robi nereye gider? İkinci ızgarada durduğu kareye çiz.', 'kod okuma · olay', g6, 'Kod: ' + kodMetin(k6) + ' (İLERİ = yukarı). Robi ' + (s6[0] + 1) + '. sütun, üstten ' + (s6[1] + 1) + '. satırda durur. BAŞLAT\'a basılmasa hiç kıpırdamaz.')
        ];
      }
    },
    /* ---------------- 2 · Neden–Sonuç Eşleşmesi ---------------- */
    {
      baslik: 'Neden–Sonuç Eşleşmesi', emoji: '🔗', kisa: 'olay kartı, sonuç kartı', alt: 'Her olayın bir sonucu vardır; olay kartını sonuç kartıyla eşleştiririz.',
      olustur() {
        /* 3 yaş: kesişen iki yol */
        let g3 = em(18, 11, '🌧️', 12) + etiket(18, 21.5, 'yağmur yağınca') + em(18, 31, '💨', 11) + etiket(18, 41.5, 'rüzgâr esince')
          + C.kesik('M30,11 C80,11 90,33 138,33', { kalin: 1.3 }) + C.basla(30, 11, 1.5) + C.kesik('M30,31 C80,31 90,11 138,11', { kalin: 1.3 }) + C.basla(30, 31, 1.5)
          + em(152, 11, '🪁', 12) + etiket(152, 21.5, 'uçurtma uçar') + em(152, 33, '☂️', 12) + etiket(152, 43, 'şemsiye açılır');
        /* 4 yaş: numaralı olay kartları, boş kutulu sonuç kartları */
        const olay = [['⏰', 'alarm çalınca'], ['⚽', 'topa vurunca'], ['💧', 'çiçeği sulayınca']];
        const sonuc = [['🌷', 'çiçek büyür'], ['🥱', 'uyanırız'], ['🥅', 'top kaleye gider']];
        let g4 = '';
        olay.forEach((o, i) => { const x = 3 + i * 26; g4 += kart(x, 2, 24, 40, 'OLAY ' + (i + 1), '#ea580c') + em(x + 12, 18, o[0], 11) + etiket(x + 12, 33, o[1], '#0f172a', 2.5); });
        sonuc.forEach((o, i) => { const x = 89 + i * 27; g4 += kart(x, 2, 25, 40, 'SONUÇ', '#0d9488') + em(x + 12.5, 16, o[0], 10) + etiket(x + 12.5, 28, o[1], '#0f172a', 2.5) + bosKutu(x + 8.5, 31.5, 8, 8); });
        g4 += ok(80, 22, 87);
        /* 5 yaş: dört olay, dört sonuç */
        const sol5 = [['🧊', 'buzu güneşe koyunca'], ['🎈', 'balonu şişirince'], [null, 'BAŞLAT\'a basınca'], ['🔦', 'fenerin düğmesine basınca']];
        const sag5 = [['✨', 'ışık yanar'], ['💧', 'buz erir'], ['🤖', 'Robi yürür'], ['🫧', 'balon büyür']];
        let g5 = '';
        sol5.forEach((s, i) => { const y = 5.5 + i * 11; g5 += (s[0] ? em(10, y, s[0], 8) : baslatDugme(10, y, 7.5)) + yz(17, y + 1, s[1], { boy: 2.7, hiza: 'start' }) + nokta(72, y); });
        sag5.forEach((s, j) => { const y = 5.5 + j * 11; g5 += nokta(112, y) + (s[1] === 'Robi yürür' ? C.robot(122, y + .6, 9, {}) : em(122, y, s[0], 8)) + yz(130, y + 1, s[1], { boy: 2.7, hiza: 'start' }); });
        /* 6 yaş: sonuçtan nedene */
        const s6 = [['🔔', 'kapı zili çaldı'], ['🍦', 'dondurma eridi'], ['robi', 'Robi yürümeye başladı']];
        let g6 = '';
        s6.forEach((s, i) => {
          const x = 3 + i * 57;
          g6 += kart(x, 2, 25, 40, 'NEDEN?', '#ea580c') + yz(x + 12.5, 38.5, 'çiz', { boy: 2.5, renk: '#cbd5e1' }) + ok(x + 26, 22, x + 31)
            + kart(x + 31, 2, 23, 40, 'SONUÇ', '#0d9488') + (s[0] === 'robi' ? C.robot(x + 42.5, 19, 14, {}) : em(x + 42.5, 18, s[0], 11)) + etiket(x + 42.5, 33, s[1].split(' ').slice(0, 2).join(' '), '#0f172a', 2.5) + etiket(x + 42.5, 37, s[1].split(' ').slice(2).join(' '), '#0f172a', 2.5);
        });
        return [
          B(3, 'Ne olunca ne olur? Her kesik çizginin üzerinden geç, sonucu bul.', 'neden-sonuç · ince motor', g3, 'Yağmur yağınca şemsiye açılır, rüzgâr esince uçurtma uçar. Çizgiler çaprazlanır; parmakla takip etsin.'),
          B(4, 'Her SONUÇ kartının kutusuna, onu başlatan olayın numarasını yaz.', 'neden-sonuç · eşleştirme', g4, 'Cevap: çiçek büyür–3, uyanırız–1, top kaleye gider–2. Numara yazamıyorsa o kadar nokta koysun.'),
          B(5, 'Dört olay, dört sonuç! Her olayı sonucuyla eşleştir: noktaları birleştir.', 'neden-sonuç · eşleştirme', g5, 'Cevap: buz–erir, balon–büyür, BAŞLAT–Robi yürür, fener–ışık yanar. "Ne oldu da bu oldu?" diye sorun.'),
          B(6, 'Sonuçlar belli, nedenler kayıp! Her sonucun NEDEN kartına onu başlatan olayı çiz.', 'ters düşünme · neden', g6, 'Örnek: biri zile bastı; güneş ısıttı; BAŞLAT\'a basıldı. Mantıklı her neden doğrudur; "Başka ne olabilir?" diye sorun.')
        ];
      }
    },
    /* ---------------- 3 · Düdük Çalınca ---------------- */
    {
      baslik: 'Düdük Çalınca', emoji: '📣', kisa: 'işarete göre hareket', alt: 'Bir işaret (ses) bir olaydır: düdük çalınca, alkış duyunca ne yapacağımızı biliriz.',
      olustur() {
        /* 3 yaş: boyama */
        let g3 = duduk(32, 23, 34, true) + etiket(32, 42, 'düdük') + ok(56, 23, 74) + levhaDur(96, 22, 17) + etiket(96, 42.5, 'dur!') + em(140, 22, '🧍', 22);
        /* 4 yaş: işaret dizisi, her işaret için doğru hareketi yuvarla */
        const lej = [['duduk', 'dur', '🧍'], ['👏', 'dans et', '🕺'], ['🥁', 'yürü', '🚶']];
        let g4 = `<rect x="2" y="2" width="44" height="40" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + etiket(24, 7, 'Kural', '#0f172a');
        lej.forEach((l, i) => { const y = 15 + i * 10.5; g4 += (l[0] === 'duduk' ? duduk(10, y, 9) : em(10, y, l[0], 7)) + yz(17, y + 1, '=', { boy: 3 }) + em(25, y, l[2], 7) + yz(30, y + 1, l[1], { boy: 2.7, hiza: 'start' }); });
        const sira4 = [[1, ['🧍', '🕺']], [2, ['🚶', '🧍']], [0, ['🧍', '🚶']]];
        sira4.forEach(([li, sec], i) => { const x = 66 + i * 36; const l = lej[li]; g4 += (l[0] === 'duduk' ? duduk(x, 10, 12) : em(x, 10, l[0], 10)) + sec.map((e, j) => em(x - 7 + j * 14, 31, e, 9) + `<circle cx="${x - 7 + j * 14}" cy="31" r="6" fill="none" stroke="#cbd5e1" stroke-width=".4" stroke-dasharray="1 .7"/>`).join('') + etiket(x, 42, (i + 1) + '. işaret', '#94a3b8', 2.5); });
        /* 5 yaş: işaretle kodlama */
        const o5 = { sut: 5, sat: 4, bas: [0, 3], hedef: [2, 0] }, sin5 = ['d', 'd', 'a', 'a', 'd'], k5 = sin5.map(s => s === 'd' ? 'I' : 'S');
        dogrula(o5.bas, k5, o5);
        const hu = 9.6;
        let g5 = C.izgara({ x: 4, y: 2.8, sut: 5, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, hedef: { x: 2, y: 0, ikon: 'yildiz' } })
          + `<rect x="58" y="2" width="44" height="18" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + duduk(65, 8, 8) + yz(71, 9, '=', { boy: 3 }) + C.okKart('I', 75, 4.4, 7, { yazisiz: true }) + etiket(91, 9.2, 'İLERİ', '#0f172a', 2.5)
          + em(65, 16, '👏', 6.5) + yz(71, 17, '=', { boy: 3 }) + C.okKart('S', 75, 12.6, 7, { yazisiz: true }) + etiket(91, 17.4, 'SAĞ', '#0f172a', 2.5)
          + yz(108, 12, 'Bu sesler duyuldu:', { boy: 2.8, hiza: 'start' }) + sin5.map((s, i) => { const x = 66 + i * 20; return `<rect x="${x - 8}" y="24" width="16" height="15" rx="3" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>` + (s === 'd' ? duduk(x, 31.5, 11) : em(x, 31.5, '👏', 9)) + etiket(x, 43, String(i + 1), '#94a3b8', 2.5); }).join('');
        /* 6 yaş: dört işaret, robot nereye varır */
        const o6 = { sut: 6, sat: 4, bas: [0, 3] }, sin6 = ['a', 'a', 'a', 'd', 'd', 'd', 'z', 't'];
        const harita = { d: 'I', a: 'S', t: 'L', z: 'G' }, k6 = sin6.map(s => harita[s]);
        const y6 = dogrula(o6.bas, k6, o6), son6 = y6[y6.length - 1];
        if (anah(son6) !== '2,1') throw new Error('k32 s4/6 varış');
        const esy = [{ x: 2, y: 1, ikon: 'elma' }, { x: 4, y: 0, ikon: 'kalp' }, { x: 1, y: 2, ikon: 'yildiz' }];
        esy.forEach(e => { if (y6.slice(0, -1).some(p => p[0] === e.x && p[1] === e.y)) throw new Error('k32 s4/6 yol eşyanın üstünden geçiyor'); });
        const isr = s => s === 'd' ? duduk(0, 0, 8) : em(0, 0, { a: '👏', t: '🥁', z: '🔔' }[s], 6.4);
        let g6 = C.izgara({ x: 4, y: 2.8, sut: 6, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, ikonlar: esy });
        g6 += `<rect x="66" y="1.5" width="102" height="13" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>`;
        [['d', 'I'], ['a', 'S'], ['t', 'L'], ['z', 'G']].forEach(([s, k], i) => { const x = 72 + i * 25; g6 += `<g transform="translate(${x},8)">${isr(s)}</g>` + yz(x + 5.5, 9, '=', { boy: 3 }) + C.okKart(k, x + 8.5, 4.2, 7.6, { yazisiz: true }); });
        sin6.forEach((s, i) => { const x = 72 + i * 12.4; g6 += `<rect x="${x - 5.6}" y="18" width="11.2" height="11" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".5"/><g transform="translate(${x},23.5)">${isr(s)}</g>`; });
        g6 += yz(66, 38, 'Robi hangi eşyaya vardı?', { boy: 2.9, hiza: 'start' }) + C.ikon('elma', 128, 36.5, 7) + C.ikon('kalp', 142, 36.5, 7) + C.ikon('yildiz', 156, 36.5, 7);
        return [
          B(3, 'Düdük çalınca dururuz! Düdüğü ve DUR levhasını boya; düdük sesinde heykel ol.', 'işaret · boyama', g3, 'Evde "düdük" yerine ıslık ya da kaşık sesi kullanın. Ses gelince durmak, robotun bir olayı beklemesine benzer.'),
          B(4, 'Kurala bak! Her işaretin altındaki iki hareketten doğru olanı yuvarlak içine al.', 'işaret · kural', g4, 'Cevap: 1. alkış–dans et, 2. davul–yürü, 3. düdük–dur. Sonra evde aynı oyunu sesle oynayın.'),
          B(5, 'Her düdük İLERİ (yukarı), her alkış SAĞ demek. Sesleri sırayla izle, Robi\'nin yolunu çiz.', 'işaret · kodlama', g5, 'Sesler: düdük, düdük, alkış, alkış, düdük = İLERİ, İLERİ, SAĞ, SAĞ, İLERİ (İLERİ = yukarı). Robi yıldıza varır.'),
          B(6, 'Dört ses, dört komut! Sesleri sırayla izle. Robi hangi eşyaya vardı? O eşyayı yuvarla.', 'işaret · kod takibi', g6, 'Kod: SAĞ, SAĞ, SAĞ, İLERİ (yukarı), İLERİ, İLERİ, GERİ (aşağı), SOL. Cevap: elma.')
        ];
      }
    },
    /* ---------------- 4 · Olay Zinciri ---------------- */
    {
      baslik: 'Olay Zinciri', emoji: '⛓️', kisa: 'biri olunca öteki', alt: 'Bir olay başka bir olayı başlatır: domino taşları gibi zincir kurulur.',
      olustur() {
        /* 3 yaş: domino boyama */
        let g3 = em(14, 30, '👉', 12);
        [0, 1, 2, 3].forEach(i => { const x = 40 + i * 26; g3 += domino(x, 38, 30, i * 8, true) + etiket(x - 6, 43.5, String(i + 1), '#94a3b8'); });
        g3 += em(156, 26, '💥', 11);
        /* 4 yaş: sırala */
        const k4 = [['kale', 'kule yıkılır', 2], ['⚽', 'top yuvarlanır', 1], ['🐈', 'kedi kaçar', 3]];
        let g4 = '';
        k4.forEach((k, i) => { const x = 6 + i * 56; g4 += `<rect x="${x}" y="2" width="50" height="40" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + (k[0] === 'kale' ? C.ikon('kale', x + 25, 15, 14) : em(x + 25, 15, k[0], 13)) + etiket(x + 25, 29, k[1], '#0f172a', 2.8) + bosKutu(x + 20, 32, 10, 8.5); });
        /* 5 yaş: eksik halka */
        const z5 = [[(x, y) => baslatDugme(x, y, 11), 'BAŞLAT\'a basılır'], [(x, y) => C.robot(x, y + 1, 13, {}), 'Robi yürür'], [null, '?'], [(x, y) => C.ikon('kale', x, y, 14), 'kule yıkılır']];
        let g5 = '';
        z5.forEach((z, i) => { const x = 4 + i * 42.5; g5 += (z[0] ? `<rect x="${x}" y="3" width="36" height="38" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + z[0](x + 18, 17) + etiket(x + 18, 35, z[1], '#0f172a', 2.6) : bosKutu(x, 3, 36, 38) + yz(x + 18, 25, '?', { boy: 9, renk: '#cbd5e1' })) + (i < 3 ? ok(x + 37, 22, x + 42) : ''); });
        /* 6 yaş: Robi ilk dominoyu devirsin */
        const o6 = { sut: 7, sat: 4, bas: [0, 3], hedef: [4, 1], engel: [[1, 2], [2, 0], [3, 3]] };
        const k6 = ['S', 'S', 'I', 'I', 'S', 'S']; dogrula(o6.bas, k6, o6);
        const hu = 9.6, X = 4, Y = 2.8;
        let g6 = C.izgara({ x: X, y: Y, sut: 7, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, engeller: o6.engel.map((p, i) => ({ x: p[0], y: p[1], ikon: i === 1 ? 'agac' : 'tas' })) });
        [4, 5, 6].forEach(c => { g6 += domino(X + c * hu + hu / 2, Y + 2 * hu - 1, 7.5, 0, false); });
        g6 += em(X + 6 * hu + hu / 2, Y + 2.5 * hu + 1, '🔔', 6.5);
        g6 += yz(76, 7, 'İlk dominoya giden kod:', { boy: 2.9, hiza: 'start' }) + [0, 1, 2, 3, 4, 5].map(i => C.okKart('I', 76 + i * 12.4, 10, 10.6, { bos: true, yazisiz: true })).join('') + C.okKart('B', 76 + 6 * 12.4, 10, 10.6, { yazisiz: true })
          + yz(76, 31, 'Zincir:', { boy: 2.9, hiza: 'start' }) + baslatDugme(96, 30, 6) + ok(100, 30, 105) + C.robot(109, 30.6, 7, {}) + ok(113, 30, 118) + domino(121, 34, 7) + domino(125, 34, 7) + domino(129, 34, 7) + ok(132, 30, 137) + em(142, 30, '🔔', 6.4) + etiket(122, 41.5, 'Kaç olay var?', '#64748b') + bosKutu(140, 37, 9, 6.5);
        return [
          B(3, 'İlk taşa dokununca hepsi sırayla düşer! Domino taşlarını 1, 2, 3, 4 sırasıyla boya.', 'sıra · neden-sonuç', g3, 'Evde kitap ya da tahta bloklarla domino dizin. "İlk taş düşünce ne oldu?" diye sorun: hepsi sırayla düştü.'),
          B(4, 'Olaylar karıştı! Önce ne oldu, sonra ne oldu? Kutulara 1, 2, 3 yaz.', 'olay sırası · neden-sonuç', g4, 'Cevap: top yuvarlanır 1, kule yıkılır 2, kedi kaçar 3. Her olay bir sonrakini başlatır: buna olay zinciri denir.'),
          B(5, 'Zincirin bir halkası kayıp! Robi yürüdü, kule yıkıldı. Arada ne oldu? Boş kutuya çiz.', 'olay zinciri · çıkarım', g5, 'Örnek: Robi kuleye çarptı. Mantıklı her ara olay doğrudur. "Robi yürümeseydi kule yıkılır mıydı?" diye sorun.'),
          B(6, 'Robi ilk dominoyu itsin, zincir zili çalsın! Taşlara çarpmadan dominoya giden kodu yaz.', 'kodlama · olay zinciri', g6, 'Bir cevap: SAĞ, SAĞ, İLERİ (yukarı), İLERİ, SAĞ, SAĞ, BAŞLAT; 6 adımlık başka yollar da doğru. Zincirde 6 olay var.')
        ];
      }
    },
    /* ---------------- 5 · Benim Olay Kartlarım ---------------- */
    {
      baslik: 'Benim Olay Kartlarım', emoji: '🃏', kisa: 'kendi olay–sonuç kartın', alt: 'Bu kez olayı da sonucu da çocuk icat ediyor; kartlarla aileye oyun kuruyor.',
      olustur() {
        /* 3 yaş */
        let g3 = `<circle cx="30" cy="22" r="15" fill="#fff" stroke="#0f172a" stroke-width=".8"/><circle cx="30" cy="22" r="10" fill="#fff" stroke="#0f172a" stroke-width=".6" stroke-dasharray="1.4 1"/>` + etiket(30, 42, 'düğmem')
          + ok(52, 22, 70) + [['🔔', 'zil'], ['🎵', 'müzik'], ['💡', 'ışık']].map((e, i) => { const x = 92 + i * 28; return em(x, 19, e[0], 12) + `<circle cx="${x}" cy="19" r="10" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>` + etiket(x, 36, e[1]); }).join('');
        /* 4 yaş */
        let g4 = '';
        [['👏', 'Alkışlayınca'], ['🥁', 'Davula vurunca']].forEach((e, i) => { const x = 4 + i * 85; g4 += kart(x, 2, 28, 40, 'OLAY', '#ea580c') + em(x + 14, 20, e[0], 12) + etiket(x + 14, 35, e[1], '#0f172a', 2.6) + ok(x + 30, 22, x + 36) + kart(x + 37, 2, 42, 40, 'SONUÇ', '#0d9488') + yz(x + 58, 38, 'ne olur? çiz', { boy: 2.5, renk: '#cbd5e1' }); });
        /* 5 yaş: kesilecek kartlar */
        let g5 = '';
        [0, 1, 2].forEach(i => { const x = 3 + i * 56; g5 += kart(x + 1, 3, 24, 34, 'OLAY', '#ea580c') + C.kesik(`M${x},2 h26 v36 h-26 Z`, { kalin: .45, renk: '#64748b' }) + kart(x + 29, 3, 24, 34, 'SONUÇ', '#0d9488') + C.kesik(`M${x + 28},2 h26 v36 h-26 Z`, { kalin: .45, renk: '#64748b' }); });
        g5 += em(8, 41.5, '✂️', 5.6) + yz(13, 42.6, 'Kes, çiz, karıştır; aileyle eşini bulma oyunu oyna.', { boy: 2.6, hiza: 'start', renk: '#475569' });
        /* 6 yaş: Robi için olay kuralları */
        let g6 = '';
        [0, 1].forEach(i => { const y = 3 + i * 20; g6 += bosKutu(4, y, 22, 17) + etiket(15, y + 15, 'olay', '#cbd5e1', 2.5) + yz(29, y + 10, 'olunca Robi:', { boy: 2.9, hiza: 'start' }) + [0, 1, 2, 3].map(j => C.okKart('I', 60 + j * 13.4, y + 2.5, 11.4, { bos: true, yazisiz: true })).join('') + C.okKart('B', 60 + 4 * 13.4, y + 2.5, 11.4, { yazisiz: true }); });
        g6 += `<rect x="134" y="3" width="34" height="37" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + etiket(151, 9, 'Örnek olay:', '#0f172a') + em(142, 17, '👏', 7) + em(160, 17, '🔔', 7) + em(142, 28, '🥁', 7) + em(160, 28, '🎵', 7) + etiket(151, 37.5, 'alkış, zil…', '#64748b');
        return [
          B(3, 'Kendi düğmeni boya! Ona basınca ne olsun? Seçtiğin resmin etrafındaki yuvarlağı boya.', 'tasarım · seçim', g3, 'Seçimini sorun: "Düğmene basınca zil mi çalsın, müzik mi?" Kendi olayını seçmek, kodlamanın ilk adımıdır.'),
          B(4, 'Alkışlayınca ve davula vurunca ne olsun? SONUÇ kartlarına kendi fikrini çiz.', 'olay · hayal gücü', g4, 'Her fikir doğrudur: "Alkışlayınca kuşlar uçar" gibi. Sonra birlikte deneyin: alkışlayın, o da çizdiğini canlandırsın.'),
          B(5, 'Üç OLAY ve üç SONUÇ kartı çiz, kes. Kartları karıştır; ailen doğru eşleri bulsun.', 'olay–sonuç · oyun', g5, 'Makası bir büyük kullansın. Kartları kapalı dizip eşleri bulmaya çalışın; eşini bulan, "neden" diye açıklasın.'),
          B(6, 'Robi için iki olay kuralı yaz: olayı çiz, olay olunca Robi\'nin kodunu kartlara çiz.', 'olay kuralı · kodlama', g6, 'Örnek: alkış olunca İLERİ (yukarı), İLERİ, SAĞ. Sonra olayı yapın; o robot olup kodu yürüsün. Kurallar karışmasın.')
        ];
      }
    }
  ]
};

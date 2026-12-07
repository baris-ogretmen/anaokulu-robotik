/* Konu 12 · Hata nerede? — Sürüm 16 konuya özel kitapçık */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;

/* ---- yerel yardımcılar ---- */
const ADI = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL', B: 'BAŞLAT' };
const kodMetin = ks => ks.map(k => ADI[k]).join(', ');
const K4 = ['I', 'G', 'L', 'S'];
const anah = p => p[0] + ',' + p[1];
const etiket = (x, y, t, renk) => yz(x, y, t, { boy: 2.7, renk: renk || '#475569' });
const bosKutu = (x, y, w, h) => `<rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="${C.f(h)}" rx="1.6" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
/* kodu çalıştır: ızgara dışı / engel → null */
function yurut(bas, kom, o) {
  let [x, y] = bas; const E = new Set((o.engel || []).map(anah));
  for (const c of kom) { x += C.YON[c].dx; y += C.YON[c].dy; if (x < 0 || y < 0 || x >= o.sut || y >= o.sat || E.has(x + ',' + y)) return null; }
  return [x, y];
}
const varir = (bas, kom, o) => { const s = yurut(bas, kom, o); return !!s && anah(s) === anah(o.hedef); };
/* tek kart değiştirerek düzeltmeler */
function tekDuzeltme(bas, kom, o) { const f = []; kom.forEach((c, i) => K4.forEach(n => { if (n === c) return; const k = kom.slice(); k[i] = n; if (varir(bas, k, o)) f.push([i, n]); })); return f; }
function ciftDuzeltme(bas, kom, o) { const f = []; for (let i = 0; i < kom.length; i++) for (let j = i + 1; j < kom.length; j++) K4.forEach(a => K4.forEach(b => { if (a === kom[i] || b === kom[j]) return; const k = kom.slice(); k[i] = a; k[j] = b; if (varir(bas, k, o)) f.push([i, a, j, b]); })); return f; }
function eksikDoldur(bas, kom, o) { const ix = kom.map((c, i) => c === '?' ? i : -1).filter(i => i >= 0), r = []; (function g(j, k) { if (j === ix.length) { if (varir(bas, k, o)) r.push(k.slice()); return; } K4.forEach(n => { k[ix[j]] = n; g(j + 1, k); }); })(0, kom.slice()); return r; }
function eklemeler(bas, kom, o) { const s = new Set(); for (let i = 0; i <= kom.length; i++) K4.forEach(n => { const k = kom.slice(); k.splice(i, 0, n); if (varir(bas, k, o)) s.add(k.join('')); }); return [...s]; }
const sart = (k, m) => { if (!k) throw new Error('k12: ' + m); };
/* ızgara + kod şeridi */
function izg(o) {
  return C.izgara({ x: o.x == null ? 4 : o.x, y: o.y == null ? 2.8 : o.y, sut: o.sut, sat: o.sat, hucre: o.hu || 9.6, robot: { x: o.bas[0], y: o.bas[1] }, engeller: (o.engel || []).map((p, i) => ({ x: p[0], y: p[1], ikon: (o.engelIkon || [])[i] || 'tas' })), hedef: o.hedef ? { x: o.hedef[0], y: o.hedef[1], ikon: o.ikon || 'sandik' } : null, yol: o.yol || [] });
}
function serit(kom, x, y, boy, ara, o) {
  o = o || {}; let g = '';
  kom.forEach((k, i) => { const xx = x + i * (boy + ara); g += k === '?' ? C.okKart('I', xx, y, boy, { bos: true, yazisiz: true }) : C.okKart(k, xx, y, boy, { yazisiz: true }); if (o.numara) g += yz(xx + boy / 2, y + boy + 3.4, String(i + 1), { boy: 2.6, renk: '#64748b' }); });
  return g;
}
const carpi = (x, y, s) => `<path d="M${C.f(x - s)},${C.f(y - s)} L${C.f(x + s)},${C.f(y + s)} M${C.f(x + s)},${C.f(y - s)} L${C.f(x - s)},${C.f(y + s)}" stroke="#7c3aed" stroke-width="${C.f(s * .32)}" stroke-linecap="round"/>`;
const balon = (x, y, w, h, kuyrukX, kuyrukY) => `<path d="M${C.f(kuyrukX)},${C.f(kuyrukY)} L${C.f(x + w * .3)},${C.f(y + h)} L${C.f(x + w * .45)},${C.f(y + h)}Z" fill="#fff" stroke="#94a3b8" stroke-width=".5"/><rect x="${C.f(x)}" y="${C.f(y)}" width="${C.f(w)}" height="${C.f(h)}" rx="${C.f(h * .45)}" fill="#fff" stroke="#94a3b8" stroke-width=".5"/>`;

module.exports = {
  kopru: 'Engelden dolaşan kodlar yazdık → şimdi yanlış gideni bulup düzeltiyoruz → sırada olaylar ve tekrar var.',
  sayfalar: [
    /* ---------------- 1 · Yanlış Kartı Bul ---------------- */
    {
      baslik: 'Yanlış Kartı Bul', emoji: '🔎', kisa: 'yolu bozan kartı işaretle', alt: 'Robi yanlış yere gidiyorsa suç Robi\'de değil, koddadır: yolu bozan kartı buluruz.',
      olustur() {
        /* 3 yaş: iki sahne, ikişer kart */
        let g3 = C.robot(16, 33, 15, {}) + C.ikon('elma', 16, 9, 12) + C.kesik('M16,22 L16,16', { kalin: 1 })
          + C.okKart('I', 30, 9, 15, {}) + C.okKart('G', 50, 9, 15, {})
          + `<line x1="86" y1="3" x2="86" y2="41" stroke="#e2e8f0" stroke-width=".5"/>`
          + C.robot(100, 26, 15, {}) + C.ikon('elma', 124, 26, 12) + C.kesik('M108,26 L116,26', { kalin: 1 })
          + C.okKart('S', 134, 9, 15, {}) + C.okKart('I', 152, 9, 15, {});
        /* 4 yaş */
        const o4 = { sut: 4, sat: 3, bas: [0, 2], hedef: [2, 1], engel: [[1, 2]] }, h4 = ['I', 'I', 'S'];
        sart(!varir(o4.bas, h4, o4), 's2/4 hatalı kod varmamalı'); const f4 = tekDuzeltme(o4.bas, h4, o4); sart(f4.length === 1 && f4[0][0] === 1 && f4[0][1] === 'S', 's2/4 tek düzeltme');
        let g4 = izg(Object.assign({ x: 6, y: 3, hu: 12.5, ikon: 'sandik' }, o4)) + serit(h4, 68, 8, 17, 4, { numara: true }) + balon(124, 3, 44, 10, 146, 20) + yz(146, 9.6, 'Neden gidemedim?', { boy: 2.8, renk: '#475569' }) + C.robot(150, 31, 16, { ifade: 'sas' });
        /* 5 yaş */
        const o5 = { sut: 6, sat: 4, bas: [0, 3], hedef: [3, 3], engel: [[1, 3], [5, 0], [1, 0]] }, h5 = ['I', 'I', 'S', 'S', 'G'];
        sart(!varir(o5.bas, h5, o5), 's2/5'); const f5 = tekDuzeltme(o5.bas, h5, o5); sart(f5.length === 1, 's2/5 tek düzeltme');
        let g5 = izg(Object.assign({ ikon: 'kupa', engelIkon: ['tas', 'agac', 'tas'] }, o5)) + yz(72, 8, 'Robi\'nin kodu:', { boy: 3, hiza: 'start' }) + serit(h5, 72, 12, 14, 3, { numara: true });
        /* 6 yaş: iki hata */
        const o6 = { sut: 7, sat: 4, bas: [0, 3], hedef: [4, 0], engel: [[3, 2], [6, 1], [5, 0], [5, 2]] }, h6 = ['I', 'S', 'L', 'S', 'I', 'L', 'S'];
        sart(!varir(o6.bas, h6, o6) && tekDuzeltme(o6.bas, h6, o6).length === 0, 's2/6 tek düzeltme olmamalı'); const f6 = ciftDuzeltme(o6.bas, h6, o6); sart(f6.length === 1, 's2/6 iki hata tek çözüm');
        let g6 = izg(Object.assign({ ikon: 'yildiz', engelIkon: ['tas', 'agac', 'tas', 'tas'] }, o6)) + yz(78, 7, 'Bu kodda 2 hata var:', { boy: 3, hiza: 'start' }) + serit(h6, 78, 11, 11, 1.6, { numara: true })
          + yz(78, 36, 'Hatalı kartlar:', { boy: 2.9, hiza: 'start' }) + bosKutu(104, 31, 10, 7.5) + bosKutu(117, 31, 10, 7.5) + etiket(140, 36.5, '(numaralarını yaz)', '#94a3b8');
        const c6 = f6[0];
        return [
          B(3, 'Robi elmaya gidecek. Her resimde yanlış kartı bul, üzerine çarpı koy.', 'hata bulma · yön', g3, 'Elma yukarıdaysa İLERİ (yukarı) doğrudur, GERİ (aşağı) yanlış. Elma sağdaysa SAĞ doğru, İLERİ yanlış.'),
          B(4, 'Robi sandığa gidemedi. Kodda bir kart yanlış: onu bul, üzerine çarpı koy.', 'hata ayıklama · kod okuma', g4, 'Cevap: 2. kart. İLERİ (yukarı) değil SAĞ olmalı. 1. kart SAĞ olsaydı Robi taşa çarpardı. Parmakla yürütün.'),
          B(5, 'Kupaya giden kodda bir kart yanlış. Parmağınla yürüt, yanlış kartı bul, çarpı koy.', 'hata ayıklama · takip', g5, 'Cevap: ' + (f5[0][0] + 1) + '. kart. İLERİ (yukarı) yerine ' + ADI[f5[0][1]] + ' olmalı. Doğru kod: İLERİ, SAĞ, SAĞ, SAĞ, GERİ (aşağı).'),
          B(6, 'Robi yıldıza gidemiyor: kodda iki yanlış kart var. İkisini bul, numaralarını yaz.', 'hata ayıklama · sistemli arama', g6, 'Cevap: ' + (c6[0] + 1) + '. kart ' + ADI[c6[1]] + ', ' + (c6[2] + 1) + '. kart ' + ADI[c6[3]] + ' olmalı (İLERİ = yukarı). Kart kart yürütüp ilk şaşırdığı yerde durun.')
        ];
      }
    },
    /* ---------------- 2 · Robi Şaşırdı ---------------- */
    {
      baslik: 'Robi Şaşırdı', emoji: '😵‍💫', kisa: 'gittiği yer, gitmesi gereken', alt: 'Robi\'nin gittiği yer ile gitmesi gereken yeri karşılaştırınca hatayı görürüz.',
      olustur() {
        /* 3 yaş */
        let g3 = C.robot(22, 28, 22, { ifade: 'sas' }) + balon(32, 2, 26, 15, 30, 18) + C.ikon('elma', 45, 9.5, 11)
          + C.kesik('M34,30 C60,30 80,12 120,10', { kalin: 1.3 }) + C.basla(34, 30, 1.5) + em(132, 10, '🍌', 12)
          + `<circle cx="132" cy="34" r="8.5" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>` + C.ikon('elma', 132, 34, 12);
        /* 4 yaş */
        const bas4 = [0, 2], k4 = ['I', 'S', 'S'], hed4 = [3, 1];
        const s4 = yurut(bas4, k4, { sut: 5, sat: 3 }); sart(s4 && anah(s4) === '2,1' && anah(s4) !== anah(hed4), 's3/4');
        let g4 = izg({ x: 6, y: 3, hu: 12.5, sut: 5, sat: 3, bas: bas4, hedef: hed4, ikon: 'bayrak' }) + serit(k4, 80, 4, 15, 3)
          + yz(80, 30, 'Robi bayrağa vardı mı?', { boy: 2.9, hiza: 'start' }) + em(140, 28.5, '😀', 8) + em(156, 28.5, '😟', 8)
          + `<circle cx="140" cy="28.5" r="5.4" fill="none" stroke="#cbd5e1" stroke-width=".4"/><circle cx="156" cy="28.5" r="5.4" fill="none" stroke="#cbd5e1" stroke-width=".4"/>` + etiket(140, 38.5, 'evet') + etiket(156, 38.5, 'hayır');
        /* 5 yaş */
        const o5 = { sut: 6, sat: 4, bas: [0, 3], hedef: [2, 0], engel: [[1, 0]] }, k5 = ['I', 'S', 'S', 'I', 'S'];
        const s5 = yurut(o5.bas, k5, o5); sart(s5 && anah(s5) === '3,1', 's3/5 varış');
        const d5 = tekDuzeltme(o5.bas, k5, o5); sart(d5.length === 1 && d5[0][0] === 4 && d5[0][1] === 'I', 's3/5 düzeltme');
        let g5 = izg(Object.assign({ ikon: 'kalp', engelIkon: ['agac'] }, o5)) + yz(72, 7, 'Robi\'nin kodu:', { boy: 3, hiza: 'start' }) + serit(k5, 72, 10, 13, 2.5, { numara: true })
          + `<rect x="72" y="32" width="8" height="2.4" rx="1" fill="#f97316"/>` + yz(83, 34.3, 'gittiği yol', { boy: 2.7, hiza: 'start', renk: '#475569' }) + `<rect x="118" y="32" width="8" height="2.4" rx="1" fill="#16a34a"/>` + yz(129, 34.3, 'gitmesi gereken', { boy: 2.7, hiza: 'start', renk: '#475569' });
        /* 6 yaş: kaç kare uzakta, hangi kartlar eklenmeli */
        const o6 = { sut: 6, sat: 4, bas: [0, 3], hedef: [5, 0] }, k6 = ['I', 'I', 'S', 'S', 'I', 'S'];
        const s6 = yurut(o6.bas, k6, o6); sart(s6 && anah(s6) === '3,0', 's3/6');
        sart(varir(o6.bas, k6.concat(['S', 'S']), o6), 's3/6 ek');
        let g6 = izg(Object.assign({ ikon: 'hediye' }, o6)) + serit(k6, 70, 4, 11, 1.6) + C.okKart('I', 70 + 6 * 12.6, 4, 11, { bos: true, yazisiz: true }) + C.okKart('I', 70 + 7 * 12.6, 4, 11, { bos: true, yazisiz: true })
          + etiket(70 + 6.5 * 12.6 + 5.5, 19, 'ekle', '#7c3aed')
          + yz(70, 30, 'Robi hediyeden kaç kare uzakta durdu?', { boy: 2.9, hiza: 'start' }) + bosKutu(70, 32.5, 12, 8) + yz(84, 38, 'kare', { boy: 2.8, hiza: 'start', renk: '#64748b' });
        return [
          B(3, 'Robi elmayı istiyordu ama muza gitti! Elmayı yuvarla, Robi\'den elmaya yol çiz.', 'hedef · karşılaştırma', g3, 'Düşünce balonu Robi\'nin hedefidir. "Robi nereye gitti, nereye gitmeliydi?" diye sorun: muza gitti, elmaya gitmeliydi.'),
          B(4, 'Kodu parmağınla yürüt. Robi\'nin durduğu kareye çarpı koy. Bayrağa vardı mı?', 'kod okuma · kontrol', g4, 'Kod: İLERİ (yukarı), SAĞ, SAĞ. Robi bayrağın bir kare solunda durur: hayır, varamadı. Bir SAĞ daha gerekir.'),
          B(5, 'Robi\'nin gittiği yolu turuncu, kalbe gitmesi gereken yolu yeşil kalemle çiz.', 'karşılaştırma · hata yeri', g5, 'Robi kalbin sağ altında durur. İki yol 5. kartta ayrılır: SAĞ yerine İLERİ (yukarı) olmalıydı.'),
          B(6, 'Robi erken durdu! Kaç kare uzakta? Hediyeye varması için eklenecek kartları çiz.', 'hata düzeltme · ekleme', g6, 'Cevap: 2 kare uzakta. Sona SAĞ, SAĞ eklenir (İLERİ = yukarı). Kodu baştan yazmak yerine eksik kısmı eklemek de bir düzeltmedir.')
        ];
      }
    },
    /* ---------------- 3 · Kartı Değiştir, Düzelt ---------------- */
    {
      baslik: 'Kartı Değiştir, Düzelt', emoji: '🔧', kisa: 'yanlışın yerine doğrusu', alt: 'Hatayı bulmak yarım iş; doğru kartı koyup yeniden denemek işi bitirir.',
      olustur() {
        /* 3 yaş */
        let g3 = C.robot(20, 31, 20, {}) + C.ikon('elma', 20, 7, 11) + C.kesik('M20,18 L20,13', { kalin: 1 })
          + C.okKart('S', 40, 7, 18, {}) + carpi(49, 16, 8) + etiket(49, 39, 'yanlış', '#7c3aed')
          + yz(82, 19, 'Doğrusu', { boy: 3, renk: '#475569' }) + yz(82, 24, 'hangisi?', { boy: 3, renk: '#475569' })
          + C.okKart('I', 104, 7, 18, { boya: true }) + C.okKart('G', 132, 7, 18, { boya: true });
        /* 4 yaş: işaretli kart */
        const o4 = { sut: 4, sat: 3, bas: [0, 0], hedef: [2, 1] }, k4 = ['S', 'I', 'S'];
        sart(!varir(o4.bas, k4, o4), 's4/4'); const sec4 = K4.filter(n => { const k = k4.slice(); k[1] = n; return varir(o4.bas, k, o4); }); sart(sec4.length === 1 && sec4[0] === 'G', 's4/4 tek kart');
        let g4 = izg(Object.assign({ x: 6, y: 3, hu: 12.5, ikon: 'anahtar' }, o4)) + serit(k4, 72, 3, 15, 4)
          + `<ellipse cx="${72 + 19 + 7.5}" cy="10.5" rx="10.5" ry="10.5" fill="none" stroke="#7c3aed" stroke-width=".8" stroke-dasharray="1.6 1"/>`
          + C.okKart('I', 72 + 19, 23, 15, { bos: true, yazisiz: true }) + etiket(72 + 19 + 7.5, 42.3, 'doğrusu') + C.robot(150, 22, 16, {});
        /* 5 yaş: işaretsiz */
        const o5 = { sut: 6, sat: 4, bas: [0, 3], hedef: [3, 1], engel: [[3, 0], [0, 0], [3, 3]] }, k5 = ['I', 'S', 'S', 'G', 'S'];
        sart(!varir(o5.bas, k5, o5), 's4/5'); const f5 = tekDuzeltme(o5.bas, k5, o5); sart(f5.length === 1 && f5[0][0] === 3 && f5[0][1] === 'I', 's4/5 düzeltme');
        let g5 = izg(Object.assign({ ikon: 'anahtar', engelIkon: ['tas', 'agac', 'tas'] }, o5)) + serit(k5, 72, 3, 13, 2.6, { numara: true })
          + [0, 1, 2, 3, 4].map(i => C.okKart('I', 72 + i * 15.6, 22, 13, { bos: true, yazisiz: true })).join('');
        /* 6 yaş: yanlış kart + eksik BAŞLAT */
        const o6 = { sut: 7, sat: 4, bas: [0, 3], hedef: [3, 0], engel: [[6, 2], [5, 1], [2, 0]] }, k6 = ['I', 'S', 'I', 'S', 'G', 'I'];
        sart(!varir(o6.bas, k6, o6), 's4/6'); const f6 = tekDuzeltme(o6.bas, k6, o6); sart(f6.length === 1 && f6[0][0] === 4 && f6[0][1] === 'S', 's4/6 düzeltme');
        let g6 = izg(Object.assign({ ikon: 'sandik', engelIkon: ['agac', 'tas', 'tas'] }, o6)) + yz(76, 6.5, 'Kodda 2 sorun var:', { boy: 3, hiza: 'start' }) + serit(k6, 76, 9, 11, 1.6, { numara: true }) + C.okKart('I', 76 + 6 * 12.6, 9, 11, { bos: true, yazisiz: true }) + etiket(76 + 6 * 12.6 + 5.5, 23.4, '?', '#7c3aed')
          + yz(76, 31, 'Doğru kod:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2, 3, 4, 5, 6].map(i => C.okKart('I', 76 + i * 12.6, 33, 9, { bos: true, yazisiz: true })).join('');
        return [
          B(3, 'Robi elmaya gidecek ama kart yanlış. Doğru kartı bul ve kendi rengine boya.', 'düzeltme · renk', g3, 'Elma yukarıda: doğru kart İLERİ (yukarı), yeşile boyanır. GERİ (aşağı) kartı Robi\'yi elmadan uzaklaştırır.'),
          B(4, 'Yuvarlaktaki kart yanlış. Altındaki boş karta doğru oku çiz, kodu yeniden yürüt.', 'düzeltme · kodlama', g4, 'Cevap: GERİ (aşağı). Doğru kod: SAĞ, GERİ, SAĞ. İLERİ (yukarı) Robi\'yi matın dışına çıkarırdı.'),
          B(5, 'Anahtara giden kodda bir kart yanlış. Yanlış kartın altına doğru kartı çiz.', 'hata ayıklama · düzeltme', g5, 'Cevap: 4. kart. GERİ (aşağı) yerine İLERİ (yukarı) olmalı. Doğru kod: İLERİ, SAĞ, SAĞ, İLERİ, SAĞ.'),
          B(6, 'Kodda iki sorun var: bir kart yanlış, bir kart eksik. Bul ve doğru kodu baştan yaz.', 'hata ayıklama · tam kod', g6, '5. kart GERİ (aşağı) değil SAĞ olmalı; sonda BAŞLAT eksik. Doğru kod: İLERİ, SAĞ, İLERİ, SAĞ, SAĞ, İLERİ, BAŞLAT (İLERİ = yukarı).')
        ];
      }
    },
    /* ---------------- 4 · Eksik Kart Avı ---------------- */
    {
      baslik: 'Eksik Kart Avı', emoji: '🧩', kisa: 'eksik adımı tamamla', alt: 'Bazen hata yanlış kart değil, unutulan karttır: eksik adımı bulup yerine koyarız.',
      olustur() {
        /* 3 yaş: tekerlek izleri */
        const iz = (x, y, bos) => bos ? `<rect x="${C.f(x - 4)}" y="${C.f(y - 6)}" width="8" height="12" rx="2.5" fill="#fff" stroke="#94a3b8" stroke-width=".6" stroke-dasharray="1.2 .8"/>` : `<rect x="${C.f(x - 4)}" y="${C.f(y - 6)}" width="8" height="12" rx="2.5" fill="#94a3b8"/>` + [-3, 0, 3].map(d => `<line x1="${C.f(x - 3)}" y1="${C.f(y + d)}" x2="${C.f(x + 3)}" y2="${C.f(y + d)}" stroke="#fff" stroke-width=".8"/>`).join('');
        let g3 = C.robot(16, 24, 22, {});
        [38, 56, 74, 92, 110, 128].forEach((x, i) => { g3 += iz(x, 16, i === 3) + iz(x, 32, i === 3); });
        g3 += C.ikon('pil', 156, 24, 18);
        /* 4 yaş: tek boşluk */
        const o4 = { sut: 4, sat: 3, bas: [0, 2], hedef: [1, 0] }, k4 = ['I', '?', 'S'];
        const d4 = eksikDoldur(o4.bas, k4, o4); sart(d4.length === 1 && d4[0][1] === 'I', 's5/4');
        let g4 = izg(Object.assign({ x: 6, y: 3, hu: 12.5, ikon: 'pil' }, o4)) + serit(k4, 72, 6, 17, 4) + balon(126, 3, 40, 10, 146, 20) + yz(146, 9.6, 'Hangi kart?', { boy: 2.8, renk: '#475569' }) + C.robot(150, 31, 16, {});
        /* 5 yaş: iki boşluk */
        const o5 = { sut: 6, sat: 4, bas: [0, 3], hedef: [3, 1], engel: [[2, 1], [2, 3]] }, k5 = ['?', 'S', 'S', 'S', '?'];
        const d5 = eksikDoldur(o5.bas, k5, o5); sart(d5.length === 1 && d5[0].join('') === 'ISSSI', 's5/5');
        let g5 = izg(Object.assign({ ikon: 'pil', engelIkon: ['tas', 'agac'] }, o5)) + yz(72, 8, 'İki kart eksik:', { boy: 3, hiza: 'start' }) + serit(k5, 72, 12, 14, 3, { numara: true });
        /* 6 yaş: yeri belli olmayan eksik kart */
        const o6 = { sut: 7, sat: 4, bas: [0, 3], hedef: [3, 2], engel: [[4, 0], [5, 2], [0, 2]] }, k6 = ['I', 'I', 'S', 'S', 'G'];
        sart(!varir(o6.bas, k6, o6), 's5/6'); const e6 = eklemeler(o6.bas, k6, o6); sart(e6.length === 1 && e6[0] === 'SIISSG', 's5/6 tek ekleme');
        let g6 = izg(Object.assign({ ikon: 'pil', engelIkon: ['tas', 'tas', 'agac'] }, o6)) + yz(76, 7, 'Bir kart eksik. Nereye?', { boy: 3, hiza: 'start' })
          + serit(k6, 80, 14, 12, 4) + [0, 1, 2, 3, 4, 5].map(i => `<path d="M${C.f(78 + i * 16)},12 v14" stroke="#c4b5fd" stroke-width=".5" stroke-dasharray="1 .8"/>`).join('')
          + yz(76, 36, 'Eksik kart:', { boy: 2.9, hiza: 'start' }) + C.okKart('I', 96, 30, 10, { bos: true, yazisiz: true }) + C.robot(150, 36, 10, {});
        return [
          B(3, 'Robi\'nin izlerinde boşluk var! Eksik izleri çiz, sonra pile kadar parmağınla git.', 'eksik parça · dikkat', g3, 'Eksik izler 4. sırada. Kodda da bir adım unutulunca Robi hedefe varamaz; bunu "eksik adım" diye konuşun.'),
          B(4, 'Kodda bir kart eksik. Robi pile varsın diye boş karta hangi ok gelmeli? Çiz.', 'eksik adım · kodlama', g4, 'Cevap: İLERİ (yukarı). Tam kod: İLERİ, İLERİ, SAĞ. Parmakla yürütüp kontrol etsin.'),
          B(5, 'İki kart eksik! Taşa ve ağaca çarpmadan pile gitmesi için boş kartlara okları çiz.', 'eksik adım · planlama', g5, 'Cevap: 1. kart İLERİ (yukarı), 5. kart İLERİ. Tam kod: İLERİ, SAĞ, SAĞ, SAĞ, İLERİ. 1. kart SAĞ olsaydı Robi ağaca çarpardı.'),
          B(6, 'Bir kart unutulmuş, yeri belli değil. Eksik kartın gireceği çizgiyi yuvarla, kartı çiz.', 'hata ayıklama · ekleme', g6, 'Cevap: en başa SAĞ eklenir. Tam kod: SAĞ, İLERİ (yukarı), İLERİ, SAĞ, SAĞ, GERİ (aşağı). İLERİ ile başlarsa Robi ağaca çarpar.')
        ];
      }
    },
    /* ---------------- 5 · Bilerek Hata Oyunu ---------------- */
    {
      baslik: 'Bilerek Hata Oyunu', emoji: '🙃', kisa: 'aile hata yapar, sen bul', alt: 'Aileyle: büyükler bilerek hata yapar, çocuk yakalar. Hata yapmak öğrenmenin parçasıdır.',
      olustur() {
        /* 3 yaş: söylenen–yapılan */
        const ciftler = [['👋', '👋', 'el salla'], ['👏', '🙌', 'alkışla'], ['🙌', '🙌', 'eller yukarı']];
        let g3 = '';
        ciftler.forEach((c, i) => {
          const x = 4 + i * 56.5;
          g3 += `<rect x="${x}" y="2" width="53" height="40" rx="3" fill="#fff" stroke="#e2e8f0" stroke-width=".5"/>` + etiket(x + 13, 8, 'Ailen dedi:', '#64748b') + etiket(x + 37, 8, 'Yaptı:', '#64748b')
            + balon(x + 3, 11, 20, 14, x + 8, 28) + em(x + 13, 18, c[0], 9) + em(x + 37, 19, c[1], 11)
            + yz(x + 13, 33, c[2], { boy: 2.7 }) + `<circle cx="${x + 37}" cy="35" r="4.4" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1 .7"/>`;
        });
        /* 4 yaş: kesilecek HATA / DOĞRU levhaları */
        const levha = (x, renk, yazi, emo) => `<rect x="${x + 13}" y="30" width="6" height="12" rx="1.5" fill="#fff" stroke="#0f172a" stroke-width=".5"/><circle cx="${x + 16}" cy="17" r="14" fill="${renk}" stroke="#0f172a" stroke-width=".6"/>` + em(x + 16, 13, emo, 10) + yz(x + 16, 26.5, yazi, { boy: 4.2, renk: '#fff' })
          + C.kesik(`M${x + 12},30 L${x + 12},43 L${x + 20},43 L${x + 20},30 A15.5,15.5 0 1 0 ${x + 12},30`, { kalin: .5, renk: '#64748b' });
        let g4 = levha(14, '#7c3aed', 'HATA!', '❗') + levha(58, '#0d9488', 'DOĞRU', '👍') + em(103, 38, '✂️', 7)
          + `<rect x="108" y="5" width="60" height="34" rx="3" fill="#f8fafc" stroke="#e2e8f0" stroke-width=".5"/>` + yz(138, 12, 'Oyun:', { boy: 3 }) + yz(138, 19, 'Ailen bir ok kartı', { boy: 2.7, renk: '#475569' }) + yz(138, 24, 'gösterip hareket eder.', { boy: 2.7, renk: '#475569' }) + yz(138, 31, 'Yanlışsa HATA!', { boy: 2.7, renk: '#7c3aed' }) + yz(138, 36, 'Doğruysa DOĞRU!', { boy: 2.7, renk: '#0d9488' });
        /* 5 yaş: aile robotu, tur tablosu */
        const k5 = ['I', 'I', 'S', 'G'];
        let g5 = yz(4, 6, 'Ailenin kodu:', { boy: 2.9, hiza: 'start' }) + serit(k5, 4, 9, 13, 2.5, { numara: true }) + em(8, 36, '🧑', 8) + yz(14, 37.2, '= robot', { boy: 2.8, hiza: 'start', renk: '#475569' });
        g5 += yz(80, 6, 'Tur', { boy: 2.8 }) + yz(110, 6, 'Hatalı kart no.', { boy: 2.8 }) + yz(150, 6, 'Buldum mu?', { boy: 2.8 });
        [1, 2, 3].forEach((n, i) => { const y = 9 + i * 11.5; g5 += `<line x1="72" y1="${y}" x2="168" y2="${y}" stroke="#e2e8f0" stroke-width=".4"/>` + yz(80, y + 7.4, n + '.', { boy: 3.2 }) + bosKutu(104, y + 1.8, 12, 8) + C.ikon('yildiz', 150, y + 5.6, 8.5, { boya: true }); });
        /* 6 yaş: kendi hatalı kodunu yap */
        const o6 = { sut: 5, sat: 3, bas: [0, 2], hedef: [3, 0] };
        let g6 = izg(Object.assign({ x: 4, y: 4, hu: 12, ikon: 'kupa' }, o6))
          + yz(70, 7, 'Doğru kod:', { boy: 2.9, hiza: 'start' }) + [0, 1, 2, 3, 4].map(i => C.okKart('I', 104 + i * 12, 2, 10, { bos: true, yazisiz: true })).join('')
          + yz(70, 21, 'Hatalı kod:', { boy: 2.9, hiza: 'start' }) + [0, 1, 2, 3, 4].map(i => C.okKart('I', 104 + i * 12, 16, 10, { bos: true, yazisiz: true })).join('')
          + yz(70, 36, 'Ailem hatayı buldu mu?', { boy: 2.9, hiza: 'start' }) + `<circle cx="124" cy="35" r="3.6" fill="#fff" stroke="#0d9488" stroke-width=".6"/>` + yz(124, 36.3, '✓', { boy: 3.6, renk: '#0d9488' }) + `<circle cx="134" cy="35" r="3.6" fill="#fff" stroke="#7c3aed" stroke-width=".6"/>` + yz(134, 36.3, '✗', { boy: 3.6, renk: '#7c3aed' })
          + C.robot(158, 33, 12, {});
        return [
          B(3, 'Ailen ne dedi, ne yaptı? Doğru yaptıysa yuvarlağa gülen yüz, yanlışsa çarpı çiz.', 'dikkat · eşleştirme', g3, 'Kâğıtta 2. resimde hata var: "alkışla" dendi, eller kaldırıldı. Evde siz de bilerek yanlış yapın; hatayı o yakalasın.'),
          B(4, 'Levhaları kes. Ailen yanlış hareket edince HATA!, doğru edince DOĞRU levhasını kaldır.', 'hata yakalama · oyun', g4, 'Makası bir büyük kullansın. Önce doğru, sonra bilerek yanlış hareket edin; levhayı kaldırınca "Neden?" diye sorun.'),
          B(5, 'Ailen robot olup bir kartı bilerek yanlış yürüsün. Hangi kartta hata yaptı? Yaz.', 'kod takibi · hata bulma', g5, 'Kartları sırayla yürüyün; her turda başka bir kartta bilerek hata yapın. İLERİ (yukarı) = öne, GERİ (aşağı) = arkaya.'),
          B(6, 'Sıra sende! Kupaya giden doğru kodu yaz, bir kartını bilerek değiştir; ailen bulsun.', 'hata tasarlama · kodlama', g6, 'Doğru kod örneği: İLERİ (yukarı), İLERİ, SAĞ, SAĞ, SAĞ. Hatayı kendisi tasarlayınca kodun nasıl bozulduğunu daha iyi görür.')
        ];
      }
    }
  ]
};

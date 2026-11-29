/* Sayfa 6 · Robot Atölyesi — aileyle ekransız: kes, yapıştır, tasarla, oyna (el becerisi + yaratıcılık) */
'use strict';

/* Robotun yapabileceği işler (5 yaş tasarım seçenekleri) */
const IS = {
  elma: 'meyve toplasın', ev: 'evi toplasın', yildiz: 'yıldız saysın', cicek: 'çiçek sulasın', pil: 'pil taşısın', kale: 'kale yapsın',
  kalp: 'yardım etsin', top: 'top getirsin', araba: 'araba yıkasın', agac: 'ağaç diksin', bulut: 'yağmur ölçsün', gunes: 'güneşte şarj olsun',
  balik: 'balık beslesin', kus: 'kuşa yem versin', kupa: 'yarışsın', hediye: 'hediye getirsin', dondurma: 'dondurma yapsın', roket: 'uzaya gitsin',
  kitap: 'kitap getirsin', sapka: 'gösteri yapsın', kopek: 'köpek gezdirsin', kedi: 'kedi beslesin', piyon: 'satranç oynasın', at: 'satranç oynasın',
  tas: 'taş taşısın', bayrak: 'bayrak taşısın', anahtar: 'kapı açsın', sandik: 'hazine bulsun', havuc: 'havuç eksin', tavsan: 'tavşana baksın'
};
const SENLIK_IS = { sapka: 'şapka taksın', bayrak: 'bayrak sallasın', kupa: 'kupa taşısın', kalp: 'kalp dağıtsın', yildiz: 'yıldız taksın', hediye: 'hediye versin', roket: 'roket olsun', cicek: 'çiçek versin' };

module.exports = {
  baslik: 'Robot Atölyesi', emoji: '✂️',
  alt: k => k.no >= 26 ? 'Şenlik atölyesi · aileyle kes, süsle, tasarla, göster' : 'Ekransız aile atölyesi · kes, yapıştır, tasarla, sonra birlikte oyna',
  olustur(k, { C, r, yasKomut }) {
    const W = 172, H = 44, T = k.tema, f = C.f, out = [];
    const senlik = k.no >= 26;
    const BASLAT = k.no >= 9;

    /* ---------- kendi yardımcılarım ---------- */
    const makas = (x, y, s) => {
      const q = s / 10;
      return `<g transform="translate(${f(x)},${f(y)}) scale(${f(q)})"><rect x="-4.6" y="-3.6" width="10.6" height="7.2" fill="#fff"/>` +
        `<line x1="-1.4" y1="-1.6" x2="5.4" y2="1.5" stroke="#0f172a" stroke-width=".9" stroke-linecap="round"/><line x1="-1.4" y1="1.6" x2="5.4" y2="-1.5" stroke="#0f172a" stroke-width=".9" stroke-linecap="round"/>` +
        `<circle cx="-2.8" cy="-2.2" r="1.6" fill="#fff" stroke="#0f172a" stroke-width=".7"/><circle cx="-2.8" cy="2.2" r="1.6" fill="#fff" stroke="#0f172a" stroke-width=".7"/></g>`;
    };
    const kesCer = (x, y, w, h, mk) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="1.4" fill="none" stroke="#334155" stroke-width=".42" stroke-dasharray="1.5 1.1"/>` + (mk === false ? '' : makas(x + 4.2, y, 4.6));
    const t = (x, y, s, o) => C.yazi(x, y, s, o);
    const cizgi = (x1, y, x2) => `<line x1="${f(x1)}" y1="${f(y)}" x2="${f(x2)}" y2="${f(y)}" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .8"/>`;
    const renkNokta = (x, y, c, rr) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(rr || 1.8)}" fill="${C.YON[c].renk}" stroke="#0f172a" stroke-width=".3"/>`;
    const adlar = ks => ks.map(c => C.YON[c].ad).join(', ');
    const beden = ['yon', 'sagsol', 'robot', 'donus', 'sira'].includes(k.odak);
    const dongu6 = k.no >= 13 || ['kare', 'desen', 'dongu', 'tekrar', 'dans'].includes(k.odak);

    /* ============ 3 YAŞ ============ */
    {
      const yk = yasKomut(3); let g = '';
      if (beden && !senlik) {
        /* Hareket kartları: ebeveyn keser, çocuk Robi'yi boyar; kart gösterilince o hareketi yapar */
        const hareket = { I: '1 adım öne', G: '1 adım geri', S: 'sağa 1 adım', L: 'sola 1 adım' };
        yk.forEach((c, i) => {
          const X = 3 + i * 56, Y = 2, w = 52, h = 40;
          g += kesCer(X, Y, w, h);
          g += C.okKart(c, X + 4, Y + 6, 17, {});
          g += C.robot(X + 37, Y + 19, 25, { boya: true });
          g += t(X + 37, Y + 37, hareket[c], { boy: 3.6, font: 'Baloo 2' });
        });
        const X = 118;
        g += C.ikon(T[0], X + 26, 14, 20, { boya: true });
        g += t(X + 26, 31, 'Oyuncağını yere koy,', { boy: 3, kalin: 700 });
        g += t(X + 26, 35.5, 'kartlarla ona yürü!', { boy: 3, kalin: 700 });
        g += `<path d="M${X + 6},40 h40" stroke="#cbd5e1" stroke-width=".5"/>` + [0, 1, 2, 3].map(j => `<rect x="${f(X + 6 + j * 10)}" y="38.5" width="10" height="3" fill="none" stroke="#94a3b8" stroke-width=".35"/>`).join('');
        const not = c => ({ I: 'yeşil İLERİ = öne', G: 'kırmızı GERİ = geriye', S: 'mavi SAĞ = sağa', L: 'sarı SOL = sola' }[c]);
        out.push({ yas: 3, yonerge: 'Kartlardaki Robi\'yi boya! Kartı görünce sen de Robi gibi o yöne bir adım at.', beceri: 'beden · yön', icerik: C.svg(W, H, g),
          veliNotu: `Kartları siz kesin. Kartı gösterin, çocuk o yöne bir adım atsın (${yk.map(not).join(', ')}). Sonra rolleri değişin.` });
      } else {
        /* Robi boyama + düğmeler Tale-Bot renklerinde + konu ikonu */
        g += C.robot(30, 25, 40, { boya: true });
        if (senlik) g += C.ikon('sapka', 30, 1.8 + 3, 13, { boya: true });
        // düğme ipucu: üç düğme (yeşil, sarı, kırmızı)
        const ip = [['I', 'yeşil'], ['L', 'sarı'], ['G', 'kırmızı']];
        g += t(62, 7, 'Düğmeler:', { boy: 3, hiza: 'start', kalin: 700, renk: '#475569' });
        ip.forEach((p, i) => { g += renkNokta(64, 12 + i * 6, p[0], 2) + t(67.5, 13.2 + i * 6, p[1], { boy: 3, hiza: 'start', kalin: 700 }); });
        yk.forEach((c, i) => {
          const X = 86 + i * 20, s = 15;
          g += C.okKart(c, X, 9, s, { boya: true }) + renkNokta(X + s - 1, 9 + 1, c, 2.2);
        });
        g += C.ikon(senlik ? 'kupa' : T[0], 148, 22, 32, { boya: true });
        const ikAd = C.IKON_TR[senlik ? 'kupa' : T[0]];
        out.push({ yas: 3, yonerge: senlik ? 'Şenlik Robi\'sini, şapkasını, oklarını ve kupayı boya!' : `Robi'yi boya! Düğmelerini ve oklarını renklerine, ${ikAd} resmini de istediğin gibi boya.`, beceri: 'boyama · renk', icerik: C.svg(W, H, g),
          veliNotu: `Okların köşesindeki renk nokta ipucudur: ${yk.map(c => C.YON[c].ad + ' ' + ({ I: 'yeşil', G: 'kırmızı', S: 'mavi', L: 'sarı' }[c])).join(', ')}. Boyarken rengin adını birlikte söyleyin.` });
      }
    }

    /* ============ 4 YAŞ: kes + yapıştır ============ */
    {
      const yk = yasKomut(4); let g = '';
      const kartBoy = 9.6, kw = 14, kh = 16.4;
      const kartlariCiz = (liste) => {
        let s = '';
        liste.forEach((c, i) => { const X = 2 + (i % 3) * (kw + 1.4), Y = 4 + Math.floor(i / 3) * (kh + 2.6); s += kesCer(X, Y, kw, kh, i === 0) + C.okKart(c, X + (kw - kartBoy) / 2, Y + 1.8, kartBoy, {}); });
        s += t(24.6, 43.3, 'kes ✂ yapıştır', { boy: 2.6, renk: '#64748b', kalin: 700 });
        return s;
      };
      const tamamla = (gerekli) => { const l = gerekli.slice(); while (l.length < 6) l.push(r.sec(yk)); return r.karistir(l); };

      if (['desen', 'dongu', 'dans'].includes(k.odak)) {
        /* Desen şeridi: tekrar eden ok desenini kartlarla tamamla */
        const a = r.sec(yk), b = r.sec(yk.filter(c => c !== a));
        const kalip = k.seviye >= 5 ? [a, a, b] : [a, b];
        const dizi = []; for (let i = 0; i < 8; i++) dizi.push(kalip[i % kalip.length]);
        const bosN = 2, cevap = dizi.slice(8 - bosN);
        g += kartlariCiz(tamamla(cevap));
        const sx = 50, s = 11.2, ara = 13.4;
        g += t(sx, 8, k.odak === 'dans' ? 'Robi\'nin dans adımları:' : 'Deseni devam ettir:', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
        dizi.forEach((c, i) => {
          const X = sx + i * ara, Y = 13;
          if (i < 8 - bosN) g += C.okKart(c, X, Y, s, {});
          else g += C.okKart(c, X, Y, s, { bos: true }) + t(X + s / 2, Y + s * .7, '?', { boy: 5, renk: '#cbd5e1' });
        });
        g += C.robot(sx + 8 * ara + 4, 22, 14, { ifade: 'gul' });
        g += t(sx, 38.5, 'Desen her seferinde aynı sırayla tekrar eder.', { boy: 2.7, renk: '#64748b', kalin: 700, hiza: 'start' });
        out.push({ yas: 4, yonerge: 'Okları kes! Desen nasıl devam ediyor? Doğru iki kartı soru işaretli kutulara yapıştır.', beceri: 'desen · el becerisi', icerik: C.svg(W, H, g),
          veliNotu: `Cevap: ${adlar(cevap)}. Kesmeyi çocuk yapsın (güvenli makas); yapıştırınca deseni birlikte "${kalip.map(c => C.YON[c].ad).join('-')}" diye okuyun.` });
      } else {
        /* Mini yol: kartları kes, Robi'yi hedefe götüren sırayla yapıştır */
        const sut = 4, sat = 3, hu = 10.4, gx = 52, gy = 5;
        const n = (yk.includes('S') || yk.includes('L')) ? (k.seviye >= 2 ? 3 : 2) : sat - 1;
        let y = null, bas;
        for (let d = 0; d < 80 && !y; d++) { bas = [r.int(0, sut - 1), sat - 1]; y = C.yolUret(r, { sut, sat, bas, uzunluk: n, yonler: yk, duzTercih: .4 }); }
        const son = y.yol[y.yol.length - 1];
        const kontrol = C.calistir(bas, y.komut).pop(); if (kontrol[0] !== son[0] || kontrol[1] !== son[1]) throw new Error('p6 4 yaş yol hatalı');
        const hedefIkon = senlik ? 'kupa' : T[1 % T.length];
        const gerekli = y.komut.slice(); if (BASLAT) gerekli.push('B');
        g += kartlariCiz(tamamla(gerekli));
        g += C.izgara({ x: gx, y: gy, sut, sat, hucre: hu, yol: y.yol, robot: { x: bas[0], y: bas[1] }, hedef: { x: son[0], y: son[1], ikon: hedefIkon } });
        const sx = gx + sut * hu + 6, s = 10.4;
        g += t(sx, 6.5, senlik ? 'Şenlik yolunun kodu:' : 'Robi\'nin kodu:', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
        gerekli.forEach((c, i) => {
          const X = sx + i * (s + 2.6), Y = 10.5;
          g += C.okKart(c, X, Y, s, { bos: true }) + t(X + s / 2, Y + s * .68, c === 'B' ? '▶' : String(i + 1), { boy: 4, renk: c === 'B' ? '#fdba74' : '#cbd5e1' });
          if (i < gerekli.length - 1) g += `<path d="M${f(X + s + .6)},${f(Y + s * .64)} l1.4,0" stroke="#94a3b8" stroke-width=".5"/>`;
        });
        g += t(sx, 32, 'Kesik yolu parmağınla izle,', { boy: 2.8, renk: '#64748b', kalin: 700, hiza: 'start' });
        g += t(sx, 36.2, 'her adım için bir kart seç.', { boy: 2.8, renk: '#64748b', kalin: 700, hiza: 'start' });
        if (BASLAT) g += t(sx, 40.4, 'En sona turuncu BAŞLAT!', { boy: 2.8, renk: '#c2410c', kalin: 800, hiza: 'start' });
        const hd = C.IKON_TR[hedefIkon];
        out.push({ yas: 4, yonerge: `Okları kes! Robi'yi ${hd} resmine götüren kartları sırayla kutulara yapıştır.`, beceri: 'kes-yapıştır · sıra', icerik: C.svg(W, H, g),
          veliNotu: `Cevap: ${adlar(gerekli)}. Fazla kartlar şaşırtmaca. Yapıştırdıktan sonra çocuk kodu okusun, siz Robi olup yürüyün.` });
      }
    }

    /* ============ 5 YAŞ: tasarla ============ */
    {
      let g = '';
      const tasarim = beden || ['tasarim', 'resim', 'sunum', 'dans'].includes(k.odak);
      if (tasarim) {
        /* Kendi robotunu tasarla: boş gövde + iş seçenekleri + düğme renkleri */
        const rx = 24, k0 = '#0f172a';
        g += `<line x1="${rx}" y1="7" x2="${rx}" y2="3" stroke="${k0}" stroke-width=".8"/><circle cx="${rx}" cy="2.4" r="1.6" fill="#fff" stroke="${k0}" stroke-width=".6"/>`;
        g += `<rect x="${rx - 11}" y="7" width="22" height="13" rx="3.5" fill="#fff" stroke="${k0}" stroke-width=".9"/>`;
        g += `<rect x="${rx - 8}" y="9.5" width="16" height="8" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .8"/>`;
        g += `<rect x="${rx - 14}" y="21" width="28" height="17" rx="4" fill="#fff" stroke="${k0}" stroke-width=".9"/>`;
        g += `<rect x="${rx - 19}" y="23" width="5" height="10" rx="2" fill="#fff" stroke="${k0}" stroke-width=".7"/><rect x="${rx + 14}" y="23" width="5" height="10" rx="2" fill="#fff" stroke="${k0}" stroke-width=".7"/>`;
        const dug = yasKomut(5).concat(BASLAT ? ['B'] : []), da = Math.min(5, 24 / dug.length);
        dug.forEach((c, i) => { const dx = (i - (dug.length - 1) / 2) * da; g += `<circle cx="${f(rx + dx)}" cy="31" r="2" fill="#fff" stroke="${k0}" stroke-width=".55"/>`; });
        g += `<circle cx="${rx - 8}" cy="40.3" r="3" fill="#fff" stroke="${k0}" stroke-width=".8"/><circle cx="${rx + 8}" cy="40.3" r="3" fill="#fff" stroke="${k0}" stroke-width=".8"/>`;
        g += t(rx, 14.6, 'yüzünü çiz', { boy: 2.3, renk: '#94a3b8', kalin: 700 });
        // iş seçenekleri
        const havuz = senlik ? Object.keys(SENLIK_IS) : C.IKON_ADLARI.filter(a => !T.includes(a) && a !== 'tas');
        const secenek = senlik ? r.karistir(havuz).slice(0, 4) : r.karistir([T[0], T[1], T[2], r.sec(havuz)]);
        const sx = 50;
        g += t(sx, 5.5, senlik ? 'Robotun şenlikte ne yapsın?' : 'Robotun ne iş yapsın?', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
        secenek.forEach((a, i) => {
          const X = sx + i * 19.5;
          g += `<circle cx="${f(X + 8.5)}" cy="18" r="8.2" fill="#fff" stroke="#cbd5e1" stroke-width=".4"/>` + C.ikon(a, X + 8.5, 18, 11.5, {});
          const ad = (senlik ? SENLIK_IS : IS)[a] || C.IKON_TR[a]; const p = ad.split(' ');
          g += t(X + 8.5, 30.5, p.slice(0, -1).join(' ') || ad, { boy: 2.6, kalin: 700 }) + (p.length > 1 ? t(X + 8.5, 33.6, p[p.length - 1], { boy: 2.6, kalin: 700 }) : '');
        });
        const bx = sx + 4 * 19.5;
        g += C.kutu(bx, 9.8, 17, 17, { kesik: 1, rx: 8.5 }) + t(bx + 8.5, 19.2, 'sen çiz', { boy: 2.5, renk: '#94a3b8', kalin: 700 });
        g += t(sx, 40, 'Birini yuvarlak içine al ya da kendi fikrini çiz.', { boy: 2.6, renk: '#64748b', kalin: 700, hiza: 'start' });
        // düğme renkleri ve ad
        const dx = 150;
        g += t(dx - 2, 5.5, 'Düğmeleri boya:', { boy: 2.7, kalin: 800, hiza: 'start' });
        dug.forEach((c, i) => { g += renkNokta(dx + 1.5, 10.5 + i * 4.4, c, 1.6) + t(dx + 5, 11.5 + i * 4.4, C.YON[c].ad, { boy: 2.6, hiza: 'start', kalin: 700 }); });
        g += t(dx - 2, 35.4, 'Adı:', { boy: 2.7, kalin: 800, hiza: 'start' }) + cizgi(148, 41.5, 171);
        out.push({ yas: 5, yonerge: senlik ? 'Şenlik robotunu tasarla: yüzünü çiz, süsle, düğmelerini boya, ad koy!' : 'Kendi robotunu tasarla! Yüzünü çiz, düğmelerini boya, işini seç, ona bir ad koy.', beceri: 'tasarım · hayal gücü', icerik: C.svg(W, H, g),
          veliNotu: 'Doğru cevap yok. "Robotun bu işi nasıl yapar? Hangi düğmeye basarız?" diye sorun; çocuğun anlatışını robotun yanına siz yazın.' });
      } else {
        /* Evde mat kur: plan ızgarası + kesilecek resimler + kod kutuları */
        const sut = k.seviye >= 3 ? 4 : 3, sat = 3, hu = 11.6, gx = 3, gy = 4.5;
        g += C.izgara({ x: gx, y: gy, sut, sat, hucre: hu, robot: { x: 0, y: sat - 1 } });
        g += t(gx + sut * hu / 2, gy - 1.2, 'Evdeki matımın planı', { boy: 2.7, kalin: 800, renk: '#475569' });
        const jetonlar = [T[0], T[1], T[2]];
        if (['engel', 'hata'].includes(k.odak) || k.seviye >= 4) jetonlar.push('tas');
        if (['gorev', 'hikaye'].includes(k.odak)) jetonlar.push('sandik');
        const jx = gx + sut * hu + 5, js = 12.4;
        jetonlar.forEach((a, i) => { const X = jx + (i % 3) * (js + 1.6), Y = 4 + Math.floor(i / 3) * (js + 3.5); g += kesCer(X, Y, js, js, i === 0) + C.ikon(a, X + js / 2, Y + js / 2, 9, {}); });
        const sx = jx + 3 * (js + 1.6) + 4, s = 8.6, n = Math.min(3 + Math.floor(k.seviye / 2), 5);
        g += t(sx, 6.5, 'Hedefe giden kodum:', { boy: 3.3, font: 'Baloo 2', hiza: 'start' });
        for (let i = 0; i < n; i++) { const X = sx + i * (s + 1.8); g += C.okKart('I', X, 9.5, s, { bos: true }) + t(X + s / 2, 9.5 + s * .66, String(i + 1), { boy: 3, renk: '#cbd5e1' }); }
        if (BASLAT) g += C.okKart('B', sx + n * (s + 1.8), 9.5, s, {});
        const adim = ['1 Resimleri kes, karelere koy.', '2 Hedefi seç, oklarla kodu çiz.', '3 Yerde kur: Robi sen ol, dene!'];
        adim.forEach((a, i) => { g += t(sx, 30 + i * 4.6, a, { boy: 2.75, kalin: 700, hiza: 'start', renk: '#334155' }); });
        out.push({ yas: 5, yonerge: 'Resimleri kes, planına yerleştir. Robi\'yi bir resme götüren kodu kutulara çiz!', beceri: 'planlama · kodlama', icerik: C.svg(W, H, g),
          veliNotu: `Yere bantla ${sut}×${sat} kare çizin (fayans da olur). Resimleri plandaki gibi koyun; çocuk kodu okusun, siz kare kare yürüyün.` });
      }
    }

    /* ============ 6 YAŞ: labirent tasarımcısı / görev kartı / sertifika ============ */
    {
      let g = '';
      if (k.no === 28) {
        /* Robotçu sertifikası: aileyle doldurulan yıl sonu belgesi */
        g += `<rect x="1" y="1" width="170" height="42" rx="3" fill="#fffbeb" stroke="#f59e0b" stroke-width=".7"/><rect x="2.6" y="2.6" width="166.8" height="38.8" rx="2.2" fill="none" stroke="#f59e0b" stroke-width=".3" stroke-dasharray="1.2 .8"/>`;
        g += C.ikon('kupa', 14, 15, 16, {}) + C.ikon('yildiz', 7, 33, 6, {}) + C.ikon('yildiz', 20, 34, 5, {});
        g += t(70, 9, 'ROBOTÇU SERTİFİKASI', { boy: 5, font: 'Baloo 2', renk: '#b45309' });
        g += t(28, 17, 'Adım:', { boy: 3, kalin: 800, hiza: 'start' }) + cizgi(38, 17.5, 112);
        g += t(28, 24, 'Bu yıl öğrendiğim komutlar (boya):', { boy: 2.8, kalin: 700, hiza: 'start' });
        ['I', 'G', 'L', 'S', 'B'].forEach((c, i) => { g += C.okKart(c, 28 + i * 11.6, 26.2, 8.4, { boya: true }) + renkNokta(28 + i * 11.6 + 7.6, 27, c, 1.4); });
        g += t(88, 31, 'Ailemin imzası:', { boy: 2.6, kalin: 700, hiza: 'start' }) + cizgi(88, 38, 114);
        g += C.kutu(119, 12, 48, 28.4, { kesik: 1, rx: 2 }) + t(143, 16.5, 'En sevdiğim robot görevi', { boy: 2.6, kalin: 800 }) + t(143, 37.5, '(çiz)', { boy: 2.4, renk: '#94a3b8', kalin: 700 });
        out.push({ yas: 6, yonerge: 'Sertifikanı doldur: adını yaz, öğrendiğin okları boya, en sevdiğin robot görevini çiz.', beceri: 'yansıtma · sunum', icerik: C.svg(W, H, g),
          veliNotu: 'Çocuğunuz görevini size anlatsın, birlikte yerde bir kez oynayın; sonra sertifikayı imzalayıp görünür bir yere asın.' });
      } else if (['hikaye', 'gorev', 'tasarim', 'blok', 'sunum'].includes(k.odak)) {
        /* Kendi görev kartını tasarla: kes, aileye ver, aile çözsün */
        const tur = k.odak === 'hikaye' ? 'Hikâye' : senlik ? 'Şenlik' : k.odak === 'blok' ? 'Blok' : 'Görev';
        g += kesCer(1, 1.6, 170, 41);
        g += t(9, 6.8, `${tur} kartım:`, { boy: 3.4, font: 'Baloo 2', hiza: 'start' }) + cizgi(tur === 'Hikâye' ? 38 : 36, 7.3, 72);
        const sut = 5, sat = 3, hu = 8.6, gx = 6, gy = 10;
        g += C.izgara({ x: gx, y: gy, sut, sat, hucre: hu }) + C.basla(gx + hu / 2, gy + (sat - .5) * hu, 2.2);
        g += t(gx + sut * hu / 2, 41.2, 'yeşil nokta = başla', { boy: 2.3, renk: '#64748b', kalin: 700 });
        const mx = 56;
        if (k.odak === 'hikaye') {
          g += t(mx, 13, 'Robi sırayla nereye gitsin?', { boy: 2.8, kalin: 800, hiza: 'start' });
          for (let i = 0; i < 3; i++) { const X = mx + i * 14; g += C.kutu(X, 15.5, 12, 12, { kesik: .9 }) + t(X + 6, 31.5, String(i + 1) + '.', { boy: 2.8, kalin: 800, renk: '#64748b' }); if (i < 2) g += `<path d="M${f(X + 12.4)},21.5 l1.2,0" stroke="#94a3b8" stroke-width=".5"/>`; }
          g += t(mx, 38.5, 'Yerleri çiz, matta 1-2-3 yaz.', { boy: 2.5, renk: '#64748b', kalin: 700, hiza: 'start' });
        } else {
          g += t(mx, 13, 'Robi ne taşısın? (çiz)', { boy: 2.8, kalin: 800, hiza: 'start' });
          g += C.kutu(mx, 15.5, 22, 17, { kesik: .9 });
          g += t(mx + 26, 21, 'Zorluk:', { boy: 2.6, kalin: 700, hiza: 'start' });
          for (let i = 0; i < 3; i++) g += C.ikon('yildiz', mx + 28.5 + i * 5.6, 26, 5, { boya: true });
          g += t(mx, 38.5, 'Hedefi ve 2 taşı ızgaraya çiz.', { boy: 2.5, renk: '#64748b', kalin: 700, hiza: 'start' });
        }
        const sx = 104, s = 7.2, n = Math.min(5 + Math.floor(k.seviye / 2), 7);
        g += t(sx, 13, k.odak === 'blok' ? 'Çözüm bloklarım (ok çiz):' : 'Çözüm kodum (ok çiz):', { boy: 2.8, kalin: 800, hiza: 'start' });
        for (let i = 0; i < n; i++) { const X = sx + (i % 4) * (s + 1.6), Y = 15.5 + Math.floor(i / 4) * (s * 1.28 + 1.4); g += C.okKart('I', X, Y, s, { bos: true }) + t(X + s / 2, Y + s * .7, String(i + 1), { boy: 2.6, renk: '#cbd5e1' }); }
        if (BASLAT) { const i = n, X = sx + (i % 4) * (s + 1.6), Y = 15.5 + Math.floor(i / 4) * (s * 1.28 + 1.4); g += C.okKart('B', X, Y, s, {}); }
        out.push({ yas: 6, yonerge: `Kendi ${tur.toLowerCase()} kartını tasarla! Izgaraya çiz, kodu yaz, kes ve ailene çözdür.`, beceri: 'tasarım · algoritma', icerik: C.svg(W, H, g),
          veliNotu: 'Kartı kesin, ızgarayı yere kurun. Önce siz çözün; bir adımı bilerek yanlış yapın, çocuk hatayı bulup kodu düzeltsin.' });
      } else {
        /* Labirent tasarımcısı: başlangıç verilir; çocuk hedef + 2 taş koyar, kodu yazar, ebeveyn robot olur */
        const sut = 6, sat = 4, hu = 9.8, gx = 2, gy = 3;
        g += C.izgara({ x: gx, y: gy, sut, sat, hucre: hu, numara: false }) + C.basla(gx + hu / 2, gy + (sat - .5) * hu, 2.6);
        const lx = 64;
        const adim = [['yildiz', 'Bir kareye hedef çiz.'], ['tas', '2 taş çiz: yol kapansın!'], [null, 'Kodu kutulara ok ile yaz.'], ['kalp', 'Ailen Robi olsun, dene!']];
        adim.forEach((a, i) => {
          const Y = 6 + i * 9.6;
          g += `<circle cx="${lx + 2.6}" cy="${f(Y)}" r="2.6" fill="${C.YAS[6].renk}"/>` + t(lx + 2.6, Y + 1.1, String(i + 1), { boy: 3, renk: '#fff' });
          if (a[0]) g += C.ikon(a[0], lx + 9, Y, 5.2, { boya: a[0] === 'tas' }); else g += C.okKart(yasKomut(6).includes('S') ? 'S' : 'I', lx + 6.6, Y - 2.4, 4.8, { yazisiz: true });
          g += t(lx + 13.5, Y + 1.1, a[1], { boy: 2.75, kalin: 700, hiza: 'start' });
        });
        const sx = 118, s = 7.6;
        const nUst = 6;
        g += t(sx, 3.8, 'Kodum:', { boy: 3.2, font: 'Baloo 2', hiza: 'start' });
        const hy = 6;
        for (let i = 0; i < nUst; i++) { const X = sx + (i % 6) * (s + 1.1); g += C.okKart('I', X, hy, s, { bos: true }) + t(X + s / 2, hy + s * .7, String(i + 1), { boy: 2.5, renk: '#cbd5e1' }); }
        if (dongu6) {
          const dy = 25.5;
          g += C.dongu(sx, dy, 4 + 3 * (s + 1.1), s * 1.28 + 3, '?');
          for (let i = 0; i < 3; i++) { const X = sx + 2 + i * (s + 1.1); g += C.okKart('I', X, dy + 1.5, s, { bos: true }); }
          g += t(sx + 35, dy + 6, 'tekrar', { boy: 2.5, kalin: 700, renk: '#c2410c', hiza: 'start' }) + t(sx + 35, dy + 9.4, 'eden', { boy: 2.5, kalin: 700, renk: '#c2410c', hiza: 'start' }) + t(sx + 35, dy + 12.8, 'parça', { boy: 2.5, kalin: 700, renk: '#c2410c', hiza: 'start' });
          if (BASLAT) g += C.okKart('B', sx + 45.5, dy + 1.5, s, {});
        } else {
          for (let i = 0; i < 2; i++) { const X = sx + i * (s + 1.1); g += C.okKart('I', X, 23, s, { bos: true }) + t(X + s / 2, 23 + s * .7, String(i + 7), { boy: 2.5, renk: '#cbd5e1' }); }
          if (BASLAT) g += C.okKart('B', sx + 2 * (s + 1.1), 23, s, {});
          g += t(sx, 40.5, 'Kutu artarsa boş bırak.', { boy: 2.5, renk: '#64748b', kalin: 700, hiza: 'start' });
        }
        const hataNot = k.odak === 'hata' ? 'Siz Robi olurken bir adımı bilerek yanlış atın; çocuk hangi okun hatalı olduğunu bulsun.' : 'Çocuk kodu okusun, siz kare kare yürüyün; taşa çarparsanız birlikte kodu düzeltin.';
        out.push({ yas: 6, yonerge: dongu6 ? 'Labirent çiz! Hedef ve 2 taş koy; tekrar eden okları "? kez" kutusuna yaz.' : 'Labirent tasarımcısı ol! Hedefi ve 2 taşı çiz, Robi\'nin kodunu yaz, ailene dene.', beceri: 'tasarım · hata ayıklama', icerik: C.svg(W, H, g),
          veliNotu: hataNot + ' Doğru cevap çocuğun çizdiği yola göre değişir.' });
      }
    }
    return out;
  }
};

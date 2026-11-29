/* Sayfa 3 · Kod Kartları — sıralama ve kodlama (eşle · seç · eksiği bul · planla) */
'use strict';
module.exports = {
  baslik: 'Kod Kartları', emoji: '🧩',
  alt: k => 'Her kart Robi\'yi bir kare götürür · kartları sırayla oku, yolu bul',
  olustur(k, { C, r, yasKomut }) {
    const W = 172, H = 44, T = k.tema, f = C.f;
    const BAS = k.no >= 9; // BAŞLAT kartı bu konudan sonra
    const ad = c => C.YON[c].ad + (C.YON[c].alt ? ' ' + C.YON[c].alt : '');
    const adlar = kom => kom.filter(c => c !== 'B').map(c => C.YON[c].ad).join(', ');
    const ZIT = { I: 'G', G: 'I', S: 'L', L: 'S' };
    const kos = (bas, kom) => C.calistir(bas, kom.filter(c => c !== 'B'));
    const son = (bas, kom) => { const y = kos(bas, kom); return y[y.length - 1]; };
    const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
    const icinde = (p, sut, sat) => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat;
    const anahtar = p => p[0] + ',' + p[1];
    const dogrula = (kosul, mesaj) => { if (!kosul) throw new Error('p3 cevap doğrulanamadı: ' + mesaj + ' (konu ' + k.no + ')'); };
    const harf = (x, y, l, renk) => `<circle cx="${f(x)}" cy="${f(y)}" r="3.3" fill="#fff" stroke="${renk || '#0f172a'}" stroke-width=".6"/>` + C.yazi(x, y + 1.45, l, { boy: 4, font: 'Baloo 2', renk: renk || '#0f172a' });
    const rozet = (x, y, n) => `<circle cx="${f(x)}" cy="${f(y)}" r="1.9" fill="#0f172a" stroke="#fff" stroke-width=".4"/>` + C.yazi(x, y + .95, String(n), { boy: 2.7, renk: '#fff', font: 'Baloo 2' });
    /* kart dizisi çiz: kom elemanı 'I'… ya da {bos:true} ; dönüş genişlik */
    const kartlar = (kom, x, y, boy, ara, o) => {
      o = o || {}; let g = '';
      kom.forEach((c, i) => {
        const cx = x + i * (boy + ara);
        if (c === '?') { g += C.okKart('I', cx, y, boy, { bos: true }) + C.yazi(cx + boy / 2, y + boy * .78, '?', { boy: boy * .6, renk: '#94a3b8', font: 'Baloo 2' }); }
        else if (c === '_') { g += C.okKart('I', cx, y, boy, { bos: true }); }
        else g += C.okKart(c, cx, y, boy, o);
      });
      return g;
    };
    const kartGen = (n, boy, ara) => n * boy + (n - 1) * ara;
    /* En kısa yol (engellerden kaçar) */
    const bfs = (sut, sat, a, b, yk, engel) => {
      const q = [[a, []]], gor = new Set([anahtar(a)]);
      while (q.length) {
        const [p, yol] = q.shift();
        if (ayni(p, b)) return yol;
        for (const c of yk) {
          const n = [p[0] + C.YON[c].dx, p[1] + C.YON[c].dy];
          if (!icinde(n, sut, sat) || gor.has(anahtar(n)) || engel.has(anahtar(n))) continue;
          gor.add(anahtar(n)); q.push([n, yol.concat(c)]);
        }
      }
      return null;
    };
    /* Türkçe hâl ekleri (yönelme: -e/-a, belirtme: -i/-ı) */
    const YONELME = { elma: 'elmaya', ev: 'eve', yildiz: 'yıldıza', cicek: 'çiçeğe', pil: 'pile', kale: 'kaleye', kalp: 'kalbe', top: 'topa', araba: 'arabaya', agac: 'ağaca', bulut: 'buluta', gunes: 'güneşe', balik: 'balığa', kus: 'kuşa', kupa: 'kupaya', hediye: 'hediyeye', dondurma: 'dondurmaya', roket: 'rokete', kitap: 'kitaba', sapka: 'şapkaya', kopek: 'köpeğe', kedi: 'kediye', piyon: 'piyona', at: 'ata', tas: 'taşa', bayrak: 'bayrağa', anahtar: 'anahtara', sandik: 'sandığa', havuc: 'havuca', tavsan: 'tavşana' };
    const BELIRTME = { elma: 'elmayı', ev: 'evi', yildiz: 'yıldızı', cicek: 'çiçeği', pil: 'pili', kale: 'kaleyi', kalp: 'kalbi', top: 'topu', araba: 'arabayı', agac: 'ağacı', bulut: 'bulutu', gunes: 'güneşi', balik: 'balığı', kus: 'kuşu', kupa: 'kupayı', hediye: 'hediyeyi', dondurma: 'dondurmayı', roket: 'roketi', kitap: 'kitabı', sapka: 'şapkayı', kopek: 'köpeği', kedi: 'kediyi', piyon: 'piyonu', at: 'atı', tas: 'taşı', bayrak: 'bayrağı', anahtar: 'anahtarı', sandik: 'sandığı', havuc: 'havucu', tavsan: 'tavşanı' };
    const out = [];

    /* ================= 3 YAŞ: sahne ↔ kart (eşle ya da boya) ================= */
    {
      const yk = yasKomut(3);
      let yonler = r.karistir([yk[0], yk[1], r.sec(yk)]);
      // Mini sahne: robot ve oyuncağı, tek adım (harita oku: İLERİ = yukarı kare)
      const sahne = (c, cx, cy, hu, ikonAd) => {
        const dik = c === 'I' || c === 'G';
        const sut = dik ? 1 : 2, sat = dik ? 2 : 1;
        const x = cx - sut * hu / 2, y = cy - sat * hu / 2;
        const rb = c === 'I' ? [0, 1] : c === 'G' ? [0, 0] : c === 'S' ? [0, 0] : [1, 0];
        const hd = [rb[0] + C.YON[c].dx, rb[1] + C.YON[c].dy];
        return C.izgara({ x, y, sut, sat, hucre: hu, yol: [rb, hd], yolStil: 'ok', robot: { x: rb[0], y: rb[1] }, hedef: { x: hd[0], y: hd[1], ikon: ikonAd } });
      };
      const varyant = k.no % 3 === 1 ? 'boya' : 'esle';
      let g = '';
      if (varyant === 'esle') {
        let kartSira = r.karistir(yonler);
        for (let d = 0; d < 10 && kartSira.every((c, i) => c === yonler[i]); d++) kartSira = r.karistir(yonler);
        if (kartSira.every((c, i) => c === yonler[i])) kartSira = [yonler[1], yonler[2], yonler[0]];
        const xs = [28, 86, 144];
        yonler.forEach((c, i) => {
          const dk = c === 'I' || c === 'G';
          g += sahne(c, xs[i], 10, dk ? 9.8 : 11.5, T[i % T.length]);
          g += `<circle cx="${f(xs[i] + (dk ? 9 : 15.5))}" cy="10" r="1.6" fill="#0f172a"/>`;
        });
        const boy = 10.5, ky = H - C.okKartYuk(boy) - .4;
        kartSira.forEach((c, i) => {
          g += C.okKart(c, xs[i] - boy / 2, ky, boy, {});
          g += `<circle cx="${f(xs[i])}" cy="${f(ky - 2.2)}" r="1.6" fill="#0f172a"/>`;
        });
        const cev = yonler.map((c, i) => 'resim ' + (i + 1) + ' → ' + C.YON[c].ad).join(', ');
        out.push({ yas: 3, yonerge: 'Robi oyuncağına hangi kartla gider? Resmi aynı oklu karta çizgiyle bağla.', beceri: 'eşleme · yön', icerik: C.svg(W, H, g), veliNotu: 'Okun yönünü parmakla birlikte gösterin. Cevap: ' + cev + '.' });
      } else {
        const xs = [22, 66, 110];
        yonler.forEach((c, i) => {
          g += sahne(c, xs[i] - 6, H / 2, 10.5, T[i % T.length]);
          g += C.okKart(c, xs[i] + 6, H / 2 - C.okKartYuk(14) / 2, 14, { boya: true });
        });
        const ex = 138; g += `<rect x="${ex}" y="1" width="33" height="42" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width=".4"/>`;
        g += C.yazi(ex + 16.5, 6.5, 'Örnek renkler', { boy: 3, font: 'Baloo 2', renk: '#475569' });
        const ornek = yk.slice(0, 2);
        ornek.forEach((c, i) => { g += C.okKart(c, ex + 3.5 + i * 14, 11, 12, {}); });
        g += C.yazi(ex + 16.5, 37, ornek.map(c => C.YON[c].ad).join(' · '), { boy: 2.6, renk: '#64748b', kalin: 700 });
        const renkAd = { I: 'yeşil', G: 'kırmızı', S: 'mavi', L: 'sarı' };
        out.push({ yas: 3, yonerge: 'Robi\'nin kartını örnekteki renge boya. Boyarken okun yönünü söyle!', beceri: 'renk · yön', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + ornek.map(c => C.YON[c].ad + ' = ' + renkAd[c]).join(', ') + '. Okun gösterdiği yöne parmağınızı birlikte kaydırın.' });
      }
    }

    /* ================= 4 YAŞ: kısa yol + 3 kod satırından doğruyu seç ================= */
    {
      const yk = yasKomut(4);
      const sut = 4, sat = 4, hu = 10, X = 2, Y = 2;
      const uz = k.seviye === 1 ? 2 : 3;
      let y = null, bas;
      for (let d = 0; d < 80 && !y; d++) { bas = [r.int(0, sut - 1), r.int(0, sat - 1)]; y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk, donusMax: 1 }); }
      const hedef = y.yol[y.yol.length - 1];
      const eng = [];
      if (k.no >= 11) for (let d = 0; d < 40 && !eng.length; d++) { const e = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!y.yol.some(p => ayni(p, e))) eng.push({ x: e[0], y: e[1], ikon: 'tas' }); }
      const dogru = y.komut.slice();
      // Çeldiriciler: bir kartı ters çevir, son kartı unut, fazladan kart ekle, kartı başka yönle değiştir
      const aday = [];
      for (let i = 0; i < dogru.length; i++) { const a = dogru.slice(); a[i] = ZIT[a[i]]; if (yk.includes(a[i])) aday.push({ t: 'ters', k: a }); }
      aday.push({ t: 'eksik', k: dogru.slice(0, -1) });
      aday.push({ t: 'fazla', k: dogru.concat(dogru[dogru.length - 1]) });
      for (let i = 0; i < dogru.length; i++) yk.forEach(c => { if (c !== dogru[i] && c !== ZIT[dogru[i]]) { const a = dogru.slice(); a[i] = c; aday.push({ t: 'degis', k: a }); } });
      const secilen = [], tip = new Set();
      r.karistir(aday).forEach(a => {
        if (secilen.length >= 2 || tip.has(a.t)) return;
        if (ayni(son(bas, a.k), hedef)) return;
        if (a.k.join('') === dogru.join('') || secilen.some(s => s.join('') === a.k.join(''))) return;
        secilen.push(a.k); tip.add(a.t);
      });
      r.karistir(aday).forEach(a => { if (secilen.length < 2 && !ayni(son(bas, a.k), hedef) && !secilen.some(s => s.join('') === a.k.join('')) && a.k.join('') !== dogru.join('')) secilen.push(a.k); });
      const sec = r.karistir([dogru].concat(secilen));
      const dogruHarf = 'ABC'[sec.indexOf(dogru)];
      sec.forEach((s, i) => { if (s !== dogru) dogrula(!ayni(son(bas, s), hedef), 'çeldirici hedefe gidiyor'); });
      dogrula(ayni(son(bas, dogru), hedef), '4 yaş doğru kod');
      let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, robot: { x: bas[0], y: bas[1] }, hedef: { x: hedef[0], y: hedef[1], ikon: T[1] }, engeller: eng });
      const ox = 50, boy = 9, ara = 1.6;
      sec.forEach((s, i) => {
        const yy = 1 + i * 14.3, kom = BAS ? s.concat('B') : s;
        const gw = kartGen(kom.length, boy, ara);
        g += C.kutu(ox, yy - .6, gw + 13, 13.2, { cizgi: '#cbd5e1', dolgu: '#fff', rx: 2.4 });
        g += harf(ox + 5, yy + 6, 'ABC'[i]);
        g += kartlar(kom, ox + 10, yy, boy, ara);
      });
      // Sağ: "1 kart = 1 kare" ipucu
      const ic = yk.includes('I') ? 'I' : 'S', hx = 118;
      g += `<rect x="${hx}" y="4" width="52" height="36" rx="3" fill="#f8fafc" stroke="#cbd5e1" stroke-width=".4"/>`;
      g += C.yazi(hx + 26, 10, 'Hatırla: 1 kart = 1 kare', { boy: 3.2, font: 'Baloo 2', renk: '#334155' });
      g += C.okKart(ic, hx + 6, 15, 11, {}) + C.yazi(hx + 22, 25, '=', { boy: 6, font: 'Baloo 2' });
      if (ic === 'I') g += C.izgara({ x: hx + 30, y: 13.5, sut: 1, sat: 2, hucre: 11, yol: [[0, 1], [0, 0]], yolStil: 'ok', robot: { x: 0, y: 1 } });
      else g += C.izgara({ x: hx + 27, y: 18.5, sut: 2, sat: 1, hucre: 11, yol: [[0, 0], [1, 0]], yolStil: 'ok', robot: { x: 0, y: 0 } });
      out.push({ yas: 4, yonerge: 'Robi ' + YONELME[T[1]] + ' nasıl gider? Parmağınla dene, doğru kodun harfini yuvarlak içine al.', beceri: 'kod okuma · seçme', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + dogruHarf + ' (' + adlar(dogru) + '). Yanlış satırları da birlikte deneyip Robi\'nin nereye gittiğine bakın.' });
    }

    /* ================= 5 YAŞ: eksik kartı bul / kod nereye götürür ================= */
    {
      const yk = yasKomut(5);
      const dikey = !yk.some(c => c === 'S' || c === 'L');
      const mod = dikey ? 'nereye' : (k.no % 2 ? 'nereye' : 'eksik');
      const uz = Math.min(5, 3 + (k.seviye >= 3 ? 1 : 0) + (k.seviye >= 5 ? 1 : 0));
      const boy = 9, ara = 1.4;
      if (dikey) {
        // Tek sütun: önce yukarı/aşağı, sonra geri dön — kodu oku, hangi oyuncakta durur?
        const sat = 5, hu = 8, X = 30, Y = 2, rb = [0, 2];
        const ilk = r.sec(['I', 'G']), a = 2, b = r.sec(k.seviye >= 2 ? [1, 3] : [1]);
        const kom = Array(a).fill(ilk).concat(Array(b).fill(ZIT[ilk]));
        const varis = son(rb, kom);
        const bos = [0, 1, 3, 4].filter(s => s !== varis[1]);
        const digerler = r.karistir(bos).slice(0, 2);
        const ikonlar = r.karistir(T.slice(0, 3));
        const yerler = [varis[1]].concat(digerler); // ikonlar[0] doğru
        dogrula(icinde(varis, 1, sat) && varis[1] !== 2, '5 yaş dikey');
        let g = C.izgara({ x: X, y: Y, sut: 1, sat, hucre: hu, robot: { x: 0, y: 2 }, ikonlar: yerler.map((s, i) => ({ x: 0, y: s, ikon: ikonlar[i] })) });
        const bx = 56; g += C.yazi(bx, 7, 'Robi\'nin kodu:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
        g += kartlar(kom, bx, 9.5, boy, ara);
        g += C.yazi(bx, 30, 'Robi nerede durur?', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
        const sira = r.karistir(ikonlar);
        sira.forEach((ic, i) => { g += `<circle cx="${f(bx + 48 + i * 15)}" cy="29" r="6" fill="#fff" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .7"/>` + C.ikon(ic, bx + 48 + i * 15, 29, 8.5, {}); });
        out.push({ yas: 5, yonerge: 'Kodu oku, Robi\'yi parmağınla yürüt. Hangi oyuncakta durur? Yuvarlak içine al.', beceri: 'kod okuma · takip', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + C.IKON_TR[ikonlar[0]] + ' (' + adlar(kom) + '). Her kartta bir kare; geri dönerken aynı kareden geçer.' });
      } else {
        const sut = 6, sat = 4, hu = 10, X = 2, Y = 2;
        const engel = new Set(); const eng = [];
        let kom = null, bas, yol, dongu = null;
        if (mod === 'nereye' && k.no >= 21) {
          // Döngülü kod: (n kez d1) + m × d2
          for (let d = 0; d < 300 && !kom; d++) {
            const d1 = r.sec(yk), d2 = r.sec(yk.filter(c => c !== d1 && c !== ZIT[d1]));
            const n = r.int(2, 3), m = r.int(1, 2);
            const ka = Array(n).fill(d1).concat(Array(m).fill(d2));
            const b0 = [r.int(0, sut - 1), r.int(0, sat - 1)], yy = kos(b0, ka);
            if (yy.every(p => icinde(p, sut, sat))) { kom = ka; bas = b0; yol = yy; dongu = { n, d1, m, d2 }; }
          }
        } else {
          let y = null;
          for (let d = 0; d < 80 && !y; d++) { bas = [r.int(0, 2), r.int(0, sat - 1)]; y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk, donusMax: 2 }); }
          kom = y.komut; yol = y.yol;
        }
        const varis = yol[yol.length - 1];
        if (k.no >= 11) for (let i = 0; i < 2; i++) for (let d = 0; d < 40; d++) { const e = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!yol.some(p => ayni(p, e)) && !engel.has(anahtar(e))) { engel.add(anahtar(e)); eng.push({ x: e[0], y: e[1], ikon: 'tas' }); break; } }
        const bx = 68;
        if (mod === 'eksik') {
          const ei = r.int(1, kom.length - 1);
          const dogruK = kom[ei];
          const gos = kom.map((c, i) => i === ei ? '?' : c).concat(BAS ? ['B'] : []);
          const secenek = r.karistir([dogruK].concat(r.karistir(yk.filter(c => c !== dogruK)).slice(0, 2)));
          secenek.forEach(c => { const a = kom.slice(); a[ei] = c; dogrula(ayni(son(bas, a), varis) === (c === dogruK), '5 yaş eksik kart'); });
          let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, robot: { x: bas[0], y: bas[1] }, hedef: { x: varis[0], y: varis[1], ikon: T[2] }, engeller: eng });
          g += C.yazi(bx, 6, 'Robi\'nin kodu:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
          g += kartlar(gos, bx, 8.5, boy, ara);
          g += C.yazi(bx, 27.5, 'Eksik kart hangisi?', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
          secenek.forEach((c, i) => { g += C.okKart(c, bx + 36 + i * 17, 30.5, boy, {}); });
          out.push({ yas: 5, yonerge: 'Robi ' + YONELME[T[2]] + ' gidecek ama kodda bir kart eksik! Eksik kartı bul, yuvarlak içine al.', beceri: 'eksik parça · sıralama', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + (ei + 1) + '. kart ' + ad(dogruK) + '. Tam kod: ' + adlar(kom) + '. Önce Robi\'yi parmakla yürütün.' });
        } else {
          // Kod nereye götürür? 1 çeldirici yolun üstünde (Robi geçer ama durmaz), 1'i yol dışında
          const ikonlar = r.karistir(T.slice(0, 3));
          const ara1 = yol[r.int(1, yol.length - 2)];
          let dis = null;
          for (let d = 0; d < 60 && !dis; d++) { const e = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!yol.some(p => ayni(p, e)) && !engel.has(anahtar(e))) dis = e; }
          const ik = [{ x: varis[0], y: varis[1], ikon: ikonlar[0] }, { x: ara1[0], y: ara1[1], ikon: ikonlar[1] }, { x: dis[0], y: dis[1], ikon: ikonlar[2] }];
          let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, robot: { x: bas[0], y: bas[1] }, ikonlar: ik, engeller: eng });
          g += C.yazi(bx, 6, 'Robi\'nin kodu:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
          let kx = bx;
          if (dongu) {
            const dw = 21;
            g += C.dongu(kx, 13, dw, C.okKartYuk(boy) + 3, dongu.n) + C.okKart(dongu.d1, kx + (dw - boy) / 2, 14.5, boy, {});
            kx += dw + 2;
            g += kartlar(Array(dongu.m).fill(dongu.d2).concat(BAS ? ['B'] : []), kx, 14.5, boy, ara);
          } else g += kartlar(kom.concat(BAS ? ['B'] : []), kx, 8.5, boy, ara);
          g += C.yazi(bx, 34.5, 'Robi nerede durur?', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
          const sira = r.karistir(ikonlar);
          sira.forEach((ic, i) => { g += `<circle cx="${f(bx + 48 + i * 15)}" cy="34" r="6" fill="#fff" stroke="#94a3b8" stroke-width=".4" stroke-dasharray="1 .7"/>` + C.ikon(ic, bx + 48 + i * 15, 34, 8.5, {}); });
          dogrula(ayni(son(bas, kom), varis), '5 yaş nereye');
          const dn = dongu ? ' "' + dongu.n + ' kez" = içindeki kartı ' + dongu.n + ' kez yap.' : '';
          out.push({ yas: 5, yonerge: 'Kodu oku, Robi\'yi parmağınla yürüt. Hangi resmin üstünde durur? Yuvarlak içine al.', beceri: 'kod okuma · takip', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + C.IKON_TR[ikonlar[0]] + '. ' + (t => t.charAt(0).toLocaleUpperCase('tr-TR') + t.slice(1))(C.IKON_TR[ikonlar[1]]) + ' yolun üstünde ama Robi orada durmaz.' + dn });
        }
      }
    }

    /* ================= 6 YAŞ: iki hedef planla / hatayı ayıkla / döngüyle kısalt ================= */
    {
      const yk = yasKomut(6);
      const dikey = !yk.some(c => c === 'S' || c === 'L');
      const donguOK = k.no >= 13 || ['kare', 'desen', 'dongu', 'tekrar', 'dans'].includes(k.odak);
      let mod = 'plan';
      if (!dikey && k.odak === 'hata') mod = 'hata';
      else if (!dikey && donguOK && (['kare', 'desen', 'dongu', 'tekrar', 'dans'].includes(k.odak) || k.no % 2 === 1)) mod = 'dongu';
      const boy = 9, ara = 1.4;

      if (mod === 'plan') {
        const sut = dikey ? 1 : 7, sat = dikey ? 5 : 4, hu = dikey ? 8 : 10, X = dikey ? 30 : 2, Y = 2;
        const t1 = T.includes('anahtar') && T.includes('sandik') ? 'anahtar' : T[0];
        const t2 = t1 === 'anahtar' ? 'sandik' : T[1];
        const lo = dikey ? 5 : Math.min(7, 5 + (k.seviye >= 3 ? 1 : 0) + (k.seviye >= 5 ? 1 : 0)), hi = dikey ? 6 : Math.min(8, lo + 1);
        let s = null;
        for (let d = 0; d < 2000 && !s; d++) {
          const engel = new Set(); const eng = [];
          const nE = dikey ? 0 : (k.no >= 11 ? 3 : 1);
          for (let i = 0; i < nE; i++) { const e = [r.int(1, sut - 1), r.int(0, sat - 1)]; if (!engel.has(anahtar(e))) { engel.add(anahtar(e)); eng.push({ x: e[0], y: e[1], ikon: 'tas' }); } }
          const rnd = () => [r.int(0, sut - 1), r.int(0, sat - 1)];
          const rb = rnd(), a = rnd(), b = rnd();
          if ([rb, a, b].some(p => engel.has(anahtar(p))) || ayni(rb, a) || ayni(rb, b) || ayni(a, b)) continue;
          const k1 = bfs(sut, sat, rb, a, yk, new Set([...engel, anahtar(b)])), k2 = bfs(sut, sat, a, b, yk, engel);
          if (!k1 || !k2 || k1.length < 2 || k2.length < 2) continue;
          // Sıra önemli olsun: 2. hedefe önce gitmek daha kısa ya da eşit görünmeli (dikkat ister)
          const top = k1.length + k2.length; if (top < lo || top > hi) continue;
          const kisa1 = bfs(sut, sat, rb, a, yk, engel);
          if (!kisa1 || kisa1.length !== k1.length) continue; // engel yüzünden 2. hedefin üstünden geçmek zorunda kalmasın
          s = { rb, a, b, k1, k2, eng, engel };
        }
        const kom = s.k1.concat(s.k2);
        const yy = kos(s.rb, kom);
        dogrula(yy.some(p => ayni(p, s.a)) && ayni(yy[yy.length - 1], s.b) && !yy.some(p => s.engel.has(anahtar(p))), '6 yaş plan');
        let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, robot: { x: s.rb[0], y: s.rb[1] }, ikonlar: [{ x: s.a[0], y: s.a[1], ikon: t1, boy: .58 }, { x: s.b[0], y: s.b[1], ikon: t2, boy: .58 }], engeller: s.eng });
        const rz = (p, n) => rozet(X + p[0] * hu + 2.1, Y + p[1] * hu + 2.1, n);
        g += rz(s.a, 1) + rz(s.b, 2);
        const bx = dikey ? 56 : 78;
        g += C.yazi(bx, 5.5, 'Sıra:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
        g += rozet(bx + 12, 4.2, 1) + C.ikon(t1, bx + 18.5, 4.2, 7, {}) + C.yazi(bx + 26, 5.6, '→', { boy: 4, font: 'Baloo 2' });
        g += rozet(bx + 31, 4.2, 2) + C.ikon(t2, bx + 37.5, 4.2, 7, {});
        g += C.yazi(bx + 44, 5.5, '· En kısa kod:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
        const kutular = Array(kom.length).fill('_');
        const sat1 = kutular.slice(0, 5), sat2 = kutular.slice(5);
        g += kartlar(sat1, bx, 9.5, boy, ara);
        if (sat2.length) g += kartlar(sat2, bx, 22.5, boy, ara);
        kutular.forEach((_, i) => { const cx = bx + (i % 5) * (boy + ara) + boy / 2, cy = (i < 5 ? 9.5 : 22.5) + boy * .62; g += C.yazi(cx, cy, String(i + 1), { boy: 2.6, renk: '#cbd5e1' }); });
        if (BAS) { const sonX = bx + ((kom.length - 1) % 5 + 1) * (boy + ara), sonY = kom.length <= 5 ? 9.5 : 22.5; g += C.okKart('B', sonX, sonY, boy, {}); }
        g += C.yazi(bx, 41, s.eng.length ? 'Her kutuya bir ok çiz, Tale-Bot rengine boya. Robi taşlara çarpmasın!' : 'Her kutuya bir ok çiz ve Tale-Bot rengine boya.', { boy: 2.6, renk: '#64748b', kalin: 700, hiza: 'start' });
        out.push({ yas: 6, yonerge: 'Robi önce ' + BELIRTME[t1] + ' alacak, sonra ' + YONELME[t2] + ' gidecek. En kısa kodu kutulara çiz!', beceri: 'planlama · sıralama', icerik: C.svg(W, H, g), veliNotu: 'Bir doğru cevap (' + kom.length + ' adım): ' + adlar(kom) + '. Aynı sayıda adımlı başka yollar da doğrudur.' });
      } else if (mod === 'hata') {
        const sut = 7, sat = 4, hu = 10, X = 2, Y = 2;
        const uz = Math.min(7, 4 + Math.ceil(k.seviye / 2));
        let y = null, bas;
        for (let d = 0; d < 80 && !y; d++) { bas = [r.int(0, 1), r.int(0, sat - 1)]; y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk, donusMax: 3 }); }
        const hedef = y.yol[y.yol.length - 1];
        const eng = []; for (let i = 0; i < 2; i++) for (let d = 0; d < 40; d++) { const e = [r.int(1, sut - 1), r.int(0, sat - 1)]; if (!y.yol.some(p => ayni(p, e)) && !eng.some(q => q.x === e[0] && q.y === e[1])) { eng.push({ x: e[0], y: e[1], ikon: 'tas' }); break; } }
        const hi = r.int(1, y.komut.length - 1), dogruK = y.komut[hi];
        const yanlis = r() < .6 && yk.includes(ZIT[dogruK]) ? ZIT[dogruK] : r.sec(yk.filter(c => c !== dogruK));
        const hk = y.komut.slice(); hk[hi] = yanlis;
        dogrula(!ayni(son(bas, hk), hedef) && ayni(son(bas, y.komut), hedef), '6 yaş hata');
        let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, yol: y.yol, robot: { x: bas[0], y: bas[1] }, hedef: { x: hedef[0], y: hedef[1], ikon: T[0] }, engeller: eng });
        const bx = 78;
        g += C.yazi(bx, 5.5, 'Kesik çizgi doğru yol. Kodda bir kart yanlış!', { boy: 3.3, font: 'Baloo 2', hiza: 'start' });
        const kom = hk.concat(BAS ? ['B'] : []);
        g += kartlar(kom, bx, 9, boy, ara);
        kom.forEach((c, i) => { if (c !== 'B') g += C.yazi(bx + i * (boy + ara) + boy / 2, 24.6, String(i + 1), { boy: 2.6, renk: '#64748b' }); });
        g += C.yazi(bx, 34, 'Yanlış kartı ✗ ile işaretle.', { boy: 3, kalin: 700, hiza: 'start', renk: '#334155' });
        g += C.yazi(bx + 52, 34, 'Doğrusu:', { boy: 3, kalin: 700, hiza: 'start', renk: '#334155' });
        g += C.okKart('I', bx + 68, 27.5, 9, { bos: true });
        out.push({ yas: 6, yonerge: 'Robi ' + YONELME[T[0]] + ' varamadı! Kodu yolla karşılaştır, yanlış kartı bul ve doğrusunu çiz.', beceri: 'hata ayıklama', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + (hi + 1) + '. kart ' + C.YON[yanlis].ad + ' yanlış, doğrusu ' + ad(dogruK) + '. Kartları tek tek parmakla takip edin.' });
      } else {
        // Döngü: tekrarlanan deseni "? kez" bloğuyla yaz
        const sut = 7, sat = 4, hu = 10, X = 2, Y = 2;
        const dik = yk.filter(c => c === 'I' || c === 'G'), yat = yk.filter(c => c === 'S' || c === 'L');
        const tur = ['kare', 'desen', 'dans'].includes(k.odak) ? 'merdiven' : (k.no % 4 === 1 ? 'merdiven' : r.sec(['merdiven', 'iki']));
        let s = null;
        for (let d = 0; d < 400 && !s; d++) {
          let bloklar;
          if (tur === 'merdiven') {
            const a = r.sec(dik), b = r.sec(yat);
            const desen = k.seviye >= 5 && r() < .5 ? [b, b, a] : r.sec([[a, b], [b, a]]);
            const n = desen.length === 3 ? 2 : 3;
            bloklar = [{ n, ic: desen }];
          } else {
            const d1 = r.sec(yat), d2 = r.sec(dik), n1 = r.int(3, 5), n2 = r.int(2, 3);
            if (n1 + n2 > 8) continue;
            bloklar = r() < .5 ? [{ n: n1, ic: [d1] }, { n: n2, ic: [d2] }] : [{ n: n2, ic: [d2] }, { n: n1, ic: [d1] }];
          }
          const kom = []; bloklar.forEach(b => { for (let i = 0; i < b.n; i++) kom.push(...b.ic); });
          const bas = [r.int(0, sut - 1), r.int(0, sat - 1)], yy = kos(bas, kom);
          if (!yy.every(p => icinde(p, sut, sat))) continue;
          s = { bloklar, kom, bas, yy };
        }
        const hedef = s.yy[s.yy.length - 1];
        const eng = []; for (let i = 0; i < 2; i++) for (let d = 0; d < 40; d++) { const e = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!s.yy.some(p => ayni(p, e)) && !eng.some(q => q.x === e[0] && q.y === e[1])) { eng.push({ x: e[0], y: e[1], ikon: 'tas' }); break; } }
        dogrula(ayni(son(s.bas, s.kom), hedef) && s.kom.length >= 5 && s.kom.length <= 8, '6 yaş döngü');
        let g = C.izgara({ x: X, y: Y, sut, sat, hucre: hu, yol: s.yy, robot: { x: s.bas[0], y: s.bas[1] }, hedef: { x: hedef[0], y: hedef[1], ikon: T[2] }, engeller: eng });
        const bx = 78;
        g += C.yazi(bx, 5, 'Robi\'nin kısa kodu:', { boy: 3.5, font: 'Baloo 2', hiza: 'start' });
        let kx = bx; const by = 14;
        const bosIc = k.seviye >= 5; // son seviyede döngünün içi de boş: çocuk çizer
        s.bloklar.forEach((b, bi) => {
          const iw = kartGen(b.ic.length, boy, ara), w = Math.max(21, 5 + iw);
          g += C.dongu(kx, by, w, C.okKartYuk(boy) + 3, '?');
          const gos = b.ic.map((c, j) => (bosIc && bi === s.bloklar.length - 1 && j === b.ic.length - 1) ? '_' : c);
          g += kartlar(gos, kx + (w - iw) / 2, by + 1.5, boy, ara);
          kx += w + 3;
        });
        if (BAS) g += C.okKart('B', kx, by + 1.5, boy, {});
        g += C.yazi(bx, 37, bosIc ? '"?" yerine sayıyı yaz, boş kartın okunu çiz.' : 'Yolu say: "?" yerine kaç kez olduğunu yaz.', { boy: 3, kalin: 700, hiza: 'start', renk: '#334155' });
        const cev = s.bloklar.map(b => b.n + ' kez [' + b.ic.map(c => C.YON[c].ad).join(', ') + ']').join(' + ');
        out.push({ yas: 6, yonerge: 'Robi\'nin yolu tekrar ediyor! Döngü kaç kez dönmeli? Yolu sayıp "?" yerine yaz.', beceri: 'döngü · örüntü', icerik: C.svg(W, H, g), veliNotu: 'Cevap: ' + cev + '. Uzun kod: ' + adlar(s.kom) + '.' });
      }
    }
    return out;
  }
};

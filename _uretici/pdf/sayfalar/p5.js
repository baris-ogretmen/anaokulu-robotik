/* Sayfa 5 · Hata Avcısı — görsel ayırt etme, mantık, hata ayıklama */
'use strict';
module.exports = {
  baslik: 'Hata Avcısı', emoji: '🔍',
  alt: k => 'Dikkatli bak, kodu takip et, hatayı bul · hata yapmak öğrenmenin parçası',
  olustur(k, { C, r, yasKomut }) {
    const W = 172, H = 44, T = k.tema, f = C.f;
    const out = [];
    const hataOdak = k.odak === 'hata';
    const BS = k.no >= 9; // BAŞLAT kartı biliniyor mu
    const yonAd = d => C.YON[d].ad + (C.YON[d].alt ? ' ' + C.YON[d].alt : '');
    const icinde = (p, sut, sat) => p[0] >= 0 && p[1] >= 0 && p[0] < sut && p[1] < sat;
    const ayni = (a, b) => a[0] === b[0] && a[1] === b[1];
    /* Kodu adım adım çalıştır: ızgaradan çıkma / taşa çarpma kontrolü */
    const kos = (bas, kod, sut, sat, engel) => {
      const yol = C.calistir(bas, kod); const iz = [yol[0]];
      for (let i = 1; i < yol.length; i++) {
        if (!icinde(yol[i], sut, sat)) return { yol: iz, durum: 'disari', son: iz[iz.length - 1] };
        if (engel && engel.has(yol[i][0] + ',' + yol[i][1])) return { yol: iz, durum: 'carpti', son: iz[iz.length - 1], tas: yol[i] };
        iz.push(yol[i]);
      }
      return { yol: iz, durum: 'tamam', son: iz[iz.length - 1] };
    };
    /* Öğe modeli: {t:'k',d} tek kart, {t:'d',n,d} döngü (n kez d) */
    const ac = items => { const o = []; items.forEach(it => { if (it.t === 'k') o.push(it.d); else for (let i = 0; i < it.n; i++) o.push(it.d); }); return o; };
    const degisimler = (it, yonler) => {
      const o = [];
      yonler.forEach(d => { if (d !== it.d) o.push(Object.assign({}, it, { d })); });
      if (it.t === 'd') for (let n = 2; n <= 6; n++) if (n !== it.n) o.push(Object.assign({}, it, { n }));
      return o;
    };
    /* Hedefe götüren düzeltmeleri say (en fazla 'derin' öğe değişikliği) */
    const duzeltmeler = (items, yonler, test, derin) => {
      const tek = [], cift = [];
      for (let i = 0; i < items.length; i++) for (const a of degisimler(items[i], yonler)) {
        const x = items.slice(); x[i] = a; if (test(ac(x))) tek.push([i]);
        if (derin > 1) for (let j = i + 1; j < items.length; j++) for (const b of degisimler(items[j], yonler)) {
          const y = x.slice(); y[j] = b; if (test(ac(y))) cift.push([i, j]);
        }
      }
      return { tek, cift };
    };
    const SIL = '<defs><filter id="p5sil" x="-20%" y="-20%" width="140%" height="140%"><feColorMatrix type="matrix" values="0 0 0 0 .2  0 0 0 0 .23  0 0 0 0 .3  0 0 0 1 0"/></filter></defs>';
    const carpi = (x, y, s) => `<path d="M${f(x - s)},${f(y - s)} L${f(x + s)},${f(y + s)} M${f(x + s)},${f(y - s)} L${f(x - s)},${f(y + s)}" stroke="#dc2626" stroke-width="${f(s * .45)}" stroke-linecap="round"/>`;
    const patlama = (x, y, s) => { let d = ''; for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8, rr = i % 2 ? s * .55 : s; d += (i ? 'L' : 'M') + f(x + Math.sin(a) * rr) + ',' + f(y - Math.cos(a) * rr); } return `<path d="${d}Z" fill="#fde047" stroke="#0f172a" stroke-width=".35" stroke-linejoin="round"/>` + C.yazi(x, y + s * .35, '!', { boy: s * 1.1, font: 'Baloo 2', renk: '#dc2626' }); };

    /* ================= 3 YAŞ: görsel ayırt etme ================= */
    {
      const yk = yasKomut(3); const anaY = yk[0], digY = yk[1];
      const tur = hataOdak ? 'fark' : (k.no % 2 === 0 ? 'golge' : (k.seviye >= 4 ? 'ifade' : 'fark'));
      let g = '';
      if (tur === 'golge') {
        // Solda renkli Robi, sağda 3 gölge: doğru (aynı yön), ters yön, tema resmi
        g += SIL + C.kutu(1, 1, 42, 42, { dolgu: '#f0f9ff', cizgi: '#38bdf8', kalin: .6 });
        g += C.robot(20, 23, 25, { yon: anaY }) + `<circle cx="40.5" cy="22" r="1.8" fill="#0f172a"/>`;
        const sec = r.karistir([{ t: 'dogru' }, { t: 'yon' }, { t: 'ikon' }]);
        sec.forEach((s, i) => {
          const x = 56 + i * 39;
          g += C.kutu(x, 1, 36, 42, { dolgu: '#f8fafc', cizgi: '#cbd5e1', kalin: .5 });
          const ic = s.t === 'ikon' ? C.ikon(T[0], x + 18, 22, 25, {}) : C.robot(x + 18, 23, 24, { yon: s.t === 'dogru' ? anaY : digY });
          g += `<g filter="url(#p5sil)">${ic}</g>` + `<circle cx="${f(x - 1.5)}" cy="22" r="1.8" fill="#fff" stroke="#0f172a" stroke-width=".5"/>`;
        });
        const dogru = sec.findIndex(s => s.t === 'dogru') + 1;
        out.push({ yas: 3, yonerge: 'Bu Robi\'nin gölgesi hangisi? Robi\'nin noktasından doğru gölgeye bir çizgi çek.', beceri: 'görsel eşleme', icerik: C.svg(W, H, g), veliNotu: `Cevap: soldan ${dogru}. gölge. Okun yönüne birlikte bakın: "Robi'nin oku nereyi gösteriyor? Gölgede de öyle mi?"` });
      } else {
        const farkli = r.int(0, 3);
        for (let i = 0; i < 4; i++) {
          const x = 1 + i * 43;
          g += C.kutu(x, 1, 40, 42, { dolgu: '#f8fafc', cizgi: '#cbd5e1', kalin: .5 });
          if (tur === 'ifade') g += C.robot(x + 20, 23.5, 31, { ifade: i === farkli ? 'uz' : 'gul' });
          else g += C.robot(x + 20, 25, 27, { yon: i === farkli ? digY : anaY });
        }
        const ne = tur === 'ifade' ? 'üzgün yüzlü' : `${yonAd(digY)} bakan`;
        out.push({ yas: 3, yonerge: tur === 'ifade' ? 'Robi\'lerden biri farklı bir yüz yapıyor! Farklı olanı bul ve yuvarlak içine al.' : 'Robi\'lerden biri başka yöne bakıyor! Farklı olanı bul ve yuvarlak içine al.', beceri: 'dikkat · farkı bul', icerik: C.svg(W, H, g), veliNotu: `Cevap: soldan ${farkli + 1}. Robi (${ne}). Önce parmakla tek tek gösterip "aynı mı, farklı mı?" diye sorun.` });
      }
    }

    /* ================= 4 YAŞ: kodu takip et (2-3 adım) ================= */
    {
      const yk = yasKomut(4); const uz = k.seviye <= 2 ? 2 : 3;
      const sut = 4, sat = 4;
      const tur = (hataOdak || k.no % 2 === 1) ? 'hangiKod' : 'nereye';
      const yakinlar = (bas, kod) => { // bir kartı değişmiş, ızgarada kalan kodlar
        const o = [];
        kod.forEach((c, i) => yk.forEach(d => { if (d === c) return; const x = kod.slice(); x[i] = d; const s = kos(bas, x, sut, sat); if (s.durum === 'tamam') o.push({ kod: x, son: s.son }); }));
        return o;
      };
      let g = ''; const cev = [];
      if (tur === 'nereye') {
        const hu = 9.5, cs = 9, pw = uz * 10.2 + 5 + sut * hu;
        const x0 = (W - 2 * pw - 12) / 2;
        let ikonSira = r.karistir(T);
        for (let p = 0; p < 2; p++) {
          let y = null, bas;
          for (let d = 0; d < 80; d++) {
            bas = [r.int(0, sut - 1), r.int(0, sat - 1)];
            y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk }); if (!y) continue;
            const son = y.yol[uz];
            const yk2 = yakinlar(bas, y.komut).map(q => q.son).filter(s => !ayni(s, son) && !ayni(s, bas));
            if (yk2.length >= 1) break;
          }
          const son = y.yol[uz];
          let dis = []; yakinlar(bas, y.komut).forEach(q => { if (!ayni(q.son, son) && !ayni(q.son, bas) && !dis.some(e => ayni(e, q.son))) dis.push(q.son); });
          dis = r.karistir(dis).slice(0, 2);
          for (let d = 0; dis.length < 2 && d < 50; d++) { const c = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!ayni(c, son) && !ayni(c, bas) && !dis.some(e => ayni(e, c))) dis.push(c); }
          ikonSira = [T[p]].concat(r.karistir(T.filter((_, q) => q !== p)));
          const ikonlar = [{ x: son[0], y: son[1], ikon: ikonSira[0] }].concat(dis.map((c, i) => ({ x: c[0], y: c[1], ikon: ikonSira[i + 1] })));
          // doğrulama
          const v = C.calistir(bas, y.komut); if (!ayni(v[v.length - 1], son)) throw new Error('p5 4yas dogrulama');
          const X = x0 + p * (pw + 12);
          g += C.yazi(X, 4, 'Kod ' + (p + 1) + ':', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
          y.komut.forEach((c, i) => { g += C.okKart(c, X + i * 10.2, 8, cs, {}); });
          g += C.yazi(X + uz * 10.2 / 2, 27, '→ mata bak', { boy: 2.6, renk: '#64748b', kalin: 700 });
          const GX = X + uz * 10.2 + 5, GY = (H - sat * hu) / 2;
          g += C.izgara({ x: GX, y: GY, sut, sat, hucre: hu, robot: { x: bas[0], y: bas[1] }, ikonlar });
          cev.push(C.IKON_TR[ikonSira[0]]);
        }
        out.push({ yas: 4, yonerge: 'Kodu parmağınla matta takip et: Robi hangi resme varır? O resmi yuvarlak içine al.', beceri: 'kod okuma · takip', icerik: C.svg(W, H, g), veliNotu: `Cevap: Kod 1 → ${cev[0]}, Kod 2 → ${cev[1]}. Her kartta "bir kare" diyerek parmağı birlikte kaydırın.` });
      } else {
        const hu = 9.2, cs = 8, cp = 9.2;
        const pw = sut * hu + 3 + 6 + uz * cp + 9;
        const x0 = (W - 2 * pw - 8) / 2;
        for (let p = 0; p < 2; p++) {
          let y = null, bas, yanlis = null;
          for (let d = 0; d < 80 && !yanlis; d++) {
            bas = [r.int(0, sut - 1), r.int(0, sat - 1)];
            y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk }); if (!y) continue;
            const son = y.yol[uz];
            const ad = yakinlar(bas, y.komut).filter(q => !ayni(q.son, son));
            if (ad.length) yanlis = r.sec(ad).kod;
          }
          const son = y.yol[uz];
          const v1 = C.calistir(bas, y.komut), v2 = C.calistir(bas, yanlis);
          if (!ayni(v1[v1.length - 1], son) || ayni(v2[v2.length - 1], son)) throw new Error('p5 4yas hangiKod dogrulama');
          const X = x0 + p * (pw + 8), GY = (H - sat * hu) / 2;
          g += C.izgara({ x: X, y: GY, sut, sat, hucre: hu, robot: { x: bas[0], y: bas[1] }, hedef: { x: son[0], y: son[1], ikon: T[p % T.length] } });
          const dogruA = r() < .5; const kodlar = dogruA ? [y.komut, yanlis] : [yanlis, y.komut];
          kodlar.forEach((kod, j) => {
            const ry = 6 + j * 17, LX = X + sut * hu + 3;
            g += `<circle cx="${f(LX + 2.8)}" cy="${f(ry + 5)}" r="2.8" fill="#1e293b"/>` + C.yazi(LX + 2.8, ry + 6.3, j ? 'B' : 'A', { boy: 3.6, renk: '#fff', font: 'Baloo 2' });
            kod.forEach((c, i) => { g += C.okKart(c, LX + 6.5 + i * cp, ry, cs, {}); });
            g += C.kutu(LX + 6.8 + uz * cp, ry + 1.5, 7, 7, { kesik: 1, rx: 1.4 });
          });
          cev.push(dogruA ? 'A' : 'B');
        }
        out.push({ yas: 4, yonerge: 'Robi resme gitmek istiyor. Hangi kod onu oraya götürür? Doğru kodun kutusuna tik at.', beceri: 'kod karşılaştırma', icerik: C.svg(W, H, g), veliNotu: `Cevap: 1. matta ${cev[0]}, 2. matta ${cev[1]}. İki kodu da parmakla deneyin; yanlış kodda Robi nereye gidiyor, konuşun.` });
      }
    }

    /* ---- Yalnız İLERİ/GERİ bilinen konular: sütun matları ---- */
    const sutunHata = (yas) => {
      const n = yas === 5 ? 3 : 4, L = yas === 5 ? 3 : 4, rows = L + 1;
      const hu = yas === 5 ? 9.6 : 7.8, cs = yas === 5 ? 9 : 7.6, ch = yas === 5 ? C.okKartYuk(cs) : cs, gap = 1.3;
      const pw = hu + 2 + cs + (yas === 6 ? 1.6 + cs : 0);
      const pitch = W / n; let g = ''; const cev = [];
      const dogruSut = yas === 6 ? r.int(0, n - 1) : -1;
      for (let i = 0; i < n; i++) {
        const yukari = r() < .6; const d = yukari ? 'I' : 'G', ters = yukari ? 'G' : 'I';
        const bas = [0, yukari ? rows - 1 : 0];
        const kod = Array(L).fill(d); let hatalar = [];
        if (i !== dogruSut) {
          const iki = yas === 6 && k.seviye >= 2 && r() < .4;
          const adaylar = []; for (let a = 1; a < L; a++) adaylar.push(a);
          hatalar = r.karistir(adaylar).slice(0, iki ? 2 : 1).sort();
          hatalar.forEach(a => kod[a] = ters);
          if (kos(bas, kod, 1, rows).durum !== 'tamam') { hatalar = [hatalar[0]]; kod.fill(d); kod[hatalar[0]] = ters; }
        }
        const hedef = C.calistir(bas, Array(L).fill(d))[L];
        const s = kos(bas, kod, 1, rows); if (s.durum !== 'tamam') throw new Error('p5 sutun');
        if (hatalar.length && ayni(s.son, hedef)) throw new Error('p5 sutun hedef');
        const X = pitch * i + (pitch - pw) / 2, GY = (H - rows * hu) / 2;
        g += C.izgara({ x: X, y: GY, sut: 1, sat: rows, hucre: hu, hedef: { x: hedef[0], y: hedef[1], ikon: T[i % T.length] } });
        g += C.basla(X + hu / 2, GY + bas[1] * hu + hu / 2 + (yukari ? hu * .3 : -hu * .3), 1.4);
        const [rx, ry] = C.hucreMerkez({ x: X, y: GY, hucre: hu }, 0, s.son[1]);
        g += C.robot(rx, ry + hu * .04, hu * .8, { ifade: hatalar.length ? 'sas' : 'gul', okYok: true });
        const KY = (H - (L * ch + (L - 1) * gap)) / 2;
        kod.forEach((c, j) => {
          const kx = X + hu + 2, ky = KY + j * (ch + gap);
          g += C.okKart(c, kx, ky, cs, { yazisiz: yas === 6 });
          if (yas === 6) g += C.okKart(c, kx + cs + 1.6, ky, cs, { bos: true, yazisiz: true });
        });
        cev.push(hatalar.length ? hatalar.map(a => (a + 1) + '. kart').join(' ve ') : 'doğru kod');
      }
      return { g, cev };
    };

    /* ================= 5 YAŞ: robot yanlış yere gitti — hatalı kartı X'le ================= */
    {
      const yk = yasKomut(5);
      if (!yk.some(c => c === 'S' || c === 'L')) {
        const { g, cev } = sutunHata(5);
        out.push({ yas: 5, yonerge: 'Robi\'ler resme ulaşamadı! Her kodda bir yanlış kart var: onu bul, üstüne X çiz.', beceri: 'hata ayıklama', icerik: C.svg(W, H, g), veliNotu: `Cevap (soldan sağa): ${cev.join(' · ')}. Kartlar yukarıdan aşağı okunur; Robi'nin durduğu kare ipucudur.` });
      } else {
        const sut = 6, sat = 4, hu = 9.6, uz = k.seviye <= 2 ? 3 : (k.seviye === 3 ? 4 : 5);
        let paket = null;
        for (let d = 0; d < 300 && !paket; d++) {
          const bas = [r.int(0, 2), r.int(0, sat - 1)];
          const y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk, donusMax: 3 }); if (!y) continue;
          const hedef = y.yol[uz];
          const engel = new Set();
          if (hataOdak || k.seviye >= 4) for (let e = 0; e < 30 && engel.size < 2; e++) { const c = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!y.yol.some(p => ayni(p, c))) engel.add(c[0] + ',' + c[1]); }
          const i = r.int(0, uz - 1), nd = r.sec(yk.filter(c => c !== y.komut[i]));
          const kod = y.komut.slice(); kod[i] = nd;
          const s = kos(bas, kod, sut, sat, engel);
          if (s.durum !== 'tamam' || ayni(s.son, hedef)) continue;
          if (new Set(s.yol.map(p => p.join(','))).size !== s.yol.length) continue; // üst üste binen yol yok
          const test = kk => { const q = kos(bas, kk, sut, sat, engel); return q.durum === 'tamam' && ayni(q.son, hedef); };
          const fx = duzeltmeler(kod.map(c => ({ t: 'k', d: c })), yk, test, 1);
          if (fx.tek.length !== 1 || fx.tek[0][0] !== i) continue;
          paket = { bas, y, hedef, engel, i, kod, s };
        }
        if (!paket) throw new Error('p5 5yas uretilemedi');
        const { bas, y, hedef, engel, i, kod, s } = paket;
        const GY = (H - sat * hu) / 2, X = 1;
        const eng = [...engel].map(e => { const [a, b] = e.split(',').map(Number); return { x: a, y: b, ikon: 'tas' }; });
        let g = C.izgara({ x: X, y: GY, sut, sat, hucre: hu, yol: s.yol, yolStil: 'ok', hedef: { x: hedef[0], y: hedef[1], ikon: T[0] }, engeller: eng, robot: { x: s.son[0], y: s.son[1] } });
        const [bx, by] = C.hucreMerkez({ x: X, y: GY, hucre: hu }, bas[0], bas[1]);
        g += C.basla(bx, by, 2.2);
        // robot yüzünü şaşkın yap: üstüne küçük soru balonu
        const [ex, ey] = C.hucreMerkez({ x: X, y: GY, hucre: hu }, s.son[0], s.son[1]);
        g += `<circle cx="${f(ex + hu * .38)}" cy="${f(ey - hu * .36)}" r="2" fill="#fff" stroke="#0f172a" stroke-width=".35"/>` + C.yazi(ex + hu * .38, ey - hu * .36 + 1.2, '?', { boy: 3.2, font: 'Baloo 2', renk: '#dc2626' });
        const KX = X + sut * hu + 6, cs = 10.5, cp = 12.3;
        g += C.yazi(KX, 5, 'Robi\'nin kodu (1 kart yanlış):', { boy: 3.4, font: 'Baloo 2', hiza: 'start' });
        kod.forEach((c, j) => { g += C.okKart(c, KX + j * cp, 9, cs, {}); });
        if (BS) g += C.okKart('B', KX + kod.length * cp + 1.5, 9, cs, {});
        const ux = KX, uy = 30;
        g += C.basla(ux + 2, uy, 1.6) + C.yazi(ux + 5, uy + 1.2, 'başladı', { boy: 2.8, hiza: 'start', kalin: 700, renk: '#475569' });
        g += C.ikon(T[0], ux + 25, uy, 5.5, {}) + C.yazi(ux + 29, uy + 1.2, 'gitmeliydi', { boy: 2.8, hiza: 'start', kalin: 700, renk: '#475569' });
        g += C.robot(ux + 51, uy, 6, {}) + C.yazi(ux + 55, uy + 1.2, 'buraya gitti', { boy: 2.8, hiza: 'start', kalin: 700, renk: '#475569' });
        g += C.yazi(ux, 39.5, 'Yanlış kartın üstüne X çiz.', { boy: 3, hiza: 'start', kalin: 800, renk: '#7c3aed' });
        g += carpi(ux + 47, 38.4, 1.6);
        // doğrulama
        const v = C.calistir(bas, y.komut); if (!ayni(v[v.length - 1], hedef)) throw new Error('p5 5yas dogrulama');
        out.push({ yas: 5, yonerge: 'Robi yanlış yere gitti! Kodu matta takip et, yanlış kartı bul ve üstüne X çiz.', beceri: 'hata ayıklama', icerik: C.svg(W, H, g), veliNotu: `Cevap: ${i + 1}. kart yanlış; ${C.YON[kod[i]].ad} yerine ${C.YON[y.komut[i]].ad} olmalı. Yeşil noktadan başlayıp okları birlikte sayın.` });
      }
    }

    /* ================= 6 YAŞ: uzun kodda 1-2 hata, düzelt ================= */
    {
      const yk = yasKomut(6);
      if (!yk.some(c => c === 'S' || c === 'L')) {
        const { g, cev } = sutunHata(6);
        out.push({ yas: 6, yonerge: 'Bir kod doğru, ötekilerde hata var! Hatalı kart(lar)ı X\'le, yanına doğrusunu çiz.', beceri: 'hata ayıklama · düzeltme', icerik: C.svg(W, H, g), veliNotu: `Cevap (soldan sağa): ${cev.join(' · ')}. Doğru kodda Robi gülüyor; hatalılarda nerede durduğuna bakın.` });
      } else {
        const sut = 7, sat = 4, hu = 9.4;
        const uz = Math.min(8, 4 + k.seviye);
        const hataSay = (hataOdak || k.seviye >= 4) ? 2 : 1;
        const donguVar = k.no >= 13 && ['kare', 'desen', 'dongu', 'tekrar', 'dans'].includes(k.odak);
        const carpmaIste = hataOdak || k.seviye >= 5;
        let paket = null;
        for (let d = 0; d < 1500 && !paket; d++) {
          const bas = [r.int(0, 1), r.int(0, sat - 1)];
          const y = C.yolUret(r, { sut, sat, bas, uzunluk: uz, yonler: yk, donusMax: 4, duzTercih: donguVar ? .85 : .55 }); if (!y) continue;
          const hedef = y.yol[uz];
          // öğelere dönüştür (döngü: en uzun 3+ aynı yön dizisi)
          let items = y.komut.map(c => ({ t: 'k', d: c }));
          if (donguVar) {
            let en = null; for (let a = 0; a < y.komut.length;) { let b = a; while (b + 1 < y.komut.length && y.komut[b + 1] === y.komut[a]) b++; if (b - a + 1 >= 3 && (!en || b - a > en[1] - en[0])) en = [a, b]; a = b + 1; }
            if (!en || en[1] - en[0] + 1 > 5) continue;
            items = y.komut.slice(0, en[0]).map(c => ({ t: 'k', d: c })).concat([{ t: 'd', n: en[1] - en[0] + 1, d: y.komut[en[0]] }], y.komut.slice(en[1] + 1).map(c => ({ t: 'k', d: c })));
            if (items.length > 7) continue;
          }
          // hataları yerleştir
          const sira = r.karistir(items.map((_, i) => i));
          let hi = sira.slice(0, hataSay).sort((a, b) => a - b);
          const di = items.findIndex(it => it.t === 'd');
          if (donguVar && !hi.includes(di)) { hi[0] = di; hi = [...new Set(hi)].sort((a, b) => a - b); if (hi.length < hataSay) continue; }
          const yanlis = items.slice();
          hi.forEach(i => { const it = items[i]; if (it.t === 'd' && donguVar) { const ns = [2, 3, 4, 5].filter(n => n !== it.n); yanlis[i] = Object.assign({}, it, { n: r.sec(ns) }); } else yanlis[i] = r.sec(degisimler(it, yk).filter(q => q.t === 'k' || q.n === it.n)); });
          const kod = ac(yanlis);
          const serbest = kos(bas, kod, sut, sat);
          if (serbest.durum !== 'tamam') continue;
          // engeller
          const engel = new Set(); const yolDa = c => y.yol.some(p => ayni(p, c));
          let carp = false;
          if (carpmaIste) {
            const ad = serbest.yol.slice(1).filter(c => !yolDa(c));
            if (!ad.length) continue;
            const c = r.sec(ad.slice(0, Math.max(1, ad.length - 1))); engel.add(c[0] + ',' + c[1]); carp = true;
          }
          for (let e = 0; e < 40 && engel.size < 3; e++) { const c = [r.int(0, sut - 1), r.int(0, sat - 1)]; if (!yolDa(c) && !serbest.yol.some(p => ayni(p, c))) engel.add(c[0] + ',' + c[1]); }
          const s = kos(bas, kod, sut, sat, engel);
          if (carp && s.durum !== 'carpti') continue;
          if (!carp && s.durum !== 'tamam') continue;
          if (s.durum === 'tamam' && ayni(s.son, hedef)) continue;
          if (ayni(s.son, bas) && s.durum !== 'carpti') continue;
          const test = kk => { const q = kos(bas, kk, sut, sat, engel); return q.durum === 'tamam' && ayni(q.son, hedef); };
          if (test(kod)) continue;
          const fx = duzeltmeler(yanlis, yk, test, hataSay);
          if (hataSay === 1 && !(fx.tek.length === 1 && fx.tek[0][0] === hi[0])) continue;
          if (hataSay === 2 && !(fx.tek.length === 0 && fx.cift.length === 1 && fx.cift[0][0] === hi[0] && fx.cift[0][1] === hi[1])) continue;
          paket = { bas, y, hedef, items, yanlis, hi, engel, s, carp };
        }
        if (!paket) throw new Error('p5 6yas uretilemedi');
        const { bas, y, hedef, items, yanlis, hi, engel, s, carp } = paket;
        const v = C.calistir(bas, ac(items)); if (!ayni(v[v.length - 1], hedef)) throw new Error('p5 6yas dogrulama');
        const GY = (H - sat * hu) / 2 + 1, X = 1;
        const eng = [...engel].map(e => { const [a, b] = e.split(',').map(Number); return { x: a, y: b, ikon: 'tas' }; });
        const M = (c, rr) => C.hucreMerkez({ x: X, y: GY, hucre: hu }, c, rr);
        let g = C.izgara({ x: X, y: GY, sut, sat, hucre: hu, hedef: { x: hedef[0], y: hedef[1], ikon: T[1] }, engeller: eng });
        // başlangıç: soluk Robi (boyama), bitiş: şaşkın Robi
        const [bx, by] = M(bas[0], bas[1]);
        g += C.robot(bx, by + hu * .04, hu * .8, { boya: true }) + C.basla(bx - hu * .36, by + hu * .34, 1.3);
        const [ex, ey] = M(s.son[0], s.son[1]);
        if (!ayni(s.son, bas)) g += C.robot(ex, ey + hu * .04, hu * .8, { ifade: 'sas' });
        if (carp) { const [tx, ty] = M(s.tas[0], s.tas[1]); g += patlama((ex + tx) / 2, (ey + ty) / 2 - hu * .3, 2.6); }
        // kod şeridi
        const KX = X + sut * hu + 4, cs = 8.4, cp = 9.6, KY = 13, BY = 29.2;
        g += C.yazi(KX, 4, `Robi'nin kodu — ${hataSay} hata var:`, { boy: 3.3, font: 'Baloo 2', hiza: 'start' });
        let x = KX;
        yanlis.forEach(it => {
          if (it.t === 'k') { g += C.okKart(it.d, x, KY, cs, {}); g += C.okKart(it.d, x, BY, cs, { bos: true, yazisiz: true }); x += cp; }
          else {
            const w = Math.max(22, cs + 4);
            g += C.dongu(x, KY - 1.4, w, C.okKartYuk(cs) + 2.8, it.n) + C.okKart(it.d, x + (w - cs) / 2, KY, cs, {});
            g += C.kutu(x, BY, w, cs, { kesik: 1, rx: 1.4 }) + C.yazi(x + w / 2, BY + cs / 2 + 1, 'kaç kez?', { boy: 2.4, renk: '#cbd5e1', kalin: 700 });
            x += w + 1.6;
          }
        });
        if (BS) { g += C.okKart('B', x + 1, KY, cs, {}); x += cp + 1; }
        g += C.yazi(KX, BY - 0.9, '↓ doğrusu', { boy: 2.4, hiza: 'start', kalin: 700, renk: '#64748b' });
        g += C.yazi(KX, 42.4, 'Hatalı kartı X\'le · altındaki kutuya doğru oku çiz.', { boy: 2.8, hiza: 'start', kalin: 800, renk: '#1e3a8a' });
        if (x > W + .5) throw new Error('p5 6yas kod genis: ' + x);
        const tarif = it => it.t === 'k' ? C.YON[it.d].ad : `${it.n} kez ${C.YON[it.d].ad}`;
        const cevap = hi.map(i => `${i + 1}. kart ${tarif(yanlis[i])} değil ${tarif(items[i])}`).join('; ');
        out.push({ yas: 6, yonerge: carp ? 'Robi taşa çarptı ve yolda kaldı! Kodun hatalarını bul, doğrusunu altına çiz.' : 'Robi hedefe varamadı! Kodun hatalarını bul, hatalı kartı X\'le, doğrusunu altına çiz.', beceri: 'hata ayıklama · düzeltme', icerik: C.svg(W, H, g), veliNotu: `Cevap (soldan): ${cevap}. Önce kodu matta parmakla deneyin: Robi nerede yoldan çıkıyor?` });
      }
    }
    return out;
  }
};

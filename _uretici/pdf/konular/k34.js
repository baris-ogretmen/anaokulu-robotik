/* Konu 34 · Robotun duyuları: sensörler (Sürüm 16 · konuya özel kitapçık) */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('Konu 34 doğrulama: ' + m); };
const cizgi = (x1, y1, x2, y2, o) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${(o && o.renk) || '#0f172a'}" stroke-width="${(o && o.k) || 1}" stroke-linecap="round"${o && o.kesik ? ' stroke-dasharray="1.4 1.1"' : ''}/>`;
const KOMUT_AD = c => C.YON[c].ad + (C.YON[c].alt ? ' ' + C.YON[c].alt : '');

/* Çocuk yüzü (boyanacak) */
function yuz(cx, cy, r) {
  const k = '#0f172a';
  return `<ellipse cx="${f(cx - r)}" cy="${f(cy + 1)}" rx="${f(r * .2)}" ry="${f(r * .3)}" fill="#fff" stroke="${k}" stroke-width="1"/><ellipse cx="${f(cx + r)}" cy="${f(cy + 1)}" rx="${f(r * .2)}" ry="${f(r * .3)}" fill="#fff" stroke="${k}" stroke-width="1"/>` +
    `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(r)}" fill="#fff" stroke="${k}" stroke-width="1.2"/>` +
    `<path d="M${f(cx - r * .85)},${f(cy - r * .45)} Q${f(cx - r * .3)},${f(cy - r * 1.25)} ${f(cx + r * .2)},${f(cy - r * .75)} Q${f(cx + r * .6)},${f(cy - r * 1.2)} ${f(cx + r * .85)},${f(cy - r * .45)}" fill="none" stroke="${k}" stroke-width="1"/>` +
    `<ellipse cx="${f(cx - r * .38)}" cy="${f(cy - r * .12)}" rx="${f(r * .14)}" ry="${f(r * .18)}" fill="#fff" stroke="${k}" stroke-width=".9"/><circle cx="${f(cx - r * .36)}" cy="${f(cy - r * .1)}" r="${f(r * .07)}" fill="${k}"/>` +
    `<ellipse cx="${f(cx + r * .38)}" cy="${f(cy - r * .12)}" rx="${f(r * .14)}" ry="${f(r * .18)}" fill="#fff" stroke="${k}" stroke-width=".9"/><circle cx="${f(cx + r * .4)}" cy="${f(cy - r * .1)}" r="${f(r * .07)}" fill="${k}"/>` +
    `<path d="M${f(cx)},${f(cy + r * .02)} Q${f(cx - r * .12)},${f(cy + r * .3)} ${f(cx + r * .06)},${f(cy + r * .32)}" fill="none" stroke="${k}" stroke-width=".9"/>` +
    `<path d="M${f(cx - r * .32)},${f(cy + r * .5)} Q${f(cx)},${f(cy + r * .78)} ${f(cx + r * .32)},${f(cy + r * .5)}" fill="#fff" stroke="${k}" stroke-width=".9"/>`;
}
/* Sensörlü robot (özgün çizim). o.bos: sensör yerleri boş kesik daire; o.boya: renksiz */
function sensorRobot(cx, cy, s, o) {
  o = o || {}; const k = '#0f172a', b = o.boya;
  const R = c => b ? '#fff' : c; const q = v => f(v * s);
  let g = `<g transform="translate(${f(cx)},${f(cy)})">`;
  g += `<line x1="0" y1="${q(-17)}" x2="0" y2="${q(-20.5)}" stroke="${k}" stroke-width="${q(.9)}"/><circle cx="0" cy="${q(-21.5)}" r="${q(1.4)}" fill="${R('#f97316')}" stroke="${k}" stroke-width="${q(.6)}"/>`;
  g += `<rect x="${q(-12)}" y="${q(-17)}" width="${q(24)}" height="${q(14)}" rx="${q(4)}" fill="${R('#bae6fd')}" stroke="${k}" stroke-width="${q(1)}"/>`;
  g += `<rect x="${q(-10)}" y="${q(-3)}" width="${q(20)}" height="${q(15)}" rx="${q(3)}" fill="${R('#7dd3fc')}" stroke="${k}" stroke-width="${q(1)}"/>`;
  g += `<rect x="${q(-13)}" y="${q(11)}" width="${q(26)}" height="${q(4)}" rx="${q(2)}" fill="${R('#fde047')}" stroke="${k}" stroke-width="${q(.9)}"/>`;
  g += `<circle cx="${q(-7)}" cy="${q(17.5)}" r="${q(3)}" fill="${R('#334155')}" stroke="${k}" stroke-width="${q(.9)}"/><circle cx="${q(7)}" cy="${q(17.5)}" r="${q(3)}" fill="${R('#334155')}" stroke="${k}" stroke-width="${q(.9)}"/>`;
  if (o.bos) {
    g += `<circle cx="0" cy="${q(-10)}" r="${q(4.6)}" fill="#fff" stroke="#94a3b8" stroke-width="${q(.6)}" stroke-dasharray="1.2 .9"/>`;
    g += `<circle cx="${q(-15.5)}" cy="${q(-10)}" r="${q(4.2)}" fill="#fff" stroke="#94a3b8" stroke-width="${q(.6)}" stroke-dasharray="1.2 .9"/>`;
    g += `<circle cx="0" cy="${q(13)}" r="${q(4.2)}" fill="#fff" stroke="#94a3b8" stroke-width="${q(.6)}" stroke-dasharray="1.2 .9"/>`;
  } else {
    g += `<circle cx="0" cy="${q(-10)}" r="${q(4.2)}" fill="${R('#1e293b')}" stroke="${k}" stroke-width="${q(.9)}"/><circle cx="0" cy="${q(-10)}" r="${q(2)}" fill="${R('#38bdf8')}" stroke="${k}" stroke-width="${q(.6)}"/>`;
    [-1, 1].forEach(d => { g += `<rect x="${q(d < 0 ? -15.5 : 12)}" y="${q(-13.5)}" width="${q(3.5)}" height="${q(7)}" rx="${q(1.5)}" fill="${R('#94a3b8')}" stroke="${k}" stroke-width="${q(.8)}"/>`; for (let i = 0; i < 3; i++) g += `<line x1="${q(d < 0 ? -15 : 12.5)}" y1="${q(-12 + i * 2)}" x2="${q(d < 0 ? -12.5 : 15)}" y2="${q(-12 + i * 2)}" stroke="${k}" stroke-width="${q(.4)}"/>`; });
    g += `<circle cx="${q(-4)}" cy="${q(4)}" r="${q(1.6)}" fill="${R('#16a34a')}" stroke="${k}" stroke-width="${q(.5)}"/><circle cx="${q(1)}" cy="${q(4)}" r="${q(1.6)}" fill="${R('#facc15')}" stroke="${k}" stroke-width="${q(.5)}"/><circle cx="${q(6)}" cy="${q(4)}" r="${q(1.6)}" fill="${R('#dc2626')}" stroke="${k}" stroke-width="${q(.5)}"/>`;
  }
  return g + '</g>';
}
/* Ampul (boyanacak) */
function ampul(x, y, r, o) {
  o = o || {}; const k = '#0f172a';
  let g = '';
  if (o.isin) for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g += cizgi(x + Math.cos(a) * r * 1.35, y + Math.sin(a) * r * 1.35, x + Math.cos(a) * r * 1.85, y + Math.sin(a) * r * 1.85, { renk: '#94a3b8', k: .6, kesik: 1 }); }
  g += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${o.dolu ? '#fde047' : '#fff'}" stroke="${k}" stroke-width=".8"/><rect x="${f(x - r * .45)}" y="${f(y + r * .85)}" width="${f(r * .9)}" height="${f(r * .7)}" rx=".4" fill="#fff" stroke="${k}" stroke-width=".7"/>`;
  return g;
}
/* Taralı (karanlık) hücre */
function golge(x, y, s) {
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(s)}" height="${f(s)}" fill="#e2e8f0"/>`;
  for (let i = 1; i < 6; i++) { const d = s * i / 3; g += `<line x1="${f(x + Math.max(0, d - s))}" y1="${f(y + Math.min(s, d))}" x2="${f(x + Math.min(s, d))}" y2="${f(y + Math.max(0, d - s))}" stroke="#94a3b8" stroke-width=".35"/>`; }
  return g;
}
/* En kısa yol (BFS) */
function enKisa(sut, sat, bas, hedef, yasak) {
  const ks = (x, y) => x + ',' + y; const onceki = new Map([[ks(bas[0], bas[1]), null]]); const q = [bas];
  while (q.length) {
    const [x, y] = q.shift(); if (x === hedef[0] && y === hedef[1]) break;
    ['I', 'S', 'G', 'L'].forEach(c => { const nx = x + C.YON[c].dx, ny = y + C.YON[c].dy, kk = ks(nx, ny); if (nx < 0 || ny < 0 || nx >= sut || ny >= sat || yasak.has(kk) || onceki.has(kk)) return; onceki.set(kk, [x, y, c]); q.push([nx, ny]); });
  }
  const yol = []; let cur = ks(hedef[0], hedef[1]); if (!onceki.has(cur)) return null;
  while (onceki.get(cur)) { const [px, py, c] = onceki.get(cur); yol.unshift(c); cur = ks(px, py); }
  return yol;
}
/* Otomatik kapı */
function otoKapi(cx, cy, s) {
  const q = v => f(v * s), k = '#0f172a';
  return `<g transform="translate(${f(cx)},${f(cy)})"><rect x="${q(-14)}" y="${q(-14)}" width="${q(28)}" height="${q(30)}" rx="${q(1)}" fill="#fff" stroke="${k}" stroke-width="${q(1)}"/>` +
    `<rect x="${q(-12)}" y="${q(-8)}" width="${q(11)}" height="${q(23)}" fill="#e0f2fe" stroke="${k}" stroke-width="${q(.7)}"/><rect x="${q(1)}" y="${q(-8)}" width="${q(11)}" height="${q(23)}" fill="#e0f2fe" stroke="${k}" stroke-width="${q(.7)}"/>` +
    `<rect x="${q(-4)}" y="${q(-13)}" width="${q(8)}" height="${q(3.6)}" rx="${q(1)}" fill="#334155"/><circle cx="0" cy="${q(-11.2)}" r="${q(1)}" fill="#f87171"/>` +
    `<path d="M${q(-3)},${q(-9)} Q0,${q(-7.4)} ${q(3)},${q(-9)} M${q(-5)},${q(-7.5)} Q0,${q(-5)} ${q(5)},${q(-7.5)}" fill="none" stroke="#64748b" stroke-width="${q(.5)}"/>` +
    `<path d="M${q(-5)},${q(3)} l${q(-4)},0 m0,0 l${q(1.6)},${q(-1.4)} m${q(-1.6)},${q(1.4)} l${q(1.6)},${q(1.4)} M${q(5)},${q(3)} l${q(4)},0 m0,0 l${q(-1.6)},${q(-1.4)} m${q(1.6)},${q(1.4)} l${q(-1.6)},${q(1.4)}" stroke="#0369a1" stroke-width="${q(.8)}" fill="none" stroke-linecap="round"/></g>`;
}
/* Sokak lambası */
function sokakLambasi(x, y, s, bos) {
  const q = v => f(v * s), k = '#0f172a';
  return `<g transform="translate(${f(x)},${f(y)})"><line x1="0" y1="${q(16)}" x2="0" y2="${q(-12)}" stroke="${k}" stroke-width="${q(1.2)}"/><path d="M0,${q(-12)} Q0,${q(-15)} ${q(5)},${q(-15)}" fill="none" stroke="${k}" stroke-width="${q(1.2)}"/><path d="M${q(2)},${q(-15)} L${q(9)},${q(-15)} L${q(7.5)},${q(-12)} L${q(3.5)},${q(-12)}Z" fill="${bos ? '#fff' : '#fde047'}" stroke="${k}" stroke-width="${q(.7)}"/><circle cx="${q(1.2)}" cy="${q(-12.6)}" r="${q(.9)}" fill="#64748b"/></g>`;
}

module.exports = {
  kopru: 'Robi\'ye komut vermeyi öğrendik → bugün makinelerin sensörle nasıl algıladığını keşfediyoruz → robot kararlarına hazırlanıyoruz.',
  sayfalar: [
    /* ---------- S2 · Beş Duyum ---------- */
    {
      baslik: 'Beş Duyum', emoji: '👀', kisa: 'duyularımı tanıyorum', alt: 'Görür, duyar, koklar, tadar, dokunuruz: algılamanın ilk adımı bizim bedenimiz.',
      olustur() {
        const g3 = yuz(86, 23, 15) + em(150, 12, '🔔', 11) + yz(150, 22.5, 'zil', { boy: 2.8, renk: '#475569' }) + em(22, 30, '🌸', 11) + yz(22, 40.5, 'çiçek', { boy: 2.8, renk: '#475569' }) +
          kesEgri(142, 12, 105, 24) + C.basla(142, 12, 1.6) + kesEgri(30, 30, 84, 28) + C.basla(30, 30, 1.6);
        const ust = [['👀', 'göz'], ['👂', 'kulak'], ['👃', 'burun'], ['👅', 'dil']];
        const alt = ['🍋', '🌈', '🥁', '🌹'];
        let g4 = ''; ust.forEach((u, i) => { const x = 26 + i * 40; g4 += em(x, 7, u[0], 8.5) + yz(x, 16, u[1], { boy: 2.7, renk: '#475569' }) + nokta(x, 19.5); });
        alt.forEach((a, i) => { const x = 26 + i * 40; g4 += nokta(x, 27.5) + em(x, 36, a, 9); });
        const lej = [['1', '👂'], ['2', '👃'], ['3', '👅'], ['4', '✋']];
        let g5 = C.kutu(3, 2, 38, 40, { dolgu: '#f8fafc', cizgi: '#cbd5e1' }) + em(12, 7.5, '🙈', 7) + yz(26, 9, 'gözler', { boy: 2.6 }) + yz(26, 12.2, 'kapalı', { boy: 2.6 });
        lej.forEach((l, i) => { const y = 18 + i * 6.8; g5 += yz(13, y + 1.2, l[0], { boy: 3.6, renk: '#7c3aed' }) + em(26, y, l[1], 6); });
        const es5 = [['🧊', 'buz soğuk mu?'], ['🔔', 'zil sesi'], ['🍯', 'bal tadı'], ['🧼', 'sabun kokusu']];
        es5.forEach((e, i) => { const x = 62 + i * 30; g5 += C.kutu(x - 13.5, 2, 27, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x, 12, e[0], 10) + yz(x, 24, e[1], { boy: 2.5, renk: '#475569' }) + sayiKutu(x, 34, 8); });
        const d6 = [['👀', 'gördüm'], ['👂', 'duydum'], ['👃', 'kokladım'], ['👅', 'tattım'], ['✋', 'dokundum']];
        let g6 = ''; d6.forEach((d, i) => { const x = 3 + i * 33.6; g6 += C.kutu(x, 2, 31.6, 40, { kesik: 1.1 }) + em(x + 6, 7.5, d[0], 6.5) + yz(x + 11, 8.6, d[1], { boy: 2.7, hiza: 'start', renk: '#475569' }); });
        return [
          B(3, 'Zil sesini kulakla duyarız, çiçeği burunla koklarız. İki yolun üzerinden geç.', 'duyular · ince motor', g3, 'Zil → kulak, çiçek → burun. Sonra yüzü birlikte boyayın; gözünü, kulağını, burnunu göstersin.'),
          B(4, 'Hangi duyu hangisini algılar? Üstteki duyudan alttaki resme çizgi çek.', 'duyular · eşleştirme', g4, 'Cevap: göz–gökkuşağı, kulak–davul, burun–gül, dil–limon. Limonu gerçekten tadıp yüz ifadesini konuşabilirsiniz.'),
          B(5, 'Gözlerin kapalı! Bunu hangi duyunla anlarsın? Soldaki numarayı kutuya yaz.', 'duyular · numara eşleme', g5, 'Cevap: buz 4 (el), zil 1 (kulak), bal 3 (dil), sabun 2 (burun). Gözü kapalı bu oyunu evde gerçek nesnelerle oynayın.'),
          B(6, 'Duyu dedektifi ol: bugün gördüğün, duyduğun, kokladığın, tattığın, dokunduğun birer şeyi çiz.', 'gözlem · kendi üretimi', g6, 'Her kutuya bir çizim yeter. Çizdiklerini anlatırken "Bunu hangi duyunla anladın?" diye sorun; cevaplar çocuğa özeldir.')
        ];
      }
    },
    /* ---------- S3 · Robotun Gözü, Kulağı ---------- */
    {
      baslik: 'Robotun Gözü', emoji: '🤖', kisa: 've kulağı: sensörler', alt: 'Robotlar algılamak için sensör kullanır: kamera görür, mikrofon sesi alır.',
      olustur() {
        let g3 = sensorRobot(86, 21, 1, { boya: true });
        g3 += em(22, 13, '👀', 9) + yz(22, 23, 'göz gibi:', { boy: 2.7, renk: '#475569' }) + yz(22, 28, 'KAMERA', { boy: 3.2, renk: '#0369a1' }) + cizgi(34, 13, 80, 11, { renk: '#94a3b8', k: .6, kesik: 1 });
        g3 += em(150, 13, '👂', 9) + yz(150, 23, 'kulak gibi:', { boy: 2.7, renk: '#475569' }) + yz(150, 28, 'MİKROFON', { boy: 3.2, renk: '#0369a1' }) + cizgi(138, 13, 101, 11, { renk: '#94a3b8', k: .6, kesik: 1 });
        let g4 = sensorRobot(42, 21, 1, { boya: true, bos: true });
        g4 += em(42, 11, '👀', 6) + em(26.5, 11, '👂', 6) + em(42, 34, '✋', 6);
        const st = [['📷', 'kamera'], ['🎤', 'mikrofon'], ['🖐️', 'dokunma']];
        st.forEach((s, i) => { const x = 98 + i * 25; g4 += `<circle cx="${f(x)}" cy="20" r="9.5" fill="#fff" stroke="#94a3b8" stroke-width=".9" stroke-dasharray="1.8 1.3"/>` + em(x, 18.5, s[0], 8) + yz(x, 35, s[1], { boy: 2.6, renk: '#475569' }); });
        g4 += em(88, 8, '✂️', 6);
        const sec = [
          ['🌙', 'karanlıkta yanan lamba', ['🎤', '🔆', '🖐️'], 1],
          ['👏', 'alkışla açılan oyuncak', ['🎤', '🖐️', '🔆'], 0],
          ['🚪', 'yaklaşınca açılan kapı', ['🔆', '🎤', '🏃'], 2],
          ['🧹', 'duvara değince dönen süpürge', ['🏃', '🖐️', '🎤'], 1]];
        let g5 = ''; sec.forEach((s, i) => { const x = 2 + (i % 2) * 85, y = 1 + Math.floor(i / 2) * 21.5; g5 += C.kutu(x, y, 83, 20.5, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x + 9, y + 8.5, s[0], 9) + yz(x + 3, y + 18, s[1], { boy: 2.5, hiza: 'start', renk: '#475569' }); s[2].forEach((o, j) => { g5 += em(x + 46 + j * 13, y + 8.5, o, 7) + yuvarlak(x + 46 + j * 13, y + 8.5, 5.4); }); });
        /* 6 yaş: mesafe sensörü şeritleri */
        const taslar = [0, 1, null], hu = 9.6, Y0 = 3.2; let g6 = '';
        g6 += yz(4, 7, 'Kod:', { boy: 3, hiza: 'start' });
        ['I', 'I', 'I'].forEach((c, i) => { g6 += C.okKart(c, 4 + i * 12, 10, 10.5); });
        g6 += C.okKart('B', 40, 10, 10.5);
        g6 += yz(4, 33, 'Kural: önündeki karede', { boy: 2.6, hiza: 'start', renk: '#7c3aed' }) + yz(4, 37.4, 'taş varsa Robi durur.', { boy: 2.6, hiza: 'start', renk: '#7c3aed' });
        const duraklar = [];
        taslar.forEach((t, i) => {
          const X = 72 + i * 32;
          /* benzetim */
          let y = 3; for (let a = 0; a < 3; a++) { if (t !== null && y - 1 === t) break; y--; }
          duraklar.push(y);
          g6 += C.izgara({ x: X, y: Y0, sut: 1, sat: 4, hucre: hu, robot: { x: 0, y: 3 }, engeller: t === null ? [] : [{ x: 0, y: t, ikon: 'tas' }], ikonlar: t === 1 || t === null ? [{ x: 0, y: 0, ikon: 'yildiz', boy: .6 }] : [] });
          g6 += yz(X + hu + 4, 24, 'ABC'[i], { boy: 4, renk: '#64748b' });
        });
        dogrula(duraklar.join() === '1,2,0', 'şerit durakları ' + duraklar.join());
        return [
          B(3, 'Robot kamerayla görür, mikrofonla duyar. Robotun kamerasını ve mikrofonlarını boya.', 'sensör · boyama', g3, 'Kamera bizim gözümüz gibi görüntü alır; mikrofon kulağımız gibi sesi alır. Boyarken "Robotun gözü nerede?" diye sorun.'),
          B(4, 'Sensör çıkartmalarını kes, robotun üstündeki ipucuna bakıp doğru yere yapıştır.', 'sensör · kes-yapıştır', g4, 'Makası bir büyük kullansın. Cevap: 👀 yerine kamera, 👂 yerine mikrofon, ✋ (ön tampon) yerine dokunma sensörü.'),
          B(5, 'Bu makine hangi sensörle çalışır? Her kutuda doğru sensörü yuvarlak içine al.', 'sensör · çıkarım', g5, 'Cevap: lamba 🔆 ışık, oyuncak 🎤 ses, kapı 🏃 hareket, süpürge 🖐️ dokunma. "Neden?" diye sorup açıklatın.'),
          B(6, 'Üç Robi aynı kodu yapıyor. Her Robi nerede durur? O kareye X koy, yıldıza ulaşanı boya.', 'sensör · kod · tahmin', g6, 'Cevap: A 2 kare gider (taşın önünde durur), B 1 kare gider, C yıldıza ulaşır. Mesafe sensörü de böyle engeli fark eder.')
        ];
      }
    },
    /* ---------- S4 · Algılayan Makine Avı ---------- */
    {
      baslik: 'Makine Avı', emoji: '🔎', kisa: 'algılayan makineleri bul', alt: 'Etrafımız çevreyi algılayan makinelerle dolu: evde ve yolda birlikte arıyoruz.',
      olustur() {
        let g3 = otoKapi(36, 20, 1.15) + yuvarlak(36, 22, 20) + em(92, 22, '🪑', 18) + yuvarlak(92, 22, 15) + em(145, 22, '🧸', 18) + yuvarlak(145, 22, 15);
        const ev = [['📱', 'dokunmatik', 'ekran'], ['📺', 'kumandayı', 'algılayan TV'], ['🌡️', 'termometre', ''], ['💡', 'sensörlü', 'gece lambası']];
        let g4 = ''; ev.forEach((e, i) => { const x = 3 + i * 34; g4 += C.kutu(x, 2, 32, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x + 16, 12, e[0], 11) + yz(x + 16, 25, e[1], { boy: 2.6, renk: '#475569' }) + yz(x + 16, 28.6, e[2], { boy: 2.6, renk: '#475569' }) + C.kutu(x + 12, 32, 8, 8, { kesik: 1 }); });
        g4 += C.kutu(140, 2, 29, 40, { kesik: 1.1 }) + yz(154.5, 8, 'Başka?', { boy: 2.8, renk: '#94a3b8' }) + yz(154.5, 12, 'çiz', { boy: 2.6, renk: '#94a3b8' });
        let g5 = `<line x1="2" y1="38" x2="140" y2="38" stroke="#94a3b8" stroke-width=".8"/>` + `<rect x="2" y="38" width="138" height="4" fill="#f1f5f9"/>`;
        g5 += sokakLambasi(12, 21, 1) + otoKapi(37, 22, .55) + em(60, 30, '🌳', 13) + em(81, 32, '🐈', 9) + em(101, 31, '🏧', 11) + em(124, 32, '🚲', 11);
        g5 += yz(156, 14, 'Kaç tane?', { boy: 2.9 }) + sayiKutu(156, 25, 10);
        let g6 = yz(4, 6, 'Bulduğum makine', { boy: 2.7, hiza: 'start', renk: '#475569' }) + yz(52, 6, 'Neyi algılıyor? Yuvarlak içine al.', { boy: 2.7, hiza: 'start', renk: '#475569' });
        const tur = [['🔆', 'ışık'], ['🔊', 'ses'], ['🖐️', 'dokunma'], ['🏃', 'hareket'], ['🌡️', 'sıcaklık']];
        [0, 1, 2].forEach(i => { const y = 8.5 + i * 11.8; g6 += C.kutu(3, y, 44, 10.8, { kesik: 1 }) + yz(7, y + 6.8, (i + 1) + '.', { boy: 3, hiza: 'start', renk: '#94a3b8' }); tur.forEach((t, j) => { const x = 60 + j * 23; g6 += em(x, y + 5.3, t[0], 6.5) + yuvarlak(x, y + 5.3, 4.8) + yz(x + 6, y + 6.4, t[1], { boy: 2.4, hiza: 'start', renk: '#64748b' }); }); });
        return [
          B(3, 'Hangisi seni görünce kendiliğinden açılır? Onun yuvarlağının üzerinden geç.', 'gözlem · ayırt etme', g3, 'Cevap: otomatik kapı. Üstündeki sensör yaklaşan kişiyi fark eder. Markete giderken birlikte kapının sensörünü arayın.'),
          B(4, 'Evde bu makineleri ara! Bulduklarının kutusuna ✓ koy, başka bulursan boş kutuya çiz.', 'gözlem · aileyle av', g4, 'Ekran dokunmayı, TV kumandanın görünmez ışığını, termometre sıcaklığı algılar. Evde olmayan boş kalır; sorun değil.'),
          B(5, 'Yolda hangi makineler çevreyi algılar? Onları yuvarlak içine al, kaç tane olduğunu kutuya yaz.', 'gözlem · sayma', g5, 'Cevap: 3 (sokak lambası, otomatik kapı, bankamatik ekranı). Ağaç, kedi ve bisiklet sensörlü makine değildir.'),
          B(6, 'Makine avı tablosu: bulduğun 3 makineyi çiz, her biri neyi algılıyor, yuvarlak içine al.', 'sınıflama · tablo', g6, 'Örnek: asansör düğmesi–dokunma, otomatik musluk–hareket, sokak lambası–ışık. Bir makinenin birden çok sensörü olabilir.')
        ];
      }
    },
    /* ---------- S5 · Işık Var mı? ---------- */
    {
      baslik: 'Işık Var mı?', emoji: '💡', kisa: 'aydınlık-karanlık kararı', alt: 'Işık sensörü ortamın aydınlık mı karanlık mı olduğunu ölçer; makine buna göre davranır.',
      olustur(k) {
        /* 3 yaş */
        let g3 = C.kutu(8, 2, 74, 40, { dolgu: '#fffbeb', cizgi: '#fcd34d' }) + C.ikon('gunes', 22, 12, 13) + sokakLambasi(60, 24, 1.05, true) + yz(45, 39, 'gündüz', { boy: 3, renk: '#92400e' });
        g3 += C.kutu(90, 2, 74, 40, { dolgu: '#eef2ff', cizgi: '#a5b4fc' }) + em(104, 11, '🌙', 9) + em(118, 8, '⭐', 6) + sokakLambasi(142, 24, 1.05, true) + yz(127, 39, 'gece', { boy: 3, renk: '#3730a3' });
        for (let i = 0; i < 7; i++) { const a = Math.PI * (.15 + i * .7 / 6); g3 += cizgi(142 + 5.8 * 1.05 + Math.cos(a) * 5, 24 - 12 * 1.05 + Math.sin(a) * 5, 142 + 5.8 * 1.05 + Math.cos(a) * 9, 24 - 12 * 1.05 + Math.sin(a) * 9, { renk: '#94a3b8', k: .6, kesik: 1 }); }
        /* 4 yaş */
        const sah = [['☀️', 'parkta, güneşli', '#fffbeb'], ['🌙', 'gece, sokakta', '#eef2ff'], ['🚇', 'karanlık tünelde', '#f1f5f9']];
        let g4 = ''; sah.forEach((s, i) => { const x = 3 + i * 56.3; g4 += C.kutu(x, 2, 54, 40, { dolgu: s[2], cizgi: '#cbd5e1' }) + em(x + 9, 10, s[0], 8) + C.robot(x + 27, 22, 20, { boya: true }) + ampul(x + 44, 16, 3, { isin: true }) + yz(x + 27, 39.5, s[1], { boy: 2.6, renk: '#475569' }); });
        /* 5 yaş */
        const kod5 = ['I', 'S', 'S', 'S', 'I'], bas = [0, 3], hu = 9.4, X5 = 62, Y5 = 3.2;
        const yol5 = C.calistir(bas, kod5); const karanlik5 = [[1, 2], [2, 2], [3, 1], [5, 0], [5, 3], [0, 0]];
        const ks = p => p[0] + ',' + p[1]; const kset = new Set(karanlik5.map(ks));
        const say5 = yol5.slice(1).filter(p => kset.has(ks(p))).length; dogrula(say5 === 3, 'k34 s5 5yaş sayı ' + say5);
        let g5 = C.izgara({ x: X5, y: Y5, sut: 7, sat: 4, hucre: hu });
        karanlik5.forEach(p => { g5 += golge(X5 + p[0] * hu + .25, Y5 + p[1] * hu + .25, hu - .5); });
        g5 += C.izgara({ x: X5, y: Y5, sut: 7, sat: 4, hucre: hu, robot: { x: 0, y: 3 } }).replace(/<rect[^>]*fill="#fff"[^>]*\/>/g, '');
        g5 += yz(4, 7, 'Kod:', { boy: 3, hiza: 'start' }) + kod5.map((c, i) => C.okKart(c, 4 + i * 10.6, 9.5, 9.4)).join('') + C.okKart('B', 4 + 5 * 10.6, 9.5, 9.4);
        g5 += golge(4, 28, 7) + `<rect x="4" y="28" width="7" height="7" fill="none" stroke="#64748b" stroke-width=".3"/>` + yz(13, 33.2, '= karanlık kare', { boy: 2.6, hiza: 'start', renk: '#475569' }) + yz(4, 41, 'Farlar kaç kez yandı?', { boy: 2.7, hiza: 'start' }) + sayiKutu(52, 39, 6.5);
        /* 6 yaş */
        const sut6 = 8, sat6 = 4, h6 = 9.4, X6 = 3, Y6 = 3.2, hedef6 = [6, 1];
        const kar6 = [[1, 3], [1, 2], [3, 2], [3, 3], [2, 0], [4, 0], [5, 0], [5, 2], [6, 2], [6, 3]];
        const kset6 = new Set(kar6.map(ks));
        const coz6 = enKisa(sut6, sat6, [0, 3], hedef6, kset6); dogrula(coz6 && coz6.length === 8, 'k34 s5 6yaş uzunluk ' + (coz6 && coz6.length));
        let g6 = C.izgara({ x: X6, y: Y6, sut: sut6, sat: sat6, hucre: h6 });
        kar6.forEach(p => { g6 += golge(X6 + p[0] * h6 + .25, Y6 + p[1] * h6 + .25, h6 - .5); });
        g6 += C.izgara({ x: X6, y: Y6, sut: sut6, sat: sat6, hucre: h6, robot: { x: 0, y: 3 }, hedef: { x: hedef6[0], y: hedef6[1], ikon: 'cicek' } }).replace(/<rect[^>]*fill="#fff"[^>]*\/>/g, '');
        const bx = X6 + sut6 * h6 + 5;
        g6 += yz(bx, 6, 'Kodum (8 kart):', { boy: 2.8, hiza: 'start' });
        for (let i = 0; i < 8; i++) g6 += C.okKart('I', bx + (i % 4) * 11.5, 9 + Math.floor(i / 4) * 12.5, 9.5, { bos: true, yazisiz: true });
        g6 += C.okKart('B', bx + 46, 15, 9.5, { yazisiz: true }) + golge(bx, 36, 5.5) + yz(bx + 7.5, 40, '= karanlık, girme!', { boy: 2.5, hiza: 'start', renk: '#475569' });
        return [
          B(3, 'Hava kararınca sokak lambası yanar. Gece resmindeki lambanın ışığını sarıya boya.', 'aydınlık-karanlık · boyama', g3, 'Gece resmindeki lamba boyanır. Sokak lambalarının çoğu ışık sensörü ya da saat ayarıyla yanar; akşam yürüyüşünde izleyin.'),
          B(4, 'Robi karanlığı fark edince ışığını yakar. Karanlık yerlerdeki Robi\'nin ampulünü boya.', 'ışık sensörü · karar', g4, 'Hayal oyunu: Robi\'ye ışık sensörü taktık. Cevap: gece sokakta ve tünelde ampul boyanır, güneşli parkta boyanmaz.'),
          B(5, 'Kodu oku, Robi\'nin yolunu çiz. Robi karanlık kareye girince farlarını yakar: kaç kez yaktı?', 'kod okuma · sayma', g5, 'Kod: İLERİ (yukarı), SAĞ, SAĞ, SAĞ, İLERİ (yukarı). Yolda 3 karanlık kare var, cevap 3. Hep birlikte parmakla sayın.'),
          B(6, 'Bu Robi karanlık karelere girmez. Çiçeğe giden yolu bul, kodunu 8 karta ok olarak çiz.', 'planlama · kod yazma', g6, 'Bir cevap: ' + coz6.map(c => C.YON[c].ad).join(', ') + '. İLERİ = yukarı. Karanlığa basmadan 8 adımda varan her yol doğrudur.')
        ];
      }
    },
    /* ---------- S6 · Dokun, Ses Çıksın ---------- */
    {
      baslik: 'Dokun, Ses Çıksın', emoji: '🔔', kisa: 'aileyle sensör oyunu', alt: 'Aile oyunu: büyüğümüz robot olur, çocuk sensörü uyarır; robot kurala göre tepki verir.',
      olustur() {
        let g3 = sensorRobot(70, 21, 1.05, { boya: true });
        g3 += `<circle cx="${f(70 - 10.5 * 1.05)}" cy="${f(21 - 1 * 1.05)}" r="3" fill="#fff" stroke="#0f172a" stroke-width=".7" stroke-dasharray="1 .7"/><circle cx="${f(70 + 10.5 * 1.05)}" cy="${f(21 - 1 * 1.05)}" r="3" fill="#fff" stroke="#0f172a" stroke-width=".7" stroke-dasharray="1 .7"/>`;
        g3 += em(28, 22, '👆', 13) + `<path d="M112,10 h44 a4,4 0 0 1 4,4 v10 a4,4 0 0 1 -4,4 h-36 l-6,6 l1,-6 h-3 a4,4 0 0 1 -4,-4 v-10 a4,4 0 0 1 4,-4z" fill="#fff" stroke="#0f172a" stroke-width=".7"/>` + yz(134, 22, 'Bip! Bip!', { boy: 5, renk: '#7c3aed' });
        const kart = [['🖐️', 'dokun', '🔔', '"bip" de'], ['👏', 'alkış', '🔄', 'dön'], ['🔦', 'ışık', '🛑', 'dur']];
        let g4 = em(5, 5, '✂️', 6);
        kart.forEach((kk, i) => { const x = 8 + i * 55; g4 += `<rect x="${f(x)}" y="3" width="50" height="38" rx="3" fill="#fff" stroke="#94a3b8" stroke-width=".7" stroke-dasharray="2 1.4"/>` + em(x + 12, 17, kk[0], 11) + yz(x + 12, 32, kk[1], { boy: 3 }) + yz(x + 25, 19, '→', { boy: 6, renk: '#94a3b8' }) + em(x + 38, 17, kk[2], 11) + yz(x + 38, 32, kk[3], { boy: 3, renk: '#7c3aed' }); });
        let g5 = C.kutu(2, 2, 46, 40, { dolgu: '#f8fafc', cizgi: '#cbd5e1' }) + yz(25, 7.5, 'Robotun kuralları', { boy: 2.8, renk: '#475569' });
        kart.forEach((kk, i) => { const y = 15 + i * 10; g5 += em(10, y, kk[0], 7) + yz(19, y + 1.4, '→', { boy: 4, renk: '#94a3b8' }) + em(28, y, kk[2], 7) + yz(34, y + 1, kk[3], { boy: 2.5, hiza: 'start', renk: '#7c3aed' }); });
        for (let i = 0; i < 4; i++) { const x = 55 + i * 29; g5 += yz(x + 12, 6.5, (i + 1) + '.', { boy: 3, renk: '#94a3b8' }) + C.kutu(x, 8.5, 24, 18, { kesik: 1.1 }) + yz(x + 12, 30.8, 'robot ne yaptı?', { boy: 2.4, renk: '#94a3b8' }) + C.kutu(x + 4, 32.5, 16, 9.5, { kesik: .9 }); if (i < 3) g5 += yz(x + 26.5, 19, '→', { boy: 4, renk: '#cbd5e1' }); }
        let g6 = yz(30, 7, 'Kaç adımdan duyuyor?', { boy: 2.8, renk: '#475569' });
        [1, 2, 3, 4, 5].forEach((a, j) => { const x = 66 + j * 21; g6 += em(x - 3, 6, '👣', 6) + yz(x + 4, 7.5, String(a), { boy: 3.4, renk: '#7c3aed' }); });
        [['🤫', 'fısıltı'], ['🗣️', 'normal ses'], ['👏', 'alkış']].forEach((s, i) => { const y = 11 + i * 10.7; g6 += C.kutu(3, y, 160, 10, { dolgu: i % 2 ? '#fff' : '#f8fafc', cizgi: '#e2e8f0' }) + em(12, y + 5, s[0], 7) + yz(20, y + 6.2, s[1], { boy: 2.8, hiza: 'start' }); [0, 1, 2, 3, 4].forEach(j => { g6 += C.kutu(62 + j * 21, y + 1.4, 7.2, 7.2, { kesik: .9 }); }); });
        return [
          B(3, 'Büyüğün robot olsun! Omzuna dokununca "bip" desin. Robotun dokunma düğmelerini boya.', 'dokunma sensörü · oyun', g3, 'Omuz düğmesine dokununca "bip", başka yere dokununca sessiz. Rolleri değiştirip çocuğu da robot yapın.'),
          B(4, 'Kural kartlarını kes. Bir kart göster; robot olan büyüğün kurala göre hareket etsin.', 'kural · kes-oyna', g4, 'Makası bir büyük kullansın. Dokununca "bip", alkışlayınca dön, el feneri yakınca dur. Robot sensörü gibi hemen tepki verin.'),
          B(5, 'Sırayı sen kur: 4 kutuya uyarıcı çiz (el, alkış, fener). Robot ne yaptı, alttaki kutuya çiz.', 'sıra · neden-sonuç', g5, 'Çocuk sırayı çizer, büyük robot olur ve kurala uyar. Örnek: alkış, dokun, ışık, alkış → dön, bip, dur, dön.'),
          B(6, 'Deney: Robot gözünü kapasın. 1, 2, 3… adım uzaktan ses çıkar. Duyduysa ✓, duymadıysa ✗ koy.', 'deney · tablo', g6, 'Uzaklaştıkça ses zayıflar. Ses sensörleri de belli bir uzaklığa kadar algılar. Sonuçları birlikte konuşun; doğru cevap sizin ölçümünüz.')
        ];
      }
    }
  ]
};

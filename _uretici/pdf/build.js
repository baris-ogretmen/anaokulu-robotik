/* PDF üretimi.
   node build.js test 15 [okul]      → cikti/test-15.html + cikti/test-15-s{N}.png (yalnız deneme)
   node build.js sayfa p3 15         → yalnız p3 sayfasının denemesi (cikti/p3-15.png)
   node build.js hepsi               → ../../pdf/{okul}-hafta-NN.pdf + ../../pdf/onizleme/… */
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./core');
const { KONULAR, OKULLAR, yasKomut } = require('./konular');
const KOK = path.join(__dirname, '..', '..');
const OKUL_LISTE = Object.assign({}, OKULLAR, { genel: { ad: 'Anaokulumuz', kisa: 'Anaokulu', logo: 'img/genel.png' } });

function sayfaModulleri() {
  const d = path.join(__dirname, 'sayfalar');
  return fs.readdirSync(d).filter(x => /^p\d+\.js$/.test(x)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)))
    .map(x => { delete require.cache[require.resolve(path.join(d, x))]; return Object.assign({ dosya: x }, require(path.join(d, x))); });
}
/* Sürüm 16: konu modülü (konular/k07.js gibi) */
function konuModulu(no) {
  const d = path.join(__dirname, 'konular', 'k' + String(no).padStart(2, '0') + '.js');
  if (!fs.existsSync(d)) return null;
  delete require.cache[require.resolve(d)]; return require(d);
}
function logoURI(okul) {
  const k = path.join(__dirname, 'logo', okul + '.jpg'); // küçük JPEG → PDF boyutu düşük
  if (fs.existsSync(k)) return 'data:image/jpeg;base64,' + fs.readFileSync(k).toString('base64');
  const p = path.join(KOK, OKUL_LISTE[okul].logo || 'img/genel.png');
  return fs.existsSync(p) ? 'data:image/png;base64,' + fs.readFileSync(p).toString('base64') : '';
}
function konuHTML(no, okul, sadece) {
  const k = KONULAR[no - 1];
  const O = Object.assign({ kod: okul, logoURI: logoURI(okul) }, OKUL_LISTE[okul]);
  let mods = sayfaModulleri();
  /* Sürüm 16: konuya özel kitapçık (konular/kNN.js) varsa 2–6. sayfalar ondan gelir; yoksa eski p2–p6 */
  const km16 = konuModulu(k.no);
  if (km16) mods = [mods[0]].concat(km16.sayfalar.map((m, i) => Object.assign({ dosya: 'p' + (i + 2) + '.js' }, m)));
  if (sadece) mods = mods.filter(m => m.dosya === sadece + '.js');
  const toplam = km16 ? km16.sayfalar.length + 1 : sayfaModulleri().length;
  const sayfaListe = km16 ? km16.sayfalar.map(m => [m.emoji, typeof m.baslik === 'function' ? m.baslik(k) : m.baslik, m.kisa || '']) : null;
  const sayfalar = mods.map(m => {
    const no2 = parseInt(m.dosya.slice(1));
    const ctx = { C, r: C.rng(k.no * 1009 + no2 * 97 + 7), yasKomut: y => yasKomut(k, y), okul: O, no: no2, toplam, KONULAR, sayfaListe, kopru: km16 ? km16.kopru : null };
    if (m.html) return m.html(k, ctx);
    const km = (k.esno && !km16) ? Object.assign({}, k, { no: k.esno, gercekNo: k.no }) : k;
    const bantlar = m.olustur(km, ctx);
    return C.sayfa({ qr: (km16 && process.env.DIJITAL_QR === '1') ? 'https://baris-ogretmen.github.io/anaokulu-robotik/e/?k=' + k.no + '&s=' + no2 : null, okul: O, konu: k, no: no2, toplam, baslik: typeof m.baslik === 'function' ? m.baslik(k) : m.baslik, emoji: m.emoji, alt: typeof m.alt === 'function' ? m.alt(k) : m.alt, bantlar });
  });
  return `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>Konu ${k.no} · ${C.esc(k.ad)}</title><link rel="stylesheet" href="../stil.css"></head><body>${sayfalar.join('')}</body></html>`;
}

async function tarayici() {
  const { chromium } = require('playwright-core');
  return chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--font-render-hinting=none'] });
}
async function htmlYukle(b, html, ad) {
  const dosya = path.join(__dirname, 'cikti', ad + '.html'); fs.writeFileSync(dosya, html);
  const p = await b.newPage({ viewport: { width: 900, height: 1200 }, deviceScaleFactor: 1.6 });
  const hatalar = []; p.on('pageerror', e => hatalar.push(e.message)); p.on('console', m => { if (m.type() === 'error') hatalar.push(m.text()); });
  await p.goto('file://' + dosya); await p.evaluate(() => document.fonts.ready);
  return { p, hatalar };
}
async function tasmaKontrol(p) {
  return p.evaluate(() => {
    const out = [];
    document.querySelectorAll('.page').forEach((pg, i) => {
      if (pg.scrollHeight > pg.clientHeight + 2) out.push(`sayfa ${i + 1}: sayfa taşıyor (${pg.scrollHeight}>${pg.clientHeight})`);
      pg.querySelectorAll('.bic').forEach((b, j) => { const s = b.querySelector('svg'); if (s && (s.getBoundingClientRect().height > b.getBoundingClientRect().height + 2)) out.push(`sayfa ${i + 1} bant ${j + 1}: çizim alana sığmıyor`); });
      pg.querySelectorAll('.bon b').forEach((t, j) => { if (t.scrollHeight > t.clientHeight + 2 || t.getBoundingClientRect().height > 12 * 3.78) out.push(`sayfa ${i + 1} bant ${j + 1}: yönerge çok uzun`); });
    });
    return out;
  });
}

(async () => {
  const [, , mod, a1, a2] = process.argv;
  fs.mkdirSync(path.join(__dirname, 'cikti'), { recursive: true });
  const b = await tarayici();
  if (mod === 'konu') { /* Sürüm 16: node build.js konu 7 → cikti/konu-7-s1..6.png + denetim */
    const no = parseInt(a1), okul = a2 || 'tugcem', ad = 'konu-' + no;
    const den = require('./denetle').denetle(no);
    const { p, hatalar } = await htmlYukle(b, konuHTML(no, okul), ad);
    const t = await tasmaKontrol(p); const els = await p.$$('.page');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(__dirname, 'cikti', `${ad}-s${i + 1}.png`) });
    console.log(JSON.stringify({ sayfa: els.length, tarayiciHata: hatalar, tasma: t, denetim: den.hatalar }));
    await b.close(); return;
  }
  if (mod === 'test' || mod === 'sayfa') {
    const no = parseInt(mod === 'test' ? a1 : a2) || 1, okul = (mod === 'test' ? a2 : 'tugcem') || 'tugcem', sadece = mod === 'sayfa' ? a1 : null;
    const ad = (sadece || 'test') + '-' + no;
    const { p, hatalar } = await htmlYukle(b, konuHTML(no, okul, sadece), ad);
    const t = await tasmaKontrol(p);
    const els = await p.$$('.page');
    for (let i = 0; i < els.length; i++) await els[i].screenshot({ path: path.join(__dirname, 'cikti', `${ad}-s${i + 1}.png`) });
    console.log(JSON.stringify({ sayfa: els.length, hatalar, tasma: t }));
  } else if (mod === 'hepsi') {
    const okullar = (a1 ? a1.split(',') : Object.keys(OKUL_LISTE));
    const pdfD = path.join(KOK, 'pdf'), onD = path.join(pdfD, 'onizleme'); fs.mkdirSync(onD, { recursive: true });
    const rapor = [];
    const sadeceNo = a2 ? a2.split(',').map(Number) : null; /* node build.js hepsi [okullar] [26,27,28] */
    for (const okul of okullar) for (const k of KONULAR.filter(x => !sadeceNo || sadeceNo.includes(x.no))) {
      const ad = `${okul}-hafta-${String(k.no).padStart(2, '0')}`;
      const { p, hatalar } = await htmlYukle(b, konuHTML(k.no, okul), ad);
      const t = await tasmaKontrol(p); if (hatalar.length || t.length) rapor.push({ ad, hatalar, tasma: t });
      await p.pdf({ path: path.join(pdfD, ad + '.pdf'), preferCSSPageSize: true, printBackground: true });
      const els = await p.$$('.page');
      for (let i = 0; i < els.length; i++) {
        if (i > 0 && okul !== 'genel') continue; // 2-6. sayfalar bütün okullarda aynı → tek ortak önizleme
        const hedef = i === 0 ? `${ad}-1.jpg` : `konu-${String(k.no).padStart(2, '0')}-${i + 1}.jpg`;
        await els[i].screenshot({ path: path.join(onD, hedef), type: 'jpeg', quality: 70, scale: 'css' });
      }
      await p.close(); process.stdout.write('.');
    }
    console.log('\n' + JSON.stringify(rapor));
  }
  await b.close();
})().catch(e => { console.error(e); process.exit(1); });

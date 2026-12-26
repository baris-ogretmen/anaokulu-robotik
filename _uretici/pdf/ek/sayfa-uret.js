/* Sürüm 21 · yeni sayfaların HTML'i (WeasyPrint ile PDF olur; tarayıcı gerekmez).
   node sayfa-uret.js konu <okul> <no,no|hepsi> <klasör>   → <okul>-NN-ek.html (7. ve 8. sayfa) + sayfalar.json (kapaktaki sayfa listesi)
   node sayfa-uret.js ek <okul> <no,no> <klasör>            → <okul>-ek.html (işlenmiş dersler için ayrı kitapçık) */
'use strict';
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '..');
const C = require('../core'), { KONULAR, OKULLAR } = require('../konular'), kivil = require('./kivil'), kodcuk = require('./kodcuk');
const YON = 'https://baris-ogretmen.github.io/anaokulu-robotik/y/?';
const OK = Object.assign({}, OKULLAR, { genel: { ad: 'Anaokulumuz', kisa: 'Anaokulu' } });
const okul = k => Object.assign({ kod: k, logoURI: 'data:image/jpeg;base64,' + fs.readFileSync(path.join(D, 'logo', k + '.jpg')).toString('base64') }, OK[k]);
const serit = (renk, bg, t) => `<div class="qs" style="--c:${renk};--bg:${bg}">${t}</div>`;
function kodcukS(k, O, no, toplam) { const s = kodcuk.sayfa(k); return C.sayfa({ qr: YON + 'k=' + k.no, okul: O, konu: k, no, toplam, baslik: s.baslik, emoji: s.emoji, alt: s.alt, bantlar: s.bantlar, ek: serit('#c2410c', '#fff7ed', `📲 <b>Sağ üstteki kareyi okutun:</b> Kodcuk’ta bu dersin oyunları açılır (${C.esc(s.oyunlar)}). Okuma bilmeden, resimli bloklarla; bir büyükle 10–15 dakika.`) }); }
function kivilS(k, O, no, toplam) { const s = kivil.sayfa(k); return C.sayfa({ qr: YON + 'u=' + k.no, okul: O, konu: k, no, toplam, baslik: s.baslik, emoji: s.emoji, alt: s.alt, bantlar: s.bantlar, ek: serit('#0369a1', '#f0f9ff', `📲 <b>Sağ üstteki kareyi okutun:</b> ${C.esc(s.dost)} ile bugünkü macera oyunda açılır. Vurma, kırma yok; yanlışta can gitmez. Bir büyükle 10–15 dakika.`) }); }
const sar = (b, t) => `<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>${C.esc(b)}</title><meta name="author" content="Barış Öğretmen"><link rel="stylesheet" href="${path.join(D, 'stil-ek.css')}"></head><body>${t}</body></html>`;
function ekKapak(O, L, toplam) {
  const kart = L.map((k, i) => `<div class="ed"><b>${i + 1}</b><span>${C.esc(k.ad)}<small>Konu ${k.no} · 🧩 Sayfa ${2 + i * 2} · 🦊 Sayfa ${3 + i * 2}</small></span></div>`).join('');
  return `<div class="page ekk"><div class="ekh"><div class="ekl"><img src="${O.logoURI}" alt=""></div><div><small>${C.esc(O.ad)} · Robotik ve Kodlama</small><h1>Kodcuk ve Kıvıl ek kitapçığı</h1><p>İşlediğimiz ${L.length} ders için yeni sayfalar · ${toplam} sayfa</p></div></div>
  <div class="ek2"><div>${C.svg(60, 34, C.robot(30, 18, 30, {}))}<h3>🧩 Kodcuk</h3><p>Okuma bilmeyen çocuklar için resimli blok kodlama. Çocuk blokları sıraya dizer, robot yürür.</p></div><div>${C.svg(60, 34, require('./ortak-cizim').kivil(30, 17, 26))}<h3>🦊 Kıvıl · Uçan Adalar</h3><p>Robot tilki Kıvıl her derste bir dosta yardım eder. Doğru kapıyı seçer, yolu kodlarız.</p></div></div>
  <h2>📚 Hangi ders hangi sayfada?</h2><div class="edl">${kart}</div>
  <div class="ekn">🏠 <b>Nasıl kullanılır?</b> Derste işlediğimiz konuların tekrarıdır; daha önce gelen kitapçıklarınız aynen geçerlidir. Her sayfada 3, 4, 5 ve 6 yaş bölümü var: çocuğunuz kendi yaşından başlasın, zorlamadan. Cevaplar “Veliye” notunda.</div>
  <div class="ekn" style="--c:#86efac;--bg:#f0fdf4">🖨️ <b>Yazıcınız varsa</b> A4 kâğıda yazdırın. Yoksa ekrandan birlikte bakıp cevapları parmakla gösterebilirsiniz. Sayfaların sağ üstündeki kare, o dersin oyununu açar.</div>
  <footer class="sf" style="margin-top:auto"><span>${C.esc(O.ad)} · Robotik ve Kodlama · <b>Barış Öğretmen</b> · WhatsApp 0507 631 92 87</span><span>Sayfa 1 / ${toplam}</span></footer></div>`;
}
const [, , mod, ok, nl, kl] = process.argv; if (mod) {
  const L = (nl === 'hepsi' ? KONULAR : nl.split(',').map(n => KONULAR[n - 1])); fs.mkdirSync(kl, { recursive: true });
  if (mod === 'konu') { const j = {}; for (const k of KONULAR) { const m = require('../konular/k' + String(k.no).padStart(2, '0') + '.js'); j[k.no] = m.sayfalar.map(x => [x.emoji, typeof x.baslik === 'function' ? x.baslik(k) : x.baslik, x.kisa || '']).concat([['🧩', 'Kodcuk', 'okumadan kodla'], ['🦊', 'Kıvıl', 'uçan adalar']]); } fs.writeFileSync(path.join(kl, 'sayfalar.json'), JSON.stringify(j)); }
  for (const o of (ok === 'hepsi' ? ['tugcem', 'melisa', 'ornek', 'genel'] : [ok])) { const O = okul(o);
    if (mod === 'konu') for (const k of L) { const nn = String(k.no).padStart(2, '0'); fs.writeFileSync(path.join(kl, `${o}-${nn}-ek.html`), sar('Konu ' + k.no, kodcukS(k, O, 7, 8) + kivilS(k, O, 8, 8))); }
    else { const T = 1 + L.length * 2; fs.writeFileSync(path.join(kl, `${o}-ek.html`), sar(O.ad + ' · Kodcuk ve Kıvıl ek kitapçığı', ekKapak(O, L, T) + L.map((k, i) => kodcukS(k, O, 2 + i * 2, T) + kivilS(k, O, 3 + i * 2, T)).join(''))); }
  }
}

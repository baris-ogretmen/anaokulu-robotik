'use strict';
/* Konu 30 · Algoritma: bir işi adım adım yapmak (Sürüm 16 konu modülü) */
const Z = require('../cizim');
const { C, W, H, em, yz, B } = Z;
const f = C.f;
const kontrol = (c, m) => { if (!c) throw new Error('k30 cevap hatası: ' + m); };
const etk = (x, y, t, o) => yz(x, y, t, Object.assign({ boy: 2.6, renk: '#475569' }, o || {}));
const halka = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .9"/>`;
const okSag = (x, y, renk) => `<path d="M${f(x - 2.4)},${f(y - 2.2)} L${f(x + 1.6)},${f(y)} L${f(x - 2.4)},${f(y + 2.2)}Z" fill="${renk || '#94a3b8'}"/>`;
const kart = (x, y, w, h, renk) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="2.4" fill="#fff" stroke="${renk || '#cbd5e1'}" stroke-width=".55"/>`;
const sayiKutu = (x, y, s) => C.kutu(x - s / 2, y - s / 2, s, s, { kesik: 1 });
/* doğru sıra → karışık gösterim: cevap metni üret */
const sirala = (goster, dogru) => goster.map(a => dogru.indexOf(a) + 1);

/* ---- Diş fırçalama çizimleri (merkez x,y; s ≈ genişlik) ---- */
function firca(x, y, s, macun) {
  const k = s / 20;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)}) rotate(-20)"><rect x="-10" y="-1.2" width="15" height="2.4" rx="1.2" fill="#38bdf8" stroke="#0f172a" stroke-width=".5"/><rect x="4" y="-2" width="6" height="2.4" rx=".5" fill="#fff" stroke="#0f172a" stroke-width=".45"/>${[5, 6.5, 8, 9.5].map(v => `<line x1="${v}" y1="-2" x2="${v}" y2="-4.6" stroke="#64748b" stroke-width=".55"/>`).join('')}${macun ? `<path d="M4.4,-4.6 C5,-7.6 7,-5.4 8,-7.4 C9,-5.6 10.6,-6.6 10,-4.6Z" fill="#7dd3fc" stroke="#0f172a" stroke-width=".4"/><path d="M5.6,-5.6 C6.6,-6.4 8,-5.6 9.2,-6" fill="none" stroke="#fff" stroke-width=".5"/>` : ''}</g>`;
}
function tup(x, y, s) { const k = s / 20; return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><path d="M-8,-3 L6,-4 L6,4 L-8,3Z" fill="#fff" stroke="#0f172a" stroke-width=".5"/><rect x="6" y="-1.8" width="3" height="3.6" rx=".5" fill="#f97316" stroke="#0f172a" stroke-width=".45"/><path d="M-5,0 h7" stroke="#38bdf8" stroke-width="1.6"/></g>`; }
function dis(x, y, s, gulen) {
  const k = s / 20;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><path d="M-7,-6 C-7,-10 -2,-10 0,-8 C2,-10 7,-10 7,-6 C7,-1 5,1 4.5,6 C4,9 2,9 1.6,6 C1.2,3 -1.2,3 -1.6,6 C-2,9 -4,9 -4.5,6 C-5,1 -7,-1 -7,-6Z" fill="#fff" stroke="#0f172a" stroke-width=".7"/><circle cx="-2.4" cy="-4.4" r=".8" fill="#0f172a"/><circle cx="2.4" cy="-4.4" r=".8" fill="#0f172a"/>${gulen ? '<path d="M-2.4,-2 Q0,0 2.4,-2" fill="none" stroke="#0f172a" stroke-width=".6"/>' : ''}</g>`;
}
function kopuk(x, y, s) { const k = s / 20; return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})" fill="#e0f2fe" stroke="#7dd3fc" stroke-width=".4"><circle cx="-6" cy="-6" r="2"/><circle cx="-3" cy="-8.5" r="1.4"/><circle cx="5" cy="-7" r="1.7"/><circle cx="7" cy="-3" r="1.1"/></g>`; }
function bardak(x, y, s, fircali) {
  const k = s / 20;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})">${fircali ? '<rect x="1" y="-14" width="2" height="14" rx="1" fill="#38bdf8" stroke="#0f172a" stroke-width=".45" transform="rotate(12)"/><rect x="0.2" y="-17" width="3" height="4" rx=".5" fill="#fff" stroke="#0f172a" stroke-width=".4" transform="rotate(12)"/>' : ''}<path d="M-6,-6 L6,-6 L4.6,8 L-4.6,8Z" fill="#fff" stroke="#0f172a" stroke-width=".6"/>${fircali ? '' : '<path d="M-5.6,-2 L5.6,-2 L4.6,8 L-4.6,8Z" fill="#bae6fd"/><circle cx="-1.6" cy="2" r=".7" fill="#fff"/><circle cx="1.6" cy="4.6" r=".5" fill="#fff"/>'}</g>`;
}
const DIS = {
  al: { ad: 'fırçayı al', ciz: (x, y, s) => firca(x, y, s * .95) },
  macun: { ad: 'macunu sür', ciz: (x, y, s) => firca(x + s * .1, y - s * .08, s * .85, true) + tup(x - s * .22, y + s * .3, s * .55) },
  fircala: { ad: 'dişleri fırçala', ciz: (x, y, s) => dis(x - s * .12, y + s * .04, s * .75, true) + firca(x + s * .2, y - s * .05, s * .62, true) + kopuk(x, y, s * .8) },
  calkala: { ad: 'ağzını çalkala', ciz: (x, y, s) => bardak(x, y, s * .85) },
  kaldir: { ad: 'fırçayı yıka, kaldır', ciz: (x, y, s) => bardak(x, y + s * .1, s * .7, true) }
};
function disSira(anahtarlar, o) {
  const n = anahtarlar.length, ara = W / n; let g = '';
  anahtarlar.forEach((a, i) => {
    const x = ara * i + ara / 2, w = ara - 4;
    g += kart(x - w / 2, 1.5, w, 41, o.renk) + DIS[a].ciz(x, 13.5, Math.min(w * .7, 24)) + etk(x, 29, DIS[a].ad, { boy: o.yaziBoy || 2.6 });
    g += o.kutu === 'nokta' ? C.kutu(x - 8, 32, 16, 8, { kesik: 1 }) : o.kutu === 'yuvarlak' ? halka(x, 36, 4.6) : sayiKutu(x, 36, 7.5);
    if (i < n - 1 && o.ok) g += okSag(x + ara / 2, 13.5);
  });
  return g;
}

/* ---- Sandviç çizimleri: katman(tur, x, yAlt, w, boya) → { g, h } ---- */
function katman(tur, x, y, w, boya) {
  const b = boya; let g = '', h = 0;
  if (tur === 'ekmek') { h = 4.6; g = `<rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" rx="2" fill="${b ? '#fff' : '#fcd9a5'}" stroke="#0f172a" stroke-width=".5"/><rect x="${f(x - w / 2 + 1.2)}" y="${f(y - h + 1)}" width="${f(w - 2.4)}" height="${f(h - 2)}" rx="1.2" fill="${b ? '#fff' : '#fef3c7'}" stroke="${b ? '#94a3b8' : 'none'}" stroke-width=".3" stroke-dasharray=".8 .6"/>`; }
  if (tur === 'peynir') { h = 2.8; g = `<path d="M${f(x - w / 2 - 1)},${f(y - h)} h${f(w + 2)} l-1.6,${f(h)} h${f(-w + 1.2)}Z" fill="${b ? '#fff' : '#fde047'}" stroke="#0f172a" stroke-width=".45"/><circle cx="${f(x - w * .2)}" cy="${f(y - 1.4)}" r=".6" fill="${b ? '#fff' : '#eab308'}" stroke="#0f172a" stroke-width=".2"/><circle cx="${f(x + w * .25)}" cy="${f(y - 1.3)}" r=".5" fill="${b ? '#fff' : '#eab308'}" stroke="#0f172a" stroke-width=".2"/>`; }
  if (tur === 'domates') { h = 2.8; g = [-.24, .24].map(d => `<ellipse cx="${f(x + d * w)}" cy="${f(y - h / 2)}" rx="${f(w * .22)}" ry="${f(h / 2)}" fill="${b ? '#fff' : '#ef4444'}" stroke="#0f172a" stroke-width=".45"/>`).join(''); }
  if (tur === 'marul') { h = 2.8; let d = `M${f(x - w / 2 - 1.5)},${f(y)}`; for (let i = 0; i <= 8; i++) d += ` Q${f(x - w / 2 - 1.5 + (i + .5) * (w + 3) / 9)},${f(y - h - .8)} ${f(x - w / 2 - 1.5 + (i + 1) * (w + 3) / 9)},${f(y - h + .6)}`; d += ` L${f(x + w / 2 + 1.5)},${f(y)}Z`; g = `<path d="${d}" fill="${b ? '#fff' : '#4ade80'}" stroke="#0f172a" stroke-width=".45"/>`; }
  if (tur === 'bos') { h = 3.6; g = `<rect x="${f(x - w / 2)}" y="${f(y - h)}" width="${f(w)}" height="${f(h)}" rx="1.2" fill="#fff" stroke="#94a3b8" stroke-width=".45" stroke-dasharray="1.2 .8"/>`; }
  return { g, h };
}
const tabak = (x, y, w) => `<ellipse cx="${f(x)}" cy="${f(y + 1)}" rx="${f(w * .7)}" ry="1.8" fill="#f1f5f9" stroke="#0f172a" stroke-width=".45"/>`;
function sandvic(x, yAlt, katlar, w, boya, ara) {
  let g = tabak(x, yAlt, w), y = yAlt;
  katlar.forEach(t => { const k = katman(t, x, y, w, boya); g += k.g; y -= k.h + (ara || 0); });
  return g;
}
const MALZ = { ekmek: ['🍞', 'ekmek'], peynir: ['🧀', 'peynir'], domates: ['🍅', 'domates'], marul: ['🥬', 'marul'] };

/* ---- Kardan adam aşamaları ---- */
function kardan(x, y, a) { // a: 1 büyük top, 2 iki top, 3 + yüz, 4 + şapka, atkı
  let g = `<circle cx="${f(x)}" cy="${f(y + 6)}" r="7" fill="#fff" stroke="#0f172a" stroke-width=".55"/>`;
  if (a >= 2) g += `<circle cx="${f(x)}" cy="${f(y - 4)}" r="4.8" fill="#fff" stroke="#0f172a" stroke-width=".55"/>`;
  if (a >= 3) g += `<circle cx="${f(x - 1.6)}" cy="${f(y - 5)}" r=".6" fill="#0f172a"/><circle cx="${f(x + 1.6)}" cy="${f(y - 5)}" r=".6" fill="#0f172a"/><path d="M${f(x)},${f(y - 3.8)} l4,1 l-4,.6Z" fill="#f97316" stroke="#0f172a" stroke-width=".25"/>`;
  if (a >= 4) g += `<rect x="${f(x - 3.4)}" y="${f(y - 13)}" width="6.8" height="4.6" fill="#1e293b"/><rect x="${f(x - 5)}" y="${f(y - 8.8)}" width="10" height="1.2" fill="#1e293b"/><path d="M${f(x - 4.4)},${f(y + .2)} h8.8 v1.8 h-8.8Z M${f(x + 2)},${f(y + 1.8)} v4 h2 v-4Z" fill="#ef4444" stroke="#0f172a" stroke-width=".25"/>`;
  return g;
}

/* ---- Bitki aşamaları: saksı + 0 tohum, 1 filiz, 2 fidan, 3 çiçek, 4 solgun ---- */
function saksi(x, y, a, s, boya) {
  const k = (s || 20) / 20, b = boya; let g = '';
  g += `<path d="M-6,0 L6,0 L4.6,8 L-4.6,8Z" fill="${b ? '#fff' : '#c2410c'}" stroke="#0f172a" stroke-width=".6"/><rect x="-7" y="-1.6" width="14" height="2.4" rx=".6" fill="${b ? '#fff' : '#ea580c'}" stroke="#0f172a" stroke-width=".55"/>`;
  const yesil = b ? '#fff' : '#22c55e';
  if (a === 0) g += `<ellipse cx="0" cy="3.6" rx="1.6" ry="1.1" fill="${b ? '#fff' : '#92400e'}" stroke="#0f172a" stroke-width=".4"/><path d="M-5.4,1.6 h10.8" stroke="#78350f" stroke-width=".4" stroke-dasharray=".8 .6"/>`;
  if (a === 1) g += `<path d="M0,-1.6 v-4" stroke="#15803d" stroke-width=".7"/><path d="M0,-5 C-3,-7 -4,-4.6 -3.6,-4 C-2,-3.6 -1,-4 0,-5Z M0,-5 C3,-7 4,-4.6 3.6,-4 C2,-3.6 1,-4 0,-5Z" fill="${yesil}" stroke="#0f172a" stroke-width=".35"/>`;
  if (a === 2) g += `<path d="M0,-1.6 v-11" stroke="#15803d" stroke-width=".8"/>${[[-5, -1], [-9, 1], [-7.5, -1], [-11.5, 1]].map(([yy, s2]) => `<path d="M0,${yy} C${s2 * 3},${yy - 2.6} ${s2 * 4.6},${yy} ${s2 * 4.6},${yy + .6} C${s2 * 2.6},${yy + 1.4} ${s2 * 1},${yy + .8} 0,${yy}Z" fill="${yesil}" stroke="#0f172a" stroke-width=".35"/>`).join('')}`;
  if (a === 3) g += `<path d="M0,-1.6 v-10" stroke="#15803d" stroke-width=".8"/><path d="M0,-5 C-3,-7 -4.6,-5 -4.4,-4.4 C-2.6,-3.6 -1,-4 0,-5Z" fill="${yesil}" stroke="#0f172a" stroke-width=".35"/>${[0, 72, 144, 216, 288].map(r => `<ellipse cx="0" cy="-15" rx="1.8" ry="2.6" transform="rotate(${r} 0 -12.4)" fill="${b ? '#fff' : '#f472b6'}" stroke="#0f172a" stroke-width=".35"/>`).join('')}<circle cx="0" cy="-12.4" r="1.6" fill="${b ? '#fff' : '#fde047'}" stroke="#0f172a" stroke-width=".35"/>`;
  if (a === 4) g += `<path d="M0,-1.6 C0,-5 1,-6 3,-6.4" fill="none" stroke="#a16207" stroke-width=".7"/><path d="M3,-6.4 C4.6,-6 5,-4 4.6,-3 C3.6,-3.4 3,-4.6 3,-6.4Z" fill="${b ? '#fff' : '#ca8a04'}" stroke="#0f172a" stroke-width=".35"/>`;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})">${g}</g>`;
}
const BITKI = ['tohum', 'filiz', 'fidan', 'çiçek'];

module.exports = {
  kopru: 'Robotun söyleneni yaptığını öğrendik → bu hafta bir işi adım adım, doğru sırayla yapmayı (algoritmayı) keşfediyoruz → yakında ok kartlarını sıraya dizip robota yol tarif edeceğiz.',
  sayfalar: [
    /* 1 · Diş Fırçalama Sırası */
    {
      baslik: 'Diş Fırçalama Sırası', emoji: '🪥', kisa: 'resimleri sırala', alt: 'Algoritma, bir işin adımlarının sırasıdır. Dişlerimizi de sırayla fırçalarız.',
      olustur() {
        const D = ['al', 'macun', 'fircala', 'calkala', 'kaldir'];
        const g3k = ['fircala', 'macun'];
        let g3 = '';
        g3k.forEach((a, i) => { const x = 50 + i * 72; g3 += kart(x - 28, 1.5, 56, 41, '#99f6e4') + DIS[a].ciz(x, 14, 26) + etk(x, 30, DIS[a].ad, { boy: 3 }) + halka(x, 37, 4.4); });
        g3 += yz(86, 20, '?', { boy: 8, renk: '#0d9488' });
        const s4 = ['calkala', 'macun', 'fircala'], s5 = ['fircala', 'al', 'calkala', 'macun'], s6 = ['macun', 'kaldir', 'fircala', 'al', 'calkala'];
        const d4 = ['macun', 'fircala', 'calkala'], d5 = ['al', 'macun', 'fircala', 'calkala'];
        const c4 = sirala(s4, d4), c5 = sirala(s5, d5), c6 = sirala(s6, D);
        kontrol(c6.join('') === '25314', 'diş 6 yaş sırası');
        const yazC = (s, c) => s.map((a, i) => DIS[a].ad + ' ' + c[i]).join(', ');
        return [
          B(3, 'Önce hangisi yapılır? Önce yapılan resmin altındaki yuvarlağı boya.', 'önce–sonra', g3, 'Cevap: önce macunu süreriz (2. resim), sonra fırçalarız. Akşam fırçalarken "önce… sonra…" diye birlikte söyleyin.'),
          B(4, 'Dişler nasıl fırçalanır? Kutulara sırayla 1, 2, 3 nokta koy.', 'algoritma · sıra', disSira(s4, { kutu: 'nokta', renk: '#fbcfe8', yaziBoy: 2.8 }), 'Cevap: ' + yazC(s4, c4) + ' nokta. "Algoritma = bir işin adım adım sırası."'),
          B(5, 'Diş fırçalama algoritması: 4 adımı sırala, kutulara 1\'den 4\'e kadar yaz.', 'algoritma · sıralama', disSira(s5, { renk: '#ddd6fe' }), 'Cevap: ' + yazC(s5, c5) + '. Bir adım atlanırsa ne olur? Konuşun.'),
          B(6, '5 adımlık algoritmayı sırala, kutulara yaz. Hangi adım atlanırsa iş bozulur?', 'algoritma · akıl yürütme', disSira(s6, { renk: '#bfdbfe', yaziBoy: 2.5 }), 'Cevap: ' + yazC(s6, c6) + '. Macun atlanırsa temizlik eksik kalır.')
        ];
      }
    },
    /* 2 · Sandviç Ustası */
    {
      baslik: 'Sandviç Ustası', emoji: '🥪', kisa: 'malzeme sırası', alt: 'Sandviç de bir algoritmadır: katlar alttan üste, sırayla konur.',
      olustur() {
        // 3 yaş: boyama
        let g3 = `<g transform="translate(56,37) scale(1.9) translate(-56,-37)">` + sandvic(56, 37, ['ekmek', 'peynir', 'ekmek'], 34, true, .8) + '</g>';
        g3 += `<rect x="104" y="9" width="9" height="6" rx="1.4" fill="#fcd9a5" stroke="#0f172a" stroke-width=".4"/>` + etk(116, 13.5, 'ekmek: kahverengi', { hiza: 'start', boy: 2.8 }) + `<rect x="104" y="22" width="9" height="6" rx="1.4" fill="#fde047" stroke="#0f172a" stroke-width=".4"/>` + etk(116, 26.5, 'peynir: sarı', { hiza: 'start', boy: 2.8 });
        // 4 yaş: doğru mu komik mi?
        let g4 = sandvic(42, 33, ['ekmek', 'peynir', 'domates', 'ekmek'], 34) + halka(42, 23, 20).replace('r="20"', 'r="19"');
        g4 += tabak(128, 33, 34) + katman('peynir', 128, 33, 30).g + katman('domates', 128, 30.2, 30).g + katman('ekmek', 128, 27.4, 34).g + katman('ekmek', 128, 22.8, 34).g + halka(128, 23, 19);
        g4 += yz(17, 8, 'A', { boy: 3.6, renk: '#9d174d' }) + yz(103, 8, 'B', { boy: 3.6, renk: '#9d174d' }) + em(86, 20, '🤔', 9);
        // 5 yaş: tarif kartı → tabakta uygula
        const tarif5 = ['ekmek', 'marul', 'peynir', 'ekmek'];
        let g5 = kart(3, 2, 70, 40, '#c4b5fd') + yz(38, 7.6, 'TARİF', { boy: 3.2, renk: '#5b21b6' });
        tarif5.forEach((m, i) => { const x = 13 + i * 16.5; g5 += yz(x, 16, String(i + 1), { boy: 3, renk: '#7c3aed' }) + em(x, 25, MALZ[m][0], 9) + etk(x, 36, MALZ[m][1], { boy: 2.5 }) + (i < 3 ? okSag(x + 8.3, 25, '#c4b5fd') : ''); });
        g5 += okSag(84, 22, '#7c3aed') + tabak(126, 38, 50);
        [0, 1, 2, 3].forEach(i => { const y = 38 - i * 7.6; g5 += katman('bos', 126, y, 50).g.replace('height="3.6"', 'height="5.6"').replace(`y="${f(y - 3.6)}"`, `y="${f(y - 5.6)}"`) + yz(98, y - 1.4, String(i + 1), { boy: 2.8, renk: '#7c3aed' }); });
        // 6 yaş: kendi tarifin (ilk ve son kat ekmek)
        let g6 = kart(3, 2, 34, 40, '#bfdbfe') + yz(20, 7.4, 'Malzemeler', { boy: 2.7, renk: '#1e3a8a' });
        ['ekmek', 'peynir', 'domates', 'marul'].forEach((m, i) => { g6 += em(13 + (i % 2) * 14, 16 + Math.floor(i / 2) * 13, MALZ[m][0], 8) + etk(13 + (i % 2) * 14, 22.6 + Math.floor(i / 2) * 13, MALZ[m][1], { boy: 2.4 }); });
        g6 += yz(80, 7.4, 'Tarifim: 5 adım', { boy: 2.8, renk: '#1e3a8a' });
        [0, 1, 2, 3, 4].forEach(i => { const x = 48 + i * 15; g6 += C.kutu(x - 6, 11, 12, 12, { kesik: 1 }) + yz(x, 28, String(i + 1), { boy: 2.8, renk: '#64748b' }); });
        g6 += em(48, 17, '🍞', 7) + em(108, 17, '🍞', 7) + etk(80, 37, 'ilk ve son kat: ekmek', { boy: 2.6 });
        g6 += tabak(146, 40, 30);
        [0, 1, 2, 3, 4].forEach(i => { g6 += katman('bos', 146, 40 - i * 6.6, 30).g.replace('height="3.6"', 'height="5"').replace(`y="${f(40 - i * 6.6 - 3.6)}"`, `y="${f(40 - i * 6.6 - 5)}"`); });
        return [
          B(3, 'Sandviçin katlarını boya: ekmekleri kahverengiye, peyniri sarıya.', 'renk · katman', g3, 'Alttan say: ekmek, peynir, ekmek. "Önce alt ekmek, sonra peynir, en son üst ekmek" diye sırayı birlikte söyleyin.'),
          B(4, 'Hangi sandviç doğru sırayla yapılmış? Doğru olanı yuvarla; komik olana gül!', 'doğru sıra · mizah', g4, 'Cevap: A. B\'de peynir tabakta, iki ekmek üst üste kalmış: sıra karışınca iş bozulur. Algoritmada sıra önemlidir.'),
          B(5, 'Tarifi oku! Katları tabağa alttan üste, tarifteki sırayla çiz ya da boya.', 'algoritma uygulama', g5, 'Alttan üste: 1 ekmek, 2 marul, 3 peynir, 4 ekmek. Mutfakta gerçek bir sandviçi tarife bakarak birlikte yapın.'),
          B(6, 'Kendi sandviç tarifini yaz: 5 kat seç, ilk ve son kat ekmek olsun. Sonra tabağa çiz.', 'algoritma tasarlama', g6, 'Ortadaki 3 kat serbest. Ekmek en sona konmazsa ne olur? Sandviç tutulamaz! Tarif ile tabaktaki çizim aynı mı, kontrol edin.')
        ];
      }
    },
    /* 3 · Karışık Sıra Şaşkınlığı */
    {
      baslik: 'Karışık Sıra Şaşkınlığı', emoji: '😵', kisa: 'bozuk sırayı bul', alt: 'Adımların sırası karışırsa iş bozulur. Karışan adımları bulalım!',
      olustur() {
        // 3 yaş: çorap-ayakkabı
        let g3 = '';
        [[['🧦', '👟'], 'A'], [['👟', '🧦'], 'B']].forEach(([p, h], i) => { const x = 44 + i * 84; g3 += kart(x - 38, 2, 76, 40, '#99f6e4') + em(x - 16, 18, p[0], 14) + okSag(x, 18, '#0d9488') + em(x + 16, 18, p[1], 14) + etk(x - 16, 31, 'önce') + etk(x + 16, 31, 'sonra') + halka(x, 37.6, 3.8) + yz(x - 33, 7.6, h, { boy: 3.2, renk: '#0f766e' }); });
        // 4 yaş: kek — iki resim yer değiştirmiş
        const kek = [['🥚', 'yumurtayı kır'], ['🎂', 'kek pişti'], ['🥣', 'karıştır']];
        let g4 = '';
        kek.forEach((k, i) => { const x = 30 + i * 56; g4 += kart(x - 24, 2, 48, 40, '#fbcfe8') + yz(x - 19, 8, String(i + 1), { boy: 3, renk: '#9d174d' }) + em(x, 18, k[0], 14) + etk(x, 33, k[1], { boy: 3 }) + (i < 2 ? okSag(x + 28, 18, '#db2777') : ''); });
        // 5 yaş: kardan adam (2. ve 3. resim yer değiştirmiş)
        const k5 = [1, 3, 2, 4];
        let g5 = '';
        k5.forEach((a, i) => { const x = 22 + i * 42.5; g5 += kart(x - 19, 2, 38, 40, '#ddd6fe') + yz(x - 14.5, 7.6, String(i + 1), { boy: 3, renk: '#5b21b6' }) + kardan(x, 22, a) + (i < 3 ? okSag(x + 21.3, 22, '#7c3aed') : ''); });
        kontrol(k5[1] > k5[2], 'kardan adam karışık olmalı');
        // 6 yaş: Robi'nin giyinme kodu
        const giy = [['👖', 'pantolon'], ['👟', 'ayakkabı'], ['🧦', 'çorap'], ['👕', 'tişört'], ['🧥', 'mont']];
        let g6 = '';
        giy.forEach((k, i) => { const x = 13 + i * 22; g6 += kart(x - 10, 10, 20, 26, '#bfdbfe') + yz(x - 6.5, 14.6, String(i + 1), { boy: 2.6, renk: '#1e3a8a' }) + em(x, 22, k[0], 9) + etk(x, 32.5, k[1], { boy: 2.4 }) + (i < 4 ? okSag(x + 11, 23, '#2563eb') : ''); });
        g6 += C.robot(138, 22, 26, { ifade: 'sas' }) + em(138, 39, '👟', 7) + em(139.5, 37, '🧦', 6);
        g6 += `<path d="M150,6 h18 a2,2 0 0 1 2,2 v8 a2,2 0 0 1 -2,2 h-12 l-3,3 v-3 h-3 a2,2 0 0 1 -2,-2 v-8 a2,2 0 0 1 2,-2Z" fill="#fff" stroke="#94a3b8" stroke-width=".4"/>` + yz(160, 11.4, 'Çorabım', { boy: 2.5 }) + yz(160, 15.4, 'dışarıda!', { boy: 2.5 });
        g6 += etk(56, 6, 'Robi bu sırayla giyindi:', { boy: 2.8 });
        return [
          B(3, 'Hangisi doğru sıra? Önce çorap mı, ayakkabı mı? Doğru olanın yuvarlağını boya.', 'sıra · doğru-yanlış', g3, 'Cevap: A (önce çorap, sonra ayakkabı). B komik: ayakkabının üstüne çorap giyilmez! Giyinirken sırayı söyletin.'),
          B(4, 'Kek yaparken iki resim yer değiştirmiş. O iki resmi bul, yuvarlak içine al.', 'hata bulma · sıra', g4, 'Cevap: "kek pişti" ile "karıştır" yer değiştirmiş. Doğrusu: yumurtayı kır, karıştır, kek pişti.'),
          B(5, 'Kardan adam yapılırken bir resim yanlış yerde. Onu yuvarla, doğru yerini okla göster.', 'hata ayıklama · gözlem', g5, 'Cevap: 2. resim (yüzü olan) 3. sıraya gitmeli; önce iki top, sonra yüz. İpucu: yüz bir kez çizilince kaybolmaz!'),
          B(6, 'Robi giyinirken iki kartın yeri karışmış. O iki kartı yuvarla, aralarına ↔ çiz.', 'hata ayıklama · algoritma', g6, 'Cevap: 2. kart (ayakkabı) ile 3. kart (çorap) yer değiştirmeli. Doğrusu: pantolon, çorap, ayakkabı, tişört, mont.')
        ];
      }
    },
    /* 4 · Fidan Büyüyor */
    {
      baslik: 'Fidan Büyüyor', emoji: '🌱', kisa: 'büyüme sırası', alt: 'Doğada da adımlar vardır: tohum → filiz → fidan → çiçek.',
      olustur() {
        // 3 yaş
        const g3 = saksi(30, 22, 0, 30) + etk(30, 40, 'tohum', { boy: 3 }) + Z.kesEgri(48, 26, 118, 26, 1.5) + C.basla(48, 26, 1.8) + saksi(140, 27, 3, 28, true) + etk(140, 42.5, 'çiçek', { boy: 3 });
        // 4 yaş: büyüme merdiveni, 3. basamak boş
        let g4 = '';
        [0, 1, 2, 3].forEach(i => {
          const x = 24 + i * 40, ust = 38 - i * 5;
          g4 += `<rect x="${f(x - 18)}" y="${f(ust)}" width="36" height="${f(44 - ust)}" fill="#fef3c7" stroke="#d97706" stroke-width=".4"/>`;
          g4 += i === 2 ? `<rect x="${f(x - 9)}" y="${f(ust - 22)}" width="18" height="21" rx="2" fill="#fff" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.2 .8"/>` + yz(x, ust - 9, '?', { boy: 6, renk: '#db2777' }) : saksi(x, ust - 7.4, i, 16);
          g4 += etk(x, ust + 5, i === 2 ? '' : BITKI[i], { boy: 2.6 });
        });
        // 5 yaş: dağınık saksılar, büyüme yolunu okla
        const yer5 = [[3, 26, 22], [0, 66, 26], [2, 108, 26], [1, 148, 22]]; // [aşama, x, y]
        let g5 = '';
        yer5.forEach(([a, x, y]) => { g5 += saksi(x, y, a, 18) + etk(x, y + 13.6, BITKI[a], { boy: 2.6 }) + Z.nokta(x + 10, y + 3); });
        g5 += C.basla(66 - 12, 29, 1.6);
        // 6 yaş: dallanan algoritma
        let g6 = saksi(10, 24, 0, 14) + etk(10, 38, 'tohum', { boy: 2.4 }) + okSag(22, 26, '#64748b') + saksi(33, 24, 1, 14) + etk(33, 38, 'filiz', { boy: 2.4 }) + okSag(45, 26, '#64748b');
        g6 += `<path d="M60,14 L72,25 L60,36 L48,25Z" fill="#ede9fe" stroke="#7c3aed" stroke-width=".55"/>` + em(60, 21.5, '💧', 6) + yz(60, 30, 'sulandı mı?', { boy: 2.4 });
        g6 += `<path d="M72,25 C78,25 78,11 84,11" fill="none" stroke="#16a34a" stroke-width=".7"/><path d="M72,25 C78,25 78,36 84,36" fill="none" stroke="#dc2626" stroke-width=".7"/>` + yz(79, 8.5, 'EVET', { boy: 2.5, renk: '#16a34a' }) + yz(79, 42.6, 'HAYIR', { boy: 2.5, renk: '#dc2626' });
        g6 += Z.yaziKutusu(85, 2, 30, 18) + okSag(119, 11, '#16a34a') + Z.yaziKutusu(122, 2, 30, 18) + Z.yaziKutusu(85, 25, 30, 18);
        g6 += etk(161, 11, 'sonra?', { boy: 2.4 }) + etk(134, 35, 'ne olur?', { boy: 2.6 });
        return [
          B(3, 'Tohum büyüyünce çiçek olur! Kesik yolu izle, sonra çiçeği boya.', 'büyüme · ince motor', g3, 'Bitkiler adım adım büyür; bir tohumu ıslak pamuğa koyup birkaç gün birlikte gözlemleyin.'),
          B(4, 'Büyüme merdiveninde bir saksı boş kalmış. Soru işaretli saksıya eksik bitkiyi çiz.', 'sıra · eksik adım', g4, 'Cevap: fidan (filizden büyük, çiçekten önce). Sıra: tohum, filiz, fidan, çiçek. Basamak basamak sayın.'),
          B(5, 'Yeşil noktadaki tohumdan başla; büyüme sırasına göre bir sonraki saksıya ok çiz.', 'algoritma · sıra izleme', g5, 'Cevap yolu: tohum → filiz (en sağ) → fidan → çiçek (en sol). Oklar karışık sırayla dolaşacak; yön önemli.'),
          B(6, 'Bitki sulanırsa ne olur, sulanmazsa ne olur? Dallardaki boş kutulara çiz.', 'karar · dallanan algoritma', g6, 'EVET dalı: fidan, sonra çiçek. HAYIR dalı: solgun, kuruyan filiz. Algoritmalarda "eğer" ile yol ikiye ayrılabilir.')
        ];
      }
    },
    /* 5 · Benim Sabah Algoritmam */
    {
      baslik: 'Benim Sabah Algoritmam', emoji: '☀️', kisa: 'kendi sabahım (aile)', alt: 'Her sabah yaptığımız işler de bir algoritma. Çocuk çizer, siz yazarsınız.',
      olustur() {
        const kutuSira = (n, verilen, etiket, renk) => {
          const ara = W / n; let g = '';
          for (let i = 0; i < n; i++) {
            const x = ara * i + ara / 2, w = ara - 7;
            g += `<rect x="${f(x - w / 2)}" y="2" width="${f(w)}" height="31" rx="2.4" fill="#fff" stroke="${renk}" stroke-width=".55" stroke-dasharray="${verilen[i] ? 'none' : '1.4 1'}"/>`;
            g += `<circle cx="${f(x - w / 2 + 3.4)}" cy="5.4" r="2.6" fill="${renk}"/>` + yz(x - w / 2 + 3.4, 6.5, String(i + 1), { boy: 2.8, renk: '#fff' });
            if (verilen[i]) g += em(x, 15.5, verilen[i][0], 11) + etk(x, 29, verilen[i][1], { boy: 2.6 });
            g += Z.cizgiSatir(x - w / 2 + 1, 39, w - 2) + (etiket ? etk(x, 43, etiket[i], { boy: 2.4, renk: '#94a3b8' }) : '');
            if (i < n - 1) g += okSag(x + ara / 2, 17.5, renk);
          }
          return g;
        };
        const uyan = ['🛏️', 'uyanırım'], okul = ['🎒', 'okula giderim'];
        return [
          B(3, 'Sabah uyanınca ne yaparsın? 2. kutuya çiz; annen ya da baban altına yazsın.', 'öz bakım · çizim', kutuSira(2, [uyan, null], null, '#0d9488'), 'Uyandıktan sonra yaptığı ilk işi sorun (yıkanmak, tuvalet, sarılmak…). Yanıtı alttaki çizgiye siz yazın.'),
          B(4, 'Sabahın ilk üç adımı! Uyandıktan sonraki iki işini sırayla kutulara çiz.', 'sıra · öz bakım', kutuSira(3, [uyan, null, null], null, '#db2777'), 'Sabah birlikte adımları sayın: "Bir: uyandım, iki: …, üç: …" Çizim karalama olabilir; anlatması önemli.'),
          B(5, 'Uyanmakla okul arasında ne yaparsın? Ortadaki iki kutuya sırayla çiz.', 'algoritma · önce-sonra', kutuSira(4, [uyan, null, null, okul], ['önce', 'sonra', 'sonra', 'en son'], '#7c3aed'), '"Önce, sonra, en son" sözcükleriyle anlattırın. Kahvaltıyla giyinmenin yeri değişebilir; uyanmak hep birincidir.'),
          B(6, 'Sabah algoritmanı 5 kutuya çiz. Yeri değişebilecek iki adımın arasına ↔ koy.', 'algoritma · esneklik', kutuSira(5, [null, null, null, null, null], null, '#1e3a8a'), 'Kimi adımların sırası değişebilir (giyinmek–kahvaltı), kimisi değişemez (uyanmak ilk). Nedenini birlikte konuşun.')
        ];
      }
    }
  ]
};

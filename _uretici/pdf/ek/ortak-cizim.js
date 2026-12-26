/* Sürüm 21 · 7. (Kodcuk) ve 8. (Kıvıl) sayfaların ortak çizimleri. Alan: 172×44 mm. */
'use strict';
const C = require('../core'), Z = require('../cizim');
const { W, H, yz, B } = Z, f = C.f;
/* WeasyPrint 'dominant-baseline'i uygulamaz: resmi kendimiz ortalarız */
const em = (x, y, ch, s) => { s = s || 11; return `<text x="${f(x)}" y="${f(y + s * .335)}" text-anchor="middle" font-family="Noto Color Emoji" font-size="${f(s)}">${ch}</text>`; };
const AD = { I: 'İLERİ', G: 'GERİ', S: 'SAĞ', L: 'SOL' }, ALT = { I: ' (yukarı)', G: ' (aşağı)', S: '', L: '' };
/* Komutları yazıya çevir: ilk geçtiği yerde (yukarı)/(aşağı) */
function kodYaz(k) { const g = {}; if (k.length > 9) { const p = []; k.forEach(c => { const s = p[p.length - 1]; if (s && s[0] === c) s[1]++; else p.push([c, 1]); }); return p.map(([c, n]) => { const t = AD[c] + (g[c] ? '' : ALT[c]) + (n > 1 ? ` ${n} kez` : ''); g[c] = 1; return t; }).join(', '); } return k.map(c => { const t = AD[c] + (g[c] ? '' : ALT[c]); g[c] = 1; return t; }).join(', '); }
const HAR = { zipla: ['🦘', 'ZIPLA'], don: ['🌀', 'DÖN'], alkis: ['👏', 'ALKIŞ'], dur: ['✋', 'DUR'], ses: ['🔔', 'SES'], konus: ['💬', 'KONUŞ'] };
const KISA = { ileri: 'I', geri: 'G', sag: 'S', sol: 'L', baslat: 'B' };
/* Kart: yön/BAŞLAT → Tale-Bot renkli kart; öbürleri → gri kart + resim. o.boya: çocuk boyar */
function kart(k, x, y, s, o) {
  k = KISA[k] || k; o = o || {};
  if (AD[k] || k === 'B') return C.okKart(k, x, y, s, o);
  const h = s * 1.28;
  if (k === 'dsag' || k === 'dsol') { const r = k === 'dsag', c = r ? C.YON.S : C.YON.L; const ic = c.koyu ? '#1e293b' : '#fff', m = r ? 1 : -1;
    return `<g transform="translate(${f(x)},${f(y)})"><rect width="${f(s)}" height="${f(h)}" rx="${f(s * .16)}" fill="#fff" stroke="#0f172a" stroke-width="${f(s * .03)}"/><rect x="${f(s * .06)}" y="${f(s * .06)}" width="${f(s * .88)}" height="${f(s * .88)}" rx="${f(s * .12)}" fill="${c.renk}"/><g transform="translate(${f(s / 2)},${f(s / 2)}) scale(${f(m * s / 10)},${f(s / 10)})"><path d="M-2.4,2.8 V-.4 Q-2.4,-1.9 -.9,-1.9 H1" fill="none" stroke="${ic}" stroke-width="1.5"/><path d="M.8,-3.6 L3.4,-1.9 L.8,-.2Z" fill="${ic}"/></g>` + yz(s / 2, s * 1.09, r ? 'SAĞA' : 'SOLA', { boy: s * .16 }) + yz(s / 2, s * 1.23, 'DÖN', { boy: s * .15 }) + '</g>'; }
  const [e, t] = HAR[k];
  return `<g transform="translate(${f(x)},${f(y)})"><rect width="${f(s)}" height="${f(h)}" rx="${f(s * .16)}" fill="#fff" stroke="#0f172a" stroke-width="${f(s * .03)}"/><rect x="${f(s * .06)}" y="${f(s * .06)}" width="${f(s * .88)}" height="${f(s * .88)}" rx="${f(s * .12)}" fill="#e2e8f0"/>${em(s / 2, s / 2, e, s * .62)}${yz(s / 2, s * 1.17, t, { boy: s * .19 })}</g>`;
}
const bosKart = (x, y, s, no) => C.kutu(x, y, s, s * 1.28, { kesik: 1.1, dolgu: '#f8fafc', cizgi: '#94a3b8' }) + (no ? yz(x + s / 2, y + s * .8, String(no), { boy: s * .36, renk: '#cbd5e1' }) : '');
const satir = (l, x, y, s, ara, fn) => l.map((c, i) => fn(c, x + i * (s + ara), y, s, i)).join('');
/* Sığacak kart boyu */
const sigdir = (n, gen, enb) => Math.min(enb, (gen - (n - 1) * 1.6) / n);
/* İki satıra bölünen soru yazısı (en çok 3 satır) */
function sarYaz(x, y, t, en, boy, o) {
  const m = Math.floor(en / (boy * .52)), k = t.split(' '), L = ['']; k.forEach(w => { const s = L[L.length - 1]; if ((s + ' ' + w).trim().length > m && s) L.push(w); else L[L.length - 1] = (s + ' ' + w).trim(); });
  if (L.length > 3) throw new Error('soru uzun: ' + t);
  return { g: L.map((s, i) => yz(x, y + i * boy * 1.22, s, Object.assign({ boy, font: 'Nunito' }, o || {}))).join(''), n: L.length };
}
/* ---- Harita: hücre türleri # taş, T ağaç, A meyve, ~ su, P boyanacak, S başla, G hedef ---- */
function coz(h) { const o = { sat: h.length, sut: h[0].length, engel: new Set(), A: [], P: [] }; h.forEach((s, y) => [...s].forEach((c, x) => { if (c === 'S') o.S = [x, y]; else if (c === 'G') o.G = [x, y]; else if ('#T~'.includes(c)) o.engel.add(x + ',' + y); else if (c === 'A') o.A.push([x, y]); else if (c === 'P') o.P.push([x, y]); })); return o; }
/* kırp: boş kenarları at ki kareler büyük olsun */
function kirp(h, enAzSut) {
  let a = h.slice(); const bos = s => /^[.#T~]*$/.test(s) && !/[SGAP]/.test(s);
  while (a.length > 3 && bos(a[0]) && !/[#T~]/.test(a[0])) a.shift(); while (a.length > 3 && bos(a[a.length - 1]) && !/[#T~]/.test(a[a.length - 1])) a.pop();
  const sut = i => a.map(s => s[i]).join(''); while (a[0].length > (enAzSut || 3) && !/[^.]/.test(sut(0))) a = a.map(s => s.slice(1)); while (a[0].length > (enAzSut || 3) && !/[^.]/.test(sut(a[0].length - 1))) a = a.map(s => s.slice(0, -1));
  return a;
}
function gez(o, kod) { let [x, y] = o.S; const yol = [[x, y]]; for (const c of kod) { x += C.YON[c].dx; y += C.YON[c].dy; if (x < 0 || y < 0 || x >= o.sut || y >= o.sat || o.engel.has(x + ',' + y)) return { ok: false, yol, carpti: true }; yol.push([x, y]); } const t = o.A.every(a => yol.some(p => p[0] === a[0] && p[1] === a[1])); return { ok: o.G ? x === o.G[0] && y === o.G[1] && t : t, yol, son: [x, y] }; }
/* BFS en kısa yol (meyveler dahil) + en kısa çözüm sayısı */
function enKisa(o, yonler) {
  const bas = [o.S, 0], anah = (p, m) => p.join() + '|' + m, tam = (1 << o.A.length) - 1; let kat = new Map([[anah(o.S, 0), { p: o.S, m: 0, kod: [], n: 1 }]]); const gor = new Set(kat.keys());
  for (let d = 0; d < 30; d++) {
    const bit = [...kat.values()].filter(s => s.m === tam && s.p.join() === o.G.join()); if (bit.length) return { kod: bit[0].kod, adet: bit.reduce((a, b) => a + b.n, 0) };
    const yeni = new Map(); for (const s of kat.values()) for (const c of yonler) { const p = [s.p[0] + C.YON[c].dx, s.p[1] + C.YON[c].dy]; if (p[0] < 0 || p[1] < 0 || p[0] >= o.sut || p[1] >= o.sat || o.engel.has(p.join())) continue; let m = s.m; o.A.forEach((a, i) => { if (a.join() === p.join()) m |= 1 << i; }); const k = anah(p, m); if (gor.has(k)) continue; if (yeni.has(k)) yeni.get(k).n += s.n; else yeni.set(k, { p, m, kod: s.kod.concat(c), n: s.n }); }
    yeni.forEach((_, k) => gor.add(k)); kat = yeni; if (!kat.size) return null;
  } return null;
}
/* Tohumlu görev üret: {w,h,uz:[a,b],engel,meyve,yon,dolas} */
function uret(r, a) {
  const yon = a.yon || ['I', 'G', 'L', 'S'];
  for (let t = 0; t < 6000; t++) {
    const o = { sut: a.w, sat: a.h, engel: new Set(), A: [], P: [] }, al = new Set(), nok = () => { for (;;) { const p = [r.int(0, a.w - 1), r.int(0, a.h - 1)]; if (!al.has(p.join())) { al.add(p.join()); return p; } } };
    o.S = nok(); o.G = nok(); for (let i = 0; i < (a.meyve || 0); i++) o.A.push(nok()); for (let i = 0; i < (a.engel || 0); i++) o.engel.add(nok().join());
    const c = enKisa(o, yon); if (!c || c.kod.length < a.uz[0] || c.kod.length > a.uz[1]) continue;
    const cesit = new Set(c.kod); if (cesit.size < Math.min(a.cesit || 1, yon.length)) continue; if (a.icinde && !a.icinde.every(k => cesit.has(k))) continue;
    if (a.dolas) { const bos = Object.assign({}, o, { engel: new Set() }), k = enKisa(bos, yon); if (!k || k.kod.length >= c.kod.length) continue; }
    o.kod = c.kod; o.adet = c.adet; return o;
  } throw new Error('görev üretilemedi ' + JSON.stringify(a));
}
/* Kodcuk haritası (yeşil çim) */
function cimHarita(o, x, y, hu, hedefIkon, p) {
  p = p || {}; let g = `<rect x="${f(x - 1.4)}" y="${f(y - 1.4)}" width="${f(o.sut * hu + 2.8)}" height="${f(o.sat * hu + 2.8)}" rx="2.6" fill="#65a30d"/>`;
  for (let j = 0; j < o.sat; j++) for (let i = 0; i < o.sut; i++) { const pp = o.P.some(q => q[0] === i && q[1] === j); g += `<rect x="${f(x + i * hu + .35)}" y="${f(y + j * hu + .35)}" width="${f(hu - .7)}" height="${f(hu - .7)}" rx="1.3" fill="${o.engel.has(i + ',' + j) ? '#d9f99d' : pp ? '#fff' : '#ecfccb'}"/>` + (pp && !p.pGizli ? `<circle cx="${f(x + i * hu + hu / 2)}" cy="${f(y + j * hu + hu / 2)}" r="${f(hu * .26)}" fill="none" stroke="#94a3b8" stroke-width=".5" stroke-dasharray="1.1 .8"/>` : ''); }
  const M = q => [x + q[0] * hu + hu / 2, y + q[1] * hu + hu / 2];
  o.engel.forEach(s => { const [a, b] = M(s.split(',').map(Number)); g += C.ikon((s.charCodeAt(0) + s.charCodeAt(2)) % 3 ? 'tas' : 'agac', a, b, hu * .7); });
  o.A.forEach(q => { const [a, b] = M(q); g += C.ikon('elma', a, b, hu * .62); });
  if (o.G && !p.gizli) { const [a, b] = M(o.G); g += C.ikon(hedefIkon || 'yildiz', a, b, hu * .72); }
  (p.ek || []).forEach(([q, ik]) => { const [a, b] = M(q); g += C.ikon(ik, a, b, hu * .72); });
  const [sx, sy] = M(o.S); return g + C.robot(sx, sy + hu * .04, hu * .84, {});
}
/* Kıvıl: Barış Öğretmen'in robot tilkisi (sade çizim) */
function kivil(x, y, s) { const k = s / 20; return `<g transform="translate(${f(x)},${f(y)}) scale(${f(k)})"><path d="M-8,-4 L-8.6,-11 L-2.6,-7.6Z M8,-4 L8.6,-11 L2.6,-7.6Z" fill="#f97316" stroke="#7c2d12" stroke-width=".7" stroke-linejoin="round"/><path d="M-7.2,-6.4 L-7.4,-9 L-4.8,-7.6Z M7.2,-6.4 L7.4,-9 L4.8,-7.6Z" fill="#fde68a"/><rect x="-5.2" y="4.6" width="10.4" height="6" rx="2.6" fill="#f8fafc" stroke="#7c2d12" stroke-width=".7"/><circle cx="0" cy="7.4" r="1.5" fill="#2dd4bf"/><rect x="-9" y="-7.6" width="18" height="13.4" rx="6.4" fill="#f97316" stroke="#7c2d12" stroke-width=".7"/><path d="M-9,1 Q0,8.6 9,1 Q8,5.8 2.6,5.8 H-2.6 Q-8,5.8 -9,1Z" fill="#fff7ed"/><rect x="-6.6" y="-4.6" width="13.2" height="7.4" rx="3.4" fill="#0f172a"/><path d="M-4.6,-.6 Q-3.2,-2.6 -1.8,-.6 M4.6,-.6 Q3.2,-2.6 1.8,-.6 M-1,1 Q0,1.9 1,1" fill="none" stroke="#5eead4" stroke-width=".8" stroke-linecap="round"/></g>`; }
/* Kıvıl haritası: gökyüzünde taşlar */
function gokHarita(o, x, y, hu, hedef, p) {
  p = p || {}; let g = `<rect x="${f(x - 1.6)}" y="${f(y - 1.6)}" width="${f(o.sut * hu + 3.2)}" height="${f(o.sat * hu + 3.2)}" rx="3" fill="#bae6fd" stroke="#38bdf8" stroke-width=".5"/>`;
  const M = q => [x + q[0] * hu + hu / 2, y + q[1] * hu + hu / 2];
  for (let j = 0; j < o.sat; j++) for (let i = 0; i < o.sut; i++) { const [a, b] = M([i, j]); g += o.engel.has(i + ',' + j) ? em(a, b, '☁️', hu * .66) : `<rect x="${f(a - hu * .43)}" y="${f(b - hu * .43)}" width="${f(hu * .86)}" height="${f(hu * .86)}" rx="${f(hu * .3)}" fill="#fff" stroke="#7dd3fc" stroke-width=".45"/>`; }
  o.A.forEach(q => { const [a, b] = M(q); g += em(a, b, '💎', hu * .56); });
  (p.ek || []).forEach(([q, e]) => { const [a, b] = M(q); g += em(a, b, e, hu * .62); });
  if (o.G && !p.gizli) { const [a, b] = M(o.G); g += em(a, b, hedef, hu * .66); }
  const [sx, sy] = M(o.S); return g + (p.basla ? C.basla(sx, sy, hu * .2) : kivil(sx, sy, hu * .78));
}
/* tekrar çerçevesi: core'daki çizimin yalnız etiketli kısmı (ok işareti etiketin üstüne biniyordu) */
const dongu = (...a) => C.dongu(...a).replace(/<path[^>]*(?:\/>|>[^<]*<\/path>)/g, '');
module.exports = { dongu, C, Z, W, H, em, yz, B, f, AD, kodYaz, kart, bosKart, satir, sigdir, sarYaz, coz, kirp, gez, enKisa, uret, cimHarita, gokHarita, kivil, HAR, KISA };

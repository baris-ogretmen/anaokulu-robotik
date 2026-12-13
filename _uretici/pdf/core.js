/* Anaokulu Robotik ve Kodlama · PDF üreticisi · ortak çekirdek (Sürüm 4)
   Bütün sayfa modülleri bu yardımcıları kullanır. Birim: mm (SVG viewBox mm cinsinden). */
'use strict';

/* ---------- Tale-Bot renkleri (KURAL: her yerde aynı) ---------- */
const YON = {
  I: { ad: 'İLERİ', alt: '(yukarı)', renk: '#16a34a', dx: 0, dy: -1, aci: 0 },
  G: { ad: 'GERİ', alt: '(aşağı)', renk: '#dc2626', dx: 0, dy: 1, aci: 180 },
  L: { ad: 'SOL', alt: '', renk: '#facc15', dx: -1, dy: 0, aci: 270, koyu: true },
  S: { ad: 'SAĞ', alt: '', renk: '#2563eb', dx: 1, dy: 0, aci: 90 },
  B: { ad: 'BAŞLAT', alt: '', renk: '#f97316' }
};
/* Yaş renkleri (Tale-Bot renkleriyle karışmasın diye farklı tonlar) */
const YAS = {
  3: { renk: '#0d9488', acik: '#ccfbf1', yildiz: 1, ad: '3 YAŞ' },
  4: { renk: '#db2777', acik: '#fce7f3', yildiz: 2, ad: '4 YAŞ' },
  5: { renk: '#7c3aed', acik: '#ede9fe', yildiz: 3, ad: '5 YAŞ' },
  6: { renk: '#1e3a8a', acik: '#dbeafe', yildiz: 4, ad: '6 YAŞ' }
};

/* ---------- Tohumlu rastgele (her konu her seferinde aynı sonucu verir) ---------- */
function rng(tohum) {
  let s = (tohum >>> 0) || 1;
  const r = () => { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  r.int = (a, b) => a + Math.floor(r() * (b - a + 1));
  r.sec = arr => arr[Math.floor(r() * arr.length)];
  r.karistir = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  return r;
}

const esc = t => String(t == null ? '' : t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const f = n => Math.round(n * 100) / 100;

/* SVG sarmalayıcı: genişlik/yükseklik mm. */
function svg(w, h, ic, stil) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${f(w)} ${f(h)}" width="${f(w)}mm" height="${f(h)}mm" style="${stil || ''}">${ic}</svg>`;
}

/* ---------- Robi (Barış Öğretmen'in robot karakteri) ----------
   robot(x,y,boy,{yon:'I'|'G'|'S'|'L', boya:false, ifade:'gul'|'sas'|'uz'}) → <g> (merkez x,y) */
function robot(x, y, boy, o) {
  o = o || {};
  const s = boy / 40; const bos = o.boya; // boyama sayfası: renksiz, kalın kontur
  const govde = bos ? '#fff' : (o.renk || '#38bdf8'), kafa = bos ? '#fff' : '#e0f2fe', cz = '#0f172a';
  const aci = o.yon ? YON[o.yon].aci : 0;
  const ifade = o.ifade || 'gul';
  const agiz = ifade === 'sas' ? `<ellipse cx="0" cy="-3.2" rx="1.6" ry="1.9" fill="${cz}"/>` :
    ifade === 'uz' ? `<path d="M-3,-2.2 Q0,-4.4 3,-2.2" fill="none" stroke="${cz}" stroke-width="1.3" stroke-linecap="round"/>` :
      `<path d="M-3.4,-4 Q0,-0.8 3.4,-4" fill="none" stroke="${cz}" stroke-width="1.3" stroke-linecap="round"/>`;
  const ok = o.yon && !o.okYok ? `<path d="M0,-25 l4,5 h-2.4 v4 h-3.2 v-4 h-2.4z" fill="${bos ? '#fff' : YON[o.yon].renk}" stroke="${cz}" stroke-width="0.8"/>` : '';
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})"><g transform="rotate(${aci})">
  ${ok}
  <line x1="0" y1="-19" x2="0" y2="-15" stroke="${cz}" stroke-width="1.4"/><circle cx="0" cy="-19.5" r="2" fill="${bos ? '#fff' : '#f97316'}" stroke="${cz}" stroke-width="1"/>
  <rect x="-15" y="5" width="7" height="11" rx="3" fill="${bos ? '#fff' : '#334155'}" stroke="${cz}" stroke-width="1.2"/>
  <rect x="8" y="5" width="7" height="11" rx="3" fill="${bos ? '#fff' : '#334155'}" stroke="${cz}" stroke-width="1.2"/>
  <rect x="-12" y="-15" width="24" height="29" rx="9" fill="${govde}" stroke="${cz}" stroke-width="1.6"/>
  <rect x="-9" y="-12" width="18" height="12" rx="5" fill="${kafa}" stroke="${cz}" stroke-width="1.2"/>
  <circle cx="-4" cy="-7" r="2" fill="${cz}"/><circle cx="4" cy="-7" r="2" fill="${cz}"/>
  <circle cx="-3.3" cy="-7.7" r="0.7" fill="#fff"/><circle cx="4.7" cy="-7.7" r="0.7" fill="#fff"/>
  ${agiz}
  <circle cx="-6" cy="9" r="1.6" fill="${bos ? '#fff' : '#16a34a'}" stroke="${cz}" stroke-width="0.6"/><circle cx="0" cy="9" r="1.6" fill="${bos ? '#fff' : '#facc15'}" stroke="${cz}" stroke-width="0.6"/><circle cx="6" cy="9" r="1.6" fill="${bos ? '#fff' : '#dc2626'}" stroke="${cz}" stroke-width="0.6"/>
  </g></g>`;
}

/* ---------- İkonlar (özgün, sade çizim; boya:true → yalnız kontur) ----------
   ikon(ad, x, y, boy, {boya}) → <g> merkez x,y. Boy ≈ genişlik. */
const IKON_ADLARI = ['elma', 'ev', 'yildiz', 'cicek', 'pil', 'kale', 'kalp', 'top', 'araba', 'agac', 'bulut', 'gunes', 'balik', 'kus', 'kupa', 'hediye', 'dondurma', 'roket', 'kitap', 'sapka', 'kopek', 'kedi', 'piyon', 'at', 'tas', 'bayrak', 'anahtar', 'sandik', 'havuc', 'tavsan'];
const IKON_TR = { elma: 'elma', ev: 'ev', yildiz: 'yıldız', cicek: 'çiçek', pil: 'pil', kale: 'kale', kalp: 'kalp', top: 'top', araba: 'araba', agac: 'ağaç', bulut: 'bulut', gunes: 'güneş', balik: 'balık', kus: 'kuş', kupa: 'kupa', hediye: 'hediye', dondurma: 'dondurma', roket: 'roket', kitap: 'kitap', sapka: 'şapka', kopek: 'köpek', kedi: 'kedi', piyon: 'piyon', at: 'at', tas: 'taş', bayrak: 'bayrak', anahtar: 'anahtar', sandik: 'sandık', havuc: 'havuç', tavsan: 'tavşan' };
function ikon(ad, x, y, boy, o) {
  o = o || {}; const b = o.boya; const s = boy / 20, k = '#0f172a', w = 1.1;
  const R = (r, c) => b ? '#fff' : c; // renk
  const P = {
    elma: `<path d="M0,-5 C-6,-9 -10,-3 -9,2 C-8,8 -3,10 0,8 C3,10 8,8 9,2 C10,-3 6,-9 0,-5Z" fill="${R(0, '#ef4444')}" stroke="${k}" stroke-width="${w}"/><path d="M0,-5 Q1,-9 3,-10" fill="none" stroke="${k}" stroke-width="${w}"/><path d="M1,-7 Q5,-10 7,-7 Q4,-5 1,-7Z" fill="${R(0, '#22c55e')}" stroke="${k}" stroke-width="0.8"/>`,
    ev: `<path d="M-9,-1 L0,-9 L9,-1Z" fill="${R(0, '#f97316')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><rect x="-7" y="-1" width="14" height="10" fill="${R(0, '#fde68a')}" stroke="${k}" stroke-width="${w}"/><rect x="-2" y="3" width="4" height="6" fill="${R(0, '#92400e')}" stroke="${k}" stroke-width="0.8"/><rect x="3" y="1" width="3" height="3" fill="${R(0, '#bae6fd')}" stroke="${k}" stroke-width="0.7"/>`,
    yildiz: `<path d="M0,-9.5 L2.8,-3 L9.5,-2.8 L4.3,1.6 L6,8.5 L0,4.6 L-6,8.5 L-4.3,1.6 L-9.5,-2.8 L-2.8,-3Z" fill="${R(0, '#facc15')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`,
    cicek: `<line x1="0" y1="2" x2="0" y2="10" stroke="${b ? k : '#16a34a'}" stroke-width="1.4"/>${[0, 72, 144, 216, 288].map(a => `<ellipse cx="0" cy="-5.5" rx="3" ry="4.2" transform="rotate(${a})" fill="${R(0, '#f472b6')}" stroke="${k}" stroke-width="0.8"/>`).join('')}<circle r="2.8" fill="${R(0, '#fde047')}" stroke="${k}" stroke-width="0.8"/>`,
    pil: `<rect x="-5" y="-8" width="10" height="17" rx="1.5" fill="${R(0, '#fef9c3')}" stroke="${k}" stroke-width="${w}"/><rect x="-2" y="-10" width="4" height="2" fill="${R(0, '#64748b')}" stroke="${k}" stroke-width="0.7"/><rect x="-3.5" y="0" width="7" height="7.5" fill="${R(0, '#22c55e')}"/><path d="M1,-6 L-2,0 L1,0 L-1,5" fill="none" stroke="${k}" stroke-width="1"/>`,
    kale: `<path d="M-7,9 L-6,-3 L-8,-3 L-8,-9 L-5,-9 L-5,-6 L-2,-6 L-2,-9 L2,-9 L2,-6 L5,-6 L5,-9 L8,-9 L8,-3 L6,-3 L7,9Z" fill="${R(0, '#e2e8f0')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><rect x="-8.5" y="7" width="17" height="3" rx="1" fill="${R(0, '#94a3b8')}" stroke="${k}" stroke-width="${w}"/>`,
    kalp: `<path d="M0,8 C-12,0 -9,-10 0,-4 C9,-10 12,0 0,8Z" fill="${R(0, '#ef4444')}" stroke="${k}" stroke-width="${w}"/>`,
    top: `<circle r="8.5" fill="${R(0, '#60a5fa')}" stroke="${k}" stroke-width="${w}"/><path d="M-8.5,0 Q0,-5 8.5,0 M-8.5,0 Q0,5 8.5,0" fill="none" stroke="${k}" stroke-width="0.9"/><path d="M0,-8.5 Q-4,0 0,8.5" fill="none" stroke="${k}" stroke-width="0.9"/>`,
    araba: `<path d="M-10,3 L-10,-1 L-6,-2 L-3,-7 L4,-7 L7,-2 L10,-1 L10,3Z" fill="${R(0, '#ef4444')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><path d="M-2,-5.5 L3,-5.5 L5,-2 L-4,-2Z" fill="${R(0, '#bae6fd')}" stroke="${k}" stroke-width="0.7"/><circle cx="-5.5" cy="4" r="3" fill="${R(0, '#334155')}" stroke="${k}" stroke-width="${w}"/><circle cx="5.5" cy="4" r="3" fill="${R(0, '#334155')}" stroke="${k}" stroke-width="${w}"/>`,
    agac: `<rect x="-1.6" y="2" width="3.2" height="8" fill="${R(0, '#92400e')}" stroke="${k}" stroke-width="0.9"/><circle cx="0" cy="-3" r="7.5" fill="${R(0, '#22c55e')}" stroke="${k}" stroke-width="${w}"/><circle cx="-3" cy="-4" r="1" fill="${R(0, '#ef4444')}"/><circle cx="3" cy="-1" r="1" fill="${R(0, '#ef4444')}"/>`,
    bulut: `<path d="M-9,5 C-12,5 -12,-1 -8,-1 C-8,-6 -2,-7 0,-3 C2,-8 9,-6 8,-1 C12,-1 12,5 9,5Z" fill="${R(0, '#f1f5f9')}" stroke="${k}" stroke-width="${w}"/>`,
    gunes: `${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<line x1="0" y1="-7" x2="0" y2="-10" transform="rotate(${a})" stroke="${b ? k : '#f59e0b'}" stroke-width="1.4" stroke-linecap="round"/>`).join('')}<circle r="5.5" fill="${R(0, '#fde047')}" stroke="${k}" stroke-width="${w}"/>`,
    balik: `<path d="M-8,0 C-4,-7 5,-6 8,0 C5,6 -4,7 -8,0Z" fill="${R(0, '#fb923c')}" stroke="${k}" stroke-width="${w}"/><path d="M-8,0 L-11,-4 L-11,4Z" fill="${R(0, '#fb923c')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="4" cy="-1.5" r="1" fill="${k}"/>`,
    kus: `<ellipse cx="0" cy="1" rx="7" ry="5.5" fill="${R(0, '#38bdf8')}" stroke="${k}" stroke-width="${w}"/><circle cx="5" cy="-4" r="3.5" fill="${R(0, '#38bdf8')}" stroke="${k}" stroke-width="${w}"/><path d="M8,-4 L11,-3 L8,-2Z" fill="${R(0, '#f97316')}" stroke="${k}" stroke-width="0.7"/><circle cx="5.8" cy="-4.6" r="0.8" fill="${k}"/><path d="M-3,0 Q0,-5 3,0" fill="none" stroke="${k}" stroke-width="0.9"/>`,
    kupa: `<path d="M-6,-8 L6,-8 L5,0 C4,3 -4,3 -5,0Z" fill="${R(0, '#facc15')}" stroke="${k}" stroke-width="${w}"/><path d="M-6,-6 C-10,-6 -10,0 -5,-1 M6,-6 C10,-6 10,0 5,-1" fill="none" stroke="${k}" stroke-width="${w}"/><rect x="-1.2" y="2" width="2.4" height="4" fill="${R(0, '#facc15')}" stroke="${k}" stroke-width="0.8"/><rect x="-5" y="6" width="10" height="3" rx="1" fill="${R(0, '#a16207')}" stroke="${k}" stroke-width="0.9"/>`,
    hediye: `<rect x="-8" y="-3" width="16" height="12" fill="${R(0, '#a78bfa')}" stroke="${k}" stroke-width="${w}"/><rect x="-9" y="-6" width="18" height="4" fill="${R(0, '#c4b5fd')}" stroke="${k}" stroke-width="${w}"/><rect x="-1.5" y="-6" width="3" height="15" fill="${R(0, '#f43f5e')}" stroke="${k}" stroke-width="0.7"/><path d="M0,-6 C-6,-12 -7,-6 0,-6 C7,-6 6,-12 0,-6" fill="${R(0, '#f43f5e')}" stroke="${k}" stroke-width="0.8"/>`,
    dondurma: `<path d="M-5,0 L0,10 L5,0Z" fill="${R(0, '#fcd34d')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="0" cy="-3.5" r="5.5" fill="${R(0, '#f9a8d4')}" stroke="${k}" stroke-width="${w}"/><circle cx="0" cy="-9" r="1.6" fill="${R(0, '#ef4444')}" stroke="${k}" stroke-width="0.7"/>`,
    roket: `<path d="M0,-10 C5,-5 5,3 3,6 L-3,6 C-5,3 -5,-5 0,-10Z" fill="${R(0, '#e2e8f0')}" stroke="${k}" stroke-width="${w}"/><circle cx="0" cy="-3" r="2" fill="${R(0, '#38bdf8')}" stroke="${k}" stroke-width="0.8"/><path d="M-3,2 L-7,7 L-3,6Z M3,2 L7,7 L3,6Z" fill="${R(0, '#ef4444')}" stroke="${k}" stroke-width="0.8" stroke-linejoin="round"/><path d="M-2,6 L0,10 L2,6Z" fill="${R(0, '#f97316')}" stroke="${k}" stroke-width="0.7"/>`,
    kitap: `<path d="M0,-6 C-4,-8 -8,-8 -10,-7 L-10,7 C-8,6 -4,6 0,8 C4,6 8,6 10,7 L10,-7 C8,-8 4,-8 0,-6Z" fill="${R(0, '#86efac')}" stroke="${k}" stroke-width="${w}"/><line x1="0" y1="-6" x2="0" y2="8" stroke="${k}" stroke-width="0.9"/>`,
    sapka: `<ellipse cx="0" cy="5" rx="10" ry="2.6" fill="${R(0, '#7c3aed')}" stroke="${k}" stroke-width="${w}"/><path d="M-6,5 L-5,-7 L5,-7 L6,5Z" fill="${R(0, '#7c3aed')}" stroke="${k}" stroke-width="${w}"/><rect x="-5.5" y="1" width="11" height="2.5" fill="${R(0, '#facc15')}"/>`,
    kopek: `<ellipse cx="0" cy="1" rx="7.5" ry="7" fill="${R(0, '#d6a46b')}" stroke="${k}" stroke-width="${w}"/><ellipse cx="-7" cy="-1" rx="2.6" ry="5" fill="${R(0, '#92400e')}" stroke="${k}" stroke-width="0.9"/><ellipse cx="7" cy="-1" rx="2.6" ry="5" fill="${R(0, '#92400e')}" stroke="${k}" stroke-width="0.9"/><circle cx="-2.5" cy="-1" r="1" fill="${k}"/><circle cx="2.5" cy="-1" r="1" fill="${k}"/><ellipse cx="0" cy="3" rx="1.8" ry="1.3" fill="${k}"/>`,
    kedi: `<path d="M-7,-3 L-7,-9 L-3,-5 L3,-5 L7,-9 L7,-3 C8,5 4,8 0,8 C-4,8 -8,5 -7,-3Z" fill="${R(0, '#fdba74')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="-2.6" cy="0" r="1" fill="${k}"/><circle cx="2.6" cy="0" r="1" fill="${k}"/><path d="M-1,3 L1,3 L0,4Z" fill="${k}"/><path d="M-3,4 L-9,3 M-3,5 L-9,6 M3,4 L9,3 M3,5 L9,6" stroke="${k}" stroke-width="0.5"/>`,
    piyon: `<circle cx="0" cy="-5.5" r="3.6" fill="${R(0, '#fde68a')}" stroke="${k}" stroke-width="${w}"/><path d="M-3,-2 L3,-2 L5,6 L-5,6Z" fill="${R(0, '#fde68a')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><rect x="-7" y="6" width="14" height="3.2" rx="1" fill="${R(0, '#d97706')}" stroke="${k}" stroke-width="${w}"/>`,
    at: `<path d="M-5,8 L-4,1 C-7,-1 -6,-6 -2,-8 L0,-10 L1,-7 C6,-6 7,-1 6,2 L2,0 L3,8Z" fill="${R(0, '#fde68a')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><circle cx="-1" cy="-5" r="0.9" fill="${k}"/><rect x="-7" y="7" width="14" height="3" rx="1" fill="${R(0, '#d97706')}" stroke="${k}" stroke-width="${w}"/>`,
    tas: `<path d="M-9,6 C-10,0 -6,-6 0,-6 C6,-7 10,-1 9,5 C6,8 -6,8 -9,6Z" fill="${R(0, '#a8a29e')}" stroke="${k}" stroke-width="${w}"/><path d="M-3,-2 Q0,-4 3,-2" fill="none" stroke="${k}" stroke-width="0.7"/>`,
    bayrak: `<line x1="-6" y1="-9" x2="-6" y2="10" stroke="${k}" stroke-width="1.4"/><path d="M-6,-9 L8,-5 L-6,0Z" fill="${R(0, '#ef4444')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/>`,
    anahtar: `<circle cx="-5" cy="0" r="4" fill="${R(0, '#facc15')}" stroke="${k}" stroke-width="${w}"/><circle cx="-5" cy="0" r="1.5" fill="#fff" stroke="${k}" stroke-width="0.7"/><path d="M-1,-1 L9,-1 L9,3 L7,3 L7,1 L5,1 L5,3 L3,3 L3,1 L-1,1Z" fill="${R(0, '#facc15')}" stroke="${k}" stroke-width="0.9"/>`,
    sandik: `<rect x="-9" y="-3" width="18" height="11" rx="1" fill="${R(0, '#b45309')}" stroke="${k}" stroke-width="${w}"/><path d="M-9,-3 C-9,-10 9,-10 9,-3Z" fill="${R(0, '#d97706')}" stroke="${k}" stroke-width="${w}"/><rect x="-2" y="-4" width="4" height="5" fill="${R(0, '#facc15')}" stroke="${k}" stroke-width="0.8"/>`,
    havuc: `<path d="M-2,-4 L2,-4 L0,10Z" fill="${R(0, '#f97316')}" stroke="${k}" stroke-width="${w}" stroke-linejoin="round"/><path d="M0,-4 L-3,-10 M0,-4 L0,-11 M0,-4 L3,-10" stroke="${b ? k : '#16a34a'}" stroke-width="1.3" stroke-linecap="round"/>`,
    tavsan: `<ellipse cx="-3" cy="-7" rx="1.8" ry="5" fill="${R(0, '#f5f5f4')}" stroke="${k}" stroke-width="0.9"/><ellipse cx="3" cy="-7" rx="1.8" ry="5" fill="${R(0, '#f5f5f4')}" stroke="${k}" stroke-width="0.9"/><circle cx="0" cy="2" r="7" fill="${R(0, '#f5f5f4')}" stroke="${k}" stroke-width="${w}"/><circle cx="-2.5" cy="1" r="0.9" fill="${k}"/><circle cx="2.5" cy="1" r="0.9" fill="${k}"/><ellipse cx="0" cy="3.5" rx="1.2" ry="0.9" fill="${R(0, '#f472b6')}"/>`
  };
  const p = P[ad] || P.yildiz;
  return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})">${p}</g>`;
}

/* ---------- Tale-Bot ok kartı ----------
   okKart(yon, x, y, boy, {bos:true → boş kesik kutu, yazisiz, boya:true → renksiz (çocuk boyar)}) → <g> sol-üst x,y; kare boy×(boy*1.25) */
function okKart(yon, x, y, boy, o) {
  o = o || {}; const Y = YON[yon]; const s = boy;
  const yaz = !o.yazisiz; const h = yaz ? s * 1.28 : s;
  if (o.bos) return `<g transform="translate(${f(x)},${f(y)})"><rect width="${f(s)}" height="${f(h)}" rx="${f(s * .16)}" fill="#fff" stroke="#94a3b8" stroke-width="${f(s * .035)}" stroke-dasharray="${f(s * .1)} ${f(s * .07)}"/></g>`;
  const renk = o.boya ? '#fff' : Y.renk, ic = o.boya ? '#fff' : (Y.koyu ? '#1e293b' : '#fff');
  let ok = '';
  if (yon === 'B') ok = `<path d="M${f(s * .36)},${f(s * .24)} L${f(s * .76)},${f(s * .5)} L${f(s * .36)},${f(s * .76)}Z" fill="${ic}" stroke="${o.boya ? '#0f172a' : 'none'}" stroke-width="${f(s * .03)}" stroke-linejoin="round"/>`;
  else ok = `<g transform="translate(${f(s / 2)},${f(s / 2)}) rotate(${Y.aci})"><path d="M0,${f(-s * .32)} L${f(s * .27)},${f(-s * .02)} L${f(s * .1)},${f(-s * .02)} L${f(s * .1)},${f(s * .3)} L${f(-s * .1)},${f(s * .3)} L${f(-s * .1)},${f(-s * .02)} L${f(-s * .27)},${f(-s * .02)}Z" fill="${ic}" stroke="${o.boya ? '#0f172a' : 'none'}" stroke-width="${f(s * .03)}" stroke-linejoin="round"/></g>`;
  const fs1 = s * (Y.ad.length > 4 ? .17 : .2), fs2 = s * .13;
  const yazi = yaz ? `<text x="${f(s / 2)}" y="${f(s + s * (Y.alt ? .11 : .17))}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${f(fs1)}" fill="#0f172a">${Y.ad}</text>${Y.alt ? `<text x="${f(s / 2)}" y="${f(s + s * .25)}" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="${f(fs2)}" fill="#475569">${Y.alt}</text>` : ''}` : '';
  return `<g transform="translate(${f(x)},${f(y)})"><rect width="${f(s)}" height="${f(h)}" rx="${f(s * .16)}" fill="#fff" stroke="#0f172a" stroke-width="${f(s * .03)}"/><rect x="${f(s * .06)}" y="${f(s * .06)}" width="${f(s * .88)}" height="${f(s * .88)}" rx="${f(s * .12)}" fill="${renk}" stroke="${o.boya ? '#0f172a' : 'none'}" stroke-width="${f(s * .025)}" stroke-dasharray="${o.boya ? f(s * .06) + ' ' + f(s * .04) : 'none'}"/>${ok}${yazi}</g>`;
}
const okKartYuk = (boy, o) => (o && o.yazisiz) ? boy : boy * 1.28;

/* ---------- Robot matı / ızgara ----------
   izgara({x,y,sut,sat,hucre, robot:{x,y,yon,boya}, hedef:{x,y,ikon}, ikonlar:[{x,y,ikon,boya}], engeller:[{x,y,ikon}],
           yol:[[x,y],...], yolStil:'izle'|'renkli'|'ok', kalin, numara:true, satranc:true}) → <g> */
function izgara(o) {
  const H = o.hucre, X = o.x || 0, Y0 = o.y || 0; let g = '';
  for (let r = 0; r < o.sat; r++) for (let c = 0; c < o.sut; c++) {
    const koyu = o.satranc && (r + c) % 2 === 1;
    g += `<rect x="${f(X + c * H)}" y="${f(Y0 + r * H)}" width="${f(H)}" height="${f(H)}" fill="${koyu ? '#e2e8f0' : '#fff'}" stroke="#64748b" stroke-width="${f(Math.max(.25, H * .02))}"/>`;
  }
  g += `<rect x="${f(X)}" y="${f(Y0)}" width="${f(o.sut * H)}" height="${f(o.sat * H)}" fill="none" stroke="#0f172a" stroke-width="${f(Math.max(.5, H * .04))}" rx="${f(H * .08)}"/>`;
  const mx = c => X + c * H + H / 2, my = r => Y0 + r * H + H / 2;
  if (o.yol && o.yol.length > 1) {
    const d = o.yol.map((p, i) => (i ? 'L' : 'M') + f(mx(p[0])) + ',' + f(my(p[1]))).join(' ');
    const sw = o.kalin || Math.max(1.2, H * .09);
    if (o.yolStil === 'renkli') g += `<path d="${d}" fill="none" stroke="#fb923c" stroke-width="${f(sw * 1.3)}" stroke-linecap="round" stroke-linejoin="round" opacity=".55"/>`;
    else g += `<path d="${d}" fill="none" stroke="#94a3b8" stroke-width="${f(sw)}" stroke-dasharray="${f(sw * 1.4)} ${f(sw * 1.3)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (o.yolStil === 'ok') { // her adımda küçük renkli ok
      for (let i = 1; i < o.yol.length; i++) {
        const a = o.yol[i - 1], b = o.yol[i]; const k = b[0] > a[0] ? 'S' : b[0] < a[0] ? 'L' : b[1] < a[1] ? 'I' : 'G';
        const cx = (mx(a[0]) + mx(b[0])) / 2, cy = (my(a[1]) + my(b[1])) / 2, s2 = H * .32;
        g += `<g transform="translate(${f(cx)},${f(cy)}) rotate(${YON[k].aci})"><path d="M0,${f(-s2)} L${f(s2 * .8)},${f(s2 * .2)} L${f(-s2 * .8)},${f(s2 * .2)}Z" fill="${YON[k].renk}" stroke="#0f172a" stroke-width="${f(H * .015)}"/></g>`;
      }
    }
  }
  (o.engeller || []).forEach(e => { g += ikon(e.ikon || 'tas', mx(e.x), my(e.y), H * .72, { boya: e.boya }); });
  (o.ikonlar || []).forEach(e => { g += ikon(e.ikon, mx(e.x), my(e.y), H * (e.boy || .7), { boya: e.boya }); });
  if (o.hedef) { g += `<circle cx="${f(mx(o.hedef.x))}" cy="${f(my(o.hedef.y))}" r="${f(H * .45)}" fill="${o.hedef.boya ? '#fff' : '#fef3c7'}" stroke="#f59e0b" stroke-width="${f(H * .03)}" stroke-dasharray="${f(H * .06)} ${f(H * .04)}"/>` + ikon(o.hedef.ikon || 'yildiz', mx(o.hedef.x), my(o.hedef.y), H * .68, { boya: o.hedef.boya }); }
  if (o.robot) g += robot(mx(o.robot.x), my(o.robot.y) + H * .04, H * .82, { yon: o.robot.yon, boya: o.robot.boya, okYok: !o.robot.yon });
  if (o.numara) { for (let c = 0; c < o.sut; c++) g += `<text x="${f(mx(c))}" y="${f(Y0 - H * .12)}" text-anchor="middle" font-family="Nunito" font-weight="700" font-size="${f(H * .22)}" fill="#64748b">${c + 1}</text>`; }
  return g;
}
const hucreMerkez = (o, c, r) => [o.x + c * o.hucre + o.hucre / 2, o.y + r * o.hucre + o.hucre / 2];

/* ---------- Yol üretici ----------
   yolUret(r, {sut,sat, bas:[x,y], uzunluk, yonler:['I','S',...], engel:Set('x,y'), donusMax}) → {yol:[[x,y]...], komut:['I','S',...]} ya da null */
function yolUret(r, o) {
  const yonler = o.yonler || ['I', 'G', 'L', 'S'];
  for (let deneme = 0; deneme < 400; deneme++) {
    let [x, y] = o.bas; const yol = [[x, y]], kom = [], gor = new Set([x + ',' + y]);
    let ok = true;
    for (let i = 0; i < o.uzunluk; i++) {
      const aday = r.karistir(yonler).filter(k => {
        const nx = x + YON[k].dx, ny = y + YON[k].dy;
        return nx >= 0 && ny >= 0 && nx < o.sut && ny < o.sat && !gor.has(nx + ',' + ny) && !(o.engel && o.engel.has(nx + ',' + ny));
      });
      if (!aday.length) { ok = false; break; }
      // aynı yönde devam etmeyi biraz tercih et (daha okunur yol)
      const k = (kom.length && aday.includes(kom[kom.length - 1]) && r() < (o.duzTercih == null ? .55 : o.duzTercih)) ? kom[kom.length - 1] : aday[0];
      x += YON[k].dx; y += YON[k].dy; yol.push([x, y]); kom.push(k); gor.add(x + ',' + y);
    }
    if (!ok) continue;
    if (o.donusMax != null) { let d = 0; for (let i = 1; i < kom.length; i++) if (kom[i] !== kom[i - 1]) d++; if (d > o.donusMax) continue; }
    if (o.yonlerHepsi && !o.yonlerHepsi.every(k => kom.includes(k))) continue;
    return { yol, komut: kom };
  }
  return null;
}
/* Komut dizisini çalıştır → ulaşılan hücreler */
function calistir(bas, komut) { let [x, y] = bas; const yol = [[x, y]]; komut.forEach(k => { x += YON[k].dx; y += YON[k].dy; yol.push([x, y]); }); return yol; }

/* ---------- Kesik çizgi (üzerinden geç) ----------
   kesik(d, {kalin, renk}) → path. d = SVG path verisi */
function kesik(d, o) {
  o = o || {}; const k = o.kalin || 2;
  return `<path d="${d}" fill="none" stroke="${o.renk || '#94a3b8'}" stroke-width="${f(k)}" stroke-dasharray="${f(k * 1.6)} ${f(k * 1.4)}" stroke-linecap="round" stroke-linejoin="round"/>` +
    (o.baslangic ? '' : '');
}
/* Başlangıç noktası (yeşil nokta + "başla" ) */
function basla(x, y, r) { r = r || 2.4; return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#16a34a" stroke="#fff" stroke-width="${f(r * .3)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .4)}" fill="#fff"/>`; }

/* ---------- Metin yardımcıları (SVG içinde) ---------- */
function yazi(x, y, t, o) {
  o = o || {}; return `<text x="${f(x)}" y="${f(y)}" text-anchor="${o.hiza || 'middle'}" font-family="${o.font || 'Nunito'}" font-weight="${o.kalin || 800}" font-size="${f(o.boy || 4)}" fill="${o.renk || '#0f172a'}">${esc(t)}</text>`;
}
/* Daire içine işaret koyma alanı / boş kutu */
function kutu(x, y, w, h, o) { o = o || {}; return `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(o.rx == null ? Math.min(w, h) * .18 : o.rx)}" fill="${o.dolgu || '#fff'}" stroke="${o.cizgi || '#94a3b8'}" stroke-width="${f(o.kalin || .5)}" ${o.kesik ? `stroke-dasharray="${f(o.kesik)} ${f(o.kesik * .7)}"` : ''}/>`; }
/* Döngü (tekrar) bloğu: "3 kez" çerçevesi; iç: kartların x konumları dışarıdan çizilir */
function dongu(x, y, w, h, sayi, o) {
  o = o || {};
  return `<g><rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(h * .18)}" fill="${o.boya ? '#fff' : '#fff7ed'}" stroke="#ea580c" stroke-width="${f(.7)}"/><rect x="${f(x)}" y="${f(y - 5.2)}" width="${f(17)}" height="${f(6.4)}" rx="1.6" fill="#ea580c"/><text x="${f(x + 8.5)}" y="${f(y - .6)}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="4.2" fill="#fff">${sayi === '?' ? '? kez' : sayi + ' kez'}</text><path d="M${f(x + w - 4)},${f(y - 3.5)} a2.2,2.2 0 1,1 -1.2,-2.6" fill="none" stroke="#ea580c" stroke-width=".8"/></g>`;
}

/* ---------- Sayfa çerçevesi ----------
   sayfa({okul, konu, no, toplam, baslik, emoji, alt, bantlar:[{yas, yonerge, icerik(HTML/SVG), veliNotu}]}) → HTML */
function yildizlar(n, renk) { let s = ''; for (let i = 0; i < n; i++)s += '★'; return `<span style="color:${renk}">${s}</span>`; }
/* Sürüm 18: etkinlik sayfasının köşesine dijital etkinlik QR'ı (Robi'nin yerine, aynı 15 mm) */
function qrKucuk(metin, boy) {
  const q = require('qrcode').create(metin, { errorCorrectionLevel: 'M' }); const n = q.modules.size, d = q.modules.data, m = 1, t = n + m * 2;
  let p = ''; for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (d[y * n + x]) p += `M${x + m},${y + m}h1v1h-1z`;
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${t} ${t}" width="${boy}mm" height="${boy}mm" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${p}" fill="#0f172a"/></svg>`;
}
function sayfa(o) {
  const K = o.konu, Ok = o.okul;
  const ust = `<header class="su">
    <div class="sl">${Ok.logoURI ? `<img src="${Ok.logoURI}" alt="">` : '<span class="ro">🤖</span>'}</div>
    <div class="sb"><div class="sk">Konu ${K.gercekNo || K.no} · ${esc(K.ad)}</div><h1>${o.emoji} ${esc(o.baslik)}</h1><div class="sa">${esc(o.alt || '')}</div></div>
    <div class="sn"><div class="snn">${o.no}<small>/${o.toplam}</small></div>${o.qr ? `<div class="robi" title="Dijital etkinlik">${qrKucuk(o.qr, 15)}</div>` : `<div class="robi">${svg(15, 15, robot(7.5, 8.5, 13, {}))}</div>`}</div>
  </header>`;
  const bant = (o.bantlar || []).map(b => {
    const Y = YAS[b.yas];
    return `<section class="bant" style="--y:${Y.renk};--ya:${Y.acik}">
      <div class="by"><div class="byy">${b.yas}<small>yaş</small></div><div class="byi">${yildizlar(Y.yildiz, '#fff')}</div></div>
      <div class="bi"><div class="bon"><b>${esc(b.yonerge)}</b>${b.beceri ? `<span class="bec">${esc(b.beceri)}</span>` : ''}</div><div class="bic">${b.icerik}</div>${b.veliNotu ? `<div class="vn"><svg viewBox="0 0 12 8" width="3.4mm" height="2.3mm" style="vertical-align:-.3mm;margin-right:.6mm"><circle cx="3" cy="2" r="1.6" fill="#94a3b8"/><circle cx="9" cy="2" r="1.6" fill="#94a3b8"/><circle cx="6" cy="4.2" r="1.2" fill="#cbd5e1"/><path d="M0.4,8 C0.6,4.5 5.4,4.5 5.6,8Z M6.4,8 C6.6,4.5 11.4,4.5 11.6,8Z" fill="#94a3b8"/></svg><b style="color:#475569">Veliye:</b> ${esc(b.veliNotu)}</div>` : ''}</div>
    </section>`;
  }).join('');
  const alt = `<footer class="sf"><span>${esc(Ok.ad)} · Robotik ve Kodlama · <b>Barış Öğretmen</b></span><span class="tb"><i style="background:#16a34a"></i>İLERİ (yukarı) <i style="background:#dc2626"></i>GERİ (aşağı) <i style="background:#facc15"></i>SOL <i style="background:#2563eb"></i>SAĞ <i style="background:#f97316"></i>BAŞLAT</span></footer>`;
  return `<div class="page">${ust}<main class="bantlar">${bant}</main>${o.ek || ''}${alt}</div>`;
}

module.exports = { YON, YAS, rng, esc, f, svg, robot, ikon, IKON_ADLARI, IKON_TR, okKart, okKartYuk, izgara, hucreMerkez, yolUret, calistir, kesik, basla, yazi, kutu, dongu, sayfa };

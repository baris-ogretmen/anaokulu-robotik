/* Konu 35 · Hayatımızdaki robotlar (Sürüm 16 · konuya özel kitapçık) */
'use strict';
const Z = require('../cizim');
const { C, W, H, em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B, siraKutulu, cizgiSatir } = Z;
const f = C.f;
const dogrula = (k, m) => { if (!k) throw new Error('Konu 35 doğrulama: ' + m); };
const K = '#0f172a';
const cizgi = (x1, y1, x2, y2, o) => `<line x1="${f(x1)}" y1="${f(y1)}" x2="${f(x2)}" y2="${f(y2)}" stroke="${(o && o.renk) || K}" stroke-width="${(o && o.k) || 1}" stroke-linecap="round"${o && o.kesik ? ' stroke-dasharray="1.4 1.1"' : ''}/>`;

/* Süpürge robotu (üstten) */
function supurge(x, y, r, boya) {
  return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="${boya ? '#fff' : '#cbd5e1'}" stroke="${K}" stroke-width="${f(r * .09)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .62)}" fill="${boya ? '#fff' : '#94a3b8'}" stroke="${K}" stroke-width="${f(r * .06)}"/>` +
    `<rect x="${f(x - r * .3)}" y="${f(y - r * .92)}" width="${f(r * .6)}" height="${f(r * .22)}" rx="${f(r * .1)}" fill="${boya ? '#fff' : '#334155'}" stroke="${K}" stroke-width="${f(r * .05)}"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .14)}" fill="${boya ? '#fff' : '#22c55e'}" stroke="${K}" stroke-width="${f(r * .05)}"/>`;
}
const toz = (x, y, s) => { s = s || 1; return `<g transform="translate(${f(x)},${f(y)}) scale(${f(s)})"><circle cx="-1.4" cy=".4" r="1.3" fill="#a16207" opacity=".75"/><circle cx="1" cy="-.8" r="1" fill="#a16207" opacity=".6"/><circle cx="1.2" cy="1.3" r=".8" fill="#a16207" opacity=".7"/></g>`; };
function camasir(x, y, s) {
  const q = v => f(v * s);
  return `<g transform="translate(${f(x)},${f(y)})"><rect x="${q(-9)}" y="${q(-10)}" width="${q(18)}" height="${q(20)}" rx="${q(1.5)}" fill="#f8fafc" stroke="${K}" stroke-width="${q(.8)}"/><line x1="${q(-9)}" y1="${q(-6)}" x2="${q(9)}" y2="${q(-6)}" stroke="${K}" stroke-width="${q(.6)}"/><circle cx="${q(5)}" cy="${q(-8)}" r="${q(1)}" fill="#60a5fa"/><circle cx="${q(-5)}" cy="${q(-8)}" r="${q(.7)}" fill="#94a3b8"/><circle cx="0" cy="${q(2.5)}" r="${q(5.8)}" fill="#bae6fd" stroke="${K}" stroke-width="${q(.8)}"/><path d="M${q(-4)},${q(3.5)} Q${q(-1)},${q(1)} ${q(4)},${q(4)}" fill="none" stroke="#0284c7" stroke-width="${q(.6)}"/></g>`;
}
/* Dron */
function dron(x, y, s) {
  const q = v => f(v * s); let g = `<g transform="translate(${f(x)},${f(y)})">`;
  [-1, 1].forEach(d => { g += `<line x1="0" y1="0" x2="${q(d * 8)}" y2="${q(-3)}" stroke="${K}" stroke-width="${q(.9)}"/><ellipse cx="${q(d * 8)}" cy="${q(-3.8)}" rx="${q(4.2)}" ry="${q(.9)}" fill="#e2e8f0" stroke="${K}" stroke-width="${q(.5)}"/>`; });
  g += `<rect x="${q(-4)}" y="${q(-2)}" width="${q(8)}" height="${q(4)}" rx="${q(1.5)}" fill="#f97316" stroke="${K}" stroke-width="${q(.7)}"/><circle cx="0" cy="${q(2.6)}" r="${q(1)}" fill="#334155"/>`;
  return g + '</g>';
}
/* Teslimat robotu */
function kargoRobot(x, y, s) {
  const q = v => f(v * s);
  return `<g transform="translate(${f(x)},${f(y)})"><line x1="${q(5)}" y1="${q(-6)}" x2="${q(5)}" y2="${q(-12)}" stroke="${K}" stroke-width="${q(.5)}"/><path d="M${q(5)},${q(-12)} l${q(3)},${q(1)} l${q(-3)},${q(1)}z" fill="#ef4444"/><rect x="${q(-7)}" y="${q(-6)}" width="${q(14)}" height="${q(8)}" rx="${q(2)}" fill="#fef3c7" stroke="${K}" stroke-width="${q(.7)}"/><rect x="${q(-5)}" y="${q(-4)}" width="${q(5)}" height="${q(2)}" rx="${q(.6)}" fill="#334155"/>` + [-5, 0, 5].map(d => `<circle cx="${q(d)}" cy="${q(3.3)}" r="${q(1.6)}" fill="#334155"/>`).join('') + '</g>';
}
/* Trafik ışığı: yan: 'k'|'s'|'y'|null (yanan), bos: hiçbiri renkli değil */
function isik(x, y, s, yan) {
  const q = v => f(v * s); const renk = { k: '#ef4444', s: '#facc15', y: '#22c55e' };
  let g = `<g transform="translate(${f(x)},${f(y)})"><rect x="${q(-4)}" y="${q(-11)}" width="${q(8)}" height="${q(22)}" rx="${q(2)}" fill="#334155" stroke="${K}" stroke-width="${q(.6)}"/>`;
  ['k', 's', 'y'].forEach((c, i) => { g += `<circle cx="0" cy="${q(-6.5 + i * 6.5)}" r="${q(2.5)}" fill="${yan === c ? renk[c] : '#fff'}" stroke="${K}" stroke-width="${q(.4)}"/>`; });
  return g + '</g>';
}
/* Gülen/üzgün yüz */
const yuzcuk = (x, y, r, mutlu) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${K}" stroke-width=".6"/><circle cx="${f(x - r * .35)}" cy="${f(y - r * .25)}" r="${f(r * .1)}" fill="${K}"/><circle cx="${f(x + r * .35)}" cy="${f(y - r * .25)}" r="${f(r * .1)}" fill="${K}"/>` +
  (mutlu ? `<path d="M${f(x - r * .45)},${f(y + r * .15)} Q${f(x)},${f(y + r * .65)} ${f(x + r * .45)},${f(y + r * .15)}" fill="none" stroke="${K}" stroke-width=".55"/>` : `<path d="M${f(x - r * .45)},${f(y + r * .5)} Q${f(x)},${f(y + r * .05)} ${f(x + r * .45)},${f(y + r * .5)}" fill="none" stroke="${K}" stroke-width=".55"/>`);
/* Tablet */
const tablet = (x, y, w, h, kapali) => `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(Math.min(w, h) * .14)}" fill="#334155" stroke="${K}" stroke-width=".6"/><rect x="${f(x + w * .08)}" y="${f(y + h * .1)}" width="${f(w * .84)}" height="${f(h * .8)}" rx="1" fill="${kapali ? '#1e293b' : '#bae6fd'}"/>`;
/* Hareket parçaları */
const tekerlek = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r)}" fill="#fff" stroke="${K}" stroke-width=".9"/><circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .3)}" fill="#fff" stroke="${K}" stroke-width=".6"/>` + [0, 60, 120].map(a => { const c = Math.cos(a * Math.PI / 180), s = Math.sin(a * Math.PI / 180); return cizgi(x - c * r * .9, y - s * r * .9, x + c * r * .9, y + s * r * .9, { k: .5 }); }).join('');
const pervane = (x, y, r) => [0, 90, 180, 270].map(a => `<ellipse cx="${f(x)}" cy="${f(y - r * .5)}" rx="${f(r * .22)}" ry="${f(r * .5)}" transform="rotate(${a} ${f(x)} ${f(y)})" fill="#fff" stroke="${K}" stroke-width=".7"/>`).join('') + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(r * .15)}" fill="${K}"/>`;
const yuzgec = (x, y, r) => `<path d="M${f(x - r)},${f(y)} Q${f(x)},${f(y - r * 1.2)} ${f(x + r)},${f(y - r * .2)} L${f(x + r * .6)},${f(y + r * .2)} L${f(x + r)},${f(y + r * .7)} Q${f(x)},${f(y + r * .9)} ${f(x - r)},${f(y)}Z" fill="#fff" stroke="${K}" stroke-width=".8" stroke-linejoin="round"/>` + cizgi(x - r * .4, y, x + r * .5, y - r * .1, { k: .4 });
/* Boş robot gövdesi (göz ve kol yok) */
function bosRobot(x, y, s) {
  const q = v => f(v * s);
  return `<g transform="translate(${f(x)},${f(y)})"><line x1="0" y1="${q(-17)}" x2="0" y2="${q(-20)}" stroke="${K}" stroke-width="${q(.8)}"/><circle cx="0" cy="${q(-21)}" r="${q(1.3)}" fill="#fff" stroke="${K}" stroke-width="${q(.6)}"/><rect x="${q(-11)}" y="${q(-17)}" width="${q(22)}" height="${q(13)}" rx="${q(4)}" fill="#fff" stroke="${K}" stroke-width="${q(1)}"/><rect x="${q(-9)}" y="${q(-3)}" width="${q(18)}" height="${q(16)}" rx="${q(3)}" fill="#fff" stroke="${K}" stroke-width="${q(1)}"/><rect x="${q(-10)}" y="${q(13)}" width="${q(20)}" height="${q(5)}" rx="${q(2.5)}" fill="#fff" stroke="${K}" stroke-width="${q(.9)}"/></g>`;
}

module.exports = {
  kopru: 'Sensörlerle makinelerin algıladığını gördük → bugün evde ve şehirde bize yardım eden robotları tanıyoruz → sırada robotla hikâye anlatmak var.',
  sayfalar: [
    /* ---------- S2 · Evdeki Yardımcılar ---------- */
    {
      baslik: 'Evdeki Robotlar', emoji: '🏠', kisa: 'evdeki yardımcılar', alt: 'Evde işimizi kolaylaştıran makineler var; bazıları kendi kendine karar verebilen robotlardır.',
      olustur(k) {
        /* 3 yaş */
        let g3 = `<rect x="3" y="2" width="166" height="40" rx="4" fill="#fefce8" stroke="#fde68a" stroke-width=".6"/>`;
        g3 += C.kesik('M40,22 C55,6 70,6 80,20 S105,38 118,22 S138,8 150,20', { kalin: 1.4 }) + C.basla(40, 22, 1.8);
        [[62, 10], [96, 33], [130, 13], [152, 30]].forEach(p => { g3 += toz(p[0], p[1], 1.2); });
        g3 += supurge(22, 22, 13, true) + em(158, 10, '🛋️', 8);
        /* 4 yaş */
        const sor = [['camasir', 'çamaşır makinesi', [['🍽️', 'temiz tabak'], ['👕', 'temiz giysi']], 1], ['supurge', 'süpürge robotu', [['✨', 'temiz yer'], ['🍪', 'kurabiye']], 0], ['⏰', 'çalar saat', [['🍦', 'dondurma'], ['😴', 'uyandırır']], 1]];
        let g4 = ''; sor.forEach((s, i) => { const x = 3 + i * 56.3; g4 += C.kutu(x, 2, 54, 40, { dolgu: '#fff', cizgi: '#e2e8f0' });
          g4 += s[0] === 'camasir' ? camasir(x + 14, 14, .85) : s[0] === 'supurge' ? supurge(x + 14, 14, 8) : em(x + 14, 14, s[0], 12);
          g4 += yz(x + 14, 28, s[1], { boy: 2.5, renk: '#475569' });
          s[2].forEach((o, j) => { const ox = x + 34 + j * 0, oy = 11 + j * 17; g4 += em(x + 38, oy, o[0], 8) + yuvarlak(x + 38, oy, 6.2) + yz(x + 38, oy + 9.5, o[1], { boy: 2.4, renk: '#64748b' }); }); });
        /* 5 yaş */
        const kod5 = ['S', 'S', 'I', 'I', 'S'], hu = 9.4, X5 = 72, Y5 = 3.2;
        const yol5 = C.calistir([0, 3], kod5); const tozlar5 = [[1, 3], [2, 2], [2, 1], [5, 2], [4, 0], [6, 3], [0, 1]];
        const ks = p => p[0] + ',' + p[1]; const ts = new Set(tozlar5.map(ks));
        const say5 = yol5.slice(1).filter(p => ts.has(ks(p))).length; dogrula(say5 === 3, 'k35 süpürge sayısı ' + say5);
        let g5 = C.izgara({ x: X5, y: Y5, sut: 7, sat: 4, hucre: hu });
        tozlar5.forEach(p => { g5 += toz(X5 + p[0] * hu + hu / 2, Y5 + p[1] * hu + hu / 2, 1.5); });
        g5 += supurge(X5 + hu / 2, Y5 + 3 * hu + hu / 2, 3.8);
        g5 += yz(4, 7, 'Süpürge robotunun kodu:', { boy: 2.8, hiza: 'start' }) + kod5.map((c, i) => C.okKart(c, 4 + i * 10.8, 10, 9.6)).join('') + C.okKart('B', 4 + 5 * 10.8, 10, 9.6);
        g5 += toz(9, 30, 1.5) + yz(14, 31.2, '= toz', { boy: 2.7, hiza: 'start', renk: '#475569' }) + yz(4, 40.5, 'Kaç tozu süpürdü?', { boy: 2.8, hiza: 'start' }) + sayiKutu(50, 38.5, 6.5);
        /* 6 yaş */
        const kod6 = ['I', 'I', 'S', 'S', 'G', 'S', 'S', 'S'], tozlar6 = [[0, 1], [2, 1], [4, 2]], sarj = [5, 2];
        const yol6 = C.calistir([0, 3], kod6); const son6 = yol6[yol6.length - 1];
        dogrula(son6[0] === sarj[0] && son6[1] === sarj[1], 'k35 6 yaş şarj'); dogrula(tozlar6.every(t => yol6.some(p => p[0] === t[0] && p[1] === t[1])), 'k35 6 yaş toz');
        dogrula(yol6.every(p => p[0] >= 0 && p[0] < 7 && p[1] >= 0 && p[1] < 4), 'k35 6 yaş sınır');
        const X6 = 3, Y6 = 3.2;
        let g6 = C.izgara({ x: X6, y: Y6, sut: 7, sat: 4, hucre: hu, engeller: [{ x: 3, y: 3, ikon: 'tas' }, { x: 1, y: 2, ikon: 'tas' }] });
        tozlar6.forEach(p => { g6 += toz(X6 + p[0] * hu + hu / 2, Y6 + p[1] * hu + hu / 2, 1.5); });
        g6 += supurge(X6 + hu / 2, Y6 + 3 * hu + hu / 2, 3.8) + em(X6 + sarj[0] * hu + hu / 2, Y6 + sarj[1] * hu + hu / 2, '🔌', 6.5);
        const bx = X6 + 7 * hu + 6;
        g6 += yz(bx, 6, 'Programım (8 kart):', { boy: 2.8, hiza: 'start' });
        for (let i = 0; i < 8; i++) g6 += C.okKart('I', bx + (i % 4) * 11.5, 9 + Math.floor(i / 4) * 12.5, 9.5, { bos: true, yazisiz: true });
        g6 += C.okKart('B', bx + 46, 15, 9.5, { yazisiz: true }) + em(bx + 3, 38, '🔌', 6) + yz(bx + 8, 39.3, '= şarj yeri', { boy: 2.5, hiza: 'start', renk: '#475569' }) + C.ikon('tas', bx + 30, 38, 6) + yz(bx + 35, 39.3, '= engel', { boy: 2.5, hiza: 'start', renk: '#475569' });
        dogrula(!yol6.some(p => (p[0] === 3 && p[1] === 3) || (p[0] === 1 && p[1] === 2)), 'k35 6 yaş taş');
        return [
          B(3, 'Süpürge robotu tozları topluyor! Kesik yolun üzerinden geç, sonra robotu boya.', 'ince motor · boyama', g3, 'Süpürge robotu yerdeki tozu emer, engele çarpınca yön değiştirir. Evinizdeki süpürgeyi birlikte inceleyin.'),
          B(4, 'Bu makine ne işe yarar? Her makinenin yanında doğru resmi yuvarlak içine al.', 'işlev · eşleştirme', g4, 'Cevap: çamaşır makinesi–temiz giysi, süpürge robotu–temiz yer, çalar saat–uyandırır. Evde başka makine sayın.'),
          B(5, 'Süpürge robotunun kodunu oku, yolunu çiz. Yolda kaç tozu süpürdü? Kutuya yaz.', 'kod okuma · sayma', g5, 'Kod: SAĞ, SAĞ, İLERİ (yukarı), İLERİ (yukarı), SAĞ. Yolda 3 toz var; cevap 3. Diğer tozlar yolda değil.'),
          B(6, 'Süpürge robotuna program yaz: 3 tozu topla, taşlara çarpma, şarj yerinde dur.', 'planlama · kod yazma', g6, 'Bir cevap: İLERİ, İLERİ, SAĞ, SAĞ, GERİ (aşağı), SAĞ, SAĞ, SAĞ. İLERİ = yukarı. Tozları alıp şarjda biten her yol doğrudur.')
        ];
      }
    },
    /* ---------- S3 · Şehirdeki Robotlar ---------- */
    {
      baslik: 'Şehir Robotları', emoji: '🏙️', kisa: 'şehirde robot avı', alt: 'Fabrikada, yolda, gökyüzünde… Şehirde insanlara yardım eden robot ve otomatik makineler.',
      olustur() {
        /* 3 yaş */
        let g3 = `<rect x="3" y="36" width="166" height="6" fill="#e2e8f0"/>` + cizgi(70, 39, 80, 39, { renk: '#fff', k: .9 }) + cizgi(90, 39, 100, 39, { renk: '#fff', k: .9 });
        g3 += `<rect x="83" y="22" width="3" height="16" fill="#334155"/><g transform="translate(84.5,4)"><rect x="-7" y="-2" width="14" height="30" rx="3" fill="#334155" stroke="${K}" stroke-width=".7"/>` + [0, 1, 2].map(i => `<circle cx="0" cy="${f(3.5 + i * 9)}" r="3.6" fill="#fff" stroke="${K}" stroke-width=".7"/>`).join('') + '</g>';
        g3 += yz(100, 9, 'kırmızı', { boy: 3, hiza: 'start', renk: '#dc2626' }) + yz(100, 18, 'sarı', { boy: 3, hiza: 'start', renk: '#a16207' }) + yz(100, 27, 'yeşil', { boy: 3, hiza: 'start', renk: '#16a34a' });
        g3 += em(30, 28, '🚗', 13) + em(145, 28, '🚶', 12);
        /* 4 yaş */
        let g4 = `<rect x="3" y="2" width="166" height="40" rx="3" fill="#f0f9ff" stroke="#bae6fd" stroke-width=".5"/>`;
        [[8, 14, 18], [30, 8, 16], [50, 18, 20], [74, 10, 14], [92, 16, 22], [118, 6, 16], [138, 14, 26]].forEach(b => { g4 += `<rect x="${b[0]}" y="${b[1]}" width="${b[2]}" height="${36 - b[1]}" fill="#e2e8f0" stroke="#94a3b8" stroke-width=".4"/>`; for (let wy = b[1] + 3; wy < 32; wy += 6) for (let wx = b[0] + 2.5; wx < b[0] + b[2] - 3; wx += 5) g4 += `<rect x="${f(wx)}" y="${f(wy)}" width="2.4" height="3" fill="#fff" stroke="#cbd5e1" stroke-width=".3"/>`; });
        g4 += `<rect x="3" y="36" width="166" height="6" fill="#cbd5e1"/>`;
        g4 += dron(64, 7, .8) + kargoRobot(112, 33.5, .9) + em(152, 24, '🦾', 9) + em(23, 7, '🐦', 7) + em(84, 33, '🚲', 8) + em(40, 32, '🌳', 9);
        /* 5 yaş */
        const rob = [['🦾', 'robot kol'], ['🚇', 'sürücüsüz metro'], ['dron', 'dron'], ['🛰️', 'uydu']];
        let g5 = ''; rob.forEach((r, i) => { const x = 4 + i * 20.5; g5 += yz(x + 9, 6.5, String(i + 1), { boy: 4, renk: '#7c3aed' }) + (r[0] === 'dron' ? dron(x + 9, 17, .75) : em(x + 9, 17, r[0], 9)) + yz(x + 9, 27, r[1].split(' ')[0], { boy: 2.4, renk: '#475569' }) + (r[1].split(' ')[1] ? yz(x + 9, 30.4, r[1].split(' ')[1], { boy: 2.4, renk: '#475569' }) : ''); });
        const yer = [['🌾', 'tarla üstü'], ['🌍', 'uzay'], ['🏭', 'fabrika'], ['🛤️', 'yer altı rayı']];
        yer.forEach((y, i) => { const x = 90 + i * 20; g5 += C.kutu(x, 2, 18.5, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x + 9.25, 11, y[0], 9) + yz(x + 9.25, 22, y[1].split(' ')[0], { boy: 2.4, renk: '#475569' }) + (y[1].split(' ')[1] ? yz(x + 9.25, 25.4, y[1].split(' ')[1], { boy: 2.4, renk: '#475569' }) : '') + sayiKutu(x + 9.25, 34.5, 7.5); });
        g5 += yz(85.5, 23.5, '→', { boy: 5, renk: '#cbd5e1' });
        /* 6 yaş */
        const desen = ['y', 's', 'k'], bos6 = [2, 4, 6, 7]; let g6 = '';
        for (let i = 0; i < 9; i++) { const x = 12 + i * 18.5, c = desen[i % 3]; g6 += isik(x, 20, 1.45, bos6.includes(i) ? null : c) + yz(x, 41, String(i + 1), { boy: 2.6, renk: '#94a3b8' }); if (bos6.includes(i)) g6 += yz(x + 7.5, 7, '?', { boy: 4.4, renk: '#7c3aed' }); }
        return [
          B(3, 'Trafik ışığı kendi kendine renk değiştirir. Işıkları boya: üst kırmızı, orta sarı, alt yeşil.', 'renk · boyama', g3, 'Trafik ışığı programla çalışan bir makinedir. Yolda beklerken "Şimdi hangi renk yanacak?" diye tahmin oyunu oynayın.'),
          B(4, 'Şehirde 3 robot saklandı! Onları bul ve yuvarlak içine al.', 'dikkat · robot tanıma', g4, 'Cevap: gökyüzündeki dron, kaldırımdaki teslimat robotu, sağdaki robot kol. Kuş, bisiklet ve ağaç robot değildir.'),
          B(5, 'Robotlar nerede çalışır? Her robotun numarasını çalıştığı yerin kutusuna yaz.', 'robotlar · numara eşleme', g5, 'Cevap: tarla üstü 3 (dron), uzay 4 (uydu), fabrika 1 (robot kol), yer altı rayı 2 (sürücüsüz metro).'),
          B(6, 'Bu ışık hep aynı sırayı izliyor: yeşil, sarı, kırmızı. Boş ışıklarda doğru lambayı boya.', 'örüntü · program', g6, 'Cevap: 3. kırmızı, 5. sarı, 7. yeşil, 8. sarı. Gerçek ışıkta kırmızıdan sonra kısa süre kırmızı-sarı birlikte yanar; izleyin.')
        ];
      }
    },
    /* ---------- S4 · Robotla Güvenli Oyun ---------- */
    {
      baslik: 'Güvenli Oyun', emoji: '🦺', kisa: 'robotla oyun kuralları', alt: 'Robotla oynarken hem kendimizi hem robotu koruruz: birkaç kolay güvenlik kuralı.',
      olustur() {
        /* 3 yaş */
        let g3 = C.kutu(8, 2, 74, 32, { dolgu: '#fff', cizgi: '#e2e8f0' }) + C.robot(30, 18, 22) + cizgi(14, 14, 20, 14, { renk: '#94a3b8', k: .6 }) + cizgi(12, 19, 19, 19, { renk: '#94a3b8', k: .6 }) + em(52, 21, '✋', 13) + yz(45, 31, 'hareket eden robotu tutmak', { boy: 2.5, renk: '#475569' });
        g3 += C.kutu(90, 2, 74, 32, { dolgu: '#fff', cizgi: '#e2e8f0' }) + C.robot(112, 18, 22) + em(144, 18, '🧒', 13) + yz(127, 31, 'durmasını beklemek', { boy: 2.5, renk: '#475569' });
        g3 += yuzcuk(45, 39, 3.6, true) + yuzcuk(127, 39, 3.6, true);
        /* 4 yaş */
        const kur = [['mat', 'matın üstünde oyna'], ['su', 'suyun yanında oyna'], ['kutu', 'bitince kutuya koy'], ['masa', 'masanın kenarında oyna']];
        let g4 = ''; kur.forEach((kk, i) => { const x = 3 + i * 42; g4 += C.kutu(x, 2, 40, 40, { dolgu: '#fff', cizgi: '#e2e8f0' });
          if (kk[0] === 'mat') g4 += `<rect x="${f(x + 6)}" y="20" width="28" height="7" rx="1" fill="#dcfce7" stroke="#86efac" stroke-width=".5" transform="skewX(-20) translate(7,0)"/>` + C.robot(x + 20, 17, 13);
          if (kk[0] === 'su') g4 += C.robot(x + 13, 16, 13) + em(x + 29, 18, '🥛', 9) + em(x + 32, 8, '💧', 6);
          if (kk[0] === 'kutu') g4 += em(x + 25, 17, '📦', 13) + C.robot(x + 11, 15, 11);
          if (kk[0] === 'masa') g4 += `<rect x="${f(x + 3)}" y="18" width="22" height="2.5" fill="#d97706" stroke="${K}" stroke-width=".4"/><rect x="${f(x + 5)}" y="20.5" width="2" height="9" fill="#d97706"/>` + `<g transform="rotate(25 ${f(x + 28)} 15)">${C.robot(x + 28, 15, 11)}</g>` + cizgi(x + 33, 22, x + 33, 27, { renk: '#94a3b8', k: .5 }) + cizgi(x + 30, 23, x + 30, 28, { renk: '#94a3b8', k: .5 });
          g4 += yz(x + 20, 32, kk[1], { boy: 2.4, renk: '#475569' }) + yuzcuk(x + 13, 37.5, 3.2, true) + yuzcuk(x + 27, 37.5, 3.2, false); });
        /* 5 yaş */
        const g5 = siraKutulu([['📦', 'kutusuna koy'], ['🔘', 'düğmeyi kapat'], ['🗄️', 'rafa kaldır'], ['🔌', 'büyükle şarja tak']], null, 12);
        /* 6 yaş */
        let g6 = yz(86, 6, 'Güvenlik afişim', { boy: 3.4, renk: '#1e3a8a' });
        g6 += C.kutu(4, 9, 80, 33, { kesik: 1.1 }) + `<circle cx="11" cy="15.5" r="4" fill="#dcfce7" stroke="#16a34a" stroke-width=".6"/>` + yz(11, 17, '✓', { boy: 4, renk: '#16a34a', font: 'Nunito' }) + yz(18, 17, 'Böyle yaparız', { boy: 2.7, hiza: 'start', renk: '#16a34a' });
        g6 += C.kutu(88, 9, 80, 33, { kesik: 1.1 }) + `<circle cx="95" cy="15.5" r="4" fill="#fee2e2" stroke="#dc2626" stroke-width=".6"/>` + yz(95, 17, '✗', { boy: 4, renk: '#dc2626', font: 'Nunito' }) + yz(102, 17, 'Böyle yapmayız', { boy: 2.7, hiza: 'start', renk: '#dc2626' });
        return [
          B(3, 'Hangisi doğru? Doğru olan resmin altındaki gülen yüzü boya.', 'güvenlik · seçme', g3, 'Doğrusu: robot dururken onu almak. Hareket eden tekerleğe parmak sokulmaz. Bunu oyuncak arabayla da gösterin.'),
          B(4, 'Doğru davranışın altındaki gülen yüzü, yanlış olanın altındaki üzgün yüzü boya.', 'güvenlik · karar', g4, 'Doğru: matın üstünde oynamak, bitince kutuya koymak. Yanlış: suyun yanında ve masa kenarında oynamak (ıslanır, düşer).'),
          B(5, 'Oyun bitti! Robi\'yi kaldırma adımlarını sırala: kutulara 1, 2, 3, 4 yaz.', 'sıralama · sorumluluk', g5, 'Bir öneri: düğmeyi kapat 1, büyükle şarja tak 2, şarj dolunca kutusuna koy 3, rafa kaldır 4. Kabloyu çocuk yalnız takmaz.'),
          B(6, 'Güvenlik afişi yap: robotla oynarken yaptığımız bir kuralı ve yapmadığımız bir şeyi çiz.', 'kural · kendi üretimi', g6, 'Örnek: ✓ robotu yerde oynatırız; ✗ robota su dökmeyiz. Afişi evde oyun köşesine asın, kuralı çocuk anlatsın.')
        ];
      }
    },
    /* ---------- S5 · Ekran Saatim ---------- */
    {
      baslik: 'Ekran Saatim', emoji: '⏳', kisa: 'kısa ve birlikte ekran', alt: 'Aile sayfası: ekranı kısa tutarız, birlikte kullanırız; sonra gerçek oyuna geçeriz.',
      olustur() {
        /* 3 yaş */
        let g3 = tablet(6, 8, 30, 22, true) + yz(21, 37, 'ekran kapandı', { boy: 2.6, renk: '#475569' }) + yz(46, 22, '→', { boy: 7, renk: '#94a3b8' });
        g3 += C.ikon('top', 76, 20, 22, { boya: true }) + C.ikon('kitap', 114, 20, 24, { boya: true }) + C.ikon('araba', 152, 20, 24, { boya: true });
        g3 += yz(76, 39, 'top', { boy: 2.6, renk: '#64748b' }) + yz(114, 39, 'kitap', { boy: 2.6, renk: '#64748b' }) + yz(152, 39, 'araba', { boy: 2.6, renk: '#64748b' });
        /* 4 yaş */
        const an = [['🍽️', 'yemek yerken'], ['🛏️', 'uyumadan önce'], ['👩🧒', 'büyükle birlikte, kısa']];
        let g4 = ''; an.forEach((a, i) => { const x = 3 + i * 56.3; g4 += C.kutu(x, 2, 54, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x + 17, 15, a[0], i === 2 ? 9 : 13) + tablet(x + 33, 9, 15, 11) + yz(x + 27, 29, a[1], { boy: 2.6, renk: '#475569' });
          g4 += `<circle cx="${f(x + 19)}" cy="36.5" r="3.6" fill="#fff" stroke="#16a34a" stroke-width=".6"/>` + yz(x + 19, 38, '✓', { boy: 3.6, renk: '#16a34a', font: 'Nunito' }) + `<circle cx="${f(x + 35)}" cy="36.5" r="3.6" fill="#fff" stroke="#dc2626" stroke-width=".6"/>` + yz(x + 35, 38, '✗', { boy: 3.6, renk: '#dc2626', font: 'Nunito' }); });
        /* 5 yaş */
        const ad = [['📴', 'tableti kapat'], ['⏳', 'kum saatini çevir, başla'], ['⌛', 'kum bitti']];
        let g5 = ''; ad.forEach((a, i) => { const x = 3 + i * 42; g5 += C.kutu(x, 2, 40, 40, { dolgu: '#fff', cizgi: '#e2e8f0' }) + em(x + 20, 13, a[0], 12) + yz(x + 20, 26, a[1], { boy: 2.4, renk: '#475569' }) + sayiKutu(x + 20, 35, 7); });
        g5 += C.kutu(129, 2, 40, 40, { kesik: 1.1 }) + yz(149, 7.5, '4. Sonra ne', { boy: 2.6, renk: '#94a3b8' }) + yz(149, 11, 'oynayacağım?', { boy: 2.6, renk: '#94a3b8' });
        /* 6 yaş */
        let g6 = yz(4, 6, 'Ailemizin ekran sözü', { boy: 3.2, hiza: 'start', renk: '#1e3a8a' });
        g6 += yz(4, 14, 'Ne zaman?', { boy: 2.7, hiza: 'start' }) + [['☀️', 'sabah'], ['🌤️', 'öğle'], ['🌆', 'akşam']].map((e, i) => em(36 + i * 17, 13, e[0], 6.5) + yuvarlak(36 + i * 17, 13, 4.8)).join('');
        g6 += yz(4, 25, 'Kiminle?', { boy: 2.7, hiza: 'start' }) + ['👩', '👨', '👵', '👴'].map((e, i) => em(36 + i * 13, 24, e, 6.5) + yuvarlak(36 + i * 13, 24, 4.8)).join('');
        g6 += yz(4, 36, 'Ne kadar?', { boy: 2.7, hiza: 'start' }) + em(37, 35, '⏳', 6.5) + yz(43, 36.4, 'kum saati bitene kadar', { boy: 2.6, hiza: 'start', renk: '#475569' });
        g6 += C.kutu(92, 2, 46, 40, { kesik: 1.1 }) + yz(115, 7.5, 'Sonra birlikte', { boy: 2.6, renk: '#94a3b8' }) + yz(115, 11, 'ne oynayacağız?', { boy: 2.6, renk: '#94a3b8' });
        g6 += yz(155, 9, 'İmzalar', { boy: 2.7, renk: '#475569' }) + C.kutu(142, 12, 26, 13, { kesik: .9 }) + em(155, 18.5, '🖐️', 6.5) + C.kutu(142, 28, 26, 13, { kesik: .9 }) + em(155, 34.5, '✍️', 6.5);
        return [
          B(3, 'Ekran kapanınca oyun zamanı! Oynamak istediğin oyuncağı boya.', 'seçme · boyama', g3, 'Ekran bitince hemen bir oyun önermek geçişi kolaylaştırır. Boyadığı oyuncakla birlikte oynayın.'),
          B(4, 'Ekran ne zaman olur? Uygun olana ✓, uygun olmayana ✗ işaretini yuvarlak içine al.', 'karar · aile kuralı', g4, 'Önerimiz: yemekte ✗, uyumadan önce ✗, büyükle birlikte kısa süre ✓. Kuralı ailece konuşup birlikte koyun.'),
          B(5, 'Ekran zamanının adımlarını sırala: 1, 2, 3 yaz. Son kutuya sonra oynayacağın oyunu çiz.', 'sıralama · öz düzenleme', g5, 'Cevap: kum saatini çevir 1, kum bitti 2, tableti kapat 3. Kum saati ya da zamanlayıcı, bitişi çocuğa somut gösterir.'),
          B(6, 'Ailemizle ekran sözü yazalım: ne zaman ve kiminle olduğunu yuvarlak içine al, imzala.', 'aile sözleşmesi · plan', g6, 'Süreyi ailece belirleyin; kısa ve birlikte olsun. Söz kâğıdını görünür yere asın, bir hafta sonra birlikte değerlendirin.')
        ];
      }
    },
    /* ---------- S6 · Gelecekteki Robotum ---------- */
    {
      baslik: 'Geleceğin Robotu', emoji: '🚀', kisa: 'kendi robotumu çizerim', alt: 'Bugün tanıdığımız robotlardan esinlenip kendi yardımcı robotumuzu hayal ediyoruz.',
      olustur() {
        /* 3 yaş */
        let g3 = bosRobot(86, 23, .95) + yz(124, 14, 'göz', { boy: 3, renk: '#94a3b8' }) + em(124, 22, '👀', 7) + yz(48, 14, 'kol', { boy: 3, renk: '#94a3b8' }) + em(48, 22, '💪', 7);
        g3 += C.robot(156, 26, 18) + yz(156, 41, 'Robi', { boy: 2.6, renk: '#64748b' });
        /* 4 yaş */
        const yerler = [['🌊', 'deniz'], ['☁️', 'gökyüzü'], ['🌱', 'toprak']];
        let g4 = ''; yerler.forEach((y, i) => { const yy = 7.3 + i * 14.7; g4 += em(28, yy, y[0], 9) + yz(42, yy + 1, y[1], { boy: 2.8, hiza: 'start' }) + nokta(64, yy); });
        const par = [['pervane', pervane], ['tekerlek', tekerlek], ['yüzgeç', yuzgec]];
        par.forEach((p, i) => { const yy = 7.3 + i * 14.7; g4 += nokta(108, yy) + p[1](124, yy, 5.5) + yz(136, yy + 1, p[0], { boy: 2.8, hiza: 'start' }); });
        /* 5 yaş */
        let g5 = C.kutu(3, 2, 62, 40, { kesik: 1.1 }) + yz(34, 7.5, 'Robotumu çiziyorum', { boy: 2.6, renk: '#94a3b8' });
        g5 += yz(72, 7, 'Sensörleri:', { boy: 2.8, hiza: 'start' }) + [['📷', 'kamera'], ['🎤', 'mikrofon'], ['🖐️', 'dokunma'], ['🔆', 'ışık']].map((s, i) => C.kutu(72 + i * 24, 10, 5.5, 5.5, { kesik: .8 }) + em(82 + i * 24, 12.8, s[0], 6) + yz(82 + i * 24, 20.5, s[1], { boy: 2.4, renk: '#64748b' })).join('');
        g5 += yz(72, 28, 'Nerede çalışır?', { boy: 2.8, hiza: 'start' }) + [['🏠', 'ev'], ['🏙️', 'şehir'], ['🌊', 'deniz'], ['🚀', 'uzay']].map((s, i) => em(78 + i * 24, 35.5, s[0], 7) + yuvarlak(78 + i * 24, 35.5, 5) + yz(86 + i * 24, 37, s[1], { boy: 2.4, hiza: 'start', renk: '#64748b' })).join('');
        /* 6 yaş */
        let g6 = C.kutu(3, 2, 52, 40, { kesik: 1.1 }) + yz(29, 7.5, 'Robotum', { boy: 2.6, renk: '#94a3b8' });
        g6 += yz(60, 8, 'Adı:', { boy: 2.8, hiza: 'start' }) + cizgiSatir(70, 8.5, 98);
        g6 += yz(60, 17, 'Hangi sorunu çözer?', { boy: 2.8, hiza: 'start' }) + cizgiSatir(60, 23, 108);
        g6 += yz(60, 30.5, 'Görevinin adımları:', { boy: 2.8, hiza: 'start' }) + [0, 1, 2].map(i => yz(62 + i * 36, 38.5, (i + 1) + '.', { boy: 2.8, hiza: 'start', renk: '#7c3aed' }) + C.kutu(67 + i * 36, 32.5, 29, 9.5, { kesik: .9 })).join('');
        return [
          B(3, 'Bu robotun gözü ve kolu yok! Robotuna göz ve kol çiz, sonra boya.', 'çizim · beden parçaları', g3, 'Göz, kol, belki bir de anten… Çizimi çocuğa bırakın. "Robotun ne iş yapıyor?" diye sorup cevabını yanına yazın.'),
          B(4, 'Robot nerede çalışacak? Her yeri, robotun orada hareket etmesini sağlayan parçayla eşleştir.', 'tasarım · eşleştirme', g4, 'Cevap: deniz–yüzgeç, gökyüzü–pervane, toprak–tekerlek. Deniz robotunda pervane de olur; nedenini anlatırsa kabul edin.'),
          B(5, 'Robotunu çiz. Hangi sensörleri olsun? Kutuya ✓ koy. Nerede çalışacak? Yuvarlak içine al.', 'tasarım · sensör seçimi', g5, 'Seçimlerin hepsi doğru olabilir; önemli olan nedenini söylemesi: "Deniz robotum kameralı, balıkları görmek için."'),
          B(6, 'Geleceğin robotunu tasarla: çiz, adını yaz, çözdüğü sorunu ve görevinin 3 adımını çiz.', 'mühendislik · planlama', g6, 'Önce sorunu konuşun (ör. düşen yaprakları toplamak), sonra robotu. Yazıyı siz yazın, adımları o çizsin ve anlatsın.')
        ];
      }
    }
  ]
};

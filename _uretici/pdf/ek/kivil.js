/* Sürüm 21 · 8. sayfa: Kıvıl · Uçan Adalar. Dersin oyundaki macerası kâğıtta: 3-4 yaş soru kapıları, 5-6 yaş dersin görevi.
   Dost, dünya ve görev türü oyunun kendi verisinden (kivil-veri.js) gelir. */
'use strict';
const X = require('./ortak-cizim'), V = require('./kivil-veri');
const { C, Z, em, yz, B, f, kodYaz, kart, bosKart, satir, sigdir, sarYaz, uret, enKisa, gez, gokHarita, kivil, KISA } = X;
const HAYVAN = { tavsan: '🐰', kedi: '🐱', kopek: '🐶', panda: '🐼', ari: '🐝', maymun: '🐵', penguen: '🐧', ayi: '🐻', baykus: '🦉', aslan: '🦁', robot1: '🤖', robot2: '🤖', robot3: '🤖', koyun: '🐑', ordek: '🦆', kaplumbaga: '🐢', ugur: '🐞', kecicik: '🐐', koala: '🐨', tilki: '🦊', zebra: '🦓', zurafa: '🦒', papagan: '🦜', sincap: '🐿️', domuzcuk: '🎀', fil: '🐘', kurbaga: '🐸', kelebek: '🦋', civciv: '🐥', tekboynuz: '🦄', kaplan: '🐯', fare: '🐭', fok: '🦭', kanguru: '🦘', geyik: '🦌', kirpi: '🦔', inek: '🐄', puf: '🎈' };
/* Oyunda rastgele üretilen ya da başka konuyla ortak olan sorular için kâğıda özel liste: [soru, doğru, yanlış, göster] */
const R = s => ({ yan: s });
const OZEL = {
  1: [['İLERİ, yani yukarı oku hangisi?', 'ok:ileri', 'ok:geri'], ['GERİ, yani aşağı oku hangisi?', 'ok:geri', 'ok:ileri'], ['Yukarıda ne var?', '☁️', '🐜'], ['Aşağıda, yerde ne var?', '🌱', '🌙'], ['“Dur” deyince ne yaparız?', '✋', '🏃']],
  2: [['SAĞ taraftaki kapıdan geç! Mavi ok hangisi?', 'ok:sag', 'ok:sol', R('sag')], ['SOL taraftaki kapıdan geç! Sarı ok hangisi?', 'ok:sol', 'ok:sag', R('sol')], ['SAĞ bileğimizdeki bant mavi. Hangisi?', 'renk:#2563eb', 'renk:#facc15'], ['SOL bileğimizdeki bant sarı. Hangisi?', 'renk:#facc15', 'renk:#2563eb'], ['Kıvıl SAĞ tarafa kaysın. Hangi ok?', 'ok:sag', 'ok:ileri']],
  3: [['Robota SAĞ diyelim. Hangi kart?', 'ok:sag', 'ok:sol'], ['Robota İLERİ, yani yukarı diyelim. Hangi kart?', 'ok:ileri', 'ok:geri'], ['Robota SOL diyelim. Hangi kart?', 'ok:sol', 'ok:sag'], ['Robota GERİ, yani aşağı diyelim. Hangi kart?', 'ok:geri', 'ok:ileri'], ['Hangisi yön gösterir?', 'ok:ileri', '🍎']],
  4: [['Önce İLERİ, sonra SAĞ. Hangi sıra?', 'ok:ileri,sag', 'ok:sag,ileri'], ['Önce SOL, sonra İLERİ. Hangi sıra?', 'ok:sol,ileri', 'ok:ileri,sol'], ['Önce SAĞ, sonra GERİ. Hangi sıra?', 'ok:sag,geri', 'ok:geri,sag'], ['Önce İLERİ, sonra ZIPLA. Hangi sıra?', 'ok:ileri,zipla', 'ok:zipla,ileri'], ['Önce GERİ, sonra SOL. Hangi sıra?', 'ok:geri,sol', 'ok:sol,geri']],
  5: [['Yıldıza iki adım var. İki ayak izi hangi kapıda?', 'n:2:👣', 'n:3:👣'], ['Yıldıza bir adım var. Bir ayak izi hangi kapıda?', 'n:1:👣', 'n:2:👣'], ['Yıldıza üç adım var. Hangi kapı?', 'n:3:👣', 'n:2:👣'], ['Yıldıza dört adım var. Hangi kapı?', 'n:4:👣', 'n:3:👣'], ['Yıldıza beş adım var. Hangi kapı?', 'n:5:👣', 'n:4:👣']],
  6: [['Robot İLERİ, yani yukarı gitsin. Hangi düğme?', 'ok:ileri', 'ok:geri'], ['Robotun pili bitti. Ona ne lazım?', '🔋', '🍌'], ['Robot GERİ, yani aşağı gelsin. Hangi düğme?', 'ok:geri', 'ok:ileri'], ['Önce tahmin ederiz. Düşünen hangisi?', '🤔', '😴'], ['Robot iki kare gitti. Hangisi?', 'n:2:🟩', 'n:4:🟩']],
  7: [['Robot sağına dönsün. Hangi kart?', 'ok:dsag', 'ok:dsol'], ['Robot soluna dönsün. Hangi kart?', 'ok:dsol', 'ok:dsag'], ['Arabayı döndüren hangisi?', '🛞', '🪑'], ['Hangi kart robotu döndürür?', 'ok:dsag', 'ok:dur'], ['Hangisi kendi çevresinde döner?', '🎡', '🧱']],
  8: [['SAĞ kartı mavi. Hangisi?', 'ok:sag', 'ok:geri'], ['SOL kartı sarı. Hangisi?', 'ok:sol', 'ok:ileri'], ['GERİ, yani aşağı kartı kırmızı. Hangisi?', 'ok:geri', 'ok:sol'], ['Önce SOL, sonra SAĞ. Hangi sıra?', 'ok:sol,sag', 'ok:sag,sol'], ['Yön Ustası ne takar?', '🏅', '🧦']],
  13: [['Mavi SAĞ oku hangisi?', 'ok:sag', 'ok:sol'], ['Üç ayak izi hangi kapıda?', 'n:3:👣', 'n:4:👣'], ['Sırada hangisi var?', '🍓', '🍋', ['🍓', '🍋', '🍓', '🍋', '❓']], ['Yol kapalı. Hangi yoldan dolaşırız?', 'yol:dolas', 'yol:kapali'], ['Önce İLERİ, sonra SOL. Hangi sıra?', 'ok:ileri,sol', 'ok:sol,ileri']],
  15: [['Kare pencere hangisi?', 'sekil:kare', 'sekil:ucgen'], ['Robot köşede ne yapar?', 'ok:dsag', 'ok:dur'], ['Karenin dört kenarı var. Dört çubuk hangisi?', 'n:4:📏', 'n:2:📏'], ['Hangisinin dört köşesi var?', 'sekil:kare', '⚽'], ['Kareye benzeyen hangisi?', '🖼️', '🍩']],
  16: [['Sırada hangisi var?', '🍎', '🍌', ['🍎', '🍌', '🍎', '🍌', '❓']], ['Sırada hangisi var?', '🌙', '⭐', ['⭐', '🌙', '⭐', '🌙', '⭐', '❓']], ['Sırada hangi ok var?', 'ok:ileri', 'ok:sag', ['ok:ileri', 'ok:sag', 'ok:ileri', 'ok:sag', '❓']], ['İki kurbağa, bir civciv… Sırada ne var?', '🐸', '🐥', ['🐸', '🐸', '🐥', '🐸', '🐸', '🐥', '❓']], ['Sırada hangi renk var?', 'renk:#2563eb', 'renk:#16a34a', ['renk:#16a34a', 'renk:#2563eb', 'renk:#16a34a', '❓']]],
  18: [['Köprü yapacağız. Hangisi lazım?', '🧱', '🍦'], ['Mühendis planını nereye çizer?', '📝', '🍽️'], ['Yolu ölçelim. Hangisi ölçer?', '📏', '🥄'], ['Suyun üstünden nasıl geçeriz?', '🌉', '🪨'], ['Parçaları hangisiyle sıkarız?', '🔧', '🪥']],
  22: [['Yumurta, civciv… En son ne olur?', '🐔', '🥚', ['🥚', '🐥', '❓']], ['Kar yağdı. Sonra ne yaptık?', '⛄', '🌻', ['❄️', '❓']], ['Tohum, fidan… En son ne olur?', '🌳', '🌰', ['🌰', '🌱', '❓']], ['Yatmadan önce ne yaparız?', '🪥', '🚌', ['❓', '🛏️']], ['Ayakkabıdan önce ne giyeriz?', '🧦', '🧤', ['❓', '👟']]],
  23: [['İki kez ZIPLA. Hangisi?', 'kez:2:zipla', 'kez:3:zipla'], ['Üç kez İLERİ, yani yukarı. Hangisi?', 'kez:3:ileri', 'kez:2:ileri'], ['Dört kez SAĞ. Hangisi?', 'kez:4:sag', 'kez:2:sag'], ['Üç kez ALKIŞ. Hangisi?', 'kez:3:alkis', 'kez:4:alkis'], ['İki kez SOL. Hangisi?', 'kez:2:sol', 'kez:3:sol']],
  26: [['SAĞA adım at! Robotun da oraya gitsin. Hangi ok?', 'ok:sag', 'ok:sol'], ['Kollarını yukarı kaldır! İLERİ (yukarı) oku hangisi?', 'ok:ileri', 'ok:geri'], ['Zıpla! Robotun da zıplasın. Hangi kart?', 'ok:zipla', 'ok:dur'], ['Fotoğrafımızı ne çeker?', '📷', '🥄'], ['SOLA adım at! Hangi ok?', 'ok:sol', 'ok:sag']],
  28: [['Görevde köprü var. Köprü nerede?', '🌉', '🍌', ['📲', '🌉']], ['Yolda taş var! Açık yol hangisi?', 'yol:acik', 'yol:kapali'], ['Önce planlarız, sonra neye basarız?', 'ok:baslat', '✋'], ['Robot yanlış yere gitti. Ne yaparız?', '🔧', '😴'], ['Görevi bitirdik! Rozet hangisi?', '🏅', '🥕']],
  33: [['Üç katlı kule hangisi?', 'blok:3', 'blok:1'], ['Evi yaparken önce neyi dizeriz?', '🧱', '🎈'], ['Yapbozun parçası hangisi?', '🧩', '🍎'], ['İki kat var, bir kat daha koyduk. Hangisi oldu?', 'blok:3', 'blok:2', ['blok:2']], ['Büyük pastayı nasıl paylaşırız?', '🍰', '🎂', ['🎂']]],
  36: [['Kedi SAĞA yürüsün. Hangi blok?', 'ok:sag', 'ok:sol'], ['Blokları neyle seçeriz?', '👆', '👃'], ['Kedi zıplasın. Hangi blok?', 'ok:zipla', 'ok:dur'], ['Blokları nerede görürüz?', '📱', '🍎'], ['Süremiz bitti. Ne yaparız?', '✋', '📱']],
  38: null
};
const ad = V.DERS;
/* Görsel dili (oyundakiyle aynı) → SVG, merkez x,y, en çok gen×s */
function gorsel(t, x, y, s, gen) {
  gen = gen || 40;
  if (t.startsWith('ok:')) { const l = t.slice(3).split(','), k = Math.min(s, (gen - (l.length - 1) * 1.5) / l.length); return satir(l, x - (l.length * k + (l.length - 1) * 1.5) / 2, y - k * .64, k, 1.5, (c, a, b, z) => kart(c, a, b, z)); }
  if (t.startsWith('n:')) { const [, n, e] = t.split(':'), a = Math.min(7.4, gen / n); if (e === '👣') return Array.from({ length: +n }, (_, i) => ayak(x + (i - (n - 1) / 2) * a, y, a * .95)).join(''); return Array.from({ length: +n }, (_, i) => em(x + (i - (n - 1) / 2) * a, y, e, a * .82)).join(''); }
  if (t.startsWith('kez:')) { const [, n, k] = t.split(':'), z = Math.min(9.5, (gen - (n - 1)) / n); return satir(Array(+n).fill(k), x - (n * z + (n - 1)) / 2, y - z * .64, z, 1, (c, a, b, q) => kart(c, a, b, q)); }
  if (t.startsWith('renk:')) return `<circle cx="${f(x)}" cy="${f(y)}" r="${f(s * .42)}" fill="${t.slice(5)}" stroke="#0f172a" stroke-width=".5"/>`;
  if (t.startsWith('blok:')) { const n = +t.slice(5), h = Math.min(6, (s + 3) / n), r = ['#f97316', '#0d9488', '#7c3aed']; return Array.from({ length: n }, (_, i) => `<rect x="${f(x - 6)}" y="${f(y + n * h / 2 - (i + 1) * h)}" width="12" height="${f(h - .3)}" rx=".8" fill="${r[i % 3]}" stroke="#0f172a" stroke-width=".4"/>`).join(''); }
  const cz = d => `<path d="${d}" fill="none" stroke="#ea580c" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round"/>`, h = s * .42, P = (a, b) => f(x + a * h) + ',' + f(y + b * h);
  if (t.startsWith('sekil:')) return cz({ cizgi: `M${P(0, 1)} L${P(0, -1)}`, kose: `M${P(-.8, 1)} L${P(-.8, -.7)} L${P(1, -.7)}`, kare: `M${P(-1, -1)} L${P(1, -1)} L${P(1, 1)} L${P(-1, 1)}Z`, ucgen: `M${P(0, -1)} L${P(1.1, 1)} L${P(-1.1, 1)}Z`, merdiven: `M${P(-1.1, 1)} V${f(y + .33 * h)} H${f(x - .36 * h)} V${f(y - .33 * h)} H${f(x + .36 * h)} V${f(y - h)} H${f(x + 1.1 * h)}`, ev: `M${P(-1, 1)} L${P(-1, -.1)} L${P(0, -1.1)} L${P(1, -.1)} L${P(1, 1)}Z` }[t.slice(6)]);
  if (t.startsWith('yol:')) { const y2 = `<rect x="${f(x - 3.6)}" y="${f(y - s * .55)}" width="7.2" height="${f(s * 1.1)}" rx="1.4" fill="#fde68a" stroke="#d97706" stroke-width=".4"/>`; return t === 'yol:acik' ? y2 : t === 'yol:kapali' ? y2 + C.ikon('tas', x, y, 7.6) : y2 + C.ikon('tas', x, y, 6.6) + `<path d="M${f(x)},${f(y + s * .5)} C${f(x + 13)},${f(y + s * .4)} ${f(x + 13)},${f(y - s * .4)} ${f(x + 1)},${f(y - s * .5)}" fill="none" stroke="#0d9488" stroke-width="1.6" stroke-dasharray="2 1.4" stroke-linecap="round"/>`; }
  if (t.startsWith('isik:')) { const k = t.slice(5) === 'kirmizi'; return `<rect x="${f(x - 3)}" y="${f(y - 5.4)}" width="6" height="10.8" rx="2" fill="#1e293b"/><circle cx="${f(x)}" cy="${f(y - 2.5)}" r="2" fill="${k ? '#ef4444' : '#475569'}"/><circle cx="${f(x)}" cy="${f(y + 2.5)}" r="2" fill="${k ? '#475569' : '#22c55e'}"/>`; }
  if (t === 'bayrak') return Z.yesilBayrak(x - s * .45, y - s * .45, s * .9);
  return em(x, y, t, s * .82);
}
/* Tek ayak izi (👣 işareti iki ayak gösterdiği için sayarken yanıltıyordu) */
function ayak(x, y, s) { const k = s / 7, p = [[-1.7, -3.1, .75], [-.35, -3.5, .62], [.8, -3.2, .55], [1.65, -2.6, .48], [2.2, -1.9, .42]]; return `<ellipse cx="${f(x)}" cy="${f(y - .7 * k)}" rx="${f(1.9 * k)}" ry="${f(1.75 * k)}" fill="#2563eb"/><ellipse cx="${f(x - .3 * k)}" cy="${f(y + 2.2 * k)}" rx="${f(1.3 * k)}" ry="${f(1.7 * k)}" fill="#2563eb"/><rect x="${f(x - 1.5 * k)}" y="${f(y - .6 * k)}" width="${f(2.4 * k)}" height="${f(2.6 * k)}" rx="${f(.9 * k)}" fill="#2563eb"/>` + p.map(([a, b, r]) => `<circle cx="${f(x + a * k)}" cy="${f(y + b * k)}" r="${f(r * k)}" fill="#2563eb"/>`).join(''); }
/* Taş kemerli kapı */
function kapi(x, y, w, h, ic) { return `<path d="M${f(x - w / 2)},${f(y + h)} V${f(y + h * .36)} Q${f(x - w / 2)},${f(y)} ${f(x)},${f(y)} Q${f(x + w / 2)},${f(y)} ${f(x + w / 2)},${f(y + h * .36)} V${f(y + h)}Z" fill="#fff" stroke="#64748b" stroke-width="1.7"/>` + ic; }
function soruHucre(q, x, gen, r, no, solda) {
  const s = sarYaz(x + gen / 2, 3.2, no + '. ' + q[0], gen - 5, gen > 70 ? 3.4 : 3, { renk: '#0f172a' }), boy = gen > 70 ? 3.4 : 3; let y = 3.2 + (s.n - 1) * boy * 1.22 + 2, g = s.g;
  const yan = q[3] && q[3].yan, gos = Array.isArray(q[3]) ? q[3] : null;
  if (gos) { const a = Math.min(8, (gen - 6) / gos.length); gos.forEach((t, i) => { g += t === '❓' ? yz(x + gen / 2 + (i - (gos.length - 1) / 2) * a, y + 5.2, '?', { boy: 6, renk: '#ea580c' }) : gorsel(t, x + gen / 2 + (i - (gos.length - 1) / 2) * a, y + (t.startsWith('isik:') ? 5.6 : 4), a * .8, a * .9); }); y += 9; }
  const h = 43.4 - y, w = Math.min(gen / 2 - 3.5, 32), ds = yan ? (yan === 'sag' ? 1 : 0) : solda, ik = [ds ? q[2] : q[1], ds ? q[1] : q[2]];
  ik.forEach((t, i) => { const cx = x + gen * (i ? .74 : .26); g += kapi(cx, y, w, h, gorsel(t, cx, y + h * .56, Math.min(h * .52, 14), w - 4)); });
  return { g, cevap: ds ? 'sağdaki' : 'soldaki' };
}
function kapilar(yas, liste, r, dost, ba) {
  const n = liste.length, gen = 172 / n; let g = '', cev = []; const yer = liste.map((_, i) => (i + ba) % 2);
  liste.forEach((q, i) => { const h = soruHucre(q, i * gen, gen, r, i + 1, yer[i]); g += h.g + (i ? Z.ayrac(i * gen) : ''); cev.push(`${i + 1}. ${h.cevap}`); });
  return B(yas, yas === 3 ? `Dostumuz “${dost}” soruyor: Kıvıl hangi kapıdan geçsin? Doğru kapıyı boya.` : `Kıvıl, “${dost}” için koşuyor! Her soruda doğru kapıyı daire içine al.`, yas === 3 ? 'dinleme · seçme' : 'dinleme · karar verme', g, `Soruyu siz okuyun. Doğru kapı: ${cev.join(', ')}. Cevabını nasıl bulduğunu anlatsın.`);
}
/* ---- 5–6 yaş görevleri ---- */
const YON = { ileri: 'I', geri: 'G', sag: 'S', sol: 'L' };
const cevre = (o, hu, x) => ({ x: x == null ? 4 : x, y: (44 - o.sat * hu) / 2 });
const huBul = (o, en) => Math.min(13, 39.5 / o.sat, (en || 62) / o.sut);
function yolGorev(yas, r, G, dost, hay, no) {
  const y = G.yas[yas - 4], yon = G.pal.map(k => YON[k]).filter(Boolean), uz = [y.uz[0], Math.min(y.uz[1], 8)];
  const hd = y.hedefN || G.hedefN;
  if (hd) return hikayeGorev(yas, r, y, yon, dost, hay, hd);
  const iki = yon.length === 2, dik = iki && yon[0] === 'I'; /* yalnız iki zıt yön bilinen konular (1, 2, 6) */
  const o = iki ? uret(r, { w: dik ? 1 : y.w, h: dik ? y.h : 1, uz: yas === 6 ? [4, 6] : uz, meyve: yas === 6 ? 1 : 0, yon, cesit: yas === 6 ? 2 : 1 }) : uret(r, { w: y.w, h: y.h, uz, engel: y.engel == null ? G.engel && 1 : y.engel, meyve: y.meyve == null ? (yas === 6 && G.meyve) || 0 : y.meyve, yon, dolas: G.dolas, cesit: Math.min(2, yon.length) });
  const hu = huBul(o), p = cevre(o, hu); let g = gokHarita(o, p.x, p.y, hu, hay);
  const x0 = p.x + o.sut * hu + 8, k = o.kod;
  if (G.mod === 'hata') {
    const j = r.int(0, k.length - 1), ters = { I: 'G', G: 'I', S: 'L', L: 'S' }, yan = k.slice(); yan[j] = ters[k[j]]; const s = sigdir(yan.length, 168 - x0, 15);
    g += satir(yan, x0, 9, s, 1.6, (c, a, b, z) => kart(c, a, b, z)) + yz(x0, 41, 'Doğrusu:', { boy: 3, hiza: 'start', renk: '#475569' }) + bosKart(x0 + 17, 32, 8.6);
    return B(yas, `Kıvıl ${dost} ile buluşacaktı ama bir kart ters! Yanlış kartın üstüne X koy, doğrusunu çiz.`, 'hata bulma · düzeltme', g, `Yanlış olan ${j + 1}. kart; doğrusu ${kodYaz([k[j]])}. Kartları parmakla yürüterek deneyin.`);
  }
  if (G.tahmin) { const s = sigdir(k.length + 2, 168 - x0, 12); g += yz(x0, 7, 'Tahminim:', { boy: 3.4, hiza: 'start' }) + C.kutu(x0 + 20, 1.5, 9, 8, { kesik: 1 }) + satir(k.concat([0, 0]), x0, 17, s, 1.6, (c, a, b, z, i) => bosKart(a, b, z, i + 1)); return B(yas, `${o.A.length ? 'Önce elmas! ' : ''}Kaç adımda ${dost} ile buluşur? Önce tahminini yaz, sonra okları çiz ve say.`, 'tahmin · sayma · kod', g, `En kısa yol ${k.length} adım: ${kodYaz(k)}. Boş kart kalabilir.${o.adet > 1 ? ' Aynı uzunlukta başka yol da doğru.' : ''}`); }
  const s = sigdir(k.length, 168 - x0, yas === 5 ? 15 : 13), ak = G.aksiyon ? (no === 21 ? 'zipla' : no === 36 ? 'konus' : 'alkis') : null;
  const son = ak ? k.length + 1 : k.length, s2 = sigdir(son + (G.bayrak ? 1 : 0), 168 - x0, 13); let kay = x0;
  if (G.bayrak) { g += Z.yesilBayrak(kay, 15, s2); kay += s2 + 1.6; }
  g += satir(k, kay, 15, s2, 1.6, (c, a, b, z, i) => bosKart(a, b, z, i + 1)); if (ak) g += kart(ak, kay + k.length * (s2 + 1.6), 15, s2);
  g += satir(yon, x0, 1, 7.6, 1.4, (c, a, b, z) => kart(c, a, b, z));
  const cum = G.engel || y.engel ? (o.A.length ? `Bulutlara basma! Önce ${o.A.length > 1 ? 'elmasları topla' : 'elması al'}, sonra ${dost} ile buluş. Okları çiz.` : `Bulutlara basmadan ${dost} ile buluş! Okları kartlara sırayla çiz.`) : G.bayrak ? `Yeşil bayrak kodu başlatır. Kıvıl ${dost} ile buluşup alkışlasın: eksik okları çiz.` : ak ? `Kıvıl ${dost} ile buluşunca ${ak === 'zipla' ? 'zıplasın' : 'konuşsun'}! Boş bloklara okları sırayla çiz.` : (o.A.length ? `Önce ${o.A.length > 1 ? 'elmasları topla' : 'elması al'}, sonra ${dost} ile buluş! Okları kartlara çiz.` : `Kıvıl ${dost} ile buluşsun! Doğru okları kartlara sırayla çiz.`);
  return B(yas, cum, o.engel.size ? 'planlama · engel' : 'yol planlama · kod', g, `Bir çözüm: ${kodYaz(k)}.${o.adet > 1 ? ' Aynı uzunlukta başka yol da doğru.' : ''} Bitince parmakla yürütün.`);
}
function hikayeGorev(yas, r, y, yon, dost, hay, hd) {
  const dur = ['🌳', '🏠', '⭐'].slice(0, hd - 1).concat(hay);
  for (let t = 0; t < 4000; t++) {
    const al = new Set(), n = () => { for (;;) { const p = [r.int(0, y.w - 1), r.int(0, y.h - 1)]; if (!al.has(p.join())) { al.add(p.join()); return p; } } };
    const S = n(), D = dur.map(n); let kod = [], p = S, ok = true, uzn = 0;
    for (const d of D) { const c = enKisa({ sut: y.w, sat: y.h, engel: new Set(), A: [], P: [], S: p, G: d }, yon); if (!c) { ok = false; break; } kod = kod.concat(c.kod); p = d; }
    if (!ok || kod.length < y.uz[0] || kod.length > Math.min(8, y.uz[1])) continue;
    const yol = gez({ sut: y.w, sat: y.h, engel: new Set(), A: [], P: [], S, G: p }, kod).yol.map(q => q.join()); if (new Set(yol).size !== yol.length) continue;
    const o = { sut: y.w, sat: y.h, engel: new Set(), A: [], P: [], S, G: p, kod }, hu = huBul(o), c0 = cevre(o, hu); let g = gokHarita(o, c0.x, c0.y, hu, hay, { ek: D.slice(0, -1).map((q, i) => [q, dur[i]]) });
    const x0 = c0.x + o.sut * hu + 8; g += dur.map((e, i) => em(x0 + 5 + i * 15, 6, e, 8) + (i < dur.length - 1 ? yz(x0 + 12.5 + i * 15, 7.4, '→', { boy: 5, renk: '#ea580c' }) : '')).join('') + satir(kod, x0, 16, sigdir(kod.length, 168 - x0, 14), 1.6, (c, a, b, z, i) => bosKart(a, b, z, i + 1));
    return B(yas, `Hikâyenin sırasıyla git: ${dur.map((e, i) => i === dur.length - 1 ? 'en son ' + dost : (i ? 'sonra ' : 'önce ') + ({ '🌳': 'ağaç', '🏠': 'ev' }[e])).join(', ')}. Okları çiz.`, 'olay sırası · kod', g, `Bir çözüm: ${kodYaz(kod)}. Durakların sırası önemli; aynı uzunlukta başka yol da olabilir.`);
  } throw new Error('hikâye üretilemedi');
}
/* Dönerek giden robot: başlangıçta yukarı bakar */
function donusGorev(yas, r, dost, hay) {
  const n = yas === 5 ? [3, 4] : [5, 7], w = yas === 5 ? 3 : 4, h = 3;
  for (let t = 0; t < 5000; t++) {
    let p = [r.int(0, w - 1), r.int(1, h - 1)], a = 0; const S = p.slice(), kod = [], yol = [p.join()]; const uz = r.int(n[0], n[1]); let ok = true;
    for (let i = 0; i < uz; i++) { const c = (i === 0 || /D/.test(kod[i - 1])) ? 'U' : r.sec(['U', 'DS', 'DL']); kod.push(c); if (c === 'U') { p = [p[0] + [0, 1, 0, -1][a], p[1] + [-1, 0, 1, 0][a]]; if (p[0] < 0 || p[1] < 0 || p[0] >= w || p[1] >= h || yol.includes(p.join())) { ok = false; break; } yol.push(p.join()); } else a = (a + (c === 'DS' ? 1 : 3)) % 4; }
    if (!ok || kod[kod.length - 1] !== 'U' || kod.filter(c => c !== 'U').length < (yas === 5 ? 1 : 2)) continue;
    const bos = []; for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) if (!yol.includes(i + ',' + j)) bos.push([i, j]); const ya = r.karistir(bos).slice(0, 2); if (ya.length < 2) continue;
    const o = { sut: w, sat: h, engel: new Set(), A: [], P: [], S, G: p }, hu = 12.4, c0 = cevre(o, hu); const EV = r.karistir(['🏠', '🌳', hay]);
    let g = gokHarita(o, c0.x, c0.y, hu, hay, { ek: [[ya[0], '🏠'], [ya[1], '🌳']] }); const x0 = c0.x + w * hu + 8;
    g += satir(kod, x0, 8, sigdir(kod.length, 168 - x0, 14), 1.6, (c, x, y, s) => c === 'U' ? C.okKart('I', x, y, s, { yazisiz: true }) + yz(x + s / 2, y + s * 1.18, 'İLERİ', { boy: s * .2 }) + yz(x + s / 2, y + s * 1.36, '(önüne)', { boy: s * .15, renk: '#475569' }) : kart(c === 'DS' ? 'dsag' : 'dsol', x, y, s)) + yz(x0, 38, 'Kıvıl başta yukarı bakıyor. Dönünce yeni önüne gider.', { boy: 3, hiza: 'start', renk: '#475569' });
    return B(yas, `Kıvıl dönerek gidiyor! Kartları sırayla uygula, kiminle buluştuğunu daire içine al.`, 'dönüş · zihinde canlandırma', g, `Cevap: ${dost} (${hay}). Kâğıdı değil bir oyuncağı döndürerek deneyin; İLERİ burada robotun önüdür (başta yukarı).`);
  } throw new Error('dönüş üretilemedi');
}
function cizGorev(yas, r, kod, dost, no) {
  kod = kod.map(k => YON[k]); let p = [0, 0], a = [[0, 0]]; kod.forEach(c => { p = [p[0] + C.YON[c].dx, p[1] + C.YON[c].dy]; a.push(p); });
  const mx = Math.min(...a.map(q => q[0])), my = Math.min(...a.map(q => q[1])), o = { sut: Math.max(...a.map(q => q[0])) - mx + 1, sat: Math.max(...a.map(q => q[1])) - my + 1, engel: new Set(), A: [], P: [] }; o.sut = Math.max(3, o.sut + (yas === 6 ? 1 : 0)); o.sat = Math.max(3, o.sat); o.S = [-mx, -my + (o.sat - (Math.max(...a.map(q => q[1])) - my + 1))];
  const hu = Math.min(11, 39.5 / o.sat, 60 / o.sut), c0 = cevre(o, hu), yl = gez(o, kod); if (!yl.ok) throw new Error('çizim taştı ' + no);
  let g = gokHarita(o, c0.x, c0.y, hu, null, { basla: true }); const x0 = c0.x + o.sut * hu + 8, n = kod.length, iki = n > 7, s = sigdir(iki ? Math.ceil(n / 2) : n, 168 - x0, iki ? 12.5 : 14);
  g += kod.map((c, i) => { const m = iki ? Math.ceil(n / 2) : n; return kart(c, x0 + (i % m) * (s + 1.6), (iki ? 3 : 13) + Math.floor(i / m) * (s * 1.28 + 3), s); }).join('');
  const say = new Set(yl.yol.map(q => q.join())).size;
  return B(yas, yas === 5 ? `Yeşil noktadan başla, kartları uygula. Bastığın her taşı boya!` : `Kartları sırayla uygula, bastığın taşları boya. Hangi şekil çıktı?`, 'kod okuma · çizme', g, `${yas === 6 ? (no === 14 ? 'Cevap: kapı ya da köprü gibi bir şekil. ' : 'Cevap: tepe gibi; çıkar, iner. ') : ''}Başlangıç dahil ${say} taş boyanır. Kod: ${kodYaz(kod)}.`);
}
function kareGorev(yas, kenar, dost) {
  const kod = [].concat(Array(kenar).fill('I'), Array(kenar).fill('S'), Array(kenar).fill('G'), Array(kenar).fill('L')), o = { sut: kenar + 1, sat: kenar + 1, engel: new Set(), A: [], P: [], S: [0, kenar] }, hu = kenar === 1 ? 17 : 12.6, c0 = cevre(o, hu, 6);
  let g = gokHarita(o, c0.x, c0.y, hu, null, { basla: true }); const x0 = c0.x + o.sut * hu + 9;
  g += ['I', 'S', 'G', 'L'].map((c, i) => { const bx = x0 + i * 27; return (kenar > 1 ? X.dongu(bx - 2, 9, 22, 24, kenar) : '') + (kenar > 1 && i === 3 ? C.okKart('I', bx + 1.5, 10.5, 15, { bos: true }) : kart(c, bx + 1.5, 10.5, 15)); }).join('');
  return B(yas, kenar === 1 ? `Kare dansı! Kartları uygula, bastığın taşları boya. ${dost} hangi şekli gördü?` : `Her blok iki kez çalışır. Son kart eksik: kare kapansın diye okunu çiz, taşları boya.`, kenar === 1 ? 'şekil · kod okuma' : 'tekrar · tamamlama', g, kenar === 1 ? 'Cevap: kare. İLERİ (yukarı), SAĞ, GERİ (aşağı), SOL: başladığı taşa döner.' : 'Eksik kart SOL. Kıvıl başladığı taşa döner; 8 taş boyanır, ortadaki boş kalır.');
}
function hafiza(yas, pal, dost, r, o) {
  o = o || {}; const n = yas === 5 ? 4 : 6; let l = []; while (l.length < n) { const c = r.sec(pal); if (l[l.length - 1] !== c) l.push(c); }
  const s = yas === 5 ? 16 : 14, ara = 172 / (n + (yas === 6 ? 1 : 0)), g = l.map((c, i) => kart(c, ara * i + ara / 2 - s / 2, 3, s) + Z.yuvarlak(ara * i + ara / 2, 34, 4.6)).join('') + (yas === 6 ? bosKart(ara * n + ara / 2 - s / 2, 3, s) + yz(ara * n + ara / 2, 35.5, 'senin kartın', { boy: 2.8, renk: '#475569' }) : '');
  return B(yas, o.dans ? `Robot dansı! Müzik açın, kartları sırayla yap, yaptıkça daireyi boya.${yas === 6 ? ' Sona bir kart çiz.' : ''}` : o.ayna ? `Ayna oyunu: karttaki hareketi yap, yanındaki de aynısını yapsın. Daireyi boya.` : yas === 5 ? `${dost} seni izliyor! Kartları sırayla yap, yaptığın her hareketin dairesini boya.` : `Kartlara bak, sonra kâğıdı çevir: sırayı aklından yapabilir misin? Sona bir kart da sen çiz.`, 'sıralı komut · hafıza', g, `Sıra: ${l.map(c => ({ ileri: 'İLERİ (yukarı)', geri: 'GERİ (aşağı)', sag: 'SAĞ', sol: 'SOL', zipla: 'ZIPLA', don: 'DÖN', alkis: 'ALKIŞ' })[c]).join(', ')}. Şaşırırsa birlikte baştan başlayın.`);
}
function sirala(yas, set, dost, r) {
  const [bas, l0] = V.SIRALAMA[set], l = yas === 5 ? l0.slice(0, 3) : l0; let p; do p = r.karistir(l.map((_, i) => i)); while (p.every((v, i) => v === i));
  const ara = 172 / l.length; const g = p.map((k, i) => { const x = ara * i + ara / 2, it = l[k]; return C.kutu(x - ara / 2 + 2, 1, ara - 4, 42, { cizgi: '#7dd3fc', dolgu: '#f0f9ff' }) + gorsel(it[0], x, 13.5, 14, ara - 12) + yz(x, 28, it[1], { boy: 3, renk: '#334155' }) + Z.sayiKutu(x, 36, 8.4); }).join('');
  return B(yas, `${bas}: ${dost} sırayı karıştırmış! Kutulara ${l.length === 3 ? '1, 2, 3' : '1, 2, 3, 4'} yazarak sırala.`, 'sıralama · algoritma', g, `Soldan sağa: ${p.map(k => k + 1).join(', ')}. Yazamıyorsa nokta koysun. “Önce, sonra, en son” diye anlatsın.`);
}
function sinifla(yas, set, dost, r, kes) {
  const [soru, l] = V.SINIF[set], ev = r.karistir(l.filter(x => x[2])), ha = r.karistir(l.filter(x => !x[2])), n = yas === 5 ? 3 : 4, sec = r.karistir((kes ? ev.slice(-n) : ev.slice(0, n)).concat(kes ? ha.slice(-n) : ha.slice(0, n))), m = sec.length, ara = 172 / m;
  const g = sec.map((x, i) => em(ara * i + ara / 2, 10, x[0], Math.min(13, ara * .62)) + yz(ara * i + ara / 2, 22, x[1], { boy: 3, renk: '#475569' }) + Z.yuvarlak(ara * i + ara / 2, 30.6, 5)).join('') + yz(86, 42, 'Evet: daire boya · Hayır: X koy', { boy: 3, renk: '#0f766e' });
  return B(yas, `${soru} Evet ise daireyi boya, hayır ise X koy.`, 'sınıflandırma · evet–hayır', g, `Evet: ${sec.filter(x => x[2]).map(x => x[1]).join(', ')}. “Nereden anladın?” diye sorun.`);
}
function desen(yas, dost, r, no) {
  const T = yas === 5 ? [['🟠', '🟢'], ['🐟', '🐟', '🦀']] : [['ileri', 'sag', 'sag'], ['🔺', '🟦', '🟡']], sec = no === 13 ? T[1] : null, L = sec ? [sec] : T; let g = '', cev = [];
  L.forEach((d, k) => { const n = 9, a = 172 / n, y = L.length === 1 ? 22 : 11 + k * 22, ek = yas === 5 ? [7, 8] : [4, 7, 8]; for (let i = 0; i < n; i++) { const t = d[i % d.length], x = a * i + a / 2; if (ek.includes(i)) { g += C.kutu(x - 6.4, y - 7, 12.8, 14, { kesik: 1.1, dolgu: '#fff7ed', cizgi: '#fb923c' }); } else g += YON[t] ? kart(t, x - 5.2, y - 6.7, 10.4) : em(x, y, t, 11); } cev.push(ek.map(i => ({ ileri: 'İLERİ (yukarı)', sag: 'SAĞ' })[d[i % d.length]] || d[i % d.length]).join(' ')); });
  return B(yas, yas === 5 ? `Köprünün son taşları eksik! ${dost} geçsin diye deseni sürdür, boş kutulara çiz.` : `Köprünün boş taşlarını tamamla. Tekrar eden parçayı bul, daire içine al; ${dost} geçsin!`, 'örüntü · tekrar', g, `Boş kutular: ${cev.map((c, i) => (cev.length > 1 ? (i + 1) + '. sıra ' : '') + c).join(' · ')}.`);
}
function trafik(yas, dost, r) {
  const n = yas === 5 ? 5 : 7; let l; do l = Array.from({ length: n }, () => r() < .5 ? 'kirmizi' : 'yesil'); while (new Set(l).size < 2 || l.every((v, i) => !i || v !== l[i - 1])); const a = 172 / n;
  const g = l.map((c, i) => `<g transform="translate(0,-7)">${gorsel('isik:' + c, a * i + a / 2, 19, 12)}</g>` + C.kutu(a * i + a / 2 - 7, 23, 14, 13, { kesik: 1 })).join('') + yz(86, 42.4, 'kırmızı: ✋ dur çiz   ·   yeşil: 👣 ayak izi çiz'.replace('✋ ', '').replace('👣 ', ''), { boy: 3, renk: '#0f766e' });
  return B(yas, yas === 5 ? `Eğer kırmızıysa dur (X), eğer yeşilse yürü (O)! ${dost} için kutuları işaretle.` : `Kural: eğer kırmızıysa X, eğer yeşilse O. Kaç kez durduk? ${dost} ile say.`, 'eğer–ise · kural', g.replace('kırmızı: dur çiz', 'kırmızı: X').replace('yeşil: ayak izi çiz', 'yeşil: O'), `Sıra: ${l.map(c => c === 'yesil' ? 'O' : 'X').join(' ')}. ${l.filter(c => c === 'kirmizi').length} kez dururuz. Sonra odada oynayın.`);
}
function makine(yas, dost) {
  const c = yas === 5 ? [['🔔', '🔘', '🥁'], ['💡', '🚪', '🎶'], [1, 0, 2]] : [['🌧️', '⏰', '🚦', '🎂'], ['👏', '☂️', '🛑', '🥱'], [1, 3, 2, 0]];
  const ad5 = [['zil çalar', 'düğmeye basılır', 'davula vurulur'], ['ışık yanar', 'kapı açılır', 'müzik başlar']], ad6 = [['yağmur yağar', 'alarm çalar', 'kırmızı yanar', 'pasta gelir'], ['alkışlarız', 'şemsiye açarız', 'dururuz', 'uyanırız']], A = yas === 5 ? ad5 : ad6, n = c[0].length, a = 44 / n;
  let g = ''; c[0].forEach((e, i) => { const y = a * i + a / 2; g += em(20, y, e, yas === 5 ? 10 : 8.4) + yz(28, y + 1.2, A[0][i], { boy: 3.2, hiza: 'start' }) + Z.nokta(66, y); }); c[1].forEach((e, i) => { const y = a * i + a / 2; g += Z.nokta(106, y) + em(116, y, e, yas === 5 ? 10 : 8.4) + yz(124, y + 1.2, A[1][i], { boy: 3.2, hiza: 'start' }); });
  return B(yas, yas === 5 ? `Bir şey olunca ne başlar? ${dost} makineyi çalıştırsın: olayı sonucuyla çizgiyle birleştir.` : `Olay ile ardından yaptığımızı çizgiyle eşle. ${dost} bir olay daha söylesin, sen yap!`, 'olay–sonuç · eşleştirme', g, `Cevap: ${c[2].map((j, i) => A[0][i] + ' → ' + A[1][j]).join('; ')}.`);
}
function kule(yas, dost) {
  const P = yas === 5 ? [3, 2, 4] : [4, 5, 3, 6], a = 172 / P.length, renk = ['#f97316', '#0d9488', '#7c3aed', '#db2777', '#2563eb', '#ca8a04'];
  const g = P.map((n, k) => { const x = a * k + a / 2, h = 5.6; let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${f(x - 15)}" y="${f(36 - (i + 1) * h)}" width="13" height="${h - .4}" rx=".8" fill="${renk[i]}" stroke="#0f172a" stroke-width=".4"/>` + C.kutu(x + 2, 36 - (i + 1) * h, 13, h - .4, { kesik: .8, rx: .8, dolgu: '#fff' }); return s + `<line x1="${f(x - 18)}" y1="36.4" x2="${f(x + 18)}" y2="36.4" stroke="#64748b" stroke-width=".7"/>` + yz(x + 8.5, 41.4, 'senin kulen', { boy: 2.7, renk: '#475569' }); }).join('');
  return B(yas, `${yas === 6 ? 'Büyük kuleyi parça parça yap: parçaları aynı renge boya. En uzun kule hangisi?' : 'Büyük kuleyi parça parça yap! En alttan başla, yandaki parçaları aynı renge boya.'}`, 'parçalara ayırma · eşleme', g, yas === 5 ? `Alttan yukarı, birer parça. ${dost} “önce hangi parça?” diye sorsun, çocuk anlatsın.` : `En uzun kule sağdaki. Hepsini bir anda değil, parça parça yapmak işi kolaylaştırır.`);
}
function fener(yas, dost) { const l = yas === 5 ? [['👁️', 'göz'], ['👂', 'kulak'], ['📷', 'kamera'], ['🎤', 'mikrofon']] : [['📷', 'kamera'], ['🎤', 'mikrofon'], ['🔘', 'dokunma düğmesi'], ['👂', 'kulak'], ['✋', 'el'], ['👁️', 'göz']];
  if (yas === 5) { const g = [[l[0], 24, 11], [l[1], 24, 33], [l[3], 148, 11], [l[2], 148, 33]].map(([it, x, y]) => em(x, y, it[0], 12) + yz(x + (x < 80 ? 9 : -9), y + 1, it[1], { boy: 3.4, hiza: x < 80 ? 'start' : 'end' }) + Z.nokta(x < 80 ? 50 : 118, y)).join(''); return B(yas, `Karanlıkta ${dost} ışığı arıyor! Bizim duyumuzu robotun aynı işi yapan parçasıyla birleştir.`, 'duyu–sensör eşleme', g, 'Göz → kamera (ışığı görür), kulak → mikrofon (sesi duyar). Çizgiler çaprazlanır.'); }
  const g = l.slice(0, 3).map((it, i) => em(20, 7.3 + i * 14.6, it[0], 9.6) + yz(28, 8.5 + i * 14.6, it[1], { boy: 3.2, hiza: 'start' }) + Z.nokta(64, 7.3 + i * 14.6)).join('') + l.slice(3).map((it, i) => Z.nokta(108, 7.3 + i * 14.6) + em(118, 7.3 + i * 14.6, it[0], 9.6) + yz(126, 8.5 + i * 14.6, it[1], { boy: 3.2, hiza: 'start' })).join('');
  return B(yas, `Robotun üç sensörü bizim hangi duyumuza benzer? ${dost} için çizgiyle eşle.`, 'sensör · karşılaştırma', g, 'Kamera → göz, mikrofon → kulak, dokunma düğmesi → el.'); }
function tasarla(yas, dost, hay, r, no) {
  const w = yas === 5 ? 4 : 5, h = yas === 5 ? 3 : 4, o = { sut: w, sat: h, engel: new Set(), A: [], P: [], S: [0, h - 1], G: [w - 1, 0] }, hu = huBul(o), c0 = cevre(o, hu), t = yas === 5 ? 1 : 2; let g = gokHarita(o, c0.x, c0.y, hu, hay); const x0 = c0.x + w * hu + 8;
  g += yz(x0, 5, `${t === 1 ? 'Bir' : 'İki'} kareye bulut çiz: engel olsun.`, { boy: 3.2, hiza: 'start', renk: '#475569' }) + satir(Array(yas === 5 ? 6 : 8).fill(0), x0, 12, sigdir(yas === 5 ? 6 : 8, 168 - x0, 13), 1.6, (c, a, b, z, i) => bosKart(a, b, z, i + 1)) + yz(x0, 41, 'Boş kart kalabilir.', { boy: 2.8, hiza: 'start', renk: '#94a3b8' });
  const cum = { 18: ['Mühendis sensin! Yolu tasarla, engeli çiz, sonra okları kartlara yaz.', 'İki engel koy, yolunu kur; kâğıdı bir arkadaşına ver, o denesin.'], 24: [`${dost} seni bekliyor: kendi görevini çiz, kodunu kartlara yaz.`, 'Kendi robot görevini kur: engelleri koy, kodla, sonra anlat.'], 25: [`Planla, dene, düzelt! Engeli koy, okları çiz, parmağınla ${dost} için dene.`, 'Planını yaz, parmağınla dene. Olmazsa hangi kartı değiştirdin? Yıldız koy.'] }[no][yas - 5];
  return B(yas, cum, 'tasarlama · deneme', g, `Tek doğru yok. Engelsiz en kısa yol ${w + h - 2} adımdır. Kod engele çarparsa birlikte düzeltin.`);
}
function dongu(yas, dost, hay) {
  const L = yas === 5 ? [['I', 3], ['S', 4]] : [['I', 4], ['S', 3]], w = L[1][1] + 1, h = L[0][1] + 1, o = { sut: w, sat: h, engel: new Set(), A: [], P: [], S: [0, h - 1], G: [w - 1, 0] }, hu = huBul(o, 58), c0 = cevre(o, hu); if (yas === 6) o.engel = new Set(['1,1', '1,2', '2,3']); let g = gokHarita(o, c0.x, c0.y, hu, hay); const x0 = c0.x + w * hu + 9;
  g += L.map(([k], i) => X.dongu(x0 + i * 34, 12, 26, 26, '?') + kart(k, x0 + i * 34 + 4.5, 14.5, 16)).join('') + (yas === 6 ? L.map((_, i) => C.kutu(x0 + 18.4 + i * 34, 1.6, 9.6, 8.6, { kesik: .8 })).join('') : '');
  if (!gez(o, Array(L[0][1]).fill('I').concat(Array(L[1][1]).fill('S'))).ok) throw new Error('döngü yolu');
  return B(yas, yas === 5 ? `Kart kaç kez çalışsın? Kareleri say, bloğun üstüne o kadar nokta koy; ${dost} beklesin.` : `İki tekrar bloğu yeter! Kaçar kez olduğunu kutulara yaz, sonra uzun hâlini söyle.`, 'tekrar · sayma', g, `İLERİ (yukarı) ${L[0][1]} kez, SAĞ ${L[1][1]} kez. Uzun hâli ${L[0][1] + L[1][1]} kart; tekrar bloğu onu kısaltır.`);
}
function gorev(yas, no, g, dost, hay, r, kes) {
  if (g.ciz === 'kare') return kareGorev(yas, yas - 4, dost);
  if (g.ciz) return cizGorev(yas, r, V.CIZ[g.ciz][yas - 4][yas === 5 ? 1 : 2], dost, no);
  if (g.t === 'kod') return g.bagil ? donusGorev(yas, r, dost, hay) : yolGorev(yas, r, g, dost, hay, no);
  if (g.t === 'hafiza') return hafiza(yas, g.pal, dost, r, g);
  if (g.t === 'sirala') return sirala(yas, g.set[(yas === 5 ? 0 : 1) % g.set.length], dost, r);
  if (g.t === 'sinifla') return sinifla(yas, g.set, dost, r, kes);
  if (g.t === 'desen') return desen(yas, dost, r, no);
  return { trafik, makine, kule, fener, dongu: (y, d) => dongu(y, d, hay) }[g.t] ? { trafik, makine, kule, fener, dongu: (y, d) => dongu(y, d, hay) }[g.t](yas, dost, r) : tasarla(yas, dost, hay, r, no);
}
function sayfa(k) {
  const n = k.no, D = V.DERS[n], W1 = V.DUNYA[k.d], [dost, tur] = D.d, hay = HAYVAN[tur]; if (!hay) throw new Error('hayvan ' + tur);
  const r = C.rng(n * 7919 + 21); for (let i = 0; i < 9; i++) r();
  let q = OZEL[n] || Array.from({ length: 5 }, (_, i) => { const s = V.S[D.s](0, r, i); return [s.soz, s.d[0], s.y[0], s.goster || (s.yan ? R(s.yan) : null)]; });
  const gs = D.g, g5 = gs[0], g6 = gs[1] || gs[0];
  return { baslik: 'Kıvıl · Uçan Adalar', emoji: '🦊', kisa: 'macera sayfası', alt: `${W1.ad} · Bugünkü dostumuz: ${dost}. ${D.y}`, dost, hay, macera: D.y,
    bantlar: [kapilar(3, q.slice(0, 2), r, dost, n), kapilar(4, q.slice(2, 5), r, dost, n + 1), gorev(5, n, g5, dost, hay, r, false), gorev(6, n, g6, dost, hay, r, gs[1] == null)] };
}
module.exports = { sayfa, HAYVAN, gorsel };

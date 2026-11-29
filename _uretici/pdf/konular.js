/* Konu bilgisi: ortak.js'deki 28 konu + PDF için öğretim ayarları (hangi komutlar biliniyor, odak, tema) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const kok = path.join(__dirname, '..', '..');
const ctx = {}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(kok, 'ortak.js'), 'utf8') + '\n;this.HAFTALAR=HAFTALAR;this.DONEM=DONEM;this.OKULLAR=OKULLAR;', ctx);

/* odak: yon | sagsol | kart | sira | sayma | robot | donus | tekrar | hedef | engel | hata | cizgi | kare | desen | resim | tasarim | dans | hikaye | blok | dongu | gorev | sunum
   komut: o konuda çocuğun bildiği komutlar (I=İLERİ yukarı, G=GERİ aşağı, S=SAĞ, L=SOL, B=BAŞLAT)
   seviye: 1 (en kolay) … 5 — yaş bantlarının içindeki zorluk ayarı için */
const AYAR = {
  1: { odak: 'yon', komut: ['I', 'G'], tema: ['elma', 'top', 'kalp'], seviye: 1 },
  2: { odak: 'sagsol', komut: ['I', 'G', 'S', 'L'], tema: ['cicek', 'kus', 'gunes'], seviye: 1 },
  3: { odak: 'kart', komut: ['I', 'G', 'S', 'L'], tema: ['ev', 'agac', 'araba'], seviye: 1 },
  4: { odak: 'sira', komut: ['I', 'G', 'S', 'L'], tema: ['yildiz', 'kopek', 'kedi'], seviye: 2 },
  5: { odak: 'sayma', komut: ['I', 'G', 'S', 'L'], tema: ['havuc', 'tavsan', 'cicek'], seviye: 2 },
  6: { odak: 'robot', komut: ['I', 'G'], tema: ['pil', 'yildiz', 'ev'], seviye: 2 },
  7: { odak: 'donus', komut: ['I', 'G', 'S', 'L'], tema: ['top', 'araba', 'bayrak'], seviye: 2 },
  8: { odak: 'tekrar', komut: ['I', 'G', 'S', 'L'], tema: ['kupa', 'yildiz', 'hediye'], seviye: 2 },
  9: { odak: 'baslat', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['roket', 'pil', 'yildiz'], seviye: 3 },
  10: { odak: 'hedef', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['bayrak', 'ev', 'sandik'], seviye: 3 },
  11: { odak: 'engel', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['tas', 'agac', 'elma'], seviye: 3 },
  12: { odak: 'hata', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['anahtar', 'sandik', 'kedi'], seviye: 3 },
  13: { odak: 'tekrar', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['top', 'dondurma', 'kalp'], seviye: 3 },
  14: { odak: 'cizgi', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['kitap', 'yildiz', 'roket'], seviye: 3 },
  15: { odak: 'kare', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['kale', 'piyon', 'yildiz'], seviye: 4 },
  16: { odak: 'desen', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['cicek', 'balik', 'gunes'], seviye: 4 },
  17: { odak: 'resim', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['ev', 'agac', 'bulut'], seviye: 4 },
  18: { odak: 'tasarim', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['roket', 'anahtar', 'bayrak'], seviye: 4 },
  19: { odak: 'dans', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['bayrak', 'kalp', 'yildiz'], seviye: 4 },
  20: { odak: 'hikaye', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['kopek', 'ev', 'agac'], seviye: 4 },
  21: { odak: 'blok', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['kus', 'bulut', 'gunes'], seviye: 4 },
  22: { odak: 'hikaye', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['tavsan', 'havuc', 'ev'], seviye: 5 },
  23: { odak: 'dongu', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['balik', 'top', 'yildiz'], seviye: 5 },
  24: { odak: 'gorev', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['sandik', 'anahtar', 'kale'], seviye: 5 },
  25: { odak: 'hata', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['roket', 'pil', 'kupa'], seviye: 5 },
  26: { odak: 'tasarim', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['hediye', 'bayrak', 'kalp'], seviye: 5 },
  27: { odak: 'sunum', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['kupa', 'yildiz', 'roket'], seviye: 5 },
  28: { odak: 'sunum', komut: ['I', 'G', 'S', 'L', 'B'], tema: ['kupa', 'sapka', 'yildiz'], seviye: 5 }
};
/* Sürüm 11: yeni konular (29–38) — zorluk, plandaki denk konuya göre (esno) */
const ESNO = { 29: [1, ['ev', 'kalp', 'yildiz']], 30: [4, ['elma', 'kitap', 'gunes']], 31: [11, ['bayrak', 'top', 'tas']], 32: [9, ['pil', 'roket', 'yildiz']], 33: [15, ['kale', 'ev', 'agac']], 34: [20, ['kus', 'gunes', 'bulut']], 35: [18, ['araba', 'pil', 'roket']], 36: [21, ['kedi', 'kopek', 'yildiz']], 37: [22, ['kus', 'bayrak', 'kalp']], 38: [16, ['cicek', 'balik', 'elma']] };
Object.keys(ESNO).forEach(n => { const [e, tema] = ESNO[n]; AYAR[n] = Object.assign({}, AYAR[e], { tema, esno: e }); });
const KONULAR = ctx.HAFTALAR.map((h, i) => Object.assign({ no: i + 1, ad: h.ad, d: h.d, ne: h.ne, kaz: h.kaz, ev: h.ev, neden: h.neden || '', donem: ctx.DONEM[h.d][0], donemRenk: ctx.DONEM[h.d][1] }, AYAR[i + 1]));
/* Yaşa göre izin verilen komutlar: 3 yaş en fazla 2 yön; dönem ilerledikçe genişler */
function yasKomut(k0, yas) {
  const k = k0.esno ? Object.assign({}, k0, { no: k0.esno }) : k0;
  const tum = k.komut.filter(c => c !== 'B');
  if (yas === 3) return k.no === 1 || k.no === 6 ? ['I', 'G'] : k.no === 2 ? ['S', 'L'] : (k.no < 9 ? ['I', 'G'] : ['I', 'S']);
  if (yas === 4) return k.no === 1 ? ['I', 'G'] : k.no === 2 ? ['S', 'L'] : (k.no < 9 ? tum.slice(0, 3) : tum);
  return tum;
}
module.exports = { KONULAR, OKULLAR: ctx.OKULLAR, DONEM: ctx.DONEM, yasKomut };

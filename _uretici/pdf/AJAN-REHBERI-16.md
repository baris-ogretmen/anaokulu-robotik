# Sürüm 16 · Konu modülü yazma rehberi (ajanlar için)

Önce oku: `AJAN-REHBERI.md` (eski rehber; renk, harita okları, yaş kuralları hâlâ geçerli) ve `KITAPCIK-PLANI.md` (her konunun 5 sayfasının adı ve fikri).

## Ne yazıyorsun?
Her konu için bir dosya: `konular/kNN.js` (ör. `konular/k07.js`, `konular/k29.js`). Başka hiçbir dosyayı değiştirme.

```js
'use strict';
const Z = require('../cizim');           // C, W(172), H(44), em, yz, kes, kesEgri, nokta, yuvarlak, sayiKutu, B, eslestir, siraKutulu, daireSira, kodOku, yesilBayrak, blok, yaziKutusu, cizgiSatir, ayrac
const { C, W, H, em, yz, B } = Z;
module.exports = {
  kopru: 'Önceki bilgi → bu hafta → neye hazırlar (≤190 karakter, sade, veliye yönelik)',
  sayfalar: [
    { baslik: 'Önüm, Arkam', emoji: '🧍', kisa: 'boya ve işaretle', alt: 'sayfanın tek satır açıklaması (≤90)',
      olustur(k, { C, r, yasKomut }) {
        return [
          B(3, 'yönerge', 'beceri · etiketi', '<svg içi çizim 172×44 mm>', 'Veliye: nasıl yapılır + cevap'),
          B(4, …), B(5, …), B(6, …)
        ];
      } },
    … tam 5 sayfa
  ]
};
```
- `B(yas, yonerge, beceri, g, veliNotu)` — g, 172×44 mm alanın SVG içi (birim mm). Dışına taşma yok.
- `baslik` ≤26 karakter (KITAPCIK-PLANI'ndaki ad), `kisa` ≤28 (kapakta sayfa listesinin altı), `emoji` tek emoji.
- Yönerge ≤105 karakter (çocuğa okunacak tek cümle). Veli notu ≤150: nasıl yapılır + **cevap anahtarı**.
- Çizim: `em(x,y,'🍎',boy)` Noto Color Emoji, `C.ikon(ad,x,y,boy,{boya:true})` (boyanacak kontur), `C.robot(x,y,boy,{})` (Robi), `C.okKart('I'|'G'|'S'|'L'|'B', x,y,boy,{})`, `C.izgara({...})`, `C.calistir(bas, komut)`, `C.kesik(path)`, `C.basla(x,y)`, `C.kutu`, `C.yazi`. Kendi SVG şekillerini de çiz (path, rect, circle). Boyanacak alanlar **beyaz dolgulu kontur**.
- Yazı boyu en az 2.4 mm (okunur olsun). Emojiler en az 6 mm.

## Kesin kurallar
1. **Konuya özel:** Her sayfa KITAPCIK-PLANI'ndaki fikri işler. Eski kalıp sayfalar (Çizgi Ustası, Kod Kartları, Örüntü Avcısı, Hata Avcısı, Robot Atölyesi) yok. Senin konuların arasında bile aynı etkinlik iki kez olmasın; yönergeler bütün yılda tek olmalı (denetim kontrol eder).
2. **Tale-Bot renkleri:** İLERİ yeşil `#16a34a`, GERİ kırmızı `#dc2626`, SOL sarı `#facc15`, SAĞ mavi `#2563eb`, BAŞLAT turuncu `#f97316`. Yazıda her zaman "İLERİ (yukarı)", "GERİ (aşağı)". Renk tek başına anlam taşımaz: ok + yazı.
3. **Harita okları:** ızgarada robot hep yukarı bakar; İLERİ = bir kare yukarı, GERİ = aşağı, SAĞ = sağa, SOL = sola. Konu 7 (dönüş) gibi robotun yerinde döndüğü sayfalarda bunu veli notunda açıkça yaz. Cevapları `C.calistir` ile kodda doğrula (yanlışsa `throw`).
4. **Konunun bildiği komutlar:** `yasKomut(yas)`; BAŞLAT ancak konu sırası ≥ 9 olan konularda (9, 10, 11, 12, 13… ve 31, 32, 33, 34, 35, 36, 37, 38). Konu 29, 30, 1–8'de BAŞLAT kartı kullanma. Döngü ("3 kez") yalnız 15, 16, 23 ve sonrası konularda, 6 yaşta (23'te 5 yaşta da olur).
5. **Yaş:** 3 yaş = 1–2 adım, büyük öğeler, boya/eşle/işaretle, en çok 3–4 öğe. 4 yaş = 2–3 adım. 5 yaş = 3–5 adım. 6 yaş = 5–8 adım, planlama, hata ayıklama, kendi üretimi.
6. **Matematik sırası (Barış'ın kuralı):** okul öncesinde toplama rakamla yapılmaz; önce say-eşle, sonra çok/az/eşit karşılaştırma. Toplama gerekirse nesneyle/sembolle.
7. Siyah-beyaz yazıcıda da anlaşılır olsun. Çocuk adı yok. Abartı/kanıtsız fayda vaadi yok. Dinî/siyasi içerik yok. Telifli karakter (ScratchJr kedisi, çizgi film karakterleri, marka logoları) çizilmez. Tale-Bot'u da özgün, sade "Robi" olarak çiz (`C.robot`).
8. Kesme etkinliklerinde ✂️ kesik çizgi ve veli notunda "makası bir büyük kullansın".
9. Türkçe yazım kusursuz olsun (ı/i, ş, ğ, ç, ö, ü; "Hikâye"; noktalama).
10. **Öğrenme zinciri (`kopru`):** bu konunun neyin üstüne kurulduğunu ve neye hazırladığını kavramla söyle (hafta numarası yazma; okulların sırası farklı). Ör: "Ok kartlarını tanıdık → bugün sırayla dizip yol buluyoruz → ileride bloklarla kod yazacağız."

## Deneme (her konu için mutlaka)
```
cd /home/claude/anaokulu-robotik/_uretici/pdf
node denetle.js 7             # kurallar: boş "hatalar" olmalı
node build.js konu 7          # cikti/konu-7-s1.png … s6.png + {"tasma":[], "denetim":[]}
```
Sonra **her PNG'yi Read aracıyla aç ve gözle bak**: üst üste binen yazı/resim, taşma, okunmayan küçük yazı, boş kalan bant, yanlış cevap var mı? Düzelt, tekrar üret. Bütün konuların temiz olmadan bitirme.

## Rapor
Bitince kısa rapor: her konu için 5 sayfanın adı + yaş bantlarında ne olduğu (bir satır), denetim sonucu, gözle kontrolde düzelttiklerin.

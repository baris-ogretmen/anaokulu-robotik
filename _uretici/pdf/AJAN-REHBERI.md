# PDF sayfa modülü yazma rehberi (Sürüm 4)

Barış Öğretmen, anaokullarında (Tuğçem, Melisa…) Robotik ve Kodlama dersi veriyor (Tale-Bot Pro robotu). Her hafta işlediği konunun PDF'i velilere gider.
PDF = 6 sayfa: 1 kapak/veli bülteni + 5 etkinlik sayfası. **Her etkinlik sayfasında 4 bant: 3 yaş · 4 yaş · 5 yaş · 6 yaş.**
Hedef: "Bunu hiçbir yerde görmedik" dedirtecek kalitede, pedagojik olarak sağlam, özgün etkinlikler. Uzun anlamsız ok dizileri YOK.
Her etkinlik yaşına gerçekten uygun olmalı ve 28 konunun her birinde konuya göre değişmeli.

## Dosyalar
- `core.js` — bütün yardımcılar (OKU: robot, ikon, okKart, izgara, yolUret, calistir, kesik, basla, yazi, kutu, dongu, svg, YON, YAS).
- `konular.js` — 28 konu: `k.no, k.ad, k.ne, k.kaz, k.d (dönem 1-5), k.odak, k.komut, k.tema (3 ikon adı), k.seviye (1-5)`; `yasKomut(k,yas)` = o yaşın o konuda kullanabileceği yön komutları.
- `sayfalar/p2.js` — ÖRNEK modül (Çizgi Ustası). Yapını buna benzet.
- `build.js` — deneme: `node build.js sayfa p3 15` → `cikti/p3-15-s1.png` (Read aracıyla resme bak!) ve konsolda `{"hatalar":[],"tasma":[]}`.

## Modül sözleşmesi
```js
module.exports = {
  baslik: 'Kod Kartları', emoji: '🧩', alt: k => 'kısa alt başlık',
  olustur(k, { C, r, yasKomut }) { return [ {yas:3,...}, {yas:4,...}, {yas:5,...}, {yas:6,...} ]; }
};
```
Her bant: `{ yas, yonerge, beceri, icerik, veliNotu }`
- `yonerge`: çocuğa okunacak tek cümle, en fazla ~105 karakter (tek satır sığmalı). Sade Türkçe, ünlem olabilir.
- `beceri`: 2-3 kelime etiket (ör. "sıralama · plan").
- `icerik`: `C.svg(172, 44, ic)` — **tam 172×44 mm** (birim mm). Dışına taşma yok.
- `veliNotu`: tek satır, en fazla ~150 karakter; nasıl yapılır + **cevap anahtarı** (varsa).
- `r` tohumlu rastgele (`r()`, `r.int(a,b)`, `r.sec(arr)`, `r.karistir(arr)`): her konu farklı ama her üretimde aynı.

## Kesin kurallar
1. Tale-Bot renkleri: İLERİ yeşil `#16a34a`, GERİ kırmızı `#dc2626`, SOL sarı `#facc15`, SAĞ mavi `#2563eb`, BAŞLAT turuncu `#f97316`. Başka yön rengi yok. Okun üstünde/altında yazı da olur (okKart zaten yazar). Yazıda daima "İLERİ (yukarı)", "GERİ (aşağı)".
2. Mat/ızgara modeli: **harita okları** — robot hep yukarı bakar; İLERİ = bir kare yukarı, GERİ = aşağı, SAĞ = sağa kare, SOL = sola kare (`C.YON[x].dx/dy`). `C.calistir(bas, komut)` ile cevapları doğrula.
3. Komutlar: yalnız `yasKomut(yas)` (yön) + BAŞLAT ancak `k.no >= 9`. Döngü ("3 kez", `C.dongu`) yalnız 6 yaşta ve `k.no >= 13` ya da `k.odak` ∈ {kare, desen, dongu, tekrar, dans}; 5 yaşta yalnız `k.no >= 21`.
4. Yaş: 3 yaş = 1-2 adım, büyük öğeler, boyama/eşleme/işaretleme, en fazla 3-4 öğe; 4 yaş = 2-3 adım; 5 yaş = 3-5 adım; 6 yaş = 5-8 adım, hata ayıklama, planlama. Zorluk `k.seviye` ile hafifçe artsın.
5. Siyah-beyaz yazıcıda da anlaşılır olsun (renk tek başına anlam taşımasın; ok + yazı).
6. Çocuk adı yok. Abartılı/kanıtsız fayda vaadi yok ("zekâsını 2 kat artırır" gibi şeyler YASAK).
7. Özgün: ticari setlerden kopya yok. Robot karakteri "Robi" (`C.robot`). İkon adları `C.IKON_ADLARI`, Türkçesi `C.IKON_TR`.
8. Yalnız kendi dosyanı yaz (`sayfalar/pN.js`). `core.js`, `build.js`, `stil.css`, başka sayfaları DEĞİŞTİRME. Yardımcı gerekirse kendi dosyanın içine yaz.
9. Deneme konuları: 1, 2, 6, 9, 12, 15, 16, 21, 23, 25, 28 — hepsinde hata yok, taşma yok, resimler düzgün (PNG'ye bak). Cevap anahtarları `C.calistir` ile kodla doğrulanmış olmalı.
10. Bitirince kısa rapor: her yaş bandında ne var, konuya göre nasıl değişiyor, hangi konular denendi.

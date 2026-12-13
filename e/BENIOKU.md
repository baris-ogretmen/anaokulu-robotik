# e/ · Dijital etkinlikler (Sürüm 18)
- Kitapçıkların 2–6. sayfalarının sağ üst köşesindeki QR → `e/?k=KONU&s=SAYFA`.
- `e/index.html`: `liste.json`'da konu varsa `KONU.html#sSAYFA`'ya yönlendirir; yoksa "hazırlanıyor" + bu haftanın oyunu. Parametresiz açılınca 38 konuluk liste ("Anaokulu Robotik Kodlama · Dijital Etkinlikler").
- Etkinlikleri ChatGPT üretir (istem: claude-ortak `projeler/anaokulu-dijital-etkinlik-istemi.md`). Barış dosyayı Claude'a verir:
  1. `node _uretici/etkinlik-kontrol.js gelen.html` → TEMİZ olmalı
  2. tarayıcıda aç, 5 etkinlik × 4 yaş dene, ekran görüntüsü al
  3. `e/N.html` olarak koy, `e/liste.json`'a `"N":{"ad":"…","surum":1,"tarih":"…"}` ekle
  4. commit + push. Veli uygulamasındaki ders kartında "📲 Dijital etkinlik" kendiliğinden çıkar.
- Var olan hiçbir dosya değişmez; yalnız e/ altına eklenir.

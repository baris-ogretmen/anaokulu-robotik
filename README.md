# Anaokulu Robotik ve Kodlama · Barış Öğretmen
- `yonetim.html` — yönetici paneli (sitedeki yönetici hesabıyla giriş): yıllık plan, "✅ İşledim" → haftayı yayınla, müdüreye kart + WhatsApp.
- `tugcem.html`, `melisa.html` — okul (veli) sayfaları: amblem, Instagram, haftanın kartı, haftalık PDF, oyunlar, iletişim. `?h=N` o haftaya kadar gösterir.
- `index.html` — tanıtım. `dev-taslar.html` — Dev Taşlar minik satranç oyunu.
- `ortak.js` (28 hafta, okullar), `okul.js`, `stil.css`, `img/`, `pdf/{okul}-hafta-NN.pdf`.
- Yayın bilgisi: Firestore `site_ayarlari/anaokulu_robotik` → `yayin.{okul}.{hafta}` (yalnız hafta numaraları).

## Sürüm 4 (29 Kasım 2026)
- **Okul uygulaması:** `tugcem.html`, `melisa.html`, `ornek.html`, `okul.html` ana ekrana eklenir (okul amblemi ikon, ad "Tuğçem Robotik" vb.). `uygulama.js` (ekle bandı, kurulum penceresi, paylaş, açılış ekranı, alt menü, yeni ders kutlaması, açılınca yenileme, Barış Öğretmen kartı), `sw.js` (çevrimdışı), `uygulama-*.webmanifest`, `img/app/` (ikonlar, `{okul}-kurulum.png` kartları, `kapak-surum4.png`).
- Panel: "③ 📲 Uygulama tanıtımı (bir kez)" mesajı; her hafta link gerekmez, "İşledim" yeterli.
- **Kitapçıklar:** `pdf/{okul}-hafta-NN.pdf` 6 sayfa (kapak/veli bülteni + Çizgi Ustası, Kod Kartları, Örüntü Avcısı, Hata Avcısı, Robot Atölyesi), her etkinlik sayfasında 3-4-5-6 yaş bölümü, cevap anahtarları. Üretici: `_uretici/pdf` (`node build.js hepsi`). Eski 3 sayfalık PDF'ler: `pdf/eski/`.

## Sürüm 5 (29 Kasım 2026)
- "✅ İşledim" = okula gider: veli uygulaması + **müdire paneli** (`mudire.html?o={okul}`, ana ekrana eklenir: `mudire-{okul}.webmanifest`). Müdire panelinde son ders, işlenen dersler zaman çizelgesi, sıradaki konular, veli uygulaması kartı/mesajı, yazdırılabilir dönem raporu.
- Panel Gönder ekranı sadeleşti: "✅ Okula gitti" + isteğe bağlı not (Firestore `notlar.{okul}.{n}` → veli ve müdire görür); WhatsApp/video/QR seçenekleri "➕ Daha fazla" altında. Okul sekmesinde müdire paneli linki + "Müdireye gönder".
- "Barış Öğretmen kimdir" kartı kapatıldı (`uygulama.js` HAKKIMDA=false).

## Sürüm 6 (29 Kasım 2026)
- **Bildirim (baris-kasa, uyg `anaokulu`):** `kasa.js`. Veli/müdire uygulamada "🔔 Aç" → `/abone` (sinif = okul kodu). "İşledim", not ve video hazır olunca `/olay` ile anında bildirim. Ders günü hatırlatması: ders gününden önceki akşam (varsayılan 19:00), sıradaki konuyla; panel Okul sekmesinde kasa şifresiyle `/hatirlatma/kaydet` (İşledim'den sonra kendiliğinden güncellenir). `sw.js` push + tıklama.
- **Sözün Özü videosu:** `video-uretici.js` — Gemini TTS Charon (kasa) + Robi'li dikey sahneler → mp4 → Firestore `site_ayarlari/anaokulu_video_{id}_{i}`; meta `video.{konu}` (konuya bağlı, bütün okullarda). Veli uygulaması ve müdire panelinde "▶ İzle".
- PDF kapağında ve uygulamada "🖨️ Evde yazıcınız varsa yazdırın, üzerine yazıp boyayın" notu.

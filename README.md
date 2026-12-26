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

## Sürüm 7–8 (29 Kasım 2026)
- **📋 Gönderdiklerim** (panel): süreli duyuru (ekle/düzenle/sil/bildir), not düzenle/sil/süre, ders tarihi düzelt, tekrar bildir, geri al. Firestore `duyuru.{okul}` (liste), `notlar.{okul}.{n}.bitis`. Süresi dolan duyuru/not veli ve müdire ekranında gizlenir.
- Veli uygulaması: duyuru kartı, "💬 Bu dersle ilgili soru sor", "🧩 Özel ders ve atölyeler" (site-1/ozel-ders.html), bildirim yardım penceresi.
- Müdire paneli: velilerin ilgisi (bildirim açık cihaz), duyurular, okul sistemi demosu (site-1/okul/?okul=…&tur=anaokulu). Kartlar: `img/app/{okul}-mudire-kart.png`, kurulum kartlarında bildirim adımı. Mesajlar: claude-ortak `anaokulu-robotik/MESAJLAR.md`.
- Sürüm 8: bağımsız kontrol (17 bulgu, 0 kritik) düzeltmeleri; hatırlatma kaydı kasada başka uygulamanın kaydını görürse DURUR (Maneviyat listesini ezmemek için); Sözün Özü'nde "ses: yapay zekâ" ibaresi; sessiz video onaysız yayınlanmaz.

## Sürüm 9 (29 Kasım 2026)
- Ders günü/saati: ortak.js OKULLAR.ders (Melisa Perşembe 10:30–11:30, Tuğçem Perşembe 12:00–13:20 = 2 × 40 dk), panelden değişir → bulut `dersSaat.{okul}`; veli uygulaması ve müdire panelinde "🗓️ Ders günümüz", hatırlatmada saat.
- Ayarlar › 🔐 Kasa ve yapay zekâ: kasa adresi, şifre, kasa sağlık testi, yapay zekâ testi, Charon ses testi, deneme bildirimi, cihaz sayısı, hatırlatma kaydet/listele.
- Müdire mesajı: Robotik-Kodlama düzeni ücretsiz; okul sistemi demosu ayrı ve ücretli, fiyat yüz yüze; veli linki "inceleyin, uygun görürseniz iletin".

## Sürüm 11 (29 Kasım 2026)
- Müfredat 38 konu: 29 Niçin Robotik ve Kodlama?, 30 Algoritma, 31 Eğer–ise, 32 Olaylar, 33 Parçalara bölme, 34 Sensörler, 35 Hayatımızdaki robotlar, 36–37 ScratchJr, 38 Sınıflandırma. Her konuda `neden` (çocuk diliyle "Bu dersi neden yapıyoruz?") — veli kartı, müdire paneli, PDF kapağı.
- Program: Tuğçem sıfırdan (29, 30, 1, 2…); Melisa'da 29 işlenmiş sayılır. Eski kayıtlı programlara `programGuncelle` yeni konuları yerleştirir. Yeni okullar Tuğçem sırasıyla başlar.
- Müdire paneli tek bağlantı: hoş geldiniz rehberi → 1. Velilere gönderin (incele, uygun görürseniz) → 2. Dersler → 3. Okul sistemi demosu (ücretli, yüz yüze). 
- `tanitim.html`: diğer okullar için tanıtım (niçin, neler gelir, canlı örnek, yıllık program, okul adıyla demo, iletişim). Panel Ayarlar › 📣 Diğer okullara tanıtım.
- PDF'ler 152 (4 × 38); yeni konuların etkinlik zorluğu plandaki denk konuya (`esno`) göre.

## Sürüm 14 (29 Kasım 2026)
- **Robot Şenliği kaldırıldı.** 5. dönem artık "Minik Robotçular: QR ve Robot Matı": 26 Minik Robotçular: Ben ekrandayım! (telefon QR ile tahtaya bağlanır, çocuğun fotoğrafı tahtada robot olur), 27 QR görev kartları ve robot matı (Tale-Bot için özel matlar, `gorev.html`, `matlar/`), 28 Büyük mat görevi: kendi yolumu kodlarım (sınıfta rozet, tören/veli daveti yok). Konu numaraları aynı kaldı, kayıtlı programlar bozulmaz.
- OYUNLAR'a `gorev` (QR görev kartları) ve `mat` (robot matları) eklendi; 5, 10, 11, 12. konulara da QR görev kartı bağlantısı.
- 26–28 PDF'leri (4 okul), paylaşım sayfaları `d/*-26..28.html` ve görselleri yeniden üretildi; PDF 6. sayfadaki "şenlik" teması kapatıldı. `node build.js hepsi [okullar] [26,27,28]` artık konu süzgeci alır.
- ortak.js ?v=14, sw önbellek ar-v15.

## Sürüm 15 (29 Kasım 2026)
- "🔄 Esnek programımız" notu (ortak.js ESNEKLIK / esneklikHTML): tanıtım sayfası yıllık program altında, müdire paneli sıradaki konular altında, ana sayfa dönem listesi altında. ortak.js ?v=15, sw ar-v16.

## Sürüm 21 (26 Aralık 2026)
- **Kodcuk ve Kıvıl kitapçıkta:** henüz işlenmemiş derslerin kitapçığı 8 sayfa (7. sayfa Kodcuk · Okumadan Kodla, 8. sayfa Kıvıl · Uçan Adalar; ders ekranında iki oyunun o derse açılan bağlantısı ve "Evde üç durak").
- **İşlenmiş dersler donuk:** `ortak.js` DONUK ve `_uretici/pdf/ek/donuk.json` listesindeki derslerin PDF'i, önizlemesi ve veli ekranı değişmez, üretici onları asla yazmaz. Bu dersler için ayrı kitapçık: `pdf/{tugcem|melisa|ornek}-ek-kodcuk-kivil.pdf` (Barış duyurmadan velilere görünmez).
- **Örnek veli:** `ornek-veli.html?o={okul}&n={konu}` — uydurma veliyle bildirim → mesaj → ders sayfası → kitapçık → oyun → soru. Yalnız okur, göndermez. Panelde üstte "👩 Örnek veli" ve Program sekmesindeki kart.
- Kitapçıktaki kareler `y/?k=N` (Kodcuk) ve `y/?u=N` (Kıvıl) adresine gider; hedef `y/index.html` içinden değişir.
- Üretim (tarayıcı gerekmez): `node _uretici/pdf/ek/sayfa-uret.js …` → `python3 _uretici/pdf/ek/pdf-uret.py yaz|birlestir …` (WeasyPrint + PyMuPDF; eski 6 sayfa git geçmişinden alınır, commit c0b2489). Denetim: `dene.js`, `en.py`.
- Önizleme (`onizle=1`) bildirim için cihaz kaydı yapmaz. ortak/okul/uygulama.js ?v=21, sw ar-v22.

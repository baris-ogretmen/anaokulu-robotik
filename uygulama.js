/* Anaokulu Robotik ve Kodlama · uygulama katmanı (Sürüm 4)
   - Ana ekrana ekleme (okul amblemiyle uygulama), paylaş
   - Uygulama içinde: açılış ekranı, alt menü, yeni ders kutlaması, açılınca kendiliğinden yenileme
   okul.js çizimi bitince 'ar-ciz' olayını yollar; window.AR_YENILE buluttan yeniden okur. */
(function () {
  'use strict';
  var d = document, w = window;
  var tek = w.matchMedia && w.matchMedia('(display-mode: standalone)').matches || w.navigator.standalone === true;
  var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var iosChrome = ios && /CriOS/.test(ua), android = /Android/.test(ua), kurulum = null, durum = null;
  if (tek) d.documentElement.classList.add('uyg');

  /* ---------- stil ---------- */
  var css = d.createElement('style');
  css.textContent = [
    '.ar-ban{display:flex;gap:12px;align-items:center;padding-right:34px!important;background:linear-gradient(120deg,#0f172a,#1e3a8a);color:#fff;border-radius:22px;padding:12px 14px;margin:0 0 12px;box-shadow:0 6px 20px #1e3a8a40;position:relative;overflow:hidden}',
    '.ar-ban:after{content:"";position:absolute;right:-30px;top:-40px;width:120px;height:120px;border-radius:50%;background:#ffffff12}',
    '.ar-ban img{width:52px;height:52px;border-radius:14px;background:#fff;flex:none;box-shadow:0 2px 8px #0004}',
    '.ar-ban b{display:block;font-size:15.5px;line-height:1.25}.ar-ban small{display:block;opacity:.8;font-size:12.5px;line-height:1.3;margin-top:2px}',
    '.ar-ban .ar-bt{display:flex;flex-direction:column;gap:6px;flex:none;z-index:1}',
    '.ar-ban button{border:0;border-radius:12px;padding:8px 12px;font-weight:800;font-size:13.5px;background:#facc15;color:#1e293b;white-space:nowrap}',
    '.ar-ban button.ar-p{background:#ffffff22;color:#fff}',
    '.ar-ban .ar-x{position:absolute;right:4px;top:2px;background:none;color:#fff9;padding:2px 6px;font-size:18px;z-index:2}',
    '.ar-mod{position:fixed;inset:0;background:#0f172acc;z-index:90;display:flex;align-items:flex-end;justify-content:center;animation:arF .2s}',
    '.ar-mod .ar-ic{background:#fff;width:100%;max-width:520px;border-radius:26px 26px 0 0;padding:18px 18px calc(18px + env(safe-area-inset-bottom));max-height:92vh;overflow:auto;animation:arU .28s ease-out}',
    '@media(min-width:600px){.ar-mod{align-items:center}.ar-mod .ar-ic{border-radius:26px}}',
    '.ar-ic h3{margin:0 0 4px;font-size:21px}.ar-ic .ar-al{color:#64748b;font-size:14px;margin:0 0 12px}',
    '.ar-ad{display:flex;gap:12px;align-items:flex-start;background:#f8fafc;border:2px solid #e2e8f0;border-radius:18px;padding:11px 12px;margin:8px 0}',
    '.ar-ad i{font-style:normal;flex:none;width:30px;height:30px;border-radius:50%;background:#2563eb;color:#fff;font-weight:900;display:flex;align-items:center;justify-content:center}',
    '.ar-ad .ar-t{display:block;font-size:15.5px;line-height:1.35}.ar-ad span{display:block;color:#475569;font-size:13.5px;margin-top:2px}',
    '.ar-ad .ar-sim,.ar-sim{display:inline-flex!important;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:#e0f2fe;color:#0369a1;vertical-align:middle;margin:0 2px}',
    '.ar-ana{display:flex;gap:10px;align-items:center;justify-content:center;margin:14px 0 6px;padding:14px;border-radius:20px;background:linear-gradient(160deg,#dbeafe,#f5f3ff)}',
    '.ar-ana img{width:60px;height:60px;border-radius:15px;box-shadow:0 3px 10px #0003;background:#fff}.ar-ana b{font-size:12px;display:block;text-align:center;margin-top:4px;color:#1e293b}',
    '.ar-buyuk{display:block;width:100%;border:0;border-radius:16px;padding:14px;font-weight:900;font-size:17px;color:#fff;background:#16a34a;margin-top:10px}',
    '.ar-buyuk.ar-g{background:#e2e8f0;color:#1e293b}',
    /* uygulama modu */
    'html.uyg body{padding-bottom:calc(74px + env(safe-area-inset-bottom));padding-top:env(safe-area-inset-top);overscroll-behavior-y:contain}',
    '.ar-nav{position:fixed;left:0;right:0;bottom:0;z-index:80;background:#ffffffee;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);border-top:1px solid #e2e8f0;display:flex;justify-content:space-around;padding:6px 4px calc(6px + env(safe-area-inset-bottom))}',
    '.ar-nav button{flex:1;max-width:96px;border:0;background:none;display:flex;flex-direction:column;align-items:center;gap:1px;font-size:11.5px;font-weight:700;color:#64748b;padding:4px 0;border-radius:14px;position:relative}',
    '.ar-nav button em{font-style:normal;font-size:23px;line-height:1.15;transition:transform .2s}',
    '.ar-nav button.akt{color:#1d4ed8}.ar-nav button.akt em{transform:translateY(-2px) scale(1.12)}',
    '.ar-nav .ar-n{position:absolute;top:0;right:18%;background:#dc2626;color:#fff;border-radius:99px;font-size:10.5px;min-width:17px;height:17px;line-height:17px;padding:0 4px}',
    '.ar-yen{position:fixed;right:12px;bottom:calc(84px + env(safe-area-inset-bottom));z-index:79;border:0;width:40px;height:40px;border-radius:50%;background:#ffffffe6;box-shadow:0 2px 10px #0002;font-size:19px}',
    '.ar-yen.don{animation:arD 1s linear infinite}',
    '.ar-ac{position:fixed;inset:0;z-index:100;background:radial-gradient(circle at 50% 40%,#fff,#eff6ff 70%);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;transition:opacity .45s}',
    '.ar-ac img{width:132px;height:132px;border-radius:34px;background:#fff;box-shadow:0 12px 40px #1e3a8a33;animation:arZ .9s ease-out}',
    '.ar-ac b{font-size:22px;text-align:center;padding:0 20px}.ar-ac small{color:#64748b;font-size:14px}',
    '.ar-ac .ar-renk{display:flex;gap:6px}.ar-ac .ar-renk i{width:34px;height:8px;border-radius:9px;animation:arR 1s ease-in-out infinite alternate}',
    '.ar-yeni{border-radius:22px;padding:14px 16px;margin:0 0 12px;background:linear-gradient(120deg,#fef3c7,#fce7f3);border:3px solid #f59e0b;display:flex;gap:12px;align-items:center;animation:arZ .6s ease-out}',
    '.ar-yeni em{font-style:normal;font-size:38px}.ar-yeni b{display:block;font-size:17px}.ar-yeni span{color:#78350f;font-size:14px}',
    '.ar-ksf{position:fixed;inset:0;pointer-events:none;z-index:95}',
    '.ar-tost{position:fixed;left:50%;bottom:calc(92px + env(safe-area-inset-bottom));transform:translateX(-50%);background:#0f172a;color:#fff;padding:10px 16px;border-radius:14px;font-size:14px;z-index:96;max-width:90vw;text-align:center;animation:arF .2s}',
    '.ar-bk{background:#fff;border-radius:22px;padding:16px;margin:14px 0;box-shadow:0 2px 12px #0f172a12;display:flex;gap:14px;align-items:flex-start}',
    '.ar-bk .ar-av{width:62px;height:62px;border-radius:50%;flex:none;background:linear-gradient(135deg,#16a34a,#2563eb);display:flex;align-items:center;justify-content:center;font-size:32px}',
    '.ar-bk h2{margin:0 0 4px;font-size:19px}.ar-bk p{margin:4px 0;font-size:14.5px;color:#334155}.ar-bk .ar-et{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.ar-bk .ar-et span{background:#f1f5f9;border-radius:99px;padding:3px 10px;font-size:12.5px;font-weight:700}',
    '.ar-bil{display:flex;gap:12px;align-items:center;background:#fff;border:2px solid #fde68a;border-radius:20px;padding:12px 14px;margin:12px 0;box-shadow:0 2px 12px #0f172a12}.ar-bil b{display:block;font-size:15.5px}.ar-bil small{display:block;color:#64748b;font-size:13px;line-height:1.35;margin-top:2px}.ar-bil button{border:0;border-radius:12px;padding:9px 13px;font-weight:800;background:#f59e0b;color:#fff;white-space:nowrap}.ar-bil button.ar-p{background:#e2e8f0;color:#1e293b}',
    '.ar-vid{margin:12px 0}.ar-vb{display:flex;gap:12px;align-items:center;border-radius:18px;padding:12px 14px;background:linear-gradient(120deg,#fdf2f8,#ede9fe);border:2px solid #c4b5fd}.ar-vb em{font-style:normal;font-size:32px}.ar-vb b{display:block;font-size:15px}.ar-vb small{display:block;color:#6b21a8;font-size:12.5px}.ar-vb button{border:0;border-radius:12px;padding:9px 13px;font-weight:800;background:linear-gradient(90deg,#be185d,#7c3aed);color:#fff;white-space:nowrap}',
    '@keyframes arF{from{opacity:0}}@keyframes arU{from{transform:translateY(40px);opacity:.4}}@keyframes arZ{0%{transform:scale(.7);opacity:0}60%{transform:scale(1.06)}100%{transform:scale(1)}}',
    '@keyframes arD{to{transform:rotate(360deg)}}@keyframes arR{to{transform:scaleX(.55)}}'
  ].join('\n');
  d.head.appendChild(css);

  /* ---------- yardımcılar ---------- */
  function el(h) { var t = d.createElement('div'); t.innerHTML = h.trim(); return t.firstChild; }
  function e(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function tost(m) { var t = el('<div class="ar-tost">' + e(m) + '</div>'); d.body.appendChild(t); setTimeout(function () { t.remove(); }, 2800); }
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (x) { return null; } }
  function ikonu() { var l = d.querySelector('link[rel="apple-touch-icon"]'); return l ? l.href : ''; }
  function adi() { return (durum && durum.O && (durum.O.kisa || durum.O.ad)) || 'Okulumuz'; }
  function uygAdi() { var m = d.querySelector('meta[name="apple-mobile-web-app-title"]'); return m ? m.content : adi() + ' Robotik'; }
  function sayfaURL() { var u = location.href.split('#')[0].replace(/([?&])(h|app)=[^&]*/g, '$1').replace(/[?&]+$/, '').replace(/\?&/, '?'); return u; }

  /* ---------- service worker ---------- */
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(function () { });
  /* Sürüm 13: uygulama açılınca okunmuş sayılır → bildirim merkezindeki eski bildirimler silinir */
  try { if ('serviceWorker' in navigator) navigator.serviceWorker.ready.then(function (r) { return r.getNotifications ? r.getNotifications() : []; }).then(function (l) { (l || []).forEach(function (n) { n.close(); }); }).catch(function () { }); if (navigator.clearAppBadge) navigator.clearAppBadge().catch(function () { }); } catch (e) { }
  w.addEventListener('beforeinstallprompt', function (ev) { ev.preventDefault(); kurulum = ev; });
  w.addEventListener('appinstalled', function () { tost('🎉 Uygulama ana ekranınıza eklendi!'); var b = d.querySelector('.ar-ban'); if (b) b.remove(); });

  /* ---------- paylaş ---------- */
  function paylas() {
    var O = durum && durum.O, url = w.AR_PAYLAS_URL || sayfaURL();
    var metin = (O ? O.ad + ' ' : '') + 'Robotik ve Kodlama uygulaması 🤖 İşlediğimiz dersler, haftalık etkinlik kitapçığı ve oyunlar burada. Açın, "Ana ekrana ekle" deyin:';
    if (navigator.share) navigator.share({ title: uygAdi(), text: metin, url: url }).catch(function () { });
    else location.href = 'https://wa.me/?text=' + encodeURIComponent(metin + ' ' + url);
  }
  w.AR_PAYLAS = paylas;

  /* ---------- ana ekrana ekle penceresi ---------- */
  function kurPencere() {
    if (kurulum) { kurulum.prompt(); kurulum.userChoice.finally(function () { kurulum = null; }); return; }
    var ik = ikonu(), ad = uygAdi(), adim;
    var pay = '<span class="ar-sim"><svg width="15" height="17" viewBox="0 0 15 17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 1v10M3.5 5l4-4 4 4M2 9v6h11V9"/></svg></span>';
    if (ios && !iosChrome) adim = [['Alttaki ' + pay + ' <b>Paylaş</b> düğmesine dokunun', 'Safari\'de ekranın altında (iPad\'de üstte) durur.'], ['Listeyi kaydırıp <b>“Ana Ekrana Ekle”</b>yi seçin', 'Görmüyorsanız en alttaki “Eylemleri Düzenle”den ekleyebilirsiniz.'], ['Sağ üstteki <b>“Ekle”</b>ye dokunun', 'Okulumuzun amblemi ana ekranınızda belirir.']];
    else if (iosChrome) adim = [['Adres çubuğundaki ' + pay + ' <b>Paylaş</b> düğmesine dokunun', 'Chrome\'da sağ üstte durur.'], ['<b>“Ana Ekrana Ekle”</b>yi seçin', 'Görmüyorsanız listeyi aşağı kaydırın.'], ['<b>“Ekle”</b>ye dokunun', 'Okulumuzun amblemi ana ekranınızda belirir.']];
    else if (android) adim = [['Sağ üstteki <b>⋮</b> menüsüne dokunun', 'Chrome\'un üç nokta menüsü.'], ['<b>“Ana ekrana ekle”</b> ya da <b>“Uygulamayı yükle”</b>yi seçin', ''], ['<b>“Ekle / Yükle”</b>ye dokunun', 'Okulumuzun amblemi ana ekranınızda belirir.']];
    else adim = [['Tarayıcı menüsünden <b>“Uygulamayı yükle”</b> ya da <b>“Ana ekrana ekle”</b>yi seçin', 'Telefonda açarsanız daha kolay olur.'], ['Onaylayın', 'Okulumuzun amblemi ekranınızda belirir.']];
    var m = el('<div class="ar-mod"><div class="ar-ic"><h3>📲 Uygulamayı ekleyin</h3><p class="ar-al">Bir kez ekleyin; her işlediğimiz ders uygulamada kendiliğinden açılır. Bağlantı aramanıza gerek kalmaz.</p>' +
      adim.map(function (a, i) { return '<div class="ar-ad"><i>' + (i + 1) + '</i><div><b>' + a[0] + '</b>' + (a[1] ? '<span>' + a[1] + '</span>' : '') + '</div></div>'; }).join('') +
      '<div class="ar-ana"><div><img src="' + e(ik) + '" alt=""><b>' + e(ad) + '</b></div></div>' +
      '<p class="ar-al" style="text-align:center;margin:0">Ücretsizdir, mağazadan indirmeniz gerekmez, telefonunuzda çok az yer kaplar.</p>' +
      '<button class="ar-buyuk" data-x="pay">💬 Diğer velilerle paylaş</button><button class="ar-buyuk ar-g" data-x="kapat">Tamam</button></div></div>');
    m.addEventListener('click', function (ev) { var x = ev.target.getAttribute && ev.target.getAttribute('data-x'); if (ev.target === m || x === 'kapat') m.remove(); if (x === 'pay') paylas(); });
    d.body.appendChild(m);
  }
  w.AR_KUR = kurPencere;

  function banner() {
    if (/[?&]onizle=1/.test(location.search)) return; // Sürüm 17: yönetici önizlemesinde uygulama şeridi yok
    if (tek || d.querySelector('.ar-ban')) return;
    var gec = ls('ar_ban_sonra'); if (gec && Date.now() - gec < 3 * 864e5) return;
    var kap = d.querySelector('#app .w'); if (!kap) return;
    var b = el('<div class="ar-ban"><img src="' + e(ikonu()) + '" alt=""><div style="flex:1;min-width:0;z-index:1"><b>' + e(uygAdi()) + ' uygulaması</b><small>Ana ekranınıza ekleyin; yeni dersler kendiliğinden gelsin.</small></div><div class="ar-bt"><button data-x="kur">📲 Ekle</button><button class="ar-p" data-x="pay">↗ Paylaş</button></div><button class="ar-x" data-x="sonra" aria-label="Kapat">×</button></div>');
    b.addEventListener('click', function (ev) { var x = ev.target.getAttribute('data-x'); if (x === 'kur') kurPencere(); if (x === 'pay') paylas(); if (x === 'sonra') { ls('ar_ban_sonra', Date.now()); b.remove(); } });
    kap.insertBefore(b, kap.firstChild);
  }

  /* ---------- uygulama modu: açılış, alt menü ---------- */
  var acilisBitti = false;
  function acilis() {
    if (!tek || sessionStorage.getItem('ar_acildi')) { acilisBitti = true; return; }
    try { sessionStorage.setItem('ar_acildi', '1'); } catch (x) { }
    var a = el('<div class="ar-ac"><img src="' + e(ikonu()) + '" alt=""><b>' + e(d.title.split(' · ')[0]) + '</b><small>🤖 Robotik ve Kodlama · Barış Öğretmen</small><div class="ar-renk"><i style="background:#16a34a"></i><i style="background:#dc2626;animation-delay:.15s"></i><i style="background:#facc15;animation-delay:.3s"></i><i style="background:#2563eb;animation-delay:.45s"></i><i style="background:#f97316;animation-delay:.6s"></i></div></div>');
    d.body.appendChild(a);
    setTimeout(function () { a.style.opacity = '0'; setTimeout(function () { a.remove(); acilisBitti = true; kutlamaVarsa(); }, 450); }, 1300);
  }
  var SEK = w.AR_SEKMELER || [['buhafta', '🏠', 'Bu hafta'], ['dersler', '📚', 'Dersler'], ['oyunlar', '🎮', 'Oyunlar'], ['iletisim', '💬', 'Öğretmen'], ['_pay', '↗️', 'Paylaş']];
  function nav() {
    if (!tek || d.querySelector('.ar-nav')) return;
    var n = el('<nav class="ar-nav">' + SEK.map(function (s) { return '<button data-s="' + s[0] + '"><em>' + s[1] + '</em>' + s[2] + '</button>'; }).join('') + '</nav>');
    n.addEventListener('click', function (ev) {
      var b = ev.target.closest('button'); if (!b) return; var s = b.getAttribute('data-s');
      if (s === '_pay') return paylas();
      var h = d.getElementById(s); if (s === 'buhafta') w.scrollTo({ top: 0, behavior: 'smooth' }); else if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' }); else if (s === 'dersler') tost('Henüz tek dersimiz var, devamı yolda 🤖');
      if (navigator.vibrate) navigator.vibrate(8);
    });
    d.body.appendChild(n);
    var y = el('<button class="ar-yen" aria-label="Yenile">⟳</button>');
    y.addEventListener('click', function () { yenile(true); }); d.body.appendChild(y);
    w.addEventListener('scroll', aktif, { passive: true });
  }
  function aktif() {
    var ust = w.scrollY + 140, sec = 'buhafta';
    SEK.slice(1).map(function (s) { return s[0]; }).filter(function (id) { return id[0] !== '_'; }).forEach(function (id) { var h = d.getElementById(id); if (h && h.getBoundingClientRect().top + w.scrollY < ust) sec = id; });
    if (w.innerHeight + w.scrollY >= d.body.scrollHeight - 4) { var sn = SEK.filter(function (s) { return s[0][0] !== '_'; }).pop(); if (sn) sec = sn[0]; }
    [].forEach.call(d.querySelectorAll('.ar-nav button'), function (b) { b.classList.toggle('akt', b.getAttribute('data-s') === sec); });
  }
  var sonYenileme = Date.now();
  function yenile(elle) {
    if (!w.AR_YENILE) return; var y = d.querySelector('.ar-yen'); if (y) y.classList.add('don');
    w.AR_YENILE().then(function (ok) { sonYenileme = Date.now(); if (y) y.classList.remove('don'); if (elle) tost(ok ? '✅ Güncel' : '⚠️ İnternet bağlantısı yok, son kayıt gösteriliyor'); });
  }
  d.addEventListener('visibilitychange', function () { if (d.visibilityState === 'visible' && Date.now() - sonYenileme > 45e3) yenile(false); });

  /* ---------- yeni ders kutlaması ---------- */
  var bekleyen = null;
  function kontrol() {
    if (!durum || !durum.ok || durum.hp || (!durum.bulut && !(durum.O && durum.O.ornek))) return; // bulut yoksa görülenler kaydedilmez (yanlış kutlama olmasın)
    var k = (w.AR_ANAHTAR || 'ar_gor_') + durum.ok, gor = ls(k), liste = durum.liste || [];
    if (!gor) { ls(k, liste); return; } // ilk açılış: hepsi görülmüş sayılır
    var yeni = liste.filter(function (n) { return gor.indexOf(n) < 0; });
    if (yeni.length) { bekleyen = yeni; ls(k, liste); kutlamaVarsa(); }
    if (navigator.clearAppBadge) navigator.clearAppBadge().catch(function () { });
  }
  function kutlamaVarsa() {
    if (!bekleyen || !acilisBitti) return; var yeni = bekleyen; bekleyen = null;
    var hk = d.getElementById('buhafta'); if (!hk) return;
    var ad = (hk.querySelector('h2') || {}).textContent || 'Yeni ders';
    var b = el('<div class="ar-yeni"><em>🎉</em><div><b>' + (yeni.length > 1 ? yeni.length + ' yeni ders açıldı!' : 'Yeni ders açıldı!') + '</b><span>' + e(ad) + ' · Kitapçığı ve oyunları aşağıda.</span></div></div>');
    hk.parentNode.insertBefore(b, hk);
    konfeti();
  }
  function konfeti() {
    if (w.matchMedia && w.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = d.createElement('canvas'); c.className = 'ar-ksf'; c.width = innerWidth * 2; c.height = innerHeight * 2; d.body.appendChild(c);
    var x = c.getContext('2d'), R = ['#16a34a', '#dc2626', '#facc15', '#2563eb', '#f97316'], P = [];
    for (var i = 0; i < 120; i++) P.push({ x: Math.random() * c.width, y: -Math.random() * c.height * .5, v: 4 + Math.random() * 6, s: 8 + Math.random() * 10, a: Math.random() * 6, r: R[i % 5] });
    var t0 = performance.now();
    (function k(t) { x.clearRect(0, 0, c.width, c.height); P.forEach(function (p) { p.y += p.v; p.a += .1; x.save(); x.translate(p.x + Math.sin(p.a) * 12, p.y); x.rotate(p.a); x.fillStyle = p.r; x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); x.restore(); }); if (t - t0 < 2600) requestAnimationFrame(k); else c.remove(); })(t0);
  }

  /* ---------- Barış Öğretmen tanıtım kartı (iletişim kartının üstüne) ---------- */
  var HAKKIMDA = false; /* Sürüm 5: Barış istemedi (site + WhatsApp yeterli); kod arşivde */
  function hakkimda() {
    if (!HAKKIMDA) return;
    if (d.getElementById('ar-bk')) return; var il = d.getElementById('iletisim'); if (!il) return;
    var k = el('<div class="ar-bk" id="ar-bk"><div class="ar-av">👨‍🏫</div><div><h2>Barış Öğretmen kimdir?</h2><p>Okul öncesi öğretmeni ve eğitim teknoloğu. Yaklaşık 10 yıldır özel eğitim ve rehabilitasyon alanında da çalışıyor.</p><p>Anaokulundan ortaokula kadar <b>robotik, kodlama, yapay zekâ, satranç ve akıl-zekâ oyunları</b> dersleri veriyor; derslerde kullandığı oyunları ve kitapçıkları kendisi hazırlıyor.</p><div class="ar-et"><span>🤖 Robotik-kodlama</span><span>🧠 Yapay zekâ</span><span>♟️ Satranç</span><span>🧩 Akıl-zekâ</span><span>🎓 İlkokul–ortaokul çalışmaları</span></div></div></div>');
    il.parentNode.insertBefore(k, il);
  }

  /* ---------- Sürüm 6: bildirim kartı (baris-kasa) ---------- */
  function bildirimKart() {
    if (/[?&]onizle=1/.test(location.search)) return; /* Sürüm 21: önizleme cihaz kaydı yapmaz */
    var K = w.KASA; if (!K || !durum || !durum.ok || d.getElementById('ar-bil')) return;
    var st = K.durum(), rol = w.AR_ROL || 'veli', kap = d.querySelector('#app .w'); if (!kap) return;
    if (st === 'acik') { K.tazele(durum.ok, rol); if (ls('ar_bil_kucuk')) return; }
    if (st === 'https' || st === 'yok') return;
    var ic = st === 'acik' ? '<b>🔔 Bildirimler açık</b><small>Yeni ders açılınca ve ders gününden önceki akşam haber vereceğiz.</small>' :
      st === 'ios-ekle' ? '<b>🔔 Yeni dersler telefonunuza gelsin</b><small>iPhone\'da bildirim için önce uygulamayı ana ekrana ekleyin, sonra ana ekrandaki simgeden açın.</small>' :
        st === 'red' ? '<b>🔕 Bildirim izni kapalı</b><small>Telefon Ayarları → Bildirimler → ' + e(uygAdi()) + ' yolundan açabilirsiniz.</small>' :
          '<b>🔔 Yeni dersler telefonunuza gelsin</b><small>Ders işlenince ve ders gününden önceki akşam kısa bir bildirim gelir. İstediğiniz an kapatabilirsiniz.</small>';
    var bt = st === 'acik' ? '<button data-x="tamam" class="ar-p">Tamam</button>' : st === 'ios-ekle' ? '<button data-x="kur">📲 Ekle</button>' : st === 'red' ? '' : '<button data-x="ac">🔔 Aç</button>';
    var k = el('<div class="ar-bil" id="ar-bil"><div style="flex:1;min-width:0">' + ic + '<a href="#" data-x="yardim" style="font-size:12.5px;font-weight:700">❓ Bildirim gelmiyor mu?</a></div>' + bt + '</div>');
    k.addEventListener('click', async function (ev) {
      var x = ev.target.getAttribute && ev.target.getAttribute('data-x'); if (!x) return;
      if (x === 'yardim') { ev.preventDefault(); return bilYardim(); }
      if (x === 'kur') return kurPencere();
      if (x === 'tamam') { ls('ar_bil_kucuk', 1); k.remove(); return; }
      if (x === 'ac') { ev.target.disabled = true; ev.target.textContent = '…'; try { await K.ac(durum.ok, rol); tost('🔔 Bildirimler açıldı'); k.remove(); bildirimKart(); } catch (er) { tost(er.message || 'Açılamadı'); ev.target.disabled = false; ev.target.textContent = '🔔 Aç'; } }
    });
    var hb = kap.querySelector('.hero,.mh'); if (hb && hb.nextSibling) kap.insertBefore(k, hb.nextSibling); else kap.insertBefore(k, kap.firstChild);
  }
  function bilYardim() {
    var tel = (typeof WHATSAPP !== 'undefined' ? WHATSAPP : '905076319287');
    var m = el('<div class="ar-mod"><div class="ar-ic"><h3>🔔 Bildirimleri açma</h3><p class="ar-al">Bir kez açmanız yeter; yeni ders, duyuru ve ders günü hatırlatması telefonunuza gelir.</p>' +
      '<div class="ar-ad"><i>1</i><div><span class="ar-t"><b>iPhone:</b> önce uygulamayı ana ekrana ekleyin</span><span>Safari\'de Paylaş ⬆️ → “Ana Ekrana Ekle” → Ekle. Bildirimler iPhone\'da yalnız ana ekrandaki uygulamada çalışır.</span></div></div>' +
      '<div class="ar-ad"><i>2</i><div><span class="ar-t">Ana ekrandaki simgeden açın, <b>“🔔 Aç”</b>a dokunun</span><span>Çıkan pencerede <b>İzin Ver</b> deyin.</span></div></div>' +
      '<div class="ar-ad"><i>3</i><div><span class="ar-t">Yanlışlıkla “İzin Verme” dediyseniz</span><span>iPhone: Ayarlar → Bildirimler → ' + e(uygAdi()) + ' → Bildirimlere İzin Ver. Android: Chrome\'da adres çubuğundaki kilit simgesi → İzinler → Bildirimler → İzin ver.</span></div></div>' +
      '<p class="ar-al" style="margin-top:10px">Sorun yaşarsanız bana yazmanız yeterli, birlikte hallederiz 🙏</p>' +
      '<a class="ar-buyuk" style="text-align:center;text-decoration:none" target="_blank" rel="noopener" href="https://wa.me/' + tel + '?text=' + encodeURIComponent('Merhaba Barış Öğretmen, uygulamada bildirimleri açarken yardıma ihtiyacım var.') + '">💬 Barış Öğretmen\'e yaz</a><button class="ar-buyuk ar-g" data-x="kapat">Tamam</button></div></div>');
    m.addEventListener('click', function (ev) { if (ev.target === m || (ev.target.getAttribute && ev.target.getAttribute('data-x') === 'kapat')) m.remove(); });
    d.body.appendChild(m);
  }
  /* ---------- Sürüm 6: Sözün Özü videosu (yalnız veli/müdire ekranı) ---------- */
  function videoKart() {
    if (!durum || !durum.video || !durum.sec || d.getElementById('ar-vid')) return;
    var m = durum.video[durum.sec]; var hk = d.getElementById('buhafta'); if (!m || !m.id || !hk) return;
    var hi = hk.querySelector('.hi'); if (!hi) return;
    var sn = Math.round(m.sure || 0), sure = sn ? (Math.floor(sn / 60) + ':' + String(sn % 60).padStart(2, '0')) : '';
    var k = el('<div class="ar-vid" id="ar-vid"><div class="ar-vb"><em>🎬</em><div><b>Sözün Özü · dersi 1 dakikada dinleyin</b><small>Bu haftanın dersi kısaca · metin Barış Öğretmen\'in, ses yapay zekâ' + (sure ? ' · ' + sure : '') + '</small></div><button data-x="izle">▶ İzle</button></div></div>');
    k.addEventListener('click', async function (ev) {
      if (!(ev.target.getAttribute && ev.target.getAttribute('data-x') === 'izle')) return;
      ev.target.disabled = true; ev.target.textContent = 'Yükleniyor…';
      try { var u = await w.KASA.videoURL(m, (typeof FB !== 'undefined' ? FB : w.FB)); k.innerHTML = '<video controls playsinline autoplay src="' + u + '" style="width:100%;border-radius:16px;background:#000;max-height:70vh"></video>'; }
      catch (er) { ev.target.disabled = false; ev.target.textContent = '▶ İzle'; tost('Video açılamadı, internet bağlantınızı kontrol edin'); }
    });
    var sats = hi.querySelectorAll('.sat'); var son = sats[sats.length - 1];
    if (son && son.nextSibling) hi.insertBefore(k, son.nextSibling); else hi.insertBefore(k, hi.firstChild);
  }

  w.addEventListener('ar-ciz', function (ev) {
    durum = ev.detail; banner(); nav(); hakkimda(); kontrol(); aktif(); bildirimKart(); videoKart();
    var o = durum && durum.ok; if (o && !w.AR_ANAHTAR && !/[?&]onizle=1/.test(location.search)) try { localStorage.setItem('ar_okul', o); } catch (x) { }
  });
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', acilis); else acilis();
})();

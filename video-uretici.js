/* Sözün Özü video üreticisi (Sürüm 6) — yönetici panelinde çalışır.
   Konu metninden kısa veli anlatımı → Gemini TTS "Charon" (baris-kasa) → kanvas sahneleri + ses → MediaRecorder (mp4) → Firestore parçaları.
   Video konuya bağlıdır (bütün okullarda aynı konu için aynı video): site_ayarlari/anaokulu_robotik.video.{konu} */
(function (w) {
  'use strict';
  var TB = ['#16a34a', '#dc2626', '#facc15', '#2563eb', '#f97316'];
  function sade(t) { return String(t || '').replace(/İLERİ \(yukarı\)/g, 'ileri, yani yukarı').replace(/GERİ \(aşağı\)/g, 'geri, yani aşağı').replace(/\(([^)]*)\)/g, ', $1,').replace(/["“”]/g, '').replace(/…/g, '.').replace(/\s+,/g, ',').replace(/\s+/g, ' ').trim(); }
  function sahneler(h) {
    return [
      { ik: '👋', bas: 'Merhaba değerli velilerimiz', yazi: h.ad, ses: 'Merhaba değerli velilerimiz. Barış Öğretmen\'in Robotik ve Kodlama dersinden kısa bir özet: bu hafta, ' + sade(h.ad) + ' konusunu işledik.' },
      { ik: '🧩', bas: 'Derste ne yaptık?', yazi: h.ne, ses: 'Derste ' + sade(h.ne).replace(/^./, function (c) { return c.toLocaleLowerCase('tr'); }) },
      { ik: '🎯', bas: 'Kazanım', yazi: h.kaz, ses: 'Bu dersin kazanımı şu: ' + sade(h.kaz) },
      { ik: '🏠', bas: 'Evde 5 dakika', yazi: h.ev, ses: 'Evde beş dakika ayırabilirseniz: ' + sade(h.ev) },
      { ik: '📲', bas: 'Kitapçık ve oyunlar uygulamada', yazi: '6 sayfalık etkinlik kitapçığı · 3, 4, 5 ve 6 yaş', ses: 'Haftanın kitapçığı ve oyunları okulumuzun uygulamasında. Çocuğunuzla birlikte keyifli vakit geçirmenizi dilerim.' }
    ];
  }
  function sar(c, t, x, y, gen, boy, satir, renk, kalin, hiza) {
    c.font = (kalin || 800) + ' ' + boy + 'px system-ui,-apple-system,Segoe UI,Roboto,sans-serif'; c.fillStyle = renk || '#0f172a'; c.textAlign = hiza || 'center';
    var k = String(t || '').split(' '), s = '', L = [];
    k.forEach(function (w2) { var d2 = s ? s + ' ' + w2 : w2; if (c.measureText(d2).width > gen && s) { L.push(s); s = w2; } else s = d2; }); if (s) L.push(s);
    L.forEach(function (l, i) { c.fillText(l, x, y + i * satir); }); return L.length * satir;
  }
  function robi(c, x, y, s, t) {
    c.save(); c.translate(x, y + Math.sin(t * 3) * 6 * s); c.scale(s, s); c.lineWidth = 3; c.strokeStyle = '#0f172a';
    var r = function (X, Y, W, H, R, f) { c.beginPath(); c.roundRect(X, Y, W, H, R); c.fillStyle = f; c.fill(); c.stroke(); };
    c.beginPath(); c.moveTo(0, -78); c.lineTo(0, -62); c.stroke(); c.beginPath(); c.arc(0, -82, 8, 0, 7); c.fillStyle = '#f97316'; c.fill(); c.stroke();
    r(-62, 20, 28, 44, 12, '#334155'); r(34, 20, 28, 44, 12, '#334155');
    r(-48, -62, 96, 116, 36, '#38bdf8'); r(-36, -48, 72, 48, 20, '#e0f2fe');
    var g = Math.abs(Math.sin(t * 1.3)) > .97 ? 1 : 8; c.fillStyle = '#0f172a'; c.beginPath(); c.ellipse(-15, -28, 8, g, 0, 0, 7); c.ellipse(15, -28, 8, g, 0, 0, 7); c.fill();
    c.beginPath(); c.moveTo(-13, -14); c.quadraticCurveTo(0, -3, 13, -14); c.lineWidth = 4; c.stroke();
    ['#16a34a', '#facc15', '#dc2626'].forEach(function (f, i) { c.beginPath(); c.arc(-24 + i * 24, 34, 7, 0, 7); c.fillStyle = f; c.fill(); c.lineWidth = 2; c.stroke(); });
    c.restore();
  }
  function cerceve(c, W, H, sh, i, n, ilk, t, renk, h) {
    var g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, renk); g.addColorStop(1, '#1e3a8a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.globalAlpha = .08; c.fillStyle = '#fff'; for (var k = 0; k < 6; k++) { c.beginPath(); c.arc((k * 173 + t * 20) % (W + 200) - 100, 160 + k * 140, 70 + k * 10, 0, 7); c.fill(); } c.globalAlpha = 1;
    c.fillStyle = '#fff'; c.font = '800 26px system-ui,sans-serif'; c.textAlign = 'left'; c.fillText('🤖 Robotik ve Kodlama · Sözün Özü', 36, 64);
    TB.forEach(function (f, k) { c.fillStyle = f; c.beginPath(); c.roundRect(36 + k * 64, 84, 54, 10, 5); c.fill(); });
    robi(c, W / 2, 300, 1.25, t);
    var giris = Math.min(1, ilk * 2.2), y0 = 470 + (1 - giris) * 40; c.globalAlpha = giris;
    c.beginPath(); c.roundRect(32, y0, W - 64, H - y0 - 150, 34); c.fillStyle = '#fff'; c.fill();
    c.font = '64px system-ui,"Apple Color Emoji","Noto Color Emoji",sans-serif'; c.textAlign = 'center'; c.fillText(sh.ik, W / 2, y0 + 92);
    sar(c, sh.bas, W / 2, y0 + 160, W - 120, 40, 48, renk, 900);
    sar(c, sh.yazi, W / 2, y0 + 240, W - 130, 36, 48, '#0f172a', 700);
    var kart = [['İLERİ', 'yukarı', '#16a34a', '↑'], ['GERİ', 'aşağı', '#dc2626', '↓'], ['SOL', '', '#facc15', '←'], ['SAĞ', '', '#2563eb', '→'], ['BAŞLAT', '', '#f97316', '▶']], kw = 104, ky = H - 150 - 170;
    kart.forEach(function (q, k) { var kx = W / 2 - (5 * kw + 4 * 12) / 2 + k * (kw + 12), sal = Math.sin(t * 2 + k) * 4; c.beginPath(); c.roundRect(kx, ky + sal, kw, kw, 18); c.fillStyle = q[2]; c.fill(); c.fillStyle = k === 2 ? '#1e293b' : '#fff'; c.font = '900 52px system-ui,sans-serif'; c.textAlign = 'center'; c.fillText(q[3], kx + kw / 2, ky + 64 + sal); c.fillStyle = '#0f172a'; c.font = '900 22px system-ui,sans-serif'; c.fillText(q[0], kx + kw / 2, ky + kw + 30); if (q[1]) { c.font = '700 18px system-ui,sans-serif'; c.fillStyle = '#475569'; c.fillText('(' + q[1] + ')', kx + kw / 2, ky + kw + 52); } });
    c.globalAlpha = 1;
    for (var k2 = 0; k2 < n; k2++) { c.fillStyle = k2 <= i ? '#facc15' : '#ffffff55'; c.beginPath(); c.arc(W / 2 - (n - 1) * 18 + k2 * 36, H - 96, 9, 0, 7); c.fill(); }
    c.fillStyle = '#fff'; c.font = '700 24px system-ui,sans-serif'; c.fillText('Konu ' + h.no + ' · ' + h.ad, W / 2, H - 50); c.font = '600 18px system-ui,sans-serif'; c.fillStyle = '#ffffffb3'; c.fillText('🎙️ Metin: Barış Öğretmen · Ses: yapay zekâ', W / 2, H - 22);
  }
  function pcmBuffer(ac, b64, hz) {
    var bin = atob(b64), n = bin.length >> 1, buf = ac.createBuffer(1, n, hz), ch = buf.getChannelData(0);
    for (var i = 0; i < n; i++) { var v = bin.charCodeAt(2 * i) | (bin.charCodeAt(2 * i + 1) << 8); if (v >= 32768) v -= 65536; ch[i] = v / 32768; }
    return buf;
  }
  function mimeSec() { var L = ['video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4', 'video/webm;codecs=vp9,opus', 'video/webm']; for (var i = 0; i < L.length; i++) if (w.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(L[i])) return L[i]; return ''; }

  /* uret(h, {renk, durum(fn), tuval}) → {blob, mime, sure, sesli} */
  async function uret(h, o) {
    o = o || {}; var dur = o.durum || function () { }, renk = o.renk || '#2563eb';
    var S = sahneler(h), W = 720, H = 1280; // dikey video
    var cv = o.tuval || document.createElement('canvas'); cv.width = W; cv.height = H; var c = cv.getContext('2d');
    if (!c.roundRect) c.roundRect = function (x, y, w2, h2, r) { this.moveTo(x + r, y); this.arcTo(x + w2, y, x + w2, y + h2, r); this.arcTo(x + w2, y + h2, x, y + h2, r); this.arcTo(x, y + h2, x, y, r); this.arcTo(x, y, x + w2, y, r); this.closePath(); };
    var ac = new (w.AudioContext || w.webkitAudioContext)(); try { await ac.resume(); } catch (e) { }
    var dest = ac.createMediaStreamDestination(), bufs = [], sesli = true;
    for (var i = 0; i < S.length; i++) {
      dur('🎙️ Ses hazırlanıyor (' + (i + 1) + '/' + S.length + ')…');
      try { var a = await w.KASA.ses(S[i].ses, 'Charon'); bufs.push(pcmBuffer(ac, a.pcm, a.hz)); } catch (e) { sesli = false; break; }
    }
    if (!sesli) { bufs = S.map(function (s) { return ac.createBuffer(1, Math.round(ac.sampleRate * Math.max(5, s.yazi.length / 14)), ac.sampleRate); }); }
    var ara = .6, sureler = bufs.map(function (b) { return b.duration + ara; }), top = sureler.reduce(function (a2, b) { return a2 + b; }, 0) + .8;
    var mime = mimeSec(); if (!mime || !cv.captureStream) throw new Error('Bu tarayıcı video kaydedemiyor. Bilgisayarda Chrome ile deneyin.');
    var st = cv.captureStream(30); dest.stream.getAudioTracks().forEach(function (t) { st.addTrack(t); });
    var rec = new MediaRecorder(st, { mimeType: mime, videoBitsPerSecond: 900000, audioBitsPerSecond: 64000 }), parca = [];
    rec.ondataavailable = function (e) { if (e.data && e.data.size) parca.push(e.data); };
    var bitti = new Promise(function (res) { rec.onstop = res; });
    // sesleri sırayla zamanla
    var t0 = ac.currentTime + .4, t = t0;
    bufs.forEach(function (b, k) { var s = ac.createBufferSource(); s.buffer = b; s.connect(dest); if (o.duyulsun) s.connect(ac.destination); s.start(t); t += sureler[k]; });
    rec.start(250); var bas = performance.now();
    await new Promise(function (res) {
      (function ciz() {
        var gec = (performance.now() - bas) / 1000 - .4, i2 = 0, acc = 0;
        while (i2 < S.length - 1 && gec > acc + sureler[i2]) { acc += sureler[i2]; i2++; }
        cerceve(c, W, H, S[i2], i2, S.length, Math.max(0, gec - acc), Math.max(0, gec), renk, h);
        dur('🎬 Kaydediliyor… ' + Math.max(0, Math.min(100, Math.round(gec / top * 100))) + '%');
        if (gec < top) requestAnimationFrame(ciz); else res();
      })();
    });
    rec.stop(); await bitti; try { ac.close(); } catch (e) { }
    var blob = new Blob(parca, { type: mime.split(';')[0] });
    return { blob: blob, mime: mime.split(';')[0], sure: Math.round(top), sesli: sesli };
  }
  /* yukle(db, blob, meta) → id  (Firestore site_ayarlari/anaokulu_video_{id}_{i}) */
  async function yukle(db, vid, ilerle) {
    var b64 = await new Promise(function (res, rej) { var r = new FileReader(); r.onload = function () { res(String(r.result).split(',')[1]); }; r.onerror = rej; r.readAsDataURL(vid.blob); });
    var P = 900000, n = Math.ceil(b64.length / P); if (n > 40) throw new Error('Video çok büyük');
    var id = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    for (var i = 0; i < n; i++) { await db.collection('site_ayarlari').doc('anaokulu_video_' + id + '_' + i).set({ data: b64.slice(i * P, (i + 1) * P), ts: Date.now() }); if (ilerle) ilerle(Math.round((i + 1) / n * 100)); }
    return { id: id, parca: n, mime: vid.mime, sure: vid.sure, boyut: vid.blob.size, ts: Date.now(), sesli: !!vid.sesli };
  }
  w.SOZUN_OZU = { uret: uret, yukle: yukle, sahneler: sahneler };
})(window);

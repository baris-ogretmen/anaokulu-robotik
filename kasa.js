/* Anaokulu Robotik ve Kodlama · baris-kasa bağlantısı (Sürüm 6)
   Bildirim: /abone (kayıt) · /olay (anında gönder, şifresiz) · /hatirlatma/kaydet (haftalık, kasa şifresiyle)
   Ses: /g/... Gemini TTS ("Charon")  ·  Sözün Özü videosu: Firestore site_ayarlari/anaokulu_video_N_i parçaları */
(function (w) {
  'use strict';
  var K = {
    URL: 'https://baris-kasa.barilkay466.workers.dev', UYG: 'anaokulu',
    VAPID: 'BIXVUEpl8HJuKI61AtSnjS3WTdVvW7-TZeCZUTwJyw1Gd5hxFrUMvt95U_LHmEplAhaf9hqF0tS7zX3JRAcUfEk'
  };
  function ls(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }
  K.url = function () { var u = String(ls('ar_kasa_url') || '').trim(); if (!/^https:\/\/[^\s@\/]+\.[^\s@]+/.test(u)) { if (u) ls('ar_kasa_url', null); u = K.URL; } return u.replace(/\/+$/, ''); }; /* Sürüm 10: iPhone e-postayı adres kutusuna yazarsa yok sayılır */
  K.cihaz = (function () { var i = ls('ar_cihaz'); if (!i) { i = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); ls('ar_cihaz', i); } return i; })();
  K.post = async function (yol, govde) {
    var r = await fetch(K.url() + yol, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(govde) });
    var j = {}; try { j = await r.json(); } catch (e) { }
    if (!r.ok || j.ok === false || j.hata || j.error) throw new Error(j.hata || j.error || j.mesaj || ('Kasa yanıtı ' + r.status));
    return j;
  };
  /* ---- bildirim aboneliği ---- */
  var ua = navigator.userAgent || '', ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var tek = (w.matchMedia && w.matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true;
  K.destek = function () {
    if (location.protocol !== 'https:' && location.hostname !== 'localhost') return 'https';
    if (!('serviceWorker' in navigator) || !('PushManager' in w) || !('Notification' in w)) return ios && !tek ? 'ios-ekle' : 'yok';
    return '';
  };
  K.durum = function () { var d = K.destek(); if (d) return d; if (Notification.permission === 'denied') return 'red'; return (Notification.permission === 'granted' && ls('ar_push_on')) ? 'acik' : 'kapali'; };
  function b64(s) { var p = '='.repeat((4 - s.length % 4) % 4), b = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from(b, function (c) { return c.charCodeAt(0); }); }
  async function kayit() { var r = await navigator.serviceWorker.getRegistration('./'); if (!r) r = await navigator.serviceWorker.register('sw.js', { scope: './' }); if (!r.active) await navigator.serviceWorker.ready; return r; }
  K.ac = async function (okul, rol) {
    var d = K.destek(); if (d) throw new Error(d === 'ios-ekle' ? 'iPhone\'da önce uygulamayı ana ekrana ekleyin, sonra ana ekrandaki simgeden açın.' : 'Bu tarayıcı bildirim desteklemiyor.');
    var p = await Notification.requestPermission(); if (p !== 'granted') throw new Error('Bildirim izni verilmedi. Telefon Ayarları → Bildirimler\'den açabilirsiniz.');
    var r = await kayit(), s = await r.pushManager.getSubscription();
    if (!s) s = await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(K.VAPID) });
    var j = s.toJSON();
    await K.post('/abone', { s: { endpoint: j.endpoint, keys: j.keys }, rol: rol || 'veli', ogrId: K.cihaz, sinif: okul, sube: rol || 'veli', ad: '', uyg: K.UYG });
    ls('ar_push_on', true); ls('ar_push_t', Date.now()); ls('ar_push_okul', okul); return true;
  };
  K.kapat = async function () { try { var r = await navigator.serviceWorker.getRegistration('./'), s = r && await r.pushManager.getSubscription(); if (s) await s.unsubscribe(); } catch (e) { } ls('ar_push_on', false); };
  /* Haftada bir aboneliği tazele (okul değiştiyse de) */
  K.tazele = function (okul, rol) { try { if (K.durum() !== 'acik') return; if (Date.now() - (ls('ar_push_t') || 0) > 7 * 864e5 || ls('ar_push_okul') !== okul) K.ac(okul, rol).catch(function () { }); } catch (e) { } };
  /* ---- anında bildirim (okulun bütün kayıtlı cihazları) ---- */
  K.olay = async function (hedef, veri) {
    var g = { hedef: Object.assign({ uyg: K.UYG }, hedef), veri: veri };
    var r = await fetch(K.url() + '/olay', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(g) });
    var j = {}; try { j = await r.json(); } catch (e) { } if (!r.ok || j.ok === false || j.hata || j.error) throw new Error(j.hata || j.error || ('Kasa yanıtı ' + r.status)); return j;
  };
  K.aboneDurum = async function () { return K.post('/abone/durum', { endpoint: '', uyg: K.UYG }); };
  /* ---- haftalık hatırlatmalar (yalnız Barış · kasa şifresi) ---- */
  K.hatirlatmaKaydet = function (sifre, liste) { return K.post('/hatirlatma/kaydet', { sifre: sifre, uyg: K.UYG, liste: liste }); };
  K.hatirlatmaListe = async function (sifre) { var j = await K.post('/hatirlatma/liste', { sifre: sifre, uyg: K.UYG }); return Array.isArray(j) ? j : (j.liste || j.hatirlatmalar || []); };
  /* ---- Gemini TTS (Charon) ---- */
  K.ses = async function (metin, ses) {
    var govde = JSON.stringify({ contents: [{ parts: [{ text: 'Read the following Turkish text aloud as a warm, friendly male teacher speaking to parents of young children, at a natural calm pace with correct Turkish pronunciation. Read only the text itself:\n\n' + metin }] }], generationConfig: { responseModalities: ['AUDIO'], speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName: ses || 'Charon' } } } } });
    var hata;
    for (var m of ['gemini-2.5-flash-preview-tts', 'gemini-2.5-pro-preview-tts']) {
      try {
        var ctl = new AbortController(), zt = setTimeout(function () { ctl.abort(); }, 32000);
        var r = await fetch(K.url() + '/g/v1beta/models/' + m + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: govde, signal: ctl.signal }); clearTimeout(zt);
        var j = await r.json().catch(function () { return {}; }), c = j && j.candidates && j.candidates[0], p = c && c.content && (c.content.parts || []).find(function (x) { return x.inlineData && x.inlineData.data; });
        if (!p) { hata = new Error((j.error && j.error.message) || j.hata || ('yanıt ' + r.status)); continue; }
        var hz = +(((p.inlineData.mimeType || '').match(/rate=(\d+)/) || [])[1] || 24000);
        return { pcm: p.inlineData.data, hz: hz };
      } catch (e) { hata = e; }
    }
    throw hata || new Error('ses alınamadı');
  };
  /* ---- Sözün Özü videosu: Firestore parçalarını oku (veli/müdire) ---- */
  var VCACHE = {};
  K.videoURL = async function (meta, FB) {
    if (!meta || !meta.id || !meta.parca) throw new Error('video yok');
    if (VCACHE[meta.id]) return VCACHE[meta.id];
    try { var c = await caches.open('ar-video'); var h = await c.match('v/' + meta.id); if (h) { var u0 = URL.createObjectURL(await h.blob()); VCACHE[meta.id] = u0; return u0; } } catch (e) { }
    var parca = [];
    for (var i = 0; i < meta.parca; i++) {
      var r = await fetch('https://firestore.googleapis.com/v1/projects/' + FB.projectId + '/databases/(default)/documents/site_ayarlari/anaokulu_video_' + meta.id + '_' + i + '?key=' + FB.apiKey);
      if (!r.ok) throw new Error('video parçası okunamadı');
      var d = await r.json(); parca.push(((d.fields || {}).data || {}).stringValue || '');
    }
    var bin = atob(parca.join('')), arr = new Uint8Array(bin.length); for (var k = 0; k < bin.length; k++) arr[k] = bin.charCodeAt(k);
    var blob = new Blob([arr], { type: meta.mime || 'video/mp4' });
    try { var c2 = await caches.open('ar-video'); await c2.put('v/' + meta.id, new Response(blob, { headers: { 'Content-Type': blob.type } })); } catch (e) { }
    var u = URL.createObjectURL(blob); VCACHE[meta.id] = u; return u;
  };
  w.KASA = K;
})(window);

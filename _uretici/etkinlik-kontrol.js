/* Sürüm 18 · ChatGPT'den gelen dijital etkinlik dosyasını yüklemeden önce denetler.
   Kullanım: node _uretici/etkinlik-kontrol.js gelen.html   → sorun yoksa "TEMİZ" ve konu no.
   Geçerse: e/N.html olarak kopyala, e/liste.json'a {"N":{"ad":"…","surum":1,"tarih":"YYYY-MM-DD"}} ekle, commit. */
'use strict';
const fs = require('fs');
const f = process.argv[2]; const s = fs.readFileSync(f, 'utf8'); const H = [];
const no = +((s.match(/<meta\s+name="konu"\s+content="(\d+)"/) || [])[1] || 0);
if (!(no >= 1 && no <= 38)) H.push('meta konu yok/yanlış');
if (s.length > 260 * 1024) H.push('dosya 250 KB üstü: ' + Math.round(s.length / 1024));
['s2', 's3', 's4', 's5', 's6'].forEach(i => { if (!new RegExp('id=["\']' + i + '["\']').test(s)) H.push('id="' + i + '" yok'); });
if (/<(script|link|img|iframe|audio|video|source)[^>]+(src|href)=["']https?:/i.test(s)) H.push('dış kaynak (CDN/resim/font) var');
if (/@import|url\(\s*["']?https?:/i.test(s)) H.push('CSS içinde dış adres');
if (/\b(fetch|XMLHttpRequest|sendBeacon|WebSocket|navigator\.geolocation|getUserMedia)\b/.test(s)) H.push('ağ/izin isteyen kod (fetch, XHR, kamera…)');
if (/\b(alert|confirm|prompt)\s*\(/.test(s)) H.push('alert/confirm/prompt var');
if (/<a\s[^>]*href=["']https?:\/\/(?!baris-ogretmen\.github\.io)/i.test(s)) H.push('izin dışı dış bağlantı');
if (/(ScratchJr|Scratch) ?(kedi|cat)|zekâsını artır|zekasını artır|garanti/i.test(s)) H.push('yasak ifade');
if (!/speechSynthesis/.test(s)) H.push('sesli yönerge yok (uyarı)');
if (!/İLERİ \(yukarı\)/.test(s)) H.push('"İLERİ (yukarı)" yazısı yok (uyarı)');
console.log(JSON.stringify({ konu: no, kb: Math.round(s.length / 1024), sorunlar: H }, null, 1));
console.log(H.filter(x => !/uyarı/.test(x)).length ? 'SORUNLU' : 'TEMİZ');

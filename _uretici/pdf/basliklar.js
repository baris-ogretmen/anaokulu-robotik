/* Sürüm 16: konular/kNN.js sayfa adlarını ortak.js'deki PDF_KONU'ya yazar. node basliklar.js */
'use strict';
const fs = require('fs'), path = require('path');
const { KONULAR } = require('./konular');
const out = {};
KONULAR.forEach(k => { const d = path.join(__dirname, 'konular', 'k' + String(k.no).padStart(2, '0') + '.js'); if (!fs.existsSync(d)) return; const m = require(d); out[k.no] = m.sayfalar.map(s => [s.emoji, typeof s.baslik === 'function' ? s.baslik(k) : s.baslik]); });
const f = path.join(__dirname, '..', '..', 'ortak.js'); let s = fs.readFileSync(f, 'utf8');
s = s.replace(/\/\*PDF_KONU_BASLA\*\/[\s\S]*?\/\*PDF_KONU_BIT\*\//, '/*PDF_KONU_BASLA*/const PDF_KONU=' + JSON.stringify(out) + ';/*PDF_KONU_BIT*/');
fs.writeFileSync(f, s); console.log('PDF_KONU:', Object.keys(out).length, 'konu');

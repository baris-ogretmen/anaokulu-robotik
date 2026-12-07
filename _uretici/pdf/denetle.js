/* Sürüm 16 · Konu modülü denetimi: node denetle.js [7]  (sayı yoksa hepsi + konular arası tekrar kontrolü)
   Kurallar: 5 sayfa, her sayfada 3-4-5-6 yaş, yönerge ≤105, veli notu ≤150, başlıklar ve yönergeler bütün yılda tek,
   İLERİ yazan yerde (yukarı), GERİ yazan yerde (aşağı), svg 172×44, abartı/vaat sözcükleri yok. */
'use strict';
const fs = require('fs'), path = require('path');
const C = require('./core');
const { KONULAR, yasKomut } = require('./konular');
const YASAK = [/zek[âa]s[ıi]n[ıi] (art|geli)/i, /\b(garanti|mucize|dahi yapar|kat art)/i, /\bİngilizce\b/];
function modul(no) { const d = path.join(__dirname, 'konular', 'k' + String(no).padStart(2, '0') + '.js'); if (!fs.existsSync(d)) return null; delete require.cache[require.resolve(d)]; return require(d); }
function denetle(no, toplu) {
  const k = KONULAR[no - 1], m = modul(no), h = [];
  if (!m) return { no, yok: true, hatalar: ['konular/k' + String(no).padStart(2, '0') + '.js yok'] };
  if (!Array.isArray(m.sayfalar) || m.sayfalar.length !== 5) h.push('tam 5 sayfa olmalı');
  if (!m.kopru || m.kopru.length > 190) h.push('kopru (öğrenme zinciri) 1–190 karakter olmalı');
  (m.sayfalar || []).forEach((s, i) => {
    const sn = i + 2, bas = typeof s.baslik === 'function' ? s.baslik(k) : s.baslik;
    if (!bas || !s.emoji || !s.kisa) h.push(`s${sn}: baslik/emoji/kisa eksik`);
    if (bas && bas.length > 26) h.push(`s${sn}: başlık uzun (${bas.length}>26)`);
    if (s.kisa && s.kisa.length > 28) h.push(`s${sn}: kisa uzun`);
    let bantlar;
    try { bantlar = s.olustur(k, { C, r: C.rng(no * 1009 + sn * 97 + 7), yasKomut: y => yasKomut(k, y), KONULAR }); } catch (e) { h.push(`s${sn}: olustur hata: ${e.message}`); return; }
    const yaslar = (bantlar || []).map(b => b.yas).join(',');
    if (yaslar !== '3,4,5,6') h.push(`s${sn}: yaş bantları 3,4,5,6 olmalı (${yaslar})`);
    (bantlar || []).forEach(b => {
      const t = `s${sn} ${b.yas} yaş`;
      if (!b.yonerge || b.yonerge.length > 105) h.push(`${t}: yönerge 1–105 (${(b.yonerge || '').length})`);
      if (!b.veliNotu || b.veliNotu.length > 150) h.push(`${t}: veli notu 1–150 (${(b.veliNotu || '').length})`);
      if (!b.beceri || b.beceri.length > 30) h.push(`${t}: beceri etiketi 1–30`);
      if (!/viewBox="0 0 172 44"/.test(b.icerik || '')) h.push(`${t}: içerik C.svg(172,44,…) olmalı`);
      [b.yonerge, b.veliNotu].forEach(x => {
        if (!x) return;
        if (/İLERİ/.test(x) && !/yukarı/.test(x)) h.push(`${t}: "İLERİ" yanında (yukarı) yok`);
        if (/GERİ/.test(x) && !/aşağı/.test(x)) h.push(`${t}: "GERİ" yanında (aşağı) yok`);
        YASAK.forEach(re => { if (re.test(x)) h.push(`${t}: abartı/vaat sözcüğü: ${x}`); });
      });
      if (toplu) toplu.push({ no, sn, yas: b.yas, yonerge: b.yonerge, baslik: bas });
    });
  });
  return { no, hatalar: h };
}
if (require.main === module) {
  const arg = process.argv[2];
  if (arg) { const s = denetle(parseInt(arg)); console.log(JSON.stringify(s, null, 1)); process.exit(s.hatalar.length ? 1 : 0); }
  const toplu = [], sonuc = KONULAR.map(k => denetle(k.no, toplu));
  const bas = {}, yon = {};
  toplu.forEach(x => { if (x.yas === 3) (bas[x.baslik.toLocaleLowerCase('tr')] = bas[x.baslik.toLocaleLowerCase('tr')] || []).push(x.no + '/s' + x.sn); const y = (x.yonerge || '').toLocaleLowerCase('tr').replace(/[^a-zçğıöşü ]/g, '').trim(); (yon[y] = yon[y] || []).push(`${x.no}/s${x.sn}/${x.yas}`); });
  const tekrar = Object.entries(bas).filter(([, v]) => v.length > 1).map(([b, v]) => `başlık tekrar: "${b}" → ${v.join(', ')}`)
    .concat(Object.entries(yon).filter(([, v]) => v.length > 1).map(([b, v]) => `yönerge tekrar: "${b}" → ${v.join(', ')}`));
  const eksik = sonuc.filter(s => s.yok).map(s => s.no), hatali = sonuc.filter(s => !s.yok && s.hatalar.length);
  console.log(JSON.stringify({ hazir: sonuc.filter(s => !s.yok && !s.hatalar.length).map(s => s.no), eksik, hatali, tekrar }, null, 1));
}
module.exports = { denetle };

/* QR → bu konunun oyunu. Barış panelden değiştirebilir (bulut: oyun.{konu}) */
(async function(){const n=window.KONU,h=HAFTALAR[n-1];const dflt=h?oyunLink(h.o[0]).replace(/^(?!https?:)/,'../'):'../index.html';
 const hepsi=h?h.o.map(k=>[OYUNLAR[k][0]+' '+OYUNLAR[k][1],oyunLink(k).replace(/^(?!https?:)/,'../')]):[];
 hepsi.push(['🧭 Yön Ustası','../yon-ustasi.html'],['🤖 Robotun Yolu','../robot-yolu.html'],['📲 QR görevleri','../gorev.html']);
 const app=document.getElementById('app');
 function ciz(hedef){app.innerHTML=`<div class="kart" style="text-align:center"><div style="font-size:52px">🎮</div><h2>${h?esc(h.ad):'Oyunlar'}</h2><p class="ip">Bu haftanın oyunu açılıyor…</p><a class="btn t" style="justify-content:center;width:100%" href="${esc(hedef)}">▶ Oyunu aç</a><h3 style="margin-top:18px">Diğer oyunlar</h3><div class="oyunlar">${hepsi.map(([t,u])=>`<a href="${esc(u)}">${esc(t)}</a>`).join('')}</div><p class="ip" style="margin-top:14px">Barış Öğretmen · baris-ogretmen.github.io/site-1</p></div>`}
 let hedef=dflt;try{const b=await Promise.race([bulutOku(),new Promise(r=>setTimeout(()=>r(null),3500))]);if(b&&b.oyun&&b.oyun[n])hedef=b.oyun[n]}catch(e){}
 ciz(hedef);setTimeout(()=>location.href=hedef,1200)})();

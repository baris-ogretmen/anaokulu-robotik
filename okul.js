/* Okul sayfası (veli görünümü) · Sürüm 1 */
(async function(){
const ok=window.OKUL,O=OKULLAR[ok];document.title=O.ad+' · Robotik ve Kodlama · Barış Öğretmen';
const P=new URLSearchParams(location.search);let hp=parseInt(P.get('h'),10);hp=(hp>=1)?Math.min(hp,HAFTALAR.length):0;
const app=document.getElementById('app');
function ciz(yayin){
 const yay=new Set(Object.keys(yayin||{}).map(n=>+n-1));
 if(hp)for(let i=0;i<hp&&i<HAFTALAR.length;i++)yay.add(i);
 const liste=[...yay].filter(i=>i>=0&&i<HAFTALAR.length).sort((a,b)=>a-b);
 const sec=hp?hp-1:(liste.length?liste[liste.length-1]:-1);
 const renk='<div class="renk"><i style="background:var(--y)"></i><i style="background:var(--k)"></i><i style="background:var(--s)"></i><i style="background:var(--m)"></i><i style="background:var(--t)"></i></div>';
 let s=`<div class="hero"><div class="ust"><img src="${O.logo}" alt="${esc(O.ad)} amblemi"><div><h1>${esc(O.ad)}</h1><p>🤖 Robotik ve Kodlama · <b>Barış Öğretmen</b></p><p style="font-size:13px">📍 ${esc(O.yer)}</p></div></div>${renk}<div class="alt"><a class="btn ig" href="https://instagram.com/${O.ig}" target="_blank" rel="noopener">📸 @${O.ig}</a>${O.web?`<a class="btn g" href="${O.web}" target="_blank" rel="noopener">🌐 Okulun sitesi</a>`:''}<a class="btn y" href="#iletisim">💬 Barış Öğretmen</a></div></div>`;
 if(sec>=0){const h=HAFTALAR[sec],dc=DONEM[h.d];
  s+=`<div class="hk"><div class="hb" style="background:linear-gradient(135deg,${dc[1]},#1d4ed8)"><span class="et">${sec===liste[liste.length-1]&&!hp?'⭐ Bu hafta · ':''}${sec+1}. hafta · ${haftaAraligi(sec)}</span><h2>${esc(h.ad)}</h2><div style="opacity:.9;font-size:14px;margin-top:4px">${h.d}. dönem: ${dc[0]}</div></div><div class="hi">
  <div class="sat" style="--bg:#eff6ff;--c:#1d4ed8"><em>🧩</em><div><b>Derste</b>${esc(h.ne)}</div></div>
  <div class="sat" style="--bg:#f0fdf4;--c:#15803d"><em>🎯</em><div><b>Kazanım</b>${esc(h.kaz)}</div></div>
  <div class="sat" style="--bg:#fff7ed;--c:#c2410c"><em>🏠</em><div><b>Evde 5 dakika</b>${esc(h.ev)}</div></div>
  <div class="btnsira"><a class="btn t" href="${pdfLink(ok,sec)}" target="_blank" rel="noopener">📄 Haftanın PDF'i (bülten + evde etkinlik)</a></div>
  <h3 style="margin:16px 0 8px">🎮 Bu haftanın oyunları <span class="ip" style="font-weight:400">(bir büyükle, 10–15 dk)</span></h3><div class="oyunlar">${h.o.map(k=>`<a href="${oyunLink(k)}" target="_blank" rel="noopener"><span>${OYUNLAR[k][0]}</span>${OYUNLAR[k][1]}</a>`).join('')}</div></div></div>`}
 else{const d=new Date(HAFTALAR[0].t+'T12:00');s+=`<div class="hk"><div class="hb" style="background:linear-gradient(135deg,#16a34a,#2563eb)"><span class="et">🚀 Çok yakında</span><h2>Robotik ve Kodlama derslerimiz başlıyor!</h2><div style="opacity:.9">İlk haftamız: ${tarihYaz(d)} haftası · ${esc(HAFTALAR[0].ad)}</div></div><div class="hi"><p>Her hafta işlediğimiz konuyu, kazanımı, evde 5 dakikalık oyunu ve haftanın PDF'ini bu sayfada bulacaksınız.</p></div></div>`}
 if(liste.length>1||(liste.length===1&&sec!==liste[0])){s+=`<div class="kart"><h2>📚 İşlediğimiz haftalar</h2><div class="gecmis">${liste.slice().reverse().map(i=>{const h=HAFTALAR[i];return `<a class="gk" style="--c:${DONEM[h.d][1]}" href="?h=${i+1}"><small>${i+1}. hafta · ${haftaAraligi(i)}</small><b>${esc(h.ad)}</b><small>📄 PDF · 🎮 oyunlar ›</small></a>`}).join('')}</div></div>`}
 s+=`<div class="kart"><h2>🤖 Neden Robotik ve Kodlama?</h2><p style="margin-top:0">Okul öncesinde kodlama; ekran başında oturmak değil, <b>oyunla, hareketle ve robotla düşünmeyi öğrenmektir</b>. Derslerimizde şu becerileri birlikte çalışıyoruz:</p><div class="neden">
 <div style="--bg:#f0fdf4;--c:#86efac"><em>🧭</em><b>Yön ve uzam dili</b>İLERİ (yukarı), GERİ (aşağı), sağ, sol; "önünde, arkasında, yanında" kavramları.</div>
 <div style="--bg:#eff6ff;--c:#93c5fd"><em>🧩</em><b>Sıralama ve plan</b>Bir işi adım adım düşünmek: önce, sonra, en son. Kodlamanın temeli budur.</div>
 <div style="--bg:#fff7ed;--c:#fdba74"><em>🔍</em><b>Hatayı bulup düzeltme</b>Robot yanlış yere gidince vazgeçmeden hangi adımın yanlış olduğunu bulmak.</div>
 <div style="--bg:#fdf2f8;--c:#f9a8d4"><em>🤝</em><b>Birlikte çalışma</b>Sırayla komut vermek, arkadaşını dinlemek, grupça çözüm bulmak.</div>
 <div style="--bg:#faf5ff;--c:#d8b4fe"><em>🗣️</em><b>Anlatma</b>Ne yaptığını ve nasıl düşündüğünü sözcüklerle anlatmak.</div>
 <div style="--bg:#fefce8;--c:#fde047"><em>🔢</em><b>Sayma ve tahmin</b>"Kaç adımda varır?" diye tahmin edip denemek.</div></div>
 <p class="ip" style="margin-bottom:0">Ekran kullanımı en az düzeydedir. Her çocuk kendi hızında ilerler; amaç yarışmak değil, merakla denemektir.</p></div>`;
 s+=`<div class="kart"><h2>🎨 Robotumuzun renkleri</h2><p style="margin-top:0">Derste kullandığımız <b>Tale-Bot</b> robotunun düğme renkleri. Evde ok kartı yaparken aynı renkleri kullanabilirsiniz:</p>${TUS_HTML}</div>`;
 s+=`<div class="kart"><h2>📅 Yıl boyunca</h2><div class="donem">${Object.keys(DONEM).map(d=>{const hs=HAFTALAR.map((x,i)=>[x,i]).filter(([x])=>x.d==d);return `<div style="--c:${DONEM[d][1]}"><b>${d}. ${DONEM[d][0]}</b> <span class="ip">${tarihYaz(new Date(hs[0][0].t+'T12:00'))} · ${hs.length} hafta</span><br>${hs.map(([x,i])=>yay.has(i)?`<a class="cip ok" href="?h=${i+1}">✅ ${esc(x.ad)}</a>`:`<span class="cip">${esc(x.ad)}</span>`).join('')}</div>`}).join('')}</div></div>`;
 s+=`<div class="kart"><h2>🎮 Bütün oyunlarımız</h2><div class="oyunlar">${Object.keys(OYUNLAR).map(k=>`<a href="${oyunLink(k)}" target="_blank" rel="noopener"><span>${OYUNLAR[k][0]}</span>${OYUNLAR[k][1]}</a>`).join('')}</div><p class="ip" style="margin-bottom:0">Ekran süresi kısa olsun (10–15 dk) ve bir büyükle birlikte oynansın.</p></div>`;
 s+=`<div class="kart" style="border:3px solid var(--mor);background:#eef2ff"><h2>🧠 Barış Öğretmen Asistanı</h2><p style="margin-top:0">Yapay zekâ destekli eğitim asistanı: çocuğunuzla ilgili gözlemlerinizi <b>öğrenme profiline</b> (ilgi, hazırbulunuşluk, tempo, destek düzeyi) çevirir, yaşına uygun etkinlik önerir.</p><a class="wa" style="background:var(--mor)" href="https://baris-ogretmen.github.io/asistan-m/" target="_blank" rel="noopener">Asistanı aç</a><p class="ip" style="margin:8px 0 0">İlk açılışta adınızı yazıp “Onay İste”ye dokunun; onay kodunuz WhatsApp'tan gelir. Yapay zekâ yanılabilir; önemli konularda öğretmeninize danışın.</p></div>`;
 s+=`<div class="kart" id="iletisim"><h2>💬 Barış Öğretmen</h2><p style="margin-top:0">Robotik-kodlama, satranç ve akıl-zekâ çalışmaları hakkında bilgi almak, çocuğunuzun derste neler yaptığını sormak için yazabilirsiniz.</p><a class="wa" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Merhaba Barış Öğretmen, '+O.ad+' velisiyim. Robotik ve kodlama dersi hakkında bilgi almak istiyorum.')}">WhatsApp · ${telYaz(WHATSAPP)}</a><div class="btnsira" style="justify-content:center"><a class="btn g" href="${SITE}" target="_blank" rel="noopener">🌐 baris-ogretmen.github.io/site-1</a></div></div>`;
 s+=`<div class="alt-not">${esc(O.ad)} · Robotik ve Kodlama · Barış Öğretmen<br>Bu sayfada çocuk adı veya fotoğrafı yer almaz.</div>`;
 app.innerHTML='<div class="w">'+s+'</div>';
}
ciz(null);
const y=await yayinOku();if(y&&y[ok])ciz(y[ok]);
})();

/* Okul sayfası (veli görünümü) · Sürüm 4 (uygulama katmanı bağlantısı) · Sürüm 2 — okul programı, numaralı bağlantılar, dinamik okullar */
(async function(){
const P=new URLSearchParams(location.search);
const ok=window.OKUL||(P.get('o')||'').toLowerCase().replace(/[^a-z0-9-]/g,'');
let hp=parseInt(P.get('h'),10);hp=(hp>=1&&hp<=HAFTALAR.length)?hp:0;
const app=document.getElementById('app');
const renk='<div class="renk"><i style="background:var(--y)"></i><i style="background:var(--k)"></i><i style="background:var(--s)"></i><i style="background:var(--m)"></i><i style="background:var(--t)"></i></div>';
let tahminiDis=new Set();const gunYaz=ts=>ts>1e11&&!tahminiDis.has(ts)?new Date(ts).toLocaleDateString('tr-TR',{day:'numeric',month:'long'}):'';
function ciz(bulut){
 let O=okulBilgi(ok,bulut);
 if(!O&&P.get('ad'))O={ad:P.get('ad'),kisa:P.get('ad'),ig:P.get('ig')||'',yer:P.get('yer')||'',web:'',logo:''};
 if(!O){app.innerHTML=`<div class="w"><div class="kart" style="text-align:center"><div style="font-size:48px">🤖</div><h2>${!ok?'Robotik ve Kodlama · Barış Öğretmen':bulut?'Bu okul bulunamadı':'Okul bilgisi yükleniyor…'}</h2><p class="ip">Linki Barış Öğretmen'in gönderdiği şekliyle açtığınızdan emin olun.</p>${(()=>{const L=Object.keys(OKULLAR).filter(k=>!OKULLAR[k].ornek).map(k=>[k,OKULLAR[k].ad]).concat(bulut&&bulut.okullar?Object.keys(bulut.okullar).filter(k=>!OKULLAR[k]).map(k=>[k,bulut.okullar[k].ad||k]):[]);return L.length?'<h3 style="margin:14px 0 6px">🏫 Okulunuzu seçin</h3><div class="btnsira" style="justify-content:center">'+L.map(([k,a])=>`<a class="btn g" href="${OKULLAR[k]?k+'.html':'okul.html?o='+encodeURIComponent(k)}${hp?(OKULLAR[k]?'?':'&')+'h='+hp:''}">${esc(a)}</a>`).join('')+'</div>':''})()}<a class="btn y" href="https://wa.me/${WHATSAPP}">💬 Barış Öğretmen</a></div></div>`;window.AR_DURUM={ok:'',O:null,liste:[],bulut:!!bulut};try{window.dispatchEvent(new CustomEvent('ar-ciz',{detail:window.AR_DURUM}))}catch(e){}return}
 document.title=O.ad+' · Robotik ve Kodlama · Barış Öğretmen';
 const pr=(bulut&&bulut.program&&bulut.program[ok])||programVarsayilan(ok);
 const once=(pr.once||[]).filter(n=>n>=1&&n<=28),sira=(pr.sira||[]).filter(n=>n>=1&&n<=28);
 let yay={};
 if(bulut&&bulut.yayin&&bulut.yayin[ok])Object.keys(bulut.yayin[ok]).forEach(n=>{if(+n>=1&&+n<=28)yay[+n]=bulut.yayin[ok][n]});
 if(O.ornek&&!Object.keys(yay).length)Object.assign(yay,ORNEK_YAYIN);
 once.forEach((n,i)=>{if(!yay[n])yay[n]=i+1});
 const tahmini=new Set();/* Sürüm 4: ?h ile açılan ama işlenmemiş derse tarih yazılmaz */
 if(hp&&!yay[hp]){const enSon=Math.max(1000,...Object.values(yay));if(bulut){yay[hp]=enSon+1;tahmini.add(hp)}else{const tum=once.concat(sira);const ix=tum.indexOf(hp);(ix>=0?tum.slice(0,ix+1):[hp]).filter(n=>!yay[n]).forEach((n,i)=>{yay[n]=enSon+1+i;tahmini.add(n)})}}
 tahminiDis=new Set([...tahmini].map(n=>yay[n]));
 const liste=Object.keys(yay).map(Number).sort((a,b)=>yay[a]-yay[b]);
 const sec=hp||(liste.length?liste[liste.length-1]:0);
 const ekler=(bulut&&bulut.ekler&&bulut.ekler[ok])||{};
 const sira_no=n=>liste.indexOf(n)+1;
 let s=(O.ornek?'<div class="uyari" style="background:#faf5ff;border-color:#d8b4fe">🎈 Bu bir <b>örnek okul</b> sayfasıdır: Barış Öğretmen\'in sistemi veliler için nasıl göründüğünü gösterir.</div>':'')+`<div class="hero"><div class="ust">${O.logo?`<img src="${esc(O.logo)}" alt="${esc(O.ad)} amblemi">`:'<div style="font-size:64px">🏫</div>'}<div><h1>${esc(O.ad)}</h1><p>🤖 Robotik ve Kodlama · <b>Barış Öğretmen</b></p>${O.yer?`<p style="font-size:13px">📍 ${esc(O.yer)}</p>`:''}</div></div>${renk}<div class="alt">${O.ig?`<a class="btn ig" href="https://instagram.com/${esc(O.ig)}" target="_blank" rel="noopener">📸 @${esc(O.ig)}</a>`:''}${O.web?`<a class="btn g" href="${esc(O.web)}" target="_blank" rel="noopener">${esc(O.webAd||'🌐 Okulun sitesi')}</a>`:''}<a class="btn y" href="#iletisim">💬 Barış Öğretmen</a></div></div>`;
 if(sec){const h=HAFTALAR[sec-1],dc=DONEM[h.d],no=sira_no(sec),tarih=gunYaz(yay[sec]),son=sec===liste[liste.length-1];
  s+=`<div class="hk" id="buhafta"><div class="hb" style="background:linear-gradient(135deg,${dc[1]},#1d4ed8)"><span class="et">${son&&!hp?'⭐ Son dersimiz · ':''}${no?no+'. ders':'Ders'}${tarih?' · '+tarih:''}</span><h2>${esc(h.ad)}</h2><div style="opacity:.9;font-size:14px;margin-top:4px">${h.d}. dönem: ${dc[0]} · Konu ${sec}</div></div><div class="hi">
  <div class="sat" style="--bg:#eff6ff;--c:#1d4ed8"><em>🧩</em><div><b>Derste</b>${esc(h.ne)}</div></div>
  <div class="sat" style="--bg:#f0fdf4;--c:#15803d"><em>🎯</em><div><b>Kazanım</b>${esc(h.kaz)}</div></div>
  <div class="sat" style="--bg:#fff7ed;--c:#c2410c"><em>🏠</em><div><b>Evde 5 dakika</b>${esc(h.ev)}</div></div>${(()=>{const nt=bulut&&bulut.notlar&&bulut.notlar[ok]&&bulut.notlar[ok][sec];return nt&&nt.t?`<div class="sat" style="--bg:#fdf4ff;--c:#a21caf"><em>💬</em><div><b>Barış Öğretmen'den not</b>${esc(nt.t)}</div></div>`:''})()}
  <h3 style="margin:16px 0 6px">📄 Dersin kitapçığı <span class="ip" style="font-weight:400">(6 sayfa · her sayfada 3, 4, 5 ve 6 yaş bölümleri)</span></h3><div class="onz">${PDF_SAYFA.map((x,j)=>`<a href="${pdfLink(ok,sec-1)}" target="_blank" rel="noopener"><img loading="lazy" src="${onizLink(ok,sec-1,j+1)}" alt="${x[1]}"><span>${x[0]} ${x[1]}</span></a>`).join('')}</div><a class="btn t" style="width:100%;justify-content:center" href="${pdfLink(ok,sec-1)}" target="_blank" rel="noopener">📥 Kitapçığı indir / yazdır</a><p class="ip" style="margin:8px 0 0">🖨️ Evde yazıcınız varsa A4 kâğıda yazdırın; çocuğunuz sayfaların üzerine yazıp çizebilir, boyayabilir.</p>
  <h3 style="margin:16px 0 8px">🔗 Bu dersin bağlantıları</h3>${dersListesiHTML(dersBaglantilari(ok,sec,ekler[sec]))}
  <p class="ip">Ekran süresi kısa olsun (10–15 dk) ve bir büyükle birlikte oynansın. Videoları izlemeden önce siz de göz atın.</p></div></div>`}
 else s+=`<div class="hk" id="buhafta"><div class="hb" style="background:linear-gradient(135deg,#16a34a,#2563eb)"><span class="et">🚀 Çok yakında</span><h2>Robotik ve Kodlama derslerimiz başlıyor!</h2></div><div class="hi"><p>İşlediğimiz her dersin konusunu, kazanımını, evde 5 dakikalık oyununu, PDF'ini ve bağlantılarını bu sayfada bulacaksınız.</p></div></div>`;
 if(liste.length>1){s+=`<div class="kart" id="dersler"><h2>📚 İşlediğimiz dersler</h2><div class="gecmis">${liste.slice().reverse().map(n=>{const h=HAFTALAR[n-1];return `<a class="gk" style="--c:${DONEM[h.d][1]}${n===sec?';background:#f8fafc':''}" href="?${window.OKUL?'':'o='+encodeURIComponent(ok)+'&'}h=${n}"><small>${sira_no(n)}. ders${gunYaz(yay[n])?' · '+gunYaz(yay[n]):''}</small><b>${esc(h.ad)}</b><small>📄 PDF · 🎮 oyunlar · 🔗 bağlantılar ›</small></a>`}).join('')}</div></div>`}
 s+=`<div class="kart"><h2>🤖 Neden Robotik ve Kodlama?</h2><p style="margin-top:0">Okul öncesinde kodlama; ekran başında oturmak değil, <b>oyunla, hareketle ve robotla düşünmeyi öğrenmektir</b>. Derslerimizde şu becerileri birlikte çalışıyoruz:</p><div class="neden">
 <div style="--bg:#f0fdf4;--c:#86efac"><em>🧭</em><b>Yön ve uzam dili</b>İLERİ (yukarı), GERİ (aşağı), sağ, sol; "önünde, arkasında, yanında" kavramları.</div>
 <div style="--bg:#eff6ff;--c:#93c5fd"><em>🧩</em><b>Sıralama ve plan</b>Bir işi adım adım düşünmek: önce, sonra, en son. Kodlamanın temeli budur.</div>
 <div style="--bg:#fff7ed;--c:#fdba74"><em>🔍</em><b>Hatayı bulup düzeltme</b>Robot yanlış yere gidince vazgeçmeden hangi adımın yanlış olduğunu bulmak.</div>
 <div style="--bg:#fdf2f8;--c:#f9a8d4"><em>🤝</em><b>Birlikte çalışma</b>Sırayla komut vermek, arkadaşını dinlemek, grupça çözüm bulmak.</div>
 <div style="--bg:#faf5ff;--c:#d8b4fe"><em>🗣️</em><b>Anlatma</b>Ne yaptığını ve nasıl düşündüğünü sözcüklerle anlatmak.</div>
 <div style="--bg:#fefce8;--c:#fde047"><em>🔢</em><b>Sayma ve tahmin</b>"Kaç adımda varır?" diye tahmin edip denemek.</div></div>
 <p class="ip" style="margin-bottom:0">Ekran kullanımı en az düzeydedir. Her çocuk kendi hızında ilerler; amaç yarışmak değil, merakla denemektir.</p></div>`;
 s+=`<div class="kart"><h2>🎨 Robotumuzun renkleri</h2><p style="margin-top:0">Derste kullandığımız <b>Tale-Bot</b> robotunun düğme renkleri. Evde ok kartı yaparken aynı renkleri kullanabilirsiniz:</p>${TUS_HTML}</div>`;
 const tum=once.concat(sira.filter(n=>!once.includes(n)));
 s+=`<div class="kart"><h2>📅 ${esc(O.kisa||O.ad)} programımız</h2><div class="donem">${tum.map((n,i)=>{const h=HAFTALAR[n-1],y=!!yay[n];return y?`<a class="cip ok" href="?${window.OKUL?'':'o='+encodeURIComponent(ok)+'&'}h=${n}">✅ ${esc(h.ad)}</a>`:`<span class="cip">${i+1}. ${esc(h.ad)}</span>`}).join('')}</div><p class="ip" style="margin-bottom:0">✅ işlediğimiz dersler · sıradaki dersler her sınıfın hızına göre değişebilir.</p></div>`;
 s+=`<div class="kart" id="oyunlar"><h2>🎮 Bütün oyunlarımız</h2><div class="oyunlar">${Object.keys(OYUNLAR).map(k=>`<a href="${oyunLink(k)}" target="_blank" rel="noopener"><span>${OYUNLAR[k][0]}</span>${OYUNLAR[k][1]}</a>`).join('')}<a href="yon-ustasi.html" target="_blank" rel="noopener"><span>🧭</span>Yön Ustası</a><a href="robot-yolu.html" target="_blank" rel="noopener"><span>🤖</span>Robotun Yolu</a><a href="gorev.html" target="_blank" rel="noopener"><span>📲</span>QR Görevleri</a></div><p class="ip" style="margin-bottom:0">Ekran süresi kısa olsun (10–15 dk) ve bir büyükle birlikte oynansın.</p></div>`;
 s+=`<div class="kart" style="border:3px solid var(--mor);background:#eef2ff"><h2>🧠 Barış Öğretmen Asistanı</h2><p style="margin-top:0">Yapay zekâ destekli eğitim asistanı: çocuğunuzla ilgili gözlemlerinizi <b>öğrenme profiline</b> (ilgi, hazırbulunuşluk, tempo, destek düzeyi) çevirir, yaşına uygun etkinlik önerir.</p><a class="wa" style="background:var(--mor)" href="https://baris-ogretmen.github.io/asistan-m/" target="_blank" rel="noopener">Asistanı aç</a><p class="ip" style="margin:8px 0 0">İlk açılışta adınızı yazıp “Onay İste”ye dokunun; onay kodunuz WhatsApp'tan gelir. Yapay zekâ yanılabilir; önemli konularda öğretmeninize danışın.</p></div>`;
 s+=`<div class="kart" id="iletisim"><h2>💬 Barış Öğretmen</h2><p style="margin-top:0">Robotik-kodlama, satranç ve akıl-zekâ çalışmaları hakkında bilgi almak, çocuğunuzun derste neler yaptığını sormak için yazabilirsiniz.</p><a class="wa" target="_blank" rel="noopener" href="https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Merhaba Barış Öğretmen, '+O.ad+' velisiyim. Robotik ve kodlama dersi hakkında bilgi almak istiyorum.')}">WhatsApp · ${telYaz(WHATSAPP)}</a><div class="btnsira" style="justify-content:center"><a class="btn g" href="${SITE}" target="_blank" rel="noopener">🌐 baris-ogretmen.github.io/site-1</a></div></div>`;
 s+=`<div class="alt-not">${esc(O.ad)} · Robotik ve Kodlama · Barış Öğretmen<br>Bu sayfada çocuk adı veya fotoğrafı yer almaz.</div>`;
 app.innerHTML='<div class="w">'+s+'</div>';
 /* Sürüm 4: uygulama katmanına (uygulama.js) durum bildir */
 window.AR_DURUM={ok,O,liste,yay,sec,hp,bulut:!!bulut,video:(bulut&&bulut.video)||{}};try{window.dispatchEvent(new CustomEvent('ar-ciz',{detail:window.AR_DURUM}))}catch(e){}
}
app.innerHTML='<div class="w"><div class="kart" style="text-align:center;padding:40px 16px"><div style="font-size:44px">🤖</div><p class="ip">Yükleniyor…</p></div></div>';
window.AR_YENILE=async function(){const b2=await bulutOku();if(b2)ciz(b2);return !!b2};
const b=await Promise.race([bulutOku(),new Promise(r=>setTimeout(()=>r('zaman'),6000))]);if(b&&b!=='zaman')ciz(b);else{ciz(null);if(ok&&!OKULLAR[ok]&&!P.get('ad')&&app.querySelector('h2'))app.querySelector('h2').textContent='Bağlantı kurulamadı, lütfen sayfayı yenileyin'}
})();

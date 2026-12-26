/* Kıvıl · Uçan Adalar — ders içeriği. Konular dersler.json'dan (Barış Öğretmen'in anaokulu programı) gelir; burada her dersin macerası var. */
const V=(()=>{
'use strict';
const OK={ileri:'İLERİ, yani yukarı',geri:'GERİ, yani aşağı',sol:'SOL',sag:'SAĞ',zipla:'ZIPLA',don:'DÖN',alkis:'ALKIŞ',dur:'DUR',dsol:'SOLA DÖN',dsag:'SAĞA DÖN',baslat:'BAŞLAT'};
/* görsel dili: emoji | ok:ileri | ok:ileri,sag | n:3:👣 | kez:3:ileri | sekil:kare | renk:#hex | blok:3 (kat) | yol:acik / yol:kapali | isik:kirmizi | bayrak */
const s2=(soz,d,y,o)=>Object.assign({soz,d:Array.isArray(d)?d:[d],y:Array.isArray(y)?y:[y]},o);
/* ---- koşudaki soru kapıları: (yaş 0-2, r) → {soz, d:doğru görsel, y:yanlış görsel, goster?, solsag?} ---- */
const cift=(liste)=>(yas,r,sira)=>{const q=liste[sira%liste.length];return s2(q[0],q[1],q[2],{goster:q[3]});};
const SIRALAMA={
 dis:['Diş fırçalama',[['🪥','fırçayı al'],['🧴','macun sür'],['😁','fırçala'],['🚰','ağzını çalkala']]],
 el:['El yıkama',[['🚰','suyu aç'],['🧼','sabunla'],['👐','ovala'],['🧻','kurula']]],
 cicek:['Çiçek yetiştirme',[['🪴','saksıyı al'],['🌱','tohumu ek'],['💧','sula'],['🌼','çiçek açtı']]],
 giyin:['Dışarı çıkma',[['🧦','çorabı giy'],['👟','ayakkabıyı giy'],['🚪','kapıyı aç'],['🌳','parka git']]],
 tost:['Tost yapma',[['🍞','ekmeği al'],['🧀','peyniri koy'],['🥪','ekmeği kapat'],['😋','afiyetle ye']]],
 robot:['Robotu çalıştırma',[['🔋','robotu aç'],['ok:ileri,sag','kartları diz'],['ok:baslat','BAŞLAT’a bas'],['⭐','robot hedefe varır']]],
 civciv:['Civcivin hikâyesi',[['🥚','yumurta'],['🐣','yumurta çatladı'],['🐥','civciv çıktı'],['🐔','büyüdü, tavuk oldu']]],
 gun:['Bir günümüz',[['🌅','güneş doğdu'],['🥣','kahvaltı ettik'],['🏫','okula gittik'],['🌙','uyku vakti']]],
 kardan:['Kardan adam',[['❄️','kar yağdı'],['⚪','kartopu yuvarladık'],['⛄','kardan adam yaptık'],['☀️','güneş çıktı']]]};
const S={
 sagsol:(yas,r)=>{const k=r()<.5?'sag':'sol';return s2(k==='sag'?'SAĞ taraftaki kapıdan geç!':'SOL taraftaki kapıdan geç!','ok:'+k,'ok:'+(k==='sag'?'sol':'sag'),{yan:k});},
 ilerigeri:(yas,r,i)=>{const k=i%2?'geri':'ileri';return s2(k==='ileri'?'İLERİ, yani yukarı oku hangisi?':'GERİ, yani aşağı oku hangisi?','ok:'+k,'ok:'+(k==='ileri'?'geri':'ileri'));},
 oklar:(yas,r,i)=>{const l=['sag','ileri','sol','geri'],k=l[i%4],z={sag:'sol',sol:'sag',ileri:'geri',geri:'ileri'};return s2('Robota '+OK[k]+' diyelim. Hangi kart?','ok:'+k,'ok:'+z[k],k==='sag'||k==='sol'?{yan:k}:{});},
 komutsira:(yas,r,i)=>{const c=[['ileri','sag'],['sol','ileri'],['sag','geri'],['ileri','zipla'],['geri','sol']][i%5];return s2('Önce '+OK[c[0]]+', sonra '+OK[c[1]]+'. Hangi sıra?','ok:'+c.join(),'ok:'+c.slice().reverse().join());},
 say:(yas,r,i)=>{const n=1+((i*2+Math.floor(r()*2))%(yas?4:3))+(yas?1:0),y=n>1&&r()<.5?n-1:n+1;const ad=['','bir','iki','üç','dört','beş','altı'];return s2('Yıldıza '+ad[n]+' adım var. Hangi kapıda '+ad[n]+' ayak izi var?','n:'+n+':👣','n:'+y+':👣');},
 donus:(yas,r,i)=>{const k=i%2?'dsol':'dsag';return s2('Robot '+(k==='dsag'?'sağına':'soluna')+' dönsün. Hangi kart?','ok:'+k,'ok:'+(k==='dsag'?'dsol':'dsag'),{yan:k==='dsag'?'sag':'sol'});},
 robotmu:cift([['Hangisi robot?','🤖','🧸'],['Hangisi düğmeyle çalışan bir makine?','🛗','🌳'],['Hangisi komutla çalışır?','🤖','🍎'],['Hangisi kendi kendine yanıp söner?','🚦','🪑'],['Hangisi robot değil?','🐱','🤖']]),
 hayat:cift([['Arabalara “dur” ve “geç” diyen hangisi?','🚦','🌳'],['Bizi üst kata hangisi çıkarır?','🛗','🪑'],['Sabah bizi hangisi uyandırır?','⏰','🥄'],['Komut verince hangisi çalışır?','🤖','🧸'],['Uzaktaki dedeyle hangisiyle konuşuruz?','📱','🍌']]),
 sira:(yas,r,i)=>{const a=['dis','el','giyin','cicek','tost'][i%5],[ad,l]=SIRALAMA[a],j=yas?i%(l.length-1):0;return s2(ad+'. Önce hangisi?',l[j][0],l[j+1+(yas?0:1)]?l[j+1+(yas?0:1)][0]:l[j+1][0]);},
 hikaye:cift([['Önce hangisi oldu?','🥚','🐥'],['Önce hangisi oldu?','🌱','🌻'],['Yağmur yağdı, sonra ne çıktı?','🌈','🧦'],['Güneş doğdu, sonra ne yaparız?','🥣','🛏️'],['Hikâyenin en sonunda gece oldu. Hangisi?','🌙','🌅']]),
 baslat:cift([['Kartları dizdik! Robot gitsin diye hangisine basarız?','ok:baslat','✋'],['İLERİ düğmesi yeşil. Hangisi?','ok:ileri','ok:geri'],['Önce plan yaparız, sonra neye basarız?','ok:baslat','ok:sol'],['SOL düğmesi sarı. Hangisi?','ok:sol','ok:sag'],['Kırmızı düğme GERİ, yani aşağı. Hangisi?','ok:geri','ok:ileri']]),
 hedef:cift([['Robot eve gidecek. Ev hangi kapıda?','🏠','🌳'],['Robot elmaya gidecek. Elma hangi kapıda?','🍎','🚗'],['Robot okula gidecek. Okul hangi kapıda?','🏫','🐟'],['Hedefimiz yıldız! Yıldız nerede?','⭐','🧦'],['Robot köprüye gidecek. Köprü nerede?','🌉','🍌']]),
 engel:cift([['Hangi yol açık?','yol:acik','yol:kapali'],['Yolda taş var! Taşsız kapıyı bul.','🌈','🪨'],['Önümüz kapalı. Hangi yoldan dolaşırız?','yol:dolas','yol:kapali'],['Hangi yol açık?','yol:acik','🪨'],['Su birikintisine basmayalım. Kuru yol hangisi?','🌼','💧']]),
 hata:cift([['Robot SAĞ tarafa gidecekti ama SOL kartını takmış. Doğrusu hangisi?','ok:sag','ok:sol'],['Hangisi ötekilerden farklı?','🍌','🍎',['🍎','🍎','🍌','🍎']],['Robot İLERİ, yani yukarı gidecekti. Hangi kart yanlış?','ok:geri','ok:ileri'],['Ayağımıza ne giyeriz? Hatayı düzelt!','👟','🎩'],['Hangisi ötekilerden farklı?','ok:sol','ok:sag',['ok:sag','ok:sag','ok:sol','ok:sag']]]),
 desen:cift([['Sırada hangisi var?','🍎','🍌',['🍎','🍌','🍎','🍌','❓']],['Sırada hangisi var?','ok:ileri','ok:sag',['ok:ileri','ok:sag','ok:ileri','ok:sag','❓']],['Sırada hangisi var?','🌙','⭐',['⭐','🌙','⭐','🌙','⭐','❓']],['Sırada hangisi var?','🐸','🐥',['🐸','🐸','🐥','🐸','🐸','🐥','❓']],['Sırada hangisi var?','renk:#2563eb','renk:#16a34a',['renk:#16a34a','renk:#2563eb','renk:#16a34a','❓']]]),
 tekrar:(yas,r,i)=>{const k=['ileri','zipla','sag','alkis','sol'][i%5],n=2+(i+Math.floor(r()*2))%(yas?4:2),y=n>2&&r()<.5?n-1:n+1,ad=['','bir','iki','üç','dört','beş','altı'];return s2(ad[n]+' kez '+OK[k]+'. Hangisi?','kez:'+n+':'+k,'kez:'+y+':'+k);},
 sekil:cift([['Hangi yol dümdüz?','sekil:cizgi','sekil:kose'],['Köşesi olan yol hangisi?','sekil:kose','sekil:cizgi'],['Kare hangisi?','sekil:kare','sekil:ucgen'],['Merdiven hangisi?','sekil:merdiven','sekil:cizgi'],['Robot dört kenar yürüdü. Ne çizdi?','sekil:kare','sekil:cizgi']]),
 resim:cift([['Ev resmi hangisi?','sekil:ev','sekil:merdiven'],['Merdiven hangisi?','sekil:merdiven','sekil:kare'],['Üç kare yukarı çıktık. Hangisi?','sekil:cizgi','sekil:kose'],['Kare hangisi?','sekil:kare','sekil:ev'],['Çatısı olan hangisi?','sekil:ev','sekil:kare']]),
 parca:(yas,r,i)=>{const n=1+i%3;return s2('Kulemiz '+['','bir','iki','üç'][n]+' katlı. Bir parça daha koyunca hangisi olur?','blok:'+(n+1),'blok:'+(n===1?3:n-1+(n===2?0:0)||1),{goster:['blok:'+n]});},
 eger:cift([['Eğer ışık kırmızıysa ne yaparız?','✋','🚶',['isik:kirmizi']],['Eğer ışık yeşilse ne yaparız?','🚶','✋',['isik:yesil']],['Eğer yağmur yağıyorsa hangisini alırız?','☂️','🕶️',['🌧️']],['Eğer hava soğuksa hangisini takarız?','🧣','🍦',['❄️']],['Eğer ellerimiz kirliyse neyle yıkarız?','🧼','🛏️',['👐']]]),
 olay:cift([['Zil çalınca ne olur?','🚪','🍌',['🔔']],['Düğmeye basınca ne yanar?','💡','🥕',['🔘']],['Doğum günü pastası gelince ne yaparız?','👏','😴',['🎂']],['Robot ne olunca yola çıkar?','ok:baslat','🧦',['🤖']],['Yağmur yağınca çiçek ne olur?','🌻','🧦',['🌧️']]]),
 duyu:cift([['Ne ile görürüz?','👁️','👂'],['Ne ile duyarız?','👂','👃'],['Robotun ışığı gören gözü hangisi?','📷','🎤'],['Robotun sesi duyan kulağı hangisi?','🎤','📷'],['Çiçeği ne ile koklarız?','👃','👁️']]),
 sinif:cift([['Hangisi kırmızı?','🍓','🍌'],['Hangisi canlı?','🐶','🚗'],['Hangisi meyve?','🍇','👟'],['Hangisi canlı değil?','🪨','🐦'],['Hangisi sarı?','🍋','🍓']]),
 blok:cift([['Kıvıl zıplasın! Hangi blok?','ok:zipla','ok:dur'],['Kıvıl sağa gitsin! Hangi blok?','ok:sag','ok:sol'],['Kıvıl kendi çevresinde dönsün! Hangi blok?','ok:don','ok:zipla'],['Kıvıl dursun! Hangi blok?','ok:dur','ok:sag'],['Kıvıl alkışlasın! Hangi blok?','ok:alkis','ok:don']]),
 bayrak:cift([['Oyunu hangi blok başlatır?','bayrak','ok:dur'],['Bayrağa basınca Kıvıl zıplasın. Hangi blok?','ok:zipla','ok:dur'],['Kodun en başında hangisi olur?','bayrak','🍎'],['Bayrağa basınca Kıvıl dönsün. Hangi blok?','ok:don','ok:sol'],['Yeşil bayrak hangisi?','bayrak','🎈']]),
 cozum:cift([['Kedi ağaçta kaldı. Hangisi yardım eder?','🪜','🥄'],['Çiçek susadı. Hangisi yardım eder?','💧','🧦'],['Karanlıkta yolu nasıl görürüz?','🔦','🥕'],['Yağmurda hangisi bizi korur?','☂️','🍦'],['Oyuncaklar dağıldı. Nereye koyalım?','🧺','🚿']]),
 dene:cift([['Kule yıkıldı. Ne yaparız?','🧱','😴'],['Önce plan yaparız. Plan hangisi?','📝','🍩'],['Robot yanlış yere gitti. Doğru yön SAĞ. Hangi kart?','ok:sag','ok:sol'],['Bir daha deneyelim! Hangisine basarız?','ok:baslat','✋'],['Yolda taş var. Hangi yol açık?','yol:acik','yol:kapali']]),
 ayna:(yas,r,i)=>{const k=['sag','sol','ileri','geri'][i%4],z={sag:'sol',sol:'sag',ileri:'geri',geri:'ileri'},c={sag:'SAĞA adım at! Robotun da oraya gitsin. Hangi ok?',sol:'SOLA adım at! Robotun da oraya gitsin. Hangi ok?',ileri:'Kollarını yukarı kaldır! İLERİ, yani yukarı ok hangisi?',geri:'Yere çömel! GERİ, yani aşağı ok hangisi?'};return s2(c[k],'ok:'+k,'ok:'+z[k],k==='sag'||k==='sol'?{yan:k}:{});},
 mat:cift([['Görev kartında inek var. İnek nerede?','🐄','🐟',['📲','🐄']],['Görev kartında ağaç var. Ağaç nerede?','🌳','🏠',['📲','🌳']],['Görev kartında otobüs var. Otobüs nerede?','🚌','🐥',['📲','🚌']],['Şehir matında ne olur?','🏢','🐑'],['Orman matında ne olur?','🦊','🚦']]),
 dans:cift([['Müzik başladı! ZIPLA kartı hangisi?','ok:zipla','ok:dur'],['Şimdi DÖN! Hangi kart?','ok:don','ok:alkis'],['ALKIŞ zamanı! Hangi kart?','ok:alkis','ok:zipla'],['Hangisi ses çıkarır?','🥁','🧦'],['Hangisi müzik aleti?','🎸','🥕']])
};
/* ---- sınıflandırma ---- */
const SINIF={
 robot:['Robot ya da çalışan bir makine mi?',[['🤖','robot',1],['🚦','trafik ışığı',1],['🛗','asansör',1],['🏧','para makinesi',1],['📱','telefon',1],['🧸','oyuncak ayı',0],['🌳','ağaç',0],['🪑','sandalye',0],['🍎','elma',0],['🐱','kedi',0]]],
 kirmizi:['Kırmızı mı?',[['🍓','çilek',1],['🌹','gül',1],['🍅','domates',1],['🚒','itfaiye aracı',1],['🍌','muz',0],['🥦','brokoli',0],['🐸','kurbağa',0],['🌻','ayçiçeği',0]]],
 canli:['Canlı mı?',[['🐶','köpek',1],['🌻','çiçek',1],['🐟','balık',1],['🐦','kuş',1],['🤖','robot',0],['🚗','araba',0],['🪨','taş',0],['✏️','kalem',0]]],
 algi:['İçinde algılayan bir göz ya da kulak var mı?',[['📷','kamera',1],['🎤','mikrofon',1],['📱','telefon',1],['🤖','robot',1],['🪑','sandalye',0],['🧸','oyuncak ayı',0],['📚','kitap',0],['🥄','kaşık',0]]]};
/* ---- ızgara kısayolları: yaş → seçenek ---- */
const D4=['ileri','geri','sol','sag'];
const kod=(o,y0,y1,y2)=>Object.assign({t:'kod'},o,{yas:[y0,y1,y2]});
const G={
 ig:kod({pal:['ileri','geri']},{w:3,h:4,uz:[1,2]},{w:3,h:4,uz:[2,3]},{w:3,h:5,uz:[3,4]}),
 ss:kod({pal:['sol','sag']},{w:4,h:2,uz:[1,2]},{w:5,h:2,uz:[2,3]},{w:6,h:2,uz:[3,5]}),
 d4:kod({pal:D4},{w:3,h:3,uz:[2,2],hepsi:2},{w:4,h:4,uz:[3,4],hepsi:2},{w:5,h:4,uz:[4,6],hepsi:2}),
 say:kod({pal:D4,tahmin:1},{w:4,h:3,uz:[2,3]},{w:5,h:3,uz:[3,4]},{w:5,h:4,uz:[4,6]}),
 ilk:kod({pal:['ileri','geri'],tahmin:1},{w:3,h:4,uz:[1,2]},{w:3,h:4,uz:[2,3]},{w:3,h:5,uz:[3,4]}),
 donus:kod({pal:['ileri','dsol','dsag'],bagil:1},{w:3,h:3,uz:[2,3],hepsi:2},{w:4,h:3,uz:[3,4],hepsi:2},{w:4,h:4,uz:[4,6],hepsi:2}),
 hedef:kod({pal:D4,hedefg:['🏠','🍎','🏫','⭐']},{w:4,h:3,uz:[2,3],hepsi:2},{w:4,h:4,uz:[3,4],hepsi:2},{w:5,h:4,uz:[4,6],hepsi:2}),
 engel:kod({pal:D4,engel:1,dolas:1},{w:4,h:3,engel:2,uz:[3,4]},{w:4,h:4,engel:4,uz:[4,6]},{w:5,h:4,engel:6,uz:[5,8]}),
 hata:kod({pal:D4,mod:'hata'},{w:3,h:3,uz:[2,2],hepsi:2},{w:4,h:4,uz:[3,4],hepsi:2},{w:5,h:4,uz:[4,5],hepsi:2}),
 hikaye:kod({pal:D4,hedefN:2,hikaye:1},{w:3,h:3,uz:[2,3],hepsi:2},{w:4,h:3,uz:[4,5],hedefN:3},{w:5,h:4,uz:[5,8],hedefN:3}),
 aks:kod({pal:D4,aksiyon:1},{w:3,h:3,uz:[2,3]},{w:4,h:3,uz:[3,4]},{w:5,h:4,uz:[4,6]}),
 bayrak:kod({pal:D4,aksiyon:1,bayrak:1},{w:3,h:3,uz:[2,3]},{w:4,h:3,uz:[3,4]},{w:5,h:4,uz:[4,6]}),
 mat:kod({pal:D4,mat:1,hedefg:['🐄','🌳','🚌']},{w:3,h:3,uz:[2,3]},{w:4,h:4,uz:[3,5],meyve:0,hepsi:2},{w:5,h:4,uz:[5,7],engel:3}),
 buyuk:kod({pal:D4,mat:1,meyveli:1},{w:4,h:3,uz:[3,4],meyve:1},{w:4,h:4,uz:[4,6],meyve:1,engel:2},{w:5,h:5,uz:[6,9],meyve:2,engel:4}),
 meyve:kod({pal:D4},{w:4,h:3,uz:[2,4],meyve:1},{w:4,h:4,uz:[4,5],meyve:1},{w:5,h:4,uz:[5,7],meyve:2})
};
const U='ileri',A='geri',L='sol',R='sag',x=(n,...k)=>[].concat(...Array(n).fill(k));
const DS='dsag',KR=(a,b)=>x(a,U).concat([DS],x(b,U),[DS],x(a,U),b>1?[DS].concat(x(b-1,U)):[]);
const CIZ={
 cizgi:[[x(2,U),x(3,R),x(3,U)],[x(3,U),x(2,U).concat(x(2,R)),x(3,R).concat(x(2,U))],[x(3,U).concat(x(3,R)),x(3,R).concat(x(3,A)),x(2,U).concat(x(2,R),x(2,A))]],
 /* dönerek kare/dikdörtgen: [kenar1, kenar2] */
 kare:[[KR(1,1),KR(1,1)],[KR(1,1),KR(2,2)],[KR(2,2),KR(3,2)]],
 resim:[[[U,R,U],[U,R,U,R],[U,U,R,A]],[x(2,U,R),x(3,R,U),x(2,U).concat(x(2,R),x(2,A))],[x(3,U,R),x(3,U).concat(x(2,R),x(3,A)),x(2,U,R).concat(x(2,A,R))]]};
const DONGU=[[[2,[U]],[3,[R]],[3,[U]]],[[3,[U]],[4,[R]],[2,[U,R]]],[[4,[U]],[3,[U,R]],[3,[R,A]]]];
/* ---- 38 ders: s=koşu soru takımı, a=koşu aracı, g=görevler, d=[dost adı, tür], y=yardım cümlesi ---- */
const kosu='kosu',sorf='sorf',kaykay='kaykay';
const DERS={
 29:{e:'🤖',s:'robotmu',a:kosu,g:[{t:'sinifla',set:'robot'}],d:['Pıtır','tavsan'],y:'Robotlar komutla çalışır. Hadi robotları bulalım!'},
 30:{e:'🪜',s:'sira',a:kosu,g:[{t:'sirala',set:['dis','el','cicek','tost','giyin']}],d:['Mırnav','kedi'],y:'Her işin bir sırası var. Önce, sonra, en son!'},
 1:{e:'🧍',s:'ilerigeri',a:kosu,g:[{t:'hafiza',pal:['ileri','geri'],tur:2},G.ig],d:['Boncuk','kopek'],y:'İLERİ yukarı, GERİ aşağı. Kıvıl’a yol gösterelim!'},
 2:{e:'✋',s:'sagsol',a:sorf,g:[{t:'hafiza',pal:['sol','sag'],tur:2},G.ss],d:['Bambu','panda'],y:'Sağ mavi, sol sarı. Doğru taraftan kayalım!'},
 3:{e:'➡️',s:'oklar',a:kosu,g:[G.d4],d:['Vızvız','ari'],y:'Oklar robotun dilidir. Okları takip edelim!'},
 4:{e:'🤖',s:'komutsira',a:kaykay,g:[{t:'hafiza',pal:D4,tur:3}],d:['Gıdık','maymun'],y:'Şimdi sen de robotsun! Komutları sırayla yap.'},
 5:{e:'🔢',s:'say',a:kosu,g:[G.say],d:['Damla','penguen'],y:'Kaç adım var? Önce sayalım, sonra gidelim!'},
 6:{e:'🟢',s:'ilerigeri',a:sorf,g:[G.ilk],d:['Tombik','ayi'],y:'Önce tahmin et, sonra dene!'},
 7:{e:'🔄',s:'donus',a:kaykay,g:[G.donus],d:['Baykuş Bilge','baykus'],y:'Robot kendi sağına, kendi soluna döner. Onun yerinden bakalım!'},
 8:{e:'🏅',s:'oklar',a:sorf,g:[{t:'hafiza',pal:D4,tur:2},Object.assign({},G.d4,{tur:2})],d:['Yele','aslan'],y:'Dört yönü de biliyoruz. Yön Ustası rozetini alalım!'},
 9:{e:'🔘',s:'baslat',a:kaykay,g:[G.d4],d:['Tik','robot1'],y:'Önce kartları diz, sonra BAŞLAT’a bas!'},
 10:{e:'🎯',s:'hedef',a:kosu,g:[G.hedef],d:['Şeker','koyun'],y:'Bir hedefimiz var. Yolu planlayalım!'},
 31:{e:'🚦',s:'eger',a:kaykay,g:[{t:'trafik'}],d:['Vakvak','ordek'],y:'Eğer kırmızıysa dur, eğer yeşilse yürü!'},
 11:{e:'🪨',s:'engel',a:kosu,g:[G.engel],d:['Kaplum','kaplumbaga'],y:'Yolumuza engel çıktı. Başka bir yol buluruz!'},
 12:{e:'🐞',s:'hata',a:sorf,g:[G.hata],d:['Benek','ugur'],y:'Hata yapmak güzeldir, bulup düzeltiriz!'},
 32:{e:'🔔',s:'olay',a:kaykay,g:[{t:'makine'}],d:['Zilli','kecicik'],y:'Bir şey olunca başka bir şey başlar. Deneyelim!'},
 13:{e:'🎮',s:'karma2',a:sorf,g:[{t:'desen',tur:2},{t:'hafiza',pal:D4,tur:2},Object.assign({},G.d4,{tur:1})],d:['Pofuduk','koala'],y:'En sevdiğimiz oyunları bir daha oynayalım!'},
 14:{e:'✏️',s:'sekil',a:kosu,g:[{t:'kod',ciz:'cizgi',pal:D4}],d:['Kırmızı','tilki'],y:'Kıvıl’ın bastığı her taş boyanır. Çizgi çizelim!'},
 15:{e:'🟥',s:'sekil',a:kaykay,g:[{t:'kod',ciz:'kare',bagil:1,tur:2,pal:['ileri','dsag','dsol']}],d:['Çizgili','zebra'],y:'Yürü, dön, yürü, dön! Kare çizelim.'},
 33:{e:'🧱',s:'parca',a:kosu,g:[{t:'kule'}],d:['Uzun','zurafa'],y:'Büyük işi küçük parçalara böleriz. Parça parça kule yapalım!'},
 16:{e:'🔁',s:'desen',a:sorf,g:[{t:'desen',tur:4}],d:['Renkli','papagan'],y:'Deseni bul, köprüyü tamamla!'},
 17:{e:'🖼️',s:'resim',a:kosu,g:[{t:'kod',ciz:'resim',pal:D4}],d:['Fırça','sincap'],y:'Kodla resim yapalım!'},
 38:{e:'✅',s:'sinif',a:kaykay,g:[{t:'sinifla',set:'kirmizi'},{t:'sinifla',set:'canli'}],d:['Pembiş','domuzcuk'],y:'Evet mi, hayır mı? Gruplara ayıralım!'},
 18:{e:'🛠️',s:'engel',a:sorf,g:[{t:'tasarla'}],d:['Mühendis Fil','fil'],y:'Bugün yolu biz yapıyoruz. Küçük mühendisler iş başında!'},
 19:{e:'🎉',s:'dans',a:kosu,g:[{t:'hafiza',pal:['zipla','don','alkis','ileri'],tur:3,dans:1}],d:['Zıpır','kurbaga'],y:'Bayram geldi! Robotla dans edelim!'},
 34:{e:'👁️',s:'duyu',a:kosu,g:[{t:'fener'},{t:'sinifla',set:'algi'}],d:['Pırpır','kelebek'],y:'Robotlar ışığı ve sesi algılar. Karanlıkta arayalım!'},
 35:{e:'🏠',s:'hayat',a:kaykay,g:[{t:'sinifla',set:'robot'},{t:'trafik',tur:3}],d:['Cıvıl','civciv'],y:'Robotlar her yerde! Bize nasıl yardım ediyorlar?'},
 20:{e:'📖',s:'hikaye',a:kosu,g:[G.hikaye],d:['Masal','tekboynuz'],y:'Hikâyenin sırası, kodun sırası gibidir!'},
 21:{e:'🧩',s:'blok',a:sorf,g:[G.aks],d:['Blok','robot2'],y:'Resimli bloklarla komut verelim!'},
 36:{e:'🐱',s:'blok',a:kosu,g:[G.aks],d:['Tekir','kaplan'],y:'Blokları sıraya koy, Kıvıl yürüsün!'},
 22:{e:'📚',s:'hikaye',a:kaykay,g:[{t:'sirala',set:['civciv','gun','kardan']},Object.assign({},G.hikaye,{tur:2})],d:['Kitapkurdu','fare'],y:'Önce, sonra, en son. Hikâyemizi kuralım!'},
 37:{e:'🚩',s:'bayrak',a:sorf,g:[G.bayrak],d:['Dalga','fok'],y:'Yeşil bayrağa basınca oyun başlar!'},
 23:{e:'🔂',s:'tekrar',a:kosu,g:[{t:'dongu'}],d:['Hop Hop','kanguru'],y:'Üç kez demek kodu kısaltır. Tekrar bloğunu kullanalım!'},
 24:{e:'💡',s:'cozum',a:sorf,g:[{t:'tasarla'}],d:['Fikir','geyik'],y:'Kendi robot görevini sen kur!'},
 25:{e:'🧪',s:'dene',a:kaykay,g:[{t:'tasarla',tur:1},Object.assign({},G.hata,{tur:2})],d:['Dene','kirpi'],y:'Planla, dene, düzelt!'},
 26:{e:'📱',s:'ayna',a:kosu,g:[{t:'hafiza',pal:D4,tur:3,ayna:1},Object.assign({},G.meyve,{tur:1})],d:['Ekran','robot3'],y:'Sen hareket et, robotun da aynısını yapsın!'},
 27:{e:'📲',s:'mat',a:sorf,g:[G.mat],d:['Möö','inek'],y:'Görev kartını okuttuk! Robot matında yolu bulalım.'},
 28:{e:'🗺️',s:'karma',a:kosu,g:[G.buyuk],d:['Puf','puf'],y:'Son büyük görev! Kendi yolunu kendin kodla.'}
};
S.karma=(yas,r,i)=>S[['oklar','engel','komutsira','say','desen'][i%5]](yas,r,i);
S.karma2=(yas,r,i)=>S[['sagsol','oklar','say','desen','komutsira'][i%5]](yas,r,i);
S.sonsuz=(yas,r,i)=>{const k=Object.keys(S).filter(k=>!/karma|sonsuz/.test(k));return S[M.sec(k,r)](yas,r,Math.floor(r()*5));};
const DUNYA={1:{ad:'Çimen Adaları',e:'🌿',r:'#16a34a'},2:{ad:'Robot Şehri',e:'🤖',r:'#2563eb'},3:{ad:'Boya Kanyonu',e:'🎨',r:'#ea580c'},4:{ad:'Masal Ormanı',e:'🏰',r:'#7c3aed'},5:{ad:'Balon Diyarı',e:'🎈',r:'#0d9488'}};
return{S,SIRALAMA,SINIF,G,CIZ,DONGU,DERS,DUNYA,OK,D4};
})();
if(typeof module!=='undefined')module.exports=V;

const HAFTALAR=[
{t:'2026-11-30',d:1,ad:'Benim bedenim, benim yönüm',ne:'İLERİ (yukarı) ve GERİ (aşağı) yürüyüş, ön-arka, "dur" komutu; beden oyunları.',kaz:'Kendi bedenine göre ileri (yukarı) ve geri (aşağı) yönleri gösterir.',ev:'"Robot gibi yürü" oyunu: 3 adım İLERİ (yukarı), 2 adım GERİ (aşağı).',o:['sagsol']},
{t:'2026-12-07',d:1,ad:'Sağım nerede, solum nerede?',ne:'Sağ bileğe mavi, sol bileğe sarı bant; sağa-sola dönme oyunları.',kaz:'Kendi bedeninde sağını ve solunu ayırt eder.',ev:'Sağ elle kapıyı, sol elle pencereyi göstermek; bileğe renkli bant.',o:['sagsol','minik']},
{t:'2026-12-14',d:1,ad:'Ok kartlarıyla yol bulma',ne:'Renkli ok kartlarını (İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı, SOL sarı, SAĞ mavi) sıraya dizip arkadaşına yol göstermek.',kaz:'Ok kartının gösterdiği yönü hareketle eşleştirir.',ev:'Kâğıda 4 renkli ok çizip oyuncağa odada yol bulmak.',o:['robi','sagsol']},
{t:'2026-12-21',d:1,ad:'Ben robotum!',ne:'Bir çocuk komut verir, öbürü robot olur; komutların sırası önemlidir.',kaz:'İki-üç komutu sırayla verir ve uygular.',ev:'Ebeveyn robot olur, çocuk komut verir; sonra yer değiştirin.',o:['minik']},
{t:'2026-12-28',d:1,ad:'Robot matında kare kare',ne:'Robot matında kare sayarak ilerleme, hedef kareyi bulma.',kaz:'Bir hedefe kaç adımda gidileceğini sayarak tahmin eder.',ev:'Yerdeki halı/fayans karelerinde "kaç adımda varırım?" oyunu.',o:['robi','minik','gorev']},
{t:'2027-01-04',d:1,ad:'Tale-Bot ile ilk adım',ne:'Robotun İLERİ (yukarı) ve GERİ (aşağı) düğmeleri; önce tahmin et, sonra dene.',kaz:'Robota tek adımlık İLERİ (yukarı) ve GERİ (aşağı) komutu verir.',ev:'"Robot kaç adımda kapıya varır?" diye tahmin oyunu.',o:['canli','minik']},
{t:'2027-01-11',d:1,ad:'Tale-Bot sağa-sola döner',ne:'Dönüş düğmeleri; robotun sağı ile bizim sağımız aynı mı?',kaz:'Robotun yönüne göre sağa-sola dönüş komutu verir.',ev:'Bir oyuncağı elinde tutup "sağa dön, sola dön" pratiği.',o:['canli','sagsol']},
{t:'2027-01-18',d:1,ad:'Yön Ustası rozeti',ne:'Kısa görev parkuru ve dönem kutlaması; her çocuk rozetini alır.',kaz:'Dört yönü (İLERİ (yukarı), GERİ (aşağı), sağ, sol) oyun içinde doğru kullanır.',ev:'Çocuğunuzdan robotla ne yaptığını size anlatmasını isteyin.',o:['sagsol','minik']},
{t:'2027-02-08',d:2,ad:'Robotun düğmeleri',ne:'Tale-Bot\'un renkli düğmeleri ve turuncu BAŞLAT düğmesi; komut gir, sonra başlat.',kaz:'Komutları girip BAŞLAT ile çalıştırmanın farkını açıklar.',ev:'"Önce plan, sonra başla" oyunu: üç hareketi söyleyip sonra yapmak.',o:['canli']},
{t:'2027-02-15',d:2,ad:'Hedefe git',ne:'Robot matında başlangıçtan hedef resme ulaşan komutları bulma.',kaz:'Basit bir hedef için 3-4 komutluk sıra oluşturur.',ev:'Evde oyuncağa "mutfağa git" yolunu ok kartlarıyla dizmek.',o:['robi','canli','gorev']},
{t:'2027-02-22',d:2,ad:'Engelden kaçış',ne:'Yoldaki engelin etrafından dolaşan komutlar; farklı yollar aynı yere varabilir.',kaz:'Bir engeli dolaşan alternatif yol önerir.',ev:'Yere yastık koyup etrafından dolaşan yol bulmak.',o:['robi','gorev']},
{t:'2027-03-01',d:2,ad:'Hata nerede?',ne:'Robot yanlış yere gidince hangi kartın yanlış olduğunu bulup düzeltme.',kaz:'Hatalı komutu bulur ve düzeltir.',ev:'Bilerek yanlış komut verin, çocuğunuz düzeltsin.',o:['robi','canli','gorev']},
{t:'2027-03-08',d:2,ad:'Tekrar ve oyun haftası',ne:'Sevilen robot oyunlarının tekrarı; çocuklar en sevdikleri görevi seçer.',kaz:'Öğrendiği komutları yeni bir oyunda kullanır.',ev:'Evde 5 dakikalık serbest robot oyunu.',o:['minik','sagsol']},
{t:'2027-03-15',d:3,ad:'Robotla çizgi',ne:'Robotun gittiği yolu kalemle izleme; düz çizgi, köşe.',kaz:'Robotun izlediği yolu çizerek gösterir.',ev:'Kâğıt üzerinde parmakla "robot yolu" çizmek.',o:['robi']},
{t:'2027-03-22',d:3,ad:'Robotla kare çizelim',ne:'İLERİ (yukarı), sağa dön, İLERİ (yukarı)… dört kenarlı kare; tekrar eden parçayı fark etme.',kaz:'Tekrar eden komut parçasını (desen) fark eder.',ev:'Evde dört adım yürüyüp dönerek "kare yürüyüş".',o:['robi','canli']},
{t:'2027-03-29',d:3,ad:'Desenler ve döngü',ne:'Renk/ok desenlerini devam ettirme: yeşil-mavi-yeşil-mavi…',kaz:'Basit bir deseni sürdürür ve tekrar sayısını söyler.',ev:'Boncuk ya da kaşıkla desen dizmek.',o:['minik']},
{t:'2027-04-05',d:3,ad:'Kod ile resim',ne:'Kare kâğıtta ok kartlarıyla basit resim (ev, merdiven) oluşturma.',kaz:'Ok sırasını takip ederek şekil oluşturur.',ev:'Kareli kâğıtta "3 kare İLERİ (yukarı), 2 kare SAĞ" boyama.',o:['robi']},
{t:'2027-04-12',d:3,ad:'Küçük mühendisler',ne:'Gruplar robot için yol tasarlar, birbirlerinin yolunu dener.',kaz:'Arkadaşının hazırladığı yolu dener, öneri sunar.',ev:'Aile birlikte evde mini bir robot parkuru kursun.',o:['canli','minik']},
{t:'2027-04-19',d:3,ad:'23 Nisan robot oyunları',ne:'Bayram haftası: dans eden robot, renkli komut oyunları.',kaz:'Komutları müzikle eşleştirerek eğlenceli sıra oluşturur.',ev:'Müzik açıp "robot dansı": İLERİ (yukarı), GERİ (aşağı), dön!',o:['minik']},
{t:'2027-04-26',d:4,ad:'Hikâye robotu',ne:'Kısa bir hikâye (Robi kayboldu) robotla canlandırılır; robot hikâyedeki yerlere gider.',kaz:'Bir hikâyedeki olay sırasını komut sırasıyla eşleştirir.',ev:'Sevdiği masalı oyuncakla canlandırıp anlatmak.',o:['robi']},
{t:'2027-05-03',d:4,ad:'Minik Blok ile tanışma',ne:'Yazısız, resimli kod blokları; blok = robot kartı.',kaz:'Resimli blokları sıraya koyarak komut oluşturur.',ev:'Kâğıttan 4 renkli "blok" kesip sıraya dizmek.',o:['minik']},
{t:'2027-05-10',d:4,ad:'Bloklarla hikâye',ne:'Bloklarla karakteri hikâyedeki üç yere götürme.',kaz:'Bir hikâyeyi 4-6 blokla anlatır.',ev:'"Önce, sonra, en son" sözcükleriyle günü anlatmak.',o:['minik','robi']},
{t:'2027-05-17',d:4,ad:'Tekrar bloğu',ne:'"3 kez İLERİ (yukarı)" gibi tekrar fikri; uzun kodu kısaltma.',kaz:'Tekrar eden komutu sayıyla ifade eder.',ev:'"3 kez zıpla, 2 kez alkışla" oyunu.',o:['minik']},
{t:'2027-05-24',d:4,ad:'Benim robot görevim',ne:'Her çocuk kendi görevini çizer: robot nereye gidecek, ne taşıyacak?',kaz:'Kendi problemini tasarlar ve çözüm önerir.',ev:'Çocuğunuzun çizdiği görevi dinleyip birlikte deneyin.',o:['canli']},
{t:'2027-05-31',d:4,ad:'Görevlerimizi deniyoruz',ne:'Çocukların tasarladığı görevler robotla denenir, düzeltilir.',kaz:'Planını dener, gerekirse değiştirir.',ev:'"Plan-dene-düzelt" sözcükleriyle bir oyun oynayın.',o:['canli','robi']},
{t:'2027-06-07',d:5,ad:'Minik Robotçular: Ben ekrandayım!',ne:'Öğretmen telefonunu QR kodla tahtaya bağlar; her çocuğun fotoğrafı tahtada bir robota dönüşür. "Sağa git" deyince çocuk sağa adım atar, tahtadaki robotu da sağa gider. Sonra çocuklar sırayla komut verir.',kaz:'Kendi bedeniyle yaptığı hareketi ekrandaki robotun hareketiyle eşleştirir; dört yön komutunu sırayla uygular.',ev:'Çocuğunuz size komut versin, siz "ekrandaki robot" olun: İLERİ (yukarı), GERİ (aşağı), SAĞ, SOL. Sonra rolleri değişin.',o:['minik','sagsol']},
{t:'2027-06-14',d:5,ad:'QR görev kartları ve robot matı',ne:'Tale-Bot için özel hazırladığım robot matını (Çiftlik · Orman · Şehir) yere seriyoruz. Görev kartının QR kodunu okutunca görev tahtada açılır; çocuklar önce yolu tahmin eder, Tale-Bot\'a kodlar, BAŞLAT\'a basar, sonra tahtada çözüm yolunu adım adım izleriz.',kaz:'Bir görev kartındaki hedefe giden komut sırasını kurar, robotla dener ve sonucu kontrol eder.',ev:'Kâğıda 3×3 kare çizip bir oyuncak koyun; çocuğunuz "kaç kare İLERİ (yukarı), kaç kare SAĞ?" diye yolu söylesin.',o:['gorev','mat']},
{t:'2027-06-21',d:5,ad:'Büyük mat görevi: kendi yolumu kodlarım',ne:'Matlar birleşir; her çocuk bir QR görev kartı seçer, okutur, yolu Tale-Bot\'a kodlar ve arkadaşlarına nasıl çözdüğünü anlatır. Yılın kısa tekrarı ve sınıfta Robotçu rozeti.',kaz:'Bir görevi kendi başına planlar, kodlar, dener ve gerekirse düzeltir.',ev:'Yazın matlar sayfasındaki görev kartlarını yazdırıp 5 dakikalık "yol bul" oyunlarıyla tekrar edebilirsiniz.',o:['gorev','minik']}
,
{t:'2027-07-01',d:1,ad:'Niçin Robotik ve Kodlama?',ne:'Robotlar bize nerede yardım eder? Kodlama, robota ne yapacağını adım adım söylemektir. Bu yıl neler öğreneceğimizi konuşuyor, robotumuzla tanışıyoruz.',kaz:'Robotun komutla çalıştığını ve kodlamanın “adım adım talimat” olduğunu söyler.',ev:'Evdeki makinelerin (asansör, çamaşır makinesi) düğmeyle nasıl çalıştığını birlikte konuşun: “Ona kim ne söylüyor?”',o:['minik','canli']},
{t:'2027-07-01',d:1,ad:'Algoritma: bir işi adım adım yapmak',ne:'Diş fırçalama, sandviç hazırlama gibi günlük işleri resim kartlarıyla sıraya koymak; sıra karışınca ne olduğunu görmek.',kaz:'Günlük bir işi 3–5 adımda doğru sıraya koyar.',ev:'Birlikte bir iş yapın (çorap giymek, bitki sulamak) ve adımları sırayla söyleyin: önce, sonra, en son.',o:['minik']},
{t:'2027-07-01',d:2,ad:'Eğer… ise: robot karar verir',ne:'“Eğer ışık kırmızıysa dur, yeşilse yürü” gibi kurallarla oyun; robot da kurala göre karar verir.',kaz:'Basit bir “eğer–ise” kuralını oyunda uygular.',ev:'“Eğer alkışlarsam zıpla, eğer el sallarsam otur” oyunu oynayın.',o:['minik','canli']},
{t:'2027-07-01',d:2,ad:'Olaylar: düğmeye basınca ne olur?',ne:'Bir olay olunca bir şey başlar: düğmeye basınca ışık yanar, düdük çalınca dururuz. Tale-Bot\'ta BAŞLAT da bir olaydır.',kaz:'Bir olay ile ardından gelen hareketi eşleştirir.',ev:'Evde “kapı zili çalınca ne olur, alarm çalınca ne yaparız?” diye konuşun.',o:['canli']},
{t:'2027-07-01',d:3,ad:'Büyük işi küçük parçalara böl',ne:'Bir kule, bir resim ya da bir yol uzunsa onu küçük parçalara bölüp parça parça yapmak.',kaz:'Bir işi daha küçük adımlara ayırır.',ev:'Odayı toplarken işi parçalara bölün: önce oyuncaklar, sonra kitaplar.',o:['robi']},
{t:'2027-07-01',d:4,ad:'Robotun duyuları: sensörler',ne:'Biz gözle görür, kulakla duyarız; robotlar ışığı, sesi, dokunmayı sensörle algılar. Kendi duyularımızla karşılaştırıyoruz.',kaz:'Robotların çevreyi algılamak için sensör kullandığını söyler.',ev:'Kapı açılınca yanan ışık, el uzatınca akan musluk gibi “algılayan” makineleri evde ya da yolda birlikte bulun.',o:['canli']},
{t:'2027-07-01',d:4,ad:'Hayatımızdaki robotlar',ne:'Süpürge robotu, trafik ışığı, otomatik kapı… Robotlar bize nerede yardım ediyor? Güvenli ve kısa ekran kullanımı.',kaz:'Günlük hayattan robot ve otomatik makine örnekleri verir.',ev:'Dışarıda gördüğünüz otomatik makineleri sayın: kim daha çok bulacak?',o:['minik']},
{t:'2027-07-01',d:4,ad:'ScratchJr ile tanışma',ne:'Öğretmenle birlikte, okuma gerektirmeyen resimli bloklarla bir karakteri yürütüyoruz (tablet varsa; yoksa tahtada ve kâğıt bloklarla).',kaz:'Resimli blokları sıraya koyarak bir karakteri hareket ettirir.',ev:'İsterseniz ScratchJr (ücretsiz) ile birlikte 10 dakika deneyin; ekran süresi kısa olsun.',o:['minik']},
{t:'2027-07-01',d:4,ad:'ScratchJr: bayrağa basınca başlasın',ne:'Yeşil bayrak bloğu = olay. Karakterimiz bayrağa basınca konuşsun, zıplasın; kendi kısa hikâyemizi kodluyoruz.',kaz:'Bir olay bloğuyla başlayan kısa bir kod oluşturur.',ev:'Çocuğunuzun yaptığı ScratchJr hikâyesini birlikte izleyin; “Bunu nasıl yaptın?” diye sorun.',o:['minik']},
{t:'2027-07-01',d:3,ad:'Evet mi, hayır mı? Sınıflandırma',ne:'Nesneleri “kırmızı mı? evet/hayır” gibi sorularla gruplara ayırmak; bilgisayarlar da bilgiyi böyle evet–hayır sorularla düzenler.',kaz:'Nesneleri bir özelliğe göre evet–hayır sorularıyla gruplar.',ev:'Çamaşırları birlikte ayırın: “Çorap mı? Evet / hayır.”',o:['minik']}
];
/* Sürüm 11: her konunun çocuk diliyle 'neden'i */
const NEDEN={"1": "Bedenimizle yönleri öğreniyoruz; robota yol göstermek için önce biz bilmeliyiz.", "2": "Sağı ve solu ayırmak hem robota hem bize yolumuzu bulmada yardım eder.", "3": "Oklar robotun dilidir; ok kartlarıyla robota yol söylemeyi öğreniyoruz.", "4": "Komutların sırası önemlidir: sıra değişirse sonuç değişir.", "5": "Saymak ve tahmin etmek, plan yapmanın ilk adımıdır.", "6": "Gerçek bir robota ilk komutlarımızı veriyoruz: önce düşün, sonra bas.", "7": "Robotun sağı her zaman bizim sağımız değildir; başkasının yerinden bakmayı öğreniyoruz.", "8": "Öğrendiklerimizi oyunla tekrar ediyor, kendimize güveniyoruz.", "9": "Önce planla, sonra BAŞLAT: düşünmeden harekete geçmemeyi öğreniyoruz.", "10": "Bir hedefe ulaşmak için yol planlamayı öğreniyoruz.", "11": "Önümüze engel çıkınca başka bir yol bulmayı öğreniyoruz.", "12": "Hata yapmak öğrenmenin parçasıdır; hatayı bulup düzeltmeyi öğreniyoruz.", "13": "Sevdiğimiz oyunlarla öğrendiklerimizi pekiştiriyoruz.", "14": "Robotun gittiği yolu görmek, düşüncemizi görmektir.", "15": "Tekrar eden parçayı fark etmek işi kısaltır: bu kodlamanın sırrıdır.", "16": "Desenleri bulmak, düzeni görmeyi öğretir.", "17": "Okları takip ederek resim yapmak, kurala göre çalışmayı öğretir.", "18": "Arkadaşımızın yolunu deneyip öneri vermek birlikte çalışmayı öğretir.", "19": "Müzikle sıralı hareket, sırayı bedenimizde hissetmemizi sağlar.", "20": "Hikâyedeki olay sırası, kodun sırası gibidir.", "21": "Resimli bloklar, robota kart yerine blokla komut vermenin yoludur.", "22": "Bloklarla hikâye anlatmak, düşüncemizi sıraya koymayı öğretir.", "23": "\"3 kez\" demek, uzun kodu kısaltır: tekrar bloğu.", "24": "Kendi problemimizi kurup çözmeyi deniyoruz.", "25": "Plan – dene – düzelt: mühendisler de böyle çalışır.", "26": "Tahtada kendimizi robot olarak görünce yönleri hem bedenimizle hem ekranda öğreniyoruz.", "27": "Gerçek bir görevi önce düşünüp sonra robota kodlamak, plan yapmayı öğretir.", "28": "Bir yılda öğrendiklerimizle kendi görevimizi baştan sona çözüyoruz.", "29": "Adım adım düşünmeyi, plan yapmayı ve hatamızı vazgeçmeden düzeltmeyi öğrenmek için.", "30": "Her işin bir sırası vardır; sırayı bilmek işi kolaylaştırır.", "31": "Kurallara göre karar vermek, \"ne yapsam?\" diye kaldığımızda yolumuzu bulmamıza yardım eder.", "32": "Bir şey olunca başka bir şey başlar; makineler de böyle çalışır.", "33": "Zor bir iş, küçük parçalara bölünce kolaylaşır.", "34": "Robotlar da bizim gibi çevrelerini algılar; bu yüzden sensörleri tanıyoruz.", "35": "Etrafımızdaki teknolojiyi tanımak, onu güvenle kullanmayı öğretir.", "36": "Resimli bloklarla ekranda da kod yazılabildiğini görüyoruz.", "37": "Kendi küçük hikâyemizi kodlayıp başkalarına gösteriyoruz.", "38": "Bilgiyi gruplara ayırmak, düşüncemizi düzenler."};
HAFTALAR.forEach((h,i)=>{h.neden=NEDEN[i+1]||''});
const DONEM={1:['Başlangıç ve Yön Ustası','#16a34a'],2:['Robotla Tanışma','#2563eb'],3:['Kodla ve Çiz','#f97316'],4:['Hikâye Robotu + Minik Blok','#9333ea'],5:['Minik Robotçular: QR ve Robot Matı','#0d9488']};
/* Sürüm 15: programın esnekliği (tanıtım, müdire paneli, ana sayfa) */
const ESNEKLIK='Bu program bir yol haritasıdır. Sınıfın hızına, çocukların ilgisine ve okulun etkinlik takvimine göre konuların sırası ve süresi değiştirilebilir; bir konu tekrar edilebilir, öne alınabilir ya da birleştirilebilir. İşlenen her ders veli uygulamasına ve müdire paneline düşer.';
function esneklikHTML(){return '<div style="margin-top:12px;padding:12px 14px;border-radius:14px;background:#f0fdfa;border:1.5px dashed #0d9488;color:#134e4a"><b>🔄 Esnek programımız</b><br>'+ESNEKLIK+'</div>'}
const OYUNLAR={
 sagsol:['↔️','Sağ-Sol Macerası','sag-sol-macerasi.html'],
 minik:['🤖','Minik Robotçular','minikrobutcular.html'],
 robi:['🏝️',"Robi'nin Adası",'robinin adasii.html'],
 canli:['📱','Canlı Robot','canli robot.html'],
 gorev:['📲','QR görev kartları (Tale-Bot)','gorev.html'],
 mat:['🧩','Robot matları ve kartlar (yazdır)','matlar/index.html'],
 dev:['♜','Dev Taşlar (satranç)','dev-taslar.html']
};

/* ===== Anaokulu Robotik ve Kodlama · ortak veri (Sürüm 4) ===== */
const SITE='https://baris-ogretmen.github.io/site-1/';
const DEPO='https://baris-ogretmen.github.io/anaokulu-robotik/';
const WHATSAPP='905076319287';
const OKULLAR={
 tugcem:{ad:'Tuğçem Anaokulu',kisa:'Tuğçem',ig:'tugcemanaokulu',web:'https://www.tugcemanaokulu.com/',yer:'Beylikdüzü',logo:'img/tugcem.png',renk:'#16a34a',ders:{gun:4,bas:'12:00',bit:'13:20',not:'2 grup × 40 dk'}},
 melisa:{ad:'Melisa Çocuk Dünyası Anaokulu',kisa:'Melisa',ig:'melisacocukdunyasi',web:'melisa-okulumuz.html',webAd:'🏫 Okulumuzu tanıyın',yer:'Barış Mah., Eğitim Vadisi No:17, Beylikdüzü',logo:'img/melisa.png',renk:'#e11d48',ders:{gun:4,bas:'10:30',bit:'11:30'}},
 ornek:{ad:'Örnek Anaokulu',kisa:'Örnek',ig:'',web:'',yer:'Beylikdüzü · tanıtım amaçlı örnek okul',logo:'img/ornek.png',renk:'#9333ea',ornek:true}
};
const FB={apiKey:"AIzaSyAqeO-yQyQPnLsOqKmSNvVH23WPvneIjaU",authDomain:"shaped-totem-481514-c5.firebaseapp.com",projectId:"shaped-totem-481514-c5",appId:"1:519295049418:web:7d04e18c4ea36bc088de33"};
/* Sürüm 9: ders günü ve saati (panelden değişir, bulut: dersSaat.{okul}) */
const GUN_AD=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
function dersSaati(ok,bulut){const b=bulut&&bulut.dersSaat&&bulut.dersSaat[ok];const O=OKULLAR[ok]||(bulut&&bulut.okullar&&bulut.okullar[ok])||{};return b||O.ders||null}
function dersSaatYazi(d){if(!d||d.gun==null)return '';return GUN_AD[d.gun]+(d.bas?' · '+d.bas+(d.bit?'–'+d.bit:''):'')}
const FB_DOC='site_ayarlari/anaokulu_robotik';
function oyunLink(k){const f=OYUNLAR[k][2];return /^(dev-taslar|gorev|matlar\/)/.test(f)?f:SITE+f.split('/').map(encodeURIComponent).join('/')}
const telYaz=n=>{const s=String(n).replace(/\D/g,'').replace(/^90/,'0');return s.replace(/^(\d{4})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4')};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tarihYaz=(d,uzun)=>d.toLocaleDateString('tr-TR',uzun?{weekday:'long',day:'numeric',month:'long'}:{day:'numeric',month:'long'});
const isoGun=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
function haftaTahmin(){const b=isoGun(new Date());let i=0;HAFTALAR.forEach((h,k)=>{if(h.t<=b)i=k});return i}
function haftaAraligi(i){const a=new Date(HAFTALAR[i].t+'T12:00:00'),b=new Date(a);b.setDate(b.getDate()+4);return a.toLocaleDateString('tr-TR',{day:'numeric',month:'long'})+' – '+b.toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}
/* ===== Sürüm 2: okul programları, ders bağlantıları, dinamik okullar ===== */
const SURUM_SISTEM=12;
const ARALIK=(a,b)=>Array.from({length:b-a+1},(_,i)=>a+i);
/* Okulun konu sırası. once = bu sistemden önce işlenmiş konular. */
const PROGRAM_VARSAYILAN={
 tugcem:{once:[],sira:[29,30,1,2,3,4,5,6,7,8,9,10,31,11,12,32,13,14,15,33,16,17,38,18,19,34,35,20,21,36,22,37,23,24,25,26,27,28]},
 melisa:{once:[29,6,9,15],sira:[30,2,1,3,4,7,5,8,10,31,11,12,32,13,14,33,16,17,38,18,19,34,35,20,21,36,22,37,23,24,25,26,27,28]}
};
/* Sürüm 11: yeni konular (29–38) eklenmeden önce kaydedilmiş programlara yerleştirilir */
const PROGRAM_SURUM=11;
function programGuncelle(ok,p){if(!p||!p.sira)return programVarsayilan(ok);const tum=new Set([...(p.once||[]),...p.sira]);if(HAFTALAR.every((h,i)=>tum.has(i+1)))return p;const v=programVarsayilan(ok),once=(p.once||[]).slice();if(ok==='melisa'&&!tum.has(29))once.unshift(29);const sira=p.sira.slice();
 v.sira.forEach((n,i)=>{if(once.includes(n)||sira.includes(n))return;const onceki=v.sira.slice(0,i).reverse().find(m=>sira.includes(m));const ix=onceki?sira.indexOf(onceki)+1:0;sira.splice(ix,0,n)});v.once.forEach(n=>{if(!once.includes(n)&&!sira.includes(n))once.push(n)});const so=new Set(once);return {once:[...so],sira:[...new Set(sira)].filter(n=>!so.has(n)&&n>=1&&n<=HAFTALAR.length)}}
/* Örnek okul: sistemi tanıtmak için hazır işlenmiş dersler */
const ORNEK_YAYIN={29:Date.parse('2026-12-03T12:00:00'),30:Date.parse('2026-12-10T12:00:00'),1:Date.parse('2026-12-17T12:00:00'),2:Date.parse('2026-12-24T12:00:00')};
/* Paylaşım (önizlemeli) linki ve QR oyun yönlendirmesi */
function paylasLink(ok,n){return DEPO+'d/'+(OKULLAR[ok]?ok:'genel')+'-'+n+'.html'+(OKULLAR[ok]?'':'?o='+encodeURIComponent(ok))}
function oyunYonLink(n){return DEPO+'o/'+n+'.html'}
function programVarsayilan(ok){const p=PROGRAM_VARSAYILAN[ok]||PROGRAM_VARSAYILAN.tugcem;return {once:p.once.slice(),sira:p.sira.slice()}} /* Sürüm 11: yeni okullar sıfırdan (Niçin Robotik → Algoritma → yön…) */
const FILM={2:['WALL·E (2008)','Genel izleyici · çöp toplayan sevimli robot'],3:['WALL·E (2008)','Genel izleyici · robotun yolculuğu'],4:['WALL·E (2008)','Genel izleyici · aileyle birlikte'],5:['WALL·E (2008)','Genel izleyici · aileyle birlikte']};
const EV_KAYNAK=[['ScratchJr (tablet uygulaması, ücretsiz)','https://www.scratchjr.org/'],['Code.org (ücretsiz kodlama oyunları)','https://code.org/']];
function dersBaglantilari(ok,n,ekler){const h=HAFTALAR[n-1],L=[];
 (ekler||[]).forEach(x=>{if(x&&x.u)L.push({e:x.e||'🎬',t:x.t||'Video',u:x.u,tur:'video'})});
 h.o.forEach((k,i)=>L.push({e:OYUNLAR[k][0],t:(i===0?'Ders oyunu: ':'Atölye oyunu: ')+OYUNLAR[k][1],u:oyunLink(k),tur:'oyun'}));
 if(h.d<=2)L.push({e:'🧭',t:'Atölye oyunu: Yön Ustası',u:'yon-ustasi.html',tur:'oyun'});
 if(h.d>=2)L.push({e:'🤖',t:'Atölye oyunu: Robotun Yolu',u:'robot-yolu.html',tur:'oyun'});
 if(YT_ARAMA)L.push({e:'▶️',t:'Konu videosu: '+h.ad,u:'https://www.youtube.com/results?search_query='+encodeURIComponent(h.ad+' okul öncesi'),alt:'YouTube araması · izlemeden önce göz atın',tur:'yt'});
 if(h.d>=3)L.push({e:'🏠',t:'Evde denemek isterseniz: '+EV_KAYNAK[0][0],u:EV_KAYNAK[0][1],tur:'dis'});
 const f=FILM[h.d];if(f)L.push({e:'🎬',t:'Film: '+f[0]+' · nerede izlenir?',u:'https://www.justwatch.com/tr/arama?q='+encodeURIComponent(f[0].split(' (')[0]),alt:f[1],tur:'film'});
 L.push({e:'📄',t:"Dersin kitapçığı (6 sayfa · 3-4-5-6 yaş etkinlikleri)",u:pdfLink(ok,n-1),tur:'pdf'});
 L.push({e:'🌐',t:'Sitemden: Barış Öğretmen çalışmaları',u:SITE,tur:'site'});
 return L}
/* Sürüm 4: süzülmemiş YouTube araması çocuklara uygun olmayabilir → kapalı (bağımsız kontrol). Video gerekiyorsa panelden elle eklenir. */
const YT_ARAMA=false;
const BAG_RENK={video:'#dc2626',oyun:'#2563eb',yt:'#dc2626',dis:'#16a34a',film:'#7c3aed',pdf:'#f97316',site:'#0891b2'};
function alanAdi(u){try{return new URL(u,location.href).hostname.replace(/^www\./,'')}catch(e){return ''}}
function dersListesiHTML(L){return '<div class="bag">'+L.map((x,i)=>`<a class="bg" style="--c:${BAG_RENK[x.tur]||'#2563eb'}" href="${esc(x.u)}" target="_blank" rel="noopener"><span class="bn">${i+1}</span><span class="be">${x.e}</span><span class="bt"><b>${esc(x.t)}</b><small>${esc(x.alt||alanAdi(x.u))}</small></span><span class="ba">Aç ›</span></a>`).join('')+'</div>'}
function fsDeger(v){if(!v)return null;if('integerValue' in v)return +v.integerValue;if('doubleValue' in v)return v.doubleValue;if('stringValue' in v)return v.stringValue;if('booleanValue' in v)return v.booleanValue;if('nullValue' in v)return null;
 if(v.arrayValue)return (v.arrayValue.values||[]).map(fsDeger);if(v.mapValue){const o={},f=v.mapValue.fields||{};Object.keys(f).forEach(k=>o[k]=fsDeger(f[k]));return o}return null}
async function bulutOku(){try{const r=await fetch('https://firestore.googleapis.com/v1/projects/'+FB.projectId+'/databases/(default)/documents/'+FB_DOC+'?key='+FB.apiKey,{cache:'no-store'});if(!r.ok)return null;const d=await r.json();const o={};Object.keys(d.fields||{}).forEach(k=>o[k]=fsDeger(d.fields[k]));return o}catch(e){return null}}
async function yayinOku(){const b=await bulutOku();return b?(b.yayin||{}):null}
function okulBilgi(ok,bulut){return OKULLAR[ok]||(bulut&&bulut.okullar&&bulut.okullar[ok])||null}
function pdfLink(ok,i){return 'pdf/'+(OKULLAR[ok]?ok:'genel')+'-hafta-'+String(i+1).padStart(2,'0')+'.pdf'}
/* Sürüm 4: PDF 6 sayfa. 1. sayfa okula özel önizleme, 2-6 ortak (konu-NN-S.jpg). Eski 3 sayfalık PDF'ler pdf/eski/ içinde. */
const PDF_SAYFA=[['📰','Kapak ve veli bülteni'],['✏️','Çizgi Ustası'],['🧩','Kod Kartları'],['🔁','Örüntü Avcısı'],['🔍','Hata Avcısı'],['✂️','Robot Atölyesi']];
function pdfSayfa(n){if(typeof PDF_KONU!=='undefined'&&PDF_KONU[n])return [PDF_SAYFA[0]].concat(PDF_KONU[n]);return n>=29?[PDF_SAYFA[0],['🎯','Bu haftanın konusu']].concat(PDF_SAYFA.slice(2)):PDF_SAYFA}
/* Sürüm 16: konuya özel kitapçık sayfa adları (üretici: _uretici/pdf/basliklar.js) */
/*PDF_KONU_BASLA*/const PDF_KONU={};/*PDF_KONU_BIT*/
function onizLink(ok,i,s){s=s||1;const nn=String(i+1).padStart(2,'0');return s===1?'pdf/onizleme/'+(OKULLAR[ok]?ok:'genel')+'-hafta-'+nn+'-1.jpg':'pdf/onizleme/konu-'+nn+'-'+s+'.jpg'}
function okulLink(ok,i){const st=!!OKULLAR[ok];return DEPO+(st?ok+'.html':'okul.html?o='+encodeURIComponent(ok))+(i!=null?(st?'?':'&')+'h='+(i+1):'')}
const TUS_HTML='<div class="tus"><span style="background:#16a34a">⬆️ İLERİ<small>(yukarı)</small></span><span style="background:#dc2626">⬇️ GERİ<small>(aşağı)</small></span><span style="background:#facc15;color:#1e293b">⬅️ SOL<small>&nbsp;</small></span><span style="background:#2563eb">➡️ SAĞ<small>&nbsp;</small></span><span style="background:#f97316">▶️ BAŞLAT<small>&nbsp;</small></span></div><p class="ip" style="margin:6px 0 0;text-align:center">Tale-Bot’ta SOL ve SAĞ düğmesi robotu olduğu yerde döndürür.</p>';

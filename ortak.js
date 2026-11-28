const HAFTALAR=[
{t:'2026-11-30',d:1,ad:'Benim bedenim, benim yönüm',ne:'İLERİ (yukarı) ve GERİ (aşağı) yürüyüş, ön-arka, "dur" komutu; beden oyunları.',kaz:'Kendi bedenine göre ileri (yukarı) ve geri (aşağı) yönleri gösterir.',ev:'"Robot gibi yürü" oyunu: 3 adım İLERİ (yukarı), 2 adım GERİ (aşağı).',o:['sagsol']},
{t:'2026-12-07',d:1,ad:'Sağım nerede, solum nerede?',ne:'Sağ bileğe mavi, sol bileğe sarı bant; sağa-sola dönme oyunları.',kaz:'Kendi bedeninde sağını ve solunu ayırt eder.',ev:'Sağ elle kapıyı, sol elle pencereyi göstermek; bileğe renkli bant.',o:['sagsol','minik']},
{t:'2026-12-14',d:1,ad:'Ok kartlarıyla yol bulma',ne:'Renkli ok kartlarını (İLERİ (yukarı) yeşil, GERİ (aşağı) kırmızı, SOL sarı, SAĞ mavi) sıraya dizip arkadaşına yol göstermek.',kaz:'Ok kartının gösterdiği yönü hareketle eşleştirir.',ev:'Kâğıda 4 renkli ok çizip oyuncağa odada yol bulmak.',o:['robi','sagsol']},
{t:'2026-12-21',d:1,ad:'Ben robotum!',ne:'Bir çocuk komut verir, öbürü robot olur; komutların sırası önemlidir.',kaz:'İki-üç komutu sırayla verir ve uygular.',ev:'Ebeveyn robot olur, çocuk komut verir; sonra yer değiştirin.',o:['minik']},
{t:'2026-12-28',d:1,ad:'Robot matında kare kare',ne:'Robot matında kare sayarak ilerleme, hedef kareyi bulma.',kaz:'Bir hedefe kaç adımda gidileceğini sayarak tahmin eder.',ev:'Yerdeki halı/fayans karelerinde "kaç adımda varırım?" oyunu.',o:['robi','minik']},
{t:'2027-01-04',d:1,ad:'Tale-Bot ile ilk adım',ne:'Robotun İLERİ (yukarı) ve GERİ (aşağı) düğmeleri; önce tahmin et, sonra dene.',kaz:'Robota tek adımlık ileri-geri komutu verir.',ev:'"Robot kaç adımda kapıya varır?" diye tahmin oyunu.',o:['canli','minik']},
{t:'2027-01-11',d:1,ad:'Tale-Bot sağa-sola döner',ne:'Dönüş düğmeleri; robotun sağı ile bizim sağımız aynı mı?',kaz:'Robotun yönüne göre sağa-sola dönüş komutu verir.',ev:'Bir oyuncağı elinde tutup "sağa dön, sola dön" pratiği.',o:['canli','sagsol']},
{t:'2027-01-18',d:1,ad:'Yön Ustası rozeti',ne:'Kısa görev parkuru ve dönem kutlaması; her çocuk rozetini alır.',kaz:'Dört yönü (İLERİ (yukarı), GERİ (aşağı), sağ, sol) oyun içinde doğru kullanır.',ev:'Çocuğunuzdan robotla ne yaptığını size anlatmasını isteyin.',o:['sagsol','minik']},
{t:'2027-02-08',d:2,ad:'Robotun düğmeleri',ne:'Tale-Bot\'un renkli düğmeleri ve turuncu BAŞLAT düğmesi; komut gir, sonra başlat.',kaz:'Komutları girip BAŞLAT ile çalıştırmanın farkını açıklar.',ev:'"Önce plan, sonra başla" oyunu: üç hareketi söyleyip sonra yapmak.',o:['canli']},
{t:'2027-02-15',d:2,ad:'Hedefe git',ne:'Robot matında başlangıçtan hedef resme ulaşan komutları bulma.',kaz:'Basit bir hedef için 3-4 komutluk sıra oluşturur.',ev:'Evde oyuncağa "mutfağa git" yolunu ok kartlarıyla dizmek.',o:['robi','canli']},
{t:'2027-02-22',d:2,ad:'Engelden kaçış',ne:'Yoldaki engelin etrafından dolaşan komutlar; farklı yollar aynı yere varabilir.',kaz:'Bir engeli dolaşan alternatif yol önerir.',ev:'Yere yastık koyup etrafından dolaşan yol bulmak.',o:['robi']},
{t:'2027-03-01',d:2,ad:'Hata nerede?',ne:'Robot yanlış yere gidince hangi kartın yanlış olduğunu bulup düzeltme.',kaz:'Hatalı komutu bulur ve düzeltir.',ev:'Bilerek yanlış komut verin, çocuğunuz düzeltsin.',o:['robi','canli']},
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
{t:'2027-06-07',d:5,ad:'Şenlik provası',ne:'Robot şenliği için grup görevleri hazırlanır.',kaz:'Grup içinde görev paylaşır.',ev:'Çocuğunuz evde ailesine "robot sunucu" olsun.',o:['minik']},
{t:'2027-06-14',d:5,ad:'Robot Şenliği',ne:'Çocuklar robot görevlerini ailelerine/arkadaşlarına gösterir.',kaz:'Öğrendiklerini başkalarına anlatır ve gösterir.',ev:'Şenlikte gördüklerinizi çocuğunuzla konuşun.',o:['sagsol','minik']},
{t:'2027-06-21',d:5,ad:'Yıl sonu: Robotçu sertifikası',ne:'Yılın kısa tekrarı ve sertifika töreni.',kaz:'Yıl boyunca öğrendiği kavramları sayar.',ev:'Yazın 5 dakikalık robot oyunlarıyla tekrar.',o:['minik','robi','sagsol']}
];
const DONEM={1:['Yön Ustası','#16a34a'],2:['Robotla Tanışma','#2563eb'],3:['Kodla ve Çiz','#f97316'],4:['Hikâye Robotu + Minik Blok','#9333ea'],5:['Robot Şenliği','#dc2626']};
const OYUNLAR={
 sagsol:['↔️','Sağ-Sol Macerası','sag-sol-macerasi.html'],
 minik:['🤖','Minik Robotçular','minikrobutcular.html'],
 robi:['🏝️',"Robi'nin Adası",'robinin adasii.html'],
 canli:['📱','Canlı Robot','canli robot.html'],
 dev:['♜','Dev Taşlar (satranç)','dev-taslar.html']
};

/* ===== Anaokulu Robotik ve Kodlama · ortak veri (Sürüm 1) ===== */
const SITE='https://baris-ogretmen.github.io/site-1/';
const DEPO='https://baris-ogretmen.github.io/anaokulu-robotik/';
const WHATSAPP='905076319287';
const OKULLAR={
 tugcem:{ad:'Tuğçem Anaokulu',kisa:'Tuğçem',ig:'tugcemanaokulu',web:'https://www.tugcemanaokulu.com/',yer:'Beylikdüzü',logo:'img/tugcem.png',renk:'#16a34a'},
 melisa:{ad:'Melisa Çocuk Dünyası Anaokulu',kisa:'Melisa',ig:'melisacocukdunyasi',web:'',yer:'Barış Mah., Eğitim Vadisi No:17, Beylikdüzü',logo:'img/melisa.png',renk:'#e11d48'}
};
const FB={apiKey:"AIzaSyAqeO-yQyQPnLsOqKmSNvVH23WPvneIjaU",authDomain:"shaped-totem-481514-c5.firebaseapp.com",projectId:"shaped-totem-481514-c5",appId:"1:519295049418:web:7d04e18c4ea36bc088de33"};
const FB_DOC='site_ayarlari/anaokulu_robotik';
function oyunLink(k){const f=OYUNLAR[k][2];return /^dev-taslar/.test(f)?f:SITE+f.split('/').map(encodeURIComponent).join('/')}
function pdfLink(ok,i){return 'pdf/'+ok+'-hafta-'+String(i+1).padStart(2,'0')+'.pdf'}
function okulLink(ok,i){return DEPO+ok+'.html'+(i!=null?'?h='+(i+1):'')}
const telYaz=n=>{const s=String(n).replace(/\D/g,'').replace(/^90/,'0');return s.replace(/^(\d{4})(\d{3})(\d{2})(\d{2})$/,'$1 $2 $3 $4')};
const esc=t=>String(t==null?'':t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const tarihYaz=(d,uzun)=>d.toLocaleDateString('tr-TR',uzun?{weekday:'long',day:'numeric',month:'long'}:{day:'numeric',month:'long'});
const isoGun=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*6e4);return z.toISOString().slice(0,10)};
function haftaTahmin(){const b=isoGun(new Date());let i=0;HAFTALAR.forEach((h,k)=>{if(h.t<=b)i=k});return i}
function haftaAraligi(i){const a=new Date(HAFTALAR[i].t+'T12:00:00'),b=new Date(a);b.setDate(b.getDate()+4);return a.toLocaleDateString('tr-TR',{day:'numeric',month:'long'})+' – '+b.toLocaleDateString('tr-TR',{day:'numeric',month:'long'})}
/* Yayındaki haftalar: Firestore (herkese açık okuma, REST) */
async function yayinOku(){try{const r=await fetch('https://firestore.googleapis.com/v1/projects/'+FB.projectId+'/databases/(default)/documents/'+FB_DOC+'?key='+FB.apiKey,{cache:'no-store'});if(!r.ok)return null;const d=await r.json();const y=d.fields&&d.fields.yayin&&d.fields.yayin.mapValue&&d.fields.yayin.mapValue.fields||{};const o={};Object.keys(y).forEach(ok=>{o[ok]={};const f=(y[ok].mapValue&&y[ok].mapValue.fields)||{};Object.keys(f).forEach(n=>{const v=f[n];o[ok][n]=+(v.integerValue||v.doubleValue||0)||1})});return o}catch(e){return null}}
const TUS_HTML='<div class="tus"><span style="background:#16a34a">⬆️ İLERİ<small>(yukarı)</small></span><span style="background:#dc2626">⬇️ GERİ<small>(aşağı)</small></span><span style="background:#facc15;color:#1e293b">⬅️ SOL<small>&nbsp;</small></span><span style="background:#2563eb">➡️ SAĞ<small>&nbsp;</small></span><span style="background:#f97316">▶️ BAŞLAT<small>&nbsp;</small></span></div>';

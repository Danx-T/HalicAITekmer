// Senaryo verisi. Her seçenek anlık değişimleri, varsa takip olayını ve risk koşulunu içerir.
const sectors=[
['Yapay zekâ','Diyalog','bot','Müşteri destek asistanı',6200,0.78,6,`
İlk cevabı kim yazacak?|Bir e-ticaret ekibi her sabah 600 destek talebiyle uyanıyor. Asistanın iade koşullarını bazen uyduruyor. İlk gösterime iki gün kaldı.|1|0
Taslakları temsilciye onaylat|p8 t9 e-5|Temsilcilerin düzeltmelerinden bir test seti çıktı.|p7
Sadece kargo sorularını otomatikleştir|p12 d4 c-14
Tam otomasyonu canlı göster|d15 e-7|Gösterimden iki referans müşteri geldi.|c35 t8|p|Yanlış iade sözü ekran görüntüsüyle yayıldı.|t-14 c-12
Önce çağrı merkezinde bir vardiya geçir|t12 d6 e-9
#
Faturayı kim ödeyecek?|Uzun sohbetler hesaplama maliyetini üçe katladı. En büyük aday tüm geçmişi her mesajda hatırlayan bir sistem istiyor.|10|2
Özet belleği geliştir|p11 c-26 e-4|Kısa bağlam sunucu giderini düşürdü.|b-5
Sınırsız pakete zam yap|r20 d-9 t-3
Karmaşık işleri küçük modele devret|c18 p-6|Yeni yönlendirme modeli performans testini geçti.|b-6|p|Kalite düşüşü destek kuyruğunu uzattı.|e-10 t-6
Müşteriye kendi altyapısında kur|c38 e-12 d-5
#
Arşivin anahtarı|Bir çağrı merkezi on yıllık yazışmalarıyla modeli eğitmeni teklif ediyor. Kayıtların hangi amaçlarla toplandığı belirsiz.|6|1
İzinli ve ayıklanmış örneklerle çalış|p9 t12 c-22
Yapay örneklerle küçük bir deney yap|p8 e-5|Testler nadir şikâyetleri de yakaladı.|t7|p|Yapay diyaloglar aksanları yansıtamadı.|p-3
İçeriği taşımadan yerinde değerlendir|c24 t7 e-14
İşi reddet ve açık veriyle demo yayınla|t5 d10 p-2
#
Gece yarısı güncellemesi|Model sağlayıcın yeni sürümü açtı. Asistan daha doğal konuşuyor ama eski araç çağrılarının bir kısmı artık çalışmıyor.|4|4
Eski sürüme sabitle|c-11 e8 b3
İki sürümü aynı anda sınayarak geç|p13 e-7 c-17
Bağımsız model katmanı yaz|p17 c-36 e-8|İkinci sağlayıcı fiyat kırdı.|b-7
Araçları kapatıp sohbeti öne çıkar|d11 p-8 e5
#
Banka kapıda|Bir banka özel bir asistan istiyor. Altı haftalık entegrasyon, diğer müşterilere ayıracağın zamanı yutabilir.|5|3
Ücretli keşif çalışması sat|c48 e-8 t5
Genel ürünü bırakıp özel sürüme geç|c120 d-17 p-5 e-12
Ortak altyapıyla pilot öner|c-23 p9|Pilot üç şubeye genişledi.|c105 d10|t|Satın alma komitesi takvimi erteledi.|e-6
Uygulama mağazasında eklenti yayınla|d17 c-25 t3`],
['Oyun','Piksellab','pad','Bağımsız mobil oyun',92,0.72,4,`
İlk beş dakika|Kadıköy’deki oyun buluşmasında on kişiden yedisi öğretici bölümü yarıda kapattı. Bir yayıncı yarın yeni sürümü deneyecek.|7|0
Anlatımı kaldır ve oynarken öğret|p13 e-8|İlk bölümü bitirenler arkadaşlarını davet etti.|d7
Yeni açılışı oyuncularla birlikte tasarla|t12 p7 c-12
Yayıncıya sadece bölüm sonunu göster|d16 t-4|Görüntüler binlerce kez paylaşıldı.|c27 d6|p|Erken test yorumları tanıtımı gölgeledi.|d-9 t-5
Yayını ertele ve demoyu sat|c24 d-6 p6
#
Yayıncının teklifi|Hızlı büyüyen bir yayıncı mağaza görünürlüğü karşılığında tüm satışlardan kalıcı bir pay talep ediyor.|6|1
Avans karşılığında anlaş|c95 r-24 d9
Tek bölge için lisans ver|c34 r-6 t4
Kendi topluluğunla çıkış yap|d13 t7 e-9
Süreli bir deneme için pazarlık et|c-12 e-4|Yayıncı süreli kampanyaya ikna oldu.|c55 d9|t|Reklam bütçesi başka bir oyuna gitti.|d-5
#
Sanal dükkân|Oyuncular galibiyetleri satın alan rakiplerden endişeli. Bir sponsor yeni kostümlere talip, tasarım takvimin ise dolu.|0|2
Yalnızca görsel kostüm sat|t13 r8 c-18
Tek seferlik ücretli sürüm çıkar|r24 d-12
Sponsor turnuvası düzenle|c35 d8 e-13
Topluluğa tasarım araçları aç|p10 t6 e-6|Oyuncular ilk kostüm paketini çıkardı.|d7
#
Hile dalgası|Haftalık sıralamanın zirvesi imkânsız skorlarla dolu. Turnuvaya saatler kaldı ve ödül sponsoru arıyor.|4|4
Sıralamayı dondur ve hatayı gider|p14 d-5 t6
Finali stüdyoda canlı oyna|d14 t6 c-28
Sunucuda skor doğrulamaya geç|p17 b4 e-8
Turnuvayı takım görevine çevir|t11 e-5|Ekip modu kalıcı bir topluluk yarattı.|d13|d|Takım kurmak zor geldi, lobi boş kaldı.|d-6
#
Konsol vitrini|Bir platform oyunu ilk sayfaya taşıyabilir. Bunun için kontrolcü desteğini ve erişilebilirlik ayarlarını iki ayda bitirmelisin.|9|3
Dış stüdyoyla konsola taşı|c-50 d13|Vitrin satışı beklentiyi aştı.|c140|p|Sertifikasyon yeni yıla kaldı.|c-12
Önce erişilebilirlik paketini çıkar|p10 t13 e-6
Mobil sezon finaline yoğunlaş|d16 r6 c-21
Taşıma haklarını başka stüdyoya ver|c75 r-10 e7`],
['Finans','Akçe','coin','KOBİ nakit akışı aracı',1850,0.83,9,`
Excel’den ilk adım|Karaköy’de üç esnaf aynı şeyi soruyor. Cuma günü ödemelerini yaptıktan sonra kasada ne kadar kalacak? Ellerinde birbirinden farklı tablolar var.|10|1
Tabloları elle eşleyip ücretli deneme yap|c22 t8 e-10
Tek bir içe aktarma şablonu yaz|p14 d-3
Muhasebe ofisleriyle ortak tasarla|t10 d8 c-20|Ofis seni iki müşterisiyle tanıştırdı.|d9
Tahmin ekranını fuarda ön satışa aç|d15 e-5|Ön siparişler geldi.|c42|t|Esnaf örnek rapor görmeden ödeme yapmadı.|d-6
#
Çift görünen fatura|Bir işletme aynı faturayı iki kez görmüş. Tahmin motoru bunu iki borç sayıyor. Sabahki demoda yeni veri aktarımı da var.|4|2
Aktarımı durdurup kayıtları eşle|p14 t8 e-9
Geçici kontrol için uzman al|c-26 t14 e4
Şüpheli satırları ayrı göster|p8 t7 d3
Etkilenen firmalara ücretsiz geçiş sun|d9 t11 c-21
#
Bayi mi doğrudan mı?|Bir yazılım dağıtıcısı ürününü kendi markasıyla satmak istiyor. Müşterilerle ilişkin değişecek.|5|3
Beyaz etiket lisansı sat|c88 r-14 d-6
Kendi markanı koruyup komisyon ver|d15 r-9
Muhasebecilere eğitim serisi başlat|t9 d10 e-10|Eğitim kaydı yeni ofislere ulaştı.|d8
Sadece büyük firmalara teklif götür|r22 c-19|Çerçeve sözleşme imzalandı.|c60|t|Satış döngüsü uzadı.|d-9
#
Kopuk bağlantı|Veri ortağın hafta sonu bakımına giriyor. KOBİ’lerin ilk maaş ödeme takvimi ise aynı gün başlayacak.|1|4
Son güncelleme saatini göster ve uyar|t12 p5
Yedek sağlayıcıyla anlaş|p15 b6 e6
Kontrollü dosya yüklemeye geç|p7 e-10 c22
Müşterilere tek tek destek ver|t19 e-12
#
Yıl sonu stres testi|Ulusal bir perakendeci yüz mağazasını taşıyabilir. Mali işler ekibi önce tahmin hatalarını ve istisnaları inceleyecek.|3|1
Bağımsız doğrulama yaptır|t17 c-32
Sınırlı pilotu ücretlendir|c45 p7 e-8
Kapsamlı teklifle ihaleye gir|c-24 e-5|İhaleyi kazandın.|c145 d12|p|Rakip daha iyi hata raporu sundu.|d-5
Küçük esnafa yıl sonu paketi sun|d14 r5 t-2`],
['Sağlık','İyiGün','heart','Klinik randevu planlama',5200,0.8,10,`
Boş kalan saatler|Bir klinikte her beş randevudan biri boş kalıyor. Sekreter ek bir ekran kullanmak istemiyor. Denemeyi nasıl başlatırsın?|0|1
Sekreterin yanında akışı yeniden tasarla|p9 t10 e-6
İsimsiz örnek takvimle prototip yap|p15 c-13
Tek branşa ücretli kurulum yap|c28 t3 d-4
Yöneticilere toplu tanıtım yap|d14 c-12|İki klinik denemeye katıldı.|t9 c18|p|İş akışı soruları yanıtsız kaldı.|t-7
#
Bekleme listesi|İki hasta aynı boşluğu seçti. Klinik yöneticisi yeni bir randevu açmadan önce çakışmanın kök nedenini görmek istiyor.|4|2
Eşzamanlı rezervasyon kilidi geliştir|p16 c-16 e-4
Manuel onay kuyruğuna dön|e-8 t11 c12
İkinci bir klinikle test günü yap|d10 t7 c-15
Rezervasyonu kaldırıp bildirim aracı ol|r-10 d17 e7
#
Mahremiyet sınırı|Bir hastane yöneticisi doluluk raporu yanında isimleri de görmek istiyor. Kaynak planlamak için toplam sayılar yeterli olabilir.|6|0
Sadece toplu doluluk raporunu göster|t15 p6
Erişim rollerini uzmanla gözden geçir|t12 p12 c-28
Varsayımsal verilerle ayrı demo hazırla|d12 e-7
Özel raporu kapsam dışı bırakıp eğitim sat|c35 d-4 t6
#
Klinik zinciri|Yeni şubeler farklı yazılımlar kullanıyor. Tüm bağlantıları aynı anda kurarsan küçük kliniklerin talepleri gecikecek.|1|3
Bağlantıları birer birer aç|t9 p9 e-5
Kurulum ekibi için ortak bul|c40 r-9 d7
Tek bağlantı katmanına yatırım yap|c-37 p16|Şubeler aynı arayüze geçti.|b-4 d9|p|İki eski sistem uyumlu çıkmadı.|e-9
Mevcut kliniklere destek paketini sat|c25 r9 e-8
#
Sağlık kongresi|Kongre komitesi son dakika bir sahne verdi. Bir klinik yöneticisi de seninle gelmeyi teklif etti. Sahnede ne gösterirsin?|8|3
Klinikle ölçülmüş doluluk sonuçlarını sun|t14 d8 c-18
İnteraktif bir örnek takvim kur|d16 e-8|Kongre standı satışa döndü.|c88|p|Bağlantı aksayınca demo kısa kesildi.|t-6
Kapalı oturumda ücretli eğitim ver|c53 t6
Kongreyi pas geçip sistemi sadeleştir|p11 e10`],
['İklim','Filiz','leaf','Enerji izleme platformu',3900,0.76,7,`
İlk sayaç|Bir atölyenin elektrik faturası ikiye katlandı. Sahibi tek bir makineyi suçluyor ama karşılaştırma yapacak veri yok.|11|0
Bir haftalık ölçüm düzeni kur|p12 t6 c-14
Faturadan hızlı bir ön analiz sat|c26 e-6
İki atölyeyi karşılaştırmalı pilota al|t9 d10 e-9
Sensör üreticisiyle tanıtım yap|d15 r-5|Üretici iki kurulumun bedelini karşıladı.|c24
#
Görünmeyen tüketim|Gece çalışan kompresör tahmin modelini şaşırttı. Tasarruf iddianı nasıl güncelleyeceksin?|4|4
Hata aralığını ve ölçüm sınırlarını yayınla|t16 d-3
Modeli vardiya bazında yeniden kur|p17 e-9
Sahada bağımsız ölçüm yaptır|t10 p9 c-21
Sabit ücretli enerji izleme hizmetine geç|c21 r7 d-5
#
Kazancı bölüşelim|Fabrika sabit ücret yerine yalnızca gerçekleşen tasarruftan pay vermek istiyor. Üretim hacmi değişirse farkı ölçmek zorlaşacak.|10|1
Taban ücret ve sınırlı prim öner|r11 t5 e-4
Kazanç ortaklığını kabul et|c-18 d8|Yeni vardiya ile tasarruf arttı.|c90|p|Hat kapandığı için tasarruf ölçülemedi.|c-17
Donanımı peşin sat|c69 r-14
İşletme ekiplerine atölye düzenle|t9 d12 e-11
#
Yeşil etiket|Bir marka sonuçları kampanyasında kullanmak istiyor. Eklenecek ikinci tesis henüz ölçülmedi.|8|3
Sadece ölçülen tesisi anlat|t16 d6
İkinci tesiste ücretli analiz yap|c40 p6 e-8
Ortak teknik rapora yatırım yap|p10 t13 c-30
Vaka çalışmasını açık bir seminere dönüştür|d17 e-9
#
Kış tarifesi|Bir sanayi bölgesi ortak satın alma planlıyor. Kış gelmeden bir mahalle ölçeğinde tüketim haritası istiyorlar.|3|2
Tesis başına ayrı lisans sun|r15 d-4 t6
Birlikte ölçekleme ihalesine gir|c-35 p7|Paket sözleşme kabul edildi.|c145 d12|t|Karar gelecek bütçe dönemine kaldı.|e-5
Mevcut tesislerde verimliliği derinleştir|p14 e5
Kurulum eğitimini yerel ekiplere lisansla|c53 d9 r-5`],
['Donanım','Parkio','chip','Akıllı otopark sistemi',4500,0.68,11,`
Bariyerin önünde|Kampüs otoparkında giriş sayacını göstereceksin. Aynı beslemeye bağlı ekran ve kart okuyucu, motor çalıştığında bazen kapanıyor.|1|2
Güç hattını ayır ve uzun test yap|p16 c-19
Bariyeri elle yönetip sayacı doğrula|t10 p7 e-7
Kontrollü masaüstü demosuna dön|d8 e7 p3
Hazır kontrol ünitesi kirala|c-25 d12 t7|Kampüs deneme alanını büyüttü.|c29
#
Kayıp araç|Sistem beş boş yer gösteriyor, görevli yalnızca iki boş yer görüyor. Peş peşe geçen araçların kaydı tek satır olmuş.|4|4
Çift algılama ile yönü doğrula|p17 c-24
Görevliye düzeltme ekranı ekle|p8 t11 e-6
Bir hafta gözlem yap ve hata oranını yayınla|t17 e-7
Yazılımı giriş yetkisine odakla|d11 r-7 e9
#
Seri üretim mi?|Bir site yönetimi otuz kapı için teklif istiyor. Tedarikçi bu akşama kadar toplu alım indirimi sunuyor.|5|1
Kapora alarak ilk beş kapıyı kur|c44 t7 e-8
Otuz kiti peşin sipariş et|c-59 p6|Tüm kitler kabul edildi.|c149 d12|p|Hatalı partinin değişimi gecikti.|c-20 t-8
Yalnızca yazılımı lisansla|r-8 e9 d13
Montajı yerel ortağa devret|t7 d13 r-6
#
Sahada yağmur|İlk sağanakta dış ünitelerde yanlış okumalar başladı. Garanti kayıtları büyüyor ve montajcılar farklı ilçelerde.|9|4
Tüm dış kutuları değiştir|c-35 t18 p8
Riskli noktaları önce yenile|p11 t8 e-9
Saha ortağına bakım sözleşmesi ver|b6 e16 t9
Kapalı otopark pazarına yönel|d13 e6 r-6
#
Filo ihalesi|Bir filo şirketi bariyer durumunu uzaktan izlemek istiyor. Teslim koşulu üç farklı marka kontrol kartıyla uyumluluk.|1|3
Protokol dönüştürücü geliştir|p13 c-29|Üç marka da testi geçti.|c125|p|Bir firma arayüzünü değiştirdi.|e-9
Tek markalı depolara satış yap|c41 d6
Üreticiyle ortak bakım ağı kur|d14 t10 r-6
Özel entegrasyon bedeli iste|c66 e-12 d-3`],
['Eğitim','Derslik','book','Kişisel öğrenme uygulaması',175,0.85,3,`
Bir derslik şans|Öğrenciler uygulamayı indiriyor ama ilk alıştırmayı tamamlamıyor. Bir öğretmen cuma günü tek bir ders saati ayırdı.|0|0
Sınıfta sessizce gözlem yap|p12 t8 e-6
Dersi küçük takımlarla oyuna çevir|d15 p5 c-16
Öğretmenle tek konuya odaklan|p14 d-2|Öğretmen yeni bir alıştırma seti hazırladı.|t9
Öğretmenlere canlı eğitim sat|c29 e-9 t6
#
Seri bozuldu|Öğrenciler günlük seri kaybolmasın diye rastgele yanıt veriyor. Etkileşim yüksek görünse de öğrenme ilerlemiyor.|4|2
Puanı ustalık ölçümüne bağla|p15 d-4 t7
Haftalık tekrar planı getir|p10 e-5 t9
Seriye mola hakkı ver|d10 t7
Öğretmen paneli için uzmanla çalış|p13 t12 c-28
#
Okul kapısı|Bir kolej tüm sınıfları için indirim bekliyor. Öğrenciler ise kendi hesaplarıyla yaz tatilinde devam etmek istiyor.|5|1
Yıllık okul lisansı sat|c80 r-13
Bireysel aile paketine odaklan|d13 r7 e-9
Kulüp öğretmenleriyle deneme başlat|d11 t9 c-17|Pilot komşu okullara yayıldı.|c42|t|Takvim sınav haftasına denk geldi.|d-5
Ders içeriklerini ayrı sat|c31 p8 e-7
#
Kopya mı ipucu mu?|Çözüm asistanının son adımı doğrudan verdiği fark edildi. Öğretmenler ipuçlarını ders planında kullanmak istiyor.|11|4
Cevabı kapatıp yönlendirici soru sor|t16 p7 e-6
Öğretmene seviye ayarı ekle|p16 c-19
Canlı çözüm atölyesi yap|c33 t9 e-11
Dersleri bağımsız tekrar moduna çevir|e9 d10 p-3
#
Sınav mevsimi|Sınava iki ay kaldı. Bir yayınevi sana soru havuzunu açabilir ancak kendi logosunu tüm ekranlarda görmek istiyor.|6|3
Sınırlı koleksiyon için anlaş|p13 d9 r-6
Kendi deneme sınavını hazırla|p10 e-12|Sınav sonuçları yeni kayıt getirdi.|c85 d11|p|Soruların zorluğu eleştirildi.|t-7
Öğretmen topluluğuna telifli üretim aç|t15 d11 c-29
Yayınevine raporlama modülü sat|c56 e-8`],
['Pazaryeri','Semt','shop','Yerel üretici pazaryeri',480,0.75,5,`
Boş raflar|Balat’taki üreticiler alıcı bekliyor, alıcılar ise seçenek bulamıyor. İlk hafta sonuna kadar bu döngüyü kırmalısın.|2|1
Tek sokakta on dükkânı sisteme al|d12 t8 e-8
Siparişleri elle topla|c25 p6 e-10
Önce üretici katalog aracını geliştir|p16 c-14
Mahalle tadım günü düzenle|c-24 d16|Komşu semtten yeni satıcılar geldi.|t10 d9|d|Yağmur etkinliği erken bitirdi.|e-5
#
İlk kötü yorum|Kurye gecikince sipariş hasarlı ulaştı. Üretici paketin sağlam çıktığını söylüyor. İki taraf da seni aradı.|8|4
Zararı karşıla ve kontrol listesi ekle|c-20 t17 p6
Üreticiyle ortak teslim noktası kur|t9 p8 e-6
Yeni lojistik firmasıyla anlaş|t13 e8 b4
Sadece mağazadan teslimi aç|d-7 p12 e9
#
Komisyon pazarlığı|En çok satış yapan beş dükkân kendi sitelerini açmayı düşünüyor. Bu dükkânlar vitrinin yarısını dolduruyor.|10|0
Yüksek hacme indirim uygula|d16 r-13 t6
Sabit mağaza üyeliği çıkar|r12 p8 c-16
Ortak sadakat programı kur|d10 t10 e-9|Mağazalar müşterileri birbirine yönlendirdi.|d9
Bağımsız mağazalara yazılım kirala|c41 d-5 e-6
#
Yeni semt|Beşiktaş’tan gelen talep artıyor ama iki yakaya aynı gün teslimat için henüz düzenli bir hat yok.|5|3
Sınırlı günlerde toplu sevkiyat yap|d12 t7 e-6
Depo için yer kirala|b8 p12 d15
Yerel bir dağıtıcıyla ortak ol|r-7 e12 d9
Balat’ta mağaza başına satış artır|r12 t6 p5
#
Bayram yoğunluğu|Kurumsal bir müşteri yüzlerce hediye kutusu istiyor. Bazı üreticilerin tek fırını var ve normal siparişler de devam ediyor.|9|2
Önce kapasiteyi satıcılara teyit ettir|t14 p8
Sadece küçük kurumsal paketi al|c54 e-8
Tüm sipariş için ek vardiya aç|c-33 e-10|Kutular zamanında teslim edildi.|c150 t8|e|İki fırında üretim yarıda kaldı.|c-22 t-10
Ön sipariş sistemini herkese aç|d16 r7 c-25`]
].map(([name,iconName,icon,product,price,margin,extra,deck])=>({name,sample:iconName,icon,product,price,margin,extra,deck:deck.trim().split('\n#\n')}));


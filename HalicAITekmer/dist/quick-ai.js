// Üç günlük ikinci kısa oyun. Tutarlar TL.
const quickAI={
 nodes:{
 '':[48000,0,6,'“İadeyi onayladık.”','“Asistan dün yüz kişiye yanıt verdi. Üçüne hakkı olmayan iade sözü verdi. Yarın iki mağazayı daha açalım mı?”','Selin, bugün yeni bir hatayı nasıl önleyeceğini soruyor.',[
 ['Riskli yanıtları insan onayına al','8.000 TL · Temsilcilerle hataları sınıflandır'],['Mağaza kurallarını ayrı tut','14.000 TL · Yanıtın dayandığı kuralı göster']]],
 A:[40000,2,4,'Onay kuyruğu doldu.','“Hatalı iadeleri yakaladık. Ama yüz mesajın sekseni temsilciyi bekliyor. Müşteri üç saattir cevap alamadı.”','Zehra · Pilot kaydı, 80 bekleyen mesaj.',[
 ['Yalnızca iadeleri onaya düşür','9.000 TL · Basit sorulara anında yanıt ver'],['İkinci bir denetçi ekle','15.000 TL · Bütün mesajlara çift kontrol getir']]],
 B:[34000,2,1,'Kural dün değişmiş.','“Mağazaları ayırdık. Fakat kurallardan biri eski. Bu sabah bir müşteri geçen ayın kampanyasını gördü.”','Kerem · İki farklı tarihe ait politika bulundu.',[
 ['Yürürlük tarihini kontrol et','12.000 TL · Süresi dolan kurala yanıt verme'],['Kaynağı temsilciye doğrulat','5.000 TL · Onay verene kadar taslakta bekle']]],
 AA:[31000,1,6,'Paketim hiç gelmedi.','“Asistan bu mesajı kargo sorusu saydı. Müşteri aslında parasını istiyormuş. İki niyet içeren soruları da denedin mi?”','Kırk basit soru geçti. Karma talepler denenmedi.',[
 ['Mağazaları aynı gün aç','13.000 TL · Yoğun saatte canlıya çık'],['Karma sorulara ikinci inceleme ekle','7.000 TL · Tek mağaza ile sınırlı pilot yap']]],
 AB:[25000,0,6,'Hızın fiyatı.','“Hata görmedik. Ama çift kontrol bu fiyatla zarar yazdırıyor. Temsilci süresini de teklife kattınız mı?”','Çift kontrol sürüyor. Birim maliyet yeniden hesaplanmalı.',[
 ['Tüm mağazalara sabit fiyat ver','20.000 TL · Bir aylık denetim yükünü üstlen'],['Onaylanan yanıt başına ücret iste','6.000 TL · Maliyet tablosuyla masaya otur']]],
 BA:[22000,3,6,'Kural yoksa ne olur?','“Kampanya sona erdi. Yeni metni yarın yayınlayacağız. Aradaki sekiz saatte asistan ne söyleyecek?”','Geçersiz kurallar otomatik olarak durduruldu.',[
 ['Talebi temsilciye devret','10.000 TL · Belirsiz sorulara dönüş süresi tanımla'],['Kampanya yanıtlarını durdur','3.000 TL · Mağazanın kararını bekle']]],
 BB:[29000,4,6,'“Okumadan onayladım.”','“Gece vardiyasında biri birikmiş taslaklara topluca onay vermiş. Eski kampanya beş müşteriye gitti.”','Hata tekrarlanıyor. Sabah yönetim kurulu var.',[
 ['Gönderimi durdurup beş vakayı incele','8.000 TL · Onay geçmişini ve düzeltmeyi göster'],['Bütün mağazalara ücretsiz destek ver','22.000 TL · Gönül almak için ek vardiya kur']]]
 },
 finals:{
 AAA:['İki mağaza bekliyor.',18000,'YAYIN DURDU','Aynı mesaj hem kargo hem iade içeriyordu. Yanlış sınıflandırma ikinci mağazada da tekrarlandı. Selin ilk faturayı durdurdu.','31.000 − 13.000 kurulum = 18.000 TL','İki niyet içeren 20 örnekle yeni bir test hazırla.',4],
 AAB:['Güvenli bir ilk adım.',40000,'ÜCRETLİ PİLOT','Karma sorular temsilciye ulaştı. İlk mağaza iki hafta için 16.000 TL ödedi. İkinci mağaza bekleme süresini izleyecek.','31.000 − 7.000 test + 16.000 = 40.000 TL','Müşterinin bekleme süresiyle yanlış iade sayısını birlikte ölç.',5],
 ABA:['Satış var, marj yok.',17000,'ZARARLI SATIŞ','İlk ay için 12.000 TL tahsil ettin. Kontrollerin maliyeti ise 20.000 TL. Yeni mağaza aynı koşulları istiyor.','25.000 − 20.000 gider + 12.000 = 17.000 TL','Bir onayın kaç dakika sürdüğünü yeniden ölç.',4],
 ABB:['Doğru yanıta prim.',46000,'İLK SÖZLEŞME','Temsilci süresini fiyatına kattın. Selin 27.000 TL’lik ilk kullanım paketini imzalayıp ödedi.','25.000 − 6.000 hazırlık + 27.000 = 46.000 TL','Paket yenilemesinde onay başına gerçek maliyeti kontrol et.',5],
 BAA:['Boşlukta da çalıştı.',36000,'ÜCRETLİ PİLOT','Kaynağı olmayan sorular müşteri temsilcisine gitti. Mağaza geçiş dönemini kapsayan deneme için 24.000 TL ödedi.','22.000 − 10.000 destek + 24.000 = 36.000 TL','Temsilcinin cevaplayamadığı mesajlar için bir sıra kur.',1],
 BAB:['Sekiz saat sessizlik.',19000,'BEKLEYEN TEKLİF','Yanlış söz verilmedi. Sabah olduğunda 60 mesaj bekliyordu. Mağaza yanıt süresini görmeden imza atmayacak.','22.000 − 3.000 hazırlık = 19.000 TL','Kesinti anında ilk bilgilendirme mesajını kimin göndereceğini belirle.',0],
 BBA:['Denetim masası.',35000,'İNCELEME ÜCRETİ','Selin eksik kontrolü kayıtlar üzerinden gördü. Başka mağazalarda aynı sorunu araman için 14.000 TL ödedi. Otomasyon hâlâ kapalı.','29.000 − 8.000 inceleme + 14.000 = 35.000 TL','İnceleme gelirini düzenli satışlardan ayır.',2],
 BBB:['Gönüller alındı.',7000,'NAKİT DARALDI','Beş müşteri doğru bilgiyi aldı. Toplu onay hâlâ açık. Selin, aynı sorun tekrarlanırsa destek bütçenin yetmeyeceğini söylüyor.','29.000 − 22.000 destek = 7.000 TL','Toplu işlemleri ayırıp hataların tekrar edip etmediğini ölç.',4]
 }
};


// Son gün kapsamı değiştiren üçüncü seçenekler.
quickAI.nodes.AA[6].push(["Eski konuşmaları çevrimdışı yeniden oynat", "4.000 TL · Yeni mağaza açmadan karma talepleri sına"]);
quickAI.finals.AAC=["Kayıtlarda bir ipucu.", 27000, "KAPALI TEST", "Geçmiş mesajlarda “gelmedi” sözcüğü hem takip hem iade için kullanılmış. Selin canlıya geçişi erteledi. Yeni test listesi hazır ama bu hafta ödeme yok.", "31.000 − 4.000 test = 27.000 TL", "İki anlam taşıyan mesajların kaçında yanlış işlem yapıldığını ölç.", 2];
quickAI.nodes.AB[6].push(["Günlük inceleme kotasıyla anlaş", "9.000 TL · Kotayı aşan talepler ertesi güne kalsın"]);
quickAI.finals.ABC=["Kota öğlen doldu.", 31000, "SINIRLI SÖZLEŞME", "Mağaza 15.000 TL ödedi. İlk gün öğlen kota dolunca bekleme süresi uzadı. Sözleşme kârlı ama müşteri aynı kotayla yenilemeyecek.", "25.000 − 9.000 inceleme + 15.000 = 31.000 TL", "Yoğun saatler için ayrı birim fiyat teklif et.", 1];
quickAI.nodes.BA[6].push(["Dönüş saati verip talepleri sıraya al", "6.000 TL · Mesajları sakla, politika gelince sırayla yanıtla"]);
quickAI.finals.BAC=["Sabah kuyruğu.", 16000, "SÜRELİ BEKLEME", "Müşterilere sabah dönüş sözü verdin. Yeni metin iki saat geç geldi. Yanlış iade yapılmadı ama verdiğin süreyi kaçırdığın için mağaza pilotu uzattı.", "22.000 − 6.000 kuyruk = 16.000 TL", "Kural gecikirse bekleyen müşterilerin nasıl haberdar edileceğini belirle.", 0];
quickAI.nodes.BB[6].push(["Toplu onayı kapatıp riskli işleri ayır", "12.000 TL · İadelerde tek tek onay iste"]);
quickAI.finals.BBC=["İşlem başına bir onay.", 26000, "KADEMELİ AÇILIŞ", "Beş yanlış mesaj düzeltildi. Mağaza kargo yanıtlarını açmak için 9.000 TL ödedi. İadeler temsilcide kaldığı için henüz tam hizmet bedeli alamıyorsun.", "29.000 − 12.000 düzenleme + 9.000 = 26.000 TL", "Temsilci başına düşen iade yükünü ölç.", 5];

# Girişim Macerası 2

Türkçe, tek oyunculu bir Haliç AI TEKMER girişimcilik simülasyonu. Karakterler, maliyetler ve teklifler kurgusaldır. Gerçek bir yatırım, destek veya gelir vaadi içermez.

## Başlatma

ZIP dosyasını tamamen çıkarıp dist/index.html dosyasını tarayıcıda aç. Alternatif olarak tek dosyalık Girisim-Macerasi-V2.html sürümünü kullanabilirsin. Oyun internet bağlantısı, sunucu veya API anahtarı gerektirmez.

## İlk ay provası

“Yolculuğa başla” düğmesiyle yeni oyun açtığında kısa bir prova başlar. Kasa ve enerjiyi tanı, odak düğmelerinin göstergelere etkisini karşılaştır ve ilk iki karttan birini seçerek ayı tamamla. Bu örnek ay ayrı hesaplanır. Oyunun kayıtları, başarımları ve gerçek ayın seçimleri değişmez.

“Atla” ile doğrudan oyuna geçebilirsin. Kayıtlı oyuna döndüğünde prova otomatik açılmaz. Tekrar denemek için ana menüde Rehber veya oyun içindeki kitap simgesinden “İlk ayı dene” seçeneğini kullan.

## Etkinlik demosu

Hızlı oyun menüsünde Parkio’yu seç. A → A → A kararlarıyla üç kapıya kurulum sözü ver. Son ekranda “Diğer sonu gör” düğmesine dokun. İlk iki karar aynı kalırken tek kapıda ücretli pilotun sonucu nasıl değiştirdiğini göster. İkinci hikâye Diyalog, yanlış iade sözü veren bir yapay zekâ asistanını konu alır. Son gün üç karar arasından seçim yapabilirsin. Her hikâyenin 12 farklı sonu var. 90 saniye hedef süredir. Geri sayım yoktur.

## Aylık gündem ve pilotlar

Şubattan ekime kadar haziran hariç sekiz ayda iki gündem arasından seçim yaparsın. Ayı kapatmadan önce diğer gündeme geçip teklifleri karşılaştırabilirsin. Odak, uzman, ekip ve teslim planı korunur. Yalnızca karar kartını tekrar seçmen gerekir. Haziran ve kasımda yatırım görüşmeleri, aralıkta Demo Günü var.

Aylık gündem nakit durumuna, müşteri kaybına, ekip moraline, piyasa koşullarına, hedefe ve önceki teslimlere göre şekillenir. Önceki kararların gerekçesini Günlük bölümünde görebilirsin. Eski V2 kayıtlarındaki açık ay aynı kartla tamamlanır, yeni gündemler sonraki aydan itibaren devreye girer.

Her sektörde küçük ve büyük kapsamlı pilot teklifleri bulunur. Birini kabul edersen bedeli bir sonraki ayın sonundaki kalite ölçümüne bağlanır. Hedefi tutturursan tam ödeme alırsın. Bir ila üç puan eksik kalırsan yalnızca ölçüm bedeli ödenir. Daha düşük sonuçta ödeme alamazsın. Koşulları karar ekranında ve bekleyen işi Günlük bölümünde bulabilirsin. Bu tek seferlik tahsilatlar aylık satıştan ayrı kaydedilir. Müşteri panosundaki üç aylık teslim, pilottan bağımsız bir sözleşmedir.

## Tam oyun

- Sekiz sektörden birini, aşamanı, sermayeni, ekibini, müşteri tipini, pazar koşullarını ve elindeki kanıtı seç.
- Her çeyreğin başında müşteri panosuna dokun. Bir hedef ve belge için söz ver. İlk çeyrekte başlangıç belgen geçerlidir. Sonrakilerde yeni kanıt gerekir.
- Ofiste ekibini yönet. Kalite göstergesine dokunarak bir saha testi planla. Uzmanlar somut birer belge oluşturur.
- Haziran ve kasımda yatırımcıyla tutar, pay ve ortaklık koşullarını görüş. Morali düşen çalışanlarını rakibe kaptırabilirsin.
- Karar günlüğünden önceki bir aya dön. Dört alternatif kayda kadar farklı yolları saklayabilir, tamamladığın ortak dönemleri kıyaslayabilirsin.
- Yıl sonunda jüri üç soruyu senin oyun kayıtlarından üretir. Çevrimdışı ve kurallı çalışır. Kurucu raporunu HTML, sayısal sonuçları CSV olarak indir. Raporu tarayıcından PDF olarak yazdırabilirsin.

## Veriler

Otomatik kayıt tarayıcıya ve dosya konumuna bağlıdır. V1 kayıtları ayrı tutulur. Özel modda kayıt kalıcı olmayabilir. Kurum bağlantılarına tıklarsan ilgili web sayfası açılır. Girişim adı ve görüşme notları otomatik gönderilmez.

## Geliştirme

Node.js 20 veya üstü yeterlidir. Harici paket yoktur. Bu klasörde aşağıdaki komutları çalıştır.

    node test.cjs
    node build.cjs

Testler 24 kısa oyun sonunu, 240 provayı, 91 farklı senaryo kartını, pilot kabul eşiklerini, sekiz tam sezonu, jüriyi, raporları, bulmacaları, alternatif yolları ve 6.912 ek otomatik oyunu kontrol eder. İkinci komut tüm görselleri, stilleri ve betikleri tek bir taşınabilir HTML dosyasına gömer.

## Kaynak haritası

- dist/sectors.js, dist/events.js ve dist/world.js sektörleri, müşteri profillerini, açılışları ve ekip kurallarını tanımlar.
- dist/scenarios.js aylık gündemleri, sektör pilotlarını ve ödeme koşullarını belirler.
- dist/engine.js aylık nakit, enerji, talep, güven, rekabet ve iki senaryo arasındaki farkları hesaplar.
- dist/studio.js, dist/app.js, dist/lab.js ve dist/paths.js ofisi, destekleri, kayıtları ve raporları gösterir.
- dist/tutorial.js yeni oyun provasını ve örnek ay sonu hesabını yönetir.
- dist/jury.js jüri oturumunu ve görüşme notlarını hazırlar.
- dist/sprint.js ve dist/quick-ai.js kısa oyunları içerir.
- dist/art.js, dist/art, dist/style.css ve dist/studio.css çizimleri ve ekran düzenini içerir.

## Hesaplama

Motor parasal işlemleri bin TL biriminde bir ondalıkla işler. Faaliyet sonucu satışlardan hizmet ve sabit giderler çıkarılarak hesaplanır. Yatırım kasaya tek seferlik girer. Ay sonu kasası, ay başı kasası, faaliyet sonucu ve diğer işlemlerin toplamıdır.

Bağımsız ekip, TEKMER yolundaki olayları ve seçimleri aynı piyasa ve şans değerleriyle tekrarlar. Ofis indirimi, uzmanlar, atölye ve TEKMER projeleri bu ikinci yola uygulanmaz. Nakit veya enerji tükenirse sonraki aylar varsayımsal olarak gösterilir. Sonuçlar oyun kurallarından türetilir.

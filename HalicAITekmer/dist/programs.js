// Opsiyonel üç aylık TEKMER projeleri, yalnızca destekli akışa uygulanır.
const programs=[
 [
 ['Prototip stüdyosu','Ürün',1,'p',56,'e-4','p6 c24','Sahada karşılaştığın bir sorunu tekrar edilebilir bir testle göster.','Prototipin gösterimden geçti. Deneme kurulumu için ilk bütçe açıldı.'],
 ['Müşteri keşfi','Strateji',11,'d',35,'c-8','d9 t7','Potansiyel müşterilere ulaş ve ilk dar pazarı tanımla.','Görüşmelerin sonunda gönüllü bir müşteri grubu kuruldu.']
 ],
 [
 ['Güven masası','Hukuk ve süreç',6,'t',64,'e-5','t7 b-4','Pilot sözleşmelerini, ürün sorumluluklarını ve müşteri iletişimini gözden geçir.','Standart kapsam anlaşmaları, aylık destek giderini düşürdü.'],
 ['Pilot satış','Satış',5,'rev',61,'c-13','c48 d7','Teklifleri satışa dönüştür. Altıncı ay kapanışında satış eşiğine ulaş.','Pilotun ilk referans anlaşmasını getirdi.']
 ],
 [
 ['Test laboratuvarı','Kalite',4,'p',87,'c-18','b-7 t12','Ürünü daha zor kullanım koşullarında dene ve aksayan adımları onar.','Test takımı hataları erken yakaladı. Bakım gideri azaldı.'],
 ['Sürdürülebilir ekip','Operasyon',9,'e',67,'c-14','e15 p10','İş yükünü paylaştır, mola ver ve ekibin hızını koru.','Takımın ortak çalışma düzeni teslimatları hızlandırdı.']
 ],
 [
 ['Yatırım provası','Yatırım',3,'d',79,'e-7','c95 t7','Sahneden önce istikrarlı müşteri talebini kanıtla.','Talep verilerin bir kurumsal müşteriyi ücretli denemeye ikna etti.'],
 ['Referans ağı','İletişim',8,'t',88,'e-6','d14 c50','Müşteri deneyimlerini ölç ve güven puanını koru.','Üç müşteri ürününü kendi çevresine önerdi.']
 ]
];
function planFor(g,j=g.log.length){
 const q=Math.floor(j/3);
 const idx=j%3===0?g.program:g.log[q*3]?.program;
 return idx==null?null:{idx,q,data:programs[q][idx]}
}
function progressText(z,s){
 const [,,,k,v]=z.data;
 return k==='rev'?'Aylık satış · '+money(s[k])+' / '+money(v):stats[k]+' · '+s[k]+' / '+v
}
function processPlan(g,s,m){
 const z=planFor(g);
 if(!z||m%3!==0)return null;
 const [title,,,k,v,,effects,,message]=z.data;
 let won=s[k]>=v,detail=progressText(z,s);
 if(won)apply(s,effects);
 return {title,won,detail,effects:won?effects:'',story:won?message:'Dönem hedefi tutmadı. Sonraki program için farklı bir odak deneyebilirsin.'}
}
const playbooks=[
 ['Destek ekibine son on zor konuşmayı hangi aşamada bir insana ilettiğini sor.','Kişisel bilgi içermeyen 20 örnekle küçük bir test havuzu oluştur.','Taslak kabul oranını ve düzeltme süresini ölç.','Yanıt doğrulama ve temsilci onay akışı'],
 ['Beş yeni oyuncunun ilk beş dakikasını müdahale etmeden izle.','En çok terk edilen bölüme iki öğretici alternatif hazırla.','İlk bölüm tamamlama ve ertesi gün dönüş oranlarını kıyasla.','Oynanabilir demo ve oyuncu geri bildirimi'],
 ['Üç KOBİ ile haftalık tahsilat planını nasıl çıkardıklarını konuş.','Örnek bir tabloyla mükerrer fatura ve eksik ödeme durumlarını dene.','Tahmin edilen ve gerçekleşen bakiyeleri karşılaştır.','Tahmin hatası ve veri kalitesi raporu'],
 ['Bir kliniğin randevu değişikliklerini hangi sırayla işlediğini öğren.','Sahte randevularla iki rezervasyonun çakıştığı bir senaryo kur.','Randevu oluşturma süresini ve çakışma sayısını ölç.','Örnek takvim ve iş akışı çizimi'],
 ['Bir atölyeyle vardiya saatlerini ve ölçüm ihtiyacını eşleştir.','Örnek tüketim eğrisinde boş saatleri ve veri eksiklerini işaretle.','Üretim hacmine göre değişen tüketimi aynı koşullarda karşılaştır.','Ölçüm sınırları ve örnek tüketim raporu'],
 ['Otopark görevlisiyle yanlış sayım yaşanan üç geçişi tarif et.','Masaüstü prototipinde peş peşe giriş ve geçersiz kart durumlarını kaydet.','Sayacı elle tuttuğun geçiş çizelgesiyle karşılaştır.','Prototip videosu ve geçiş hata tablosu'],
 ['İki öğretmenle öğrencilerin takıldığı bir konuyu belirle.','Aynı konuyu iki farklı örnekle anlatan kısa bir alıştırma tasarla.','Tamamlama ve aynı hatayı tekrar etme oranlarını karşılaştır.','Örnek ders ve geri bildirim özeti'],
 ['Bir mahallede beş üreticinin kapasitesini ve teslim saatini öğren.','Küçük bir ürün listesiyle stok ve teslim akışını elle dene.','Eksiksiz sipariş oranını ve teslim süresini ölç.','Sipariş akışı ve birim maliyet tablosu']
];
function recap(l){
 const s=l.a.state,b=l.before,h=s.profit-b.profit;
 if(s.c<=0)return 'Satış ve tek seferlik ödemeler bu ayki giderleri karşılayamadı. Günlükten finansman kararlarını tekrar inceleyebilirsin.';
 if(s.e<=0)return 'Takım bu tempoyu sürdüremedi. Ek işlerin ve teslim sözlerinin yükünü hafifletmeyi dene.';
 if(l.m===12)return 'On iki aylık kararların jüri dosyanda. Hedefini ve aynı koşullarda bağımsız ilerleyen girişimini karşılaştırabilirsin.';
 if(s.c<l.a.cost*1.45&&s.profit<0)return 'Yeni satış olmadan iki aylık sabit gideri karşılayacak paran kalmadı. Bir sonraki kararında ödeme tarihini öne çekmeyi düşün.';
 if(s.e<28)return 'Mesai uzadı. Yorgunluk yeni müşteri kazanmayı zorlaştırıyor. Ekip için bir mola planlayabilirsin.';
 if(s.p>=30&&b.p<30)return 'İlk kullanılabilir sürüm çıktı. Artık satışa dönüşümdeki prototip kısıtı kalktı.';
 if(s.p<30)return 'İlk kullanıcılar ürünü hâlâ deneme sürümü olarak görüyor. 30 ürün puanına ulaşmak satış potansiyelini artırır.';
 if(s.t>=70&&b.t<70)return 'Müşterilerin ürünü önermeye başladı. Güven 70 veya üstünde kaldıkça her ay daha az talep kaybedeceksin.';
 if(l.a.lost>l.a.newQty)return 'Kaybettiğin müşterilerin sayısı yeni gelenleri aştı. Destek veya ürün geliştirmeyle ayrılma oranını düşürebilirsin.';
 if(s.n>b.n)return 'Ekibin büyüdü. Yeni maaşlar aylık sabit giderine dahil. Yeni ekip arkadaşın üretimi ve satış kapasitesini destekleyecek.';
 if(s.profit>=0&&b.profit<0)return 'Bu ay satış gelirleri işletme giderlerinin tamamını karşıladı. Bir sonraki sınavın bunu kalıcı hâle getirmek.';
 if(s.v<b.v)return 'Finansman ve ortaklık kararlarından sonra kurucu payın %'+s.v+' oldu. Yeni kaynakla hangi hedefi yakalayacağını belirle.';
 if(s.d<32)return 'Ürünün daha fazla müşteriye ulaşabilir. Satışa zaman ayırmak veya pazarlama görüşmesi yapmak talebi yükseltir.';
 return h>0?'Geçen aya göre faaliyet sonucun '+money(round(h))+' iyileşti. Tek seferlik ödemeler bu hesaba dahil değil.':h<0?'Faaliyet sonucun geçen aya göre '+money(round(-h))+' geriledi. Birim fiyatı, müşteri kaybını ve sabit gideri birlikte incele.':'Faaliyet sonucun değişmedi. Satışları ve sabit gideri şirket defterinden takip edebilirsin.'
}


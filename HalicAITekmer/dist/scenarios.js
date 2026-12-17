// Teklifler yalnızca ay başında kesinleşmiş bilgilere dayanır.
// Aynı ay içinde odak veya uzman değiştirmek gündemi yeniden çekmez.
const pilots=[
 ['İade kuyruğunda bir vardiya','İade gerekçesi ile kargo sorusu aynı mesajda gelince iki farklı yanıt çıkıyor. Mağaza, temsilci düzeltmelerini de sayacak.','Bir mağazada taslak yanıtları sına','Üç mağazanın iade kuyruğunu bağla','Yanlış yanıtları sınıflandırıp ekibe eğitim ver','Karma mesajları temsilciye ayır',1],
 ['Yarın yeniden oynarlar mı?','Yayıncı ilk gün indirmelerine bakmıyor. Aynı oyuncuların ertesi gün geri dönüp dönmediğini görmek istiyor.','Tek bölümde iki açılış dene','İki bölgede haftalık sezon aç','İlk bölümün oynanış kaydını lisansla','Oyuncularla bölüm sonunu yeniden yaz',7],
 ['Kapanıştan önce son kontrol','Bir muhasebe ofisi aynı iadeyi hem banka hem kasa dosyasında görüyor. Sonucu kendi defteriyle karşılaştıracak.','Bir haftalık hareketleri eşleştir','Üç şubenin ay sonu dosyasını birleştir','Dosya temizliği için sabit ücret al','Eşleşmeyen kayıtları ayrı incele',10],
 ['Pazartesi sabahı','Sekreter telefondayken internetten de randevu geliyor. Klinik, aynı saati iki kişiye vermeden kaç talebi işleyebildiğini ölçecek.','Tek hekimin takvimini dene','İki şubede eşzamanlı rezervasyonu aç','Sekreterlere takvim eğitimi sat','Çakışan saatlere elle onay ekle',4],
 ['Vardiya farkı','İki hat aynı parçayı farklı hızlarda üretiyor. Fabrika, yalnızca benzer üretim koşullarındaki tüketimi karşılaştırmayı kabul ediyor.','Tek hatta vardiya ölçümü yap','İki tesiste ortak ölçüm başlat','Geçmiş faturaları ücretle incele','Eksik vardiyaları ölçümden ayır',11],
 ['Gece sayımı','Giriş defterinde iki araç var, sayaçta tek geçiş görünüyor. Yönetim, ödemeyi görevlinin kaydıyla eşleşen geçiş oranına bağlamak istiyor.','Tek kapıda gece vardiyasını izle','Üç kapıda eşzamanlı sayım kur','Mevcut kayıtların inceleme raporunu sat','Çift geçişleri görevliyle tek tek incele',4],
 ['Bir hafta sonra aynı soru','Öğretmen doğru yanıtı ezberleyenlerle konuyu öğrenenleri ayırmak istiyor. Öğrenciler bir hafta sonra farklı bir örnek çözecek.','Bir sınıfta iki alıştırma dene','Tüm sınıflarda tekrar sınavı kur','Öğretmene soru hazırlama eğitimi ver','Yanlış cevapları öğrencilerle incele',0],
 ['Raf ile sepet arasında','Son ürün dükkânda satılırken uygulamadan da sipariş geliyor. Üretici birliği zamanında ve eksiksiz teslim oranını izleyecek.','Üç dükkânda stok ayırmayı dene','Tüm mahallede teslim saati garantisi ver','Dükkânlara stok sayım hizmeti sat','Tükenen ürünleri elle teyit et',9]
];
function pilotCard(game){
 const i=game.cfg.ind,t=tracks[i],s=game.a;
 const [title,body,small,large,service,repair,person]=pilots[i];
 const kpi=currentMetric(s,i),month=game.log.length+2;
 // Kapsam ve ödeme girişimin bugünkü ölçümüne göre teklifte sabitlenir.
 const limited=Math.min(96,Math.max(Math.min(t.threshold,kpi+4),kpi+1));
 const full=Math.min(100,Math.max(t.threshold,kpi+6));
 const project=(label,now,target,pay,partial,large)=>({
  label,now,kind:3,pilot:{month,target,pay,partial,large,metric:t.kpi}
 });
 return {id:'pilot-'+i,title,body,scene:2,person,options:[
  project(small,'c-9 e-4 p4',limited,34,12,false),
  project(large,'c-24 e-8 d6',full,78,19,true),
  {label:service,now:'c21 e-10 d-3',kind:2},
  {label:repair,now:'p9 t8 e-8',kind:1}
 ]};
}
function settlePilot(deal,kpi){
 const {target,partial,pay,large,metric}=deal;
 const outcome=kpi>=target?'accepted':kpi>=target-3?'partial':'missed';
 const [story,effects]={
  accepted:['Kabul testi geçti. Alıcı sözleşme bedelini ödedi ve kapsamı genişletmek için teklif istedi.','c'+pay+' t6'],
  partial:['Alıcı yalnızca ölçüm için ödeme yaptı. Kalan ödeme için yeni bir deneme istiyor.','c'+partial+' e-3'],
  missed:['Alıcı teslimi reddetti. Ödeme yapılmadı. Ekibin hata raporunu hazırlıyor.',large?'t-6 e-4':'t-3 e-2']
 }[outcome];
 return {...deal,outcome,story:metric+' %'+kpi+' geldi. Hedef %'+target+' idi. '+story,effects}
}

const situations={
 firstBuyer:`İlgi var, imza yok|Bir aday fiyat sordu, sonra sessiz kaldı. Satın almayı kimin onayladığını hâlâ bilmiyorsun.|5|1
Karar vericiyle kısa bir görüşme ayarla|t10 d6 e-6
Kurulum ücretini kaldır|r-9 d16
Bir haftalık örnek çalışma sat|c18 p4 e-10
En çok sorulan işlevi tek başına sun|p10 d5 c-10`,
 churn:`Abonelik neden bitti?|Eski bir müşteri iptal ekranında “kullanmadık” seçeneğini işaretledi. Bunun fiyatla mı yoksa alışkanlıklarla mı ilgili olduğunu bilmiyorsun.|0|1
Ayrılanları arayıp ilk kullanım adımlarını düzelt|t12 p6 e-9
Daha küçük bir paket sun|r-10 t6 d12
Kurulum görüşmelerine bir ay bütçe ayır|c-18 t15 e5
Az kullanılan işlevlerin bakımını bırak|b-4 t-5 e10`,
 burnout:`Nöbeti kim devralacak?|Akşam desteğini hep aynı kişi üstleniyor. Yeni bir teslim tarihi vermeden önce nöbet düzenini konuşmak gerekiyor.|9|4
Bir hafta destek saatlerini kısalt|e15 d-5
Bir aylık dış destek satın al|c-26 e16 t6
Tekrarlanan işleri otomatikleştir|c-15 p11 e-3
İki teslimi erteleyip ekibe izin ver|e23 t-7`,
 recovery:`İkinci bir şans|Önceki teslim kapanmadı. Alıcı, yeni bir tarih vermeden önce hangi kısmı doğrulayabildiğini soruyor.|4|1
Eksik adımı birlikte tekrar dene|t12 p7 e-10
Sınırlı teslim için bağımsız test yaptır|c-22 t15 p8
Kalan işi iptal et ve destek süresi tanı|c-12 e7 t6
Görüşmeyi kapatıp temel ürüne dön|p14 d-6 e6`,
 repeatOrder:`Aynı şartlarla bir yer daha mı?|İkinci ekip de aynı fiyatı istiyor ama bu kez yerinde eğitim bekliyor. Yol masrafını kim üstlenecek?|5|1
Yol dahil tek seferlik kurulum sat|c39 e-13 d-3
Eğitimi ayrı fiyatlandır|r8 c16 t-4
Yerel ortağa satış komisyonu ver|d13 r-7 e9
Önce eğitim kılavuzunu hazırla|p9 t10 c-15`,
 margin:`Her satışın bir maliyeti var|Destek süresini de hesaba katınca standart paketin fiyatı tartışma konusu oldu. Yeni teklifini nasıl yazarsın?|10|0
Yoğun kullanım için ek ücret koy|r12 d-6
Kurulum adımlarını otomatikleştir|b-4 c-18 p7
Destek saatlerini yeniden sınırla|e12 t-5 b-3
Aylık bakım hizmeti için ön ödeme al|c32 e-8|Bakım dönemi başladı. Ayrılan saatlerde yeni satış görüşmesi yapılamadı.|d-5 e-3`,
 procurement:`Satın alma sırası|Görüşmeyi yapan kişi bütçeyi onaylayamıyor. Kurumun satın alma ekibi örnek teslim dosyası ve ayrı fiyat kalemleri istedi.|6|1
Bir bölüm için ücretli keşif öner|c25 t5 e-9
Teklif dosyasını uzmanla hazırla|c-19 t12 d6
Satın alma ekibiyle bir deneme planla|t10 p6 e-7
Küçük ekiplere de teklif götür|d14 r-6`,
 retention:`Destek masasında ilk gün|Yeni kullanıcıların ilk kurulumu tek başına tamamlayıp tamamlayamadığını görmek istiyorsun. Destek için ayırabileceğin süre sınırlı.|0|0
İlk kurulumu birlikte yap|t13 e-7
En çok sorulan adımı sadeleştir|p12 t5 c-14
Haftalık soru saati düzenle|t9 d7 e-8
Bir destek ortağıyla anlaş|b4 t8 e12`,
 capacity:`Takvimde tek boşluk|Bir tanıtım etkinliğiyle yeni sürümün denemesi aynı haftaya denk geldi. İkisine de tam zaman ayıramıyorsun.|11|3
Kısa bir kayıtla etkinliğe katıl|d8 e-4
Etkinliği atlayıp denemeyi tamamla|p11 e6 d-4
Sunumu dışarıdan birine hazırlat|c-17 d13
Küçük bir grubu denemeye davet et|p6 t8 e-6`
};

function businessCard(game,id){
 const s=game.a,ev=parseCard(situations[id]||common[id],id);
 const last=game.log.at(-1),t=tracks[game.cfg.ind];
 if(id==='sale')ev.body='İlk ayın ardından bir alıcı yalnızca kendi ekibinin kullanacağı bir sürüm istedi. Özel geliştirme için bu hafta fiyat bekliyor.';
 if(id==='signal')ev.body='Tanıtımdan sonra farklı istekler geldi. Hangisi için ödeme yapacaklarını henüz bilmiyorsun.';
 if(id==='margin')ev.body='Geçen ay '+money(last.a.state.rev)+' satış yaptın. Hizmet maliyeti '+money(last.a.variable)+', sabit giderler '+money(last.a.cost)+' tuttu. Bir sonraki teklifi nasıl fiyatlandırırsın?';
 if(id==='firstBuyer'&&s.total>0){ev.title='Yeni bir alıcı gerekiyor';ev.body='Artık ödeme yapan müşterin kalmadı. Fiyat isteyen bir aday görüşmeyi erteledi. Yeniden satışa nasıl başlarsın?'}
 if(id==='fund'&&!s.qty)ev.options[2].label='Kurulum için ön sipariş al';
 if(id==='speed'&&s.n===1)ev.options[1].label='İzmir için ilk çalışanını işe al';
 if(id==='churn')ev.body='Geçen ay '+last.a.lost+' müşteri ayrıldı, '+last.a.newQty+' yeni müşteri geldi. İptal notlarından birinde “kullanmadık” yazıyor. Sorun fiyat mı, ilk kullanım mı?';
 if(id==='burnout'){
  const member=s.team.reduce((a,b)=>a.mood<b.mood?a:b);
  ev.body=hires[member.id][0]+' son teslimlerden sonra nöbet değişikliği istedi. Morali '+member.mood+'/100. Aynı tempoyu sürdürürsen rakibin teklifini değerlendirebilir.';
  ev.options.forEach((o,i)=>o.morale=[10,14,4,20][i])
 }
 const pilot=id==='recovery'?pilotHistory(game):null;
 const outcome=pilot&&game.log.length+1-pilot.month<=3?pilot.outcome:null;
 if(id==='recovery')ev.body=(outcome==='partial'?'Alıcı, ölçüm ücretinin ötesine geçmek için yeni bir deneme istiyor. ':outcome==='missed'?'Pilot kabul testini geçemedi. ':t.client+' önceki teslimde eksik buldu. ')+'Yeni bir tarih vermeden önce hangi kısmı doğrulayabildiğini göstermen gerekiyor.';
 if(id==='rival')ev.body=t.rival+' benzer bir özelliği yarı fiyatına duyurdu. Rakip baskısı '+s.pressure+'/100. Yeni teklif isteyenler aradaki farkı soruyor.';
 if(id==='gap'){
  ev.body='Kasanda '+money(s.c)+' var. Aylık sabit giderin '+money(fixed(s,game.cfg,true))+'. Yeni satış gelmeden önce hangi ödemeyi güvenceye alırsın?';
  ev.options[2].label='Peşin ödediğin abonelikleri iptal edip iade al';
  ev.options[3].label='Kısa süreli bir danışmanlık işi bitir'
 }
 if(id==='people'&&s.n===5){ev.title='Takvim doldu';ev.body='Beş kişilik kadro dolu. Yeni teslimi yetiştirmek için işin bir kısmını dışarıya vermeyi düşünüyorsun.'}
 if(id==='tired'&&s.n===1){ev.body='Gündüz satış görüşmeleri yapıp gece ürünü geliştiriyorsun. Enerjin '+s.e+'/100. Bu tempoda bir teslim daha zor.';ev.options[3].label='Toplantıları tek güne topla'}
 if(id==='stage'){
  if(!s.qty)ev.options[1]={label:'İlk kullanıcı testini ve eksikleri paylaş',now:'t10 p4 d5'};
  if(!s.total)ev.options[2]={label:'İlk satış için maliyet hesabını göster',now:'t6 d10'};
  if(s.n===1)ev.options[3].label='Kurucu olarak öğrendiklerini anlat'
 }
 return ev
}

function pilotHistory(game){
 for(let i=game.log.length-1;i>=0;i--){
  const result=game.log[i].a.news.find(n=>n.outcome);
  if(result)return result
 }
}
function monthlyAgenda(game){
 const {cfg,a:s,log}=game,m=log.length+1,ind=cfg.ind;
 const used=new Set(log.map(l=>l.id)),last=log.at(-1),cost=fixed(s,cfg,true);
 const offers=[];
 function add(id,weight,reason){
  if(!used.has(id))offers.push({id,weight,reason})
 }
 const pilot=pilotHistory(game);
 if(pilot&&m-pilot.month<=3){
  if(pilot.outcome==='accepted')add('repeatOrder',136,'Pilot kabul edildi');
  else add('recovery',136,'Pilot bedelinin tamamı ödenmedi')
 }
 if(last.before.due?.month===m-1&&last.before.clientWins===s.clientWins)add('recovery',134,'Son teslimde hedef ve belge birlikte tamamlanmadı');
 if(s.c<cost*2&&s.profit<0)add('gap',154,'İki aylık sabit gider için nakit yetersiz');
 if(s.e<37)add('tired',150,'Enerji '+s.e+'/100');
 if(s.team.some(u=>u.mood<46))add('burnout',141,'Ekipte moral düştü');
 if(last.a.lost>last.a.newQty)add('churn',132,'Ayrılan müşteri sayısı daha yüksek');
 if(m===2){
  const f=fx(last.now);
  add(s.qty||f.c>0?'sale':f.d>=8?'signal':'test',135,'Ocak · '+last.label)
 }
 if(m<=5)add('pilot-'+ind,m===2?124:94,'Ücretli pilot · '+tracks[ind].kpi+' %'+currentMetric(s,ind));
 if(!s.qty)add('firstBuyer',103,'Henüz aktif müşteri yok');
 if(m===4)add(s.n===1?'solo':'people',118,'Ekip · '+s.n+' kişi');
 if(s.pressure>=52)add('rival',111,'Rakip baskısı '+s.pressure+'/100');
 if(s.t<45&&s.qty)add('trust',104,'Güven '+s.t+'/100');
 if(s.p<56)add('bug',89,'Ürün '+s.p+'/100');
 if(s.d<50&&s.qty)add('reach',88,'Talep '+s.d+'/100');
 if(cfg.audience===2)add('procurement',98,'Kurumsal satış süreci');
 if(s.qty)add('margin',cfg.goal===0?95:69,'Müşteri başına gelir ve giderler');
 if(s.qty)add('retention',cfg.goal===2?95:67,'Aktif müşteri · '+fmt(s.qty));
 if(m>=7&&s.qty&&s.p>=45&&s.c>=cost*2)add('speed',cfg.goal===1?114:93,'Yeni pazar için en az iki aylık sabit gider hazır');
 const networking=climate(game)[0]==='Yeni bağlantılar';
 add('capacity',networking?112:62,networking?'Etkinlik daveti · Yeni bağlantılar':'Bu ayın çalışma planı');
 // Her dönemde sektöre ait bir gündem açılır. Geçilmiş bir teklif daha sonra tekrar gelebilir.
 const available=[3,5,7,9].map((start,j)=>({start,j:j+1})).filter(x=>m>=x.start);
 for(const {start,j} of available){
  const weight=start===m?120:m===start+1?107:70;
  add('s'+ind+'-'+j,weight,sectors[ind].name+' · '+tracks[ind].kpi+' %'+currentMetric(s,ind))
 }
 if(s.pressure<52&&m>=7)add('rival',68,'Rakip yeni bir fiyat açıkladı');
 // İki konunun da önceki aylarda kapandığı dar durumlarda yeni bir alternatif sun.
 add(s.n===1?'solo':'people',46,'Ekip · '+s.n+' kişi');
 add('procurement',41,'Bir kurumdan gelen teklif talebi');
 add('retention',40,'Kurulum denemesi');
 add('bug',39,'Bir sonraki sürümün hazırlığı');
 offers.sort((a,b)=>b.weight-a.weight);
 return offers.filter((o,i)=>offers.findIndex(x=>x.id===o.id)===i).slice(0,2)
}
function agendaCard(game,topic){
 const {cfg,a:s}=game;
 if(topic.id==='pilot-'+cfg.ind)return pilotCard(game);
 if(topic.id.startsWith('s'+cfg.ind+'-')){
  const j=Number(topic.id.split('-')[1]);
  const ev=parseCard(sectors[cfg.ind].deck[j],topic.id);
  const pending=s.pending.find(n=>n.pilot&&n.month===game.log.length+1);
  if(cfg.ind===5&&j===3&&(!s.qty||game.log.some(l=>l.id==='s5-2'&&l.label==='Yalnızca yazılımı lisansla'))){
   ev.body='Bir montaj firması yağmurda yanlış okuma yapan dış üniteler için destek istiyor. Donanım masrafını üstlenirsen bakım sözleşmesini sana verecek.';
   ev.options[0].label='Deneme alanındaki kutuları yenile'
  }
  if(cfg.ind===3&&j===3&&!s.qty)ev.options[3].label='Kliniklere ücretli destek teklifi sun';
  if(cfg.ind===0&&j===4&&!s.qty)ev.body='Bir banka özel bir asistan istiyor. Altı haftalık entegrasyon ilk standart sürümünü geciktirebilir.';
  if(cfg.ind===1&&j===3&&!game.log.some(l=>l.id==='s1-2'&&l.label==='Sponsor turnuvası düzenle'))ev.body='Deneme liginde imkânsız skorlar var. Bir yayıncı, ödüllü turnuvaya bütçe ayırmadan önce bu skorları nasıl doğruladığını soruyor.';
  if(cfg.ind===5&&j===1&&currentMetric(s,5)>=90)ev.body='Toplam sayımın hedefi geçti. Ancak görevlinin kaydına göre iki araç peş peşe geldiğinde tek satır oluşabiliyor. Kabul testinde bu istisnayı nasıl ele alırsın?';
  if(pending&&j===1){
   ev.body=[
    'Pilotun son haftasında uzun iade konuşmaları işlem maliyetini üçe katladı. Mağaza tüm yazışma geçmişini korumanı istiyor. Yanıt doğruluğunu bozmadan maliyeti nasıl düşürürsün?',
    'Yayıncı yarın geri dönen oyuncuların oranını bekliyor. Sonuç çıkmadan mağaza görünürlüğü karşılığında satışlarından sürekli pay istedi.',
    'Pilot dosyasında bir iade hem banka hem kasa kaydında görünüyor. Müşteri kendi defterini bu akşam kapatacak. Aynı borcun iki kez sayılmasını nasıl önlersin?',
    'Pilot takviminde iki kişi aynı saati seçti. Klinik son ölçümden önce bu çakışmanın tekrarlanmayacağını görmek istiyor.',
    'Pilot sırasında gece çalışan kompresör ölçümleri değiştirdi. Fabrika şimdi hangi vardiyaları karşılaştırabileceğini soruyor.',
    'Gece senin sayacın beş boş yer gösterirken görevli iki yer saydı. Farkı peş peşe geçen araçlara kadar izledin. Kabul testi bu ay bitiyor. Neyi değiştirirsin?',
    'Tekrar sınavından önce öğrencilerin günlük seriyi korumak için cevapları rastgele işaretlediğini fark ettin. Öğretmen bağımsız öğrenmeyi nasıl ayırt edeceğini soruyor.',
    'Pilot siparişlerinden biri gecikti ve hasarlı ulaştı. Üretici paketin sağlam çıktığını söylüyor. Son teslim ölçümünden önce aynı sorunu nasıl önlersin?'
   ][cfg.ind]
  }
  return ev
 }
 return businessCard(game,topic.id)
}
function selectScenario(game){
 const m=game.log.length+1,s=game.a;
 if(!game.dynamic)return baseCard(game);
 if(m===12)return businessCard(game,'stage');
 if(m===11)return businessCard(game,s.v<100?'term':'offer');
 if(m===6)return businessCard(game,s.v<100?'partner':s.rev*sectors[game.cfg.ind].margin>=fixed(s,game.cfg,true)*.8?'revenue':'fund');
 const topics=monthlyAgenda(game);
 const selected=topics.find(t=>t.id===game.topic)||topics[0];
 const ev=agendaCard(game,selected);
 ev.topics=topics.map(t=>({...t,title:t===selected?ev.title:agendaCard(game,t).title}));
 ev.reason=selected.reason;
 return ev
}

function agendaView(ev){
 return `<div class="agenda" role="group" aria-label="Bu ay hangi konuyu ele alacaksın?">
 ${ev.topics.map(t=>`<button class="pick ${t.id===ev.id?'on':''}" data-act="topic:${t.id}" aria-pressed="${t.id===ev.id}">${t.id===ev.id?icon('check',15):icon('book',15)} ${esc(t.title)}</button>`).join('')}</div>
 <div class="cause">${esc(ev.reason)}</div>`
}
function pilotStatus(d,s){
 return `${names[d.month-1]} · ${d.title} · ${d.metric} şu an %${currentMetric(s,g.cfg.ind)}. Hedef %${d.target} · ${money(d.pay)}. En çok 3 puan eksikse ${money(d.partial)}.`
}
function pilotTerms(d){
 return `<div class="future"><b>${names[d.month-1]} sonu · ${d.metric}</b>
 <div class="line"><span>%${d.target} ve üzeri</span><b class="green">${money(d.pay)} · +6 güven</b></div>
 <div class="line"><span>%${d.target-3}–${d.target-1}</span><b>${money(d.partial)} · −3 enerji</b></div>
 <div class="line"><span>%${d.target-3} altı</span><b class="red">0 ₺ · ${d.large?'−6 güven, −4 enerji':'−3 güven, −2 enerji'}</b></div>
 <small>Ay sonundaki ölçüm geçerli. ${canAudit(g)?'Bu çeyrekte saha testi planlayabilirsin.':'Bu çeyrekte saha testi hakkını kullandın.'}</small></div>`
}

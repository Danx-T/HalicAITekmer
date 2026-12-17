// Her sektörün ayrı müşteri profili, rekabeti ve kalite göstergesi var.
// Fonksiyonlar yalnız oyun durumundan okur. Ana kayıt ve karşılaştırma aynı kuralları çalıştırır.
const tracks=[
 ['Selin','Destek müdürü','CevapJet','Doğru yanıt','İnsan kontrolünden geçen her yüz yanıt. %70 altında düzeltme gideri artıyor.','Hatalı iade sözünü yakalayan bir kontrol listesi görmem lazım.','20 zor soruya verilen cevapları karşılaştır','İade taleplerini nasıl doğruladın?','Onaylı yanıt seti','Bir asistan, iki politika','Asistanın iki mağazanın iade kurallarını karıştırıyor. İkinci mağaza yarın kendi örneklerine bakacak.','Yanıtı mağaza kuralına bağla','Temsilcilerin reddettiği yanıtları incele','İlk büyük iade','İlk ücretli mağaza asistanın ücretsiz iade sözü verdiğini söylüyor. Cevap kaynağını göremiyorsun.','Kural geçmişini gösteren sürümü çıkar','Tartışmalı cevapları temsilcilerle puanla'],
 ['İdil','Yayıncı','ArkaBahçe','Ertesi gün dönüş','İlk gün oyuncularından ertesi gün dönenlerin oranı. %35 altında oyuncu kaybı hızlanıyor.','İlk bölümü geçenlerin yarın geri geldiğini göster.','İlk bölümün iki sürümünü sına','Oyuncuların geri döndüğünü neyle ölçtün?','Oyuncu oturumu kaydı','Zor bir ikinci bölüm','Demonun ilk bulmacasını herkes geçiyor. İkinciye ulaşanların çoğu oyunu kapatıyor. Bir hafta sonra festival var.','Zorluk eğrisini yeniden kur','İlk beş dakikayı oyuncularla izle','Listeye girdik, sonra?','Mağazanın vitrinine çıktın. İlk satışlar iyi ama ertesi gün sunucu sessiz. Yayıncı yeni reklam istiyor.','İlk hafta görevlerini sadeleştir','Ayrılan oyuncularla test odası kur'],
 ['Eren','Muhasebe sorumlusu','HesapPark','Kayıt uyumu','Eşleşen hareket oranı. %85 altında her ay elle kontrol için 6 bin ₺ gerekir.','Tekrarlanan faturaları satış saymayacağımızdan emin olmalıyım.','İki dönemin fatura kayıtlarını eşleştir','Bir faturayı iki kez saymadığını nasıl gösterdin?','Mutabakat tablosu','Bir satır, iki açıklama','Örnek banka dosyasındaki aynı faturanın numarası ikinci tabloda değişmiş. Yarın ilk muhasebe bürosuna gidiyorsun.','İstisna kuyruğu geliştir','İki kayıt listesini müşteriyle doğrula','Hata kapanışı bekletiyor','İlk ücretli büron ay sonunda üç kaydı eşleştiremedi. Sıradaki ofis daha büyük bir dosya gönderecek.','Geri alınabilir içe aktarma yap','Hatalı satırları büroyla etiketle'],
 ['Mina','Klinik koordinatörü','TakvimX','Çakışmasız randevu','Tek kişiye ayrılan randevuların oranı. %90 altında yeni şube satışı yavaşlar.','Son boşluğu iki kişinin aynı anda alamadığını göster.','Aynı saati isteyen iki örnek kayıt aç','Çakışmayı hangi denemede yakaladın?','Randevu çakışma testi','Aynı saate iki talep','Takvim prototipin birden fazla ekranda açık. İki sekreter aynı dakikada işlem yaparsa ne olacağı belirsiz.','Tek seferlik rezervasyon kodu üret','Sekreterlerle sahte takvim provası yap','İkinci şubedeki kuyruk','İlk ücretli klinik seni iki şubeye yaymak istiyor. Yeni ekip eski takvimi kullanıyor ve herkes farklı bir saati boş görüyor.','Tek takvim kaynağına geç','Şubeler arası kayıt denemesi yap'],
 ['Cem','Enerji yöneticisi','NetWatt','Ölçüm kapsamı','Aynı üretim koşullarında kıyaslanabilen vardiyaların oranı. Kapsamı yüksek rapor daha iyi gelir getirir.','Üretim düşüşünü tasarruf diye yazmadığını görebilmeliyim.','Aynı hacimde çalışan iki vardiyayı eşleştir','Gerçek tasarrufu hangi kayıtla ayırdın?','Vardiya karşılaştırması','Boşta çalışan hat','Pilot tesiste tüketim azaldı ama geçen haftaya göre üretim de düştü. İlk raporunu hangi temele oturtacaksın?','Ürün başına enerji hesabını ekle','Aynı vardiyanın iki kaydını doğrula','Prim tartışması','İlk müşteri tasarruf primine itiraz etti. Bir makine o ay boyunca bakımdaymış. İkiniz de aynı veriye bakıyorsunuz.','Bakım günlerini ayıran sürümü kur','Ödemeye esas dönemi birlikte belirle'],
 ['Defne','Otopark yöneticisi','CepPark','Doğru sayım','Elle tutulan kayıtla eşleşen geçişler. %90 altında aylık 7 bin ₺ saha gideri doğar.','Gece vardiyasında art arda iki aracı sayabildiğini görmek istiyorum.','İki araçlı geçiş dizisini 40 kez sına','Çift geçişi hangi kayıtla doğruladın?','Geçiş testi raporu','Beş mi, iki mi?','Görevli iki boş yer sayıyor. Senin prototipin beş gösteriyor. Cuma günü üç tesise teklif vereceksin.','Beslemeyi ayırıp yüz döngü çalıştır','Gece vardiyasında kayıtları eşleştir','Ücretini aldığın ilk kapı','İlk otopark faturayı ödedi. İkinci kapıda art arda geçen iki araç tek kayıt bırakıyor. Müdür genişlemeyi durdurdu.','Giriş yönü kontrolünü yeniden tasarla','Vardiya kayıtlarıyla sayacı karşılaştır'],
 ['Nehir','Ders koordinatörü','BilgiBahçesi','Kalıcı öğrenme','Bir hafta sonra aynı beceriyi sergileyen öğrenci oranı. %65 ve üstünde abonelik kaybı azalır.','Sadece doğru seçeneği ezberlemediklerini anlamam gerek.','Bir hafta arayla iki kısa alıştırma yap','Öğrenmenin kalıcı olduğunu nasıl sınadın?','Gecikmeli tekrar kaydı','Yüksek puan, düşük tekrar','Prototipte öğrencilerin çoğu yüz puan aldı. Öğretmen aynı kazanımı farklı bir soru ile sınamak istiyor.','Sorulara alternatif örnekler üret','Öğretmenle iki oturumu karşılaştır','İkinci dönem kararı','İlk ücretli sınıf dönemi bitirdi. Yönetim, kullanım süresi dışında bir öğrenme göstergesi bekliyor.','Beceri gelişimi ekranını kur','Bir hafta sonraki sonuçları incele'],
 ['Onur','Üretici temsilcisi','MahalleSepeti','Sipariş karşılama','Zamanında eksiksiz teslim oranı. %80 altında iptal ve hizmet maliyeti artar.','Yeni sipariş geldiğinde rafın dolu olduğunu bilmek istiyorum.','Üç dükkânda stok ve teslimatı karşılaştır','Siparişlerin eksiksiz gittiğini nasıl kanıtladın?','Teslim çizelgesi','Son kavanoz','Demonu kullanan iki kişi son ürünü aynı saniyede seçti. Üretici ertesi günün stoklarını şimdiden listeledi.','Stok rezervasyonu yaz','Dükkânla deneme siparişleri ver','Kuryeler bekliyor','İlk ücretli semtte talep beklediğinden hızlı arttı. Esnaf ürün hazırlayamadan kuryeler kapıya dayanıyor.','Kapasiteye göre teslim saati aç','Üreticilerle gerçek süreleri kaydet']
].map(([client,role,rival,kpi,rule,ask,task,question,proof,...intro],i)=>({client,role,rival,kpi,rule,ask,task,question,proof,intro,avatar:[6,7,5,2,10,0,4,9][i],threshold:[70,35,85,90,65,90,65,80][i]}));
const markets=[['Dar pazar',.71],['Dengeli',.86],['Canlı',1]];
const customers=[
 ['Küçük ekipler','Hızlı deneme','İlk aylarda daha hızlı müşteri kazanımı, daha düşük birim fiyat.',.87,1.29],
 ['Karma pazar','Standart','Standart satış süresi ve birim fiyat.',1,1],
 ['Kurumsal','Uzun satış','Yüksek birim fiyat. İlk üç ayda satış yavaş. İki farklı kanıtla satış hızlanır.',1.38,.82]
];
const hires=[
 ['Mert','Geliştirici',1,15,'p3','Ürünü her ay 3 puan geliştirir.'],
 ['Leyla','Satış lideri',2,14,'d4','Ayda 4 talep getirir.'],
 ['Deniz','Operasyon',9,11,'e4','Ekibe ayda 4 enerji kazandırır.'],
 ['Aylin','Araştırmacı',11,13,'t3','Her ay güvene 3 puan ekler.'],
 ['Ekin','Tasarımcı',7,12,'d2 p1','Ayda 2 talep ve 1 ürün puanı sağlar.'],
 ['Ahmet','Kalite uzmanı',10,16,'p2 t2','Ayda 2 ürün ve 2 güven puanı sağlar.']
];
const proofNames=['Test raporu','Kullanıcı görüşmesi','Satış teklifi','Teslim planı'];
const mentorProof=[1,0,2,2,0,2,3,1,3,3,2,1];
const mentorship=[
 'Görüşme özeti','Teknik test kaydı','Kanal deneyi','Yatırımcı notu','Bağımsız test','Satış planı','Kapsam belgesi','Kullanıcı kaydı','İletişim planı','İş yükü tablosu','Bütçe çizelgesi','Hedef müşteri görüşmesi'
];
const focusKinds=[0,2,1,3,2];
const contractTypes=[
 ['Teknik doğrulama','Ürün','p',0,'deney çıktısını'],
 ['Saha gözlemi','Güven','t',1,'kullanıcı kaydını'],
 ['Satış pilotu','Talep','d',2,'ücretli teklifini']
];
function firstCase(g){
 const k=g.cfg.ind,t=tracks[k],stage=g.cfg.stage;
 if(!stage)return parseCard(sectors[k].deck[0],'s'+k+'-0');
 const [title,body,task,team]=t.intro.slice((stage-1)*4);
 return {title,body,scene:stage===1?2:1,person:stage===1?4:5,id:'stage'+k+'-'+stage,options:[
 {label:task,now:stage===1?'p14 c-18':'p11 t6 c-25',kind:0},
 {label:team,now:'t11 p6 e-8',kind:1},
 {label:stage===1?'Sınırları yazıp ücretli deneme sat':'Mevcut sürümü indirimle yenile',now:stage===1?'c26 d6 e-5':'c40 d11 r-8',kind:2,story:'İlk müşteri beklediği kapsamı hatırlattı.',later:'e-5 t4'},
 {label:stage===1?'Canlı gösterim için yer ayırt':'Hızlı çözüm ortağıyla genişle',now:'d15 c-15',kind:2,risk:'p',story:'Sahadaki deneme yeni bir referansa dönüştü.',later:'c34 t9',fail:'Eksikler görünür oldu. İkinci bir test gerekiyor.',bad:'e-6 t-7'}]}
}
function proofOf(o){
 if(o.kind!==undefined)return o.kind;
 const f=fx(o.now),weights=[f.p||0,f.t||0,Math.max(f.d||0,f.c>0?8:0),Math.max(1,f.e||0)];
 return weights.indexOf(Math.max(...weights))
}
function record(s,kind,label,m,origin){
 if(!s.docs.some(q=>q.m===m&&q.origin===origin))s.docs.push({kind,label,m,origin})
}
function validProof(s,w){return s.docs.some(q=>q.kind===w.kind&&(q.m>=w.origin||(w.origin===1&&q.m===0)))}
function has(s,k){return s.docs.some(q=>q.kind===k)}
function distinct(s){return new Set(s.docs.map(q=>q.kind)).size}
function currentMetric(s,i){
 let p=s.p,t=s.t,e=s.e,d=s.d,a=s.audit;
 return Math.round(clamp([.5*p+.27*t+.1*e+9+a,.26*p+.10*t+.12*e+2+a-.055*d,
 54+.29*p+.12*t+a,63+.21*p+.14*t+a-Math.max(0,d-p)*.12,8+.40*p+.33*t+e*.08+a,64+.24*p+.08*t+.03*e+a,9+.42*p+.30*t+.08*e+a,40+.21*p+.21*e+.16*t+a-Math.max(0,d-p)*.22][i]))
}
function sectorEffect(s,i){
 const x=currentMetric(s,i),diff=x-tracks[i].threshold;
 const v={kpi:x,service:0,sales:1,lost:0,memo:''};
 if(i===0&&diff<0){v.service=round(Math.min(12,-diff*.27));v.memo='İade düzeltmeleri'}
 if(i===1)v.lost=diff<0?.055:-.017;
 if(i===2&&diff<0){v.service=6;v.memo='Elle mutabakat'}
 if(i===3)v.sales=diff<0?.72:1.13;
 if(i===4)v.sales=diff<0?.91:1.17;
 if(i===5&&diff<0){v.service=7;v.memo='Saha ziyareti'}
 if(i===6)v.lost=diff<0?.02:-.036;
 if(i===7&&diff<0){v.lost=.029;v.memo='İptal ve destek';v.service=4}
 return v
}
function initOps(s,config){
 s.docs=[];s.team=[];s.audit=0;s.pressure=29;s.tired=0;s.deals=[];s.clientWins=0;s.due=null;s.lostStaff=[];s.competitorHits=0;s.engagement=0;
 if(config.evidence>=0)record(s,config.evidence,proofNames[config.evidence],0,'Yanında getirdin');
 for(let i=1;i<config.team;i++)s.team.push({id:i===1?(config.cofound??0):availableHire(s,2),salary:12,mood:74,original:true});
 return s
}
function salary(s){return s.team?s.team.reduce((a,u)=>a+u.salary,12):s.n*12}
function quote(g,s,offer){
 const {ask,rights}=offer;
 const worth=Math.round(510+s.p*4.2+s.d*3.4+s.t*2+s.rev*2.4+distinct(s)*33+(g.log.length>=10?90:0));
 const threshold=clamp(Math.ceil(100*ask/(worth+ask))-(rights===1?2:rights===2?4:0),4,50);
 return {min:threshold,worth,ok:offer.share>=threshold&&s.v-offer.share-(g.rescue?12:0)>=10,implied:Math.round(ask*100/offer.share)}
}
const rightsList=[['Pasif ortak','Yalnızca pay devri',''],['Aylık rapor','Dönem sonuna kadar ayda 2 enerji',''],['Yönetim koltuğu','Bir defalık 9 enerji, her ay 3 bin ₺ ek gider','e-9 b3']];
function dealOption(g){
 let v=g.draftDeal;
 if(!v)return null;
 let detail=quote(g,g.a,v);
 if(!detail.ok)return null;
 return {label:v.ask+' bin ₺ karşılığında '+v.share+' puan pay · '+rightsList[v.rights][0],now:('c'+v.ask+' v-'+v.share+' '+rightsList[v.rights][2]).trim(),kind:2,deal:clone(v)}
}
function canTrade(g){return [5,10].includes(g.log.length)&&g.a.v>=18}
function card(g){
 let ev=g.log.length===0?firstCase(g):selectScenario(g);
 const m=g.log.length+1,s=g.a,t=tracks[g.cfg.ind];
 const w=s.due;
 if(w&&w.month===m){
 let done=validProof(s,w);
 const task=contractTypes[w.kind];
 ev.echo=t.client+' · “'+names[w.origin-1]+' ayında '+task[4]+' göstereceğini söylemiştin. Hazır mı?”';
 ev.options.push({label:done?'Dosyayı aç · '+proofNames[w.kind]:(g.dynamic?'Eksik kanıtı açıkla ve kapsamı daralt':'Eksik kanıt için ek süre iste'),now:done?(g.dynamic?'t7 e-5':'c28 t7 e-5'):'e-3 t-2 p5',follow:true,kind:w.kind});
 }
 if(!ev.topics&&[3,5,8,10,12].includes(m)){
 const past=g.log.findLast(l=>l.id.startsWith('s'+g.cfg.ind+'-')||l.id.startsWith('stage')&&l.id!=='stage');
 if(past)ev.history=names[past.m-1]+' · '+past.label;
 }
 if(m===12)ev.echo=t.client+' · “'+t.question+'”';
 if(canTrade(g)){
  if(ev.id==='offer')ev.options=ev.options.slice(2);
  else if(['fund','term'].includes(ev.id))ev.options=ev.options.slice(1);
  const v=dealOption(g);if(v)ev.options.push(v)
 }
 ev.options=ev.options.filter(o=>!(fx(o.now).n>0&&s.n+(g.teamCmd?.type==='hire'?1:0)>=5));
 ev.options=ev.options.filter(o=>!(fx(o.now).v<0&&s.v+fx(o.now).v-(g.rescue?12:0)<10));
 if(g.dynamic){
  const staffed=g.teamCmd?.type==='hire'?{team:[...s.team,{id:g.teamCmd.id}]}:s;
  const offered={team:[...staffed.team]};
  for(const opt of ev.options)if(fx(opt.now).n){
   const id=availableHire(offered,fx(opt.now).d>0?1:0);
   if(ev.id==='people'){
    opt.label=hires[id][0]+' ile anlaş · '+hires[id][1];
    offered.team.push({id})
   }
   opt.hireId=id;opt.wage=hires[id][3]
  }
 }
 return ev
}
function availableHire(s,start=0){
 for(let i=0;i<hires.length;i++){let v=(i+start)%hires.length;if(!s.team.some(t=>t.id===v))return v}
 return -1
}
function marketCost(s){return s.team.reduce((a,x)=>a+x.salary,0)}
function clientGoal(s,k,m){return Math.min(94,Math.max(s[contractTypes[k][2]]+8,[43,45,34][k]+Math.floor(m/3)*8))}
function newsAdd(out,title,story,effects=''){out.push({title,story,effects})}
function teamAct(g,a,events,m){
 const cmd=g.teamCmd;
 if(cmd){
  if(cmd.type==='hire'&&a.team.length<4&&!a.team.some(t=>t.id===cmd.id)){
    a.team.push({id:cmd.id,mood:75,salary:hires[cmd.id][3]});a.n=a.team.length+1;apply(a,'c-12');
    newsAdd(events,hires[cmd.id][0]+' ilk gününde','İşe alım gideri 12 bin ₺. Maaş, bu ayın sabit giderine dahil.')
  }
  if(cmd.type==='raise'){const u=a.team.find(t=>t.id===cmd.id);if(u){u.salary+=2;u.mood=clamp(u.mood+24)}}
  if(cmd.type==='bonus'){apply(a,'c-12 e6');for(let h of a.team)h.mood=clamp(h.mood+17)}
 }
 for(let u of a.team){
  u.mood=clamp(u.mood+(g.focus===3?10:a.e<35?-13:a.e>=73?2:-3)-(a.pressure>75?5:0));
  if(u.mood>=24)apply(a,hires[u.id][4])
 }
 a.n=1+a.team.length;
}
function rivalAt(g,a,m,events){
 const name=tracks[g.cfg.ind].rival;
 const delta=5+Math.floor(rng(g.seed,m+987)*8)-(g.focus===1?8:g.focus===2?5:1)-Math.floor((a.p+a.d)/38);
 a.pressure=clamp(a.pressure+delta+([3,6,9,12].includes(m)?7:0));
 let steal=0;
 if(m%3===0){
  let staff=a.team.filter(h=>h.mood<36).sort((v,w)=>v.mood-w.mood)[0];
  if(staff&&a.pressure>=55){
   a.team=a.team.filter(v=>v!==staff);a.n--;a.lostStaff.push(staff.id);a.pressure-=16;apply(a,'e-7');
   newsAdd(events,name+' ekibinden birini aldı',hires[staff.id][0]+' daha iyi bir teklif buldu. Bir sonraki işe alımda ücret ve ekip enerjisini birlikte izle.','e-7')
  } else if(a.qty>0&&a.pressure>=62){
   steal=Math.min(a.qty,Math.max(1,Math.round(a.qty*.085)));a.competitorHits++;apply(a,'d-5');a.pressure-=22;
   newsAdd(events,'Rakip fiyat kırdı',name+' indirim kampanyası açtı. '+steal+' müşterin geçti. Satış ve desteğe ayırdığın zaman baskıyı azaltır.','d-5')
  } else {newsAdd(events,'Pazar notu',name+' bu çeyrek seni geçemedi. Ekibin ve müşteri listen korundu.')}
 }
 return steal
}
function handleClient(g,a,m,events,opt){
 const w=a.due,t=tracks[g.cfg.ind];
 if(w&&w.month===m){
  let ok=a[contractTypes[w.kind][2]]>=w.goal&&validProof(a,w);
  if(ok){a.clientWins++;apply(a,'c26 t5');newsAdd(events,t.client+' · Sözünü tuttun',proofNames[w.kind]+' kabul edildi. Sıradaki görüşmede referans olmayı teklif etti.','c26 t5')}
  else if(opt.follow){apply(a,'e-3');newsAdd(events,t.client+' · Kapsamı daralttık','Eksiği şeffaf paylaştın. Yeniden çalışman gerekiyor ama güvenini korudun.','e-3')}
  else{apply(a,'t-9');newsAdd(events,t.client+' · Eksik teslim',proofNames[w.kind]+' ve hedef metrik birlikte gerekiyordu. Bir sonraki fırsatta panoyu kontrol et.','t-9')}
  a.due=null
 }
 if([1,4,7,10].includes(m)){
  const k=g.promise??(m===1?[1,0,2][g.cfg.stage]:[0,1,2,0][(m-1)/3]);
  a.due={kind:k,month:m+2,origin:m,goal:clientGoal(g.a,k,m)}
 }
}
function moneyParts(l){
 const {a,b}=l;
 const desk=round(a.office);
 const margin=round((a.state.rev-a.variable)-(b.state.rev-b.variable));
 const running=round(b.cost-a.cost-desk);
 const choices=round(a.other-b.other);
 return {desk,margin,running,choices}
}
function decompose(g){
 const parts={desk:0,margin:0,running:0,choices:0};
 for(let l of g.log){const f=moneyParts(l);for(let k in parts)parts[k]=round(parts[k]+f[k])}
 return parts
}


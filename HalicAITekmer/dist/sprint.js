const sprint={
 "nodes": {
  "": [
   48000,
   0,
   0,
   "Üç günün var.",
   "“Cuma üç otopark için teklif vereceğiz. Sizin sayaç beş boş yer gösteriyor, görevlimiz iki saydı. Hangisine inanacağız?”",
   "İlk işin, farkın nedenini bulmak.",
   [
    [
     "TEKMER’de test masasına geç",
     "12.000 TL malzeme · Kerem’le cihazı dene"
    ],
    [
     "Gece vardiyasını izle",
     "4.000 TL saha gideri · Görevliyle birlikte say"
    ]
   ]
  ],
  "A": [
   36000,
   2,
   1,
   "Ekran kararıyor.",
   "“Bariyer çalışırken okuyucu yeniden başlıyor. Son kaydı kaçırıyor olabiliriz. Ama bunu sahada henüz ölçmedik.”",
   "Test masası · Sıfırlanma tekrarlandı.",
   [
    [
     "Düzelt ve 100 kez dene",
     "14.000 TL · Tekrarlı test raporu al"
    ],
    [
     "Sonucu sahada gözlemle",
     "10.000 TL · İkinci bir hata ara"
    ]
   ]
  ],
  "B": [
   44000,
   4,
   5,
   "Arka arkaya iki araç.",
   "“Gece girişinde peş peşe iki araç geçti. Bizim defterde iki satır, cihazda tek satır var. Satın alma ekibi sabah dönecek.”",
   "Saha kaydı · İki geçiş tek sayıldı.",
   [
    [
     "Vardiya boyunca doğrula",
     "16.000 TL · Sayacı elle tutulan kayıtla eşleştir"
    ],
    [
     "İki kapı için avans iste",
     "20.000 TL giriş · İki kapıya taahhüt ver"
    ]
   ]
  ],
  "AA": [
   22000,
   2,
   0,
   "Raporun sınırı var.",
   "“Yüz masa testinde hiç kesinti yok. Güzel. Peki gece iki araç peş peşe gelirse? Cuma günü neyi teslim edebilirsin?”",
   "100 masa testi · Saha kaydı yok.",
   [
    [
     "Üç kapıya kurulum sözü ver",
     "18.000 TL kurulum · Saha kabulü şart"
    ],
    [
     "Tek kapıda kontrollü pilot öner",
     "8.000 TL deneme · Kabul ölçütünü birlikte yaz"
    ]
   ]
  ],
  "AB": [
   26000,
   1,
   0,
   "İki hata, tek bütçe.",
   "“Sahada hem yeniden başlatmayı hem de çift geçiş sorununu gördük. Tamir bütçemiz sınırlı. Önce hangisini çözeceksin?”",
   "İki hata kayıtlı · Çözüm doğrulanmadı.",
   [
    [
     "İki hatayı aynı anda düzelt",
     "24.000 TL · Tekrar testine zaman kalmaz"
    ],
    [
     "Kayıtları gösterip ölçüm işi öner",
     "6.000 TL hazırlık · Kapsamı teşhisle sınırla"
    ]
   ]
  ],
  "BA": [
   28000,
   0,
   0,
   "Vardiya bitti.",
   "“Gece kayıtlarında 40 geçişin 40’ı da doğru. Elektrik kesintisinden sonraki davranışı bilmiyoruz. Yarın nasıl ilerleyelim?”",
   "40 geçiş eşleşti · Kesinti testi eksik.",
   [
    [
     "Tek kapıda ücretli deneme başlat",
     "10.000 TL kurulum · Görevli yedekte kalır"
    ],
    [
     "Bir gün daha laboratuvar testi iste",
     "12.000 TL test · Satış görüşmesini ertele"
    ]
   ]
  ],
  "BB": [
   64000,
   3,
   0,
   "Avansın bir şartı var.",
   "“İki kapı için 20 bin lira avans verdik. Sözleşmede çift geçiş hatası giderilecek yazıyor. Düzelttiğini gösterebilir misin?”",
   "20.000 TL avans · İki kapı için söz.",
   [
    [
     "İki kapıyı da kur",
     "32.000 TL kurulum · Kabul testine gir"
    ],
    [
     "Kapsamı tek kapıya indir",
     "10.000 TL iade + 8.000 TL deneme"
    ]
   ]
  ]
 },
 "finals": {
  "AAA": [
   "Üç kapı, bir itiraz.",
   4000,
   "KABUL BEKLİYOR",
   "İlk yoğun saatte iki araç tek kayda düştü. Masa testi elektrik sorununu çözmüştü. Müşteri, geçiş hatası giderilene kadar ödemeyi durdurdu.",
   "22.000 − 18.000 kurulum = 4.000 TL",
   "Çift geçişleri kapsayan yeni bir kabul testi yaz.",
   4
  ],
  "AAB": [
   "Pilot için imza çıktı.",
   30000,
   "ÜCRETLİ PİLOT",
   "Masa raporunu gösterdin ve saha eksiğini açıkladın. Müşteri tek kapıda deneme için 16.000 TL ödedi. Üç kapı kararı bir sonraki ölçüme kaldı.",
   "22.000 − 8.000 kurulum + 16.000 = 30.000 TL",
   "İki aracı ayırt etme oranını vardiya sonunda raporla.",
   5
  ],
  "ABA": [
   "Düzeltme var, kayıt yok.",
   2000,
   "NAKİT DARALDI",
   "İki düzeltme hazır ama satın alma ekibi aynı hatanın tekrarlanmadığını görmek istiyor. Kalan 2.000 TL ile yeni bir tam kurulum yapamazsın.",
   "26.000 − 24.000 geliştirme = 2.000 TL",
   "İkinci kuruluma girmeden önce tekrarlı test için yer bul.",
   4
  ],
  "ABB": [
   "İlk işin bir inceleme.",
   38000,
   "TEŞHİS ÜCRETİ",
   "İki ayrı arızayı aynı kayıtta gösterebildin. Yönetim, çözümü satın almadan önce 18.000 TL karşılığında ayrıntılı bir ölçüm raporu istedi ve bedeli ödedi.",
   "26.000 − 6.000 hazırlık + 18.000 = 38.000 TL",
   "Tek seferlik incelemeyi düzenli ürün gelirinden ayır.",
   1
  ],
  "BAA": [
   "Görevli de ekipte.",
   42000,
   "ÜCRETLİ PİLOT",
   "Elle tutulan kayıtlar pilotu ikna edici kıldı. Müşteri 24.000 TL ödedi. Elektrik kesintisi test edilene kadar görevli elle sayıma devam edecek.",
   "28.000 − 10.000 kurulum + 24.000 = 42.000 TL",
   "Bir sonraki vardiyadan önce kesinti senaryosunu dene.",
   5
  ],
  "BAB": [
   "Yeni hata, erken uyarı.",
   16000,
   "TEKNİK BULGU",
   "Laboratuvardaki yük testinde cihaz yeniden başladı. Kurulumu durdurdun. Bu hafta satış yok, fakat müşteri toplantısına iki ayrı hata kaydı götürebilirsin.",
   "28.000 − 12.000 test = 16.000 TL",
   "İki kaydı tek test planında birleştir ve tarih öner.",
   2
  ],
  "BBA": [
   "Avans geri döndü.",
   12000,
   "KABUL BAŞARISIZ",
   "Peş peşe geçiş sorunu kabul testinde tekrarlandı. İki kapının kurulum bedelini harcadın, müşteri 20.000 TL avansını geri aldı.",
   "64.000 − 32.000 kurulum − 20.000 = 12.000 TL",
   "Bir daha teklif vermeden önce kabul ölçütünü sahada doğrula.",
   4
  ],
  "BBB": [
   "Daha dar bir söz.",
   46000,
   "KOŞULLU AVANS",
   "Müşteri kapsam değişikliğini kabul etti. Kasanda kalan 10.000 TL hâlâ avans. Pilot tamamlanana kadar satış geliri olarak sayamazsın.",
   "64.000 − 10.000 iade − 8.000 = 46.000 TL",
   "Kalan avans için teslim koşulunu ve iade gününü yaz.",
   1
  ]
 }
};

// Son gün kapsamı değiştiren üçüncü seçenekler.
sprint.nodes.AA[6].push(["Önce gece ölçümü için süre iste", "5.000 TL · Kurulum ekibi yerine iki gözlemci gönder"]);
sprint.finals.AAC=["Sayaç ayrı, sözleşme ayrı.", 17000, "SAHA ÖLÇÜMÜ", "İki gözlemci bir saatte üç çift geçiş kaydetti. Yönetim kurulum kararını bir hafta erteledi. Sorun artık ölçülebiliyor ama deneme gideri sana kaldı.", "22.000 − 5.000 gözlem = 17.000 TL", "Çift geçişleri ayrı raporlayarak yeniden kabul tarihi al.", 0];
sprint.nodes.AB[6].push(["Önce beslemeyi düzelt, çift geçişi izle", "13.000 TL · Tek hata için yeniden test yap"]);
sprint.finals.ABC=["Ekran açık, sayı eksik.", 13000, "KISMİ ÇÖZÜM", "Masa testinde yeniden başlama kesildi. Yoğun saatte iki araç hâlâ tek kayıt bırakıyor. Yönetim, sayım düzelene kadar kurulum için ödeme yapmadı.", "26.000 − 13.000 onarım = 13.000 TL", "Sahada aynı beslemeyle geçişleri tekrar dene.", 2];
sprint.nodes.BA[6].push(["Görevliyle kesinti provası yap", "6.000 TL · Kurulumdan önce manuel devri dene"]);
sprint.finals.BAC=["Defter işe yaradı.", 22000, "YEDEK PLAN", "Cihaz yeniden açılırken görevli iki geçişi deftere yazdı. Toplam doğru çıktı ama sistem tek başına çalışmadı. Alıcı otomatik toparlanma için yeni bir test istedi.", "28.000 − 6.000 prova = 22.000 TL", "Yeniden açılışta son sayacı geri yüklemeyi sına.", 1];
sprint.nodes.BB[6].push(["Avansı iade et ve yalnızca ölçüm öner", "20.000 TL iade + 5.000 TL ölçüm hazırlığı"]);
sprint.finals.BBC=["Kurulum sözü kapandı.", 39000, "YENİ KAPSAM", "Yönetim avansı geri aldı. Kurulum yükümlülüğün kapandı. Görevliyle bir vardiyalık ölçüm için teklif istediler, henüz sipariş yok.", "64.000 − 20.000 iade − 5.000 hazırlık = 39.000 TL", "Ölçüm teklifine kaç geçiş izleyeceğini yaz.", 1];

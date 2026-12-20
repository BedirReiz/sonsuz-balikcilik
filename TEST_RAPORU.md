# Test sonuçları ve dürüst durum raporu

20 Aralık 2026, sürüm 1.1

## Oyun mantığı testleri (`node test/mantik.js`)
```
GEÇTİ  Başlangıç: 100 TL, eski olta, basit misina, yem
GEÇTİ  Veri: 100+ tür, 14 bölge, 32 rakip, 60+ başarım, 10 olta, 9 araç  [231 tür, 65 kurgusal]
GEÇTİ  İstenen bütün türler veride var
GEÇTİ  Her balık en az bir zaman ve mevsimde, erişilebilen yemle çıkabiliyor
GEÇTİ  Gerginlik: sarınca artar, bırakınca azalır  [53 → 32]
GEÇTİ  Yüksek gerginlik misinayı koparır  [%99]
GEÇTİ  Gevşek misina balığı kaçırır  [%100]
GEÇTİ  Sıçrarken sarmak kancayı çıkarabilir, bırakmak korur  [%59 / %0]
GEÇTİ  Karşı hareket balığı daha çabuk yorar  [21.7 sn / 32.3 sn]
GEÇTİ  Ustalık ekipman kadar önemli  [acemi %10, iyi ekipmanlı acemi %45, usta %85]
GEÇTİ  Davranışlar farklı mücadele üretir  [Hızlı kaçış 15 sn, Derine dalma 12 sn, Ani yön değiştirme 7 sn, Sudan sıçrama 13 sn, Ağır ve güçlü 11 sn, Uzun direniş 10 sn, Aralıklı mücadele 13 sn]
GEÇTİ  Nadirlik dağılımı sıralı ve adil  [Yaygın %90.6, Sıra dışı %5.1, Nadir %3.9, Destansı %0.3, Efsanevi %0.1]
GEÇTİ  Yem seçimi balığın gelme ihtimalini değiştirir
GEÇTİ  Zaman ve mevsim: Ay Işığı Balığı yalnızca gece
GEÇTİ  Ağırlık, uzunluk ve renk değişken  [0.796–13.6 kg, %2.4 nadir renk]
GEÇTİ  Ekipman hasarı ve onarım
GEÇTİ  Balık satışı para kazandırır, çok satış fiyatı düşürür
GEÇTİ  Tazelik, boy ve mevsim fiyata yansır
GEÇTİ  Ekipman satın alma: yetersiz parada reddeder, yeterlide artırır
GEÇTİ  Bölge açma koşulları
GEÇTİ  Bütün 14 bölge sırayla açılabilir
GEÇTİ  Anahtar hazineler gereken bölgelerde çıkıyor
GEÇTİ  Koruma altındaki tür saklanamaz, bırakınca puan verir
GEÇTİ  Kota ve popülasyon: aşırı av düşürür, zaman toparlar  [%76 → %87]
GEÇTİ  Sipariş teslimi
GEÇTİ  Turnuva: rakip sonuçları başta belirlenir, oyuncuya göre değişmez  [En Ağır Balık 1., En Uzun Balık 1., En Fazla Balık 1., En Nadir Balık 1., Hedef Tür 2., Hızlı Olta 1., Bölgesel Şampiyona 1.]
GEÇTİ  Turnuva adaleti: rakiplerin avı oyuncu temposuna yakın  [üç dakikada ortalama 2.6 balık]
GEÇTİ  Dünya sıralaması zamanla değişir
GEÇTİ  Çevrimdışı: 12 saatle sınırlı, aynı süre iki kez ödenmez  [net 51.795 TL]
GEÇTİ  Çevrimdışı: rekor, keşif ve efsane vermez
GEÇTİ  Kayıt ve yükleme birebir
GEÇTİ  Bozuk kayıtta otomatik yedek devreye girer
GEÇTİ  Yedek kodu: dışa ve içe aktarma, bozuk kod reddi
GEÇTİ  Yedeğe dönmek çevrimdışı ödülü tekrarlatmaz
GEÇTİ  Akvaryum uyumluluğu
GEÇTİ  İşletme stoku boş tezgâhtan kazançlı, gelir avcılığı gölgelemez  [boş gelir / aktif av: %9, %11, %27, %27, %28, %30]
GEÇTİ  Filo: rota, mürettebat, bakım, sözleşme, sefer, şube
GEÇTİ  Tek başarısızlık serveti götürmez, parasız kalınca çıkış var
GEÇTİ  Gider geliri aşsa da para eksiye düşmez
GEÇTİ  Hikâye, günlük görev ve koleksiyon ödülleri bir kez alınır
GEÇTİ  Başarımların hepsi ulaşılabilir sayaçlara bağlı

41/41 test geçti
```

## Tarayıcı testleri (`python3 test/tarayici.py ADRES`)
Chromium'da, telefon boyutunda ve gerçek dokunma olaylarıyla.
```
GEÇTİ  Açılış ve yardım ekranı
GEÇTİ  Gerçek dokunmayla 3 balık, satış ve ilk geliştirme 5 dakikadan kısa  [53 sn]
GEÇTİ  Dokunmayla balık yakalama  [5 yakalandı, 0 kaçtı, 82 sn]
GEÇTİ  Yakalama kartında istenen bilgiler
GEÇTİ  Sürekli sarınca misina kopar ve açıklaması gösterilir
GEÇTİ  Bütün panel düğmeleri çalışan bir eyleme bağlı  [512 farklı düğme basıldı]
GEÇTİ  Düğmelere basarken hata oluşmadı
GEÇTİ  Dinlen zamanı ilerletir
GEÇTİ  Turnuva başlar, süre işler, sonuç tablosu gelir
GEÇTİ  Ses motoru dokunmayla açılır
GEÇTİ  Sayfa yenilenince kayıt geri gelir  [12345]
GEÇTİ  Geri dönüşte çevrimdışı rapor
GEÇTİ  Aynı süre ikinci açılışta ödenmez
GEÇTİ  İnternet kapalıyken açılır ve çalışır
GEÇTİ  PWA bildirimi ve simgeler
GEÇTİ  Yerleşim taşmıyor: küçük telefon 320x568
GEÇTİ  Yerleşim taşmıyor: iPhone 390x844
GEÇTİ  Yerleşim taşmıyor: büyük Android 412x915
GEÇTİ  Yerleşim taşmıyor: yatay telefon 844x390
GEÇTİ  Yerleşim taşmıyor: tablet 820x1180
GEÇTİ  Yerleşim taşmıyor: yatay tablet 1180x820
GEÇTİ  Kare hızı: ortalama en az 55, hiçbir bölgede 40 altı değil (GPU yok, yalnızca iki işlemci çekirdeği)  [ortalama 58, en düşük 48 FPS, görüntü kademesi 2]
GEÇTİ  Hiçbir JavaScript hatası yok

23/23 test geçti
```

## Uzun süreli ekonomi ölçümü (`node test/denge.js 45 0.5 7`)
100 TL ile başlayan, orta yetenekli yapay oyuncu 45 saat oynadı. "s" saat demektir.
```
Orman Nehri: 0.1s lv4 olta0
Dağ Gölü: 0.1s lv6 olta1
Liman: 0.9s lv10 olta2
Akdeniz: 1.9s lv14 olta3
Tropik: 3.5s lv19 olta4
Resif: 4.7s lv21 olta4
Buzullar: 7.8s lv26 olta5
Okyanus: 10.8s lv31 olta6
Çukur: 18.0s lv41 olta7
Kayıp Ada: 19.0s lv42 olta7
Gizem: 30.6s lv51 olta8
Batık Şehir: 33.4s lv53 olta8
Uzay Okyanusu: 41.9s lv60 olta9
{
  yetenek: 0.5,
  saat: 45,
  ilkGelistirmeDk: 0.4,
  tutulan: 6307,
  kayip: { koptu: 13, kacti: 0, kanca: 199, makara: 0 },
  ortMucadele: 8.5,
  seviye: 61,
  para: '110,68 Mn TL',
  toplamKazanc: '403,7 Mn TL',
  tur: 205,
  bolge: 14,
  basarim: 55,
  enAzPara: 36,
  pasifPay: 0.09,
  filo: 5,
  isletme: 6
}
```

## Testlerin yakaladığı ve düzeltilen hatalar
- Mücadele biterken kalkan parmak, yeni açılan karttaki düğmeye basılmış sayılıyor ve kartı kapatıyordu.
- İlk sürümde mücadeleler çok kolaydı; sürekli basılı tutmak yetiyordu. Güç dengesi yeniden kuruldu.

## Tamamlananlar
- Nişan, bekleme, vuruş ve gerginlik mücadelesi; yedi davranış ve görsel ipuçları
- 231 tür (166 gerçek, 65 kurgusal), yedi nadirlik, dört nadir renk, 14 isimli özel balık
- 14 bölgenin hepsi oynanabilir; her birinin kendi manzarası, balıkları ve hava olasılıkları var
- 11 ekipman türü, 10 olta, 12 yem, 9 araç ve tekne geliştirmeleri
- Pazar, siparişler, arz-talep, tazelik, kota ve popülasyon
- 6 işletme, filo, sözleşmeler, şubeler, 7 akvaryum bölümü
- 8 turnuva türü, 32 rakip, dünya sıralaması, haftalık turnuva
- Ansiklopedi, 40 hazine, 68 başarım, günlük görevler, efsane izleri, araştırma ağacı
- 12 saatle sınırlı çevrimdışı gelir, otomatik kayıt, iki otomatik yedek, yedek kodu
- PWA ve internetsiz çalışma

## Eksik, sade ya da doğrulanmamış olanlar
- **Gerçek telefonda denenmedi.** Testler bilgisayardaki tarayıcıda yapıldı. 60 FPS hedefi eski telefonlarda tutmayabilir; oyun yavaşlayınca görüntü kalitesini kendisi düşürür.
- **Kare hızı ölçümü dalgalı.** GPU'suz test makinesinde tekrarlarda ortalama 54-59 FPS çıktı; 55 sınırı bir tekrarda az farkla tutmadı.
- **Safari'de denenmedi.** iPhone ekran boyutu ve iPhone tarayıcı kimliği denendi, ama motor Chromium'du.
- **Sesler kulakla dinlenmedi.** Ses motorunun hatasız açıldığı doğrulandı, seslerin hoşluğu sana kalıyor.
- **iPhone'da titreşim yok.** Safari web sitelerine titreşim izni vermiyor.
- **Görseller fotoğraf değil.** Detaylı 2D çizimlerdir.
- **Şirket tarafı sade.** Mürettebat tek tek kişiler değil sayı olarak yönetiliyor; şubeler gelir bonusu ve filo yeri veriyor, ayrı haritaları yok.
- **İşletmelerde müşteri animasyonu yok,** kartlar ve sayılarla yönetiliyor.
- **Gerçek tür bilgileri** genel bilgiden yazıldı, bilimsel kaynakla tek tek karşılaştırılmadı. "Koruma altında" etiketi oyun kuralıdır, yasal bilgi değildir.
- **Ekonomi yapay oyuncuyla ölçüldü.** İnsanlar daha yavaş ilerleyebilir.
- Bulut kaydı yok. Telefon değiştirirken Ayarlar'daki yedek kodu kullanılmalı.

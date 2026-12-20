/* Sonsuz Balıkçılık — oyun verileri. Yeni tür, bölge ya da eşya eklemek için bu dosyaya satır eklemek yeterlidir. */
(function (root) {
'use strict';
const D = {};

D.RAR = [
  { ad: 'Yaygın', renk: '#9fb6c3', w: 100, val: 1, xp: 1, pow: 1, sure: 7 },
  { ad: 'Sıra dışı', renk: '#4fd1a5', w: 46, val: 1.7, xp: 1.6, pow: 1.14, sure: 10 },
  { ad: 'Nadir', renk: '#3fa9f5', w: 17, val: 3.2, xp: 2.8, pow: 1.32, sure: 15 },
  { ad: 'Destansı', renk: '#b07cf2', w: 5.5, val: 7, xp: 6, pow: 1.55, sure: 22 },
  { ad: 'Efsanevi', renk: '#ffc24a', w: 1.4, val: 18, xp: 14, pow: 1.8, sure: 32 },
  { ad: 'Mitolojik', renk: '#ff6f61', w: 0.4, val: 45, xp: 32, pow: 2.05, sure: 44 },
  { ad: 'Benzersiz', renk: '#5ff0ff', w: 0.12, val: 120, xp: 70, pow: 2.3, sure: 55 }
];

D.YEM = [
  { id: 'w', ad: 'Solucan', fiyat: 2, acik: 1, not: 'Her tatlı su balığının klasiği.' },
  { id: 'h', ad: 'Hamur topu', fiyat: 2, acik: 1, not: 'Sazangiller bayılır.' },
  { id: 'm', ad: 'Mısır', fiyat: 3, acik: 1, not: 'İri ve sabırlı balıklar için.' },
  { id: 'c', ad: 'Çekirge', fiyat: 5, acik: 2, not: 'Yüzeyden beslenen alabalıklar için.' },
  { id: 'k', ad: 'Döner kaşık', fiyat: 9, acik: 3, not: 'Parlaklığıyla avcıları çeker.' },
  { id: 's', ad: 'Karides', fiyat: 16, acik: 6, not: 'Kıyı balıklarının gözdesi.' },
  { id: 'y', ad: 'Sardalya', fiyat: 30, acik: 8, not: 'Deniz avcıları için canlı koku.' },
  { id: 'a', ad: 'Kalamar', fiyat: 60, acik: 12, not: 'Büyük deniz balıkları için.' },
  { id: 'r', ad: 'Maket balık', fiyat: 120, acik: 15, not: 'Yaralı balığı taklit eder.' },
  { id: 'f', ad: 'Fosforlu yem', fiyat: 420, acik: 24, not: 'Karanlık derinlikte parlar.' },
  { id: 'x', ad: 'Kristal yem', fiyat: 1500, acik: 32, not: 'Kurgusal canlıların sırrı.' },
  { id: 'z', ad: 'Kozmik yem', fiyat: 5200, acik: 42, not: 'Yıldız tozundan yapılmış.' }
];

/* Bölgeler. kosul: seviye, ücret, araç (tekne sırası, -1 = kıyı), anahtar */
D.BOLGE = [
  { id: 'gol', ad: 'Küçük Kasaba Gölü', kisa: 'Kasaba Gölü', su: 'Tatlı su', lv: 1, ucret: 0, tekne: -1, val: 17, sahne: 'kasaba', zemin: 'saz', c: ['#2f7f8c', '#0d3848'], hava: [40, 25, 18, 10, 7, 0, 0], kar: 8, olta: 0, met: 'Sazlıklarla çevrili, her şeyin başladığı sakin göl.' },
  { id: 'nehir', ad: 'Orman Nehri', kisa: 'Orman Nehri', su: 'Tatlı su', lv: 3, ucret: 220, tekne: -1, val: 36, sahne: 'orman', zemin: 'cakil', c: ['#3a8a6f', '#0e3a38'], hava: [34, 24, 22, 14, 5, 1, 0], kar: 8, olta: 1, met: 'Çam kokusu, serin akıntı ve alabalıklar.' },
  { id: 'dag', ad: 'Dağ Gölü', kisa: 'Dağ Gölü', su: 'Tatlı su', lv: 6, ucret: 1200, tekne: -1, val: 74, sahne: 'dag', zemin: 'cakil', c: ['#2f8fb5', '#0c3352'], hava: [34, 22, 14, 12, 14, 4, 0], kar: 22, olta: 1, met: 'Karlı zirvelerin yansıdığı buz gibi bir krater gölü.' },
  { id: 'liman', ad: 'Balıkçı Limanı', kisa: 'Liman', su: 'Deniz', lv: 9, ucret: 4500, tekne: 0, val: 145, sahne: 'liman', zemin: 'iskele', c: ['#27788f', '#0a2c42'], hava: [32, 24, 18, 8, 14, 4, 0], kar: 5, olta: 2, met: 'Martılar, ağlar ve deniz fenerinin ışığı.' },
  { id: 'akdeniz', ad: 'Akdeniz Kıyıları', kisa: 'Akdeniz', su: 'Deniz', lv: 13, ucret: 14000, tekne: 1, val: 275, sahne: 'akdeniz', zemin: 'posidonya', c: ['#1b9bb8', '#0a3a63'], hava: [56, 18, 8, 3, 12, 3, 0], kar: 0, olta: 2, met: 'Beyaz evler, turkuaz koylar, çipura sürüleri.' },
  { id: 'tropik', ad: 'Tropik Adalar', kisa: 'Tropik', su: 'Deniz', lv: 17, ucret: 42000, tekne: 2, val: 520, sahne: 'tropik', zemin: 'kum', c: ['#19b5b8', '#07466e'], hava: [48, 16, 20, 2, 8, 6, 0], kar: 0, olta: 3, met: 'Palmiyelerin altında hızlı ve güçlü avcılar.' },
  { id: 'resif', ad: 'Mercan Resifleri', kisa: 'Resif', su: 'Deniz', lv: 21, ucret: 110000, tekne: 2, val: 950, sahne: 'resif', zemin: 'mercan', c: ['#18a9c9', '#0a3f78'], hava: [54, 18, 14, 2, 8, 4, 0], kar: 0, olta: 4, met: 'Suyun altında renk patlaması.' },
  { id: 'kuzey', ad: 'Kuzey Buzulları', kisa: 'Buzullar', su: 'Deniz', lv: 26, ucret: 260000, tekne: 3, val: 1700, sahne: 'buzul', zemin: 'buz', c: ['#3b87a8', '#0a2745'], hava: [24, 22, 2, 16, 16, 8, 12], kar: 50, olta: 5, met: 'Buzdağları ve kuzey ışıkları arasında dev balıklar.' },
  { id: 'okyanus', ad: 'Açık Okyanus', kisa: 'Okyanus', su: 'Deniz', lv: 31, ucret: 600000, tekne: 4, val: 3000, sahne: 'okyanus', zemin: 'bos', c: ['#12659c', '#04183a'], hava: [36, 20, 14, 6, 14, 10, 0], kar: 0, olta: 5, met: 'Ufukta kara yok. Orkinos ve kılıç balığı bölgesi.' },
  { id: 'cukur', ad: 'Derin Deniz Çukurları', kisa: 'Çukur', su: 'Derin deniz', lv: 36, ucret: 1500000, tekne: 6, val: 5400, sahne: 'cukur', zemin: 'baca', c: ['#0d3a66', '#01060f'], hava: [34, 24, 14, 10, 10, 8, 0], kar: 0, olta: 6, met: 'Işığın ulaşmadığı yerde kendi ışığını yakanlar.' },
  { id: 'ada', ad: 'Kayıp Ada', kisa: 'Kayıp Ada', su: 'Kurgusal', lv: 41, ucret: 3600000, tekne: 6, val: 9500, sahne: 'ada', zemin: 'harabe', c: ['#1c8f7b', '#062f39'], hava: [30, 18, 22, 18, 6, 6, 0], kar: 0, olta: 6, anahtar: ['harita', 3, 'Kayıp harita parçası'], met: 'Haritalardan silinmiş bir volkan ve taş yüzler.' },
  { id: 'gizem', ad: 'Gizemli Okyanus', kisa: 'Gizem', su: 'Kurgusal', lv: 46, ucret: 8000000, tekne: 7, val: 16500, sahne: 'gizem', zemin: 'kristal', c: ['#3a4fa8', '#0b0a30'], hava: [20, 18, 14, 34, 6, 8, 0], kar: 0, olta: 7, met: 'Pusulaların döndüğü, sisin fısıldadığı sular.' },
  { id: 'batik', ad: 'Antik Batık Şehir', kisa: 'Batık Şehir', su: 'Kurgusal', lv: 52, ucret: 18000000, tekne: 7, val: 29000, sahne: 'batik', zemin: 'sutun', c: ['#1b7f8f', '#042034'], hava: [34, 20, 14, 16, 8, 8, 0], kar: 0, olta: 8, anahtar: ['muhur', 3, 'Medeniyet mührü'], met: 'Mermer sütunlar arasında hâlâ nöbet tutanlar.' },
  { id: 'uzay', ad: 'Kurgusal Uzay Okyanusu', kisa: 'Uzay Okyanusu', su: 'Kurgusal', lv: 60, ucret: 40000000, tekne: 8, val: 52000, sahne: 'uzay', zemin: 'yildiz', c: ['#4a2f9c', '#05031a'], hava: [40, 16, 14, 10, 8, 12, 0], kar: 20, olta: 9, anahtar: ['cekirdek', 3, 'Antik enerji çekirdeği'], met: 'Yıldızların arasında süzülen sonsuz bir deniz.' }
];
D.HAVA = ['Açık', 'Bulutlu', 'Yağmur', 'Sis', 'Rüzgâr', 'Fırtına', 'Kar'];
D.HAVA_UZAY = ['Yıldızlı', 'Bulutsu', 'Meteor yağmuru', 'Kozmik sis', 'Güneş rüzgârı', 'Plazma fırtınası', 'Yıldız tozu'];
D.MEVSIM = ['İlkbahar', 'Yaz', 'Sonbahar', 'Kış'];
D.EVRE = ['Sabah', 'Öğle', 'Akşam', 'Gece'];
D.DAVRANIS = {
  r: { ad: 'Hızlı kaçış', ipucu: 'Uzağa kaçıyor', yap: 'Oltayı sola yatır', yon: 'sol' },
  d: { ad: 'Derine dalma', ipucu: 'Derine dalıyor', yap: 'Oltayı yukarı kaldır', yon: 'yukari' },
  t: { ad: 'Ani yön değiştirme', ipucu: 'Sana doğru dönüyor', yap: 'Durmadan sar', yon: 'sag' },
  j: { ad: 'Sudan sıçrama', ipucu: 'Sıçrayacak', yap: 'Parmağını bırak', yon: 'birak' },
  h: { ad: 'Ağır ve güçlü', ipucu: 'Bütün ağırlığıyla asılıyor', yap: 'Kısa kısa sar', yon: 'yukari' },
  e: { ad: 'Uzun direniş', ipucu: 'İnatla direniyor', yap: 'Gerginliği yeşilde tut', yon: 'sol' },
  i: { ad: 'Aralıklı mücadele', ipucu: 'Silkeleniyor', yap: 'Sarmayı hafiflet', yon: 'birak' },
  z: { ad: 'Dinleniyor', ipucu: 'Yoruldu', yap: 'Şimdi sar', yon: '' }
};

/* Balıklar: id|ad|bilimsel ad|nadirlik|kg min|kg max|cm min|cm max|yemler|evreler(soag)|mevsimler(iysk)|davranış|biçim|renkler sırt,yan,karın,yüzgeç|desen|akvaryum|bilgi
   akvaryum: f tatlı su, t tropik, d deniz, x uygun değil, p koruma altında, l efsanevi */
const F = {
gol: `
sazan|Sazan|Cyprinus carpio|0|0.8|14|28|95|whm|*|*|he|sazan|6b5a2e,b08d45,e9d9a0,8f5a34|pul|f|Bıyıklarıyla dipte yiyecek arar; çok uzun yaşayabilir.
kizilkanat|Kızılkanat|Scardinius erythrophthalmus|0|0.1|1.4|12|38|whc|so|iys|ri|capak|5d6b3a,c9b768,f2ebc8,d8452f|pul|f|Kırmızı yüzgeçleriyle tanınır, yüzeye yakın beslenir.
havuz|Gümüşi havuz balığı|Carassius gibelio|0|0.2|2.2|14|42|whm|*|*|ih|sazan|5f6a62,aab3a4,eef0e4,7d8378|pul|f|Düşük oksijenli sulara dayanıklıdır.
levrek|Tatlı su levreği|Perca fluviatilis|0|0.15|2.4|14|48|wk|soa|*|rt|perka|4c5a2d,9fae5a,f0edcf,e2572b|bant|f|Koyu dikey bantları ve dikenli sırt yüzgeci vardır.
capak|Çapak|Abramis brama|0|0.4|5|24|70|whm|ag|iys|he|capak|5a5a48,a59f80,e6e0c8,6b675a|pul|f|Yüksek ve yassı gövdeli, sürü hâlinde gezen bir sazangildir.
kadife|Kadife balığı|Tinca tinca|1|0.3|4.5|20|62|wm|ag|iys|hd|sazan|31401f,6f7d34,c8b45a,3a3f22|duz|f|Küçük pulları ve kaygan derisi kadife hissi verir.
turna|Turna|Esox lucius|2|1|16|45|125|kr|so|*|rjt|turna|3f5326,7f9a45,eee9c6,b5743a|benek|x|Pusuya yatar ve kısa, çok hızlı ataklarla avlanır.
yayin|Yayın|Silurus glanis|3|4|90|70|230|wky|ag|iys|hde|yayin|2e2f2a,5f5d4c,c9c2a6,3a3830|mermer|x|Avrupa'nın en iri tatlı su balıklarındandır.
ayisigi|Ay Işığı Balığı||4|2|12|50|110|wch|g|*|rjde|levrek|24406e,a9d4ff,f4fbff,d8ecff|isik|l|Yalnız geceleri, ay suya vurduğunda göründüğü anlatılır.`,
nehir: `
alabalik|Dere alabalığı|Salmo trutta|0|0.2|4|18|70|wck|so|*|rj|alabalik|5a4a24,b08d48,f1e2b0,b5743a|benekk|f|Soğuk, temiz ve oksijeni bol akarsuları sever.
tkefal|Tatlı su kefali|Squalius cephalus|0|0.2|3.5|18|62|whc|*|iys|rt|levrek|56604a,a9ac8a,f0ecd8,c2663c|pul|f|Geniş ağızlı, meraklı ve her şeyi yiyen bir nehir balığıdır.
biyikli|Bıyıklı balık|Barbus barbus|0|0.4|5|25|80|whm|ag|iys|hd|mersin2|6a5a30,ab9350,ece0b6,b36a3c|duz|f|Dört bıyığıyla akıntılı dipleri tarar.
inci|İnci balığı|Alburnus alburnus|0|0.02|0.09|9|20|wh|so|iys|ti|uskumru|4e7a78,cfe0dc,fafdfb,9fb5b0|duz|f|Parlak pulları eskiden yapay inci yapımında kullanılırdı.
kababurun|Kababurun|Chondrostoma nasus|1|0.3|2|22|50|wh|so|iy|rd|levrek|49564a,9fa894,eceadb,c9583c|pul|f|Sert alt dudağıyla taşlardan yosun kazır.
sudak|Sudak|Sander lucioperca|2|0.8|12|35|105|ky|ag|*|rde|turna|4f5a48,9ba38a,f1eede,76806a|bant|x|Işığı yansıtan gözleri sayesinde loş suda iyi görür.
yilanb|Yılan balığı|Anguilla anguilla|2|0.2|4|35|110|wy|g|iys|tid|yilan|3a3c28,77764a,e6dfb0,4d4d30|duz|p|Üremek için Atlas Okyanusu'na uzun bir göç yapar.
tunasomonu|Tuna somonu|Hucho hucho|3|3|40|60|150|kr|so|isk|rjh|alabalik|5b4a3a,b5805e,f2ddc8,a3583c|benekk|p|Avrupa'nın en büyük alabalıkgillerinden, nesli tehlikede bir tür.
golge|Gölge Yılanı||4|6|30|120|260|wk|g|*|tdie|yilan|0c0d18,2b2740,5a4a86,7a5cff|isik|l|Ağaç gölgelerinin en koyu yerinde yaşadığı söylenir.`,
dag: `
gokkusagi|Gökkuşağı alabalığı|Oncorhynchus mykiss|0|0.3|7|22|80|wck|so|*|rj|alabalik|4d6148,a8b5a0,f4efe6,e07a86|serit|f|Yanındaki pembe şerit adını verir.
kaynak|Kaynak alabalığı|Salvelinus fontinalis|0|0.2|3.5|18|62|wc|so|isk|rt|alabalik|39462c,7c8650,eeb07a,dc5a36|benekk|f|Yüzgeç kenarlarındaki beyaz çizgiyle ayırt edilir.
golyan|Golyan|Phoxinus phoxinus|0|0.005|0.03|5|12|wh|so|iy|ti|uskumru|4a4f2c,a9a05e,f4ecc8,c8483a|bant|f|Minik ama çevik bir soğuk su balığıdır.
abant|Abant alabalığı|Salmo abanticus|1|0.3|3.5|20|60|ck|so|isk|rde|alabalik|4e4630,a08a58,eeddb0,8a6a3c|benekk|p|Adını Bolu'daki Abant Gölü'nden alır.
golgeb|Gölge balığı|Thymallus thymallus|1|0.3|2.6|22|56|wc|oa|isk|jr|yelkenli|46506a,9aa2b4,efe8dc,a35a86|benekk|f|Yelken gibi yüksek sırt yüzgeciyle ünlüdür.
beyaz|Beyaz balık|Coregonus lavaretus|1|0.4|5|25|70|wc|so|skı|ri|ringa|5a7078,c6d3d6,fbfdfc,8a9ba0|duz|f|Derin ve soğuk göllerin gümüşi balığıdır.
namaycush|Göl alabalığı|Salvelinus namaycush|2|2|28|50|125|kr|soa|*|dhe|alabalik|46544c,8a9a88,ebe9da,a37f58|benek|x|Kuzey Amerika kökenli, derin göllerde yaşayan iri bir türdür.
gelincik|Tatlı su gelinciği|Lota lota|2|0.5|9|35|105|wy|g|sk|hd|yilan2|4c4024,8f7a3e,e3d6a2,6a5a30|mermer|x|Morinagillerin tatlı suda yaşayan üyesi; kışın aktiftir.
kristal|Kristal Ejder Balığı||5|8|36|90|190|kx|sa|*|rjde|ejder|2b86b8,a6ecff,f2feff,66e0ff|kristal|l|Buzul çatlaklarında doğduğu söylenen saydam pullu efsane.`,
liman: `
istavrit|İstavrit|Trachurus mediterraneus|0|0.05|0.7|12|45|ws|*|*|ti|uskumru|3a6a72,b4c8c4,f8faf4,d8c56a|duz|d|Yan çizgisi boyunca sert pulcuklar taşır.
hamsi|Hamsi|Engraulis encrasicolus|0|0.01|0.05|8|20|wh|*|sk|ti|ringa|2e5a78,c8d8de,fbfdfd,8fa6b0|duz|x|Karadeniz mutfağının simgesi, kalabalık sürüler kurar.
mezgit|Mezgit|Merlangius merlangus|0|0.1|2|15|60|ws|*|sk|id|morina|6b6a56,b5b2a0,f7f5ee,8e8a78|duz|x|Serin suların dip yakınında gezen beyaz etli balığıdır.
kefal|Kefal|Mugil cephalus|0|0.4|6|25|90|hm|so|*|jr|levrek|4d5a66,b5bfc4,f6f7f4,7d8a92|serit|d|Suyun üstüne sıkça sıçrar.
lufer|Lüfer|Pomatomus saltatrix|1|0.3|8|20|100|ys|oa|sk|rjt|lufer|3a5f72,a9c0c8,f5f8f6,6f8b94|duz|x|Keskin dişli, atak bir sürü avcısıdır; misina kesmekle ünlüdür.
palamut|Palamut|Sarda sarda|1|0.6|7|30|85|yk|so|s|re|orkinos|24506e,9fb9c8,f4f8f8,4a6e84|egik|x|Sonbaharda Boğaz'dan geçen göçmen balık.
zargana|Zargana|Belone belone|1|0.1|1.2|30|90|sw|so|iys|jt|zargana|1f6a6a,b4d4d0,fbfefc,5e9a94|duz|x|Kemikleri yeşil renktedir.
iskorpit|İskorpit|Scorpaena porcus|1|0.1|0.9|12|35|sy|ag|*|dh|iskorpit|6a2e20,b5654a,e8c2a2,8f3e28|mermer|d|Dikenleri zehirlidir; dokunurken dikkat ister.
kalkan|Kalkan|Scophthalmus maximus|2|1.5|15|35|95|yk|*|ik|dh|yassi|5a4a30,8f7a50,d8c69a,6f5c3a|mermer|x|Yan yatarak dipte kamufle olan yassı balık.
fenerkiran|Fener Kıran||4|20|80|120|240|ya|ga|*|rhje|lufer|12324a,3f8fae,ffe29a,ffc24a|isik|l|Fırtınalı gecelerde deniz fenerine meydan okuduğu anlatılır.`,
akdeniz: `
cipura|Çipura|Sparus aurata|0|0.3|6|20|65|sw|*|*|ht|mercan|4c5d66,b7c3c4,f7f7f0,e8c24a|serit|d|Gözlerinin arasında altın renkli bir bant taşır.
dlevrek|Deniz levreği|Dicentrarchus labrax|0|0.5|10|30|100|sy|sa|*|rt|perka2|4e6068,b4c0c2,f8f9f5,7c8d92|duz|d|Kıyı, lagün ve nehir ağızlarında gezer.
uskumru|Uskumru|Scomber scombrus|0|0.2|2|20|50|sk|so|iy|rt|uskumru|1c5a70,9fc4c4,fafcf8,4c7f8a|egik|x|Yüzme kesesi yoktur, durmadan yüzer.
barbun|Barbun|Mullus barbatus|0|0.05|0.5|10|28|ws|so|*|id|barbun|b5482e,e89070,fbe2d2,e8b04a|duz|d|Çenesindeki iki bıyıkla kumu eşeler.
mercan|Mercan|Pagellus erythrinus|1|0.2|3|18|55|sa|*|*|dr|mercan|c0505a,f0a0a2,fdeeea,e0606a|duz|d|Pembe gövdesinde küçük mavi benekler bulunur.
akya|Akya|Lichia amia|2|3|45|60|180|yr|so|ys|rje|lufer|3f5c62,c4d0cc,fbfcf6,55686a|duz|x|Kıvrımlı yan çizgisi olan hızlı bir avcıdır.
sinarit|Sinarit|Dentex dentex|2|1.5|14|40|100|ya|sa|iys|dre|mercan|35608a,a8b8cc,f3ece6,c06a5a|benek|x|Güçlü köpek dişleri olan seçici bir avcıdır.
muren|Müren|Muraena helena|2|1|14|60|150|ay|g|*|dit|yilan|3a2a1a,7a5a2a,e0b44a,4a3620|mermer|d|Kaya kovuklarında gizlenir, geceleri avlanır.
orfoz|Orfoz|Epinephelus marginatus|3|4|55|60|140|a|soa|*|dhe|orfoz|4a3222,8a6240,d6b88a,5e4028|mermer|p|Yavaş büyür; avcılığına sıkı sınırlar getirilen bir resif balığıdır.
triton|Tunç Triton||4|25|110|130|260|ar|ag|*|rdhe|ejder|6a3a14,c8843a,ffe0a0,ffb84a|isik|l|Batık gemileri koruduğuna inanılan tunç pullu efsane.`,
tropik: `
sarikuyruk|Sarı kuyruklu snapper|Ocyurus chrysurus|0|0.3|3|22|80|s|*|*|rt|levrek|5a7a9a,c8d4e0,fdf8f2,f4cf3a|serit|t|Ağız ucundan kuyruğa uzanan sarı bir şeridi vardır.
kirmizisnap|Kırmızı snapper|Lutjanus campechanus|0|1|17|35|95|sa|*|*|dh|mercan|b02e28,e8685a,fbd8cc,c83a30|pul|x|Derin resif ve batıkların çevresinde toplanır.
kemik|Kemik balığı|Albula vulpes|1|0.7|7|30|85|s|so|*|re|ringa|5e7a78,d0dcd8,fdfefc,90a8a4|serit|x|Sığ kumluklarda yaşar, hızlı kaçışıyla ünlüdür.
mahi|Mahi-mahi|Coryphaena hippurus|1|2|30|55|170|yk|so|iy|jr|mahi|1a8a4a,c8d83a,fdf0a0,2a6ad0|benek|x|Altın, yeşil ve mavi parlar; çok hızlı büyür.
barakuda|Barakuda|Sphyraena barracuda|1|2|40|60|170|yr|soa|*|rt|turna|46606a,b4c4c6,f6f8f4,5a6e74|benek|x|Uzun gövdeli, iri dişli bir pusu avcısıdır.
trevally|Dev trevally|Caranx ignobilis|2|5|70|60|160|rya|sa|*|rhe|lufer|3a4a52,a0b0b4,eef2ee,4a5a60|duz|x|Resif kenarlarının en güçlü çekenlerindendir.
wahoo|Wahoo|Acanthocybium solandri|2|5|75|90|220|rk|so|*|rrt|uskumru|1a3a6a,7aa0c8,f0f5f8,3a5a8a|bant|x|Okyanusun en hızlı balıklarındandır.
tarpon|Tarpon|Megalops atlanticus|3|15|120|100|240|ys|sa|iy|jje|ringa|4a6a78,d0dce0,fcfefe,7a929a|pul|x|Yüzeyden hava alabilir; art arda sıçrar.
yelken|Yelken balığı|Istiophorus platypterus|3|20|95|150|330|yr|so|*|rje|yelken|1a3a78,7a9ac8,f2f6fa,2a3a9a|bant|x|Büyük sırt yüzgecini sürüleri çevirirken açar.
mercangunesi|Mercan Güneşi||4|15|60|90|180|sx|o|y|jrte|ay|e0641a,ffc04a,fff4c0,ff7a3a|isik|l|Öğle güneşinde suyun altında ikinci bir güneş gibi parlar.`,
resif: `
palyaco|Palyaço balığı|Amphiprion ocellaris|0|0.02|0.1|5|11|s|so|*|ti|disk|e0561a,ff8a2a,ffb060,1a1a1a|palyaco|t|Deniz şakayıklarının arasında yaşar.
cerrah|Mavi cerrah balığı|Paracanthurus hepatus|0|0.1|0.6|12|31|sh|so|*|rt|disk|1a3ac8,2a6af0,4a8af8,ffd83a|cerrah|t|Kuyruk dibinde keskin bir diken taşır.
papagan|Papağan balığı|Scarus ghobban|0|0.5|6|25|75|hs|so|*|ih|papagan|1a9a8a,4ad0c0,f0a0b0,e870a0|pul|t|Mercanı kemirerek ince kum üretir.
kelebek|Kelebek balığı|Chaetodon auriga|0|0.03|0.2|8|23|s|so|*|ti|disk|c8c8b0,f4f0e0,fffdf4,f8c82a|caprazk|t|Çoğu zaman çift hâlinde gezer.
melek|İmparator melek balığı|Pomacanthus imperator|1|0.3|2.2|18|40|s|so|*|hd|disk|1a2a7a,2a5ac0,e8e04a,f0c83a|serit2|t|Yavruları tamamen farklı desendedir.
aslan|Aslan balığı|Pterois volitans|1|0.2|1.2|18|40|s|ag|*|dh|aslan|7a1e1a,c8503a,f6dcc8,8a2a20|bant|t|Yelpaze gibi yüzgeç dikenleri zehirlidir.
kirpi|Kirpi balığı|Diodon holocanthus|1|0.2|1.5|15|40|sa|g|*|ih|balon|8a7248,d0b880,fbf4e0,b89a5a|benek|t|Tehdit altında su yutup dikenli bir topa dönüşür.
tetik|Palyaço tetik balığı|Balistoides conspicillum|2|0.4|2.4|22|50|sa|so|*|dt|disk|14141a,24242e,f4f4ec,f0b03a|benekb|t|Karnı iri beyaz beneklerle kaplıdır.
napolyon|Napolyon balığı|Cheilinus undulatus|3|15|180|90|225|a|so|*|hde|orfoz|1a6a7a,3aa8a0,9ad8b8,2a8a9a|mermer|p|Alnındaki çıkıntıyla tanınan, nesli tehlikede bir resif devidir.
resifruhu|Gökkuşağı Resif Ruhu||4|6|24|60|120|sx|sa|*|tjre|aslan|d03aa8,4ac8f0,fff07a,7a4af0|isik|l|Resifin bütün renklerini üzerinde taşıdığı söylenir.`,
kuzey: `
morina|Atlantik morinası|Gadus morhua|0|2|45|50|150|ya|*|*|dh|morina|5a5230,a09460,f2ecd0,7a7044|benek|x|Çenesinde tek bir bıyık bulunur.
hadok|Mezgit morinası|Melanogrammus aeglefinus|0|0.6|9|30|90|ys|*|*|id|morina|4a4a58,a4a4b0,f8f6f4,5a5a68|duz|x|Omzundaki kara leke "başparmak izi" diye anılır.
kutupmorina|Kutup morinası|Boreogadus saida|0|0.03|0.3|12|35|s|*|*|ti|morina|5a5648,b0aa98,f4f2ea,7a7464|duz|x|Kanındaki antifriz proteinleri donmasını önler.
somon|Atlantik somonu|Salmo salar|1|2|35|50|140|kr|so|iy|jre|alabalik|3a5a70,b4c6d0,fbfcfb,6a808c|benek|x|Doğduğu nehre dönmek için şelaleleri aşar.
kutupala|Kutup alabalığı|Salvelinus alpinus|1|0.8|12|30|95|kc|so|ys|rj|alabalik|3a5a4a,8aa080,f08a5a,e0603a|benekk|f|En kuzeyde yaşayan tatlı su balıklarındandır.
kurtb|Benekli kurt balığı|Anarhichas minor|2|3|25|60|170|as|ag|*|hd|yilan2|5a5030,a8985a,e8dca8,7a6c40|benek|x|Güçlü çeneleriyle kabukluları kırar.
halibut|Halibut|Hippoglossus hippoglossus|3|15|280|90|280|ya|*|*|dhe|yassi|4a4234,7a6e58,f2f0e8,5a5040|mermer|x|Yassı balıkların en büyüğüdür.
gronland|Grönland köpekbalığı|Somniosus microcephalus|4|200|1000|240|640|a|ga|sk|hhe|kopek|4a4a4e,7a7a80,a8a8ac,505054|duz|p|Bilinen en uzun ömürlü omurgalılardandır; yüzyıllarca yaşayabilir.
buzkalp|Buz Kalpli Balık||5|30|120|110|240|fx|g|k|rdje|ejder|3a7ac0,c0f0ff,ffffff,8ae0ff|kristal|l|Kalbinin hiç erimediği anlatılan kuzey efsanesi.`,
okyanus: `
ucan|Uçan balık|Exocoetus volitans|0|0.05|0.3|15|30|sw|so|*|jj|ucan|1a3a78,8ab0d8,f8fbfd,6a90c0|duz|x|Göğüs yüzgeçleriyle suyun üstünde süzülür.
yazili|Yazılı orkinos|Katsuwonus pelamis|0|1|30|40|105|yk|so|*|re|orkinos|1a2a5a,9ab0c8,f6f8fa,3a4a7a|seritk|x|Karnında koyu uzunlamasına çizgiler vardır.
sariyuz|Sarı yüzgeçli orkinos|Thunnus albacares|1|8|180|70|230|ya|so|*|rde|orkinos|1a2a4a,a8bcc8,faf6e8,f4d02a|duz|x|Uzun sarı yüzgeçleriyle ünlü, hızlı bir yüzücü.
opah|Opah|Lampris guttatus|2|15|120|70|190|a|soa|*|hd|ay|7a2a4a,c86a7a,f8c8b8,e03a2a|benekb|x|Gövdesini sıcak tutabildiği bilinen ilk balıktır.
orkinos|Mavi yüzgeçli orkinos|Thunnus thynnus|3|40|550|130|300|yar|so|*|rdee|orkinos|0e1e44,8aa4bc,f4f6f6,e0c04a|duz|x|Sıcakkanlı kasları sayesinde okyanusları aşar.
kilic|Kılıç balığı|Xiphias gladius|3|35|400|150|400|a|ga|*|rdje|kilic|1e2a44,7088a4,e4eaee,2a3850|duz|x|Uzun yassı gagasını avını sersemletmek için kullanır.
mavikopek|Mavi köpekbalığı|Prionace glauca|3|40|200|180|380|ya|ga|*|trh|kopek|1a3a8a,4a7ac8,f4f8fb,2a4a9a|duz|p|Uzun göçler yapan zarif bir köpekbalığıdır.
aybalik|Ay balığı|Mola mola|3|100|1800|110|310|sa|so|*|hhe|mola|5a6670,9aa6ae,d8dee0,6a767e|mermer|p|Kuyruğu yokmuş gibi görünen dev bir kemikli balıktır.
marlin|Mavi marlin|Makaira nigricans|4|70|700|200|450|ra|so|ys|jrje|yelkenli2|0e2468,4a78c0,f0f5fa,1a2a7a|bant|x|Sıçrayışları ve uzun kaçışlarıyla efsaneleşmiştir.
leviathan|Altın Leviathan||5|400|2200|300|800|ax|a|*|rdhje|leviathan|7a4a0a,f0b83a,fff2b0,ffd24a|isik|l|Gün batımında ufku altına boyadığı anlatılan dev.`,
cukur: `
balta|Balta balığı|Argyropelecus aculeatus|0|0.005|0.03|3|8|sf|*|*|ti|balta|2a3a4a,a0b4c4,e8f0f4,5a7080|isikn|x|Karnındaki ışık organlarıyla gölgesini gizler.
isildak|Işıldak balığı|Myctophum punctatum|0|0.005|0.04|4|11|sf|*|*|ti|ringa|1a2a3a,5a7890,b0c8d4,3a5060|isikn|x|Geceleri yüzeye doğru göç eder.
fener|Fener balığı|Melanocetus johnsonii|1|0.1|1.2|8|20|f|*|*|hd|fener|1a1416,3a2c2c,5a4644,2a2020|duz|x|Alnındaki ışıklı oltayla avını çeker.
kilicdis|Kılıç dişli balık|Anoplogaster cornuta|1|0.1|0.6|8|17|fs|*|*|rt|disli|1a1614,40342c,60504a,2a221e|duz|x|Gövdesine göre en uzun dişlere sahip balıklardandır.
ejderb|Ejder balığı|Stomias boa|1|0.05|0.3|15|35|f|*|*|di|yilan2|0e1418,2a3a44,4a6470,1a262c|isikn|x|Çenesinden ışıklı bir bıyık sarkar.
engerek|Engerek balığı|Chauliodus sloani|2|0.1|0.6|18|35|fa|*|*|rdt|disli2|14202a,3a5464,7a98a4,22343e|isikn|x|Dişleri o kadar uzundur ki ağzına sığmaz.
pelikan|Pelikan yılan balığı|Eurypharynx pelecanoides|3|0.5|3|40|100|f|*|*|die|pelikan|0e0c12,241f2a,3a3240,ff5a8a|isik|x|Kocaman ağzı pelikan kesesi gibi açılır.
kurek|Kürek balığı|Regalecus glesne|4|40|270|300|1100|fa|*|*|hdee|kurek|8a9aa8,d8e4ec,f8fcfe,e0302a|benek|x|Bilinen en uzun kemikli balıktır; deniz yılanı efsanelerine ilham vermiştir.
devmurekkep|Dev mürekkep balığı|Architeuthis dux|4|60|275|500|1300|af|g|*|dhte|kalamar|7a1a1a,c0403a,f0b0a0,9a2a2a|benek|x|Gözleri hayvanlar âleminin en büyüklerindendir.
muhafiz|Derinliklerin Muhafızı||5|500|2600|280|700|fx|*|*|hdhe|muhafiz|0c2a3a,1f6a7a,3ad0c8,2affe0|isik|l|Çukurun en dibinde bir kapıyı koruduğuna inanılır.`,
ada: `
yosun|Yosun Sırtlı Sazan||0|3|22|50|110|mx|*|*|he|sazan|1e4a1e,5a8a3a,d0d890,3a7a2a|mermer|l|Sırtında küçük bir bahçe taşır.
zumrut|Zümrüt Kefal||0|2|14|40|95|sx|so|*|jr|levrek|0a5a3a,2ac87a,d0ffe0,1a9a5a|pul|l|Güneşte değerli taş gibi ışıldar.
obsidyen|Obsidyen Levrek||1|4|26|50|120|ax|ag|*|rt|perka|0a0a10,2a2a3a,6a5a7a,ff5a2a|bant|l|Pulları volkan camı kadar keskindir.
totem|Totem Balığı||1|5|30|50|100|ax|soa|*|hd|disk|7a3a1a,d08a3a,ffe0a0,2a8a7a|bant|l|Yüzündeki desen adanın heykellerine benzer.
tapinak|Tapınak Balığı||2|8|45|70|150|xf|sa|*|dre|orfoz|5a5a4a,a0a080,e8e4c0,3ac0a0|mermer|l|Yosunlu taş kemerlerin altından ayrılmaz.
volkan|Volkan Müreni||3|12|70|150|320|xf|g|*|tdie|yilan|1a0a0a,6a1a0a,ff8a2a,ff4a1a|isik|l|Lav bacalarının sıcağında uyur.
solekant|Sölekant|Latimeria chalumnae|4|30|95|110|200|ax|g|*|hde|solekant|1a2a5a,3a5a9a,a0b4d0,2a3a6a|benekb|p|Soyu tükenmiş sanılırken 1938'de canlı bulundu.
kayipkral|Kayıp Kral||5|200|1200|220|520|x|a|*|rhdje|leviathan|3a1a5a,8a4ac0,f0c0ff,ffc84a|isik|l|Adanın unutulmuş hükümdarının ruhunu taşıdığı anlatılır.`,
gizem: `
sisuskumru|Sis Uskumrusu||0|2|10|40|80|fx|*|*|rt|uskumru|5a6a8a,b0c0e0,f4f6ff,8a9ac0|egik|l|Sis kalktığında görünmez olur.
pusula|Pusula Balığı||0|1|8|25|60|x|so|*|ti|disk|1a3a6a,d0a84a,fff2d0,e0483a|serit2|l|Burnu her zaman kuzeyi gösterir.
ayna|Ayna Balığı||1|3|18|40|90|xf|*|*|rt|ringa|8aa0b8,e8f4ff,ffffff,b0c8e0|kristal|l|Üzerinde başka bir gökyüzü yansır.
morfener|Mor Fener||1|4|24|40|90|fx|g|*|hd|fener|2a0a4a,5a2a8a,a06ad0,d08aff|isik|l|Işığı kaybolan denizcilere yol gösterirmiş.
vatoz|Fısıltı Vatozu||2|12|80|100|240|xf|ag|*|hdt|vatoz|2a2a5a,5a5aa0,c0c0f0,8a8ae0|benek|l|Yanından geçerken rüzgâr sesi duyulur.
siren|Siren Balığı||3|15|70|110|210|x|ag|*|jrte|yelkenli|1a5a7a,5ac8d0,ffe0f0,ff8ac0|isik|l|Kuyruğunu suya vurunca melodi çıkar.
girdap|Girdap Yılanı||4|60|320|300|700|xz|g|*|tdhe|yilan|0a2a4a,2a7ab0,a0f0ff,4ad0ff|isik|l|Döndüğü yerde su çukurlaşır.
hayalet|Okyanus Hayaleti||5|80|600|260|600|xz|g|*|rtdje|hayalet|6a9ac0,c0e8ff,ffffff,e0f8ff|hayalet|l|Fotoğraflarda yalnızca ışığı çıkar.`,
batik: `
mozaik|Mozaik Balığı||0|2|14|35|80|x|so|*|ti|disk|1a5a8a,e0b04a,f4ecd8,c04a3a|caprazk|l|Pulları tapınak zeminini andırır.
amfora|Amfora Balığı||0|4|24|40|85|xa|*|*|ih|balon|8a4a2a,c87a4a,f0c8a0,6a3018|bant|l|Şişince antik bir küpe benzer.
mermerv|Mermer Vatoz||1|20|110|120|260|x|*|*|hd|vatoz|9a9a94,d8d8d0,fbfbf6,b8b0a0|mermer|l|Zeminde durunca kırık bir levha sanılır.
rahip|Rahip Balığı||1|6|40|60|130|xf|ag|*|dre|mercan|4a1a4a,9a4a8a,f0d0f0,ffc84a|duz|l|Sürüsü tören alayı gibi sıra hâlinde yüzer.
bronz|Bronz Muhafız||2|30|180|120|250|xz|*|*|hhe|orfoz|4a3214,a87a3a,f0d08a,3a8a7a|pul|l|Darbeleri çan gibi yankılanır.
sutunyilan|Sütun Yılanı||3|40|220|300|620|xz|g|*|tde|yilan|6a6a5a,b8b4a0,f4f0e0,3ac0b0|serit2|l|Sütunlara sarılarak uyur.
atlas|Atlas Orkinosu||4|150|900|220|420|zr|so|*|rrdje|orkinos|0a3a4a,3aa0a8,f0fff8,ffd05a|isik|l|Şehrin surlarını bir günde dolaştığı söylenir.
koruyucu|Şehrin Koruyucusu||5|600|3200|350|900|z|a|*|hdrje|muhafiz|1a3a5a,4a8ab0,ffe8a0,ffc84a|isik|l|Gözleri hâlâ yanan bir deniz feneri gibidir.`,
uzay: `
nebula|Nebula Sazanı||0|5|40|60|140|z|*|*|he|sazan|4a1a7a,c04ac0,ffc0f0,5a8aff|isik|l|Gövdesinde küçük bulutsular döner.
uydu|Uydu Balığı||0|8|50|60|120|zx|*|*|ti|ay|5a6070,b0b8c8,f4f8ff,8a94a8|benekb|l|Daima daha büyük bir balığın çevresinde döner.
kuyruklu|Kuyruklu Yıldız Balığı||1|6|45|80|190|z|*|*|rrj|uskumru|0a4a8a,5ac8ff,ffffff,ffe07a|isik|l|Ardında parlayan bir iz bırakır.
plazma|Plazma Müreni||2|20|120|200|420|z|*|*|tdi|yilan|5a0a5a,ff3aa0,ffd0f0,ff6ad0|isik|l|Dokunduğu su kısa süre ışıldar.
karadelik|Karadelik Feneri||3|60|400|120|260|z|g|*|hdhe|fener|020208,14102a,3a2a6a,ffb04a|isik|l|Feneri ışığı yaymaz, yutar.
kuasar|Kuasar Köpekbalığı||4|300|1800|300|700|z|*|*|rthde|kopek|0a0a3a,3a4ad0,c0d8ff,6a8aff|isik|l|Bir bakışı galaksinin öbür ucundan seçilir.
manta|Kozmik Manta||5|500|3000|400|1000|z|*|*|hrdje|manta|14083a,4a2ab0,c8a8ff,5ae0ff|isik|l|Kanatlarında bütün takımyıldızlar görünür.
sonsuzluk|Sonsuzluk Balığı||6|888|8888|500|1600|z|*|*|rdtjhe|sonsuz|1a0a4a,7a5aff,fff0ff,ffd86a|isik|l|Başı ve sonu olmayan bir hikâyenin balığı.`
};
D.BALIK = []; D.BM = {};
D.BOLGE.forEach((b, bi) => {
  b.i = bi; b.balik = [];
  (F[b.id].trim() + '\n' + ((root.BALIK_EK || {})[b.id] || '').trim()).trim().split('\n').forEach((s, k) => {
    const a = s.split('|');
    const c = a[13].split(',').map(x => '#' + x);
    const o = { id: a[0], ad: a[1], latin: a[2], kurgu: !a[2], rar: +a[3], kg: [+a[4], +a[5]], cm: [+a[6], +a[7]], yem: a[8], evre: a[9] === '*' ? 'soag' : a[9], mev: a[10] === '*' ? 'iysk' : a[10].replace('ı', ''), dav: a[11], bicim: a[12], renk: c, desen: a[14], akv: a[15], bilgi: a[16], bolge: bi, no: D.BALIK.length + 1 };
    o.deger = b.val * D.RAR[o.rar].val * (0.88 + (k * 37 % 25) / 100);
    D.BALIK.push(o); D.BM[o.id] = o; b.balik.push(o.id);
  });
});
D.AKV_AD = { f: 'Tatlı su akvaryumu', t: 'Tropik akvaryum', d: 'Deniz akvaryumu', x: 'Akvaryuma uygun değil, hologram sergilenir', p: 'Oyunda koruma altında: kayda alınır ve suya bırakılır', l: 'Efsanevi canlı bölümü' };

/* Özel koleksiyon balıkları: her bölgede bir kez yakalanabilen, isimli bireyler */
D.OZEL = [['sazan', 'Koca Hüsnü'], ['sudak', 'Cam Göz'], ['namaycush', 'Zirvenin Dedesi'], ['kalkan', 'Reisin Kalkanı'], ['sinarit', 'Mavi Paşa'], ['trevally', 'Ada Boğası'], ['tetik', 'Yıldızlı Düğme'], ['halibut', 'Buz Kapısı'], ['orkinos', 'Ufuk Çizgisi'], ['engerek', 'Karanlık İğne'], ['tapinak', 'Taş Nöbetçi'], ['vatoz', 'Son Fısıltı'], ['bronz', 'Çan Ustası'], ['plazma', 'Kırmızı Kuyruk']];
D.VARYANT = [
  { id: 'normal', ad: 'Doğal', mul: 1 },
  { id: 'albino', ad: 'Albino', mul: 2.2, w: 8 },
  { id: 'kara', ad: 'Melanistik', mul: 2, w: 9 },
  { id: 'altin', ad: 'Altın', mul: 3.5, w: 4 },
  { id: 'sedef', ad: 'Sedefli', mul: 5, w: 2 }
];

/* Ekipman */
const seri = (adlar, fiyat, f) => adlar.map((ad, i) => Object.assign({ ad, fiyat: fiyat[i], t: i }, f(i)));
D.EKP = {
  olta: { ad: 'Olta', ikon: 'rod', not: 'Güç ve hassasiyet', s: seri(
    ['Eski olta', 'Başlangıç oltası', 'Güçlendirilmiş olta', 'Karbon olta', 'Profesyonel olta', 'Derin deniz oltası', 'Titanyum olta', 'Efsanevi olta', 'Kuantum oltası', 'Kozmik olta'],
    [0, 130, 1000, 5500, 24000, 95000, 340000, 1400000, 6500000, 24000000],
    i => ({ guc: Math.round(10 * Math.pow(1.45, i)), has: [0, 4, 8, 16, 22, 24, 32, 42, 55, 70][i], day: Math.round(60 * Math.pow(1.28, i)) })) },
  misina: { ad: 'Misina', ikon: 'line', not: 'Kopma dayanımı', s: seri(
    ['Basit misina', 'Naylon misina', 'Örgü misina', 'Florokarbon', 'Çelik öz', 'Aramid örgü', 'Titanyum tel', 'Ejder lifi', 'Kuantum ipi', 'Yıldız ipliği'],
    [0, 85, 650, 3600, 15000, 62000, 230000, 950000, 4200000, 16000000],
    i => ({ guc: Math.round(10 * Math.pow(1.45, i)), tol: +(0.75 + i * 0.07).toFixed(2), day: Math.round(50 * Math.pow(1.28, i)) })) },
  makara: { ad: 'Makara', ikon: 'reel', not: 'Sarma hızı ve uzunluk', s: seri(
    ['Paslı makara', 'Tahta makara', 'Alüminyum makara', 'Bilyeli makara', 'Çift vitesli makara', 'Elektrikli makara', 'Manyetik makara', 'Kozmik makara'],
    [0, 110, 900, 5200, 30000, 170000, 1100000, 8500000],
    i => ({ hiz: +(2.1 + i * 0.28).toFixed(2), uzun: 38 + i * 7, day: Math.round(70 * Math.pow(1.3, i)) })) },
  kanca: { ad: 'Kanca', ikon: 'hook', not: 'Balığın kurtulmasını önler', s: seri(
    ['Eğri kanca', 'Çelik kanca', 'Karbon kanca', 'Üçlü kanca', 'Titanyum kanca', 'Derin deniz kancası', 'Obsidyen kanca', 'Yıldız kancası'],
    [0, 60, 480, 2900, 17000, 100000, 700000, 5500000],
    i => ({ tut: +(1.5 + i * 0.2).toFixed(2), day: Math.round(40 * Math.pow(1.32, i)) })) },
  yemkiti: { ad: 'Yem kutusu', ikon: 'bait', not: 'Yem tasarrufu ve çekicilik', s: seri(
    ['Teneke kutu', 'Bölmeli kutu', 'Havalı kutu', 'Koku laboratuvarı', 'Biyoyem istasyonu', 'Kuantum yemlik'],
    [0, 160, 1800, 16000, 190000, 3200000],
    i => ({ tasarruf: i * 9, cekim: i * 6 })) },
  ag: { ad: 'Balık ağı', ikon: 'net', not: 'Kıyıda daha erken yakala', s: seri(
    ['Elle', 'Küçük kepçe', 'Derin kepçe', 'Uzun saplı kepçe', 'Karbon kepçe', 'Enerji ağı'],
    [0, 140, 1500, 14000, 160000, 2800000],
    i => ({ menzil: +(1.2 + i * 0.5).toFixed(1) })) },
  bulucu: { ad: 'Balık bulucu', ikon: 'finder', not: 'Sürüleri büyütür, beklemeyi kısaltır', s: seri(
    ['Yok', 'Dürbün', 'Taşınabilir bulucu', 'Renkli bulucu', 'Çift ışınlı bulucu', 'Uydu destekli bulucu'],
    [0, 260, 3200, 30000, 320000, 4200000],
    i => ({ hiz: i * 8, alan: i * 10 })) },
  sonar: { ad: 'Sonar', ikon: 'sonar', not: 'Nadir balık şansını artırır', s: seri(
    ['Yok', 'El sonarı', 'Tekne sonarı', 'Derin sonar', 'Çok ışınlı sonar', 'Kuantum sonar'],
    [0, 1400, 12000, 110000, 1100000, 9000000],
    i => ({ sans: i * 12 })) },
  kutu: { ad: 'Depolama kutusu', ikon: 'box', not: 'Taşınabilecek balık', s: seri(
    ['Kova', 'Plastik kasa', 'Tahta sandık', 'Yalıtımlı kasa', 'Büyük kasa', 'Modüler depo', 'Endüstriyel depo'],
    [0, 90, 700, 5000, 40000, 380000, 3600000],
    i => ({ yer: [8, 14, 20, 28, 38, 50, 70][i] })) },
  sogutma: { ad: 'Soğutma', ikon: 'cold', not: 'Balık tazeliğini korur', s: seri(
    ['Yok', 'Buz torbası', 'Buzluk', 'Akülü soğutucu', 'Derin dondurucu', 'Kriyo oda'],
    [0, 120, 1600, 15000, 170000, 2400000],
    i => ({ koru: [0, 30, 50, 68, 82, 94][i] })) },
  kamera: { ad: 'Su altı kamerası', ikon: 'cam', not: 'Yaklaşan balığı tanır', s: seri(
    ['Yok', 'Basit kamera', 'HD kamera', 'Gece görüşlü kamera', 'Derin deniz kamerası', 'Holografik kamera'],
    [0, 800, 9000, 85000, 800000, 6500000],
    i => ({ bilgi: i, xp: i * 5 })) }
};
D.EKP_SIRA = Object.keys(D.EKP);

/* Araçlar */
D.TEKNE = [
  { ad: 'Kürek teknesi', fiyat: 2600, yer: 4, yakit: 40, day: 60, birim: 0, cizim: 'kurek', not: 'Motoru yok, yakıt istemez.' },
  { ad: 'Küçük motorlu tekne', fiyat: 14000, yer: 8, yakit: 40, day: 90, birim: 6, cizim: 'motor', not: 'Yakın kıyılar için çevik.' },
  { ad: 'Balıkçı teknesi', fiyat: 52000, yer: 14, yakit: 55, day: 130, birim: 14, cizim: 'balikci', not: 'Adalara uzanan güvenilir dost.' },
  { ad: 'Profesyonel balıkçı gemisi', fiyat: 260000, yer: 24, yakit: 70, day: 180, birim: 42, cizim: 'gemi', not: 'Soğuk denizlere dayanır.' },
  { ad: 'Lüks balıkçılık yatı', fiyat: 620000, yer: 30, yakit: 90, day: 220, birim: 90, cizim: 'yat', not: 'Açık okyanus konforu.' },
  { ad: 'Araştırma gemisi', fiyat: 1300000, yer: 40, yakit: 110, day: 280, birim: 130, cizim: 'arastirma', not: 'Araştırma puanı kazancı %20 artar.' },
  { ad: 'Küçük denizaltı', fiyat: 2600000, yer: 44, yakit: 120, day: 340, birim: 180, cizim: 'denizalti', not: 'Çukurlara inebilir.' },
  { ad: 'Derin deniz araştırma aracı', fiyat: 11000000, yer: 56, yakit: 150, day: 430, birim: 420, cizim: 'derin', not: 'Gizemli sulara dayanır.' },
  { ad: 'Yüksek teknolojili keşif gemisi', fiyat: 52000000, yer: 80, yakit: 220, day: 600, birim: 1200, cizim: 'kesif', not: 'Yıldızlar arası denizler için. Kurgusal.' }
];
D.TEKNE_GEL = {
  motor: { ad: 'Motor', et: 'Yakıt gideri %8 azalır' },
  depo2: { ad: 'Yakıt kapasitesi', et: 'Depo %20 büyür' },
  govde: { ad: 'Dayanıklılık', et: 'Yıpranma %10 azalır' },
  sonar: { ad: 'Sonar sistemi', et: 'Nadir balık şansı +%3' },
  depo: { ad: 'Depolama', et: 'Balık yeri +3' }
};

/* İşletmeler: gelir ve giderler gerçek dakika başına */
D.ISLET = [
  { id: 'tezgah', ad: 'Küçük balık tezgâhı', fiyat: 3500, lv: 5, musteri: 34, maas: 5, kira: 4, stok: 1500, kar: 1.15, personel: 2, talep: 'Yaygın balıklar', rarMin: 0 },
  { id: 'dukkan', ad: 'Balıkçı dükkânı', fiyat: 24000, lv: 11, musteri: 160, maas: 22, kira: 18, stok: 8000, kar: 1.18, personel: 3, talep: 'Yaygın ve sıra dışı balıklar', rarMin: 0 },
  { id: 'restoran', ad: 'Deniz ürünleri restoranı', fiyat: 130000, lv: 18, musteri: 700, maas: 85, kira: 70, stok: 36000, kar: 1.25, personel: 5, talep: 'Sıra dışı ve üstü balıklar', rarMin: 1 },
  { id: 'luks', ad: 'Lüks restoran', fiyat: 750000, lv: 27, musteri: 2300, maas: 270, kira: 220, stok: 170000, kar: 1.35, personel: 6, talep: 'Nadir ve üstü balıklar', rarMin: 2 },
  { id: 'tesis', ad: 'Balık işleme tesisi', fiyat: 3800000, lv: 35, musteri: 7600, maas: 850, kira: 750, stok: 800000, kar: 1.2, personel: 8, talep: 'Her tür balık', rarMin: 0 },
  { id: 'dagitim', ad: 'Deniz ürünleri dağıtım merkezi', fiyat: 18000000, lv: 44, musteri: 24000, maas: 2500, kira: 2100, stok: 3600000, kar: 1.24, personel: 10, talep: 'Her tür balık', rarMin: 0 }
];
D.FILO = [
  { ad: 'Kıyı teknesi', fiyat: 60000, kap: 1, murettebat: 3, gider: 14, kesif: 1 },
  { ad: 'Trol gemisi', fiyat: 420000, kap: 5, murettebat: 6, gider: 80, kesif: 1 },
  { ad: 'Uzun mesafe gemisi', fiyat: 2600000, kap: 22, murettebat: 10, gider: 420, kesif: 2 },
  { ad: 'Araştırma gemisi', fiyat: 5200000, kap: 24, murettebat: 12, gider: 1100, kesif: 5 },
  { ad: 'Yüzen fabrika', fiyat: 21000000, kap: 120, murettebat: 20, gider: 3900, kesif: 2 }
];
D.KAPTAN = ['Nazlı Kaptan', 'Rıza Reis', 'Cemile Reis', 'Temel Kaptan', 'İpek Denizer', 'Haluk Poyraz', 'Suna Yelken', 'Barbaros Ak', 'Dursun Dümen', 'Mavi Selin', 'Orhan Lodos', 'Feride Mercan'];
D.SUBE = [['Mavikent', 300000], ['Port Alvera', 1200000], ['Norvik Adaları', 4500000], ['Sankorra', 14000000], ['Lunaris Limanı', 45000000], ['Derinyıldız', 150000000]];

D.AKVARYUM = [
  { id: 'ev', ad: 'Küçük ev akvaryumu', fiyat: 400, yer: 4, kabul: 'f', maxcm: 45, c: ['#2f8f9c', '#0f4454'] },
  { id: 'buyuk', ad: 'Büyük akvaryum', fiyat: 9000, yer: 6, kabul: 'fd', maxcm: 70, c: ['#2387a0', '#0a3a56'], not: 'Her seferinde tek su tipi' },
  { id: 'tatli', ad: 'Tatlı su bölümü', fiyat: 45000, yer: 10, kabul: 'f', maxcm: 130, c: ['#4a9a7c', '#12433c'] },
  { id: 'tropik', ad: 'Tropik balık bölümü', fiyat: 220000, yer: 12, kabul: 't', maxcm: 90, c: ['#1fb0c8', '#0a4a7c'] },
  { id: 'deniz', ad: 'Deniz akvaryumu', fiyat: 480000, yer: 12, kabul: 'd', maxcm: 160, c: ['#1a7fae', '#08305a'] },
  { id: 'efsane', ad: 'Efsanevi canlı bölümü', fiyat: 2400000, yer: 14, kabul: 'l', maxcm: 9999, c: ['#4a3aa0', '#0e0a34'] },
  { id: 'merkez', ad: 'Büyük okyanus araştırma merkezi', fiyat: 9000000, yer: 40, kabul: 'holo', maxcm: 9999, c: ['#0e5a8a', '#03142c'], not: 'Hologram ve araştırma kayıtları' }
];

/* Hazineler: id|ad|tür|en düşük bölge|değer çarpanı|bilgi */
D.HAZTUR = { para: 'Eski para', sandik: 'Hazine sandığı', taki: 'Antik takı', sise: 'Gizemli şişe', harita: 'Eski harita', fosil: 'Fosil', batik: 'Batık parçası', uygarlik: 'Kayıp medeniyet', tekno: 'Antik teknoloji' };
D.HAZINE = `
bakir|Bakır sikke|para|0|2|Yüzündeki resim silinmiş.
gumus|Gümüş sikke|para|0|4|Kenarı tırtıklı, hâlâ parlak.
altins|Altın sikke|para|3|9|Bir kaptanın uğurlu parası olabilir.
delikli|Delikli tılsım parası|para|5|7|İpe dizilip boyna takılırmış.
kralpara|Kayıp kralın sikkesi|para|10|12|Tarihi hiçbir kitapta yok.
kucuks|Küçük sandık|sandik|0|6|Kilidi çoktan çürümüş.
demirs|Demir çemberli sandık|sandik|3|12|İçinden tuz ve altın kokusu geliyor.
korsans|Korsan sandığı|sandik|5|18|Kapağında çizilmiş bir pusula var.
incis|Sedef sandık|sandik|8|24|Açılırken şarkı söylüyor.
yuzuk|Yosunlu yüzük|taki|0|5|İçinde iki harf kazılı.
kolye|Cam boncuklu kolye|taki|1|6|Boncukları hâlâ canlı mavi.
bilezik|Burma bilezik|taki|4|10|Ustası belli ki çok sabırlıymış.
tac|Mercan taç|taki|6|16|Bir deniz kraliçesine yakışır.
zumrutk|Zümrüt broş|taki|9|20|Işıkta yeşil bir dalga saçıyor.
sise1|Mektuplu şişe|sise|0|3|"Gölün en parlak gecesini bekle" yazıyor.
sise2|Mühürlü şişe|sise|3|5|İçinde katlanmış bir rota var.
sise3|Mavi dumanlı şişe|sise|7|9|Salladıkça uzaktan dalga sesi geliyor.
sise4|Fısıldayan şişe|sise|11|14|Kulağa tutunca adını söylüyor.
harita1|Yırtık harita|harita|0|3|Bir kenarı yanmış.
harita2|Denizci haritası|harita|4|6|Kırmızı bir çarpı işareti taşıyor.
harita3|Yıldız haritası|harita|9|12|Bu yıldızlar bizim göğümüzde yok.
fosil1|Trilobit fosili|fosil|1|5|Yüz milyonlarca yıl önce yaşadı.
fosil2|Ammonit fosili|fosil|2|6|Kusursuz bir sarmal.
fosil3|Dev köpekbalığı dişi|fosil|5|12|Avuç içine sığmıyor.
fosil4|Yaprak izli taş|fosil|1|4|Bir zamanlar burada orman varmış.
fosil5|Kristalleşmiş omurga|fosil|9|18|Hiçbir bilinen türe uymuyor.
dumen|Gemi dümeni parçası|batik|3|7|Bir tutamağı eksik.
canp|Gemi çanı|batik|3|9|Üzerinde "Umut" yazıyor.
pusulap|Pirinç pusula|batik|4|10|İğnesi hâlâ titriyor.
lombar|Lombar camı|batik|5|9|Arkasından deniz daha mavi görünüyor.
figur|Baş figürü|batik|8|18|Ahşap bir denizkızı.
tablet|Yazılı taş tablet|uygarlik|8|16|Harfleri kimse okuyamıyor.
maske|Yeşim maske|uygarlik|10|22|Takanın rüyasında deniz görünürmüş.
heykel|Balık başlı heykel|uygarlik|10|24|Adanın tapınağından kopmuş.
takvim|Deniz takvimi|uygarlik|11|26|Gelgitleri bin yıl önceden gösteriyor.
anahtart|Mermer anahtar|uygarlik|12|30|Batık şehirde bir kapıya ait.
disli|Paslanmaz dişli|tekno|9|20|Hiçbir bilinen makineye uymuyor.
kure|Işıyan küre|tekno|11|30|Dokununca ısınıyor.
kalp|Mekanik deniz kalbi|tekno|12|36|Hâlâ atıyor.
kapi|Yıldız kapısı parçası|tekno|13|50|Yaklaşınca saçlar diken diken oluyor.`.trim().split('\n').map(s => { const a = s.split('|'); return { id: a[0], ad: a[1], tur: a[2], min: +a[3], mul: +a[4], bilgi: a[5] }; });
D.HM = {}; D.HAZINE.forEach(h => D.HM[h.id] = h);

/* Araştırma ağacı */
D.ARAS = [
  { id: 'sans', ad: 'Davranış bilimi', et: 'Nadir balık şansı +%6' },
  { id: 'gergin', ad: 'Malzeme bilimi', et: 'Kopma süresi +%8' },
  { id: 'pazar', ad: 'Pazar analizi', et: 'Satış fiyatı +%3' },
  { id: 'yem', ad: 'Yem kimyası', et: 'Yem tasarrufu +%5' },
  { id: 'hazine', ad: 'Su altı arkeolojisi', et: 'Hazine şansı +%10' },
  { id: 'doga', ad: 'Ekoloji', et: 'Popülasyon yenilenmesi +%15' },
  { id: 'isle', ad: 'İşletme bilimi', et: 'İşletme müşterisi +%4' },
  { id: 'filo', ad: 'Denizcilik', et: 'Filo verimi +%4' }
];

/* 32 kurgusal rakip */
D.RAKIP = 'Olta Nuri|Derya Akıntı|Misina Kemal|Pelin Kıyı|Sabri Dede|Lodos Levent|Yakamoz Esra|Kaan Dalgakıran|Hale Martı|Çapari Cevdet|Ilgaz Pınar|Bora Fırtına|Nehir Suyu|Takoz Mehmet|Zıpkın Zeynep|Rüya Koy|Poyraz Efe|Kumsal Ada|Şamandıra Ali|Gelgit Gül|Marko Delmar|Ingrid Fjell|Koji Minato|Lena Havn|Tomas Ribera|Amara Lagoon|Finn Skagen|Sofia Marea|Kai Nalu|Elif Pusula|Kaptan Bulut|Deniz Ustası Mira'.split('|').map((ad, i) => ({ ad, yet: 0.28 + (i * 13 % 32) / 32 * 0.5, gel: 0.6 + (i * 7 % 10) / 14, stil: ['Sabırlı', 'Atak', 'Teknik', 'Şanslı'][i % 4] }));

D.TURNUVA = [
  { id: 'agir', ad: 'En Ağır Balık', olc: 'kg', sure: 150, lv: 2, met: 'Tek balığın ağırlığı sayılır.' },
  { id: 'uzun', ad: 'En Uzun Balık', olc: 'cm', sure: 150, lv: 2, met: 'Tek balığın boyu sayılır.' },
  { id: 'cok', ad: 'En Fazla Balık', olc: 'adet', sure: 180, lv: 2, met: 'Yakaladığın balık sayısı.' },
  { id: 'nadir', ad: 'En Nadir Balık', olc: 'nadirlik', sure: 180, lv: 4, met: 'En yüksek nadirlik puanı.' },
  { id: 'tur', ad: 'Hedef Tür', olc: 'adet', sure: 180, lv: 4, met: 'Yalnızca seçilen tür sayılır.' },
  { id: 'hizli', ad: 'Hızlı Olta', olc: 'puan', sure: 90, lv: 5, met: 'Kısa sürede en çok puan.' },
  { id: 'bolge', ad: 'Bölgesel Şampiyona', olc: 'puan', sure: 240, lv: 8, met: 'Ağırlık, sayı ve nadirlik birlikte.' },
  { id: 'dunya', ad: 'Dünya Balıkçılık Şampiyonası', olc: 'puan', sure: 300, lv: 15, sira: 12, met: 'İlk 12 balıkçı davetlidir.' }
];

/* Başarımlar: id|ad|açıklama|sayaç|hedef|ödül kat|gizli */
D.BASARIM = `
b1|İlk Balık|İlk balığını yakala|yakala|1|1
b2|Elim Alıştı|25 balık yakala|yakala|25|2
b3|Usta Balıkçı|100 balık yakala|yakala|100|4
b4|Deniz Kurdu|500 balık yakala|yakala|500|8
b5|Bitmeyen Tutku|2.000 balık yakala|yakala|2000|15
b6|Meraklı|10 farklı tür keşfet|tur|10|2
b7|Doğa Bilimci|30 farklı tür keşfet|tur|30|5
b8|Deniz Biyoloğu|60 farklı tür keşfet|tur|60|10
b9|Yaşayan Ansiklopedi|100 farklı tür keşfet|tur|100|20
b10|Tamamı Bende|Bütün türleri keşfet|tur|${D.BALIK.length}|50
b11|Sıra Dışı Bir Gün|10 sıra dışı balık yakala|rar1|10|2
b12|Nadir Avcısı|10 nadir balık yakala|rar2|10|3
b13|Destan Yazan|5 destansı balık yakala|rar3|5|6
b14|Efsane Peşinde|İlk efsanevi balığını yakala|rar4|1|8
b15|Efsane Toplayıcı|10 efsanevi balık yakala|rar4|10|18
b16|Mit mi Gerçek mi|İlk mitolojik canlını yakala|rar5|1|15
b17|Sonsuzluğa Dokunan|Benzersiz bir balık yakala|rar6|1|25
b18|Kusursuz Atış|20 mükemmel atış yap|mukAtis|20|2
b19|Keskin Nişancı|150 mükemmel atış yap|mukAtis|150|6
b20|Refleks|25 mükemmel çekiş yap|mukCek|25|2
b21|Yıldırım Eller|200 mükemmel çekiş yap|mukCek|200|7
b22|Temiz İş|10 balığı misinayı hiç zorlamadan yakala|temiz|10|3
b23|Sakin Güç|100 temiz mücadele|temiz|100|8
b24|İpek Dokunuş|Üst üste 10 balık yakala|enSeri|10|4
b25|Kaçan Yok|Üst üste 25 balık yakala|enSeri|25|10
b26|Küçük Dev|10 kg üstü balık yakala|enKg|10|2
b27|Yüzlük|100 kg üstü balık yakala|enKg|100|6
b28|Bir Tonluk Hikâye|1.000 kg üstü balık yakala|enKg|1000|15
b29|Boyumu Aştı|2 metreden uzun balık yakala|enCm|200|6
b30|Deniz Yılanı|7 metreden uzun balık yakala|enCm|700|14
b31|İlk Satış|Pazarda balık sat|satis|1|1
b32|Pazarın Nabzı|200 balık sat|satis|200|4
b33|Binlik|Toplam 1.000 TL kazan|kazanc|1000|1
b34|Yüz Binlik|Toplam 100.000 TL kazan|kazanc|100000|4
b35|Milyoner Balıkçı|Toplam 1.000.000 TL kazan|kazanc|1000000|10
b36|Deniz İmparatoru|Toplam 100.000.000 TL kazan|kazanc|100000000|30
b37|Yeni Ufuklar|3 bölge aç|bolge|3|2
b38|Kaşif|7 bölge aç|bolge|7|6
b39|Haritanın Sonu|Bütün bölgeleri aç|bolge|14|30
b40|İlk Geliştirme|Bir ekipman geliştir|gelistir|1|1
b41|Donanımlı|20 ekipman geliştir|gelistir|20|5
b42|Atölye Ustası|50 ekipman geliştir|gelistir|50|12
b43|Kaptan|İlk tekneni satın al|tekne|1|3
b44|Denizaltıcı|7 araç satın al|tekne|7|12
b45|Hazine Var|İlk hazineni bul|hazine|1|2
b46|Define Avcısı|25 hazine bul|hazine|25|6
b47|Müze Müdürü|30 farklı hazine bul|muze|30|15
b48|Esnaf|İlk işletmeni aç|isletme|1|3
b49|Zincir|6 işletmenin hepsini aç|isletme|6|20
b50|Filo Komutanı|5 gemilik filo kur|filo|5|12
b51|Cam Arkası|Akvaryumlarda 10 canlı sergile|akv|10|3
b52|Okyanus Müzesi|Akvaryumlarda 50 canlı sergile|akv|50|14
b53|Doğa Dostu|50 balığı suya bırak|birak|50|4
b54|Okyanusun Koruyucusu|300 balığı suya bırak|birak|300|10
b55|Madalya|Bir turnuvada ilk üçe gir|derece|1|3
b56|Şampiyon|10 turnuva kazan|birinci|10|8
b57|Dünyanın En İyisi|Dünya sıralamasında 1. ol|liderlik|1|25
b58|Sözünün Eri|30 sipariş teslim et|siparis|30|5
b59|Günün Adamı|40 günlük görev tamamla|gunluk|40|6
b60|Renk Avcısı|5 nadir renk varyasyonu bul|varyant|5|5
b61|Gece Kuşu|Gece 50 balık yakala|geceAv|50|4|g
b62|Fırtınanın Gözü|Fırtınada 10 balık yakala|firtinaAv|10|6|g
b63|Kıl Payı|Misina kopmak üzereyken 15 balık kurtar|kilpayi|15|5|g
b64|Bir Daha Dene|Üst üste 5 balık kaçır|kacSeri|5|2|g
b65|İsimli Dost|Özel koleksiyon balığı yakala|ozel|1|8|g
b66|Hepsinin Adını Biliyor|14 özel koleksiyon balığının tümü|ozel|14|40|g
b67|Kar Altında|Karda 20 balık yakala|karAv|20|5|g
b68|X İşareti|3 hazine haritasını tamamla|harita|3|8|g`.trim().split('\n').map(s => { const a = s.split('|'); return { id: a[0], ad: a[1], met: a[2], say: a[3], hedef: +a[4], kat: +a[5], gizli: a[6] === 'g' }; });

/* Ana hikâye görevleri */
D.HIKAYE = [
  ['İlk adım', 'Gölde 1 balık yakala', 'yakala', 1, 25],
  ['Pazara uğra', 'Balık pazarında 1 balık sat', 'satis', 1, 30],
  ['İlk geliştirme', 'Bir ekipmanını geliştir', 'gelistir', 1, 40],
  ['Gölü tanı', '5 farklı tür keşfet', 'tur', 5, 90],
  ['Ormana doğru', 'Orman Nehri\'ni aç', 'bolge', 2, 150],
  ['İlk sipariş', 'Bir restoran siparişi teslim et', 'siparis', 1, 220],
  ['Yarışma heyecanı', 'Bir turnuvaya katıl', 'turnuva', 1, 300],
  ['Yükseklere', 'Dağ Gölü\'nü aç', 'bolge', 3, 700],
  ['Denize açıl', 'Kürek teknesi satın al', 'tekne', 1, 1500],
  ['Tuzlu su', 'Balıkçı Limanı\'nı aç', 'bolge', 4, 2500],
  ['Kendi tezgâhın', 'Bir işletme aç', 'isletme', 1, 4000],
  ['Akdeniz güneşi', 'Akdeniz Kıyıları\'nı aç', 'bolge', 5, 7500],
  ['Şirket kuruluyor', 'Filona ilk gemiyi al', 'filo', 1, 22000],
  ['Palmiyeler', 'Tropik Adalar\'ı aç', 'bolge', 6, 25000],
  ['Renkler dünyası', 'Mercan Resifleri\'ni aç', 'bolge', 7, 55000],
  ['Buzun altında', 'Kuzey Buzulları\'nı aç', 'bolge', 8, 120000],
  ['Ufuk yok', 'Açık Okyanus\'u aç', 'bolge', 9, 260000],
  ['Karanlığa iniş', 'Derin Deniz Çukurları\'nı aç', 'bolge', 10, 600000],
  ['Silinmiş harita', 'Kayıp Ada\'yı bul', 'bolge', 11, 1300000],
  ['Pusula dönüyor', 'Gizemli Okyanus\'a gir', 'bolge', 12, 2800000],
  ['Sütunlar arasında', 'Batık Şehir\'i bul', 'bolge', 13, 6000000],
  ['Yıldızlara olta', 'Uzay Okyanusu\'na ulaş', 'bolge', 14, 15000000],
  ['Sonsuzluk', 'Sonsuzluk Balığı\'nı yakala', 'rar6s', 1, 60000000]
];
root.D = D;
})(typeof window !== 'undefined' ? window : globalThis);

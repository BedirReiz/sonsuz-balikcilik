/* Sonsuz Balıkçılık — ek balık türleri (sürüm 1.1). Satır biçimi js/data.js içindeki açıklamayla aynıdır. */
(function (root) {
'use strict';
root.BALIK_EK = {
gol: `
kizilgoz|Kızılgöz|Rutilus rutilus|0|0.1|1.6|12|42|whm|*|*|ri|levrek|4a6670,bccdd0,f6f8f2,d8583a|pul|f|Kırmızı gözleriyle kızılkanattan ayırt edilir.
gunes|Güneş balığı|Lepomis gibbosus|0|0.05|0.5|8|26|wc|soa|iys|rt|disk|3a6a6a,d89a3a,f8c84a,4a9aa0|benek|f|Kuzey Amerika kökenlidir, erkeği yuvasını korur.
tahta|Tahta balığı|Blicca bjoerkna|0|0.1|1|12|36|whm|oag|*|ih|capak|5a6a6a,c2ccc8,f6f7f2,b87a5a|pul|f|Çapağa benzer ama gözleri daha iridir.
aci|Acı balık|Rhodeus amarus|0|0.003|0.02|4|10|wh|so|iy|ti|disk|4a7a7a,b8d8d8,f8eef0,e07a9a|duz|f|Yumurtalarını tatlı su midyelerinin içine bırakır.
otsazani|Ot sazanı|Ctenopharyngodon idella|1|2|35|45|130|mh|so|ys|rje|levrek|4c5530,9aa060,eae6c0,6a6a3a|pul|x|Su bitkileriyle beslenir, yakalanınca güçlü kaçar.
koi|Koi|Cyprinus rubrofuscus|2|1|12|35|90|hm|soa|*|he|sazan|e0562a,ffffff,fff6f0,ffb08a|mermer|f|Renkleri için yetiştirilen süs sazanıdır.
gumussazan|Gümüş sazan|Hypophthalmichthys molitrix|2|3|40|50|120|hm|oa|yis|jje|capak|5a6a70,ccd8da,fbfcfa,8a989c|duz|x|Ürkünce suyun dışına sıçramasıyla tanınır.`,
nehir: `
derekayasi|Dere kayabalığı|Gobio gobio|0|0.01|0.12|8|20|wh|*|*|id|mersin2|6a6248,b0a888,f0ecd8,a8987a|benek|f|Kumlu diplerde küçük sürüler hâlinde gezer.
tasisiran|Taşısıran|Cobitis taenia|0|0.004|0.03|6|13|w|ag|*|dt|yilan2|7a6a40,d0bc88,f4ecd0,b09a60|benek|f|Gündüz kuma gömülür, gece ortaya çıkar.
dereiskorpit|Dere iskorpiti|Cottus gobio|0|0.01|0.08|6|16|wc|ag|*|dh|iskorpit|5a4a30,9a8258,e0d0a8,7a6440|mermer|f|Taşların altında yaşar, yüzme kesesi yoktur.
egrez|Eğrez balığı|Vimba vimba|1|0.3|2.5|20|50|wh|soa|iy|rd|capak|3a4a5a,a8b4b8,f6e8d8,d87a3a|pul|f|Üreme zamanı karnı turuncuya döner.
ide|İde balığı|Leuciscus idus|1|0.5|5|28|80|whc|so|iys|re|levrek|5a5a3a,c0b078,f6f0d4,d86a4a|pul|f|Altın sarısı süs çeşitleri de vardır.
kocaagiz|Kocaağız balığı|Leuciscus aspius|2|1|10|40|110|kc|so|iys|rrj|turna|3f5560,b4c4c8,f8faf6,8a6a5a|duz|x|Sazangillerin avcı üyesidir, yüzeyde balık kovalar.
karaca|Karaca mersin balığı|Acipenser gueldenstaedtii|3|8|80|90|220|wy|ag|iys|hdj|kopek|4a4a3e,8a8a74,e8e4d0,6a6a58|mermer|p|Sırtında kemik plakalar taşır, nesli kritik tehlikededir.`,
dag: `
dikence|Dikence|Gasterosteus aculeatus|0|0.001|0.01|3|9|w|so|*|ti|perka2|4a6a5a,b4c8b0,f8d8c8,d84a3a|duz|f|Erkeği bitki parçalarından yuva yapar.
copra|Taş çoprası|Barbatula barbatula|0|0.005|0.06|6|17|w|ag|*|di|yilan2|6a5a3a,b8a070,ece0b8,8a744a|mermer|f|Altı bıyığıyla taş aralarında yiyecek arar.
cucebeyaz|Cüce beyaz balık|Coregonus albula|0|0.03|0.4|10|32|wc|*|*|ri|ringa|3a6070,c4d6dc,fcfefd,8aa4ac|duz|f|Soğuk göllerde büyük sürüler oluşturur.
kizilboyun|Kızılboyun alabalık|Oncorhynchus clarkii|1|0.3|6|22|75|wck|so|*|rj|alabalik|5a5a34,c0a860,f6e8c0,e0482a|benekk|f|Çenesinin altındaki kırmızı çizgilerle tanınır.
incikefali|İnci kefali|Alburnus tarichi|1|0.05|0.4|14|28|wh|so|iys|rjj|uskumru|4a7486,d4e2e6,fdfefe,9ab4bc|duz|p|Yalnız Van Gölü havzasında yaşar, üremek için akarsulara göçer.
golsomonu|Göl somonu|Oncorhynchus nerka|1|0.4|3|25|60|wk|so|ys|rje|alabalik|2f6a5a,d0402e,f0b8a0,3a7a5a|duz|f|Üreme döneminde gövdesi parlak kırmızıya döner.
altinala|Altın alabalık|Oncorhynchus aguabonita|2|0.2|4|18|65|ck|so|iy|rjt|alabalik|6a7a34,f0b83a,f8783a,e8602a|benekk|f|Yüksek dağ derelerinin altın renkli alabalığıdır.`,
liman: `
sardalya|Sardalya|Sardina pilchardus|0|0.02|0.12|10|25|ws|*|iys|ti|ringa|2a5a80,c4d4dc,fbfdfd,7a98a8|benek|x|Geceleri yüzeye yaklaşan büyük sürüler kurar.
izmarit|İzmarit|Spicara maena|0|0.03|0.25|10|24|ws|*|*|ir|mercan|4a6a80,b4c8d0,f4f6f4,e0b84a|duz|d|Yanında koyu bir leke taşır.
kupes|Kupes|Boops boops|0|0.05|0.5|12|35|wsh|so|*|rt|uskumru|4a6a6a,c8d0b8,fafaf0,d8c45a|serit|d|Yan tarafında altın renkli ince çizgiler vardır.
gumusb|Gümüş balığı|Atherina boyeri|0|0.002|0.02|5|13|w|*|*|ti|ringa|5a7a78,d8e4e0,fefffe,a0b4b0|duz|d|Kıyıya yakın, yarı saydam küçük bir sürü balığıdır.
kayab|Kömürcü kayabalığı|Gobius niger|0|0.01|0.1|7|18|ws|*|*|dh|iskorpit|2a2420,5a4e44,a89c8a,3a3028|mermer|d|Erkeği üreme zamanı neredeyse simsiyah olur.
kirlangic|Kırlangıç|Chelidonichthys lucerna|1|0.2|5|20|70|sy|oag|*|dh|barbun|a84a34,e08a6a,fbe4d4,2a6ad0|duz|x|Mavi kenarlı büyük göğüs yüzgeçleri kanada benzer.
dilb|Dil balığı|Solea solea|1|0.1|2|18|65|ws|ag|*|dh|yassi|5a4830,8a7454,d0c0a0,6a5638|mermer|x|Gündüz kuma gömülür, gece beslenir.
minekop|Minekop|Umbrina cirrosa|2|0.5|10|30|100|sy|ga|iys|hre|perka2|6a6a4a,c4b880,f6f0da,a8945a|egik|x|Çenesindeki kısa bıyık ve dalgalı çizgileriyle tanınır.
dikenlivatoz|Dikenli vatoz|Raja clavata|2|1|16|40|105|ya|ag|*|hdd|vatoz|5a4a34,9a8460,d8c8a4,7a6444|benek|x|Sırtında ve kuyruğunda iri dikenler bulunur.`,
akdeniz: `
karagoz|Karagöz|Diplodus vulgaris|0|0.1|1.2|14|42|ws|*|*|ht|mercan|5a6670,bcc8c8,f8f8f4,3a3a40|serit|d|Ensesinde ve kuyruk dibinde koyu bantlar taşır.
sargoz|Sargoz|Diplodus sargus|0|0.1|2|14|45|ws|so|*|tr|mercan|6a7478,c8d0d0,fafaf8,2a2a30|bant|d|Dalgalı kayalıkları sever, güçlü dişlidir.
melanur|Melanur|Oblada melanurus|0|0.05|0.7|12|34|wsh|oag|*|rt|levrek|5a7488,c4d0d8,fafcfc,6a7a84|duz|d|Kuyruk dibinde beyaz çerçeveli siyah bir leke vardır.
sarpa|Sarpa|Sarpa salpa|0|0.1|2|15|50|h|so|*|ir|levrek|5a7a6a,c0ccac,f8f8e8,f0b83a|serit2|d|Altın çizgili otçul bir balıktır, yenmesi önerilmez.
gunb|Gün balığı|Coris julis|0|0.02|0.2|8|25|ws|so|iys|ti|uskumru|2a6a4a,e87a3a,fdf4e4,3aa0c8|serit|d|Büyürken cinsiyet ve renk değiştirebilir.
eskina|Eşkina|Sciaena umbra|1|0.2|4|20|70|sw|ga|*|dh|perka|4a3a2a,8a6a4a,d8bc90,3a2a1c|duz|x|Kaya kovuklarında dinlenir, ses çıkarabilir.
tekir|Tekir|Mullus surmuletus|1|0.05|1|12|40|ws|so|*|id|barbun|c8402a,f09a6a,fdeee0,f4c84a|serit2|d|Kırmızı ve sarı çizgileriyle barbundan ayrılır.
iskarmoz|Iskarmoz|Sphyraena sphyraena|1|0.3|6|30|120|ysk|soa|*|rt|turna|4a6a74,b8ccd0,fafcfa,6a8a94|bant|x|Akdeniz'in ince uzun barakudasıdır.
fangri|Fangri|Pagrus pagrus|2|0.4|8|22|80|sa|sa|*|dhr|mercan|c04a4a,f4b0a8,fdf2ee,e8786a|duz|x|Pembe gövdeli, derin kayalıkların balığıdır.
lahos|Lahos|Epinephelus aeneus|2|2|22|45|115|yas|soa|iys|dhe|orfoz|6a6450,b0a888,ece4cc,7a745c|bant|x|Yanaklarında açık renkli eğik çizgiler bulunur.`,
tropik: `
cavus|Çavuş balığı|Abudefduf saxatilis|0|0.02|0.2|8|22|ws|so|*|ti|disk|6a8a4a,e8e07a,fafaf0,4a5a6a|bant|t|Adını rütbe şeridine benzeyen bantlarından alır.
homurdanan|Homurdanan balık|Haemulon flavolineatum|0|0.1|0.6|12|30|ws|*|*|ih|mercan|5a8aa8,f4d84a,fdf8d8,f0c83a|serit2|t|Dişlerini sürterek homurtuya benzer ses çıkarır.
kraltetik|Kraliçe tetik balığı|Balistes vetula|1|0.5|5|22|60|sa|so|*|dt|disk|1a6a7a,5ac0a8,f8d86a,2a5ae0|serit|t|Yüzünde mavi çizgiler vardır, deniz kestanesi yer.
palometa|Palometa|Trachinotus falcatus|1|1|25|35|115|s|so|*|rre|ay|5a7480,ccd8dc,fcfdfa,e8b84a|duz|x|Sığ kumluklarda yengeç arar, çok güçlü kaçar.
snook|Snook|Centropomus undecimalis|1|1|20|40|130|sy|sag|*|rjt|perka2|5a6a5a,c8ccb0,faf8ea,e0c04a|serit|x|Yan çizgisi kalın siyah bir hat gibidir.
kobia|Kobia|Rachycentron canadum|2|5|60|75|180|sya|so|iy|rhe|kopek|3a3028,7a6a58,f0ece0,4a3e34|serit|x|Köpekbalığına benzer silueti ile şaşırtır.
horozb|Horoz balığı|Nematistius pectoralis|2|4|45|65|160|yr|sa|*|rjr|yelkenli|3a5a6a,b8ccd0,fafcfa,2a3a4a|egik|x|Sırtındaki uzun ipliksi yüzgeç horoz ibiğini andırır.
devorfoz|Dev orfoz|Epinephelus itajara|3|40|360|120|240|a|*|*|hdhe|orfoz|5a5030,a89a60,e0d4a8,746838|benek|p|Boyu iki metreyi geçebilen, korunan bir resif devidir.`,
resif: `
saritang|Sarı cerrah balığı|Zebrasoma flavescens|0|0.03|0.3|8|20|sh|so|*|ti|disk|e8b81a,ffe03a,fff27a,f8cc1a|duz|t|Parlak sarı rengiyle yosun otlar.
kromis|Yeşil kromis|Chromis viridis|0|0.005|0.03|4|9|s|so|*|ti|disk|2aa08a,7ae8c8,e8fff4,5ad0b8|duz|t|Dallı mercanların üstünde bulut gibi sürüler kurar.
antias|Antias|Pseudanthias squamipinnis|0|0.01|0.08|6|15|s|so|*|rt|yelkenli|e0561a,ff9a4a,ffd8b0,d84a9a|duz|t|Sürüdeki baskın dişi gerektiğinde erkeğe dönüşür.
temizlikci|Temizlikçi balık|Labroides dimidiatus|0|0.004|0.02|5|12|s|so|*|ti|uskumru|1a1a2a,4ab0f0,f0faff,3a9ae8|seritk|t|Büyük balıkların üzerindeki parazitleri temizler.
mandalina|Mandalina balığı|Synchiropus splendidus|1|0.005|0.03|4|8|s|ag|*|dt|iskorpit|1a4ad0,f07a2a,4ad0a0,2a6af0|mermer|t|En renkli balıklardandır, alacakaranlıkta görünür.
idol|Mağrip idolü|Zanclus cornutus|1|0.05|0.5|10|23|sh|so|*|tr|ay|1a1a20,f8e04a,fdfdf4,f4f4ea|bant|t|Sırt yüzgecinden uzun beyaz bir iplik uzanır.
kutu|Sarı kutu balığı|Ostracion cubicus|1|0.05|1.2|8|45|sh|so|*|ih|balon|d8a81a,fcdc3a,fff08a,e8b82a|benek|t|Gövdesi kemik plakalardan bir kutu gibidir.
trompet|Trompet balığı|Aulostomus chinensis|1|0.2|2.5|30|80|sy|soa|*|td|zargana|7a6a2a,d8b84a,f4e8b0,a8923a|serit|t|Dik durarak mercan dallarının arasına gizlenir.
kartalvatoz|Benekli kartal vatoz|Aetobatus narinari|3|20|230|90|300|sa|so|*|rhjd|manta|1a2a3a,3a5068,f4f8fa,2a3e52|benek|p|Beyaz benekli sırtıyla suda kanat çırpar gibi yüzer.`,
kuzey: `
ringa|Atlantik ringası|Clupea harengus|0|0.05|0.7|15|42|sy|*|*|ti|ringa|2a5a7a,bcd0da,fafcfd,7a94a4|duz|x|Milyarlarca bireylik sürüler oluşturabilir.
kapelin|Kapelin|Mallotus villosus|0|0.01|0.05|10|22|s|*|iy|ti|uskumru|3a6a6a,c0d4d0,fbfdfb,8aa8a4|duz|x|Üremek için sahile vurur, pek çok canlının besinidir.
komur|Kömür balığı|Pollachius virens|0|0.5|18|35|120|ysk|*|*|re|morina|2a3438,7a8a8c,f0f2ee,3a4648|serit|x|Ağzının içi siyahtır, adını buradan alır.
yumru|Yumru balığı|Cyclopterus lumpus|1|0.5|7|18|55|s|*|iyk|hh|balon|3a5a6a,7a98a0,d8e0d8,e0684a|benek|x|Karnındaki vantuzla kayalara tutunur.
kizilb|Kızıl balık|Sebastes norvegicus|1|0.5|12|30|95|sa|ag|*|dh|orfoz|b8301a,f0583a,fcc8b0,d8401f|duz|x|Derinde yaşar ve çok yavaş büyür.
kralsomon|Kral somon|Oncorhynchus tshawytscha|2|5|50|65|145|yrk|so|iys|rjre|alabalik|2f5a5a,a8b8b4,fafbf6,5a7470|benek|x|Pasifik somonlarının en irisidir.
molva|Molva|Molva molva|2|3|40|70|190|ya|ag|*|dhe|yilan2|5a5038,a8987a,f0ead8,6a5e44|mermer|x|Morinaların uzun gövdeli akrabasıdır.`,
okyanus: `
pilot|Pilot balığı|Naucrates ductor|0|0.1|4|18|65|sw|so|*|ti|uskumru|2a4a7a,b8ccdc,f8fbfd,3a5a8a|bant|x|Köpekbalıklarına eşlik ederek yüzer.
okyanuscapagi|Okyanus çapağı|Brama brama|0|0.5|6|28|90|sy|*|*|hr|capak|1a2028,5a6672,a8b4bc,2a323c|duz|x|Kara gümüş renkli, açık deniz balığıdır.
albakor|Albakor|Thunnus alalunga|1|5|55|60|135|ya|so|*|re|orkinos|1a2e54,a0b8cc,f6f8f8,4a6084|duz|x|Çok uzun göğüs yüzgeçleriyle ayırt edilir.
irigoz|İri göz orkinos|Thunnus obesus|2|15|190|80|240|ya|ag|*|drhe|orkinos|1a2240,94aabc,f2f4f2,d8b83a|duz|x|Büyük gözleriyle derin ve loş suda avlanır.
humboldt|Humboldt kalamarı|Dosidicus gigas|2|5|48|70|240|yf|g|*|thd|kalamar|8a1a2a,d84a4a,f8c0b0,a82a3a|benek|x|Saniyeler içinde renk değiştiren çevik bir avcıdır.
beyazmarlin|Beyaz marlin|Kajikia albida|3|20|80|150|290|ra|so|iy|jrj|yelkenli2|1a4a8a,a0c4e0,fafcfd,2a5a9a|bant|x|Marlinlerin küçük ama en çevik üyelerindendir.
mako|Mako köpekbalığı|Isurus oxyrinchus|4|60|500|180|390|ya|so|*|rjrt|kopek|14345a,4a84b8,fafcfc,1a4470|duz|p|Bilinen en hızlı köpekbalığıdır.`,
cukur: `
iplikagiz|Işıltılı ağız|Cyclothone microdon|0|0.001|0.005|3|7|sf|*|*|ti|disli2|1a1410,3a2e28,6a5a50,2a201a|isikn|x|Dünyada en kalabalık omurgalılardan sayılır.
farekuyruk|Fare kuyruklu balık|Coryphaenoides armatus|1|0.3|4|30|100|sf|*|*|dh|yilan2|3a3438,6a6068,a89ca4,4a4248|duz|x|Deniz tabanına yakın süzülür, kuyruğu incelerek biter.
ucayak|Üçayak balığı|Bathypterois grallator|1|0.05|0.4|15|38|sf|*|*|dh|ucan|2a2a30,5a5a64,a0a0ac,7a7a88|duz|x|Uzun yüzgeç ışınlarıyla dibin üstünde ayakta durur.
ficigoz|Fıçıgöz balığı|Macropinna microstoma|2|0.02|0.12|6|15|fs|*|*|ti|balta|1a2420,3a5048,7a9488,2affa0|isikn|x|Saydam başının içinden yukarı bakan gözleri vardır.
damla|Damla balığı|Psychrolutes marcidus|2|0.5|6|20|40|sfa|*|*|hh|orfoz|b88a84,e8bcb0,f8dcd4,c89a90|duz|x|Jöle kıvamındaki gövdesi basınca uyumludur.
karayutan|Kara yutan|Chiasmodon niger|2|0.02|0.2|10|25|fa|*|*|rdt|disli2|08080c,1c1c24,3a3a46,14141a|duz|x|Kendinden büyük avı yutabilen esnek midesi vardır.
vampir|Vampir kalamar|Vampyroteuthis infernalis|3|0.2|1.2|15|32|f|*|*|dti|kalamar|3a0810,8a1a24,d85a5a,5a0e18|benek|x|Oksijeni çok az sularda yaşar, mürekkep yerine ışıltı salar.
goblin|Goblin köpekbalığı|Mitsukurina owstoni|4|60|210|200|390|fa|g|*|dhre|kopek|a87a7a,d8acac,f4dcd8,b88a8a|duz|p|Çenesini aniden öne fırlatarak avlanır.`,
ada: `
muhur|Mühür Balığı||0|2|16|35|80|xs|soa|*|ti|disk|4a2a5a,9a6ab0,f0d8f8,ffc84a|serit2|l|Yanındaki halkalar eski bir mühre benzer.
kehribar|Kehribar Alabalık||0|2|18|40|90|xm|*|*|rj|alabalik|8a4a0a,f0a03a,ffe8b0,e87a1a|benekk|l|Güneşe tutulunca içi görünür gibi olur.
sarmasik|Sarmaşık Turnası||1|4|30|60|140|ax|so|*|rjt|turna|1a4a2a,4a9a4a,d0f0a0,8ad04a|benek|l|Yüzgeçleri sarmaşık yaprağı gibidir.
volkantasi|Lav Taşı Balığı||1|5|32|40|90|xa|ag|*|dh|iskorpit|1a1010,4a2a20,d85a2a,ff6a2a|mermer|l|Uyurken soğumuş lav sanılır.
tuylu|Tüylü Reis||2|8|50|70|150|xs|so|*|jre|yelkenli|1a7a8a,4ad0b0,fff0a0,ff5a7a|egik|l|Sırt yüzgeci tören başlığını andırır.
yagmurkusu|Yağmur Kuşu Balığı||3|10|60|80|170|xf|sa|*|jjr|ucan|1a5a9a,5ad0e8,f0fff8,ff9ae0|isik|l|Yağmurdan hemen önce sudan havalanır.`,
gizem: `
kukla|Kukla Balığı||0|1|9|25|60|xs|*|*|ti|papagan|5a3a8a,b08ae0,f8e8ff,ff8ac0|pul|l|Görünmez iplere bağlıymış gibi yüzer.
saat|Saat Balığı||0|2|14|30|70|xf|*|*|ih|ay|5a4a2a,c8a85a,fff4d0,3a3a5a|serit2|l|Gövdesindeki çizgiler hep aynı saati gösterir.
murekkep|Mürekkep Levreği||1|4|26|45|105|xa|ag|*|rt|perka|08081a,2a2a5a,8a8ac8,4a4aff|bant|l|Arkasında yazıya benzer izler bırakır.
camyilan|Cam Yılan||1|5|35|90|240|xf|*|*|tid|yilan|6a9ab0,c8f0ff,ffffff,a0e0ff|kristal|l|Işık içinden geçerken gökkuşağı yapar.
unutulan|Unutulan Balık||2|10|70|80|180|xz|g|*|dhe|solekant|3a3a5a,7a7aa0,d8d8f0,a0a0ff|hayalet|l|Gören herkes adını hemen unuturmuş.
fenerci|Fenerci Dede||3|20|110|90|200|xf|g|*|hhd|fener|1a1a3a,4a4a8a,a0a0e0,ffd86a|isik|l|Kaybolan tekneleri ışığıyla eve götürürmüş.`,
batik: `
sikke|Sikke Balığı||0|1|10|20|50|xs|*|*|ti|disk|8a6010,e0b03a,fff0b0,c08a1a|pul|l|Sürüsü uzaktan dökülen altınlara benzer.
kandil|Kandil Balığı||0|2|16|30|75|xf|ag|*|ih|balta|4a3a1a,a8843a,f8e0a0,ffb84a|isikn|l|Karanlık koridorları aydınlatır.
heykel|Heykel Orfozu||1|12|80|70|160|xa|*|*|hd|orfoz|7a7a74,b8b8b0,f0f0ea,9a9a92|mermer|l|Bir kaidenin üstünde saatlerce kıpırdamaz.
gladyator|Gladyatör Balığı||1|10|70|80|190|xa|so|*|rjr|kilic|5a2a1a,b8683a,f4d0a0,d83a2a|bant|l|Gagasını eski bir kılıç gibi kullanır.
kahin|Kâhin Balığı||2|15|90|90|190|xf|g|*|dte|ay|2a1a5a,6a5ac0,e0d8ff,ffd86a|benekb|l|Yön değiştirdiği tarafta fırtına çıkarmış.
tritonboru|Deniz Borazanı||3|25|150|150|320|xz|sa|*|rhj|zargana|1a5a5a,4ab8a8,f0f8d8,ffc84a|serit|l|Sesinin surları titrettiği anlatılır.`,
uzay: `
yildizinci|Yıldız İncisi||0|2|20|30|80|zx|*|*|ti|uskumru|2a3a7a,a0b8ff,ffffff,d0e0ff|benekb|l|Sürüsü gökyüzünde yeni bir takımyıldız sanılır.
aykrateri|Ay Krateri Balığı||0|8|55|60|130|zx|*|*|hd|mola|5a5a66,a8a8b4,e8e8f0,7a7a88|benekb|l|Üzerindeki çukurlar küçük kraterlere benzer.
roket|Roket Balığı||1|10|70|90|200|z|*|*|rrr|orkinos|8a1a1a,e0e4ea,ffffff,ff8a2a|egik|l|Kuyruğundan kıvılcım saçarak hızlanır.
aurora|Aurora Balığı||1|8|60|80|190|zx|*|*|rjt|yelkenli|0a5a5a,3ae0a0,e0fff0,b06aff|isik|l|Yüzgeçleri kuzey ışıkları gibi dalgalanır.
antimadde|Antimadde Vatozu||2|30|200|150|340|z|*|*|hdt|vatoz|1a0a2a,4a1a6a,ff8aff,ff4ad0|isik|l|Gölgesi kendisinden önce gelir.
zamanyolcusu|Zaman Yolcusu||3|50|350|180|420|z|g|*|tdrj|solekant|2a1a0a,8a6a3a,ffe8b0,5ae0ff|isik|l|Yakalandığı anı daha önce yaşadığını bilir gibi bakar.`
};
})(typeof window !== 'undefined' ? window : globalThis);

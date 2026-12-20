# Sonsuz Balıkçılık — Okyanusun Sırları

HTML5, CSS, JavaScript ve Canvas 2D ile yazılmış, çevrimdışı çalışan Türkçe balıkçılık oyunu. Oyun motoru, sunucu, ücretli servis ve üyelik yoktur. Bütün balıklar, manzaralar ve sesler kodla üretilir.

## Oyna
**https://bedirreiz.github.io/sonsuz-balikcilik/** (giriş gerekmez)

## Hemen oynamak
- **En kolayı:** `SonsuzBalikcilik.html` tek başına oyunun tamamıdır. Bilgisayarda ya da Android'de Chrome ile açman yeterli.
- **Uygulama gibi kurmak için** oyunun bir web adresinde (https) durması gerekir.

## Telefona kurulum (site yayınlandıktan sonra)
**iPhone / iPad**
1. Adresi **Safari** ile aç.
2. Paylaş düğmesine dokun.
3. "Ana Ekrana Ekle"yi seç, "Ekle"ye dokun.
4. Oyunu ana ekrandan bir kez internet varken aç. Sonra internetsiz de çalışır.

**Android**
1. Adresi **Chrome** ile aç.
2. Sağ üstteki üç nokta menüsünden "Uygulamayı yükle" ya da "Ana ekrana ekle"yi seç.

## Kendi sitende yayınlamak (GitHub Pages)
1. github.com'da yeni ve herkese açık bir depo aç.
2. Bu klasörün içindekileri depoya yükle (index.html en üstte olmalı).
3. Settings → Pages → Branch: main → Save.
4. Birkaç dakika sonra verilen adres telefonda açılır.

Dosyaları sonradan değiştirirsen `sw.js` içindeki `SURUM` değerini artır, yoksa telefonlar eski sürümü gösterir.

## Nasıl oynanır
1. **Nişan al:** Basılı tut, işaret parlayan sürünün üstündeyken bırak.
2. **Bekle:** Küçük titremelere aldanma. Ünlem çıkınca dokun.
3. **Sar ve bırak:** Basılı tutunca sarar ve gerginlik artar, bırakınca azalır. Kırmızı koparır, mavi kaçırır.
4. **Balığı oku:** Parmağını okun gösterdiği yöne kaydır. Balık sıçrarken parmağını kaldır.

Bilgisayarda boşluk tuşu sarar, ok tuşları oltayı yatırır.

## Dosyalar
| Dosya | İşi |
|---|---|
| js/data.js, js/balik2.js | Balıklar, bölgeler, ekipman, hazineler, rakipler, başarımlar |
| js/core.js | Zaman, ekonomi, kayıt, turnuva, işletme, filo, çevrimdışı gelir |
| js/fight.js | Misina gerginliği ve balık davranışları |
| js/fishart.js, js/scene.js | Balık çizimi ve manzaralar |
| js/audio.js | Sesler ve müzik |
| js/fishing.js, js/ui.js, js/main.js | Olta ekranı, menüler, döngü |
| sw.js, manifest.webmanifest, icons/ | PWA |
| test/ | Testler |

Yeni balık eklemek için `js/data.js` içindeki bölge listesine bir satır eklemek yeterlidir.

Yazı tipi: Rubik (SIL Open Font License, fonts/Rubik-LICENSE.txt).

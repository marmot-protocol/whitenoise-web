# Sorun bildirme

İyi bir rapor, neyin nerede olduğunu anlatır, ardından bunu beklediğinizle karşılaştırır. Sohbet verilerini mümkün olduğunca az paylaşır.

**Önce gizlilik.** Ekran görüntüleri ve günlükler kişilerinizin adlarını ve anahtarlarını açığa çıkarabilir. Kopyalanan mesajlar ise sözcüklerini de açığa çıkarır. Başkalarının bilgilerini kırpın veya gizleyin ve onların yazdığı herhangi bir şeyi paylaşmadan önce kendilerine sorun. Grup tanılama günlükleri ayrı bir isteğe bağlı tercihtir ve grup ile mesaj tanımlayıcılarını içerir. iOS ve Android'de günlük paylaşımını açmak, uygun günlükleri IPF'ye otomatik olarak yükler. macOS’ta bu seçeneği açtığınızda Mac’inizde zaten kayıtlı olan günlükler de yüklenebilir.

## Nereye bildirilir

Android'de **Ayarlar > Yardım ve destek > White Noise ekibiyle konuş** yolunu açın; bu, bir profil etkinken görünür. iOS'ta **Ayarlar > Destekle sohbet et** yolunu açın. macOS’ta ayarları açın, **Destek** bölümüne gidin ve **Sohbeti Başlat** veya **Sohbeti Aç** düğmesine tıklayın. Windows ve Linux'ta **Settings > Help & about > Reach out to support** yolunu açın. Bunların hepsi White Noise içinde yardımı açar. Yeniden üretilebilir bir hata için etkilenen projeyi seçin:

- [Android sorunları](https://github.com/marmot-protocol/whitenoise-android/issues)
- [iOS sorunları](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [macOS sorunları](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Windows ve Linux sorunları](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [Ajan bağlayıcısı sorunları](https://github.com/marmot-protocol/mdk/issues)
- [Web sitesi sorunları](https://github.com/marmot-protocol/whitenoise-web/issues)

## Android hata bildirimi ekranı

**Ayarlar > Yardım ve destek > Yardım > Hata bildir** yolunu açın. White Noise önce hiçbir şeyin eklenmediğini açıklayan bir inceleme ekranı gösterir: mesajlar, medya, kişiler, profil ayrıntıları, anahtarlar ve günlükler forma girmez. Herkese açık sorun formunu açmak için **GitHub'ı aç**'a dokunun, ardından eklediğiniz her şeyi gözden geçirin. Tarayıcı yoksa Yardım'a dönün veya bir tane yükledikten sonra yeniden deneyin.

## Bildirmeden önce

Windows ve Linux günlük denetimleri ve gizlilik sınırları için bkz. [Linux ve Windows'ta tanılama ve yerel günlükler](/docs/settings/linux/diagnostics). macOS için [macOS tanılama ve yerel günlükler](/docs/settings/macos/diagnostics) kılavuzuna bakın.

1. Platformunuzu ve cihazınızı not edin. White Noise sürümünüzü de ekleyin; nerede göründüğünü [Uyumluluk](/docs/compatibility#find-your-version) sayfası açıklar.
2. Soruna yol açan adımları ve ne zaman olduğunu yazın. Bir hata etiketi göründüyse onu da aynen kopyalayın.
3. İki tür durumu birbirinden ayırın. Cihazınızda gönderildi olarak işaretlenen bir mesajın durumu yereldir. Alıcının okuduğunu göstermez; bu yüzden alındığını veya okunduğunu başka bir kanaldan alıcıya sorarak doğrulayın. Android'de **Mesaj ayrıntıları**, **Alındı** durumunu yalnızca cihazınıza ulaşan mesajlar için gösterir; gönderdiğiniz mesajlar için bir teslim alındısı olarak göstermez.
4. Bağlantınızı [Bağlantı](/docs/troubleshooting/connection) ile kontrol edin. Bir röle veya VPN trafiği engelleyebilir ya da geciktirebilir. Ağ sağlayıcıları da aynısını yapabilir ve White Noise bağlantı için bunların hepsine dayanır.
5. Eksik bildirimlerde, işletim sisteminin White Noise'ın size bildirim göndermesine ve arka planda çalışmasına izin verdiğini doğrulayın. Bildirimi bir kolaylık olarak değerlendirin; teslimi alıcı doğrular.

## Yerel verileri koruyun

Depolamayı temizlemek veya uygulamayı sıfırlamak, sohbetlerinizin dayandığı yerel durumu kaldırabilir; yeniden yüklemek de aynı etkiye sahiptir. Kimlik anahtarınız tek başına MLS sohbet geçmişini geri getirmez. Bu adımlardan herhangi birini denemeden önce sorunu bildirin.

## Ajan sorunları

Bağlı bir ajan için çalışma ortamının adını (örneğin Hermes veya Claude Code) ve ajanın verdiği yanıtı ekleyin. Bağlayıcı hatalarını özel içerik kaldırılmış olarak ekleyin. Bağlayıcı kılavuzları MDK deposunda bulunur.

## Beklenen sonuç

Bakımcılar sorunu yeniden üretebilir veya daraltabilir; özel sohbetleriniz ise özel kalır.

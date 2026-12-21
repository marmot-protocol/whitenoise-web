# Uyumluluk

Bu sayfa, bu kılavuzların karşılaştırıldığı sürümleri ve kaynak kodu revizyonlarını listeler. Sürüm ayrıntılarını tek yerde tutmak için diğer kılavuzlar buraya bağlantı verir. iPhone, Android ve Mac indirmeleri için [İndir](/download) sayfasına gidin. Linux paketlerinin ve Mac uygulamasının kurulum kılavuzları da vardır: [Linux](/docs/get-started/install/linux) ve [macOS](/docs/get-started/install/macos).

## Platform temelleri

### iPhone

iOS 18 veya daha yenisi gerekir. App Store'dan edinin; bkz. [İndir](/download).

- App Store sürümü: 2026.11.16 sürümü, 18 Kasım 2026'da yayımlandı. App Store sayfası bir yapı numarası göstermez. En yeni 2026.11.16 etiketi 52 numaralı yapıdır, `v2026.11.16-build.52`.
- İncelenen kaynak: 2026.11.16 sürümü, 52 numaralı yapı, `c2ee45e980f71f175abba1948022163a9bc11cf1` commit'i, 17 Kasım 2026'da denetlendi. 52 numaralı yapı etiketinden sonra sabitlenmiş konuşmalardaki kaydırmaya yönelik bir düzeltme ve test değişiklikleri eklenir; bunların hiçbiri kılavuzları değiştirmez.
- Güncel yapı görselleri: mesaj yazma alanı, özel emojiler, çıkartmalar, dikte denetimleri, Görünüm, Veri kullanımı ve tanılama ekranları, bu kaynağın değiştirilmemiş yerel bir Debug-Production yapısından yakalandı. Kişisel sohbetleri değil, yapay bir profili ve tek üyeli kurgusal bir grubu gösterirler.
- Önceki görseller: seçili diğer ekranlar 2026.11.10 (48) sürümünü ve `9e8e60372b2cbedfd77062342b9bc6c3821b55a7` kaynağını kullanır. Eski **İndirme Depolaması** görseli geçmişe ait olarak etiketlenmiştir: bu ekran incelenen kaynaktan kaldırıldı. Her ekran görüntüsünün kaynak kodu revizyonu ve yapı numarası görsel envanterinde kayıtlıdır.
- Yakalama ortamı: 17 Kasım 2026'da iPhone 17, iOS 27.2 Simulator. Bunlar App Store ikili dosyalarından veya gerçek iPhone'lardan alınmış yakalamalar değildir. Basılı tutarak dikte etmek için iOS 26 veya daha yenisi ve desteklenen bir konuşma modeli gerekir; uygulamanın kendisi hâlâ iOS 18'i destekler.
- Eksik denetimler: canlı konuşma yazıya dökme, gerçek cihazda ve App Store yapısında test, cihazlar arası mesaj teslimi, anlık bildirimler, kurtarma ve moderasyon. Yakalama sırasında bildirimler ve tanılama paylaşımı kapalıydı. Yapay profil ve tek üyeli grup yerel üretim uygulamasında duruyor; temizlenip temizlenmediği doğrulanmadı. Önceden var olan hazırlık (staging) uygulamasına dokunulmadı. Kalan görsel kapsamı [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14) içinde izlenir.

### Android

Android 11 veya daha yenisi gerekir. Zapstore (önerilir), Google Play veya GitHub'dan edinin; bkz. [İndir](/download).

- Sürüm: `android-v2026.11.17`, 27 numaralı yapı, `045fd9be34aa05de3347a9337622c6a671a8a703` kaynağı.
- Kanıt: sürümün kaynak incelemesi. Cihazda çekilen İngilizce ekran görüntüleri, [3879 numaralı pull request](https://github.com/marmot-protocol/whitenoise-android/pull/3879)'in CI önizleme yapısından, `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221` kaynağıyla, Android SDK 37 ve yapay test verileriyle alındı; bir cihazda gezinilerek hazırlandı. Bu yapı yayımlanan sürümden önceye aittir. Arada medya ve resim yüklemeyle ilgili dört değişiklik, sohbet başlığı kısayolları, PDF ve HTML okuyucusu ve Üyeler sayfası için bir düzeltme eklendi. Bunların hiçbiri gösterilen ekranları değiştirmez.
- Eksik denetimler: tam teslim testi.

Diğer dillerdeki Android ekran görüntüleri, [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) için hazırlanan CI önizleme yapısında yapay test verileriyle alındı.

### Linux

Paketler x86-64 için sunulur, ARM64 için taşınabilir bir tarball vardır. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) AppImage, Flatpak ve taşınabilir tarball'lar sağlar. Taşınabilir tarball'lar glibc 2.39 veya daha yenisini gerektirir.

- Son herkese açık sürüm: `v2026.10.6-build.1`.
- İncelenen kaynak: `7d961e3526b534bd7283e5d409677806c5c64f2c`.
- Ekran görüntüsü kaynağı: yayımlanmış yapı `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`.
- Kanıt: x86-64 taşınabilir tarball'ın sağlama toplamı denetlendi; SDL'nin sahte (dummy) video sürücüsüyle, yapay hesaplarla ve ağ kapalıyken başlatılıp içinde gezinildi. Ekran görüntüleri uygulamanın çizdiği pikselleri korur; alt yazılar taslakları gönderilmiş mesajlardan ayırır.
- Eksik denetimler: AppImage ve Flatpak kurulumu, uzak imzalayıcılar, tam kurtarma, masaüstü bildirim entegrasyonu ve istemciler arası teslim. Ekran görüntüleri, daha yeni kaynaktaki hangi denetimlerin sürümde bulunduğunu belirlemez.

Yeni sohbet denetimleri bu temeller arasında farklıdır. Yayımlanmış yapı, adres ve grup adı formu açar ve başka bir üye olmadan grup kurmaya izin verir. İncelenen kaynak bir kişi seçici kullanır, ardından **New group** (Yeni grup) gelir ve ilk üyeyi zorunlu kılar. Kılavuzlar incelenen kaynağı anlatır; ekran görüntüleri, yakalanan sürümde bulunan denetimlerin yanına yerleştirilmiştir.

### macOS

Apple çipli ve macOS 15.6 veya daha yeni bir sürüm yüklü bir Mac gerekir. Developer ID ile noter onaylı disk görüntüsünü (`White-Noise-macOS-arm64.dmg`) [İndir](/download) sayfasından veya [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) üzerinden edinin ya da [kaynak kod deposundan](https://github.com/marmot-protocol/whitenoise-mac) derleyin; bkz. [White Noise'ı yükleme ve kurma](/docs/get-started/install/macos).

- Sürüm: `v2026.12.21`, derleme 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, 21 Aralık 2026’da denetlendi. Doğrudan DMG derlemeleri, Sparkle 2 üzerinden otomatik güncellemeleri içerir (**White Noise > Güncellemeleri Denetle…**).
- Ekran görüntüleri: macOS 27.2.1 üzerinde `v2026.12.21` (derleme 34) sürümünün değiştirilmemiş yerel bir Debug derlemesinden, tanılama paylaşımı kapalıyken yapay profiller ve iki üyeli kurgusal bir grup kullanılarak alınmış on altı İngilizce ekran görüntüsü. Yalıtılmış geliştirme verileri yakalama sonrasında kaldırıldı.
- Eksik denetimler: ayrı cihazlar arasında uçtan uca teslim, masaüstü bildirim işlemleri, cihaz bağlama ve kurtarma.

### Ajan bağlayıcısının çalıştığı bilgisayar

Web sitesindeki güncel kurulum kılavuzu Mac ve Linux'u listeler. Windows desteği bilinmiyor.

## Bunun anlamı

- iOS ve Android talimatları yukarıdaki incelenen kaynakları kullanır. iOS ekran görüntüleri, ayrı ayrı tanımlanmış iki yerel yapıya yayılır. Bir denetim farklıysa uygulama sürümünüzü kendi platform temeliyle karşılaştırın ve daha yeni bir sürüm varsa uygulamayı güncelleyin.
- macOS yönergeleri yukarıdaki incelenen sürümü temel alır. Bir denetim farklıysa uygulama sürümünüzü macOS temeliyle karşılaştırın ve **White Noise > Güncellemeleri Denetle…** komutunu seçin (veya GitHub Releases’tan en son DMG’yi yükleyin).
- Linux talimatları, herkese açık sürümden daha yeni denetimler içerebilen yukarıdaki incelenen kaynağı kullanır. Linux uygulaması parolayla şifrelenmiş bir kasa kullanır ve kendi yedekleme yöntemi vardır; telefon kurtarma talimatları bu kasa için geçerli değildir.
- Cihaz ekran görüntüleri yapay test verileri kullanır ve uygulamada nasıl gezineceğinizi gösterir. Gerçek cihazlar arasında mesaj teslimi kapsamlarının dışındaydı. Uygulamanın ek görselleri, Android projesinin incelenen kaynak sürümündeki arayüz referans görsellerinden alınmıştır. Denetimleri gösterir, ancak bu özelliklerin bir cihazda çalıştığını iddia etmez.
- Kılavuzlar bu kaynaklara göre denetlendi ve her sürümde uçtan uca test edilmiş değildir.
- Karışık uygulama sürümleri ve karışık istemciler bir bütün olarak birlikte test edilmemiştir.
- iPhone, Android ve Linux’ta cihaz bağlama hâlâ geliştirme aşamasındadır. İkinci bir kurulum geçmişinizi eşitlemez. Mac için incelenen kaynakta ayarlarda **Cihazlar** görünüyorsa cihazları bağlayabilirsiniz. [Bu Mac’i başka bir cihaza bağlama](/docs/using/recovery/macos#link-this-mac-to-another-device) bölümüne bakın.
- Ajan bağlayıcıları Mac veya Linux bilgisayarınızda, telefon uygulamasından ayrı çalışır.

Sabitlenmiş MDK kaynağı, Rust araç zinciri ve odaklı test sonucu için [Derleme hızlı başlangıcı](/docs/build/quickstart) sayfasına bakın.

## Sürümünüzü bulun

iPhone'da Ayarlar'ı, ardından Genel'i, ardından iPhone Depolama Alanı'nı açın ve yüklü sürümü görmek için White Noise'ı seçin. Android'de **Ayarlar > Yardım ve destek > Yardım > Hakkında ve lisanslar** yolunu açın. **Sürüm** ve **Yapı** neyin yüklü olduğunu gösterir. Bunları GitHub Releases üzerindeki sürüm adlarıyla, örneğin `android-v2026.11.17` ile karşılaştırın. Android'in White Noise için sistem uygulama ayrıntıları da sürümü gösterir.

Linux'ta **Settings > About** (Ayarlar > Hakkında) yolunu açın ve sürümü Linux GitHub sürüm etiketiyle karşılaştırın.

macOS’ta ayarları açın. Sürüm ve derleme numarası kenar çubuğunun altında, **White Noise ·** ifadesinden sonra görünür.

## Sorun bildirin

Bir sorun bildirirken platformunuzu ve işletim sistemi sürümünüzü, ayrıca uygulama sürümünüzü ve yapı numaranızı ekleyin. Önce ekran görüntülerinden başkalarının bilgilerini kaldırın. Ardından [Sorun bildirme](/docs/troubleshooting/report-problem) kılavuzunu izleyin.

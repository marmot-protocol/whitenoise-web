# Uyumluluk

Bu sayfa, bu kılavuzların karşılaştırıldığı sürümleri ve kaynak kodu revizyonlarını listeler. Sürüm ayrıntılarını tek yerde tutmak için diğer kılavuzlar buraya bağlantı verir. iPhone, Android, Mac, Windows ve Linux paketleri için [İndir](/download) sayfasına bakın.

## Platform temelleri

### iPhone

iOS 18 veya daha yenisi gerekir. App Store'dan edinin; bkz. [İndir](/download).

- App Store sürümü: 20 Aralık 2026 itibarıyla App Store’da, 18 Kasım 2026’da yayımlanan 2026.11.16 sürümü bulunuyordu. App Store yapı numarasını göstermez.
- İncelenen kaynak: 20 Aralık 2026’da kontrol edilen iOS `master` dalındaki `0d165f0a4243c55a2b9b3594cb31cea6380441cc` revizyonu, 2026.12.18 sürümü, yapı 61. Bu yapı bir sonraki App Store sürümü için test ediliyor. Bağlı cihazları, kuantuma dayanıklı şifreleme durumunu, sohbetlerde ajan oturumlarını ve 2026.11.16 sürümünde olmayan diğer denetimleri ekler. Uygulamanız 2026.11.16 sürümünü gösteriyorsa bazı adımlar henüz sizde olmayan denetimleri anlatır.
- Güncel yapı görselleri: Karşılama, Oturum Aç, Sohbetler, Ayarlar, Cihazlar, Görünüm, Gizlilik ve güvenlik, Data & Storage, Depolama alanını yönet, Yapay zeka ajanları, Yeni anket, Grup bilgisi, Grup röleleri ve Grup moderasyonu ekranları, 21 Aralık 2026’da incelenen kaynağın değiştirilmemiş yerel Debug-Production 2026.12.18 (61) yapısından (`0d165f0a4243c55a2b9b3594cb31cea6380441cc` revizyonu) alındı. Kişisel sohbetleri değil, yapay bir profili ve tek üyeli kurgusal bir grubu gösterirler.
- Önceki görseller: mesaj yazma alanı, özel emojiler, çıkartmalar, dikte kontrolleri ve tanılama ekranları 2026.11.16 (52) sürümünü ve `c2ee45e980f71f175abba1948022163a9bc11cf1` kaynağını kullanır. Seçili diğer ekranlar 2026.11.10 (48) sürümünü ve `9e8e60372b2cbedfd77062342b9bc6c3821b55a7` kaynağını kullanır. Eski **İndirme Depolaması** görseli geçmişe ait olarak etiketlenmiştir: bu ekran incelenen kaynaktan kaldırıldı. Her ekran görüntüsünün kaynak kodu revizyonu ve yapı numarası görsel envanterinde kayıtlıdır.
- Yakalama ortamı: iPhone 17, iOS 27.2 Simulator (17 Kasım ve 21 Aralık 2026). Bunlar App Store ikili dosyalarından veya gerçek iPhone'lardan alınmış yakalamalar değildir. Basılı tutarak dikte etme ve sesli mesajlarda **Yazıya Dök** için iOS 26 veya daha yenisi ve desteklenen bir konuşma modeli gerekir; uygulamanın kendisi hâlâ iOS 18'i destekler.
- Eksik denetimler: canlı konuşma yazıya dökme, gerçek cihazda ve App Store yapısında test, cihaz bağlama, kuantuma dayanıklı şifrelemeye geçiş, cihazlar arası mesaj teslimi, anlık bildirimler, kurtarma ve moderasyon. Yakalama sırasında bildirimler ve tanılama paylaşımı kapalıydı. Yapay profil ve tek üyeli grup yerel üretim uygulamasında duruyor; temizlenip temizlenmediği doğrulanmadı. Önceden var olan hazırlık (staging) uygulamasına dokunulmadı. Kalan görsel kapsamı [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14) içinde izlenir.

### Android

Android 11 veya daha yenisi gerekir. Zapstore (önerilir), Google Play veya GitHub'dan edinin; bkz. [İndir](/download).

- Son herkese açık sürüm: `android-v2026.11.17`.
- İncelenen kaynak: 2026.12.18 sürümü, 31 numaralı derleme, `a9e483251263dc3d31e32530527958b93eb4e98f` commit’i. İncelenen kaynaktan belgelenen denetimler, 2026.12.18 yayımlanana kadar son herkese açık sürümden daha yeni olabilir.
- Kanıt: kaynak kod incelemesi. İngilizce ekran görüntüleri, [3879 numaralı pull request](https://github.com/marmot-protocol/whitenoise-android/pull/3879) için hazırlanan CI önizleme derlemesinde, `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221` kaynağı, Android SDK 37 ve sentetik test verileriyle bir cihazda gezinilerek alındı. Bu derleme 2026.11.17 sürümünden öncedir. O zamandan beri bazı ekranlar değişti. Ekran görüntüsü uygulamadan farklıysa kılavuzun metni incelenen kaynak kodu esas alır.
- Eksik denetimler: tam teslim testi.

Diğer dillerdeki Android ekran görüntüleri, [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) için hazırlanan CI önizleme yapısında yapay test verileriyle alındı.

<a id="linux"></a>

### Linux ve Windows

Masaüstü uygulaması Windows 10 ve sonrasında, ayrıca Linux'ta çalışır. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases), x86-64 için Windows yükleyicisi ve taşınabilir ZIP, x86-64 için AppImage ve Flatpak, x86-64 ve ARM64 için taşınabilir tar arşivleri sunar. Taşınabilir tar arşivleri glibc 2.39 veya üstünü gerektirir. Bkz. [White Noise'u yükleme ve kurma](/docs/get-started/install/linux).

- En son kararlı sürüm: 27 Kasım 2026'da yayımlanan `v2026.11.27-build.2`. (GitHub Releases üzerinde daha yeni bir ön sürüm olan `v2026.11.28-build.1` de yayımlanmıştır ve seçili yerelleştirilmiş ekran görüntülerini sağlar.)
- İncelenen kaynak: sürümün `084ac37092f613167f255546fb26e331540aeb98` commit'i.
- Ekran görüntülerinin kaynağı: önceki `v2026.10.6-build.1` sürümünün `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8` yapısı. x86-64 taşınabilir tar arşivinin sağlama toplamı doğrulandı. SDL'nin sahte görüntü sürücüsüyle, yapay hesaplarla ve ağ kapalıyken uygulama açıldı ve ekranlar incelendi. Görsel açıklamaları güncel sürümde nerelerin farklı olduğunu belirtir.
- Windows için incelenenler: sürüm dosyalarının listesi, `SHA256SUMS.txt`, kod imzası taşımayan yükleyicinin dosya başlığı ve taşınabilir ZIP'in içerik listesi. Kurulum konumu, veri klasörü, güncellemeler ve kaldırma davranışı uygulama kaynak koduna ve Velopack 1.2.158 güncelleyicisine dayanır.
- Yapılmayan kontroller: Windows paketlerinden herhangi birini çalıştırma, AppImage ve Flatpak kurulumu, uzak imzalayıcılar, bağlı cihazlar, tam kurtarma, masaüstü bildirim entegrasyonu ve istemciler arası teslim.

### macOS

Apple çipli ve macOS 15.6 veya daha yeni bir sürüm yüklü bir Mac gerekir. Developer ID ile noter onaylı disk görüntüsünü (`White-Noise-macOS-arm64.dmg`) [İndir](/download) sayfasından veya [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) üzerinden edinin ya da [kaynak kod deposundan](https://github.com/marmot-protocol/whitenoise-mac) derleyin; bkz. [White Noise'ı yükleme ve kurma](/docs/get-started/install/macos).

- Sürüm: `v2026.12.21`, derleme 34, commit `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`, 21 Aralık 2026’da denetlendi. Doğrudan DMG derlemeleri, Sparkle 2 üzerinden otomatik güncellemeleri içerir (**White Noise > Güncellemeleri Denetle…**).
- Ekran görüntüleri: macOS 27.2.1 üzerinde `v2026.12.21` (derleme 34) sürümünün değiştirilmemiş yerel bir Debug derlemesinden, tanılama paylaşımı kapalıyken yapay profiller ve iki üyeli kurgusal bir grup kullanılarak alınmış on altı İngilizce ekran görüntüsü. Yalıtılmış geliştirme verileri yakalama sonrasında kaldırıldı.
- Eksik denetimler: ayrı cihazlar arasında uçtan uca teslim, masaüstü bildirim işlemleri, cihaz bağlama ve kurtarma.

### Ajan bağlayıcısının çalıştığı bilgisayar

Web sitesindeki güncel kurulum kılavuzu Mac ve Linux'u listeler. Windows desteği bilinmiyor.

## Bunun anlamı

- iOS ve Android talimatları yukarıdaki incelenen kaynakları kullanır. İncelenen iOS kaynağı App Store sürümünden yenidir. iOS ekran görüntüleri, incelenen 2026.12.18 (61) yapısından on dört yakalama dahil olmak üzere ayrı ayrı tanımlanmış üç yerel yapıya yayılır. Bir denetim farklıysa uygulama sürümünüzü kendi platform temeliyle karşılaştırın ve daha yeni bir sürüm varsa uygulamayı güncelleyin.
- macOS yönergeleri yukarıdaki incelenen sürümü temel alır. Bir denetim farklıysa uygulama sürümünüzü macOS temeliyle karşılaştırın ve **White Noise > Güncellemeleri Denetle…** komutunu seçin (veya GitHub Releases’tan en son DMG’yi yükleyin).
- Linux ve Windows talimatları en son kararlı sürümü temel alır. Masaüstü uygulaması parolayla şifrelenmiş bir kasa kullanır ve kendine özgü bir yedekleme yöntemi vardır. Telefona yönelik kurtarma talimatları bu kasa için geçerli değildir.
- Cihaz ekran görüntüleri sentetik test verileri kullanır ve uygulamada nasıl gezinileceğini gösterir. Gerçek cihazlar arasında mesaj teslimi bu çalışmanın kapsamı dışındaydı. Diğer uygulama görselleri, Android projesinin kaynak deposundaki 2026.11.17 sürümüne ait arayüz çizimlerini kullanır. Bu görseller denetimleri gösterir ancak özelliklerin cihazda çalıştırıldığını belgelemez. Android’deki “Sohbetler” ve “Kayıt ol” ekranlarının görselleri, 2026.12.21 sürümünün kurgusal sohbetler ve rastgele oluşturulmuş bir ad gösteren render çıktılarıdır.
- Kılavuzlar bu kaynaklara göre denetlendi ve her sürümde uçtan uca test edilmiş değildir.
- Karışık uygulama sürümleri ve karışık istemciler bir bütün olarak birlikte test edilmemiştir.
- Android’de, incelenen iOS kaynağında ve macOS’ta aynı hesabı birden fazla cihazda kullanmak için cihazlarınızı bağlayabilirsiniz; uyumlu sohbetler katılabilir ve önceki mesajları paylaşabilir (bkz. Android’de [Bağlı cihazlar](/docs/using/devices/android), iOS’ta [Cihazlar](/docs/settings/ios#devices) ve macOS’ta [Bu Mac’i başka bir cihaza bağlama](/docs/using/recovery/macos#link-this-mac-to-another-device)). Bağlı cihazlar, Linux ve Windows uygulamasında da yeni bir özelliktir ve bu kılavuzlar için test edilmemiştir; cihazları bağlamadığınız sürece ikinci bir kurulum geçmişinizi eşitlemez.
- Ajan bağlayıcıları Mac veya Linux bilgisayarınızda, telefon uygulamasından ayrı çalışır.

Sabitlenmiş MDK kaynağı, Rust araç zinciri ve odaklı test sonucu için [Derleme hızlı başlangıcı](/docs/build/quickstart) sayfasına bakın.

## Sürümünüzü bulun

iPhone'da Ayarlar'ı, ardından Genel'i, ardından iPhone Depolama Alanı'nı açın ve yüklü sürümü görmek için White Noise'ı seçin. Android'de **Ayarlar > Yardım ve destek > Yardım > Hakkında ve lisanslar** yolunu açın. **Sürüm** ve **Yapı** neyin yüklü olduğunu gösterir. Bunları GitHub Releases üzerindeki sürüm adlarıyla, örneğin `android-v2026.11.17` ile karşılaştırın. Android'in White Noise için sistem uygulama ayrıntıları da sürümü gösterir.

Windows ve Linux'ta **Settings > Help & about** yolunu açın ve sürümü masaüstü uygulamasının GitHub sürüm etiketiyle karşılaştırın.

macOS’ta ayarları açın. Sürüm ve derleme numarası kenar çubuğunun altında, **White Noise ·** ifadesinden sonra görünür.

## Sorun bildirin

Bir sorun bildirirken platformunuzu ve işletim sistemi sürümünüzü, ayrıca uygulama sürümünüzü ve yapı numaranızı ekleyin. Önce ekran görüntülerinden başkalarının bilgilerini kaldırın. Ardından [Sorun bildirme](/docs/troubleshooting/report-problem) kılavuzunu izleyin.

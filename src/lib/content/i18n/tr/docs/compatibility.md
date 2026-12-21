# Uyumluluk

Bu sayfa, bu kılavuzların karşılaştırıldığı sürümleri ve kaynak kodu revizyonlarını listeler. Sürüm ayrıntılarını tek yerde tutmak için diğer kılavuzlar buraya bağlantı verir. Mobil uygulamalar için [İndir](/download) sayfasına gidin. Linux paketleri için [White Noise'ı yükleme ve kurma](/docs/get-started/install/linux) kılavuzuna bakın.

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

- Son herkese açık sürüm: `android-v2026.11.17`.
- İncelenen kaynak: 2026.12.18 sürümü, 31 numaralı derleme, `a9e483251263dc3d31e32530527958b93eb4e98f` commit’i. İncelenen kaynaktan belgelenen denetimler, 2026.12.18 yayımlanana kadar son herkese açık sürümden daha yeni olabilir.
- Kanıt: kaynak kod incelemesi. İngilizce ekran görüntüleri, [3879 numaralı pull request](https://github.com/marmot-protocol/whitenoise-android/pull/3879) için hazırlanan CI önizleme derlemesinde, `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221` kaynağı, Android SDK 37 ve sentetik test verileriyle bir cihazda gezinilerek alındı. Bu derleme 2026.11.17 sürümünden öncedir. O zamandan beri bazı ekranlar değişti. Ekran görüntüsü uygulamadan farklıysa kılavuzun metni incelenen kaynak kodu esas alır.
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

### Ajan bağlayıcısının çalıştığı bilgisayar

Web sitesindeki güncel kurulum kılavuzu Mac ve Linux'u listeler. Windows desteği bilinmiyor.

## Bunun anlamı

- iOS ve Android talimatları yukarıdaki incelenen kaynakları kullanır. iOS ekran görüntüleri, ayrı ayrı tanımlanmış iki yerel yapıya yayılır. Bir denetim farklıysa uygulama sürümünüzü kendi platform temeliyle karşılaştırın ve daha yeni bir sürüm varsa uygulamayı güncelleyin.
- Linux talimatları, herkese açık sürümden daha yeni denetimler içerebilen yukarıdaki incelenen kaynağı kullanır. Linux uygulaması parolayla şifrelenmiş bir kasa kullanır ve kendi yedekleme yöntemi vardır; telefon kurtarma talimatları bu kasa için geçerli değildir.
- Cihaz ekran görüntüleri sentetik test verileri kullanır ve uygulamada nasıl gezinileceğini gösterir. Gerçek cihazlar arasında mesaj teslimi bu çalışmanın kapsamı dışındaydı. Diğer uygulama görselleri, Android projesinin kaynak deposundaki 2026.11.17 sürümüne ait arayüz çizimlerini kullanır. Bu görseller denetimleri gösterir ancak özelliklerin cihazda çalıştırıldığını belgelemez.
- Kılavuzlar bu kaynaklara göre denetlendi ve her sürümde uçtan uca test edilmiş değildir.
- Karışık uygulama sürümleri ve karışık istemciler bir bütün olarak birlikte test edilmemiştir.
- Android’de aynı hesabı birden fazla cihazda kullanmak için cihazlarınızı bağlayın; uyumlu sohbetler katılabilir ve önceki mesajları paylaşabilir (bkz. [Bağlı cihazlar](/docs/using/devices/android)). Diğer platformlarda çoklu cihaz eşitlemesi her platformun sürüm temeline bağlıdır.
- Ajan bağlayıcıları Mac veya Linux bilgisayarınızda, telefon uygulamasından ayrı çalışır.

Sabitlenmiş MDK kaynağı, Rust araç zinciri ve odaklı test sonucu için [Derleme hızlı başlangıcı](/docs/build/quickstart) sayfasına bakın.

## Sürümünüzü bulun

iPhone'da Ayarlar'ı, ardından Genel'i, ardından iPhone Depolama Alanı'nı açın ve yüklü sürümü görmek için White Noise'ı seçin. Android'de **Ayarlar > Yardım ve destek > Yardım > Hakkında ve lisanslar** yolunu açın. **Sürüm** ve **Yapı** neyin yüklü olduğunu gösterir. Bunları GitHub Releases üzerindeki sürüm adlarıyla, örneğin `android-v2026.11.17` ile karşılaştırın. Android'in White Noise için sistem uygulama ayrıntıları da sürümü gösterir.

Linux'ta **Settings > About** (Ayarlar > Hakkında) yolunu açın ve sürümü Linux GitHub sürüm etiketiyle karşılaştırın.

## Sorun bildirin

Bir sorun bildirirken platformunuzu ve işletim sistemi sürümünüzü, ayrıca uygulama sürümünüzü ve yapı numaranızı ekleyin. Önce ekran görüntülerinden başkalarının bilgilerini kaldırın. Ardından [Sorun bildirme](/docs/troubleshooting/report-problem) kılavuzunu izleyin.

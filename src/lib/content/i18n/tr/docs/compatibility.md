# Uyumluluk

Bu sayfa, bu kılavuzların karşılaştırıldığı sürümleri ve kaynak kodu revizyonlarını listeler. Sürüm ayrıntılarını tek yerde tutmak için diğer kılavuzlar buraya bağlantı verir. iPhone, Android, Windows ve Linux paketleri için [İndir](/download) sayfasına bakın.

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

<a id="linux"></a>

### Linux ve Windows

Masaüstü uygulaması Windows 10 ve sonrasında, ayrıca Linux'ta çalışır. [GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases), x86-64 için Windows yükleyicisi ve taşınabilir ZIP, x86-64 için AppImage ve Flatpak, x86-64 ve ARM64 için taşınabilir tar arşivleri sunar. Taşınabilir tar arşivleri glibc 2.39 veya üstünü gerektirir. Bkz. [White Noise'u yükleme ve kurma](/docs/get-started/install/linux).

- En son kararlı sürüm: 27 Kasım 2026'da yayımlanan `v2026.11.27-build.2`. (GitHub Releases üzerinde daha yeni bir ön sürüm olan `v2026.11.28-build.1` de yayımlanmıştır ve seçili yerelleştirilmiş ekran görüntülerini sağlar.)
- İncelenen kaynak: sürümün `084ac37092f613167f255546fb26e331540aeb98` commit'i.
- Ekran görüntülerinin kaynağı: önceki `v2026.10.6-build.1` sürümünün `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8` yapısı. x86-64 taşınabilir tar arşivinin sağlama toplamı doğrulandı. SDL'nin sahte görüntü sürücüsüyle, yapay hesaplarla ve ağ kapalıyken uygulama açıldı ve ekranlar incelendi. Görsel açıklamaları güncel sürümde nerelerin farklı olduğunu belirtir.
- Windows için incelenenler: sürüm dosyalarının listesi, `SHA256SUMS.txt`, kod imzası taşımayan yükleyicinin dosya başlığı ve taşınabilir ZIP'in içerik listesi. Kurulum konumu, veri klasörü, güncellemeler ve kaldırma davranışı uygulama kaynak koduna ve Velopack 1.2.158 güncelleyicisine dayanır.
- Yapılmayan kontroller: Windows paketlerinden herhangi birini çalıştırma, AppImage ve Flatpak kurulumu, uzak imzalayıcılar, bağlı cihazlar, tam kurtarma, masaüstü bildirim entegrasyonu ve istemciler arası teslim.

### Ajan bağlayıcısının çalıştığı bilgisayar

Web sitesindeki güncel kurulum kılavuzu Mac ve Linux'u listeler. Windows desteği bilinmiyor.

## Bunun anlamı

- iOS ve Android talimatları yukarıdaki incelenen kaynakları kullanır. iOS ekran görüntüleri, ayrı ayrı tanımlanmış iki yerel yapıya yayılır. Bir denetim farklıysa uygulama sürümünüzü kendi platform temeliyle karşılaştırın ve daha yeni bir sürüm varsa uygulamayı güncelleyin.
- Linux ve Windows talimatları en son kararlı sürümü temel alır. Masaüstü uygulaması parolayla şifrelenmiş bir kasa kullanır ve kendine özgü bir yedekleme yöntemi vardır. Telefona yönelik kurtarma talimatları bu kasa için geçerli değildir.
- Cihaz ekran görüntüleri yapay test verileri kullanır ve uygulamada nasıl gezineceğinizi gösterir. Gerçek cihazlar arasında mesaj teslimi kapsamlarının dışındaydı. Uygulamanın ek görselleri, Android projesinin incelenen kaynak sürümündeki arayüz referans görsellerinden alınmıştır. Denetimleri gösterir, ancak bu özelliklerin bir cihazda çalıştığını iddia etmez.
- Kılavuzlar bu kaynaklara göre denetlendi ve her sürümde uçtan uca test edilmiş değildir.
- Karışık uygulama sürümleri ve karışık istemciler bir bütün olarak birlikte test edilmemiştir.
- Bağlı cihazlar, Linux ve Windows uygulamasında yeni bir özelliktir ve bu kılavuzlar için test edilmemiştir. Cihazları bağlamadığınız sürece ikinci bir kurulum geçmişinizi eşitlemez.
- Ajan bağlayıcıları Mac veya Linux bilgisayarınızda, telefon uygulamasından ayrı çalışır.

Sabitlenmiş MDK kaynağı, Rust araç zinciri ve odaklı test sonucu için [Derleme hızlı başlangıcı](/docs/build/quickstart) sayfasına bakın.

## Sürümünüzü bulun

iPhone'da Ayarlar'ı, ardından Genel'i, ardından iPhone Depolama Alanı'nı açın ve yüklü sürümü görmek için White Noise'ı seçin. Android'de **Ayarlar > Yardım ve destek > Yardım > Hakkında ve lisanslar** yolunu açın. **Sürüm** ve **Yapı** neyin yüklü olduğunu gösterir. Bunları GitHub Releases üzerindeki sürüm adlarıyla, örneğin `android-v2026.11.17` ile karşılaştırın. Android'in White Noise için sistem uygulama ayrıntıları da sürümü gösterir.

Windows ve Linux'ta **Settings > Help & about** yolunu açın ve sürümü masaüstü uygulamasının GitHub sürüm etiketiyle karşılaştırın.

## Sorun bildirin

Bir sorun bildirirken platformunuzu ve işletim sistemi sürümünüzü, ayrıca uygulama sürümünüzü ve yapı numaranızı ekleyin. Önce ekran görüntülerinden başkalarının bilgilerini kaldırın. Ardından [Sorun bildirme](/docs/troubleshooting/report-problem) kılavuzunu izleyin.

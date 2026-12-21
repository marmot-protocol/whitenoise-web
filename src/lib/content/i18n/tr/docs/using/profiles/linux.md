# Profiliniz

Windows ve Linux'ta White Noise ile herkese açık Nostr profilinizi düzenleyin ve kullanacağınız hesabı seçin.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

> Profil bilgileriniz ve görseliniz herkese açıktır. Profil görseli, şifreli sohbet eklerinden farklı olarak herkese açık bir Blossom görsel sunucusuna yüklenir. Yalnızca başkalarının görmesini istediğiniz bilgileri yayımlayın.

## Bilgilerinizi düzenleyin

> **Yayımlamadan önce:** Yayımladığınız görünen ad, hakkınızda yazdığınız metin, doğrulanmış adres ve Lightning adresi Nostr rölelerinde herkese açık olur.

1. Gezinti çubuğundan **Your profile** (Profiliniz) seçeneğini açın.
2. Hesap listesinde **ACTIVE** (ETKİN) olarak işaretlenen hesabı kontrol edin.
3. **Edit profile** (Profili düzenle) düğmesine tıklayın.
4. **DISPLAY NAME** alanına görünen adınızı yazın. İsterseniz **ABOUT**, **VERIFIED ADDRESS** (`name@example.com` gibi bir NIP-05 Nostr adresi) ve **LIGHTNING** (`you@wallet.com`) alanlarını doldurun. Yayımlamak için görünen ad gerekir.
5. Düğmenin üzerindeki notu okuyun, ardından **Publish text changes** düğmesini seçin.

Alanlar arasında Tab tuşuyla geçiş yapın. **Cancel text edit** metin taslağını yayımlamadan siler.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Önceki bir sürümde Edit profile düğmesi ve açık anahtar QR koduyla kurgusal Tame Badger profili." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Önceki sürümde çevrimdışı, kurgusal bir hesabın profil düzenleme ve açık anahtar paylaşma ekranı. Görselde profil yayımlama işlemi gösterilmiyor. Büyütmek için görseli seçin.</figcaption></figure>

## Resminizi değiştirin

> **Görselinizi değiştirmeden önce:** Yeni görsel, seçtiğiniz anda metin formundan bağımsız olarak yüklenir ve yayımlanır. **Cancel text edit** yüklemeyi geri almaz.

Profili düzenlerken **Change picture** düğmesine veya profil resmine tıklayın ve bilgisayarınızdan bir görsel seçin. **Uploading and publishing your picture…** işleminin bitmesini bekleyin.

Dosya okunamıyor veya çözülemiyorsa başka bir görsel seçin. Daha önce yayımlanmış bir resmin kopyaları, onu değiştirdikten sonra bile diğer sunucularda kalabilir.

## Açık anahtarınızı paylaşın

Profilin **IDENTITY** (KİMLİK) kartında `npub` yanındaki **Copy** (Kopyala) düğmesine tıklayın veya birinin görüntülenen QR kodunu taramasına izin verin. Hesabın adını veya resmini değiştirseniz bile açık anahtar bu hesabı tanımlar.

Herkese açık `npub` anahtarınızı paylaşabilirsiniz. Gizli `nsec` anahtarınızı paylaşmayın. Özel anahtar işlemleri için [Linux ve Windows ayarları](/docs/settings/linux#account--devices) bölümüne bakın.

## Hesap değiştirin

Profilin hesap listesinde başka bir hesaba tıklayın. Soldaki çubukta avatara tıklayarak **Accounts** (Hesaplar) değiştiricisini açıp orada bir hesap da seçebilirsiniz.

Yerel anahtarlı ve uzak imzalayıcılı hesaplar yan yana kullanılabilir. Bağlı hesaplar arka planda mesaj almaya devam eder. Uygulama normalde en son kullandığınız hesabı açar; o hesap bir uzak imzalayıcı kullanıyorsa imzalayıcı yeniden bağlanırken bir yerel hesapla başlar.

Bir profili düzenlemeden veya mesaj göndermeden önce etkin hesabı kontrol edin. Hesap değiştirmek, tüm sohbetlerde aramanın sorgusunu ve sonuçlarını temizler.

## Başka bir hesap ekleyin

1. Profilin hesap listesinde veya Accounts değiştiricisinde **Add account** (Hesap ekle) düğmesine tıklayın.
2. Yeni bir kimlik için **Create an account** seçeneğini seçin. Mevcut hesabınızda oturum açmak için **Use an existing account** seçeneğini seçin, ardından **Import a secret key (nsec)**, **Connect with a bunker link** veya **Pair with a remote signer** yöntemlerinden birini kullanın.
3. Giriş akışını tamamlayın. Uzak imzalayıcı için onu açık tutun ve bağlantıyı ve istenen imzaları orada onaylayın.

Hesap oluşturma ve oturum açma adımları için [White Noise'u yükleme ve kurma](/docs/get-started/install/linux#add-an-account) bölümüne bakın. Uzak imzalayıcının özel anahtarı imzalayıcıda kalır. White Noise bu anahtarı gösteremez veya dışa aktaramaz.

<a id="sign-out-or-remove-an-account"></a>

## Oturumu kapatın veya hesabı silin

> **Oturumu kapatmadan önce:** **Sign out**, bu hesaptaki özel kişi notlarını ve fotoğraflarını cihazdan siler.

Profil sayfasındaki **Sign out** seçeneği **Sign out of this account?** sorusunu gösterir. Yerel hesabın anahtarı ve sohbetleri bu cihazın kasasında kalır. Böylece gizli anahtara gerek kalmadan yeniden oturum açabilirsiniz. Uzak imzalayıcı kullanan hesabın sohbetleri kalır. Daha sonra oturum açmak için imzalayıcıyı yeniden bağlayın.

> **Silmeden önce:** **Sign out and wipe**, bu hesabın anahtarlarını ve sohbetlerini cihazdan geri alınamayacak şekilde siler. Bağlı cihaz yoksa bu cihaz önce sohbetlerinden ayrılmaya çalışır. Bağlı cihazlar varsa diğer cihazlar kendi sohbetlerini korur. Önce [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu okuyun ve kimliğinizi yedekleyin.

Hesabı cihazdan silmek için profil sayfasında **Sign out and wipe** seçeneğini seçin, **Sign out and wipe your profile?** sorusunu okuyun ve **Sign out and wipe** ile onaylayın.

## İlgili

- [Kişiler](/docs/using/contacts/linux)
- [Linux ve Windows ayarları](/docs/settings/linux)
- [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/linux)

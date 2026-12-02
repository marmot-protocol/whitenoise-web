# Profiliniz

Herkese açık Nostr profilinizi düzenleyin ve Linux için White Noise'ta hangi hesabı kullanacağınızı seçin.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

> Profil bilgileriniz ve resminiz herkese açıktır. Bir profil resmi, şifreli bir sohbet eki olarak gönderilmez; herkese açık olarak Blossom'a yüklenir. Yalnızca başkalarının görmesini istediğiniz bilgileri yayımlayın.

## Bilgilerinizi düzenleyin

1. Gezinti çubuğundan **Your profile** (Profiliniz) seçeneğini açın.
2. Hesap listesinde **ACTIVE** (ETKİN) olarak işaretlenen hesabı kontrol edin.
3. **Edit profile** (Profili düzenle) düğmesine tıklayın.
4. **DISPLAY NAME** (GÖRÜNEN AD) alanını ve isteğe bağlı olarak **ABOUT** (HAKKINDA), **NIP-05** (`name@example.com`) ve **LIGHTNING** (`you@wallet.com`) alanlarını doldurun. Yayımlamak için bir görünen ad gereklidir.
5. **Publish changes** (Değişiklikleri yayımla) düğmesine tıklayın veya Enter tuşuna basın.

Alanlar arasında geçmek için Tab tuşunu kullanın. **Cancel** (İptal) veya Escape, taslağı yayımlamadan metin düzenlemeden çıkar.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Edit profile düğmesi ve genel anahtar QR koduyla kurgusal Tame Badger profili." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Kurgusal, çevrimdışı bir hesapta Edit profile ve genel anahtar paylaşımı. Bu, profil yayımlamanın gösterimi değildir. Büyütmek için görsele dokunun.</figcaption></figure>

## Resminizi değiştirin

Profilinizi düzenlerken **Change picture** (Resmi değiştir) düğmesine veya profil avatarına tıklayın, ardından bilgisayarınızdan bir görsel seçin. Uygulama resmi metin formundan ayrı olarak yükler ve yayımlar; metin düzenlemelerini iptal etmek bu yüklemeyi geri almaz. **Uploading picture** (Resim yükleniyor) bitene kadar bekleyin.

Dosya okunamıyor veya çözülemiyorsa başka bir görsel seçin. Daha önce yayımlanmış bir resmin kopyaları, onu değiştirdikten sonra bile diğer sunucularda kalabilir.

## Genel anahtarınızı paylaşın

Profilin **IDENTITY** (KİMLİK) kartında `npub` yanındaki **Copy** (Kopyala) düğmesine tıklayın veya birinin görüntülenen QR kodunu taramasına izin verin. Genel anahtar, adını veya resmini değiştirseniz bile bu hesabı tanımlar.

Özel bir `nsec` değil, genel `npub`'u paylaşın. Özel anahtar denetimleri için [Linux ayarları](/docs/settings/linux) sayfasına bakın.

## Hesap değiştirin

Profilin hesap listesinde başka bir hesaba tıklayın. Soldaki çubukta avatara tıklayarak **Accounts** (Hesaplar) değiştiricisini açıp orada bir hesap da seçebilirsiniz.

Yerel anahtarlı ve uzak imzalayıcılı hesaplar yan yana kullanılabilir. Bağlı hesaplar arka planda mesaj almaya devam eder. Uygulama normalde en son kullandığınız hesabı açar; o hesap bir uzak imzalayıcı kullanıyorsa imzalayıcı yeniden bağlanırken bir yerel hesapla başlar.

Bir profili düzenlemeden veya mesaj göndermeden önce etkin hesabı kontrol edin. Hesap değiştirmek, tüm sohbetler arama sorgusunu ve sonuçlarını temizler.

## Başka bir hesap ekleyin

1. Profilin hesap listesinde veya Accounts değiştiricisinde **Add account** (Hesap ekle) düğmesine tıklayın.
2. **I have an nsec** (Bir nsec'im var), **Generate a new key** (Yeni anahtar oluştur), **Connect with a bunker link** (Bunker bağlantısıyla bağlan) veya **Pair with a remote signer** (Uzak imzalayıcıyla eşleştir) seçeneğini seçin.
3. Giriş akışını tamamlayın. Uzak imzalayıcı için onu açık tutun ve bağlantıyı ve istenen imzaları orada onaylayın.

[Linux kurulum rehberi](/docs/get-started/install/linux) hesap oluşturmayı ve girişi kapsar. Hesabın özel anahtarı uzak imzalayıcıda kalır. White Noise bu anahtarı gösteremez veya dışa aktaramaz.

## Oturumu kapatın veya bir hesabı kaldırın

Profil sayfasındaki **Sign out** (Oturumu kapat), yerel bir hesabın anahtarlarını bu cihazın kasasında tutar. Uzak imzalayıcı kullanan hesaplarda White Noise kayıtlı imzalayıcı oturumunu kaldırır ve imzalayıcıdaki oturumu kapatmayı dener. Yeniden bağlanabilmek için imzalayıcıya erişiminizi koruyun. Devam etmeden önce onayı okuyun.

> **Remove account** (Hesabı kaldır) farklıdır: çöp kutusu düğmesi, o hesabın anahtarlarını ve sohbetlerini bu cihazdan siler. Geri alınamaz. Diğer grup üyeleri hesabı hâlâ üye olarak görür; kaldırma, hesabı gruplarından çıkarmaz. Saklamanız gereken bir şeyi kaldırmadan önce [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/linux) sayfasını okuyun.

Bir hesabı kaldırmak için hesap listesinde veya Accounts değiştiricisinde çöp kutusu düğmesine tıklayın, ardından **Remove** (Kaldır) ile onaylayın.

## İlgili

- [Kişiler](/docs/using/contacts/linux)
- [Linux ayarları](/docs/settings/linux)
- [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/linux)

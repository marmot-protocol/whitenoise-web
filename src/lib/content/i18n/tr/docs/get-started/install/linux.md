# White Noise'u kurun ve ayarlayın

Linux için White Noise'un x86-64 AppImage ve Flatpak paketi ile x86-64 ve ARM64 için taşınabilir tarball paketleri vardır. İşlemcinize uygun paketi seçin, ardından parola korumalı bir cihaz kasası oluşturun ve bir Nostr hesabı ekleyin.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Uygulamayı edinin

Projenin [GitHub sürümlerini](https://github.com/marmot-protocol/whitenoise-linux/releases) açın. Üç biçimin hepsini değil, yalnızca bir paketi indirin.

ARM64 kullanıcıları, x86-64 AppImage veya Flatpak değil, ARM64 tarball paketini kullanmalıdır. İncelenen sürüm yönergeleri 32 bit bir Linux paketi sunmaz ve musl/Alpine uyumluluğu garantisi vermez.

### AppImage

AppImage yalnızca x86-64 içindir ve kitaplıklarını, yazı tiplerini ve emojilerini içinde barındırır. Japonca metin için sistemde bir Noto Sans CJK yazı tipi gerekir: Arch'ta `noto-fonts-cjk`, Debian ve Ubuntu'da `fonts-noto-cjk` kurun.

İndirdiğiniz dosyanın bulunduğu klasörde AppImage'ı çalıştırılabilir yapın ve çalıştırın. Aşağıdaki joker karakterli komutlar, o klasörde yalnızca bir eşleşen indirme olduğunu varsayar:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Flatpak paketi yalnızca x86-64 içindir. Flatpak'in yanı sıra paketin kullandığı GNOME 50 çalışma zamanı gerekir.

İndirilen paketi kullanıcı hesabınız için kurun, ardından başlatın:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak, uygulama verilerini `~/.var/app/dev.ipf.whitenoise/` altında tutar. **Launch at login** (Oturum açılışında başlat) ayarı, korumalı alanın dışında çalışır.

### Taşınabilir tarball

Taşınabilir tarball, glibc 2.39 veya daha yenisini gerektirir. x86-64 için `WhiteNoise-<version>-linux-amd64.tar.gz`, ARM64 için `WhiteNoise-<version>-linux-arm64.tar.gz` dosyasını indirin.

Arşivin tamamını arşiv yöneticinizle çıkarın ve dosyalarını bir arada tutun. Çıkarılan klasörü açın ve en üst düzeydeki `whitenoise` betiğini çalıştırın. Bir iç ikili dosyayı, birlikte gelen kaynaklardan ayırdıktan sonra başlatmayın.

“Taşınabilir” paketi tanımlar; hesap verilerinin çalıştırılabilir dosyanın yanında kalacağına dair bir söz değildir. **Settings > Storage > Location** (Ayarlar > Depolama > Konum) uygulamanın veri dizinini gösterir.

## Cihaz kasasını oluşturun

> **Devam etmeden önce:** Gizli bilgilerinizi koruyan bir kasa parolası sıfırlama yöntemi yoktur. Parolayı güvenli bir yerde saklayın. Kaybetmek, bir ayar yedeğiniz olsa bile bu cihazın anahtarlarını ve şifreli verilerini kullanamamanıza yol açabilir.

1. White Noise'u açın. Yeni bir kurulum sizden bir parola seçmenizi ister.
2. **Password** (Parola) alanına benzersiz bir parola girin, ardından **Confirm password** (Parolayı onayla) alanına tekrarlayın.
3. **Continue** (Devam et) seçeneğini seçin. Güç denetimi parolayı reddederse birbiriyle ilgisiz sözcükler veya bir parola yöneticisinin ürettiği parola kullanın.

Parola gücü denetimi çevrimdışı çalışır. Belirli bir karakter türü karışımı gerektirmez. Sonraki açılışlarda bu cihazın kasa parolasını isteyen **Unlock** (Kilidi aç) görünür. Parola, Nostr özel anahtarınızdan ve dışa aktarılan bir yedek için seçtiğiniz her paroladan ayrıdır.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="İki parola alanı da boş olan kasa parolası kurulumu." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Kasa kurulum ekranı. İfadesine rağmen her ayar dosyası şifrelenmez; <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">gizlilik rehberine</a> bakın. Büyütmek için görsele dokunun.</figcaption></figure>

## Hesap ekleyin

Giriş ekranı dört seçenek sunar:

- **Generate a new key** (Yeni anahtar oluştur) bir Nostr kimliği oluşturur ve bir başlangıç profili yayımlar. Yayımlanan profil ayrıntıları ve profil resimleri herkese açıktır. Bunları daha sonra [Profiliniz](/docs/using/profiles/linux) bölümünden düzenleyin.
- **I have an nsec** (Bir nsec'im var) var olan bir özel anahtarı içe aktarır. `nsec1...` değerini yapıştırın ve **Continue** seçeneğini seçin. Bir `npub` herkese açıktır ve giriş yapmanızı sağlayamaz.
- **Connect with a bunker link** (Bunker bağlantısıyla bağlan) NIP-46 uzak imzalayıcınızın verdiği bir `bunker://` bağlantısını kabul eder. **Continue** seçeneğini seçin, imzalayıcıyı açık tutun ve isteklerini orada onaylayın.
- **Pair with a remote signer** (Uzak imzalayıcıyla eşleştir) `wss://...` gibi bir imzalayıcı rölesi ister. **Create pairing link** (Eşleştirme bağlantısı oluştur) seçeneğini seçin, ardından görüntülenen kodu imzalayıcınızda tarayın veya onun `nostrconnect://` bağlantısı için **Copy pairing link** (Eşleştirme bağlantısını kopyala) seçeneğini kullanın. Bağlantıyı ve istenen imzaları imzalayıcıda onaylayın.

Yerel bir hesap özel anahtarını bu cihazın şifreli kasasında tutar. Uzak imzalayıcı kullanıyorsanız hesabın özel anahtarı imzalayıcıda kalır. White Noise, istemci oturumunun anahtarlarını ve cihaza özgü anahtarları kasada saklar. White Noise bu hesabın özel anahtarını gösteremez veya dışa aktaramaz. İmzalayıcıda ayrı bir yedek tutun.

Giriş ekranındaki **Import backup** (Yedeği içe aktar), hesap veya mesaj geçmişi yedeğini değil, Linux ayar yedeğini içe aktarır. Şifreli bir `ncryptsec` kimlik yedeği için eski kurulumunuzu kaldırmadan önce [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/linux) sayfasını okuyun.

Giriş başarısız olursa hatayı okuyun ve yardıma ihtiyacınız varsa **Copy error** (Hatayı kopyala) seçeneğini kullanın. Uzak bağlantılarda **Review signer approval link** (İmzalayıcı onay bağlantısını incele) veya **Cancel connection** (Bağlantıyı iptal et) sunulabilir. Zaten kullandığınız kimliği kurtarmak için başka bir anahtar oluşturmayın.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Yerel anahtarlar ve uzak imzalayıcılar için Linux giriş seçenekleri." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Cihaz kasasının kilidini açtıktan sonra yerel bir anahtar veya uzak bir imzalayıcı seçin. Büyütmek için görsele dokunun.</figcaption></figure>

## Bağlantıyı tamamlayın

Boş bir Chats sayfasında **Get started** (Başlayın), röle bağlantısını, yayımlanmış anahtar paketinizi ve ilk sohbetinizi kontrol eder. Bekleyen bir kontrol için **Check now** (Şimdi kontrol et), yayımlanmış anahtar paketi yoksa **Publish** (Yayımla) seçeneğini kullanın. Anahtar paketleri, insanların sizi davet etmesini sağlar.

Cihaz değiştirmeden veya bir hesabı kaldırmadan önce [hesabın kimliğini yedekleyin](/docs/using/recovery/linux). Ardından [Mesaj gönderin](/docs/get-started/first-message/linux) sayfasını izleyin.

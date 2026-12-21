# White Noise'u kurun ve ayarlayın

White Noise aynı masaüstü uygulamasıyla Windows ve Linux'ta çalışır. Windows için yükleyici ve taşınabilir ZIP paketi vardır. Linux için x86-64 AppImage ve Flatpak paketleri, ayrıca x86-64 ve ARM64 için taşınabilir tar arşivleri vardır. Sisteminize uygun paketi seçin, ardından parola korumalı bir cihaz kasası oluşturup bir Nostr hesabı ekleyin.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)). Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. Bu yüzden bazı ekranlar artık farklı görünüyor. Bu kılavuz için Windows paketleri çalıştırılmadı. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmadı.

## Uygulamayı edinin

Projenin [GitHub'daki son sürümünü](https://github.com/marmot-protocol/whitenoise-linux/releases/latest) açın. Yalnızca sisteminize uygun paketi indirin.

Sürümde `SHA256SUMS.txt` dosyası da bulunur. İndirdiğiniz dosyayı doğrulamak için SHA-256 özetini bu dosyadaki ilgili satırla karşılaştırın.

### Windows

White Noise, 64 bit x86-64 bir bilgisayarda Windows 10 veya üstünü gerektirir. ARM işlemciler için Windows paketi yoktur.

> **Kaldırmadan veya yükleyiciyi yeniden çalıştırmadan önce:** White Noise'u kaldırmak bu bilgisayardaki cihaz kasasını, yerel hesap anahtarlarını, sohbetleri ve ayarları siler. Daha önce taşınabilir ZIP paketini kullanmış olsanız bile yükleyici mevcut kurulumun üzerine yazmayı önerirse onaylamak aynı verileri siler. Windows, kurulum klasörünü (`%LOCALAPPDATA%\WhiteNoise`) ve veri klasörünü (`%LOCALAPPDATA%\whitenoise`) aynı klasör olarak görür. Önce [her yerel hesabın şifreli kimliğini dışa aktarın](/docs/using/recovery/linux#export-a-local-identity). İsterseniz [ayarları da yedekleyin](/docs/using/recovery/linux#create-a-settings-backup). Yedekleri başka bir konumda saklayın. Güncellemek için White Noise'un kendi güncelleyicisini kullanın.

Bir paket seçin:

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe), White Noise'u Windows kullanıcı hesabınız için kurar. Yönetici yetkisi gerekmez. Masaüstüne ve Başlat menüsüne kısayol ekler, uygulamayı Windows'un yüklü uygulamalar listesine kaydeder ve White Noise'u açar.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) kurulum gerektirmez. Arşivin tamamını yazma izniniz olan bir klasöre çıkarın ve dosyaları bir arada tutun. Ardından çıkardığınız klasörün en üstündeki `White Noise.exe` dosyasını çalıştırın.

Windows paketlerinde kod imzası yoktur. Birini açtığınızda Microsoft Defender SmartScreen **Windows protected your PC** (Windows bilgisayarınızı korudu) uyarısı verebilir ve yayımcıyı bilinmiyor olarak gösterebilir. Paketi yalnızca projenin GitHub sürüm sayfasından indirin. Dosyayı PowerShell'de doğrulamak için `Get-FileHash .\WhiteNoise-win-Setup.exe` komutunu çalıştırın (ZIP indirdiyseniz onun adını kullanın) ve sonucu `SHA256SUMS.txt` dosyasıyla karşılaştırın. Ardından **More info** (Ek bilgi) ve **Run anyway** (Yine de çalıştır) seçeneklerini seçin.

İki paket de cihaz kasasını, yerel hesap anahtarlarını, mesajları, medyayı ve ayarları `%LOCALAPPDATA%\whitenoise` altında saklar. Taşınabilir ZIP verileri uygulamanın yanında tutmaz. Kullanılan klasörü **Settings > Privacy & storage > Data folder** altında bulabilirsiniz.

Yedekleri aldıktan sonra White Noise'u Windows'un yüklü uygulamalar listesinden kaldırabilirsiniz. Taşınabilir ZIP kullandıysanız arşivden çıkardığınız klasörü silin. Siz silene kadar verileriniz `%LOCALAPPDATA%\whitenoise` altında kalır.

### AppImage

AppImage yalnızca x86-64 içindir ve kendi kitaplıklarını, yazı tiplerini ve emojilerini içerir. Japonca ve Korece metin için sistemde Noto Sans CJK bulunmalıdır. Arch'ta `noto-fonts-cjk`, Debian ve Ubuntu'da `fonts-noto-cjk` paketini kurun.

İndirdiğiniz dosyanın bulunduğu klasörde AppImage'ı çalıştırılabilir yapın ve çalıştırın. Aşağıdaki joker karakterli komutlar, o klasörde yalnızca bir eşleşen indirme olduğunu varsayar:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

AppImage'in kendini güncelleyebilmesi için onu yalnızca kullanıcı hesabınızın yazabildiği bir klasörde tutun.

### Flatpak

Flatpak yalnızca x86-64 içindir ve GNOME 50 çalışma ortamını kullanır. İki şekilde kurabilirsiniz:

- [Orchard](https://github.com/Letdown2491/orchard) 0.3 veya üstüyle. Orchard, White Noise'u kataloğundan kurar ve güncel tutar. Kurulumdan önce imzalı sürümü doğrular. Karşılaştırmak için White Noise deposundaki `orchard.txt` dosyasında yer alan yayımcı anahtarını kullanın.
- Sürümün bağımsız paketinden. Bu paket kendini güncellemez. Kendi kullanıcı hesabınız için kurun, ardından çalıştırın:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak, uygulama verilerini `~/.var/app/dev.ipf.whitenoise/` altında tutar. **Launch at login** (Oturum açılışında başlat) ayarı, korumalı alanın dışında çalışır.

### Taşınabilir tar arşivi

Taşınabilir tar arşivi glibc 2.39 veya üstünü gerektirir. x86-64 için adı `-linux-amd64.tar.gz`, ARM64 için `-linux-arm64.tar.gz` ile biten dosyayı indirin. ARM64 kullanıyorsanız x86-64 AppImage veya Flatpak'i değil, ARM64 tar arşivini kullanın. Bu sürüm 32 bit Linux paketi içermez ve musl/Alpine uyumluluğu garanti edilmez.

Arşivin tamamını arşiv yöneticinizle çıkarın ve dosyalarını bir arada tutun. Çıkarılan klasörü açın ve en üst düzeydeki `whitenoise` betiğini çalıştırın. Bir iç ikili dosyayı, birlikte gelen kaynaklardan ayırdıktan sonra başlatmayın.

“Taşınabilir” ifadesi paketin dağıtım biçimini belirtir. Hesap verileri çalıştırılabilir dosyanın yanında kalmayabilir. Veri klasörünü **Settings > Privacy & storage > Data folder** altında bulabilirsiniz.

## White Noise'u güncel tutun

Güncelleme adımları pakete göre değişir:

- **Windows yükleyicisi ve taşınabilir ZIP:** White Noise açılışta ve altı saatte bir projenin GitHub sürümlerini kontrol eder. Daha yeni bir kararlı sürüm varsa arka planda indirir. Ardından bir çubukta **White Noise *version* is ready to install.** yazar. Güncellemeyi hemen uygulamak için **Restart now**, bir sonraki açılışta uygulamak için **Later** düğmesini seçin. **Settings > Help & about > Updates** altında güncelleme durumunu ve **Check now** düğmesini bulabilirsiniz. Güncelleme denetimleri, uygulamanın SOCKS5 proxy'sini kullanmadan doğrudan GitHub'a bağlanır.
- **AppImage:** **Settings > Help & about > Updates** yolunu açıp **Check now** düğmesini seçin. Açılışta ve altı saatte bir güncelleme denetimi için varsayılan olarak kapalı olan **Automatically download updates** ayarını açın. Güncellemeler, çalıştırdığınız AppImage ile aynı anahtarla imzalanmış olmalıdır. Güncelleme hazır olduğunda **Restart now** düğmesini seçin. SOCKS5 proxy'si yapılandırılmışsa güncelleme denetimleri kapalıdır. Bu durumda yeni sürümü kendiniz indirin.
- **Flatpak:** Orchard güncellemeleri kurar. Bağımsız paket kendini güncellemez. Bir sonraki sürümün paketini kendiniz kurun.
- **Taşınabilir tar arşivi:** Her yeni sürümü kendiniz indirip arşivden çıkarın.

Windows'ta yükleyiciyi yeniden çalıştırarak güncelleme yapmak verilerinizi siler. [Windows](#windows) bölümündeki uyarıya bakın.

## Cihaz kasasını oluşturun

> **Devam etmeden önce:** White Noise mevcut kasanızın kilidini açmak için parolanızı sıfırlayamaz. Parolayı güvenli bir yerde saklayın. Unutursanız bu cihazda devam etmenin tek yolu kasayı silmektir. Bu işlem anahtarları, sohbetleri ve gönderilmeyi bekleyen mesajları da siler. Ayar yedeği bunları geri getirmez.

1. White Noise'u açın. Yeni kurulumda **First, protect your saved keys.** yazar. **Continue** (Devam et) düğmesini seçin.
2. **Choose a vault password** ekranında benzersiz bir parola yazın ve **Continue** düğmesini seçin.
3. **Confirm your password** ekranında parolayı yeniden girin ve **Create vault** (Kasa oluştur) düğmesini seçin.

Parola gücü denetimi çevrimdışı çalışır. Belirli karakter türlerini birlikte kullanmanız gerekmez. Uygulama parolayı zayıf bulursa birbiriyle ilgisiz kelimelerden oluşan daha uzun bir parola veya parola yöneticinizin ürettiği bir parola seçin. **Use this password anyway** seçeneği zayıf parolayı kullanır.

Sonraki her açılışta White Noise kasayı açmadan önce bu parolayı ister. Kasa parolası, Nostr gizli anahtarınızdan ve dışa aktardığınız yedek için seçtiğiniz paroladan ayrıdır.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Önceki bir sürümde iki parola alanı da boş olan kasa kurulum ekranı." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Önceki sürüm iki parola alanını bir arada gösteriyordu. Güncel sürüm önce parolayı, ardından onayını ister. Bazı ayar dosyaları şifrelenmez. Ayrıntılar için <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">gizlilik kılavuzuna</a> bakın. Büyütmek için görseli seçin.</figcaption></figure>

## Hesap ekleyin

Kasayı oluşturduktan sonra White Noise bir hesap seçmenizi ister:

- **Create an account** (Hesap oluştur), mevcut hesaplarınızdan ayrı bir Nostr kimliği oluşturur. White Noise, önerilen bir ad ve görselle **Review your public profile** ekranını açar. İsterseniz **DISPLAY NAME** alanındaki görünen adı değiştirin. Ardından **Create and publish** düğmesini seçin. Adınız ve görselin bağlantısı herkese açık Nostr rölelerine gönderilir. Görsel, ekranda belirtilen herkese açık görsel sunucusuna yüklenir. Sohbetleriniz yayımlanmaz. Profilinizi daha sonra [Profiliniz](/docs/using/profiles/linux) bölümünden düzenleyebilirsiniz.
- **Use an existing account** (Mevcut hesabı kullan) oturum açma yöntemlerini gösterir:
  - **Import a secret key (nsec)**, mevcut gizli anahtarı bu cihazın kasasında saklar. `nsec1...` değerini yapıştırın ve **Continue** düğmesini seçin. Herkese açık `npub` ile oturum açamazsınız.
  - **Connect with a bunker link**, NIP-46 uzak imzalayıcınızdan gelen `bunker://` bağlantısını kabul eder. **Continue** düğmesini seçin, imzalayıcıyı açık tutun ve istekleri orada onaylayın.
  - **Pair with a remote signer**, `wss://...` gibi bir imzalayıcı rölesi ister. **Create pairing link** düğmesini seçin. Gösterilen kodu imzalayıcınızda tarayın veya `nostrconnect://` bağlantısını almak için **Copy pairing link** düğmesini kullanın. İmzalayıcıda bağlantıyı ve istenen imzaları onaylayın.

Yerel hesabın gizli anahtarı bu cihazın şifreli kasasında tutulur. Uzak imzalayıcı kullanan bir hesabın gizli anahtarı imzalayıcıda kalır. White Noise, istemci oturumu anahtarlarını ve bu cihaza ait anahtarları kasada tutar. Bu cihaz, uzak imzalayıcının anahtarını gösteremez veya dışa aktaramaz. İmzalayıcınızda ayrı bir yedek bulundurun.

Hesap ekranındaki **Import settings backup** yalnızca ayarları geri yükler. Hesapları, gizli anahtarları ve sohbetleri geri yüklemez. Şifreli bir `ncryptsec` kimlik yedeği için eski kurulumunuzu kaldırmadan önce [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu okuyun.

Oturum açamazsanız hatayı okuyun ve yardım almanız gerekirse **Copy error** düğmesini kullanın. Uzak bağlantılarda **Review signer approval link** veya **Cancel connection** seçenekleri görünebilir. Kullandığınız kimliği kurtarmak için yeni bir hesap oluşturmayın.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Önceki bir sürümde yerel anahtarlar ve uzak imzalayıcılar için oturum açma yöntemleri." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Önceki sürüm, tüm oturum açma yöntemlerini tek ekranda listeliyordu. Güncel sürüm önce Create an account veya Use an existing account seçeneğini seçmenizi ister. Büyütmek için görseli seçin.</figcaption></figure>

## Bağlantıyı tamamlayın

İlk sohbetinizi başlatana kadar Chats sayfasında üç kontrol görünür. Bunlar röle bağlantısı, anahtar paketiniz ve ilk sohbetinizdir. Röleler henüz bağlı değilse **Check now**, mevcut bir paket aramak için **Check for a key package**, paket yayımlanmamışsa **Publish** düğmesini kullanın. Anahtar paketleri, başkalarının sizi şifreli sohbetlere davet etmesini sağlar.

Cihaz değiştirmeden veya bir hesabı kaldırmadan önce [hesabın kimliğini yedekleyin](/docs/using/recovery/linux). Ardından [Mesaj gönderin](/docs/get-started/first-message/linux) sayfasını izleyin.

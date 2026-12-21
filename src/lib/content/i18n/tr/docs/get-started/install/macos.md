# White Noise'u kurun ve ayarlayın

macOS için White Noise, Apple çipli ve macOS 15.6 veya daha yeni bir sürüm yüklü Mac’lerde çalışır. Yeni bir profil oluşturun veya mevcut Nostr kimliğinizle oturum açın.

Bu kılavuz [incelenen macOS kaynak koduna](/docs/compatibility#macos) dayanır. Ekran görüntüleri, yapay profillerle `v2026.12.21` (derleme 34) sürümünün yerel bir derlemesini gösterir.

## Uygulamayı edinin

1. Noter onaylı disk görüntüsünü (`White-Noise-macOS-arm64.dmg`) [İndir](/download) sayfasından veya [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) üzerinden indirin.
2. `.dmg` dosyasını açın ve **White Noise** uygulamasını **Uygulamalar** klasörünüze sürükleyin.
3. **Uygulamalar** klasöründen **White Noise**’u açın. Doğrudan DMG derlemeleri güncellemeleri otomatik olarak denetler; ayrıca **White Noise > Güncellemeleri Denetle…** seçeneğiyle elle de denetleyebilirsiniz.

Uygulamayı kendiniz derlemek isterseniz [GitHub’daki derleme talimatlarını](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running) izleyin. Swift 6 araç zincirini içeren Xcode’a, ilk derleme için de bir ağ bağlantısına ihtiyacınız var.

> **Kaynak koddan derlemeye başlamadan önce**, projeyi Xcode’dan çalıştırdığınızda **White Noise Dev** adlı bir geliştirme uygulamasının derlendiğini unutmayın. Bu uygulama verilerini normal White Noise uygulamasından ayrı tutar. Birinde oluşturduğunuz profiller ve sohbetler diğerinde görünmez. Gerçek bir kimlikle oturum açmayı deneyecekseniz önce kimliğin özel anahtarını yedekleyin.

White Noise açıldığında karşılama ekranında **Oturum aç** ve **Kayıt Ol** seçenekleri görünür.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="Oturum aç ve Kayıt Ol düğmelerini içeren macOS için White Noise karşılama ekranı." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Oturum aç ve Kayıt Ol seçeneklerinin bulunduğu macOS karşılama ekranı. Büyütmek için görsele tıklayın.</figcaption></figure>

## Yeni bir profil oluşturun

**Profiliniz herkese açıktır.** Aynı ağdaki başka uygulamaları kullananlar da dahil olmak üzere herkes adınızı, fotoğrafınızı ve hakkınızdaki açıklamayı görebilir. Ad olarak takma ad kullanabilirsiniz. Profilinizden kaldırdığınız fotoğraflar internette kalabilir.

1. Karşılama ekranında **Kayıt Ol** düğmesini tıklayın.
2. **Profilinizi Oluşturun** bölümünde **Ad** alanını doldurun. **Hakkında** alanı ve fotoğraf isteğe bağlıdır.
3. Fotoğraf eklemek için **Fotoğraf Ekle** düğmesini tıklayın ve **Dosya Seç…** veya **Web’de Görsel Bul…** seçeneğini seçin. Web’de arama yaptığınızda arama terimleriniz Openverse’e gönderilir. Seçtiğiniz görsel, kullanılmadan önce herkese açık bir medya sunucusuna kopyalanır.
4. **Profil Oluştur** düğmesini tıklayın.

İşlemi bitirmeden çıkarsanız White Noise **Bu Profilden Vazgeçilsin mi?** diye sorar. Girdiklerinizi silmek için **Vazgeç**, düzenlemeye devam etmek için **İptal** düğmesini tıklayın.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Ad, Hakkında, Fotoğraf Ekle, herkese açık görünürlük notu ve Profil Oluştur düğmesini gösteren macOS için White Noise Profilinizi Oluşturun ekranı." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Yapay bir ad ve Hakkında metniyle Profilinizi Oluşturun ekranı. Büyütmek için görsele tıklayın.</figcaption></figure>

## Özel anahtarla oturum açın

Açık anahtarınız (`npub`), başkalarıyla paylaştığınız adrestir. Özel anahtarınız (`nsec`) oturum açmanızı sağlar. `nsec` anahtarınıza sahip olan herkes profilinizi kullanabilir. White Noise kaybettiğiniz bir anahtarı kurtaramaz.

1. Karşılama ekranında **Oturum aç** düğmesini tıklayın.
2. Anahtarınızı **Özel anahtar** alanına yapıştırın. Anahtar `nsec` ile başlar.
3. **Oturum aç** düğmesini tıklayın.

White Noise **Bu özel anahtar geçerli değil. Kontrol edip tekrar deneyin.** uyarısını gösterirse anahtarın tamamını kopyaladığınızı kontrol edin. Oturum açma ekranı şifreli bir `ncryptsec1` yedeği değil, bir `nsec` kabul eder; [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümüne bakın.

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Boş Özel anahtar alanı ve Uzak İmzalayıcı Kullan düğmesiyle macOS için White Noise Oturum aç ekranı." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Oturum aç ekranı bir nsec özel anahtarı kabul eder veya Uzak İmzalayıcı Kullan seçeneğine geçer. Büyütmek için görsele tıklayın.</figcaption></figure>

## Uzak imzalayıcıyla oturum açın

Uzak imzalayıcı kullanırsanız özel anahtarınız imzalayıcı uygulamasında kalır. White Noise imzalama işlemini bu uygulamadan ister. İmzalayıcıdan bir NIP-46 bunker bağlantısı almanız gerekir.

1. **Oturum aç** ekranında **Uzak İmzalayıcı Kullan** seçeneğini tıklayın.
2. Bağlantıyı **Bunker Bağlantısı** alanına yapıştırın. Bağlantı `bunker://` ile başlar. **Devam et** düğmesini tıklayın.
3. **Bu İmzalayıcıya İzin Ver** bölümünde White Noise’un istediği izinleri inceleyin. Bağlantı ancak izinleri onayladığınızda kurulur. **Onayla ve Bağlan** düğmesini tıklayın.
4. İmzalayıcı uygulamanızda bağlantı isteğini onaylayın. **İmzalayıcı Onayı Gerekiyor** uyarısını görürseniz **Onay Sayfasını Aç** düğmesini tıklayın, işlemi tarayıcınızda tamamlayın ve ardından **Tamamladım** düğmesini tıklayın.

## Kurulumu tamamlayın

Oturum açtıktan sonra White Noise **Profilin**, **Takip Ettiğin Kişiler**, **Rölelerin**, **Mesaj Gelen Kutusu**, **Bu Mac’teki Sohbetler** ve **Güvenli Mesajlaşma** adımlarını denetler. Her adımda **Bekleniyor**, **Kontrol ediliyor…**, **Bitti** veya **Atlandı** durumlarından biri görünür. **İncele veya atla** ya da **Devam etmek için düzeltin** işareti olan adımlar için bir işlem yapmanız gerekir. Bu adımları görmek için **İncele ve Devam Et** düğmesini tıklayın.

**Röle listesini kaydetmeden önce** her adresi kontrol edin. Kaydettiğinizde liste herkese açık röle listeniz olarak yayımlanır ve önceki listenin yerini alır. Dışarıda bıraktığınız kayıtlar kaldırılır.

- White Noise **Profilin** adımında bir profil bulamazsa sizden bir profil oluşturmanızı ister. Profili yayımlamak için **Kaydet**, adımı atlamak için **Şimdi Değil** düğmesini tıklayın.
- **Rölelerin** ve **Mesaj Gelen Kutusu** adımları, yeni sohbet ve grup davetlerini alan gelen kutusu röleleriyle ilgilidir. Kullanılabilir bir röle listesi bulunamazsa **Varsayılan Aktarıcıları Kullan** seçeneğini seçebilir ya da **Rölelerimi Bul** ile bu profilde daha önce kullandığınız bir rölede arama yapabilirsiniz. Arama sırasında hiçbir şey yayımlanmaz. Okuma ve yazma rolleri her röle için ayrı ayrı belirlenir. En az bir yazma rölesi bırakın. Listeyi yayımlamadan önce kontrol etmek için **Değişiklikleri Gözden Geçir** düğmesini tıklayın.
- **Bu Mac’teki Sohbetler** adımında, yalnızca oturum açmak mevcut sohbetlerinizi ve mesajlarınızı geri getirmez. Başka bir cihaz kullanıyorsanız bu Mac’te sohbetlerinizi kontrol edene kadar o cihazdaki uygulamayı ve verilerini saklayın. Başka bir cihazdan sohbetleri aktarmak için [Bu Mac’i başka bir cihaza bağlayın](/docs/using/recovery/macos#link-this-mac-to-another-device) bölümüne bakın.
- Sohbetleri açabilmeniz için **Güvenli Mesajlaşma** adımının tamamlanması gerekir.

Listede **Sohbete Hazırsınız** yazdığında **Sohbetleri aç** düğmesini tıklayın. Bir adım başarısız olursa **Tekrar dene** düğmesini tıklayın. Kurulum kayıtlı bir oturum açma oturumunu geri yükleyemezse [Anahtarınızla oturum açın](/docs/using/recovery/macos#sign-in-with-your-key) bölümünde açıklandığı gibi **Giriş kurulumunu kurtar** seçeneğini kullanın. Durdurmak için **Oturum Açmayı İptal Et** düğmesini tıklayın. Bu Mac’te o profille oturum açılmaz. Profilde daha önce yaptığınız değişiklikler korunur.

## Neleri paylaşacağınızı seçin

Sohbetler ekranına ilk kez ulaştığınızda **White Noise’u geliştirmeye yardım et** penceresinde iki paylaşım seçeneği sunulur. İkisi de başlangıçta kapalıdır. İkisini de açmadan pencereyi kapatırsanız paylaşımı reddettiğiniz kaydedilir. [macOS tanılama ve yerel günlükler](/docs/settings/macos/diagnostics) kılavuzuna bakın.

Uygulamayı kaldırmadan veya başka bir Mac’e geçmeden önce [özel anahtarınızı yedekleyin](/docs/using/recovery/macos). Ardından [Mesaj gönderin](/docs/get-started/first-message/macos) kılavuzunu izleyin.

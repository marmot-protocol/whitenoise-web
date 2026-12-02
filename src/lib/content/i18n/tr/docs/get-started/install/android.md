# White Noise'u kurun ve ayarlayın

Android için White Noise, Android 11 ve üzerinde çalışır. Kurduktan sonra yeni bir profil oluşturabilir veya sahip olduğunuz bir Nostr kimliğiyle giriş yapabilirsiniz.

## Uygulamayı edinin

1. Android'de White Noise'u [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android) üzerinden kurmanızı öneririz.
2. White Noise sayfasında **İndir**'i seçin ve Zapstore'un kurulum yönergelerini izleyin. Zapstore'da telefonunuz için bir sürüm yoksa başka bir indirme seçeneği kullanın.
3. Google Play'i kullanmak veya GitHub'dan indirmek isterseniz bu seçenekler için [İndir](/download) sayfasına bakın.
4. Karşılama ekranına ulaşmak için White Noise'u açın.

**Beklenen sonuç:** karşılama ekranında **Kayıt Ol** ve **Giriş Yap** görünür. Uygulama bir bağlantı sorunu bildirirse Wi-Fi'ye veya mobil veriye bağlanın ve **Yeniden dene**'ye dokunun.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Giriş Yap ve Kayıt Ol seçeneklerini içeren karşılama ekranı." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Yeni bir profil için Kayıt Ol'u, var olan bir kimlik için Giriş Yap'ı seçin. Büyütmek için görsele dokunun.</figcaption></figure>

## Yeni bir profil oluşturun

**Kayıt olmadan önce profilinizin herkese açık olduğunu bilin.** Ağdaki herkes, fotoğrafınız dahil yayımladığınız bilgileri görebilir; bu yüzden gerçek adınız yerine bir takma ad kullanmayı düşünün.

1. **Kayıt Ol** formunu açmak için karşılama ekranında **Kayıt Ol**'a dokunun.
2. İnsanların göreceği **Ad** alanını kontrol edin. White Noise sizin için üretilmiş bir ad yazar. Bunu düzenleyin veya başka bir ad için **İsim öner**'e dokunun. Alanı boşaltırsanız White Noise üretilmiş bir ad yayımlar.
3. İsterseniz **Hakkında** metni ekleyin veya **Fotoğraf Ekle**'ye dokunup **Fotoğraf seç** ya da **Dosyaları seç**'i seçin. **Web'de Resim Bul**, aramanızı ve IP adresinizi DuckDuckGo'ya ve görsel barındıran sitelere gönderir; bundan kaçınmak için cihazınızdan bir görsel seçin. Ayarlamak için **Fotoğrafı Değiştir** veya **Fotoğrafı Kaldır**'ı kullanın.
4. **Kayıt Ol**'a dokunun, ardından White Noise **Kimlik Oluşturuluyor**, **Yükleniyor…** ve **Profil yayınlanıyor…** gösterirken bekleyin.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Fotoğraf Ekle ve boş bir Ad alanı bulunan Kayıt Ol formu." loading="lazy" width="360" height="365" /></a><figcaption class="type-small">İsterseniz bir profil fotoğrafı ekleyin, ardından insanların göreceği adı girin. Büyütmek için görsele dokunun.</figcaption></figure>

Kimlik oluşturma durursa bağlantınızı kontrol edin ve **Kayıt Ol**'a yeniden dokunun. Kimliğiniz oluşturulduysa ancak fotoğraf yükleme veya profil yayımlama yarıda kaldıysa aynı kimliği koruyan **Yeniden dene**'ye dokunun. Kimliği koruyan **Bu değişiklikler olmadan devam et**'i de seçebilirsiniz; profilinizi daha sonra [Profiller](/docs/using/profiles/android) bölümünden düzenleyin.

## Var olan bir kimlikle giriş yapın

Şifreli bir yedek için önce [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü izleyin.

Bir Nostr kimliğinin iki anahtarı vardır: açık anahtarınız (npub) insanlarla paylaştığınız adrestir, özel anahtarınız (nsec) ise giriş yapmanızı sağlar. nsec'inizi gizli tutun, çünkü ona sahip olan herkes sizin yerinize hareket edebilir.

1. Özel anahtar formunu açmak için karşılama ekranında **Giriş Yap**'a dokunun.
2. nsec'inizi **Özel anahtarı girin** alanına yapıştırın veya yazın. Bunun yerine taramak için **QR kodu tara**'ya dokunun ve kamera erişimine izin verin.
3. **Giriş Yap**'a dokunun ve **Giriş yapılıyor…** görünürken bekleyin. White Noise ardından hesabınızın kurulumunu tamamlar. Giriş başarılı olduğunda anahtar alanını ve panoyu temizler.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Boş bir özel anahtar alanı ve QR tarayıcı düğmesi bulunan giriş formu." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Özel anahtar alanı nsec'inizi kabul eder. QR düğmesi tarayıcıyı açar. Büyütmek için görsele dokunun.</figcaption></figure>

**Amber ile giriş yap** yalnızca Amber imzalayıcı uygulaması kuruluysa görünür. Ona dokunun, kimlik isteğini imzalayıcınızda onaylayın (2 adımın 1.si), ardından kimlik kanıtını imzalayın (2 adımın 2.si). Amber girişin iptal edildiğini bildirirse karşılama ekranından yeniden başlayın.

Bu cihazda kayıtlı profilleriniz varsa karşılama ekranı bir profil adıyla **Şu olarak devam et** seçeneğini ya da **Profil seç**'i sunar.

Giriş mesajları ve yapılacaklar:

- **Bu bir genel anahtar. Giriş yapmak için gizli anahtarınızı (nsec) girin.** npub'u nsec'inizle değiştirin.
- **Bu geçerli bir nsec veya npub anahtarına benzemiyor.** Yazım hatası veya eksik karakter olup olmadığını kontrol edin.
- **Bu anahtarla giriş yapılamadı. Kontrol edip tekrar deneyin.** Bu mesaj, bu ekranın içe aktaramadığı, `ncryptsec1` ile başlayan şifreli bir anahtar için de görünür.
- **Hesap kurulumu tamamlanmadı. Sürdürmek için yeniden Giriş Yap'a dokunun.** veya **Hesap kurulumu hâlâ tamamlanıyor. Bitirmek için yeniden Giriş Yap'a dokunun.** **Giriş Yap**'a yeniden dokunun.
- **Beklenmeyen hesap durumu, bu yüzden giriş durduruldu. Hiçbir şey değiştirilmedi.** [Erişim sorunları](/docs/troubleshooting/access) sayfasına bakın.

Bağlantı yoksa White Noise **İnternet bağlantısı yok** der ve yeniden bağlanıp tekrar denemenizi ister.

## Hesap kurulumunu tamamlayın

Giriş yaptıktan sonra **Hesap kurulumu** açık kalırsa White Noise hesabınızı aşamalar hâlinde kontrol ediyordur. İlerleme çubuğu geçerli aşamayı gösterir, sayfa ise her seferinde tek bir karar gösterir. Kontroller profilinizi, takip listenizi, okuma ve yazma rölelerini, gelen kutusu rölelerini, cihaz kullanımını ve mesajlaşma anahtarlarını kapsar. **Hesabınız kontrol ediliyor…**, geçerli aşamayı (**Aşama X / Y**) ve kaç aşamanın tamamlandığını görürsünüz. Bazı kontroller daha uzun sürer. Her kontrolü **Kurulum kontrolleri** altında görmek için **Ayrıntılar**'a dokunun; durum olarak **Bekleniyor**, **Kontrol ediliyor**, **Hazır**, **İlgilenmeniz gerekiyor**, **Yeniden dene**, **Amber bekleniyor** veya **Atlandı** gibi bir ifade görünür. **Diğer seçenekler** daha fazla eylemi listeler.

Bir röle kararı görünürse **Önerilen değişiklikleri inceleyin**'e veya **Aktarıcıları incele**'ye dokunun, ardından önerilen okuma ve yazma listelerini inceleyin. Öneriler mevcut röle kayıtlarını korur; özel bir liste ise dışarıda bıraktığınız kayıtları kaldırır. Değişiklikler diğer Nostr uygulamalarınızı etkileyebilir; bu yüzden **Kaydet**'i seçmeden önce listeleri gözden geçirin. Yayımlamak istemiyorsanız **Öneriyi kaldır**'ı seçin.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Hesap kurulumu 6 aşamanın 3.sü, Okuma ve yazma röleleri, örnek röle listeleri, Kaydet ve Öneriyi kaldır ile." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Önerilen okuma ve yazma rölelerini inceleyin, ardından kaydedin veya değişikliklerinizi kaldırın. Büyütmek için görsele dokunun.</figcaption></figure>

Bir profil kararı (**Profil eklensin mi?**) **Profili düzenle** veya **Profil olmadan devam et** seçeneğini sunar. Profil eklemek, profilinizi diğer Nostr uygulamalarında da günceller.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Hesap kurulumu 6 aşamanın 1.si, Profil, Profil olmadan devam et ve Profili düzenle ile." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Hesap kurulumu bir profil eklemek isteyip istemediğinizi sorar. Eklemeden devam edebilir, sonra ekleyebilirsiniz. Büyütmek için görsele dokunun.</figcaption></figure>

Sırada **Bu cihazdaki sohbetler** (ayrıca **Hesap başına bir telefon** olarak da görünür) gelir. Sohbetler telefonlar arasında eşitlenmez; bu yüzden bu hesabı aynı anda tek bir telefonda kullanın. White Noise başka bir uygulamadan veya cihazdan mesajlaşma anahtarları bulursa bu cihaz kendi ayrı sohbetlerini alır, diğer uygulamadaki sohbetler orada kalır ve sizinle yeni bir sohbet iki uygulamadan birine gelebilir. Kontrol edemezse bunu söyler ve aynı uyarıyı verir. Uyarıyı okuyun, ardından devam etmek için anladığınızı onaylayan düğmeye dokunun.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Hesap kurulumu 6 aşamanın 5.si, Bu cihazdaki sohbetler, diğer uygulamadaki sohbetlerin orada kaldığını açıklıyor; onaylayıp devam etmek veya Ayrıntılar'ı görmek için düğmeler var." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Kurulum, hesapta başka bir uygulamadan veya cihazdan mesajlaşma anahtarları zaten varsa bu cihazın kendi sohbetlerini tuttuğunu açıklar. Büyütmek için görsele dokunun.</figcaption></figure>

Bir röleye ulaşılamıyorsa veya bir imzalayıcı gerekiyorsa **Başka bir keşif rölesi dene**'yi veya **İmza uygulamasını yeniden bağla**'yı seçin. Kurulum durursa **Kontrollere devam et**'e dokunun. Durdurmak için **Kurulumu iptal et**'i seçin.

Tüm kontroller hazır olduğunda White Noise **Sohbetleriniz açılıyor…** gösterir; bekliyorsa **Sohbetleri aç**'a dokunun. Erken ayrılmak için **Daha sonra tamamla**'yı seçin: ilerlemeniz kaydedilir ve bitirmek için bu hesabı yeniden seçersiniz. Daha önce yayımlanan her şey rölelerde kalır.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Sohbetleriniz açılıyor mesajı ve Sohbetleri aç düğmesi." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Altı aşamanın tamamından sonra kurulum sohbetlerinizi açar. Büyütmek için görsele dokunun.</figcaption></figure>

## Tanılama verilerini paylaşıp paylaşmayacağınızı seçin

Kurulum bittikten sonra sohbetlerinizin üzerinde, ikisi de siz açana kadar kapalı olan iki anahtarla **White Noise’u İyileştirmeye Yardım Et** görünür:

- **Kullanım verilerini paylaş**: özellik kullanımı ve uygulama performansı.
- **Tanılama günlüklerini paylaş**: mesajlaşmayla ilgili teknik veriler.

Onay düğmesi yoktur. Sayfayı kapatmak seçiminizi kaydeder; seçim yapmadan kapatırsanız ikisi de kapalı olarak kaydedilir. Bunu daha sonra **Ayarlar** > **Gizlilik ve Güvenlik** > **Tanılama ve İyileştirmeler** bölümünden değiştirebilirsiniz; [Gizlilik](/docs/using/privacy/android#diagnostics) sayfasına bakın.

## Yarım kalmış bir kurulumu kurtarın

White Noise iki kurtarma seçeneği sunar ve hiçbiri önceki görüşme geçmişini geri yüklemez.

- **Kurtar**, önceki bir giriş yarıda kaldığında **Bu hesap kurtarılsın mı?** isteminde görünür. Kurtarmak, yarım kalmış kurulumu temizler ve yeniden giriş yapmayı dener. Daha önce yayımlanmış davet anahtarları rölelerde kalabilir. **İptal** istemi kapatır ve hiçbir şeyi değiştirmez.
- **Kurulumu kurtar**, kurulumunun onarılması gereken kayıtlı bir profilde **Oturum açma kurulumu kurtarılsın mı?** altında görünür. O profilin oturumunu kapatır ve bitmemiş kurulumu temizler; bu yüzden profilin özel anahtarıyla yeniden kendiniz giriş yapmanız gerekir. Rölelere daha önce yayımlanan her şey orada kalır ve yeni hiçbir şey yayımlanmaz. White Noise ardından **Kurulum temizlendi. Bu profilin özel anahtarıyla yeniden oturum açın.** der.

Beklenmeyen bir hesap durumu yüzünden giriş durursa White Noise hiçbir şeyin değiştirilmediğini söyler. Daha fazla yardım için [Erişim sorunları](/docs/troubleshooting/access) sayfasına bakın.

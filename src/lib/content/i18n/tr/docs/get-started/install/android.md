# White Noise'u kurun ve ayarlayın

Android için White Noise, Android 11 ve üzerinde çalışır. Kurduktan sonra yeni bir profil oluşturabilir veya sahip olduğunuz bir Nostr kimliğiyle giriş yapabilirsiniz.

## Uygulamayı edinin

1. White Noise'u önerdiğimiz [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android) üzerinden ya da [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android)'den veya [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest)'dan edinin.
2. Zapstore ve Google Play: White Noise sayfasından kurun. Mağazada telefonunuz için bir sürüm yoksa başka bir seçenek kullanın.
3. GitHub: `.apk` ile biten dosyayı indirin ve açın. Android, tarayıcınızdan kurulum yapmaya izin vermenizi isteyebilir.
4. White Noise’u açın.

**Beklenen sonuç:** Uygulama ilk kez açıldığında sizi samimi bir başlangıç ekranı karşılar. Sizin için “Scarlet Penguin” gibi rastgele seçilmiş bir ad hazırdır. [White Noise ilk kez açıldığında](#first-time-opening-white-noise) bölümüne bakın. Oturumunuz hâlâ açıksa sohbetleriniz hemen açılır. Uygulamayı daha önce kullandıysanız veya telefonunuzda uygulamaya ait veriler zaten varsa ama oturumunuz kapalıysa **Kayıt ol** ve **Giriş yap** seçeneklerinin yer aldığı bir karşılama ekranı görürsünüz. Uygulama bir bağlantı sorunu bildirirse Wi-Fi'ye veya mobil veriye bağlanın ve **Tekrar dene**'ye dokunun.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Giriş Yap ve Kayıt Ol seçeneklerini içeren karşılama ekranı." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Yeni bir profil için Kayıt Ol'u, var olan bir kimlik için Giriş Yap'ı seçin. Büyütmek için görsele dokunun.</figcaption></figure>

## White Noise ilk kez açıldığında

White Noise uygulamasını ilk kez açtığınızda sizin için “Scarlet Penguin” gibi rastgele bir ad zaten hazırdır. Ekranda **Sohbete hazırsın. Evet, bu kadar hızlı.** yazar. Henüz hiçbir şey oluşturulmaz veya yayımlanmaz.

**White Noise hesabınızı oluşturur oluşturmaz bu ad herkese açık profilinizin bir parçası olur.** Önce adı değiştirmek için karşılama mesajına dokunup **Adı değiştir** ekranını açın, **Ad** alanını düzenleyin veya başka bir öneri alın, ardından **Kaydet** düğmesine dokunun. Hesap oluşturulana kadar ad yalnızca bu cihazda saklanır.

Bu seçenekler hesabınızı oluşturur, adı yayımlar ve ardından dokunduğunuz işlemi gerçekleştirir:

- **Kişini paylaş**
- **Yeni grup**
- **Ekiple sohbet et**
- **Kişileri bul** sayfasındaki **Ada göre ara** seçeneği
- **Kişileri bul** sayfasında yapıştırdığınız veya taradığınız bir kişiyi açmak

**Kişileri bul**, **Kısa bir tura çık**, ayarlar düğmesi ve **Mevcut hesabı kullan** hiçbir şey oluşturmaz. **Kişileri bul** ekranında **Kişi bağlantısı veya açık anahtar** alanına bir npub veya kişi bağlantısı girin ya da **QR kodu tara** düğmesine dokunun. Alan özel anahtar kabul etmez ve **Giriş bilgilerinizi gizli tutun. Açık anahtar veya kişi bağlantısı kullanın.** mesajını gösterir.

Hesap oluşturulurken White Noise **Hesabınız hazırlanıyor…** mesajını gösterir. Hesap oluşturulamazsa **Hesabınız oluşturulamadı. Tekrar deneyin veya zaten sahip olduğunuz bir hesapla oturum açın.** mesajı görünür. Seçtiğiniz işlemi tamamlamak için **Tekrar dene** düğmesine dokunun veya oturum açın.

Mevcut hesabınızı kullanmak için **Mevcut hesabı kullan** düğmesine dokunun. [Var olan bir kimlikle giriş yapın](#sign-in-with-an-existing-identity) bölümüne bakın.

## Yeni bir profil oluşturun

**Kayıt olmadan önce profilinizin herkese açık olduğunu bilin.** Ağdaki herkes, fotoğrafınız dahil yayımladığınız bilgileri görebilir; bu yüzden gerçek adınız yerine bir takma ad kullanmayı düşünün.

1. **Kayıt ol** formunu açmak için karşılama ekranında **Kayıt ol**'a dokunun.
2. İnsanların göreceği **Ad** alanını kontrol edin. White Noise sizin için üretilmiş bir ad yazar. Bunu düzenleyin veya başka bir ad için **İsim öner**'e dokunun. Alanı boşaltırsanız White Noise üretilmiş bir ad yayımlar.
3. İsterseniz **Hakkında** metni ekleyin veya **Fotoğraf ekle**'ye dokunup **Fotoğraflardan seç** ya da **Dosyalardan seç**'i seçin. **Web’de resim bul**, aramanızı ve IP adresinizi DuckDuckGo'ya ve görsel barındıran sitelere gönderir; bundan kaçınmak için cihazınızdan bir görsel seçin. Ayarlamak için **Fotoğrafı değiştir** veya **Fotoğrafı kaldır**'ı kullanın.
4. **Kayıt ol**'a dokunun, ardından White Noise **Kimlik oluşturuluyor**, **Yükleniyor…** ve **Profil yayınlanıyor…** gösterirken bekleyin.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="Kayıt Ol formunda Fotoğraf Ekle, “Scarlet Penguin” yazılı bir Ad alanı ve İsim öner düğmesi görünüyor." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise rastgele bir ad önerir. Bunu kullanabilir veya istediğiniz herhangi bir adı yazabilirsiniz. Hangisini seçerseniz insanların göreceği ad o olur. Büyütmek için görseli seçin.</figcaption></figure>

Kimlik oluşturma durursa bağlantınızı kontrol edin ve **Kayıt ol**'a yeniden dokunun. Kimliğiniz oluşturulduysa ancak fotoğraf yükleme veya profil yayımlama yarıda kaldıysa aynı kimliği koruyan **Tekrar dene**'ye dokunun. Kimliği koruyan **Bu değişiklikler olmadan devam et**'i de seçebilirsiniz; profilinizi daha sonra [Profiller](/docs/using/profiles/android) bölümünden düzenleyin.

## Var olan bir kimlikle giriş yapın

Şifreli bir yedek için önce [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü izleyin.

Bir Nostr kimliğinin iki anahtarı vardır: açık anahtarınız (npub) insanlarla paylaştığınız adrestir, özel anahtarınız (nsec) ise giriş yapmanızı sağlar. nsec'inizi gizli tutun, çünkü ona sahip olan herkes sizin yerinize hareket edebilir.

1. Özel anahtar formunu açmak için karşılama ekranında **Giriş yap**, yeni kurulumda ise **Mevcut hesabı kullan** düğmesine dokunun.
2. nsec'inizi **Özel anahtarı girin** alanına yapıştırın veya yazın. Bunun yerine taramak için **QR kodu tara**'ya dokunun ve kamera erişimine izin verin.
3. **Giriş yap**'a dokunun ve **Giriş yapılıyor…** görünürken bekleyin. White Noise ardından hesabınızın kurulumunu tamamlar. Giriş başarılı olduğunda anahtar alanını ve panoyu temizler.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Boş bir özel anahtar alanı ve QR tarayıcı düğmesi bulunan giriş formu." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Özel anahtar alanı nsec'inizi kabul eder. QR düğmesi tarayıcıyı açar. Büyütmek için görsele dokunun.</figcaption></figure>

**Amber ile giriş yap** yalnızca Amber imzalayıcı uygulaması kuruluysa görünür. Ona dokunun, kimlik isteğini imzalayıcınızda onaylayın (2 adımın 1.si), ardından kimlik kanıtını imzalayın (2 adımın 2.si). Amber girişin iptal edildiğini bildirirse karşılama ekranından yeniden başlayın.

Bu cihazda kayıtlı profilleriniz varsa karşılama ekranı **[profil adı] olarak devam et** seçeneğini ya da **Profil seç**'i sunar.

Diğer cihazlarınızdan biri kayıtlı bir profilin bu cihazla bağlantısını kaldırdıysa karşılama ekranı profili bu cihazdan kaldırmayı önerir. Profili kaldırmak sohbetlerini ve verilerini yalnızca bu cihazdan siler. Diğer cihazlarınız kendi verilerini korur. Oturum açmak için o profilin özel anahtarını girerseniz White Noise önce onayınızı ister ve **Kaldır ve giriş yap** seçeneğini sunar. [Bağlı cihazlar](/docs/using/devices/android#when-this-device-is-unlinked) sayfasına bakın.

### Uzak imzalama uygulamasıyla oturum açın

Uzak imzalama uygulaması özel anahtarınızı bir imzalama uygulamasında veya başka bir cihazda tutar. White Noise her işlem için ondan onay ister. `bunker://` bağlantısı parola gibi çalışır, bu yüzden bağlantıyı gizli tutun. White Noise bağlantıyı göstermez veya saklamaz.

1. Özel anahtar formunda **Uzak imzalama uygulaması kullan** seçeneğine dokunun. Anahtar alanına bir `bunker://` bağlantısı girip **Giriş yap** düğmesine dokunursanız White Noise **Uzak imzalama uygulaması** ekranını bu bağlantıyla açar.
2. İmzalama uygulamanızdaki bağlantıyı yapıştırmak veya taramak için **Bunker bağlantısı kullan** seçeneğini belirleyin ve **Devam edin** düğmesine dokunun. İmzalama uygulamanızın bu ekrandaki kodu taraması için **Bağlantı kodu göster** seçeneğini de kullanabilirsiniz. Bağlantı kodu, `relay.nsec.app` ve `nos.lol` röleleri üzerinden imzalama uygulamanıza ulaşır.
3. **Bu imza uygulamasını etkinleştir** ekranında White Noise’un imzalama uygulamasından isteyeceği izinleri inceleyin. Her birini görmek için **Tüm izinleri göster** seçeneğine dokunun. Bu izinlerin hepsi gereklidir ve her birini yine imzalama uygulamanız onaylar. **Onayla bağlantı kur** düğmesine dokunun.
4. İsteği imzalama uygulamanızda onaylayın. Bunker bağlantısıyla White Noise **İmzalama uygulamanıza bağlanmak...** mesajını gösterir. Bu işlem 90 saniyeye kadar sürebilir. Bağlantı kodu kullanıyorsanız **İmzalama uygulaması ile tarayın** altında gösterilen kodu tarayın veya **Kopya bağlantı kodu** seçeneğine dokunup kodu imzalama uygulamanıza yapıştırın. White Noise kopyalanan kodu bir dakika sonra panodan siler.
5. White Noise **İmzalama uygulaman ek doğrulama istiyor** mesajını gösterirse **Açık onay sayfası** düğmesine dokunun, işlemi tarayıcınızda bitirin, ardından **Bitirdim.** düğmesine dokunun.

**Beklenen sonuç:** White Noise **Oturum açılıyor…** mesajını gösterir, ardından hesap kurulumuna geçer.

İmzalama uygulamanız isteği reddederse, zamanında yanıt vermezse veya erişilemiyorsa **Tekrar dene.** düğmesine dokunun. İmzalama uygulaması farklı bir hesap adına yanıt verirse, White Noise’un istediği işlemi yapamazsa veya bağlantıyı sonlandırırsa hiçbir şey kaydedilmez. **Yeniden başla .** düğmesine dokunup eşleştirmeyi tekrarlayın.

Giriş mesajları ve yapılacaklar:

- **Bu bir genel anahtar. Giriş yapmak için gizli anahtarınızı (nsec) girin.** npub'u nsec'inizle değiştirin.
- **Bu geçerli bir nsec veya npub anahtarına benzemiyor.** Yazım hatası veya eksik karakter olup olmadığını kontrol edin.
- **Bu anahtarla giriş yapılamadı. Kontrol edip tekrar deneyin.** Bu mesaj, bu ekranın içe aktaramadığı, `ncryptsec1` ile başlayan şifreli bir anahtar için de görünür.
- **Hesap kurulumu tamamlanmadı. Sürdürmek için yeniden Giriş yap'a dokunun.** veya **Hesap kurulumu hâlâ tamamlanıyor. Bitirmek için yeniden Giriş yap'a dokunun.** **Giriş yap**'a yeniden dokunun.
- **Beklenmeyen hesap durumu, bu yüzden giriş durduruldu. Hiçbir şey değiştirilmedi.** [Erişim sorunları](/docs/troubleshooting/access) sayfasına bakın.

Bağlantı yoksa White Noise **İnternet bağlantısı yok** der ve yeniden bağlanıp tekrar denemenizi ister.

## Hesap kurulumunu tamamlayın

Giriş yaptıktan sonra **Hesap kurulumu** açılırsa White Noise hesabınızı aşamalar hâlinde kontrol ediyordur. İlerleme çubuğu geçerli aşamayı gösterir, sayfa ise her seferinde tek bir karar gösterir. Kontroller profilinizi, takip listenizi, okuma ve yazma rölelerini, gelen kutusu rölelerini, cihaz kullanımını ve mesajlaşma anahtarlarını kapsar. **Hesabınız kontrol ediliyor…**, geçerli aşamayı (**Aşama X / Y**) ve kaç aşamanın tamamlandığını görürsünüz. Bazı kontroller daha uzun sürer. Her kontrolü **Kurulum kontrolleri** altında görmek için **Ayrıntılar**'a dokunun; durum olarak **Bekleniyor**, **Kontrol ediliyor**, **Hazır**, **İlgilenmeniz gerekiyor**, **Tekrar dene**, **İmza uygulaması bekleniyor** veya **Atlandı** gibi bir ifade görünür. **Diğer seçenekler** daha fazla eylemi listeler.

Bir röle kararı görünürse **Önerilen değişiklikleri inceleyin**'e veya **Röleleri düzenle**'ye dokunun, ardından önerilen okuma ve yazma listelerini inceleyin. Öneriler mevcut röle kayıtlarını korur; özel bir liste ise dışarıda bıraktığınız kayıtları kaldırır. Değişiklikler diğer Nostr uygulamalarınızı etkileyebilir; bu yüzden **Değişiklikleri kaydet**'i seçmeden önce listeleri gözden geçirin. Yayımlamak istemiyorsanız **Öneriyi kaldır**'ı seçin. Bazı röleler kullanılamıyorsa **Kullanılamayan röleleri kaldır** seçeneği bunları listeden çıkarır. Kaydedene kadar hiçbir şey yayımlanmaz.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Hesap kurulumu 6 aşamanın 3.sü, Okuma ve yazma röleleri, örnek röle listeleri, Kaydet ve Öneriyi kaldır ile." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Önerilen okuma ve yazma rölelerini inceleyin, ardından kaydedin veya değişikliklerinizi kaldırın. Büyütmek için görsele dokunun.</figcaption></figure>

Bir profil kararı (**Profil eklensin mi?**) **Profili düzenle** veya **Profil olmadan devam et** seçeneğini sunar. Profil eklemek, profilinizi diğer Nostr uygulamalarında da günceller.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Hesap kurulumu 6 aşamanın 1.si, Profil, Profil olmadan devam et ve Profili düzenle ile." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Hesap kurulumu bir profil eklemek isteyip istemediğinizi sorar. Eklemeden devam edebilir, sonra ekleyebilirsiniz. Büyütmek için görsele dokunun.</figcaption></figure>

Sırada **Bu cihazdaki sohbetler** gelir. White Noise, bu hesapta daha önce başka bir cihazda veya başka bir uygulamada oturum açtığınıza dair bir iz bulup bulmadığını bildirir. Böyle bir iz bulduysa oturum açtıktan sonra diğer cihazlarınızdaki sohbetleri almak için bu cihazı bağlayabilirsiniz. [Bağlı cihazlar](/docs/using/devices/android) sayfasına bakın. Denetimi tamamlayamadıysa başka bir uygulamadaki sohbetlerin burada kendiliğinden görünmeyeceğini bildirir. Devam etmek için anladığınızı onaylayın.


<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Hesap kurulumu 6 aşamanın 5.si, Bu cihazdaki sohbetler, diğer uygulamadaki sohbetlerin orada kaldığını açıklıyor; onaylayıp devam etmek veya Ayrıntılar'ı görmek için düğmeler var." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">2026.11.17 sürümünden görünüm: kurulum başka bir uygulamadaki sohbetlerin kendiliğinden görünmeyeceğini belirtir; 2026.12.18 sürümünde bu cihazı daha sonra bağlayabilirsiniz. Büyütmek için görsele dokunun.</figcaption></figure>

Bir röleye ulaşılamıyorsa veya bir imzalayıcı gerekiyorsa **Başka bir keşif rölesi dene**'yi veya **İmza uygulamasını yeniden bağla**'yı seçin. Kurulum durursa **Kontrollere devam et**'e dokunun. Durdurmak için **Kurulumu iptal et**'i seçin.

Tüm kontroller hazır olduğunda White Noise **Sohbetleriniz açılıyor…** gösterir; bekliyorsa **Sohbetleri aç**'a dokunun. Erken ayrılmak için **Daha sonra tamamla**'yı seçin: ilerlemeniz kaydedilir ve bitirmek için bu hesabı yeniden seçersiniz. Daha önce yayımlanan her şey rölelerde kalır.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Sohbetleriniz açılıyor mesajı ve Sohbetleri aç düğmesi." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">Altı aşamanın tamamından sonra kurulum sohbetlerinizi açar. Büyütmek için görsele dokunun.</figcaption></figure>

White Noise hesabı başka bir cihazda bulduysa kurulumdan sonra **Bu cihaz bağlansın mı?** diye sorar. [Yeni bir cihaz bağlayın](/docs/using/devices/android#link-a-new-device) bölümüne bakın.

## Tanılama verilerini paylaşıp paylaşmayacağınızı seçin

White Noise’u kullanmaya başladıktan sonra sohbet listesinde **Hataları daha hızlı düzeltmemize yardım edin** görünür. **White Noise’u İyileştirmeye Yardım Et** ekranını açmak için **İncele ve paylaş** düğmesine dokunun. İki paylaşım anahtarı da başlangıçta kapalıdır:

- **Kullanım verilerini paylaş**: hangi özelliklerin kullanıldığı ve ne kadar hızlı yanıt verdiği.
- **Tanılama günlüklerini paylaş**: teslim sorunlarını gidermeye yardımcı olan gönderme, alma ve eşitleme kayıtları.

Onay düğmesi yoktur. Sayfayı kapatmak seçiminizi kaydeder; seçim yapmadan kapatırsanız ikisi de kapalı olarak kaydedilir. Yeni bir kurulumda White Noise, siz yanıtlayana kadar yerel tanılama günlüklerini yüklemeden en fazla 24 saat saklar ve **Tanılama günlüklerini paylaş** seçeneğini açmak cihazda zaten bulunan uygun günlükleri yükleyebilir (bkz. [White Noise ilk kez sorduğunda](/docs/settings/android/diagnostics#when-white-noise-first-asks)). Bunu daha sonra **Ayarlar** > **Gizlilik ve güvenlik** > **Tanılama ve iyileştirmeler** bölümünden değiştirebilirsiniz; [Gizlilik](/docs/using/privacy/android#diagnostics) sayfasına bakın.

## Yarım kalmış bir kurulumu kurtarın

White Noise iki kurtarma seçeneği sunar ve hiçbiri önceki görüşme geçmişini geri yüklemez.

- **Kurtar**, önceki bir giriş yarıda kaldığında **Bu hesap kurtarılsın mı?** isteminde görünür. Kurtarmak, yarım kalmış kurulumu temizler ve yeniden giriş yapmayı dener. Daha önce yayımlanmış davet anahtarları rölelerde kalabilir. **İptal** istemi kapatır ve hiçbir şeyi değiştirmez.
- **Kurulumu kurtar**, kurulumunun onarılması gereken kayıtlı bir profilde **Oturum açma kurulumu kurtarılsın mı?** altında görünür. O profilin oturumunu kapatır ve bitmemiş kurulumu temizler; bu yüzden profilin özel anahtarıyla yeniden kendiniz giriş yapmanız gerekir. Rölelere daha önce yayımlanan her şey orada kalır ve yeni hiçbir şey yayımlanmaz. White Noise ardından **Kurulum temizlendi. Bu profilin özel anahtarıyla yeniden oturum açın.** der.

Beklenmeyen bir hesap durumu yüzünden giriş durursa White Noise hiçbir şeyin değiştirilmediğini söyler. Daha fazla yardım için [Erişim sorunları](/docs/troubleshooting/access) sayfasına bakın.

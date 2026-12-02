# Hesabınızı yedekleyin ve kurtarın

Bir hesabı kaldırmadan, bir kasayı silmeden veya başka bir bilgisayara geçmeden önce her kimliği yedekleyin. Kasa parolanız, bir kimlik dışa aktarımı ve Linux ayar yedeği farklı şeyleri korur.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Her yedeğin neyi kapsadığını bilin

### Yerel kimlik dışa aktarımı

Yerel bir hesabın özel anahtarı, nsec olarak veya şifreli `ncryptsec` dışa aktarımı olarak, aynı Nostr kimliğiyle giriş yapmanızı sağlar. Bu cihazın mesaj geçmişini, MLS grup durumunu, kuyruktaki gönderimleri veya medya önbelleğini geri yüklemez.

### Uzak imzalayıcı yedeği

Uzak imzalayıcının kendi yedeği, kurtarma yordamına göre o imzalayıcının yönettiği kimliği korur. White Noise'un cihaza özgü görüşme durumunu geri yüklemez.

### Depolama ayarları yedeği

Storage'ın (Depolama) `.wnbk` yedeği şunları içerir:

- Ayarlar ve taslaklar.
- Özel takma adlar ve engellenme durumu.
- Gizlenen mesaj kimlikleri.
- Özel emojiler ve kullanıcı temaları.

Hesap özel anahtarlarını, MLS durumunu, mesaj geçmişini, çevrimdışı gönderim kuyruğunu veya kasaya bağlı medya/çıkartma/GIF depolarını geri yüklemez.

Depolama satırının adı **Back up everything** (Her şeyi yedekle) olsa da uygulaması bir ayar yedeğidir; tüm kasanın veya hesabın yedeği değildir. Yalnızca bir `.wnbk` dosyası kaydettikten sonra özgün kurulumu silmeyin.

### Kasa parolası

Kasa parolanız bu cihazın şifreli kasasının kilidini açar. Kasa ve ilgili uygulama verileri olmadan kurtarma sağlamaz.

Bir anahtar, görüşmelerinizi kurtarmadan kimliğinizi kurtarabilir. Nelerin kurtarıldığını öğrenene kadar eski cihazı ve uygulama verilerini saklayın. Bu rehberler doğrulanmış bir tam durum taşıması veya platformlar arası görüşme geri yüklemesi sunmaz. Yerel grup durumu kaybolursa eski geçmişin geri geleceğini varsaymak yerine bir grup yöneticisine yeni bir davet hakkında sorun.

## Yerel bir kimliği dışa aktarın

> **Dışa aktarmadan önce:** nsec'inize sahip olan herkes sizin yerinize hareket edebilir. Şifreli bir anahtar dışa aktarımına ve parolasına sahip olan herkes de aynısını yapabilir. Güvenilir bir depolama kullanın ve parolayı dışa aktarımdan ayrı tutun.

1. Yedeklemek istediğiniz hesaba geçin.
2. **Settings > Keys & identity > Security** (Ayarlar > Anahtarlar ve kimlik > Güvenlik) yolunu açın.
3. **Export encrypted key (ncryptsec)** (Şifreli anahtarı dışa aktar) altında **Export** (Dışa aktar), ardından **Confirm** (Onayla) seçeneğini seçin.
4. Bu dışa aktarım için benzersiz bir parola girin. Cihaz kasa parolası olması gerekmez.
5. **Export key** (Anahtarı dışa aktar) seçeneğini seçin.
6. Ortaya çıkan şifreli anahtarı saklamak için **Save file** (Dosyayı kaydet) veya **Copy** (Kopyala) seçeneğini kullanın, ardından iletişim kutusunu **Done** (Bitti) ile kapatın.

Seçtiğiniz hedefin değerin tamamını kaydettiğini kontrol edin. Her yerel hesap için tekrarlayın; etkin hesabı dışa aktarmak diğerlerini yedeklemez.

**Reveal private key (nsec)** (Özel anahtarı göster) seçeneği **Reveal** (Göster), ardından **Confirm reveal** (Göstermeyi onayla), sonra **Show/Hide** (Göster/Gizle) ve **Copy** sunar. Bunu yalnızca ham özel anahtara ihtiyaç duyduğunuzda kullanın ve doğrudan güvenilir bir parola yöneticisine koyun. Ekran görüntülerinden, sohbet mesajlarından ve çevrimiçi anahtar dönüştürücülerden kaçının.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Hiçbir anahtar gösterilmeden Change vault password, Export encrypted key ve Reveal private key denetimleri." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Şifreli bir kimliği ayar yedeğinden ayrı olarak dışa aktarın. Hiçbir özel anahtar görüntülenmez. Büyütmek için görsele dokunun.</figcaption></figure>

### Şifreli bir kimlik dışa aktarımını içe aktarma

Linux'taki **I have an nsec** (Bir nsec'im var) giriş formunda, NIP-49 `ncryptsec` dışa aktarımının şifresini çözmek için bir parola alanı yoktur. **Import backup** (Yedeği içe aktar), şifreli kimlik anahtarları için değil, `.wnbk` ayar yedekleri içindir.

Özgün hesabı veya uygulama verilerini silmeden önce NIP-49 dışa aktarımının şifresini yerel olarak çözmek için güvenilir bir yöntem edinin ve doğru nsec'i kurtarabildiğinizi doğrulayın. Bu yöntemi seçmek için yardıma ihtiyacınız olursa çalışma zamanı veya uygulama geliştiricilerine sorun. Kurtarma doğrulanana kadar özgün kurulumu saklayın; anahtarı ve parolayı bir web sitesine yüklemeyin.

Kurtarılan bir nsec ile giriş yapmak için [White Noise'u kurun ve ayarlayın](/docs/get-started/install/linux) sayfasını izleyin. Bu, kimliğe giriş yapar; eski mesaj veritabanının geri yüklenmiş bir kopyasına değil.

### Uzak imzalayıcı hesapları

Linux, uzak imzalayıcının yönettiği kimliğin özel anahtarını gösteremez veya dışa aktaramaz. Anahtarı imzalayıcının kendisinde yedekleyin. Kurtarma yönergelerini elinizin altında tutun, gerektiğinde **Connect with a bunker link** (Bunker bağlantısıyla bağlan) veya **Pair with a remote signer** (Uzak imzalayıcıyla eşleştir) ile yeniden bağlanın. Bir ayar yedeği imzalayıcı yedeği değildir ve bir imzalayıcıyı yeniden bağlamak mesaj geçmişini geri yüklemek değildir.

## Bir ayar yedeği oluşturun

1. **Settings > Storage** (Ayarlar > Depolama) yolunu açın.
2. **Back up everything** altında **Create backup...** (Yedek oluştur...) seçeneğini seçin.
3. Yedek için bir parola seçin, ardından **Create backup** seçeneğini seçin.
4. Kaydetme penceresini tamamlayın. Varsayılan dosya adı `whitenoise-backup.wnbk`'dir.

Uygulama dosya yazıldıktan sonra **Backup created.** (Yedek oluşturuldu.) bildirir ve **Last backup** (Son yedek) alanını günceller. İptal edilen bir kayıt, kaydedilmiş bir yedek değildir. Bu parolayı saklayın: kasa parolası da bir kimlik anahtarı parolası da, aynı değeri bilerek kullanmadıysanız dosyayı açmaz.

## Bir ayar yedeğini içe aktarın

> **İçe aktarmadan önce:** Yedek, taslaklar ve yerel tercihler dahil içerdiği ayarların ve dosyaların yerini alır. Önce hedef kurulumdan ihtiyacınız olan her şeyi kaydedin. Hesapları birleştirmez veya anahtarları ve görüşmeleri geri yüklemez.

1. **Settings > Storage** yolunu açın.
2. **Import...** (İçe aktar...) seçeneğini, ardından **Confirm import** (İçe aktarmayı onayla) seçeneğini seçin.
3. `.wnbk` dosyasını seçin.
4. O dosya oluşturulurken seçilen parolayı girin ve **Import backup** seçeneğini seçin.
5. **Backup imported: … files restored.** (Yedek içe aktarıldı: … dosya geri yüklendi.) mesajını okuyun ve ihtiyacınız olan ayarları kontrol edin.

Giriş ekranı da aynı ayar biçimi için **Import backup** sunar. Dosya açılamıyorsa doğru dosyayı ve parolayı seçtiğinizi kontrol edin. Başarılı bir içe aktarma bir dosya sayısı bildirir; istenen her ayarın geri yüklendiğinin kanıtı değildir.

## Parola kaybı, oturumu kapatma ve hesap kaldırma

Bildiğiniz bir kasa parolasını **Keys & identity > Security > Change vault password** (Anahtarlar ve kimlik > Güvenlik > Kasa parolasını değiştir) altında değiştirebilirsiniz. Geçerli parolayı, yeni bir parolayı ve onayını girin, ardından **Change password** (Parolayı değiştir) seçeneğini seçin. Bu, daha önce dışa aktarılmış anahtarların veya `.wnbk` dosyalarının parolalarını değiştirmez.

Profilinizdeki **Sign out** (Oturumu kapat), bu hesabın anahtarlarını cihaz kasasında tutar; böylece hesaplar ekranından yeniden giriş yapabilirsiniz. Uzak imzalayıcı kullanan hesaplarda White Noise kayıtlı imzalayıcı oturumunu kaldırır ve imzalayıcıdaki oturumu kapatmayı dener. Yeniden bağlanabilmek için imzalayıcıya erişiminizi koruyun.

> **Bir hesabı kaldırmadan önce:** Hesap satırındaki çöp kutusu düğmesi, hesabın anahtarlarını ve yerel sohbetlerini bu cihazdan kalıcı olarak siler. Gruplara hesabın ayrıldığını bildirmez. Önce kimliği yedekleyin; bir anahtar yedeği, yerel görüşme durumunun kaybını geri almaz.

Hesabın yanındaki çöp kutusu düğmesi **Remove this account?** (Bu hesap kaldırılsın mı?) sorusunu açar. **Remove** (Kaldır) ile onaylayın. Hesabın yerel verilerini tutmak istiyorsanız bunun yerine **Sign out** kullanın.

> **Bir kasayı silmeden önce:** Parola ekranındaki **Delete this vault** (Bu kasayı sil), parola kurtarma değil, yıkıcı bir sıfırlamadır. Kasayı ve ona bağlı kuyruğu, medya önbelleğini, çıkartmaları ve kayıtlı GIF verilerini kaldırır. Bir `.wnbk` yedeği bu gizli bilgilerin yerini tutmaz. Onları koruyan bir parola kurtarma yöntemi yoktur.

Yanlış parola hatası aldığınızda **Confirm: delete this vault** (Onayla: bu kasayı sil) seçeneğini kullanmayın. Parolayı kaybettiyseniz herhangi bir şeyi sıfırlamadan önce mevcut uygulama verilerini koruyun ve ayrı kimlik veya imzalayıcı yedeklerinizi kontrol edin. Sorunu tanımlama konusunda yardım için [Erişim sorunları](/docs/troubleshooting/access) sayfasına bakın.

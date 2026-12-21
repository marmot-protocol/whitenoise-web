# Hesabınızı yedekleyin ve kurtarın

Bir hesabı cihazdan silmeden, kasayı silmeden, White Noise'u kaldırmadan veya başka bir bilgisayara geçmeden önce her kimliğinizi yedekleyin. Kasa parolası, dışa aktarılan kimlik ve ayar yedeği farklı verileri korur.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Her yedeğin neyi kapsadığını bilin

### Yerel kimlik dışa aktarımı

Bir yerel hesabın gizli anahtarı, ister nsec ister şifreli `ncryptsec` olarak saklansın, aynı Nostr kimliğiyle oturum açmanızı sağlar. Bu cihazın mesaj geçmişini, MLS grup durumunu, bekleyen gönderilerini veya medya önbelleğini geri yüklemez.

### Uzak imzalayıcı yedeği

Uzak imzalayıcının kendi yedeği, kurtarma yordamına göre o imzalayıcının yönettiği kimliği korur. White Noise'un cihaza özgü görüşme durumunu geri yüklemez.

<a id="storage-settings-backup"></a>

### Ayar yedeği

`.wnbk` ayar yedeği şunları içerir:

- Ayarlar ve taslaklar.
- Özel takma adlar ve engellenme durumu.
- Gizlenen mesaj kimlikleri.
- Özel emojiler ve kullanıcı temaları.

Ayar yedeği hesapların gizli anahtarlarını, MLS durumunu, mesaj geçmişini, çevrimdışı gönderim kuyruğunu, özel kişi notlarını ve fotoğraflarını ya da kasaya bağlı medya, çıkartma ve GIF depolarını geri yüklemez. Elinizde yalnızca `.wnbk` dosyası varsa asıl kurulumu silmeyin.

### Kasa parolası

Kasa parolanız bu cihazın şifreli kasasının kilidini açar. Kasa ve ilgili uygulama verileri olmadan kurtarma sağlamaz.

Anahtarınız kimliğinizi geri getirebilir, sohbetlerinizi geri getirmeyebilir. Nelerin kurtarıldığını doğrulayana kadar eski cihazı ve uygulama verilerini saklayın. Bu kılavuzlarda tüm verilerin taşınması veya sohbetlerin başka bir platformda geri yüklenmesi için doğrulanmış bir yöntem yoktur. Yerel grup durumu kaybolduysa grup yöneticisinden yeni bir davet isteyin. Eski geçmişin geri gelmesini beklemeyin.

## Windows'ta uygulamayı kaldırmadan veya yeniden kurmadan önce

> **Windows'ta kaldırmadan veya yükleyiciyi yeniden çalıştırmadan önce:** İki işlem de o bilgisayardaki cihaz kasasını, yerel hesap anahtarlarını, sohbetleri ve ayarları siler. Windows, yükleyicinin `%LOCALAPPDATA%\WhiteNoise` klasörünü ve `%LOCALAPPDATA%\whitenoise` veri klasörünü aynı klasör olarak görür. İki işlem de bu klasörü temizler. Bu durum, taşınabilir ZIP'i kullandıktan sonra da geçerlidir. Önce her yerel hesabın kimliğini dışa aktarın ve isterseniz ayarları yedekleyin. Dosyaları bu klasörün dışında saklayın.

Windows'ta White Noise'u güncellemek için [White Noise'u güncel tutun](/docs/get-started/install/linux#keep-white-noise-up-to-date) bölümündeki uygulama güncelleyicisini kullanın. Yükleyiciyi yeniden çalıştırmak güncelleme değildir.

## Yerel bir kimliği dışa aktarın

> **Dışa aktarmadan önce:** nsec'inize sahip olan herkes sizin adınıza işlem yapabilir. Şifreli bir anahtar dışa aktarımına ve parolasına sahip olan herkes de aynısını yapabilir. Güvenilir bir depolama kullanın ve parolayı dışa aktarımdan ayrı tutun.

1. Yedeklemek istediğiniz hesaba geçin.
2. **Settings > Account & devices** yolunu açın.
3. **Device vault** altında **Export encrypted key (ncryptsec)** satırını bulup **Export** düğmesini seçin.
4. **Back up your key** ekranında bu dışa aktarma için benzersiz bir parola belirleyip **PASSWORD** ve **CONFIRM PASSWORD** alanlarına girin. Cihaz kasası parolasıyla aynı olması gerekmez.
5. **Export key** (Anahtarı dışa aktar) seçeneğini seçin.
6. Ortaya çıkan şifreli anahtarı saklamak için **Save file** (Dosyayı kaydet) veya **Copy** (Kopyala) seçeneğini kullanın, ardından iletişim kutusunu **Done** (Bitti) ile kapatın.

Seçtiğiniz hedefin değerin tamamını kaydettiğini kontrol edin. Her yerel hesap için tekrarlayın; etkin hesabı dışa aktarmak diğerlerini yedeklemez.

**Security actions** altındaki **Reveal secret key (nsec)** satırında önce **Reveal**, ardından **Confirm reveal** görünür. Sonra **Show/Hide** ve **Copy** seçenekleri kullanılabilir. Yalnızca ham gizli anahtara ihtiyacınız varsa bu işlemi kullanın ve anahtarı doğrudan güvendiğiniz bir parola yöneticisine ekleyin. Ekran görüntüsü almayın, sohbet mesajıyla göndermeyin ve çevrimiçi anahtar dönüştürücülere yüklemeyin.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Önceki sürümde hiçbir anahtar gösterilmeden Change vault password, Export encrypted key ve Reveal private key seçenekleri." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Önceki bir sürümün anahtar denetimleri. Güncel sürümde bunlar Settings > Account &amp; devices altında bulunur (Reveal secret key (nsec) olarak yeniden adlandırılmıştır). Gizli anahtar gösterilmez. Büyütmek için görseli seçin.</figcaption></figure>

### Şifreli bir kimlik dışa aktarımını içe aktarma

**Import a secret key (nsec)** oturum açma formunda NIP-49 `ncryptsec` dışa aktarımının şifresini çözmek için parola alanı yoktur. **Import settings backup** yalnızca `.wnbk` ayar yedeklerini içe aktarır.

Asıl hesabı veya uygulama verilerini silmeden önce NIP-49 dışa aktarımının şifresini çözmek için güvenilir bir yerel yöntem bulun ve doğru nsec anahtarını kurtarabildiğinizi doğrulayın. Kurtarmayı doğrulayana kadar asıl kurulumu saklayın. Anahtarı ve parolayı bir web sitesine yüklemeyin.

Kurtarılan bir nsec ile giriş yapmak için [White Noise'u kurun ve ayarlayın](/docs/get-started/install/linux) sayfasını izleyin. Böylece eski mesaj veritabanının geri yüklenmiş bir kopyasına değil, kimliğe giriş yaparsınız.

### Uzak imzalayıcı hesapları

White Noise, uzak imzalayıcının gizli kimlik anahtarını gösteremez veya dışa aktaramaz. Anahtarı imzalayıcının içinde yedekleyin ve kurtarma talimatlarını el altında tutun. Gerektiğinde **Connect with a bunker link** veya **Pair with a remote signer** ile yeniden bağlayın. Ayar yedeği imzalayıcıyı yedeklemez. İmzalayıcıyı yeniden bağlamak mesaj geçmişini geri getirmez.

## Başka bir cihazı bağlayın

İhtiyacınız olan sohbetler yeni bilgisayarınızda görünene kadar eski bilgisayarınızı ve kimlik yedeğinizi saklayın. Bu kılavuzlar için cihaz bağlama test edilmedi. Bazı sohbetlerde bir yöneticinin bağlı cihazlara izin vermesi gerekir. Eski mesajların gelmesi zaman alabilir.

1. Her iki bilgisayarda da aynı hesapla oturum açın. Yeni bilgisayarda **Settings > Account & devices > Linked devices** yolunu açın. **Link to another device**, ardından **Start linking** seçeneğini seçin.
2. Sohbetlerinizin bulunduğu bilgisayarda **Your devices** üzerindeki isteği açın. İstek görünmediyse **Add a new device**, ardından **Check now** seçeneğini seçin.
3. İki bilgisayardaki numaralandırılmış yedi emojiyi karşılaştırın. Yalnızca tüm emojiler aynı sırada eşleşiyorsa **They match** düğmesine tıklayın.
4. Sohbetlerinizin bulunduğu bilgisayarda **Add to all chats** ve **Bring chat history** varsayılan olarak açıktır. Cihaz bağlantısını onaylamadan önce iki seçeneği de gözden geçirin. Ardından yeni bilgisayarda **Open chats** düğmesini seçip hangi sohbetlerin geldiğini kontrol edin.

## Bir ayar yedeği oluşturun

1. **Settings > Privacy & storage** yolunu açın.
2. **Encrypted backups** altında **Back up local data** satırını bulun ve **Create backup...** seçeneğini seçin.
3. Yedek için bir parola belirleyin, parolayı yeniden girin ve **Create backup** düğmesini seçin.
4. Kaydetme penceresini tamamlayın. Varsayılan dosya adı `whitenoise-backup.wnbk`'dir.

Uygulama dosya yazıldıktan sonra **Backup created.** (Yedek oluşturuldu.) bildirir ve **Last backup** (Son yedek) alanını günceller. Kaydetmeyi iptal ederseniz yedek kaydedilmez. Bu parolayı saklayın: kasa parolası da bir kimlik anahtarı parolası da, aynı değeri bilerek kullanmadıysanız dosyayı açmaz.

## Bir ayar yedeğini içe aktarın

> **İçe aktarmadan önce:** Yedek, bu cihazdaki ayarların, taslakların, özel emojilerin ve temaların üzerine yazar. Hedef kurulumda ihtiyacınız olanları önce kaydedin. Yedek hesapları birleştirmez. Anahtarları ve görüşmeleri geri yüklemez.

1. **Settings > Privacy & storage** yolunu açın.
2. **Import a backup** altında **Import...**, ardından **Confirm import** düğmesini seçin.
3. `.wnbk` dosyasını seçin.
4. O dosya oluşturulurken seçilen parolayı girin ve **Import backup** seçeneğini seçin.
5. **Backup imported: … files restored.** (Yedek içe aktarıldı: … dosya geri yüklendi.) mesajını okuyun ve ihtiyacınız olan ayarları kontrol edin.

Hesap ekranındaki **Import settings backup** da aynı biçimi kullanır. Dosya açılmazsa doğru dosyayı ve parolayı seçtiğinizi kontrol edin. Başarılı içe aktarma sonunda dosya sayısı gösterilir. İhtiyacınız olan ayarların geri geldiğini ayrıca kontrol edin.

## Parola kaybı, oturumu kapatma ve hesap kaldırma

Bildiğiniz kasa parolasını **Settings > Account & devices > Device vault** yolundan değiştirebilirsiniz. **Change vault password** yanındaki **Change...** seçeneğini seçin. Geçerli parolayı, yeni parolayı ve onayını girin, ardından **Change password** düğmesini seçin. Daha önce dışa aktardığınız anahtarların veya `.wnbk` dosyalarının parolaları değişmez.

> **Oturumu kapatmadan önce:** Oturumu kapatmak bu hesaba ait özel kişi notlarını ve fotoğraflarını cihazdan siler.

Profilinizdeki **Sign out** seçeneği bu hesabın anahtarlarını ve sohbetlerini cihaz kasasında tutar. Daha sonra gizli anahtarı girmeden oturum açabilirsiniz. Hesap uzak imzalayıcı kullanıyorsa yeniden oturum açmak için imzalayıcıyı bağlamanız gerekir.

> **Hesabı silmeden önce:** Profilinizdeki **Sign out and wipe** seçeneği, hesabın anahtarlarını ve sohbetlerini bu cihazdan geri alınamayacak şekilde siler. Bağlı cihaz yoksa bu cihaz önce sohbetlerinden ayrılmaya çalışır. Bağlı cihazlar kendi sohbetlerini korur. Önce kimliğinizi yedekleyin. Anahtar yedeği bu cihazdaki görüşmeleri geri getirmez.

Silme işlemi sırasında **Sign out and wipe your profile?** sorusu çıkar. **Sign out and wipe** düğmesiyle onaylayın. Hesabın sohbetlerini bu cihazda korumak için **Sign out** seçeneğini kullanın.

> **Kasayı silmeden önce:** Parola ekranından kasayı silmek parolayı kurtarmaz; verileri silen bir sıfırlamadır. Bu bilgisayardaki kasada bulunan tüm hesapları hesap erişimi, bekleyen gönderiler, önbelleğe alınmış medya, kayıtlı çıkartmalar ve GIF'lerle birlikte siler. `.wnbk` yedeği bunların yerini tutmaz. Diğer cihazlar, herkese açık profiller ve grup üyelikleri etkilenmez.

Parolanızı unutursanız **Forgot password?** seçeneklerinizi açıklar. **Review local data deletion** kasayı sildiğinizde kaldırılacak verileri listeler. **Keep vault** kasayı olduğu gibi bırakır, **Delete vault** kasayı siler. Parola hatasını gidermek için kasayı silmeyin. Herhangi bir şeyi sıfırlamadan önce mevcut uygulama verilerini saklayın ve ayrı kimlik veya imzalayıcı yedeklerinizi kontrol edin. Sorununuzu nasıl anlatacağınızı öğrenmek için [Erişim sorunları](/docs/troubleshooting/access) bölümüne bakın.

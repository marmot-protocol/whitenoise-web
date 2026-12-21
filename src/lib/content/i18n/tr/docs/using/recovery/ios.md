# Hesabınızı yedekleyin ve kurtarın

Özel anahtarınız (nsec), bu profile yeniden girme yolunuzdur. Oturumu kapatmadan, profili silmeden veya başka bir iPhone'a geçmeden önce yedekleyin.

## Bir anahtar yedeği neyi geri yükler

Bir özel anahtar yedeği kimliğinizi geri yükler: profilinizi ve kendiniz olarak giriş yapma yeteneğinizi. Mesaj geçmişi ve grup şifreleme (MLS) durumu oluşturuldukları cihazda yaşar ve yedeğin dışında kalır. Yalnızca anahtarınızla yeni bir iPhone'a geçerseniz kimliğiniz sizinle taşınır, görüşmeleriniz eski cihazda kalır. Eski cihazda White Noise'ta bu profilin oturumu açıkken sohbetleri taşımak için [yeni iPhone'u eski cihaza bağlayabilirsiniz](/docs/get-started/install/ios#link-this-iphone). Güncelleme gerektiren sohbetler, tüm üyeler White Noise’u güncelledikten sonra açılır. Bağlı bir cihazınız yoksa gruplara yeniden katılmak için üyelerden sizi davet etmelerini isteyin.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Yeni Cihaz Ekle, Başka Bir Cihaza Bağla, İncelenecek Girişler ve Device Group Repair seçeneklerini gösteren Cihazlar ayarları." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Ayarlar &gt; Cihazlar, bağlı cihazları ve tanınmayan girişleri yönetir. Yakalama sırasında hiçbir cihaz bağlanmadı. Büyütmek için görsele dokunun.</figcaption></figure>

## Şifreli yedeği içe aktarma

White Noise, kimlik yedeklerini parolanızla korunan NIP-49 `ncryptsec1` dizeleri olarak dışa aktarır. Mevcut giriş ekranları, bu kılavuzlarda `nsec` olarak gösterilen, şifresi çözülmüş özel anahtarı ister. Bir kimliği veya uygulama verilerini silmeden önce mevcut profilin oturumunu kendi cihazında açık tutun. `ncryptsec1` yedeğini ve parolasını elinizin altında bulundurun. NIP-49 yedeğinin şifresini cihazınızda çözmek için çalışma ortamının veya uygulamanın geliştiricilerinden güvenilir bir yöntem isteyin. Bir şey silmeden önce bu yöntemle `nsec` anahtarınızı alabildiğinizi doğrulayın. Anahtarı ve parolayı güvendiğiniz cihazlarda tutun. Çevrimiçi dönüştürücülerden kaçının ve bunları web sitelerine yüklemeyin.

## Özel anahtarınızı yedekleyin

**Ayarlar > Profil anahtarları**'nı açın. **Özel Anahtarınızı Yedekleyin** altında nasıl yedekleyeceğinizi seçin.

**Parolayla (önerilir)**

1. **Parolayla Yedekle**'ye dokunun.
2. **Şifreli Özel Anahtar** sayfasında bir **Parola** ve **Parolayı Onayla** girin, ardından **Dışa aktar**'a dokunun.
3. Paylaşım sayfası, şifreli yedeğinizle birlikte ncryptsec1 metni olarak açılır. Parola yöneticisi gibi güvenli bir hedef seçin ve kaydı orada tamamlayın.

Beklenen sonuç: ncryptsec1 metni seçtiğiniz yerde saklanır. **Dışa aktar**'a dokunmak metni yalnızca paylaşım sayfasına verir; bu yüzden hedefi açın ve yedeğin ulaştığını kontrol edin. White Noise parolayı asla saklamaz. Parola en az 12 karakter olmalıdır. İki alan birbiriyle eşleşene kadar **Dışa aktar** düğmesi devre dışı kalır. Yazarken yaklaşık bir değerlendirme olarak **Zayıf**, **Orta** veya **Güçlü** göstergesi çıkar. Parolayı güvenli bir yerde, yedekten ayrı tutun. Geri yüklemek için her ikisi de gerekir.

**Parolasız**

> **Uyarı:** **Parolasız Yedekle**, özel anahtarınızı düz metin olarak gösterir ve onu kalıcı olarak güvensiz işlenmiş diye işaretler. Dışa aktarılan anahtara sahip olan herkes profilinizi kullanabilir. Ham nsec'e ihtiyacınız yoksa parolalı yedeği kullanın.

**Parolasız Yedekle**'ye dokunun, ardından **Parolasız Dışa Aktarılsın mı?** sorusunu **Anahtarı Dışa Aktar** ile onaylayın. Paylaşım sayfası nsec'inizle açılır.

Profil anahtarları, **Açık anahtar**'ınızı bir npub olarak gösterir. İnsanlar sizi bulup sizinle bağlantı kurabilsin diye onu paylaşın. **Özel anahtar** satırında **Özel anahtarı göster** ve **Özel Anahtarı Kopyala** vardır. Her biri önce onay ister ve her biri düz metin anahtarı gösterip güvensiz işlenmiş diye işaretler; bu yüzden yalnızca gerektiğinde kullanın. Bir profil özel anahtarını dışa aktaramıyorsa ekran **Bu hesap özel anahtar dışa aktaramaz.** yazar.

## Anahtarınızla giriş yapın

1. **Oturum Aç** ekranında anahtarınızı **Özel anahtar** alanına yapıştırın. nsec ile başlar.
2. **Oturum Aç**'a dokunun.

Uygulama anahtarı geçersiz diye bildirirse anahtarın tamamını kopyaladığınızdan emin olun, ardından yeniden deneyin.

### Kurulum yarıda kesildiyse

Burada iki kurtarma eylemi görünebilir ve farklı çalışırlar:

- **Kimliği Kurtar**, eski bir durumu kapsar: kurulum bitmeden duran önceki bir giriş. O yarım yerel kurulumu kaldırır ve yeniden dener. Başarısız denemeden bir KeyPackage rölelerde yayımlanmış olarak kalabilir.
- **Kurulumu kurtar**, White Noise bir profilin kayıtlı giriş kurulumunu geri yükleyemediğinde **Giriş Kurtarma** ekranında görünür. Profilin oturumunu kapatır ve kurulumunu sıfırlar. Rölelerdeki veriler aynı kalır. Ardından o profil için **Oturum Aç**'a dokunun ve yeni bir kurulum başlatmak için özel anahtarını girin.

**Giriş Kurtarma** ekranında ayrıca **Profili Bu Cihazdan Kaldır** vardır. O profilin kayıtlı anahtarını ve yerel sohbetlerini siler. Yayımlanmış veriler rölelerde kalır; bu yüzden daha sonra yeniden giriş yapmak için özel anahtarınızı saklayın.

## Oturumu kapatın

Ayarlar'da **Oturumu Kapat**'a dokunun. Bu profili ve sohbetlerini bu cihazda tutmak için **Yerel Verileri Sil**'i kapalı bırakın ve **Oturumu Kapat**'a dokunun. Sonrasında profil **Giriş yapmaya hazır** altında görünür ve **Oturum Aç** düğmesi yine de özel anahtarı ister. Farklı bir anahtar kullanmak için **Başka Bir Hesapla Giriş Yap**'a dokunun. **Yerel Verileri Sil**'i açmak bunun yerine bu profilin sohbetlerini ve medyasını, ayrıca gizli anahtarını bu cihazdan siler; bu yüzden önce anahtarınızı yedekleyin. Bu profile bağlı başka cihazlar varsa kendi sohbetlerini korur ve bu cihazın o sohbetlerden çıkarılmasını tamamlar. Diğer sohbetlerden ayrılırsınız. Sohbetlerden ayrılmak bir dakikaya kadar sürebilir. Diğer bağlı cihazlarınızın bu cihazı kendi sohbetlerinden çıkarması yaklaşık 30 saniye sürer. Temizleme bitene kadar White Noise’u açık tutun. **Temizleme Ayrıntıları** görünürse temizliğin bir bölümü tamamlanmamıştır. Ekranda hangi verilerin kalmış olabileceği gösterilir. Diğer cihazlarınıza ulaşılamadıysa bu ekranın **Diğer Cihazlarınız** bölümü bunu belirtir. Bu cihazı onlardan birinde kaldırana kadar o cihazların listesinde kalabilir.

## Bir profili silin

> **Uyarı:** **Profili Sil**, oturumunuzu kapatır ve bu profilin verilerini bu cihazdan kalıcı olarak kaldırır. Kayıtlı bir gizli anahtarla yeniden giriş yapmak yalnızca aynı Nostr kimliğini korur: silinen sohbetler ve medya geri yüklenmez ve gruplara yeniden katılmak için yeni davetlere ihtiyaç duyarsınız. Başkalarının veya bağımsız rölelerin elindeki mesajlar ve profil bilgileri kalabilir.

1. Özel anahtarınızı yedekleyin ve yedeğin kaydedildiğini doğrulayın.
2. Ayarlar'da **Profili Sil**'e dokunun.
3. Nelerin silindiğinin özetini gözden geçirin.
4. **Profil adı** altına profil adını tam olarak yazın, ardından **Profili Sil**'e dokunun. Bu bir dakikaya kadar sürebilir; bu yüzden White Noise'u açık tutun.

Beklenen sonuç: profilin oturumu kapanır ve yerel verileri bu iPhone'dan kaldırılır. **Temizleme Ayrıntıları** görünürse bazı temizlemeler başarısız olmuştur ve nelerin kalmış olabileceğini gösterir.

Bu profile bağlı başka cihazlar varsa uyarıda belirtilir. Diğer cihazlar kendi sohbetlerini korur ve bu cihazı o sohbetlerden çıkarmayı tamamlar.

## Başka bir cihaz bu iPhone'un bağlantısını kaldırırsa

Başka bir cihazınız bu iPhone'u kaldırırsa White Noise **Cihazın Bağlantısı Kaldırıldı** uyarısını gösterir. iPhone'da o profilin oturumu kapanır ve mesajları artık gelmez. **Bu Cihazdan Kaldır** profili ve sohbetlerini iPhone'dan siler. Bunları silmek için o düğmeye dokunun. Yerel kopyayı şimdilik saklamak için **Daha sonra** seçeneğine dokunun.

Daha sonra aynı anahtarla yeniden giriş yaparsanız White Noise **Bağlantısı kaldırılan profil kaldırılsın mı?** diye sorar. Profili kaldırınca sohbetlerin bu cihazdaki kopyası silinir. Devam etmek için **Kaldır ve Giriş Yap** seçeneğine dokunun. Sohbetleri burada görmek isterseniz [bu iPhone'u yeniden bağlayın](/docs/get-started/install/ios#link-this-iphone). Vazgeçmek için **İptal** seçeneğine dokunun.

Her profili ve tüm White Noise verilerini bir kerede kaldırmak için Gizlilik ve güvenlik ayarlarında açıklanan **Uygulama Verilerini Sil**'i kullanın.

## İlgili

- [Gizlilik ve güvenlik ayarları](/docs/using/privacy/ios)

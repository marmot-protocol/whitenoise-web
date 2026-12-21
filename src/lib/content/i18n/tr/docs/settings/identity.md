# Kimlik, anahtarlar ve oturumu kapatma

Profiliniz bir anahtar çiftiyle tanımlanır. İnsanların sizi bulup bağlantı kurabilmesi için **açık anahtarınızı** paylaşın. **Özel anahtarınıza** sahip olan herkes profilinizi kullanabilir ve White Noise onu sizin için kurtaramaz.

Aşağıdaki yöntemler Android ve iOS'u kapsar. Linux'ta kasa parolaları, kimlik anahtarları ve yedekleme sınırları için [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu, hesabı kaldırmak için [Profiliniz](/docs/using/profiles/linux) kılavuzunu kullanın. Bir Linux kasasını kurtarmak için telefon yedekleme yöntemini kullanmayın. macOS için [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/macos) ve [Profiliniz](/docs/using/profiles/macos#sign-out) kılavuzlarına bakın.

> **Önemli:** Özel anahtarınız yalnızca kimliğinizi geri getirir. Bir silme işleminden sonra, aynı anahtarla yeniden oturum açsanız bile geçmiş gruplar, mesajlar ve medya o cihazdan gitmiştir ve gruplara yeniden katılmak için yeni davetlere ihtiyacınız olur. Kurtarma için bkz. [Android](/docs/using/recovery/android) veya [iOS](/docs/using/recovery/ios).

## Şifreli yedeği içe aktarma

White Noise, kimlik yedeklerini parolanızla korunan NIP-49 `ncryptsec1` dizeleri olarak dışa aktarır. Mevcut giriş ekranları, bu kılavuzlarda `nsec` olarak gösterilen, şifresi çözülmüş özel anahtarı ister. Bir kimliği veya uygulama verilerini silmeden önce mevcut profilin oturumunu kendi cihazında açık tutun. `ncryptsec1` yedeğini ve parolasını elinizin altında bulundurun. NIP-49 yedeğinin şifresini cihazınızda çözmek için çalışma ortamının veya uygulamanın geliştiricilerinden güvenilir bir yöntem isteyin. Bir şey silmeden önce bu yöntemle `nsec` anahtarınızı alabildiğinizi doğrulayın. Anahtarı ve parolayı güvendiğiniz cihazlarda tutun. Çevrimiçi dönüştürücülerden kaçının ve bunları web sitelerine yüklemeyin.

## Davet anahtarları

Davet anahtarları, diğer adıyla anahtar paketleri, başkalarının sizi gruplara ekleyebilmesi için rölelerinize yayımlanır. Yeni grup davetleri alabilmek için en az birinin yayımlanmış olması gerekir. Android ve iOS’ta **Geliştirici araçları > Anahtar paketleri** bölümünde yeni anahtar paketi yayımlama düğmesi bulunur (**Yeni Anahtar Paketi Yayınla** / **Yeni Anahtar Paketini Yayınla**). iOS’ta önce **Geliştirici araçları**’nı açın. Android’de bu bölüm **Ayarlar** > **Yardım ve destek** > **Geliştirici Araçları** > **Anahtar paketi yönetimi** altındadır; **Anahtar Paketlerini Yenile** mevcut anahtar paketini değiştirmeden yeniden yayımlar, **Anahtar paketini sil** ise bir silme olayı yayımlar ve o paketi yerel önbellekten temizler. macOS’ta **Geliştirici Araçları > Anahtar paketleri** etkin yuvaları ve aktarıcı olay geçmişini gösterir ve **Yenile** ile rölelerden yeniden sorgulama yapmanızı sağlar. Gruplar kılavuzuna bakın: [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) veya [macOS](/docs/using/groups/macos).

## Android: profil anahtarları

**Ayarlar** > **Profil** > **Profil Anahtarları** yolunu açın. Üstbilgi, profilin **Yerel imzalama** mı yoksa **Harici imzalayıcı** mı kullandığını gösterir. Ayrıca hesap oturumunun çalışıp çalışmadığını, bağlantı durumuyla birlikte gösterir.

- **Açık anahtar**: **Genel anahtarı kopyala** açık anahtarınızı kopyalar.
- **Özel anahtar** (yalnızca yerel imzalama): **Özel anahtarı göster** anahtarı kopyalamadan gösterir, **Özel Anahtarı Kopyala** ise kopyalar. White Noise, önce başka bir şey kopyalamadığınız sürece bu kopyayı yaklaşık 60 saniye sonra panodan temizler; Android temizlemeyi geç yapabilir.
- Amber ile oturum açtıysanız özel anahtarı Amber tutar; bu yüzden yedekleri Amber'da yönetin.

### Özel anahtarı dışa aktarma

1. **Profil Anahtarları** ekranında **İhracat** altında **Şifrelenmiş Özel Anahtarı Dışa Aktar**'a dokunun.
2. Uzun, benzersiz bir şifreyi iki kez girin. Uygulama gücünü gösterir ve şifreli dosyayı açmak için bu şifreye ihtiyacınız olur.
3. Bir dosya kaydetmek için **İhracat**'a ya da kopyalamak veya dışa aktarmak için **Yedeği görüntüle**'ye dokunun. Önizleme 30 saniye sonra veya ekrandan ayrıldığınızda gizlenir.

**nsec dışa aktar**, ham anahtarı korumasız bir düz metin dosyası olarak paylaştığınız veya kaydettiğiniz **Özel Anahtarınızı Güvende Tutun** ekranını açar. Anahtarı seçtiğiniz uygulamaya açar. Şifreli bir yedek veya güvenilir bir parola yöneticisi daha güvenlidir. Dışa aktarma süresi dolarsa Profil Anahtarları'na dönün ve baştan başlayın; hiçbir anahtar verisi yazılmamıştır. Bkz. [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/android).

### Oturumu kapatma

**Oturumu kapat**, **Ayarlar**'ın altında ve Profil Anahtarları'ndaki **Hesap oturumu** altında yer alır.


- **Bu cihazda kalır:** Gruplarınız ve mesaj geçmişiniz korunur, taslaklarınız da öyle. Profil bu cihazda kullanılabilir kalır; böylece hesap seçicisinden yeniden oturum açabilirsiniz.
- **Neler değişir:** Bu hesabın bildirimleri durur ve geçici uygulama verileri temizlenir.
- **Davet anahtarlarını rölelerden kaldır**: Varsayılan olarak açıktır. Oturum kapalıyken yeni grup davetleri almamanız için onları kaldırmayı dener. Yayımlanmış kalmaları için kapatın.

Uygulama bazı davet anahtarlarının hâlâ rölelerde olabileceğini söylerse oturumunuz kapanmıştır, ancak bu anahtarlar hâlâ yayımlanmış olabilir.

### Oturumu kapatıp silme

> **Uyarı:** Bu işlem bu hesabın mesajlarını ve grup şifreleme verilerini kalıcı olarak siler ve oturum açma anahtarını bu cihazdan kaldırır. Yayımlanmış davet anahtarları da rölelerden kaldırılır. Aynı anahtarla yeniden oturum açabilirsiniz, ancak geçmiş gruplar, mesajlar ve medya bu cihazdan gitmiştir. Önce özel anahtarınızı yedekleyin.

1. Özel anahtarınız güvenle yedeklendikten sonra **Profil Anahtarları** içinde **Hesap oturumu** altında **Oturumu kapat & sil**'e dokunun.
2. Onay alanına WIPE yazın, ardından **Sil**'e dokunun.
3. Uygulama gruplarınızdan ayrılır ve davet anahtarlarınızı kaldırır. Ardından yerel verileri siler ve kaç gruptan ayrıldığını ve kaç anahtarın kaldırıldığını bildirir.

Sonuç **Yerel veriler tamamen silinemedi** ise bazı veriler cihazda kalmış olabilir.

## iOS: profil anahtarları

**Ayarlar > Profil anahtarları** yolunu açın. **Açık anahtar** yalnızca npub'unuzu, bir kopyalama düğmesiyle gösterir. **Özel anahtar** altında **Özel anahtarı göster** ve **Özel Anahtarı Kopyala** her biri onay ister, ardından düz metin anahtarı gösterir veya kopyalar. Bunu yapmak anahtarı kalıcı olarak güvensiz işlenmiş olarak işaretler.

**Özel Anahtarınızı Yedekleyin** altında:

- **Parolayla Yedekle**, **Şifreli Özel Anahtar** sayfasını açar. Bir **Parola** ve **Parolayı Onayla** girin, ardından bir ncryptsec1 yedeği paylaşmak için **Dışa aktar**'a dokunun. White Noise parolayı hiçbir zaman saklamaz.
- **Parolasız Yedekle**, **Parolasız Dışa Aktarılsın mı?** sorusunu sorar. Düz metin anahtarı paylaşmak ve kalıcı olarak güvensiz işlenmiş olarak işaretlemek için **Anahtarı Dışa Aktar**'a dokunun.

## iOS: oturumu kapatma ve profili silme

Her iki eylem de ana Ayarlar ekranının altındadır ve etkin profile uygulanır.

- **Oturumu Kapat** bir sayfa açar. **Yerel Verileri Sil** kapalıyken bu profil ve yerel verileri bu cihazda kalır; karşılama ekranındaki **Giriş yapmaya hazır** listesinde yer alan **Oturum Aç** düğmesi yine de özel anahtarını gerektirir. **Başka Bir Hesapla Giriş Yap** farklı bir anahtar kullanır. **Yerel Verileri Sil** açıkken bu profilin sohbetleri, medyası ve gizli anahtarı bu cihazdan silinir ve gruplarınızdan ayrılırsınız; profil adını yazın, ardından **Çıkış Yap ve Verileri Sil**'e dokunun.
- **Profili Sil**, Android'in Oturumu kapat & sil eyleminin iOS karşılığıdır. Oturumunuzu kapatır ve bu profilin sohbetlerini, medyasını, taslaklarını, gizli anahtarını ve yerel ayarlarını bu cihazdan kalıcı olarak kaldırır. Gruplarınızdan ayrılırsınız ve diğer profilleriniz etkilenmez. Onaylamak için profil adını tam olarak yazın. Başarısız olursa ekran Profil silinemedi der.

Sohbetlerden ayrılmak bir dakikaya kadar sürebilir; bu yüzden bitene kadar White Noise'ı açık tutun. **Temizleme Ayrıntıları** görünürse bazı temizlik işlemleri tamamlanmamıştır ve ekran nelerin kaldırıldığını ve nelerin kalmış olabileceğini listeler.

> **Uyarı:** Bir profili sildikten veya yerel verilerini sildikten sonra aynı anahtarla yeniden oturum açmak kimliğinizi korur, ancak geçmiş grupları, mesajları veya medyayı geri getirmez. Yeni grup davetlerine ihtiyacınız olur. Diğer üyelere zaten teslim edilmiş şifreli mesajlar ve bağımsız rölelerde tutulan kopyalar olduğu yerde kalır.

> **Uyarı:** Tüm uygulama verilerini silmeden önce her profilin özel anahtarını yedekleyin ve her şifreli yedek için çalışan bir yerel kurtarma yöntemi olduğunu doğrulayın.

Gizlilik ve güvenlik içindeki **Uygulama Verilerini Sil**, her profili ve tüm yerel verileri iPhone'dan kaldırır. Bkz. [iOS ayarları](/docs/settings/ios).

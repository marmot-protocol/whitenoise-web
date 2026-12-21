# Kimlik, anahtarlar ve oturumu kapatma

Profiliniz bir anahtar çiftiyle tanımlanır. İnsanların sizi bulup bağlantı kurabilmesi için **açık anahtarınızı** paylaşın. **Özel anahtarınıza** sahip olan herkes profilinizi kullanabilir ve White Noise onu sizin için kurtaramaz.

Aşağıdaki yöntemler Android ve iOS'u kapsar. Windows ve Linux'ta kasa parolaları, kimlik anahtarları ve yedekleme sınırları için [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu, oturumu kapatmak veya bir hesabı silmek için [Profiliniz](/docs/using/profiles/linux) kılavuzunu kullanın. Bir Windows veya Linux kasasını kurtarmak için telefon yedekleme yöntemini kullanmayın. macOS için [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/macos) ve [Profiliniz](/docs/using/profiles/macos#sign-out) kılavuzlarına bakın.

> **Önemli:** Özel anahtarınız yalnızca kimliğinizi geri getirir. Bir silme işleminden sonra, aynı anahtarla yeniden oturum açsanız bile geçmiş gruplar, mesajlar ve medya o cihazdan gitmiştir ve gruplara yeniden katılmak için yeni davetlere ihtiyacınız olur. Kurtarma için bkz. [Android](/docs/using/recovery/android) veya [iOS](/docs/using/recovery/ios).

## Şifreli yedeği içe aktarma

White Noise, kimlik yedeklerini parolanızla korunan NIP-49 `ncryptsec1` dizeleri olarak dışa aktarır. Mevcut giriş ekranları, bu kılavuzlarda `nsec` olarak gösterilen, şifresi çözülmüş özel anahtarı ister. Bir kimliği veya uygulama verilerini silmeden önce mevcut profilin oturumunu kendi cihazında açık tutun. `ncryptsec1` yedeğini ve parolasını elinizin altında bulundurun. NIP-49 yedeğinin şifresini cihazınızda çözmek için çalışma ortamının veya uygulamanın geliştiricilerinden güvenilir bir yöntem isteyin. Bir şey silmeden önce bu yöntemle `nsec` anahtarınızı alabildiğinizi doğrulayın. Anahtarı ve parolayı güvendiğiniz cihazlarda tutun. Çevrimiçi dönüştürücülerden kaçının ve bunları web sitelerine yüklemeyin.

## Davet anahtarları

Anahtar paketleri olarak da bilinen davet anahtarları, başkalarının sizi gruplara ekleyebilmesi için rölelerinizde yayımlanır. Yeni grup davetleri almak için en az bir davet anahtarı yayımlanmış olmalıdır. iOS’ta önce **Geliştirici Araçları** seçeneğini açın, ardından **Geliştirici Araçları > Anahtar Paketleri** bölümünü açıp **Yeni Anahtar Paketi Yayımla** seçeneğine dokunun. Android’de **Ayarlar** > **Yardım ve destek** > **Geliştirici araçları** > **Anahtar paketi yönetimi** yolunu açın ve **Yeni anahtar paketini yayınla** seçeneğini kullanın; **Anahtar Paketlerini Yenile** mevcut anahtar paketini değiştirmeden yeniden yayımlar ve **Anahtar paketini sil** bir silme olayı yayımlar ve paketi yerel önbellekten kaldırır. Android, anahtar paketlerini **Bu cihaz** ve **Diğer anahtar paketleri** altında listeler. Her pakette **Yayınlandı** veya **Yayınlanmadı** ve **Kuantum güvenli** veya **Klasik** etiketi bulunur. Bu cihazın yayımlanmış kuantuma dayanıklı bir anahtar paketi varsa Android’de **Ayarlar** ekranının üst kısmındaki profil satırında **Kuantum güvenliğine hazır** görünür. macOS’ta **Geliştirici Araçları > Anahtar paketleri** etkin yuvaları ve aktarıcı olay geçmişini gösterir ve **Yenile** ile rölelerden yeniden sorgulama yapmanızı sağlar. Gruplar kılavuzuna bakın: [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios) veya [macOS](/docs/using/groups/macos).

## Android: profil anahtarları

**Ayarlar** > **Profil** > **Profil anahtarları** yolunu açın. Üstbilgi, profilin **Yerel imzalama** mı yoksa **Harici imzalayıcı** mı kullandığını gösterir. Ayrıca hesap oturumunun çalışıp çalışmadığını, bağlantı durumuyla birlikte gösterir.

- **Açık anahtar**: **Genel anahtarı kopyala** açık anahtarınızı kopyalar.
- **Özel anahtar** (yalnızca yerel imzalama): **Özel anahtarı göster** anahtarı kopyalamadan gösterir, **Özel anahtarı kopyala** ise kopyalar. Özel anahtara erişmek veya onu dışa aktarmak, ayarlıysa cihaz ekran kilidinizi veya biyometrik onay ister. White Noise, önce başka bir şey kopyalamadığınız sürece bu kopyayı yaklaşık 60 saniye sonra panodan temizler; Android temizlemeyi geç yapabilir.
- Amber veya uzak imzalama uygulamasıyla oturum açtıysanız özel anahtarı o imzalama uygulaması tutar; bu yüzden yedekleri orada yönetin.

### Özel anahtarı dışa aktarma

1. **Profil anahtarları** ekranında **Dışa aktar** altında **Şifrelenmiş özel anahtarı dışa aktar**'a dokunun.
2. Uzun, benzersiz bir şifreyi iki kez girin. Uygulama gücünü gösterir ve şifreli dosyayı açmak için bu şifreye ihtiyacınız olur.
3. Bir dosya kaydetmek için **Dışa aktar**'a ya da kopyalamak veya dışa aktarmak için **Yedeği görüntüle**'ye dokunun. Önizleme 30 saniye sonra veya ekrandan ayrıldığınızda gizlenir.

**nsec dışa aktar**, ham anahtarı korumasız bir düz metin dosyası olarak paylaştığınız veya kaydettiğiniz **Özel anahtarınızı güvende tutun** ekranını açar. Anahtarı seçtiğiniz uygulamaya açar. Şifreli bir yedek veya güvenilir bir parola yöneticisi daha güvenlidir. Dışa aktarma süresi dolarsa Profil anahtarları'na dönün ve baştan başlayın; hiçbir anahtar verisi yazılmamıştır. Bkz. [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/android).

### Oturumu kapatma

**Oturumu kapat**, **Ayarlar**'ın altında ve Profil anahtarları'ndaki **Hesap oturumu** altında yer alır.

- **Bu cihazda kalır:** Gruplarınız, mesaj geçmişiniz ve metin taslaklarınız korunur. Gönderilmemiş sesli mesajlar silinir. Profil bu cihazda kullanılabilir kalır; böylece hesap seçicisinden yeniden oturum açabilirsiniz.
- **Neler değişir:** Bu hesabın bildirimleri durur ve geçici uygulama verileri temizlenir.
- **Davet anahtarlarını rölelerden kaldır**: Varsayılan olarak açıktır. Oturum kapalıyken yeni grup davetleri almamanız için onları kaldırmayı dener. Yayımlanmış kalmaları için kapatın.

Uygulama bazı davet anahtarlarının hâlâ rölelerde olabileceğini söylerse oturumunuz kapanmıştır, ancak bu anahtarlar hâlâ yayımlanmış olabilir.

### Oturumu kapatıp silme

> **Uyarı:** Bu işlem bu hesabın mesajlarını ve grup şifreleme verilerini kalıcı olarak siler ve oturum açma anahtarını bu cihazdan kaldırır. Yayımlanmış davet anahtarları da rölelerden kaldırılır. Aynı anahtarla yeniden oturum açabilirsiniz, ancak geçmiş gruplar, mesajlar ve medya bu cihazdan gitmiştir. Önce özel anahtarınızı yedekleyin.

1. Özel anahtarınız güvenle yedeklendikten sonra **Profil anahtarları** içinde **Hesap oturumu** altında **Oturumu kapat & sil**'e dokunun.
2. Onay alanına WIPE yazın, ardından **Sil**'e dokunun.
3. Uygulama gruplarınızdan ayrılır ve davet anahtarlarınızı kaldırır. Ardından yerel verileri siler ve kaç gruptan ayrıldığını ve kaç anahtarın kaldırıldığını bildirir.

Sonuç **Yerel veriler tamamen silinemedi** ise bazı veriler cihazda kalmış olabilir.

Android cihazdaki tüm profilleri ve White Noise verilerini tek seferde kaldırmak için [Tüm uygulama verilerini sil](/docs/settings/android#erase-all-app-data) seçeneğini kullanın.

## iOS: profil anahtarları

**Ayarlar > Profil anahtarları** yolunu açın. **Açık anahtar** yalnızca npub'unuzu, bir kopyalama düğmesiyle gösterir. **Özel anahtar** altında **Özel anahtarı göster** ve **Özel Anahtarı Kopyala** her biri onay ister, ardından düz metin anahtarı gösterir veya kopyalar. Bunu yapmak anahtarı kalıcı olarak güvensiz işlenmiş olarak işaretler.

**Özel Anahtarınızı Yedekleyin** altında:

- **Parolayla Yedekle**, **Şifreli Özel Anahtar** ekranını açar. En az 12 karakterli bir **Parola** girin ve **Parolayı Onayla** alanına tekrar yazın. ncryptsec1 yedeğini paylaşmak için **Dışa aktar**'a dokunun. Yedeği açmak için bu parola gerekir. White Noise parolayı saklamaz. Gösterge, parolanın gücünü yaklaşık olarak **Zayıf**, **Orta** veya **Güçlü** şeklinde değerlendirir. Parola yeterince uzun ve iki alan eşleşene kadar **Dışa aktar** kullanılamaz.
- **Parolasız Yedekle**, **Parolasız Dışa Aktarılsın mı?** sorusunu sorar. Düz metin anahtarı paylaşmak ve kalıcı olarak güvensiz işlenmiş olarak işaretlemek için **Anahtarı Dışa Aktar**'a dokunun.

## iOS: oturumu kapatma ve profili silme

Her iki eylem de ana Ayarlar ekranının altındadır ve etkin profile uygulanır.

- **Oturumu Kapat** bir sayfa açar. **Yerel Verileri Sil** kapalıyken bu profil ve yerel verileri bu cihazda kalır; karşılama ekranındaki **Giriş yapmaya hazır** listesinde yer alan **Oturum Aç** düğmesi yine de özel anahtarını gerektirir. **Başka Bir Hesapla Giriş Yap** farklı bir anahtar kullanır. **Yerel Verileri Sil** açıkken bu profilin sohbetleri, medyası ve gizli anahtarı bu cihazdan silinir. [Bağlı cihazlarınız](/docs/settings/ios#devices) varsa kendi sohbetlerini korur ve bu cihazı o sohbetlerden çıkarırlar. Geri kalan sohbetlerden ayrılırsınız. Bağlı cihaz yoksa gruplarınızdan ayrılırsınız. Profil adını yazın ve **Çıkış Yap ve Verileri Sil**'e dokunun.
- **Profili Sil**, Android'in Oturumu kapat & sil eyleminin iOS karşılığıdır. Oturumunuzu kapatır ve bu profilin sohbetlerini, medyasını, taslaklarını, gizli anahtarını ve yerel ayarlarını bu cihazdan kalıcı olarak kaldırır. [Bağlı cihazlarınız](/docs/settings/ios#devices) varsa kendi sohbetlerini korur ve bu cihazı o sohbetlerden çıkarırlar; geri kalan sohbetlerden ayrılırsınız. Bağlı cihaz yoksa gruplarınızdan ayrılırsınız. Diğer profilleriniz etkilenmez. Onaylamak için profil adını tam olarak yazın. Başarısız olursa ekran Profil silinemedi der.

Sohbetlerden ayrılmak bir dakikaya kadar sürebilir. White Noise’u işlem tamamlanana kadar açık tutun. Başka bağlı cihazlar varsa bu cihazı yaklaşık 30 saniyede çıkarırlar. **Temizleme Ayrıntıları** görünürse temizliğin bir bölümü tamamlanmamıştır. Ekranda kaldırılan ve kalmış olabilecek veriler listelenir. Diğer cihazlarınıza ulaşılamadıysa bu cihazı birinden kaldırana kadar onların listesinde kalabilir.

Başka bir cihazınızın bu cihazla bağlantısını kaldırması, bu cihazın profilin mesajlarını almasını durdurur. Bkz. [Cihazlar](/docs/settings/ios#devices). Bu cihazda o profille tekrar oturum açarken **Bağlantısı kaldırılan profil kaldırılsın mı?** sorusu çıkar. **Kaldır ve Giriş Yap** bu cihazdaki profil sohbetlerini siler ve oturum açar. Ardından bu cihazı tekrar bağlayabilirsiniz.

> **Uyarı:** Bir profili sildikten veya yerel verilerini sildikten sonra aynı anahtarla yeniden oturum açmak kimliğinizi korur, ancak geçmiş grupları, mesajları veya medyayı bu cihazda geri getirmez. Bu sohbetlerin hâlâ bulunduğu başka bir bağlı cihazınız yoksa yeni grup davetlerine ihtiyacınız olur. Diğer üyelere zaten teslim edilmiş şifreli mesajlar ve bağımsız rölelerde tutulan kopyalar olduğu yerde kalır.

> **Uyarı:** Tüm uygulama verilerini silmeden önce her profilin özel anahtarını yedekleyin ve her şifreli yedek için çalışan bir yerel kurtarma yöntemi olduğunu doğrulayın.

Gizlilik ve güvenlik içindeki **Uygulama Verilerini Sil**, her profili ve tüm yerel verileri iPhone'dan kaldırır. Bkz. [iOS ayarları](/docs/settings/ios).

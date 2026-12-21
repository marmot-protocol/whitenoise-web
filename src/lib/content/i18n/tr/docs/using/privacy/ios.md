# Gizlilik ve güvenlik ayarları

Bu denetimlerin çoğu Ayarlar'da **Gizlilik ve güvenlik** altındadır.

## Uygulama güvenliği

- **Hassas İçeriği Gizle**, uygulama içeriğini uygulama değiştiricide ve iOS ekran kaydı veya paylaşımı algıladığında gizler. Normal ekran görüntüleri yine de alınabilir.
- **Face ID iste**, **Touch ID iste**, **Optic ID iste** veya **Şifre iste**, White Noise'tan ayrıldığınızda onu kilitler. Anahtar, iPhone'unuzun sahip olduğu yöntemin adını taşır ve iPhone şifreniz yedek yöntemdir. Önce bir iPhone şifresi ayarlayın; aksi hâlde anahtar kullanılamaz.
- **Otomatik kilit**, uygulama kilidi etkinleştirildiğinde görünür ve White Noise'un ne zaman kilitleneceğini belirler. Kullanılabilir gecikmeler için [iOS ayarları](/docs/settings/ios#privacy--security) sayfasına bakın.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Uygulama güvenliği anahtarlarını, Media &amp; External Content denetimlerini, Engellenen Kullanıcılar ve Tanılama bölümlerini gösteren Gizlilik ve güvenlik." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Gizlilik ve güvenlik; Uygulama güvenliği, Media &amp; External Content, Engellenen Kullanıcılar ve Tanılama ayarlarını denetler. Bu örnekte ne Hassas İçeriği Gizle ne de uygulama kilidi etkindir. Büyütmek için görsele dokunun.</figcaption></figure>

## Medya ve harici içerik

Başkasının sunucusundan bir resim, bağlantı önizlemesi veya GIF yüklediğinizde o sunucu IP adresinizi görebilir. **Gizlilik ve güvenlik > Media & External Content** (medya ve harici içerik) bölümünde kimlerin içeriğinin otomatik yükleneceğini seçin:

| Satır | İşlevi |
|---|---|
| Chat Avatars | Profil fotoğraflarının yüklenmesini ve profil ve grup resimlerinin dokunmadan görünmesini denetler. Engellenen profiller ve kabul edilmemiş davetler gizli kalır. |
| Chat Attachments | Kimlerin fotoğraflarının, seslerinin, videolarının ve dosyalarının **Data & Storage** (veri ve depolama) içindeki otomatik indirme ayarlarına uyacağını belirler. |
| Link Previews | Sohbetlerde kimlerin bağlantı önizlemesinin otomatik yükleneceğini belirler. Önizleme, IP adresinizi bağlantının yönlendirdiği siteyle ve görseli barındıran sunucuyla paylaşır. |
| Remote GIFs | Kimlerin GIF’lerinin otomatik yükleneceğini belirler. GIF yüklemek, IP adresinizi ve istenen GIF’i GIPHY ile paylaşır. |

Her satırda **Kapalı** (yüklemek için dokunun), **Contacts** (takip ettiğiniz kişiler ve kabul ettiğiniz bire bir sohbetler) veya **Accepted Chats** (kişilere ek olarak kabul ettiğiniz tüm sohbet ve gruplar) seçenekleri vardır. Bekleyen davetlerde içeriği yüklemek için her zaman dokunmanız gerekir. Değişiklik hemen uygulanır. Bir satırı değiştirdiğinizde beliren **Reset to Defaults** (varsayılanlara sıfırla) dört seçeneğin tümünü sıfırlar. Önceki sürümlerde bağlantı önizlemesi veya uzak GIF ayarını açtıysanız seçiminiz **Accepted Chats** olarak, kapattıysanız **Kapalı** olarak korunur.

## Kilitleme Modu

iOS Kilitleme Modu açıksa White Noise dört satırın varsayılanını **Kapalı** yapar ve üzerlerinde **Lockdown Mode Is On** (Kilitleme Modu açık) bildirimini gösterir. Değiştirmediğiniz satırlarda resimler, ekler, bağlantı önizlemeleri ve GIF’ler yalnızca dokunduğunuzda yüklenir. Kilitleme Modu kapalı olduğunda varsayılan seçenek **Accepted Chats** olur.

Kilitleme Modu’nu açmak veya kapatmak önceden yaptığınız seçimi değiştirmez. Kilitleme Modu açıkken sıfırlama düğmesinde **Reset to Lockdown Mode Defaults** (Kilitleme Modu varsayılanlarına sıfırla) yazar. **Data & Storage** ekranı da Kilitleme Modu açıkken otomatik indirmelerin varsayılan olarak kapalı olduğunu belirtir.

## Bağlı cihazlar

Profilinize bağlı her cihaz sizin adınıza mesaj okuyabilir ve gönderebilir. Bağlantıyı yalnızca siz başlattıysanız ve yeni cihaz yanınızdaysa onaylayın. White Noise sizden cihaz bağlamanızı veya emojileri karşılaştırmanızı istemek için sizinle iletişime geçmez. Sohbet listesinde veya **Ayarlar > Cihazlar** altında **Özel anahtarınız başka birinde olabilir** görünürse **İncelenecek Girişler** bölümünü kontrol edin. Bkz. [Cihazlar](/docs/settings/ios#devices).

## Tanılama

Nelerin paylaşılacağını seçmek, günlüklerin ne kadar saklanacağını ayarlamak veya bu cihazdaki tanılama günlüklerini temizlemek için **Tanılama ve İyileştirmeler**'i açın. Bir seçim kaydedilene kadar sohbet listesinde bir **White Noise’ı İyileştirmeye Yardım Edin** sayfası görünür. İki seçenek de kapalı başlar ve bunları değiştirmeden **Bitti**'ye dokunmak sizi dahil etmez. [iOS tanılama ve yerel günlükler](/docs/settings/ios/diagnostics) sayfasına bakın.

## Engellenen kullanıcılar

Engelleme, bir kişinin mesajlarını gizler ve doğrudan sohbetlerde ona mesaj göndermenizi durdurur. Mevcut geçmiş korunur. **Engellenen Kullanıcılar** yalnızca baş harfleri gösterir. Bu listeyi açtığınızda engellediğiniz kişilerin profil fotoğrafları yüklenmez.

1. **Gizlilik ve güvenlik** içinden **Engellenen Kullanıcılar**'ı açın.
2. Kişinin satırını kaydırın ve **Engeli Kaldır**'a dokunun.
3. **Bu kullanıcının engeli kaldırılsın mı?** sorusunu **Kullanıcının Engelini Kaldır** ile onaylayın.

Beklenen sonuç: mesajları yeniden görünür ve ona mesaj gönderebilirsiniz.

## Bildirimler ve bağlantı önizlemeleri

- **Bildirimler**'de **Native Push**, yeni mesajları kontrol etmek için genel bir uyandırma sinyali kullanır. Mesaj ayrıntıları bu iPhone'da kalır. Yalnızca **Yerel bildirimler** ile teslimat, White Noise etkin olana kadar bekleyebilir.
- Bağlantı önizlemeleri bağlantının başlığını ve görselini gösterir. Önizleme yüklendiğinde bağlantının yönlendirdiği site ve görseli barındıran sunucu IP adresinizi görür. Kimlerin önizlemelerinin yükleneceğini **Gizlilik ve güvenlik > Media & External Content** bölümünden seçin. Bkz. [Medya ve harici içerik](#media-and-external-content).

## Profiliniz herkese açıktır

Aynı ağdaki diğer uygulamaları kullananlar dahil herkes adınızı, fotoğrafınızı ve biyografinizi görebilir. Bir takma ad gayet iyi çalışır. Fotoğraflar, kaldırdıktan sonra bile çevrimiçi kalabilir.

## Uygulama verilerini silin

> **Uyarı:** Uygulama Verilerini Sil, her profilin oturumunu kapatır ve sohbetler, medya, taslaklar, anahtarlar ve ayarlar dahil tüm White Noise verilerini bu iPhone'dan kalıcı olarak kaldırır. Bu geri alınamaz. Önce her profilin özel anahtarını yedekleyin ve her yedeğin kaydedildiğini doğrulayın. Mevcut giriş ekranları, bu rehberlerde `nsec` olarak gösterilen, şifresi çözülmüş bir özel anahtar gerektirir. Silmeden önce [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü izleyin ve ilgili profilin oturumunu açık tutarak güvenilir bir yerel yöntemle her profilin `nsec` anahtarını elde edebildiğinizi doğrulayın. Her şifreli yedeği ve parolasını elinizin altında tutun.

1. **Gizlilik ve güvenlik** içinde, **Cihaz Verileri** altında **Uygulama Verilerini Sil**'e dokunun.
2. Gösterilen üç sözcüğü tam olarak yazıldığı gibi girin.
3. Onaylayın.

“Silme tamamlanmadı. Bazı veriler kalmış olabilir” mesajını görürseniz o mesajı ekranda tutun ve ayrıntılarını not edin. Ekran bir yeniden deneme veya kurtarma eylemi sunuyorsa o eylemi kullanın. Aksi hâlde uygulamayı silmek gibi başka adımlar atmadan önce ayrıntılarla destekle iletişime geçin.

## İlgili

- [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/ios)

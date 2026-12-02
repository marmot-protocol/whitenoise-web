# Gizlilik ve güvenlik ayarları

Bu denetimlerin çoğu Ayarlar'da **Gizlilik ve güvenlik** altındadır.

## Uygulama güvenliği

- **Hassas İçeriği Gizle**, uygulama içeriğini uygulama değiştiricide ve iOS ekran kaydı veya paylaşımı algıladığında gizler. Normal ekran görüntüleri yine de alınabilir.
- **Face ID iste**, **Touch ID iste**, **Optic ID iste** veya **Şifre iste**, White Noise'tan ayrıldığınızda onu kilitler. Anahtar, iPhone'unuzun sahip olduğu yöntemin adını taşır ve iPhone şifreniz yedek yöntemdir. Önce bir iPhone şifresi ayarlayın; aksi hâlde anahtar kullanılamaz.
- **Otomatik kilit**, uygulama kilidi etkinleştirildiğinde görünür ve White Noise'un ne zaman kilitleneceğini belirler. Kullanılabilir gecikmeler için [iOS ayarları](/docs/settings/ios#privacy--security) sayfasına bakın.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Hassas İçeriği Gizle ve Face ID iste kapalı; tanılama ve Uygulama Verilerini Sil ile birlikte Gizlilik ve güvenlik." loading="lazy" width="1206" height="2160" /></a><figcaption class="type-small">Bu örnekte ne Hassas İçeriği Gizle ne de uygulama kilidi etkindir. Büyütmek için görsele dokunun.</figcaption></figure>

## Tanılama

Nelerin paylaşılacağını seçmek, günlüklerin ne kadar saklanacağını ayarlamak veya bu cihazdaki tanılama günlüklerini temizlemek için **Tanılama ve İyileştirmeler**'i açın. Bir seçim kaydedilene kadar sohbet listesinde bir **White Noise’ı İyileştirmeye Yardım Edin** sayfası görünür. İki seçenek de kapalı başlar ve bunları değiştirmeden **Bitti**'ye dokunmak sizi dahil etmez. [iOS tanılama ve yerel günlükler](/docs/settings/ios/diagnostics) sayfasına bakın.

## Engellenen kullanıcılar

Engelleme, bir kişinin mesajlarını gizler ve doğrudan sohbetlerde ona mesaj göndermenizi durdurur. Mevcut geçmiş korunur.

1. **Gizlilik ve güvenlik** içinden **Engellenen Kullanıcılar**'ı açın.
2. Kişinin satırını kaydırın ve **Engeli Kaldır**'a dokunun.
3. **Bu kullanıcının engeli kaldırılsın mı?** sorusunu **Kullanıcının Engelini Kaldır** ile onaylayın.

Beklenen sonuç: mesajları yeniden görünür ve ona mesaj gönderebilirsiniz.

## Bildirimler ve bağlantı önizlemeleri

- **Bildirimler**'de **Native Push**, yeni mesajları kontrol etmek için genel bir uyandırma sinyali kullanır. Mesaj ayrıntıları bu iPhone'da kalır. Yalnızca **Yerel bildirimler** ile teslimat, White Noise etkin olana kadar bekleyebilir.
- **Görünüm**'de bağlantı önizlemeleri, bir bağlantının başlığını ve görselini gösterir. Bir önizlemeyi yüklemek, IP adresinizi bağlantı verilen web sitesine ve görselini barındıran siteye açığa çıkarır.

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

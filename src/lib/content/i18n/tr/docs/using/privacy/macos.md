# Gizlilik ve güvenlik ayarları

Bu denetimlerin çoğu Ayarlar’da **Gizlilik ve güvenlik** bölümünde bulunur.

Bu kılavuz [incelenen macOS kaynak koduna](/docs/compatibility#macos) dayanır.

## Profiliniz herkese açıktır

Aynı ağda başka uygulamalar kullananlar da dahil olmak üzere herkes adınızı, fotoğrafınızı ve hakkınızdaki açıklamayı görebilir. Ad olarak takma ad kullanabilirsiniz. Profilinizden kaldırdığınız fotoğraflar internette kalabilir.

## Tanılama

**Teşhis ve iyileştirmeler** bölümünde **Kullanım ve telemetri verilerini paylaş** ve **Grup tanılama günlüklerini paylaş** seçenekleri bulunur. Bu seçenekler Mac’teki tüm hesaplar için geçerlidir. Sohbetler ekranına ilk kez ulaştığınızda **White Noise’u geliştirmeye yardım et** penceresi bu seçenekleri sunar. İkisi de başlangıçta kapalıdır. İkisini de açmadan pencereyi kapatırsanız iki ayar da kapalı olarak kaydedilir. [macOS tanılama ve yerel günlükler](/docs/settings/macos/diagnostics) kılavuzuna bakın.

## Uzak içerik

Bazı içerikler sohbetlerinizin dışındaki sunuculardan yüklenir. İçerik yüklendiğinde bu sunucular IP adresinizi öğrenir. **Uzak İçerik** bölümünde şu ayarlar bulunur.

- **Uzak GIF’leri otomatik yükle** açıkken bir sohbeti açtığınızda GIPHY, IP adresinizi ve hangi GIF’in istendiğini görebilir. Ayar kapalıyken gelen GIF’ler ancak üzerlerine tıkladığınızda yüklenir.
- **Çıkartmaları otomatik yükle** açıkken bir sohbeti açtığınızda paket sunucusu, IP adresinizi ve hangi çıkartmanın istendiğini görebilir. Ayar kapalıyken yüklemediğiniz paketlerdeki çıkartmalar ancak üzerlerine tıkladığınızda yüklenir.
- **Bağlantı önizlemelerini göster**, sohbetlerdeki bağlantıların başlık ve görsellerinin yanı sıra bağlantıların yönlendirdiği Nostr gönderilerini de gösterir. Önizleme yüklendiğinde IP adresinizi bağlantının yönlendirdiği site, görselleri barındıran siteler ve gönderiyi bulup getirmek için kullanılan röleler ile arama hizmetleri görür. Alınan önizlemeler bu Mac’te şifreli olarak önbelleğe alınır ve oturumu kapattığınızda, bağlantıyı kaldırdığınızda veya bir hesabı sildiğinizde paylaşılan medya önbellekleriyle birlikte temizlenir.

Göndermek üzere GIPHY’de GIF aradığınızda veya web’de profil fotoğrafı aradığınızda da arama sorgunuz ilgili hizmete iletilir.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Uzak İçerik ile Teşhis ve iyileştirmeler anahtarlarını gösteren macOS için White Noise Gizlilik ve güvenlik ayarları." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Gizlilik ve güvenlik; Uzak İçerik, Teşhis ve iyileştirmeler ile saklanan günlükleri denetler. Büyütmek için görsele tıklayın.</figcaption></figure>

## Engellenen kullanıcılar

Birini engellediğinizde mesajları gizlenir ve bire bir sohbetlerde o kişiye mesaj gönderemezsiniz. Mevcut geçmiş korunur.

1. **Gizlilik ve güvenlik** bölümünden **Engellenen Kullanıcılar** listesini açın.
2. Kişinin yanındaki **Engeli Kaldır** düğmesini tıklayın.

Kişinin mesajları yeniden görünür ve ona mesaj gönderebilirsiniz. Birini engellemek için [Kişiler](/docs/using/contacts/macos#block-someone) kılavuzuna bakın.

## Uygulama verilerini silin

> **Uygulama verilerini sil…** tüm hesapların oturumunu kapatır ve sohbetler ile mesajlar dahil tüm White Noise verilerini bu Mac’ten kalıcı olarak kaldırır. Uygulama ilk kurulduğu duruma döner. İşlem geri alınamaz. Silmeden önce her profilin özel anahtarını yedekleyin ve çalışan bir kopyanızın ya da güvenilir bir yerel şifre çözme yönteminizin olduğunu doğrulayın; bkz. [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import).

1. **Gizlilik ve güvenlik** bölümündeki **Cihaz verileri** altında **Uygulama verilerini sil…** düğmesini tıklayın.
2. **Uygulama verileri silinsin mi?** sorusu göründüğünde **Uygulama verilerini sil** düğmesini tıklayın.

Yalnızca bir profili kaldırmak için [Profiliniz](/docs/using/profiles/macos#delete-a-profile) kılavuzuna bakın.

## İlgili konular

- [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/macos)
- [Bildirimler](/docs/using/notifications/macos)
- [macOS ayarları](/docs/settings/macos)

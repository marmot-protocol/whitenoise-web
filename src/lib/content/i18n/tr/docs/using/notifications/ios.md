# Bildirimler

Uyarılara izin verin, White Noise'un mesajları nasıl kontrol edeceğini seçin ve bildirimlerde nelerin görüneceğine karar verin. **Ayarlar**'ı, ardından **Bildirimler**'i açın.

## Bildirimlere izin verin

iOS henüz sormadıysa ekranda **Bu seçenekleri kullanmak için bildirimlere izin verin.** mesajı ve **Bildirimlere izin ver** düğmesi görünür.

1. **Bildirimlere izin ver**'e dokunun.
2. iOS izin istemini kabul edin.

Beklenen sonuç: bildirim seçenekleri kullanılabilir hâle gelir.

Ekran **Bildirimler kapalı** gösteriyorsa **Ayarları aç**'a dokunun, iOS Ayarlar'da White Noise için bildirimleri açın, sonra geri dönün.

<figure><a href="/docs/ios/notifications.svg"><img src="/docs/ios/notifications.svg" alt="Bildirimler kapalı, Ayarları aç ve soluk Bildirim önizlemesi seçenekleriyle." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">iOS bildirimleri kapalıyken izin vermek için Ayarları aç'ı kullanın. Önizleme seçenekleri, yerel bildirimler iletilebilene kadar kullanılamaz kalır. Bu görsel push tesliminin gösterimi değildir. Büyütmek için görsele dokunun.</figcaption></figure>

## Mesajların nasıl geleceğini seçin

**Geçerli Profil** altında her profilin kendi seçenekleri vardır:

- **Yerel bildirimler**, mesaj bildirimlerini bu iPhone'da gösterir. Native Push kapalıyken teslimat, White Noise etkin olana kadar bekleyebilir.
- **Native Push**, White Noise'un arka planda yeni mesajları kontrol edebilmesi için genel bir uyandırma sinyali kullanır ve White Noise kapalıyken bildirimlerin gelmesine yardımcı olur. Mesaj ayrıntıları bu iPhone'da kalır.

White Noise arka plandayken uyarı almak için iki anahtarı da açın. **Native Push kurulumu tamamlanmadı.** görünürse altındaki **Tekrar dene**'ye dokunun.

## Sessize alınmış sohbetlerde bahsetmeler

**Sessize alınmış sohbetlerde bahsetmeler** açıkken, **Hiçbiri** olarak ayarlanmış sohbetler dahil sessize alınmış sohbetlerde sizden bahsedilmesi yine bildirim gönderir. Ayar, bu cihazdaki tüm profiller için geçerlidir. Sessize alınmış sohbetleri tamamen sessiz tutmak için kapatın.

## Kilit Ekranı önizlemeleri

**Bu Cihazdaki Tüm Profiller** altında **Bildirim önizlemesi** her profil için geçerlidir. **Gönderen ve mesaj**, **Yalnızca gönderen** veya **Genel**'i seçin; örnek satır her modun neyi gösterdiğini belirtir. Başkaları telefonunuzu görebiliyorsa daha az ayrıntılı bir önizleme seçin. Önizlemede birinden bahsedildiğinde adı, adı bilinmiyorsa kısa npub değeri görünür.

Bu iPhone’un bir profille bağlantısı kaldırıldığında White Noise, o profilin bildirimlerini iPhone’dan kaldırır. Diğer profillerinizin bildirimleri kalır.

Önizleme ve bahsetme seçenekleri, **Yerel bildirimler** açılana ve iOS bildirimlerine izin verilene kadar kullanılamaz kalır.

## Geliştirici araçları

**Ayarlar > Geliştirici araçları** içinde **Geliştirici araçları**'nı açtıktan sonra bildirim ekranında bir **Geliştirici** bölümü de görünür. APNS belirteci ve push sunucusu durumunu bildirir; push kaydını tanılamak için **APNS Belirtecini İste**, **APNS Belirtecini Yenile** ve **Native Push Kaydını Senkronize Et** düğmeleri vardır. Sıradan bildirim kurulumu yalnızca yukarıdaki seçenekleri gerektirir.

## Bildirimler geç geliyorsa veya gelmiyorsa

1. iOS Ayarlar'da White Noise için bildirimlere izin verildiğini doğrulayın.
2. Geçerli profil için **Yerel bildirimler**'in açık olduğunu kontrol edin.
3. Kontrollerin arka planda çalışabilmesi için **Native Push**'u açın.
4. White Noise'u açın. Bekleyen mesajlar uygulama etkinken gelir.

## İlgili

- [iOS'ta medya ve indirmeler](/docs/using/media/ios)
- [Android'de Bildirimler](/docs/using/notifications/android)

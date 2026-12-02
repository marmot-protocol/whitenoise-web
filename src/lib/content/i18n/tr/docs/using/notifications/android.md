# Bildirimler

Bildirimlerin neyi göstereceğini, White Noise'un bunları arka planda nasıl alacağını ve hangi sesleri kullanacağını seçin. **Ayarlar**'ı, ardından **Bildirimler**'i açın. Ekranda bir **Bildirim önizlemesi** seçimi ve üç bağlantı vardır: **Sesler ve titreşim**, **Teslimat ve pil** ve **Android bildirim ayarları**.

## Bildirimlere izin verin

1. **Bildirimlere izin ver**'e dokunun.
2. Android izin istemini kabul edin.

Reddederseniz White Noise **Bildirim izni reddedildi** gösterir. Ekran ardından **Bildirimler kapalı** gösterir. Android Ayarları'nı açmak için ona dokunun, White Noise için bildirimleri açın, sonra geri dönün.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Ad ve mesaj, Yalnızca ad ve Gizli önizleme seçenekleri çerçeve içine alınmış Bildirimler ayarları." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Bildirim önizlemesi, uyarıların adları ve mesaj metnini içerip içermeyeceğini belirler. Büyütmek için görsele dokunun.</figcaption></figure>

## Bildirimlerin neyi göstereceğini seçin

**Bildirim önizlemesi** altında birini seçin:

- **Ad ve mesaj**, göndereni ve mesaj metnini gösterir.
- **Yalnızca ad**, göndereni ve görüşmeyi gösterir; mesaj metnini ve tepki emojisini gizler.
- **Gizli**, White Noise adını ve genel bir **Yeni bildirim** satırını gösterir.

Bir grup davetini kabul edene kadar yalnızca davet size bildirim gönderir. Bildirim, grubun adını izleyen **daveti** sözcüğüyle okunur; grubun adı yoksa **Daveti görüntülemek için White Noise’u açın** yazar ve sizi kimin davet ettiğini asla belirtmez. O gruptaki mesajlar, tepkiler ve yönetici değişiklikleri siz kabul edene kadar sessiz kalır.

Önizleme seçimi, bu cihazdaki tüm hesaplar için geçerlidir. Kaydetme başarısız olursa **Yeniden dene** satırı ve **Yeniden başlatıldığında değişiklikler kaybolabilir.** notu görünür. Satır kaybolana kadar **Yeniden dene**'ye dokunun. Kısa bir açıklamasını görmek için bir bildirim ayarına basılı tutun.

## Bildirimlerdeki resimler

**Ad ve mesaj** veya **Yalnızca ad** ile bir bildirim, kişinin veya grubun resmini gösterebilir. Resim yoksa harf rozetine döner. Bir fotoğraf mesajı, Ad ve mesaj seçeneğinde "bir fotoğraf gönderdi", Yalnızca ad seçeneğinde **Yeni mesaj** yazar. **Gizli** ile bir bildirim yalnızca White Noise adını ve **Yeni bildirim**'i gösterir.

## Bir teslimat yöntemi seçin

**Teslimat ve pil**'i açın. **Teslimat** altında birini seçin:

- **Push bildirimleri**, White Noise'u kısa süre uyandırmak için Google sunucularını (Firebase Cloud Messaging) kullanır; uygulama sonra mesajları güvenle kontrol eder.
- **Bildirimler** (yerel bildirimler), bildirimler açıkken kalıcı bir bağlantı tutar ve bildirimleri bu cihazda oluşturur.

Push kullanılamayabilir. Ekran bu durumda nedenini gösterir: **Kullanılamıyor: bu derlemede push sunucusu yapılandırılmamış.**, **Uyumlu Google Play hizmetleri gerekir.** veya **Kullanılamıyor: Firebase yapılandırılmamış veya başlatılamadı.** Bu durumlarda **Bildirimler** seçeneğini kullanın. Ana ekrandaki **Teslimat ve pil** satırı, etkin yöntemi **Push** veya **Yerel** olarak gösterir.

## Android denetimlerini kontrol edin

**Android denetimleri** altında **Teslimat ve pil** şunları gösterir:

- **Bildirim izni**: **İzin verildi** veya **Engellendi**. Uyarılar yalnızca izin verildiği sürece görünür.
- **Pil politikası**: **Optimize edildi**, **Kısıtlanmadı**, **Kısıtlandı** veya **Kullanılamıyor**. Pil politikası, her iki modda da teslimatı geciktirebilir.

İlgili Android ayarlarını açmak için bir öğeye dokunun. White Noise **Bildirim ayarları açılamadı** bildirirse Android Ayarları'nı açın ve White Noise'u kendiniz bulun. Değerler geri döndüğünüzde yenilenir.

## Sesler ve titreşim

**Sesler ve titreşim**'i açın. Android, her bildirim kategorisi için ses, titreşim ve önemi belirler; bu yüzden Android ayarlarını açmak için bir kategoriye dokunun. Kategoriler Doğrudan mesajlar, Grup mesajları, Bahsetmeler, Tepkiler, Davetler, Grup üyeliği değişiklikleri, Ajan etkinliği, Uygulama güncellemeleri ve Bildirim özetidir. Android ayrıca tek bir görüşme veya kişi için ses ayarlamanıza izin verir.

**White Noise sesleri** altında:

- **White Noise Ding** ve **White Noise Pulse**: duymak için birine dokunun, durdurmak için yeniden dokunun. Önizleme; bildirim sesi düzeyine, Sessiz ve Rahatsız Etmeyin modlarına uyar ve hiçbir uyarıyı değiştirmez.
- **Android seslerine ekle**, iki tonu da Android'in ses seçicisine ekler. Ardından bir kategori açın ve **Ses**'i seçin. Bazı cihazlar bunları Seslerim altında listeler. Eklemek hiçbir uyarıyı değiştirmez. Kendi sesi olan görüşmeler ve kişiler onu korur.

### Podcast sırasında sessiz

**Podcast sırasında sessiz** varsayılan olarak kapalıdır ve White Noise zaten yaptığınız bir seçimi korur. Açtığınızda, bir podcast veya sesli kitap çalarken mesajlar sessizce gelir; böylece kesintiye uğramaz. Bahsetmeler yine de uyarır.

## İlgili

- [Android'de medya ve indirmeler](/docs/using/media/android)
- [iOS'ta Bildirimler](/docs/using/notifications/ios)

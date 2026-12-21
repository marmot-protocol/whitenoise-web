# Bildirimler

Windows ve Linux'ta White Noise'un masaüstü bildirimlerini, seslerini ve mesaj önizlemelerini ayarlayın.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve aksi belirtilmedikçe Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Masaüstünde nelerin görüneceğini seçme

> Masaüstü bildirimleri, şifreli görüşmenin dışında gösterilir. Masaüstünüzün bildirim merkezi veya kilit ekranı bunları açığa çıkarabilir. Mesaj önizlemelerini kapatmak gövde metnini gizler, bildirim başlığını gizlemez.

1. **Settings > Notifications** (Ayarlar > Bildirimler) yolunu açın.
2. Mesaj uyarılarını açmak veya kapatmak için **Desktop alerts** altındaki **Desktop notifications** ayarını kullanın.
3. Bildirim sesini **Desktop alert sound** ayarıyla belirleyin.
4. Mesaj metni yerine **New message** yazmasını istiyorsanız **Message previews** ayarını kapatın.
5. Geçerli ses ve önizleme tercihlerini kontrol etmek için **Send a test notification** yanındaki **Send test** düğmesine tıklayın.

Ses, önizleme ve test seçenekleri yalnızca **Desktop notifications** açıkken çalışır. Yeni kurulumlarda masaüstü bildirimleri, sesler ve önizlemeler açıktır. White Noise'u paylaşılan bir ekranda kullanmadan önce bu ayarları kontrol edin.

**In-app sounds** altındaki **Message tones** ayrı bir ayardır. Bir mesaj gönderildiğinde, geldiğinde veya gönderilemediğinde kısa bir ses çalar. Bu sesleri de kapatmak için bu ayarı kapatın.

Windows'ta uyarı, bildirim alanındaki geçici White Noise simgesinden gelir. Uyarı sesi Windows'un Asterisk (Yıldız İşareti) sistem sesidir. Linux'ta uyarılar masaüstü bildirim hizmetine gider.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Önceki bir sürümde masaüstü bildirimi, ses ve mesaj önizleme ayarları ile Send test düğmesi." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Önceki bir sürümün bildirim ayarları. Güncel sürüm bunları Desktop alerts ve In-app sounds altında gruplar. Büyütmek için görseli seçin.</figcaption></figure>

## Bir görüşmeyi sessize alma

1. Sohbet listesinde görüşmenin satırına sağ tıklayın.
2. **Mute** (Sessize al) seçeneğini seçin.
3. Uyarıları daha sonra geri getirmek için satıra sağ tıklayın ve **Unmute** (Sesi aç) seçeneğini seçin.

Sessize alma, grubun üyeliğini veya başkalarının ayarlarını değil, yerel tercihinizi değiştirir. Tüm uygulama için masaüstü bildirimlerini kapatmaktan ayrıdır.

Görüşme başlığındaki zil **Mentions** (Bahsetmeler) kutusunu açar; sessize alma düğmesi değildir. Görüşmeyi sessize almak veya sesini açmak için sohbet listesindeki Mute ve Unmute seçeneklerini kullanın.

## Uyarıların ne zaman gönderildiği

Başka bir sohbete bakarken veya uygulama arka plandayken gelen mesaj bildirim oluşturabilir. White Noise penceresi etkinse ve zaten o sohbete bakıyorsanız bildirim gelmez.

Sessize alınmış sohbetler, kendi mesajlarınız ve engellediğiniz kişilerden gelen mesajlar bildirim oluşturmaz. Düzenlemeler, tepkiler, silmeler ve sistem satırları da yeni mesaj bildirimi oluşturmaz. Farklı bir hesabı görüntülerken bağlı hesaplarınız arka planda mesaj alabilir.

Masaüstü bildirimleri için White Noise'un çalışması ve hesabın bağlı olması gerekir. **Lock now** düğmesi, kasa parolasını tekrar girene kadar mesajlaşma hizmetini durdurur. Uygulama kapalıyken uyarı gönderen bir anlık bildirim hizmeti yoktur.

## Uyarılar veya sesler eksikse

1. **Desktop notifications** ayarının açık olduğundan emin olun ve **Send test** düğmesini seçin. Linux'ta uygulama, bildirim hizmetinin testi kabul edip etmediğini bildirir. Windows'ta ise test uyarısının görünüp görünmediğini sizin kontrol etmenizi ister.
2. Sisteminizin bildirim ayarlarını, Rahatsız Etmeyin veya Odak modunu ve ses çıkışını kontrol edin. White Noise bildirim istese bile sistem bunları gizleyebilir veya sessize alabilir.
3. Görüşmenin sessize alınmadığından emin olun.
4. Gerçek bir mesajla denemek için sohbet ekranını kapatın veya başka bir pencereye geçin. Sohbet açıkken ve pencere odaktayken gelen mesaj için uyarı gösterilmez.
5. Mesaj hiç ulaşmadıysa bildirim ayarlarının yanı sıra bağlantı ve imzalayıcı durumunu kontrol edin.

Sorun sürerse [tanılama ve yerel günlükler](/docs/settings/linux/diagnostics) bölümüne bakın. Günlükleri paylaşmadan önce paylaşmak istemediğiniz mesaj içeriğini ve hesap ayrıntılarını kaldırın.

## İlgili

- [Linux ve Windows ayarları](/docs/settings/linux)
- [Gruplar](/docs/using/groups/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)

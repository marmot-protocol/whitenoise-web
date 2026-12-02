# Bildirimler

Linux için White Noise'ta masaüstü uyarılarını, sesleri ve mesaj önizlemelerini denetleyin.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Masaüstünüzde nelerin görüneceğini seçin

> Masaüstü bildirimleri, şifreli görüşmenin dışında gösterilir. Masaüstünüzün bildirim merkezi veya kilit ekranı bunları açığa çıkarabilir. Mesaj önizlemelerini kapatmak gövde metnini gizler, bildirim başlığını gizlemez.

1. **Settings > Notifications** (Ayarlar > Bildirimler) yolunu açın.
2. **Incoming messages** (Gelen mesajlar) altında, mesaj uyarılarını açmak veya kapatmak için **Desktop notifications** (Masaüstü bildirimleri) ayarını yapın.
3. Bildirim sesi için **Play a sound** (Ses çal) ayarını yapın.
4. Gövdede mesaj metni yerine **New message** (Yeni mesaj) yazmasını istiyorsanız **Show message preview** (Mesaj önizlemesini göster) ayarını kapatın.
5. Geçerli ses ve önizleme seçimlerini denemek için **Send a test notification** (Test bildirimi gönder) altındaki **Send test** (Testi gönder) düğmesini kullanın.

Test düğmesi, Desktop notifications kapalı olsa bile bir uyarı gönderir; böylece etkinleştirmeden önce uyarıyı inceleyebilirsiniz. Mesaj önizlemeleri ve bildirim sesleri yeni bir yapılandırmada açık başlar; White Noise'u paylaşılan bir ekranda kullanmadan önce bunları gözden geçirin.

**Interface sounds** (Arayüz sesleri), bir mesaj gittiğinde, geldiğinde veya gönderilemediğinde çalan kısa tonlar için ayrı bir anahtardır. Bu uygulama seslerinin de susmasını istiyorsanız onu da kapatın.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Send test düğmesiyle birlikte masaüstü bildirimi, ses ve mesaj önizlemesi anahtarları." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Masaüstü uyarıları, bildirim sesleri, arayüz sesleri ve mesaj önizlemelerinin ayrı anahtarları vardır. Büyütmek için görsele dokunun.</figcaption></figure>

## Bir görüşmeyi sessize alın

1. Sohbet listesinde görüşmenin satırına sağ tıklayın.
2. **Mute** (Sessize al) seçeneğini seçin.
3. Uyarıları daha sonra geri getirmek için satıra sağ tıklayın ve **Unmute** (Sesi aç) seçeneğini seçin.

Sessize alma, grubun üyeliğini veya başkalarının ayarlarını değil, yerel tercihinizi değiştirir. Tüm uygulama için masaüstü bildirimlerini kapatmaktan ayrıdır.

Bir görüşmenin başlığındaki zil, o görüşmenin bahsetme gelen kutusunu açar; sessize alma anahtarı değildir. Mute ve Unmute için sohbet listesi menüsünü kullanın.

## Bir uyarının ne zaman gönderildiğini anlayın

Gelen bir mesaj, başka bir sohbete bakarken veya uygulama arka plandayken bildirim gönderebilir. Pencere odaktayken ve o görüşmeye zaten bakıyorken White Noise uyarıyı bastırır.

Sessize alınmış sohbetler, kendi mesajlarınız ve engellediğiniz kişilerin mesajları gelen masaüstü uyarısı üretmez. Düzenlemeler, tepkiler, silmeler ve sistem satırları yeni mesaj uyarısı oluşturmaz. Bağlı hesaplar, şu anda görüntülediğiniz hesap olmasalar bile arka planda mesaj alabilir.

Masaüstü uyarıları, uygulamanın ve hesap bağlantısının çalışıyor olmasını gerektirir. White Noise'u kilitlemek, kilidini açana kadar mesajlaşma çalışma zamanını kapatır; bu, uygulamadan bağımsız çalışan bir mobil push bildirim hizmeti değildir.

## Uyarılar veya sesler eksikse

1. **Send test** düğmesine tıklayın. Yeni bir mesaj gerektirmeden masaüstü görüntülemesini ve geçerli önizleme/ses seçimlerini kontrol eder.
2. Masaüstünüzün bildirim ayarlarını, Rahatsız Etmeyin modunu ve ses çıkışını kontrol edin. White Noise bir uyarı istese bile masaüstü politikası onu gizleyebilir veya sessizleştirebilir.
3. Görüşmenin sessize alınmadığını ve Desktop notifications'ın etkin olduğunu kontrol edin.
4. Gerçek bir mesajla denemek için sohbet ekranını kapatın veya başka bir pencereye geçin. Sohbet açıkken ve pencere odaktayken gelen mesaj için uyarı gösterilmez.
5. Mesajın kendisi gelmediyse yalnızca bildirim anahtarlarına değil, bağlantıya ve imzalayıcı durumuna bakın.

Sorun devam ederse [Linux tanılama ve yerel günlükler](/docs/settings/linux/diagnostics) sayfasını kullanın. Günlükleri paylaşmadan önce ifşa etmek istemediğiniz mesaj içeriğini ve hesap ayrıntılarını kaldırın.

## İlgili

- [Linux ayarları](/docs/settings/linux)
- [Gruplar](/docs/using/groups/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)

# Linux ve Windows ayarları

Gezinme çubuğundan **Settings** (Ayarlar) ekranını açın. Ayar sayfaları kategorilere ayrılır. **Search settings** ile bir ayarı adına göre bulabilirsiniz. Aşağıdaki yollar uygulamanın İngilizce etiketlerini kullanır.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve aksi belirtilmedikçe Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Önceki bir sürümde Appearance, General, Notifications, Keys and identity, Storage ve Advanced gibi ayar kategorileri." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Önceki bir sürümün ayarları. Güncel sürümde Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced ve Help &amp; about kategorileri bulunur. Büyütmek için görseli seçin.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Hesap ve cihazlar

- **Profile & devices**: **Edit profile** ve **Linked devices** seçenekleri. Bkz. [Profiliniz](/docs/using/profiles/linux).
- **Keys & identity**: Açık anahtarınızı (**Public key (npub)**) gösterin veya kopyalayın.
- **Device vault**: **Change vault password** ile kasa parolasını değiştirin. Yerel anahtarlı hesaplar için **Export encrypted key (ncryptsec)** ile şifreli anahtarı dışa aktarın.
- **Key packages**: Başkalarının sizi sohbetlere eklemesini sağlayan davet anahtarlarını **Publish** ile yayımlayın ve **Refresh** ile yenileyin.
- **Security actions**: **Rotate key package now**, mevcut paketi geçersiz kılıp yeni bir paket yükler. Hesabı yedeklemez. **Reveal secret key (nsec)**, yerel hesabın gizli anahtarını gösterir.

Uzak imzalayıcıların gizli anahtarları bu ekrandan gösterilemez veya dışa aktarılamaz. Parolanızı değiştirmeden, cihazları bağlamadan veya hesapları kaldırmadan önce [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu okuyun. Hesap değiştirme, **Sign out** ve **Sign out and wipe** işlemleri profilinizdedir.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Görünüm

- **Theme**: **System**, **Light**, **Dark** veya **Browse themes** seçeneğini kullanın. Önizlemek için imleci temanın üzerine getirin. İmleci çekmek veya Escape tuşuna basmak kayıtlı seçiminizi geri getirir.
- **Text & size**: **Message text size** ve **Interface zoom** ile mesaj metninin boyutunu ve arayüz yakınlaştırmasını ayarlayın.
- **Accent color**: Vurgu rengini seçin.
- **Interface**: **Hand-drawn filter**, **Theme font**, **Emoji style** ve **Scroll speed** seçeneklerini ayarlayın.
- **Layout**: **Center the conversation**, **Message line limit** ve profil resmi biçimleri. **Never** seçeneği mesajları kısaltmadan gösterir.
- **Sharing**: **Share this theme** seçeneğiyle özel temayı sohbete gönderin.
- **Accessibility**: **Reduce motion** ve **Increase contrast** ile hareketi azaltın ve kontrastı artırın.

## Bildirimler

**Desktop alerts** altında **Desktop notifications**, **Desktop alert sound**, **Message previews** ve **Send a test notification** bulunur. Ses, önizleme ve test seçenekleri için **Desktop notifications** açık olmalıdır. **In-app sounds** altında **Message tones** bulunur. Bkz. [Bildirimler](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Sohbetler

- **Customize composer** ile mesaj taslağının yanında görünecek kısayolları seçin.
- **Quick reactions** ile en fazla 16 **One-tap reactions** tepkisi ayarlayın.
- **Custom emoji** ile yüklediğiniz emojileri yönetin veya **Browse emoji sets** ile emoji setlerine göz atın. Setleri önizleme ve içe aktarma sırasında görsel sunucularına bağlanılır.
- **GM button**, GM düğmesinin ne göndereceğini ayarlar.
- **Folders**, sohbetleri ve klasörlere otomatik ayırma kurallarını düzenler. Bkz. [Mesajlar](/docs/using/messages/linux).

Enter mesajı gönderir, Shift+Enter yeni satır ekler.

<a id="general--language"></a>
<a id="speech"></a>

## Dil ve konuşma

- **Language and formats**: **Interface language**, **Time format** ve **Date format**. Uygulama arayüzü İngilizce, İtalyanca, Almanca, Japonca ve Korece kullanılabilir.
- **Message translation**, yaklaşık 2,5 GB'lık indirmeden sonra gelen mesajları cihazınızda çevirir. **Enable local translation** ayarını açmak, Gemma şartlarını ve yasak kullanım politikasını kabul eder. Bu özellik yalnızca AppImage ve Flatpak gibi yerel Linux yapılarında bulunur. Windows'ta ve taşınabilir tar arşivlerinde sayfa **Message translation is available in native Linux builds.** mesajını gösterir.
- **On this device**: **Speech to text** ve **Read aloud**. **Speech to text** açıldığında **Transcription model**, **Read aloud** açıldığında **Speech model** eklenir. Her biri, modelini cihazınıza indirdikten sonra cihazınızda çalışır. Bkz. [Fotoğraflar, dosyalar ve sesli mesajlar](/docs/using/media/linux).

<a id="storage"></a>

## Gizlilik ve depolama

- **Disappearing messages**: **Default disappearing messages**, geçerli hesapla oluşturduğunuz yeni sohbetler için kaybolma süresini ayarlar. Mevcut sohbetlerin süreleri değişmez.
- **Usage reporting**: **Share usage and diagnostics** başlangıçta kapalıdır. Bkz. [tanılama](/docs/settings/linux/diagnostics).
- **Media cache**: **Cached attachments** bölümünde **Clear cache** ile ek önbelleğini temizleyin.
- **Data folder**: **Location** satırında **Copy** ve **Open folder** bulunur. Windows'ta konum `%LOCALAPPDATA%\whitenoise` klasörüdür.
- **Encrypted backups**: **Back up local data**, **Import a backup** ve **Last backup**.

> **Temizlemeden veya içe aktarmadan önce:** Önbelleği temizlemek bu cihazda önbelleğe alınmış ekleri siler. Bir yedeği içe aktarmak cihazın ayarlarının, taslaklarının, özel emojilerinin ve temalarının üzerine yazar. Yedekler hesap anahtarlarını, grup şifreleme durumunu veya mesaj geçmişini içermez. Ayrı bir kimlik yedeği tutun ve önce [kurtarma kılavuzunu](/docs/using/recovery/linux) okuyun.

Linux'taki veri klasörü tüm uygulama dosyalarını içermeyebilir. Ayarlar ayrı bir yapılandırma klasöründe bulunabilir.

## Bağlantı

**Relay status**, rölelerin bağlantı durumunu gösterir. **Published outbox relays** ve **Published inbox relays** yayımladığınız röle listeleridir. **Republish relay lists** ile bu listeleri yeniden yayımlayabilirsiniz. **Event fetch relays**, bağlantısı verilen Nostr olaylarını açmak için kullanılan rölelerdir. Bunlar sohbet röleleriniz değildir. Bkz. [Röleler](/docs/settings/relays).

Bu sayfada **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** ve **Open git patches in** de bulunur. Bkz. [Gizlilik denetimleri](/docs/using/privacy/linux).

**SOCKS5 proxy**: **Use a SOCKS5 proxy** ayarını açın, sayısal bir IP adresi ile bağlantı noktası girip **Save** düğmesini seçin. Ardından White Noise'u yeniden başlatın. **Use username and password** seçeneği kimlik bilgilerinizi kasada saklar. Röle adları proxy üzerinden çözümlenir ancak medya sunucusu kontrolleri yine yerel DNS kullanır. Harici tarayıcılar, diğer uygulamalar ve Windows'taki güncelleme denetimleri bu ayarı kullanmaz. Linux'ta bir proxy yapılandırıldığında AppImage güncelleme denetimleri kapatılır.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Gelişmiş

- **Audit logs**, grup denetim günlüklerini bu cihazda dosyalara kaydeder. Başlangıçta kapalıdır. Bkz. [tanılama](/docs/settings/linux/diagnostics).
- **Graphics**: **Renderer** ayarı. Pencere doğru çizilmiyorsa OpenGL veya CPU'yu seçip White Noise'u yeniden başlatın.
- **Startup**: **Launch at login**, **Start minimized to tray**, **Close to tray** ve **Restore last selected chat on launch**. Küçültülmüş başlatma ayarı bir sonraki açılışta uygulanır. **Close to tray** açıkken pencereyi kapatırsanız White Noise sistem tepsisinde çalışmaya devam eder.
- **AI agents**, ajan bağlayıcıları için kurulum istemleri sunar. İstemi çalıştırdığınız ve güvendiğiniz ajana yapıştırmadan önce okuyun. İstem, etkin hesabın herkese açık npub anahtarını içerir. Gizli anahtarı içermez. White Noise bağlayıcıyı sizin yerinize kurmaz.
- **Developer**: **Developer mode**, **Debug** ve **KP inspector** ekranlarını açar. Günlük mesajlaşma için gerekmez.

Windows'ta **Launch at login**, kullanıcı hesabınızın başlangıç programlarına bir `WhiteNoise` girdisi ekler. Taşınabilir uygulamanın klasörünü taşırsanız ayarı kapatıp yeniden açın. Böylece girdi yeni konumu kullanır.

## Yardım ve hakkında

- **Support**: **Reach out to support**, White Noise desteğiyle özel sohbet açar. **Keyboard shortcuts** klavye kısayollarını listeler.
- **Troubleshooting**, yaygın sorunların çözümüne yönelik bağlantılar içerir.
- Uygulama sürümü ve **Updates**. Windows'ta ve AppImage'de **Updates**, güncelleme durumunu ve **Check now** düğmesini gösterir. AppImage'de **Automatically download updates** ayarı da bulunur. Diğer Linux paketlerinde güncelleme denetimleri görünmez. Bkz. [White Noise'u güncel tutun](/docs/get-started/install/linux#keep-white-noise-up-to-date).

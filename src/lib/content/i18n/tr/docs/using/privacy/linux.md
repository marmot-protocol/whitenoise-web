# Gizlilik denetimleri

Windows ve Linux'taki White Noise gizlilik denetimleri cihaz kasasını, bildirimleri, ağ isteklerini ve yerel kişi engellemeyi kapsar. Şifreli sohbetler mesaj içeriğini korur. Herkese açık profiliniz, indirdiğiniz dosyalar ve bazı uygulama ayarları bu korumanın dışındadır.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve aksi belirtilmedikçe Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Cihaz kasasını kilitleyin

Durum çubuğunda veya sohbet listesinin menüsünde **Lock now** düğmesini seçin. Dilerseniz **Ctrl+P** tuşlarına basıp komut listesinden de seçebilirsiniz. Kilitleme, uygulamanın bağlantılarını kapatır ve kasa anahtarını ve oturum durumunu bellekten temizler. Pencere parola ekranında açık kalır. Yeniden bağlanmak için kasa parolanızı girin.

White Noise'u kilitlediğinizde veya yeniden başlattığınızda uzak imzalayıcı kullanan hesabın bağlantısı kesilir. Gizli kimlik anahtarı imzalayıcıda kalır. Cihaz kasası, kayıtlı istemci oturumu anahtarlarıyla yerel anahtarları tutar.

**Close to tray** yalnızca pencereyi gizler ve kasa açık kalır. Bu kılavuzlar kullanılmadığında otomatik kilitleme, biyometrik oturum açma veya ekran görüntüsü engelleme işlevlerini kapsamaz. Bilgisayarınızın başından ayrılırken ekranını da kilitleyin.

Kasa parolanızı güvenli bir yerde saklayın. Unutursanız kasayı ve içindeki şifreli gizli verileri silmeniz gerekir. Cihaz değiştirmeden veya verileri silen bir sıfırlama yapmadan önce [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu okuyun.

## Yerel olarak nelerin saklandığını anlayın

Kasa, hesabın gizli bilgilerini ve gönderim kuyruğu ile medya önbelleği gibi yerel depoları şifreleyen anahtarı korur. Klasörün tamamı değil, yalnızca bu depolar şifrelenir. White Noise taslakları, özel takma adları, engelleme durumunu ve diğer ayarları ayrı bir ayar dosyasına yazar. Gizlenen mesajların kimliklerini de ayrı tutar. Kasa parolası bu dosyaları korumaz.

Kaydettiğiniz veya dışa aktardığınız dosyalar da kasanın koruması dışındadır. Bilgisayar hesabınızı ve depolama alanınızı koruyun, yedekleri paylaşmadan önce gözden geçirin. Uygulamanın veri klasörü **Settings > Privacy & storage > Data folder** altında görünür. Linux'ta bazı yapılandırma dosyaları farklı konumlarda olabilir.

Windows'ta yükleyici de taşınabilir ZIP de `%LOCALAPPDATA%\whitenoise` veri klasörünü kullanır. White Noise'u kaldırmak veya yükleyiciyi yeniden çalıştırmak bu klasörün içeriğini siler. Önce [White Noise'u yükleme ve kurma](/docs/get-started/install/linux#windows) bölümündeki uyarıyı okuyun.

## Otomatik bağlantı isteklerini sınırlayın

Mesaj bağlantılarının otomatik getirilmesini istemiyorsanız **Settings > Connection** ekranını açıp varsayılan olarak açık olan **Link previews** ayarını kapatın. Önizlemeyi sağlayan sunucular IP adresinizi görebilir. Ayarı kapatmak yalnızca yeni otomatik önizlemeleri durdurur. Önceki istekleri veya ek indirmelerini etkilemez.

Bir mesaj bağlantısını açmak, tarayıcınıza vermeden önce sitesi ve tam URL'siyle birlikte **Open this link?** (Bu bağlantı açılsın mı?) sorusunu gösterebilir. **Open** (Aç) seçeneğini seçmeden önce ikisini de kontrol edin. **Always open links to this site** (Bu sitenin bağlantılarını her zaman aç) seçeneğini seçmek, o siteye ait sonraki onayları atlar. Bir siteyi **Trusted link sites** (Güvenilen bağlantı siteleri) altından kaldırın veya listenin onayını geri getirmek için **Forget all** (Tümünü unut), ardından **Confirm forget all** (Tümünü unutmayı onayla) seçeneğini kullanın.

Bağlantı açma onayı otomatik önizleme isteklerini durdurmaz. Bunun için önizleme ayarını ayrıca kapatın.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Önceki bir sürümde Link previews açık ve Share usage and diagnostics kapalı olan gizlilik sekmesi." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Önceki bir sürümde bağlantı önizlemeleri ve tanılama paylaşımı. Güncel sürümde Link previews, Settings > Connection altında, tanılama paylaşımı ise Settings > Privacy &amp; storage altındadır. Büyütmek için görseli seçin.</figcaption></figure>

<a id="location-cards"></a>

## Konumlar

İlk konum kartı harita verilerini yüklemeden önce izin ister. Seçiminizi daha sonra **Settings > Connection > Location maps** yolundan değiştirebilirsiniz. Harita görsellerini sağlayan OpenStreetMap, IP adresinizi ve görüntülediğiniz bölgeyi görür. Yer adlarını sağlamak için Nominatim'e yaklaşık 100 m hassasiyetle yuvarlanmış konum gider. **Link previews** ayarını kapatmak bu kartları da gizler.

**Open locations in** ayarı, kartın dış bağlantısı için OpenStreetMap, Apple Maps, Kagi Maps veya Google Maps'i seçmenizi sağlar. Bağlantıyı açtığınızda konum seçtiğiniz siteye gönderilir. Kart OpenStreetMap kullanmaya devam eder.

Mesaj alanındaki **More tools** altında bulunan **Send location**, haritada işaretlediğiniz noktayı sohbete gönderir. **Send location** düğmesini seçene kadar hiçbir şey gönderilmez. Linux'ta **Use current location** seçeneği konumunuzu sistemden ister. Windows'ta bu seçenek konumun alınamadığını bildirir, bu yüzden haritada noktayı kendiniz işaretleyin.

## Bildirim önizlemeleri

**Settings > Notifications** ekranını açıp **Message previews** ayarını kapatırsanız mesaj metni yerine **New message** görünür. Bildirimin başlığı yine masaüstüne gider. Başlığın da görünmesini istemiyorsanız **Desktop notifications** ayarını kapatın. Sisteminizin bildirim ve kilit ekranı ayarlarını da gözden geçirin.

Engellediğiniz kişiler ve sessize aldığınız sohbetler bildirim oluşturmaz. Diğer koşulları [Bildirimler](/docs/using/notifications/linux) bölümünde bulabilirsiniz.

## Bir kişiyi engelleyin

1. Kişinin iletişim sayfasını açın.
2. **Block** (Engelle) seçeneğini seçin, **Block this contact?** (Bu kişi engellensin mi?) sorusunu okuyun, ardından **Block** ile onaylayın.

Engelleme yereldir ve hiçbir şey yayımlanmaz. Siz yeniden gösterene kadar kişinin mesajları gizli kalır ve aranızdaki doğrudan sohbetin mesaj alanı kaybolur. Geçmiş saklanır. Mesajlaşmaya devam etmek için kişinin sayfasında veya doğrudan sohbette **Unblock** seçeneğini kullanın. Kişi ortak gruplarda kalır ve diğer cihazlardaki mesaj kopyaları silinmez.

Mobil uygulamalardaki **Engelle ve Bildir** işlemi masaüstü uygulamasında yoktur. Birini bulmak ve yerel kişi etiketlerinizi yönetmek için [Kişiler](/docs/using/contacts/linux) bölümüne bakın.

## Proxy ve tanılama sınırları

**Settings > Connection > SOCKS5 proxy** altında **Use a SOCKS5 proxy** ayarı bulunur. Değişikliklerin geçerli olması için kaydedin ve uygulamayı yeniden başlatın. Röle adları proxy üzerinden çözümlenir ancak medya sunucusu kontrolleri yerel DNS kullanır. Harici tarayıcılar, diğer uygulamalar ve Windows güncelleme denetimleri proxy'yi atlar; dolayısıyla bu ayar yalnızca White Noise'un röle ve uygulama bağlantılarını kapsar.

**Share usage and diagnostics** ve **Audit logs** ayrı ayarlardır ve ikisi de başlangıçta kapalıdır. Ölçümlerde kurulum tanımlayıcısı, uygulama ve cihaz bilgileri ve röle etiketleri yer alabilir. Ölçüm toplayıcısı IP adresinizi alır. Denetim günlükleri tanılama etkinliklerini ve özetlenmiş tanımlayıcıları içerir. Sunucudaki saklama koşulları ve denetim toplayıcısının verileri nasıl aktardığı doğrulanmamıştır. Ayarları açmadan veya günlükleri paylaşmadan önce [tanılama ve yerel günlükler](/docs/settings/linux/diagnostics) bölümüne bakın.

Nostr profiliniz ve profil resminiz herkese açıktır. Yayımlamaktan rahatsız olmayacağınız bir ad ve fotoğraf kullanın; şifreli sohbet ekleri farklı bir yol izler. [Profiliniz](/docs/using/profiles/linux) sayfasına ve [gizlilik politikasına](/privacy) bakın.

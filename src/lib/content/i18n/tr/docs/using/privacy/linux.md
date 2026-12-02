# Gizlilik denetimleri

Linux gizlilik denetimleri cihaz kasasını, bildirimleri, ağ isteklerini ve yerel kişi engellemeyi kapsar. Şifreli sohbetler, herkese açık profil bilgilerini, indirilen dosyaları veya her uygulama ayarını gizli yapmaz.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Cihaz kasasını kilitleyin

Durum çubuğunda **Lock now** (Şimdi kilitle) seçeneğini seçin veya **Ctrl+P** tuşlarına basıp komut paletinden seçin. Kilitlemek, çalışma zamanının bağlantılarını kapatır, kasa anahtarını ve oturum durumunu temizler ve pencereyi kapatmadan parola ekranına döner. Yeniden bağlanmak için kasa parolanızı girin ve **Unlock** (Kilidi aç) seçeneğini seçin.

Oturumu kapatmadan uygulamayı kilitler veya yeniden başlatırsanız uzak imzalayıcıyla bağlantı kesilir. Hesabın özel anahtarı imzalayıcıda kalır. Cihaz kasasında kayıtlı istemci oturumunun anahtarları ve yerel anahtarlar saklanır.

**Close to tray** (Tepsiye kapat) yalnızca pencereyi gizler. Bir kasa kilidi değildir. Bu rehberler Linux'ta otomatik boşta kilitleme, biyometrik kilit açma veya ekran görüntüsü engelleme denetimi olduğunu belirlemez. Bilgisayardan ayrılırken masaüstünüzün ekran kilidini de kullanın.

Kasa parolasını güvende tutun. Şifreli gizli bilgileri koruyan bir parola kurtarma yöntemi yoktur. Cihaz değiştirmeden veya yıkıcı bir sıfırlama kullanmadan önce [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/linux) sayfasını okuyun.

## Yerel olarak nelerin saklandığını anlayın

Kasa, hesap gizli bilgilerini ve gönderim kuyruğu ile medya önbelleği gibi şifreli yerel depolar için kullanılan bir anahtarı korur. Tam klasör şifrelemesi değildir. İncelenen istemci; taslaklar, özel takma adlar ve engellenme durumu dahil ayarları ayrı bir ayar JSON dosyasına yazar; gizlenen mesaj kimlikleri de ayrı olarak saklanır. Bu dosyaların kasa parolasıyla korunduğunu varsaymayın.

Bilerek kaydettiğiniz veya dışa aktardığınız dosyalar da bu korumanın dışındadır. Linux hesabınızı ve depolama alanınızı koruyun ve yedekleri paylaşmadan önce gözden geçirin. **Settings > Storage > Location** (Ayarlar > Depolama > Konum) uygulamanın veri klasörünü gösterir, her ayrı yapılandırma dosyasını göstermez.

## Otomatik bağlantı isteklerini sınırlayın

Mesaj bağlantılarının otomatik getirilmesini istemiyorsanız **Settings > Advanced > Privacy** (Ayarlar > Gelişmiş > Gizlilik) yolunu açın ve **Link previews** (Bağlantı önizlemeleri) seçeneğini kapatın. Varsayılan olarak açıktır. Önizleme sunucuları IP adresinizi görebilir ve bu anahtar, önceki istekleri geri çağırmaz, yalnızca yeni otomatik önizlemeleri durdurur. Ek indirmelerini durdurmaz.

Bir mesaj bağlantısını açmak, tarayıcınıza vermeden önce sitesi ve tam URL'siyle birlikte **Open this link?** (Bu bağlantı açılsın mı?) sorusunu gösterebilir. **Open** (Aç) seçeneğini seçmeden önce ikisini de kontrol edin. **Always open links to this site** (Bu sitenin bağlantılarını her zaman aç) seçeneğini seçmek, o siteye ait sonraki onayları atlar. Bir siteyi **Trusted link sites** (Güvenilen bağlantı siteleri) altından kaldırın veya listenin onayını geri getirmek için **Forget all** (Tümünü unut), ardından **Confirm forget all** (Tümünü unutmayı onayla) seçeneğini kullanın.

Bağlantı açma onayı, otomatik önizleme isteklerini engellemez. Amacınız buysa önizlemeleri ayrıca kapatın.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Link previews etkin, Share usage and diagnostics devre dışı olarak gösteren Privacy sekmesi." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Bağlantı önizlemeleri ve tanılama paylaşımı ayrı denetimlerdir. Önizleme sunucuları IP adresinizi alabilir. Büyütmek için görsele dokunun.</figcaption></figure>

## Konum kartları

İlk konum kartı, harita verilerini yüklemeden önce sorar. **Advanced > Privacy > Location maps** (Gelişmiş > Gizlilik > Konum haritaları) bu seçimi daha sonra değiştirir. Harita karoları OpenStreetMap'ten gelir ve Nominatim, yer adları için üç ondalık basamağa yuvarlanmış koordinatları alır. Link previews'ı kapatmak bu kartları da gizler.

**Open locations in** (Konumları şurada aç) kartın dış bağlantısı için OpenStreetMap, Apple Maps, Kagi Maps veya Google Maps arasında seçim yapar. Bu bağlantıyı açmak konumu seçilen siteye gönderir; kartın kendisi yine OpenStreetMap kullanır. İncelenen Linux uygulaması alınan konumları gösterir ancak mevcut konumunuzu paylaşmaz.

## Bildirim önizlemeleri

Gövdeyi **New message** (Yeni mesaj) ile değiştirmek için **Settings > Notifications** (Ayarlar > Bildirimler) yolunu açın ve **Show message preview** (Mesaj önizlemesini göster) seçeneğini kapatın. Bildirim başlığı yine de masaüstüne iletilir; bu yüzden anonim bildirim modu değildir. Bu açığa çıkma uygun değilse **Desktop notifications** (Masaüstü bildirimleri) seçeneğini kapatın ve masaüstünüzün bildirim ile kilit ekranı ayarlarını da gözden geçirin.

Engellenen göndericiler ve sessize alınmış görüşmeler olağan yeni mesaj bildirimlerini tetiklemez. Diğer koşullar için [Bildirimler](/docs/using/notifications/linux) sayfasına bakın.

## Bir kişiyi engelleyin

1. Kişinin kişi/profil sayfasını açın.
2. **Block** (Engelle) seçeneğini seçin, **Block this contact?** (Bu kişi engellensin mi?) sorusunu okuyun, ardından **Block** ile onaylayın.

Engelleme yereldir: hiçbir şey yayımlanmaz. Mesajları bir Show (Göster) denetiminin arkasında daraltılır, geçmiş kalır ve onunla doğrudan sohbetin artık mesaj yazma alanı olmaz. Mesajlaşmaya devam etmek için kişinin sayfasında veya doğrudan sohbette **Unblock** (Engeli kaldır) seçeneğini seçebilirsiniz. Bu, kişiyi ortak gruplardan çıkarmaz veya mesajların diğer cihazlardaki kopyalarını silmez.

Linux, bu denetimlerde mobil **Block and Report** akışını sunmaz. Bir kişiyi bulmak ve yerel etiketlerinizi yönetmek için [Kişiler](/docs/using/contacts/linux) sayfasına bakın.

## Proxy ve tanılama sınırları

**Network & relays** (Ağ ve röleler) bölümünde **Use a SOCKS5 proxy** (SOCKS5 proxy kullan) vardır. Uygulamak için değişiklikleri kaydedin ve yeniden başlatın. Röle adları proxy üzerinden çözümlenir, ancak medya sunucusu kontrolleri yine yerel DNS kullanır. Harici tarayıcılar ve diğer uygulamalar bu ayarı kullanmaz. Anahtarı cihaz genelinde bir anonimlik garantisi olarak görmeyin.

**Share usage and diagnostics** (Kullanım ve tanılama verilerini paylaş) ve **Audit logs** (Denetim günlükleri), her ikisi de başlangıçta kapalı, ayrı isteğe bağlı denetimlerdir. Metrikler bir kurulum tanımlayıcısını, uygulama/cihaz ayrıntılarını ve röle etiketlerini içerebilir ve toplayıcıları IP adresinizi alır. Denetim günlükleri tanılama etkinliğini ve özetlenmiş (hash) tanımlayıcıları içerir. Linux sunucu saklama süresi ve denetim izleyicisinin aktarım davranışı bu rehberlerde belirlenmemiştir; günlükleri etkinleştirmeden veya paylaşmadan önce [Linux tanılama ve yerel günlükler](/docs/settings/linux/diagnostics) sayfasına bakın.

Nostr profiliniz ve profil resminiz herkese açıktır. Yayımlamaktan rahatsız olmayacağınız bir ad ve fotoğraf kullanın; şifreli sohbet ekleri farklı bir yol izler. [Profiliniz](/docs/using/profiles/linux) sayfasına ve [gizlilik politikasına](/privacy) bakın.

# Kişiler

Gezinme çubuğundaki **People** (Kişiler) ekranı kişilerinizi listeler. Bu ekrandan bir kişiyle sohbet açabilir veya kişi listenizi istemciler arasında taşıyabilirsiniz.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Bir kişiyi açın ve sohbet başlatın

1. People listesinden bir arkadaşınızı seçin.
2. Adını ve açık anahtarını inceleyin. Sayfa, mümkün olduğunda anahtar paketi durumunu, ortak röleleri ve ortak grupları da gösterir.
3. **Start chat** (Sohbet başlat) düğmesine tıklayın.

Chats ekranındaki **New chat** (Yeni sohbet) seçeneğini kullanıp kişi seçicide arama da yapabilirsiniz. [Mesaj gönderin](/docs/get-started/first-message/linux) sayfasına bakın.

Görünen ad benzersiz bir tanımlayıcı değildir. Tanıdık bir ada veya resme güvenmeden önce kişinin açık anahtarını zaten güvendiğiniz bir kanaldan karşılaştırın.

## Birine özel bir takma ad verin

1. Kişiyi açın.
2. **Nickname** (Takma ad) alanına bir etiket girin.
3. Kaydetmek için Enter tuşuna basın.

Takma ad, arkadaşınızın yayımlanmış Nostr profilini değiştirmeden yalnızca sizin cihazınızda görünen adı değiştirir. Takma adı kaldırmak için alanı temizleyip Enter tuşuna basın. Takma adlar cihazda kalır, ancak dışa aktarılan kişi listesine dahil edilir. Bu dosyayı özel tutun.

## Özel not ve fotoğraf ekleyin

> **Oturumu kapatmadan önce:** Hesabınızın oturumunu kapattığınızda özel not ve fotoğraflar bu cihazdan silinir. Ayar yedekleri bunları içermez.

1. Kişiyi açın ve **PRIVATE NOTE AND PHOTO** bölümünü bulun.
2. **Edit private note and photo** seçeneğini seçin.
3. **Private note** alanına yazın. Yalnızca sizin göreceğiniz bir fotoğraf için **Choose photo** veya **Change photo** seçeneğini kullanın. Fotoğrafı kaldırmak için **Remove private photo** seçeneğini kullanın.
4. **Save** (Kaydet) düğmesini seçin.

Not ve fotoğraf cihaz kasanızla şifrelenir. Asla yayımlanmaz ve kişi listesi dışa aktarımına eklenmez.

## Bir kişinin açık anahtarını kopyalayın veya gösterin

**IDENTITY** bölümünde `npub` yanındaki **Copy** düğmesini kullanın veya bir başkasının ekrandaki QR kodunu taramasını sağlayın. Kendi hesabınızı paylaşmak için [Profiliniz](/docs/using/profiles/linux#share-your-public-key) bölümüne bakın.

## Kişileri dışa aktarın

> Dışa aktarılan bir kişi dosyası White Noise dışında okunabilir. Adları, açık anahtarları, özel takma adlarınızı ve engellenme durumunu içerir. Uygun bir yere kaydedin ve paylaşmadan önce kontrol edin.

1. **People** ekranını açın.
2. Kişi panelinin altında **Export CSV** (CSV olarak dışa aktar) veya **Export JSON** (JSON olarak dışa aktar) düğmesine tıklayın.
3. Kaydetme penceresinde bir dosya konumu seçin.

Bu düğmeler listenizde kişi varsa görünür. Dışa aktarılan dosya yalnızca kişi listesidir. Hesabınızın, mesajlarınızın, özel notlarınızın veya grup şifreleme durumunun yedeği değildir.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Önceki bir sürümde, kişi arama ve Import contacts denetimlerini içeren boş People paneli." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">Önceki sürümün People panelinde kişi arama ve Import contacts düğmesi. Kişi ekledikten sonra dışa aktarma düğmeleri de görünür. Büyütmek için görseli seçin.</figcaption></figure>

## Kişileri içe aktarın

> İçe aktarma, takip işlemleri aracılığıyla kişileri Nostr kişi listenize ekler. Yayımlanmış kişi listeniz özel bir adres defteri değildir. Takma adlar ve engellenme durumu, yeni eklenen kayıtlar için yerel olarak geri yüklenir.

1. **People** ekranını açıp panelin altındaki **Import contacts** düğmesine tıklayın.
2. Dışa aktarılmış bir `.csv` veya `.json` kişi dosyası seçin.
3. **Contacts imported:** mesajını bekleyin. Mesaj eklenen, atlanan ve eklenemeyen kişi sayısını gösterir.

Mevcut kişiler ve yinelenen açık anahtarlar atlanır ve olduğu gibi kalır. İçe aktarılan adlar kimsenin Nostr'dan getirilen yayımlanmış profil adını değiştirmez.

White Noise masaüstü uygulamasından aldığınız bir dışa aktarma dosyasını örnek alın. CSV dosyalarında başlık tam olarak `name,npub,nickname,blocked` olmalı ve blocked sütununda `true` veya `false` yazmalıdır. JSON dosyasında bir kayıt dizisi bulunmalıdır. Her kayıtta tam olarak `name`, `npub`, `nickname` (metin) ve `blocked` (mantıksal değer) alanları olmalıdır. Her açık anahtarın geçerli bir `npub` olması gerekir.

İçe aktarma başarısız olursa hatada belirtilen kaydı düzeltip yeniden deneyin. Röle hatası varsa yeniden denemeden önce [Linux ve Windows ayarları](/docs/settings/linux#connection) bölümündeki **Settings > Connection** ekranını kontrol edin. Daha önce eklenmiş kişiler atlanır.

## Birini kaldırın veya engelleyin

> Bir kişiyi kaldırmak, yayımlanmış kişi listenizi değiştirir. Hiçbirinizi zaten ortak olduğunuz gruplardan çıkarmaz.

Kişinin sayfasında **Remove contact** seçeneğini seçin. **Remove this contact?** mesajını okuyup **Remove** düğmesiyle onaylayın.

Engelleme ayrı ve yerel bir işlemdir. Kişinin mesajlarını gizlemek ve onunla doğrudan mesajlaşmayı durdurmak için **Block** seçeneğini seçip onaylayın. Engelleme işlemi yayımlanmaz. Engeli kaldırmak için **Unblock** seçeneğini kullanın. Engelleme, kişiyi ortak gruptan çıkarmaz veya daha önce aldığı mesajları silmez. Bkz. [Gizlilik denetimleri](/docs/using/privacy/linux).

## İlgili

- [Profiliniz](/docs/using/profiles/linux)
- [Gruplar](/docs/using/groups/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)

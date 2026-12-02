# Kişiler

**People** (Kişiler) listesine göz atmak, görüşme başlatmak veya bir kişi listesini istemciler arasında taşımak için **Contacts** (Kişiler) sayfasını açın.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Bir kişiyi açın ve sohbet başlatın

1. People listesinden bir kişi seçin.
2. Adını ve açık anahtarını inceleyin. Sayfa, mümkün olduğunda anahtar paketi durumunu, ortak röleleri ve ortak grupları da gösterir.
3. **Start chat** (Sohbet başlat) düğmesine tıklayın.

Chats ekranındaki **New chat** (Yeni sohbet) seçeneğini kullanıp kişi seçicide arama da yapabilirsiniz. [Mesaj gönderin](/docs/get-started/first-message/linux) sayfasına bakın.

Görünen ad benzersiz bir tanımlayıcı değildir. Tanıdık bir ada veya resme güvenmeden önce kişinin açık anahtarını zaten güvendiğiniz bir kanaldan karşılaştırın.

## Birine özel bir takma ad verin

1. Kişiyi açın.
2. **Nickname** (Takma ad) alanına bir etiket girin.
3. Kaydetmek için Enter tuşuna basın.

Takma ad, kişinin yayımlanmış Nostr profilini değil, yerel etiketlerinizi değiştirir. Kaldırmak için alanı temizleyin ve Enter tuşuna basın. Takma adlar yalnızca yereldir, ancak kişi dışa aktarımları bunları içerir; bu yüzden bir dışa aktarımı yalnızca herkese açık bilgi içeriyormuş gibi paylaşmayın.

## Bir kişinin açık anahtarını kopyalayın veya gösterin

`npub` yanındaki **Copy** (Kopyala) düğmesine tıklayın veya kişinin kodunu görüntülemek için **Show as QR** (QR olarak göster) düğmesine tıklayın. Bunun yerine kendi hesabınızı paylaşmak için [Profiliniz](/docs/using/profiles/linux#share-your-public-key) sayfasını açın.

## Kişileri dışa aktarın

> Dışa aktarılan bir kişi dosyası White Noise dışında okunabilir. Adları, açık anahtarları, özel takma adlarınızı ve engellenme durumunu içerir. Uygun bir yere kaydedin ve paylaşmadan önce kontrol edin.

1. Contacts sayfasını açın.
2. Kişi panelinin altında **Export CSV** (CSV olarak dışa aktar) veya **Export JSON** (JSON olarak dışa aktar) düğmesine tıklayın.
3. Kaydetme penceresinde bir dosya konumu seçin.

Bu düğmeler, kişileriniz olduğunda görünür. Bu bir kişi listesi dışa aktarımıdır; hesabınızın, mesajlarınızın veya grup şifreleme durumunun yedeği değildir.

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="Search contacts ve Import contacts denetimleri bulunan boş People çubuğu." loading="lazy" width="365" height="250" /></a><figcaption class="type-small">People çubuğu kişi aramasını ve Import contacts düğmesini içerir. Dışa aktarma denetimleri kişiler oluştuktan sonra görünür. Büyütmek için görsele dokunun.</figcaption></figure>

## Kişileri içe aktarın

> İçe aktarma, takip işlemleri aracılığıyla kişileri Nostr kişi listenize ekler. Yayımlanmış kişi listeniz özel bir adres defteri değildir. Takma adlar ve engellenme durumu, yeni eklenen kayıtlar için yerel olarak geri yüklenir.

1. Contacts sayfasını açın ve çubuğun altındaki **Import contacts** (Kişileri içe aktar) düğmesine tıklayın.
2. Dışa aktarılmış bir `.csv` veya `.json` kişi dosyası seçin.
3. Eklenen ve atlanan kişi sayıları ile kaç kişinin eklenemediğini gösteren sonucu bekleyin.

Var olan kişiler ve yinelenen açık anahtarlar üzerine yazılmak yerine atlanır. İçe aktarılan adlar, Nostr'dan alınan, kişinin yayımlanmış profil adının yerini almaz.

Uyulacak biçim olarak bir White Noise Linux dışa aktarımını kullanın. CSV dosyalarında tam olarak `name,npub,nickname,blocked` başlığı olmalı, engellenme sütununda `true` veya `false` yer almalıdır. JSON dosyalarında tam olarak `name`, `npub`, `nickname` (dizeler) ve `blocked` (bir boolean) içeren bir kayıt dizisi olmalıdır. Her açık anahtar geçerli bir `npub` olmalıdır.

Bir içe aktarma başarısız olursa adı verilen kaydı düzeltin ve yeniden içe aktarın. Röle hatasında yeniden denemeden önce [Linux ayarları](/docs/settings/linux) sayfasını kontrol edin; önceden eklenen kişiler atlanır.

## Birini kaldırın veya engelleyin

> Bir kişiyi kaldırmak, yayımlanmış kişi listenizi değiştirir. İkinizi de zaten ortak olduğunuz gruplardan çıkarmaz.

Kişi sayfasında **Remove contact** (Kişiyi kaldır) seçeneğini seçin ve **Remove** (Kaldır) ile onaylayın.

Engelleme ayrı, yerel bir eylemdir. Mesajlarını gizlemek ve onunla doğrudan mesajlaşmayı engellemek için **Block** (Engelle) seçeneğini seçin ve onaylayın. Bu engelleme hiçbir şey yayımlamaz. **Unblock** (Engeli kaldır) bunu geri alır. Engelleme, kişiyi ortak bir gruptan çıkarmaz ve onun zaten aldığı mesajları silmez; [Gizlilik denetimleri](/docs/using/privacy/linux) sayfasına bakın.

## İlgili

- [Profiliniz](/docs/using/profiles/linux)
- [Gruplar](/docs/using/groups/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)

# Mesaj gönderin

Hem sizin hem de arkadaşınızın White Noise'a ya da uyumlu başka bir Marmot istemcisine, bağlı bir hesaba ve yayımlanmış davet anahtarlarına sahip olması gerekir. Arkadaşınızı `npub` ile başlayan bir Nostr açık anahtarı tanımlar; yalnızca bir Nostr profilinin olması, şifreli sohbet davetlerini almaya hazır olduğu anlamına gelmez.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Kurulumunuzu kontrol edin

İlk sohbetinizi başlatana kadar **Chats** ekranı kısa bir kontrol listesi gösterir. Önce **Connect to relays** (Rölelere bağlan) ve **Publish your key package** (Anahtar paketinizi yayımlayın) adımlarını kontrol edin. Rölelere yeniden bağlanmayı denemek için **Check now**, mevcut bir paket aramak için **Check for a key package** seçeneğini kullanın. Yayımlanmış paket yoksa **Publish** düğmesini seçin. Tamamlanan satırda **Key package published** yazar.

Hesabınız uzak bir imzalayıcı kullanıyorsa onu açık tutun ve istekleri orada onaylayın. Bağlantısı kopmuş bir imzalayıcı, röleler bağlı olsa bile işlemleri geciktirebilir.

<a id="start-with-a-nostr-address-instead"></a>

## Doğrudan sohbet başlatın

1. **Chats** ekranından veya kontrol listesinden **New chat** (Yeni sohbet) seçeneğini seçin.
2. **Search by name or Nostr address, or paste a public key...** alanına kişinin adını ya da `name@example.com` gibi bir Nostr adresini yazın veya kişinin `npub` anahtarını yapıştırın.
3. Arkadaşınızı seçin. Bir anahtar yapıştırdığınızda veya adres bulunduğunda **Start chat** (Sohbet başlat), onunla zaten bir sohbetiniz varsa **Open chat** (Sohbeti aç) görünür. White Noise görüşmeyi oluşturur ve açar.

Arama sonucunda **This key has a typo.** yazarsa anahtardaki her karakteri aslıyla karşılaştırın. Bir arkadaşınızın kişi bilgileri sayfasını açıp **Start chat** seçeneğini de kullanabilirsiniz. Kişi kaydetme adımları için [Kişiler](/docs/using/contacts/linux) bölümüne bakın.

Sohbet başlatmadan önce açık anahtarı güvendiğiniz bir kanaldan doğrulayın. Herkes tanıdık bir ad ve fotoğrafla profil yayımlayabilir.

## Grup sohbeti başlatın

1. **New chat** ekranında **New group** (Yeni grup) seçeneğini seçin.
2. **Group name** alanına bir grup adı girin. Fotoğraf, **Description** (Açıklama) ve **Disappearing messages** (Kaybolan mesajlar) isteğe bağlıdır.
3. **Members** (Üyeler) bölümünde kişi arayın veya bir ya da daha fazla açık anahtar yapıştırıp **Add** düğmesini seçin. Nostr adresi kullanıyorsanız **Look up** seçeneğini kullanıp kimi bulduğunu kontrol edin.
4. **Create group** (Grubu oluştur) düğmesini seçin.

Bir grupta sizden başka en az bir üye olmalıdır. Grubu yönetmek için [Gruplar](/docs/using/groups/linux) bölümüne bakın.

Birinin davet anahtarı olmadığı için grubu oluşturamazsanız ondan uyumlu istemcisini açmasını, rölelere bağlanmasını ve bir anahtar paketi yayımlamasını isteyin.

## İlk mesajınızı gönderin

1. Görüşmeyi açın. Boş bir sohbette **No messages yet** (Henüz mesaj yok) yazar.
2. **Send a message...** (Mesaj gönderin...) alanına yazın.
3. Göndermek için **Enter** tuşuna basın. Yeni satır için **Shift+Enter** kullanın.

Beklenen sonuç: Mesajınız görüşmede görünür. Cihazınızdaki gönderim sonucu, mesajı birinin aldığını veya okuduğunu kanıtlamaz. Çevrimdışı yazılan mesajlar, bağlantı yeniden kurulana kadar bu cihazın gönderim kuyruğunda bekler. Kasayı silmek veya hesabı kaldırmak bağlantı sorununu çözmez ve bekleyen mesajları siler.

**You can't send messages to someone you blocked.** uyarısını görürseniz kişinin kimliğini kontrol edin. Yalnızca doğrudan mesajlaşmaya devam etmek istiyorsanız **Unblock** (Engeli kaldır) seçeneğini seçin. Diğer hatalarda hata ayrıntılarını saklayın ve [Teslim sorunları](/docs/troubleshooting/delivery) ile [tanılama](/docs/settings/linux/diagnostics) bölümlerine bakın.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Toplantı gündemini sincaplar ödünç aldı adlı kurgusal taslağı, ek ve mikrofon düğmelerini gösteren mesaj alanı." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Önceki bir sürümün mesaj alanındaki kurgusal taslak. Ataş ek ekler, mikrofon düğmesi kayıt başlatır. Mesaj gönderilmedi. Büyütmek için görseli seçin.</figcaption></figure>

## Bir davete yanıt verin

Bekleyen bir görüşmede **You were invited to this chat.** veya **You were invited to this group.** yazar. Katılmak için **Accept** (Kabul et), geri çevirmek için **Decline** (Reddet) seçeneğini seçin. Reddettiğiniz sohbet listenizden kalkar. Daha sonra katılmak için yeni davet gerekir. Kabul etmeden önce daveti okuyun. Bir daveti reddetmek için hesabınızı kaldırmayın.

Kendi adresinizi paylaşmak için **Settings > Account & devices** yolunu açın ve **Public key (npub)** yanındaki **Copy** düğmesini kullanın. Paylaşabileceğiniz anahtar npub'dur. Gizli `nsec` anahtarınızı veya yedek parolanızı paylaşmayın.

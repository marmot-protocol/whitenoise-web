# Mesaj gönderin

İki kişinin de White Noise'a ya da uyumlu başka bir Marmot istemcisine, bağlı bir hesaba ve yayımlanmış davet anahtarlarına sahip olması gerekir. Kişiyi `npub` ile başlayan bir Nostr açık anahtarı tanımlar; yalnızca bir Nostr profilinin olması, kişinin şifreli sohbet davetlerini almaya hazır olduğu anlamına gelmez.

Metin, [incelenmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, sentetik çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Kurulumunuzu kontrol edin

Chats ekranında **Get started** (Başlayın) görünüyorsa önce **Connect to relays** (Rölelere bağlan) ve **Publish your key package** (Anahtar paketinizi yayımlayın) adımlarını kontrol edin. Bekleyen bir kontrolü yenilemek için **Check now** (Şimdi kontrol et) seçeneğini, gerekirse ardından **Publish** (Yayımla) seçeneğini kullanın. Tamamlanan anahtar paketi satırında **Key package published** (Anahtar paketi yayımlandı) yazar.

Hesabınız uzak bir imzalayıcı kullanıyorsa onu açık tutun ve istekleri orada onaylayın. Bağlantısı kopmuş bir imzalayıcı, röleler bağlı olsa bile işlemleri geciktirebilir.

## Doğrudan sohbet başlatın

1. Chats ekranından veya **Get started** kontrol listesinden **New chat** (Yeni sohbet) seçeneğini seçin.
2. Kayıtlı bir kişiyi bulmak için **Search contacts...** (Kişilerde ara...) alanını kullanın.
3. Kişiyi seçin. White Noise görüşmeyi oluşturur ve açar.

Ayrıca bir kişinin iletişim sayfasını açıp **Start chat** (Sohbet başlat) seçeneğini seçebilirsiniz. Kişi, kişi listenizde yoksa [Kişiler](/docs/using/contacts/linux) sayfasına bakın.

## Bunun yerine Nostr adresiyle başlayın

Yeni sohbet ekranındaki kişi araması bir kişi seçicidir; mobildeki adres girme ekranı değildir. Kişi olarak kayıtlı olmayan biriyle grup oluşturmak için:

1. **New chat** ekranında **New group** (Yeni grup) seçeneğini seçin.
2. Bir **Group name** (Grup adı) girin. Fotoğraf isteğe bağlıdır.
3. **First member** (İlk üye) alanına kişinin npub'unu yapıştırın veya bir kişi arayıp seçin.
4. **Create group** (Grubu oluştur) seçeneğini seçin. Girdiğiniz adresten önce profilin bulunması gerekiyorsa düğmede **Look up** (Ara) yazabilir. Grubu oluşturmadan önce bulunan profilin doğru kişiye ait olduğunu kontrol edin.

Bir grubun sizden başka bir ilk üyeye ihtiyacı vardır. Bu işlem bir grup oluşturur, özel bir doğrudan sohbet araması değildir. Yönetimi için [Gruplar](/docs/using/groups/linux) sayfasına bakın.

Kişinin davet anahtarı olmadığı için oluşturma başarısız olursa ondan uyumlu istemcisini açmasını, rölelere bağlanmasını ve bir anahtar paketi yayımlamasını isteyin. Yeniden denemeden önce açık anahtarını güvendiğiniz bir kanaldan doğrulayın.

## İlk mesajınızı gönderin

1. Görüşmeyi açın. Boş bir sohbette **No messages yet** (Henüz mesaj yok) yazar ve ilk mesajı göndermeye davet eder.
2. **Send a message...** (Mesaj gönderin...) alanına yazın.
3. Göndermek için **Enter** tuşuna basın. Yeni satır için **Shift+Enter** kullanın.

Beklenen sonuç: metniniz görüşmede görünür. Yerel bir gönderim sonucu, diğer kişinin mesajı aldığını ya da okuduğunu kanıtlamaz. Çevrimdışıyken yazılan mesajlar, yeniden bağlanmak üzere cihazın gönderim kuyruğuna girer; bağlantı sorununu gidermek için kasayı silmeyin veya hesabı kaldırmayın.

**You can't send messages to someone you blocked** (Engellediğiniz birine mesaj gönderemezsiniz) görürseniz kişinin kimliğini kontrol edin ve yalnızca doğrudan mesajlaşmaya yeniden başlamak istiyorsanız **Unblock** (Engeli kaldır) seçeneğini seçin. Diğer hatalarda hata ayrıntılarını saklayın ve [Teslim sorunları](/docs/troubleshooting/delivery) ile [Linux tanılama](/docs/settings/linux/diagnostics) sayfalarına bakın.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Toplantı gündemini sincaplar ödünç aldı kurgusal taslağını, ek ve mikrofon denetimlerini içeren mesaj yazma alanı." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Gerçek yazma alanında kurgusal bir taslak. Ataş ek ekler; mikrofon kayıt başlatır. Hiçbir şey gönderilmedi. Büyütmek için görsele dokunun.</figcaption></figure>

## Bir davete yanıt verin

Bekleyen bir görüşmede **You were invited to this group.** (Bu gruba davet edildiniz.) yazar. Katılmak için **Accept** (Kabul et), geri çevirmek için **Decline** (Reddet) seçeneğini seçin. Kabul etmeden önce daveti okuyun; reddetmenin bir yolu olarak hesabı kaldırmayı kullanmayın.

Kendi adresinizi paylaşmak için **Settings > Keys & identity > Identity** (Ayarlar > Anahtarlar ve kimlik > Kimlik) yolunu açın, ardından **Public key (npub)** (Açık anahtar (npub)) yanındaki **Copy** (Kopyala) düğmesini kullanın. npub'u paylaşın; özel `nsec` anahtarınızı veya bir yedek parolasını asla paylaşmayın.

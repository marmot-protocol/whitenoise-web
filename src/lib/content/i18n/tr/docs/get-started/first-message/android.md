# Mesaj gönderin

İki kişinin de White Noise'a ya da uyumlu başka bir Marmot istemcisine sahip olması, uygulamayı kurmuş ve bağlanmış olması gerekir. Kişiyi bir Nostr genel anahtarı (`npub` ile başlayan bir adres) tanımlar. Sohbet başlatabilmeniz için karşı tarafın uygulamasının da davet anahtarları yayımlaması gerekir. Bu başarısız olursa [Davet sorunları](/docs/troubleshooting/invitations) sayfasına bakın.

Kişiyi Nostr genel anahtarı veya profil QR koduyla bulun, ardından doğrudan bir sohbet başlatın.

<figure><a href="/docs/android/chats.svg"><img src="/docs/android/chats.svg" alt="Sohbetler ekranında Yeni mesaj kalem düğmesi çerçeve içine alınmış." loading="lazy" width="270" height="250" /></a><figcaption class="type-small">Sohbetler ekranında mesaj başlatmak için sağ alttaki kalem düğmesine dokunun. Büyütmek için görsele dokunun.</figcaption></figure>

## Kişiyi bulun

1. **Sohbetler** ekranında, alıcı aramasını açmak için **Yeni mesaj** etiketli kalem düğmesine dokunun.
2. **Ad veya npub** alanına bir ad ya da Nostr adresi yazın veya kopyaladığınız bir npub'u ya da profil bağlantısını eklemek için **Yapıştır**'a dokunun. Bunun yerine bir profil kodunu taramak için **QR koduyla bağlan**'a dokunun.
3. Sonuçlardan kişiyi seçin. Sonuçlar **Sohbetlerdeki kişiler**, **Takip ediliyor**, **Ağ sonuçları** ve **Bu cihazda** olarak gruplanır; takip ettiğiniz kişilerin yanında **Takip ediyorsunuz** yazar.

Aynı ekranda **Bir arkadaşını davet et** ve **Ajanınla konuş** satırları ile grup sohbetleri için bir **Yeni grup** satırı da bulunur.

<figure><a href="/docs/android/new-message.svg"><img src="/docs/android/new-message.svg" alt="Yeni mesaj ekranında Ad veya npub alanı, Yeni grup, QR koduyla bağlan, Bir arkadaşını davet et ve Ajanınla konuş satırlarının üstünde çerçeve içine alınmış." loading="lazy" width="1080" height="980" /></a><figcaption class="type-small">Ad veya npub alanında arama yapın ya da bir grup başlatın, QR koduyla bağlanın, bir arkadaşınızı davet edin veya ajanınızla konuşun. Büyütmek için görsele dokunun.</figcaption></figure>

White Noise bir adresi doğrulanmamış olarak işaretlerse, kişiye mesaj yazmadan önce **Yeniden dene**'ye dokunun veya adresi kişiyle birlikte doğrulayın. Ağ araması başarısız olursa ya da eksik görünürse bağlantınızı kontrol edip **Yeniden dene**'ye dokunun; npub'u doğrudan yapıştırmak da işe yarar.

## İlk mesajınızı gönderin

1. Sohbeti açın ve White Noise şifrelemeyi kurup boş bir görüşme gösterene kadar bekleyin.
2. Mesajınızı yazma alanına yazıp gönderin.

Bir mesaj en fazla 8.000 karakter içerebilir. Daha uzun bir mesaj gönderilmez ve White Noise **Mesaj çok uzun. Mesajınızı kısaltıp yeniden gönderin.** uyarısını gösterir.

**Beklenen sonuç:** metniniz sohbette görünür. Kontrol etmek için mesajı seçin ve **Mesaj ayrıntıları**'nı açmak üzere **Mesaj ayrıntıları**'ye dokunun; burada **Durum** alanında **Gönderiliyor…**, **Gönderildi** veya **Başarısız** yazar. Altındaki kişi listesinde her üye için aynı durum gösterilir. Listede üye başına ayrı teslim bilgisi yoktur. **Gönderildi**, mesajın kimseye ulaştığını ya da okunduğunu göstermez; karşı taraf çevrimdışı olabilir. **Alındı** yalnızca size gönderilen mesajlarda görünür.

<figure><a href="/docs/android/conversation.svg"><img src="/docs/android/conversation.svg" alt="Taslak içeren mesaj yazma alanı: Sincaplar toplantı gündemini yedi." loading="lazy" width="1080" height="260" /></a><figcaption class="type-small">“Mesaj” alanına yazın, ardından “Mesaj gönder” düğmesine dokunun. Taslak kurgusal test verisidir. Büyütmek için görsele dokunun.</figcaption></figure>

Sohbeti başlatma başarısız olursa bağlantınızı kontrol edin ve **Yeniden dene**'ye dokunun. White Noise **Sohbet oluşturuldu** ve **Sohbeti aç** gösteriyorsa sohbet oluşturulmuş ancak henüz sohbet listenizde görünmemiştir. Biraz bekleyin ve **Sohbeti aç**’a dokunun. Bir mesajınız gönderilemezse White Noise **Mesaj gönderilemedi. Lütfen tekrar deneyin.** uyarısını gösterir. Bağlantınızı kontrol edin, ardından mesajda **Yeniden dene**'yi seçin ya da sohbetinizden kaldırmak için **Başarısız mesajı sil**'i seçin. Bazı başarısız gönderimlerde yalnızca **Sil** seçeneği sunulur. [Teslim sorunları](/docs/troubleshooting/delivery) sayfasına bakın.

## Başkalarının size mesaj atmasını sağlayın

**Ayarlar**'da, QR kodunuzu göstermek veya npub'unuzu başkaları için kopyalamak üzere profil kartınıza (**Paylaş ve bağlan**) dokunun.

## Yeni birini davet edin

Cihazınızın paylaşım seçeneklerini, White Noise'u indirmek için bir bağlantıyla birlikte açmak üzere **Bir arkadaşını davet et**'e dokunun.

## Daveti kabul edin veya reddedin

Biri sizinle bir sohbet ya da grup başlattığında, sohbet listenizde bir davet olarak görünür. Davete girin ve katılmak için **Kabul et**'e, geri çevirmek için **Reddet**'e dokunun. Davet hâlâ denetleniyorsa bitmesini bekleyin; denetim başarısız olursa **Yeniden dene**'ye dokunun. Daha fazla yardım için [Davet sorunları](/docs/troubleshooting/invitations) sayfasına bakın.

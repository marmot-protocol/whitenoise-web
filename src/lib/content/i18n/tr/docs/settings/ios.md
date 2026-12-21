# iOS ayarları

## Ayarlar düzeni

Ayarlar'ın en üstünde profil kartınız bulunur. **Paylaş ve bağlan** ekranını açmak için karta veya yanındaki QR kodu simgesine dokunun. Cihaz kuantuma dayanıklı şifreli sohbetlere hazırsa kartın yanında bir kilit görünür. Ne anlama geldiğini görmek için kilide dokunun. Bkz. [Kuantuma dayanıklı şifreleme](/docs/using/groups/ios#quantum-safe-encryption).

Yalnızca bir profilde oturum açıksa kartın altında **Profil ekle** görünür. Birden fazla profil varsa **Profil değiştir** altında en fazla üç profil daha görünür. + işaretinin yanındaki sayı, kalan profil sayısını belirtir.

Diğer satırlar dört grupta toplanır:

1. **Profil**, **Profil anahtarları** ve **Cihazlar**
2. **Bildirimler** ve **Görünüm**
3. **Gizlilik ve güvenlik**, **Data & Storage**, **Röleler** ve **Yapay zeka ajanları**
4. **Destekle sohbet et**, **Bağış yap** ve **Geliştirici araçları**

En altta **Profili Sil** ve **Oturumu Kapat** ile uygulama sürümü (White Noise · sürüm) yer alır. iPad'de Ayarlar kenar çubuğunda, **Paylaş ve bağlan** ve **Cihazlar** ise ana alanda açılır.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Kuantum güvenli rozetli yapay profili ve Cihazlar, Data &amp; Storage ile Yapay zeka ajanları dahil gruplanmış ayarları gösteren iOS Ayarlar." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Hesap ve uygulama denetimlerine göre gruplanmış Ayarlar ve yapay profilin yanında Kuantum güvenli rozeti. Büyütmek için görsele dokunun.</figcaption></figure>

## Profiller

- **Profil değiştir**, oturum açmış bir profil seçmenizi veya yeni bir profil eklemenizi sağlar.
- **Profil**, Adınızı ve Hakkında metninizi, ayrıca Doğrulanmış Nostr adresinizi (name@example.com gibi bir adres) gösterir. Bunları değiştirmek için **Düzenle**'ye, kaydetmek için **Bitti**'ye dokunun. Kaydetme başarısız olursa **Yeniden dene**'ye dokunun. Bkz. [Profiller](/docs/using/profiles/ios).
- **Paylaş ve bağlan** ekranını açmak için **Ayarlar'ın üstündeki profil kartınıza** veya yanındaki QR kodu simgesine dokunun. **Paylaş**, QR kodunuzu ve paylaşım eylemlerini gösterir; **Bağlan**, başka birinin profil QR kodunu tarar. Bu ayrı bir Ayarlar satırı değildir.
- **Profil anahtarları**, açık `npub` anahtarınızı ve özel anahtar yedekleme denetimlerini gösterir: **Parolayla Yedekle** veya **Parolasız Yedekle**. Özel anahtarı göstermek veya kopyalamak onay gerektirir. Bkz. [Kimlik ve anahtarlar](/docs/settings/identity).
- **Cihazlar**, bu profile bağlı cihazları listeler ve yenilerini bağlamanızı sağlar. Bkz. [Cihazlar](#devices).
- **Röleler**, Hesap Aktarmaları ve Gelen Kutusu Röleleri içerir. Bkz. [Röleler](/docs/settings/relays).

## Cihazlar

Bağlı cihaz sohbetlerinizi alır ve sizin adınıza mesaj okuyup gönderebilir. Yalnızca bizzat kurduğunuz ve önünüzde olan bir cihazı bağlayın. White Noise sizden cihaz bağlamanızı veya emojileri karşılaştırmanızı istemek için iletişime geçmez. Biri sizden bunlardan birini isterse bu bir dolandırıcılıktır.

**Ayarlar > Cihazlar** bölümünü açın. Önce **Bu Cihaz**, ardından **Diğer Cihazlarınız** listelenir. Her satır cihazın adını, uygulamasını, son etkinlik zamanını ve varsa **Etkin değil** veya **30 gündür görülmedi** gibi bir durumu gösterir. Cihaz henüz bağlı değilse ekranda **Bu cihaz başka hiçbir cihaza bağlı değil.** yazılır.

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Yeni Cihaz Ekle, Başka Bir Cihaza Bağla, İncelenecek Girişler ve Device Group Repair seçeneklerini gösteren Cihazlar ayarları." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Cihazlar bölümü bağlama eylemlerini, İncelenecek Girişler ve Device Group Repair seçeneklerini gösterir. Yakalama sırasında hiçbir cihaz bağlanmadı. Büyütmek için görsele dokunun.</figcaption></figure>

### Yeni bir cihaz bağlama

Her iki cihazda da White Noise güncel olmalı ve cihazlar çevrimiçi olmalıdır. Sohbetlerin bulunduğu cihazın ekran parolası olmalıdır, aksi takdirde emojileri gösteremez. Bir profile en fazla 20 cihaz bağlanabilir.

1. Yeni cihaza White Noise'u kurun ve bu profilin özel anahtarıyla oturum açın. İlk kurulum sırasında uygulama hemen bağlantı kurmayı önerir. [Bu iPhone'u bağlama](/docs/get-started/install/ios#link-this-iphone) bölümüne bakın ve 3. adımdan devam edin.
2. Yeni cihazda **Ayarlar > Cihazlar** bölümünü açın. **Başka Bir Cihaza Bağla**, ardından **Bağlamayı Başlat** seçeneğine dokunun. İsteğin süresi 10 dakika sonra dolar.
3. Sohbetlerin bulunduğu cihazda sohbet listesindeki **Bir cihaz bağlanmak istiyor** bildirimine veya **Ayarlar > Cihazlar** bölümünde **Bağlama İstekleri** altındaki isteğe dokunun.
4. **Bunu Siz mi Başlattınız?** ekranı, bağlantıyı sizin başlattığınızı ve yeni cihazın önünüzde olduğunu doğrulamanızı ister. Her ikisi de doğruysa **Yeni Cihaz Yanımda** seçeneğine dokunun. Düğme birkaç saniye sonra kullanılabilir. Telefon görüşmesi yapıyorsanız bekleme süresi uzar.
5. Emojileri göstermek için düğmeye dokunun ve Face ID, Touch ID veya ekran parolanızla kimliğinizi doğrulayın.
6. İki cihazın aynı emojileri aynı sırayla gösterdiğini kontrol edin. Yeni cihazda **Eşleşiyor** seçeneğine dokunun.
7. Sohbetlerin bulunduğu cihazda yeni cihazın adını ve **Tüm Sohbetlerime Ekle** ile **Sohbet Geçmişini Getir** ayarlarını değiştirebilirsiniz. İkisi de varsayılan olarak açıktır. Ardından cihazı bağlamak için emojilerin eşleştiğini onaylayın.

Yeni cihazda **Cihaz Bağlandı** görünür. O cihazda bir ad verip **Adı Kaydet** seçeneğine dokunabilirsiniz. Diğer cihaz yeni cihazı sohbetlere ekledikçe sohbetler görünür. Güncelleme gerektiren sohbetler tüm üyeler White Noise'u güncellediğinde açılır. Bkz. [Sohbette bağlı cihazlar](/docs/using/groups/ios#linked-devices-in-a-chat).

**Ayarlar > Cihazlar** bölümündeki **Yeni Cihaz Ekle**, sohbetlerin bulunduğu cihazda bu adımları gösterir ve isteği bekler. Bu cihaz zaten diğer cihazlara bağlıysa başka bir cihaza bağlandığında o cihazın listesine taşınır.

Emojiler farklıysa **Eşleşmiyor** seçeneğine dokunun. Cihazlar bağlanmaz. Farklı emojiler beklemiyorsanız özel anahtarınız başka birinin eline geçmiş olabilir.

İsteği siz başlatmadıysanız veya bir başkası sizden onaylamanızı istediyse **Bunu Ben Başlatmadım** veya **Biri Bunu Yapmamı İstedi** seçeneğine dokunun. White Noise bağlantıyı durdurur ve girişin size ait olmadığını işaretler.

Birden fazla cihaz aynı anda bağlantı isterse hiçbiri bağlanamaz. Yeni cihazda isteği iptal edip tekrar deneyin.

### Bağlı bir cihazı değiştirme

Ayrıntılarını açmak için **Ayarlar > Cihazlar** bölümünde bir cihaza dokunun.

- **Ad**: Bu adı cihazlarınız görür. Adı düzenleyin ve **Kaydet** seçeneğine dokunun.
- **Tüm Sohbetlerime Ekle**: Diğer cihazlarınız bu cihazı henüz bulunmadığı sohbetlere ekleyebilir. Ayarı kapatmak cihazı sohbetlerden çıkarmaz.
- **Sohbet Geçmişini Getir**: Cihaz bir sohbete eklendiğinde önceki mesajları alır.
- **Etkin Değilken de Tut**: Uzun süre çevrimdışı kaldığında diğer cihazların bu cihazı kaldırmasını önler. Kullanmakta olduğunuz cihazda bu seçenek görünmez.

Diğer cihazlar yaklaşık bir ay boyunca bir cihazdan haber almazsa cihazı **Etkin değil** olarak işaretler. **Bu Cihazı Tut** seçeneğine dokunmazsanız cihaz yaklaşık üç ay sonra kaldırılır.

### Bir cihazı kaldırma

Kaldırdığınız cihaz, cihaz listenizden ve çıkarılabildiği tüm sohbetlerden kaldırılır. Bu sohbetlerde artık mesaj almaz. Kaldığı sohbetlerden bir sohbet yöneticisi çıkarabilir. Cihazı yeniden kullanmak için o cihazda oturum açın ve cihazı tekrar bağlayın.

**Ayarlar > Cihazlar** bölümünü açın. Cihaza, ardından **Cihazı Kaldır** seçeneğine dokunun ve **Kaldır** ile onaylayın.

Kullandığınız cihazı kaldırmak için **Yerel Verileri Sil** açıkken oturumu kapatın. Bkz. [Oturumu kapatma ve profili silme](#sign-out-and-delete-profile).

Başka bir cihazınız bu cihazı kaldırırsa **Cihazın Bağlantısı Kaldırıldı** görünür ve profilin mesajları artık bu cihaza gelmez. Buradaki profil verilerini silmek için **Bu Cihazdan Kaldır** seçeneğine dokunun veya **Daha sonra** ile erteleyin.

### Girişleri inceleme

**İncelenecek Girişler** bölümünde cihazın tanımadığı profil girişleri listelenir. Tekrar kontrol etmek için **Şimdi Denetle** seçeneğine dokunun.

- Giriş size aitse girişe dokunun veya işlem menüsünden cihazı onaylayıp bağlama seçeneğini seçin. Ardından o cihazdaki adımları izleyin.
- **Şimdi Değil** ile incelemeyi sonraya bırakabilirsiniz.
- **Bu Ben Değildim** seçildiğinde **Giriş sizin değil olarak işaretlensin mi?** sorusu görünür. Cihazlarınız o girişin bağlanmasına izin vermez ve sizi uyarır. Bu işlemi geri almak güçtür. Yalnızca o cihazda oturum açmadıysanız kullanın.
- **Hayır, Sıfırdan Başla** önceki girişler için soru sormayı durdurur. Artık yalnızca bundan sonra davet edildiğiniz sohbetler bu cihazda görünür. Daha sonra bu cihazı yine diğer cihazlarınızdan birine bağlayabilirsiniz.

**Özel anahtarınız başka birinde olabilir** görünürse White Noise profilinizde cihazlarınızdan geldiğini doğrulayamadığı bir etkinlik algılamıştır. Özel anahtarınızı elinde bulunduran biri profilinizi kullanabilir. Bkz. [Kimlik ve anahtarlar](/docs/settings/identity).

### Bağlantı sorunlarını giderme

- **Bu Cihaz Eşitlenmemiş**, bu cihazın diğer cihazlarla artık eşzamanlanamadığını belirtir. **Sıfırla ve Yeniden Bağla** seçeneğine dokunun ve cihazı yeniden bağlayın.
- **Device Group Repair** altındaki **Reset Device Group**, cihazlarınızı birbirine bağlayan gizli grubun yalnızca bu cihazdaki kopyasını kaldırır. Oturumunuz açık kalır, sohbetleriniz ve anahtarlarınız silinmez. İşlemden sonra cihazlarınızı yeniden bağlayın.

## Görünüm

| Denetim | Etki |
|---|---|
| Tema | Cihazınızın görünümünü izleyin veya her zaman açık ya da koyu bir tema kullanın. |
| Yoğunluk | **Sıkı**, **Standart** veya **Ferah** aralığı seçin. |
| Dil | **Sistem**, cihazınızın dilini izler. Başka bir dil seçtiğinizde White Noise’ın dili hemen değişir. |
| Çift dokunma tepkisi | Mesaja çift dokunduğunuzda gönderilecek emojiyi seçin. Varsayılan emoji 👍. |
| Dikte için basılı tut | iOS 26 veya daha yenisinde, klavye gizliyken mesaj alanına basılı tutun ve tanınan metni göndermek için bırakın. Varsayılan olarak açıktır; **Dikte** bölümü ayrıca **Konuşma modeli** durumunu ve gerektiğinde **Konuşma modelini indir**'i gösterir. |

Return yeni satır ekler. Bu sürümde **Return Key Sends** ayarı yoktur. Bağlantı önizlemeleri **Gizlilik ve güvenlik** bölümüne taşındı. Bkz. [Gizlilik ve güvenlik](#privacy--security). Dikte, sesi kaydetmeden veya göndermeden konuşmayı cihazda yazıya döker. iOS, Apple'dan bir konuşma modeli indirebilir. İptal etme, kilitleme, desteklenen diller ve bırakıp gönderme için [Dikte için basılı tutma](/docs/using/messages/ios#hold-to-dictate) bölümüne bakın.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Tema, Yoğunluk, Dil, Çift dokunma tepkisi ve Dikte seçeneklerini içeren Görünüm ayarları." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Görünüm; Tema, Yoğunluk, Dil, Çift dokunma tepkisi ve Dikte ayarlarını denetler. Büyütmek için görsele dokunun.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Dikte için basılı tut açık, Konuşma modeli Hazır ve göndermek için bırakma, kilitlemek için yukarı kaydırma veya iptal etmek için sola kaydırma yönergelerini içeren Dikte ayarları." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Görünüm, iOS 26 veya daha yenisinde Dikte için basılı tut ve Konuşma modeli ayarlarını içerir. Hazır, simülatörün bildirdiği model durumudur; doğrulanmış bir konuşma yazıya dökme sonucu değildir. Büyütmek için görsele dokunun.</figcaption></figure>

## Bildirimler

| Denetim | Etki |
|---|---|
| Yerel bildirimler | **Geçerli Profil** altında, bu profil için bu iPhone'da mesaj bildirimleri oluşturur. Native Push olmadan yalnızca White Noise etkinken gelebilirler. |
| Native Push | **Geçerli Profil** altında, arka planda yeni mesajları kontrol etmek için genel bir uyandırma sinyali kullanır. Mesaj ayrıntıları bu iPhone'da kalır. |
| Sessize alınmış sohbetlerde bahsetmeler | Sizden bahsedilmesi, Hiçbiri olarak ayarlanmış sohbetler dahil sessize alınmış sohbetlerde yine bildirim verir. Bu cihazdaki tüm profiller için geçerlidir. |
| Bildirim önizlemesi | **Bu Cihazdaki Tüm Profiller** altında, bir bildirimin ne kadar mesaj bilgisi gösterdiğini denetler. Aşağıdaki modlara bakın. |

| Önizleme modu | Bir grup sohbeti mesajı için örnek |
|---|---|
| Gönderen ve mesaj | Captain Acorn: Acil durum atıştırmalıklarını getir. |
| Yalnızca gönderen | Captain Acorn bir mesaj gönderdi |
| Genel | Göndereni ve mesajı dışarıda bırakan genel bir ifade |

Bildirimler kapalıysa, sunulana göre **Bildirimlere izin ver**'e veya **Ayarları aç**'a dokunun ve iOS Ayarları'nda izin verin. Önizleme ve bahsetme denetimleri, Yerel bildirimlerin etkin ve yetkilendirilmiş olmasını gerektirir. Native Push kurulumu tamamlanmadıysa altındaki **Tekrar dene** düğmesi kurulumu yeniden başlatır. Geliştirici araçları etkinken bir Geliştirici bölümü görünür. Bkz. [Bildirimler](/docs/using/notifications/ios).

## Veri kullanımı

**Ayarlar > Data & Storage** bölümünü açın. Bu bölüm önceki Veri kullanımı ve Depolamayı yönetme satırlarının yerini alır.

- **Chat Attachments**: Kimlerin fotoğraflarının, seslerinin, videolarının ve dosyalarının otomatik indirileceğini seçin: **Kapalı**, **Contacts** (takip ettiğiniz kişiler ve kabul ettiğiniz bire bir sohbetler) veya **Accepted Chats** (kişiler ve kabul ettiğiniz tüm sohbet ve gruplar). Varsayılan ayar **Accepted Chats** seçeneğidir. iOS Kilitleme Modu etkinken varsayılan **Kapalı** olur. İstediğiniz medyayı dokunarak indirebilirsiniz. Aynı ayar **Gizlilik ve güvenlik** bölümünde de bulunur.
- **Otomatik indirme**: Fotoğraflar, ses, videolar ve dosyalar için **Hiçbir zaman**, **Yalnızca Wi-Fi** veya **Wi-Fi ve hücresel** seçeneğini kullanın. Yalnızca Wi-Fi, kişisel erişim noktalarını ve Düşük Veri Modu'nu kapsamaz. **Chat Attachments** kapalıyken bu satırlarda Kapalı görünür ve ayarlar değiştirilemez. Varsayılanları değiştirdiğinizde **Otomatik indirme ayarlarını sıfırla** görünür.
- **Gönderilen medya kalitesi**: **Gönderilen medya** altında **Fotoğraflar ve Sesli Mesajlar** için **Standart** veya **Yüksek** seçeneğini kullanın. İki düzeyde de konum bilgisi dahil kimliği belirleyebilecek fotoğraf meta verileri kaldırılır. Videolar özgün kalitesini korur. Ekranda videoların değişmeden gönderildiği yazsa da konum, cihaz ve tarih meta verileri gönderilmeden önce kaldırılır.
- **Depolama alanını yönet**: **Storage** bölümündedir. Bkz. [Depolamayı yönetme](#manage-storage).

Uzak GIF'lerin otomatik yüklenmesi artık **Gizlilik ve güvenlik** bölümünden ayarlanır. Bkz. [Gizlilik ve güvenlik](#privacy--security). Bu sürümde önceki **Download Storage** ekranı yoktur.

## Depolamayı yönetme

**Ayarlar > Data & Storage** bölümünü açın ve **Storage** altında **Depolama alanını yönet** seçeneğine dokunun. **Kullanılan depolama alanı**, bu profilin cihazda sakladığı verileri gösterir. Diğer profiller ayrı hesaplanır.

- **Medyayı sakla**: Ekleri **Süresiz** veya **1 yıl**, **6 ay** ya da **30 gün** saklayın. Daha kısa bir süre, daha eski ekleri şimdi ve yaşlandıkça kaldırır.
- **Önbellek**: **Önbelleği temizle**, indirilmiş profil ve grup resimlerini kaldırır. İhtiyaç duyduğunuzda yeniden indirilirler.
- **Yer aç**: **En büyük ekler**, ekleri boyuta göre listeler; **Eski ekleri kaldır** ise seçtiğiniz süreden daha eski ekleri kaldırır. **Sohbetler** altında bir sohbeti açıp **Tüm ekleri kaldır**'a dokunun veya yalnızca o sohbetteki eski ekleri kaldırın. Bir eki kaldırmak için sola kaydırın.

Kaldırılan ekler mesajlarında kalır ve hâlâ mevcutken onları yeniden indirebilirsiniz.

Bkz. [Medya](/docs/using/media/ios).

## Gizlilik ve güvenlik

| Denetim | Etki |
|---|---|
| Hassas İçeriği Gizle | Uygulama içeriğini uygulama değiştiricide ve iOS ekran kaydı veya paylaşımı algıladığı sürece gizler. Normal ekran görüntüleri yine çalışır. |
| Face ID / Touch ID / Optic ID / şifre iste | Ayrıldığınızda White Noise'ı kilitler. Anahtarın etiketi kullanılabilir yöntemi adlandırır ve biyometrik kimlik doğrulama kullanılamıyorsa cihaz şifreniz çalışır. Önce bir cihaz şifresi ayarlayın. |
| Otomatik kilit | Uygulama kilidi etkinken görünür. Hemen, 1 dakika sonra, 5 dakika sonra veya 15 dakika sonra seçin. |
| Chat Avatars | **Media & External Content** altında, kimlerin profil fotoğraflarının otomatik indirileceğini ve profil ya da grup resimlerinin ne zaman dokunmadan gösterileceğini belirler. Engellenen profiller ve kabul edilmemiş davetler gizli kalır. |
| Chat Attachments | Kimlerin fotoğraf, ses, video ve dosyalarının **Data & Storage** bölümündeki otomatik indirme ayarlarına uyacağını belirler. |
| Link Previews | Kimlerin bağlantı önizlemelerinin sohbetlerde otomatik yükleneceğini belirler. Önizleme yüklenince IP adresiniz bağlantıdaki site ve görseli barındıran site ile paylaşılır. |
| Remote GIFs | Kimlerin GIF'lerinin otomatik yükleneceğini belirler. Yüklendiğinde IP adresiniz ve istenen GIF GIPHY'ye gönderilir. Ayar kapalıyken GIF'i yüklemek için ona dokunun. |
| Engellenen Kullanıcılar | Engellediğiniz kişileri listeler. Aşağıya bakın. |
| Gizlilik Politikası | White Noise gizlilik politikasını açar. |
| Tanılama ve İyileştirmeler | Paylaşım tercihlerinizi özetler ve tanılama ayarlarını açar. Bkz. [iOS tanılama](/docs/settings/ios/diagnostics). |
| Uygulama Verilerini Sil | **Cihaz Verileri** altında bütün profillerde oturumu kapatır ve White Noise verilerini bu iPhone'dan kaldırır. |

**Media & External Content** altındaki her satır **Kapalı**, **Contacts** veya **Accepted Chats** seçeneğini sunar. Kişiler, takip ettikleriniz ve kabul ettiğiniz bire bir sohbetlerdeki kişilerdir. Bekleyen davetlerde içeriği yüklemek için dokunmanız gerekir. Dört satırın da varsayılanı **Accepted Chats** seçeneğidir. iOS Kilitleme Modu açıkken **Kapalı** olur. Kilitleme Modu'nu açmanız veya kapatmanız kendi seçiminizi değiştirmez. Bir ayarı değiştirdiğinizde **Reset to Defaults** görünür. Bkz. [Kilitleme Modu](/docs/using/privacy/ios#lockdown-mode).

> **Uyarı:** Uygulama Verilerini Sil kalıcıdır. Her profili ve tüm yerel sohbetleri, medyayı, taslakları, anahtarları ve ayarları bu iPhone'dan kaldırır. Devam etmek için üç onay sözcüğünü tam olarak girmeniz gerekir. Önce her profilin özel anahtarını yedekleyin. Silmeden önce [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü izleyin ve her anahtarı kurtarabildiğinizi doğrulayın. Silme işlemi yarıda kalırsa hatayı not edin. Yeniden deneme veya kurtarma eylemini yalnızca uygulama sunuyorsa kullanın; aksi halde uygulamayı silmeden veya yeniden denemeden önce destekle iletişime geçin.

**Engellenen Kullanıcılar**: Engellediğiniz kişinin mesajları gizlenir ve ona bire bir sohbette mesaj gönderemezsiniz. Mevcut geçmiş korunur. Listede yalnızca baş harfler görünür. Profil resimleri yüklenmez. Engeli kaldırırsanız mesajları tekrar görünür ve ona yazabilirsiniz. Profildeki **Engelle ve Bildir** seçeneği White Noise ekibine de bildirim gönderir. Bkz. [Gizlilik](/docs/using/privacy/ios).

## Yapay zeka ajanları

Ajanınız kendi bilgisayarınızda veya sunucunuzda ayrı bir Marmot hesabı olarak çalışır. Onunla başka bir kişiyle konuşur gibi sohbet edebilirsiniz. Yalnızca sizin çalıştırdığınız ve güvendiğiniz ajanları kullanın.

1. **Kurulum İstemi** altında **Ajan kurulum istemi** seçeneğine dokunarak istemi görüntüleyin veya kopyala düğmesine dokunun.
2. İstemi ajanınıza yapıştırın. İstemde açık anahtarınız olan npub bulunur. Özel anahtarınız yer almaz.
3. Ajan nasıl çalıştığını açıklar ve değişiklik yapmadan önce onayınızı ister.
4. Ajan npub anahtarını paylaştığında onu **Yeni sohbet** üzerinden kişi olarak ekleyin ve sohbete başlayın.

**Desteklenen Ajanlar**, istemi kullanabilen ajanları listeler. **Manuel kurulum** bölümünde npub anahtarınız, kopyalama düğmesi ve **Ajan bağlayıcı belgeleri** bağlantısı bulunur.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="Yapay zeka ajanları hakkında, Ajan kurulum istemi ve Desteklenen Ajanlar bölümlerini gösteren Yapay zeka ajanları ayarları." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Yapay zeka ajanları bölümü Ajan kurulum istemi ve Desteklenen Ajanlar listesini içerir. Büyütmek için görsele dokunun.</figcaption></figure>

## Destek ve bağış

- **Destekle sohbet et**, White Noise Destek ile sohbetinizi açar. Başarısız olursa **Tekrar dene**'ye dokunun.
- **Bağış yap**, Internet Privacy Foundation'ı (IPF) destekler. **Tek seferlik** veya **Aylık** bağış yapabilirsiniz. Ekran son fatura etkinliğini, tüm Ödemeleri, faturaları ve **Aylık bağışı yönet**'i gösterebilir; Apple Pay kullanılamadığında bunu size söyler. Bağış geçmişine erişim bu cihazda artık mümkün değilse yeni bir bağış önceki ödemeleri geri getirmez.

## Geliştirici araçları

**Geliştirici araçları** yalnızca geliştirme ve test içindir. **Geliştirici araçları** anahtarı, bu profil için teknik araçları açar.

- **Uygulama inceleme demosu**, ikinci bir profil olarak Johnny Appleseed'i oluşturur ve rölelerinizden gerçek profil, KeyPackage, grup ve mesaj olayları yayımlar. **Kaydedilen demo kurulumunu temizle**, profilleri ve zaten yayımlanmış olayları yerinde bırakır.
- **Sohbet hata ayıklama modu** sohbetlere teknik ayrıntılar ekler. **Simulate Lockdown Mode**, test için cihazınıza Kilitleme Modu'nun medya, avatar, bağlantı önizlemesi ve GIF varsayılanlarını uygular.
- **Anahtar paketleri** altında yayımlanan her anahtar **Kuantum güvenli** veya **Klasik** olarak işaretlenir. **Başlangıç Tanılaması** ve **Karantinadaki Gruplar** da burada yer alır. Karantinadaki gruplarda **Kurtarmayı Yeniden Dene**, geçmişinizi, doğrulama durumunu ve grup üyeliğinizi korur.
- **Tanılama Günlükleri**, denetim günlüklerini dışa aktarmanızı sağlar. Bkz. [iOS tanılama](/docs/settings/ios/diagnostics).

## Oturumu kapatma ve profili silme

Her iki eylem de ana Ayarlar ekranının altındadır ve etkin profile uygulanır.

- **Oturumu Kapat** bir panel açar. **Yerel Verileri Sil** kapalıysa profil ve sohbetler cihazda kalır. **Oturumu Kapat** seçeneğine dokunun. Ayar açıksa profilin sohbetleri, medyası ve gizli anahtarı cihazdan silinir. Bağlı cihazlarınız varsa katıldıkları sohbetleri korur ve bu cihazı o sohbetlerden çıkarmayı tamamlar. Diğer sohbetlerden ayrılırsınız. Bağlı cihazınız yoksa gruplarınızdan ayrılırsınız. **Profil adı** alanına profil adını yazın ve **Çıkış Yap ve Verileri Sil** seçeneğine dokunun. İşlem başarısız olursa ekranda çıkış yapılamadığı ve tekrar denemeniz gerektiği yazılır.
- **Profili Sil**, oturumunuzu kapatır ve bu profilin sohbetlerini, medyasını, taslaklarını, özel anahtarını ve yerel ayarlarını bu cihazdan kalıcı olarak kaldırır. Bağlı cihazlarınız varsa katıldıkları sohbetleri korur ve bu cihazı o sohbetlerden çıkarmayı tamamlar; diğer sohbetlerden ayrılırsınız. Bağlı cihazınız yoksa gruplarınızdan ayrılırsınız. Diğer profilleriniz etkilenmez. Düğmeyi etkinleştirmek için **Profil adı** altına profil adını yazın. Başarısız olursa ekran Profil silinemedi der.

Başka kişilerde veya bağımsız rölelerde saklanan mesaj ve profil bilgisi kopyaları kalabilir. Temizleme bitene kadar White Noise'u açık tutun. Sohbetlerden ayrılmak bir dakikaya kadar sürebilir. Bağlı cihazlarınız varsa bu cihazı sohbetlerden çıkarmaları yaklaşık 30 saniye sürer. Temizlik tamamlanmadıysa **Temizleme Ayrıntıları** bölümüne bakın. Başka cihazlarınıza ulaşılamadıysa o bölümde belirtilir. Bu durumda bu cihaz, siz onu diğer cihazlardan birinde kaldırana kadar onların listesinde görünebilir. Oturumu açık başka bir profil varsa devam etmek için onu seçin. Aksi halde **Oturum Aç** seçeneğini kullanın. **Giriş yapmaya hazır** altında kayıtlı bir profil için yine de özel anahtar gerekir.

İkisinden birini kullanmadan önce [Kimlik ve anahtarlar](/docs/settings/identity) bölümünü okuyun.

## iOS'un Android'den farkları

| Konu | iOS | Android |
|---|---|---|
| Tema | Cihaz, açık veya koyu | AMOLED, eylem rengi ve sohbet balonu renkleri ekler |
| Enter tuşu | Return yeni bir satır ekler | Enter tuşu davranışı seçimi; Shift+Enter her zaman yeni satır ekler |
| Dikte | iOS 26+ sürümünde mesaj alanına basılı tutun; Görünüm içinde anahtar ve model durumu | Ayrı dikte ayarları |
| Özel emoji ve çıkartmalar | Emoji setleri ve çıkartma paketleriyle Mesaj alanı **+** menüsü | Ayrı denetimler ve ayarlar |
| Klasörler, sesli okuma ve çeviri | **Sesli Oku** mesaj eylemlerindedir (ayrı bir ayar ekranı yoktur); klasör veya çeviri ayarı yok | Ayrı ayar ekranları |
| Ekran gizliliği | Hassas İçeriği Gizle; ekran görüntüleri yine çalışır | Ekran güvenliği ekran görüntülerini engeller |
| Uygulama kilidi | Face ID/Touch ID/şifre, Otomatik kilit gecikmesiyle | Cihaz ekran kilidi, Otomatik kilitleme ile |
| Veri kaldırma | Ayarlar'da Oturumu Kapat (isteğe bağlı Yerel Verileri Sil ile) ve Profili Sil, Gizlilik ve güvenlik içinde Uygulama Verilerini Sil | Profil Anahtarları'nda Oturumu kapat ve Oturumu kapat & sil |
| Hata bildirimleri | Destekle sohbet et | Hata bildir (herkese açık GitHub) ve Destek ile sohbet |
| Bağışlar | Uygulama içinde tek seferlik veya aylık | Bir bağış sayfası açar |

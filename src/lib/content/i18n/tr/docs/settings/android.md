# Android ayarları

Ana ekrandan **Ayarlar**'ı açın. Satırları etiketsiz üç grupta yer alır. İlk grupta **Profil**, ikincisinde **Bildirimler**, **Sohbetler**, **Görünüm**, **Ses ve dil**, **Gizlilik ve Güvenlik** ile **Veri ve depolama**, üçüncüsünde ise **Yapay zeka ajanları** ile **Yardım ve destek** bulunur. Her ayar, etkin profil için mi yoksa bu cihazdaki tüm profiller için mi geçerli olduğunu belirtir.

## Ayarlar düzeni

Profiliniz ve avatarınız en üstte, **Profil resmini düzenle** ve **Paylaş ve Bağlan'ı aç** ile birlikte görünür. Aynı grupta **Profil** ve **Profil Ekle** bulunur; iki veya daha fazla profiliniz olduğunda **Profil Ekle**, **Profil Değiştir** olur. Diğer ayarlar gruplar hâlinde sürer, ardından **Oturumu kapat** ve uygulama sürümü gelir. Arama, araç çubuğundaki **Ayarlarda ara** simgesidir.

<figure><a href="/docs/android/settings.svg"><img src="/docs/android/settings.svg" alt="Profil ve Profil Değiştir satırlarından Yardım ve destek satırına kadar Ayarlar satırları; Profil çerçeveyle vurgulanmış." loading="lazy" width="1080" height="1600" /></a><figcaption class="type-small">Ayarlar önce Profil ile açılır, ardından her alan için bir satır gelir. Büyütmek için görsele dokunun.</figcaption></figure>

### Ayarlarda ara

<figure><a href="/docs/android/settings-search.svg"><img src="/docs/android/settings-search.svg" alt="Yazı tipi için ayar araması; Görünüm altındaki Yazı boyutu ve Uygulama yazı tipi sonuçları gösteriliyor." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">Ayarları adına göre arayın. Her sonuç, ait olduğu ekranı belirtir. Büyütmek için görsele dokunun.</figcaption></figure>

Bir ayarı adıyla bulmak için **Ayarlarda ara**'ya yazın. Bir sonucu seçmek o ekranı açar. Hiçbir şey eşleşmezse uygulama **Ayar bulunamadı. Başka bir sözcük deneyin.** mesajını gösterir.

### Uygulama güncellemeleri

Bir uygulama mağazası dışında yüklenen yapılarda **Uygulama güncellemeleri** satırı **Güncel**'i, Zapstore'da daha yeni bir sürümün bulunduğunu belirten bir notu veya **Güncellemeleri kontrol et**'i gösterir. Bir denetim başarısız olursa satır **Güncellemeler denetlenemedi. Tekrar denemek için dokunun.** mesajını gösterir. Daha yeni bir sürüm olduğunda satır, profil grubunuzun altına yükselir. Aksi halde altta, sürümün yanında yer alır.

### Profil ekleme veya değiştirme

**Profil Ekle**, bu cihazda başka bir profilin oturumunu açar. İki veya daha fazla profil olduğunda satır, etkin profili değiştiren **Profil Değiştir**'e dönüşür. Bkz. [Profiller](/docs/using/profiles/android).

### Oturumu kapat

Oturumu kapatmak; gruplarınızı, mesaj geçmişinizi ve taslaklarınızı bu cihazda tutar. **Oturumu kapat & sil** farklıdır. Bu profilin mesajlarını ve grup şifreleme verilerini kalıcı olarak siler ve anahtarını bu cihazdan kaldırır. Ayrıca davet anahtarlarını rölelerden kaldırır. Önce özel anahtarınızı yedekleyin. Bkz. [Kimlik ve anahtarlar](/docs/settings/identity).

## Profil

<figure><a href="/docs/android/settings-account.svg"><img src="/docs/android/settings-account.svg" alt="Profil, Profil Anahtarları ve Ağ röleleri içeren Profil ayarları." loading="lazy" width="1080" height="700" /></a><figcaption class="type-small">Profil; Profil, Profil Anahtarları ve Ağ röleleri içerir. Büyütmek için görsele dokunun.</figcaption></figure>

**Profil**; **Profil**, **Profil Anahtarları** ve **Ağ röleleri** içerir.

### Profil

Adınızı, resminizi ve diğer profil ayrıntılarını düzenleyin. Bkz. [Profiller](/docs/using/profiles/android).

### Paylaş ve bağlan

**Paylaş ve Bağlan** şu denetimlere sahiptir.

| Denetim | Etki |
|---|---|
| Profil URL’sini paylaş | Profilinize giden bir bağlantıyla Android paylaşımını açar. |
| Profil resmini paylaş | White Noise’da mısın? Bana buradan yaz. yazan bir görsel kartı paylaşır. |
| Galeriye kaydet | Profil kartı görselini kaydeder. Başarısız olursa uygulama şunu gösterir: Görüntü kaydedilemedi. |
| Genel anahtarı kopyala | Açık anahtarınızı kopyalar. |
| Profil QR kodu | Biri sizinle bağlantı kurmak için bu kodu tarayabilir. |
| QR kodu tara | Başka bir kişinin kodunu tarar. Yalnızca bir White Noise profili içeren kodlar kabul edilir. |

### Profil anahtarları

**Profil Anahtarları**, açık ve özel anahtarlarınızı hesap oturumu durumuyla birlikte gösterir. Aşağıdaki özel anahtar satırları yalnızca kendi anahtarıyla imza atan bir profil için görünür. Amber ile oturum açmış bir profil, anahtarını Amber'da tutar.

- **Özel Anahtarı Kopyala**, anahtarı panoya koyar. Panoyu okuyan her uygulama onu görebilir; uygulama panoyu yaklaşık 60 saniye sonra temizler, ancak Android temizlemeyi geç yapabilir.
- **Şifrelenmiş Özel Anahtarı Dışa Aktar** ve **nsec dışa aktar** bir yedek kaydeder. Düz metin dışa aktarma önce bir uyarı gösterir; çünkü anahtara sahip olan herkes hesabınızı denetler.
- [Oturumu kapat](#sign-out) bölümünde açıklanan **Oturumu kapat** ve **Oturumu kapat & sil**.

Bu eylemlerden bazıları kalıcıdır; bu yüzden kullanmadan önce [Kimlik ve anahtarlar](/docs/settings/identity) bölümünü okuyun.

### Ağ röleleri

Bu ekran, profilinizin bilgileri nerede yayımladığını ve davetleri nerede aldığını denetler. Bkz. [Röleler](/docs/settings/relays).

## Sohbetler

**Sohbetler**; **Klasörler**, **Kaydırma işlemleri**, **Mesaj alanı**, **Sohbet başlığı kısayolları**, **Enter tuşu davranışı**, **Özel emoji** ve **Hızlı hesap değiştirme** içerir.

| Denetim | Etki |
|---|---|
| Enter tuşu davranışı | **Mesaj gönder** veya **Yeni satır**. Donanım klavyesinde Shift+Enter her zaman yeni bir satır ekler. |
| Hızlı hesap değiştirme | Diğer profillerinizi avatarınızın yanında gösterir; böylece tek dokunuşla geçiş yapabilirsiniz. |

### Mesaj alanı

**Mesaj alanı** "Kısayollar, sıra ve düzen" olarak tanımlanır. Mesaj kutusunun yanındaki düğmelerin ne yaptığını belirler.

- **Düzen**, **Otomatik** veya **Her zaman genişletilmiş**'tir.
- Her tarafın kendi kısayolları vardır. Bunları düzenlemek için **Öne taşı**, **Arkaya taşı**, **Kısayol ekle** ve **Kısayolu kaldır**'ı kullanın.
- Kullanılabilir kısayollar: Emoji, Yapıştır, Dikte, Çevir, Sesli not, Kamera, Galeri, Dosyalar, Konum, Birey, Kişi, Anket ve Çıkartma. Konum, konumunuzu bir harita bağlantısı olarak bir kez gönderir.
- **Sesli not**, ses denetiminin nerede duracağını belirler.
- **Varsayılana sıfırla** düzeni geri yükler.

### Sohbet başlığı kısayolları

**Sohbet başlığı kısayolları**, her sohbetin üstünde sohbet adının yanına düğmeler ekler. Başlangıçta hiçbiri açık değildir. **Sohbette ara**, **Sessize al / sesi aç**, **Mesajları sesli oku**, **Kaybolan mesajlar**, **Üyeler** ve **Üyeler ekle** seçeneklerinden istediklerinizi işaretleyin. Başlık, sohbet adının yanına sığdığı kadarını, işaretleme sıranızla gösterir.

Bir düğme yalnızca geçerli olduğu sohbetlerde görünür. **Üyeler** gruplarda görünür, **Kaybolan mesajlar** ayarı değiştirme izniniz, **Üyeler ekle** ise üye ekleme izniniz varsa görünür, **Mesajları sesli oku** ise cihazda bir konuşma motoru gerektirir. Sessize alma ne kadar süre için olacağını sorar; sesi açma ise hemen uygulanır. Seçim yalnızca bu cihaz için geçerlidir.

### Özel emoji

Buraya eklediğiniz görseller, mesajlarda ve tepkilerde kullanabileceğiniz :kısakod: emojilerine dönüşür ve bu cihazda saklanır.

1. **Ayarlar > Sohbetler > Özel emoji** yolunu açın, ardından eklemek istediğiniz görseli seçmek için **Fotoğraflardan seç** veya **Dosyalardan seç**'e dokunun.
2. Harflerden, rakamlardan ve _ simgesinden oluşan bir kısa kod girin, ardından **Kaydet**'e dokunun. Kısa kod zaten kullanımdaysa uygulama, yeni görselin mevcut olanın yerini alacağı konusunda uyarır. Yerleşik emojiler kendi kısa kodlarında önceliklidir.

Görsel PNG, GIF, WebP veya JPEG olmalı ve 1 MB veya daha küçük olmalıdır. Bir mesaj, yanıt veya tepki özel bir emoji kullandığında görsel şifrelenir ve üyelerin görebilmesi için o sohbete yüklenir. Bir düzenleme yalnızca kısa kodu gönderir. Bir emojiyi kaldırmak onu bu cihazdan siler; zaten gönderdiğiniz mesajlar kendileriyle birlikte yüklenen görseli korur. **Yalnızca görüntülenir, gönderilemez** olarak işaretlenen bir emojiye kaldırmak için dokunulabilir.

Emoji setleri çok sayıda emojiyi bir kerede ekleyebilir. Bir set önizlemesini yüklemek veya bir set yüklemek, IP adresinizi görselleri barındıran sunucularla paylaşır. Bunları yönetmek için **Seti yükle**, **Seti güncelle** ve **Güncellemeyi denetle**'yi kullanın.

### Kaydırma işlemleri

**Mesajlar** ve **Sohbetler** bölümlerinin her birinde bir **Sola kaydır** ve bir **Sağa kaydır** satırı vardır. Sol ve sağ, parmağınızın hareket ettiği yönü tarif eder; bu yüzden açık bir seçim, uygulama dilini değiştirdiğinizde aynı kalır. **Varsayılan**, dilinizin yanıt yönünü izler ve satır, o anda çözümlendiği eylemi gösterir; örneğin Varsayılan: Yanıtla. Sohbet kaydırmaları varsayılan olarak kapalıdır.

Seçenekler: Varsayılan, Kapalı, Yanıtla, Tepki ver, İlet, Sessize al / sesi aç, Sabitle / sabitlemeyi kaldır ve Okundu / okunmadı. Seçilen eylemin geçerli olup olmadığına her mesaj veya sohbet satırı yine kendisi karar verir. **Okunmamış sohbetleri göstermek için aşağı çek** varsayılan olarak açıktır. Açıkken sohbet listesini aşağı çekmek yalnızca okunmamış sohbetleri gösterir ve **Tümünü göster** tam listeye döner. **Varsayılana sıfırla** varsayılanları geri yükler.

### Klasörler

<figure><a href="/docs/android/chat-folders.svg"><img src="/docs/android/chat-folders.svg" alt="Okunmamış, Arşivlenen, Gruplar ve İş klasörlerini, sıralama tutamaçlarını, satır menülerini ve Varsayılan Klasörleri Geri Yükle'yi içeren Klasörler ekranı." loading="lazy" width="360" height="505" /></a><figcaption class="type-small">Klasörleri yeniden sıralayın, düzenleyin veya ekleyin. Varsayılan Klasörleri Geri Yükle, eksik yerleşik klasörleri geri getirir. Büyütmek için görsele dokunun.</figcaption></figure>

Klasörler sohbet listenizi sohbet gruplarına ayırır; bir klasörü silmek sohbetlerinizi olduğu yerde bırakır.

- **Yeni Klasör** bir klasör oluşturur.
- **Yukarı Taşı** ve **Aşağı Taşı** klasör sırasını değiştirir.
- **Varsayılan Klasörleri Geri Yükle**, eksik varsayılan klasörleri (Sohbetler, Okunmamış, Arşivlenen ve Gruplar) geri ekler ve zaten sahip olduğunuz klasörlerde yaptığınız değişiklikleri korur.

### Klasör düzenleme

| Alan | Etki |
|---|---|
| Klasör adı, Açıklama | Klasörün etiketleri. |
| Tüm etkin sohbetleri dahil et | Her etkin sohbeti dahil eder. |
| Sohbetleri her zaman dahil et / Dahil Edilen Sohbetler | Buraya eklediğiniz sohbetler, kuralların dışına düşseler bile klasörde kalır. |
| Otomatik kurallar veya Filtreler | Sohbetler otomatik olarak eşleştirilir. Aşağıya bakın. |
| Boşken göster | Hiçbir sohbet eşleşmediğinde klasörü görünür tutar. |
| Sohbetleri sıralama | En son etkinlik, Ad A–Z veya Önce okunmamışlar. Davetler ve sabitlenmiş sohbetler her zaman en üstte görünür; sabitlenmiş sohbetler sizin belirlediğiniz sırayı korur. |
| Önizleme | Kaydetmeden önce hangi sohbetlerin eşleştiğini gösterir. |
| Klasörü sil | Klasörü kaldırır ve sohbetlerinizi korur. |

Kaydedilmemiş değişikliklerle ayrılırsanız uygulama **Değişiklikleri İptal Et** mi yoksa **Düzenlemeye Devam Edin** mi seçeceğinizi sorar. Kaydetme başarısız olursa düzenlemeleriniz ekranda kalır; böylece yeniden deneyebilirsiniz.

**Filtreler**; okunma durumunu, okunmamış bahsetmeleri, kişileri (herhangi biri, hepsi veya hariç tutulanlar), taslağı, bekleyen giden mesajları, sessize alınmışları, arşivlenmişleri, kabul edilen sohbetleri, konuşma türünü, başlığın içerdiği sözcüğü ve sabitlenmişleri kullanabilir. npub veya onaltılık biçimde açık anahtarlar da ekleyebilirsiniz. Koşullar **Tümünü eşleştir** veya **Herhangi birini eşleştir** ile gruplanabilir ve **DEĞİL**, bir grupla eşleşen sohbetleri hariç tutar. Bir kural kümesi en fazla 4 düzey ve 64 koşul veya gruba sahip olabilir. Hazır ayarlar arasında **Tümü okundu** ve **Okunmamış bahsetmeler** bulunur. Tümü okundu, her mesajın okunduğu anlamına gelir; bu, bir ajanın işini bitirip bitirmediği hakkında hiçbir şey söylemez.

Bazı klasörler eski kayıtlı kuralları kullanır. Bunlarda, herhangi bir kişiyle veya anahtar sözcükle eşleşen sohbetlerin ayrıca seçilen her kategoriyi de karşılaması gerekir ve kaldırılmış olup hâlâ eşleşen bir sohbet geri gelir. Bir kural kümesi okunamazsa, kuralları değiştirene kadar otomatik eşleştirme kapatılır. **Kuralları değiştir**, klasör adını ve dahil edilen sohbetleri korur.

## Görünüm

**Görünüm**; **Tema ve renkler** ile **Metin ve dil** bölümlerine, Metin ve dil altında **Tarih ve saat**'e ve bir okunabilirlik önizlemesine sahiptir.

| Denetim | Seçenekler | Kapsam ve etki |
|---|---|---|
| Tema | Sistem varsayılanı, Açık, Koyu, AMOLED | Sistem varsayılanı cihazınızı izler. AMOLED, özelleştirilebilir balon çerçeveleriyle saf siyah arka planlar kullanır. |
| Eylem rengi | Tema başına bir vurgu | Etkin profil için geçerlidir ve arka planları ile nötr yüzeyleri olduğu gibi bırakır. Eylem düğmelerinin her zaman beyaz olduğu AMOLED'de gizlidir. **Varsayılana sıfırla** değişikliğinizi geri alır. |
| Sohbet balonu renkleri | Sizin mesajlarınız, Diğer mesajlar | Etkin profil için geçerlidir ve geçerli tema için varsayılan balon renklerini belirler. AMOLED'de bu renkler çerçevelere uygulanır; balonların iç kısmı saf siyah kalır. Tek bir sohbet bu renkleri her temada geçersiz kılabilir ve **Genel renklere sıfırla** bu geçersiz kılmayı kaldırır. |
| Uygulama yazı tipi | Sistem ve diğer yazı tipleri | Uygulama yazı tipini belirler. |
| Yazı boyutu | Küçük, Varsayılan, Büyük, Çok büyük | Cihazınızın yazı boyutu ayarının üzerine uygulanır. |
| Tarih ve saat | Otomatik, Tarih, Saat; 12 saatlik veya 24 saatlik | **Otomatik, uygulama dilini ve bölgenizi izler.** |

Renk seçicide Ton, Doygunluk ve Parlaklık kaydırıcıları ile Altıgen renk adlı bir alan bulunur. Bu alanda # işaretinden sonra altı onaltılık basamak girin, örneğin 1D4ED8.

Okunabilirlik önizlemesi örnek metin gösterir. Sağdan sola düzen ve daha büyük metin anahtarları yalnızca önizlemeyi değiştirir ve **Önizlemeyi sıfırla** onları temizler.

<figure><a href="/docs/android/appearance.svg"><img src="/docs/android/appearance.svg" alt="Tema çerçeveyle vurgulanmış Görünüm ayarları; ardından Eylem rengi, Sohbet balonu renkleri, Uygulama yazı tipi, Yazı boyutu, Tarih ve saat ve Okunabilirlik önizlemesi." loading="lazy" width="1080" height="1740" /></a><figcaption class="type-small">Tema, Sistem varsayılanı, Açık, Koyu veya AMOLED seçimini açar. Büyütmek için görsele dokunun.</figcaption></figure>

## Ses ve dil

**Ses ve dil**; **Dil**, **Yüksek Sesle Oku**, **Dikte** ve **Çevir** içerir.

### Dil

**Dil**, bu cihazda White Noise’ın dilini değiştirir ve değişiklik hemen uygulanır. **Sistem**, Android ayarlarınızdaki dili izler.

### Sesli okuma

> **Gizlilik:** Ayrı bir konuşma motoru, şifresi çözülmüş mesaj metnini sağlayıcısına gönderebilir. Cihaz üzerinde konuşma için uygulama [RHVoice](https://f-droid.org/en/packages/com.github.olga_yakovleva.rhvoice.android/) veya [eSpeak NG](https://f-droid.org/packages/com.reecedunn.espeak/) önerir.

1. **Ayarlar > Ses ve dil > Yüksek Sesle Oku** yolunu açın ve bir **Motor** seçin.
2. Yüklü bir çevrimdışı **Ses** seçin veya **Otomatik çevrimdışı ses**'i kullanın. Motoru yapılandırmanız gerektiğinde **Android Ayarlarını Aç**, sizi sistem konuşma ayarlarına götürür.
3. Bir sohbete dönün, bir mesaja dokunup basılı tutun ve **Yüksek Sesle Oku**'yu seçin. Bkz. [oynatma denetimleri](/docs/using/messages/android#read-a-message-aloud).

<figure><a href="/docs/android/read-aloud-settings.svg"><img src="/docs/android/read-aloud-settings.svg" alt="Sesli okuma varsayılanları, Çalan medyanın üzerinden konuş ve medya üzeri konuşma ses düzeyi." loading="lazy" width="360" height="308" /></a><figcaption class="type-small">Otomatik okuma ve ses karıştırma tercihleri ayrı denetimlerdir. Varsayılan olarak okumayı açmadan önce bunları gözden geçirin. Büyütmek için görsele dokunun.</figcaption></figure>

**Yüksek Sesle Oku** şu denetimlere sahiptir.

| Denetim | Etki |
|---|---|
| Motor | Yüklü konuşma motoru; **Cihaz üzerindeki motor** veya **Ağ konuşması kullanabilir** olarak etiketlenir. |
| Ses | **Otomatik çevrimdışı ses**, mesaj dili için yüklü en iyi çevrimdışı sesi kullanır. Yüklü ve çevrimdışı çalışan bir ses seçebilirsiniz. Kayıtlı sesiniz kullanılamıyorsa uygulama, onun yerine hangi sesi kullandığını bildirir. |
| Konuşma hızı | **Sistem**, cihaz ayarınızı izler. Ayrıca hazır bir değer seçebilir veya **Özel**'i seçip 0,1× ile 10,0× arasında bir hız girebilirsiniz. |
| Mesajları varsayılan olarak sesli oku | Bir sohbet açıldığında, o sohbetin kendi ayarı yoksa okunmamış mesajlar sesli okunur. |
| Çalan medyanın üzerinden konuş | Konuşma, çalmakta olan diğer sesin üzerinden oynatılır. |
| Medya üzeri konuşma ses düzeyi | Yalnızca **Çalan medyanın üzerinden konuş** açıkken kullanılabilir. Düşük, Orta veya Yüksek: konuşma motoru ses düzeyinin yüzde 35'i, 60'ı veya 85'i. |
| Yenile | Motorları ve sesleri yeniden arar. |

### Çeviri

Offline Translator'ı yüklemek, dilleri seçmek ve otomatik çeviriyi yönetmek için [Mesajları çevirme](/docs/settings/android/translation) kılavuzunu kullanın.

### Dikte

Bir konuşma sağlayıcısı kurmak ve tanınan metnin taslağınıza nasıl gireceğini seçmek için [Metin dikte etme](/docs/settings/android/dictation) kılavuzunu kullanın.

## Bildirimler

Bildirim izni kapalıysa **Bildirimlere izin ver**'e dokunun. Bildirimleri Android Ayarlar'ından da açabilirsiniz.

- **Teslimat ve pil**, **Push bildirimleri** veya **Bildirimler** arasında seçim yapar. Push, White Noise'ı kısaca uyandırmak için Google sunucularını (Firebase Cloud Messaging) kullanır; White Noise de ardından mesajları güvenli biçimde kontrol eder. Yerel bildirimler, açıkken kalıcı bir bağlantıyı açık tutar. Pil politikası (Optimize edildi, Kısıtlanmadı, Kısıtlandı veya Kullanılamıyor) her iki seçenekte de teslimi geciktirebilir. Push; yapıda push sunucusu yoksa, Firebase yapılandırılmamışsa veya başlatılamıyorsa ve uyumlu Google Play hizmetleri olmayan cihazlarda kullanılamaz.
- **Sesler ve titreşim**, **White Noise Ding** ve **White Noise Pulse** seslerini önizler ve **Android seslerine ekle** seçeneğine sahiptir. Her kategori için sesi Android'de seçin. **Podcast sırasında sessiz** yeni kurulumlarda kapalı başlar ve kayıtlı seçiminiz korunur. Açıkken, bir podcast veya sesli kitap çalarken mesajlar sessizce gelir. Bahsetmeler yine de sizi uyarır.
- **Bildirim kategorileri**: Doğrudan mesajlar, Grup mesajları, Bahsetmeler, Tepkiler, Davetler, Grup üyeliği değişiklikleri, Ajan etkinliği, Uygulama güncellemeleri ve Bildirim özeti. Her birinin sesini, titreşimini ve önemini Android denetler. **Android bildirim ayarları** bunları açar.

Mesaj önizlemeleri ve diğer bildirim seçenekleri [Bildirimler](/docs/using/notifications/android) bölümünde ele alınır.

## Gizlilik ve Güvenlik

**Gizlilik ve Güvenlik** şu denetimlere sahiptir.

| Denetim | Etki |
|---|---|
| Ekran güvenliği | Ekran görüntülerini ve Son Uygulamalar önizlemelerini engeller. Ekran görüntülerine izin vermek için kapatın. |
| Gizli klavye | Klavyenizden, yazdıklarınızdan öğrenmemesini ister. Bazı klavyeler bunu yok sayar; bu yüzden garanti edilemez. |
| Cihaz kimlik doğrulamasını zorunlu kıl | White Noise'a döndüğünüzde cihazınızın ekran kilidinde kullandığınız yöntemle kimliğinizi doğrulamanızı ister. Önce **Android güvenlik ayarlarını açın**'ı kullanarak bir ekran kilidi kurun. |
| Otomatik kilitleme | White Noise'ın, ekran kilidinizi yeniden istemeden önce arka planda ne kadar kalabileceğini, hemen ile 15 dakika arasında ayarlar. |
| Engellenen kişiler | Engellediğiniz kişileri listeler. Engelini oradan kaldırabilirsiniz. |
| Varsayılan kaybolan mesajlar | Bu profilin başlattığı yeni sohbetlere ve gruplara uygulanır. Mevcut konuşmalar kendi ayarlarını korur ve her birini daha sonra değiştirebilirsiniz. |
| Tanılama ve İyileştirmeler | İsteğe bağlı kullanım paylaşımı ve teknik günlükler. Bkz. [Android tanılama](/docs/settings/android/diagnostics). |

Ekran güvenliği, Gizli klavye ve cihaz kimlik doğrulaması cihaz ayarlarıdır. Bkz. [Gizlilik](/docs/using/privacy/android).

## Veri ve depolama

**Veri ve depolama**; indirmeleri, gönderilen medyanın kalitesini ve eklerin bu cihazda kapladığı alanı denetler.

### Depolamayı yönetme

**Depolamayı yönet**, her veri türünün ne kadar yer kapladığını gösterir ve bir **Yer aç** bölümüne sahiptir.

- **En büyük ekler**, kaldırabilmeniz için en büyük dosyaları listeler.
- **Eski ekleri kaldır**, 1 haftadan, 1 aydan, 3 aydan, 6 aydan veya 1 yıldan eski ekleri kaldırır.
- **Fotoğrafları ve geçici dosyaları temizle**, önbellek kopyalarını kaldırır.
- **Medyayı sakla**, **Süresiz**, **1 yıl**, **6 ay** veya **30 gün**'dür. Daha kısa bir süre seçmek, önce onaylamanızı ister.
- Her sohbette **Tüm ekleri kaldır** vardır. Birkaç sohbette paylaşılan bir ek her birinde sayılır.

Kaldırılan ekler mesajlarında kalır ve göndericinin kopyası hâlâ mevcutken onları yeniden indirebilirsiniz.

### İndirmeler ve medya

**Otomatik indirmeler**, her medya türü için ayrı bir kural belirlemenizi sağlar: Fotoğraflar, Ses, Videolar ve Dosyalar. Her kural Wi-Fi, Mobil veri, Dolaşım ve Ölçülen ağı kapsar veya Asla'yı seçebilirsiniz. Bir indirme yalnızca geçerli her ağ kuralı buna izin veriyorsa başlar ve medyayı her zaman kendiniz indirebilirsiniz.

- **İndirme kuyruğu**: **Otomatik indirmeleri durdur**, bu profil için bekleyen otomatik indirmeleri temizler; etkin indirmeler ve kendi başlattığınız indirmeler sürer. **Otomatik indirmeleri yeniden başlat** onları yeniden açar.
- **İndirme ayarlarını sıfırla**, her medya türü için varsayılan kuralı geri yükler.
- **Sohbet içi görsel önizlemeleri** varsayılan olarak kapalıdır. Açıkken, bir sohbetteki doğrudan Blossom JPEG bağlantıları bir görsel önizlemesi gösterir. Bir önizlemeyi yüklemek IP adresinizi görsel barındırıcısına ifşa edebilir. Kapalıyken bağlantı sıradan bir bağlantı olarak kalır.
- Gönderilen medya için **Medya kalitesi**: Düşük (fotoğraf başına yaklaşık 150 KB), Standart (yaklaşık 500 KB), Yüksek (yaklaşık 1,5 MB) veya Orijinal. Kalite yeni fotoğraflara ve sesli mesajlara uygulanır.

Fotoğraflardan konum ve cihaz bilgileri, Orijinal'de bile her zaman kaldırılır. Videolar dosya etiketlerini kaybeder ve içe aktarılan ses değiştirilmeden gönderilir. Bkz. [Medya](/docs/using/media/android).

## Yapay zeka ajanları

Denetiminizdeki bir bilgisayarda veya sunucuda çalışan bir asistanı bağlamak için **Yapay zeka ajanları**'nı kullanın. Her ajanın kendi hesabı vardır ve onunla diğer uçtan uca şifreli sohbetler gibi sohbet edersiniz. **Bağlayıcılar** seçenekleri listeler.

1. Bir bağlayıcı seçin, ardından **İstemi kopyala**'ya dokunun. Dokunana kadar hiçbir şey kopyalanmaz.
2. İstemi o ajana yapıştırın. Yalnızca açık anahtarınızı paylaşır ve ajandan yüklemeden önce onayınızı almasını ister. Yalnızca güvendiğiniz bir ajanla kullanın.
3. Ajan size npub'unu verdiğinde onu bir kişi olarak ekleyin ve bir sohbet başlatın. **Genel anahtarı kopyala** sizinkini kopyalar.

**Ajan bağlayıcı belgeleri**, kurulum betiklerini, sağlık denetimlerini ve sorun gidermeyi tarayıcınızda açar. Her proje için ayrı bir grup kullanın.

## Yardım ve destek

| Satır | Etki |
|---|---|
| Yardım > Hata bildir | Bir inceleme ekranı açar. Hiçbir şey eklenmez ve GitHub sorunları herkese açıktır; bu yüzden eklediklerinizi gözden geçirin. Sorun formunu tarayıcınızda açmak için **GitHub’ı aç**'a dokunun. Bkz. [Sorun bildirme](/docs/troubleshooting/report-problem#android-bug-report-screen). |
| Yardım > Hakkında ve lisanslar | Sürümü, yapıyı ve MarmotKit sürümünü, açık kaynak lisanslarını ve gizlilik politikasını gösterir. |
| Destek ile sohbet | White Noise Destek ile bir sohbet başlatır. Yalnızca bir profil etkinken görünür ve o profilin önce yayımlanmış bir alıcı rölesi olması gerekir. Yoksa **Aktarıcıları Aç**'a dokunun. |
| Bağış yap | Bağış sayfasını tarayıcınızda açar. Bağış yapmak isteğe bağlıdır ve uygulama o sayfaya hiçbir veri göndermez. |
| Geliştirici Araçları | Aşağıya bakın. |

## Geliştirici araçları

**Geliştirici Araçları** yalnızca geliştirme ve test içindir; çünkü teknik bilgileri açığa çıkarabilir ve uygulamanın davranışını değiştirebilir. **Ayarlar > Yardım ve destek > Geliştirici Araçları** yolunu açın. **Hakkında ve lisanslar** içinde **Geliştirici** satırını göstermek için **Sürüm**'e yedi kez dokunun. Uygulama araçların kilidinin açıldığını onaylar.

- **Geliştirici modu** bir anahtardır. Açmak **Karantinadaki gruplar**, **Akış hata ayıklama** ve **Teşhis**'i ekler.
- **Anahtar paketi yönetimi** her zaman görünür. Yayımlanmış davet anahtarlarınızı listeler. Bkz. [Kimlik ve anahtarlar](/docs/settings/identity).
- **Karantinadaki gruplar**, güvenli biçimde yüklenemeyen grupları listeler. **Kurtarmayı yeniden dene** geçmişinizi korur ve grup üyeliğinizi değiştirmez.
- **Akış hata ayıklama**, sohbetlerin içinde ajan akışı ve MLS sinyal olaylarını gösterir.
- **Teşhis**, röle sağlığını ve performans günlüklerini gösterir. Bkz. [Android tanılama](/docs/settings/android/diagnostics).

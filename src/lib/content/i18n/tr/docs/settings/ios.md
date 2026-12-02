# iOS ayarları

## Ayarlar düzeni

Ayarlar'ın üstü profilinizi ve oturum açmış diğer en fazla üç profili gösterir; daha fazlası olduğunda +sayı rozeti görünür. **Profil değiştir** ve **Profil ekle** de buradadır. Ekranın altında **Profili Sil** ve **Oturumu Kapat** ile uygulama sürümü (White Noise · sürüm) bulunur.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="Yapay profili ve ana ayar hedeflerini gösteren iOS Ayarlar." loading="lazy" width="1206" height="2240" /></a><figcaption class="type-small">Profiliniz ve Profil ekle, ana ayarların üstünde görünür. Bu örnekte oturum açmış tek bir profil var. Büyütmek için görsele dokunun.</figcaption></figure>

## Profiller

- **Profil değiştir**, oturum açmış bir profil seçmenizi veya yeni bir profil eklemenizi sağlar.
- **Profil**, Adınızı ve Hakkında metninizi, ayrıca Doğrulanmış Nostr adresinizi (name@example.com gibi bir adres) gösterir. Bunları değiştirmek için **Düzenle**'ye, kaydetmek için **Bitti**'ye dokunun. Kaydetme başarısız olursa **Yeniden dene**'ye dokunun. Bkz. [Profiller](/docs/using/profiles/ios).
- **Paylaş ve bağlan** ekranını açmak için **Ayarlar'ın üstündeki profil kartınıza** dokunun. **Paylaş**, QR kodunuzu ve paylaşım eylemlerini gösterir; **Bağlan**, başka birinin profil QR kodunu tarar. Bu ayrı bir Ayarlar satırı değildir.
- **Profil anahtarları**, açık `npub` anahtarınızı ve özel anahtar yedekleme denetimlerini gösterir: **Parolayla Yedekle** veya **Parolasız Yedekle**. Özel anahtarı göstermek veya kopyalamak onay gerektirir. Bkz. [Kimlik ve anahtarlar](/docs/settings/identity).
- **Röleler**, Hesap Aktarmaları ve Gelen Kutusu Röleleri içerir. Bkz. [Röleler](/docs/settings/relays).

## Görünüm

| Denetim | Etki |
|---|---|
| Tema | Cihazınızın görünümünü izleyin veya her zaman açık ya da koyu bir tema kullanın. |
| Yoğunluk | **Sıkı**, **Standart** veya **Ferah** aralığı seçin. |
| Dil | **Sistem**, cihazınızın dilini izler. Başka bir dil seçtiğinizde White Noise’ın dili hemen değişir. |
| Bağlantı önizlemelerini göster | Sohbetlerdeki bağlantıların başlığını ve görselini gösterir. Bir önizlemeyi yüklemek, IP adresinizi bağlantı verilen web sitesine ve görselini barındıran siteye ifşa eder. |
| Dikte için basılı tut | iOS 26 veya daha yenisinde, klavye gizliyken mesaj alanına basılı tutun ve tanınan metni göndermek için bırakın. Varsayılan olarak açıktır; **Dikte** bölümü ayrıca **Konuşma modeli** durumunu ve gerektiğinde **Konuşma modelini indir**'i gösterir. |

Return yeni bir satır ekler; bu yapıda **Return tuşu gönderir** anahtarı yoktur. Dikte, konuşmayı bu cihazda metne dönüştürür ve sesini kaydetmez veya göndermez; ancak iOS, Apple'dan bir konuşma modeli indirebilir. İptal etme, kilitleme, desteklenen diller ve bırakınca gönderme davranışı için bkz. [Basılı tutarak dikte etme](/docs/using/messages/ios#hold-to-dictate).

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Sistem teması, Standart yoğunluk, Dil ve kapalı Bağlantı önizlemelerini göster içeren Görünüm ayarları." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Temayı, yoğunluğu ve dili buradan seçin. Bağlantı önizlemeleri kapalıdır; Dikte bölümü aşağıda devam eder. Büyütmek için görsele dokunun.</figcaption></figure>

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

- **Otomatik indirme**: Fotoğraflar, Ses, Videolar ve Dosyalar için **Hiçbir zaman**, **Yalnızca Wi-Fi** veya **Wi-Fi ve hücresel** seçin. Yalnızca Wi-Fi, kişisel erişim noktalarını ve Düşük Veri Modu'nu hariç tutar. **Otomatik indirme ayarlarını sıfırla**, varsayılanları değiştirdikten sonra görünür.
- **Uzak GIF’leri otomatik yükle**: Açıkken bir sohbeti açmak GIPHY'ye IP adresinizi ve hangi GIF'in istendiğini bildirebilir. Kapalıyken alınan GIF'ler yalnızca dokunduğunuzda yüklenir.
- **Gönderilen medya kalitesi**: **Fotoğraflar ve Sesli Mesajlar** için **Standart** veya **Yüksek** seçin. Kimlik belirleyici fotoğraf meta verileri her iki düzeyde de kaldırılır. Videolar değiştirilmeden gönderilir; kimlik belirleyici ayrıntılar için onları kendiniz kontrol edin.

İncelenen yapı artık eski **İndirme Depolaması** ayar ekranını sunmaz.

## Depolamayı yönetme

**Depolama alanını yönet**, bu profilin bu cihazda ne tuttuğunu **Kullanılan depolama alanı** altında gösterir. Diğer profiller ayrı sayılır.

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
| Tanılama ve İyileştirmeler | Paylaşım tercihinizin bir özetini gösterir ve tanılama denetimlerini açar. Bkz. [iOS tanılama](/docs/settings/ios/diagnostics). |
| Engellenen Kullanıcılar | Engellediğiniz kişileri listeler. Aşağıya bakın. |
| Uygulama Verilerini Sil | Her profilin oturumunu kapatır ve tüm White Noise verilerini bu iPhone'dan kaldırır. |
| Gizlilik Politikası | White Noise gizlilik politikasını açar. |

> **Uyarı:** Uygulama Verilerini Sil kalıcıdır. Her profili ve tüm yerel sohbetleri, medyayı, taslakları, anahtarları ve ayarları bu iPhone'dan kaldırır. Devam etmek için üç onay sözcüğünü tam olarak girmeniz gerekir. Önce her profilin özel anahtarını yedekleyin. Silmeden önce [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü izleyin ve her anahtarı kurtarabildiğinizi doğrulayın. Silme işlemi yarıda kalırsa hatayı not edin. Yeniden deneme veya kurtarma eylemini yalnızca uygulama sunuyorsa kullanın; aksi halde uygulamayı silmeden veya yeniden denemeden önce destekle iletişime geçin.

**Engellenen Kullanıcılar**: Engellemek, kişinin mesajlarını gizler ve doğrudan sohbetlerde o kişiye mesaj göndermenizi engeller; mevcut geçmiş korunur. Birinin engelini kaldırırsanız mesajları yeniden görünür ve o kişiye mesaj gönderebilirsiniz. Birini profilinden engellediğinizde **Engelle ve Bildir**, White Noise ekibine de bildirim gönderir. Bkz. [Gizlilik](/docs/using/privacy/ios).

## Yapay zeka ajanları

Ajanınız kendi makinenizde veya sunucunuzda ayrı bir Marmot hesabı olarak çalışır ve onunla burada herhangi bir kişi gibi sohbet edersiniz. Ekranda bir **Bağlayıcılar** listesi ve **Manuel kurulum** vardır. **Ajan bağlayıcı belgeleri** de buradadır. Her istem, açık anahtarınız olan npub'unuzu içerir ve özel anahtarınız hiçbir istemde yer almaz. Ajan, bağlayıcıyı açıklamalı ve bir şey yüklemeden önce onayınızı istemelidir. Yalnızca kendi çalıştırdığınız ve güvendiğiniz bir ajanı kullanın.

## Destek ve bağış

- **Destekle sohbet et**, White Noise Destek ile sohbetinizi açar. Başarısız olursa **Tekrar dene**'ye dokunun.
- **Bağış yap**, Internet Privacy Foundation'ı (IPF) destekler. **Tek seferlik** veya **Aylık** bağış yapabilirsiniz. Ekran son fatura etkinliğini, tüm Ödemeleri, faturaları ve **Aylık bağışı yönet**'i gösterebilir; Apple Pay kullanılamadığında bunu size söyler. Bağış geçmişine erişim bu cihazda artık mümkün değilse yeni bir bağış önceki ödemeleri geri getirmez.

## Geliştirici araçları

**Geliştirici araçları** yalnızca geliştirme ve test içindir. **Geliştirici araçları** anahtarı, bu profil için teknik araçları açar.

- **Uygulama inceleme demosu**, ikinci bir profil olarak Johnny Appleseed'i oluşturur ve rölelerinizden gerçek profil, KeyPackage, grup ve mesaj olayları yayımlar. **Kaydedilen demo kurulumunu temizle**, profilleri ve zaten yayımlanmış olayları yerinde bırakır.
- **Sohbet hata ayıklama modu**, sohbetlere teknik ayrıntılar ekler. **Hata Ayıklama Olayları** ve **Başlangıç Tanılaması** da burada listelenir.
- **Anahtar paketleri** ve **Karantinadaki Gruplar** da buradadır. Karantinadaki Gruplar içinde **Kurtarmayı Yeniden Dene**, geçmişinizi ve doğrulamayı yerinde tutar ve grup üyeliğiniz aynı kalır.
- **Tanılama Günlükleri**, denetim günlüklerini dışa aktarmanızı sağlar. Bkz. [iOS tanılama](/docs/settings/ios/diagnostics).

## Oturumu kapatma ve profili silme

Her iki eylem de ana Ayarlar ekranının altındadır ve etkin profile uygulanır.

- **Oturumu Kapat** bir sayfa açar. **Yerel Verileri Sil** kapalıyken profiliniz ve sohbetleriniz bu cihazda kalır; **Oturumu Kapat**'a dokunun. Açıkken bu profilin sohbetleri, medyası ve özel anahtarı bu cihazdan silinir ve gruplarınızdan ayrılırsınız. **Profil adı** altına profil adını yazın, ardından **Çıkış Yap ve Verileri Sil**'e dokunun. Oturumu kapatma başarısız olursa sayfa Çıkış yapılamadı. Tekrar deneyin. der.
- **Profili Sil**, oturumunuzu kapatır ve bu profilin sohbetlerini, medyasını, taslaklarını, özel anahtarını ve yerel ayarlarını bu cihazdan kalıcı olarak kaldırır. Gruplarınızdan ayrılırsınız ve diğer profilleriniz etkilenmez. Düğmeyi etkinleştirmek için **Profil adı** altına profil adını yazın. Başarısız olursa ekran Profil silinemedi der.

Başkalarında veya bağımsız rölelerde bulunan mesaj ve profil bilgisi kopyaları kalabilir. Temizlik bir dakikaya kadar sürebilir: bitene kadar White Noise'ı açık tutun. Bazı temizlik işlemleri tamamlanamadıysa **Temizleme Ayrıntıları**'nı kontrol edin. Oturum açmış başka profiller varsa devam etmek için birini seçin; aksi halde **Oturum Aç**'ı kullanın. **Giriş yapmaya hazır** altında kayıtlı bir profille oturum açmak için yine profilin özel anahtarı gerekir.

İkisinden birini kullanmadan önce [Kimlik ve anahtarlar](/docs/settings/identity) bölümünü okuyun.

## iOS'un Android'den farkları

| Konu | iOS | Android |
|---|---|---|
| Tema | Cihaz, açık veya koyu | AMOLED, eylem rengi ve sohbet balonu renkleri ekler |
| Enter tuşu | Return yeni bir satır ekler | Enter tuşu davranışı seçimi; Shift+Enter her zaman yeni satır ekler |
| Dikte | iOS 26+ sürümünde mesaj alanına basılı tutun; Görünüm içinde anahtar ve model durumu | Ayrı dikte ayarları |
| Özel emoji ve çıkartmalar | Emoji setleri ve çıkartma paketleriyle Mesaj alanı **+** menüsü | Ayrı denetimler ve ayarlar |
| Klasörler, sesli okuma ve çeviri | Karşılık gelen iOS ayarı yok | Ayrı ayar ekranları |
| Ekran gizliliği | Hassas İçeriği Gizle; ekran görüntüleri yine çalışır | Ekran güvenliği ekran görüntülerini engeller |
| Uygulama kilidi | Face ID/Touch ID/şifre, Otomatik kilit gecikmesiyle | Cihaz ekran kilidi, Otomatik kilitleme ile |
| Veri kaldırma | Ayarlar'da Oturumu Kapat (isteğe bağlı Yerel Verileri Sil ile) ve Profili Sil, Gizlilik ve güvenlik içinde Uygulama Verilerini Sil | Profil Anahtarları'nda Oturumu kapat ve Oturumu kapat & sil |
| Hata bildirimleri | Destekle sohbet et | Hata bildir (herkese açık GitHub) ve Destek ile sohbet |
| Bağışlar | Uygulama içinde tek seferlik veya aylık | Bir bağış sayfası açar |

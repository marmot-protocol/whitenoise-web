# Profiliniz

Profiliniz adınızı, doğrulanmış Nostr adresinizi ve kısa bir biyografinizi içerir. İnsanlar sizi bulduğunda veya sizinle sohbet ettiğinde bu bilgileri görür; bu yüzden onları herkese açık sayın.

<figure><a href="/docs/ios/profile.svg"><img src="/docs/ios/profile.svg" alt="Ad, boş Doğrulanmış Nostr adresi ve boş Hakkında alanlarıyla Emerald Flounder profili." loading="lazy" width="1206" height="2100" /></a><figcaption class="type-small">Profil ekranı herkese açık bilgilerinizi gösterir. Bu örnek kurgusal bir ad kullanır. Büyütmek için görsele dokunun.</figcaption></figure>

## Bilgilerinizi düzenleyin

1. **Profil**'i açın ve **Düzenle**'ye dokunun.
2. **Ad**'ı, **Doğrulanmış Nostr adresi**'ni (name@example.com gibi bir adres) ve **Hakkında**'yı güncelleyin.
3. Değişikliklerinizi kaydetmek için **Bitti**'ye, vazgeçmek için **İptal**'e dokunun.

<figure><a href="/docs/ios/edit-profile.svg"><img src="/docs/ios/edit-profile.svg" alt="İptal, Bitti, Fotoğraf Ekle ve herkese açık profil bildirimini içeren düzenlenebilir Profil formu." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Herkese açık bilgilerinizi düzenleyin, ardından kaydetmek için Bitti'yi veya vazgeçmek için İptal'i seçin. Büyütmek için görsele dokunun.</figcaption></figure>

Beklenen sonuç: Profil ekranı güncellenmiş bilgilerinizi gösterir. White Noise **Profiliniz kaydedilemedi** bildirirse bağlantınızı kontrol edin ve **Yeniden dene**'ye dokunun. **Profiliniz yüklenemedi** bildirirse yeniden yüklemek için **Yeniden dene**'ye dokunun.

## Profilinizi paylaşın

1. **Ayarlar**'da **Paylaş ve bağlan**'ı açmak için en üstteki profil kartına (resminiz ve adınız, yanında bir QR simgesiyle) dokunun.
2. **Paylaş** ve **Bağlan** arasında geçiş yapmak için **Mod** seçicisini kullanın. **Paylaş**'ta QR kodunuz **Bağlanmak için tarayın.** açıklamasıyla görünür.
3. Sağ üstteki **Profili paylaş** düğmesine dokunun, ardından **Profil URL’sini paylaş** veya **Profil resmini paylaş**'ı seçin.

<figure><a href="/docs/ios/share-profile.svg"><img src="/docs/ios/share-profile.svg" alt="Sentetik profilin herkese açık npub'u ve Bağlanmak için tarayın QR koduyla Paylaş sekmesi." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Bağlanmak için herkese açık profil QR kodunuzu gösterin. Görüntülenen kimlik yalnızca bir örnektir. Büyütmek için görsele dokunun.</figcaption></figure>

White Noise profil resmini hazırlarken bir ilerleme göstergesi görünür. Paylaşım başarısız olursa White Noise yeniden denemenizi ister.

## Profil değiştirin veya ekleyin

**Ayarlar**'ı açın. Profil kartının altındaki profil yönetimi satırı, bu cihazda oturumu açık kaç başka profil olduğuna bağlıdır:

- Yalnızca geçerli profiliniz varsa satırda **Profil ekle** yazar. Başka bir profil eklemek için ona dokunun.
- Başka bir veya daha fazla profil varsa satırda profillerin resimleri ve **Profil değiştir** yazısı görünür. Satıra dokunun, ardından oturumu açık bir profil seçin veya **Profil ekle** seçeneğine dokunun.

## Oturumu kapatın

1. **Ayarlar**'da **Oturumu Kapat**'a dokunun.
2. **Yerel Verileri Sil**'i kapalı bırakın ve **Oturumu Kapat**'a dokunun.

Beklenen sonuç: oturumunuz kapanır ve bu profil ile sohbetleri bu cihazda kalır. Başka profillerin oturumu açıksa devam etmek için birini seçin veya **Profil ekle**'ye dokunun. Daha sonra karşılama ekranında **Oturum Aç**'ı açtığınızda bu profil **Giriş yapmaya hazır** altında görünür. **Oturum Aç** düğmesi yine de profilin özel anahtarını ister. Farklı bir anahtar kullanmak için **Başka Bir Hesapla Giriş Yap**'a dokunun.

Bu profilin sohbetlerini, medyasını ve özel anahtarını da bu cihazdan silmek için **Yerel Verileri Sil**'i açın, **Profil adı** altına profil adını yazın ve **Çıkış Yap ve Verileri Sil**'e dokunun. Başka bağlı cihazınız yoksa gruplarınızdan ayrılırsınız ve tekrar katılmak için yeni davet almanız gerekir. Profilin başka bağlı cihazları varsa bu cihazı kendi sohbetlerinden çıkarır ve o sohbetleri korurlar. Geri kalan sohbetlerden ayrılırsınız. Sohbetlerden ayrılmak bir dakikaya kadar sürebilir. Diğer bağlı cihazlarınızın bu cihazı kendi sohbetlerinden çıkarması yaklaşık 30 saniye sürer. Temizleme bitene kadar White Noise’u açık tutun. Bazı temizleme işlemleri başarısız olursa **Temizleme Ayrıntıları** nelerin kaldırıldığını ve nelerin kalmış olabileceğini listeler.

## Bir profili silin

> **Uyarı:** **Profili Sil**, oturumunuzu kapatır ve bu profilin sohbetlerini, medyasını, taslaklarını, özel anahtarını ve yerel ayarlarını bu cihazdan kalıcı olarak kaldırır. Kayıtlı bir özel anahtarla yeniden giriş yapmak aynı Nostr kimliğini korur, ancak silinen sohbetler ve medya geri yüklenmez ve gruplara yeniden katılmak için yeni davetlere ihtiyaç duyarsınız. Başkalarının veya bağımsız rölelerin elindeki mesajlar ve profil bilgileri kalabilir.

1. Özel anahtarınızı yedekleyin ve yedeğin kaydedildiğini doğrulayın. Şifreli bir yedek için [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü izleyin ve herhangi bir şeyi silmeden önce anahtarınızı kurtarabildiğinizi doğrulayın.
2. **Ayarlar**'ı açın ve **Profili Sil**'e dokunun.
3. Nelerin silindiğinin özetini okuyun.
4. **Profil adı** altına profil adını tam olarak gösterildiği gibi yazın.
5. **Profili Sil**'e dokunun ve White Noise'u açık tutun. Sohbetlerden ayrılmak bir dakikaya kadar sürebilir. Diğer bağlı cihazlarınızın bu cihazı kendi sohbetlerinden çıkarması yaklaşık 30 saniye sürer.

Beklenen sonuç: profil bu cihazdan kalkar. Temizleme tamamlanmazsa **Temizleme Ayrıntıları** nelerin kalmış olabileceğini gösterir.

Tüm uygulamayı temizlemek için **Gizlilik ve güvenlik** içinde **Uygulama Verilerini Sil** vardır. Her profilin oturumunu kapatır ve tüm White Noise verilerini bu iPhone'dan kalıcı olarak kaldırır.

Anahtarlar, oturumu kapatma ve veri silme hakkında daha fazlası için [Kimlik ayarları](/docs/settings/identity) sayfasına bakın.

## İlgili

- [Kimlik ayarları](/docs/settings/identity)
- [iOS'ta Kişiler](/docs/using/contacts/ios)
- [Android'de profiliniz](/docs/using/profiles/android)

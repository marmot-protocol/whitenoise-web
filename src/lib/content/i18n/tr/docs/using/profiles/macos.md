# Profiliniz

Profiliniz adınızı, fotoğrafınızı, Nostr adresinizi ve kısa bir açıklamayı içerir. Sizi bulan veya sizinle sohbet eden kişiler bu bilgileri görür. Bu bilgiler, aynı ağdaki başka uygulamaları kullananlar dahil herkese açıktır. Profilinizden kaldırdığınız fotoğraflar internette kalabilir.

Bu kılavuz [incelenen macOS kaynak koduna](/docs/compatibility#macos) dayanır. Ayarlar’ı açmak için **White Noise > Ayarlar…** komutunu seçin veya Komut ve virgül tuşlarına birlikte basın.

## Bilgilerinizi düzenleyin

1. Ayarlar’da **Profil** bölümünü tıklayın.
2. **Ad**, **Hakkında** ve **Nostr adresi** alanlarını güncelleyin. Nostr adresi name@example.com biçimindedir ve isteğe bağlıdır. White Noise adresin yanında **Doğrulandı** veya **Doğrulanmadı** yazar.
3. Fotoğraf eklemek için **Fotoğraf Ekle** veya **Fotoğrafı Değiştir** düğmesini tıklayın. Ardından **Dosya Seç…** ya da **Web’de Görsel Bul…** seçeneğini seçin. Web’de arama yaptığınızda arama terimleriniz Openverse’e gönderilir.
4. **Kaydet** düğmesini tıklayın. Değişikliklerden vazgeçmek için **İptal** düğmesini tıklayın.

Güncellenen bilgiler profilinizde görünür.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Ayarlar kenar çubuğu, profil kartı, Ad, Nostr adresi ve Hakkında alanlarını gösteren macOS için White Noise Profil ayarları." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Kenar çubuğunda Profil Ekle seçeneği ile Ad, Nostr adresi ve Hakkında alanlarını içeren Profil ayarları. Büyütmek için görsele tıklayın.</figcaption></figure>

## Açık anahtarınızı paylaşın

İnsanlar sizi bulmak için açık anahtarınızı (npub) kullanır. Ayarlar’da **Profil anahtarları** bölümünü açın. **Açık anahtar** altında **npub’u kopyala** düğmesini tıklayın. Başka birinin tarayabileceği bir kod için **npub QR kodunu göster** düğmesini tıklayın.

## Profil değiştirin veya ekleyin

White Noise bu Mac’te birden fazla profilin oturumunu açık tutabilir. Her profilin sohbetleri ve ayarları ayrıdır.

- Sohbet listesinin en altındaki adınızı tıklayın. Panelde oturumu açık profilleriniz görünür. Geçmek istediğiniz profili seçin veya başka bir profilde oturum açmak ya da yeni bir profil oluşturmak için **Profil Ekle…** seçeneğini tıklayın.
- Ayarlar’da, kenar çubuğunun üstündeki profil kartı aynı seçenekleri **Profil Değiştir** ve **Profil Ekle…** altında sunar.

## Oturumu kapatın

1. Ayarlar’da kenar çubuğunun en altındaki **Oturumu kapat…** seçeneğini tıklayın.
2. **Bu Mac’teki verileri sil** seçeneğini kapalı bırakın ve **Oturumu kapat** düğmesini tıklayın.

Oturumunuz kapanır. Hesap bu Mac’te yerel verileriyle birlikte kalır. Daha sonra özel anahtarınızla yeniden oturum açabilirsiniz.

> **Bu Mac’teki verileri sil** seçeneğini açmak, bu hesabı ve hesabın tüm yerel verilerini bu Mac’ten kaldırır. İşlem geri alınamaz. Önce özel anahtarınızı yedekleyin ve onu kurtarabildiğinizi doğrulayın; bkz. [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import).

Oturumu kapatırken verileri silmek için **Bu Mac’teki verileri sil** seçeneğini açın, **Profil adı** alanına profil adını yazın ve **Oturumu kapat ve verileri sil** düğmesini tıklayın. Bu Mac diğer cihazlarınıza bağlıysa o cihazlar katıldıkları sohbetleri korur ve bu Mac’i sohbetlerden çıkarır. Bu işlem yaklaşık 30 saniye sürebilir.

## Profili silin

> Profili sildiğinizde bu Mac’te o profile ait sohbetler, medya, taslaklar ve özel anahtar silinir. Yeniden oturum açmak bunları geri getirmez. Bu Mac profiliniz için tek cihazınızsa gruplarınızdan ayrılırsınız ve yeniden katılmak için yeni davetlere ihtiyacınız olur; başka bağlı cihazlarınız varsa o cihazlar bu sohbetleri korur ve bu Mac’i sohbetlerden çıkarır. Başkalarının veya bağımsız rölelerin sakladığı mesajlar ve profil bilgileri kalabilir.

1. Özel anahtarınızı yedekleyin ve kullanılabilir bir kopyanızın ya da güvenilir bir yerel şifre çözme yönteminizin olduğunu doğrulayın. [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/macos) ile [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) kılavuzlarına bakın.
2. Ayarlar’da kenar çubuğundaki **Profili Sil** seçeneğini, ardından **Profili Sil…** düğmesini tıklayın.
3. Kaldırılacak verilerin listesini okuyun.
4. Profil adını ekranda göründüğü gibi yazın ve **Profili Sil** düğmesini tıklayın.

Profil bu Mac’ten kaldırılır. Diğer profilleriniz bu işlemden etkilenmez.

Tüm profilleri ve White Noise verilerini tek seferde kaldırmak için [Gizlilik ve güvenlik ayarları](/docs/using/privacy/macos#erase-app-data) kılavuzundaki **Uygulama verilerini sil** bölümüne bakın.

## İlgili konular

- [Kimlik ayarları](/docs/settings/identity)
- [Kişiler](/docs/using/contacts/macos)
- [macOS ayarları](/docs/settings/macos)

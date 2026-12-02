# Linux ayarları

Gezinme çubuğundan **Settings** (Ayarlar) bölümünü açın. Ana sayfa görevler ve kategoriler sunar; bir kategorinin birkaç sayfası olabilir. Aşağıdaki yollar İngilizce etiketleri kullanır.

Metin, [incelenen Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, yapay çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Appearance, General, Notifications, Keys and identity, Storage ve Advanced dahil Linux ayar kategorileri." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Bir ayar kategorisi, ardından bir görev veya sayfa seçin. Büyütmek için görsele tıklayın.</figcaption></figure>

## Genel ve görünüm

### General > Startup

**Launch at login** (Oturum açıldığında başlat), **Start minimized to tray** (Tepsiye küçültülmüş başlat), **Close to tray** (Tepsiye kapat) ve **Restore last selected chat on launch** (Açılışta son seçilen sohbeti geri yükle) seçeneklerini belirleyin. Küçültülmüş başlatma bir sonraki açılışta etkili olur. Tepsiye kapatma, uygulamadan çıkmak yerine pencereyi gizler.

### General > Language

**Interface language** (Arayüz dili), **Time format** (Saat biçimi) ve **Date format** (Tarih biçimi) ayarlarını yapın. İngilizce, İtalyanca, Almanca ve Japonca kullanılabilir.

### General > Messaging

**One-tap reactions** (Tek dokunuşla tepkiler) ve **Custom emoji** (Özel emoji) ayarlarını, Nostr emoji setlerini içe aktarma dahil yapılandırın. Uygulama, setleri önizlerken ve içe aktarırken görsellerin barındırıldığı sunuculara bağlanır.

### Appearance > Theme

**Dark** (Koyu) ve **Light** (Açık) temalara göz atın. İmleci bir temanın üzerine getirerek önizleyin. İmleci uzaklaştırınca veya Escape tuşuna basınca kayıtlı temanız geri gelir. Bir temayı korumak için tıklayın.

### Appearance > Interface

Okuma ve sohbet denetimlerini ayarlayın:

- **Interface zoom** (Arayüz yakınlaştırması) ve **Message text size** (Mesaj metni boyutu).
- **Emoji style** (Emoji stili) ve **Scroll speed** (Kaydırma hızı).
- **Reduce motion** (Hareketi azalt) ve **Centred conversation** (Ortalanmış sohbet).
- **Message line limit** (Mesaj satır sınırı). 0 satır sınırı, mesajları genişletilmiş tutar.

### Appearance > Avatars

Avatar görünümünü değiştirin.

**Folders** (Klasörler), sohbetleri ve bunların otomatik dosyalama kurallarını düzenler. Günlük sohbet denetimleri için bkz. [Mesajlar](/docs/using/messages/linux). Enter mesajları gönderir ve Shift+Enter yeni bir satır ekler; bu kılavuzlar, mobil Enter tuşu tercihinin Linux'ta bulunduğunu varsaymaz.

## Bildirimler

**Settings > Notifications** (Ayarlar > Bildirimler) yolunu açın:

- **Desktop notifications** (Masaüstü bildirimleri), o anda görüntülediğiniz sohbet dışındaki yeni mesajlar için sizi uyarır.
- **Play a sound** (Ses çal), bildirim sesini denetler.
- **Interface sounds** (Arayüz sesleri), bir mesaj gittiğinde, geldiğinde veya gönderilemediğinde kısa tonlar çalar.
- **Show message preview** (Mesaj önizlemesini göster), bildirim gövdesini denetler. Kapalıyken yerine **New message** (Yeni mesaj) gelir; bildirim başlığını kaldırmaz.
- **Send test** (Test gönder), Desktop notifications kapalı olsa bile geçerli ses ve önizleme seçimlerini kullanarak bir test gönderir.

Mesaj alabilmek için uygulamanın çalışır durumda ve kilitsiz kalması gerekir. **Close to tray** onu çalışır tutar; kilitlemek, siz kilidi açana kadar bağlantıları kapatır. Masaüstü bildirimlerinin görüntülenmesi ayrıca Linux bildirim hizmetinize bağlıdır. Bkz. [Bildirimler](/docs/using/notifications/linux).

## Konuşma

**Speech > Dictation** (Konuşma > Dikte) konuşmadan metne denetimlerini, **Speech > Read aloud** (Konuşma > Sesli okuma) ise okuma denetimlerini içerir. Dikteyi açtığınızda uygulama sesi cihazınızda işler; gerekli konuşma modellerinin indirilmesi gerekebilir. Bkz. [Fotoğraflar, dosyalar ve sesli mesajlar](/docs/using/media/linux).

## Ağ ve kimlik

**Network & relays > Relays** (Ağ ve röleler > Röleler), bağlantı durumunu ve yayımladığınız giden ve gelen röle listelerinizi gösterir. **Linked events** (Bağlı olaylar), olay getirme rölelerini ve Nostr olaylarını açmak için kullanılan web istemcisini ayarlar. Bunlar farklı listelerdir: olay getirme röleleri sizin sohbet röle ayarlarınız değildir. Bkz. [Röleler](/docs/settings/relays).

**SOCKS5 proxy** denetimleri **Save** (Kaydet) ve uygulamanın yeniden başlatılmasını gerektirir. Bir URL veya ana bilgisayar adı değil, sayısal bir IP adresi ve bağlantı noktası kullanın. Kimlik bilgileri, etkinleştirildiğinde kasada saklanır. Röle adlarını proxy çözümler, ancak medya barındırıcısı denetimleri yine yerel DNS kullanır; harici tarayıcılar ve diğer uygulamalar bu ayarı kullanmaz.

**Keys & identity** (Anahtarlar ve kimlik) üç sayfaya sahiptir:

- **Identity** (Kimlik): **Public key (npub)** (Açık anahtar (npub)) anahtarınızı görüntüleyin ve kopyalayın.
- **Key packages** (Anahtar paketleri): davet anahtarlarını **Publish** (Yayımla), **Refresh** (Yenile) ve **Rotate** (Döndür). Döndürme, geçerli paketi geçersiz kılar; bir hesap yedeği değildir.
- **Security** (Güvenlik): **Change vault password** (Kasa parolasını değiştir) ile yerel anahtarlı hesaplar için **Export encrypted key (ncryptsec)** (Şifreli anahtarı dışa aktar) ve **Reveal private key (nsec)** (Özel anahtarı göster). Uzak imzalayıcı özel anahtarları burada gösterilemez veya dışa aktarılamaz.

Parolaları değiştirmeden veya hesapları kaldırmadan önce [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) kılavuzunu okuyun. Hesap değiştirme ve **Sign out** (Oturumu kapat), mobil Profil Anahtarları sayfasında değil, hesap/profil ekranlarındadır.

## Depolama

**Settings > Storage** (Ayarlar > Depolama), **Cached attachments** (Önbelleğe alınmış ekler) ile bir **Clear cache** (Önbelleği temizle) eylemini ve ayrıca **Location** (Konum), **Create backup...** (Yedek oluştur...), **Import...** (İçe aktar...) ve **Last backup** (Son yedek) öğelerini gösterir.

> **Temizlemeden veya içe aktarmadan önce:** Önbelleği temizlemek, yerel olarak önbelleğe alınmış ekleri kaldırır. Bir yedeği içe aktarmak, kayıtlı ayarları ve yedeğe dahil diğer dosyaları değiştirir. Depolama yedeği, satırın **Back up everything** (Her şeyi yedekle) etiketine rağmen hesap anahtarlarını, grup şifreleme durumunu veya mesaj geçmişini içermez. Ayrı bir kimlik yedeği tutun ve önce [kurtarma kılavuzunu](/docs/using/recovery/linux) okuyun.

Uygulamanın veri dizinini bulmak için **Location > Copy** (Kopyala) veya **Open folder** (Klasörü aç) seçeneğini kullanın. Ayarlar dizini ayrıdır; bu yüzden bu konum uygulama dosyalarının tam bir dökümü değildir.

## Gelişmiş, yapay zeka ajanları ve Hakkında

**Advanced > Privacy** (Gelişmiş > Gizlilik); **Link previews** (Bağlantı önizlemeleri), **Location maps** (Konum haritaları), **Open locations in** (Konumları şurada aç), **Share usage and diagnostics** (Kullanım ve tanılama verilerini paylaş) ve **Trusted link sites** (Güvenilen bağlantı siteleri) içerir. **Advanced > Audit logs** (Denetim günlükleri), kaydedilen günlük dosyalarını yönetir. Hem tanılama paylaşımı hem de denetim günlüğü kaydı kapalı başlar. Bkz. [Gizlilik denetimleri](/docs/using/privacy/linux) ve [Linux tanılama ve yerel günlükler](/docs/settings/linux/diagnostics).

**Advanced > Developer > Developer mode** (Gelişmiş > Geliştirici > Geliştirici modu), **Debug** ve teknik anahtar paketi araçlarını açığa çıkarır. Sıradan mesajlaşma için gerekli değildir.

**AI agents** (Yapay zeka ajanları), bağlayıcılar için kurulum istemleri sunar. Bir istemi, çalıştırdığınız ve güvendiğiniz bir ajana kopyalamadan önce gözden geçirin. İstem, etkin hesabın açık npub'unu içerir, özel anahtarını içermez; White Noise bağlayıcıyı sizin için yüklemez.

**About** (Hakkında), uygulama sürümünü ve oturum bilgilerini gösterir. Windows otomatik güncelleme denetimlerinin Linux'ta bulunduğunu varsaymayın; kurulumunuz için Linux sürüm/paket talimatlarını kullanın.

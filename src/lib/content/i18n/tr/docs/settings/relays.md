# Röleler

Röleler, profilinizin bilgi yayımlamasını, sohbet davetleri almasını ve mesaj iletmesini sağlar. Her profilin kendi röle ayarları vardır. Başkalarının uygulamaları, size nereden ulaşacaklarını bulmak için yayımladığınız röle listelerini okur; bu listeler eksikse insanlar sizi davet edemeyebilir.

## Röle rolleri

| Rol | Android etiketi | iOS etiketi | Amaç |
|---|---|---|---|
| Paylaşma | Nerede paylaşırım (Profil) | Hesap Aktarmaları | Profilinizi ve bağlantı bilgilerinizi yayımlar. Düzenlemeler NIP-65 röle listeniz olarak yayımlanır. |
| Alma | Nerede alırım (Gelen kutusu) | Gelen Kutusu Röleleri | İnsanların size sohbet ve grup davetleri gönderdiği yer. Düzenlemeler gelen kutusu röle listeniz olarak yayımlanır. |

Aşağıdaki Android ve iOS röle denetimleri wss:// URL'leri gerektirir. Windows ve Linux röle denetimleri için [Linux ve Windows ayarları](/docs/settings/linux) sayfasına bakın. macOS için [macOS ayarları](/docs/settings/macos#relays) kılavuzuna bakın.

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Yayımlanmış Nerede paylaşırım ve Nerede alırım listeleri çerçeveyle vurgulanmış, beş profil rölesi ve Röle Ekle içeren Ağ röleleri ekranı." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Röle listeleri, Nerede paylaşırım ve Nerede alırım listelerinin yayımlanıp yayımlanmadığını gösterir. Profil röleleri, bu profilin kullandığı her röleyi listeler. Büyütmek için görsele dokunun.</figcaption></figure>

**Ayarlar > Profil > Ağ röleleri** yolunu açın. **Röle listeleri**, listelerinizin yayımlanıp yayımlanmadığını gösterir; **Profil röleleri** ise bu profilin kullandığı her röleyi listeler. Bir röleye dokunarak onun adresini ve **Kullanım Amacı** rollerini gösteren **Röle** ekranını açın.

### Röle ekleme

1. **Röle Ekle**'ye dokunun.
2. wss:// ile başlayan benzersiz bir URL girin.
3. **Kullanım Amacı** altında en az bir rol seçin, ardından kaydedin.

### Röle kaldırma

Röleyi açın ve **Röleyi kaldır**'a dokunun, ardından onaylayın. Bu profil röleyi kullanmayı bırakır ve mevcut sohbetler kendi rölelerini korur. Bir rol için tek röle buysa **Röleyi kaldır** kullanılamaz ve ekran önce o rol için başka bir röle eklemenizi ister.

### Röle listeleri

Durum Yayınlandı, Eksik veya Durum kullanılamıyor gösterir. **Yayımlanan listeleri yenile** durumu yeniden denetler. **Eksik listeleri yayınlayın**, insanların size nereden ulaşacağını bulabilmesi için eksik listeleri yayımlar. Yayımlama başarısız olursa röle ayarlarınız korunur.

**Dikkat edilmesi gerekiyor** olarak işaretlenen bir röle, güvenli bir wss:// adresi olmayan veya kullanılamayan bir adresle içe aktarılmıştır. Rol atamaları içe aktarma sırasında korunmuştur. Yerine güvenli bir röle ekleyin veya içe aktarılan röleyi kaldırın.

İçe aktarılan bir .onion rölesi **Tor gerekli** olarak işaretlenir. White Noise Tor üzerinden bağlanmaz; bu yüzden o röleyi atlar. Listeleri burada düzenlerseniz bu röle olmadan yeniden yayımlanırlar.

### Davet teslimi

**Davet teslimi**, **Nerede alırım** listenizdeki röleleri denetler. **Gelen kutusu rölelerini denetle**, tıpkı size davet gönderecek birinin yapacağı gibi her rölede davetlerinizi sorgular ve hiçbir şeyi değiştirmez. Ardından her röle için **Gelen kutusu doğrulandı**, **Gelen kutusu doğrulanamadı** veya **Gelen kutunu reddetti** görünür.

Davetlerin size ulaşmama ihtimali varsa **Tek bir gelen kutusu rölesi** veya **Bazı röleler gelen kutunu reddetti** gibi bir uyarı görünür. **Yedek gelen kutusu rölesi ekle**, **Gelen kutusu rölesi ekle** ve **Gelen kutusu listesinden kaldır** sorunu gidermek için gelen kutusu listenizi değiştirir. Siz onaylayana kadar hiçbir şey yayımlanmaz. Gelen kutusu listesinden kaldırdığınız röle **Nerede paylaşırım** listesinde de varsa o listede kalır.

### Varsayılanları geri yükleme

> **Uyarı:** **Varsayılan röleleri geri yükle**, bu profilin röle listesini ve rol atamalarını varsayılanlarla değiştirir ve özel röleleriniz kaldırılır.

### Destek sohbeti

**White Noise ekibiyle konuş** (**Ayarlar > Yardım ve destek** altında), profilde yayımlanmış bir alıcı rölesi gerektirir. Destek ekranı **Profil aktarıcıları dikkat gerektiriyor** diyorsa **Röleleri aç**'a dokunun.

## iOS

Görsel, bir App Store ikili dosyasını değil, önceki bir yerel iOS Simulator yapısını gösterir. Bkz. [iPhone yakalama ayrıntıları](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="Röle ekle denetimleriyle Hesap Aktarmaları ve Gelen Kutusu Röleleri'ni gösteren iOS Röleler ekranı." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Hesap Aktarmaları ve Gelen Kutusu Röleleri ayrı listelere sahiptir. Bunlar bu yapay profilin örnek adresleridir; garantili varsayılanlar değildir. Büyütmek için görsele dokunun.</figcaption></figure>

**Ayarlar > Röleler** yolunu açın. Boş bir liste Yayınlanan röle yok gösterir.

1. **Hesap Aktarmaları** veya **Gelen Kutusu Röleleri** içinde **Röle ekle**'ye dokunun.
2. wss:// ile başlayan bir röle URL'si girin, ardından **Ekle**'ye dokunun.

Bir röleyi kaldırmak için onu sola kaydırıp silin veya **Düzenle**'ye dokunup silme denetimlerini kullanın. Her liste en az bir röle tutmalıdır; bu yüzden sonuncuyu kaldırmaya çalışırsanız White Noise **En az bir röle bulundurun.** gösterir.

**Yayınlanan Aktarma Listeleri**, her listede yayımlanan rölelerle ve bir sayıyla birlikte genişletilebilir **NIP-65** ve **Gelen kutusu** satırlarına sahiptir. Alt bilgi **Tüm aktarma listeleri yayınlanır.** der veya eksik listeleri adlandırır ve yayımlamak için bir röle eklemenizi ister. Ekran yüklenemezse **Yeniden dene**'ye dokunun.

Oturum açtığınızda White Noise bu profilin röle listelerini denetler ve devam etmeden önce değişiklik önerebilir. Kaldırılması önerilen bir röle için “Bu röle ödeme gerektiriyor.”, “Bu röle, White Noise’un sağlayamadığı bir oturum açma istiyor.” veya “Bu röle artık çalışmıyor.” gibi bir gerekçe görünebilir. Denetim tamamlanmadıysa, öneriyi kaydederken **Tam Kontrol Olmadan Kaydedilsin mi?** sorusu çıkar. **Yine de Kaydet** değişikliği yayımlar. Listede çalışmayan röleler kalırsa başkaları sizi bulamayabilir veya gelen kutunuza ulaşamayabilir. Bir röle denetimi sınırlandırıyorsa biraz bekleyip yeniden deneyin.

## Davet anahtarları

Davet anahtarları, diğer adıyla anahtar paketleri, başkalarının sizi gruplara ekleyebilmesi için rölelere yayımlanır. Bkz. [Kimlik ve anahtarlar](/docs/settings/identity) ve Gruplar kılavuzu: [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) veya [Windows ve Linux](/docs/using/groups/linux).

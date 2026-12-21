# Mesajları çevirme

**Offline Translator**, çeviriyi cihazınızda yapan ayrı bir uygulamadır. White Noise mesaj metnini o uygulamaya iletir ve dil paketlerini onun içinde yönetirsiniz.

> **Gizlilik:** Offline Translator, mesaj ve çevirileri Android sistem günlüklerine yazabilir. White Noise, başka bir uygulamanın işlediği metnin güvenliğini garanti edemez.

## Offline Translator kurma

White Noise yalnızca asıl geliştiricisi tarafından imzalanmış Offline Translator 0.8.3 veya daha yeni sürümleriyle çalışır. Başkasının imzaladığı kopyalar reddedilir ve bunlara hiçbir metin gönderilmez.

1. **Ayarlar > Ses ve dil > Çevir** bölümünü açın ve **Offline Translator’ı yükle** düğmesine dokunun. Çoğu telefonda Offline Translator’ı Zapstore’da veya Zapstore sayfasını tarayıcınızda açar. Diğer cihazlarda geliştiricinin GitHub sürüm sayfasındaki [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7) bağlantısını açar.
2. Offline Translator'ı açın ve ihtiyaç duyduğunuz dil paketlerini yükleyin. Çeviri yapacağınız her kaynak ve hedef dil için bir paket yükleyin.
3. White Noise'a dönün. Bir metin mesajına dokunup basılı tutun, ardından **Çevir**'e dokunun.

İlk kez çeviri yaptığınızda uygulama bir gizlilik bildirimi gösterir. Devam etmek için **Kabul et** düğmesine dokunun. Motor, mesajın dilini algılar ve mesajı sohbetin hedef diline çevirir. 16.384 karakterden uzun mesajlar çevrilemez.

Çeviri hazır olduğunda mesajın yanındaki bir düğme çeviri ile özgün metin arasında geçiş yapar. Uygulama **Cihazda çevriliyor…** iken bir ilerleme halkası gösterir. Mesaj denetimleri için [Bir mesajı çevirme](/docs/using/messages/android#translate-a-message) bölümüne bakın.

### Göndermeden önce çevirme

Kendi metninizi çevirmek için mesaj yazma alanına **Çevir** kısayolunu ekleyin veya orada **Çevir** seçeneğini açın. İlk kullanımda aynı gizlilik bildirimi görünür. Mesaj yazma alanında **Çeviri burada görünür** ve **Gönderilecek** görünür. Özgün metin yerine çeviri gönderilir. Çeviri eksikse, bekliyorsa veya güncel değilse mesaj gönderilemez. Giden metnin hedef dili her sohbet için kaydedilir. **Çevir** açıkken dikte kullanırsanız metin dikte bittiğinde çevrilir. Uygulama dili algılayamazsa biraz daha yazmanızı ister.

### Sorun giderme

- **Bu cihazda çeviri için Offline Translator yükleyin:** Yukarıdaki adımları izleyerek yükleyin.
- **Bu çeviri uygulaması doğrulanmamış veya desteklenmiyor. Metin gönderilmedi:** Offline Translator’ı yukarıdaki adımları izleyerek asıl geliştiricisinden yükleyin.
- **Bu Offline Translator sürümü desteklenmiyor. Güncelleyip tekrar deneyin:** Offline Translator’ı 0.8.3 veya daha yeni bir sürüme güncelleyin.
- **Offline Translator’a ulaşılamadı. Bir kez açıp tekrar deneyin:** Offline Translator’ı açın, ardından geri dönüp yeniden deneyin.
- **Offline Translator durdu veya çok uzun sürdü. Tekrar deneyin:** Yeniden deneyin. Uzun mesajların çevrilmesi daha uzun sürer.
- **Bir kaynak dil seçip tekrar deneyin:** Uygulama dili algılayamadı. Dili motorda seçin, ardından yeniden deneyin.
- **Kaynak dil paketini çeviri uygulamasında yükleyin:** Offline Translator'ı açın, o dil için paketi yükleyin, ardından yeniden deneyin.
- **Bu dil için daha yeni bir Offline Translator sürümü gerekiyor:** Offline Translator’ı güncelleyip yeniden deneyin.
- **Çeviri başarısız. Dil paketlerini kontrol edip tekrar deneyin:** Offline Translator'ı açın ve ihtiyaç duyduğunuz paketlerin yüklü olduğunu kontrol edin.
- **Çeviri kullanılamıyor. Tekrar denemek için Çevir’e dokunun:** **Çevir**'e yeniden dokunun.
- **Hiçbir uygulama Offline Translator’ı veya indirme sayfasını açamadı:** Bir web tarayıcısı yükleyin, ardından yeniden deneyin.
- **Kayıtlı hedef dil Offline Translator içinde kullanılamıyor:** Başka bir **Hedef dil** seçin.

## Genel ayarlar

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Offline Translator bildirimi, kapalı olan Mesajları otomatik çevir, Hedef dil ve GitHub’dan yükle içeren çeviri ayarları." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">2026.11.17 sürümünden görünüm (yükleme düğmesi GitHub’dan yükle yazıyordu; 2026.12.18 sürümü Offline Translator’ı yükle kullanır). Büyütmek için görsele dokunun.</figcaption></figure>

**Ayarlar > Ses ve dil > Çevir** bölümünü açın. Ekran yukarıdaki gizlilik uyarısını tekrar gösterir. Bunlar cihaz ayarlarıdır. Her profil ayarları **Ayarlar > Profil > Sohbet varsayılanları** bölümünden, her sohbet ise kendi **Sohbet ayarları** ekranından değiştirebilir.

| Denetim | Etki |
|---|---|
| Mesajları otomatik çevir | Kendi değerini belirlemeyen her sohbet için otomatik çeviriyi açar veya kapatır. Başlangıçta kapalıdır. |
| Hedef dil | Mesajların çevrileceği dil. Offline Translator destekliyorsa başlangıçta cihazın dili, desteklemiyorsa İngilizcedir. Listeden dil seçmek dil paketini yüklemez. Paketi Offline Translator’a ekleyin. |
| Offline Translator’ı aç |
 Dil paketlerini yükleyip yönetebileceğiniz Offline Translator’ı açar. Uygulama yüklü değilse burada **Offline Translator’ı yükle** görünür. |

Mesajdaki **Çevir** bu ayar ne derse desin her zaman çalışır. Otomatik çeviri yalnızca sohbetin geçerli ayarının açık olduğu yerlerde çalışır.

## Tek bir sohbet

Sohbet ayrıntılarını ve ardından **Sohbet ayarları** bölümünü açın. Ayarı o sohbet için değiştirmek üzere **Mesajları otomatik çevir** veya **Hedef dil** seçeneğine dokunun. Seçim her profil için ayrı kaydedilir. Değişiklikler hemen geçerli olur.

- **Varsayılan**, cihaz ayarını izleyen profilin **Sohbet varsayılanları** değerini kullanır. Kullanılacak değer yanında görünür.
- **Açık**, **Kapalı** veya seçtiğiniz dil yalnızca bu sohbet için geçerlidir.
- Bu satırların altında **Offline Translator’ı aç** görünür. Uygulama yüklü değilse burada **Offline Translator’ı yükle** yer alır.

Modu değiştirmek hedef dili değiştirmez. Bu ayarlar yalnızca seçimlerinizi saklar. Mesaj metni ve çeviriler bunların dışında tutulur.

[Android ayarları](/docs/settings/android)

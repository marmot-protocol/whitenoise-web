# Mesajları çevirme

**Offline Translator**, çeviriyi cihazınızda yapan ayrı bir uygulamadır. White Noise mesaj metnini o uygulamaya iletir ve dil paketlerini onun içinde yönetirsiniz.

> **Gizlilik:** Offline Translator, mesaj metnini ve çevirileri Android sistem günlüklerine yazabilir. White Noise, başka bir uygulamanın işlediği metnin güvenliğini garanti edemez.

## Offline Translator kurma

İncelenen güncel White Noise Android yapısı yalnızca özgün geliştiricisi tarafından imzalanmış Offline Translator ile, 0.8.3, 0.8.4 ve 0.8.5 sürümleriyle çalışır. White Noise daha yeni sürümleri otomatik olarak kabul etmez. Her yeni sürümün, White Noise onu desteklemeden önce uyumluluğu denetlenmelidir.

1. [Offline Translator 0.8.5](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.5) uygulamasını yayımcının GitHub sürümünden yükleyin. Yüklü değilse **Ayarlar > Ses ve dil > Çevir**, Zapstore desteklenen bir sürüm sunduğunda **Zapstore’dan yükle**'yi, aksi halde **GitHub’dan yükle**'yi gösterir. Şu anda Zapstore daha eski bir sürümü listelediği için uygulama GitHub'ı açar.
2. Offline Translator'ı açın ve ihtiyaç duyduğunuz dil paketlerini yükleyin. Çeviri yapacağınız her kaynak ve hedef dil için bir paket yükleyin.
3. White Noise'a dönün. Bir metin mesajına dokunup basılı tutun, ardından **Çevir**'e dokunun.

İlk kez çeviri yaptığınızda uygulama bir gizlilik bildirimi gösterir. Devam etmek için **Kabul et**'e dokunun. Motor mesajın dilini algılar ve sohbetin hedef diline çevirir. Sohbet için kullanılabilir bir hedef dil yoksa cihazınızın dilini kullanır. 16.384 karakterden uzun mesajlar çevrilemez.

Çeviri hazır olduğunda mesajın yanındaki bir düğme çeviri ile özgün metin arasında geçiş yapar. Uygulama **Cihazda çevriliyor…** iken bir ilerleme halkası gösterir. Mesaj denetimleri için [Bir mesajı çevirme](/docs/using/messages/android#translate-a-message) bölümüne bakın.

### Göndermeden önce çevirme

Kendi metninizi çevirmek için mesaj alanına **Çevir** kısayolunu ekleyin veya orada **Çevir**'i açın. İlk kullanım aynı gizlilik bildirimini gösterir. Mesaj alanı **Çeviri burada görünür** ve **Gönderilecek** gösterir ve özgün metninizi değil, çevrilmiş metni gönderir. Çeviri eksik, bekliyor veya güncel değilken gönderme engellenir. Giden metin için hedef her sohbet için kaydedilir. Dikte ederken çeviri kapalıdır. Uygulama dili algılayamazsa biraz daha yazmanızı ister.

### Sorun giderme

- **Bu cihazda çeviri için Offline Translator yükleyin:** Yukarıdaki bağlantıdan yükleyin.
- **Bu çeviri uygulaması doğrulanmamış veya desteklenmiyor. Metin gönderilmedi:** Yukarıdaki bağlantıdan desteklenen bir sürümü yükleyin.
- **Bir kaynak dil seçip tekrar deneyin:** Uygulama dili algılayamadı. Dili motorda seçin, ardından yeniden deneyin.
- **Kaynak dil paketini çeviri uygulamasında yükleyin:** Offline Translator'ı açın, o dil için paketi yükleyin, ardından yeniden deneyin.
- **Bu dil için daha yeni bir Offline Translator sürümü gerekiyor:** Offline Translator'ı desteklenen bir sürüme güncelleyin, ardından yeniden deneyin.
- **Çeviri başarısız. Dil paketlerini kontrol edip tekrar deneyin:** Offline Translator'ı açın ve ihtiyaç duyduğunuz paketlerin yüklü olduğunu kontrol edin.
- **Çeviri kullanılamıyor. Tekrar denemek için Çevir’e dokunun:** **Çevir**'e yeniden dokunun.
- **Hiçbir uygulama Offline Translator’ı veya indirme sayfasını açamadı:** Bir web tarayıcısı yükleyin, ardından yeniden deneyin.
- **Kayıtlı hedef dil Offline Translator içinde kullanılamıyor:** Başka bir **Hedef dil** seçin.

## Genel ayarlar

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="Offline Translator bildirimi, kapalı olan Mesajları otomatik çevir, Hedef dil ve GitHub’dan yükle içeren çeviri ayarları." loading="lazy" width="360" height="440" /></a><figcaption class="type-small">Çeviri ayarları, önerilen motorunu adlandırır ve otomatik çeviriyi açmadan önce metnin nerede işlendiğini açıklar. Büyütmek için görsele dokunun.</figcaption></figure>

**Ayarlar > Ses ve dil > Çevir** yolunu açın. Ekran, cihazınızda çeviri yapan Offline Translator'ı önerir ve yukarıdaki gizlilik uyarısını yineler.

| Denetim | Etki |
|---|---|
| Mesajları otomatik çevir | Genel ayarı kullanan her sohbet için otomatik çeviriyi açar veya kapatır. Kapalı başlar. |
| Hedef dil | Mesajların çevrildiği dil. İngilizce olarak başlar. Seçtiğiniz dilin paketini Offline Translator’da ayrıca yüklemeniz gerekir. |
| Çeviri uygulamasını aç | Dil paketlerini yüklediğiniz ve yönettiğiniz Offline Translator'ı açar. Yüklü değilse bu denetim bunun yerine **Zapstore’dan yükle** veya **GitHub’dan yükle**'yi gösterir. |

Mesajdaki **Çevir** bu ayar ne derse desin her zaman çalışır. Otomatik çeviri yalnızca sohbetin geçerli ayarının açık olduğu yerlerde çalışır.

## Tek bir sohbet

Bir sohbetin ayrıntılarını açın ve o sohbet için ayarlamak üzere **Mesajları otomatik çevir**'e dokunun. Seçim her profil için ayrı kaydedilir. Değişiklikler yaptığınız anda uygulanır ve **Kapat** iletişim kutusunu kapatır.

- **Genel ayarı kullan**, **Ayarlar > Ses ve dil > Çevir** ayarını izler. **Açık** veya **Kapalı** onu yalnızca bu sohbet için geçersiz kılar.
- **Genel hedef dili kullan** işaretli başlar. Bu sohbet için farklı bir **Hedef dil** seçmek üzere işareti kaldırın.
- **Çeviri uygulamasını aç**, Offline Translator'ı açar veya yüklü değilse bir yükleme eylemi gösterir.

Modu değiştirmek hedef dili değiştirmez. Bu ayarlar yalnızca seçimlerinizi saklar. Mesaj metni ve çeviriler bunların dışında tutulur.

[Android ayarları](/docs/settings/android)

# Linux ve Windows'ta tanılama ve yerel günlükler

<a id="linux-diagnostics-and-local-logs"></a>

Linux ve Windows'taki White Noise uygulamasında tanılama paylaşımı ve denetim günlüğü kaydı için ayrı ayarlar vardır. İkisi de siz açana kadar kapalıdır. Birini açmak diğerini açmaz.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır. Bu ayarlar ve saklama bilgileri Android ve iOS kılavuzlarındakilerden farklıdır.

## Kullanım ve tanılama verilerini paylaşma

**Settings > Privacy & storage** yolunu açın, ardından **Usage reporting** altında **Share usage and diagnostics** seçeneğini bulun.

Etkinleştirildiğinde toplu performans zamanlamalarını ve röle tanılamalarını paylaşır. Açıklama şunları listeler:

- Paylaşımı kapatana kadar kullanılan rastgele bir kurulum tanımlayıcısı.
- Uygulama sürümü ve işletim sistemi bilgisi dahil uygulama ve cihaz ayrıntıları.
- Röle etiketleri.

Toplayıcı IP adresinizi de alır. Mesaj içeriğiyle hesap ve grup tanımlayıcıları bu tanılama akışına dahil edilmez. Bu sürümde kullanım olaylarını dışa aktarma yapılandırılmamıştır. Ayarın adı her tür ürün analizi verisinin toplandığı anlamına gelmez.

Varsayılan ölçüm toplayıcısı `https://otlp.ipf.dev/v1/metrics` adresindedir. Özel bir `observability.toml` yapılandırması bu hedefi değiştirebilir. Uygulama, bu hizmetin saklama politikasının doğrulanmadığını bildirir. Mobil kılavuzlardaki saklama süreleri bu yüzden masaüstü uygulaması için garanti oluşturmaz.

Gelecekteki tanılama yüklemelerini durdurmak için anahtarı kapatın. Zaten gönderilmiş veriler geri çağrılamaz. Ayarı değiştirme başarısız olursa uygulama **Couldn't change diagnostics sharing. Please try again.** (Tanılama paylaşımı değiştirilemedi. Lütfen tekrar deneyin.) mesajını gösterir. Başarısız bir değişikliği, paylaşımın etkin olduğunun onayı olarak değerlendirmeyin.

## Denetim günlüklerini kaydetme ve inceleme

**Settings > Advanced** yolunu açın ve **Audit logs** bölümünü bulun. Yalnızca gruplarla ilgili tanılama etkinliklerini kaydetmeniz gerekiyorsa **Audit logs** ayarını açın. Sayfaya göre tanımlayıcılar özetlenir. Bu işlem tek başına günlüğün yayımlanmasını güvenli kılmaz.

**Audit log files** (Denetim günlüğü dosyaları) listesini yeniden yüklemek için **Refresh** (Yenile) seçeneğini seçin. Her satır bir dosya adı, boyut ve varsa değiştirilme zamanını gösterir. Liste boşsa **No audit log files.** (Denetim günlüğü dosyası yok.) yazar.

Sayfa, mobildeki **Son denetim günlüklerini dışa aktar** veya **Grup tanılama günlüklerini paylaş** denetimlerini değil, bir kayıt anahtarı ve dosya silme sunar. Ölçüm paylaşımını kapatmak bu kaydediciyi kapatmaz.

İstemci, ayarlar değiştirilmedikçe denetim günlüklerini toplamak için `https://otlp.whitenoise.chat/v1/logs` adresini yapılandırır. Uygulama ekranları bu hizmete hangi koşullarda yükleme yapıldığını veya saklama politikasını doğrulamaz. Yerel günlük listesinin bulunması günlüklerin hiçbir zaman gönderilemeyeceği anlamına gelmez. Ölçüm akışından çıkarılan tanımlayıcıların denetim günlüklerinden de çıkarıldığını varsaymayın.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Önceki bir sürümde kayıt kapalıyken Refresh düğmesini ve boş dosya listesini gösteren Audit logs ayarları." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Advanced bölümünün sekmeler kullandığı önceki bir sürümden (v2026.10.6-build.1) gösterilmiştir. Güncel sürümde Audit logs doğrudan Settings > Advanced altında yer alır. Denetim kaydı, tanılama paylaşımından ayrı yönetilir ve bu yalıtılmış hesapta denetim dosyası kaydedilmemiştir. Büyütmek için görseli seçin.</figcaption></figure>

## Bir günlüğü silme

> **Silmeden önce:** Silme, seçilen yerel dosyayı kalıcı olarak kaldırır. Destek ekibinin ihtiyacı varsa onu saklayın. Yerel bir dosyayı silmek, başka bir yerde zaten paylaşılmış hiçbir kopyayı geri çağırmaz.

1. **Audit log files** içinde dosyanın yanındaki **Delete** (Sil) seçeneğini seçin.
2. Dosya adını yeniden kontrol edin, ardından **Confirm delete** (Silmeyi onayla) seçeneğini seçin.
3. Görüntülenen durum mesajını okuyun. Dosya kaydediliyorsa White Noise yeni bir dosya başlatır ve kayıt sürer.

Kaydın durmasını istiyorsanız **Audit logs**'u da kapatın. Dosya listesi bundan sonra kaydı yeniden etkinleştirmeden yenilenebilir.

## Yararlı bir sorun raporu hazırlama

**Settings > Help & about** ekranındaki uygulama sürümünü, kullandığınız paketi (Windows yükleyicisi veya taşınabilir ZIP, AppImage, Flatpak ya da tar arşivi), Windows sürümünüzü veya Linux dağıtımınızı ve yaptığınız işlemin kısa bir açıklamasını belirtin. Hata metnini ve hesabın yerel anahtar mı yoksa uzak imzalayıcı mı kullandığını ekleyin. Bağlantı sorunlarında **Settings > Connection > Relay status** altında görünen bağlı röle sayısını da yazın.

**Settings > Advanced > Developer mode**, **Debug** ve **KP inspector** ekranlarını açar. Teknik ekranlar hesap ve grup bilgilerini gösterebilir. Ekran görüntülerini ve günlükleri göndermeden önce inceleyin. nsec, kasa parolası, imzalayıcı eşleştirme sırrı veya yedek parolasını asla eklemeyin.

Bu kılavuzlarda doğrulanmış bir günlük dışa aktarma işlemi yoktur. Uygulama klasörlerinden dosya kopyalamadan önce destek ekibine hangi dosyayı istediklerini ve nasıl göndermeniz gerektiğini sorun. [Sorun bildirme](/docs/troubleshooting/report-problem) bölümüne ve [gizlilik politikasına](/privacy) bakın.

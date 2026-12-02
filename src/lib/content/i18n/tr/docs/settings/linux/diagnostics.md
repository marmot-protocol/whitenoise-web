# Linux tanılama ve yerel günlükler

Linux'ta bir tanılama paylaşım anahtarı ve ayrı bir denetim günlüğü kaydedicisi vardır. İkisi de siz etkinleştirene kadar kapalıdır. Birini açmak diğerini açmakla aynı şey değildir.

Metin, [incelenen Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, yapay çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklı olabilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır. Linux denetimleri ve saklama bilgileri Android ve iOS kılavuzlarından farklıdır.

## Kullanım ve tanılama verilerini paylaşma

**Settings > Advanced > Privacy** (Ayarlar > Gelişmiş > Gizlilik) yolunu açın, ardından **Share usage and diagnostics** (Kullanım ve tanılama verilerini paylaş) seçeneğini bulun.

Etkinleştirildiğinde toplu performans zamanlamalarını ve röle tanılamalarını paylaşır. Açıklama şunları listeler:

- Paylaşımı kapatana kadar kullanılan rastgele bir kurulum tanımlayıcısı.
- Uygulama sürümü ve işletim sistemi bilgisi dahil uygulama ve cihaz ayrıntıları.
- Röle etiketleri.

Toplayıcı ayrıca IP adresinizi alır. Mesaj içerikleri ile hesap veya grup tanımlayıcıları bu tanılama akışının dışında tutulur. Kullanım olayı dışa aktarımı incelenen kaynakta yapılandırılmamıştır; anahtarın adı, her tür ürün analizinin toplandığına dair bir söz olarak okunmamalıdır.

Varsayılan ölçüm toplayıcısı `https://otlp.ipf.dev/v1/metrics` adresidir. Özel bir `observability.toml` yapılandırması hedefi değiştirebilir. Saklama politikası incelenen Linux kaynağında doğrulanmamıştır; bu yüzden mobil kılavuzlardaki saklama süreleri Linux için bir saklama garantisi oluşturmaz.

Gelecekteki tanılama yüklemelerini durdurmak için anahtarı kapatın. Zaten gönderilmiş veriler geri çağrılamaz. Ayarı değiştirme başarısız olursa uygulama **Couldn't change diagnostics sharing. Please try again.** (Tanılama paylaşımı değiştirilemedi. Lütfen tekrar deneyin.) mesajını gösterir. Başarısız bir değişikliği, paylaşımın etkin olduğunun onayı olarak değerlendirmeyin.

## Denetim günlüklerini kaydetme ve inceleme

**Settings > Advanced > Audit logs** (Ayarlar > Gelişmiş > Denetim günlükleri) yolunu açın. **Audit logs**'u yalnızca grup tanılama etkinliğini kaydetmeniz gerekiyorsa açın. Sayfa tanımlayıcıları karmalanmış olarak tarif eder; yalnızca karmalama bir günlüğü yayımlamak için güvenli kılmaz.

**Audit log files** (Denetim günlüğü dosyaları) listesini yeniden yüklemek için **Refresh** (Yenile) seçeneğini seçin. Her satır bir dosya adı, boyut ve varsa değiştirilme zamanını gösterir. Boş bir liste **No audit log files.** (Denetim günlüğü dosyası yok.) der.

Sayfa, mobildeki **Export Latest Audit Log** veya **Share group diagnostic logs** denetimlerini değil, bir kayıt anahtarı ve dosya silme sunar. Ölçüm paylaşımını kapatmak bu kaydediciyi kapatmaz.

Farklı bir adres ayarlanmadıysa istemci ayrıca `https://goggles.ipf.dev/api/v1/audit-logs/` adresinde bir denetim izleyici hizmeti yapılandırır. İncelenen arayüz bu hizmetin yükleme davranışını veya saklama politikasını belirlemez. Yerel bir günlük listesinin bulunmasının, günlüklerin hiçbir zaman iletilemeyeceği anlamına geldiğini varsaymayın ve ölçüm akışına dahil edilmeyen tanımlayıcıların denetim günlüklerinden de çıkarıldığını varsaymayın.

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Kayıt kapalı, Refresh ve boş günlük dosyası listesiyle Audit logs sekmesi." loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">Denetim kaydı, tanılama paylaşımından ayrıdır. Bu yalıtılmış hesapta kaydedilmiş denetim dosyası yoktur. Büyütmek için görsele tıklayın.</figcaption></figure>

## Bir günlüğü silme

> **Silmeden önce:** Silme, seçilen yerel dosyayı kalıcı olarak kaldırır. Destek ekibinin ihtiyacı varsa onu saklayın. Yerel bir dosyayı silmek, başka bir yerde zaten paylaşılmış hiçbir kopyayı geri çağırmaz.

1. **Audit log files** içinde dosyanın yanındaki **Delete** (Sil) seçeneğini seçin.
2. Dosya adını yeniden kontrol edin, ardından **Confirm delete** (Silmeyi onayla) seçeneğini seçin.
3. Ortaya çıkan durumu okuyun. Dosya kaydediliyorsa White Noise yeni bir dosya başlatır ve kayıt sürer.

Kaydın durmasını istiyorsanız **Audit logs**'u da kapatın. Dosya listesi bundan sonra kaydı yeniden etkinleştirmeden yenilenebilir.

## Yararlı bir sorun raporu hazırlama

**Settings > About** (Ayarlar > Hakkında) içindeki uygulama sürümüyle, paket biçiminizle (AppImage, Flatpak veya tarball), Linux dağıtımınızla ve ne yaptığınızın kısa bir açıklamasıyla başlayın. Hata metnini ve hesabın yerel anahtar mı yoksa uzak imzalayıcı mı kullandığını ekleyin. Bağlantı sorunlarında **Network & relays** (Ağ ve röleler) altındaki bağlı röle sayısını not edin.

**Advanced > Developer > Developer mode**, **Debug** ve anahtar paketi inceleme araçlarını ekler. Teknik ekranlar hesap ve grup bilgilerini açığa çıkarabilir. Göndermeden önce ekran görüntülerini ve günlükleri gözden geçirin; asla bir nsec, kasa parolası, imzalayıcı eşleştirme sırrı veya yedekleme parolası eklemeyin.

Bu kılavuzlarda doğrulanmış bir uçtan uca Linux günlük dışa aktarma yöntemi yoktur. Uygulamanın klasörlerinden dosya kopyalamadan önce destek ekibine hangi dosyaya ihtiyaç duyduklarını ve nasıl göndereceğinizi sorun. Bkz. [Sorun bildirme](/docs/troubleshooting/report-problem) ve [gizlilik politikası](/privacy).

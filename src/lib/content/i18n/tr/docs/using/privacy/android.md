# Gizlilik ve güvenlik ayarları

Bu denetimler, başkalarının ve uygulamaların telefonunuzda neleri görebileceğini sınırlar. Ayarlar'ı, ardından **Gizlilik ve Güvenlik**'i açın.

## Cihaz koruması

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Cihaz koruması, engellenen kişiler ve varsayılan kaybolan mesajlar içeren Gizlilik &amp; Güvenlik ayarları." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Cihaz koruması; ekran güvenliğini, gizli klavyeyi ve önce bir ekran kilidi gerektiren cihaz kimlik doğrulamasını kapsar. Büyütmek için görsele dokunun.</figcaption></figure>

- **Ekran güvenliği**, ekran görüntülerini engeller ve White Noise'u Android'in son uygulamalar listesindeki önizlemeden gizler. Ekran görüntülerine izin vermek istiyorsanız kapatın. Bu bir cihaz ayarıdır.
- **Gizli klavye**, klavyenizden White Noise'ta yazdıklarınızı öğrenmemesini ister. Klavyeler bu isteği yok sayabileceği için ayar her klavyede çalışmayabilir.
- **Cihaz kimlik doğrulamasını zorunlu kıl**, **Otomatik kilitleme** süresi geçtikten sonra White Noise'a döndüğünüzde cihazınızın ekran kilidini açarken kullandığınız yöntemle doğrulama ister.
- **Otomatik kilitleme**, White Noise'un yeniden sormadan önce arka planda ne kadar kalabileceğini belirler: **Hemen**, **1 dakika sonra**, **5 dakika sonra** veya **15 dakika sonra**; seçenek, cihaz kimlik doğrulaması açıldıktan sonra görünür.

### Cihaz kimlik doğrulamasını açın

1. **Cihaz koruması** altında **Cihaz kimlik doğrulamasını zorunlu kıl**'ı bulun.
2. **Önce bir cihaz ekran kilidi ayarlayın** yazıyorsa **Android güvenlik ayarlarını açın**'a dokunun, bir ekran kilidi ayarlayın ve White Noise'a geri dönün.
3. Ayarı açın, ardından size uygun bir **Otomatik kilitleme** süresi seçin.

Beklenen sonuç: Otomatik kilitleme süresi geçtikten sonra White Noise’a döndüğünüzde uygulama, cihazınızın ekran kilidini açarken kullandığınız yöntemle doğrulama ister. Bu süre dolmadan geri dönerseniz uygulama doğrulama istemeden açılabilir.

## Engellenen kişiler

Engelleme, bir kişinin size doğrudan mesaj göndermesini durdurur. Ortak gruplar çalışmaya devam eder ve grup geçmişi bu cihazda kalır.

1. **Engellenen kişiler** altında **Engellenen kişiler**'e dokunun.
2. Bir kişiye, ardından **Engeli kaldır**'a dokunun.

Bazen White Noise isteğinizi onaylayamadan önce kaydeder; aynı işlemi tekrarlamak onu tamamlar. Engelleme listesi kullanılamıyorsa daha sonra yeniden deneyin. Başarısız bir değişiklik yeniden denenebilir.

## Varsayılan kaybolan mesajlar

**Mesaj gizliliği** altında **Varsayılan kaybolan mesajlar**, bu profilin başlattığı sohbetlerde ve gruplarda mesajların ne kadar kalacağını belirler. Yalnızca yeni görüşmeler için geçerlidir ve bu süreyi daha sonra her sohbet için ayrı ayrı değiştirebilirsiniz.

> **Uyarı:** Kaybolan mesajlar, mesajların White Noise'ta ne kadar süre kalacağını sınırlar. Alıcılar yine de kopyalarını tutabilir; örneğin ekran görüntüleriyle veya başka bir kamerayla. Süre dolması, zaten kaydedilmiş hiçbir şeye dokunmaz.

## Teşhis

Paylaşım, siz seçene kadar kapalıdır. **Gizlilik ve Güvenlik**'i açın ve **Teşhis** başlığı altında **Tanılama ve İyileştirmeler**'e dokunun. Satır özeti Açık, Kullanım, Günlükler veya Kapalı gösterir. İki anahtar da bu cihazdaki tüm profilleri kapsar.

- **Kullanım ve telemetri verilerini paylaş**, geçici bir oturum kimliği ve sıfırlayabileceğiniz bir kurulum kimliğiyle özellik kullanımını ve uygulama performansını paylaşır. Hiçbir zaman hesap veya grup kimlikleri içermez.
- **Grup tanılama günlüklerini paylaş**, grupla ilgili teknik günlükleri Internet Privacy Foundation tarafından işletilen White Noise denetim toplayıcısına yükler. Açmak, bu cihazda zaten saklanan günlüklerin de yüklenmesine yol açabilir. Günlükler; grup ve mesaj kimliklerini, röle adreslerini, zaman damgalarını, takma adlı hesap referanslarını, bir kurulum kimliğini, cihaz modelini ve uygulama sürümünü içerebilir. Hiçbir zaman mesaj içeriğini veya özel anahtarları içermez.

Sunucular grup günlüklerini 30 gün, telemetriyi 90 gün ve analitiği 180 gün sonra siler.

Bir anahtarı kapatmak yeni kaydı ve yüklemeleri durdurur; ancak devam etmekte olan bir yükleme tamamlanabilir. Bu cihazdaki veya sunuculardaki mevcut günlükleri silmez. Bu cihazdaki kopyaları kaldırmak için **Saklanan Tanılama Günlükleri** altındaki **Tanılama Günlüklerini Temizle**'ye dokunun, ardından **Günlükleri Temizle** ile onaylayın. Bu, her profilin tanılama günlüklerini cihazdan kalıcı olarak siler ve paylaşım seçimlerinizi değiştirmez.

Kurulum sırasında yaptığınız seçim, onay penceresi olmadan kaydedilir. [Android'de White Noise'u kurun](/docs/get-started/install/android) sayfasına bakın.

## İlgili

- [Hesabınızı yedekleyin ve kurtarın](/docs/using/recovery/android)

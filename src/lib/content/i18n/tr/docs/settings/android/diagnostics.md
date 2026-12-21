# Android tanılama ve yerel günlükler

Android için White Noise'ın isteğe bağlı iki paylaşım anahtarı vardır ve ikisi de cihazdaki tüm profiller için geçerlidir. Yüklemeler yalnızca paylaşımı açtıktan sonra başlar. Cihazda saklanan tanılama günlüklerini istediğiniz zaman inceleyebilir, dışa aktarabilir veya temizleyebilirsiniz. Bkz. [gizlilik politikası](/privacy).

## Denetimleri açma

1. **Ayarlar > Gizlilik ve güvenlik** yolunu açın.
2. **Tanılama ve iyileştirmeler**'e dokunun. Satır değeri Açık, Kullanım, Günlükler veya Kapalı gösterir. Ekranın başında **Kullanım ve telemetri verilerini paylaş** ve **Grup tanılama günlüklerini paylaş** bulunur, ardından **Denetim günlüğü gönderimi** ve **Saklanan tanılama günlükleri** gelir.

Ekran **Ayarlar yüklenemedi veya kaydedilemedi.** gösteriyorsa **Yeniden dene**'ye dokunun. **Kullanım paylaşımı artık özellik etkinliğini de içeriyor. İnceleyip yeniden seçin.** gösteriyorsa açıklamayı inceleyin ve yeniden seçin.

## White Noise ilk kez sorduğunda

Yeni kurulumda White Noise tanılama günlüklerini yalnızca bu cihazda kaydeder ve yüklemeyi kapalı tutar. Bir sohbetiniz olduğunda veya yaklaşık beş dakikalık kullanımdan sonra sohbet listesinde **Hataları daha hızlı düzeltmemize yardım edin** görünür.

- **İncele ve paylaş**, **Kullanım verilerini paylaş** ve **Tanılama günlüklerini paylaş** seçeneklerinin yer aldığı **White Noise’u İyileştirmeye Yardım Et** ekranını açar. Her seçeneğin altındaki **Ayrıntılar** nelerin paylaşılacağını listeler. **Tanılama günlüklerini paylaş** seçeneğini açtığınızda cihazdaki paylaşılabilir günlükler de yüklenebilir. Her anahtar, ek bir onay penceresi açılmadan devreye girer.
- **Hayır, teşekkürler** iki seçeneği de kapalı bırakır ve kurulumdan bu yana tutulan günlükleri siler.

Paneli paylaşım yapmadan kapatırsanız veya soruyu 24 saat yanıtlamazsanız günlük kaydı yine durur ve bu günlükler silinir. Kullanım verilerinin toplanması, kullanım verileri paylaşımını açtığınızda başlar.

## Kullanım ve telemetri verilerini paylaşma

**Kullanım ve telemetri verilerini paylaş**, bu cihazdaki tüm profiller için özellik kullanımını ve performansı paylaşır. Veriler geçici bir oturum kimliğini ve sıfırlayabileceğiniz bir kurulum kimliğini içerir; hesap ve grup kimliklerini içermez.

## Grup tanılama günlüklerini paylaşma

Bunu açtığınızda White Noise, bu cihazdaki her profil için grup tanılama günlüklerini kaydeder ve Internet Privacy Foundation tarafından işletilen White Noise denetim toplayıcısına yükler.

> **Bunu açmadan önce:** Bu cihazda zaten saklanan günlükler de yüklenebilir. Günlükler grup ve mesaj kimliklerini, röle adreslerini, zaman damgalarını, takma adla temsil edilen hesap tanımlayıcılarını, bir kurulum kimliğini, cihaz modelinizi ve uygulama sürümünü içerebilir; üyeler, özet değerleri (hash) ile tanımlanır. Mesaj içerikleri, profil adları, grup adları ve özel anahtarlar hariç tutulur.

1. **Grup tanılama günlüklerini paylaş**'ı açın.
2. Onayı okuyun, ardından **Otomatik paylaşımı etkinleştir**'e dokunun veya paylaşımı kapalı bırakmak için **İptal**'e dokunun.

Paylaşım ayrıntıları değişirse uygulama **Paylaşım ayrıntıları değişti. Günlükleri yeniden açmadan önce inceleyin.** mesajını gösterir.

## Saklama ve paylaşımı kapatma

White Noise sunucuları grup tanılama günlüklerini 30 gün, telemetriyi 90 gün ve ürün analizlerini 180 gün sonra siler. Paylaşımı kapattığınızda yeni kayıt ve yeni yüklemeler durur; ancak sürmekte olan bir yükleme tamamlanabilir. Bu cihazdaki günlükler siz temizleyene kadar kalır ve yüklenen kopyalar yukarıdaki saklama sürelerini izler.

## Durum mesajları

| Durum | Anlamı |
|---|---|
| Paylaşıma hazır | Paylaşım yapılandırıldı. |
| Onay gerekiyor | Önce bir izin gerekiyor. |
| Yapılandırılmadı, Bu sürümde kullanılamıyor | Paylaşım bu sürümde devre dışı. |
| Yapılandırma reddedildi | Yapılandırma reddedildi. |
| Yüklenmedi | Durum henüz yüklenmedi. |
| Ayarlar yüklenemedi veya kaydedilemedi. | **Yeniden dene**'ye dokunun. |

## Denetim günlüğü gönderimi

<figure><a href="/docs/android/audit-delivery.svg"><img src="/docs/android/audit-delivery.svg" alt="HTTP 403 yanıtından sonra duraklatılmış denetim günlüğü gönderimi; son başarılı denetim Asla, 8,2 kB yüklenmeyi bekliyor; Gönderimi sürdür ve Yenile düğmeleriyle." loading="lazy" width="360" height="325" /></a><figcaption class="type-small">Denetim günlüğü gönderimi, yüklemelerin duraklatılıp duraklatılmadığını, son başarılı denetimi ve ne kadarının beklediğini gösterir. Gönderimi sürdür, duraklatılmış yüklemeleri yeniden başlatır. Büyütmek için görsele dokunun.</figcaption></figure>

**Denetim günlüğü gönderimi**, grup günlüklerinin toplayıcıya ulaşıp ulaşmadığını gösterir: Kapalı, Yapılandırılmadı, Etkin, Otomatik olarak yeniden deneniyor, Duraklatıldı, Durum kullanılamıyor veya Yükleniyor. Varsa HTTP kodunu da ekler.

- **Son başarılı denetim**, bir tarih ve saat veya **Asla** gösterir. Gönderim Kapalı veya Yapılandırılmadı iken gizlidir.
- **Gönderilmeyi bekliyor**, varsa bekleyen saklanmış verinin miktarını gösterir.
- **Gönderimi sürdür** yalnızca gönderim Duraklatıldı iken görünür. Başarısız olursa uygulama **Gönderim sürdürülemedi** mesajını gösterir.
- **Yenile**, gönderim Kapalı değilse durumu yeniden denetler.

**Denetim günlüklerini saklama süresi**, bu cihazın denetim günlüklerini ne kadar tutacağını belirler: 1, 3, 7, 14 veya 30 gün ya da zaten kayıtlı değer. Paylaşım açık olsun olmasın çalışır. Daha kısa bir süre, bu cihazdaki daha eski günlükleri, yüklenmeyi bekleyenler dahil kalıcı olarak siler; bu yüzden uygulama, **Eski denetim günlükleri silinsin mi?** altındaki **Eski günlükleri sil** ile onaylamanızı ister.

## Saklanan günlükleri dışa aktarma

Yalnızca bazı dosyaları dışa aktarmak için **Denetim dosyalarını seç**'e dokunun, dosyaları seçin ve **İhracat**'a dokunun. Dışa aktarılacak bir şey yoksa uygulama **Dışa aktarılacak tanılama günlüğü yok** der.

Her şeyi dışa aktarmak için:

1. **Saklanan tanılama günlükleri** altında **Tanılama günlüklerini dışa aktar**'a dokunun.
2. Günlüklerin teknik tanımlayıcılar ve etkinlik ayrıntıları içerdiğini belirten uyarıyı okuyun, ardından **Devam**'a dokunun.
3. **Cihaza kaydet** veya **Paylaş**'ı seçin.

Günlükler tek bir .zip dosyasında paketlenir. Dosyayı yalnızca güvendiğiniz biriyle paylaşın. Hazırlama veya kaydetme başarısız olursa uygulama bir hata gösterir ve yeniden deneyebilirsiniz.

## Saklanan günlükleri temizleme

1. **Tanılama günlüklerini temizle**'ye dokunun.
2. **Günlükleri temizle** ile onaylayın.

**Tanılama günlükleri temizlensin mi?** iletişim kutusu, bunun her profilin tanılama günlüklerini bu cihazdan kalıcı olarak sileceği konusunda uyarır. Paylaşım ayarlarınız olduğu gibi kalır ve zaten yüklenmiş kopyalar sunucularda kalır.

## Geliştirici tanılaması

**Ayarlar > Yardım ve destek > Geliştirici Araçları** içinde **Geliştirici modu**'nu açın, ardından **Teşhis**'i açın. **Eylemler** menüsünde **Durum ve performans** (Relay Health, Çalışma zamanı ve Performans günlükleri), **Kendine gönder** ve **Temizle** bulunur; ekran Olayları listeler. **Kendine gönder** bir teslim testi çalıştırır. Geçici bir grup oluşturur, oraya bir test mesajı gönderir ve ardından grubu arşivler.

**Performans günlükleri**, bu cihazda sınırlı bir süre boyunca gizliliği koruyacak şekilde işlem sürelerini kaydeder; 30 dakika sonra veya White Noise yeniden başladığında durur. **Performans günlüklerini kopyala**, geçerli veya en son oturumdaki olayları kopyalar ve o oturum, saklanan günlüklerin bir sonraki dışa aktarımınıza da dahil edilir.

## Sorun bildirme

**Ayarlar > Yardım ve destek > Yardım > Hata bildir** seçeneği önce hiçbir dosya eklenmediğini belirten bir inceleme ekranını, ardından GitHub’da herkese açık boş bir formu açar. Oraya eklediğiniz her şey herkese açık olur. Günlük ekleyecekseniz önce dışa aktarın ve gizli kalmasını istediğiniz bilgileri kaldırın. **Yardım ve destek** altında **White Noise ekibiyle konuş** seçeneğine, ardından **White Noise Destek** ekranında **Sohbet başlat** düğmesine de dokunabilirsiniz. Satır yalnızca bir profil etkinken görünür ve o profilin önce yayımlanmış bir alıcı rölesinin olması gerekir. [Sorun bildirme](/docs/troubleshooting/report-problem) sayfasına bakın.

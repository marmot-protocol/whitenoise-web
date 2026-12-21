# macOS tanılama ve yerel günlükler

macOS için White Noise, isteğe bağlı iki paylaşım ayarı sunar. İkisi de bu Mac’teki tüm hesaplar için geçerlidir. Yüklemeler ancak paylaşımı açtıktan sonra başlar. Ayrıca günlüklerin Mac’inizde ne kadar süre kalacağını seçebilir, günlükleri temizleyebilir ve denetim kayıtlarını dışa aktarabilirsiniz. [Gizlilik politikasına](/privacy) bakın.

Bu kılavuz [incelenen macOS kaynak koduna](/docs/compatibility#macos) dayanır.

Sohbetler ekranına ilk kez ulaştığınızda **White Noise’u geliştirmeye yardım et** penceresi aynı iki ayarı sunar. İkisi de başlangıçta kapalıdır. Hiçbirini açmadan pencereyi kapatırsanız iki ayar da kapalı olarak kaydedilir. Daha sonra bu ayarları değiştirebilirsiniz.

<figure><a href="/docs/macos/diagnostics-consent.svg"><img src="/docs/macos/diagnostics-consent.svg" alt="Her iki isteğe bağlı paylaşım anahtarı da kapalı olan macOS için White Noise’u geliştirmeye yardım et penceresi." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">İlk çalıştırmada her iki paylaşım seçeneği de varsayılan olarak kapalı gelen White Noise’u geliştirmeye yardım et penceresi. Büyütmek için görsele tıklayın.</figcaption></figure>

## Denetimleri açın

Ayarlar’ı, ardından **Gizlilik ve güvenlik** bölümünü açın. Paylaşım ayarları **Teşhis ve iyileştirmeler** altında bulunur.

## Her ayar hangi verileri paylaşır?

| Ayar | Yüklenen veriler |
|---|---|
| Kullanım ve telemetri verilerini paylaş | Özellik kullanım sayıları ve uygulamanın performans ölçümleri. Kullanım verilerinde geçici oturum tanımlayıcıları, telemetride ise sıfırlanabilir bir kurulum tanımlayıcısı kullanılır. İkisinde de hesap veya grup tanımlayıcısı bulunmaz. |
| Grup tanılama günlüklerini paylaş | Grup ve mesaj tanımlayıcıları, zaman damgaları ve üyelik değişiklikleri içeren teknik günlükler. Üyeleri tanımlamak için yalnızca üye referanslarının karma (hash) değerleri kullanılır. Bu günlükler mesaj içeriklerini, profil adlarını, grup adlarını veya özel anahtarları içermez. |

> **Günlük paylaşımını açmadan önce**, bu Mac’te daha önce kaydedilen günlüklerin de yüklenebileceğini unutmayın.

Kullanım ve telemetri paylaşımı açıkken **Kullanım** ve **Telemetri**, ilgili verilerin gönderilip gönderilemeyeceğini gösterir. Örneğin **Paylaşmaya hazır** veya **Yapılandırılmadı** yazabilir.

White Noise sunucuları grup tanılama günlüklerini 30 gün, telemetriyi 90 gün, ürün analiz verilerini ise 180 gün sonra siler. Paylaşımı kapattığınızda yeni kayıt yapılmaz ve yeni otomatik yükleme başlatılmaz. Başlamış bir yükleme tamamlanabilir. Bu Mac’te veya sunucularda önceden saklanan veriler silinmez.

## Saklanan günlükler

**Saklanan teşhis kayıtları** bölümü, **Bu Mac’te** ne kadar kayıt tutulduğunu gösterir. Hiç kayıt yoksa **Bu Mac’te saklanan kayıt yok** yazar.

- **Şimdi yükle**, sonraki otomatik yüklemeyi beklemeden saklanan günlükleri gönderir.
- **Kayıtları temizle…** düğmesi **Teşhis kayıtları temizlensin mi?** onayını açar. Bu Mac’teki tüm tanılama kayıtlarını kalıcı olarak kaldırmak için **Kayıtları temizle** düğmesini tıklayın. Paylaşım ayarınız değişmez ve daha önce yüklenen kopyalar sunucularda kalır.

**Kayıt saklama** bölümünde **Kayıtları sakla**, günlüklerin bu Mac’te kaç gün kalacağını belirler. **Hesap başına depolama sınırı** günlüklerin kaplayabileceği alanı sınırlar. Eski günlükler otomatik olarak silinir. Depolama sınırı aşıldığında önce en eski gönderilmiş günlükler ve gönderilecek yeri olmayan en eski günlükler silinir. Gönderilmeyi bekleyen günlükler, saklama sürelerinin sonuna kadar korunur.

## Denetim kayıtlarını dışa aktarın

1. Ayarlar’ı, ardından **Geliştirici Araçları** bölümünü açın ve **Geliştirici modu** ayarını açın.
2. **Denetim kaydı dosyaları** altında bir dosyanın yanındaki **Dışa aktar…** düğmesini tıklayın ve kaydedileceği konumu seçin.

Günlükler grup ve mesaj tanımlayıcıları içerebilir. Dışa aktarılan dosyayı göndermeden önce kontrol edin ve yalnızca güvendiğiniz biriyle paylaşın.

## Diğer araçlar

**Geliştirici modu** açıkken **Geliştirici Araçları**, White Noise’un bu Mac’te verilerini nerede sakladığını ve **Finder’da Göster** seçeneğini gösterir. Burada **Anahtar paketleri** ve **Karantinadaki Gruplar** sayfaları da bulunur. **Anahtar paketleri** sayfasında etkin anahtar paketleri olan **Bu Mac’te geçerli**, **Aktarıcılardaki Diğer KeyPackage’lar** (**Kuantum Güvenli** veya **Klasik** etiketli) ve **Aktarıcı Olay Geçmişi** görünür; rölelerinizi sorgulamak için **Yenile** düğmesini kullanabilirsiniz. White Noise bir grubun bu Mac’te kayıtlı şifreleme durumunu güvenle yükleyemediğinde grup karantinaya alınır. **Kurtarmayı Yeniden Dene**, geçmişi silmeden veya gruba yeniden katılmadan yüklemeyi yeniden dener.

## Sorun bildirin

Soru sormak veya sorun bildirmek için Ayarlar’da **Destek** bölümünü açın ve **Sohbeti Başlat** ya da **Sohbeti Aç** düğmesini tıklayın. Günlük göndermeden önce ne olduğunu açıklayın. [Sorun bildirme](/docs/troubleshooting/report-problem) kılavuzuna bakın.

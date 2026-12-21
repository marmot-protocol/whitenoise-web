# iOS tanılama ve yerel günlükler

iOS için White Noise'ın isteğe bağlı iki paylaşım ayarı vardır ve ikisi de cihazdaki her profil için geçerlidir. Yüklemeler yalnızca paylaşımı açtıktan sonra başlar. Ayrıca günlüklerin iPhone'unuzda ne kadar kalacağını seçebilir, onları temizleyebilir ve denetim günlüklerini dışa aktarabilirsiniz. Bkz. [gizlilik politikası](/privacy).

Bir tercih kaydedilene kadar sohbet listesinde, aynı iki ayarı içeren tek seferlik bir **White Noise’ı İyileştirmeye Yardım Edin** sayfası görünür. İkisi de kapalı başlar ve bunları değiştirmeden **Bitti**'ye dokunduğunuzda paylaşım kapalı kalır. Bunları daha sonra değiştirebilirsiniz.

## Denetimleri açma

**Ayarlar > Gizlilik ve güvenlik** yolunu açın ve **Teşhis** altında **Tanılama ve İyileştirmeler**'e dokunun. Satır, geçerli tercihinizin bir özetini gösterir.

<figure><a href="/docs/ios/diagnostics.svg"><img src="/docs/ios/diagnostics.svg" alt="İki paylaşım seçeneği de kapalı, Günlükleri sakla 30 gün olarak ayarlanmış ve saklanan tanılama günlüğü olmayan Tanılama ve İyileştirmeler." loading="lazy" width="1206" height="1600" /></a><figcaption class="type-small">İki paylaşım tercihi de kapalıdır. Günlükleri sakla 30 gün olarak gösterilir; bu örnekte saklanan tanılama günlüğü yoktur. Büyütmek için görsele dokunun.</figcaption></figure>

## Her ayar neyi paylaşır

| Ayar | Ne yüklenir |
|---|---|
| Kullanım ve telemetri verilerini paylaş | Özellik kullanım sayıları ve uygulama performans ölçümleri. Kullanım verileri geçici oturum tanımlayıcıları kullanır, telemetri ise sıfırlayabileceğiniz bir kurulum tanımlayıcısı kullanır. Hesap ve grup tanımlayıcıları dışarıda bırakılır. |
| Grup tanılama günlüklerini paylaş | Grup ve mesaj tanımlayıcılarını, zaman damgalarını ve üyelik değişikliklerini içerebilen teknik günlükler; üyeler, özet değerleri (hash) ile tanımlanır. Mesaj içerikleri, profil adları, grup adları ve özel anahtarlar hariç tutulur. |

> **Günlük paylaşımını açmadan önce:** Bu cihazda zaten saklanan günlükler de yüklenebilir.

White Noise sunucuları grup tanılama günlüklerini 30 gün, telemetriyi 90 gün ve ürün analizlerini 180 gün sonra siler. Paylaşımı kapatmak yeni kaydı ve yeni otomatik yüklemeleri durdurur; ancak başlamış bir toplu yükleme tamamlanabilir. Bu cihazda saklanan günlükler **Günlükleri sakla** ayarını izler veya onları daha erken temizleyebilirsiniz. Yüklenen veriler yukarıdaki sunucu saklama sürelerini izler.

## Saklanan günlükleri temizleme

**Saklanan Tanılama Günlükleri** altında **Günlükleri sakla**, günlüklerin bu iPhone'da ne kadar kalacağını belirler: 1, 3, 7, 14 veya 30 gün. Bundan eski günlükler, henüz yüklenmemiş olanlar dahil bu cihazdan silinir. Daha uzun bir süre hemen uygulanır. Daha kısa bir süre için White Noise **Eski günlükler silinsin mi?** diye sorar; onaylamak için **Eski günlükleri sil**'e dokunun.

Her şeyi kaldırmak için:

1. **Saklanan Tanılama Günlükleri** altında **Tanılama Günlüklerini Temizle**'ye dokunun. Düğme yalnızca günlükler saklandığında görünür.
2. **Kayıtları sil** ile onaylayın.

Bu, tüm profillerin kaydedilmiş tanılama etkinliğini bu iPhone'dan kalıcı olarak kaldırır. Zaten yüklenmiş kopyalar sunucularda kalır; paylaşım açıkken kayıt ve otomatik yüklemeler sürer.

## Denetim günlüklerini dışa aktarma

Denetim günlüklerini Geliştirici araçları'ndan dışa aktarabilirsiniz.

1. **Ayarlar > Geliştirici araçları** yolunu açın ve **Geliştirici araçları**'nı açın.
2. **Tanılama Günlükleri** altında **Son denetim günlüklerini dışa aktar**'a dokunun, ardından **Son 24 saat**, **Son 48 saat** veya **Son 72 saat**'i seçin. White Noise, o süre içinde değişen günlükleri Dosyalar ile kaydettiğiniz tek bir .zip dosyasında paketler.
3. Bunun yerine tek bir günlüğü dışa aktarmak için satırına dokunun ve **Paylaş** veya **Dosyalar’a Kaydet**'i seçin.

Dışa aktarmalar, olay ayrıntıları dahil eksiksiz özgün JSONL'yi korur ve günlükler grup ve mesaj tanımlayıcılarını içerebilir. Bir dışa aktarmayı göndermeden önce kontrol edin ve yalnızca güvendiğiniz biriyle paylaşın. Günlük listesi boş olduğunda ekran Günlük yok. der.

## Diğer araçlar

**Geliştirici araçları** açıkken **Sohbet hata ayıklama modu** teknik sohbet ayrıntıları ekler; **Anahtar paketleri** ve **Başlangıç Tanılaması** test için teknik bilgiler gösterir. **Simulate Lockdown Mode** (Kilitleme Modu’nu simüle et), [Kilitleme Modu](/docs/using/privacy/ios#lockdown-mode) için varsayılan medya, avatar, bağlantı önizleme ve GIF ayarlarını bu cihazda deneme amacıyla uygular. **Günlük gönderimi**, bu profilin günlük yüklemelerinin durumunu gösterir. Gönderim duraklarsa **Gönderime devam et** yeniden dener. **Kullanım ve tanılama**, paylaşım tercihinizi yeniden yükleyen bir **Yenile** eylemine sahiptir.

## Sorun bildirme

Bir soru sormak veya bir sorun bildirmek için Ayarlar'daki **Destekle sohbet et**'i kullanın. Herhangi bir günlük göndermeden önce ne olduğunu anlatın. Bkz. [Sorun bildirme](/docs/troubleshooting/report-problem).

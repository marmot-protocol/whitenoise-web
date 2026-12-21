# Mesajlar

Windows ve Linux'ta White Noise ile mesaj yazın, arayın ve dışa aktarın.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Yazma ve gönderme

Görüşmenin mesaj alanına yazın ve göndermek için Enter tuşuna basın. Shift+Enter yeni satır ekler. Bağlantılar ve `$$` matematik blokları dahil Markdown biçimlendirmesi desteklenir. Kısaltılmış uzun bir mesajı açmak için **Read more** (Devamını oku) seçeneğini kullanın.

Yeni bir konuşma için [Mesaj gönderme](/docs/get-started/first-message/linux) sayfasına bakın. Ekler ve kayıt için [Fotoğraflar, dosyalar ve sesli mesajlar](/docs/using/media/linux) sayfasına bakın.

Bağlantı sorunu nedeniyle bir mesaj kuyruğa alınırsa satırında **Will retry automatically** yazar. White Noise, bağlantı dönünce mesajı gönderir. Mesajın kuyrukta veya gönderiliyor olması, karşı tarafa ulaştığını göstermez. Satırda **Failed** yazarsa **Retry** seçeneğini kullanın. Varsa bekleyen bir mesajı **Delete for me** seçeneğiyle silebilirsiniz.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Toplantı gündemini sincaplar ödünç aldı adlı kurgusal taslağı, ek ve mikrofon düğmelerini gösteren mesaj alanı." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Önceki bir sürümün mesaj alanındaki kurgusal taslak. Ataş ek ekler, mikrofon düğmesi kayıt başlatır. Mesaj gönderilmedi. Büyütmek için görseli seçin.</figcaption></figure>

## Yanıtlama ve tepki verme

Eylemlerini açmak için bir mesaja sağ tıklayın.

- Bir sonraki mesajınızda alıntılamak için **Reply** (Yanıtla) öğesini seçin. Mesaj alanının üstündeki yanıt bandını kontrol edin, ardından gönderin. **Cancel** (İptal) yanıt hedefini kaldırır.
- Mesaj için ayrı bir ileti dizisi açmak üzere **Reply in thread** (İleti dizisinde yanıtla) öğesini seçin.
- Tepki şeridinden bir emoji seçin veya başka bir tepki için emoji seçiciyi açın.
- Mesaj gövdesini panoya almak için **Copy text** (Metni kopyala) öğesini seçin.

Menüdeki seçenekler mesaja göre değişir. Kendi mesajlarınızın, ekli mesajların ve özel emoji içeren mesajların seçenekleri farklıdır.

## Bir mesajı düzenleme

1. Gönderdiğiniz bir mesaja sağ tıklayın ve **Edit message** (Mesajı düzenle) öğesini seçin.
2. Mesaj alanında metni değiştirin. **Editing message** çubuğu, var olan bir mesajı düzenlediğinizi gösterir.
3. Göndermek için Enter'a basın veya mesajı değiştirmeden bırakmak için **Cancel** öğesini kullanın.

**Edit history** (Düzenleme geçmişi) öğesini açmak için mesajın düzenlendi işaretine tıklayın. **Original** (Orijinal) metni, mevcutsa ara düzenlemeleri ve **Current** (Güncel) metni gösterir. Düzenleme, birinin zaten okuduğu veya kaydettiği bilgiyi silmenin bir yolu değildir.

## Bir mesajı iletme

> İletme, başka bir konuşmaya bir kopya gönderir. Hedefi ve özgün konuşmanın katılımcılarının bu içeriğin orada paylaşılmasını bekleyip beklemeyeceğini kontrol edin.

1. Mesaja sağ tıklayın ve **Forward** (İlet) öğesini seçin.
2. **Forward to** (Şuraya ilet) içinde gerekirse **Filter chats** (Sohbetleri filtrele) öğesini kullanın.
3. Mesajı iletmek için hedef sohbete tıklayın.

Ekler arka planda indirilir ve hazırlanır. Bir durum şeridi hedefi belirtir ve sohbet değiştirseniz bile görünür kalır. İletme başarısız olursa hedef sohbeti açın ve başarısız iletinin satırından yeniden deneyin.

## Mesajlarda arama

Açık konuşma için başlığındaki **Search** (Ara) öğesine tıklayın, **Search messages** (Mesajlarda ara) alanına yazın ve Enter'a basın. Escape tuşu normal mesaj akışına döndürür.

Konuşmalar arasında aramak için:

1. **Search all chats** (Tüm sohbetlerde ara) öğesini açmak için Ctrl+K'ye basın.
2. Aradığınız mesaj metnini aynen yazın. Bu bir metin aramasıdır, düzenli ifade araması değildir.
3. İsteğe bağlı olarak sohbete, ek türüne veya gönderene göre filtreleyin. Bir gönderen adı veya onaltılık açık anahtar yazabilir ya da **Known senders** (Bilinen göndericiler) öğesini kullanabilirsiniz.
4. Tarihe göre arama yapmak için **Start day** ve **End day (inclusive)** alanlarını kendi **Date format** ayarınızı veya `YYYY-MM-DD` biçimini kullanarak doldurun. Tarihler bilgisayarınızın saat dilimine göre değerlendirilir.
5. Konuşmayı o mesajda açmak için bir sonuca tıklayın. Başka bir eşleşme sayfası için **More results** (Daha fazla sonuç) öğesini kullanın.

Tüm sohbetlerde arama, arşivlenmiş sohbetleri içerir ancak yalnızca yerel olarak saklanan geçmişte arar. Bu cihazla eşitlenmemiş mesajları bulamaz. Daha eski bir sonucu açmak, gerektiğinde geçmişi yükler; arşivlenmiş bir sonucu açmak onu arşivden çıkarmaz.

Aramayı kapatmak, sorgusunu ve sonuçlarını geçerli hesap için korur. Hesap değiştirmek bunları temizler. **Search again** (Yeniden ara), başarısız bir aramayı yeniden dener.

## Bir konuşmayı dışa aktarma

> Dışa aktarılan HTML ve Markdown dosyaları White Noise tarafından şifrelenmez. Konuşma metnini ve tanımlayıcıları açığa çıkarırlar ve HTML görselleri gömebilir. Dosyayı açabilen herkes onu okuyabilir. Hedefi ve alıcıları dikkatle seçin.

1. Konuşmayı açın ve ihtiyacınız olan geçmiş bölümünü yükleyin.
2. Görüşmenin adından veya başlıktaki ayarlar düğmesinden **Group settings** ekranını açın. Doğrudan sohbette bunun yerine **Chat details** ekranını açın.
3. **Export chat** (Sohbeti dışa aktar) altında **HTML** veya **Markdown** seçin. Sohbet listesi satırına sağ tıklayıp **Export as HTML** (HTML olarak dışa aktar) veya **Export as Markdown** (Markdown olarak dışa aktar) öğesini de seçebilirsiniz.
4. Hazırlığı bekleyin, ardından kaydetme iletişim kutusunda bir hedef seçin.

Açık görüşmeden dışa aktardığınız dosya, o görüşmede yüklenmiş geçmişi içerir. Sohbet listesinden dışa aktardığınız dosya, mesajların en son sayfasını içerir. İki yöntem de geçmişin tamamını içermeyebilir. Gizlenmiş mesajlar ve engellediğiniz kişilerin mesajları dosyaya eklenmez. HTML biçimi gömülü görselleri arka planda hazırlar ve ilerlemeyi gösterir. Alınamayan her görsel için dosyaya bir not düşülür. Sohbetten çıkarsanız veya hesap değiştirirseniz bitmemiş dışa aktarma iptal edilir.

Döküm okumak içindir; hesap anahtarlarını veya grup şifreleme durumunu geri yüklemek için değildir. Ayrı kurtarma denetimleri ve sınırları için [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) sayfasına bakın.

## Bir mesajı silme

> Silme, ekran görüntülerini, dışa aktarımları, iletilmiş mesajları veya başka bir istemcinin tuttuğu kopyaları kaldıramaz. Silmeyi, tüm kopyaların yok olduğunun garantisi olarak görmeyin.

Bir mesaja sağ tıklayın ve onu bu cihazda gizleyip diğer herkes için bırakmak üzere **Delete for me** (Benim için sil) öğesini seçin. Kendi mesajlarınızda **Delete for everyone** (Herkes için sil) de kullanılabilir. Silmeden önce onayı inceleyin; herkes için silme bu denetimle geri alınamaz.

## İlgili

- [Fotoğraflar, dosyalar ve sesli mesajlar](/docs/using/media/linux)
- [Gruplar](/docs/using/groups/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)

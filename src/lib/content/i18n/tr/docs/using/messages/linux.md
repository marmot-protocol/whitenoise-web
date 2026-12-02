# Mesajlar

Linux için White Noise'ta mesaj yazın, yerel geçmişte arama yapın ve konuşma dökümlerini kaydedin.

Metin, [gözden geçirilmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, yapay çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklılık gösterebilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Yazma ve gönderme

Bir konuşmayı açın, mesaj alanına yazın ve göndermek için Enter'a basın. Shift+Enter yeni bir satır ekler. Bağlantılar ve `$$` matematik blokları dahil Markdown biçimlendirmesi desteklenir. Daraltılmış uzun bir mesajı genişletmek için **Read more** (Daha fazla oku) öğesini kullanın.

Yeni bir konuşma için [Mesaj gönderme](/docs/get-started/first-message/linux) sayfasına bakın. Ekler ve kayıt için [Fotoğraflar, dosyalar ve sesli mesajlar](/docs/using/media/linux) sayfasına bakın.

Bir taşıma hatası bir mesajı kuyruğa aldığında, bağlantı geri geldikten sonra yeniden denenebilir. Kuyruğa alınmış veya gönderiliyor satırı bir teslim onayı değildir. Bir satır **failed · tap to retry** (başarısız · yeniden denemek için dokunun) gösteriyorsa yeniden denemek için ona tıklayın. Bekleyen bir satırdaki silme denetimi, mevcut olduğunda onu atmanızı sağlar.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Kurgusal The squirrels borrowed the meeting agenda taslağını, ek ve mikrofon denetimleriyle birlikte içeren mesaj alanı." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Gerçek mesaj alanında kurgusal bir taslak. Ataç ek ekler; mikrofon kaydı başlatır. Hiçbir şey gönderilmedi. Büyütmek için görsele tıklayın.</figcaption></figure>

## Yanıtlama ve tepki verme

Eylemlerini açmak için bir mesaja sağ tıklayın.

- Bir sonraki mesajınızda alıntılamak için **Reply** (Yanıtla) öğesini seçin. Mesaj alanının üstündeki yanıt bandını kontrol edin, ardından gönderin. **Cancel** (İptal) yanıt hedefini kaldırır.
- Mesaj için ayrı bir ileti dizisi açmak üzere **Reply in thread** (İleti dizisinde yanıtla) öğesini seçin.
- Tepki şeridinden bir emoji seçin veya başka bir tepki için emoji seçiciyi açın.
- Mesaj gövdesini panoya almak için **Copy text** (Metni kopyala) öğesini seçin.

Menü mesaja bağlıdır. Özel emoji, ekler ve kendi mesajlarınız farklı eylemler sunabilir.

## Bir mesajı düzenleme

1. Gönderdiğiniz bir mesaja sağ tıklayın ve **Edit message** (Mesajı düzenle) öğesini seçin.
2. Metnini mesaj alanında değiştirin. **Editing message** (Mesaj düzenleniyor) bandı, yeni bir mesaj yazmak yerine düzenlediğinizi doğrular.
3. Göndermek için Enter'a basın veya mesajı değiştirmeden bırakmak için **Cancel** öğesini kullanın.

**Edit history** (Düzenleme geçmişi) öğesini açmak için mesajın düzenlendi işaretine tıklayın. **Original** (Orijinal) metni, mevcutsa ara düzenlemeleri ve **Current** (Güncel) metni gösterir. Düzenleme, birinin zaten okuduğu veya kaydettiği bilgiyi silmenin bir yolu değildir.

## Bir mesajı iletme

> İletme, başka bir konuşmaya bir kopya gönderir. Hedefi ve özgün konuşmanın katılımcılarının bu içeriğin orada paylaşılmasını bekleyip beklemeyeceğini kontrol edin.

1. Mesaja sağ tıklayın ve **Forward** (İlet) öğesini seçin.
2. **Forward to** (Şuraya ilet) içinde gerekirse **Filter chats** (Sohbetleri filtrele) öğesini kullanın.
3. Mesajı iletmek için hedef sohbete tıklayın.

Ekler arka planda indirilir ve hazırlanır. Bir durum şeridi hedefi belirtir ve sohbet değiştirseniz bile görünür kalır. İletme başarısız olursa hedef sohbeti açın ve başarısız iletinin satırından yeniden deneyin.

## Mesajlarda arama

Açık konuşma için başlığındaki **Search** (Ara) öğesine tıklayın, **Search messages** (Mesajlarda ara) alanına yazın ve Enter'a basın. Escape normal zaman akışına döner.

Konuşmalar arasında aramak için:

1. **Search all chats** (Tüm sohbetlerde ara) öğesini açmak için Ctrl+K'ye basın.
2. Kelimesi kelimesine mesaj metni girin. Bu bir metin aramasıdır, düzenli ifade araması değildir.
3. İsteğe bağlı olarak sohbete, ek türüne veya gönderene göre filtreleyin. Bir gönderen adı veya onaltılık açık anahtar yazabilir ya da **Known senders** (Bilinen göndericiler) öğesini kullanabilirsiniz.
4. Tarihler için **Start day (UTC)** (Başlangıç günü (UTC)) ve **End day (UTC, inclusive)** (Bitiş günü (UTC), dahil) alanlarına `YYYY-MM-DD` girin. Bu tarihler masaüstünüzün yerel saat dilimini değil, UTC'yi kullanır.
5. Konuşmayı o mesajda açmak için bir sonuca tıklayın. Başka bir eşleşme sayfası için **More results** (Daha fazla sonuç) öğesini kullanın.

Tüm sohbetlerde arama, arşivlenmiş sohbetleri içerir ancak yalnızca yerel olarak saklanan geçmişte arar. Bu cihazla eşitlenmemiş mesajları bulamaz. Daha eski bir sonucu açmak, gerektiğinde geçmişi yükler; arşivlenmiş bir sonucu açmak onu arşivden çıkarmaz.

Aramayı kapatmak, sorgusunu ve sonuçlarını geçerli hesap için korur. Hesap değiştirmek bunları temizler. **Search again** (Yeniden ara), başarısız bir aramayı yeniden dener.

## Bir konuşmayı dışa aktarma

> Dışa aktarılan HTML ve Markdown dosyaları White Noise tarafından şifrelenmez. Konuşma metnini ve tanımlayıcıları açığa çıkarırlar ve HTML görselleri gömebilir. Dosyayı açabilen herkes onu okuyabilir. Hedefi ve alıcıları dikkatle seçin.

1. Konuşmayı açın ve ihtiyacınız olan geçmiş bölümünü yükleyin.
2. Konuşma adından veya başlıktaki Settings denetiminden **Group settings** (Grup ayarları) öğesini açın.
3. **Export chat** (Sohbeti dışa aktar) altında **HTML** veya **Markdown** seçin. Sohbet listesi satırına sağ tıklayıp **Export as HTML** (HTML olarak dışa aktar) veya **Export as Markdown** (Markdown olarak dışa aktar) öğesini de seçebilirsiniz.
4. Hazırlığı bekleyin, ardından kaydetme iletişim kutusunda bir hedef seçin.

Dışa aktarımlar, mutlaka tüm geçmişi değil, yüklenmiş sohbet penceresini kapsar. HTML, gömülü görselleri arka planda hazırlar ve görsel ilerlemesini gösterir. Alınamayan bir görsel, kullanılamayan görsel notu olarak kaydedilir. Sohbetten ayrılmak veya hesap değiştirmek, tamamlanmamış bir dışa aktarımı atar.

Bir döküm okumak içindir; hesap anahtarlarını veya grup şifreleme durumunu geri yüklemek için değildir. Ayrı kurtarma denetimleri ve sınırları için [Hesabınızı yedekleme ve kurtarma](/docs/using/recovery/linux) sayfasına bakın.

## Bir mesajı silme

> Silme, ekran görüntülerini, dışa aktarımları, iletilmiş mesajları veya başka bir istemcinin tuttuğu kopyaları kaldıramaz. Bunu, her kopyanın yok olduğuna dair bir söz olarak kullanmayın.

Bir mesaja sağ tıklayın ve onu bu cihazda gizleyip diğer herkes için bırakmak üzere **Delete for me** (Benim için sil) öğesini seçin. Kendi mesajlarınızda **Delete for everyone** (Herkes için sil) de kullanılabilir. Silmeden önce onayı inceleyin; herkes için silme bu denetimle geri alınamaz.

## İlgili

- [Fotoğraflar, dosyalar ve sesli mesajlar](/docs/using/media/linux)
- [Gruplar](/docs/using/groups/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)

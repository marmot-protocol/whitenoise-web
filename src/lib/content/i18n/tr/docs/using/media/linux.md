# Fotoğraflar, dosyalar ve sesli mesajlar

Windows ve Linux'ta White Noise ile ek ve sesli mesaj gönderin ve açın.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve aksi belirtilmedikçe Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Fotoğraf veya dosya gönderme

1. Sohbeti açın ve mesaj alanındaki ataca tıklayın.
2. Dosya seçicide bir veya daha fazla dosya seçin.
3. Mesaj alanının üstünde hazırlanan ekleri gözden geçirin. Yanlış dosyayı seçtiyseniz o ekin kaldırma denetimine tıklayın.
4. Göndermek için Enter'a basın. Metin eklemeden de ek gönderebilirsiniz.

Panoya kopyalanmış bir görseli veya dosyaları Ctrl+V ile mesaj alanına yapıştırabilirsiniz. Desteklenen görsel veya dosya ek olarak taslağa konur.

Sohbet ekleri Marmot'un şifreli medya yolunu kullanır. Profil fotoğrafları farklıdır: herkese açık olarak yayımlanırlar. [Profiliniz](/docs/using/profiles/linux) sayfasına bakın.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Toplantı gündemini sincaplar ödünç aldı adlı kurgusal taslağı, ek ve mikrofon düğmelerini gösteren mesaj alanı." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Önceki bir sürümün mesaj alanındaki kurgusal taslak. Ataş ek ekler, mikrofon düğmesi kayıt başlatır. Mesaj gönderilmedi. Büyütmek için görseli seçin.</figcaption></figure>

## Sesli mesaj kaydetme

Mikrofon düğmesi, sisteminizin varsayılan giriş aygıtıyla ses kaydeder. Mobil uygulamalarda kayıt için düğmeyi basılı tutarsınız; masaüstü uygulamasında kayıt tek tıklamayla başlar.

1. Mesaj alanındaki mikrofona tıklayın.
2. **Starting microphone…** mesajı yerini **Recording** sayacına bırakana kadar bekleyin. Konuşurken sayacı ve giriş düzeyi göstergesini kontrol edin.
3. Kaydı durdurup WAV eki olarak göndermek için **Send** (Gönder) öğesine tıklayın veya Enter'a basın.
4. Kaydı göndermeden silmek için **Cancel** (İptal) öğesine tıklayın veya Escape'e basın.

**Send** düğmesi, taslakta önizleme göstermeden kaydı hemen gönderir. White Noise mikrofonu açamıyorsa sistem ayarlarında giriş aygıtını ve mikrofon iznini kontrol edip yeniden deneyin. Windows'ta Windows Ayarları'nda **Privacy & security > Microphone** (Gizlilik ve güvenlik > Mikrofon; Windows 10'da **Privacy > Microphone**, Gizlilik > Mikrofon) altında **Let desktop apps access your microphone** (Masaüstü uygulamalarının mikrofonunuza erişmesine izin verin) ayarının açık olduğunu kontrol edin.

## Ekleri oynatma ve önizleme

Görseller albüm olarak görünebilir; video ve ses için sohbette oynatma denetimleri bulunur. Önizlemesini kullanmak için bir eki açın. Desteklenen önizlemeler arasında PDF'ler, arşivler, sözdizimi vurgulu kaynak dosyaları ile STL, OBJ, FBX ve GLB modelleri bulunur.

PDF kutucukları ve önizlemeleri **Fullscreen** (Tam ekran) sunar. Bu, masaüstünü değil uygulama penceresini doldurur. Belgede gezinmek için sayfa denetimlerini kullanın; **Exit fullscreen** (Tam ekrandan çık) önizlemeye döner, Escape ise onu kapatır.

GLB önizlemelerinde sabit bir sahneyi döndürebilir, yakınlaştırabilir ve inceleme panelini kullanabilirsiniz. Animasyon ve bazı sıkıştırılmış ya da gelişmiş model özellikleri desteklenmez. Görüntüleyici modelin harici kaynaklarını getirmez. Bu özellikleri önizlemede görmeseniz de özgün dosyada yer alabilirler.

Desteklenmeyen bir dosya türü yine de kaydedilebilir. Bir önizleme, dosyanın başka bir programda çalıştırılmasının güvenli olduğunun garantisi değildir.

Linux'ta webxdc (`.xdc`) uygulamaları ayrı bir görüntüleyicide çalışır. Windows'ta kutucuk olarak görünür ancak çalışmazlar. Diğer ekler Linux'taki gibi çalışır.

## Bir dosyayı White Noise dışına kaydetme

> Kaydedilmiş bir ek, sohbetin şifreli depolama alanının dışında okunabilir bir kopyadır. Diğer programlar ve hedefe erişimi olan herkes onu okuyabilir. Kaybolan mesajlar ve sonradan silme, bu kopyayı kaldırmaz.

Bir ek önizlemesinde **Save** (Kaydet) öğesine tıklayın veya mesaja sağ tıklayıp **Save** ve ardından ekin dosya adını seçin. Kaydetme iletişim kutusunda bir hedef seçin.

Sohbet başlığındaki **Files** (Dosyalar) denetimi, konuşmanın dosya tarayıcısını açar. Grup ayarları da paylaşılan medyayı gösterir. Bu görünümler, konuşmayı elle taramadan bir eki bulmaya yardımcı olur.

## Sesi metne dönüştürme veya taslak dikte etme

1. **Settings > Language & speech** yolunu açın ve **Speech to text** bölümünü bulun.
2. Açın ve indirmek için bir **Transcription model** (Yazıya dökme modeli) seçin. Kullanılabilir olmasını bekleyin.
3. Bir ses ekinde, konuşmayı yerel olarak metne dönüştürmek için **Transcribe** (Metne dönüştür) öğesini kullanın.

M4A ekleri, başka bir istemcinin `video/mp4` olarak etiketlediği dosyalar dahil, ses kartını ve onun Transcribe denetimini kullanır. Model indirmeleri ağ bağlantısı gerektirir; konuşma tanımanın kendisi cihazınızda çalışır.

Konuşmayı metne dönüştürme açıksa mesaj alanında **Dictate** (Dikte et) görünür. Konuşmanız taslak metne dönüşür ve kendiliğinden gönderilmez. Göndermeden önce metni gözden geçirin. Ses kaydı göndermek için yukarıdaki mikrofon adımlarını izleyin.

## Görsel bağlantıları ve gizlilik

> Otomatik bağlantı önizlemeleri, IP adresinizi görebilen harici sunucularla iletişim kurar. Bir görsele giden bağlantı, sohbet üzerinden gönderilen şifreli bir ekle aynı şey değildir.

Doğrudan JPG, PNG, GIF ve WebP bağlantıları sohbet içinde görsel kartları gösterebilir. Yeni otomatik önizleme isteklerini durdurmak için **Settings > Connection** altında **Link previews** ayarını kapatın. Sohbet ekleri indirilmeye devam eder.

Harita bağlantıları konum kartları da gösterebilir. İlk kart harita verilerini yüklemeden önce izin ister. Dış isteklere izin vermeden önce bu mesajı okuyun. Size konum kartı geldiğinde kendi konumunuz paylaşılmaz. Konum göndermek için mesaj alanındaki **More tools** altında **Send location** seçeneğini kullanın. Bkz. [Gizlilik denetimleri](/docs/using/privacy/linux#locations).

## Bir dosya ulaşmazsa veya açılmazsa

İndirmeyi yeniden denemek için yüklenemeyen görsele veya medyanın yeniden deneme çubuğuna tıklayın. Gönderdiğiniz bir öğe **Failed** olarak işaretlenmişse **Retry** düğmesini seçin. Yeniden göndermeden önce bağlantıyı kontrol edin ve durum mesajını okuyun.

Tekrarlanan indirme sorunları için [tanılama ve yerel günlükler](/docs/settings/linux/diagnostics) bölümüne bakın. Herkese açık hata bildirimlerine özel ekleri veya şifresi çözülmüş mesaj metinlerini eklemeyin.

## İlgili

- [Mesajlar](/docs/using/messages/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)
- [Linux ve Windows ayarları](/docs/settings/linux)

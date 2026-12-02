# Fotoğraflar, dosyalar ve sesli mesajlar

Linux için White Noise'ta dosya ekleyin, ses kaydedin ve alınan medyayı açın.

Metin, [gözden geçirilmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, yapay çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklılık gösterebilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Fotoğraf veya dosya gönderme

1. Sohbeti açın ve mesaj alanındaki ataca tıklayın.
2. Dosya seçicide bir veya daha fazla dosya seçin.
3. Mesaj alanının üstünde hazırlanan ekleri gözden geçirin. Yanlış dosyayı seçtiyseniz bir ekin kaldırma denetimine tıklayın.
4. Göndermek için Enter'a basın. Metin eklemeden de ek gönderebilirsiniz.

Kopyaladığınız bir görseli veya dosyaları Ctrl+V ile mesaj alanına da yapıştırabilirsiniz. Desteklenen bir pano görseli veya dosyası, yapıştırılmış metin yerine hazırlanan bir ek olur.

Sohbet ekleri Marmot'un şifreli medya yolunu kullanır. Profil fotoğrafları farklıdır: herkese açık olarak yayımlanırlar. [Profiliniz](/docs/using/profiles/linux) sayfasına bakın.

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Kurgusal The squirrels borrowed the meeting agenda taslağını, ek ve mikrofon denetimleriyle birlikte içeren mesaj alanı." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">Gerçek mesaj alanında kurgusal bir taslak. Ataç ek ekler; mikrofon kaydı başlatır. Hiçbir şey gönderilmedi. Büyütmek için görsele tıklayın.</figcaption></figure>

## Sesli mesaj kaydetme

Mikrofon düğmesi, sisteminizin varsayılan giriş aygıtıyla kaydı başlatır. Mobildeki basılı tutarak kaydetme denetimlerinin aksine Linux'ta kayıt bir tıklamayla başlar.

1. Mesaj alanındaki mikrofona tıklayın.
2. Konuşurken **Recording** (Kayıt) sayacını ve giriş seviyesi göstergesini kontrol edin.
3. Kaydı durdurup WAV eki olarak göndermek için **Send** (Gönder) öğesine tıklayın veya Enter'a basın.
4. Bunun yerine atmak için **Cancel** (İptal) öğesine tıklayın veya Escape'e basın.

**Send**, kaydı gönderir; gözden geçirmeniz için taslağınıza bir önizleme koymaz. White Noise mikrofonu açamazsa giriş aygıtını ve masaüstü ayarlarınızdaki mikrofon erişimini kontrol edin, ardından yeniden deneyin.

## Ekleri oynatma ve önizleme

Görseller albüm olarak görünebilir; video ve ses için sohbette oynatma denetimleri bulunur. Önizlemesini kullanmak için bir eki açın. Desteklenen önizlemeler arasında PDF'ler, arşivler, sözdizimi vurgulu kaynak dosyaları ile STL, OBJ, FBX ve GLB modelleri bulunur.

PDF kutucukları ve önizlemeleri **Fullscreen** (Tam ekran) sunar. Bu, masaüstünü değil uygulama penceresini doldurur. Belgede gezinmek için sayfa denetimlerini kullanın; **Exit fullscreen** (Tam ekrandan çık) önizlemeye döner, Escape ise onu kapatır.

GLB önizlemeleri; yörünge döndürme, yakınlaştırma ve bir denetçi içeren statik sahnelerdir. Animasyon ile bazı sıkıştırılmış veya gelişmiş model özellikleri desteklenmez ve görüntüleyici bir modelin harici kaynaklarını getirmez. Bir dosyanın bu özellikler olmadan açılması, özgün dosyada bu özelliklerin olmadığı anlamına gelmez.

Desteklenmeyen bir dosya türü yine de kaydedilebilir. Bir önizleme, dosyanın başka bir programda çalıştırılmasının güvenli olduğunun garantisi değildir.

## Bir dosyayı White Noise dışına kaydetme

> Kaydedilmiş bir ek, sohbetin şifreli depolama alanının dışında okunabilir bir kopyadır. Diğer programlar ve hedefe erişimi olan herkes onu okuyabilir. Kaybolan mesajlar ve sonradan silme, bu kopyayı kaldırmaz.

Bir ek önizlemesinde **Save** (Kaydet) öğesine tıklayın veya mesaja sağ tıklayıp **Save** ve ardından ekin dosya adını seçin. Kaydetme iletişim kutusunda bir hedef seçin.

Sohbet başlığındaki **Files** (Dosyalar) denetimi, konuşmanın dosya tarayıcısını açar. Grup ayarları da paylaşılan medyayı gösterir. Bu görünümler, konuşmayı elle taramadan bir eki bulmaya yardımcı olur.

## Sesi metne dönüştürme veya taslak dikte etme

1. Settings'i (Ayarlar) açın ve **Speech to text** (Konuşmayı metne dönüştürme) öğesini bulun.
2. Açın ve indirmek için bir **Transcription model** (Yazıya dökme modeli) seçin. Kullanılabilir olmasını bekleyin.
3. Bir ses ekinde, konuşmayı yerel olarak metne dönüştürmek için **Transcribe** (Metne dönüştür) öğesini kullanın.

M4A ekleri, başka bir istemcinin `video/mp4` olarak etiketlediği dosyalar dahil, ses kartını ve onun Transcribe denetimini kullanır. Model indirmeleri ağ bağlantısı gerektirir; konuşma tanımanın kendisi cihazınızda çalışır.

Konuşmayı metne dönüştürme etkinken mesaj alanında **Dictate** (Dikte et) görünür. Sesli kayıt göndermek yerine taslak metin üretir. Göndermeden önce o metni gözden geçirin. Kendi sesinizi göndermek için yukarıdaki mikrofon kayıt adımlarını kullanın.

## Görsel bağlantıları ve gizlilik

> Otomatik bağlantı önizlemeleri, IP adresinizi görebilen harici sunucularla iletişim kurar. Bir görsele giden bağlantı, sohbet üzerinden gönderilen şifreli bir ekle aynı şey değildir.

Doğrudan JPG, PNG, GIF ve WebP bağlantıları satır içi görsel kartları gösterebilir. Yeni otomatik önizleme isteklerini durdurmak için **Settings > Advanced > Privacy** içinde **Link previews** (Bağlantı önizlemeleri) öğesini kapatın. Bu, sohbet eki indirmelerini durdurmaz.

Harita bağlantıları da konum kartları gösterebilir. İlk kart, harita verilerini yüklemeden önce sorar; harici isteklere izin vermeden önce o istemi inceleyin. Bir harita kartı almak, Linux uygulamasının kendi konumunuzu paylaşmasına yol açmaz. [Gizlilik denetimleri](/docs/using/privacy/linux) sayfasına bakın.

## Bir dosya ulaşmazsa veya açılmazsa

İndirmeyi yeniden denemek için yüklenemeyen görsele veya medya indirmesini yeniden deneme bandına tıklayın. Gönderilemeyen bir öğeyi yeniden göndermek için **failed · tap to retry** (başarısız · yeniden denemek için tıklayın) yazan satıra tıklayın. Bir kopya daha göndermeden önce bağlantıyı kontrol edin ve durum mesajını okuyun.

Tekrarlayan indirme sorunları için [Linux tanılama ve yerel günlükler](/docs/settings/linux/diagnostics) sayfasına bakın. Herkese açık bir hata raporuna özel ekleri veya şifresi çözülmüş mesaj metnini eklemekten kaçının.

## İlgili

- [Mesajlar](/docs/using/messages/linux)
- [Gizlilik denetimleri](/docs/using/privacy/linux)
- [Linux ayarları](/docs/settings/linux)

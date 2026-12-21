# Mesaj teslimi

**Sonuç:** Bir mesajı cihazınızdan alıcısına kadar izleyebilir ve takıldığı noktayı bulabilirsiniz.

Cihazınızdaki durum yalnızca yerel gönderim ilerlemesini izler. Mesajın alındığını ve şifresinin çözüldüğünü yalnızca alıcı doğrulayabilir; okunup okunmadığı için de aynısı geçerlidir.

Android'de kendi mesajlarınız **Gönderiliyor…**, **Gönderildi** veya **Başarısız** gösterir; White Noise bir mesajın yayımlandığını doğrulayamazsa mesajda **Teslim doğrulanmadı** yazar. **Alındı**, başkalarından gelen mesajlarda görünür: mesajın cihazınıza ulaştığı ve şifresinin çözüldüğü anlamına gelir. Gönderdiğiniz mesajlar için bir alındı bilgisi değildir. **Mesaj ayrıntıları**, bir mesajın durumunu, zamanlarını ve göndereni gösterir.

## Teşhis

1. Cihazınızdaki durumu kontrol edin. **Gönderiliyor…** durumunda takılan bir mesaj genellikle bir bağlantı veya röle sorununa işaret eder; bu yüzden önce [Bağlantı](/docs/troubleshooting/connection) kılavuzunu izleyin. iOS’ta **Bu sohbetin rölelerinin hiçbiri kullanılamıyor, bu yüzden hiçbir şey gönderilmedi.** görünürse sohbet bilgilerini açıp **Röleler** bölümünü kontrol edin.
2. Başarısız bir mesaj için **Başarısız mesajı sil** seçeneği sunulur; bu, mesajı sohbetten kaldırır. Aksi halde alıcıya mesajın ulaşıp ulaşmadığını, sohbette ya da güvendiğiniz başka bir kanaldan sorun. Bir katılımcı çevrimdışıyken veya katılımcıların hepsinin ulaşabildiği ortak bir röle yokken teslim yavaşlar.
3. Yeniden göndermeden önce asıl mesajın ulaşıp ulaşmadığını öğrenin; çünkü yinelenen mesajlar grubu kalabalıklaştırır ve bir ajanın aynı işlemi tekrarlamasına yol açabilir. Mesajın tam metnini hata etiketiyle birlikte saklayın.
4. Alıcının hâlâ grubun üyesi olduğunu doğrulayın. Bir çıkarma işlemi yürürlüğe girdikten sonra çıkarılan üye yeni mesajların şifresini çözme yetisini kaybeder.
5. Ajana zararsız bir test mesajı gönderin ve yanıtını bekleyin. Örneğin, belirli bir sözcükle yanıt vermesini isteyin. Yanıtın beklenen çalışma ortamından ve hesaptan geldiğini, ayrıca beklenen grup ve projeyle eşleştiğini kontrol edin. Her ortama kendine ait ayrı bir grup verin.
6. Ajan bir görevi kısmen yerine getirmiş olabilir. Yeniden denemesini istemeden önce görevin sonuçlarını doğrudan kontrol edin. Değişen dosyalara, commit’lere ve görevden etkilenen hizmetlere bakın.

## Beklenen sonuç

Alıcı mesajın ulaştığını doğrular veya bağlanamayan katılımcıyı ya da röleyi belirlemiş olursunuz.

## Sorun sürerse

Sürümünüzü ve platformunuzu toplayın. Zaman damgalarını ve hata etiketlerini ekleyin, ardından [Sorun bildirme](/docs/troubleshooting/report-problem) kılavuzunu izleyin.

**Günlükleri paylaşmadan önce:** grup tanılama günlükleri isteğe bağlıdır ve grup ile mesaj tanımlayıcılarını içerir. iOS, Android ve macOS'ta günlük paylaşımını açmak, uygun günlükleri otomatik olarak Internet Privacy Foundation'a yükler. Android ve macOS'ta anahtarın adı **Grup tanılama günlüklerini paylaş**'tır. Cihazdaki her profili kapsar ve zaten saklanan günlükler de yüklenebilir. Kimliklerini açığa çıkaran günlükleri veya ekran görüntülerini paylaşmadan önce diğer katılımcılardan izin isteyin.

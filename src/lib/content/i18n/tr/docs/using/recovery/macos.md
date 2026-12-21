# Hesabınızı yedekleyin ve kurtarın

Özel anahtarınız (nsec) bu profile yeniden erişmenizi sağlar. Oturumu kapatmadan, profili silmeden, uygulama verilerini silmeden veya başka bir Mac’e geçmeden önce anahtarınızı yedekleyin.

Bu kılavuz [incelenen macOS kaynak koduna](/docs/compatibility#macos) dayanır.

## Anahtar yedeği neleri geri getirir?

Özel anahtar yedeği kimliğinizi, yani profilinizi ve o profille oturum açma olanağını geri getirir. Yedekte sohbetleriniz yer almaz. Mesaj geçmişi ve grup şifreleme (MLS) durumu her cihazda ayrı tutulur. Yeni bir Mac’te yalnızca anahtarınızla oturum açtığınızda mevcut sohbetleriniz görünmez. Sohbetleri aktarmak için [Mac’i başka bir cihaza bağlayın](#link-this-mac-to-another-device). O cihazda sohbetlerinizin hâlâ bulunması gerekir. Böyle bir cihaz yoksa grup üyelerinden sizi yeniden davet etmelerini isteyin.

## Özel anahtarınızı yedekleyin

Ayarlar’ı, ardından **Profil anahtarları** bölümünü açın. **Özel Anahtarınızı Yedekleyin** altında **Özel Anahtarı Yedekle…** düğmesini tıklayın.

**Parolayla yedekleme (önerilir)**

1. **Parolayla Dışa Aktar…** düğmesini tıklayın.
2. **Parola** ve **Parolayı doğrula** alanlarını doldurun. Uzun ve benzersiz bir parola kullanın. Yedeği açmak için bu parola gerekir ve White Noise parolayı saklamaz.
3. **Dışa aktar** düğmesini tıklayın, dosyayı nereye kaydedeceğinizi seçin ve yeniden **Dışa aktar** düğmesini tıklayın.

Seçtiğiniz konuma `ncryptsec1` ile başlayan şifreli anahtarınızı içeren bir metin dosyası kaydedilir. Parolayı dosyadan ayrı bir yerde saklayın. Mevcut oturum açma ekranı, şifresi çözülmüş nsec anahtarını ister. [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import) bölümünü de okuyun.

**Parolasız yedekleme**

> **Parolasız Dışa Aktar…** özel anahtarınızı düz metin olarak kaydeder. Dosyayı ele geçiren herkes profilinizi kullanabilir. Şifrelenmemiş nsec anahtarına ihtiyacınız yoksa parolalı yedeği kullanın.

**Parolasız Dışa Aktar…** düğmesini tıklayın ve dosyanın kaydedileceği konumu seçin.

**Özel anahtar** satırında **Özel anahtarı göster** ve **Özel anahtarı kopyala** seçenekleri de bulunur. Kopyalamadan önce onay istenir. Bu seçenekleri yalnızca gerektiğinde kullanın.

Uzak imzalayıcıyla oturum açtıysanız **Özel anahtar** satırında **Bu Mac’te saklanmıyor** yazar. Anahtarı imzalayıcı uygulamanızda yedekleyin.

## Anahtarınızla oturum açın

1. Karşılama ekranında **Oturum aç** düğmesini tıklayın.
2. Anahtarınızı **Özel anahtar** alanına yapıştırın. Anahtar nsec ile başlar.
3. **Oturum aç** düğmesini tıklayın ve kurulum listesindeki adımları tamamlayın.

White Noise, bir profilin kayıtlı oturum açma adımlarını geri yükleyemezse **Giriş kurulumunu kurtar** seçeneğini sunar. Bu işlem profilin oturumunu kapatır ve okunamayan kurulum verilerini yenileriyle değiştirir. Rölelerde daha önce yayımlanan bilgiler kalır. Yeniden oturum açmak için özel anahtarınıza veya uzak imzalayıcınıza ihtiyacınız olur.

## Bu Mac’i başka bir cihaza bağlayın

Cihaz bağlamak, profilinize bir cihaz ekler. İsteği onayladığınızda cihaza mevcut sohbetlerinize ve geçmişlerine erişim verip vermeyeceğinizi seçebilirsiniz. Her iki cihaz da çevrimiçi olmalı ve her ikisinde de White Noise’un cihaz bağlama özelliği açık olmalıdır (**Cihazlar**, yalnızca derlemenizde cihaz bağlama kullanılabiliyorsa Ayarlar’da görünür). Ayarlar’ı ve ardından **Cihazlar** bölümünü açın. Diğer cihazdan gelen isteği onaylamak için **Cihaz Ekle…**, yeni cihaz bu Mac ise **Bu Mac’i Bağla…** düğmesini tıklayın.

**Yeni cihaz bu Mac ise**

1. Profilin özel anahtarıyla bu Mac’te oturum açın.
2. Ayarlar’ı, ardından **Cihazlar** bölümünü açın ve **Bu Mac’i Bağla…** düğmesini tıklayın.
3. Bu profilde oturumu zaten açık olan bir cihazda White Noise’u açın. İstek o cihazda görünür ve 10 dakika sonra geçerliliğini yitirir.
4. **Emojileri karşılaştırın** bölümünde diğer cihazda aynı emojilerin aynı sırayla göründüğünü kontrol edin. Yalnızca bu durumda **Eşleşiyor** düğmesini tıklayın.
5. İşlemi tamamlamak için diğer cihazda **Cihazı Bağla** seçeneğini seçin. **Bu Mac bağlandı** yazana kadar bu Mac’te White Noise’u açık tutun.

**Yeni cihaz başka bir cihaz ise**

1. Yeni cihazda bu profilin özel anahtarıyla oturum açın.
2. O cihazda Ayarlar’ı, ardından **Cihazlar** bölümünü açın ve bağlama isteği gönderin.
3. Bu Mac’te **Cihaz Ekle…** düğmesini tıklayın. İstek burada görünür.
4. İki ekrandaki emojileri karşılaştırın. Yalnızca aynı emojiler aynı sıradaysa **Eşleşiyor** düğmesini tıklayın. Aksi halde **Eşleşmiyor** düğmesini tıklayın.
5. Cihaza bir ad verin ve seçeneklerini belirleyin. **Tüm sohbetlerime ekle** seçeneği, cihazlarınızın yeni cihazı bulunduğunuz sohbetlere eklemesini sağlar. **Sohbet geçmişini getir** seçeneği, cihazı bir sohbete eklediklerinde geçmişi de göndermelerini sağlar.
6. **Cihazı Bağla** düğmesini tıklayın.

En fazla 20 cihaz bağlayabilirsiniz. **Cihazlarınız** bölümündeki **Cihazı Kaldır…** seçeneği, bir cihazı sohbetlerinizden çıkarır ve o cihaz artık bu sohbetlerin mesajlarını almaz. Bu Mac’i kaldırmak için oturumu kapatın.

**Oturum açma işlemlerini kontrol edin.** White Noise, cihazlarınızın hiçbirinin tanımadığı profil oturum açma işlemlerini **Oturum Açmalar** altında listeler. Bu işlemlerden birini siz yapmadıysanız **Bu ben değildim…** düğmesini tıklayın. Başka biri özel anahtarınızı ele geçirmiş olabilir. Tanımadığınız cihazları kaldırın ve yeni bir hesaba geçmeyi değerlendirin.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Cihaz Ekle, Bu Mac’i Bağla ve tanınmayan Oturum Açmalar listesini gösteren macOS için White Noise Cihazlar ayarları." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Cihaz Ekle, Bu Mac’i Bağla ve tanınmayan Oturum Açmalar listesini içeren Cihazlar ayarları. Büyütmek için görsele tıklayın.</figcaption></figure>

## Şifreli yedeği içe aktarma

White Noise, parolayla korunan kimlik yedeklerini NIP-49 `ncryptsec1` dizeleri olarak dışa aktarır. Mevcut oturum açma ekranları şifresi çözülmüş bir özel anahtar (`nsec`) gerektirir. Bir profili silmeden veya uygulama verilerini silmeden önce mevcut bir kurulumda oturumunuzu açık tutun ve `ncryptsec1` yedeğinizin şifresini çözmek için güvenilir bir yerel yönteminiz olduğunu doğrulayın. Bkz. [Şifreli yedeği içe aktarma](/docs/settings/identity#encrypted-backup-import).

## Oturumu kapatın veya profili silin

Oturumu kapatma, profili bu Mac’ten temizleme ve profili silme işlemleri için [Profiliniz](/docs/using/profiles/macos#sign-out) kılavuzuna bakın. Tüm profilleri ve White Noise verilerini kaldırmak için [Uygulama verilerini silin](/docs/using/privacy/macos#erase-app-data) bölümüne bakın.

## İlgili konular

- [Kimlik ayarları](/docs/settings/identity)
- [Gizlilik ve güvenlik ayarları](/docs/using/privacy/macos)

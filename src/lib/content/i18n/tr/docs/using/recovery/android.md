# Hesabınızı yedekleyin ve kurtarın

Özel anahtarınız, bu profile yeniden giriş yapma yolunuzdur ve onu yalnızca siz tutarsınız. White Noise onu sizin için kurtaramaz; bu yüzden oturumu kapatmadan, bir hesabı silmeden veya telefon değiştirmeden önce yedekleyin.

## Bir anahtar yedeği neyi geri yükler

Bir özel anahtar yedeği kimliğinizi geri yükler: profilinizi ve kendiniz olarak giriş yapma yeteneğinizi. Mesaj geçmişi ve grup şifreleme (MLS) durumu oluşturuldukları cihazda yaşar ve yedeğin dışında kalır. Yalnızca anahtarınızla yeni bir telefona geçerseniz kimliğiniz sizinle taşınır, görüşmeleriniz eski cihazda kalır. Yeni bir cihazdan gruplara yeniden katılmak için üyelerden sizi yeniden davet etmelerini isteyin.

## Şifreli yedeği içe aktarma

White Noise, kimlik yedeklerini parolanızla korunan NIP-49 `ncryptsec1` dizeleri olarak dışa aktarır. Mevcut giriş ekranları, bu kılavuzlarda `nsec` olarak gösterilen, şifresi çözülmüş özel anahtarı ister. Bir kimliği veya uygulama verilerini silmeden önce mevcut profilin oturumunu kendi cihazında açık tutun. `ncryptsec1` yedeğini ve parolasını elinizin altında bulundurun. NIP-49 yedeğinin şifresini cihazınızda çözmek için çalışma ortamının veya uygulamanın geliştiricilerinden güvenilir bir yöntem isteyin. Bir şey silmeden önce bu yöntemle `nsec` anahtarınızı alabildiğinizi doğrulayın. Anahtarı ve parolayı güvendiğiniz cihazlarda tutun. Çevrimiçi dönüştürücülerden kaçının ve bunları web sitelerine yüklemeyin.

## Özel anahtarınızı yedekleyin

<figure><a href="/docs/android/backup-dialog.svg"><img src="/docs/android/backup-dialog.svg" alt="Boş parola ve onay alanlarıyla Şifrelenmiş Özel Anahtar iletişim kutusu." loading="lazy" width="360" height="416" /></a><figcaption class="type-small">Şifrelenmiş özel anahtarınızı dışa aktarmadan önce uzun, benzersiz bir parola kullanın ve onaylayın. Büyütmek için görsele dokunun.</figcaption></figure>

1. **Ayarlar** > **Profil** > **Profil Anahtarları** yolunu izleyin.
2. **İhracat** altında **Şifrelenmiş Özel Anahtarı Dışa Aktar**'a dokunun.
3. Bir **Şifre** girin ve **Şifreyi onayla** alanına tekrarlayın. Uzun, benzersiz bir şifre seçin; **Güç** göstergesi onu **Çok kısa**'dan **Güçlü parola**'ya kadar derecelendirir. Dosyayı açmak için bu şifreye ihtiyacınız olacak.
4. Yedeği seçtiğiniz bir dosyaya kaydetmek için **Dışa aktar**'a dokunun veya önce görmek için **Yedeği görüntüle**'ye dokunun.
5. Seçtiğiniz dosya konumunda kaydı tamamlayın.

Beklenen sonuç: seçtiğiniz konumda şifreli bir yedek dosyası. Yedeğiniz, ancak o konum onu kaydettikten sonra vardır; bu yüzden orada olduğunu kontrol edin. Şifreyi yedekten ayrı bir yerde saklayın, çünkü geri yüklemek için ikisine de ihtiyacınız var.

**Yedeği görüntüle**, **Kopyala** ve **Dışa aktar** ile **Şifreli yedeğiniz**'i açar. Önizleme 30 saniye sonra veya ekrandan ayrıldığınızda gizlenir. Kopyalanan bir yedek, yaklaşık bir dakika sonra panodan temizlenir.

### Ham özel anahtarı kopyalayın veya dışa aktarın

Özel anahtarınıza sahip olan herkes profilinizi denetler ve anahtar kurtarılamaz ya da sıfırlanamaz. Şifreli yedeği kullanın veya ham anahtarı yalnızca güvenilir bir parola yöneticisinde tutun.

- **Özel anahtarı göster**, anahtarı bu ekranda gösterir. Kopyalamaz veya paylaşmaz.
- **Özel Anahtarı Kopyala**, anahtarı hassas olarak işaretlenmiş şekilde panoya kopyalar. White Noise, ekrandan ayrılsanız bile yaklaşık 60 saniye sonra onu temizler. Bu arada başka bir şey kopyalarsanız temizleme atlanır. Android bunu biraz geç çalıştırabilir; bu yüzden anahtarı hemen yapıştırın ve zamanlayıcıya güvenmeyin.
- **nsec dışa aktar**, **Özel Anahtarınızı Güvende Tutun**'u açar. Düz metin anahtarı seçtiğiniz bir uygulamaya göndermek için **Paylaş**'ı veya şifresiz düz metin dosyası olarak kaydetmek için **nsec dışa aktar**'ı seçin. Paylaşmak, anahtarı seçtiğiniz uygulamaya açığa çıkarır.

Aynı özel anahtarı, aynı genel anahtarla aynı kimlik olarak diğer Nostr uygulamalarına giriş yapmak için kullanabilirsiniz. Onu yalnızca tutmasına güvendiğiniz uygulamalara verin veya anahtarı onlara vermeden diğer uygulamalar adına imzalayan Amber gibi bir imzalayıcı uygulamasında tutun.

Profil Anahtarları **Amber ile giriş yapıldı** gösteriyorsa bu profilin özel anahtarını Amber tutar. Yedekleri Amber'da yönetin.

### Bir dışa aktarma durursa

- **Dışa aktarmanın süresi doldu**: Profil Anahtarları'na dönün ve yeniden başlayın. Hiçbir anahtar verisi yazılmadı.
- **Dosya Kaydedilemedi**: başka bir konum seçin ve yeniden deneyin.
- **Paylaşım açılamadı**: başka bir uygulama seçin veya anahtarı bunun yerine bir dosyaya kaydedin.

## Oturumu kapatın

Henüz yapmadıysanız önce özel anahtarınızı yedekleyin. **Ayarlar**'da veya Profil Anahtarları'nda **Hesap oturumu** altında **Oturumu kapat**'a dokunun. Oturumu kapatmak, kayıtlı girişle birlikte gruplar, mesaj geçmişi ve taslaklar dahil bu hesabın yerel verilerini cihazda tutar. Bu hesap için bildirimler durur ve oturumunuz kapalıyken geçici veriler temizlenir. Dönmek için hesap seçiciden yeniden giriş yapın.

Oturumu kapatma sayfasında, başlangıçta açık olan bir **Davet anahtarlarını rölelerden kaldır** anahtarı vardır. Açıkken oturumu kapatmak, yayımlanmış davet anahtarlarınızı rölelerden kaldırır; böylece yeniden giriş yapana kadar kimse sizi yeni gruplara davet edemez. Yayımlanmış kalmaları için kapatın.

Bazı davet anahtarlarının hâlâ rölelerde olabileceğini belirten bir bildirim, oturum kapatmanın röle temizliği tamamlanmadan bittiği anlamına gelir.

## Oturumu kapatın ve silin

> **Uyarı:** **Oturumu kapat & sil**, bu hesabın mesajlarını ve grup şifreleme verilerini kalıcı olarak siler, giriş anahtarını bu cihazdan kaldırır ve yayımlanmış davet anahtarlarını rölelerden kaldırır. Daha sonra aynı anahtarla yeniden giriş yapabilirsiniz. Geçmiş gruplar, mesajlar ve medya bu cihazdan sonsuza dek gider ve gruplara yeniden katılmak yeni davetler gerektirir.

1. Önce özel anahtarınızı yedekleyin ve yedeğin kaydedildiğini doğrulayın.
2. **Hesap oturumu** altında **Oturumu kapat & sil**'e dokunun ve **Neler silinir**'i gözden geçirin.
3. Devam etmek için **Oturumu kapat & sil**'e dokunun.
4. **Doğrulama** alanına WIPE yazın, ardından **Sil**'e dokunun.

Beklenen sonuç: ilerleme, gruplardan ayrılmaktan ve davet anahtarlarını kaldırmaktan yerel verileri silmeye kadar ilerler ve **Hesap bu cihazdan silindi** ile biter.

Sonuçta **Yerel veriler tamamen silinemedi** veya **Hesap silinemedi** görünüyorsa **Kapat**'a dokunmadan önce sonuç listesini okuyun ve bildirdiklerini not edin. Bir kurtarma eylemini yalnızca uygulama açıkça sunuyorsa kullanın. Ardından bu ayrıntılarla destekle iletişime geçin. Destek önerene kadar yeniden kurmayı, uygulama depolamasını temizlemeyi veya silmeyi yeniden başlatmayı bırakın; çünkü yıkıcı adımları tekrarlamak kalan durumu çözmeyi zorlaştırabilir.

## İlgili

- [Gizlilik ve güvenlik ayarları](/docs/using/privacy/android)

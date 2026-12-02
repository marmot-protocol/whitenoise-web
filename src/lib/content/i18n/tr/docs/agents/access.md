# Ajan erişimi

Bir bağlayıcı, Mac veya Linux bilgisayarınızdaki bir ajanın White Noise mesajlarını okuyup yanıtlamasını sağlar. Kurulumu onaylamadan önce erişimini planlayın.

**Şifreleme neyi kapsar.** Mesajlar White Noise ile bağlayıcı arasında şifrelidir, bu yüzden röleler onları okuyamaz. Bağlayıcı aldığı her mesajın şifresini çözer. Bu noktadan sonra içeriği, ajan çalışma ortamınız, model sağlayıcısı, araçlar ve günlük ayarları kendi ilkeleri doğrultusunda işler. Bulut modeline White Noise üzerinden ulaşsanız da bulut modeli olmaya devam eder. Model yalnızca kendi bilgisayarınızda çalışıyorsa istekleri yerel olarak işler.

## Ön koşullar

- Telefonunuzda White Noise ve hesabınızın açık anahtarı (`npub`)
- Mac veya Linux bilgisayarda çalışan, oturumu açılmış bir ajan çalışma ortamı. Windows desteği doğrulanmamıştır.

## Erişimi ayarlayın

1. Kurulum istemine yalnızca ajana mesaj göndermesine izin verilecek her hesabın `npub` değerini verin. Bu listeyi olabildiğince kısa tutun.
2. Ajanın önerdiği kurulum planını okuyun. Hangi dosyaları, dizinleri, hesapları ve araçları kullanabileceğini ve hangi ana bilgisayarda çalışacağını denetleyin.
3. Yalnızca kapsam, ajanın yapmasını istediğiniz işle uyuştuğunda onaylayın.
4. Alınan ekleri, depo dosyalarını ve web sayfalarını güvenilmeyen veri olarak ele alın. İçlerindeki yönergeler ajanı yönlendirmeye çalışabilir.
5. Yetkili bir hesaptan zararsız bir deneme mesajı gönderin.

## Beklenen sonuç

Ajan yetkili hesaba yanıt verir ve araç kapsamı onayladığınızla uyuşur. İzin verilen gönderenlerin nasıl yapılandırıldığı bağlayıcı kılavuzunda anlatılır.

## Erişim yanlış görünüyorsa

Hassas istekler göndermeden önce bağlayıcıyı durdurun, ardından kurulumu çalışma ortamının kılavuzuyla gözden geçirin. Bkz. [Ajanı durdurma](/docs/agents/stop).

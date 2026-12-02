# Bağlantı

**Sonuç:** White Noise yeniden rölelere ulaşır, böylece mesajlar gönderilebilir ve alınabilir.

Bağlantı sorunlarının çoğu cihazın ağından, bir VPN veya proxy'den ya da ulaşılamayan bir röleden kaynaklanır. Aşağıdaki adımlar bunların her birini denetler. Şifreleme, mesajlarınızı her ağda korur; ancak röle işletmecileri IP adresiniz gibi bağlantı ayrıntılarını yine de görebilir.

## Teşhis

1. Başka bir uygulamayı deneyerek cihazın internet erişimi olduğunu doğrulayın.
2. Bir ağın rölelere erişimi engelleyip engellemediğini görmek için ağ değiştirin, örneğin Wi-Fi'dan mobil veriye geçin.
3. Bir VPN veya proxy kullanıyorsanız, yalnızca sizin için güvenli olduğu durumlarda, açıkken ve kapalıyken test edin. Bazı VPN'ler röle bağlantılarını engeller, bazı ağlar ise yalnızca bir VPN üzerinden çalışır.
4. Davetler başarısız oluyorsa [röle ayarlarını](/docs/settings/relays) gözden geçirin. **Nerede paylaşırım** ve **Nerede alırım** ayarlarındaki değişiklikler, insanların size ulaşmasına yardımcı olur; mevcut sohbetler ise kendi rölelerini korur. Yalnızca hesap listenizi değiştirmek, mevcut bir grubun yolunu değiştirmez.
5. Kendi uyumlu Nostr rölenizi çalıştırmak, o sunucunun denetimini size verir. Diğer rölelerde tutulan kopyalar denetiminizin dışında kalır.
6. Bir ajan kullanıyorsanız bağlayıcının çalıştığından ve çalıştığı bilgisayarın ağa erişebildiğinden emin olun.

## Beklenen sonuç

Bağlantı düzeldikten sonra bekleyen mesajları denetleyin ve başarısız olarak işaretlenenleri yeniden deneyin. Teslimi alıcıyla doğrulayın; bkz. [Teslim sorunları](/docs/troubleshooting/delivery).

## Sorun sürerse

Sürümü, platformu, ağ türünü, VPN'in açık olup olmadığını ve ilgili röleleri bildirin. Röle adresleri hakkınızda bilgi ifşa edebilir; bu yüzden yalnızca rahat olduğunuz yerlerde paylaşın.

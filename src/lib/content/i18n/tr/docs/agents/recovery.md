# Ajanı kurtarma

Bir ajan yanıt vermeyi bıraktığında veya görevin ortasında başarısız olduğunda, bir eylem zaten gerçekleşmiş olabilir. Yeniden denemeden önce ne olduğunu öğrenin.

**Yeniden denemeden önce.** Bir isteği tekrarlamak, ikinci bir commit, mesaj veya satın alma gibi etkilerini de tekrarlayabilir. Önce ilk denemenin sonucunu doğrulayın.

## Sorunu bulun

1. Gönderdiğiniz isteğin tam metnini, zamanı ve ajanın ya da bağlayıcının gösterdiği hataları kaydedin.
2. White Noise durumunu ajan etkinliğinden ayırın. Telefonunuzda gönderildi görünen bir mesaj yerel durumu gösterir; bağlayıcının onu aldığını göstermez.
3. Bilgisayarda ajan çalışma ortamının çalıştığını ve oturumunun hâlâ açık olduğunu denetleyin.
4. Hermes veya OpenClaw kullanıyorsanız, kurulumdan veya değişikliklerden sonra ağ geçidinin kılavuzda anlatıldığı gibi yeniden başlatıldığını doğrulayın.
5. Dış etkileri doğrudan denetleyin: ajanın kullandığı proje dosyaları, depo veya hizmet.
6. Ağınızı denetleyin. Bir röle, VPN veya sağlayıcı trafiği engelleyebilir ya da geciktirebilir.

## Güvenle yeniden deneyin

1. Nelerin tamamlandığını ve nelerin tamamlanmadığını not edin.
2. Zararsız bir deneme mesajı gönderin ve yanıt bekleyin. Bkz. [Ajan yönlendirmesi](/docs/agents/routing).
3. Yalnızca kalan adımları isteyin ve zaten yapılanları belirtin.

## Beklenen sonuç

Ajan deneme mesajını yanıtlar ve kalan iş yinelenen etkiler olmadan tamamlanır.

## Üst düzeye taşıyın

Bağlayıcı hâlâ başarısız oluyorsa, MDK deposundaki çalışma ortamı kılavuzunun sorun giderme bölümünü izleyin. İlk adım olarak yeniden kurmaktan veya durumu temizlemekten kaçının. Sorunu, kaydettiğiniz hatalarla ve özel içerikleri çıkararak bildirin.

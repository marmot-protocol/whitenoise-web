# Durum ve hatalar

Bir Marmot istemcisi, sohbetlerin yeniden başlatmadan sonra sürebilmesi için yerel durumu depolar. Bu durum, istemcinizin mesajların şifresini çözmek ve göndermek için gereken MLS grup verilerini içerir; bu yüzden bir şey bozulduğunda dikkatli davranın.

## Yerel durum ne demektir

- Kimlik anahtarı hesabı tanımlar. Tek başına mesaj geçmişini veya MLS grup durumunu geri getiremez.
- Depolamayı temizlemek veya yeniden kurmak, sohbetleri o cihazdan kalıcı olarak silebilir. İkisini de ilk sorun giderme adımlarının dışında tutun.
- Grup değişiklikleri sırasız ulaşabilir. Durumunuzun diğer üyelerle tutarlı kalması için bunları kitaplığın grup ve mesaj işlemleriyle işleyin.

## Durumu ayrı izleyin

Yerel gönderme durumunu ve alıcı durumunu iki ayrı şey olarak gösterin. Bir röle bir olayı kabul ettiğinde, bu yalnızca istemcinizin onu yayımladığını gösterir. Alıcının onu aldığını, şifresini çözdüğünü veya okuduğunu göstermez. Anlık bildirimler işletim sistemi iznine ve arka plan koşullarına bağlıdır, bu yüzden onlar da teslimatı kanıtlayamaz.

## Bir hatayı teşhis etmek

1. Herhangi bir şeyi değiştirmeden önce tam isteği, hata metnini ve kitaplığın sürümünü ve commit’ini kaydedin.
2. Hangi katmanın başarısız olduğunu belirleyin: kimlik, davet, grup işleme, depolama veya taşıma.
3. Taşıma hatalarında rölelere ulaşılıp ulaşılamadığını denetleyin. Röleler, VPN’ler ve ağ sağlayıcıları trafiği engelleyebilir.
4. Bir mesaj veya grup değişikliği gibi bir şeyin ağa ulaşıp ulaşmadığından emin değilseniz önce bunu doğrulayın. Röleleri denetleyin veya alıcıya sorun.
5. Yalnızca önceki denemenin başarısız olduğunu doğruladıktan sonra yeniden deneyin. Körlemesine yinelenen gönderimler tekrarlanan mesajlara veya çakışan grup değişikliklerine yol açabilir.

## Günlükler ve ekran görüntüleri

Günlükler başkalarının tanımlayıcılarını ve içeriğini barındırabilir. Bir günlüğü paylaşmadan önce karşı tarafların anahtarlarını, grup ve mesaj tanımlayıcılarını ve mesaj metnini silin. Özel anahtarları asla eklemeyin.

## Üst düzeye taşıma

Durum hâlâ tutarsız görünüyorsa, kaydettiğiniz ayrıntılarla kitaplık deposunda bir sorun açın. Herhangi bir yerel veriyi silmeden önce bakımcılara sorun.

# Marmot Protokolü

## Başlarken

White Noise, uçtan uca şifreli grup mesajlaşması için Marmot’u kullanır. İstemciler hesapları Nostr açık anahtarlarıyla tanımlar, grup şifrelemesini Messaging Layer Security (MLS) ile yönetir ve mesajları şu anda Nostr röleleri üzerinden iletir.

Belirtim, istemcilerin uyması gereken biçimleri, doğrulama kurallarını ve davranışı tanımlar.

[Belirtimin tamamını GitHub’da okuyun](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## Kimlik

Marmot, hesapları tanımlamak için Nostr açık anahtarlarını kullanır. Bir grup ayrıca, MLS üyelikleri için ayrı anahtarları olan, gruba katılan cihazları da takip eder.

Bu ayrım, protokolün bir cihazı bir hesapla ilişkilendirirken cihazın belirli bir gruptaki rolünü doğrulamasını sağlar. İstemciler, hesabın cihazın üyelik anahtarını yetkilendirdiğini denetler.

[GitHub’daki kimlik belirtimi](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## Gruplar ve şifreleme

Messaging Layer Security (MLS), grubun şifreleme durumunu yönetir. Katılma, ayrılma ve mesaj gönderme, üyelerin değişiklikleri tutarlı biçimde işleyebilmesi için üzerinde anlaşılmış kurallara uyar.

Marmot, MLS çevresindeki adımları tanımlar: grup oluşturma, üye davet etme, gelen mesajları işleme ve üyelik değişikliklerini uygulama. Bu kurallar, güncellemeler farklı sırayla ulaşsa bile farklı istemcilerin grubun durumu konusunda anlaşmasına yardımcı olur.

[GitHub’daki grup akışları ve şifreleme](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## Mesaj iletimi

İstemciler şu anda şifreli mesajları taşımak için Nostr rölelerini kullanır. Marmot, taşıma katmanının tek bir sunucuya bağlı kalmak yerine birden çok uç nokta üzerinden iletimi desteklemesini şart koşar.

İletim katmanı, istemcilerin mesajları nereye yayımladığını ve alıcıların bunları nasıl getirdiğini tanımlar. Şifreli veriyi taşır; grup üyeliği ve şifreleme, onun üzerindeki protokol tarafından yönetilir. Bu sorumlulukları ayrı tutmak, hesap kimliklerini değiştirmeden başka taşıma yöntemlerinin tanımlanmasına olanak verir.

[GitHub’daki mesaj taşıma belirtimleri](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)

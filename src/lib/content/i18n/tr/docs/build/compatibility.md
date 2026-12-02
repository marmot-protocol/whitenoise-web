# İstemci uyumluluğu

İki Marmot istemcisi, kimlikleri, davetleri ve grup değişikliklerini aynı şekilde işlediklerinde birlikte çalışabilir. Bu kuralları belirtim tanımlar, kitaplıklar da uygular. Her kitaplık veya uygulama sürümü belirtimin farklı bir bölümünü kapsayabilir.

## Uyumluluk iddia etmeden önce

1. Denediğiniz belirtimin, kitaplığın ve uygulamanın tam commit veya sürümlerini not edin.
2. Kimliği denetleyin. Hesaplar Nostr açık anahtarlarını kullanır ve her istemci, hesabın her cihazın MLS üyelik anahtarını yetkilendirdiğini doğrulamalıdır.
3. Davetleri denetleyin. Her istemciden anahtar malzemesi yayımlayın, bir davet gönderin ve bir davet kabul edin.
4. Grup değişikliklerini denetleyin. Üye ekleyin ve çıkarın, sırasız ulaşan güncellemeleri işleyin.
5. İletimi birden fazla röle üzerinden denetleyin. Marmot’un taşıma katmanı tek bir sunucuya bağlı olmamalıdır.
6. Her iki taraftan zararsız bir deneme mesajı gönderin. Her adımı, yerel gönderme durumuna göre değil, alıcının gördüğüne göre değerlendirin.

## Beklenen sonuç

Hangi akışların hangi sürümler arasında çalıştığına dair yazılı bir kayıt elde edersiniz. Uyumluluğu yalnızca bu akışlar ve sürümler için iddia edin.

## Bilinen sınırlar

- Bağlı cihaz desteği hâlâ geliştirilmektedir. Aynı kimliği başka bir cihaza aktarmak geçmişi veya şifreleme durumunu eşitlemez.

## Üst düzeye taşıma

Grup durumu iki istemcide farklıysa, her iki istemcinin sürümlerini ve hatalarını kaydedin. Ardından bunu, yeniden üretme adımlarıyla birlikte belirtim veya kitaplık projesine bildirin.

# Ajan yönlendirmesi

Bir ajandan dosyaları değiştirmesini veya sizin adınıza işlem yapmasını istemeden önce, mesajlarınızın nereye gittiğini doğrulayın. Yanlış bir proje dizini veya hesap, işi yanlış yere gönderebilir.

## Ön koşullar

- Hesabınız için kurulmuş ve onaylanmış bir bağlayıcı
- White Noise’ta Yeni mesaj üzerinden eklenmiş ajanın açık anahtarı

## Yolu denetleyin

1. Kurulum sırasında yetkilendirdiğiniz hesaptan ajanla olan sohbeti açın.
2. Çalışma konumunu seçin. Codex ile dizin yolunu içeren bir mesaj gönderin, örneğin `/path/to/project`. Claude Code ile ana klasörünüzün altında güvendiğiniz bir proje dizini seçin. OpenCode ile kullanmasını istediğiniz proje dizinini seçin. Diğer çalışma ortamları kendi kılavuzlarını izler.
3. Mesajların iki yönde de ulaştığını sınamak için zararsız bir istek gönderin. Örneğin hangi çalışma ortamını ve dizini kullandığını sorun. Claude Code kurulumu yalnızca metin içeren bir deneme mesajı ister.
4. Yanıtı beklediklerinizle karşılaştırın: çalışma ortamı, bilgisayar, sohbet ve proje.
5. Dizini, sohbeti, hesabı veya bağlayıcı ayarlarını değiştirdikten sonra denetimi yineleyin.

## Beklenen sonuç

Ajan aynı sohbette yanıt verir ve seçtiğiniz çalışma ortamını ve projeyi bildirir.

## Yol yanlışsa

- Yol düzelene kadar görev istekleri göndermeyi bırakın.
- Her sohbeti ve projeyi ayrı tutun. Başka bir grubun ortamını geçici çözüm olarak yeniden kullanmak, o grubun dosyalarını veya bağlamını yanlış kişilere açabilir.
- Kurulumu MDK deposundaki çalışma ortamı kılavuzuyla yeniden denetleyin.
- Yanıtlar hiç gelmiyorsa [Ajanı kurtarma](/docs/agents/recovery) bölümünü izleyin.

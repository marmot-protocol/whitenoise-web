# Derleme hızlı başlangıcı

Bu hızlı başlangıç size Marmot Development Kit’in (MDK) sabitlenmiş bir kopyasını verir ve küçük bir yerel test grubu çalıştırır. Bir istemci geliştirmeye başlamadan önce araç zincirinizin motorun bir bölümünü derleyip test edebildiğini doğrular.

## Ön koşullar

- git
- Rust 1.97.1, sabitlenmiş commit’teki araç zinciri dosyasında belirlenen sürüm

## Adımlar

1. MDK’yı klonlayın ve sabitlenmiş commit’e geçin:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. Odaklı depolama testlerini çalıştırın:

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

`--locked` bayrağı, Cargo’nun depoya kaydedilmiş kilit dosyasındaki bağımlılık sürümlerini kullanmasını sağlar.

## Beklenen sonuç

Bu commit’te komut 3 test çalıştırdı ve 0'ı başarısız oldu. Bu sonuç, motorun küçük bir depolama testi grubunu kapsar ve başka bir şeyi kapsamaz. Tam test paketini, ağ iletimini veya herhangi bir cihazı doğrulamaz.

## Başarısız olursa

1. `git rev-parse HEAD` komutunu çalıştırın ve yukarıda gösterilen tam commit’i yazdırdığını denetleyin.
2. `rustc --version` komutunu çalıştırın ve sonucu 1.97.1 ile karşılaştırın.
3. Komutun eksiksiz çıktısını düzenlemeden kaydedin.
4. MDK deposunda bir sorun açın. Commit’i, Rust sürümünüzü, işletim sisteminizi ve çıktıyı ekleyin. Göndermeden önce nelerin çıkarılacağı Katkıda bulunun sayfasında listelenir.

## Sonraki adımlar

Bir uygulama için `marmot-app` ile başlayın. Dil bağlamaları `marmot-uniffi` içindedir. Marmot ile geliştirin sayfasındaki istemci akışını okuyun, ardından ilk şifreli mesajınızı göndermek için İki kişilik bir sohbet geliştirin bölümünü izleyin.

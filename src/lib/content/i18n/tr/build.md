# Marmot ile geliştirin

## Başlarken

Marmot protokoldür. Başlangıç noktanız bir Marmot kitaplığıdır; hesaplar, sohbetler ve mesajlar için arayüzü ise uygulamanız sağlar.

Marmot Development Kit (MDK), White Noise’ın kullandığı Rust kitaplığıdır. Marmot’un araştırma ve geliştirme çalışmalarının çoğu MDK’ya gider.

Marmot kitaplıkları başka dillerde de bulunur:

- TypeScript: [marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin: [marmot-kmp](https://github.com/vitorpamplona/marmot-kmp), Amethyst’ten ayrıştırılmıştır
- C#: [Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine), Scramble uygulamasının kullandığı motor
- Odin: [mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp: [cl-marmot](https://github.com/modus-lisp/cl-marmot)

Aşağıdaki depolar, öğrenebileceğiniz kitaplıkları ve mevcut uygulamaları içerir.

## Marmot’u seçmek

Marmot, insanların veya ajanların uçtan uca şifreli gruplarda konuştuğu, Nostr anahtarlarıyla kimliklerini belirttiği ve herkesin çalıştırabileceği rölelerle mesaj alışverişi yaptığı uygulamalara uygundur.

Elde edecekleriniz:

- White Noise’ın Android ve iOS’ta kullandığı, Swift ve Kotlin bağlamaları (MarmotKit) ile bir C arayüzü olan bir Rust motoru.
- Üye ekleme ve çıkarma dahil, Messaging Layer Security (MLS) tabanlı grup şifrelemesi.
- Telefon numarası veya e-posta adresi olmadan, Nostr anahtarlarından oluşan hesap kimliği.
- MIT lisanslı kaynak kodu.

Uygulamanızın sorumlu olduğu konular:

- Her hesabın özel anahtarını ve yerel veritabanını güvende tutmak. İkisinden birinin kaybı, hesabın veya o cihazdaki sohbet geçmişinin kaybı anlamına gelebilir.
- Röleleri seçmek. Her katılımcının, diğerlerinin davetleri ve mesajları yayımladığı rölelere ulaşabilmesi gerekir.
- İnsanlara rölelerin ne görebildiğini söylemek: şifreli mesajlar, zamanlama ve bağlantı bilgileri.

Mesaj içeriğini bir sunucunun okumasına, aramasına veya denetlemesine ya da telefon numarasıyla kişi bulmaya ihtiyacınız varsa başka bir yaklaşım daha uygun olabilir.

Uygulamanızda zaten doğrudan mesajlar varsa, pilot süresince bu akışı koruyun ve Marmot’u gruplar için onunla birlikte deneyin.

Bir hesabın daveti kabul edip geçici bir yerel Nostr rölesi üzerinden şifreli bir mesaj aldığını görmek için [iki kişilik bir sohbet geliştirin](/docs/build/first-chat). Eğitim ayrıca, yeniden başlatmadan sonra grubun ve mesajın hâlâ orada olduğunu denetler.

## MDK

Marmot Development Kit, mesajlaşma istemcileri geliştirmek için bir Rust çalışma alanıdır. Bir uygulama çalışma ortamı, hesap ve grup yönetimi, şifreli depolama ve ağ taşıması içerir.

Bir uygulama için `marmot-app` ile başlayın. Dil bağlamalarına `marmot-uniffi` üzerinden ulaşılır. Daha fazla denetime ihtiyaç duyduğunuzda kullanabileceğiniz alt düzey kitaplıklar da vardır.

Çalışma alanını keşfetmek için araç zinciri dosyasında belirtilen Rust sürümünü kurun, ardından şunu çalıştırın:

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[GitHub’daki tam MDK belgeleri](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts, TypeScript projeleri için istemci, grup, depolama ve ağ arayüzleri sunar.

```sh
npm install @internet-privacy/marmot-ts
```

Kitaplık alfa aşamasındadır; bakımcıları üretimde kullanılmamasını önerir.

[GitHub’daki tam TypeScript belgeleri](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## İstemci akışı

Temel bir mesajlaşma istemcisinin şunları yapması gerekir:

1. Bir hesap kimliği oluşturmak veya yüklemek.
2. Başkalarının kendisini davet edebilmesi için gereken anahtar verilerini yayımlamak.
3. Bir grup oluşturmak veya bir daveti kabul etmek.
4. Grup üzerinden şifreli mesajlar göndermek ve almak.
5. Sohbetlerin yeniden başlatmadan sonra sürebilmesi için yerel durumu depolamak.

Bu akışı uygulamak için MDK’nın grup ve mesaj işlemlerini kullanın.

## Protokol temelleri

Marmot, hesap kimliği için Nostr açık anahtarlarını, bir grup içindeki şifrelemeyi yönetmek için ise Messaging Layer Security’yi (MLS) kullanır. İstemciler şifreli mesajları genellikle Nostr röleleri üzerinden iletir.

Uyumlu istemcilerin kimliklerin, davetlerin ve grup değişikliklerinin nasıl işleneceği konusunda anlaşması gerekir. Bu kuralları belirtim tanımlar; MDK bunları uygulamanız için uygular.

[GitHub’daki tam protokol belirtimi](https://github.com/marmot-protocol/marmot/blob/master/README.md)

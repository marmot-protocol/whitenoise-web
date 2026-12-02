# Gizlilik Politikası

**Son Güncelleme: 13 Ekim 2026**

---

## 1. Genel Bakış

Bu Gizlilik Politikası, Internet Privacy Foundation’ın (“IPF”, “biz”, “bizi”, “bizim”) White Noise (“Hizmet”) ile bağlantılı olarak bilgileri nasıl topladığını, kullandığını ve ifşa ettiğini açıklar.

White Noise, Marmot Protokolü’ne bir arayüz olarak çalışır; Marmot, Nostr üzerine kurulu, uçtan uca şifreli bir özel mesajlaşma protokolüdür. Genel amaçlı Nostr istemcilerinden farklı olarak White Noise özellikle özel, şifreli grup mesajlaşması için tasarlanmıştır. Hizmet üzerinden gönderilen mesajlar Messaging Layer Security (MLS) protokolü kullanılarak şifrelenir ve IPF veya röle operatörleri tarafından okunamaz.

Bu Gizlilik Politikası yalnızca IPF’nin kontrol ettiği altyapı üzerinden işlenen bilgiler için geçerlidir. Geçerli veri koruma hukuku bakımından, aksi belirtilmedikçe Internet Privacy Foundation, IPF’nin kontrol ettiği altyapı üzerinden işlenen bilgiler için veri sorumlusu olarak hareket eder. IPF, Wyoming eyaletinde kurulu kâr amacı gütmeyen bir şirkettir.

---

## 2. Tanımlar

**“Uçtan uca şifreleme”**, mesajların gönderenin cihazında şifrelendiği ve yalnızca amaçlanan alıcılar tarafından çözülebildiği kriptografik süreç anlamına gelir. IPF, Hizmet üzerinden iletilen şifreli mesajların içeriğini okuyamaz.

**“Harici olarak barındırılan içerik”**, bir Nostr olayında başvurulan ve üçüncü taraf altyapıda depolanan her türlü medya anlamına gelir.

**“IPF’nin kontrol ettiği altyapı”**, IPF’nin sahip olduğu veya kontrol ettiği White Noise uygulamaları, web siteleri, API’ler, röleler, medya depolama ve diğer sistemler anlamına gelir.

**“Marmot Protokolü”**, Nostr üzerine kurulu ve Hizmet tarafından özel iletişim için kullanılan, MLS tabanlı şifreli grup mesajlaşma protokolü anlamına gelir.

**“MLS”**, uçtan uca şifreli grup mesajlaşması için bir IETF standardı olan Messaging Layer Security protokolü (RFC 9420) anlamına gelir. MLS, ileriye dönük gizlilik (forward secrecy) ve ele geçirme sonrası güvenlik (post-compromise security) sağlar; yani mevcut anahtarların ele geçirilmesi geçmiş mesajları açığa çıkarmaz ve gelecekteki mesajların açığa çıkmasını sınırlar.

**“Nostr”**, kullanıcıların kriptografik anahtar çiftleri ve imzalı mesajlar kullanarak içerik yayımlamasını, almasını ve doğrulamasını sağlayan, “Notes and Other Stuff Transmitted by Relays” olarak bilinen merkeziyetsiz protokol anlamına gelir.

**“Nostr olayı”**, Nostr protokolü kullanılarak yayımlanan, kriptografik olarak imzalanmış bir veri nesnesi anlamına gelir. Bir Nostr olayı bir açık anahtar, zaman damgası, olay türü, içerik, etiketler, meta veri ve dijital imza içerebilir. Yayımlandıktan sonra Nostr olayları, IPF’nin sahip olmadığı veya kontrol etmediği röleler dahil, birden çok bağımsız rölede depolanabilir veya çoğaltılabilir.

**“Nostr anahtar çifti”**, Nostr olaylarını oluşturmak, imzalamak ve doğrulamak için kullanılan kriptografik açık/özel anahtar çifti anlamına gelir. Açık anahtar, Nostr protokolü genelinde bir kullanıcı tanımlayıcısı olarak işlev görür; özel anahtar ise olayları imzalamak ve yazarlığı kanıtlamak için gereklidir.

**“Röle”**, Nostr olaylarını almak, depolamak, dizinlemek veya yeniden dağıtmak için Nostr protokolünü uygulayan bir sunucu anlamına gelir. Bazı röleler IPF tarafından işletilir; diğerleri bağımsız üçüncü taraflarca işletilir.

**“Kullanıcı içeriği”**, bir kullanıcı tarafından Hizmet aracılığıyla gönderilen, yayımlanan veya başka şekilde erişime sunulan her türlü Nostr olayı, şifreli mesaj, medya, meta veri, profil bilgisi veya diğer materyal anlamına gelir.

**“Kullanım ve telemetri”**, Bölüm 6’da açıklanan ürün analitiği ve telemetrinin isteğe bağlı paylaşımı anlamına gelir. Varsayılan olarak kapalıdır ve uygulamadaki tek bir seçimle denetlenir.

**“Grup tanılama günlüğü”**, protokol düzeyindeki grup ve mesaj işlemlerini kaydeden, teslimat veya grup durumu sorunlarını araştırmak için kullanılan isteğe bağlı yerel bir tanılama dosyası anlamına gelir. Grup tanılama günlüğü varsayılan olarak kapalıdır, ayrı bir rızaya sahiptir ve Bölüm 7’de açıklanır.

---

## 3. Saklayıcı Olmayan Tasarım

White Noise, saklayıcı olmayan (non-custodial) bir uygulama olarak tasarlanmıştır. IPF Nostr özel anahtarınızı saklamaz ve sizin adınıza geleneksel bir hesap tutmaz. Hizmetle etkileşimleriniz, açık anahtarınızla ve yayımladığınız veya aldığınız Nostr olaylarıyla ilişkilendirilir.

Nostr özel anahtarınız cihazınızda yerel olarak oluşturulur ve saklanır. Özel anahtarınızı yedeklemek ve korumaktan siz sorumlusunuz. Özel anahtarınıza erişimi kaybederseniz IPF onu kurtaramaz.

Tüm grup mesajları Marmot Protokolü kullanılarak uçtan uca şifrelenir. IPF mesajlarınızın içeriğini okuyamaz.

---

## 4. Uygulama Nasıl Çalışır

White Noise cihazınızda yerel olarak çalışır. Özel anahtarlarınız cihazınızdan asla çıkmaz ve tüm mesaj şifreleme ve şifre çözme işlemleri cihaz üzerinde gerçekleşir. Uygulama şu harici sistemlerle iletişim kurar:

**Nostr röleleri.** Uygulama bir dizi varsayılan röleyle birlikte gelir ancak bunları istediğiniz zaman ekleyebilir, kaldırabilir veya değiştirebilirsiniz. Röleler Nostr olaylarını depolar ve iletir. IPF, yalnızca White Noise’ın çalışması için gereken olay türlerini kabul eden röleler işletir. Diğer röleler bağımsız üçüncü taraflarca işletilir. IPF tarafından işletilen rölelere yayımlanan herkese açık olaylara herkes erişebilir; özel iletişimler şifreli olaylar olarak depolanır ve iletilir. Bir röleye bağlandığınızda, operatörü, IPF tarafından işletilen röleler için IPF dahil, IP adresinizi, bağlantı bilgilerinizi, olay meta verilerini ve yayımladığınız veya aldığınız herkese açık olayları ya da şifreli olayları gözlemleyebilir. Mesaj içeriği uçtan uca şifrelidir ve röle operatörleri tarafından okunamaz. Ayrıca grup mesajı olayları, kimlik anahtar çiftiniz yerine geçici Nostr anahtar çiftleri kullanılarak yayımlanır; bu, kimlik açık anahtarınızla doğrudan bağlantıyı azaltır ancak bağlantı meta verilerinden elde edilebilecek bilgileri ortadan kaldırmaz.

**Blossom sunucuları.** Uygulama, medya dosyalarını (görseller ve ekler gibi) barındırmak için Blossom sunucularını kullanır. Kendi Blossom sunucunuzu yapılandırabilir veya herkese açık herhangi birini kullanabilirsiniz. IPF hiçbir Blossom sunucusu işletmez. Medya yüklediğinizde veya aldığınızda Blossom sunucusu operatörü IP adresinizi gözlemleyebilir.

Medya dosyaları gizlilik bakımından iki kategoriye ayrılır. Profil resimleri ve diğer herkese açık profil medyası, Nostr ağında herkese açık görünmesi amaçlandığından şifrelenmeden yüklenir. Şifreli grup sohbetlerinde paylaşılan medya, yüklenmeden önce uçtan uca şifrelenir — bu dosyaları depolayan Blossom sunucusu operatörleri yalnızca şifreli metni görür ve içeriği görüntüleme olanağına sahip değildir.

**Transponder (anlık bildirimler).** Anlık bildirimleri etkinleştirirseniz uygulama, IPF tarafından işletilen bir bildirim rölesi hizmeti olan Transponder’a bağlanır. Transponder, şifreli bildirim olaylarını cihazınıza yönlendirir. Bildirim istekleri geçici Nostr anahtar çiftleri kullanılarak gönderilir; yani IPF bir bildirim isteğini kimlik açık anahtarınıza bağlayamaz. IPF, teslimat için gereken altta yatan Apple veya Google anlık bildirim belirtecini elde etmek üzere bildirim belirteçlerinin şifresini çözebilir, ancak bu belirteci Nostr kimliğinizle ilişkilendirmenin hiçbir yolu yoktur. Bildirimlerin içeriği şifrelidir ve IPF tarafından okunamaz.

**Kullanım ve telemetri (yalnızca isteğe bağlı).** Kullanım ve telemetri paylaşımı varsayılan olarak kapalıdır ve uygulamada açıkça onay vermeniz gerekir. Açarsanız uygulama, IPF’nin işlettiği sunuculara iki bağımsız akış gönderir: IPF tarafından barındırılan bir Aptabase örneğine (`aptabase.ipf.dev`) ürün analitiği ve IPF tarafından barındırılan bir OpenTelemetry toplayıcısına (`otlp.ipf.dev`) telemetri. IPF bu amaçla üçüncü taraf analitik, atıf veya reklam hizmeti kullanmaz; uygulama reklam tanımlayıcısı ve çökme raporlama SDK’sı içermez. Ürün analitiği önceden tanımlanmış olayları ve gruplandırılmış değerleri kullanır. Telemetri toplu performans ölçümlerini bildirir ve sıfırlanabilir bir kurulum tanımlayıcısını, uygulama ve cihaz bilgilerini ve röle adreslerini içerir. Hiçbir akış mesaj içeriğini, kişileri, hesap veya grup tanımlayıcılarını, açık anahtarları, dosya adlarını ya da arama terimlerini içermez. Paylaşımı istediğiniz zaman uygulama ayarlarından kapatabilirsiniz. Bölüm 6, tam olarak nelerin toplandığını, sunucularımızın neleri gözlemlediğini ve bunların ne kadar süre saklandığını açıklar.

**Grup tanılama günlükleri (yalnızca isteğe bağlı).** Grup tanılama günlüğü varsayılan olarak kapalıdır ve kullanım ve telemetriden ayrı bir seçimdir. iOS’ta **Grup tanılama günlüklerini paylaş**, cihazdaki her profil için, yerel olarak zaten depolanmış uygun günlükler dahil, günlükleri kaydeder ve otomatik olarak yükler. Android’de **Grup tanılama günlüklerini paylaş**, tanılama dosyalarını yerel olarak kaydeder ve uygun dosyaları otomatik olarak yükler; paylaşımı etkinleştirmeden önce ek bir onay istenir. Her ikisi de günlükleri IPF’nin Goggles hizmetine gönderir; otomatik paylaşım her dosya için onay gerektirmez. Diğer istemciler yerel kayıt ve ayrı bir elle dışa aktarma sunabilir; istemcinizde gösterilen denetimleri ve bilgilendirmeyi izleyin. Grup tanılama günlükleri kullanım ve telemetriden daha hassastır: grup ve mesaj tanımlayıcılarını ve ilgili röle adreslerini kaydeder, ancak mesaj içeriğini veya anahtar malzemesini asla kaydetmez. Bölüm 7 bunu ayrıntılı olarak açıklar.

**Engelleme.** White Noise, engellediğiniz kullanıcıların mesajlarını ve davetlerini gizler ve engellenen kullanıcıya bildirim gitmez. Engellemeleriniz Nostr sessize alma listenizde şifreli girdiler olarak depolanır ve rölelerinize yayımlanır; böylece röleler ve diğer kullanıcılar bir sessize alma listeniz olduğunu görebilir ancak listede kimlerin olduğunu göremez. Diğer Nostr uygulamaları tarafından herkese açık eklenen girdiler herkese açık kalır. Engelleme, bu kullanıcıların rölelere olay yayımlamasını veya sizinle başka bir kimlik ya da uygulama üzerinden iletişim kurmasını engellemez. Engelleme tek başına IPF’ye hiçbir şey göndermez.

**Grup moderasyonu.** Gerekçeleri ve tanımlayıcıları dahil grup içi mesaj bildirimleri şifreli grubun içinde kalır ve tüm grup üyeleri tarafından görülebilir. Bu bildirimler üzerinde yalnızca grup yöneticileri, grup moderasyon denetimleri aracılığıyla işlem yapabilir. IPF grup içi bildirimleri veya bildirilen mesajların içeriğini okuyamaz. Yönetici bir mesajı sildiğinde mesaj, silme işlemini uygulayan istemcilerde gizlenir. Şifreli olay rölelerde kalır ve alıcıların elinde tuttuğu kopyaların silineceği garanti edilmez.

**White Noise’a bildirimler.** Doğrudan bir sohbette Bildir’i seçtiğinizde, bir grupta bildirim yaparken “White Noise’a gönder” seçeneğini açık tuttuğunuzda veya Engelle ve Bildir’i seçtiğinizde White Noise, IPF’ye bir moderasyon bildirimi gönderir. Bildirim IPF’ye uçtan uca şifrelidir ve hesabınızla oturum açmayan bir bağlantı üzerinden IPF tarafından işletilen rölelere yayımlanır. Bölüm 5, bir bildirimin neleri içerdiğini listeler. IPF bildirimleri yalnızca kötüye kullanımı incelemek ve Hizmet Şartları’nı uygulamak için kullanır.

**Android’de dikte ve sesli okuma.** Dikte isteğe bağlıdır. Seçtiğiniz Android konuşma tanıma hizmeti mikrofon sesini alır ve yazıya dökmek için, sağlayıcısının politikası uyarınca sağlayıcısına gönderebilir. White Noise, harici tanıma etkinleştirilmeden önce bir bilgilendirme gösterir ve dönen metni taslağınıza ekler; otomatik gönderme ayrı bir açık seçenektir. Android sesli okuma, yüklü çevrimdışı sesleri kullanır ve ağ bağlantısı gerektirdiği işaretlenmiş sesleri seçmez. Bu isteğe bağlı özellikler, kullanım analitiğinden ve tanılama günlüğü paylaşımından ayrıdır.

**Bağladığınız yapay zeka ajanları (isteğe bağlı).** White Noise herhangi bir yapay zeka (AI) modelini, yapay zeka ajanını veya yapay zeka özelliğini içermez, işletmez veya sağlamaz ve IPF mesajlarınızı ya da diğer içeriğinizi hiçbir yapay zeka hizmetine göndermez. White Noise, kendi bilgisayarınızda çalışan gibi zaten kullandığınız bir ajanı veya ajan çatısını bağlamak için kopyalayabileceğiniz kurulum yönergeleri veya bir istem sunabilir. Kopyalanan istemdeki tek kişisel bilgi açık anahtarınızdır (npub) ve White Noise ajana veya herhangi bir yapay zeka sağlayıcısına hiçbir şey göndermez. Bağlanan bir ajan, diğer üyeler gibi bir sohbete katılır: ajanın bulunduğu sohbetlerdeki mesajların şifresi, kurduğunuz bağlayıcı tarafından çözülür ve o ajana veya çatıya iletilir; o da bunları kullandığı yapay zeka sağlayıcısına gönderebilir. Bu ajanlar, çatılar ve yapay zeka sağlayıcıları IPF tarafından işletilmez ve bilgilerinizi kendi şartları ve gizlilik politikaları uyarınca ele alır. IPF, onlarla alışverişini yaptığınız hiçbir şeyi almaz, incelemez veya saklamaz. Başka bir üye, üyesi olduğunuz bir gruba bir ajan eklerse, o gruptaki mesajlar o ajanla aynı şekilde paylaşılır.

**Giphy (GIF arama, mevcut olduğunda).** GIF seçiciyi kullanırsanız uygulama, IPF’nin işletmediği üçüncü taraf bir hizmet olan Giphy’yi sorgular. Arama terimleriniz ve IP adresiniz Giphy tarafından görülebilir ve Giphy’nin kendi gizlilik politikası uyarınca ele alınır. Gönderdiğiniz bir GIF, diğer medya gibi şifreli sohbetinizin içinde iletilir.

**iOS’ta web görseli arama.** Bir profil veya grup resmi için web görseli aramayı kullandığınızda arama terimleriniz DuckDuckGo’ya gönderilir. Profil resmi seçicisinde aramalar, kısa bir duraklamanın ardından siz yazarken çalışır; grup resmi seçicisi, bir sorgu gönderdiğinizde arar. Sonuç küçük resimlerini, önizlemeleri veya seçilen bir görseli yüklemek de bu görselleri barındıran sağlayıcılarla iletişim kurar. DuckDuckGo ve iletişim kurulan görsel sağlayıcıları IP adresinizi görebilir ve istekleri kendi gizlilik politikaları uyarınca ele alır. Doğrudan bir görsel URL’sini yüklemek de onun barındırıcısıyla iletişim kurar. Bu istekler, kullanım ve telemetri rızasından ve tanılama günlüğü paylaşımından ayrıdır.

**iOS’ta Apple Pay bağışları.** iOS uygulamasında bağış yapmayı seçerseniz Apple Pay ödemeyi yetkilendirmeniz için sunar ve Stripe bunu IPF adına işler. Bu bağış akışı isteğe bağlıdır ve mesajlaşma için White Noise’ı kullanmaktan ayrıdır. Bölüm 5, söz konusu bağışçı bilgilerini açıklar.

IPF mesajlarınızı okuyamaz. Grup tanılama günlüklerini paylaşırsanız IPF, Bölüm 7’de açıklanan sınırlı grup ve mesaj meta verilerini görebilir, ancak mesajlarınızın içeriğini veya grup üyeliğini ad ya da açık anahtar olarak göremez. Nostr kişi listenizin Nostr ağında herkese açık bir olay olduğunu ve röle operatörleri dahil herkes tarafından görülebileceğini unutmayın — bu, White Noise’a özgü değil, Nostr protokolünün bir özelliğidir. IPF ayrıca, paylaşmayı seçtiğiniz bilgiler dışında, işletmediği rölelerdeki veya Blossom sunucularındaki etkinliğinizi görmez: Bölüm 6’daki röle adresine göre etiketlenmiş toplu bağlantı kalitesi ve Bölüm 7’deki daha ayrıntılı grup tanılama meta verileri.

---

## 5. Topladığımız Bilgiler

IPF, Hizmetle bağlantılı olarak sınırlı kategorilerde bilgi toplayabilir ve işleyebilir.

**Doğrudan sağladığınız bilgiler:** IPF tarafından işletilen rölelere yayımladığınız herkese açık olaylar, Nostr profil meta verileri (görünen ad, profil resmi ve biyografi gibi) ve doğrudan IPF’ye gönderdiğiniz iletişimler veya destek bildirimleri. IPF’ye gönderdiğiniz moderasyon bildirimleri aşağıda açıklanmıştır. Grup içi mesaj bildirimleri farklıdır: gerekçeleri ve tanımlayıcıları şifreli grubun içinde kalır ve IPF’ye gönderilmez.

**Moderasyon bildirimleri:** Bir kullanıcıyı IPF’ye bildirirseniz IPF, bildirilen kullanıcının açık anahtarını, seçtiğiniz gerekçeyi, eklediğiniz açıklamayı (en fazla 1.000 karakter), o kullanıcıyı ayrıca engelleyip engellemediğinizi, bildirimde bulunan kişi olarak açık anahtarınızı ve bildirimin ulaştığı zamanı alır. Bildirimi alan röle, her röle bağlantısında olduğu gibi IP adresinizi görebilir. Bir bildirim hiçbir zaman mesaj içeriğini, mesaj veya sohbet tanımlayıcılarını ya da diğer grup üyeleri hakkındaki bilgileri içermez. Hemen gönderilemeyen bir bildirim cihazınızda kalır ve yedi güne kadar yeniden denenir.

**Otomatik olarak toplanan bilgiler:** IPF yalnızca Hizmetin çalışması için gereken asgari bilgiyi toplar. IPF’nin kontrol ettiği altyapıya (röleler veya API’ler gibi) bağlandığınızda, bu sistemleri işletmek için gereken IP adresini ve bağlantı günlüklerini toplarız. Hemen aşağıda açıklanan web sitesi analitiği dışında, bu bilgiler hizmet güvenilirliğini ve güvenliğini sürdürmek için gereken ölçünün ötesinde izleme veya analitik için kullanılmaz.

**Web sitesi analitiği:** White Noise web sitesi, sayfa görüntülemelerini saymak için IPF’nin işlettiği, kendi barındırdığımız, çerezsiz bir analitik hizmeti (`analytics.ipf.dev`) kullanır. Ziyaret edilen sayfayı, yönlendiren sayfayı, tarayıcıyı ve işletim sistemini, ekran boyutunu ve IP adresinizden türetilen yaklaşık bir ülkeyi kaydeder. Çerez veya siteler arası izleme tanımlayıcısı ayarlamaz ve tekrarlanan ziyaretleri, kalıcı bir tanımlayıcı yerine IP adresinizden ve tarayıcınızdan türetilen, dönüşümlü bir değerle gruplar. Web sitesi analitiği, Bölüm 6’da açıklanan uygulama içi kullanım ve telemetriden ayrıdır ve uygulamayı kullanımınızla ilişkilendirilmez.

Kullanım ve telemetriyi açarsanız ek olarak, Bölüm 6’da açıklanan gruplandırılmış özellik kullanımı ve güvenilirlik ölçümlerini, orada açıklanan uygulama ve cihaz bilgileri, geçici oturum tanımlayıcıları ve rastgele kurulum tanımlayıcısıyla birlikte toplarız. Analitik sunucumuz ayrıca günlük bir cihaz gruplama değeri ve isteğin IP adresinden yaklaşık bir ülke veya bölge türetir. Bu bilgi mesaj içeriği, özel anahtar veya onu Nostr kimliğinize, hesabınıza ya da gruplarınıza bağlayan hiçbir tanımlayıcı içermez.

**Anlık bildirim belirteçleri:** Anlık bildirimleri etkinleştirirseniz Hizmet, bildirimleri iletmek için IPF’nin kontrol ettiği altyapıya (Transponder hizmeti) bir bildirim belirteci iletebilir. Transponder, bildirimleri cihazınıza yönlendirmek için altta yatan platform anlık bildirim belirtecini kullanır. Bildirim istekleri, Bölüm 4’te açıklandığı gibi, kimlik açık anahtarı yerine geçici protokol anahtarları kullanır. Bildirimlerin içeriği şifrelidir ve IPF tarafından okunamaz.

**Kullanım ve telemetri verileri (isteğe bağlı):** Kullanım ve telemetriyi açarsanız Hizmet, Bölüm 6’da açıklanan gruplandırılmış kullanım ve güvenilirlik bilgilerini toplar. Hizmet çökme raporları toplamaz ve çökme raporlama SDK’sı içermez.

**Grup tanılama günlüğü verileri (isteğe bağlı):** iOS’ta otomatik grup tanılama günlüğü paylaşımını veya Android’de teknik günlük paylaşımını etkinleştirirseniz ya da dışa aktarmayı destekleyen bir istemciden IPF’ye elle bir günlük gönderirseniz Hizmet, Bölüm 7’de açıklanan protokol düzeyindeki tanılama bilgilerini iletir. Otomatik teknik günlük paylaşımı, kullanım ve telemetriden ayrı bir seçimdir.

**Apple Pay bağış bilgileri (yalnızca iOS):** iOS uygulamasında bir bağışı yetkilendirirseniz IPF, o bağış için verdiğiniz adı ve e-posta adresini toplar. IPF ayrıca bağışın tutarı, para birimi, tarihi, durumu ve işlem referansı dahil bir kaydını alır. Ödeme sağlayıcımız Stripe, bağışı işlemek için gereken ödeme ve işlem bilgilerini alır. Bağış akışı üzerinden sağlanan ödeme ayrıntılarına bağlı olarak bu, adınızı ve e-posta adresinizi içerebilir. Stripe, ödeme bilgilerini kendi [Gizlilik Politikası](https://stripe.com/privacy) uyarınca ele alır.

Bağışçı bilgilerini bağışları işlemek ve teşekkür etmek, makbuz sağlamak, bağış veya ödeme sorularını yanıtlamak, iadeleri veya itirazları ele almak ve muhasebe ile yasal yükümlülükleri yerine getirmek için kullanırız. White Noise’ı mesajlaşma için kullanmak için ad ve e-posta adresi gerekmez ve bağış yapmak bir mesajlaşma hesabı oluşturmaz veya ücretli özelliklere erişim sağlamaz. Bu bağış akışı, kullanım, telemetri veya grup tanılama günlüklerini paylaşmaya ilişkin ayrı seçimlere bağlı değildir.

Belirli bilgileri sağlamak, Hizmetin belirli özelliklerini kullanmak için gerekli olabilir. Bu bilgileri sağlamamayı seçerseniz bazı özellikler amaçlandığı gibi çalışmayabilir.

---

## 6. Kullanım ve Telemetri (İsteğe Bağlı)

White Noise, uygulamanın nasıl kullanıldığı ve ne kadar güvenilir çalıştığı hakkındaki bilgileri isteğe bağlı olarak paylaşabilir. Bu bölüm bu paylaşımı tam olarak açıklar.

**Varsayılan olarak kapalıdır.** Uygulamada kullanım ve telemetriyi açmak için açık, olumlu bir seçim yapmadığınız sürece bu bölümde açıklanan hiçbir şey toplanmaz veya iletilmez. Reddetmek size hiçbir işlevsellik kaybettirmez. Paylaşılacak şeylerin kapsamı esaslı biçimde değişirse uygulama, önceki bir seçimi devam ettirmek yerine yeniden sorar.

**Tek seçim, iki akış.** Uygulamadaki tek bir ayar, her ikisi de IPF’nin işlettiği sunuculara gönderilen iki bağımsız akışı denetler. iOS’ta bu ayar **Kullanım ve telemetri verilerini paylaş** olarak geçer ve cihazdaki her profil için geçerlidir:

- **Ürün analitiği,** IPF tarafından barındırılan bir Aptabase örneğine (`aptabase.ipf.dev`) gönderilir ve hangi özelliklerin kullanıldığını ve başarılı olup olmadığını kaydeder.
- **Telemetri,** IPF tarafından barındırılan bir OpenTelemetry toplayıcısına (`otlp.ipf.dev`) gönderilir ve toplu performans ve güvenilirlik ölçümlerini kaydeder.

IPF bu amaçla üçüncü taraf analitik, atıf veya reklam hizmeti kullanmaz. Uygulama reklam tanımlayıcısı ve çökme raporlama SDK’sı içermez ve çökme raporu göndermez.

**Ürün analitiği neleri içerir.** Ürün analitiği, sabit bir olay adı ve özellik değeri kataloğuyla sınırlıdır. Olaylar serbest biçimli metin taşıyamaz: her özellik, önceden tanımlanmış bir listeden seçilen bir değer, doğru veya yanlış işareti, bir sayı aralığı (örneğin `1`, `2`, `3–5`, `11–20`, `1001+`) veya bir süre aralığıdır (örneğin “en fazla 250 ms” veya “en fazla 5 saniye”). Kesin sayılar, kesin zamanlamalar ve ham hata metni iletilmez. İletilen bir olay şunları taşır:

- Olay adı ve önceden tanımlanmış özellik değerleri — örneğin bir sohbet ekranının açıldığı, bir karşılama adımının başarıyla tamamlandığı, bir medya yüklemesinin başarısız olduğu veya bir mesaj göndermenin bir saniyenin altında sürdüğü
- Uygulama sürümü, işletim sistemi adı ve ana sürümü, bir cihaz sınıfı (“telefon” veya “tablet”), uygulamanın ilgili bölümü ve derlemenin bir geliştirme derlemesi olup olmadığı
- Altta yatan Marmot geliştirme kitinin sürümü
- 30 dakikalık hareketsizlikten sonra ve en geç bir saat içinde sona eren, rastgele bir geçici oturum tanımlayıcısı
- Toplu ölçümler için her 15 dakikalık pencere başına yeni bir rastgele tanımlayıcı

**Ürün analitiği asla şunları içermez:** mesaj içeriği veya herhangi bir kısmı; Nostr açık veya özel anahtarınız; hesap, grup, mesaj veya olay tanımlayıcıları; kişi listeleri veya grup üyeliği; röle, sunucu veya medya adresleri; medya dosya adları veya kesin dosya boyutları; arama terimleri; emoji veya tepki seçimleri; anlık bildirim belirteçleri; ya da ham hata metni.

**Telemetri neleri içerir.** Telemetri, bir raporlama aralığı boyunca cihazınızda biriktirilen toplu sayaçlardan ve sabit aralıklı histogramlardan oluşur — örneğin kaç mesaj yayımının başarılı olduğu veya bir rölenin bir mesajı teslim etmesi ile başka bir rölenin aynı mesajı teslim etmesi arasındaki sürenin dağılımı. Mesaj veya olay başına kayıt içermez. Şunlarla birlikte iletilir:

- Paylaşımı açtığınızda oluşturulan rastgele bir kurulum tanımlayıcısı. Nostr kimliğinizden, hesabınızdan veya cihazınızdan türetilmez; paylaşımı kapatıp daha sonra yeniden açarsanız atılır ve yenisiyle değiştirilir.
- İşletim sistemi türü ve sürümü ile cihaz modeli tanımlayıcısı (örneğin telefonunuzun donanım modeli)
- Uygulama sürümü ve dağıtım ortamı

Telemetri ayrıca **röle adreslerini** içerir; bu, IPF’nin, üçüncü taraf röleler dahil kullandığınız röleler hakkında toplu performans bilgisi almasını sağlar. Bu, IPF’nin kendi rölelerini kullandığınızda gözlemlediği bağlantı bilgilerinden ve olaylardan ayrıdır. İyi varsayılan röleler seçmek ve arızalı olanları tespit etmek için röle performans ölçümleri, tanımladıkları röleyle etiketlenir. Paylaşımı açık olan bir kurulum için bu, IPF’nin o kurulumun kullandığı röleler için toplu bağlantı kalitesini görebileceği anlamına gelir — ancak hangi hesapların, grupların veya mesajların söz konusu olduğunu ve bunlar üzerinden gönderilen hiçbir şeyin içeriğini göremez. Telemetri hesap, üye, grup, abonelik veya mesaj tanımlayıcısı, açık anahtar ve IP’den türetilmiş alan taşımaz.

**Sunucularımızın gözlemledikleri.** Bu akışlar sıradan ağ istekleri olduğundan, bağlandığınız her sunucu gibi sunucularımız da iletim sırasında IP adresinizi alır.

Analitik sunucumuz Aptabase’i standart yapılandırmasında çalıştırır; bu, yukarıda açıklanan olay içeriklerinin ötesinde iki anlama gelir. İsteğin IP adresinden ve kullanıcı aracısından günlük bir gruplama değeri türetir; böylece aynı cihazdan aynı gün gelen ayrı oturumlar tek bir etkin cihaz olarak sayılabilir. Ayrıca IP adresinden türetilen yaklaşık bir ülke ve bölge ekler. IP adresinin kendisi olaylarda bir alan olarak saklanmaz; her sunucuda olduğu gibi alım altyapısı bağlantı günlükleri kaydedebilir; IPF bunları en aza indirir ve sınırlı bir süre saklar.

Pratik sonuç şudur: analitik sunucumuz bir cihazın bir günlük etkinliğini gruplayabilir ve hangi ülke veya bölgeden geldiğini söyleyebilir. Bu etkinliği Nostr açık anahtarınıza, hesabınıza, gruplarınıza, kişilerinize veya herhangi bir mesaja bağlayamaz; çünkü böyle bir tanımlayıcı hiçbir zaman iletilmez. Bu gruplamalar doğrulanmış kişiler değil, etkinliğin yaklaşık ölçüleridir. IPF oturumlar arasında kimlikleri yeniden oluşturmaya çalışmaz ve bu bilgiyi başka hiçbir veri kümesiyle birleştirmez.

Anonimleştirmenin sınırları konusunda da bilerek açık oluyoruz: geçici tanımlayıcılar, nadir bir olayın, olağandışı bir zamanlama örüntüsünün veya altyapı düzeyindeki günlüklerin bir cihazı diğerinden ayırt edebilme olasılığını azaltır, ancak ortadan kaldırmaz.

**Geri çekme ve saklama.** Kullanım ve telemetriyi istediğiniz zaman uygulama ayarlarından kapatabilirsiniz. Bunu yapmak her iki akışı da durdurur, cihazınızda henüz gönderilmemiş olarak sırada bekleyen her şeyi atar ve telemetri kurulum tanımlayıcısını yeniler. Paylaşımı kapatmak, sunucularımızın zaten aldığı verileri silmez.

Kullanım analitiği kayıtlarının toplanmasından 180 gün sonra otomatik olarak silinmesi planlanır. Telemetri 90 gün saklanır.

IPF bu bilgileri rızanıza dayanarak işler. Bu kayıtlar IPF’nin sizinle ilişkilendirebileceği bir tanımlayıcı içermediğinden IPF, genellikle erişim, düzeltme veya silme talebi üzerine bireysel kayıtlarınızı bulamaz; paylaşımı kapatmak, bu veri üzerindeki denetimi kullanmanın etkili yoludur. Sorular privacy@ipf.dev adresine yöneltilebilir.

---

## 7. Grup Tanılama Günlükleri (İsteğe Bağlı)

Kullanım ve telemetriden ayrı olarak White Noise, zor protokol sorunlarını — ulaşmayan mesajlar veya kriptografik durumu cihazlar arasında ayrışmış bir grup — araştırmaya yardımcı olmak için ayrıntılı bir grup tanılama günlüğü kaydedebilir.

**Grup tanılama günlüğü varsayılan olarak kapalıdır ve ayrı bir rızaya sahiptir.** Kullanım ve telemetriyi açmak grup tanılama günlüğünü açmaz, grup tanılama günlüğünü açmak da kullanım ve telemetriyi açmaz.

**iOS otomatik grup tanılama günlüğü paylaşımı.** **Grup tanılama günlüklerini paylaş** seçeneğini açmak, cihazdaki her profil için yerel kaydı ve IPF’nin Goggles hizmetine otomatik yüklemeleri etkinleştirir. Yerel olarak zaten depolanmış uygun günlükleri yükleyebilir. Her dosyayı ayrı ayrı onaylamazsınız. Paylaşımı kapatmak yeni kaydı durdurur ve yeni otomatik yükleme gruplarını engeller; devam eden bir grup tamamlanabilir. Mevcut yerel veya yüklenmiş günlükleri silmez.

**Android otomatik teknik günlük paylaşımı.** Android’deki **Grup tanılama günlüklerini paylaş** denetimi, yalnızca eklemeli bir dosyayı yerel olarak kaydeder ve uygun grup tanılama günlüğü dosyalarını IPF tarafından işletilen Goggles’a otomatik olarak gönderir. Bu, o kurulumdaki her profili kapsar ve en son izinden önce kaydedilmiş dosyaları içerebilir. Paylaşım etkinleştirilmeden önce bir onay, alıcıyı ve hassas verileri belirtir. Güncellenmiş Android sürümleri, daha eski bir yerel kayıt seçimini otomatik yüklemeler için izin saymak yerine yeni bir onay gerektirir. İptal, paylaşımı kapalı bırakır. Paylaşımı kapatmak yeni kaydı durdurur ve yeni yükleme gruplarını engeller. Devam eden bir grup, dosyalarını yüklemeyi bitirebilir. Paylaşımı kapatmak, yerel olarak depolanmış veya yüklenmiş dosyaları silmez.

**Elle dışa aktarma ve diğer istemciler.** Bir istemci, yerel grup tanılama günlüklerinin bir kopyasını oluşturmanıza ve alıcısını işletim sisteminin paylaşım denetimleri aracılığıyla seçmenize de izin verebilir. Böyle bir dışa aktarma ayrı bir eylemdir. Yalnızca yerel kayıt sunan istemcilerde dosyalar, siz açıkça dışa aktarana kadar cihazda kalır.

**Grup tanılama günlükleri, Bölüm 6’da açıklanan bilgilerden daha hassastır ve anonimleştirilmemiştir.** Her protokol işlemi için bir günlük; işlemi ve sonucunu, zaman damgalarını, grup tanımlayıcılarını, mesaj ve olay tanımlayıcılarını, grup dönem (epoch) numaralarını, ilgili röle adreslerini ve aboneliklerini, uygulama kurulumu için bir tanımlayıcıyı ve hesap tanımlayıcınızın kendisi yerine, bu tanımlayıcıdan özet (hash) işleviyle türetilmiş bir referansı kaydedebilir. Günlükler ayrıca üyelik değişikliklerini de bu tür özet referanslarıyla kaydedebilir. iOS yüklemeleri donanım modelini, platformu ve uygulama sürümünü içerir.

**Grup tanılama günlükleri şunları içermez:** herhangi bir mesajın çözülmüş içeriği, düz metin grup durumu değerleri, özel anahtarınız veya diğer anahtar malzemesi ya da tam hesap kimliğiniz.

Bir grup tanılama günlüğü otomatik paylaşım veya elle dışa aktarma yoluyla IPF’ye ulaştığında IPF, gruplarınız hakkındaki meta verileri görebilir: belirli grupların ve mesajların var olduğunu, bunlar üzerindeki işlemlerin ne zaman gerçekleştiğini ve hangi rölelerin dahil olduğunu. IPF yine de kimsenin ne söylediğini göremez ve günlük grup üyelerini ad veya açık anahtarla tanımlamaz. Yüklenen grup tanılama günlükleri hassas olarak ele alınır, erişim bildirilen sorunu araştıran personelle sınırlıdır ve sunucularımızdan 30 gün sonra silinir.

**Günlükleri temizleme ve silme talep etme.** iOS’ta **Tanılama Günlüklerini Temizle**, cihazdaki tüm profillerin yerel tanılama dosyalarını siler. Yüklenmiş kopyaları silmez veya kaydı ve otomatik yüklemeleri kapatmaz. IPF’nin elindeki yüklenmiş günlüklerin silinmesini talep etmek için, [Bölüm 14](#section-14)’te açıklandığı gibi, “White Noise data deletion” konusuyla [privacy@ipf.dev](mailto:privacy@ipf.dev) adresine e-posta gönderin. Yerel temizleme, paylaşımı devre dışı bırakma ve sunucu tarafında silme talep etme ayrı eylemlerdir.

---

## 8. Herkese Açık, IPF Kontrollü ve Üçüncü Taraf Veriler

Hizmet Nostr üzerinde çalıştığından, farklı veri kategorilerinin nasıl ele alındığını anlamak önemlidir.

**Herkese açık Nostr verileri:** Nostr profil meta verileri ve belirli protokol düzeyindeki olaylar (MLS grup kurulumu için kullanılan anahtar paketleri gibi) Nostr rölelerine yayımlanır ve genellikle herkese açıktır. Yayımlandıktan sonra bu tür veriler, IPF’nin denetimi dışındaki bağımsız rölelerde depolanabilir veya çoğaltılabilir.

**Şifreli mesaj verileri:** Hizmet üzerinden iletilen mesaj içeriği uçtan uca şifrelidir. Şifreli metinler Nostr rölelerinde depolanabilir, ancak içerik röle operatörleri veya IPF tarafından okunamaz.

**IPF kontrollü veriler:** Günlükler, bildirim belirteçleri ve röle verileri gibi, IPF’nin kontrol ettiği altyapıda işlenen veya depolanan bilgiler bu Politikaya tabidir.

**Üçüncü taraf veriler:** Hizmet, üçüncü taraf sunucularda, rölelerde veya depolama sağlayıcılarında depolanan harici olarak barındırılan içeriği görüntüleyebilir veya bu içeriğe bağlantı verebilir. IPF bu sistemlere sahip değildir veya bunları kontrol etmez ve onların veri işleme uygulamalarından sorumlu değildir. Örneğin GIF arama sonuçları, bu özelliği kullandığınızda arama terimlerinizi ve IP adresinizi alan Giphy tarafından sağlanır. Benzer şekilde, bir yapay zeka ajanı veya ajan çatısı bağlarsanız, aldığı mesajlar, Bölüm 4’te açıklandığı gibi IPF tarafından değil, o ajan ve kullandığı yapay zeka sağlayıcısı tarafından ele alınır.

---

## 9. Bilgileri Nasıl Kullanırız

IPF, bilgileri Hizmeti işletmek, güvence altına almak, sürdürmek ve geliştirmek için makul ölçüde gerekli olduğu şekilde işler. Buna şunlar dahildir:

- Nostr olaylarını iletmek ve yönlendirmek
- Anlık bildirimleri cihazınıza teslim etmek
- IPF’nin kontrol ettiği altyapının güvenilirliğini, performansını ve güvenliğini sürdürmek
- Kötüye kullanımı, dolandırıcılığı veya yasa dışı faaliyetleri tespit etmek ve önlemek
- Moderasyon bildirimlerini incelemek ve Hizmet Şartlarımızı uygulamak; buna içeriği IPF’nin kontrol ettiği altyapıdan kaldırmak ve oraya erişimi kısıtlamak dahildir
- Destek taleplerini yanıtlamak
- Kullanım ve telemetriyi açtığınız durumlarda, hangi özelliklerin kullanıldığını ve uygulamanın nerede başarısız olduğunu veya kötü performans gösterdiğini anlamak
- Paylaşmayı açıkça kabul ettiğiniz grup tanılama günlüklerinden teslimat veya grup durumu sorunlarını araştırmak
- İsteğe bağlı bağışları işlemek ve makbuz ile bağışçı desteği sağlamak
- Geçerli hukuka uymak

Kullanım ve telemetri bilgileri yalnızca Hizmetin nasıl çalıştığını anlamak ve geliştirmek için kullanılır. Hiçbir zaman reklam için kullanılmaz, hiçbir zaman bağlamlar arası davranışsal reklamcılık için satılmaz veya paylaşılmaz ve hiçbir zaman tek tek bir kullanıcının profilini oluşturmak için kullanılmaz.

IPF’nin mesaj içeriğine hiçbir zaman erişimi yoktur. Tüm mesajlar iletilmeden önce cihazınızda uçtan uca şifrelendiğinden, IPF mesaj içeriğini hiçbir amaçla okuyamaz, kullanamaz veya işleyemez.

---

## 10. İşlemenin Hukuki Dayanakları

Veri koruma hukuku kapsamında geçerli olduğu hallerde IPF, kişisel verileri şu hukuki dayanaklara göre işler:

- **Hizmeti işletmek ve sağlamak için,** Nostr olaylarını iletmek ve bildirimleri teslim etmek dahil: meşru menfaatler
- **Güvenliği sürdürmek ve kötüye kullanımı önlemek için:** meşru menfaatler ve yasal yükümlülükler
- **Moderasyon bildirimlerini incelemek ve Hizmet Şartlarımızı uygulamak için:** meşru menfaatler (kullanıcıları güvende tutmak ve IPF’nin kontrol ettiği altyapıyı kötüye kullanımdan uzak tutmak) ve uygulanabildiği hallerde yasal yükümlülükler
- **Talep ettiğiniz isteğe bağlı bir bağışı işlemek ve makbuz sağlamak için:** bağış işleminin ifası
- **Geçerli hukuka uymak için,** yasal taleplere yanıt vermek dahil: yasal yükümlülükler
- **Gerekli olduğunda, kullanıcı rızasına dayanarak** (örn. kullanım ve telemetriyi açmak, otomatik teknik günlük paylaşımını etkinleştirmek veya bir grup tanılama günlüğünü IPF’ye elle göndermek): rıza

IPF meşru menfaatlere dayandığında bunu, kullanıcılar ve hakları üzerindeki olası etkiyi değerlendirdikten sonra yapar. Mesaj içeriği MLS kullanılarak uçtan uca şifrelendiğinden IPF, yasal talepler karşısında dahil hiçbir koşulda mesajların düz metin içeriğinin şifresini çözme veya bunu sağlama olanağına teknik olarak sahip değildir.

---

## 11. Bilgilerin İfşası

IPF, IPF’nin kontrol ettiği altyapının işletilmesini desteklemek üzere bizim adımıza ve talimatlarımız doğrultusunda veri işleyen hizmet sağlayıcılara, yasal yükümlülüklere veya yasal taleplere uymak için ya da Hizmetin ve kullanıcılarının haklarını, güvenliğini ve bütünlüğünü korumak için bilgi ifşa edebilir.

IPF, hukukun gerektirdiği durumlarda bir moderasyon bildirimini ve içindeki açık anahtarları kolluk kuvvetleriyle veya National Center for Missing & Exploited Children (NCMEC) ile paylaşabilir. IPF, bunun dışında moderasyon bildirimlerini paylaşmaz ve bildirilen kullanıcılara onları kimin bildirdiğini söylemez.

iOS uygulamasındaki Apple Pay bağışları için Stripe, IPF adına ödemeleri işler. Stripe, Bölüm 5’te açıklandığı gibi ödeme ve işlem bilgilerini alır. Stripe ayrıca bu bilgileri, [Stripe’ın Gizlilik Politikası](https://stripe.com/privacy)’nda açıklandığı üzere kendi güvenlik, dolandırıcılığı önleme, uyum ve itiraz yönetimi amaçları için de kullanabilir.

Mesaj içeriği MLS kullanılarak uçtan uca şifrelendiğinden IPF, yasal süreç karşısında dahil hiçbir koşulda mesajların düz metin içeriğinin şifresini çözme veya bunu herhangi bir üçüncü tarafa sağlama olanağına teknik olarak sahip değildir.

Hizmet merkeziyetsiz sistemlerle etkileşime girdiğinden, Nostr olaylarında bulunan bilgiler — şifreli mesaj şifreli metinleri ve herkese açık anahtar paketi olayları dahil — IPF’nin denetimi dışındaki bağımsız rölelerce ve üçüncü taraf sistemlerce erişilebilir olabilir.

IPF kişisel bilgileri satmaz.

---

## 12. Uluslararası Veri Aktarımları

IPF küresel olarak faaliyet gösterir ve bilgiler, ikamet ettiğiniz ülkenin dışındaki, Amerika Birleşik Devletleri dahil yargı bölgelerinde işlenebilir. Gerekli olduğunda IPF, uluslararası veri aktarımları için standart sözleşme maddeleri veya diğer hukuka uygun mekanizmalar gibi uygun güvencelere dayanır.

---

## 13. Verilerin Saklanması

IPF, bilgileri Hizmeti işletmek, yasal yükümlülüklere uymak ve kötüye kullanımı önlemek için makul ölçüde gerekli olduğu sürece saklar.

Bildirim belirteçleri yalnızca teslimat için gerektiği sürece saklanır. Bildirimleri devre dışı bırakmak veya bir kurulumu kaldırmak, desteklendiği yerlerde kaldırma işlemini başlatır; yalnızca uygulamayı kaldırmak, sunucu tarafındaki kayıtların hemen kaldırılacağını garanti etmez. Belirteçlerin süresi de dolabilir veya platform sağlayıcısı tarafından geçersiz kılınabilir. Sunucu günlükleri ve diğer operasyonel tanılama verileri, güvenlik ve operasyonel amaçlarla sınırlı bir süre saklanır.

Kullanım analitiği kayıtlarının toplanmasından 180 gün sonra otomatik olarak silinmesi planlanır. Telemetri 90 gün saklanır. Yüklenen grup tanılama günlükleri sunucularımızdan 30 gün sonra silinir. Yerel günlükleri temizlemek veya bir profili cihazınızdan kaldırmak bu sunucu tarafındaki kayıtları silmez; [Bölüm 14](#section-14)’te açıklandığı gibi silme talep edebilirsiniz.

Moderasyon bildirimleri, hukuk IPF’nin bir bildirimi daha uzun süre saklamasını gerektirmedikçe, IPF’nin bunları almasından 60 gün sonra silinir. IPF bir bildirimin ardından bir kullanıcıyı kısıtlarsa, o kullanıcının açık anahtarını ve işlemin bir kaydını, bildirimde bulunanın açık anahtarı veya açıklaması olmadan, kısıtlama yürürlükte kaldığı sürece saklar.

Bağışçı iletişim bilgileri dahil bağış kayıtları; makbuz sağlamak, iadeleri ve itirazları ele almak, mali kayıtları tutmak ve geçerli muhasebe ile yasal yükümlülükleri yerine getirmek için gerektiği sürece saklanır. Uygulamayı veya yerel bir profili silmek bağış kayıtlarını silmez. [Bölüm 14](#section-14)’te açıklandığı gibi silme talep edebilirsiniz; ancak hukukun gerektirdiği veya bir ödeme itirazını çözmek için gereken kayıtları saklamamız gerekebilir. Stripe’ın saklama ve silme uygulamaları kendi [Gizlilik Politikası](https://stripe.com/privacy)’nda açıklanmıştır.

IPF’nin kullanıcı içeriğini saklama yükümlülüğü yoktur ve geçerli hukuka tabi olarak, içeriği kendi takdirine bağlı olarak kaldırabilir veya depolamayı bırakabilir.

---

## 14. Haklarınız ve Veri Silme

### Veri silme talep edin veya bir profili kaldırın

Internet Privacy Foundation’ın elindeki White Noise verilerinin silinmesini talep etmek için, “White Noise data deletion” konusuyla [privacy@ipf.dev](mailto:privacy@ipf.dev) adresine e-posta gönderin. Silinmesini istediğiniz verileri, bağışı veya destek yazışmasını açıklayın. Talebiniz bir bağışla ilgiliyse, kaydı bulabilmemiz için bağış için kullanılan e-posta adresini ekleyin; ödeme kartı bilgilerini göndermeyin. Bu talebi uygulamayı yeniden kurmadan yapabilirsiniz. Özel anahtarınızı, kurtarma sırrınızı veya mesaj içeriklerini asla göndermeyin. Kayıtları bulmak için gereken bilgileri ve güvenlik veya yasal nedenlerle saklanması gereken kayıtları açıklayacağız.

Bir kimliği Android uygulamasından kaldırmak için hesap ayarlarını açın ve **Oturumu kapat & sil**’i seçin, ardından onayı izleyin. Bu, o kimliğin yerel mesaj veritabanını, kriptografik grup durumunu ve depolanmış anahtarını o kurulumdan kaldırır ve yayımlanmış anahtar paketlerini kaldırmaya çalışır. Silmeden önce tutmayı düşündüğünüz yedekleri kaydedin. Yeniden oturum açmak, silinen yerel geçmişi geri getirmez.

Bir kimliği iOS uygulamasından kaldırmak için **Ayarlar → Oturumu Kapat**’ı açın, **Bu cihazdaki verileri sil** seçeneğini etkin bırakın, görüntülenen profil adını tam olarak girin ve **Oturumu Kapat**’ı onaylayın. Bu, o profili ve yerel verilerini cihazdan kalıcı olarak kaldırır; yeniden oturum açtığınızda önceki sohbetler geri gelmez. Önce tutmayı düşündüğünüz yedekleri kaydedin. Silme seçeneği devre dışıyken oturumu kapatmak, profili ve yerel verilerini cihazda tutar. Yerel kaldırma, IPF’ye zaten yüklenmiş verilerin silinmesini talep etmez; bunun için yukarıdaki e-posta sürecini kullanın.

Bir Nostr kimliği, başka uygulamalarda da kullanılabilen bir kriptografik anahtar çiftidir. Onu White Noise’dan kaldırmak, anahtarın diğer cihazlardaki kopyalarını yok etmez veya bağımsız röleler, sunucular ya da alıcılar tarafından tutulan olayları ve şifreli medyayı silmez. IPF bu bağımsız sistemlerden silinmeyi garanti edemez. Kontrol ettiğimiz altyapıdaki, destek yazışmaları, gönderilmiş grup tanılama günlükleri ve moderasyon bildirimleri dahil kimliği belirlenebilir kayıtlara ilişkin talepleri işleyebiliriz. IPF’den, gönderdiğiniz bir moderasyon bildirimini silmesini isteyebilirsiniz. Bildirimi incelemek veya Hizmet Şartlarımızı uygulamak için hâlâ gerekliyse, IPF onu 60 günlük saklama süresi sona erene kadar saklayabilir. Kullanım analitiği 180 gün sonra sona erer; kayıtları Nostr kimliğinizle ilişkilendirilmediğinden, silinmek üzere bireysel kayıtları genellikle belirleyemeyiz. Kullanım paylaşımını kapatmak gelecekteki toplamayı durdurur. Diğer saklama sınırları Bölüm 6, 7 ve 13’te açıklanmıştır.

Yargı bölgenize bağlı olarak şu haklara sahip olabilirsiniz:

- Hakkınızda tutulan kişisel verilere erişmek
- Yanlış veya eksik verilerin düzeltilmesini talep etmek
- Kişisel verilerin silinmesini talep etmek
- İşlemenin kısıtlanmasını talep etmek
- Meşru menfaatlere dayanan işlemeye itiraz etmek
- Veri taşınabilirliği talep etmek
- İşlemenin rızaya dayandığı durumlarda rızayı geri çekmek

Bu haklar, yasal yükümlülükleri veya Hizmetin merkeziyetsiz doğasını ilgilendiren durumlarda sınırlandırılabilir. Mesaj içeriği uçtan uca şifreli olduğundan IPF, sizin adınıza mesaj içeriğine erişemez, onu düzeltemez veya silemez.

Kullanım ve telemetri kayıtları da benzer bir sınıra tabidir. IPF’nin sizinle ilişkilendirebileceği bir tanımlayıcı içermezler; bu nedenle IPF genellikle “sizin” kayıtlarınızı bulup size erişim sağlayamaz, düzeltemez veya tek tek silemez. Gizliliğinizi koruyan özellik, verilerinizi tanımlamamızı da engeller. Rızanızı istediğiniz zaman uygulama ayarlarından geri çekebilirsiniz; bu, gelecekteki kullanım ve telemetri toplamasını durdurur. Grup tanılama günlüğü paylaşımının, Bölüm 7’de açıklanan kendi denetimi ve geri çekme davranışı vardır.

Ayrıca, verilerinizin geçerli hukuku ihlal ederek işlendiğine inanıyorsanız, yargı bölgenizdeki bir denetim makamına şikâyette bulunma hakkına da sahipsiniz.

Talepler şu adrese iletilebilir: privacy@ipf.dev

---

## 15. Otomatik Karar Verme

IPF, geçerli veri koruma hukuku anlamında kullanıcılar üzerinde hukuki veya benzer derecede önemli sonuçlar doğuran otomatik karar verme veya profilleme faaliyetinde bulunmaz.

---

## 16. Güvenlik

IPF, IPF’nin kontrol ettiği altyapıda işlenen bilgileri korumak için makul teknik ve kurumsal önlemler uygular. Tüm mesaj içeriği, ileriye dönük gizlilik ve ele geçirme sonrası güvenlik sağlayan MLS protokolü (RFC 9420) kullanılarak uçtan uca şifrelemeyle korunur. IPF’nin mesaj içeriğini okuma olanağı yoktur.

Ancak hiçbir sistem tamamen güvenli değildir ve IPF, altyapı düzeyindeki bilgilerin (günlükler veya bildirim belirteçleri gibi) yetkisiz erişimden, kayıptan veya değiştirilmeden uzak kalacağını garanti etmez.

---

## 17. Çocuklar

White Noise’ı kullanmak için en az 13 yaşında olmanız gerekir. 13 ila 15 yaşındaki (13 ve 15 yaş dâhil) kullanıcıların bir ebeveynin veya yasal vasinin katılımına ve onayına sahip olması gerekir. Tüm kullanıcılar ayrıca geçerli hukuk kapsamındaki ek gereklilikleri de karşılamalıdır.

IPF’nin bu kısıtlamaları uygulama imkânı, Hizmetin merkeziyetsiz, saklayıcı olmayan mimarisiyle sınırlıdır. IPF geleneksel hesaplar vermez veya kullanıcıların yaşlarını doğrulamaz. IPF, teknik olarak mümkün olduğunda röleleri dahil işlettiği altyapıya erişimi kısıtlayabilir, ancak ağ genelinde bir yasak getiremez veya işletmediği altyapıda tutulan verileri silemez.

IPF’nin 13 yaşın altındaki biri tarafından ya da ebeveyn katılımı ve onayı olmadan 13 ila 15 yaşındaki (13 ve 15 yaş dâhil) biri tarafından kullanımdan haberdar olması halinde IPF, teknik olarak mümkün olduğunda IPF tarafından işletilen hizmetlere erişimi kısıtlamak dahil, kontrol ettiği altyapı kapsamında işlem yapabilir.

Kullanıcılar ve ebeveynler, Hizmetin merkeziyetsiz doğasının, uygulama üzerinden yayımlanan Nostr olaylarının IPF’nin denetimi dışındaki bağımsız rölelerde kalıcı olabileceği ve IPF tarafından silinemeyeceği anlamına geldiğini bilmelidir. Bu mimari özellik tüm kullanıcılar için eşit biçimde geçerlidir ve reşit olmayanlara özgü bir sınırlama değil, kasıtlı bir gizlilik korumasıdır.

---

## 18. Merkeziyetsiz Sistem Bildirimi

Hizmet merkeziyetsiz ağlarla etkileşime girdiğinden, Nostr profil meta verileri ve protokol düzeyindeki anahtar paketi olayları dahil belirli veriler, IPF’nin kontrol ettiği altyapıdan kaldırıldıktan sonra bile bağımsız rölelerde, arşivlerde veya üçüncü taraf sistemlerde kalıcı olabilir. IPF bu tür içeriğin silineceğini veya denetlenebileceğini garanti edemez.

Nostr rölelerinde depolanan şifreli mesaj şifreli metinleri, nerede depolanırsa depolansın şifreli kalır ve grup üyelerinin elindeki uygun MLS grup anahtarları olmadan okunamaz.

---

## 19. Bu Politikadaki Değişiklikler

IPF bu Gizlilik Politikasını zaman zaman güncelleyebilir. Güncellenmiş sürümler, gözden geçirilmiş bir “Son Güncelleme” tarihiyle yayımlanacaktır. Esaslı değişiklikler için IPF, Hizmet aracılığıyla veya diğer uygun yollarla bildirimde bulunacaktır. Bu Politikadaki güncellemeler, isteğe bağlı kullanım ve telemetri ya da grup tanılama günlüğü paylaşımı için gereken ayrı rızanın yerine geçmez.

---

## 20. Kaliforniya Gizlilik Hakları

Kaliforniya sakiniyseniz, geçerli eşiklere ve sınırlamalara tabi olarak, California Privacy Rights Act (CPRA) ile değiştirilmiş haliyle California Consumer Privacy Act (CCPA) kapsamında belirli haklara sahip olabilirsiniz.

Bu haklar, hakkınızda topladığımız kişisel bilgilerin kategorilerine ve belirli parçalarına erişim talep etme, belirli istisnalara tabi olarak kişisel bilgilerin silinmesini talep etme, yanlış kişisel bilgilerin düzeltilmesini talep etme ve geçerli olduğu hallerde kişisel bilgilerinizin satılmasını veya paylaşılmasını reddetme olanağını içerebilir.

IPF kişisel bilgileri satmaz ve kişisel bilgileri bağlamlar arası davranışsal reklamcılık için paylaşmaz.

Kişisel bilgilerinizle ilgili talepleri privacy@ipf.dev adresiyle iletişime geçerek gönderebilirsiniz. IPF, geçerli hukuka uygun olarak yanıt verecektir.

Hizmet merkeziyetsiz sistemlerle etkileşime girdiğinden, bazı bilgiler IPF’nin denetiminde olmayabilir ve IPF tarafından silinemeyebilir veya değiştirilemeyebilir.

---

## 21. İletişim

Bu Gizlilik Politikasıyla ilgili sorularınız için iletişime geçin:

Internet Privacy Foundation\
30 N Gould St #57037\
Sheridan, WY 82801\
privacy@ipf.dev\
https://ipf.dev

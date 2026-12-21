# Gruplar

Gruplar, birkaç kişiyle birlikte sohbet etmenizi sağlar.

## Grup oluşturma

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="Henüz kimse seçilmemiş, arama alanı ve Devam et düğmesi olan Yeni grup üye seçici." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Devam et'ten önce kişileri seçin. Bu yapay profilde kişi olmadığı için seçici boştur. Büyütmek için görsele dokunun.</figcaption></figure>

1. Sohbet listesinde **Yeni mesaj**'a, ardından **Yeni grup**'a dokunun.
2. İstediğiniz kişileri seçin, ardından **Devam et**'e dokunun. Seçtikleriniz **Seçili** altında görünür.
3. **Grubu Ayarla** ekranında bir grup fotoğrafı, ad ve açıklama ekleyebilir, **Kaybolan mesajlar**'ı ayarlayabilirsiniz. Fotoğraf ve açıklama isteğe bağlıdır. Tek başınıza başladığınızda ad gereklidir; üyeler seçildiğinde adı olmayan bir grup, ad yerine üyelerini gösterir.
4. **Oluştur**'a dokunun.

White Noise birini davet edemezse (örneğin kişi White Noise'ı kurmamışsa ya da uygulamasının güncellenmesi gerekiyorsa) grup yine de diğerleri için oluşturulur ve dışarıda bırakılan kişileri adıyla belirten bir **Eklenemedi** uyarısı görünür. Seçtiğiniz kişilerin hiçbiri eklenemezse grup oluşturulmaz ve **Sohbet oluşturulamadı** nedenini açıklar.

Beklenen sonuç: yeni grup sohbetlerinizde görünür. Açmak için ona dokunun. Yalnızca sizin olduğunuz bir grupta **Sadece sen buradasın** yazar; kişileri davet etmek için **Üye ekle**'ye dokunun. Sohbet başlatılamazsa **Yeniden dene**'ye dokunun. **Sohbet kullanılamıyor**, sohbetin hâlâ eşitlendiği anlamına gelebilir; biraz bekleyin ve **Yeniden dene**'ye dokunun.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Ad ve açıklaması boş, kaybolan mesajları kapalı ve Oluştur düğmesi devre dışı olan Grubu Ayarla ekranı." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Grubu Ayarla burada yarım kalmış bir formdur. Tek başına başlatılan bir grubun adı olmalıdır; ekran görüntüsü alınırken grup oluşturulmadı. Büyütmek için görsele dokunun.</figcaption></figure>

## Grup bilgisini açma

Sohbeti açın ve üst taraftaki başlığa dokunun. **Grup bilgisi** ekranında **Grup · N üye** bilgisi ve **Sessize Al**, **Kaybolan** ile **Ara** kısayolları görünür. Altlarında sohbetin [şifreleme durumu](#quantum-safe-encryption) ve [bağlı cihazların durumu](#linked-devices-in-a-chat) gösterilir. Yönetici olmayanlar **Yalnızca yöneticiler üye ekleyebilir veya yönetebilir.** açıklamasını görür.

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Kurgusal Acorn Council grubu için Sessize Al, Kaybolan, Ara, Kuantum güvenli durumu ve Ayarlar’ı gösteren Grup bilgisi ekranı." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Tek üyeli kurgusal Acorn Council grubunun kısayollarını, Kuantum güvenli durumunu ve sohbet ayarlarını gösteren Grup bilgisi ekranı. Büyütmek için görsele dokunun.</figcaption></figure>

**Paylaşılan Medya**, son paylaşılan fotoğraf ve videoların önizlemesini gösterir. Tümünü görmek için **Paylaşılan medyayı gör** seçeneğine dokunun. Sohbette fotoğraf veya video yoksa burada **3 dosya**, **2 bağlantı** veya **4 sesli mesaj** gibi bir sayı gösterilebilir. Paylaşım yoksa bölüm görünmez.

**Geliştirici araçları** açıkken Grup bilgileri ekranında **Sohbet geliştirici araçları** da bulunur. **Üye listesini kopyala**, üyelerin npub anahtarlarını, adlarını ve yönetici olup olmadıklarını CSV olarak panoya kopyalar.

## Grup ayrıntılarını düzenleme

Yalnızca yöneticiler düzenleyebilir ve gruptaki herkes adı ve açıklamayı görür.

1. **Düzenle**'ye veya **Açıklama ekle**'ye dokunun.
2. **Grup bilgisini düzenle** ekranında adı veya açıklamayı değiştirin. Açıklamayı kaldırmak için boş bırakın.
3. **Kaydet**'e dokunun.

Resmi değiştirmek için grup fotoğrafına dokunun. Bir güncelleme başarısız olursa bağlantınızı kontrol edin ve yeniden deneyin.

## Üyeleri ve yöneticileri yönetme

> Gruptan çıkarılan üyeler yeni mesajlara erişimini kaybeder. Çıkarma, onların zaten aldığı mesajları silemez.

> Davet ettiğiniz yöneticiler üyeleri yönetebilir ve grubun bilgileriyle ayarlarını değiştirebilir.

- **Ekleme:** **Kişi ekle** seçeneğine dokunun, kişileri seçin ve **İleri** seçeneğine dokunun. **Daveti incele** ekranında herkes için **Rol** altında **Üye** veya **Yönetici** seçin. Ardından **Davet et** seçeneğine dokunun. Birini listeden çıkarmak için satırını kaydırıp **Kaldır** seçeneğine dokunun.
- **Çıkarma:** Bir üyenin eylemlerini açın ve **Kaldır**'ı seçin.
- **Rolleri değiştirme:** Aynı eylemlerde **Yönetici Yap** veya **Yöneticiyi Kaldır**'ı seçin.
- **Çekilme:** **Yöneticilikten Ayrıl**'a dokunun. Tek yönetici sizseniz önce başka birini yönetici yapın.
- **Bir profilden:** **Ortak Gruplar** altında **Gruba Ekle**'ye dokunun. Bu, yönettiğiniz ve kişinin henüz katılmadığı grupları listeler. Grubu ve **Rol** seçeneğini belirleyin, sonra **Davet et** seçeneğine dokunun.

Yöneticiler **Yönetici** etiketiyle gösterilir ve en üstte listelenir. Bir eylem başarısız olursa bağlantınızı kontrol edin ve yeniden deneyin. **Yeni görüşme başlat** ile biriyle ikinci bir sohbet başlattığınızda ikiniz de o sohbetin yöneticisi olursunuz.

Sohbet hâlâ eşitleniyorsa veya grubun son değişikliği tüm rölelerine ulaşmadıysa White Noise, grubu değiştirmeden veya kişileri davet etmeden önce sizi uyarır. Uyarıda **Bu sohbet güncel olmayabilir** veya **Son grup değişikliği iletilmedi** yazar. **Bekle**'ye dokunun ve daha sonra tekrar deneyin. **Yine de devam et**'e dokunursanız değişiklik grubu bölebilir veya bazı üyeler grubun güncellemelerini alamayabilir.

## Grup rölelerini görüntüleme

Konuşma ayrıntılarında, bu konuşmanın kullandığı sunucuları görmek için **Röleler**'i açın. Liste salt okunurdur. Hesap röle listenizi değiştirmek, mevcut bir grubun yönlendirmesini değiştirmez.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Kurgusal Acorn Council grubunun kullandığı salt okunur röleleri gösteren Grup röleleri listesi." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Kurgusal Acorn Council grubu için salt okunur Röleler ekranı. Büyütmek için görsele dokunun.</figcaption></figure>

## Grup bildirimlerini inceleme

Etkin grup yöneticileri Grup bilgisi'nden **Moderasyon**'u açabilir. Her giriş, bildirimi ve mevcutsa mesajı gösterir. Mesajı silmeden bildirimi kapatmak için **Kapat**'a dokunun ya da **Mesajı Sil** onayını incelemek için **Sil**'e dokunun.

> Silme, uyumlu istemciler kullanan üyeleri etkiler. Eski istemciler mesajı tutabilir ve kaydedilmiş kopyalar sizin denetiminizin dışında kalır.

Liste yüklenemezse **Yeniden dene**'ye, daha fazla bildirim görmek için **Daha fazla yükle**'ye dokunun. **Kaydedildi; teslimat onayı bekleniyor.** ifadesi, eylemin hâlâ onay beklediği anlamına gelir.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="İncelenecek bildirim yok. mesajını gösteren Grup moderasyonu ekranı." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Bekleyen bildirim olmadığında grup yöneticilerinin gördüğü Moderasyon ekranı. Büyütmek için görsele dokunun.</figcaption></figure>

## Bildirimler ve kaybolan mesajlar

**Bildirimler**'e dokunun. **Beni şu durumlarda bilgilendir** altında **Tüm mesajlar**, **Yalnızca bahsetmeler** veya **Hiçbiri**'ni seçin. Sohbeti susturmak için **Sessize Al**'a, geri açmak için **Sesi Aç**'a dokunun. Ayarlar yüklenemezse **Yeniden dene**'ye dokunun.

> Kaybolan mesaj süresini yöneticiler herkes için belirler ve süresi dolan mesajlar kalıcı olarak kaldırılır. Zamanlayıcı, kaydedilmiş kopyaları veya ekran görüntülerini engelleyemez.

1. **Kaybolan mesajlar**'a dokunun.
2. Hazır bir seçenek veya **Özel** seçin, ardından **Kaydet**'e dokunun.
3. Onaylamak için **Zamanlayıcıyı ayarla**'ya dokunun.

Yönetici olmayanlar zamanlayıcıyı değiştiremez. Zamanlayıcının yanında bir kilit ve **Yalnızca yöneticiler bunu değiştirebilir.** açıklaması görünür.

## Bir gruptan ayrılma veya grubu kaldırma

> Ayrılmak yeni mesajları durdurur. Geçmiş, siz silene kadar bu cihazda kalır.

- **Ayrılma:** Grup bilgisinde **Gruptan Ayrıl**'a dokunun, ardından **Bu gruptan ayrılmak mı istiyorsunuz?** sorusunda **Ayrıl** ile onaylayın. Tek yönetici sizseniz başka bir üyeyi yönetici yapana kadar ayrılma engellenir; bir ayrılma işlemi bu nedenle zaten takılı kaldıysa **Ayrılmayı İptal Et**'e dokunun. Grupta tek siz kaldıysanız Grup bilgileri önce **Grubu Sonlandır**, ardından **Yerel kopyayı sil** seçeneğini önerir. Grubu sonlandıramıyorsanız **Arşivle** seçeneği sunulur. Sohbet listesinde **Sohbetten ayrıl**'ı da seçebilirsiniz. Satırda bundan sonra **Sohbetten ayrıldınız** veya biri sizi çıkardıysa **Sohbetten çıkarıldınız** görünür. **Filtre** bu sohbetleri bulur.
- **Arşivleme:** **Arşivle**'ye dokunun. Sohbeti ana listenizden gizler ve kimseyi bilgilendirmez.

> Silme, sohbeti ve mesajlarını bu cihazdan kalıcı olarak kaldırır. Yeniden oturum açmak onları geri getirmez.

- **Silme:** Ayrıldıktan, çıkarıldıktan veya grup sona erdikten sonra Grup bilgisi **Yerel kopyayı sil** seçeneğini sunar; bu, bir ayrılma isteği göndermez. Sohbet listesinde **Sohbeti Sil**'i seçin. Birden fazlasını silmek için **Sohbeti seç**'e dokunun ve **Sohbetleri Sil**'i seçin.

> Bir grubu sonlandırdığınızda tüm üyeler kalıcı olarak gruptan çıkarılır. Sonrasında kimse mesaj gönderemez veya değişiklik yapamaz.

- **Sonlandırma (yöneticiler):** **Grubu Sonlandır** seçeneğine dokunun ve **Bu grup sonlandırılsın mı?** sorusunda onaylayın. İşlem sürerken **Grup sonlandırılıyor…**, bittiğinde **Grup sona erdi** görünür. Sohbette **Grubu sonlandırdınız** yazılır. Diğer üyeler grubu sizin sonlandırdığınızı görür.

Bazı üyeler eski bir White Noise sürümü kullanırken **Grubu Sonlandır** devre dışı kalır. Örneğin **Bu grubu sonlandırabilmeniz için 2 üyenin White Noise'i güncellemesi gerekir.** yazabilir. Üyelerin adları **Bekleniyor:** bölümündedir. **Cihazlarınızdan birinin White Noise’u güncellemesi gerekiyor.** mesajı görünürse önce diğer cihazınızdaki White Noise'u güncelleyin.

## Kuantuma dayanıklı şifreleme

Grup bilgileri ve bire bir sohbetlerdeki Sohbet bilgileri, sohbetin şifreleme durumunu gösterir:

- **Kuantum güvenli**: Sohbet kuantuma dayanıklı şifreleme kullanır veya bu şifrelemeye yükseltilmiştir.
- **Standart şifreleme**: Sohbet henüz yükseltilmemiştir. Herkes White Noise'u güncellediğinde otomatik olarak yükseltilir.
- **Kuantum güvenli şifrelemeye yükseltiliyor…**: Uygulama yükseltilmiş sohbetin gelmesini bekliyor.
- **Kuantum güvenli şifrelemeye yükseltildi**: Bu sohbetin yerini yükseltilmiş sohbet aldı veya yükseltilmiş sohbet henüz gelmedi.

Yükseltme sonrasında sohbet geçmişinde **Bu sohbet kuantum güvenli şifrelemeye yükseltildi** görünür. Eski sohbet salt okunur olur: **Bu sohbet kuantum güvenli şifrelemeye yükseltildi. Burada yeni mesajlar devre dışı bırakıldı.**. Yeni sohbet gelmezse **Upgraded chat didn’t arrive** görünür ve kayıtlı geçmişi okumaya devam edebilirsiniz. Bildirimi gizlemek için **Kapat** seçeneğine dokunun.

### Güvenlik anahtarı uyarıları

Bir kişinin kuantuma dayanıklı anahtarı eksikse veya değiştiyse sohbette ve kişinin profilinde **Kişi adı kullanıcısının kuantum güvenli anahtarı eksik** veya **Name’s security key changed** uyarısı görünür. Anahtarın değişmesi, anahtarın başka birinin eline geçmiş olması veya kişinin cihazını sıfırlaması anlamına gelebilir. Siz onaylayana kadar bu kişiyle iki yöndeki davetler duraklatılır.

> Yalnızca güvendiğiniz başka bir iletişim kanalıyla kişiye ulaşıp durumu doğruladıktan sonra onaylayın.

1. Kişiye cihazını sıfırlayıp sıfırlamadığını veya anahtarını kaybedip kaybetmediğini sorun.
2. **Confirm Without Key** veya **Confirm New Key** seçeneğine dokunun ve onaylayın.

Uyarıyı kapatmak için **Kapat** seçeneğine dokunabilirsiniz. **Couldn’t update key alert** görünürse tekrar deneyin.

## Sohbette bağlı cihazlar

[Ayarlar > Cihazlar](/docs/settings/ios#devices) bölümünden başka bir cihazı bağladığınızda cihaz yalnızca bağlı cihazların etkin olduğu sohbetlere katılabilir. Grup bilgileri ekranında her sohbetin durumu **Bağlı Cihazlar** altında gösterilir:

- **Açık**: Üyeler diğer cihazlarını bu sohbete ekleyebilir.
- **Otomatik Olarak Açılıyor**: Herkesin uygulaması hazır ve bağlı cihazlar yakında etkinleşecek.
- **Uygulama Güncellemeleri Bekleniyor**: Bazı üyelerin White Noise'u güncellemesi gerekir.
- **Bir Cihazın Yeniden Katılması Gerekiyor**: Bir cihaz sohbetten çıkarılıp yeniden eklenmelidir.
- **Cihaz Sınırına Ulaşıldı**: Bir üyenin bu sohbette çok fazla cihazı var. Fazla bir cihaz kaldırılınca bağlı cihazlar etkinleşebilir.
- **Bağlı Cihazlar Kullanılamıyor**: Eski sohbet bağlı cihazları desteklemiyor. Bağlı cihazları kullanmak için güncel uygulama kullanan kişilerle yeni bir sohbet başlatın.

Sorun sizin tarafınızdaysa bölümde bir açıklama görünür. Örneğin **Cihazlarınızdan birinin White Noise’u güncellemesi gerekiyor.**. Yöneticiler gecikmeye yol açan üyeleri ve nedenlerini de görür. Üçten fazla üye varsa **Beklenenler** seçeneğine dokunun.

> Bağlı cihazları etkinleştirme işlemi geri alınamaz.

Durum **Otomatik Olarak Açılıyor** iken bir yönetici **Şimdi Aç** seçeneğine dokunabilir. Ardından **Bağlı Cihazlar Şimdi Açılsın mı?** sorusunda yeniden **Şimdi Aç** seçilir. **Bağlı cihazlar bekleniyor**, değişikliğin kaydedildiği ve onay beklendiği anlamına gelir.

Bağlı cihazlarınızın henüz katılamadığı tüm sohbetler için **Ayarlar > Cihazlar > Bağlı Cihazlar İçin Hazır Olmayan Sohbetler** bölümünü açın. **Senkronize Olmayan Sohbetler** ekranında sohbetler **Eski sohbet biçimi** veya **20 cihaz sınırına ulaşıldı** gibi nedenlere göre gruplanır. Bir sohbeti açmak için ona dokunun. **Çoklu Cihaz Sohbetleri Nasıl Çalışır** ekranı için bilgi düğmesine dokunun.

Önceki mesajlar başka bir cihazınızdan gelirken sohbette **Diğer cihazınızdan önceki mesajlar getiriliyor…** görünür. Ardından **Yukarıdaki mesajlar başka bir cihazdan geldi** gibi bir ayırıcı gösterilir.

## Gelişmiş: bir grubu kurtarma

Bu adımları yalnızca bir grup eşitlenmeyi bıraktığında kullanın. Diğer tanılama bilgileri için [Ayarlar](/docs/settings/ios) sayfasına bakın.

**Yeniden katılma.** **Grup eşitlemesi geri yüklenemedi.** mesajından sonra bazı davetler otomatik olarak yeniden denenir. Hâlâ eksik olan herkesi Grup bilgisi'nden yeniden davet edin. Ardından **Yeniden katılma davetini incele**'ye dokunun; **Davet eden** davet edeni gösterir.

> Yeniden katılmak, bu cihazdaki grup durumunu davet edilen kopyayla değiştirir. Kaydedilmiş geçmiş korunur. Yalnızca daveti gönderene güveniyorsanız yeniden katılın; grup sürümünün daha yeni olması tek başına yeterli kanıt değildir.

**Gruba yeniden katıl**'a veya **Daveti reddet**'e dokunun ya da sonra karar vermek için **İptal**'e dokunun. Denetim başarısız olursa **Yeniden dene**'ye dokunun.

**Yerel grubu silme.**

> Bu, grubun yerel geçmişini, durumunu, taslağını ve indirilen medyasını bu cihazdan siler. Diğer üyeler etkilenmez. Yeniden katılmak, grupta hâlâ bulunan birinden yeni bir davet gerektirir.

Grup bilgisinde **Sohbet geliştirici araçları**'nı açın, **Yerel Grubu Sil**'e dokunun ve onaylayın.

**Karantinadaki gruplar.** White Noise, şifreleme durumunu güvenli biçimde yükleyemediğinde kayıtlı bir grubu karantinaya alır. **Ayarlar > Geliştirici araçları**'nı açın, **Geliştirici araçları**'nı açın, ardından **Karantinadaki Gruplar**'ı açın. Çoğu neden için **Kurtarmayı Yeniden Dene**'ye dokunun. **Yükleme başarısız** göründüğünde **Yüklemeyi Yeniden Dene**'ye dokunun. Yeniden deneme geçmişinizi korur; doğrulama ve üyelik olduğu gibi kalır. **Kurtarma yeniden denenemedi** görünürse daha sonra deneyin. **Geri sarma sonrası geri yükleme başarısız oldu** için yeniden deneme yoktur. Grubu geri yüklemek için uygulamayı yeniden başlatın. Kayıtlı tüm gruplar yüklendiğinde ekran bunu bildirir.

## İlgili

- [Mesajlar](/docs/using/messages/ios)
- [Ayarlar](/docs/settings/ios)
- [Android'de gruplar](/docs/using/groups/android)

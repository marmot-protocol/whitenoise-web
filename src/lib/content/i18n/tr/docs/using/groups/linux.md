# Gruplar

Windows ve Linux'ta White Noise ile grup sohbeti oluşturun ve yönetin.

Bu kılavuz `v2026.11.27-build.2` sürümünü temel alır (bkz. [uyumluluk](/docs/compatibility#linux-and-windows)) ve Windows ile Linux için geçerlidir. Ekran görüntüleri, yapay çevrimdışı verilerle Linux uygulamasının `v2026.10.6-build.1` sürümünü gösterir. İstemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Grup oluşturma

1. Chats (Sohbetler) bölümünde **New chat** (Yeni sohbet) öğesini açın, ardından **New group** (Yeni grup) öğesini seçin.
2. Bir **Group name** (Grup adı) girin.
3. Grup fotoğrafı için isterseniz **Choose image** veya **Create from emoji** seçeneğini kullanın. Kurulum sırasında seçtiğiniz fotoğrafı **Remove** ile kaldırabilirsiniz.
4. **Members** (Üyeler) bölümünde kişilerinizi arayın veya bir ya da daha fazla açık anahtar yapıştırıp **Add** düğmesini seçin. Nostr adresi kullanıyorsanız **Look up** seçeneğini kullanıp bulunan kişiyi doğrulayın.
5. İsterseniz **Description** alanına açıklama ekleyin ve **Disappearing messages** bölümünde kaybolan mesajlar için süre seçin.
6. **Create group** (Grubu oluştur) düğmesini seçin.

Grubun adı ve sizden başka en az bir üyesi olana kadar **Create group** düğmesi kullanılamaz. Grup oluşturulduktan sonra başkalarını davet etmek için **Members** bölümünü kullanın.

## Bir daveti kabul etme

Bekleyen sohbeti açın ve **Accept** (Kabul et) öğesine tıklamadan önce sizi kimin davet ettiğini inceleyin. Reddetmek için **Decline** (Reddet) öğesine tıklayın ve onaylayın. Reddetmek sohbeti listenizden kaldırır; daha sonra katılmak için başka bir davet gerekir.

## Grup ayarlarını veya üyeleri açma

**Group settings** (Grup ayarları) ekranını açmak için görüşmenin adına, profil resmine veya başlıktaki ayarlar düğmesine tıklayın. Ayrı **Members** düğmesi üye listesini açar. Grup ayarlarındaki **Group relays** bölümünde grubun kullandığı röleleri görebilirsiniz.

Üyeler grubun adını, açıklamasını, fotoğrafını ve kaybolan mesajların süresini görebilir. Grup bilgilerini, üyeleri ve yönetici yetkilerini değiştiren denetimler yalnızca yöneticilere görünür.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Kurgusal Acorn expedition grubunun fotoğrafını, açıklamasını ve Rename düğmesini gösteren grup ayarları." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Önceki bir sürümde tek üyeli kurgusal bir grubun ayarları. Davetlerin ulaşıp ulaşmadığı test edilmedi. Büyütmek için görseli seçin.</figcaption></figure>

## Grup ayrıntılarını düzenleme

Yönetici olarak Group settings (Grup ayarları) öğesini açın:

- Yeni bir **Group name** (Grup adı) girin ve **Rename** (Yeniden adlandır) öğesine tıklayın.
- Açıklamanın yanındaki **Edit** (Düzenle) öğesine tıklayın, değiştirin, ardından **Save** (Kaydet) öğesine tıklayın. **Cancel** (İptal) mevcut açıklamayı korur.
- **Change photo** (Fotoğrafı değiştir) öğesine tıklayın, ardından **From file** (Dosyadan) veya **From emoji** (Emojiden) öğesini seçin.

Bu değişiklikler grupla paylaşılır. Bir fotoğrafın kodu çözülemezse PNG veya JPEG deneyin.

**Search images** (Görsel ara) başka bir fotoğraf seçeneğidir. Web görsel araması harici bir arama hizmetine ve görsel sunucularına bağlanır; bu isteklerin yapılmasını istemiyorsanız yerel bir dosya kullanın.

## Üyeleri davet etme ve yönetme

1. **Members** (Üyeler) öğesini açın.
2. Yönetici olarak **Add member** (Üye ekle) altına bir `npub`, onaltılık açık anahtar, `name@domain` veya `.bit` adresi girin.
3. İstendiğinde **Look up** (Ara) öğesini kullanın, ardından **Invite** (Davet et) öğesini kullanın.

Mevcut bir üye için **...** menüsünü açın. Yöneticiler **Promote** (Yönetici yap), **Demote** (Yöneticilikten çıkar) veya **Remove** (Kaldır) öğesini seçip ardından onay mesajını inceleyebilir. Yönetici yaptığınız kişi üye ekleyip çıkarabilir ve grup ayrıntılarını değiştirebilir. Yöneticilikten çıkardığınız kişi grupta normal üye olarak kalır.

> Bir üyeyi çıkarmak, yeni grup mesajlarına erişimini keser. Onun zaten sakladığı mesajları, dosyaları, dışa aktarımları veya ekran görüntülerini silemez.

Kendi yönetici satırınızda **Step down** (Yöneticilikten çekil), sizi grupta tutarken yönetici haklarınızı kaldırır. Bu hakları size ancak başka bir yönetici geri verebilir.

Üyeler, yönetici olmadan başka bir kişinin satırındaki **Nickname** (Takma ad) öğesini kullanabilir. Takma adı girin ve Enter'a basın. Bu, kişinin herkese açık adını veya grup üyeliğini değil, yerel bir etiketi değiştirir.

## Kaybolan mesajları ayarlama

> Zamanlayıcıyı değiştirmek, yeni mesajların yanı sıra sohbette zaten bulunan mesajları da etkiler. Herkes için geçerlidir. Bir zamanlayıcı, birinin kaydettiği, dışa aktardığı, ilettiği veya ekran görüntüsünü aldığı kopyaları kaldıramaz.

Yönetici olarak Group settings (Grup ayarları) öğesini açın ve **Disappearing messages** (Kaybolan mesajlar) altında **Off** (Kapalı), **1h**, **1d**, **1w** veya **4w** öğesini seçin. İstemi inceleyin ve değişikliği uygulamak için **Change timer** (Zamanlayıcıyı değiştir) öğesine tıklayın. Yönetici olmayanlar mevcut zamanlayıcıyı görür ancak değiştiremez.

## Sessize alma, arşivleme veya gruptan ayrılma

Bir sohbeti sessize almak için sohbet listesindeki satırına sağ tıklayın ve **Mute** (Sessize al) öğesini seçin. **Unmute** (Sesi aç) uyarıları yeniden açar. Bu, genel [bildirim ayarlarından](/docs/using/notifications/linux) ayrıdır.

Aynı menüdeki **Archive** (Arşivle), sohbetten ayrılmadan sohbeti ana sohbet listesinden gizler. Tüm sohbetlerde arama, arşivlenmiş sohbetlerdeki yerel olarak saklanan mesajları yine de bulabilir.

> Gruptan ayrıldığınızda size yeni mesaj gelmez. Yeniden katılmak için yeni bir davete ihtiyacınız olur. Grubu başka birinin yönetmesi gerekiyorsa ayrılmadan veya yöneticilikten çekilmeden önce onu yönetici yapın.

Grup ayarlarını açın, **Leave group** seçeneğine tıklayın, **Leave this group?** mesajını okuyun ve **Leave** ile onaylayın.

> **Grubu silmeden önce:** Son üye sizseniz grup ayarlarında **Leave group** yerine **Delete group** görünür. Silme işlemi görüşmeyi ve mesajlarını bu cihazdan kaldırır ve geri alınamaz. Saklamak istediğiniz içeriği önce dışa aktarın.

Grubu silmek için **Delete group** seçeneğini seçin, **Delete this group?** mesajını okuyun ve **Delete** ile onaylayın.

## Sohbet dökümünü kaydetme

Grup ayarlarındaki **Export chat** seçeneği **HTML** ve **Markdown** biçimlerini sunar. Bu işlem yüklenmiş geçmişten okunabilir dosyalar oluşturur. Dosyalar hesabınızı geri yüklemek için kullanılamaz. Dışa aktarma uyarısı ve adımları için [Mesajlar](/docs/using/messages/linux#export-a-conversation) bölümüne bakın.

## İlgili

- [Mesajlar](/docs/using/messages/linux)
- [Kişiler](/docs/using/contacts/linux)
- [Bildirimler](/docs/using/notifications/linux)

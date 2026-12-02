# Gruplar

Linux için White Noise'ta bir grup oluşturun, davetleri inceleyin ve üyeleri yönetin.

Metin, [gözden geçirilmiş Linux kaynağını](/docs/compatibility#linux) izler. Ekran görüntüleri, yapay çevrimdışı verilerle `v2026.10.6-build.1` sürümünü gösterir. Denetimler farklılık gösterebilir; istemciler arası mesajlaşma ve tam kurtarma doğrulanmamıştır.

## Grup oluşturma

1. Chats (Sohbetler) bölümünde **New chat** (Yeni sohbet) öğesini açın, ardından **New group** (Yeni grup) öğesini seçin.
2. Bir **Group name** (Grup adı) girin.
3. İsteğe bağlı olarak grup fotoğrafı için **Choose image** (Görsel seç) veya **Create from emoji** (Emojiden oluştur) öğesine tıklayın. **Remove** (Kaldır), kurulum sırasında seçtiğiniz fotoğrafı temizler.
4. **First member** (İlk üye) altında kişilerinizi arayıp birini seçin veya bir Nostr adresi yapıştırın.
5. Bir adres için **Look up** (Ara) görünürse aramayı tamamlayın, ardından **Create group** (Grup oluştur) öğesine tıklayın.

Linux bir ilk üye gerektirir; bu akışla boş bir grup oluşturamazsınız. Oluşturduktan sonra daha fazla kişiyi davet etmek için Members (Üyeler) öğesini kullanın.

## Bir daveti kabul etme

Bekleyen sohbeti açın ve **Accept** (Kabul et) öğesine tıklamadan önce sizi kimin davet ettiğini inceleyin. Reddetmek için **Decline** (Reddet) öğesine tıklayın ve onaylayın. Reddetmek sohbeti listenizden kaldırır; daha sonra katılmak için başka bir davet gerekir.

## Grup ayarlarını veya üyeleri açma

**Group settings** (Grup ayarları) öğesini açmak için sohbet adına veya avatarına ya da üst başlıktaki **Settings** (Ayarlar) denetimine tıklayın. Ayrı **Members** (Üyeler) denetimi üye listesini açar.

Üyeler grubun adını, açıklamasını, fotoğrafını ve kaybolan mesaj zamanlayıcısını görebilir. Grup ayrıntılarını değiştirme, kişileri davet etme ve yönetici haklarını yönetme denetimlerini yalnızca yöneticiler görür.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Kurgusal Acorn keşif grubunun fotoğrafını, açıklamasını ve Rename denetimini gösteren grup ayarları." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Yönettiğiniz bir grubu düzenlemek için Group settings öğesini açın. Ekran görüntüsü kurgusal, tek üyeli bir grup kullanır; davet iletimi test edilmedi. Büyütmek için görsele tıklayın.</figcaption></figure>

## Grup ayrıntılarını düzenleme

Yönetici olarak Group settings (Grup ayarları) öğesini açın:

- Yeni bir **Group name** (Grup adı) girin ve **Rename** (Yeniden adlandır) öğesine tıklayın.
- Açıklamanın yanındaki **Edit** (Düzenle) öğesine tıklayın, değiştirin, ardından **Save** (Kaydet) öğesine tıklayın. **Cancel** (İptal) mevcut açıklamayı korur.
- **Change photo** (Fotoğrafı değiştir) öğesine tıklayın, ardından **From file** (Dosyadan) veya **From emoji** (Emojiden) öğesini seçin.

Bu değişiklikler grupla paylaşılır. Bir fotoğrafın kodu çözülemezse PNG veya JPEG deneyin.

**Search images** (Görsel ara) başka bir fotoğraf seçeneğidir. Web görsel aramasını kullanmak, harici bir arama hizmetiyle ve görsel barındırıcılarıyla iletişim kurar; bu isteklerin yapılmasını istemiyorsanız yerel bir dosya kullanın.

## Üyeleri davet etme ve yönetme

1. **Members** (Üyeler) öğesini açın.
2. Yönetici olarak **Add member** (Üye ekle) altına bir `npub`, onaltılık açık anahtar, `name@domain` veya `.bit` adresi girin.
3. İstendiğinde **Look up** (Ara) öğesini kullanın, ardından **Invite** (Davet et) öğesini kullanın.

Mevcut bir üye için **...** menüsünü açın. Yöneticiler **Promote** (Yönetici yap), **Demote** (Yöneticilikten çıkar) veya **Remove** (Kaldır) öğesini seçebilir, ardından onayı inceler. Yönetici yaptığınız kişi üye ekleyip çıkarabilir ve grup ayrıntılarını değiştirebilir. Yöneticilikten çıkardığınız kişi grupta normal üye olarak kalır.

> Bir üyeyi çıkarmak, yeni grup mesajlarına erişimini keser. Onun zaten sakladığı mesajları, dosyaları, dışa aktarımları veya ekran görüntülerini silemez.

Kendi yönetici satırınızda **Step down** (Çekil), sizi grupta tutarken yönetici haklarınızı kaldırır. Bu hakları başka bir yönetici size geri vermelidir.

Üyeler, yönetici olmadan başka bir kişinin satırındaki **Nickname** (Takma ad) öğesini kullanabilir. Takma adı girin ve Enter'a basın. Bu, kişinin herkese açık adını veya grup üyeliğini değil, yerel bir etiketi değiştirir.

## Kaybolan mesajları ayarlama

> Zamanlayıcıyı değiştirmek, yeni mesajların yanı sıra sohbette zaten bulunan mesajları da etkiler. Herkes için geçerlidir. Bir zamanlayıcı, birinin kaydettiği, dışa aktardığı, ilettiği veya ekran görüntüsünü aldığı kopyaları kaldıramaz.

Yönetici olarak Group settings (Grup ayarları) öğesini açın ve **Disappearing messages** (Kaybolan mesajlar) altında **Off** (Kapalı), **1h**, **1d**, **1w** veya **4w** öğesini seçin. Uygulamak için istemi inceleyin ve **Change timer** (Zamanlayıcıyı değiştir) öğesine tıklayın. Yönetici olmayanlar mevcut zamanlayıcıyı, değiştirme denetimleri olmadan görür.

## Sessize alma, arşivleme veya ayrılma

Bir sohbeti sessize almak için sohbet listesindeki satırına sağ tıklayın ve **Mute** (Sessize al) öğesini seçin. **Unmute** (Sesi aç) uyarıları yeniden açar. Bu, genel [bildirim ayarlarından](/docs/using/notifications/linux) ayrıdır.

Aynı menüdeki **Archive** (Arşivle), sohbetten ayrılmadan sohbeti ana sohbet listesinden gizler. Tüm sohbetlerde arama, arşivlenmiş sohbetlerdeki yerel olarak saklanan mesajları yine de bulabilir.

> Ayrılmak, sizin için yeni mesajları durdurur. Yeniden katılmak için yeni bir davete ihtiyacınız olur. Grubu başka birinin yönetmesi gerekiyorsa ayrılmadan veya yöneticilikten çekilmeden önce onu yönetici yapın.

Group settings (Grup ayarları) öğesini açın, **Leave group** (Gruptan ayrıl) öğesine tıklayın ve **Leave** (Ayrıl) ile onaylayın.

## Bir dökümü kaydetme

Group settings, **HTML** ve **Markdown** seçenekleriyle **Export chat** (Sohbeti dışa aktar) öğesini içerir. Bunlar, yüklenmiş sohbet penceresinden okunabilir dosyalar üretir; geri yüklenebilir bir hesap yedeği değildir. Dışa aktarma uyarısını ve adımlarını [Mesajlar](/docs/using/messages/linux#export-a-conversation) sayfasında okuyun.

## İlgili

- [Mesajlar](/docs/using/messages/linux)
- [Kişiler](/docs/using/contacts/linux)
- [Bildirimler](/docs/using/notifications/linux)

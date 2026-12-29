# 傳送訊息

你和朋友都需要 White Noise 或其他相容的 Marmot 用戶端，且帳號已連線並已發布邀請金鑰。以 `npub` 開頭的 Nostr 公鑰用來識別對方；僅有 Nostr 個人檔案，並不表示對方已準備好接收加密聊天邀請。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)），適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

## 檢查你的設定

開始第一次聊天前，Chats 會顯示簡短的核對清單。先檢查 **Connect to relays** 和 **Publish your key package**。用 **Check now** 重試連線到中繼站，用 **Check for a key package** 查找已有的金鑰套件。如果還沒有發布，請選擇 **Publish**。完成後，該行會顯示 **Key package published**。

如果你的帳號使用遠端簽署工具，請保持它開啟，並在那裡核准請求。即使中繼已連線，簽署工具中斷連線仍可能延誤操作。

<a id="start-with-a-nostr-address-instead"></a>

## 開始一對一聊天

1. 在 Chats 或核對清單中選擇 **New chat**。
2. 在 **Search by name or Nostr address, or paste a public key...** 中，輸入聯絡人的姓名或 `name@example.com` 這類 Nostr 位址，也可貼上對方的 `npub`。
3. 選擇對方。貼上公開金鑰或找到位址後，會顯示 **Start chat**。如果你們已有對話，則會顯示 **Open chat**。White Noise 會建立並開啟對話。

如果搜尋顯示 **This key has a typo.**，請逐一對照原公開金鑰的字元。也可以開啟朋友的聯絡人頁面，選擇 **Start chat**。有關儲存聯絡人的方式，請參閱[聯絡人](/docs/using/contacts/linux)。

在使用公開金鑰開始聊天前，請透過可信管道核實公開金鑰。任何人都可以用你熟悉的姓名和照片發布個人檔案。

## 建立群組

1. 在 **New chat** 中，選擇 **New group**（新增群組）。
2. 輸入 **Group name**。照片、**Description** 和 **Disappearing messages** 都是可選項。
3. 在 **Members** 中搜尋聯絡人，或貼上一個或多個公開金鑰，再選擇 **Add**。如果輸入的是 Nostr 位址，請選擇 **Look up**，並核對找到的人。
4. 選擇 **Create group**。

群組裡至少還要有一位其他成員。有關管理方式，請參閱[群組](/docs/using/groups/linux)。

如果因為有人沒有邀請金鑰而建立失敗，請缺少金鑰的人開啟相容的用戶端，連線到中繼站並發布金鑰套件。

## 傳送你的第一則訊息

1. 開啟對話。空白聊天會顯示 **No messages yet**。
2. 在 **Send a message...**（傳送訊息）中輸入內容。
3. 按 **Enter** 傳送。按 **Shift+Enter** 換行。

預期結果：你的文字出現在對話中。本機的傳送結果並不能證明有人已收到或讀過訊息。離線時編寫的訊息會留在此裝置的傳送佇列中，等待重新連線。刪除保管庫或移除帳號無法解決連線問題，還會捨棄仍在等待傳送的訊息。

如果看到 **You can't send messages to someone you blocked.**，請核實此人的身分。只有在你想恢復私訊時才選擇 **Unblock**。遇到其他故障，請保留錯誤詳細資訊，參閱[訊息送達問題](/docs/troubleshooting/delivery)和[診斷](/docs/settings/linux/diagnostics)。

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="訊息輸入欄內有虛構的草稿「松鼠借走了會議議程」，還顯示了附件和麥克風控制項。" loading="lazy" width="692" height="107" /></a><figcaption class="type-small">較早版本中的一條虛構草稿。迴紋針用於新增附件，麥克風用於開始錄音。沒有傳送任何內容。選擇圖片可放大。</figcaption></figure>

## 回應邀請

待處理的對話會顯示 **You were invited to this chat.** 或 **You were invited to this group.**。選擇 **Accept** 加入，或選擇 **Decline** 拒絕。拒絕後，聊天會從清單中移除，日後要加入需要重新獲得邀請。接受前請查看邀請內容。請使用拒絕操作，移除帳號無法代替這一步。

要分享自己的位址，請開啟 **Settings > Account & devices**，選擇 **Public key (npub)** 旁的 **Copy**。只分享 npub，切勿分享私鑰 `nsec` 或備份密碼。

# 傳送訊息

雙方都需要 White Noise 或其他相容的 Marmot 用戶端，且帳號已連線並已發布邀請金鑰。以 `npub` 開頭的 Nostr 公鑰用來識別一個人；僅有 Nostr 個人檔案，並不表示對方已準備好接收加密聊天邀請。

文字內容依據[已審閱的 Linux 原始碼](/docs/compatibility#linux)。截圖顯示的是 `v2026.10.6-build.1` 搭配模擬的離線資料。控制項可能有所不同；跨用戶端傳訊和完整還原尚未經過驗證。

## 檢查你的設定

如果 Chats（聊天）顯示 **Get started**（開始使用），請先檢查 **Connect to relays**（連線至中繼）和 **Publish your key package**（發布你的金鑰套件）。使用 **Check now**（立即檢查）重新整理等待中的檢查，必要時再使用 **Publish**（發布）。完成的金鑰套件列會顯示 **Key package published**（金鑰套件已發布）。

如果你的帳號使用遠端簽署工具，請保持它開啟，並在那裡核准請求。即使中繼已連線，簽署工具中斷連線仍可能延誤操作。

## 開始一對一聊天

1. 從 Chats 或 **Get started** 檢查清單中選擇 **New chat**（新聊天）。
2. 使用 **Search contacts...**（搜尋聯絡人）尋找已儲存的聯絡人。
3. 選取該聯絡人。White Noise 會建立並開啟對話。

你也可以開啟某人的聯絡人頁面並選擇 **Start chat**（開始聊天）。如果對方不在你的聯絡人清單中，請參閱[聯絡人](/docs/using/contacts/linux)。

## 改用 Nostr 位址開始

新聊天的聯絡人搜尋只是聯絡人挑選器，不是行動版的位址輸入畫面。若要與尚未儲存為聯絡人的人建立群組：

1. 在 **New chat** 中，選擇 **New group**（新增群組）。
2. 輸入 **Group name**（群組名稱）。相片為選填。
3. 在 **First member**（第一位成員）中貼上對方的 npub，或搜尋並選取一位聯絡人。
4. 選擇 **Create group**（建立群組）。如果你輸入的位址需要解析，該動作可能會先顯示 **Look up**（查詢）；建立群組前，請先檢視解析出的對象。

群組除了你之外，至少還需要一位成員。這個步驟會建立群組，並不提供一對一聊天專用的查詢功能。管理方式請參閱[群組](/docs/using/groups/linux)。

如果因為對方沒有邀請金鑰而建立失敗，請對方開啟相容的用戶端、連線到中繼，並發布金鑰套件。再次嘗試之前，請透過你信任的管道確認對方的公鑰。

## 傳送你的第一則訊息

1. 開啟對話。空白的聊天會顯示 **No messages yet**（尚無訊息），並邀請你傳送第一則訊息。
2. 在 **Send a message...**（傳送訊息）中輸入內容。
3. 按 **Enter** 傳送。按 **Shift+Enter** 換行。

預期結果：你的文字會出現在對話中。本機的傳送結果並不能證明對方已收到或讀過訊息。離線撰寫的訊息會進入裝置的傳送佇列，等待重新連線；請不要為了解決連線問題而刪除保管庫或移除帳號。

如果你看到 **You can't send messages to someone you blocked**（你無法傳送訊息給已封鎖的人），請確認對方的身分，只有在想恢復直接傳訊時才選擇 **Unblock**（解除封鎖）。其他失敗的情況，請保留錯誤詳細資料，並參閱[傳送問題](/docs/troubleshooting/delivery)和 [Linux 診斷](/docs/settings/linux/diagnostics)。

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="訊息輸入框中有虛構草稿 The squirrels borrowed the meeting agenda，並附有附件和麥克風控制項。" loading="lazy" width="692" height="107" /></a><figcaption class="type-small">真實輸入框中的虛構草稿。迴紋針可新增附件；麥克風可開始錄音。未傳送任何內容。選取圖片可放大檢視。</figcaption></figure>

## 回應邀請

待處理的對話會顯示 **You were invited to this group.**（你已受邀加入此群組。）選擇 **Accept**（接受）即可加入，或選擇 **Decline**（拒絕）予以回絕。接受前請先閱讀邀請內容；不要用移除帳號的方式來拒絕邀請。

若要分享你自己的位址，請開啟 **Settings > Keys & identity > Identity**（設定 > 金鑰與身分 > 身分），然後使用 **Public key (npub)**（公鑰 (npub)）旁的 **Copy**（複製）。請分享 npub，絕對不要分享你的 `nsec` 私鑰或備份密碼。

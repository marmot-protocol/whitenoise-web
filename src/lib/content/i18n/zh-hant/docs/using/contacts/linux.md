# 聯絡人

開啟 **Contacts**（聯絡人），即可瀏覽 **People**（聯絡人）清單、開始對話，或在不同用戶端之間移轉聯絡人清單。

文字內容依據[已審閱的 Linux 原始碼](/docs/compatibility#linux)。截圖顯示的是 `v2026.10.6-build.1` 搭配模擬的離線資料。控制項可能有所不同；跨用戶端傳訊和完整還原尚未經過驗證。

## 開啟聯絡人並開始聊天

1. 在 People 清單中選取一個人。
2. 檢視對方的名稱和公鑰。頁面也會在可用時顯示金鑰套件狀態、共同的中繼，以及共同的群組。
3. 按一下 **Start chat**（開始聊天）。

你也可以在 Chats（聊天）中使用 **New chat**（新聊天），並在聯絡人選擇器中搜尋。請參閱[傳送訊息](/docs/get-started/first-message/linux)。

顯示名稱並不是唯一的識別碼。在依賴熟悉的名稱或圖片之前，請透過你已信任的管道比對對方的公鑰。

## 為某人設定私人暱稱

1. 開啟該聯絡人。
2. 在 **Nickname**（暱稱）中輸入標籤。
3. 按 Enter 儲存。

暱稱只會變更你本機的標籤，不會變更對方已發布的 Nostr 個人檔案。清除欄位並按 Enter 即可移除暱稱。暱稱僅存在於本機，但聯絡人匯出檔會包含它們，因此請不要把匯出檔當成只含公開資訊而隨意分享。

## 複製或顯示聯絡人的公鑰

按一下 `npub` 旁的 **Copy**（複製），或按一下 **Show as QR**（以 QR 碼顯示）來顯示對方的 QR 碼。若要改為分享你自己的帳號，請開啟[你的個人檔案](/docs/using/profiles/linux#share-your-public-key)。

## 匯出聯絡人

> 匯出的聯絡人檔案可在 White Noise 之外讀取。它包含名稱、公鑰、你的私人暱稱以及封鎖狀態。請將它儲存在適當的位置，並在分享前先檢查。

1. 開啟 Contacts。
2. 在聯絡人欄的底部，按一下 **Export CSV**（匯出 CSV）或 **Export JSON**（匯出 JSON）。
3. 在儲存對話框中選擇檔案的目的地。

當你有聯絡人時，才會出現這些按鈕。這是聯絡人清單的匯出，不是你的帳號、訊息或群組加密狀態的備份。

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="空白的 People 欄，有 Search contacts 和 Import contacts 控制項。" loading="lazy" width="365" height="250" /></a><figcaption class="type-small">People 欄包含聯絡人搜尋和 Import contacts。有聯絡人之後才會出現匯出控制項。選取圖片可放大檢視。</figcaption></figure>

## 匯入聯絡人

> 匯入會透過追蹤操作，將人員新增到你的 Nostr 聯絡人清單。你已發布的聯絡人清單不是私人通訊錄。對於新加入的記錄，暱稱和封鎖狀態會在本機還原。

1. 開啟 Contacts，並按一下欄位底部的 **Import contacts**（匯入聯絡人）。
2. 選擇聯絡人的 `.csv` 或 `.json` 匯出檔。
3. 等待結果，其中會回報有多少聯絡人已新增、已略過或失敗。

現有聯絡人和重複的公鑰會被略過，而不會被覆寫。匯入的名稱不會取代對方已發布的個人檔案名稱，該名稱是從 Nostr 擷取的。

請以 White Noise Linux 的匯出檔作為要遵循的格式。CSV 檔案需要完全相同的標頭 `name,npub,nickname,blocked`，且 blocked 欄位中須為 `true` 或 `false`。JSON 檔案需要一個記錄陣列，其中須恰好包含 `name`、`npub`、`nickname`（字串）和 `blocked`（布林值）。每個公鑰都必須是有效的 `npub`。

如果匯入失敗，請修正所指出的記錄後再匯入一次。若是中繼錯誤，請在重試之前查看 [Linux 設定](/docs/settings/linux)；已新增的聯絡人會被略過。

## 移除或封鎖某人

> 移除聯絡人會變更你已發布的聯絡人清單。它不會將你們任何一方從你們已共同所在的群組中移除。

在聯絡人頁面上，選擇 **Remove contact**（移除聯絡人）並確認 **Remove**（移除）。

封鎖是另一個本機動作。選擇 **Block**（封鎖）並確認，即可隱藏對方的訊息，並阻止與對方直接傳訊。該封鎖不會發布任何內容。**Unblock**（解除封鎖）可以還原。封鎖不會將對方從共同的群組中移除，也不會刪除對方已收到的訊息；請參閱[隱私控制](/docs/using/privacy/linux)。

## 相關內容

- [你的個人檔案](/docs/using/profiles/linux)
- [群組](/docs/using/groups/linux)
- [隱私控制](/docs/using/privacy/linux)

# 聯絡人

導覽列中的 **People** 會列出你的聯絡人。你可以從這裡開啟與某人的聊天，也可以在用戶端之間遷移聯絡人清單。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)），適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

## 開啟聯絡人並開始聊天

1. 在 People 清單中選取一位朋友。
2. 檢視對方的名稱和公鑰。頁面也會在可用時顯示金鑰套件狀態、共同的中繼，以及共同的群組。
3. 按一下 **Start chat**（開始聊天）。

你也可以在 Chats（聊天）中使用 **New chat**（新聊天），並在聯絡人選擇器中搜尋。請參閱[傳送訊息](/docs/get-started/first-message/linux)。

顯示名稱並不是唯一的識別碼。在依賴熟悉的名稱或圖片之前，請透過你已信任的管道比對對方的公鑰。

## 為某人設定私人暱稱

1. 開啟該聯絡人。
2. 在 **Nickname**（暱稱）中輸入標籤。
3. 按 Enter 儲存。

暱稱只會變更你在本機看到的名稱，不會修改朋友已發布的 Nostr 個人檔案。要移除暱稱，請清空欄位並按 Enter。暱稱保留在此裝置上，但會包含在聯絡人匯出檔案中，因此請將匯出檔案視為私密資料。

## 新增私人備註和照片

> **登出前：** 登出帳號時，私人備註和照片會從此裝置刪除。設定備份不包含這些內容。

1. 開啟此聯絡人，找到 **PRIVATE NOTE AND PHOTO**。
2. 選擇 **Edit private note and photo**。
3. 在 **Private note** 中輸入備註，再用 **Choose photo** 或 **Change photo** 設定只有你能看到的圖片。**Remove private photo** 可清除圖片。
4. 選擇 **Save**。

備註和照片會在裝置保管庫中加密，不會發布。聯絡人匯出檔案也不包含它們。

## 複製或顯示聯絡人的公鑰

在 **IDENTITY** 下點選 `npub` 旁的 **Copy**，或讓對方掃描顯示的 QR 碼。若要分享你自己的帳號，請開啟[你的個人檔案](/docs/using/profiles/linux#share-your-public-key)。

## 匯出聯絡人

> 匯出的聯絡人檔案可在 White Noise 之外讀取。它包含名稱、公鑰、你的私人暱稱以及封鎖狀態。請將它儲存在適當的位置，並在分享前先檢查。

1. 開啟 **People**。
2. 在聯絡人欄的底部，按一下 **Export CSV**（匯出 CSV）或 **Export JSON**（匯出 JSON）。
3. 在儲存對話框中選擇檔案的目的地。

有聯絡人後，這些按鈕才會出現。匯出的檔案只包含聯絡人清單，無法備份你的帳號、訊息、私人備註或群組加密狀態。

<figure><a href="/docs/linux/contacts.svg"><img src="/docs/linux/contacts.svg" alt="較早版本中沒有聯絡人的 People 欄，顯示聯絡人搜尋和 Import contacts 控制項。" loading="lazy" width="365" height="250" /></a><figcaption class="type-small">較早版本的 People 欄，提供聯絡人搜尋和 Import contacts。有聯絡人後才會出現匯出控制項。選擇圖片可放大。</figcaption></figure>

## 匯入聯絡人

> 匯入會透過追蹤操作，將人員新增到你的 Nostr 聯絡人清單。你已發布的聯絡人清單不是私人通訊錄。對於新加入的記錄，暱稱和封鎖狀態會在本機還原。

1. 開啟 **People**，然後點選欄底部的 **Import contacts**。
2. 選擇聯絡人的 `.csv` 或 `.json` 匯出檔。
3. 等待介面顯示 **Contacts imported:**，以及新增、跳過和失敗的數量。

現有聯絡人和重複的公開金鑰會被跳過，並保持原樣。應用程式會從 Nostr 取得聯絡人的公開名稱，匯入的名稱不會替換它。

請以 White Noise 桌面應用程式匯出的檔案為格式範例。CSV 檔案的標頭必須為 `name,npub,nickname,blocked`，其中 blocked 欄填入 `true` 或 `false`。JSON 檔案必須是由記錄組成的陣列，每條記錄必須正好包含 `name`、`npub`、`nickname`（字串）和 `blocked`（布林值）。每個公開金鑰都必須是有效的 `npub`。

如果匯入失敗，請修正提示所指的記錄後重試。遇到中繼站錯誤時，請先參閱 [Linux 和 Windows 設定](/docs/settings/linux#connection)中的 **Settings > Connection**，再重試。已新增的聯絡人會自動跳過。

## 移除或封鎖某人

> 移除聯絡人會變更你已發布的聯絡人清單。它不會將你們任何一方從你們已共同所在的群組中移除。

在聯絡人頁面選擇 **Remove contact**，查看 **Remove this contact?** 提示，然後選擇 **Remove** 確認。

封鎖是單獨的本機操作。選擇 **Block** 並確認後，對方的訊息會隱藏，你也無法與對方私聊。封鎖不會發布任何內容。選擇 **Unblock** 可解除封鎖。封鎖不會將對方從你們共同加入的群組中移除，也不會刪除對方已收到的訊息。參閱[隱私控制項](/docs/using/privacy/linux)。

## 相關內容

- [你的個人檔案](/docs/using/profiles/linux)
- [群組](/docs/using/groups/linux)
- [隱私控制](/docs/using/privacy/linux)

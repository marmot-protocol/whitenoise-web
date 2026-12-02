# 你的個人檔案

編輯你的公開 Nostr 個人檔案，並選擇你在 White Noise for Linux 中使用的帳號。

文字內容依據[已審閱的 Linux 原始碼](/docs/compatibility#linux)。截圖顯示的是 `v2026.10.6-build.1` 搭配模擬的離線資料。控制項可能有所不同；跨用戶端傳訊和完整還原尚未經過驗證。

> 你的個人檔案詳細資料和圖片是公開的。個人檔案圖片會公開上傳到 Blossom，而不是作為加密聊天附件傳送。請只發布你希望別人看到的資訊。

## 編輯你的詳細資料

1. 從導覽列開啟 **Your profile**（你的個人檔案）。
2. 在帳號清單中，檢查標示為 **ACTIVE**（使用中）的帳號。
3. 按一下 **Edit profile**（編輯個人檔案）。
4. 填寫 **DISPLAY NAME**（顯示名稱），並可選擇性填寫 **ABOUT**（關於）、**NIP-05**（`name@example.com`）和 **LIGHTNING**（`you@wallet.com`）。必須有顯示名稱才能發布。
5. 按一下 **Publish changes**（發布變更）或按 Enter。

使用 Tab 在欄位之間移動。**Cancel**（取消）或 Escape 會離開文字編輯，且不會發布草稿。

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="虛構的 Tame Badger 個人檔案，有「Edit profile」和公鑰 QR 碼。" loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">在虛構的離線帳號上編輯個人檔案和分享公鑰。這並未示範個人檔案的發布。選取圖片可放大檢視。</figcaption></figure>

## 變更你的圖片

在編輯個人檔案時，按一下 **Change picture**（變更圖片）或個人檔案頭像，然後從你的電腦中選擇一張圖片。應用程式會將圖片與文字表單分開上傳和發布；取消文字編輯並不會復原該次上傳。請等待 **Uploading picture**（正在上傳圖片）完成。

如果檔案無法讀取或解碼，請選擇另一張圖片。即使你已變更，已發布圖片的副本仍可能留在其他伺服器上。

## 分享你的公鑰

在個人檔案的 **IDENTITY**（身分）卡片中，按一下 `npub` 旁的 **Copy**（複製），或讓別人掃描顯示的 QR 碼。即使你變更了名稱或圖片，公鑰仍會識別這個帳號。

請分享公開的 `npub`，而不是私密的 `nsec`。私鑰的控制項請參閱 [Linux 設定](/docs/settings/linux)。

## 切換帳號

按一下個人檔案帳號清單中的另一個帳號。你也可以按一下左側欄中的頭像，開啟 **Accounts**（帳號）切換器並在那裡選取帳號。

本機金鑰和遠端簽署工具的帳號可以並用。已連線的帳號會繼續在背景接收訊息。應用程式通常會開啟你上次使用的帳號。如果該帳號使用遠端簽署工具，會在等待簽署工具重新連線時先開啟一個本機帳號。

在編輯個人檔案或傳送訊息之前，請檢查目前使用的帳號。切換帳號會清除「搜尋所有聊天」中的搜尋條件和結果。

## 新增另一個帳號

1. 在個人檔案的帳號清單或帳號切換器中，按一下 **Add account**（新增帳號）。
2. 選擇 **I have an nsec**（我有 nsec）、**Generate a new key**（產生新金鑰）、**Connect with a bunker link**（使用 bunker 連結連線）或 **Pair with a remote signer**（與遠端簽署工具配對）。
3. 完成登入流程。如果是遠端簽署工具，請保持其開啟，並在那裡核准連線和所要求的簽署。

[Linux 設定指南](/docs/get-started/install/linux)涵蓋了帳號建立和登入。遠端簽署工具的私鑰會留在該簽署工具中，無法從 White Noise 顯示或匯出。

## 登出或移除帳號

個人檔案頁面上的 **Sign out**（登出）會將本機帳號的金鑰保留在這個裝置的保管庫中。對於遠端簽署工具，它會移除已儲存的簽署工具工作階段並嘗試遠端登出；請保持簽署工具可用，以便再次連線。繼續之前請先閱讀確認訊息。

> **Remove account**（移除帳號）則不同：垃圾桶按鈕會從這個裝置刪除該帳號的金鑰和聊天。此操作無法復原。其他群組成員仍會看到該帳號是成員；移除帳號並不會退出它的群組。在移除任何你需要保留的內容之前，請先閱讀[備份與復原你的帳號](/docs/using/recovery/linux)。

若要移除帳號，請在帳號清單或帳號切換器中按一下它的垃圾桶按鈕，然後確認 **Remove**（移除）。

## 相關內容

- [聯絡人](/docs/using/contacts/linux)
- [Linux 設定](/docs/settings/linux)
- [備份與復原你的帳號](/docs/using/recovery/linux)

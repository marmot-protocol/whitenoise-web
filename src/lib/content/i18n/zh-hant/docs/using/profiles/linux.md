# 你的個人檔案

在 Windows 和 Linux 上的 White Noise 中編輯公開的 Nostr 個人檔案，並選擇要使用的帳號。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)），適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

> 你的個人檔案詳情和照片都是公開的。個人檔案照片會上傳到公開的 Blossom 圖片伺服器，不像聊天附件那樣經過加密。請只發布你願意讓別人看到的資訊。

## 編輯你的詳細資料

> **發布前請注意：** 發布後，你的顯示名稱、個人簡介、已驗證的位址和閃電網路位址會在 Nostr 中繼站上公開。

1. 從導覽列開啟 **Your profile**（你的個人檔案）。
2. 在帳號清單中，檢查標示為 **ACTIVE**（使用中）的帳號。
3. 按一下 **Edit profile**（編輯個人檔案）。
4. 填寫 **DISPLAY NAME**。也可以填寫 **ABOUT**、**VERIFIED ADDRESS**（例如 `name@example.com` 這樣的 NIP-05 Nostr 位址）和 **LIGHTNING**（`you@wallet.com`）。發布時必須填寫顯示名稱。
5. 查看按鈕上方的提示，再選擇 **Publish text changes**。

可以按 Tab 在欄位之間移動。選擇 **Cancel text edit** 會捨棄文字草稿，不會發布。

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="較早版本的虛構個人檔案 Tame Badger，顯示 Edit profile 和公開金鑰 QR 碼。" loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">較早版本的虛構離線帳號，展示如何編輯個人檔案和分享公開金鑰。圖中沒有演示資料發布。選擇圖片可放大。</figcaption></figure>

## 變更你的圖片

> **變更照片前：** 一旦選中新的照片，應用程式會立即上傳並發布，與文字表單分開處理。**Cancel text edit** 無法復原上傳。

編輯個人檔案時，點選 **Change picture** 或個人檔案頭像，然後從電腦中選擇圖片。等待 **Uploading and publishing your picture…** 完成。

如果檔案無法讀取或解碼，請選擇另一張圖片。即使你已變更，已發布圖片的副本仍可能留在其他伺服器上。

## 分享你的公鑰

在個人檔案的 **IDENTITY**（身分）卡片中，按一下 `npub` 旁的 **Copy**（複製），或讓別人掃描顯示的 QR 碼。即使你變更了名稱或圖片，公鑰仍會識別這個帳號。

只分享公開金鑰 `npub`，切勿分享私鑰 `nsec`。有關私鑰控制項，請參閱 [Linux 和 Windows 設定](/docs/settings/linux#account--devices)。

## 切換帳號

按一下個人檔案帳號清單中的另一個帳號。你也可以按一下左側欄中的頭像，開啟 **Accounts**（帳號）切換器並在那裡選取帳號。

本機金鑰和遠端簽署工具的帳號可以並用。已連線的帳號會繼續在背景接收訊息。應用程式通常會開啟你上次使用的帳號。如果該帳號使用遠端簽署工具，會在等待簽署工具重新連線時先開啟一個本機帳號。

在編輯個人檔案或傳送訊息之前，請檢查目前使用的帳號。切換帳號會清除「搜尋所有聊天」中的搜尋條件和結果。

## 新增另一個帳號

1. 在個人檔案的帳號清單或帳號切換器中，按一下 **Add account**（新增帳號）。
2. 要建立新身分，請選擇 **Create an account**。要使用已有的帳號，請選擇 **Use an existing account**，然後用 **Import a secret key (nsec)**、**Connect with a bunker link** 或 **Pair with a remote signer** 登入。
3. 完成登入流程。如果是遠端簽署工具，請保持其開啟，並在那裡核准連線和所要求的簽署。

請參閱[安裝並設定 White Noise](/docs/get-started/install/linux#add-an-account)中的帳號建立和登入步驟。遠端簽署工具的私鑰儲存在簽署工具內，White Noise 無法顯示或匯出。

<a id="sign-out-or-remove-an-account"></a>

## 登出或清除帳號

> **登出前：** **Sign out** 會從此裝置刪除該帳號的私人聯絡人備註和照片。

在個人檔案頁面選擇 **Sign out** 後，介面會詢問 **Sign out of this account?**。本機帳號會把金鑰和聊天保留在此裝置的保管庫中，你無需輸入私鑰即可重新登入。如果帳號使用遠端簽署工具，聊天會保留，重新登入時需要再次連線簽署工具。

> **清除前：** **Sign out and wipe** 會刪除該帳號在此裝置上的金鑰和聊天，且無法復原。如果沒有已連結的裝置，此裝置會先嘗試退出聊天。其他已連結的裝置會保留各自的聊天。請先閱讀[備份與復原你的帳號](/docs/using/recovery/linux)，並備份身分。

要清除帳號，請在其個人檔案頁面選擇 **Sign out and wipe**，查看 **Sign out and wipe your profile?** 提示，再選擇 **Sign out and wipe** 確認。

## 相關內容

- [聯絡人](/docs/using/contacts/linux)
- [Linux 和 Windows 設定](/docs/settings/linux)
- [備份與復原你的帳號](/docs/using/recovery/linux)

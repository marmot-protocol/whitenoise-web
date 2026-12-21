# 安裝並設定 White Noise

macOS 版 White Noise 需要搭載 Apple 晶片且執行 macOS 15.6 或更高版本的 Mac。你可以建立新的個人檔案，也可以使用現有的 Nostr 身分登入。

本指南依據[已審閱的 macOS 原始碼](/docs/compatibility#macos)。擷圖顯示的是使用合成個人檔案的 `v2026.12.21`（建置編號 34）本機組建。

## 取得應用程式

1. 從[下載](/download)或 [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) 下載經公證的磁碟映像檔（`White-Noise-macOS-arm64.dmg`）。
2. 開啟 `.dmg` 檔案，將 **White Noise** 拖移至 **應用程式** 資料夾。
3. 從 **應用程式** 開啟 **White Noise**。直接提供的 DMG 版本會自動檢查更新，你也可以透過 **White Noise > 檢查更新項目…** 手動檢查。

如果你想自行建置應用程式，請按照 [GitHub 上的建置說明](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running)操作。你需要配有 Swift 6 工具鏈的 Xcode，首次建置也需要聯網。

> **從原始碼建置前請注意：** 從 Xcode 執行專案會建置一個名為 **White Noise Dev** 的開發版應用程式。開發版和普通版 White Noise 分開儲存資料。在其中一個版本建立的個人檔案和聊天不會出現在另一個版本中。如果用真實身分測試登入，請先備份該身分的私鑰。

**預期結果：** White Noise 會開啟歡迎介面，顯示 **登入** 和 **註冊**。

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="macOS 版 White Noise 歡迎畫面，包含「登入」與「註冊」按鈕。" loading="lazy" width="480" height="680" /></a><figcaption class="type-small">包含「登入」與「註冊」的 macOS 歡迎畫面。選取圖片可放大檢視。</figcaption></figure>

## 建立新的個人檔案

**你的個人檔案是公開的。** 任何人都可以看到你的名稱、照片和簡介，包括同一網路上使用其他應用程式的人。你可以使用暱稱作為名稱。照片從個人檔案中移除後，仍可能留在網路上。

1. 在歡迎介面點一下 **註冊**。
2. 在 **建立你的個人資料** 介面中輸入 **名稱**。**關於** 可留空，也可以不新增照片。
3. 要新增照片，請點一下 **新增照片**，然後選擇 **選擇檔案…** 或 **在網路上尋找圖片…**。在網路上搜尋時，搜尋詞會傳送給 Openverse。使用前，選取的圖片會複製到公共媒體伺服器。
4. 點一下 **建立個人檔案**。

如果中途離開，White Noise 會顯示 **要捨棄此個人檔案嗎？** 提示。點一下 **捨棄** 可捨棄輸入的內容，點一下 **取消** 可繼續編輯。

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="macOS 版 White Noise 中的「建立你的個人資料」畫面，顯示「名稱」、「關於」、「新增照片」、公開可見提示與「建立個人檔案」。" loading="lazy" width="480" height="680" /></a><figcaption class="type-small">填有合成名稱與「關於」文字的「建立你的個人資料」畫面。選取圖片可放大檢視。</figcaption></figure>

## 使用私鑰登入

公開金鑰（`npub`）是可以分享給別人的位址。登入需要私鑰（`nsec`）。任何拿到你的 `nsec` 的人都能使用你的個人檔案。White Noise 無法找回遺失的私鑰。

1. 在歡迎介面點一下 **登入**。
2. 將以 `nsec` 開頭的金鑰貼上到 **私密金鑰**。
3. 點一下 **登入**。

如果 White Noise 顯示 **此私鑰無效。請檢查後再試一次。**，請確認複製了完整金鑰。登入介面只接受 `nsec`，無法直接用加密的 `ncryptsec1` 備份登入。請參閱[匯入加密備份](/docs/settings/identity#encrypted-backup-import)。

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="macOS 版 White Noise 中的「登入」畫面，包含空白的「私密金鑰」欄位與「使用遠端簽章器」按鈕。" loading="lazy" width="480" height="680" /></a><figcaption class="type-small">「登入」畫面接受 nsec 私鑰，或可切換至「使用遠端簽章器」。選取圖片可放大檢視。</figcaption></figure>

## 使用遠端簽章器登入

使用遠端簽章器時，私鑰留在簽章器應用程式中，White Noise 會向它發出簽署請求。你需要從簽章器取得 NIP-46 bunker 連結。

1. 在 **登入** 介面點一下 **使用遠端簽章器**。
2. 將以 `bunker://` 開頭的連結貼上到 **Bunker 連結**，然後點一下 **繼續**。
3. 在 **允許此簽章器** 下檢查 White Noise 請求的權限。只有核准後才會連線。點一下 **核准並連線**。
4. 在簽章器應用程式中核准連線請求。如果顯示 **需要簽章器核准**，請點一下 **開啟核准頁面**，在瀏覽器中完成後點一下 **我已完成**。

## 完成設定

登入後，White Noise 會逐項檢查 **你的個人資料**、**你追蹤的人**、**你的中繼**、**訊息收件匣**、**這台 Mac 上的聊天** 和 **安全訊息**。每項會顯示 **等待中**、**正在檢查…**、**完成** 或 **已略過**。標有 **查看或略過** 或 **修正後才能繼續** 的項目需要處理。點一下 **查看並繼續** 可查看這些項目。

**儲存中繼站清單前：** 儲存後，該清單會發布為你的公開中繼站清單，取代原有清單。遺漏的中繼站會被移除。核准前請核對每個位址。

- **你的個人資料**：如果 White Noise 沒有找到個人檔案，會請你填寫。點一下 **儲存** 可發布，也可以點一下 **暫時不要** 跳過。
- **你的中繼** 和 **訊息收件匣**：收件匣中繼站負責接收新聊天和群組邀請。如果找不到可用的中繼站清單，請選擇 **使用預設中繼站**，或選擇 **尋找我的中繼**，在此個人檔案曾使用過的中繼站上搜尋。搜尋不會發布任何內容。每個中繼站可以分別設定讀取和寫入用途，請至少保留一個寫入中繼站。發布前，點一下 **檢查變更** 檢查清單。
- **這台 Mac 上的聊天**：只登入無法復原原有聊天或訊息。如果還在用其他裝置，請保留其應用程式和資料，直到你在這台 Mac 上查看過聊天。要帶入另一台裝置的聊天，請參閱[將這台 Mac 連結到另一台裝置](/docs/using/recovery/macos#link-this-mac-to-another-device)。
- **安全訊息** 就緒後才能開啟聊天。

當清單顯示 **可以開始聊天了** 時，請點一下 **開啟聊天**。如果某一步失敗，請點一下 **重試**。如果設定流程無法復原已儲存的登入工作階段，請依照[用私鑰登入](/docs/using/recovery/macos#sign-in-with-your-key)中的說明使用 **恢復登入設定**。若要停止，請點一下 **取消登入**。此個人檔案不會在這台 Mac 上登入，已經做出的變更會保留。

## 選擇分享內容

首次進入聊天介面時，**協助改進 White Noise** 面板會提供兩項分享選項。它們預設都關閉。如果未開啟任何選項就關閉面板，應用程式會將兩項都記錄為拒絕。請參閱 [macOS 診斷和本機記錄](/docs/settings/macos/diagnostics)。

移除應用程式或換用另一台 Mac 前，請[備份私鑰](/docs/using/recovery/macos)，然後參閱[傳送訊息](/docs/get-started/first-message/macos)。

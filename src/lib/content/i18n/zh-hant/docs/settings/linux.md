# Linux 和 Windows 設定

從導覽列開啟 **Settings**。設定介面按類別分組，也可以用 **Search settings** 按名稱查找控制項。以下路徑使用英文標籤。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)）。除非另有說明，否則適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="較早版本的設定類別，包括外觀、一般、通知、金鑰和身分、儲存空間以及進階設定。" loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">較早版本的設定介面。當前版本的類別為 Account &amp; devices、Appearance、Notifications、Chats、Language &amp; speech、Privacy &amp; storage、Connection、Advanced 和 Help &amp; about。選擇圖片可放大。</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## 帳號與裝置

- **Profile & devices** 提供 **Edit profile** 和 **Linked devices**。參閱[你的個人檔案](/docs/using/profiles/linux)。
- **Keys & identity** 可複製或顯示 **Public key (npub)**。
- **Device vault** 提供 **Change vault password**，也可為使用本機私鑰的帳號選擇 **Export encrypted key (ncryptsec)**。
- **Key packages** 中的 **Publish** 和 **Refresh** 可發布或重新整理邀請金鑰，讓別人能夠邀請你加入聊天。
- 在 **Security actions** 中，**Rotate key package now** 會停用當前金鑰套件並上傳新的金鑰套件。這項操作無法備份帳號。**Reveal secret key (nsec)** 會顯示本機帳號的私鑰。

這裡無法顯示或匯出遠端簽署工具的私鑰。變更密碼、連結裝置或移除帳號前，請閱讀[備份與復原你的帳號](/docs/using/recovery/linux)。可在個人檔案中切換帳號，或選擇 **Sign out** 和 **Sign out and wipe**。

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## 外觀

- 在 **Theme** 中選擇 **System**、**Light** 或 **Dark**，也可以選擇 **Browse themes**。將指標懸停在主題上可預覽，移開指標或按 Escape 會還原已儲存的主題。
- **Text & size** 提供 **Message text size** 和 **Interface zoom**。
- **Accent color** 可調整強調色。
- **Interface** 提供 **Hand-drawn filter**、**Theme font**、**Emoji style** 和 **Scroll speed**。
- **Layout** 提供 **Center the conversation**、**Message line limit** 和頭像形狀選項。選擇 **Never** 可讓訊息始終展開。
- 在 **Sharing** 下選擇 **Share this theme** 可向聊天傳送自訂主題。
- **Accessibility** 提供 **Reduce motion** 和 **Increase contrast**。

## 通知

**Desktop alerts** 提供 **Desktop notifications**、**Desktop alert sound**、**Message previews** 和 **Send a test notification**。聲音、預覽和測試控制項都需要先開啟 **Desktop notifications**。**In-app sounds** 提供 **Message tones**。參閱[通知](/docs/using/notifications/linux)。

<a id="general--messaging"></a>

## 聊天

- **Customize composer** 可選擇草稿旁邊顯示哪些捷徑。
- 在 **Quick reactions** 中可設定最多 16 個 **One-tap reactions**。
- **Custom emoji** 可管理已上傳的表情符號，並提供 **Browse emoji sets**。預覽和匯入表情符號集時，應用程式會聯繫圖片伺服器。
- **GM button** 可設定 GM 按鈕傳送的內容。
- **Folders** 可整理聊天並設定自動歸類規則。請參閱[訊息](/docs/using/messages/linux)。

按 Enter 傳送訊息，按 Shift+Enter 換行。

<a id="general--language"></a>
<a id="speech"></a>

## 語言和語音

- **Language and formats** 提供 **Interface language**、**Time format** 和 **Date format**。應用程式介面支援英語、義大利語、德語、日語和韓語。
- **Message translation** 下載約 2.5 GB 的內容後，可在此裝置上翻譯收到的訊息。開啟 **Enable local translation** 即表示你接受 Gemma 條款及禁止使用政策。此功能只在 AppImage 和 Flatpak 等原生 Linux 組建中提供。在 Windows 和可攜版 tar 封存檔中，頁面會顯示 **Message translation is available in native Linux builds.**。
- **On this device** 提供 **Speech to text** 和 **Read aloud**。開啟 **Speech to text** 後會出現 **Transcription model**，開啟 **Read aloud** 後會出現 **Speech model**。在那裡下載對應的模型後，這兩項功能都會在你的裝置上執行。參閱[照片、檔案和語音訊息](/docs/using/media/linux)。

<a id="storage"></a>

## 隱私與儲存空間

- 在 **Disappearing messages** 下，**Default disappearing messages** 會為當前帳號建立的新聊天設定計時器。已有聊天會保留原來的計時器。
- 在 **Usage reporting** 下，**Share usage and diagnostics** 預設關閉。參閱[診斷](/docs/settings/linux/diagnostics)。
- **Media cache** 下有 **Cached attachments** 和 **Clear cache**。
- **Data folder** 中的 **Location** 提供 **Copy** 和 **Open folder**。Windows 上的位置為 `%LOCALAPPDATA%\whitenoise`。
- **Encrypted backups** 提供 **Back up local data**、**Import a backup** 和 **Last backup**。

> **清除或匯入前：** 清除快取會移除儲存在本機快取中的附件。匯入備份會替換此裝置上的設定、草稿、自訂表情符號和主題。備份不包含帳號金鑰、群組加密狀態或訊息記錄。請單獨備份身分，並先閱讀[還原指南](/docs/using/recovery/linux)。

在 Linux 上，並非應用程式的所有檔案都在資料存放資料夾中。設定可能儲存在單獨的設定資料夾中。

## 連線

**Relay status** 會顯示連線狀態。**Published outbox relays** 和 **Published inbox relays** 是你已發布的中繼站清單，可用 **Republish relay lists** 重新發布。**Event fetch relays** 用來開啟連結指向的 Nostr 事件，與聊天使用的中繼站分開。參閱[中繼站](/docs/settings/relays)。

此頁面還提供 **Link previews**、**Trusted link sites**、**Location maps**、**Open locations in**、**Open events in** 和 **Open git patches in**。參閱[隱私控制項](/docs/using/privacy/linux)。

在 **SOCKS5 proxy** 下開啟 **Use a SOCKS5 proxy**，輸入數字格式的 IP 位址和連接埠，選擇 **Save**，再重新啟動 White Noise。**Use username and password** 會將憑證儲存在保管庫中。中繼站名稱由代理解析，檢查媒體託管伺服器時仍使用本機 DNS。外部瀏覽器和其他應用程式不會使用此設定。在 Windows 上，應用程式檢查更新時也不使用代理。在 Linux 上，設定代理後，AppImage 會關閉更新檢查。

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## 進階設定

- **Audit logs** 會在此裝置上記錄群組稽核記錄檔案，預設關閉。參閱[診斷](/docs/settings/linux/diagnostics)。
- **Graphics** 提供 **Renderer**。如果視窗顯示異常，請嘗試 OpenGL 或 CPU，然後重新啟動 White Noise。
- **Startup** 提供 **Launch at login**、**Start minimized to tray**、**Close to tray** 和 **Restore last selected chat on launch**。啟動時最小化的設定在下次啟動時生效。開啟 **Close to tray** 後，關閉視窗時 White Noise 會繼續在系統匣中執行。
- **AI agents** 提供代理連線器的設定提示詞。在將提示詞貼上到你自行執行並信任的代理前，請先檢查內容。提示詞包含當前帳號的公開金鑰 npub，不含私鑰。White Noise 不會替你安裝連線器。
- 在 **Developer** 下，**Developer mode** 可啟用 **Debug** 和 **KP inspector**。日常聊天無需開啟此模式。

在 Windows 上，**Launch at login** 會在你當前使用者帳號的啟動程式中新增 `WhiteNoise`。如果移動了可攜版的資料夾，請關閉此設定後重新開啟，使它指向新位置。

## 說明與關於

- 在 **Support** 下，**Reach out to support** 會開啟與 White Noise 支援團隊的私聊。**Keyboard shortcuts** 列出了快速鍵。
- **Troubleshooting** 提供常見問題的說明連結。
- 查看應用程式版本和 **Updates**。在 Windows 版和 AppImage 中，**Updates** 會顯示更新狀態，並提供 **Check now**。AppImage 還提供 **Automatically download updates**。其他 Linux 套件不顯示更新控制項。參閱[更新 White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date)。

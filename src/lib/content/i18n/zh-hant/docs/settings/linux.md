# Linux 設定

從導覽列開啟 **Settings**（設定）。首頁提供各項工作和類別；一個類別可以有多個頁面。以下路徑使用英文標籤，與應用程式中顯示的相同。

文字依據[已審查的 Linux 原始碼](/docs/compatibility#linux)。擷圖顯示的是 `v2026.10.6-build.1`，使用合成的離線資料。控制項可能有所不同；跨用戶端訊息傳遞和完整復原尚未經過驗證。

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Linux 設定類別，包含 Appearance、General、Notifications、Keys and identity、Storage 和 Advanced。" loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">選擇一個設定類別，然後選擇工作或頁面。選取圖片即可放大。</figcaption></figure>

## 一般和外觀

### General > Startup

選擇 **Launch at login**（登入時啟動）、**Start minimized to tray**（啟動時最小化到系統匣）、**Close to tray**（關閉時縮到系統匣）和 **Restore last selected chat on launch**（啟動時還原上次選取的聊天）。啟動時最小化會在下次啟動時生效。關閉到系統匣會隱藏視窗，而不是結束程式。

### General > Language

設定 **Interface language**、**Time format** 和 **Date format**。可使用英文、義大利文、德文和日文。

### General > Messaging

設定 **One-tap reactions** 和 **Custom emoji**，包括匯入 Nostr 表情符號集。預覽和匯入表情符號集會連線到它們的圖片主機。

### Appearance > Theme

瀏覽 **Dark** 和 **Light** 主題。將游標移到主題上會預覽該主題；移開或按下 Escape 會還原你儲存的選擇。按一下即可保留主題。

### Appearance > Interface

調整閱讀和對話的控制項：

- **Interface zoom** 和 **Message text size**。
- **Emoji style** 和 **Scroll speed**。
- **Reduce motion** 和 **Centred conversation**。
- **Message line limit**。將行數限制設為 0 會讓訊息保持展開。

### Appearance > Avatars

變更頭像的外觀。

**Folders** 用來整理聊天及其自動歸檔規則。日常聊天控制項請參閱[訊息](/docs/using/messages/linux)。Enter 會傳送訊息，Shift+Enter 會插入換行；這些指南不假設 Linux 上有行動版的 Enter 鍵偏好設定。

## 通知

開啟 **Settings > Notifications**：

- **Desktop notifications** 會在其他對話有新訊息時提醒你。
- **Play a sound** 控制通知音效。
- **Interface sounds** 會在訊息送出、收到或傳送失敗時播放簡短的音調。
- **Show message preview** 控制通知的內文。關閉時會改為 **New message**；它不會移除通知標題。
- **Send test** 會使用目前的音效和預覽選擇傳送測試，即使 Desktop notifications 是關閉的。

應用程式需要保持執行且未鎖定，才能接收訊息。**Close to tray** 會讓它保持執行；鎖定會關閉連線，直到你解鎖。桌面通知的顯示也取決於你的 Linux 通知服務。請參閱[通知](/docs/using/notifications/linux)。

## 語音

**Speech > Dictation** 包含語音轉文字控制項，而 **Speech > Read aloud** 包含朗讀控制項。語音轉文字在你啟用之後會在本機處理音訊；所需的語音模型可能需要下載。請參閱[照片、檔案和語音訊息](/docs/using/media/linux)。

## 網路和身分

**Network & relays > Relays** 會顯示連線狀態，以及你已發布的寄件匣和收件匣清單。**Linked events** 設定用來取得事件的中繼站，以及用來開啟 Nostr 事件的網頁用戶端。這是不同的清單：取得事件用的中繼站並不是你的聊天中繼站設定。請參閱[中繼站](/docs/settings/relays)。

**SOCKS5 proxy** 控制項需要 **Save**，並重新啟動應用程式。請使用數字 IP 位址和連接埠，而不是 URL 或主機名稱。啟用時，憑證會儲存在保管庫中。中繼站名稱由代理伺服器解析，但媒體主機檢查仍使用本機 DNS，而外部瀏覽器和其他應用程式不會使用這項設定。

**Keys & identity** 有三個頁面：

- **Identity**：檢視並複製你的 **Public key (npub)**。
- **Key packages**：**Publish**、**Refresh** 和 **Rotate** 邀請金鑰。輪替會使目前的套件失效；它不是帳號備份。
- **Security**：**Change vault password**，以及針對本機金鑰帳號的 **Export encrypted key (ncryptsec)** 和 **Reveal private key (nsec)**。遠端簽署器的私鑰無法在這裡顯示或匯出。

在變更密碼或移除帳號之前，請先閱讀[備份並復原你的帳號](/docs/using/recovery/linux)。帳號切換和 **Sign out** 位於帳號／個人檔案畫面，而不是行動版的個人資料金鑰頁面。

## 儲存空間

**Settings > Storage** 會顯示 **Cached attachments** 和 **Clear cache** 動作，以及 **Location**、**Create backup...**、**Import...** 和 **Last backup**。

> **清除或匯入之前：** 清除快取會移除本機快取的附件。備份匯入會取代已儲存的設定和其他包含的檔案。儲存空間備份不包含帳號金鑰、群組加密狀態或訊息紀錄，儘管該列的標籤是 **Back up everything**。請另外保留一份身分備份，並先閱讀[復原指南](/docs/using/recovery/linux)。

使用 **Location > Copy** 或 **Open folder** 來找到應用程式的資料目錄。設定目錄是分開的，所以這個位置並不是應用程式檔案的完整清單。

## 進階、AI 代理程式和關於

**Advanced > Privacy** 包含 **Link previews**、**Location maps**、**Open locations in**、**Share usage and diagnostics** 和 **Trusted link sites**。**Advanced > Audit logs** 管理已記錄的日誌檔案。診斷分享和稽核記錄一開始都是關閉的。請參閱[隱私控制項](/docs/using/privacy/linux)和 [Linux 診斷和本機記錄](/docs/settings/linux/diagnostics)。

**Advanced > Developer > Developer mode** 會顯示 **Debug** 和技術性的金鑰套件工具。一般訊息傳遞不需要它。

**AI agents** 提供連接器的設定提示。請先檢查提示，再將它複製到你自行執行且信任的代理程式中。它包含目前帳號的公開 npub，而不包含其私鑰；White Noise 不會替你安裝連接器。

**About** 會顯示應用程式版本和工作階段資訊。請不要假設 Windows 的自動更新控制項在 Linux 上可用；請依照你安裝方式對應的 Linux 發布版本／套件說明操作。

# 備份與復原你的帳號

清除帳號、刪除保管庫、解除安裝 White Noise 或更換電腦前，請先備份每個身分。保管庫密碼、匯出的身分和設定備份各自保護不同的資料。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)），適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

## 了解每種備份涵蓋什麼

### 本機身分匯出

用本機帳號的 nsec 私鑰或匯出的加密 `ncryptsec`，可用同一個 Nostr 身分登入。它無法還原此裝置的訊息記錄、MLS 群組狀態、待傳送訊息或媒體快取。

### 遠端簽署工具備份

遠端簽署工具自己的備份，依照其復原程序保護由該簽署工具管理的身分。它不會還原 White Noise 在裝置本機的對話狀態。

<a id="storage-settings-backup"></a>

### 設定備份

`.wnbk` 設定備份包括以下內容。

- 設定和草稿。
- 私人暱稱和封鎖狀態。
- 隱藏訊息的 ID。
- 自訂表情符號和使用者佈景主題。

它無法還原帳號私鑰、MLS 狀態、訊息記錄、離線傳送佇列、私人的聯絡人備註和照片，以及與保管庫綁定的媒體、貼紙和 GIF。僅儲存 `.wnbk` 檔案後，請勿刪除原先安裝的應用程式。

### 保管庫密碼

你的保管庫密碼用來解鎖這個裝置的加密保管庫。在沒有保管庫及其相關應用程式資料的情況下，它無法提供復原。

金鑰可以還原你的身分，無法還原對話。請保留舊裝置和應用程式資料，直到你確認哪些內容已還原。這些指南不提供已經驗證的完整狀態遷移或跨平台對話還原方式。如果本機群組狀態遺失，請群組管理員重新邀請你。原有聊天記錄不會因此還原。

## 在 Windows 上解除安裝或重新安裝前

> **在 Windows 上解除安裝或重新執行安裝程式前：** 兩種操作都會刪除這台電腦上的裝置保管庫、本機帳號金鑰、聊天和設定。Windows 將安裝程式資料夾 `%LOCALAPPDATA%\WhiteNoise` 和資料存放資料夾 `%LOCALAPPDATA%\whitenoise` 視為同一個資料夾，兩種操作都會清空它。之前用過可攜版 zip 也一樣。請先匯出每個本機帳號的身分，如有需要，也可備份設定，然後將備份儲存在其他資料夾中。

在 Windows 上，請使用 White Noise 內建的更新程式，方式見[更新 White Noise](/docs/get-started/install/linux#keep-white-noise-up-to-date)。請勿透過重新執行安裝程式更新。

## 匯出本機身分

> **匯出之前：** 任何擁有你 nsec 的人都能冒充你。任何擁有加密金鑰匯出檔及其密碼的人也一樣。請使用可信任的儲存空間，並將密碼與匯出檔分開保存。

1. 切換到你要備份的帳號。
2. 開啟 **Settings > Account & devices**。
3. 在 **Device vault** 下找到 **Export encrypted key (ncryptsec)**，然後選擇 **Export**。
4. 在 **Back up your key** 中，分別在 **PASSWORD** 和 **CONFIRM PASSWORD** 輸入此匯出檔案專用的密碼。它可以與裝置保管庫的密碼不同。
5. 選擇 **Export key**（匯出金鑰）。
6. 使用 **Save file**（儲存檔案）或 **Copy**（複製）來儲存產生的加密金鑰，然後以 **Done**（完成）關閉對話框。

請檢查你選擇的目的地已儲存完整的內容。請對每個本機帳號重複此操作；匯出目前使用的帳號並不會備份其他帳號。

在 **Security actions** 下，**Reveal secret key (nsec)** 會先提供 **Reveal**，然後是 **Confirm reveal**，之後會出現 **Show/Hide** 和 **Copy**。只有在需要原始私鑰時才使用這項操作，並直接將私鑰儲存到可信的密碼管理器中。請勿擷圖、用聊天訊息傳送私鑰或使用線上金鑰轉換工具。

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="較早版本的控制項，包括修改保管庫密碼、匯出加密金鑰和顯示私鑰，介面中沒有顯示私鑰。" loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">較早版本的金鑰控制項。目前版本可在 Settings &gt; Account &amp; devices 下找到這些控制項（已更名為 Reveal secret key (nsec)）。圖中沒有顯示私鑰。選擇圖片可放大。</figcaption></figure>

### 匯入加密的身分匯出檔

**Import a secret key (nsec)** 登入表單沒有用於解密 NIP-49 `ncryptsec` 匯出檔案的密碼欄位。**Import settings backup** 只接受 `.wnbk` 設定備份，不能匯入加密的身分金鑰。

刪除原帳號或應用程式資料前，請找一種可信的本機方式來解密 NIP-49 匯出檔案，並確認可以還原正確的 nsec。確認還原成功前請保留原有安裝，切勿將金鑰和密碼上傳到網站。

若要使用復原的 nsec 登入，請依照[安裝並設定 White Noise](/docs/get-started/install/linux)操作。這是登入該身分，而不是還原舊訊息資料庫的副本。

### 遠端簽署工具帳號

White Noise 無法顯示或匯出遠端簽署工具的身分私鑰。請在簽署工具中備份。請保留它的還原說明，需要時用 **Connect with a bunker link** 或 **Pair with a remote signer** 重新連線。設定備份無法代替簽署工具備份，重新連線簽署工具也無法還原訊息記錄。

## 連結另一台裝置

請保留原電腦和身分備份，直到新電腦顯示你需要的聊天。本指南尚未測試連結裝置。部分聊天需要管理員允許連結裝置，較早的訊息可能需要一點時間才會出現。

1. 在兩台電腦上登入同一帳號。在新電腦上開啟 **Settings > Account & devices > Linked devices**，選擇 **Link to another device**，然後選擇 **Start linking**。
2. 在有聊天記錄的電腦上，開啟 **Your devices** 上方的請求。如果還沒出現，請選擇 **Add a new device**，然後選擇 **Check now**。
3. 比對兩台電腦上編號的七個表情符號。只有所有表情符號及排列順序都一致時，才選擇 **They match**。
4. 在有聊天記錄的電腦上，**Add to all chats** 和 **Bring chat history** 預設開啟。批准連結請求前，請檢查這兩個選項。然後在新電腦上選擇 **Open chats**，查看哪些聊天已可使用。

## 建立設定備份

1. 開啟 **Settings > Privacy & storage**。
2. 在 **Encrypted backups** 下找到 **Back up local data**，選擇 **Create backup...**。
3. 為備份選擇一個密碼，再輸入一次，然後選擇 **Create backup**。
4. 完成儲存對話框。預設檔名為 `whitenoise-backup.wnbk`。

檔案寫入後，應用程式會回報 **Backup created.**（備份已建立。）並更新 **Last backup**（上次備份）。取消的儲存並不算已儲存的備份。請保留這組密碼：除非你刻意使用相同的值，否則保管庫密碼和身分金鑰密碼都無法開啟該檔案。

## 匯入設定備份

> **匯入前：** 備份會替換此裝置上的設定、草稿、自訂表情符號和主題。請先儲存目標安裝中仍需要的內容。備份不會合併帳號，也不會還原金鑰和對話。

1. 開啟 **Settings > Privacy & storage**。
2. 在 **Import a backup** 下選擇 **Import...**，再選擇 **Confirm import**。
3. 選取 `.wnbk` 檔案。
4. 輸入建立該檔案時所選擇的密碼，然後選擇 **Import backup**。
5. 閱讀 **Backup imported: … files restored.**（備份已匯入：已還原 … 個檔案。），並檢查你需要的設定。

帳號介面也提供同樣格式的 **Import settings backup**。如果無法開啟檔案，請檢查檔案和密碼是否正確。匯入成功時會顯示檔案數量，並不能用來確認所需的每項設定均已還原。

## 密碼遺失、登出和移除帳號

如果知道當前的保管庫密碼，可在 **Settings > Account & devices > Device vault** 下變更。選擇 **Change vault password** 旁的 **Change...**，輸入當前密碼、新密碼，再確認新密碼，然後選擇 **Change password**。這不會變更先前匯出的金鑰或 `.wnbk` 檔案的密碼。

> **登出前：** 登出後，此帳號的私人聯絡人備註和照片會從此裝置刪除。

在個人檔案中選擇 **Sign out** 會將此帳號的金鑰和聊天保留在裝置保管庫中，因此再次登入時無需輸入私鑰。如果使用遠端簽署工具，重新登入時需要再次連線簽署工具。

> **清除帳號前：** 在個人檔案中選擇 **Sign out and wipe** 會刪除此裝置上該帳號的金鑰和聊天，且無法復原。如果沒有已連結的裝置，此裝置會先嘗試退出聊天。已連結的裝置會保留各自的聊天。請先備份身分，金鑰備份無法還原此裝置上的對話。

清除時會詢問 **Sign out and wipe your profile?**，請選擇 **Sign out and wipe** 確認。如果希望在此裝置上保留該帳號的聊天，請選擇 **Sign out**。

> **刪除保管庫前：** 在密碼介面刪除保管庫是會刪除資料的重設，而不是找回密碼。它會刪除此電腦的保管庫中的所有帳號及其存取權限、待傳送訊息、快取媒體和已儲存的貼紙與 GIF。`.wnbk` 備份無法還原這些內容。其他裝置、公開個人檔案和群組成員資格不會受影響。

如果忘記密碼，**Forgot password?** 會說明可用選項。**Review local data deletion** 會列出刪除保管庫時移除的內容。**Keep vault** 會保留保管庫，**Delete vault** 則會刪除它。請勿為了排查密碼錯誤而刪除保管庫。重設前，請先保留現有的應用程式資料，並檢查單獨儲存的身分或簽署工具備份。請參閱[帳號存取問題](/docs/troubleshooting/access)，瞭解如何說明遇到的問題。

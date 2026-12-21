# Linux 和 Windows 診斷與本機記錄

<a id="linux-diagnostics-and-local-logs"></a>

Linux 和 Windows 上的 White Noise 有診斷共享開關，也有獨立的稽核記錄記錄功能。兩者預設都關閉。開啟其中一項並不等於開啟另一項。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)），適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。這裡的控制項和資料保留說明與 Android 和 iOS 指南不同。

## Share usage and diagnostics

開啟 **Settings > Privacy & storage**，在 **Usage reporting** 中找到 **Share usage and diagnostics**。

啟用時，它會分享彙總的效能計時和中繼站診斷資料。揭露說明列出：

- 一個隨機的安裝識別碼，在你關閉分享之前持續使用。
- 應用程式和裝置詳細資料，包括應用程式版本和作業系統資訊。
- 中繼站標籤。

資料收集服務也會收到你的 IP 位址。這項診斷資料不會包含訊息內容和帳號或群組的識別碼。此版本沒有設定使用狀況事件匯出，開關名稱並不表示應用程式會收集所有類型的產品分析資料。

預設的指標收集位址是 `https://otlp.ipf.dev/v1/metrics`。可透過自訂 `observability.toml` 設定變更位址。應用程式提示尚未驗證該服務的資料保留政策，因此手機指南中所述的保留期限並不能保證桌面應用程式的資料保留期限。

關閉開關即可停止之後的診斷上傳。已經傳送的資料無法收回。如果變更設定失敗，應用程式會顯示 **Couldn't change diagnostics sharing. Please try again.** 請不要將變更失敗視為分享已啟用的確認。

## 記錄並檢查稽核記錄

開啟 **Settings > Advanced**，找到 **Audit logs**。只有在需要記錄群組診斷活動時才開啟 **Audit logs**。頁面說明識別碼會經過雜湊處理，但僅憑這一點無法保證記錄可以安全公開。

選擇 **Refresh** 以重新載入 **Audit log files**。每一列會顯示檔名、大小，以及（在有的時候）修改時間。清單為空時會顯示 **No audit log files.**

該頁面提供記錄切換開關和檔案刪除功能，而不是行動版的 **Export Latest Audit Log** 或 **Share group diagnostic logs** 控制項。關閉指標分享並不會關閉這個記錄器。

用戶端還會設定稽核記錄收集位址，未自訂時為 `https://otlp.whitenoise.chat/v1/logs`。應用程式介面沒有說明該服務的上傳行為或保留政策。本機記錄清單的存在不代表記錄永遠不會被傳送，也不要以為指標資料流排除識別碼的做法同樣適用於稽核記錄。

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="較早版本的稽核記錄設定，記錄功能關閉，顯示 Refresh 和空白的記錄檔清單。" loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">圖示取自較早版本（v2026.10.6-build.1），當時 Advanced 使用分頁配置。目前版本將 Audit logs 直接放在 Settings &gt; Advanced 下。稽核記錄功能獨立於診斷共享，此隔離的帳號沒有記錄任何稽核記錄檔。選擇圖片可放大。</figcaption></figure>

## 刪除日誌

> **刪除之前：** 刪除會永久移除所選的本機檔案。如果支援人員需要它，請保留。刪除本機檔案並不會收回已經分享到其他地方的任何副本。

1. 在 **Audit log files** 中，選擇檔案旁的 **Delete**。
2. 再次檢查檔名，然後選擇 **Confirm delete**。
3. 閱讀產生的狀態。如果 White Noise 正在寫入該檔案，就會另建新檔案並繼續記錄。

如果你希望停止記錄，也請關閉 **Audit logs**。之後可以重新整理檔案清單，而不會再次啟用記錄。

## 整理一份有用的問題回報

請先提供從 **Settings > Help & about** 查到的應用程式版本、套件類型（Windows 安裝程式或可攜版 zip、AppImage、Flatpak 或 tar 封存檔）、Windows 版本或 Linux 發行版，以及簡要的操作過程。請附上錯誤文字，並說明帳號使用本機私鑰還是遠端簽署工具。如果是連線問題，請記下 **Settings > Connection > Relay status** 中已連線的中繼站數量。

**Settings > Advanced > Developer mode** 會新增 **Debug** 和 **KP inspector**。技術介面可能顯示帳號和群組資訊。傳送擷圖和記錄前請仔細檢查，切勿在其中包含 nsec、保管庫密碼、簽署工具配對金鑰或備份密碼。

這些指南尚未驗證記錄匯出的操作步驟。從應用程式資料夾複製檔案前，請先詢問支援團隊需要哪個檔案，以及如何傳送。請參閱[報告問題](/docs/troubleshooting/report-problem)和[隱私權政策](/privacy)。

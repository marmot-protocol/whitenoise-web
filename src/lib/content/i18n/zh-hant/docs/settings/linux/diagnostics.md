# Linux 診斷和本機記錄

Linux 有一個診斷分享開關，另外也能獨立開啟稽核記錄。兩者在你啟用之前都是關閉的。開啟其中一個，並不等於開啟另一個。

文字依據[已審查的 Linux 原始碼](/docs/compatibility#linux)。擷圖顯示的是 `v2026.10.6-build.1`，使用合成的離線資料。控制項可能有所不同；跨用戶端訊息傳遞和完整復原尚未經過驗證。Linux 的控制項和保留資訊與 Android 和 iOS 指南不同。

## Share usage and diagnostics

開啟 **Settings > Advanced > Privacy**，然後找到 **Share usage and diagnostics**。

啟用時，它會分享彙總的效能計時和中繼站診斷資料。揭露說明列出：

- 一個隨機的安裝識別碼，在你關閉分享之前持續使用。
- 應用程式和裝置詳細資料，包括應用程式版本和作業系統資訊。
- 中繼站標籤。

收集器也會收到你的 IP 位址。訊息內容和帳號或群組識別碼不包含在這個診斷串流中。已審查的原始碼中並未設定使用情況事件的匯出；不應將該開關的名稱解讀為承諾會收集每一種產品分析資料。

預設的指標收集器是 `https://otlp.ipf.dev/v1/metrics`。自訂的 `observability.toml` 設定可以變更目的地。已審查的 Linux 原始碼並未驗證它的保留政策，所以行動版指南中的保留期限，並不能作為 Linux 保留期限的保證。

關閉開關即可停止之後的診斷上傳。已經傳送的資料無法收回。如果變更設定失敗，應用程式會顯示 **Couldn't change diagnostics sharing. Please try again.** 請不要將變更失敗視為分享已啟用的確認。

## 記錄並檢查稽核記錄

開啟 **Settings > Advanced > Audit logs**。只有在你需要記錄群組診斷活動時，才開啟 **Audit logs**。該頁面將識別碼描述為已雜湊；僅靠雜湊並不能讓日誌可以安全公開。

選擇 **Refresh** 以重新載入 **Audit log files**。每一列會顯示檔名、大小，以及（在有的時候）修改時間。清單為空時會顯示 **No audit log files.**

該頁面提供記錄切換開關和檔案刪除功能，而不是行動版的 **Export Latest Audit Log** 或 **Share group diagnostic logs** 控制項。關閉指標分享並不會關閉這個記錄器。

用戶端也設定了一個位於 `https://goggles.ipf.dev/api/v1/audit-logs/` 的稽核追蹤服務，除非被覆寫。已審查的 UI 並未確立該服務的上傳行為或保留政策。請不要因為有本機日誌清單，就假設日誌永遠不會被傳送，也不要將指標串流的識別碼排除規則套用到稽核記錄上。

<figure><a href="/docs/linux/audit-logs.svg"><img src="/docs/linux/audit-logs.svg" alt="Audit logs 分頁，記錄為關閉，有 Refresh 和空的日誌檔案清單。" loading="lazy" width="1036" height="340" /></a><figcaption class="type-small">稽核記錄與診斷分享是分開的。這個獨立的帳號沒有已記錄的稽核檔案。選取圖片即可放大。</figcaption></figure>

## 刪除日誌

> **刪除之前：** 刪除會永久移除所選的本機檔案。如果支援人員需要它，請保留。刪除本機檔案並不會收回已經分享到其他地方的任何副本。

1. 在 **Audit log files** 中，選擇檔案旁的 **Delete**。
2. 再次檢查檔名，然後選擇 **Confirm delete**。
3. 閱讀產生的狀態。如果 White Noise 正在寫入該檔案，就會另建新檔案並繼續記錄。

如果你希望停止記錄，也請關閉 **Audit logs**。之後可以重新整理檔案清單，而不會再次啟用記錄。

## 整理一份有用的問題回報

請從 **Settings > About** 的應用程式版本開始，附上你的套件格式（AppImage、Flatpak 或 tarball）、Linux 發行版，以及你做了什麼的簡短說明。包含錯誤文字，以及該帳號使用的是本機金鑰還是遠端簽署器。如果是連線問題，請記下 **Network & relays** 下已連線的中繼站數量。

**Advanced > Developer > Developer mode** 會加入 **Debug** 和金鑰套件檢查工具。技術性的畫面可能會洩漏帳號和群組資訊。傳送之前請先檢查螢幕截圖和日誌；絕不要附上 nsec、保管庫密碼、簽署器的配對密語或備份密碼。

這些指南中沒有經過驗證的端對端 Linux 日誌匯出程序。在從應用程式的資料夾複製檔案之前，請先詢問支援人員他們需要哪個檔案以及如何傳送。請參閱[回報問題](/docs/troubleshooting/report-problem)和[隱私權政策](/privacy)。

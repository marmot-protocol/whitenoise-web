# 帳號存取

**結果：** 你可以再次使用你的 White Noise 身分，並且清楚了解你的私鑰究竟能還原什麼。

**先決條件：** 持有該帳號的裝置，或你私鑰的安全備份。

**操作前：** White Noise 無法重設或找回你的私鑰，所以請妥善保管你的備份。你的金鑰只能還原你的身分。訊息紀錄和群組加密狀態保存在持有它們的裝置上，重新安裝應用程式或清除其資料，會刪除該裝置上儲存的對話。

如果是 Android、iOS 或 macOS 的加密身分備份，請先依照[加密備份匯入](/docs/settings/identity#encrypted-backup-import)操作。至於 Windows 和 Linux 的保管庫存取和備份限制，請在變更或移除任何檔案之前，先閱讀[備份與復原你的帳號](/docs/using/recovery/linux)。

## 診斷

1. 從已經有此帳號的裝置開始。如果應用程式能開啟但運作異常，請先重新啟動，並在變更其他設定之前，先依照[連線](/docs/troubleshooting/connection)逐項檢查。
2. 保留現有的安裝。對話資料保存在裝置上，因此請把重新安裝應用程式或清除應用程式資料視為最後手段。
3. 要換新裝置嗎？在 Android 上，從現有裝置連結新裝置，即可加入相容的聊天並帶入較早的訊息（請參閱[已連結裝置](/docs/using/devices/android)），或還原[歷史記錄備份](/docs/settings/android#history-backups)。在 iOS 上，將新裝置連結到已登入此個人檔案的裝置，讓開啟連結裝置功能的聊天出現在新裝置上（請參閱[裝置](/docs/settings/ios#devices)和[聊天中的連結裝置](/docs/using/groups/ios#linked-devices-in-a-chat)）。在 macOS 上，請參閱[將這台 Mac 連結到另一台裝置](/docs/using/recovery/macos#link-this-mac-to-another-device)。在 Windows 和 Linux 上，相容的聊天支援連結裝置（本指南尚未測試；請參閱[連結另一台裝置](/docs/using/recovery/linux#link-another-device)）。在不支援裝置連結的平台或聊天中，匯入你的私鑰能保留同一個身分，但先前的對話及其加密狀態會留在舊裝置上，你需要從頭開始。
4. 如果你的裝置或金鑰可能遭竊，請將該身分視為已外洩，並透過另一個可信任的管道警告你的聯絡人。已儲存在被竊裝置上的訊息會留在那裡，因為加密無法將它們清除。
5. 只分享你的公鑰（`npub`）。請不要把私鑰放進聊天或支援請求中，也不要放進代理程式的提示詞裡。

## 預期結果

帳號會以相同的公鑰開啟。在全新安裝的情況下，聯絡人可能需要重新邀請你加入對話。

## 升級處理

如果帳號仍然無法載入，請記下你的應用程式版本和平台，也複製完整的錯誤標籤，然後依照[回報問題](/docs/troubleshooting/report-problem)操作。分享螢幕截圖之前，請移除所有金鑰和聯絡人名稱，也請移除訊息內容。

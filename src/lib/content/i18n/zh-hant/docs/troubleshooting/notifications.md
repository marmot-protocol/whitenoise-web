# 通知

**結果：** 當 White Noise 在背景執行時，新訊息會觸發提醒。

通知只是提醒。沒有收到提醒，並不代表訊息未送達，而收到提醒也不能證明訊息已送達。

## 診斷

1. 開啟 White Noise，查看預期的訊息。如果它出現了，請專注檢查下方的提醒設定。如果沒有出現，也請查看[訊息送達](/docs/troubleshooting/delivery)。
2. 確認你的作業系統允許 White Noise 發送通知。你可以在裝置的系統設定中管理這項權限。在 Android 上，**設定 > 通知 > 傳送與電量** 會在 **Android 控制項** 下，以已允許或已封鎖顯示 **通知權限**，而通知畫面上的 **Android 通知設定** 會開啟系統頁面。
3. 檢查背景條件。省電模式、節省行動數據、專注模式和背景應用程式限制，都可能延遲或隱藏提醒。在 Android 上，**設定 > 通知 > 傳送與電量** 會顯示提醒是透過 **推播** 還是 **本機** 送達，以及 **電池政策** 是已最佳化、不受限制還是受限制。
4. 確認裝置在背景保持連線。VPN 和限制嚴格的網路可能會封鎖提醒所依賴的服務。
5. 檢查聊天的靜音設定（以及在有提供時的提及設定）。請參閱群組說明：[Android](/docs/using/groups/android#notifications-and-disappearing-messages)、[iOS](/docs/using/groups/ios#notifications-and-disappearing-messages)、[macOS](/docs/using/groups/macos) 或 [Linux](/docs/using/groups/linux)。
6. 檢查 [Android](/docs/using/notifications/android)、[iOS](/docs/using/notifications/ios) 或 [Linux](/docs/using/notifications/linux) 的傳送選項。手機推播通知有各自的資料流向，說明於[隱私權政策](/privacy)。在 macOS 上，請參閱[通知](/docs/using/notifications/macos)。
7. 請保留目前安裝的應用程式。為了修正提醒而重新安裝，可能會刪除裝置上儲存的對話。

## 預期結果

在應用程式處於背景時，聯絡人傳來的測試訊息會觸發提醒，而你開啟應用程式時，訊息就在那裡。

## 升級處理

請回報應用程式版本、平台、作業系統版本，以及你變更過的任何設定。在螢幕截圖中隱藏訊息預覽和聯絡人名稱。

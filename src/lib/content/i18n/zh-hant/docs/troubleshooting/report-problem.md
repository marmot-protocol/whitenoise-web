# 回報問題

好的回報會描述發生了什麼事以及發生在哪裡，再與你的預期做比較。它會盡可能少分享對話資料。

**隱私優先。** 螢幕截圖和記錄可能洩漏你聯絡人的名稱和金鑰。複製的訊息也會洩漏其中的文字。請裁切或遮蓋他人的資料，並在分享他們所寫的任何內容之前先徵求同意。群組診斷日誌是另一項需要選擇加入的設定，內容包含群組和訊息識別碼。在 iOS 和 Android 上，開啟記錄分享後，符合條件的記錄會自動上傳到 IPF。在 macOS 上，啟用這項功能也可能上傳 Mac 上已有的記錄。

## 回報管道

在 Android 上，開啟 **設定 > 說明與支援 > 聯絡 White Noise 團隊**，此選項會在有使用中的個人檔案時出現。在 iOS 上，開啟 **設定 > 與支援人員聊天**。在 macOS 上，開啟設定，前往**支援**，然後按一下**開始聊天**或**開啟聊天**。在 Windows 和 Linux 上，開啟 **Settings > Help & about > Reach out to support**。以上方式都會在 White Noise 內開啟說明。如果是可重現的錯誤，請選擇受影響的專案：

- [Android 問題](https://github.com/marmot-protocol/whitenoise-android/issues)
- [iOS 問題](https://github.com/marmot-protocol/whitenoise-ios/issues)
- [macOS 問題](https://github.com/marmot-protocol/whitenoise-mac/issues)
- [Windows 和 Linux 問題](https://github.com/marmot-protocol/whitenoise-linux/issues)
- [代理程式連接器問題](https://github.com/marmot-protocol/mdk/issues)
- [網站問題](https://github.com/marmot-protocol/whitenoise-web/issues)

## Android 錯誤回報畫面

開啟 **設定 > 說明與支援 > 說明 > 回報錯誤**。White Noise 會先顯示一個檢視畫面，說明不會附加任何內容：訊息、媒體、聯絡人、個人檔案詳細資料、金鑰和記錄都不會放進表單。點按 **開啟 GitHub** 開啟公開的問題表單，然後檢查你自己加入的任何內容。如果沒有可用的瀏覽器，請回到說明，或在安裝瀏覽器後再試一次。

## 回報之前

關於 Windows 和 Linux 的記錄控制及其隱私限制，請參閱 [Linux 和 Windows 診斷與本機記錄](/docs/settings/linux/diagnostics)。在 macOS 上，請參閱 [macOS 診斷和本機記錄](/docs/settings/macos/diagnostics)。

1. 記下你的平台和裝置。也請加上你的 White Noise 版本；[相容性](/docs/compatibility#find-your-version)說明了版本顯示的位置。
2. 寫下導致問題的步驟以及發生的時間。如果出現了錯誤標籤，也請完整複製。
3. 請區分兩種狀態。在你的裝置上標示為已傳送的訊息，只是本機狀態。它並不表示收件人已讀取，所以請透過另一個管道詢問收件人，以確認已收到或已讀取。在 Android 上，**訊息詳細資料** 只會對已送達你裝置的訊息顯示 **已接收**，這並不是你所傳送訊息的送達回條。
4. 用[連線](/docs/troubleshooting/connection)檢查你的連線。中繼站或 VPN 可能封鎖或延遲流量。網路業者也可能這麼做，而 White Noise 的連線要仰賴所有這些環節。
5. 如果沒有收到通知，請確認作業系統允許 White Noise 發送通知並在背景執行。請將通知視為一種便利功能；送達與否要由收件人確認。

## 保持本機資料完整

清除應用程式資料或重設應用程式，可能會移除你的對話所依賴的本機狀態，重新安裝也有同樣的效果。光憑你的身分金鑰，並無法還原 MLS 對話紀錄。在嘗試這些步驟之前，請先回報問題。

## 代理程式問題

如果是已連線的代理程式，請附上執行環境名稱（例如 Hermes 或 Claude Code）以及代理程式的回覆。加入連接器的錯誤訊息，並移除私人內容。連接器指南位於 MDK 儲存庫中。

## 預期結果

維護者能重現或縮小問題範圍，而你的私人對話仍保持私密。

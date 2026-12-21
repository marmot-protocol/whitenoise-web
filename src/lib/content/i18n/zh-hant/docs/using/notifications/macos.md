# 通知

macOS 版 White Noise 執行時，會在這台 Mac 上顯示訊息通知。Mac 版沒有推送設定，關閉 White Noise 後便不會收到通知。開啟設定，然後點一下 **通知**。

本指南依據[已審閱的 macOS 原始碼](/docs/compatibility#macos)。

## 允許通知

如果 macOS 尚未詢問是否允許通知，頁面會顯示 **尚未允許通知** 和 **允許通知** 按鈕。

1. 點一下 **允許通知**。
2. 在 macOS 提示中點一下 **允許**。

如果頁面顯示 **通知已關閉**，點一下 **打開系統設定**，允許 White Noise 傳送通知後返回應用程式。

## 開啟訊息通知

每個個人檔案都有獨立的通知設定。開啟 **本機通知** 後，White Noise 執行時，這台 Mac 就會顯示此資料的通知。

要在 Mac 重新啟動後繼續收到通知，請在[偏好設定](/docs/settings/macos#preferences)中開啟 **登入時啟動 White Noise**。

## 選擇通知顯示的內容

**選擇前** 請留意，macOS 會在橫幅中顯示通知文字，將它保留在通知中心，還可以在鎖定畫面上顯示它。

在 **預覽** 下選擇以下選項。

- **顯示訊息預覽** 顯示傳送者、群組名稱和訊息文字。
- **僅寄件者** 僅顯示傳送者。
- **全部隱藏** 顯示通用通知，隱藏傳送者和訊息文字。

<figure><a href="/docs/macos/notifications.svg"><img src="/docs/macos/notifications.svg" alt="macOS 版 White Noise 中的「通知」設定，顯示「允許通知」、「本機通知」與「預覽」選項。" loading="lazy" width="760" height="672" /></a><figcaption class="type-small">「通知」設定，顯示權限狀態、「本機通知」與「預覽」選項。選取圖片可放大檢視。</figcaption></figure>

## 從通知中直接操作

訊息通知包含 **回覆**（在 **輸入訊息** 中輸入文字後點一下 **傳送**）與 **標記為已讀**，讓你無須將 White Noise 切到前景即可回應。兩項操作都需要先解鎖 Mac 才能執行。

## 哪些情況不會通知

- 目前開啟且正在查看的聊天。
- 已靜音的聊天。要靜音，請在聊天清單中右鍵點一下並選擇 **靜音**，或在聊天資訊中選擇 **靜音**。
- 已封存的聊天。
- 尚未接受的邀請中的訊息。收到邀請本身時會收到一次通知。

允許通知後，Dock 中的 White Noise 圖示會顯示未讀數。

## 收不到通知時

1. 在系統設定中確認已允許 White Noise 傳送通知。
2. 檢查目前個人檔案是否開啟了 **本機通知**。
3. 檢查聊天是否被靜音或封存。
4. 保持 White Noise 執行。應用程式會在開啟時檢查新訊息。

## 相關指南

- [訊息](/docs/using/messages/macos)
- [macOS 設定](/docs/settings/macos)
- [通知問題](/docs/troubleshooting/notifications)

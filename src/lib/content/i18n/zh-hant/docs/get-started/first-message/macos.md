# 傳送訊息

你和朋友都需要設定好 White Noise 或其他相容的 Marmot 用戶端，並確認已連線。Nostr 公鑰（以 `npub` 開頭的位址）用來識別對方。對方的應用程式也需要發布邀請金鑰，你才能開始聊天。如果失敗，請參閱[邀請問題](/docs/troubleshooting/invitations)。

本指南依據[已審閱的 macOS 原始碼](/docs/compatibility#macos)。

## 開始聊天

1. 選擇 **檔案 > 新增聊天…**，或按 Command-N。也可以點一下聊天清單上方的 **新聊天** 按鈕。
2. 在 **名稱或 npub** 中輸入名稱，或貼上 Nostr 位址（例如 name@example.com）、npub 或個人檔案連結。
3. 選擇朋友。你追蹤的人會出現在 **聯絡人** 下，White Noise 找到的其他人會出現在 **使用者** 下。

White Noise 搜尋你的朋友時，面板會顯示 **正在搜尋你的網路...**。如果顯示 **沒有相符項目**，請與對方核對位址。如果顯示 **搜尋無法完成。**，請檢查連線並點一下 **重試**。

如果你們已有對話，White Noise 會顯示帶有對方姓名的 **與[姓名]的對話**。選擇一個對話繼續，或點一下 **開始新的對話**。

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="macOS 版 White Noise 中的「新聊天」搜尋面板，顯示一個合成個人檔案的聯絡人尋找結果。" loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">在「新聊天」中貼上 npub 或輸入名稱以尋找聯絡人。選取圖片可放大檢視。</figcaption></figure>

## 傳送第一條訊息

1. 在對話底部的 **輸入訊息** 輸入欄中輸入內容。
2. 按 Return 傳送。若想換行，請按 Shift-Return。

**預期結果：** 文字會出現在聊天中。狀態僅表示這台 Mac 上的進度。收件人可能仍處於離線狀態，或還沒有讀到訊息。

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="macOS 版 White Noise 畫面，顯示一個包含虛構訊息的合成群組對話與訊息輸入列。" loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">顯示已傳送訊息與訊息輸入列的合成群組對話。選取圖片可放大檢視。</figcaption></figure>

如果訊息顯示 **未交付**，請點一下 **重試**。如果多次傳送失敗，請參閱[訊息送達問題](/docs/troubleshooting/delivery)。

如果對話顯示 **你已封鎖此使用者**，取消封鎖前無法向對方傳送訊息。請參閱[聯絡人](/docs/using/contacts/macos#block-someone)。

## 邀請新聯絡人

如果你選擇的人還沒開始使用 White Noise，介面會顯示提示並提供 **邀請**。點一下按鈕後，選擇如何分享下載應用程式的邀請。

## 接受或拒絕邀請

收到邀請時，聊天會出現在清單中並標為 **邀請待處理**，看到對話中的 **有人 邀請你加入安全聊天。** 提示後，點一下 **接受** 加入，或點一下 **拒絕** 拒絕。拒絕後，聊天會從清單中移除。如果只想查看邀請，請在聊天清單篩選器中選擇 **邀請**。

如需幫助，請參閱[邀請問題](/docs/troubleshooting/invitations)。

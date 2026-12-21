# 通知

在 Windows 和 Linux 上的 White Noise 中管理桌面提醒、聲音和訊息預覽。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)）。除非另有說明，否則適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

## 選擇桌面上要顯示什麼

> 桌面通知是顯示在加密對話之外的。你桌面的通知中心或鎖定畫面可能會洩露它們。關閉訊息預覽只會隱藏內文，不會隱藏通知標題。

1. 開啟 **Settings > Notifications**（設定 > 通知）。
2. 在 **Desktop alerts** 下，用 **Desktop notifications** 開啟或關閉訊息提醒。
3. 用 **Desktop alert sound** 設定通知聲音。
4. 關閉 **Message previews** 可用 **New message** 代替訊息內文。
5. 選擇 **Send a test notification** 旁的 **Send test**，檢查當前的聲音和預覽設定。

需先開啟 **Desktop notifications**，才可使用聲音、預覽和測試控制項。新安裝的應用程式預設開啟桌面通知、聲音和預覽。透過共享螢幕使用 White Noise 前，請先檢查這些設定。

**In-app sounds** 下的 **Message tones** 是獨立開關，用於控制發出、收到或未能傳送訊息時的簡短提示音。若想讓應用程式內的提示音也保持靜音，請關閉此開關。

在 Windows 上，提醒由通知區域的臨時 White Noise 圖示發出，使用 Windows 的 Asterisk 系統提示音。在 Linux 上，提醒由桌面系統的通知服務顯示。

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="較早版本的桌面通知、提示音、訊息預覽開關和 Send test 按鈕。" loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">較早版本的通知設定。當前版本將這些設定歸入 Desktop alerts 和 In-app sounds。選擇圖片可放大。</figcaption></figure>

## 將單一對話靜音

1. 在聊天清單中，對該對話的列按一下滑鼠右鍵。
2. 選擇 **Mute**（靜音）。
3. 若要稍後恢復提醒，請對該列按一下滑鼠右鍵並選擇 **Unmute**（取消靜音）。

靜音只會變更你的本機偏好設定，不會影響群組成員資格或其他人的設定。這與為整個應用程式關閉桌面通知是不同的。

對話標題列中的鈴鐺會開啟 **Mentions** 收件匣。要靜音或取消靜音，請在聊天清單選單中選擇 Mute 或 Unmute。

## 了解提醒何時會傳送

查看其他聊天或應用程式在背景執行時，收到的訊息可能會觸發通知。如果 White Noise 視窗處於作用中，且你正在查看收到訊息的對話，則不會發出通知。

已靜音的聊天、你自己的訊息和被你封鎖的人發來的訊息都不會觸發提醒。編輯、回應、刪除和系統訊息也不會作為新訊息提醒。你查看其他帳號時，已連線的帳號仍可在背景接收訊息。

桌面提醒需要 White Noise 正在執行，且帳號保持連線。使用 **Lock now** 會停止應用程式收發訊息，直到你重新輸入保管庫密碼。應用程式關閉時，沒有推送服務發出通知。

## 如果缺少提醒或音效

1. 確認 **Desktop notifications** 已開啟，然後選擇 **Send test**。在 Linux 上，應用程式會顯示通知服務是否接受了測試通知。在 Windows 上，應用程式會請你自行查看測試提醒。
2. 檢查系統的通知設定、勿擾或專注模式，以及聲音輸出。這些設定可能會隱藏通知或將其靜音，即使 White Noise 已請求發出通知。
3. 檢查對話是否已靜音。
4. 若要即時檢查訊息，請離開該對話，或將焦點移到另一個視窗。如果你正開啟該對話，且應用程式的視窗處於焦點，收到訊息時也不會發出提醒。
5. 如果訊息本身尚未送達，除了通知開關，也請檢查連線和簽署工具狀態。

如果問題持續，請參閱[診斷和本機記錄](/docs/settings/linux/diagnostics)。分享記錄前，請移除你不想公開的訊息內容和帳號詳情。

## 相關內容

- [Linux 和 Windows 設定](/docs/settings/linux)
- [群組](/docs/using/groups/linux)
- [隱私控制](/docs/using/privacy/linux)

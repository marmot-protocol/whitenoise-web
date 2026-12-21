# 群組

在 Windows 和 Linux 上的 White Noise 中建立和管理群聊。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)），適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

## 建立群組

1. 在 Chats（聊天）中，開啟 **New chat**（新增聊天），然後選擇 **New group**（新增群組）。
2. 輸入 **Group name**（群組名稱）。
3. 如需設定群組照片，可選擇 **Choose image** 或 **Create from emoji**。設定時可選擇 **Remove** 清除已選的照片。
4. 在 **Members** 下搜尋聯絡人，或貼上一個或多個公開金鑰，再選擇 **Add**。如果輸入的是 Nostr 位址，請選擇 **Look up**，並核對找到的人。
5. 如有需要，可以填寫 **Description**，並為 **Disappearing messages** 選擇計時器。
6. 選擇 **Create group**。

輸入群組名稱並新增至少一位其他成員後，才可選擇 **Create group**。群組建立後，可用 **Members** 邀請更多成員。

## 接受邀請

開啟待處理的對話，確認是誰邀請了你，然後點選 **Accept**（接受）。若要拒絕，請點選 **Decline**（拒絕）並確認。拒絕後，該聊天會從你的列表中移除；之後若要加入，需要另一次邀請。

## 開啟群組設定或成員清單

點一下對話名稱、頭像或標題欄中的設定控制項，即可開啟 **Group settings**。點一下獨立的 **Members** 控制項可開啟成員清單。Group settings 中的 **Group relays** 會顯示群組使用的中繼站。

成員可以查看群組名稱、描述、照片和閱後即焚計時器。只有管理員能看到用於變更群組詳情、管理成員及管理員權限的控制項。

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="虛構的橡果探險隊的群組設定，顯示群組照片、描述和 Rename 控制項。" loading="lazy" width="700" height="610" /></a><figcaption class="type-small">較早版本的群組設定，使用虛構的單人群組。未測試邀請是否送達。選擇圖片可放大。</figcaption></figure>

## 編輯群組詳細資料

身為管理員，請開啟 Group settings：

- 輸入新的 **Group name**（群組名稱），然後點選 **Rename**（重新命名）。
- 點選描述旁的 **Edit**（編輯），修改後點選 **Save**（儲存）。**Cancel**（取消）會保留目前的描述。
- 點選 **Change photo**（更換照片），然後選擇 **From file**（從檔案）或 **From emoji**（從表情符號）。

這些變更會與群組共用。如果照片無法解碼，請嘗試使用 PNG 或 JPEG。

**Search images**（搜尋圖片）是另一個照片選項。使用網路圖片搜尋會連線到外部搜尋服務和圖片代管方；如果你不想送出這些請求，請使用本機檔案。

## 邀請並管理成員

1. 開啟 **Members**（成員）。
2. 身為管理員，在 **Add member**（新增成員）下輸入 `npub`、十六進位公開金鑰、`name@domain` 或 `.bit` 位址。
3. 需要時使用 **Look up**（查詢），然後點選 **Invite**（邀請）。

對於現有成員，請開啟其 **...** 選單。管理員可以選擇 **Promote**（升為管理員）、**Demote**（降為成員）或 **Remove**（移除），然後檢視確認畫面。升級會讓對方有權新增和移除成員並變更群組詳細資料。降級則讓對方以一般成員的身分留在群組中。

> 移除成員會讓對方無法再查看這個群組的新訊息。它無法清除對方已保留的訊息、檔案、匯出內容或螢幕截圖。

在你自己的管理員列上，**Step down**（卸任）會移除你的管理員權限，但你仍留在群組中。必須由其他管理員重新授予這些權限。

成員無需管理員權限，即可在他人的列上使用 **Nickname**（暱稱）。輸入暱稱後按下 Enter。這只會變更本機標籤，不會變更對方的公開名稱或群組成員資格。

## 設定限時訊息

> 變更計時器會影響聊天中已有的訊息以及新訊息。它適用於所有人。計時器無法移除別人已儲存、匯出、轉寄或擷取的副本。

身為管理員，請開啟 Group settings，並在 **Disappearing messages**（限時訊息）下選擇 **Off**、**1h**、**1d**、**1w** 或 **4w**。檢視提示後，點選 **Change timer**（變更計時器）以套用。非管理員只能看到目前的計時器，沒有變更它的控制項。

## 靜音、封存或退出

若要將對話靜音，請在聊天列表中以滑鼠右鍵點選其列，然後選擇 **Mute**（靜音）。**Unmute**（取消靜音）會重新開啟提醒。這與全域[通知設定](/docs/using/notifications/linux)是分開的。

同一選單中的 **Archive**（封存）會將對話從主要聊天列表中隱藏，但不會離開該對話。搜尋所有聊天時，仍可找到已封存聊天中儲存在本機的訊息。

> 離開後你就不會再收到新訊息。若要重新加入，需要新的邀請。如果需要由其他人管理群組，請在離開或卸任之前先將對方升為管理員。

開啟 Group settings，點一下 **Leave group**。查看 **Leave this group?** 提示，再選擇 **Leave** 確認。

> **刪除群組前：** 如果群組里只剩你一人，Group settings 會顯示 **Delete group**，取代 **Leave group**。刪除後，對話及訊息會從此裝置中移除，且無法復原。請先匯出需要保留的內容。

要刪除群組，請選擇 **Delete group**，查看 **Delete this group?** 提示，然後選擇 **Delete**。

## 儲存對話記錄

在 Group settings 中，**Export chat** 提供 **HTML** 和 **Markdown** 兩種格式。應用程式會將已加載的歷史記錄匯出為可以閱讀的檔案，無法將該檔案用作還原帳號的備份。請在[訊息](/docs/using/messages/linux#export-a-conversation)中查看匯出前的警告和操作步驟。

## 相關內容

- [訊息](/docs/using/messages/linux)
- [聯絡人](/docs/using/contacts/linux)
- [通知](/docs/using/notifications/linux)

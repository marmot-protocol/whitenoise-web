# 隱私控制

Windows 和 Linux 版 White Noise 的隱私控制項涵蓋裝置保管庫、通知、網路請求和本機封鎖聯絡人。聊天加密可以保護訊息內容的隱私。公開的個人檔案、已下載的檔案和部分應用程式設定不受此加密保護。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)）。除非另有說明，否則適用於 Windows 和 Linux。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料。跨用戶端傳訊及完整還原尚未驗證。

## 鎖定裝置保管庫

在狀態列或聊天清單選單中選擇 **Lock now**，也可以按 **Ctrl+P** 後從命令清單中選擇它。鎖定後，應用程式會斷開連線並清除保管庫金鑰和工作階段狀態。視窗會停留在密碼介面。輸入保管庫密碼即可重新連線。

鎖定或重新啟動 White Noise 時，遠端簽署工具帳號會斷開連線。身分私鑰仍儲存在簽署工具中，裝置保管庫則儲存用戶端工作階段金鑰和本機金鑰。

**Close to tray** 只會隱藏視窗，保管庫仍保持開啟。本文的指南不包含閒置時自動鎖定、生物辨識登入或阻止擷圖的設定。離開電腦時，也請鎖定電腦螢幕。

請妥善保管保管庫密碼。忘記密碼後，只能刪除保管庫及其加密的私密資料。更換裝置或進行會刪除資料的重設前，請先閱讀[備份與復原你的帳號](/docs/using/recovery/linux)。

## 了解本機儲存了什麼

保管庫會保護帳號的私密資料，以及用於加密傳送佇列、媒體快取等本機儲存空間的金鑰。加密範圍包括這些儲存空間，不包括整個資料夾。White Noise 會將草稿、私人暱稱和封鎖狀態等設定寫入單獨的設定檔案，也會單獨儲存隱藏訊息的 ID。這些檔案不受保管庫密碼保護。

你主動儲存或匯出的檔案也不受此保護。請保護你的電腦帳號和儲存空間裝置，並在分享前檢查備份內容。**Settings > Privacy & storage > Data folder** 會顯示應用程式的資料夾。Linux 上，部分獨立設定檔案可能不在這個資料夾中。

在 Windows 上，安裝程式和可攜版 zip 都使用 `%LOCALAPPDATA%\whitenoise` 作為資料存放資料夾。解除安裝 White Noise 或重新執行安裝程式會刪除其中的內容。請先閱讀[安裝並設定 White Noise](/docs/get-started/install/linux#windows)中的警告。

## 限制自動連結請求

如果希望應用程式不自動取得訊息中的連結，請開啟 **Settings > Connection**，關閉 **Link previews**。此設定預設開啟。提供預覽的網站可看到你的 IP 位址。關閉開關只會阻止新的自動預覽請求，先前的請求和附件下載不受影響。

開啟訊息連結時，可能會在將它交給你的瀏覽器之前，顯示 **Open this link?**（開啟此連結？）以及其網站和完整 URL。請在選擇 **Open**（開啟）之前檢查這兩者。選擇 **Always open links to this site**（一律開啟此網站的連結）會略過之後對該確切網站的確認。在 **Trusted link sites**（信任的連結網站）下移除某個網站，或使用 **Forget all**（全部忘記），再按 **Confirm forget all**（確認全部忘記），即可為該清單恢復確認。

開啟連結時的確認提示不會停止自動預覽請求。要停止這些請求，請單獨關閉預覽。

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="較早版本的隱私分頁，Link previews 已開啟，Share usage and diagnostics 已關閉。" loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">較早版本的連結預覽和診斷共享設定。當前版本將 Link previews 放在 Settings &gt; Connection 中，將診斷共享放在 Settings &gt; Privacy &amp; storage 中。選擇圖片可放大。</figcaption></figure>

<a id="location-cards"></a>

## 位置

第一張位置卡片會在載入地圖資料前詢問你。之後可在 **Settings > Connection > Location maps** 中變更設定。地圖圖片來自 OpenStreetMap，它可以看到你的 IP 位址和所查看的區域。應用程式會將位置按約 100 公尺的精度四捨五入，並傳送給 Nominatim 取得地名。關閉 **Link previews** 也會隱藏這些卡片。

**Open locations in** 可將位置卡片的外部連結設為 OpenStreetMap、Apple Maps、Kagi Maps 或 Google Maps。開啟連結時，位置會傳送給你選擇的網站，卡片本身仍使用 OpenStreetMap。

在訊息輸入欄的 **More tools** 下，選擇 **Send location** 可將你在地圖上標記的點傳送到聊天。點選 **Send location** 確認前不會傳送。在 Linux 上，**Use current location** 會向系統請求你的位置。在 Windows 上，此選項會報告無法取得位置，請自行在地圖上放置圖釘。

## 通知預覽

開啟 **Settings > Notifications**，關閉 **Message previews**，即可用 **New message** 替換訊息內文。通知標題仍會傳送到桌面。如果不希望桌面接收這些資訊，請關閉 **Desktop notifications**，並檢查系統的通知和鎖定畫面設定。

已封鎖的傳送者和已靜音的對話不會觸發通知。其他條件參閱[通知](/docs/using/notifications/linux)。

## 封鎖聯絡人

1. 開啟對方的聯絡人頁面。
2. 選擇 **Block**（封鎖），閱讀 **Block this contact?**（封鎖此聯絡人？），然後以 **Block** 確認。

封鎖只在本機生效，不會發布任何內容。除非手動顯示，否則對方的訊息會一直隱藏，而且與對方的私聊將不再提供訊息輸入欄。聊天記錄仍會保留。要恢復傳訊，請在對方的聯絡人頁面或私聊中選擇 **Unblock**。對方仍會留在共同加入的群組中，其他裝置上的訊息副本也會保留。

桌面應用程式沒有手機應用程式的 **Block and Report** 功能。有關查找聯絡人和管理本機名稱的方式，請參閱[聯絡人](/docs/using/contacts/linux)。

## Proxy 與診斷的限制

**Settings > Connection > SOCKS5 proxy** 下提供 **Use a SOCKS5 proxy**。儲存變更並重新啟動應用程式後生效。中繼站名稱透過代理解析，檢查媒體託管伺服器時仍使用本機 DNS。外部瀏覽器、其他應用程式和 Windows 版的更新檢查不經過代理，所以這項設定只涵蓋 White Noise 的中繼站連線和應用程式連線。

**Share usage and diagnostics** 和 **Audit logs** 是兩個需單獨開啟的控制項，預設都關閉。指標可能包含安裝識別碼、應用程式和裝置詳情以及中繼站標籤。資料收集服務會收到你的 IP 位址。稽核記錄包含診斷活動和雜湊處理後的識別碼。伺服器的資料保留期限及稽核記錄收集服務的傳輸行為尚未驗證。開啟前或分享記錄前，請先閱讀[診斷和本機記錄](/docs/settings/linux/diagnostics)。

你的 Nostr 個人檔案和個人檔案圖片是公開的。請使用你願意公開發布的名稱和照片；加密聊天附件則走不同的路徑。請參閱[你的個人檔案](/docs/using/profiles/linux)和[隱私權政策](/privacy)。

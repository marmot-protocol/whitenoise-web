# 翻譯訊息

翻譯由 **Offline Translator** 處理，這是一個在你的裝置上執行翻譯的獨立應用程式。White Noise 會把訊息文字傳給該應用程式，而你在其中管理語言包。

> **隱私：** Offline Translator 可能會將訊息文字和譯文寫入 Android 系統記錄。White Noise 無法保證由另一個應用程式處理的文字的安全性。

## 設定 Offline Translator

White Noise 只支援由原開發者簽署的 Offline Translator 0.8.3 或更新版本。它會拒絕由其他人簽署的版本，也不會將文字傳給該版本。

1. 開啟**設定 > 語音與語言 > 翻譯**，然後點一下**安裝 Offline Translator**。大多數手機會在 Zapstore 中開啟 Offline Translator，或在瀏覽器中開啟它的 Zapstore 頁面。其他裝置會開啟發布者的 GitHub 發布頁面 [Offline Translator 0.8.7](https://github.com/DavidVentura/offline-translator/releases/tag/v0.8.7)。
2. 開啟 Offline Translator 並安裝你需要的語言包。請為你要翻譯的來源語言和目標語言各安裝一個語言包。
3. 回到 White Noise。長按一則文字訊息，然後點按 **翻譯**。

首次翻譯時，應用程式會顯示隱私權通知。點一下**接受**以繼續。引擎會偵測訊息的語言，並翻譯成該聊天的目標語言。超過 16,384 個字元的訊息無法翻譯。

譯文準備好後，訊息旁的按鈕可以在譯文和原文之間切換。當應用程式 **正在裝置上翻譯…** 時，它會顯示一圈進度環。訊息控制項請參閱[翻譯訊息](/docs/using/messages/android#translate-a-message)。

### 傳送前先翻譯

將**翻譯**捷徑加入訊息欄，或在訊息欄開啟**翻譯**，即可翻譯你輸入的文字。首次使用時會顯示同一則隱私權通知。訊息欄會顯示**譯文顯示在這裡**和**將傳送**，傳出的內容是譯文。如果缺少譯文、還在翻譯，或譯文已過期，就無法傳送。每個聊天會分別儲存傳出文字的目標語言。如果在開啟**翻譯**時使用聽寫，應用程式會在聽寫結束後翻譯內容。如果無法偵測語言，應用程式會請你再輸入一些文字。

### 疑難排解

- **請安裝 Offline Translator 以在此裝置上翻譯。** 請依照上述步驟安裝。
- **此引擎未經驗證或不受支援。未傳送任何文字。** 請依照上述步驟安裝原開發者發布的 Offline Translator。
- **不支援此版本的 Offline Translator。請更新後重試。** 請將 Offline Translator 更新至 0.8.3 或更新版本。
- **無法連線 Offline Translator。請先開啟一次，然後重試。** 開啟 Offline Translator，再回來重試。
- **Offline Translator 已停止或耗時過長。請重試。** 請重試。翻譯較長的訊息需要較多時間。
- **請選擇來源語言並重試。** 應用程式無法偵測語言。請在引擎中選擇語言，然後再試一次。
- **請在引擎中安裝來源語言包。** 開啟 Offline Translator，安裝該語言的語言包，然後再試一次。
- **此語言需要較新版本的 Offline Translator。請更新翻譯引擎後重試。** 更新 Offline Translator 後再試。
- **翻譯失敗。請檢查引擎中的語言包後重試。** 開啟 Offline Translator，檢查你需要的語言包是否已安裝。
- **翻譯無法使用。點選翻譯以重試。** 再次點按 **翻譯**。
- **沒有應用程式能開啟 Offline Translator 或其下載頁面。請安裝網頁瀏覽器後重試。** 安裝網頁瀏覽器，然後再試一次。
- **已儲存的目標語言在 Offline Translator 中無法使用。請選擇其他語言。** 請選擇其他**目標語言**。

## 全域設定

<figure><a href="/docs/android/translation-settings.svg"><img src="/docs/android/translation-settings.svg" alt="翻譯設定，包含 Offline Translator 聲明、已關閉的自動翻譯訊息、目標語言和從 GitHub 安裝。" loading="lazy" width="360" height="440" /></a><figcaption class="type-small">圖示為 2026.11.17 版本（當時的安裝按鈕文字為「從 GitHub 安裝」；2026.12.18 版本改為「安裝 Offline Translator」）。選取圖片即可放大。</figcaption></figure>

開啟**設定 > 語音與語言 > 翻譯**。畫面會再次顯示上述隱私權警告。這些設定適用於這部裝置。你可以在**設定 > 個人檔案 > 聊天預設設定**中為各個人檔案另行設定，也可在各聊天的**聊天設定**中個別設定。

| 控制項 | 效果 |
|---|---|
| 自動翻譯訊息 | 為未個別設定的所有聊天開啟或關閉自動翻譯。預設關閉。 |
| 目標語言 | 訊息要翻譯成的語言。如果 Offline Translator 支援裝置使用的語言，就預設使用該語言，否則預設使用英文。在清單中選擇語言後，仍需在 Offline Translator 中安裝該語言套件。 |
| 開啟 Offline Translator | 開啟 Offline Translator，以安裝和管理語言套件。如果尚未安裝，會顯示**安裝 Offline Translator**。 |

訊息的 **翻譯** 不論此設定為何，一律可以使用。自動翻譯只會在聊天的有效設定為開啟時執行。

## 單一聊天

開啟聊天詳情，再開啟**聊天設定**，點一下**自動翻譯訊息**或**目標語言**，即可為此聊天個別設定。選擇會依個人檔案分別儲存，並立即生效。

- **預設**會沿用個人檔案的**聊天預設設定**，而聊天預設設定會沿用裝置設定。旁邊會顯示將採用的值。
- 選擇**開**、**關**或某種語言，只會影響這個聊天。
- 這些選項下方是**開啟 Offline Translator**。如果尚未安裝，會顯示**安裝 Offline Translator**。

變更模式不會改變目標語言。這些設定只儲存你的選擇，訊息文字和譯文不會存放在其中。

[Android 設定](/docs/settings/android)

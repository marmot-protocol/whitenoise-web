# 相容性

這裡列出了用於核對指南的版本和原始碼。其他指南會鏈接到本頁的版本說明。要獲取手機應用程式，請前往[下載](/download)。有關 Windows 和 Linux 套件，請參閱[安裝並設定 White Noise](/docs/get-started/install/linux)。

## 平台基準

### iPhone

需要 iOS 18 或更新版本。請從 App Store 取得；請參閱[下載](/download)。

- App Store 版本：2026.11.16，於 2026 年 11 月 18 日發布。App Store 頁面不會顯示組建編號。最新的 2026.11.16 標籤是組建 52，`v2026.11.16-build.52`。
- 已審查的原始碼：版本 2026.11.16，組建 52，提交 `c2ee45e980f71f175abba1948022163a9bc11cf1`，於 2026 年 11 月 17 日核對。在組建 52 標籤之後，它新增了一項針對置頂對話捲動的修正以及測試變更；這些都不會改變指南內容。
- 目前組建的圖片：訊息輸入框、自訂表情符號、貼圖、聽寫控制項、外觀、數據使用和診斷畫面，擷取自該原始碼未經修改的本機 Debug-Production 組建。它們顯示的是合成的個人檔案和虛構的單一成員群組，並非個人對話。
- 較早的圖片：其他部分畫面使用版本 2026.11.10 (48)，原始碼為 `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`。較舊的 **下載儲存空間** 圖片已標示為歷史資料：該畫面已從審查的原始碼中移除。每張擷圖在圖片清單中都保留各自的原始碼和組建資訊。
- 擷取環境：iPhone 17，iOS 27.2 模擬器，時間為 2026 年 11 月 17 日。這些並非 App Store 的二進位檔，也不是實體 iPhone 的擷圖。按住聽寫需要 iOS 26 或更新版本以及支援的語音模型；應用程式本身仍支援 iOS 18。
- 缺少的檢查：即時語音轉寫、實體裝置和 App Store 組建測試、跨裝置訊息送達、推播通知、復原和管理。擷取期間，通知和診斷分享是關閉的。合成的個人檔案和單一成員群組仍留在本機的正式版應用程式中；清理尚未經過驗證。先前已安裝的預備環境版應用程式則未動過。其餘的圖片涵蓋範圍記錄在 [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14)。

### Android

需要 Android 11 或更新版本。請從 Zapstore（建議）、Google Play 或 GitHub 取得；請參閱[下載](/download)。

- 版本：`android-v2026.11.17`，組建 27，原始碼 `045fd9be34aa05de3347a9337622c6a671a8a703`。
- 佐證：該版本的原始碼審查。英文裝置擷圖來自 [pull request 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879) 的 CI 預覽組建，原始碼為 `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`，Android SDK 37，使用合成的測試資料，並在裝置上實際操作。該組建比正式版早了四項媒體和圖片載入變更、聊天標頭捷徑、PDF 和 HTML 閱讀器，以及一項成員頁面修正。這些都不會改變所顯示的畫面。
- 缺少的檢查：完整的送達測試。

其他語言的 Android 裝置擷圖使用 [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) 的 CI 預覽組建與合成測試資料。

<a id="linux"></a>

### Linux 和 Windows

桌面應用程式支援 Windows 10 或更高版本以及 Linux。[GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) 提供適用於 x86-64 的 Windows 安裝程式和可攜式 ZIP、適用於 x86-64 的 AppImage 和 Flatpak，以及適用於 x86-64 和 ARM64 的可攜式 tarball。可攜式 tarball 需要 glibc 2.39 或更高版本。請參閱[安裝並設定 White Noise](/docs/get-started/install/linux)。

- 最新穩定版：`v2026.11.27-build.2`，於 2026 年 11 月 27 日發布。
- 核對使用的原始碼：發布提交 `084ac37092f613167f255546fb26e331540aeb98`。
- 擷圖來源：較早的 `v2026.10.6-build.1` 版本，組建 `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`。我們核對了 x86-64 可攜式 tarball的總和檢查碼，用 SDL 的虛擬影片驅動啟動並瀏覽了應用程式，使用模擬帳號，並關閉網路。圖說標出了與當前版本的差別。
- Windows 核對依據：發布檔案清單、`SHA256SUMS.txt`、無程式碼簽章的安裝程式檔頭和可攜式 ZIP 的檔案清單。安裝位置、資料夾、更新和解除安裝行為以應用程式原始碼及其 Velopack 1.2.158 更新程式為準。
- 尚未驗證：執行任一 Windows 套件、安裝 AppImage 和 Flatpak、遠端簽署工具、連結裝置、完整還原、桌面通知集成、跨用戶端訊息送達。

### 代理程式連接器電腦

目前的網站設定指南列出 Mac 和 Linux。Windows 是否支援尚不清楚。

## 這代表什麼

- iOS 和 Android 的說明使用上述已審查的原始碼。iOS 的擷圖橫跨兩個分別標明的本機組建。如果某個控制項不同，請將你的應用程式版本與其平台基準比較，並在有較新版本時更新應用程式。
- Linux 和 Windows 的說明依據最新穩定版。桌面應用程式使用密碼加密的保管庫，並有自己的備份步驟。手機端的還原步驟不適用於該保管庫。
- 裝置擷圖使用合成的測試資料，示範如何在應用程式中操作。真實裝置之間的訊息送達不在其範圍內。其他的應用程式插圖，使用 Android 專案在已審查原始碼中已提交的 UI 參考算圖。它們用來說明控制項，並不宣稱這些功能已在裝置上執行過。
- 這些指南已依這些來源核對，但在每個版本上仍未經過端對端測試。
- 混合的應用程式版本和混合的用戶端，整體上仍未一起測試過。
- 連結裝置是 Linux 和 Windows 應用程式的新功能，本指南尚未測試。裝置不連結時，第二個安裝實例不會同步歷史記錄。
- 代理程式連接器在你的 Mac 或 Linux 電腦上執行，與手機應用程式分開。

關於固定版本的 MDK 原始碼、Rust 工具鏈和針對性的測試結果，請參閱[建置快速入門](/docs/build/quickstart)。

## 找到你的版本

在 iPhone 上，開啟「設定」，然後依序選擇「一般」、「iPhone 儲存空間」，再選取 White Noise，即可看到你安裝的版本。在 Android 上，開啟 **設定 > 說明與支援 > 說明 > 關於與授權**。**版本** 和 **版本號** 分別顯示目前安裝的版本和組建編號。請將它們與 GitHub Releases 上的版本名稱比較，例如 `android-v2026.11.17`。Android 系統中 White Noise 的應用程式詳細資料也會顯示版本。

在 Windows 和 Linux 上，開啟 **Settings > Help & about**，將顯示的版本與桌面應用程式的 GitHub 發布標籤對照。

## 回報問題

回報問題時，請附上你的平台和作業系統版本，以及應用程式版本和組建。請先從任何擷圖中移除其他人的資料。然後依照[回報問題](/docs/troubleshooting/report-problem)操作。

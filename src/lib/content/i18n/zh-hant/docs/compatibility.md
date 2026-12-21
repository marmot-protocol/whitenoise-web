# 相容性

本頁列出這些指南所核對過的版本和原始碼基準。其他指南會連結到這裡，讓版本細節集中在同一處。iPhone、Android 和 Mac 下載請前往[下載](/download)。Linux 套件和 Mac 應用程式也各有設定指南：[Linux](/docs/get-started/install/linux) 與 [macOS](/docs/get-started/install/macos)。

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

### Linux

提供 x86-64 套件，另有適用於 ARM64 的可攜式 tarball。[GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) 提供 AppImage、Flatpak 和可攜式 tarball。可攜式 tarball 需要 glibc 2.39 或更新版本。

- 最新公開版本：`v2026.10.6-build.1`。
- 已審查的原始碼：`7d961e3526b534bd7283e5d409677806c5c64f2c`。
- 擷圖來源：已發布的組建 `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`。
- 佐證：x86-64 可攜式 tarball 經過校驗碼檢查，並使用 SDL 的虛擬視訊驅動程式、合成帳號和停用網路的方式啟動並操作。擷圖保留了應用程式繪製出的原始像素；圖說會區分草稿與已傳送的訊息。
- 缺少的檢查：AppImage 和 Flatpak 安裝、遠端簽署器、完整復原、桌面通知整合，以及跨用戶端送達。這些擷圖無法確定哪些較新的原始碼控制項已包含在發布版本中。

新聊天的控制項在這些基準之間有所不同。已發布的組建會開啟一個位址與群組名稱表單，並允許建立沒有其他成員的群組。已審查的原始碼則使用聯絡人選擇器，接著是 **New group**，並要求先選一位成員。指南描述的是已審查的原始碼；擷圖則放在該次擷取所用發布版本中已有的控制項旁邊。

### macOS

需要搭載 Apple 晶片且執行 macOS 15.6 或更新版本的 Mac。請從[下載](/download)或 [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) 取得經 Developer ID 公證的磁碟映像檔（`White-Noise-macOS-arm64.dmg`），或從[原始碼儲存庫](https://github.com/marmot-protocol/whitenoise-mac)自行建置；請參閱[安裝並設定 White Noise](/docs/get-started/install/macos)。

- 發行版本：`v2026.12.21`，建置編號 34，提交 `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`，核對日期為 2026 年 12 月 21 日。直接提供的 DMG 版本包含透過 Sparkle 2 進行的自動更新（**White Noise > 檢查更新項目…**）。
- 擷圖：十六張英文擷圖，擷取自 macOS 27.2.1 上未經修改的 `v2026.12.21`（建置編號 34）本機 Debug 組建，使用合成的個人檔案與一個包含兩名成員的虛構群組，且診斷分享處於關閉狀態。擷取後已移除隔離的開發資料。
- 待驗證項目：跨獨立裝置的端對端訊息傳送、桌面通知操作、裝置連結及復原。

### 代理程式連接器電腦

目前的網站設定指南列出 Mac 和 Linux。Windows 是否支援尚不清楚。

## 這代表什麼

- iOS 和 Android 的說明使用上述已審查的原始碼。iOS 的擷圖橫跨兩個分別標明的本機組建。如果某個控制項不同，請將你的應用程式版本與其平台基準比較，並在有較新版本時更新應用程式。
- macOS 的操作步驟依據上方核對過的發行版本。如果某個控制項不同，請將你的應用程式版本與 macOS 基準比較，並選擇 **White Noise > 檢查更新項目…**（或從 GitHub Releases 安裝最新的 DMG）。
- Linux 的說明使用上述已審查的原始碼，其中可能包含比公開版本更新的控制項。Linux 應用程式使用以密碼加密的保管庫，並有自己的備份程序；手機的復原說明不適用於該保管庫。
- 裝置擷圖使用合成的測試資料，示範如何在應用程式中操作。真實裝置之間的訊息送達不在其範圍內。其他的應用程式插圖，使用 Android 專案在已審查原始碼中已提交的 UI 參考算圖。它們用來說明控制項，並不宣稱這些功能已在裝置上執行過。
- 這些指南已依這些來源核對，但在每個版本上仍未經過端對端測試。
- 混合的應用程式版本和混合的用戶端，整體上仍未一起測試過。
- iPhone、Android 和 Linux 的裝置連結功能仍在開發中，再安裝一份應用程式不會同步你的聊天記錄。已核對的 Mac 原始碼支援裝置連結，條件是設定中有**裝置**選項。請參閱[將這台 Mac 連結至另一部裝置](/docs/using/recovery/macos#link-this-mac-to-another-device)。
- 代理程式連接器在你的 Mac 或 Linux 電腦上執行，與手機應用程式分開。

關於固定版本的 MDK 原始碼、Rust 工具鏈和針對性的測試結果，請參閱[建置快速入門](/docs/build/quickstart)。

## 找到你的版本

在 iPhone 上，開啟「設定」，然後依序選擇「一般」、「iPhone 儲存空間」，再選取 White Noise，即可看到你安裝的版本。在 Android 上，開啟 **設定 > 說明與支援 > 說明 > 關於與授權**。**版本** 和 **版本號** 分別顯示目前安裝的版本和組建編號。請將它們與 GitHub Releases 上的版本名稱比較，例如 `android-v2026.11.17`。Android 系統中 White Noise 的應用程式詳細資料也會顯示版本。

在 Linux 上，開啟 **Settings > About** 並將版本與 Linux 的 GitHub 發布標籤比較。

在 macOS 上，開啟設定。版本及建置編號位於側邊欄底部的 **White Noise ·** 後方。

## 回報問題

回報問題時，請附上你的平台和作業系統版本，以及應用程式版本和組建。請先從任何擷圖中移除其他人的資料。然後依照[回報問題](/docs/troubleshooting/report-problem)操作。

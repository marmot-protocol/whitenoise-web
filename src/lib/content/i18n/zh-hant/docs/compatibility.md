# 相容性

本頁列出這些指南所核對過的版本和原始碼基準。其他指南會連結到這裡，讓版本細節集中在同一處。要取得 iPhone、Android、Mac、Windows 和 Linux 套件，請參閱[下載](/download)。

## 平台基準

### iPhone

需要 iOS 18 或更新版本。請從 App Store 取得；請參閱[下載](/download)。

- App Store 版本：截至 2026 年 12 月 20 日，App Store 提供的是 2026 年 11 月 18 日發布的 2026.11.16 版。App Store 頁面不會顯示組建編號。
- 已審查的原始碼：2026 年 12 月 20 日核對，iOS `master` 分支的 `0d165f0a4243c55a2b9b3594cb31cea6380441cc` 提交，版本 2026.12.18，組建 61。這是下個 App Store 版本的測試組建，包含連結裝置、抗量子加密狀態和聊天中的代理程式工作階段等 2026.11.16 版沒有的功能。如果你的 App 顯示 2026.11.16，部分步驟涉及的控制項在該版尚未提供。
- 目前組建的圖片：歡迎、登入、聊天、設定、裝置、外觀、隱私與安全、Data & Storage、管理儲存空間、AI 代理、新增投票、群組資訊、群組中繼站和群組內容管理畫面，皆於 2026 年 12 月 21 日擷取自未經修改的已審查原始碼本機 Debug-Production 組建，版本為 2026.12.18 (61)，提交 `0d165f0a4243c55a2b9b3594cb31cea6380441cc`。這些擷圖顯示的是合成個人檔案和虛構的單一成員群組，並非個人對話。
- 較早的圖片：訊息輸入框、自訂表情符號、貼圖、聽寫控制項和診斷畫面使用版本 2026.11.16 (52)，原始碼為 `c2ee45e980f71f175abba1948022163a9bc11cf1`。其他部分畫面使用版本 2026.11.10 (48)，原始碼為 `9e8e60372b2cbedfd77062342b9bc6c3821b55a7`。較舊的 **下載儲存空間** 圖片已標示為歷史資料：該畫面已從審查的原始碼中移除。每張擷圖在圖片清單中都保留各自的原始碼和組建資訊。
- 擷取環境：iPhone 17，iOS 27.2 模擬器（2026 年 11 月 17 日與 12 月 21 日）。這些並非 App Store 的二進位檔，也不是實體 iPhone 的擷圖。按住聽寫和語音訊息的 **轉錄** 需要 iOS 26 或更新版本以及支援的語音模型；應用程式本身仍支援 iOS 18。
- 缺少的檢查：即時語音轉寫、實體裝置和 App Store 組建測試、連結裝置、升級至抗量子加密、跨裝置訊息送達、推播通知、復原和內容審核。擷取期間，通知和診斷分享是關閉的。合成的個人檔案和單一成員群組仍留在本機的正式版應用程式中；清理尚未經過驗證。先前已安裝的預備環境版應用程式則未動過。其餘的圖片涵蓋範圍記錄在 [issue14](https://github.com/marmot-protocol/whitenoise-web/issues/14)。

### Android

需要 Android 11 或更新版本。請從 Zapstore（建議）、Google Play 或 GitHub 取得；請參閱[下載](/download)。

- 最新公開版本：`android-v2026.11.17`。
- 已審查的原始碼：版本 2026.12.18，組建 31，提交 `a9e483251263dc3d31e32530527958b93eb4e98f`。在 2026.12.18 發布之前，依據已審查原始碼記錄的控制項可能比最新公開版本更新。
- 佐證：原始碼審查。英文裝置擷圖來自[提取要求 3879](https://github.com/marmot-protocol/whitenoise-android/pull/3879)的 CI 預覽組建，原始碼為 `f2e491ccc2350fcc2e5fb0a0fda0d0c70e9a2221`，使用 Android SDK 37 和合成測試資料，在裝置上實際操作取得。該組建早於 2026.11.17 版。部分畫面之後有變更。如果擷圖與應用程式不同，指南內文以審查過的原始碼為準。
- 缺少的檢查：完整的送達測試。

其他語言的 Android 裝置擷圖使用 [PR 4289](https://github.com/marmot-protocol/whitenoise-android/pull/4289) 的 CI 預覽組建與合成測試資料。

<a id="linux"></a>

### Linux 和 Windows

桌面應用程式支援 Windows 10 或更高版本以及 Linux。[GitHub Releases](https://github.com/marmot-protocol/whitenoise-linux/releases) 提供適用於 x86-64 的 Windows 安裝程式和可攜版 zip、適用於 x86-64 的 AppImage 和 Flatpak，以及適用於 x86-64 和 ARM64 的可攜版 tar 封存檔。可攜版 tar 封存檔需要 glibc 2.39 或更高版本。請參閱[安裝並設定 White Noise](/docs/get-started/install/linux)。

- 最新穩定版：`v2026.11.27-build.2`，於 2026 年 11 月 27 日發布。（GitHub Releases 上也發布了較新的預發布版本 `v2026.11.28-build.1`，並用於提供部分在地化擷圖。）
- 核對使用的原始碼：發布提交 `084ac37092f613167f255546fb26e331540aeb98`。
- 擷圖來源：較早的 `v2026.10.6-build.1` 版本，組建 `acbc3bb812c4676b550b0b42451c8ec2fcc64ec8`。我們核對了 x86-64 可攜版 tar 封存檔的總和檢查碼，用 SDL 的虛擬視訊驅動程式啟動並瀏覽了應用程式，使用模擬帳號，並關閉網路。圖說標出了與當前版本的差別。
- Windows 核對依據：發布檔案清單、`SHA256SUMS.txt`、無程式碼簽章的安裝程式檔頭和可攜版 zip 的檔案清單。安裝位置、資料存放資料夾、更新和解除安裝行為以應用程式原始碼及其 Velopack 1.2.158 更新程式為準。
- 尚未驗證：執行任一 Windows 套件、安裝 AppImage 和 Flatpak、遠端簽署工具、連結裝置、完整還原、桌面通知整合、跨用戶端訊息送達。

### macOS

需要搭載 Apple 晶片且執行 macOS 15.6 或更新版本的 Mac。請從[下載](/download)或 [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest) 取得經 Developer ID 公證的磁碟映像檔（`White-Noise-macOS-arm64.dmg`），或從[原始碼儲存庫](https://github.com/marmot-protocol/whitenoise-mac)自行建置；請參閱[安裝並設定 White Noise](/docs/get-started/install/macos)。

- 發行版本：`v2026.12.21`，建置編號 34，提交 `8b8a10744f2c1e4993c4151e5f4efcf75f2d984c`，核對日期為 2026 年 12 月 21 日。直接提供的 DMG 版本包含透過 Sparkle 2 進行的自動更新（**White Noise > 檢查更新項目…**）。
- 擷圖：十六張英文擷圖，擷取自 macOS 27.2.1 上未經修改的 `v2026.12.21`（建置編號 34）本機 Debug 組建，使用合成的個人檔案與一個包含兩名成員的虛構群組，且診斷分享處於關閉狀態。擷取後已移除隔離的開發資料。
- 待驗證項目：跨獨立裝置的端對端訊息傳送、桌面通知操作、裝置連結及復原。

### 代理程式連接器電腦

目前的網站設定指南列出 Mac 和 Linux。Windows 是否支援尚不清楚。

## 這代表什麼

- iOS 和 Android 的說明使用上述已審查的原始碼。已審查的 iOS 原始碼比 App Store 版本新。iOS 擷圖來自三個分別標明的本機組建，其中包括 14 張來自已審查的 2026.12.18 (61) 組建的擷圖。如果某個控制項不同，請將你的應用程式版本與其平台基準比較，並在有較新版本時更新應用程式。
- macOS 的操作步驟依據上方核對過的發行版本。如果某個控制項不同，請將你的應用程式版本與 macOS 基準比較，並選擇 **White Noise > 檢查更新項目…**（或從 GitHub Releases 安裝最新的 DMG）。
- Linux 和 Windows 的說明依據最新穩定版。桌面應用程式使用密碼加密的保管庫，並有自己的備份步驟。手機端的還原步驟不適用於該保管庫。
- 裝置擷圖使用合成測試資料，示範如何操作應用程式。實際裝置間的訊息傳遞不在擷圖的驗證範圍內。其他應用程式插圖來自 Android 專案提交的 2026.11.17 版介面參考圖，只用來說明控制項，未驗證這些功能在裝置上的運作情況。Android 版「聊天」和「註冊」畫面的示意圖是 2026.12.21 版本的渲染圖，其中顯示虛構的聊天內容和隨機產生的名稱。
- 這些指南已依這些來源核對，但在每個版本上仍未經過端對端測試。
- 混合的應用程式版本和混合的用戶端，整體上仍未一起測試過。
- 在 Android、已審查的 iOS 原始碼和 macOS 中，連結裝置後就能在多部裝置上使用同一個帳號；已連結裝置可以加入相容的聊天，這些聊天也可以分享較早的訊息（請參閱 Android 上的[已連結裝置](/docs/using/devices/android)、iOS 上的[裝置](/docs/settings/ios#devices)和 macOS 上的[將這台 Mac 連結至另一部裝置](/docs/using/recovery/macos#link-this-mac-to-another-device)）。連結裝置也是 Linux 和 Windows 應用程式的新功能，本指南尚未測試；裝置不連結時，第二個安裝實例不會同步歷史記錄。
- 代理程式連接器在你的 Mac 或 Linux 電腦上執行，與手機應用程式分開。

關於固定版本的 MDK 原始碼、Rust 工具鏈和針對性的測試結果，請參閱[建置快速入門](/docs/build/quickstart)。

## 找到你的版本

在 iPhone 上，開啟「設定」，然後依序選擇「一般」、「iPhone 儲存空間」，再選取 White Noise，即可看到你安裝的版本。在 Android 上，開啟 **設定 > 說明與支援 > 說明 > 關於與授權**。**版本** 和 **版本號** 分別顯示目前安裝的版本和組建編號。請將它們與 GitHub Releases 上的版本名稱比較，例如 `android-v2026.11.17`。Android 系統中 White Noise 的應用程式詳細資料也會顯示版本。

在 Windows 和 Linux 上，開啟 **Settings > Help & about**，將顯示的版本與桌面應用程式的 GitHub 發布標籤對照。

在 macOS 上，開啟設定。版本及建置編號位於側邊欄底部的 **White Noise ·** 後方。

## 回報問題

回報問題時，請附上你的平台和作業系統版本，以及應用程式版本和組建。請先從任何擷圖中移除其他人的資料。然後依照[回報問題](/docs/troubleshooting/report-problem)操作。

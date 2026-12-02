# 安裝並設定 White Noise

White Noise for Linux 提供 x86-64 的 AppImage 和 Flatpak 套件，以及適用於 x86-64 和 ARM64 的可攜式 tarball。請選擇適合你處理器的套件，然後建立受密碼保護的裝置保管庫，並新增 Nostr 帳號。

文字內容依據[已審閱的 Linux 來源](/docs/compatibility#linux)。截圖顯示的是 `v2026.10.6-build.1` 搭配模擬的離線資料。控制項可能有所不同；跨用戶端傳訊和完整還原尚未經過驗證。

## 取得應用程式

開啟專案的 [GitHub releases](https://github.com/marmot-protocol/whitenoise-linux/releases)。請只下載一個套件，不要三種格式都下載。

ARM64 使用者應使用 ARM64 tarball，而不是 x86-64 的 AppImage 或 Flatpak。已審閱的發行說明並未提供 32 位元 Linux 套件，也不保證相容於 musl/Alpine。

### AppImage

AppImage 僅支援 x86-64，並內含其所需的函式庫、字型和表情符號。日文文字需要系統的 Noto Sans CJK 字型：在 Arch 上請安裝 `noto-fonts-cjk`，在 Debian 和 Ubuntu 上請安裝 `fonts-noto-cjk`。

在存放下載檔案的資料夾中，將該 AppImage 設為可執行並執行。下面使用萬用字元的指令，假設該資料夾中只有一個相符的下載檔案：

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

### Flatpak

Flatpak 套件僅支援 x86-64。它需要 Flatpak，以及該套件所使用的 GNOME 50 執行環境。

為你的使用者帳號安裝下載的套件，然後啟動它：

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak 會將應用程式資料存放在 `~/.var/app/dev.ipf.whitenoise/` 下。**Launch at login**（登入時啟動）設定在沙箱之外運作。

### 可攜式 tarball

可攜式 tarball 需要 glibc 2.39 或更新版本。x86-64 請下載 `WhiteNoise-<version>-linux-amd64.tar.gz`，ARM64 請下載 `WhiteNoise-<version>-linux-arm64.tar.gz`。

使用你的封存管理員解壓縮整個封存檔，並將其中的檔案放在一起。開啟解壓縮後的資料夾，執行其最上層的 `whitenoise` 指令碼。請勿在與內附資源分開後，再啟動內部的二進位檔。

「可攜式」描述的是套件本身，並不保證帳號資料會留在執行檔旁邊。**Settings > Storage > Location**（設定 > 儲存空間 > 位置）會顯示應用程式的資料目錄。

## 建立裝置保管庫

> **繼續之前：** 目前沒有能保留你機密資料的保管庫密碼重設方式。請將密碼存放在安全的地方。遺失密碼可能導致你無法使用這個裝置的金鑰和加密資料，即使你仍有設定備份也一樣。

1. 開啟 White Noise。全新安裝會要求你設定密碼。
2. 在 **Password**（密碼）中輸入獨一無二的密碼，然後在 **Confirm password**（確認密碼）中重複輸入。
3. 選擇 **Continue**（繼續）。如果強度檢查拒絕了它，請使用互不相關的單字，或密碼管理工具產生的密碼。

密碼強度檢查在離線狀態下執行。它不要求特定的字元類型組合。之後啟動時會顯示 **Unlock**（解鎖），需要輸入這個裝置的保管庫密碼。此密碼與你的 Nostr 私鑰，以及你為匯出備份所選擇的任何密碼都是分開的。

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="保管庫密碼設定畫面，兩個密碼欄位都是空白的。" loading="lazy" width="990" height="625" /></a><figcaption class="type-small">保管庫設定畫面。儘管措辭如此，並非每個設定檔都會加密；請參閱<a href="/docs/using/privacy/linux#understand-what-is-stored-locally">隱私指南</a>。選取圖片可放大檢視。</figcaption></figure>

## 新增帳號

登入畫面提供四個選項：

- **Generate a new key**（產生新金鑰）會建立 Nostr 身分並發布起始個人檔案。已發布的個人檔案詳細資料和個人檔案圖片是公開的。之後可從[你的個人檔案](/docs/using/profiles/linux)編輯。
- **I have an nsec**（我有 nsec）會匯入現有的私鑰。貼上 `nsec1...` 的值，然後選擇 **Continue**（繼續）。`npub` 是公開的，無法用來登入。
- **Connect with a bunker link**（使用 bunker 連結連線）接受由你的 NIP-46 遠端簽署工具提供的 `bunker://` 連結。選擇 **Continue**，保持簽署工具開啟，並在那裡核准它的請求。
- **Pair with a remote signer**（與遠端簽署工具配對）會要求輸入簽署工具中繼，例如 `wss://...`。選擇 **Create pairing link**（建立配對連結），然後在你的簽署工具中掃描畫面上顯示的配對碼，或使用 **Copy pairing link**（複製配對連結）取得其 `nostrconnect://` 連結。在簽署工具中核准連線和所要求的簽署。

本機帳號會將私鑰保存在這個裝置的加密保管庫中。遠端簽署工具的帳號會將身分私鑰保存在簽署工具中；White Noise 則將其用戶端工作階段金鑰和裝置本機金鑰存放在保管庫中。遠端簽署工具的私鑰無法顯示或匯出。請在該簽署工具中另外保留備份。

登入畫面上的 **Import backup**（匯入備份）匯入的是 Linux 設定備份，而不是帳號或訊息記錄備份。如果是加密的 `ncryptsec` 身分備份，請在移除舊的安裝之前，閱讀[備份與復原你的帳號](/docs/using/recovery/linux)。

如果登入失敗，請閱讀錯誤訊息，需要協助時可使用 **Copy error**（複製錯誤）。遠端連線可能會提供 **Review signer approval link**（檢視簽署工具核准連結）或 **Cancel connection**（取消連線）。請不要為了找回你已在使用的身分而產生另一把金鑰。

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Linux 登入選項，包含本機金鑰和遠端簽署工具。" loading="lazy" width="990" height="548" /></a><figcaption class="type-small">解鎖裝置保管庫後，選擇本機金鑰或遠端簽署工具。選取圖片可放大檢視。</figcaption></figure>

## 完成連線

在空白的 Chats（聊天）頁面上，**Get started**（開始使用）會檢查中繼連線、你已發布的金鑰套件，以及你的第一個聊天。對等待中的檢查使用 **Check now**（立即檢查），若尚未發布任何金鑰套件，則使用 **Publish**（發布）。金鑰套件能讓他人邀請你。

在更換裝置或移除帳號之前，請先[備份其身分](/docs/using/recovery/linux)。然後依照[傳送訊息](/docs/get-started/first-message/linux)操作。

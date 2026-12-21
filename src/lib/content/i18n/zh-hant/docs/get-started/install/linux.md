# 安裝並設定 White Noise

White Noise 在 Windows 和 Linux 上是同一款桌面應用程式。Windows 提供安裝程式和可攜版 zip。Linux 提供適用於 x86-64 的 AppImage 和 Flatpak，以及適用於 x86-64 和 ARM64 的可攜版 tar 封存檔。請選擇與你的系統相符的套件，然後建立一個受密碼保護的裝置保管庫，並新增 Nostr 帳號。

文字說明依據 `v2026.11.27-build.2` 版本（參見[相容性](/docs/compatibility#linux-and-windows)）。擷圖取自 Linux 應用程式的 `v2026.10.6-build.1` 版本，使用模擬的離線資料，因此部分介面已有變化。編寫本指南時未執行 Windows 套件。跨用戶端傳訊及完整還原尚未驗證。

## 取得應用程式

開啟專案的 [GitHub 最新版本](https://github.com/marmot-protocol/whitenoise-linux/releases/latest)，只下載適用於你的系統的套件。

發布頁面也提供 `SHA256SUMS.txt`。要驗證下載檔案，請將它的 SHA-256 雜湊值與該檔案中的對應行對照。

### Windows

White Noise 需要執行 Windows 10 或更高版本的 64 位元 x86-64 電腦。Windows 暫無適用於 ARM 處理器的套件。

> **解除安裝或重新執行安裝程式前：** 解除安裝 White Noise 會刪除此電腦上的裝置保管庫、本機帳號的金鑰、聊天和設定。如果安裝程式詢問是否替換現有安裝，確認後也會刪除這些資料，即使先前使用的是可攜版 zip。Windows 會把安裝資料夾 `%LOCALAPPDATA%\WhiteNoise` 和資料存放資料夾 `%LOCALAPPDATA%\whitenoise` 視為同一個資料夾。請先[匯出每個本機帳號的加密身分](/docs/using/recovery/linux#export-a-local-identity)，如有需要，也可[備份設定](/docs/using/recovery/linux#create-a-settings-backup)。請將備份儲存在其他位置。更新時，請使用 White Noise 內建的更新程式。

請選擇以下任一套件。

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) 為你當前的 Windows 使用者帳號安裝 White Noise，無需管理員權限。它會新增桌面和開始功能表捷徑，在 Windows 已安裝的應用程式清單中新增一條記錄，然後開啟 White Noise。
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) 無需安裝。將整個壓縮檔解壓縮到你有權寫入的資料夾，保持其中的檔案在一起，然後執行解壓縮資料夾根目錄中的 `White Noise.exe`。

Windows 套件沒有程式碼簽章。開啟時，Microsoft Defender SmartScreen 可能會顯示 **Windows protected your PC**（Windows 已保護您的電腦）和未知發布者。請只從專案的 GitHub 發布頁面下載。要用 PowerShell 檢查檔案，請執行 `Get-FileHash .\WhiteNoise-win-Setup.exe`（或改用 zip 檔名），然後將雜湊值與 `SHA256SUMS.txt` 核對。接著選擇 **More info**（其他資訊），再選擇 **Run anyway**（仍要執行）。

兩種套件都會將裝置保管庫、本機帳號的金鑰、訊息、媒體和設定儲存在 `%LOCALAPPDATA%\whitenoise`。可攜版 zip 不會把資料儲存在應用程式旁邊。**Settings > Privacy & storage > Data folder** 會顯示實際使用的資料夾。

備份完成後，如果要移除 White Noise，請在 Windows 已安裝的應用程式清單中解除安裝。若使用可攜版 zip，請刪除解壓縮後的資料夾。你的資料仍會留在 `%LOCALAPPDATA%\whitenoise`，直到你自行刪除。

### AppImage

AppImage 僅支援 x86-64，並隨附所需的函式庫、字型和表情符號。顯示日語和韓語需要系統安裝 Noto Sans CJK 字型。在 Arch 上安裝 `noto-fonts-cjk`，在 Debian 和 Ubuntu 上安裝 `fonts-noto-cjk`。

在存放下載檔案的資料夾中，將該 AppImage 設為可執行並執行。下面使用萬用字元的指令，假設該資料夾中只有一個相符的下載檔案：

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

請將 AppImage 儲存在只有你自己的使用者帳號有權寫入的資料夾，以便它自行更新。

### Flatpak

Flatpak 僅支援 x86-64，並使用 GNOME 50 執行階段。有兩種安裝方式。

- 使用 [Orchard](https://github.com/Letdown2491/orchard) 0.3 或更高版本，從其目錄安裝 White Noise，並繼續透過它接收更新。安裝前，Orchard 會檢查已簽署的發布檔案。White Noise 儲存庫中的 `orchard.txt` 列出了用於比對的發布者公開金鑰。
- 使用發布頁面提供的獨立安裝套件。此安裝套件不會自行更新。請為當前使用者帳號安裝，然後啟動應用程式。

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak 會將應用程式資料存放在 `~/.var/app/dev.ipf.whitenoise/` 下。**Launch at login**（登入時啟動）設定在沙箱之外運作。

### 可攜版 tar 封存檔

可攜版 tar 封存檔需要 glibc 2.39 或更高版本。x86-64 下載以 `-linux-amd64.tar.gz` 結尾的檔案，ARM64 下載以 `-linux-arm64.tar.gz` 結尾的檔案。ARM64 使用者請選用對應的 tar 封存檔。x86-64 AppImage 或 Flatpak 無法用於 ARM64。此版本沒有 32 位元 Linux 套件，也不保證與 musl/Alpine 相容。

使用你的封存管理員解壓縮整個封存檔，並將其中的檔案放在一起。開啟解壓縮後的資料夾，執行其最上層的 `whitenoise` 指令碼。請勿在與內附資源分開後，再啟動內部的二進位檔。

「可攜版」指套件形式，帳號資料未必與可執行檔放在一起。請在 **Settings > Privacy & storage > Data folder** 中查看應用程式的資料夾。

## 更新 White Noise

White Noise 的更新方式取決於套件。

- **Windows 安裝程式和可攜版 zip：** White Noise 會在啟動時及之後每隔六小時檢查專案的 GitHub 發布頁面，並在背景下載較新的穩定版。準備就緒後，提示列會顯示 **White Noise *version* is ready to install.**。選擇 **Restart now** 可立即安裝，選擇 **Later** 會在下次啟動 White Noise 時安裝。**Settings > Help & about > Updates** 會顯示更新狀態，並提供 **Check now**。檢查更新時，應用程式會直接連線 GitHub，不經過應用程式的 SOCKS5 代理。
- **AppImage：** 開啟 **Settings > Help & about > Updates**，選擇 **Check now**。如需在啟動時及之後每隔六小時檢查一次，請開啟 **Automatically download updates**。此選項預設關閉。更新必須使用與你執行的 AppImage 相同的金鑰簽署。更新準備就緒後，請選擇 **Restart now**。設定 SOCKS5 代理時，應用程式會關閉更新檢查，請自行下載新版本。
- **Flatpak：** Orchard 會安裝更新。獨立安裝套件不會更新，請自行安裝下一個版本的安裝套件。
- **可攜版 tar 封存檔：** 請自行下載並解壓縮每個新版本。

在 Windows 上，重新執行安裝程式來更新會刪除你的資料。請參閱 [Windows](#windows) 一節的警告。

## 建立裝置保管庫

> **繼續前請注意：** White Noise 無法重設該密碼來解鎖已有的保管庫。請將密碼儲存在安全的地方。如果忘記密碼，要繼續在此裝置上使用應用程式，只能刪除保管庫。這樣會刪除其中的金鑰、聊天和待傳送訊息。備份設定也無法還原這些內容。

1. 開啟 White Noise。剛安裝的應用程式會顯示 **First, protect your saved keys.**，請選擇 **Continue**。
2. 在 **Choose a vault password** 下輸入一個專用密碼，然後選擇 **Continue**。
3. 在 **Confirm your password** 下再次輸入密碼，再選擇 **Create vault**。

密碼強度檢查在離線狀態下進行，不要求混用特定字元類型。如果提示密碼太弱，請換一個更長的密碼，例如拼接幾個互不相關的詞，或使用密碼管理器生成的密碼。選擇 **Use this password anyway** 會保留弱密碼。

此後每次啟動，應用程式都會先詢問這個密碼，再開啟保管庫。保管庫密碼與你的 Nostr 私鑰及匯出備份時設定的密碼各自獨立。

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="較早版本的保管庫密碼設定，兩個密碼欄位均為空。" loading="lazy" width="990" height="625" /></a><figcaption class="type-small">較早版本的保管庫設定在同一介面顯示兩個密碼欄位。當前版本會先要求輸入密碼，然後再確認。部分設定檔案未加密，詳情參閱<a href="/docs/using/privacy/linux#understand-what-is-stored-locally">隱私指南</a>。選擇圖片可放大。</figcaption></figure>

## 新增帳號

設定保管庫後，White Noise 會請你選擇帳號。

- **Create an account** 會建立一個新的 Nostr 身分，與原先使用的帳號相互獨立。隨後，White Noise 會顯示 **Review your public profile**，其中已有初始名稱和圖片。如有需要，請變更 **DISPLAY NAME**，然後選擇 **Create and publish**。你的名稱和圖片連結會發給公共 Nostr 中繼站，圖片則會上傳到介面上所示的公共圖片伺服器。聊天內容不會發布。日後可以參閱[你的個人檔案](/docs/using/profiles/linux)來編輯。
- **Use an existing account** 會開啟登入方式清單。
  - **Import a secret key (nsec)** 會把已有的私鑰儲存在此裝置的保管庫中。貼上 `nsec1...` 格式的值，再選擇 **Continue**。`npub` 是公開金鑰，不能用於登入。
  - **Connect with a bunker link** 接受你的 NIP-46 遠端簽署工具提供的 `bunker://` 連結。選擇 **Continue**，保持簽署工具開啟，並在其中批准請求。
  - **Pair with a remote signer** 會要求輸入簽署工具使用的中繼站，例如 `wss://...`。選擇 **Create pairing link**，再用簽署工具掃描顯示的 QR 碼，或用 **Copy pairing link** 複製 `nostrconnect://` 連結。在簽署工具中批准連線及簽署請求。

本機帳號將私鑰儲存在此裝置的加密保管庫中。使用遠端簽署工具的帳號會把身分私鑰儲存在簽署工具中，White Noise 則在保管庫中儲存用戶端工作階段金鑰和裝置本機金鑰。此裝置無法顯示或匯出遠端簽署工具的金鑰。請在簽署工具中單獨備份。

帳號介面上的 **Import settings backup** 只還原設定，無法還原帳號、私鑰或聊天。若要使用加密的 `ncryptsec` 身分備份，請在移除舊安裝前閱讀[備份與復原你的帳號](/docs/using/recovery/linux)。

如果登入失敗，請查看錯誤。需要幫助時，可用 **Copy error** 複製錯誤資訊。遠端連線可能會提供 **Review signer approval link** 或 **Cancel connection**。請勿為了找回已有身分而另建帳號。

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="較早版本的登入方式，列出了本機私鑰和遠端簽署工具。" loading="lazy" width="990" height="548" /></a><figcaption class="type-small">較早版本的登入介面把所有方式列在一起。當前版本會先要求選擇 Create an account 或 Use an existing account。選擇圖片可放大。</figcaption></figure>

## 完成連線

首次聊天前，Chats 頁面會顯示三項需要檢查的內容：連線到中繼站、你的金鑰套件和首次聊天。如果尚未連線到中繼站，用 **Check now** 檢查。用 **Check for a key package** 查找已有的金鑰套件，若尚未發布則選擇 **Publish**。金鑰套件可讓別人邀請你加入加密聊天。

在更換裝置或移除帳號之前，請先[備份其身分](/docs/using/recovery/linux)。然後依照[傳送訊息](/docs/get-started/first-message/linux)操作。

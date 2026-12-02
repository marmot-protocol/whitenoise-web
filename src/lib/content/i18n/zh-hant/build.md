# 使用 Marmot 開發

## 開始使用

Marmot 是協定。Marmot 函式庫是你的起點，而你的應用程式負責提供帳號、對話和訊息的介面。

Marmot 開發套件（MDK）是 White Noise 使用的 Rust 函式庫。Marmot 大部分的研究與開發都投入在 MDK 上。

Marmot 函式庫也提供其他語言的版本：

- TypeScript：[marmot-ts](https://github.com/marmot-protocol/marmot-ts)
- Kotlin：[marmot-kmp](https://github.com/vitorpamplona/marmot-kmp)，從 Amethyst 中獨立出來
- C#：[Scramble.Marmot](https://github.com/DavidGershony/Scramble/tree/master/src/Scramble.Marmot.Engine)，Scramble 背後的引擎
- Odin：[mdk-odin](https://gitworkshop.dev/cyberguy.fyi/relay.ngit.dev/mdk-odin)
- Common Lisp：[cl-marmot](https://github.com/modus-lisp/cl-marmot)

下方的儲存庫包含可供你參考學習的函式庫和現有應用程式。

## 選擇 Marmot

Marmot 適合這樣的應用程式：人或代理程式在端對端加密的群組中交談，用 Nostr 金鑰表明身分，並透過任何人都能架設的中繼交換訊息。

你可以得到：

- 一個 Rust 引擎，White Noise 在 Android 和 iOS 上使用它，並提供 Swift 和 Kotlin 綁定（MarmotKit）以及 C 介面。
- 以 Messaging Layer Security（MLS）為基礎的群組加密，包含新增和移除成員。
- 以 Nostr 金鑰作為帳號身分，不需要電話號碼或電子郵件地址。
- 採用 MIT 授權的原始碼。

你的應用程式需要負責：

- 妥善保管每個帳號的私鑰和本機資料庫。遺失其中任何一項，都可能導致失去帳號或遺失該裝置上的對話記錄。
- 選擇中繼。每位參與者都必須能連上其他人發布邀請和訊息的中繼。
- 告訴使用者中繼能看到什麼：加密訊息、時間和連線資訊。

如果你需要伺服器來讀取、搜尋或審核訊息內容，或需要透過電話號碼探索聯絡人，其他做法可能更適合。

如果你的應用程式已經有私訊功能，試行期間請保留原有流程，並同時測試 Marmot 的群組功能。

[建立雙人聊天](/docs/build/first-chat)，看看一個帳號如何透過暫時的本機 Nostr 中繼接受邀請並收到加密訊息。教學也會檢查重新啟動後群組和訊息是否仍然存在。

## MDK

Marmot 開發套件是用於建置通訊用戶端的 Rust 工作區。它包含應用程式執行環境、帳號與群組管理、加密儲存和網路傳輸。

建置應用程式時，請從 `marmot-app` 開始。語言綁定可透過 `marmot-uniffi` 取得。需要更多控制時，也有較底層的函式庫可用。

要探索這個工作區，請先安裝其工具鏈檔案指定的 Rust 版本，然後執行：

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
cargo test -p cgka-engine
```

[GitHub 上的完整 MDK 文件](https://github.com/marmot-protocol/mdk/blob/master/README.md)

## TypeScript

marmot-ts 為 TypeScript 專案提供用戶端、群組、儲存和網路介面。

```sh
npm install @internet-privacy/marmot-ts
```

此函式庫處於 alpha 階段，維護者建議不要用於正式環境。

[GitHub 上的完整 TypeScript 文件](https://github.com/marmot-protocol/marmot-ts/blob/master/README.md)

## 用戶端流程

基本的通訊用戶端需要：

1. 建立或載入帳號身分。
2. 發布其他人邀請該帳號所需的金鑰資料。
3. 建立群組或接受邀請。
4. 透過群組傳送和接收加密訊息。
5. 儲存本機狀態，讓對話在重新啟動後能繼續。

請使用 MDK 的群組和訊息操作來實作這個流程。

## 協定基礎

Marmot 以 Nostr 公開金鑰作為帳號身分，並以 Messaging Layer Security（MLS）管理群組內的加密。用戶端通常透過 Nostr 中繼傳送加密訊息。

相容的用戶端必須對如何處理身分、邀請和群組變更達成一致。規格定義了這些規則；MDK 則為你的應用程式實作它們。

[GitHub 上的完整協定規格](https://github.com/marmot-protocol/marmot/blob/master/README.md)

# 建置快速入門

這份快速入門會讓你取得固定版本的 Marmot Development Kit（MDK），並在本機執行一小組測試。它能在你開始開發用戶端之前，確認你的工具鏈可以建置並測試引擎的一部分。

## 事前準備

- git
- Rust 1.97.1，即固定提交中工具鏈檔案所指定的版本

## 步驟

1. 複製 MDK 並切換到指定的提交版本：

```sh
git clone https://github.com/marmot-protocol/mdk.git
cd mdk
git checkout d20329e9ac6337294a9b4414a55f97bc76b6581d
```

2. 執行指定的儲存測試：

```sh
cargo test --locked -p cgka-engine --lib message_processor::store::tests
```

`--locked` 旗標會讓 Cargo 使用已提交的鎖定檔中的相依套件版本。

## 預期結果

在這個提交上，該指令執行了 3 個測試，沒有失敗。這個結果只涵蓋一小組引擎儲存測試，僅此而已。它並不代表完整測試套件、網路傳遞或任何裝置通過驗證。

## 如果失敗

1. 執行 `git rev-parse HEAD`，確認它印出上方所示的完整提交。
2. 執行 `rustc --version`，並將結果與 1.97.1 比對。
3. 原封不動地儲存完整的指令輸出。
4. 在 MDK 儲存庫中提出議題。附上提交、你的 Rust 版本、作業系統和輸出。「貢獻」頁面列出了發文前要移除的內容。

## 後續步驟

若要開發應用程式，請從 `marmot-app` 開始。語言綁定位於 `marmot-uniffi`。閱讀「使用 Marmot 開發」頁面上的用戶端流程，然後依照「建立雙人聊天」傳送第一則加密訊息。

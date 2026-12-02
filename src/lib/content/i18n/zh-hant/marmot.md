# Marmot 協定

## 開始使用

White Noise 使用 Marmot 進行端對端加密的群組通訊。用戶端以 Nostr 公開金鑰識別帳號，以 Messaging Layer Security（MLS）管理群組加密，目前透過 Nostr 中繼傳送訊息。

規格定義了用戶端必須遵循的格式、驗證規則和行為。

[在 GitHub 上閱讀完整規格](https://github.com/marmot-protocol/marmot/blob/master/README.md)

## 身分

Marmot 使用 Nostr 公開金鑰識別帳號。群組也會記錄參與其中的裝置，這些裝置各自擁有用於 MLS 成員資格的獨立金鑰。

這樣的區分讓協定能把裝置與帳號關聯起來，同時驗證該裝置在特定群組中的角色。用戶端會檢查帳號是否已授權該裝置的成員資格金鑰。

[GitHub 上的身分規格](https://github.com/marmot-protocol/marmot/blob/master/foundation/identity.md)

## 群組與加密

Messaging Layer Security（MLS）管理群組的加密狀態。加入、離開和傳送訊息都遵循約定的規則，讓成員能一致地處理各項變更。

Marmot 定義了 MLS 周邊的步驟：建立群組、邀請成員、處理收到的訊息，以及套用成員變更。即使更新以不同的順序抵達，這些規則也能幫助不同的用戶端對群組狀態達成一致。

[GitHub 上的群組流程與加密](https://github.com/marmot-protocol/marmot/blob/master/protocol-core/README.md)

## 訊息傳遞

用戶端目前使用 Nostr 中繼來傳送加密訊息。Marmot 要求傳輸方式支援透過多個端點傳遞，而不是依賴單一伺服器。

傳遞層定義了用戶端在何處發布訊息，以及收件者如何取得訊息。它負責傳送加密資料；群組成員資格和加密則由其上層的協定處理。將這些職責分開，就能在不更動帳號身分的情況下定義其他傳輸方式。

[GitHub 上的訊息傳輸規格](https://github.com/marmot-protocol/marmot/blob/master/transports/README.md)

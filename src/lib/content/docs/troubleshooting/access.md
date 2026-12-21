# Account access

**Outcome:** You can use your White Noise identity again, and you understand exactly what your private key restores.

**Prerequisites:** The device that holds the account, or a secure backup of your private key.

**Before you act:** White Noise cannot reset or recover your private key, so keep your backup secure. Your key restores your identity only. Message history and group encryption state live on the device that holds them, and reinstalling the app or clearing its data deletes the conversations stored on that device.

For an Android, iOS or macOS encrypted identity backup, first follow [Encrypted backup import](/docs/settings/identity#encrypted-backup-import). For Windows and Linux vault access and backup limits, use [Back up and recover your account](/docs/using/recovery/linux) before changing or removing any files.

## Diagnose

1. Start on the device that already has the account. If the app opens but misbehaves, restart it and work through [Connection](/docs/troubleshooting/connection) before you change anything else.
2. Keep the existing installation. Conversation data lives on the device, so treat reinstalling or clearing storage as a last resort.
3. Moving to a new device? On Android, link the new device from an existing one to join compatible chats and bring earlier messages (see [Linked devices](/docs/using/devices/android)), or restore a [History backup](/docs/settings/android#history-backups). On iOS, link the new device to one that already has the profile so chats with linked devices turned on appear on it (see [Devices](/docs/settings/ios#devices) and [Linked devices in a chat](/docs/using/groups/ios#linked-devices-in-a-chat)). On macOS, see [Link this Mac to another device](/docs/using/recovery/macos#link-this-mac-to-another-device). On Windows and Linux, device linking is available for compatible chats (untested for these guides; see [Link another device](/docs/using/recovery/linux#link-another-device)). On platforms or chats without device linking, importing your private key keeps the same identity, but earlier conversations and their encryption state stay on the old device and you start fresh.
4. If your device or key may have been stolen, treat the identity as compromised and warn your contacts through another trusted channel. Messages already stored on the stolen device remain there, because encryption cannot erase them.
5. Share only your public key (`npub`). Keep your private key out of chats and support requests, and keep it out of agent prompts as well.

## Expected result

The account opens with the same public key. On a new installation, contacts may need to invite you to conversations again.

## Escalation

If the account still fails to load, note your app version and platform. Copy the exact error label too, then follow [Report a problem](/docs/troubleshooting/report-problem). Before sharing screenshots, remove any keys and contact names. Remove message content as well.

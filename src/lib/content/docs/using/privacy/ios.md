# Privacy and security settings

Most of these controls are in Settings under **Privacy & Security**.

## App security

- **Hide Sensitive Content** hides app content in the app switcher and while iOS detects screen recording or sharing. Regular screenshots are still possible.
- **Require Face ID**, **Require Touch ID**, **Require Optic ID** or **Require passcode** locks White Noise when you leave it. The toggle names the method your iPhone has, and your iPhone passcode is the fallback. Set an iPhone passcode first, or the toggle is unavailable.
- **Auto-Lock** appears once the lock is on and sets when White Noise locks. See [iOS settings](/docs/settings/ios#privacy--security) for the available delays.

<figure><a href="/docs/ios/privacy.svg"><img src="/docs/ios/privacy.svg" alt="Privacy & Security showing App Security toggles, Media & External Content controls, Blocked Users and Diagnostics." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Privacy &amp; Security controls App Security, Media &amp; External Content, Blocked Users and Diagnostics. Neither Hide Sensitive Content nor the app lock is enabled in this example. Select the image to enlarge.</figcaption></figure>

## Media and external content

Loading a picture, link preview or GIF from someone else's server can reveal your IP address to that server. Under **Privacy & Security > Media & External Content**, choose who can trigger automatic loading:

| Row | What it controls |
|---|---|
| Chat Avatars | Profile photos, and when profile and group pictures appear without a tap. Blocked profiles and unaccepted invitations stay hidden. |
| Chat Attachments | Whose photos, audio, videos and files follow your Auto-Download settings in **Data & Storage**. |
| Link Previews | Whose link previews load automatically in chats. A preview shares your IP address with the linked website and image host. |
| Remote GIFs | Whose GIFs load automatically. Loading a GIF shares your IP address and the requested GIF with GIPHY. |

Each row offers **Off** (tap to load manually), **Contacts** (people you follow and accepted 1-on-1 chats) or **Accepted Chats** (contacts, plus all accepted chats and groups). Pending invitations always wait for a tap. A change applies right away. **Reset to Defaults** appears after you change a row and restores all four. If you had switched the older link preview or remote GIF setting on or off, that choice carries over as **Accepted Chats** or **Off**.

## Lockdown Mode

When iOS Lockdown Mode is on, White Noise sets the defaults for all four rows to **Off** and shows a **Lockdown Mode Is On** banner above them. Rows you haven't changed then load pictures, attachments, link previews and GIFs only when you tap them. Without Lockdown Mode, the defaults are **Accepted Chats**.

A row you set yourself keeps your choice whether Lockdown Mode is on or off, so turning on Lockdown Mode doesn't undo a choice you made earlier. While Lockdown Mode is on, the reset button says **Reset to Lockdown Mode Defaults**. **Data & Storage** also says that automatic downloads default to Off while Lockdown Mode is on.

## Linked devices

Every device linked to your profile can read and send messages as you. Approve a link only if you started it and the new device is with you. White Noise never contacts you to ask you to link a device or compare emoji. If **Someone else may have your private key** appears on the chat list or in **Settings > Devices**, review **Sign-Ins to Review** there. See [Devices](/docs/settings/ios#devices).

## Diagnostics

Open **Diagnostics & Improvements** to choose what you share, set how long logs are kept, or clear diagnostic logs on this device. Until a choice is recorded, a **Help Improve White Noise** sheet appears on the chat list. Both choices start off, and tapping **Done** without changing them doesn't opt you in. See [iOS diagnostics and local logs](/docs/settings/ios/diagnostics).

## Blocked users

Blocking hides a person’s messages and stops you sending to them in direct chats. Existing history is kept. **Blocked Users** shows initials only, so opening it doesn't load blocked people's profile pictures.

1. Open **Blocked Users** from **Privacy & Security**.
2. Swipe the person's row and tap **Unblock**.
3. Confirm **Unblock this user?** with **Unblock User**.

Expected result: their messages appear again and you can send to them.

## Notifications and link previews

- In **Notifications**, **Native Push** uses a generic wake-up signal to check for new messages. Message details stay on this iPhone. With only **Local Notifications**, delivery may wait until White Noise is active.
- Link previews show a link’s title and image. Loading a preview reveals your IP address to the linked website and to the site hosting its image. Choose whose previews load under **Privacy & Security > Media & External Content**; see [Media and external content](#media-and-external-content).

## Your profile is public

Anyone can see your name, photo, and bio, including people using other apps on the same network. A nickname works fine. Photos may stay online after you remove them.

## Erase app data

> **Warning:** Erase App Data signs out every profile and permanently removes all White Noise data from this iPhone, including chats, media, drafts, keys, and settings. This is irreversible. Back up each profile’s private key first and confirm each backup is saved. The current sign-in screens require a decrypted private key, shown as `nsec` in these guides. Before erasing, follow [Encrypted backup import](/docs/settings/identity#encrypted-backup-import) and confirm a trusted local decryption method produces each profile’s `nsec` while its existing profile stays signed in. Keep each encrypted backup and its passphrase available.

1. In **Privacy & Security**, under **Device Data**, tap **Erase App Data**.
2. Enter the three words shown, exactly as written.
3. Confirm.

If you see “Erasure didn’t finish. Some data may remain,” keep that message on screen and note its details. If the screen offers a retry or recovery action, use that action. Otherwise, contact support with the details before taking other steps, such as deleting the app.

## Related

- [Back up and recover your account](/docs/using/recovery/ios)

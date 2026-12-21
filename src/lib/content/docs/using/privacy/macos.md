# Privacy and security settings

Most of these controls are in Settings under **Privacy & Security**.

Text follows the [reviewed macOS source](/docs/compatibility#macos).

## Your profile is public

Anyone can see your name, photo and About, including people using other apps on the same network. You can use a nickname as your name. Photos may stay online even after you remove them from your profile.

## Diagnostics

**Diagnostics & Improvements** holds two sharing choices, **Share usage and telemetry** and **Share group diagnostic logs**. They apply to all accounts on this Mac. The first time you reach Chats, a **Help Improve White Noise** sheet asks about them. Both start off, and closing the sheet without turning one on records both as off. See [macOS diagnostics and local logs](/docs/settings/macos/diagnostics).

## Remote content

Some content loads from servers outside your chats, and loading it reveals your IP address to them. Under **Remote Content**:

- **Automatically load remote GIFs**: when on, opening a conversation can tell GIPHY your IP address and which GIF was requested. When off, received GIFs load only when you click them.
- **Automatically load stickers**: when on, opening a conversation can tell a sticker pack's server your IP address and which sticker was requested. When off, stickers from packs you haven't installed load only when you click them.
- **Show link previews**: shows the title and image of links in chats, and the Nostr posts they point to. Loading a preview tells your IP address to the linked website, the sites hosting its images, and the relays and lookup services a post is fetched from. Fetched previews are cached encrypted on this Mac and evicted along with shared media caches when you sign out, unlink or remove an account.

Searching GIPHY for a GIF to send, and searching the web for a profile picture, also send your search to those services.

<figure><a href="/docs/macos/privacy-security.svg"><img src="/docs/macos/privacy-security.svg" alt="Privacy & Security settings in White Noise for macOS showing Remote Content and Diagnostics & Improvements toggles." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Privacy &amp; Security controls Remote Content, Diagnostics &amp; Improvements and stored logs. Select the image to enlarge.</figcaption></figure>

## Blocked users

Blocking hides someone's messages and prevents sending to them in direct chats. Existing history is retained.

1. Open **Blocked Users** from **Privacy & Security**.
2. Click **Unblock** next to the person.

Expected result: their messages appear again and you can send to them. To block someone, see [Contacts](/docs/using/contacts/macos#block-someone).

## Erase app data

> **Warning:** **Erase App Data…** signs out every account and permanently removes all White Noise data from this Mac, including chats and messages. White Noise returns to a newly installed state. This cannot be undone. Back up each profile's private key first and confirm you have a working copy or a trusted local decryption method before erasing; see [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).

1. In **Privacy & Security**, under **Device Data**, click **Erase App Data…**.
2. Under **Erase app data?**, click **Erase App Data**.

To remove only one profile, see [Your profile](/docs/using/profiles/macos#delete-a-profile).

## Related

- [Back up and recover your account](/docs/using/recovery/macos)
- [Notifications](/docs/using/notifications/macos)
- [macOS settings](/docs/settings/macos)

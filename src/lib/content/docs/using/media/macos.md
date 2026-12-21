# Media and downloads

Send files, photos, voice messages, GIFs and stickers, and choose where downloads go on your Mac.

Text follows the [reviewed macOS source](/docs/compatibility#macos).

## Send files and photos

Use any of these in an open conversation:

- Click **Add attachment**, then **Files…**, and choose the files.
- Drag files onto the conversation.
- Paste an image into the **Message** field.

You can attach up to 10 files to one message. If a file is too large, White Noise says so and shows the limit. Press Return to send.

## Open and save received media

White Noise can download received media on its own, up to the **Automatic download size limit** in Data Usage. Media it hasn't downloaded shows **Download**; click it to fetch the file. If a download fails, click **Retry download**.

**Before you open a file:** apps, scripts and installers can run programs or change settings on your Mac. For these, White Noise asks whether to open the file and offers **Open Anyway**. Open a file only if you trust the sender and expected it.

- Click a photo to view it. Use **Previous image** and **Next image** to move through the conversation's photos, and **Save As…** to keep a copy.
- Click a file to open it. When a download finishes, a notice offers **Show in Finder**.

To see everything shared in a chat, open its info with Control-Command-I and click **View Shared Media**. It has **Media** and **Files** tabs.

## Voice messages

Click **Voice Message** beside the **Message** field to record. Click **Finish recording**, listen back if you like, then click **Send**. **Delete recording** discards it.

On a received voice message, use **Playback speed** to listen faster. When a voice message finishes, White Noise automatically plays the next consecutive voice message in the conversation. Click **Transcribe** to turn it into text on this Mac; the first time, you may need to click **Download Speech Model**. **Show Transcript** and **Hide Transcript** toggle the text.

## GIFs

Direct DMG releases include GIF search. If you build from source, GIF search requires a GIPHY API key from the optional configuration step in the [Mac build instructions](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running).

**Before you search:** your search and IP address are sent to GIPHY. Opening a received GIF also contacts GIPHY.

Choose **Add attachment > GIFs**, use **Search GIPHY**, then click a GIF to send it. Received GIFs show **Load GIF** until you click them, unless you turn on automatic loading in [Privacy and security settings](/docs/using/privacy/macos#remote-content).

## Stickers

**Before you add a pack:** sticker packs are public and aren't reviewed by White Noise, and your installed packs are listed publicly on your relays. Stickers load from servers each pack's author chose, and those servers can see your IP address.

1. Choose **Add attachment > Stickers**. With no packs installed, click **Browse Sticker Packs**.
2. Under **Sticker Packs**, choose a pack from **Discover** and click **Add**, or paste a Sonar sticker pack link or an naddr into **Add by Link** and click **Open Link**.
3. Click a sticker to send it.

Installed packs appear under **Installed**, where **Remove** uninstalls a pack and **Copy Link** copies a link others can use to add it. Received stickers from packs you haven't installed show **Click to load sticker** unless automatic loading is on.

## Custom emoji

Choose **Add attachment > Custom Emoji** to use emoji sets. Under **Emoji Sets**, install a set from **Discover**, under **From Your Emoji List**, or by pasting its address into **Add by Link**. **Remove** takes a set's emoji out of your picker; messages you already sent keep them.

## Download location and storage

These settings apply to the current profile. Open Settings, then **Data Usage**.

- **Save downloads to** shows the folder. Click **Change Folder…** to pick another, or turn on **Always ask where to save**.
- **Download storage limit**, **Keep disk space free** and **Automatic download size limit** control how much White Noise keeps. When storage is full, downloads pause and existing files are kept.
- **Manage Storage** lists **Largest Attachments** and offers **Remove Older Attachments** and, per chat, **Remove All Attachments…**. Removed attachments stay in their messages, and you can download them again while they're still available.
- **Media Cache** holds encrypted copies of attachments on this Mac. **Clear Cache…** removes them without removing accounts, messages, drafts or settings. Shared media and encrypted link-preview caches are also cleared when you sign out, unlink or remove an account.

<figure><a href="/docs/macos/data-usage.svg"><img src="/docs/macos/data-usage.svg" alt="Data Usage settings in White Noise for macOS showing download folder, storage limits, Manage Storage and Media Cache." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Data Usage controls download folders, storage limits, Manage Storage and the encrypted Media Cache. Select the image to enlarge.</figcaption></figure>

## Related

- [Messages](/docs/using/messages/macos)
- [Privacy and security settings](/docs/using/privacy/macos)
- [macOS settings](/docs/settings/macos)

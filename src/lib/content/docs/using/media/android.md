# Media and downloads

Send photos, videos, files, and voice messages, view what you receive, and choose what downloads automatically and how long it stays on this device.

## Before you share

- Photos always have location and device details removed, even at **Original** quality.
- Before a video is attached, White Noise removes private details such as location. If it can't, it doesn't attach the video and shows "Couldn't remove private details like location from this video, so it wasn't attached." The same applies to video files.
- Photos and videos from your gallery are sent under random file names. Files you pick from **Files** keep their names.
- White Noise removes PDF metadata, such as the author, dates and the apps that made the file, before sending. A signed or password-protected PDF, or one White Noise can't safely clean, keeps its metadata, and White Noise asks before sending it (see [PDF metadata](#pdf-metadata)).
- Other files, including imported audio, are sent unchanged, along with any location or device details stored in them.
- **Share** and **Open in another app** give the content you choose to that app.
- GIFs marked **via GIPHY** load from GIPHY, which sees your IP address. They load when you tap them, or automatically if **Automatically load remote GIFs** is on.
- **Search GIFs** sends your search, language setting and IP address to GIPHY. Recipients' phones may load the GIF you send from GIPHY automatically, sharing their IP address.

## Send attachments from the composer

<figure><a href="/docs/android/attachment-menu.svg"><img src="/docs/android/attachment-menu.svg" alt="Attachment menu with Camera, Photos and videos, Files, Location, Contact, Device contact and Create poll." loading="lazy" width="208" height="390" /></a><figcaption class="type-small">Add attachment opens choices for media, files, location and contacts, plus Create poll. Select the image to enlarge.</figcaption></figure>

1. In the composer, tap **Add attachment**, then choose **Camera** to take something new or pick existing items from **Photos and videos** or **Files**. In the camera, choose **Photo** or **Video**, then tap **Take photo** or **Start recording**. If microphone access is off, videos record without sound.
2. Review the preview, where you can:
   - Write a caption in **Add a caption…** if you want text alongside the media.
   - Tap **Add more** to pick from **Photo library** or **Document**.
   - Mark each item **Included** or **Excluded**, and check its **Send position**.
   - Play a video with **Play**, **Back 10 seconds**, **Forward 10 seconds**, **Playback speed**, and **Mute**.
   - Tap **Done** to keep the items in the composer without sending. Each item there has its own button to remove it.
   - Tap a PDF, HTML, Markdown or text file to read it before sending. This preview has no share or save actions, and it closes when you remove or send the file.
3. Tap **Send** and watch progress move from **Preparing** and **Encrypting** to **Uploading**. If you see **Upload failed**, tap **Retry**.

One send holds up to 100 items. Items beyond 100 are left out, and White Noise tells you how many didn't fit. Large selections are sent as several messages of up to 10 items each. If an item can't be prepared, it isn't sent and White Noise reports how many were skipped.

### PDF metadata

A PDF in the composer shows its first page, its page count and what happens to its metadata:

- **Metadata removed** or **Metadata removed on send**: the details are removed before sending.
- **Sends with metadata**: you chose to keep them.
- **Signed: metadata stays**, **Protected: metadata stays** or **Metadata can't be removed**: White Noise can't remove them.

If a PDF keeps its metadata, everyone in the chat can see details such as the author, the apps that made it and when it was created or changed. To keep metadata on purpose, open **PDF metadata options** on the card and choose **Keep metadata**. When you send a PDF whose metadata can't be removed, White Noise asks **Send with metadata?**. Tap **Send as is**, or **Cancel** to keep the PDF in the composer.

A PDF you forward or share into White Noise isn't sent if its metadata can't be removed. To choose whether to send it as is, send it from the message box.

### Send a GIF

GIF search goes through GIPHY, so check the GIPHY notes in [Before you share](#before-you-share) first. Then choose **Search GIFs** from **Add attachment** or the composer toolbar, and pick a GIF to send it.

### Photo editing

In the preview, tap **Edit photo** to open the editor:

- **Crop**: drag the handles, or choose **Free**, **Original**, **1:1**, **4:3**, **3:4**, **16:9**, or **9:16**. **Adjust crop** sets the edges precisely.
- **Rotate clockwise 90 degrees**.
- **Draw**: pick a colour and a size. **Erase** removes drawing marks only. Drawings stop at a limit ("Drawing limit reached. Undo or reset to continue."), and a long stroke may be simplified.
- **Undo** and **Redo** step through your edits, while **Reset** starts over.
- **Photo quality**: **Low**, **Standard**, **High**, or **Original**. An edited photo set to **Original** is sent at **High**. The original image is kept so you can edit it again.

Tap **Save** when you're finished. Closing the editor with unsaved changes asks **Discard changes?**, and **Keep editing** lets you continue. If saving fails, the previous attachment stays unchanged. If you see **This image cannot be edited safely.**, send the photo without editing it.

## Voice messages

<figure><a href="/docs/android/composer-voice.svg"><img src="/docs/android/composer-voice.svg" alt="Message composer with a Message field, a microphone for dictation and a separate waveform control for voice messages." loading="lazy" width="320" height="60" /></a><figcaption class="type-small">Tap the microphone to dictate text; hold the waveform control to record a voice message. Select the image to enlarge.</figcaption></figure>

Voice messages send audio, while **Dictate text** sends text instead (see [Messages](/docs/using/messages/android)). A recording stops at five minutes, and White Noise warns you 30 seconds before.

1. Touch and hold **Hold to record voice message** to start recording. If a recording is too short to keep, White Noise shows **Hold longer to record**.
2. Release to review, slide off to cancel, or slide up to lock the recording and keep going hands-free. A quick tap, or **Voice note** in the **Add attachment** menu, also starts a locked recording. While the recording is **Locked**, you can tap **Pause recording** and **Resume**, then tap **Stop recording** when you're done.
3. In **Review voice message**, tap **Play voice message** to listen back, then tap **Send** or **Record again**, or **Discard** the recording.

**Discard** deletes the recording, so White Noise asks **Discard voice message?** first. To send a held recording as soon as you let go, see [Voice notes](/docs/settings/android#voice-notes).

A recording keeps going if you leave the chat, and its controls stay on screen. The chat list marks a chat that has a recording or an unsent voice message. Only one recording can run at a time.

When another app is using the microphone, close it there and try again. An interruption that stops the recording still leaves the captured audio to review before sending. **Recording unavailable** means the take couldn't be restored, so tap **Record again**.

### Transcribe a received voice message

Tap **Transcribe** beside a downloaded voice message from someone else, or choose it from the message's actions. Offline Speech to Text processes the recording on your device. It needs Android 13 or later and Offline Speech to Text 0.21.0 or later with a speech model set up. If it isn't installed, tap **Get Offline Speech to Text**.

The transcript appears under the voice message, labeled **Generated transcript · not the sender's text**. It may be inaccurate. Tap **Transcribe** again to hide it. It is cleared when you leave White Noise and isn't saved with the message. White Noise doesn't record your microphone or send a message. To transcribe every downloaded voice message automatically, see [Voice notes](/docs/settings/android#voice-notes).

## Viewing and saving received media

- Tap **Tap to download** on media that hasn't downloaded yet, then tap it to open. The full-screen viewer shows **Media 1 of 3** and offers **Save**, **Share**, **Forward message**, **Go to message**, and **More options**. Group admins may also see **Set as group picture**.
- Photos: use **Zoom in**, **Zoom out**, **Fit image**, or **Actual size (1:1)**. **Show or hide controls** toggles the toolbar.
- Voice messages: **Play voice message**, with an adjustable playback speed.
- Files: tap **Open**. White Noise can't check what another app does with a file, so it asks **Open in another app?** and shows the file type. Tap **Open** only for files you trust. If you see **No app installed to open this file**, save the file instead. Text files open in a reader with **Read aloud**, **Copy text**, **Save**, and **Open in another app**.
- PDF and HTML files open in White Noise's own reader. Tap **Share**, or open **More options** for **Save** and **Open in another app**. Pinch or double-tap a PDF page to zoom. HTML opens on **Rendered**, without images, styles or embedded content, and **Source** shows the file's code. A link in the file asks for confirmation before it opens. If a file can't be previewed, tap **Retry** or **Open in another app**.
- **Too large to preview**: save or share the file to view it in another app.
- Saved photos and videos go to your gallery. Saved documents go to **Download/White Noise** unless you change **Save documents to** in **Settings > Data & storage > Manage storage**: **Downloads**, **Choose folder…** or **Ask each time**.
- APK files: only install them from a source you trust. An installed app can reach your device and data, so tapping one asks **Install an app from this chat?** first. Tap **Continue** to go on. If you see **This build can't install APK attachments.**, save the file and open it from a trusted installer.

## Browse shared media

Open a conversation's details and find **Shared in chat**. Only the categories this chat has shared appear: **Photos and videos**, **Links**, **Documents** and **Voice**. Photos and videos can be filtered by **All**, **Images** or **Videos**.

<figure><a href="/docs/android/shared-media-entry.svg"><img src="/docs/android/shared-media-entry.svg" alt="Shared in Chat categories for photos and videos, links, documents and voice." loading="lazy" width="360" height="355" /></a><figcaption class="type-small">Open a shared-content category from the conversation details. Only the categories this chat has shared appear. Select the image to enlarge.</figcaption></figure>

Only messages already loaded in this chat are shown. Use **Load more** to browse older attachments when offered, or **Retry** after a loading failure. A partial or loading result means more history may remain, and **End of local attachment history** means there is nothing further on this device. Open an item to view or play it, or tap **Go to message** to jump to it. Opening an external link contacts that site.

In **Photos and videos**, tap **Jump to date** to go to a day with media. To share several photos, hold one to start selecting, tap more, then tap **Share selected photos**. Videos can't be selected.

## Find files and media across all chats

<figure><a href="/docs/android/search.svg"><img src="/docs/android/search.svg" alt="Chat search with the By me, All, Photos &amp; videos and Files choices outlined, and Audio cut off at the edge." loading="lazy" width="1080" height="290" /></a><figcaption class="type-small">Search modes sit under the search bar. Scroll the row sideways for All attachments. Select the image to enlarge.</figcaption></figure>

On the chat list, open search and choose a mode under the search bar: **Photos & videos**, **Files**, **Audio**, or **All attachments**. Each result shows who sent it and the chat it came from. Choose **All** to return to message search. These modes list attachments only, so some other filters can't be combined with them ("These filters can't be used to browse files and media").

## Download controls

While a download is running, tap **Cancel download**. After **Download cancelled. Tap to download again** or **Tap to retry**, tap the item again. The labels **Queued for download** and **Download paused** come from your Data & storage settings, as does **Download blocked by policy**. Tapping an item downloads it even when automatic downloads are off, as long as the sender's copy is still available.

File cards use shorter labels, such as **Queued**, **Paused**, **Retrying**, **Removed** or **Unavailable**. **Sender not in trusted people. Download once.** means automatic downloads are limited to trusted people. Tap **Download once** to get that attachment. Automatic downloads also wait while the battery is low or Battery Saver is on. On a metered connection they wait while Data Saver is on.

## Data & storage settings

<figure><a href="/docs/android/data-storage.svg"><img src="/docs/android/data-storage.svg" alt="Data &amp; storage settings with automatic downloads for Photos, Videos, Audio and Files outlined." loading="lazy" width="1080" height="1970" /></a><figcaption class="type-small">Choose the networks allowed for each media type. The values shown are one profile’s settings. Select the image to enlarge.</figcaption></figure>

Open **Settings**, then **Data & storage**.

- **Automatic downloads**: for **Photos**, **Audio**, **Videos**, and **Files**, choose which networks are allowed (**Wi-Fi**, **Mobile data**, **Roaming**, or **Metered network**), then tap **Done**. A download starts automatically only if every rule that matches your connection allows it. **Reset download settings** restores the default for every media type.
- **Download queue**: **Stop automatic downloads** clears waiting automatic downloads for this profile, while active and manual downloads keep going. **Restart automatic downloads** resumes the queue.
- **Automatic downloads from**: **All senders** or **Trusted people only**. See [Downloads and media](/docs/settings/android#downloads-and-media).
- **Sent media**: **Media quality** applies to new photos and voice messages, and to videos recorded with the White Noise camera. Other videos and audio files are never re-encoded. Photo sizes are **Low** (about 150 KB), **Standard** (about 500 KB), **High** (about 1.5 MB), and **Original** (full resolution, largest files).
- **Inline image previews** and **Automatically load remote GIFs** are off by default. Turning them on lets the image host or GIPHY see your IP address.
- **Low-data mode** pauses automatic downloads, sends smaller media and skips background pre-loading.

## Free up space on this device

<figure><a href="/docs/android/manage-storage.svg"><img src="/docs/android/manage-storage.svg" alt="Manage storage with 2.4 GB used, split into attachments, messages and chat data, unused database space, profile and group pictures and temporary files, then Free up space options and Keep media set to Forever." loading="lazy" width="360" height="930" /></a><figcaption class="type-small">Manage storage shows what this profile uses on this device and where to free up space. The displayed sizes are examples. Select the image to enlarge.</figcaption></figure>

Removing attachments deletes them from this device only. Messages stay in their chats, and you can download an attachment again only while the sender's copy is still available. If it is gone, it can't be recovered.

Open **Settings**, then **Data & storage**, then **Manage storage**. It shows what this profile uses on this device, split into **Attachments**, **Messages and chat data**, **Unused database space**, **Profile and group pictures**, and **Temporary files**. Temporary files are shared by all profiles on the device. Tap a part of the usage bar or a category to see its size and share of the total.

Under **Free up space**:

- **Largest attachments**: pick a chat, then select attachments, largest first, and tap **Remove**. Tap an attachment to open it and check it first. Tap its check mark or hold it to select it. An attachment shared in more than one chat counts in each. In a chat, **Remove all attachments** clears every attachment there.
- **Remove older attachments**: choose **Older than 1 week**, **1 month**, **3 months**, **6 months**, or **1 year**, and confirm. This applies to every chat.
- **Clear pictures and temporary files**: frees cache space. Pictures download again when you need them.

Under **Automatic cleanup**, tap **Keep media** and choose **30 days**, **6 months**, **1 year**, or **Forever**. Attachments older than that period are removed from this device now and as they age. Downloading one again keeps it for the full period.

## Related

- [Messages](/docs/using/messages/android)
- [Media and downloads on iOS](/docs/using/media/ios)

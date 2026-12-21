# Media and downloads

Send photos, videos, voice messages, GIFs and stickers, view what you receive, and control downloads and storage.

## Before you share

- Identifying metadata, such as location, is removed from photos and videos before sending. Other files are sent as they are, so check them for embedded details first.
- GIF search sends your search and IP address to GIPHY. Loading a received GIF also contacts GIPHY. By default, GIFs in accepted chats load automatically; see [Data Usage settings](#data-usage-settings).
- Sticker packs and emoji sets can load artwork from servers chosen by their authors. Those servers can see your IP address. See [Custom emoji](/docs/using/messages/ios#custom-emoji) and [Stickers](/docs/using/messages/ios#stickers).
- Sharing media to another app gives that app the content you choose.

## Take a photo or video

1. Open the camera from the message composer in the conversation where you want to share the capture.
2. Tap for a photo, or hold for video. Video includes sound when microphone access is allowed. Otherwise, tap **Videos record without sound** to open Settings and allow microphone access. **Switch Camera** changes cameras, and **Close Camera** leaves the camera.
3. The capture appears in your draft. Tap it to preview it, or tap **Remove attachment** to drop it. Then send.

If you see **Camera Access Is Off**, tap **Open Settings**, allow camera access for White Noise, and return.

## Add a GIF or other attachment

Tap **+** beside the composer and choose **Photos and Videos**, **Files** or **GIFs**. In builds offering GIF search (**Powered by** GIPHY), the privacy notice above appears before you search. **Cancel** closes the search. These attachments wait in your draft until you send; tap **Remove attachment** to drop one. Videos and files must be smaller than 512 MiB each.

You can also paste copied photos or files into the message field. They're added to your draft as attachments. A message can carry up to 10 attachments and one audio file; if you paste more audio, White Noise keeps only the first.

To send a file from another app, open the iOS share sheet or the app's open-in menu and choose White Noise. Pick a chat under **Send To**. The chat opens with the file in your draft, so you can add text and check it before sending.

**Stickers** and **Custom Emoji** are in the same menu but behave differently: a sticker sends immediately when selected, while custom emoji insert a shortcode into your text draft. See [Messages](/docs/using/messages/ios#custom-emoji) for packs, sets and privacy notices. Custom emoji must be sent separately from photos and files.

## Record a voice message

**Letting go sends the recording**, together with anything already in the composer. This sends audio, unlike [hold to dictate](/docs/using/messages/ios#hold-to-dictate), which sends text.

1. Touch and hold **Voice message**, the waveform button, until recording starts; a quick tap leaves the recorder idle.
2. Release to send. For a longer recording, slide up to lock it. Tap **Send**, the upward arrow, to send it, or tap **Stop** to play it back from your draft first.
3. Slide left during a hold to cancel, or use **Cancel recording** after locking.

Recordings stop at 10 minutes and wait in your draft. If you are editing or the composer changes during recording, the finished recording also stays in your draft. **Remove attachment** discards that draft recording. To play, transcribe or listen to several voice messages in a row, see [Listen to voice messages](/docs/using/messages/ios#listen-to-voice-messages).

## View, play, and save media

- Tap a photo or video in a message to open it full screen. Use **Share** or **Forward**, or open **More** for **Save** and **Go to Message**. Animated WebP images play in the chat and in this view.
- Videos and voice messages have a **Playback speed** control.
- For files, tap **Open attachment**. PDFs, plain text, Markdown and contact cards open in a preview inside White Noise. Links in a preview offer **Open** and **Copy**. Tap **Share** to pass the file to another app, or **Done** to close the preview. Other files, and files too large to preview, open in the iOS share sheet.
- If media doesn't load, use its **Retry** action to try loading that item again.
- **Unsupported attachment.** means this version of White Noise can't show that attachment.

**Save** adds the photo or video to your Photos library, and **Saved to Photos** confirms it. If you see **Allow Access to Photos**, tap **Open Settings** and let White Noise add to your photo library. **Couldn't Save to Photos** means the device is out of storage, or Photos can't take that file; in the second case, use **Share**, then **Save to Files**.

> **Before you hand a file to another app:** some files can install software, run code or change settings when opened. When you open or share such a file, or one whose name doesn't match its contents, **Be Careful with This File** appears. Tap **Continue anyway** only if you trust the sender and expected the file; otherwise tap **Cancel**.

To retry an unsent message, tap its delivery warning and choose **Try Again** from the options. Photos and files are sent again from the copy White Noise kept, so you don't need to pick them again. Choose **Delete** to discard that unsent message.

## Browse shared media

Open the conversation details and, under **Shared in Chat**, open **Shared Media** or tap **View Shared Media**. The **Shared Media** screen has **Media**, **Voice**, **Files** and **Links** views. Open an item to view or play it. Use **Refresh**, **Retry** after a loading error, or **Load more** when more items are available.

## Manage a single download

Open **Message info** for the message. Under **Downloads**:

- **Cancel download** stops a download in progress.
- **Download again** retries it.
- **Remove download** deletes the downloaded file from this device. It doesn't affect anyone else's copy.

If White Noise shows **Not enough storage**, free up space on this device, then tap the attachment to try again.

## Data Usage settings

The **Data Usage** screen is now called **Data & Storage**. Open **Settings**, then **Data & Storage**. For every setting, see [Settings](/docs/settings/ios).

- **Chat Attachments**: choose whose media downloads automatically. **Off** downloads nothing automatically. **Contacts** covers people you follow and accepted 1-on-1 chats. **Accepted Chats**, the default, adds all accepted chats and groups. Media from anyone else downloads when you tap it.
- **Auto-Download**: choose **Never**, **Wi-Fi Only** or **Wi-Fi and Cellular** separately for **Photos**, **Audio**, **Videos** and **Files**. Wi-Fi Only excludes personal hotspots and Low Data Mode. **Reset Auto-Download Settings** appears when your choices differ from the defaults.
- **Sent Media Quality**: choose **Standard** or **High** for **Photos and Voice Notes**. Identifying photo metadata, including location, is removed at both levels. Videos are sent at their original quality, with their location, device and date metadata removed before sending, even though this screen says videos are sent unchanged.
- **Manage Storage**: see [Manage storage](#manage-storage).

Media in invitations you haven't accepted always waits for a tap. While iOS Lockdown Mode is on, automatic downloads start out **Off**; see [Lockdown Mode](/docs/using/privacy/ios#lockdown-mode).

<figure><a href="/docs/ios/data-usage.svg"><img src="/docs/ios/data-usage.svg" alt="Data Usage with Photos, Audio, Videos and Files auto-download choices, remote GIF loading off and Standard Sent Media Quality." loading="lazy" width="1206" height="1950" /></a><figcaption class="type-small">Earlier build 2026.11.16 (52): the screen was then called Data Usage and had a remote GIF switch. It is now Data & Storage, as described above. Select the image to enlarge.</figcaption></figure>

### Pictures, link previews and GIFs

Open **Settings > Privacy & Security**. Under **Media & External Content**, choose **Off**, **Contacts** or **Accepted Chats** for each of these:

- **Chat Avatars**: profile and group pictures.
- **Chat Attachments**: the same choice as in Data & Storage.
- **Link Previews**: loading a preview shares your IP address with the linked website and image host.
- **Remote GIFs**: loading a GIF shares your IP address and the requested GIF with GIPHY. When off, tap a GIF to load it.

Each starts at **Accepted Chats**, or **Off** while Lockdown Mode is on. Choices you made in earlier versions carry over. **Reset to Defaults** restores the defaults.

When pictures are held back, the chat's picture at the top of the conversation shows a small badge. Tap it to load the profile and group pictures in that chat.

## Download storage

The reviewed build no longer has a **Download Storage** screen. Earlier builds offered free-space reserve and automatic-download size limits here. If your app still shows this screen, change the limits and tap **Save**. For current download choices, use **Data & Storage > Auto-Download**; to reclaim space, use **Manage Storage** below.

<figure><a href="/docs/ios/download-storage.svg"><img src="/docs/ios/download-storage.svg" alt="Older iOS build's Download Storage screen with free-space and automatic-download limits." loading="lazy" width="1206" height="1300" /></a><figcaption class="type-small">Earlier build 2026.11.10 (48) only: this screen was removed in the reviewed build. Select the image to enlarge.</figcaption></figure>

## Manage storage

Open **Settings > Data & Storage**, then tap **Manage Storage**. **Storage Used** shows what this profile keeps on this device.

<figure><a href="/docs/ios/manage-storage.svg"><img src="/docs/ios/manage-storage.svg" alt="Manage Storage with no attachments, Keep Media set to Forever and empty cache controls." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Storage is counted per profile. This profile has no attachments; no removal action was used for the capture. Select the image to enlarge.</figcaption></figure>

- **Keep Media** sets how long to keep attachments: **Forever**, **1 Year**, **6 Months** or **30 Days**. A shorter period asks you to confirm, then removes older attachments now and as they age.
- **Clear Cache** removes downloaded profile and group pictures. They download again when you need them.
- **Largest Attachments** lists attachments by size. Swipe left on one to remove it.
- **Remove Older Attachments** removes attachments older than the age you choose, in every chat.
- Open a chat under **Chats** and tap **Remove All Attachments** to remove that chat's attachments.

Removed attachments stay in their messages. You can download them again while they're still available. If the screen shows an error, tap **Try Again**.

## Related

- [Messages](/docs/using/messages/ios)
- [Notifications on iOS](/docs/using/notifications/ios)
- [Media and downloads on Android](/docs/using/media/android)

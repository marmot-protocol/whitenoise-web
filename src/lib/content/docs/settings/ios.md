# iOS settings

## Settings layout

Your profile card is at the top of Settings. Tap the card or the QR code icon beside it to open **Share & Connect**. A lock badge appears next to the card when this device is ready for quantum-safe encrypted chats. Tap the badge to see a short note saying so. See [Quantum-safe encryption](/docs/using/groups/ios#quantum-safe-encryption).

Below the card, **Add Profile** appears when only one profile is signed in. With more profiles, **Switch Profile** shows up to three of your other profiles, with a +number badge when you have more.

The other rows come in four groups:

1. **Profile**, **Profile Keys** and **Devices**
2. **Notifications** and **Appearance**
3. **Privacy & Security**, **Data & Storage**, **Relays** and **AI Agents**
4. **Chat with support**, **Donate** and **Developer Tools**

**Delete Profile** and **Sign Out** are at the bottom, followed by the app version (White Noise · version). On iPad, Settings opens in the sidebar, and **Share & Connect** and **Devices** open in the main area.

<figure><a href="/docs/ios/settings.svg"><img src="/docs/ios/settings.svg" alt="iOS Settings showing the synthetic profile with Quantum-Safe badge and grouped settings including Devices, Data & Storage and AI Agents." loading="lazy" width="1206" height="2420" /></a><figcaption class="type-small">Settings grouped by account and app controls, with the Quantum-Safe badge beside the synthetic profile. Select the image to enlarge.</figcaption></figure>

## Profiles

- **Switch Profile** lets you choose a signed-in profile or add a new one.
- **Profile** shows your Name and About text, plus a Verified Nostr Address (an address like name@example.com). Tap **Edit** to change them, then **Done** to save. Tap **Retry** if saving fails. See [Profiles](/docs/using/profiles/ios).
- Tap your **profile card at the top of Settings**, or the QR code icon next to it, to open **Share & Connect**. **Share** shows your QR code and sharing actions; **Connect** scans someone else's profile QR code. This isn't a separate Settings row.
- **Profile Keys** shows your public `npub` and private-key backup controls: **Back Up With a Password** or **Back Up Without a Password**. Showing or copying the private key requires confirmation. See [Identity and keys](/docs/settings/identity).
- **Devices** lists the devices linked to this profile and links new ones. See [Devices](#devices).
- **Relays** has Account Relays and Inbox Relays. See [Relays](/docs/settings/relays).

## Devices

A linked device gets your chats and can read and send messages as you. Link only a device you're setting up yourself and have in front of you. White Noise never contacts you to ask you to link a device or compare emoji, so if someone asks you to do either, it's a scam.

Open **Settings > Devices**. **This Device** is listed first, then **Your Other Devices**. Each row shows the device name, the app, when it was last active and any status, such as **Inactive** or **Not seen for 30 days**. If this device isn't linked yet, the screen says **This device isn’t linked to any other devices.**

<figure><a href="/docs/ios/devices.svg"><img src="/docs/ios/devices.svg" alt="Devices settings showing Add a New Device, Link to Another Device, Sign-Ins to Review and Device Group Repair." loading="lazy" width="1206" height="2200" /></a><figcaption class="type-small">Devices shows linking actions, Sign-Ins to Review and Device Group Repair. No device was linked during capture. Select the image to enlarge.</figcaption></figure>

### Link a new device

Both devices need an up-to-date version of White Noise and must be online. The device that already has your chats needs a passcode, or it can't show the emoji. A profile can have up to 20 devices.

1. On the new device, install White Noise and sign in with this profile's private key. If the new device is still in first setup, it offers to link right away; see [Link this iPhone](/docs/get-started/install/ios#link-this-iphone) and continue at step 3.
2. On the new device, open **Settings > Devices**, tap **Link to Another Device**, then tap **Start Linking**. The request expires after 10 minutes.
3. On the device that has your chats, tap the **A device wants to link** banner on the chat list, or the request under **Link Requests** in **Settings > Devices**.
4. **Did You Start This?** asks you to confirm that you started the link and that the new device is in front of you. If both are true, tap **The New Device Is With Me**. This button becomes available after a few seconds, or after a longer wait while you're on a phone call.
5. Tap the button to show the emoji and authenticate with Face ID, Touch ID or your passcode.
6. Check that both devices show the same emoji, in the same order. On the new device, tap **They Match**.
7. On the device that has your chats, you can change the new device's name and the **Add to All My Chats** and **Bring Chat History** switches. Both are on by default. Then confirm that the emoji match to link the device.

The new device then shows **Device Linked**, and you can name it there with **Save Name**. Chats appear on it as your other device adds it. Chats that need an app update turn on once everyone in them updates White Noise. See [Linked devices in a chat](/docs/using/groups/ios#linked-devices-in-a-chat).

**Add a New Device** in **Settings > Devices** shows these steps on the device that has your chats and waits for the request. If this device is already linked to others, linking it to another device moves it to that device's list.

If the emoji differ, tap **They Don’t Match**. The devices aren't linked. If you didn't expect different emoji, someone else may have your private key.

If you didn't start a request, or someone asked you to approve it, tap **I Didn’t Start This** or **Someone Asked Me to Do This**. White Noise stops the link and marks that sign-in as not you.

If several devices ask to link at the same time, none of them can be linked. Cancel on the new device and try again.

### Change a linked device

Tap a device in **Settings > Devices** to open its details.

- **Name**: Your devices see this name. Edit it, then tap **Save**.
- **Add to All My Chats**: Lets your devices add this one to chats it isn't in yet. Turning it off doesn't remove it from any chat.
- **Bring Chat History**: Sends it earlier messages when it's added to a chat.
- **Keep While Inactive**: Stops your devices removing it after a long time away. This switch isn't shown for the device you're using.

Your devices mark a device **Inactive** when they haven't heard from it for about a month. Unless you tap **Keep This Device**, it's removed after about three months.

### Remove a device

Removing a device takes it off your device list and out of every chat it can be removed from, and it stops getting messages in those chats. A chat admin can remove it from any chat that still includes it. Using that device again means signing in on it and linking it again.

Open **Settings > Devices**, tap the device, tap **Remove Device**, then confirm with **Remove**.

For the device you're using, sign out with **Wipe Local Data** turned on. See [Sign out and delete profile](#sign-out-and-delete-profile).

If another of your devices removes this one, **Device Unlinked** appears, and this device stops getting that profile's messages. Tap **Remove from This Device** to delete this profile's data here, or **Later**.

### Review sign-ins

**Sign-Ins to Review** lists sign-ins to this profile that this device doesn't recognize. Tap **Check Now** to look again.

- If a sign-in is yours, tap it or choose the option in its actions menu to confirm and link the device. Then follow the steps on that device.
- **Not Now** leaves it for later.
- **This Wasn’t Me** asks **Mark Sign-In as Not You?**. Your devices will then refuse to link that sign-in and warn you about it. This is hard to undo, so use it only if you didn't sign in there.
- **No, Start Fresh** stops asking about earlier sign-ins. After that, only chats you're invited to from then on appear on this device. You can still link it to one of your other devices later.

If **Someone else may have your private key** appears, White Noise detected activity from your profile that it couldn't attribute to your devices. Someone with your private key can use your profile. See [Identity and keys](/docs/settings/identity).

### Fix linking problems

- **This Device Is Out of Sync** means this device can no longer catch up with your other devices. Tap **Reset and Link Again**, then link it to another device again.
- Under **Device Group Repair**, **Reset Device Group** discards only this device's copy of the hidden device group that connects your devices. It doesn't sign you out, delete chats or remove your keys. Afterwards, link your devices again.

## Appearance

| Control | Effect |
|---|---|
| Theme | Follow your device appearance, or always use a light or dark theme. |
| Density | Choose **Compact**, **Standard** or **Comfortable** spacing. |
| Language | **System** follows your device language. Other choices update White Noise immediately. |
| Double-Tap Reaction | Choose the emoji sent when you double-tap a message. The default is 👍. |
| Hold to Dictate | On iOS 26 or later, hold the message field with the keyboard hidden and release to send recognized text. On by default; the **Dictation** section also shows **Speech Model** status and **Download Speech Model** when needed. |

Return adds a new line; there is no **Return Key Sends** toggle in this build. Link previews moved to **Privacy & Security**; see [Privacy & security](#privacy--security). Dictation transcribes speech on this device without saving or sending its audio, but iOS may download a speech model from Apple. See [Hold to dictate](/docs/using/messages/ios#hold-to-dictate) for cancellation, locking, supported languages and release-to-send behavior.

<figure><a href="/docs/ios/appearance.svg"><img src="/docs/ios/appearance.svg" alt="Appearance settings with Theme, Density, Language, Double-Tap Reaction and Dictation." loading="lazy" width="1206" height="2280" /></a><figcaption class="type-small">Appearance controls Theme, Density, Language, Double-Tap Reaction and Dictation. Select the image to enlarge.</figcaption></figure>

<figure><a href="/docs/ios/dictation.svg"><img src="/docs/ios/dictation.svg" alt="Dictation settings with Hold to Dictate on, Speech Model Ready and instructions to release to send, slide up to lock or left to cancel." loading="lazy" width="1206" height="780" /></a><figcaption class="type-small">Appearance includes Hold to Dictate and Speech Model on iOS 26 or later. Ready is the simulator’s reported model status, not a verified speech transcription. Select the image to enlarge.</figcaption></figure>

## Notifications

| Control | Effect |
|---|---|
| Local Notifications | Under **Current Profile**, creates message notifications on this iPhone for this profile. Without Native Push, they may arrive only when White Noise is active. |
| Native Push | Under **Current Profile**, uses a generic wake-up signal to check for new messages in the background. Message details stay on this iPhone. |
| Mentions in Muted Chats | Mentions of you still notify in muted chats, including chats set to Nothing. Applies to all profiles on this device. |
| Notification Preview | Under **All Profiles on This Device**, controls how much message information a notification shows. See the modes below. |

| Preview mode | Example for a group chat message |
|---|---|
| Sender and Message | Captain Acorn: Bring emergency snacks. |
| Sender Only | Captain Acorn sent a message |
| Generic | General wording that leaves out the sender and the message |

If notifications are off, tap **Allow Notifications** or **Open Settings**, as offered, and allow them in iOS Settings. Preview and mention controls need Local Notifications enabled and authorized. **Try Again** under Native Push retries incomplete push setup. A Developer section appears with Developer Tools enabled. See [Notifications](/docs/using/notifications/ios).

## Data usage

Open **Settings > Data & Storage**. It replaces the separate Data Usage and Manage Storage rows.

- **Chat Attachments**: Choose whose photos, audio, videos and files download automatically: **Off**, **Contacts** (people you follow and accepted 1-on-1 chats) or **Accepted Chats** (contacts, plus all accepted chats and groups). The default is **Accepted Chats**, or **Off** while iOS Lockdown Mode is on. You can always tap media to download it. The same setting appears in **Privacy & Security**.
- **Auto-Download**: Set Photos, Audio, Videos and Files to **Never**, **Wi-Fi Only** or **Wi-Fi and Cellular**. Wi-Fi Only excludes personal hotspots and Low Data Mode. These rows show Off and can't be changed while **Chat Attachments** is **Off**. **Reset Auto-Download Settings** appears after changing the defaults.
- **Sent Media Quality**: Under **Sent Media**, choose **Standard** or **High** for **Photos and Voice Notes**. Identifying photo metadata, including location, is removed at both levels. Videos keep their original quality, but location, device and date metadata is removed from them before sending, even though this screen says videos are sent unchanged.
- **Manage Storage**: Under **Storage**. See [Manage storage](#manage-storage).

Automatic loading of remote GIFs is now set under **Privacy & Security**; see [Privacy & security](#privacy--security). The reviewed build no longer offers the older **Download Storage** settings screen.

## Manage storage

Open **Settings > Data & Storage**, then tap **Manage Storage** under **Storage**. It shows what this profile keeps on this device under **Storage Used**. Other profiles are counted separately.

- **Keep Media**: Keep attachments **Forever**, or for **1 Year**, **6 Months** or **30 Days**. A shorter period removes older attachments now and as they age.
- **Cache**: **Clear Cache** removes downloaded profile and group pictures. They download again when you need them.
- **Free Up Space**: **Largest Attachments** lists attachments by size, and **Remove Older Attachments** removes attachments older than the age you choose. Open a chat under **Chats** to tap **Remove All Attachments** or remove older ones from that chat only. Swipe left on an attachment to remove it.

Removed attachments stay in their messages, and you can download them again while they're still available.

See [Media](/docs/using/media/ios).

## Privacy & security

| Control | Effect |
|---|---|
| Hide Sensitive Content | Hides app content in the app switcher, and while iOS detects screen recording or sharing. Regular screenshots still work. |
| Require Face ID / Touch ID / Optic ID / passcode | Locks White Noise when you leave. The toggle label names the available method, and your device passcode works when biometric authentication is unavailable. Set a device passcode first. |
| Auto-Lock | Appears while the lock is on. Choose immediately, after 1 minute, after 5 minutes or after 15 minutes. |
| Chat Avatars | Under **Media & External Content**, chooses whose profile photos download automatically and when profile and group pictures appear without a tap. Blocked profiles and unaccepted invitations stay hidden. |
| Chat Attachments | Chooses whose photos, audio, videos and files follow your Auto-Download settings in **Data & Storage**. |
| Link Previews | Chooses whose link previews load automatically in chats. Loading a preview shares your IP address with the linked website and image host. |
| Remote GIFs | Chooses whose GIFs load automatically. Loading a GIF shares your IP address and the requested GIF with GIPHY. When off, tap a GIF to load it. |
| Blocked Users | Lists the people you have blocked. See below. |
| Privacy Policy | Opens the White Noise privacy policy. |
| Diagnostics & Improvements | Shows a summary of your sharing choice and opens the diagnostics controls. See [iOS diagnostics](/docs/settings/ios/diagnostics). |
| Erase App Data | Under **Device Data**, signs out every profile and removes all White Noise data from this iPhone. |

Each **Media & External Content** row offers **Off**, **Contacts** or **Accepted Chats**. Contacts are people you follow and accepted 1-on-1 chats. Pending invitations always wait for a tap. All four rows default to **Accepted Chats**, or to **Off** while iOS Lockdown Mode is on. A choice you make stays in place whether Lockdown Mode is on or off. **Reset to Defaults** appears after you change one. See [Lockdown Mode](/docs/using/privacy/ios#lockdown-mode).

> **Warning:** Erase App Data is permanent. It removes every profile and all local chats, media, drafts, keys and settings from this iPhone. To continue, you must enter three confirmation words exactly. Back up each profile’s private key first. Before erasing, follow [Encrypted backup import](/docs/settings/identity#encrypted-backup-import) and confirm that you can recover each key. If erasure stops partway, note the error. Use a retry or recovery action only if the app offers one; otherwise contact support before deleting the app or trying again.

**Blocked Users**: Blocking hides the person's messages and stops you sending to them in direct chats, and existing history is kept. The list shows initials only and doesn't load profile pictures. If you unblock someone, their messages appear again and you can send to them. When you block someone from their profile, **Block and Report** also notifies the White Noise team. See [Privacy](/docs/using/privacy/ios).

## AI agents

Your agent runs on your own machine or server as a separate Marmot account, and you chat with it here like any contact. Use only an agent you run and trust.

1. Under **Setup Prompt**, tap **Agent setup prompt** to show the prompt, or tap the copy button to copy it.
2. Paste the prompt into your agent. It includes your npub, which is your public key. Your private key stays out of the prompt.
3. The agent explains how it works and asks for your approval before it changes anything.
4. When the agent shares its npub, add it as a contact from **New Chat** and start chatting.

**Supported Agents** lists the agents the prompt works with. **Manual Setup** shows your npub with a copy button and links to **Agent connector documentation**.

<figure><a href="/docs/ios/ai-agents.svg"><img src="/docs/ios/ai-agents.svg" alt="AI Agents settings showing About AI Agents, the Agent setup prompt and Supported Agents." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">AI Agents holds the Agent setup prompt and Supported Agents list. Select the image to enlarge.</figcaption></figure>

## Support and donate

- **Chat with support** opens your chat with White Noise Support. If it fails, tap **Try Again**.
- **Donate** supports the Internet Privacy Foundation (IPF). You can give **One time** or **Monthly**. The screen can show recent billing activity, all Payments, invoices and **Manage monthly donation**, and it tells you when Apple Pay is unavailable. If donation history access is no longer available on this device, a new donation won't restore earlier payments.

## Developer tools

**Developer Tools** are for development and testing only. The **Developer Tools** toggle turns on technical tools for this profile.

- **App Review Demo** creates Johnny Appleseed as a second profile and publishes real profile, KeyPackage, group and message events through your relays. **Clear Saved Demo Setup** leaves profiles and already published events in place.
- **Chat Debug Mode** adds technical details to conversations. **Simulate Lockdown Mode** applies the Lockdown Mode media, avatar, link preview and GIF defaults on this device for testing.
- **Key Packages** marks each published key as **Quantum-Safe** or **Classical**. **Startup Diagnostics** and **Quarantined Groups** are also here. In Quarantined Groups, **Retry Recovery** keeps your history and validation in place, and your group membership stays the same.
- **Diagnostic Logs** lets you export audit logs. See [iOS diagnostics](/docs/settings/ios/diagnostics).

## Sign out and delete profile

Both actions are at the bottom of the main Settings screen and apply to the active profile.

- **Sign Out** opens a sheet. With **Wipe Local Data** off, your profile and chats stay on this device; tap **Sign Out**. With it on, this profile's chats, media and secret key are erased from this device. If you have linked devices, they keep the chats they're in and finish removing this device from them, and you leave any other chats. Without linked devices, you leave your groups. Type the profile name under **Profile name**, then tap **Sign Out and Delete Data**. If signing out fails, the sheet says Couldn't sign out. Try again.
- **Delete Profile** signs you out and permanently removes this profile's chats, media, drafts, secret key and local settings from this device. If you have linked devices, they keep the chats they're in and finish removing this device from them, and you leave any other chats. Without linked devices, you leave your groups. Your other profiles are unaffected. Type the profile name under **Profile name** to enable the button. If it fails, the screen says Couldn't wipe profile.

Copies of messages and profile information held by other people or independent relays may remain. Keep White Noise open until cleanup finishes. Leaving chats can take up to a minute; with linked devices, your other devices finish removing this one in about 30 seconds. Check **Cleanup Details** if some cleanup couldn't finish. It can also say your other devices couldn't be reached, in which case they may still list this device until you remove it from one of them. If other profiles are signed in, choose one to continue; otherwise use **Sign In**. A saved profile under **Ready to sign in** still needs its private key.

Read [Identity and keys](/docs/settings/identity) before you use either one.

## How iOS differs from Android

| Topic | iOS | Android |
|---|---|---|
| Theme | Device, light or dark | Adds AMOLED, action color and chat bubble colors |
| Enter key | Return adds a new line | Enter key behavior choice, and Shift+Enter always adds a new line |
| Dictation | Hold the message field on iOS 26+; switch and model status in Appearance | Separate dictation settings |
| Custom emoji and stickers | Composer **+** menu, with emoji sets and sticker packs | Separate controls and settings |
| Folders, read aloud and translate | **Read Aloud** is in message actions (no separate settings screen); no folders or translation settings | Separate settings screens |
| Screen privacy | Hide Sensitive Content, and screenshots still work | Screen security blocks screenshots |
| App lock | Face ID/Touch ID/passcode, with Auto-Lock delay | Device screen lock, with Auto-lock |
| Removing data | Sign Out (with optional Wipe Local Data) and Delete Profile in Settings, Erase App Data in Privacy & Security | Sign Out and Sign Out & Wipe in Profile Keys |
| Bug reports | Chat with support | Report a bug (public GitHub) and Chat with support |
| Donations | In-app one-time or monthly | Opens a donation page |

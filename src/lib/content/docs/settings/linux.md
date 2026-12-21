# Linux and Windows settings

Open **Settings** from the navigation rail. Settings groups its pages into categories, and **Search settings** finds a control by name. The paths below use the English labels.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux unless a section says otherwise. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

<figure><a href="/docs/linux/settings-overview.svg"><img src="/docs/linux/settings-overview.svg" alt="Settings categories in an earlier release, including Appearance, General, Notifications, Keys and identity, Storage and Advanced." loading="lazy" width="1036" height="580" /></a><figcaption class="type-small">Settings in an earlier release. The current release names its categories Account &amp; devices, Appearance, Notifications, Chats, Language &amp; speech, Privacy &amp; storage, Connection, Advanced and Help &amp; about. Select the image to enlarge.</figcaption></figure>

<a id="linux-settings"></a>
<a id="network-and-identity"></a>

## Account & devices

- **Profile & devices**: **Edit profile** and **Linked devices**. See [Your profile](/docs/using/profiles/linux).
- **Keys & identity**: copy or show your **Public key (npub)**.
- **Device vault**: **Change vault password**, and **Export encrypted key (ncryptsec)** for local-key accounts.
- **Key packages**: **Publish** and **Refresh** the invitation keys that let people add you to chats.
- **Security actions**: **Rotate key package now** invalidates the current package and uploads a new one; it is not an account backup. **Reveal secret key (nsec)** shows a local account's secret key.

Remote-signer secret keys cannot be revealed or exported here. Read [Back up and recover your account](/docs/using/recovery/linux) before changing passwords, linking devices or removing accounts. Switching accounts, **Sign out** and **Sign out and wipe** are on your profile.

<a id="general-and-appearance"></a>
<a id="appearance--theme"></a>
<a id="appearance--interface"></a>
<a id="appearance--avatars"></a>

## Appearance

- **Theme**: choose **System**, **Light** or **Dark**, or **Browse themes**. Hovering over a theme previews it; leaving it or pressing Escape restores your saved choice.
- **Text & size**: **Message text size** and **Interface zoom**.
- **Accent color**.
- **Interface**: **Hand-drawn filter**, **Theme font**, **Emoji style** and **Scroll speed**.
- **Layout**: **Center the conversation**, **Message line limit** and avatar shapes. **Never** keeps messages expanded.
- **Sharing**: **Share this theme** sends a custom theme to a chat.
- **Accessibility**: **Reduce motion** and **Increase contrast**.

## Notifications

**Desktop alerts** has **Desktop notifications**, **Desktop alert sound**, **Message previews** and **Send a test notification**. The sound, preview and test controls need **Desktop notifications** on. **In-app sounds** has **Message tones**. See [Notifications](/docs/using/notifications/linux).

<a id="general--messaging"></a>

## Chats

- **Customize composer** chooses which shortcuts appear beside your draft.
- **Quick reactions** sets up to 16 **One-tap reactions**.
- **Custom emoji** manages uploaded emoji and **Browse emoji sets**. Previewing and importing sets contacts their image hosts.
- **GM button** sets what the GM button sends.
- **Folders** organizes chats and their automatic filing rules. See [Messages](/docs/using/messages/linux).

Enter sends messages and Shift+Enter inserts a new line.

<a id="general--language"></a>
<a id="speech"></a>

## Language & speech

- **Language and formats**: **Interface language**, **Time format** and **Date format**. The app's own text is available in English, Italian, German, Japanese and Korean.
- **Message translation** translates received messages on your device after a download of about 2.5 GB. Turning on **Enable local translation** accepts the Gemma terms and prohibited use policy. It is only in native Linux builds such as the AppImage and Flatpak. On Windows and in the portable tarballs, the page says **Message translation is available in native Linux builds.**
- **On this device**: **Speech to text** and **Read aloud**. Turning on **Speech to text** adds **Transcription model**, and turning on **Read aloud** adds **Speech model**. Each runs on your device once you download its model there. See [Photos, files and voice messages](/docs/using/media/linux).

<a id="storage"></a>

## Privacy & storage

- **Disappearing messages**: **Default disappearing messages** sets the timer for new chats you create with the current account. Existing chats keep their timers.
- **Usage reporting**: **Share usage and diagnostics** starts off. See [diagnostics](/docs/settings/linux/diagnostics).
- **Media cache**: **Cached attachments** with **Clear cache**.
- **Data folder**: **Location** with **Copy** and **Open folder**. On Windows this is `%LOCALAPPDATA%\whitenoise`.
- **Encrypted backups**: **Back up local data**, **Import a backup** and **Last backup**.

> **Before clearing or importing:** Clearing the cache removes locally cached attachments. Importing a backup replaces the settings, drafts, custom emoji and themes on this device. Backups do not contain account keys, group encryption state or message history. Keep a separate identity backup and read the [recovery guide](/docs/using/recovery/linux) first.

The data folder is not a complete inventory of app files on Linux; settings can live in a separate configuration folder.

## Connection

**Relay status** shows connectivity. **Published outbox relays** and **Published inbox relays** are your published relay lists, with **Republish relay lists**. **Event fetch relays** are used to open linked Nostr events; they are not your chat relays. See [Relays](/docs/settings/relays).

This page also holds **Link previews**, **Trusted link sites**, **Location maps**, **Open locations in**, **Open events in** and **Open git patches in**. See [Privacy controls](/docs/using/privacy/linux).

**SOCKS5 proxy**: turn on **Use a SOCKS5 proxy**, enter a numeric IP address and port, choose **Save**, then restart White Noise. **Use username and password** stores the credentials in your vault. Relay names are resolved by the proxy, but media-host checks still use local DNS. External browsers and other apps do not use this setting. On Windows, update checks do not use it either. On Linux, AppImage update checks are turned off while a proxy is configured.

<a id="general--startup"></a>
<a id="advanced-ai-agents-and-about"></a>

## Advanced

- **Audit logs** records group audit log files on this device and starts off; see [diagnostics](/docs/settings/linux/diagnostics).
- **Graphics**: **Renderer**. Try OpenGL or CPU if the window draws incorrectly, then restart White Noise.
- **Startup**: **Launch at login**, **Start minimized to tray**, **Close to tray** and **Restore last selected chat on launch**. Starting minimized takes effect on the next launch. With **Close to tray**, closing the window keeps White Noise running in the tray.
- **AI agents** offers setup prompts for agent connectors. Review a prompt before pasting it into an agent you run and trust. It includes the active account's public npub, not its secret key; White Noise does not install the connector for you.
- **Developer**: **Developer mode** adds **Debug** and the **KP inspector**. It is not needed for ordinary messaging.

On Windows, **Launch at login** adds a `WhiteNoise` entry to your user account's startup programs. If you move the portable folder, turn the setting off and on again so it points to the new location.

## Help & about

- **Support**: **Reach out to support** opens a private chat with White Noise support. **Keyboard shortcuts** lists shortcuts.
- **Troubleshooting** links to help for common problems.
- The app version and **Updates**. On Windows and in the AppImage, **Updates** shows the update state and **Check now**. The AppImage also has **Automatically download updates**. Other Linux packages show no update controls. See [Keep White Noise up to date](/docs/get-started/install/linux#keep-white-noise-up-to-date).

# macOS settings

Open **White Noise > Settings…** or press Command-comma. Settings opens in the main window, with its pages in the sidebar. Type in **Search** at the top of the sidebar to find a setting by name.

Text follows the [reviewed macOS source](/docs/compatibility#macos).

The first group of pages is about your account: **Profile**, **Profile Keys**, **Devices**, **Notifications**, **Appearance**, **Privacy & Security**, **Data Usage**, **Relays** and **AI Agents**. The second is about the app: **Preferences**, **Support**, **Donate** and **Developer Tools**. **Devices** appears only when device linking is available. **Delete Profile** and **Sign Out…** are at the bottom of the sidebar, above the version and build number.

## Account pages

- **Profile** and **Profile Keys**: your public profile, npub and private key backup. See [Your profile](/docs/using/profiles/macos) and [Back up and recover your account](/docs/using/recovery/macos).
- **Devices**: link this Mac to your other devices and check sign-ins. See [Link this Mac to another device](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Notifications**: see [Notifications](/docs/using/notifications/macos).
- **Privacy & Security**: remote content, blocked users, diagnostics and erasing app data. See [Privacy and security settings](/docs/using/privacy/macos) and [macOS diagnostics and local logs](/docs/settings/macos/diagnostics).
- **Data Usage**: download folder, storage limits and the media cache. See [Media and downloads](/docs/using/media/macos#download-location-and-storage).

## Appearance

- **Appearance**: **System**, **Light** or **Dark**.
- **Language**: **System** follows your Mac language. Other choices update White Noise immediately.
- **Double-Click Reaction**: the emoji added when you double-click a message.

<figure><a href="/docs/macos/appearance.svg"><img src="/docs/macos/appearance.svg" alt="Appearance settings in White Noise for macOS showing Appearance theme, Language and Double-Click Reaction." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Appearance controls theme, app language and double-click reaction. Select the image to enlarge.</figcaption></figure>

## Preferences

**Startup**

- **Launch White Noise at Login** opens the White Noise window when you log in to your Mac. If macOS asks for approval, click **Open Login Items Settings** and allow White Noise there.
- **Restore last selected chat** returns to the conversation you last had open, on launch and when you switch profiles.

**Quick Reactions** sets the emoji shown in message actions. Click a reaction to replace it, or Control-click it to move it. **Restore Defaults** puts back the original set.

<figure><a href="/docs/macos/preferences.svg"><img src="/docs/macos/preferences.svg" alt="Preferences settings in White Noise for macOS showing Startup, Quick Reactions, Translation and Dictation." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Preferences holds Startup, Quick Reactions, Translation and Dictation. Select the image to enlarge.</figcaption></figure>

### Translation

Under **Preferences > Translation**, choose a language in **Translate To**. **Same as App Language** follows your **Language** choice.

To translate a received message, choose **Translate** in its menu. Apple Translation translates on this Mac and downloads a language the first time it's needed. If translation isn't available on your Mac, this section says so.

### Dictation

On macOS 26 or later, **Preferences** also has **Dictation**. Turn on **Dictate Messages**, then click the waveform button in the message field and speak. Your words appear in the field for you to check before you send. macOS turns your speech into text on this Mac and downloads its speech model from Apple; the audio isn't saved or sent. If **Speech Model** shows **Download**, click it first.

## Relays

Relays let this account publish its profile and receive invitations to new chats. Open **Relays** to see **Account Relays** and the status of each one.

- **Add Relay…**: enter a **Relay URL** that starts with `wss://`, then click **Add**. Unencrypted `ws://` addresses are allowed only for relays on this Mac.
- Click a relay to see its **URL** and **Status**. The switches under **Use For** take effect immediately. **Profile** publishes this account's profile and relay list; **Inbox** receives invitations to new chats and groups.
- **Remove Relay…** stops this account using the relay. You can't remove the only relay for a role; add another one first.

**Before you restore defaults:** **Restore Defaults…** replaces both relay lists for this account with the defaults, and relays you added are removed.

See [Relays](/docs/settings/relays) for how relays work.

<figure><a href="/docs/macos/relays.svg"><img src="/docs/macos/relays.svg" alt="Relays settings in White Noise for macOS showing Account Relays, connection status, Restore Defaults and Add Relay." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Relays shows Account Relays, connection status, Restore Defaults and Add Relay. Select the image to enlarge.</figcaption></figure>

## AI Agents

An agent runs on your own machine or server as a separate account, and you chat with it like any contact. Use only an agent you trust.

Under **Connectors**, click **Preview Prompt** to read a setup prompt, then **Copy Prompt** and paste it into your agent. The prompt includes your npub, a public key, but never your private key. **Manual Setup** has **Copy Public Key** and a link to the **Agent connector documentation**.

## Support and Donate

- **Support**: to ask for help or share a suggestion, click **Start Chat** under **White Noise Support**. If you already have a support chat, the button says **Open Chat**. **Other Ways to Get Help** links to the **Website** and **Email Support**. See [Report a problem](/docs/troubleshooting/report-problem).
- **Donate**: choose a **Donation method** to see its address and QR code, or click **Donate with a credit card**.

## Developer Tools

Turn on **Developer mode** for troubleshooting tools, including audit log export and the **Key Packages** and **Quarantined Groups** pages. See [macOS diagnostics and local logs](/docs/settings/macos/diagnostics#other-tools).

## Find your version and updates

The version is at the bottom of the Settings sidebar, shown as **White Noise ·** followed by the version and, in parentheses, the build number. Include both when you report a problem.

Direct DMG builds check for updates automatically via Sparkle 2, and include **White Noise > Check for Updates…** in the app menu. Source builds omit that menu item.

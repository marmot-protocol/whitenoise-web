# Privacy controls

Privacy controls in White Noise for Windows and Linux cover the device vault, notifications, network requests and local contact blocking. Encrypted chats keep message content private; your public profile, downloaded files and some app settings stay outside that protection.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux unless a section says otherwise. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

## Lock the device vault

Choose **Lock now** in the status bar or the chat list's menu, or press **Ctrl+P** and choose it from the command list. Locking closes the app's connections and clears the vault key and session state. The window stays open at the password screen. Enter your vault password to reconnect.

A remote-signer account disconnects when you lock or restart White Noise. Its private identity key remains in the signer; the device vault holds the saved client-session and local keys.

**Close to tray** only hides the window; the vault stays open. These guides cover no automatic idle lock, biometric sign-in or screenshot blocking, so lock your computer's screen as well when you leave it.

Keep the vault password safe. Forgetting it means deleting the vault and its encrypted secrets. Read [Back up and recover your account](/docs/using/recovery/linux) before changing devices or using a destructive reset.

## Understand what is stored locally

The vault protects account secrets and a key used for encrypted local stores such as the send queue and media cache. It encrypts those stores, not the whole folder. White Noise writes settings, including drafts, private nicknames and blocked state, to a separate settings file, and stores hidden-message IDs separately too. The vault password does not protect those files.

Files you deliberately save or export are outside that protection as well. Protect your computer account and storage, and review backups before sharing them. **Settings > Privacy & storage > Data folder** shows the app's data folder. On Linux it may not list every separate configuration file.

On Windows, the data folder is `%LOCALAPPDATA%\whitenoise` for both the installer and the portable zip. Uninstalling White Noise or running Setup again deletes that folder's contents; read the warning in [Install and set up White Noise](/docs/get-started/install/linux#windows) first.

## Limit automatic link requests

Open **Settings > Connection** and turn off **Link previews** if you do not want message links fetched automatically. It is on by default. Preview hosts can see your IP address, and turning the switch off stops new automatic previews only. Earlier requests and attachment downloads are unaffected.

Opening a message link can show **Open this link?** with its site and full URL before handing it to your browser. Check both before choosing **Open**. Selecting **Always open links to this site** skips later confirmation for that exact site. Remove a site under **Trusted link sites**, or use **Forget all**, then **Confirm forget all**, to restore confirmation for the list.

The link-opening confirmation leaves automatic preview requests running; turn previews off separately for that.

<figure><a href="/docs/linux/privacy.svg"><img src="/docs/linux/privacy.svg" alt="Privacy tab from an earlier release, showing Link previews enabled and Share usage and diagnostics disabled." loading="lazy" width="1036" height="356" /></a><figcaption class="type-small">Link previews and diagnostics sharing in an earlier release. The current release puts Link previews under Settings > Connection and diagnostics sharing under Settings > Privacy &amp; storage. Select the image to enlarge.</figcaption></figure>

<a id="location-cards"></a>

## Locations

The first location card asks before loading map data. **Settings > Connection > Location maps** changes that choice later. Map images come from OpenStreetMap, which sees your IP address and the area you view, and Nominatim receives the location rounded to about 100 m for place names. Turning off **Link previews** also hides these cards.

**Open locations in** chooses OpenStreetMap, Apple Maps, Kagi Maps or Google Maps for the card's external link. Opening that link sends the location to the chosen site; the card itself still uses OpenStreetMap.

**Send location**, under the composer's **More tools**, sends a point you place on the map to the chat. Nothing is sent until you choose **Send location**. On Linux, **Use current location** asks your system for your position. On Windows it reports that it couldn't get your location, so place the pin on the map yourself.

## Notification previews

Open **Settings > Notifications** and turn off **Message previews** to replace the body with **New message**. The notification title still goes to your desktop. Turn off **Desktop notifications** if that exposure is unsuitable, and review your system's notification and lock-screen settings too.

Blocked senders and muted conversations stay silent; [Notifications](/docs/using/notifications/linux) lists the other conditions.

## Block a contact

1. Open the person's contact page.
2. Choose **Block**, read **Block this contact?**, then confirm with **Block**.

Blocking is local and nothing is published. Their messages stay hidden until you show them, and a direct chat with them loses its composer. The history remains. Choose **Unblock** on their page or in the direct chat to resume messaging. The person stays in shared groups, and copies of messages on other devices remain.

The mobile apps' **Block and Report** flow is not in the desktop app. See [Contacts](/docs/using/contacts/linux) for finding a person and managing your local labels.

## Proxy and diagnostics limits

**Settings > Connection > SOCKS5 proxy** has **Use a SOCKS5 proxy**. Save changes and restart to apply them. Relay names are resolved through the proxy, but media-host checks still use local DNS. External browsers, other apps and Windows update checks bypass the proxy, so the switch covers White Noise's relay and app connections only.

**Share usage and diagnostics** and **Audit logs** are separate opt-in controls, both off at first. Metrics can include an installation identifier, app and device details, and relay labels. Their collector receives your IP address. Audit logs contain diagnostic activity and hashed identifiers. Server retention or the audit collector's transport behavior are unverified; see [diagnostics and local logs](/docs/settings/linux/diagnostics) before turning them on or sharing logs.

Your Nostr profile and profile picture are public. Use a name and photo you are comfortable publishing; encrypted chat attachments follow a different path. See [Your profile](/docs/using/profiles/linux) and the [privacy policy](/privacy).

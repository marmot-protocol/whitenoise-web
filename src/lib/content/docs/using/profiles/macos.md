# Your profile

Your profile holds your name, photo, Nostr address and a short About. People see these details when they find you or chat with you, so treat them as public. Anyone can see them, including people using other apps on the same network, and photos may stay online after you remove them.

Text follows the [reviewed macOS source](/docs/compatibility#macos). To open Settings, choose **White Noise > Settings…** or press Command-comma.

## Edit your details

1. In Settings, click **Profile**.
2. Update **Name**, **About** and **Nostr address**. A Nostr address looks like name@example.com and is optional. White Noise shows **Verified** or **Not verified** beside it.
3. To set a picture, click **Add Photo** or **Change Photo**, then choose **Choose File…** or **Find Image on Web…**. Web search sends your search terms to Openverse.
4. Click **Save**, or **Cancel** to discard your changes.

Expected result: the profile shows your updated details.

<figure><a href="/docs/macos/profile.svg"><img src="/docs/macos/profile.svg" alt="Profile settings in White Noise for macOS showing the settings sidebar, profile card, Name, Nostr address and About fields." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Profile settings with Name, Nostr address, About and Add Profile in the sidebar. Select the image to enlarge.</figcaption></figure>

## Share your public key

Your public key (npub) is what people use to find you. In Settings, open **Profile Keys**. Under **Public Key**, click **Copy npub**, or click **Show npub QR code** for a code someone can scan.

## Switch or add profiles

White Noise can keep several profiles signed in on this Mac. Each has its own chats and settings.

- Click your name at the bottom of the chat list. The panel lists your signed-in profiles; choose one to switch, or click **Add Profile…** to sign in or create another.
- In Settings, the profile card at the top of the sidebar has the same choices under **Switch Profile** or **Add Profile…**.

## Sign out

1. In Settings, click **Sign Out…** at the bottom of the sidebar.
2. Leave **Erase data from this Mac** off and click **Sign Out**.

Expected result: you are signed out. The account and its local data stay on this Mac, so you can sign in again later with your private key.

> **Warning:** turning on **Erase data from this Mac** removes this account and all of its local data from this Mac. This can't be undone. Back up your private key first and confirm you can recover it; see [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).

To erase while signing out, turn on **Erase data from this Mac**, type the profile name in **Profile name**, then click **Sign Out and Erase Data**. If this Mac is linked to your other devices, they keep the chats they're in and finish removing this Mac from them, which can take about 30 seconds.

## Delete a profile

> **Warning:** deleting a profile removes this Mac's chats, media and drafts for it, and its private key. Signing in again won't restore them. If this Mac is your only device for the profile, you leave your groups and need new invitations to rejoin; if other linked devices remain, they keep those chats and remove this Mac from them. Messages and profile information held by other people or independent relays may remain.

1. Back up your private key and confirm you have a usable copy or a trusted local decryption method. See [Back up and recover your account](/docs/using/recovery/macos) and [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).
2. In Settings, click **Delete Profile** in the sidebar, then **Delete Profile…**.
3. Read the list of what is removed.
4. Type the profile name exactly as shown, then click **Delete Profile**.

Expected result: the profile is removed from this Mac. Your other profiles are unaffected.

To remove every profile and all White Noise data at once, see **Erase App Data** in [Privacy and security settings](/docs/using/privacy/macos#erase-app-data).

## Related

- [Identity settings](/docs/settings/identity)
- [Contacts](/docs/using/contacts/macos)
- [macOS settings](/docs/settings/macos)

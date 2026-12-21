# Back up and recover your account

Your private key (nsec) is how you get back into this profile. Back it up before you sign out, delete the profile, erase app data or move to another Mac.

Text follows the [reviewed macOS source](/docs/compatibility#macos).

## What a key backup restores

A private key backup restores your identity: your profile and the ability to sign in as yourself. It doesn't contain your chats. Message history and group encryption (MLS) state live on each device, so signing in on a new Mac with only your key starts without your existing chats. To bring them across, [link the Mac to another device](#link-this-mac-to-another-device) that still has them. Otherwise, ask members to invite you to their groups again.

## Back up your private key

Open Settings, then **Profile Keys**. Under **Back Up Your Private Key**, click **Back Up Private Key…**.

**With a password (recommended)**

1. Click **Export With a Password…**.
2. Enter a **Password** and **Confirm Password**. Use a long, unique password: you need it to open the backup, and White Noise never stores it.
3. Click **Export**, choose where to save the file, then click **Export** again.

Expected result: a text file containing your encrypted key, which starts with `ncryptsec1`, is saved where you chose. Keep the password somewhere separate from the file. The current sign-in screen needs the decrypted nsec, so also read [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).

**Without a password**

> **Warning:** **Export Without a Password…** saves your private key as plain text. Anyone who gets the file can use your profile. Use the password backup unless you need the raw nsec.

Click **Export Without a Password…**, then choose where to save the file.

The **Private Key** row also has **Show private key** and **Copy Private Key**. Copying asks you to confirm first. Use them only when you need to.

If you signed in with a remote signer, **Private Key** shows **Not stored on this Mac**. Back up the key in your signer app instead.

## Sign in with your key

1. On the welcome screen, click **Sign In**.
2. Paste your key into **Private Key**. It starts with nsec.
3. Click **Sign In** and work through the setup checklist.

If setup can't restore a profile's saved sign-in progress, White Noise offers **Recover Sign-In Setup**. It signs the profile out and replaces the unreadable setup. It doesn't undo anything already published to relays. Afterwards you need the private key, or your remote signer, to sign in again.

## Link this Mac to another device

Linking adds a device to your profile. When you approve the request, you can choose to give it access to your existing chats and their history. Both devices need White Noise with device linking on (**Devices** appears in Settings only when device linking is available in your build), and both must be online. Open Settings, then **Devices**. Choose **Add Device…** to approve a request from your other device, or **Link This Mac…** if this Mac is the new device.

**When this Mac is the new device**

1. Sign in on this Mac with the profile's private key.
2. Open Settings, then **Devices**, and click **Link This Mac…**.
3. Open White Noise on a device that's already signed in to this profile. The request appears there and expires after 10 minutes.
4. Under **Compare the Emoji**, check that your other device shows the same emoji, in the same order. Click **They Match** only if they do.
5. Choose **Link Device** on your other device to finish. Keep White Noise open on this Mac until it shows **This Mac Is Linked**.

**When the new device is somewhere else**

1. On the new device, sign in to this profile with its private key.
2. Open Settings, then **Devices**, there and ask to link it.
3. On this Mac, click **Add Device…**. The request appears here.
4. Compare the emoji on both screens. Click **They Match** only if they're the same, in the same order. Otherwise click **They Don’t Match**.
5. Name the device, then choose its options. **Add to all my chats** has your devices add it to the chats you're in. **Bring chat history** has them send it history when they add it to a chat.
6. Click **Link Device**.

You can link up to 20 devices. In **Your Devices**, **Remove Device…** removes a device from your chats so it stops getting their messages. To remove this Mac, sign out instead.

**Check sign-ins:** under **Sign-Ins**, White Noise lists sign-ins to your profile that none of your devices recognizes. If one wasn't you, click **This Wasn’t Me…**. Someone else may have your private key: remove any device you don't recognize, and consider moving to a new account.

<figure><a href="/docs/macos/devices.svg"><img src="/docs/macos/devices.svg" alt="Devices settings in White Noise for macOS showing Add Device, Link This Mac and unrecognized Sign-Ins." loading="lazy" width="760" height="672" /></a><figcaption class="type-small">Devices settings with Add Device, Link This Mac and the unrecognized Sign-Ins list. Select the image to enlarge.</figcaption></figure>

## Encrypted backup import

White Noise exports password-protected identity backups as NIP-49 `ncryptsec1` strings. The current sign-in screens require a decrypted private key (`nsec`). Before you delete a profile or erase app data, keep an existing installation signed in and confirm a trusted local method to decrypt your `ncryptsec1` backup. See [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).

## Sign out or delete

See [Your profile](/docs/using/profiles/macos#sign-out) for signing out, erasing a profile from this Mac and deleting it. To remove every profile and all White Noise data, see [Erase App Data](/docs/using/privacy/macos#erase-app-data).

## Related

- [Identity settings](/docs/settings/identity)
- [Privacy and security settings](/docs/using/privacy/macos)

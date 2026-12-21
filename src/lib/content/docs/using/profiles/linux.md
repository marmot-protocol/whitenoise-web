# Your profile

Edit your public Nostr profile and choose which account you use in White Noise for Windows and Linux.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

> Your profile details and picture are public. A profile picture is uploaded to a public Blossom image server, unlike an encrypted chat attachment. Publish only information you want others to see.

## Edit your details

1. Open **Your profile** from the navigation bar.
2. Check the account marked **ACTIVE** in the accounts list.
3. Click **Edit profile**.
4. Fill in **DISPLAY NAME** and, optionally, **ABOUT**, **VERIFIED ADDRESS** (a NIP-05 Nostr address such as `name@example.com`) and **LIGHTNING** (`you@wallet.com`). A display name is required to publish.
5. Read the note above the button, then choose **Publish text changes**.

> **Before publishing:** Publishing makes your display name, About text, verified address and Lightning address public on Nostr relays.

Use Tab to move between fields. **Cancel text edit** discards the text draft without publishing it.

<figure><a href="/docs/linux/profile.svg"><img src="/docs/linux/profile.svg" alt="Fictional Tame Badger profile with Edit profile and a public-key QR code, from an earlier release." loading="lazy" width="1050" height="758" /></a><figcaption class="type-small">Profile editing and public-key sharing on a fictional, offline account in an earlier release. This does not demonstrate profile publication. Select the image to enlarge.</figcaption></figure>

## Change your picture

> **Before changing your picture:** The new picture is uploaded and published as soon as you choose it, separately from the text form. **Cancel text edit** does not undo that upload.

While editing your profile, click **Change picture** or the profile avatar, then choose an image from your computer. Wait for **Uploading and publishing your picture…** to finish.

If the file cannot be read or decoded, choose another image. Copies of an already published picture can remain on other servers even after you change it.

## Share your public key

In the profile's **IDENTITY** card, click **Copy** beside `npub`, or let someone scan the displayed QR code. The public key identifies this account even if you change its name or picture.

Share the public `npub`, never a private `nsec`. For private-key controls, see [Linux and Windows settings](/docs/settings/linux#account--devices).

## Switch accounts

Click another account in the profile's accounts list. You can also click the avatar in the left rail to open the **Accounts** switcher and select an account there.

Local-key and remote-signer accounts can be used side by side. Connected accounts continue receiving messages in the background. The app normally opens the account you used last; if that account uses a remote signer, it starts on a local account while the signer reconnects.

Check the active account before editing a profile or sending a message. Switching accounts clears the all-chats search query and results.

## Add another account

1. Click **Add account** in the profile's accounts list or the Accounts switcher.
2. Choose **Create an account** for a new identity, or **Use an existing account** to sign in with **Import a secret key (nsec)**, **Connect with a bunker link** or **Pair with a remote signer**.
3. Complete the sign-in flow. For a remote signer, keep it open and approve the connection and requested signatures there.

[Install and set up White Noise](/docs/get-started/install/linux#add-an-account) covers account creation and sign-in. A remote signer's private key stays in that signer and cannot be revealed or exported from White Noise.

<a id="sign-out-or-remove-an-account"></a>

## Sign out or wipe an account

> **Before signing out:** **Sign out** deletes this account's private contact notes and photos from this device.

**Sign out** on the profile page asks **Sign out of this account?**. A local account keeps its key and chats in this device's vault, so you can sign back in without your secret key. A remote-signer account keeps its chats, and you connect the signer again to sign back in.

> **Before wiping:** **Sign out and wipe** deletes this account's keys and chats from this device, and it cannot be undone. Without linked devices, this device first tries to leave its chats. With linked devices, the other devices keep their chats. Read [Back up and recover your account](/docs/using/recovery/linux) and back up the identity first.

To wipe an account, choose **Sign out and wipe** on its profile page, read **Sign out and wipe your profile?**, then confirm with **Sign out and wipe**.

## Related

- [Contacts](/docs/using/contacts/linux)
- [Linux and Windows settings](/docs/settings/linux)
- [Back up and recover your account](/docs/using/recovery/linux)

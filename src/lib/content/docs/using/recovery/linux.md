# Back up and recover your account

Back up each identity before wiping an account, deleting a vault, uninstalling White Noise or moving to another computer. Your vault password, an identity export and the settings backup protect different things.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

## Know what each backup covers

### Local identity export

A local account's secret key, as an nsec or encrypted `ncryptsec` export, lets you sign in as the same Nostr identity. It does not restore this device's message history, MLS group state, queued sends or media cache.

### Remote signer backup

The remote signer's own backup protects the identity managed by that signer, according to its recovery procedure. It does not restore White Noise's device-local conversation state.

<a id="storage-settings-backup"></a>

### Settings backup

The `.wnbk` settings backup includes:

- Settings and drafts.
- Private nicknames and blocked state.
- Hidden-message IDs.
- Custom emoji and user themes.

It does not restore account secret keys, MLS state, message history, the offline send queue, private contact notes and photos, or vault-bound media, sticker and GIF stores. Do not delete the original installation after saving only a `.wnbk` file.

### Vault password

Your vault password unlocks this device's encrypted vault. It does not provide recovery without the vault and its related app data.

A key can recover your identity without recovering your conversations. Keep the old device and its app data until you know what has been recovered. These guides do not describe a verified full-state migration or cross-platform conversation restore. If local group state is lost, ask a group administrator for a fresh invitation. Do not expect old history to return.

## Before you uninstall or reinstall on Windows

> **Before uninstalling or running Setup again on Windows:** Either action deletes the device vault, local account keys, chats and settings on that computer. Windows treats the installer's folder `%LOCALAPPDATA%\WhiteNoise` and the data folder `%LOCALAPPDATA%\whitenoise` as one folder, and both actions clear it. This also applies after using the portable zip. Export every local account's identity and, if you want, a settings backup first, and save them outside that folder.

To update White Noise on Windows, use its own updater, described in [Keep White Noise up to date](/docs/get-started/install/linux#keep-white-noise-up-to-date). Running Setup again is not an update.

## Export a local identity

> **Before exporting:** Anyone with your nsec can act as you. Anyone with an encrypted key export and its password can do the same. Use trusted storage and keep the password separate from the export.

1. Switch to the account you want to back up.
2. Open **Settings > Account & devices**.
3. Under **Device vault**, find **Export encrypted key (ncryptsec)** and choose **Export**.
4. In **Back up your key**, enter a unique password for this export in **PASSWORD** and **CONFIRM PASSWORD**. It need not be the device vault password.
5. Choose **Export key**.
6. Use **Save file** or **Copy** to store the resulting encrypted key, then close the dialog with **Done**.

Check that your chosen destination saved the complete value. Repeat for every local account; exporting the active account does not back up the others.

Under **Security actions**, **Reveal secret key (nsec)** offers **Reveal**, then **Confirm reveal**, followed by **Show/Hide** and **Copy**. Use this only when you need the raw secret key, and put it directly into a trusted password manager. Avoid screenshots, chat messages and online key converters.

<figure><a href="/docs/linux/security.svg"><img src="/docs/linux/security.svg" alt="Change vault password, Export encrypted key and Reveal private key controls with no key revealed, from an earlier release." loading="lazy" width="1036" height="457" /></a><figcaption class="type-small">Key controls in an earlier release. The current release shows them under Settings > Account &amp; devices (renamed Reveal secret key (nsec)). No secret key is displayed. Select the image to enlarge.</figcaption></figure>

### Importing an encrypted identity export

The **Import a secret key (nsec)** sign-in form has no password field for decrypting a NIP-49 `ncryptsec` export. **Import settings backup** is for `.wnbk` settings backups, not encrypted identity keys.

Before deleting the original account or its app data, obtain a trusted local method of decrypting the NIP-49 export and confirm that you can recover the correct nsec. Keep the original installation until recovery is confirmed; do not upload the key and password to a website.

To sign in with a recovered nsec, follow [Install and set up White Noise](/docs/get-started/install/linux). This signs in to the identity, not a restored copy of the old message database.

### Remote-signer accounts

White Noise cannot reveal or export a remote signer's identity secret key. Back it up in the signer itself. Keep its recovery instructions available, then reconnect with **Connect with a bunker link** or **Pair with a remote signer** when needed. A settings backup is not a signer backup, and reconnecting a signer is not a message-history restore.

## Link another device

Keep your original computer and identity backup until your new computer shows the chats you need. Linking has not been tested for these guides. Some chats need an admin to enable linked devices, and older messages may take time to arrive.

1. Sign in with the same account on both computers. On the new one, open **Settings > Account & devices > Linked devices**, choose **Link to another device**, then **Start linking**.
2. On the computer with your chats, open the request above **Your devices**. If it has not appeared, choose **Add a new device**, then **Check now**.
3. Compare the seven numbered emoji on both computers. Choose **They match** only if every emoji matches in order.
4. On the computer with your chats, **Add to all chats** and **Bring chat history** are on by default. Review both options before approving the link. Then choose **Open chats** on the new computer to see which chats are available.

## Create a settings backup

1. Open **Settings > Privacy & storage**.
2. Under **Encrypted backups**, find **Back up local data** and choose **Create backup...**.
3. Pick a password for the backup, type it again, then choose **Create backup**.
4. Finish the save dialog. The default filename is `whitenoise-backup.wnbk`.

The app reports **Backup created.** after the file is written and updates **Last backup**. A cancelled save is not a saved backup. Keep this password: neither the vault password nor an identity-key password will open the file unless you deliberately used the same value.

## Import a settings backup

> **Before importing:** The backup replaces the settings, drafts, custom emoji and themes on this device. Save anything you need from the destination installation first. It does not merge accounts or restore keys and conversations.

1. Open **Settings > Privacy & storage**.
2. Under **Import a backup**, choose **Import...**, then **Confirm import**.
3. Select the `.wnbk` file.
4. Enter the password chosen when that file was created and choose **Import backup**.
5. Read **Backup imported: … files restored.** and check the settings you needed.

The account screen also offers **Import settings backup** for the same format. If the file cannot be opened, check that you selected the right file and password. A successful import reports a file count, not proof that every desired setting was restored.

## Password loss, sign-out and account removal

You can change a known vault password under **Settings > Account & devices > Device vault**. Choose **Change...** beside **Change vault password**, enter the current password, a new password and its confirmation, then choose **Change password**. This does not change passwords on previously exported keys or `.wnbk` files.

> **Before signing out:** Signing out deletes this account's private contact notes and photos from this device.

**Sign out** on your profile keeps this account's keys and chats in the device vault, so you can sign in again without your secret key. For a remote signer, you must connect the signer again to sign back in.

> **Before wiping an account:** **Sign out and wipe** on your profile deletes this account's keys and chats from this device and cannot be undone. Without linked devices, this device first tries to leave its chats. Linked devices keep their own chats. Back up the identity first; a key backup will not bring back this device's conversations.

The wipe asks **Sign out and wipe your profile?**; **Sign out and wipe** confirms it. Use **Sign out** instead if you mean to keep the account's chats on this device.

> **Before deleting a vault:** Deleting the vault at the password screen is a destructive reset, not password recovery. It deletes every account in the vault on this computer, with its account access, pending sends, cached media and saved stickers and GIFs. A `.wnbk` backup does not replace those. Other devices, public profiles and group membership are unchanged.

If you forget the password, **Forgot password?** explains your options. **Review local data deletion** lists what deleting the vault removes; **Keep vault** leaves it in place, and **Delete vault** removes it. Do not delete the vault to troubleshoot an incorrect password. Preserve the existing app data and check your separate identity or signer backups before resetting anything. See [Access problems](/docs/troubleshooting/access) for help describing the problem.

# Install and set up White Noise

White Noise runs on Windows and Linux as the same desktop app. Windows has an installer and a portable zip. Linux has an x86-64 AppImage and Flatpak bundle, plus portable tarballs for x86-64 and ARM64. Choose the package for your system, then create a password-protected device vault and add a Nostr account.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)). Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data, so some screens look different now. The Windows packages have not been run for this guide. Cross-client messaging and full recovery have not been verified.

## Get the app

Open the project's [latest GitHub release](https://github.com/marmot-protocol/whitenoise-linux/releases/latest). Download only the package for your system.

The release also lists `SHA256SUMS.txt`. To check a download, compare its SHA-256 hash with the matching line in that file.

### Windows

White Noise needs Windows 10 or newer on a 64-bit x86-64 PC. There is no Windows package for ARM processors.

Choose one package:

- [`WhiteNoise-win-Setup.exe`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Setup.exe) installs White Noise for your Windows user account. It needs no administrator rights. It adds Desktop and Start menu shortcuts and an entry in Windows' list of installed apps, then opens White Noise. If White Noise has run on this PC before, read the warning below before you run Setup.
- [`WhiteNoise-win-Portable.zip`](https://github.com/marmot-protocol/whitenoise-linux/releases/latest/download/WhiteNoise-win-Portable.zip) runs without installing. Extract the whole archive to a folder you can write to and keep its files together, then run `White Noise.exe` at the top of the extracted folder.

The Windows packages are not code-signed. When you open one, Microsoft Defender SmartScreen may show **Windows protected your PC** and an unknown publisher. Download only from the project's GitHub release. To check the file in PowerShell, run `Get-FileHash .\WhiteNoise-win-Setup.exe` (or the zip's name) and compare the hash with `SHA256SUMS.txt`. Then choose **More info**, then **Run anyway**.

Both packages keep your data in `%LOCALAPPDATA%\whitenoise`: the device vault, local account keys, messages, media and settings. The portable zip does not keep data beside the app. **Settings > Privacy & storage > Data folder** shows the folder in use.

> **Before you uninstall or run Setup again:** Uninstalling White Noise deletes the device vault, local account keys, chats and settings on this computer. Running Setup over an existing copy deletes them too, after it asks whether to replace that installation, even if you used the portable zip before. Windows ignores letter case in folder names, so the installer's folder `%LOCALAPPDATA%\WhiteNoise` and the data folder `%LOCALAPPDATA%\whitenoise` are the same folder. First [export each local account's encrypted identity](/docs/using/recovery/linux#export-a-local-identity) and, if you want, [a settings backup](/docs/using/recovery/linux#create-a-settings-backup), and store them outside that folder. To update, use White Noise's own updater instead of running Setup again.

To remove White Noise after making those backups, uninstall it from Windows' list of installed apps. For the portable zip, delete the extracted folder; your data stays in `%LOCALAPPDATA%\whitenoise` until you delete it.

### AppImage

The AppImage is x86-64 only and bundles its libraries, fonts and emoji. Japanese and Korean text need a system Noto Sans CJK font: install `noto-fonts-cjk` on Arch, or `fonts-noto-cjk` on Debian and Ubuntu.

In the folder containing your download, make that AppImage executable and run it. The wildcard commands below assume there is only one matching download in that folder:

```sh
chmod +x WhiteNoise-*-x86_64.AppImage
./WhiteNoise-*-x86_64.AppImage
```

Keep the AppImage in a folder that only your user account can write to, so it can update itself.

### Flatpak

The Flatpak is x86-64 only and uses the GNOME 50 runtime. You can install it two ways:

- Through [Orchard](https://github.com/Letdown2491/orchard) 0.3 or newer, which installs White Noise from its catalog and keeps it updated. Orchard checks the signed release before installing. The White Noise repository's `orchard.txt` lists the publisher key to compare.
- From the release's standalone bundle. This bundle never updates itself. Install it for your user account, then launch it:

```sh
flatpak install --user WhiteNoise-*-x86_64.flatpak
flatpak run dev.ipf.whitenoise
```

Flatpak keeps its app data under `~/.var/app/dev.ipf.whitenoise/`. The **Launch at login** setting operates outside the sandbox.

### Portable tarball

The portable tarball requires glibc 2.39 or newer. Download the file ending in `-linux-amd64.tar.gz` for x86-64 or `-linux-arm64.tar.gz` for ARM64. ARM64 users should use the ARM64 tarball, not the x86-64 AppImage or Flatpak. The release does not include a 32-bit Linux package or promise musl/Alpine compatibility.

Extract the entire archive with your archive manager and keep its files together. Open the extracted folder and run its top-level `whitenoise` script. Do not launch an internal binary after separating it from the bundled resources.

“Portable” describes the package, not a promise that account data stays beside the executable. **Settings > Privacy & storage > Data folder** shows the app's data folder.

## Keep White Noise up to date

How White Noise updates depends on the package:

- **Windows installer and portable zip:** White Noise checks the project's GitHub releases at launch and every six hours and downloads a newer stable release in the background. A bar then shows **White Noise *version* is ready to install.** Choose **Restart now**, or **Later** to apply it the next time White Noise starts. **Settings > Help & about > Updates** shows the update state and has **Check now**. Update checks connect to GitHub directly, without the app's SOCKS5 proxy.
- **AppImage:** Open **Settings > Help & about > Updates** and choose **Check now**. To check at launch and every six hours, turn on **Automatically download updates**; it is off until you turn it on. Updates must be signed by the same key as the AppImage you run. When one is ready, choose **Restart now**. Update checks are off while a SOCKS5 proxy is configured; download the new release yourself instead.
- **Flatpak:** Orchard installs updates. The standalone bundle does not update; install the next release's bundle yourself.
- **Portable tarball:** Download and extract each new release yourself.

On Windows, updating by running Setup again deletes your data; see the warning under [Windows](#windows).

## Create the device vault

> **Before you continue:** White Noise cannot reset this password to unlock your existing vault. Store the password somewhere safe. If you forget it, the only way forward on this device is to delete the vault, which deletes its keys, chats and pending sends. A settings backup does not help.

1. Open White Noise. A new installation shows **First, protect your saved keys.** Choose **Continue**.
2. Under **Choose a vault password**, type a unique password and choose **Continue**.
3. Under **Confirm your password**, type it again and choose **Create vault**.

The password strength check runs offline. It does not require a particular mix of character classes. If it calls the password weak, choose a longer one, such as unrelated words or a password-manager password. **Use this password anyway** keeps the weak password.

Each later launch asks for this password before it opens the vault. The vault password is separate from your Nostr secret key and from any password you choose for an exported backup.

<figure><a href="/docs/linux/vault-setup.svg"><img src="/docs/linux/vault-setup.svg" alt="Vault password setup from an earlier release, with both password fields empty." loading="lazy" width="990" height="625" /></a><figcaption class="type-small">Vault setup in an earlier release, which showed both password fields together. The current release asks for the password, then its confirmation. Not every settings file is encrypted; see the <a href="/docs/using/privacy/linux#understand-what-is-stored-locally">privacy guide</a>. Select the image to enlarge.</figcaption></figure>

## Add an account

After the vault, White Noise asks you to choose an account:

- **Create an account** makes a new Nostr identity, separate from any account you already use. White Noise then shows **Review your public profile** with a starter name and picture. Change the **DISPLAY NAME** if you want, then choose **Create and publish**. Your name and a link to your picture go to public Nostr relays, and the picture is uploaded to the public image server shown on that screen. Your chats are not published. Edit your profile later from [Your profile](/docs/using/profiles/linux).
- **Use an existing account** opens the sign-in methods:
  - **Import a secret key (nsec)** stores an existing secret key in this device's vault. Paste the `nsec1...` value and choose **Continue**. An `npub` is public and cannot sign you in.
  - **Connect with a bunker link** accepts a `bunker://` link from your NIP-46 remote signer. Choose **Continue**, keep the signer open, and approve its requests there.
  - **Pair with a remote signer** asks for a signer relay such as `wss://...`. Choose **Create pairing link**, then scan the displayed code in your signer or use **Copy pairing link** for its `nostrconnect://` link. Approve the connection and requested signatures in the signer.

A local account keeps its secret key in this device's encrypted vault. A remote-signer account keeps the identity's secret key in the signer; White Noise stores its client-session and device-local keys in the vault. This device cannot reveal or export a remote signer's key. Keep a separate backup in that signer.

**Import settings backup** on the account screen restores settings only. It does not restore accounts, secret keys or chats. For an encrypted `ncryptsec` identity backup, read [Back up and recover your account](/docs/using/recovery/linux) before removing your old installation.

If sign-in fails, read the error and use **Copy error** if you need help. Remote connections may offer **Review signer approval link** or **Cancel connection**. Do not create another account to recover the identity you already use.

<figure><a href="/docs/linux/sign-in.svg"><img src="/docs/linux/sign-in.svg" alt="Sign-in methods for local keys and remote signers in an earlier release." loading="lazy" width="990" height="548" /></a><figcaption class="type-small">Sign-in in an earlier release, which listed every method on one screen. The current release first asks you to choose Create an account or Use an existing account. Select the image to enlarge.</figcaption></figure>

## Finish getting connected

Until you start your first chat, the Chats page shows three checks: relay connection, your key package, and your first chat. Use **Check now** if relays are not connected yet, **Check for a key package** to look for an existing one, and **Publish** if none is published. Key packages let people invite you to encrypted chats.

Before changing devices or removing an account, [back up its identity](/docs/using/recovery/linux). Then follow [Send a message](/docs/get-started/first-message/linux).

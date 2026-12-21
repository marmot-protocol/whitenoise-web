# Install and set up White Noise

White Noise for macOS runs on a Mac with Apple silicon and macOS 15.6 or newer. Create a new profile or sign in with a Nostr identity you already have.

Text follows the [reviewed macOS source](/docs/compatibility#macos). Screenshots show a local build of `v2026.12.21` (build 34) with synthetic profiles.

## Get the app

1. Download the notarized disk image (`White-Noise-macOS-arm64.dmg`) from [Download](/download) or [GitHub Releases](https://github.com/marmot-protocol/whitenoise-mac/releases/latest).
2. Open the `.dmg` file and drag **White Noise** into your **Applications** folder.
3. Open **White Noise** from **Applications**. Direct DMG builds check for updates automatically, and you can check manually from **White Noise > Check for Updates…**.

To build the app yourself instead, follow the [build instructions on GitHub](https://github.com/marmot-protocol/whitenoise-mac/blob/master/README.md#building-and-running). You need Xcode with the Swift 6 toolchain and a network connection for the first build.

> **Before you build from source:** Running the project from Xcode builds a development app called **White Noise Dev**. It keeps its data apart from the regular White Noise app, so profiles and chats you create in one don't appear in the other. If you test sign-in with a real identity, back up its private key first.

**Expected result:** White Noise opens on a welcome screen with **Sign In** and **Sign Up**.

<figure><a href="/docs/macos/welcome.svg"><img src="/docs/macos/welcome.svg" alt="White Noise for macOS welcome screen with Sign In and Sign Up buttons." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">The macOS welcome screen with Sign In and Sign Up. Select the image to enlarge.</figcaption></figure>

## Create a new profile

**Your profile is public.** Anyone can see your name, photo and About, including people using other apps on the same network. You can use a nickname as your name. Photos may stay online even after you remove them from your profile.

1. Click **Sign Up** on the welcome screen.
2. Under **Create Your Profile**, enter a **Name**. **About** and a photo are optional.
3. To add a photo, click **Add Photo**, then choose **Choose File…** or **Find Image on Web…**. Web search sends your search terms to Openverse, and the picture you pick is copied to a public media server before use.
4. Click **Create Profile**.

If you leave before finishing, White Noise asks **Discard This Profile?** Click **Discard** to drop what you entered, or **Cancel** to keep editing.

<figure><a href="/docs/macos/sign-up.svg"><img src="/docs/macos/sign-up.svg" alt="Create Your Profile screen in White Noise for macOS showing Name, About, Add Photo, public visibility note and Create Profile." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Create Your Profile with a synthetic name and About text. Select the image to enlarge.</figcaption></figure>

## Sign in with a private key

Your public key (`npub`) is the address you share with people. Your private key (`nsec`) signs you in. Anyone who has your `nsec` can use your profile, and White Noise can't recover a lost one.

1. Click **Sign In** on the welcome screen.
2. Paste your key into **Private Key**. It starts with `nsec`.
3. Click **Sign In**.

If White Noise says **That private key isn’t valid. Check it and try again.**, check that you copied the whole key. The sign-in screen accepts an `nsec`, not an encrypted `ncryptsec1` backup; see [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).

<figure><a href="/docs/macos/sign-in.svg"><img src="/docs/macos/sign-in.svg" alt="Sign In screen in White Noise for macOS with an empty Private Key field and Use a Remote Signer button." loading="lazy" width="480" height="680" /></a><figcaption class="type-small">Sign In accepts an nsec private key or switches to Use a Remote Signer. Select the image to enlarge.</figcaption></figure>

## Sign in with a remote signer

With a remote signer, your private key stays in your signer app and White Noise asks it to sign. You need a NIP-46 bunker link from the signer.

1. On the **Sign In** screen, click **Use a Remote Signer**.
2. Paste the link into **Bunker Link**. It starts with `bunker://`. Click **Continue**.
3. Under **Allow This Signer**, review the permissions White Noise asks for. Nothing connects until you approve them. Click **Approve and Connect**.
4. Approve the connection request in your signer app. If **Signer Approval Required** appears, click **Open Approval Page**, finish in your browser, then click **I’ve Finished**.

## Finish setup

After you sign in, White Noise works through a checklist: **Your Profile**, **People You Follow**, **Your Relays**, **Message Inbox**, **Chats on This Mac** and **Secure Messaging**. Each item shows **Waiting**, **Checking…**, **Done** or **Skipped**. Items marked **Review or skip** or **Fix to continue** need your attention; click **Review and Continue** to see them.

**Before you save a relay list:** saving publishes it as your public relay list and replaces the previous one, removing entries you leave out. Check every address before you approve it.

- **Your Profile**: if White Noise finds no profile, it asks for one. Click **Save** to publish it, or **Not Now** to skip.
- **Your Relays** and **Message Inbox**: inbox relays receive invitations to new chats and groups. If no usable relay list is found, choose **Use Default Relays**, or **Find My Relays** to search a relay you have used before with this profile. Searching doesn't publish anything. Read and write roles are set per relay; keep at least one write relay. Click **Review Changes** to check the list before it is published.
- **Chats on This Mac**: signing in alone does not restore your existing chats or messages. If you use another device, keep its app and data until you've checked your chats here. To bring chats from another device, see [Link this Mac to another device](/docs/using/recovery/macos#link-this-mac-to-another-device).
- **Secure Messaging** must be ready before you can open Chats.

When the checklist says **You’re Ready to Chat**, click **Open Chats**. If a step fails, click **Try Again**. If setup cannot restore a saved sign-in session, use **Recover Sign-In Setup** as described in [Sign in with your key](/docs/using/recovery/macos#sign-in-with-your-key). To stop, click **Cancel Sign-In**; the profile won't be signed in on this Mac, and changes already made to it are kept.

## Choose what you share

The first time you reach Chats, a **Help Improve White Noise** sheet offers two sharing choices. Both start off, and closing the sheet without turning one on records that you declined. See [macOS diagnostics and local logs](/docs/settings/macos/diagnostics).

Before removing the app or moving to another Mac, [back up your private key](/docs/using/recovery/macos). Then follow [Send a message](/docs/get-started/first-message/macos).

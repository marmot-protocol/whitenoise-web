# Install and set up White Noise

White Noise for Android runs on Android 11 or later. After you install it, you can create a new profile or sign in with a Nostr identity you already have.

## Get the app

1. Get White Noise from [Zapstore](https://zapstore.dev/apps/dev.ipf.whitenoise.android), which we recommend, or from [Google Play](https://play.google.com/store/apps/details?id=dev.ipf.whitenoise.android) or [GitHub](https://github.com/marmot-protocol/whitenoise-android/releases/latest).
2. Zapstore and Google Play: install from the White Noise listing. If the store has no version for your phone, use another option.
3. GitHub: download the file that ends in `.apk` and open it. Android may ask you to allow installs from your browser.
4. Open White Noise.

**Expected result:** The first time you use the app, it opens to a friendly screen with a random name ready for you, like "Scarlet Penguin." See [First time opening White Noise](#first-time-opening-white-noise). If you're still signed in, your chats open right away. If you used the app before or your phone already has data from it, but you're signed out, you see a welcome screen with **Sign up** and **Sign in**. If the app shows a connection problem, connect to Wi-Fi or mobile data and tap **Retry**.

<figure><a href="/docs/android/welcome.svg"><img src="/docs/android/welcome.svg" alt="Welcome screen with Sign In and Sign Up choices." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Choose Sign Up for a new profile or Sign In for an existing identity. Select the image to enlarge.</figcaption></figure>

## First time opening White Noise

When you first open White Noise, it already has a random name for you, like "Scarlet Penguin." The screen says **You’re ready to chat. Yes, already.** Nothing is created or published yet.

**The name becomes part of your public profile as soon as White Noise creates your account.** To change it first, tap the greeting to open **Change name**, edit **Name** or get another suggestion, then tap **Save**. Until the account exists, the name is saved only on this device.

These choices create your account, publish the name and then continue with what you tapped:

- **Share your contact**
- **New group**
- **Chat with the team**
- **Search by name** on the **Find people** page
- Opening a contact you pasted or scanned on the **Find people** page

**Find people**, **Take a quick tour**, the settings button and **Use an existing account** create nothing. On **Find people**, enter an npub or contact link in **Contact link or public key**, or tap **Scan QR code**. The field refuses a private key and says **Keep sign-in details private. Use a public key or contact link.**

While the account is being created, White Noise shows **Setting up your account…**. If that fails, it says **Couldn’t create your account. Try again, or sign in to an account you already have.** Tap **Retry** to finish what you tapped, or sign in instead.

To use an account you already have, tap **Use an existing account**. See [Sign in with an existing identity](#sign-in-with-an-existing-identity).

## Create a new profile

**Before you sign up, know that your profile is public.** Everyone on the network can see the details you publish, including your photo, so consider using a nickname in place of your real name.

1. Tap **Sign up** on the welcome screen to open the **Sign up** form.
2. Check the generated **Name** that people will see. Edit it, or tap **Suggest name** for another. If you clear the field, White Noise publishes a generated name.
3. If you like, add **About** text, or tap **Add photo** and choose **Choose from photos** or **Choose from files**. **Find image on web** sends your search and IP address to DuckDuckGo and to the image hosts, so choose an image from your device to avoid that. Use **Change photo** or **Remove photo** to adjust it.
4. Tap **Sign up**, then wait while White Noise shows **Creating identity**, **Uploading…** and **Publishing profile…**.

<figure><a href="/docs/android/sign-up.svg"><img src="/docs/android/sign-up.svg" alt="The Sign Up form shows Add photo, a Name field filled with “Scarlet Penguin” and a Suggest name button." loading="lazy" width="1080" height="1400" /></a><figcaption class="type-small">White Noise suggests a random name. You can keep it or type any name you like. Whichever you choose is the name people will see. Select the image to enlarge.</figcaption></figure>

If identity creation stops, check your connection and tap **Sign up** again. If your identity was created but the photo upload or profile publishing stopped partway, tap **Retry**, which keeps the same identity. You can also choose **Continue without these changes**, which keeps the identity; edit your profile later from [Profiles](/docs/using/profiles/android).

## Sign in with an existing identity

For an encrypted backup, first follow [Encrypted backup import](/docs/settings/identity#encrypted-backup-import).

A Nostr identity has two keys: your public key (npub) is the address you share with people, and your private key (nsec) signs you in. Keep your nsec private, because anyone who has it can act as you.

1. Tap **Sign in** on the welcome screen, or **Use an existing account** on a new install, to open the private key form.
2. Paste or type your nsec into **Enter private key**. To scan it instead, tap **Scan QR code** and allow camera access.
3. Tap **Sign in** and wait while it shows **Signing in…**. White Noise then finishes setting up your account. When sign-in succeeds, it clears the key field and the clipboard.

<figure><a href="/docs/android/sign-in.svg"><img src="/docs/android/sign-in.svg" alt="Sign in form with an empty private-key field and QR scanner button." loading="lazy" width="360" height="235" /></a><figcaption class="type-small">The private-key field accepts your nsec. The QR button opens the scanner. Select the image to enlarge.</figcaption></figure>

**Sign in with Amber** appears only when the Amber signer app is installed. Tap it, approve the identity request in your signer (step 1 of 2), then sign the identity proof (step 2 of 2). If Amber reports that sign-in was cancelled, start again from the welcome screen.

The welcome screen offers **Continue as** or **Choose profile** when this device has a saved profile.

If another of your devices unlinked a saved profile from this one, the welcome screen offers to remove it from this device. Removing it deletes that profile’s chats and data from this device only, and your other devices keep their data. If you enter that profile’s private key to sign in, White Noise asks first and offers **Remove and sign in**. See [Linked devices](/docs/using/devices/android#when-this-device-is-unlinked).

### Sign in with a remote signer

A remote signer keeps your private key in a signer app or on another device, and White Noise asks it to approve each action. A `bunker://` link works like a password, so keep it private. White Noise doesn’t show or store it.

1. On the private key form, tap **Use a remote signer**. If you enter a `bunker://` link in the key field and tap **Sign in**, White Noise opens **Remote signer** with that link.
2. Choose **Use a bunker link** to paste or scan the link from your signer, then tap **Continue**. Or choose **Show a connection code** so your signer can scan a code from this screen. A connection code reaches your signer through the relays `relay.nsec.app` and `nos.lol`.
3. On **Allow this signer**, review the permissions White Noise will ask your signer for. Tap **Show all permissions** to see each one. All are needed, and your signer still approves them. Tap **Approve and connect**.
4. Approve the request in your signer. With a bunker link, White Noise shows **Connecting to your signer…**, which can take up to 90 seconds. With a connection code, scan the code shown under **Scan with your signer**, or tap **Copy connection code** and paste it into your signer. White Noise clears the copied code from the clipboard after a minute.
5. If White Noise says **Your signer needs an extra check**, tap **Open approval page**, finish in your browser, then tap **I’ve finished**.

**Expected result:** White Noise shows **Signing in…**, then continues with account setup.

If your signer declines, doesn’t answer in time or can’t be reached, tap **Try again**. If the signer answered for a different account, can’t do what White Noise needs or ended the connection, nothing is saved; tap **Start over** and pair again.

Sign-in messages and what to do:

- **That's a public key. Enter your secret key (nsec) to sign in.** Replace the npub with your nsec.
- **That doesn't look like a valid nsec or npub key.** Check for typos or missing characters.
- **Couldn't sign in with that key. Check it and try again.** This also appears for an encrypted key that starts with `ncryptsec1`, which this screen cannot import.
- **Account setup didn't finish. Tap sign in again to resume it.** or **Account setup is still finishing. Tap sign in again to complete it.** Tap **Sign in** again.
- **Unexpected account state, so sign-in stopped. Nothing was changed.** See [Access problems](/docs/troubleshooting/access).

With no connection, White Noise says **No internet connection** and asks you to reconnect and retry.

## Finish account setup

If **Account setup** opens after you sign in, White Noise is checking your account in stages. The progress bar shows the current stage, and the page shows one decision at a time. Checks cover your profile, follow list, read and write relays, inbox relays, device use and messaging keys. You see **Connecting your account…**, the current stage (**Stage X of Y**) and how many stages are complete. Some checks take longer. Tap **Details** to see each check under **Setup checks**, with a status such as **Waiting**, **Checking**, **Ready**, **Needs attention**, **Try again**, **Waiting for signer** or **Skipped**. **Other options** lists more actions.

If a relay decision appears, tap **Review suggested changes** or **Edit relays**, then inspect the proposed read and write lists. Recommendations keep existing relay entries, while a custom list removes entries you leave out. Changes can affect your other Nostr apps, so review the lists before choosing **Save**. Choose **Discard changes** if you don't want to publish them. If some relays can't be used, **Remove relays that can't be used** takes them off the list; nothing is published until you save.

<figure><a href="/docs/android/setup-relays.svg"><img src="/docs/android/setup-relays.svg" alt="Account setup stage 3 of 6, Read and write relays, with example relay lists, Save and Discard changes." loading="lazy" width="360" height="665" /></a><figcaption class="type-small">Review the proposed read and write relays, then save them or discard your changes. Select the image to enlarge.</figcaption></figure>

A profile decision (**Add a profile?**) offers **Add profile** or **Continue without a profile**. Adding a profile updates your profile in other Nostr apps.

<figure><a href="/docs/android/setup-checklist.svg"><img src="/docs/android/setup-checklist.svg" alt="Account setup at stage 1 of 6, Profile, with Continue without a profile and Add profile." loading="lazy" width="360" height="380" /></a><figcaption class="type-small">Account setup asks whether to add a profile. You can continue without one and add it later. Select the image to enlarge.</figcaption></figure>

**Chats on this device** comes next. It says whether White Noise found signs that you signed in to this account before, on another device or in another app. If it did, you can link this device after sign-in to get chats from your other devices; see [Linked devices](/docs/using/devices/android). If it couldn’t finish the check, it warns that chats in another app won’t appear here automatically. Confirm that you understand to continue.

<figure><a href="/docs/android/setup-device.svg"><img src="/docs/android/setup-device.svg" alt="Account setup stage 5 of 6, Chats on this device, explaining that chats in the other app stay there, with buttons to confirm and continue or see Details." loading="lazy" width="360" height="500" /></a><figcaption class="type-small">Shown from version 2026.11.17: setup notes that chats from another app do not appear automatically; in 2026.12.18 you can link this device afterwards. Select the image to enlarge.</figcaption></figure>

If a relay can’t be reached or a signer is needed, choose **Try another discovery relay** or **Reconnect signer**. If setup stops, tap **Resume checks**. To stop, choose **Cancel setup**.

When every check is ready, White Noise shows **Opening your chats…**; tap **Open chats** if it waits. To leave early, choose **Finish later**: your progress is saved, and you choose this account again to finish. Anything already published stays on relays.

<figure><a href="/docs/android/setup-ready.svg"><img src="/docs/android/setup-ready.svg" alt="Opening your chats message with an Open Chats button." loading="lazy" width="360" height="135" /></a><figcaption class="type-small">After all six stages, setup opens your chats. Select the image to enlarge.</figcaption></figure>

If White Noise found this account on another device, it asks **Link this device?** after setup. See [Link a new device](/docs/using/devices/android#link-a-new-device).

## Choose whether to share diagnostics

After you start using White Noise, **Help us fix bugs faster** appears in the chat list. Tap **Review & share** to open **Help improve White Noise**, where both sharing switches start off:

- **Share usage**: which features get used and how fast they respond.
- **Share diagnostic logs**: records of sending, receiving and syncing that help fix delivery bugs.

There is no confirm button. Closing the sheet saves your choice, and closing it without choosing saves both as off. On a new install, White Noise keeps local diagnostic logs for up to 24 hours without uploading them until you answer, and turning on **Share diagnostic logs** can upload eligible logs already on the device (see [When White Noise first asks](/docs/settings/android/diagnostics#when-white-noise-first-asks)). You can change this later in **Settings** > **Privacy & security** > **Diagnostics & improvements**; see [Privacy](/docs/using/privacy/android#diagnostics).

## Recover an unfinished setup

White Noise offers two recovery options, and neither one restores earlier conversation history.

- **Recover** appears on the **Recover this account?** prompt when an earlier sign-in stopped partway. Recovering clears the unfinished setup and tries signing in again. Invitation keys that were already published may stay on relays. **Cancel** closes the prompt and changes nothing.
- **Recover setup** appears under **Recover sign-in setup?** on a saved profile whose setup needs repair. It signs that profile out and clears the setup that didn’t finish, so you must sign in again yourself with the profile's private key. Anything already published to relays stays there, and nothing new is published. White Noise then says **Setup cleared. Sign in again with this profile’s private key.**

If sign-in stops because of an unexpected account state, White Noise says nothing was changed. See [Access problems](/docs/troubleshooting/access) for more help.

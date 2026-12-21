# Your profile

Your profile is how people recognize you in White Noise. The **Profile** screen shows the notice **Profile is public**, which means everyone on the network can see your profile information, so add only details you are comfortable publishing.

## Edit your details

1. Go to **Settings** > **Account** > **Profile**, or tap your avatar on **Settings**, then tap **Edit**.
2. Update any of these fields:
   - **Name**: your display name. Tap **Restore saved name** to bring back the last saved name.
   - **NIP-05 address**: a Nostr address in the form name@domain.
   - **Lightning address**: for example you@walletprovider.com. White Noise shows **Checking…** while it confirms the address.
   - **About**: a short bio.
3. Tap **Save**.

Expected result: **Saving profile…** appears while White Noise publishes your changes. A confirmed NIP-05 address shows **Verified Nostr address**.

## Add a photo or banner

1. Tap **Add photo** or **Add banner**. If you already have one, tap **Change photo** or **Change banner**.
2. Pick **Choose from photos** or **Choose from files** to use an image from your device, or pick **Find image on web**. Image links must be public HTTPS URLs.
3. To take an image off your profile, choose **Remove photo** or **Remove banner**.

**Uploading…** stays on screen until the image is stored.

> **Privacy:** Before you tap **Find image on web**, know that your search goes to an image search service, and loading results contacts the sites that host them. Those services receive the request and your IP address, as the White Noise privacy policy describes. Choosing an image from your device avoids that exchange.

Profile pictures and banners are public. Removing one updates your profile, but copies may remain on the independent servers that stored or relayed it.

## Check profile status

White Noise shows **Set up your profile** until you add a name. After that it shows **Profile ready** or **Profile ready · Optional details available**. Tap **Details** for the checklist, where **Display name** is marked **Recommended** and the remaining items (**Profile picture**, **Bio**, **Banner**, **NIP-05 address**, **Lightning address**) are **Optional**.

## Share your profile

<figure><a href="/docs/android/share-qr.svg"><img src="/docs/android/share-qr.svg" alt="Share &amp; Connect screen with Share profile URL, Share profile card and Save to Gallery above an example profile QR code and Scan QR Code." loading="lazy" width="360" height="780" /></a><figcaption class="type-small">Share &amp; Connect shows your profile QR code. Its share menu can share a profile link or card, or save the card to your gallery. Select the image to enlarge.</figcaption></figure>

Tap your profile row at the top of **Settings** to open **Share & connect**.

- Let someone scan your **Profile QR code**.
- Tap your shortened public key to copy it, or tap **Copy public key**. White Noise shows **Copied**.
- Tap **Share profile**, then **Share profile URL** or **Share profile card**. The card reads *On White Noise? Message me here.*
- Tap **Save to gallery** to keep the card image. Expected result: **Saved to gallery**.
- Tap **Scan QR code** to scan someone else's profile code.

To show your code without leaving a chat, enable **Flip to show QR code** in **Settings** > **Chats** > **Swipe actions**. With White Noise open, hold your phone upright and tip the top edge away from you until the screen faces the other person. Hold it there for a moment. Go back to return to your chat.

## Switch or add profiles

In **Settings**, tap **Add profile** if this device has one profile, or **Switch profile** if it has more than one. **Switch profile** lets you pick another signed-in profile or add one. When adding a profile, tap **Sign in** to use a private key, Amber or a remote signer, or tap **Sign up** to create a new identity. See [Install and set up White Noise](/docs/get-started/install/android) for each step.

<figure><a href="/docs/android/add-profile.svg"><img src="/docs/android/add-profile.svg" alt="Add Profile choices for signing in or creating a new identity." loading="lazy" width="360" height="160" /></a><figcaption class="type-small">Adding another profile offers the same Sign In and Sign Up choices. Select the image to enlarge.</figcaption></figure>

If creating the identity or the Amber sign-in fails, start the step again. When Amber asks for approval, approve the request so sign-in can finish.

**Sign out** is at the bottom of **Settings** and under **Settings** > **Account** > **Profile keys**. Signing out keeps your groups, history and text drafts on this device; unsent voice messages are deleted. For keys, signing out, and what **Sign out & wipe** removes, see [Recover and back up your keys](/docs/using/recovery/android) and [Identity settings](/docs/settings/identity).

## Fix common problems

- If your profile fails to save, review each field and tap **Save** again. NIP-05 and Lightning addresses use the form name@example.com.
- If a Lightning address fails to resolve, correct the spelling. When White Noise reports a network problem, reconnect and save again.
- If an image upload or preparation fails, try again or choose another image.
- If a scanned code is rejected as something other than a White Noise profile, ask the person to show the code from their **Share & connect** screen.

## Related

- [Identity settings](/docs/settings/identity)
- [Contacts on Android](/docs/using/contacts/android)
- [Your profile on iOS](/docs/using/profiles/ios)

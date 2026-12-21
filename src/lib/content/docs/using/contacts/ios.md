# Contacts

On iOS you find people and start conversations from the chat list. Search or scan a profile QR code to reach people already on White Noise, and send an invitation to everyone else.

## Start a chat with someone

<figure><a href="/docs/ios/new-message.svg"><img src="/docs/ios/new-message.svg" alt="New Chat screen with New Group, Scan QR Code and a name or npub search field." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Search by name or npub at the bottom, or choose Scan QR Code. This example has no existing contacts. Select the image to enlarge.</figcaption></figure>

1. In the chat list, tap **New Message** to open the **New Chat** screen.
2. Search for the person, or tap **Scan QR Code** and scan their profile code, then select them.
3. If you already have a conversation with this person, White Noise asks which one to continue. Tap it, or tap **Start new conversation**.

Expected result: the conversation opens. When you search by Nostr address, a **Verified** badge marks an address White Noise has confirmed.

## Invite someone

On the **New Chat** screen, tap **Invite to White Noise**. Then tap **Share Invite** and choose how to send it.

## Start a group

1. On the **New Chat** screen, tap **New Group**.
2. Select people. They appear under **Selected**.
3. Tap **Continue** to open **Set Up Group**.

A group that starts with just you needs a name. Unnamed groups display their members' names instead, and you can add members after creating the group.

## Share someone's profile in a chat

**Choosing a person sends their profile right away.** The message holds their public name and npub, never a private nickname you gave them.

1. In a chat, tap **+** in the composer, then tap **User**.
2. Under **People**, pick someone, or search by name, npub or NIP-05 address.

Expected result: White Noise shows the message as a profile card that opens the profile when tapped. Other apps may show it as the name and npub in plain text.

## Help others find you

Tap the profile card at the top of **Settings** to open **Share & Connect**, where you can share your profile URL or picture, or show your QR code. See [Your profile on iOS](/docs/using/profiles/ios).

## Fix common problems

- If an address search comes up empty, check the spelling or ask the person to share their profile URL or QR code.
- If White Noise reports that it couldn't check an address, check your connection and tap **Retry**.
- If a chat fails to start, tap **Retry**.
- When a chat shows as unavailable, it may still be syncing. Wait a moment, then tap **Retry**.

If **QR Scanning Unavailable** appears, follow its explanation. For denied camera access, tap **Open Settings** and allow camera access for White Noise. For a busy or interrupted camera, close the other camera app or wait, then tap **Try Again**. Use White Noise full screen if requested. Device restrictions or a missing camera require another way to connect, such as a profile URL.

## Related

- [Your profile on iOS](/docs/using/profiles/ios)
- [Contacts on Android](/docs/using/contacts/android)

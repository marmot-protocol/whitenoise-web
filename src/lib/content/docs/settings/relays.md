# Relays

Relays let your profile publish information, receive chat invitations and deliver messages. Each profile has its own relay settings. Other people's apps read your published relay lists to find where to reach you, so if those lists are missing, people may be unable to invite you.

## Relay roles

| Role | Android label | iOS label | Purpose |
|---|---|---|---|
| Posting | Where I post (Profile) | Account Relays | Publishes your profile and connection information. Edits are published as your NIP-65 relay list. |
| Receiving | Where I receive (Inbox) | Inbox Relays | Where people send you chat and group invitations. Edits are published as your inbox relay list. |

The Android and iOS relay controls below require wss:// URLs. For Windows and Linux relay controls, see [Linux and Windows settings](/docs/settings/linux). For macOS, see [macOS settings](/docs/settings/macos#relays).

## Android

<figure><a href="/docs/android/relays.svg"><img src="/docs/android/relays.svg" alt="Relays screen with published Where I post and Where I receive lists outlined, five profile relays and Add relay." loading="lazy" width="1080" height="2160" /></a><figcaption class="type-small">Relay lists shows whether Where I post and Where I receive are published. Profile relays lists each relay this profile uses. Select the image to enlarge.</figcaption></figure>

Open **Settings > Account > Relays**. **Relay lists** shows whether your lists are published, and **Profile relays** lists each relay this profile uses. Tap a relay to open **Relay**, which shows its address and its **Use for** roles.

### Add a relay

1. Tap **Add relay**.
2. Enter a unique URL that starts with wss://.
3. Under **Use for**, choose at least one role, then save.

### Remove a relay

Open the relay and tap **Remove relay**, then confirm. This profile stops using the relay, and existing chats keep their relays. If it is the only relay for a role, **Remove relay** is unavailable and the screen asks you to add another relay for that role first.

### Relay lists

The status shows Published, Missing or Status unavailable. **Refresh published lists** checks the status again. **Publish missing lists** publishes the missing lists so people can find where to reach you. If publishing fails, your relay settings are kept.

A relay marked **Needs attention** was imported with an address that is not a secure wss:// address, or that cannot be used. Its role assignments were kept during import. Add a secure replacement or remove the imported relay.

An imported .onion relay is marked **Needs Tor**. White Noise does not connect through Tor, so it skips that relay. Editing the lists here republishes them without it.

### Invitation delivery

**Invitation delivery** checks the relays in your **Where I receive** list. **Check inbox relays** asks each one for your invitations, the way someone sending you one would, and changes nothing. Each relay then shows **Inbox verified**, **Inbox not verified** or **Refused your inbox**.

A warning appears when invitations may not reach you, for example **Only one inbox relay** or **Some inbox relays refused your inbox**. **Add backup inbox relay**, **Add an inbox relay** and **Remove from inbox list** change your inbox list to fix it, and nothing is published until you confirm. If a relay you remove from the inbox list is also in **Where I post**, it stays there.

### Restore defaults

> **Warning:** **Restore default relays** replaces this profile's relay list and role assignments with the defaults, and your custom relays are removed.

### Support chat

**Talk to the White Noise team** (under **Settings > Help & support**) needs a published receiving relay on the profile. If the support screen says **Profile relays need attention**, tap **Open relays**.

## iOS

The image shows an earlier local iOS Simulator build, not an App Store binary. See [iPhone capture details](/docs/compatibility#iphone).

<figure><a href="/docs/ios/relays.svg"><img src="/docs/ios/relays.svg" alt="iOS Relays screen showing Account Relays and Inbox Relays with Add Relay controls." loading="lazy" width="1206" height="2120" /></a><figcaption class="type-small">Account Relays and Inbox Relays have separate lists. These are this synthetic profile’s example addresses, not guaranteed defaults. Select the image to enlarge.</figcaption></figure>

Open **Settings > Relays**. An empty list shows No relays published.

1. In **Account Relays** or **Inbox Relays**, tap **Add Relay**.
2. Enter a relay URL that starts with wss://, then tap **Add**.

To remove a relay, swipe it left and delete it, or tap **Edit** and use the delete controls. Each list must keep at least one relay, so White Noise shows **Keep at least one relay.** if you try to remove the last one.

**Published Relay Lists** has expandable **NIP-65** and **Inbox** rows with the relays published in each list and a count. The footer says **All relay lists are published.**, or names the missing lists and asks you to add a relay to publish them. If the screen fails to load, tap **Retry**.

When you sign in, White Noise checks this profile's relay lists and can propose changes before you continue. A relay proposed for removal can show a reason such as “This relay requires payment.”, “This relay asks for a sign-in White Noise can’t give it.” or “This relay is no longer running.” When the check was incomplete, saving the proposal asks **Save Without a Full Check?**. **Save Anyway** publishes the change, and broken relays in it could stop others from finding you or reaching your inbox. If a relay limits the check, wait a moment and retry.

## Invitation keys

Invitation keys, also called key packages, are published to relays so others can add you to groups. See [Identity and keys](/docs/settings/identity) and Groups for [Android](/docs/using/groups/android), [iOS](/docs/using/groups/ios), [macOS](/docs/using/groups/macos) or [Windows and Linux](/docs/using/groups/linux).

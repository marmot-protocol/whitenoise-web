# Notifications

Control desktop alerts, sounds and message previews in White Noise for Windows and Linux.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux unless a section says otherwise. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

## Choose what appears on your desktop

> Desktop notifications are shown outside the encrypted conversation. Your desktop's notification center or lock screen may expose them. Turning off message previews hides the body text, not the notification title.

1. Open **Settings > Notifications**.
2. Under **Desktop alerts**, set **Desktop notifications** to turn message alerts on or off.
3. Set **Desktop alert sound** for notification audio.
4. Turn off **Message previews** to show **New message** in place of the message text.
5. Choose **Send test** beside **Send a test notification** to check the current sound and preview choices.

The sound, preview and test controls work only while **Desktop notifications** is on. Desktop notifications, sounds and previews all start on in a new installation; review them before using White Noise on a shared screen.

**Message tones** under **In-app sounds** is a separate switch for short tones when a message leaves, arrives or fails to send. Turn it off too if you want those app sounds silenced.

On Windows, an alert appears as a notification from a temporary White Noise icon in the notification area, and the alert sound is the Windows Asterisk system sound. On Linux, alerts go to your desktop's notification service.

<figure><a href="/docs/linux/notifications.svg"><img src="/docs/linux/notifications.svg" alt="Desktop notification, sound and message-preview switches with the Send test button, from an earlier release." loading="lazy" width="1110" height="442" /></a><figcaption class="type-small">Notification settings in an earlier release. The current release groups them under Desktop alerts and In-app sounds. Select the image to enlarge.</figcaption></figure>

## Mute one conversation

1. Right-click the conversation's row in the chat list.
2. Choose **Mute**.
3. To restore alerts later, right-click the row and choose **Unmute**.

Muting changes your local preference, not the group's membership or other people's settings. It is separate from turning off desktop notifications for the whole app.

The bell in a conversation's header opens its **Mentions** inbox; it is not the mute switch. Use the chat-list menu for Mute and Unmute.

## Understand when an alert is sent

An incoming message can notify when you are viewing another chat or the app is in the background. White Noise keeps quiet when its window has focus and you are already viewing that conversation.

Muted chats, your own messages and messages from people you blocked do not produce alerts. Edits, reactions, deletions and system rows are not new-message alerts. Connected accounts can receive messages in the background while you view a different account.

Desktop alerts require White Noise and its account connection to be running. **Lock now** closes its messaging runtime until you enter the vault password again. There is no push service that alerts you while the app is closed.

## If alerts or sounds are missing

1. Check that **Desktop notifications** is on, then choose **Send test**. On Linux, the app reports whether the notification service accepted the test. On Windows, it asks you to look for the test alert yourself.
2. Check your system's notification settings, Do Not Disturb or Focus mode, and audio output. These can hide or silence an alert even when White Noise requests one.
3. Check that the conversation is not muted.
4. For a live-message check, leave the conversation or move focus to another window. A message arriving in the focused, open conversation is deliberately quiet.
5. If the message itself has not arrived, check the connection and signer status as well as the notification switches.

If the problem continues, use [diagnostics and local logs](/docs/settings/linux/diagnostics). Remove message content and account details you do not want to disclose before sharing logs.

## Related

- [Linux and Windows settings](/docs/settings/linux)
- [Groups](/docs/using/groups/linux)
- [Privacy controls](/docs/using/privacy/linux)

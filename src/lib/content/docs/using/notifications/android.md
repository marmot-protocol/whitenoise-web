# Notifications

Choose what notifications show, how White Noise receives them in the background, and which sounds they use. Open **Settings**, then **Notifications**. The screen has a **Notification previews** choice and four links: **Notification profiles**, **Sounds & vibration**, **Delivery & battery** and **Android notification settings**.

## Allow notifications

1. Tap **Allow notifications**.
2. Accept the Android permission prompt.

White Noise may ask first with **Know when someone replies**, for example after you open a chat. Tap **Turn on notifications** to see the Android prompt. If you tap **Not now**, White Noise doesn't ask again by itself, and you can still tap **Allow notifications** later.

If you decline, White Noise shows **Notification permission denied**. The screen then shows **Notifications are off**. Tap it to open Android Settings, turn notifications on for White Noise, then return.

<figure><a href="/docs/android/notifications.svg"><img src="/docs/android/notifications.svg" alt="Notifications settings with the Name and message, Name only and Hidden preview choices outlined." loading="lazy" width="1080" height="1730" /></a><figcaption class="type-small">Shown from version 2026.11.17 (before Notification profiles was added): Notification previews control whether alerts include names and message text. Select the image to enlarge.</figcaption></figure>

## Choose what notifications show

Under **Notification previews**, pick one:

- **Name and message** shows the sender and the message text.
- **Name only** shows the sender and conversation, and hides the message text and reaction emoji.
- **Hidden** shows the White Noise name and a generic **New notification** line.

Until you accept a group invitation, only the invitation notifies you. It reads **Invitation to** and the group name, or **Open White Noise to view the invite** when the group has no name, and never names who invited you. Messages, reactions and admin changes in that group stay silent until you accept.

When Android hides sensitive notification content on the lock screen, White Noise notifications there show only the White Noise name and **New notification**.

The preview choice applies to every account on this device. If saving fails, a **Retry** row appears with the note **Changes may be lost after restarting.** Tap **Retry** until it disappears. Hold a notification setting to see a short explanation of it.

## Pictures in notifications

With **Name and message** or **Name only**, a notification can show the contact's or group's picture. It falls back to a letter badge when there is none. A photo message reads "sent a picture" under Name and message, and **New message** under Name only. With **Hidden**, a notification shows only the White Noise name and **New notification**.

## Notification profiles

A notification profile holds back notifications on a schedule or for a while. While a profile is on, only the chats, people and exceptions you choose can notify you on this device. Messages still arrive and show as unread, and muted chats stay muted. Profiles apply to every account on this device.

Open **Settings > Notifications > Notification profiles**. White Noise starts you with **Sleep**, **Work** and **Focus**. The Sleep and Work schedules stay off until you turn them on. Tap a profile to change it, or tap **Create profile** to add one. You can have up to 10.

In a profile:

- **Profile name** and an emoji (**Choose emoji**) name the profile.
- Under **Schedule**, turn on **Turn on automatically**, then set **Starts**, **Ends** and **Days**. An end time earlier than the start time ends the next day.
- Under **Allowed notifications**, choose **Allowed chats** and **Allowed people**. Allowed people can notify you in any chat. Chats and people are chosen for the account you're signed in to, so switch accounts to choose them for another account.
- **Allow all direct messages**, **Notify for mentions**, **Let repeated messages through** and **Allow invites and group changes** add exceptions. With **Let repeated messages through**, a second message from the same person within 3 minutes notifies you.

Tap **Save** to keep your changes. **Delete profile** removes the profile with its schedule and allowed chats.

### Turn a profile on or off

On the **Notification profiles** screen, tap the **Notification profiles** button at the top. Choose a profile and how long it stays on: **For 1 hour**, **Until I turn it off**, or until its scheduled end if it has a schedule. While a profile is on, the same screen offers **Turn off** followed by the profile's name.

Under **Quick access**:

- **Show in chat list** adds a button to the chat list that opens the same choices.
- **Add to Quick Settings** adds the **Notification profile** tile to Android's Quick Settings panel. The tile turns a profile on until you turn it off. If the option isn't shown, add the tile from the Quick Settings edit screen.

While a profile is on, the chat list shows a notice such as "Only allowed chats notify you." Tap it to change or turn off the profile. A profile you turn on yourself takes priority over a schedule. If you turn a profile off during its scheduled time, it stays off until that time ends.

## Reply from a notification

A message notification offers **Reply** and **Mark as read**. **Reply** can also offer your quick reactions. If your phone or White Noise is locked, White Noise asks you to try again once it's open. A reply that contains a private key isn't sent, so open the chat to review it.

## Choose a delivery method

Open **Delivery & battery**. Under **Delivery**, pick one:

- **Push notifications** uses Google servers (Firebase Cloud Messaging) to briefly wake White Noise, which then checks securely for messages.
- **Local notifications** keeps a persistent connection while notifications are on and creates them on this device.

Push can be unavailable. The screen then shows why: **Unavailable: this build has no push server configured.**, **Requires compatible Google Play services.** or **Unavailable: Firebase isn't configured or failed to start.** Use **Local notifications** in those cases. The **Delivery & battery** row on the main screen shows the active method as **Push** or **Local**.

## Check Android controls

Under **Android controls**, **Delivery & battery** shows:

- **Notification permission**: **Allowed** or **Blocked**. Alerts appear only while it is allowed.
- **Battery policy**: **Optimized**, **Unrestricted**, **Restricted** or **Unavailable**. Battery policy may delay delivery in either mode.

Tap an item to open the matching Android settings. If White Noise reports **Couldn't open notification settings**, open Android Settings and find White Noise yourself. The values refresh when you return.

## Sounds and vibration

Open **Sounds & vibration**. Android sets sound, vibration and importance for each notification category, so tap a category to open its Android settings. The categories are Direct messages, Group messages, Mentions, Reactions, Agent replies, Agent completions, Invites, Group membership changes, App updates, Sign-in to review and Account security. Android also lets you set a sound for one conversation or person.

Under **White Noise sounds**:

- **White Noise Ding** and **White Noise Pulse**: tap one to hear it, and tap again to stop. Previewing follows notification volume, Silent and Do Not Disturb, and changes no alert.
- **Add to Android sounds** adds both tones to Android's sound picker. Then open a category and choose **Sound**. Some devices list them under My Sounds. Adding does not change any alert. Conversations and people with their own sound keep it.

### Quiet during podcasts

**Quiet during podcasts** is off by default, and White Noise keeps a choice you already made. When you turn it on, messages arrive silently while a podcast or audiobook plays, so it is not interrupted. Mentions still alert.

## Related

- [Media and downloads on Android](/docs/using/media/android)
- [Notifications on iOS](/docs/using/notifications/ios)

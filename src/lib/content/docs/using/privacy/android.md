# Privacy and security settings

These controls limit what other people and apps can see on your phone. Open Settings, then **Privacy & security**.

## Device protection

<figure><a href="/docs/android/privacy.svg"><img src="/docs/android/privacy.svg" alt="Privacy &amp; Security settings with device protection, blocked users and default disappearing messages." loading="lazy" width="1080" height="1870" /></a><figcaption class="type-small">Shown from version 2026.11.17: Device protection covers screen security, the incognito keyboard and device authentication; version 2026.12.18 adds Wipe when unlinked and hides Blocked users when empty. Select the image to enlarge.</figcaption></figure>

- **Screen security** blocks screenshots and hides White Noise from the preview in Android’s recent apps list. Turn it off if you want to allow screenshots. This is a device setting.
- **Incognito keyboard** asks your keyboard to skip learning from what you type in White Noise. Keyboards may ignore this request, so treat it as best effort. This is a device setting.
- **Wipe when unlinked** is off by default. When it is on and another of your devices unlinks this one, White Noise deletes that account’s chats, media and keys from this device as soon as this device learns of the unlink. A phone that is off or offline keeps them until it next connects. Accounts that were unlinked before you turned it on stay as they are. If the deletion doesn’t finish, the account stays here for you to remove. This is a device setting.
- **Require device authentication** asks for your device screen lock when you return to White Noise after the **Auto-lock** period has passed.
- **Auto-lock** sets how long White Noise can stay in the background before it asks again: **Immediately**, **After 1 minute**, **After 5 minutes** or **After 15 minutes**; the option appears once device authentication is on.

### Turn on device authentication

1. Under **Device protection**, find **Require device authentication**.
2. If it says **Set a device screen lock first**, tap **Open Android security settings**, set a screen lock, and come back to White Noise.
3. Turn the setting on, then choose an **Auto-lock** period that suits you.

Expected result: once you’ve been away longer than the Auto-lock period, White Noise asks for your screen lock on return. A quick switch within that period may open the app without a prompt.

Turning device authentication off, or choosing a longer **Auto-lock** period, asks for your screen lock first. After your phone restarts, White Noise asks for your screen lock whatever the **Auto-lock** period. While device authentication is on, White Noise is also hidden from the recent apps preview, even with **Screen security** off. If you remove your phone’s screen lock, White Noise can’t ask for it and opens without a prompt until you set one again.

## Blocked users

Blocking stops a person from messaging you directly. Shared groups keep working, and group history stays on this device.

You block someone from their profile. The **Blocked users** row appears once you have blocked someone and shows how many people you blocked.

1. Under **Blocked users**, tap **Blocked users**.
2. Tap **Unblock** next to the person.

Sometimes White Noise saves your request before it can confirm it; repeating the same action finishes it. When the block list is unavailable, try again later. A failed change can be retried.

## Trusted people

To limit automatic media downloads to people you choose, open **Settings > Data & storage**, set **Automatic downloads from** to **Trusted people only** and add people in **Manage trusted people**. The list is private to this profile, stays on this device and is never published. An empty list blocks automatic downloads from everyone, and trusting someone doesn’t verify who they are. See [Downloads and media](/docs/settings/android#downloads-and-media).

## Default disappearing messages

Under **Message privacy**, **Default disappearing messages** sets how long messages remain in chats and groups this profile starts. It applies to new conversations only, and you can change each conversation later.

> **Warning:** Disappearing messages limit how long messages stay in White Noise. Recipients can still keep copies, for example with screenshots or another camera, and expiry leaves anything already saved untouched.

## Diagnostics

Sharing is off until you choose it. Open **Privacy & security** and, under the **Diagnostics** heading, tap **Diagnostics & improvements**. The row summary shows On, Usage, Logs, or Off. Both switches cover all profiles on this device.

- **Share usage and telemetry** shares feature use and app performance, with a temporary session ID and an installation ID you can reset. It never includes account or group IDs.
- **Share group diagnostic logs** uploads technical logs about groups to the White Noise audit collector, run by the Internet Privacy Foundation. Turning it on may also upload logs already stored on this device. Logs can include group and message IDs, relay addresses, timestamps, pseudonymous account references, an installation ID, device model and app version. They never include message contents or private keys.

The servers delete group logs after 30 days, telemetry after 90 days and analytics after 180 days.

Turning a switch off stops new recording and uploads, though one already in progress may finish. It does not delete logs already on this device or on the servers. To remove the copies on this device, tap **Clear diagnostic logs** under **Stored diagnostic logs**, then confirm with **Clear logs**. This permanently deletes every profile’s diagnostic logs from the device and leaves your sharing choices unchanged.

On a new install, White Noise keeps diagnostic logs on this device without uploading them until you answer **Help us fix bugs faster** in the chat list, for up to a day. See [When White Noise first asks](/docs/settings/android/diagnostics#when-white-noise-first-asks).

## Related

- [Back up and recover your account](/docs/using/recovery/android)

# Linked devices

Link a phone or another device to use the same White Noise account on both. Messages you send from a linked device appear as yours across your linked devices. To see the list, open **Settings** > **Account** > **Devices**.

## Link a new device

A linked device can send messages as you and may receive your chat history. Start linking only when you have both devices with you. If someone asks you to compare emoji over a call or send a screenshot of them, decline the request.

1. Sign in to the same White Noise account on the new device. Choose **Link this device** when asked, or open **Settings** > **Account** > **Devices** on that device and choose it there. If you use an external signer, respond to its approval prompt.
2. Keep White Noise open on both devices. On the device you already use, tap **Review** when the link request appears. Confirm **The new device is with me** and confirm with your screen lock if asked.
3. Compare the emoji on both screens. If the emoji and their order match, tap **They match** on the new device. If they differ, cancel the request on either device and start again.
4. On the device you already use, review **Device name**, **Add to all my chats** and **Bring chat history**, then tap **Link device**. Approve in your signer if asked. Keep both apps open until linking finishes.

**Add to all my chats** lets your devices add this one to the chats your account already belongs to. With **Bring chat history** on, they try to send earlier messages in those chats too.

## Check which chats sync

Some chats take time to appear. If the chat list shows a notice about missing older chats, tap **Why?** to see how sync works. **Chats not syncing** under **Devices** shows chats that are still waiting. Older chats can add linked devices after every member updates to a compatible version. The setting turns on automatically when the chat is ready. An admin can also open chat details, tap **Linked devices** and choose **Allow linked devices**. Once enabled, that gives every member's own linked devices permission to join without an admin.

Open a device in **Settings** > **Account** > **Devices** to see when your other devices last saw it active and to change whether it joins chats or receives history. Turning off automatic joining leaves the device in the chats it already joined. History changes apply to future joins.

## Review a sign-in

Open **Sign-ins to review** under **Settings** > **Account** > **Devices**, or tap **Review** on a sign-in alert. Use **Check for sign-ins** to refresh the list.

If you recognize the device, you can link it while you have it in hand or choose **Mine, don’t link**. For a sign-in you did not make, choose **This wasn’t me** or **I don’t recognize this**, depending on the prompt. That records your answer and shows a security warning. The other device can stay signed in because it may still have the private key.

Remove any linked device you do not recognize. If you use a signer, review its connected apps and revoke access for ones you do not recognize. If someone may have copied your private key, move to a new account and tell your contacts to add it. See [Profile keys](/docs/settings/identity).

## Remove a device

Under **Settings** > **Account** > **Devices**, select the device, then choose **Remove device**. White Noise unlinks the device and signs the account out there. If **Wipe when unlinked** is enabled on that device, it deletes that account's chats, media and keys as soon as it learns of the unlink. Your other devices try to remove it from chats. If the list still shows chats that include the removed device, ask their admins to remove it.

If the device is lost or stolen, whoever has it may still have a copy of your private key.

## When this device is unlinked

If you see **This device was unlinked**, remove the affected account from this device before signing in and linking again. Removing it deletes this account's chats and data on this device. Your other devices keep their copies.

With **Wipe when unlinked** enabled under **Settings** > **Privacy & security**, this device starts deleting that account's data when it learns it has been unlinked. An offline device receives the change when it reconnects. If cleanup is incomplete, the account remains listed so you can finish removing it.

If **Devices** says this device can no longer keep up, note that repairing removes the current link and the old link cannot be restored, even if you cancel; your local chats, messages, drafts and settings stay on this device. Choose **Repair this device's link**, then follow the prompts to link again.

## Related

- [Back up and recover your account](/docs/using/recovery/android)
- [Privacy and security settings](/docs/using/privacy/android)
- [Android settings](/docs/settings/android)

# Send a message

Both people need White Noise or another compatible Marmot client, with a connected account and published invitation keys. A Nostr public key, beginning with `npub`, identifies the person; a Nostr profile alone does not mean they are ready to receive encrypted chat invitations.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

## Check your setup

Until you start your first chat, Chats shows a short checklist. Check **Connect to relays** and **Publish your key package** first. Use **Check now** to retry relays, **Check for a key package** to look for an existing one, then **Publish** if none is published. A completed key-package row says **Key package published**.

Keep a remote signer open and approve requests there if your account uses one. A disconnected signer can delay operations even when relays are connected.

<a id="start-with-a-nostr-address-instead"></a>

## Start a direct chat

1. Choose **New chat** from Chats or the checklist.
2. In **Search by name or Nostr address, or paste a public key...**, type a contact's name, a Nostr address such as `name@example.com`, or paste their `npub`.
3. Select the person. A pasted key or found address shows **Start chat**, or **Open chat** if you already have a chat with them. White Noise creates and opens the conversation.

If the search says **This key has a typo.**, compare each character with the original key. You can also open a person's contact page and choose **Start chat**. See [Contacts](/docs/using/contacts/linux) for saving people.

Confirm a public key through a channel you trust before you start a chat with it. Anyone can publish a profile with a familiar name and picture.

## Start a group instead

1. In **New chat**, choose **New group**.
2. Enter a **Group name**. A photo, **Description** and **Disappearing messages** are optional.
3. Under **Members**, search for contacts or paste one or more public keys and choose **Add**. For a Nostr address, choose **Look up** and check the person it finds.
4. Choose **Create group**.

A group needs at least one member besides you. See [Groups](/docs/using/groups/linux) for managing it.

If creation fails because the person has no invitation key, ask them to open their compatible client, connect to relays, and publish a key package.

## Send your first message

1. Open the conversation. An empty chat says **No messages yet**.
2. Type in **Send a message...**.
3. Press **Enter** to send. Use **Shift+Enter** for a new line.

Expected result: your text appears in the conversation. A local send result does not prove the other person has received or read it. Messages written offline wait in this device's send queue until it reconnects. Deleting the vault or removing the account does not fix a connection problem and discards messages that are still waiting.

If you see **You can't send messages to someone you blocked.**, check the person's identity and choose **Unblock** only if you want to resume direct messaging. For other failures, keep the error details and see [Delivery problems](/docs/troubleshooting/delivery) and [diagnostics](/docs/settings/linux/diagnostics).

<figure><a href="/docs/linux/composer.svg"><img src="/docs/linux/composer.svg" alt="Message composer containing the fictional draft The squirrels borrowed the meeting agenda, with attachment and microphone controls." loading="lazy" width="692" height="107" /></a><figcaption class="type-small">A fictional draft in the composer from an earlier release. The paperclip adds attachments; the microphone starts recording. Nothing was sent. Select the image to enlarge.</figcaption></figure>

## Respond to an invitation

A pending conversation shows **You were invited to this chat.** or **You were invited to this group.** Choose **Accept** to join or **Decline** to turn it down. Declining removes the chat from your list, and joining later needs a new invitation. Read the invitation before accepting; do not use account removal as a way to decline it.

To share your own address, open **Settings > Account & devices**, then use **Copy** beside **Public key (npub)**. Share the npub, never your secret `nsec` key or a backup password.

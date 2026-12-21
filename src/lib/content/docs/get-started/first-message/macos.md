# Send a message

Both people need White Noise, or another compatible Marmot client, set up and connected. A Nostr public key (an address starting with `npub`) identifies the person. Their app also needs to publish invitation keys so you can start a chat. If that fails, see [Invitation problems](/docs/troubleshooting/invitations).

Text follows the [reviewed macOS source](/docs/compatibility#macos).

## Start a chat

1. Choose **File > New Chat…** or press Command-N. You can also click the **New chat** button above the chat list.
2. In **Name or npub**, type a name, or paste a Nostr address (such as name@example.com), an npub or a profile link.
3. Choose the person. People you follow appear under **Contacts**; others White Noise finds appear under **People**.

While White Noise looks the person up, the pane shows **Searching your network...**. If it shows **No matches**, confirm the address with the person. If it shows **Search couldn't be completed.**, check your connection and click **Retry**.

If you already have a chat with that person, White Noise shows **Conversations with** their name. Choose a conversation to continue, or click **Start New Conversation**.

<figure><a href="/docs/macos/new-chat.svg"><img src="/docs/macos/new-chat.svg" alt="New Chat search panel in White Noise for macOS showing a contact lookup result for a synthetic profile." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Paste an npub or type a name in New Chat to find someone. Select the image to enlarge.</figcaption></figure>

## Send your first message

1. Type in the **Message** field at the bottom of the conversation.
2. Press Return to send. Press Shift-Return to start a new line instead.

**Expected result:** your text appears in the chat. Its status reports progress on this Mac only, and the recipient may still be offline or yet to read it.

<figure><a href="/docs/macos/conversation.svg"><img src="/docs/macos/conversation.svg" alt="White Noise for macOS showing a synthetic group conversation with fictional messages and the message composer." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">A synthetic group conversation showing sent messages and the composer bar. Select the image to enlarge.</figcaption></figure>

If a message shows **Not delivered**, click **Retry**. See [Delivery problems](/docs/troubleshooting/delivery) if messages keep failing.

If the conversation shows **You blocked this user**, you can't send there until you unblock them. See [Contacts](/docs/using/contacts/macos#block-someone).

## Invite someone new

If the person you choose isn't on White Noise yet, a notice says so and offers **Invite**. Click it and choose how to share an invitation to download the app.

## Accept or decline an invitation

When someone invites you, the chat appears in your list marked **Invite pending**, and the conversation says **Someone invited you to a secure chat.** Click **Accept** to join, or **Decline** to turn it down. If you decline, the chat is removed from your chat list. To see only invitations, choose **Invites** from the chat list filter.

See [Invitation problems](/docs/troubleshooting/invitations) for more help.

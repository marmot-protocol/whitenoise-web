# Groups

How to create and run group chats in White Noise for Windows and Linux.

Text follows release `v2026.11.27-build.2` (see [compatibility](/docs/compatibility#linux-and-windows)) and applies on Windows and Linux. Screenshots show the Linux app at `v2026.10.6-build.1` with synthetic offline data. Cross-client messaging and full recovery have not been verified.

## Create a group

1. In Chats, open **New chat**, then choose **New group**.
2. Enter a **Group name**.
3. Optionally choose **Choose image** or **Create from emoji** for the group photo. **Remove** clears a photo you selected during setup.
4. Under **Members**, search your contacts or paste one or more public keys, then choose **Add**. For a Nostr address, choose **Look up** and check the person it finds.
5. Optionally add a **Description** and choose a **Disappearing messages** timer.
6. Choose **Create group**.

**Create group** stays unavailable until the group has a name and at least one other member. After creation, use **Members** to invite more people.

## Accept an invitation

Open the pending conversation and review who invited you before clicking **Accept**. To reject it, click **Decline** and confirm. Declining removes the chat from your list; joining later needs another invitation.

## Open group settings or members

Click the conversation name or avatar, or the header's settings control, to open **Group settings**. The separate **Members** control opens the member list. **Group relays** in Group settings shows the relays the group uses.

Members can view the group's name, description, photo, and disappearing-message timer. Only admins see the controls for changing group details and managing members and admin rights.

<figure><a href="/docs/linux/group-settings.svg"><img src="/docs/linux/group-settings.svg" alt="Group settings for the fictional Acorn expedition group, showing its photo, description and Rename control." loading="lazy" width="700" height="610" /></a><figcaption class="type-small">Group settings in an earlier release, for a fictional one-member group. Invitation delivery was not tested. Select the image to enlarge.</figcaption></figure>

## Edit group details

As an admin, open Group settings:

- Enter a new **Group name** and click **Rename**.
- Click **Edit** by the description, change it, then click **Save**. **Cancel** keeps the current description.
- Click **Change photo**, then **From file** or **From emoji**.

These changes are shared with the group. If a photo fails to decode, try a PNG or JPEG.

**Search images** is another photo option. Using web image search contacts an outside search service and image hosts; use a local file if you do not want those requests.

## Invite and manage members

1. Open **Members**.
2. As an admin, enter an `npub`, hex public key, `name@domain`, or `.bit` address under **Add member**.
3. Use **Look up** when requested, then **Invite**.

For an existing member, open their **...** menu. Admins can choose **Promote**, **Demote**, or **Remove**, then review the confirmation. Promoting gives the person permission to add and remove members and change group details. Demoting leaves them in the group as a regular member.

> Removing a member cuts off access to new group messages. It cannot erase messages, files, exports, or screenshots they already kept.

On your own admin row, **Step down** removes your admin rights while keeping you in the group. Another admin must grant those rights back.

Members can use **Nickname** on another person's row without admin rights. Enter the nickname and press Enter. This changes a local label, not the person's public name or the group's membership.

## Set disappearing messages

> Changing the timer affects messages already in the chat as well as new messages. It applies to everyone. A timer cannot remove copies someone saved, exported, forwarded, or captured.

As an admin, open Group settings and choose **Off**, **1h**, **1d**, **1w**, or **4w** under **Disappearing messages**. Review the prompt and click **Change timer** to apply it. Non-admins see the current timer without controls to change it.

## Mute, archive or leave

To mute a conversation, right-click its row in the chat list and choose **Mute**. **Unmute** turns alerts back on. This is separate from the global [notification settings](/docs/using/notifications/linux).

**Archive** in the same menu hides the conversation from the main chat list without leaving it. All-chats search can still find locally stored messages from archived chats.

> Leaving stops new messages for you. You need a new invitation to rejoin. If another person needs to manage the group, promote them before leaving or stepping down.

Open Group settings, click **Leave group**, read **Leave this group?**, and confirm **Leave**.

> **Before deleting a group:** If you are the only member left, Group settings shows **Delete group** in place of **Leave group**. Deleting removes the conversation and its messages from this device and cannot be undone. Export anything you want to keep first.

To delete it, choose **Delete group**, read **Delete this group?**, then choose **Delete**.

## Save a transcript

Group settings includes **Export chat** with **HTML** and **Markdown** options. These produce readable files from the loaded history, not a restorable account backup. Read the export warning and steps in [Messages](/docs/using/messages/linux#export-a-conversation).

## Related

- [Messages](/docs/using/messages/linux)
- [Contacts](/docs/using/contacts/linux)
- [Notifications](/docs/using/notifications/linux)

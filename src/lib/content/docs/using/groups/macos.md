# Groups

A group is an encrypted chat with several members. Everyone you add must already use White Noise, or another compatible Marmot client.

Text follows the [reviewed macOS source](/docs/compatibility#macos).

## Create a group

1. Choose **File > New Chat…** or press Command-N, then click **New Group**.
2. Choose the members, then click **Continue**.
3. Under **Set Up Group**, enter a **Group name (required)**. Optionally set **Disappearing messages**.
4. Click **Create**.

If someone you chose isn't on White Noise yet, White Noise says they won't be added to this group and offers **Invite**. Invite them, then add them once they're set up.

Expected result: the group opens and White Noise sends invitations to the people you chose.

<figure><a href="/docs/macos/new-group.svg"><img src="/docs/macos/new-group.svg" alt="Set Up Group panel in White Noise for macOS with group name, Disappearing messages selector, selected member and Create button." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Set Up Group with a group name, disappearing-message timer and a selected synthetic member. Select the image to enlarge.</figcaption></figure>

## Open group info

Select the group, then choose **View > Show Inspector** or press Control-Command-I. You can also choose **Conversation > Show Chat Info**. The info pane shows the group name and description, quick actions, members and status.

The quick actions are:

- **Mute**, with a duration.
- **Disappearing**, which sets a timer for new messages: **Off**, a fixed length, or **Custom…**. If someone stays offline from the time a message is sent until its timer runs out, they may miss it.
- **Archive**, which hides the group from the active chat list. Use the **Archived** filter to find it again.
- **Edit**, which appears if you're allowed to change the group's details.

<figure><a href="/docs/macos/group-info.svg"><img src="/docs/macos/group-info.svg" alt="Group info inspector in White Noise for macOS showing quick actions, Quantum-Safe status, View Shared Media, Members and Reports." loading="lazy" width="1040" height="700" /></a><figcaption class="type-small">Group info shows quick actions, encryption status, View Shared Media, Members and Reports. Select the image to enlarge.</figcaption></figure>

## Edit the name, description or picture

1. In group info, click **Edit**.
2. Under **Edit Group Info**, change the **Group name**, the **Description** or the picture.
3. Click **Save**.

Everyone in the group will see this name and description. Leave the description blank to remove it.

## Manage members

- To add people, click **Add Members…** under **Members**, choose them with **Name or npub**, then click **Invite**.
- To find someone in a large group, use **Search members**, or click **See all** to show every member.
- Click a member to open their info. Admins also see **Make Admin**, **Remove Admin** and **Remove from Group…** there.

## Step down or leave

**Step Down as Admin…** keeps you in the group, but another admin will need to restore your admin status. Make another member an admin first.

**Leave Group…** stops this account receiving the group's messages. If you're the only admin, White Noise asks you to **Choose a new admin** and then click **Make Admin & Leave**. After you leave, you can keep reading the history, but new messages can't be sent.

## End a group

> **Warning:** **End Group…** removes everyone and permanently disbands the group. No one will be able to send new messages. This can't be undone.

Admins find **End Group…** at the bottom of group info.

## Remove a group from this Mac

After a group has ended, group info offers **Remove From This Device…**, which deletes the group's local history from this Mac.

Admins also see **Delete Local Group…**. It erases the group's history and state on this Mac. You won't leave the group or end it for other members, and you'll need a new invitation to rejoin on this Mac.

## Reports

When someone reports a message in a group, the report is shared inside the group, and group members can read it; see [Messages](/docs/using/messages/macos#report-a-message). Admins review reports under **Reports** in group info, and **Dismiss Report** removes one from the list.

## Related

- [Messages](/docs/using/messages/macos)
- [Contacts](/docs/using/contacts/macos)
- [Invitation problems](/docs/troubleshooting/invitations)

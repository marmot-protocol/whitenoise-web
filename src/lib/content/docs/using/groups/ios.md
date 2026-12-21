# Groups

Groups let you chat with several people together.

## Create a group

<figure><a href="/docs/ios/new-group.svg"><img src="/docs/ios/new-group.svg" alt="New Group member picker with no people yet, search field and Continue." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Choose people before Continue. This synthetic profile has no contacts, so the picker is empty. Select the image to enlarge.</figcaption></figure>

1. In the chat list, tap **New Message**, then **New Group**.
2. Choose the people you want, then tap **Continue**. Your picks appear under **Selected**.
3. On **Set Up Group**, you can add a group photo, a name and a description, and set **Disappearing messages**. The photo and description are optional. A name is required when you start alone; with members selected, an unnamed group shows its members instead.
4. Tap **Create**.

If White Noise can't invite someone, for example because they haven't set up White Noise, or their app needs an update, the group is still created for the others and a **Couldn't add** warning names the people it left out. If none of the people you chose can be added, no group is created and **Couldn't create chat** explains why.

Expected result: the new group appears in your chats. Tap it to open it. A group with only you shows **Only you are here**; tap **Add members** to invite people. Tap **Retry** when the chat fails to start. **Chat unavailable** may mean the chat is still syncing, so wait a moment and tap **Retry**.

<figure><a href="/docs/ios/group-setup.svg"><img src="/docs/ios/group-setup.svg" alt="Set Up Group with empty name and description, disappearing messages off and Create disabled." loading="lazy" width="1206" height="2340" /></a><figcaption class="type-small">Set Up Group is an unfinished form here. A group started alone needs a name; no group was created during capture. Select the image to enlarge.</figcaption></figure>

## Open group info

Open the conversation and tap its header. **Group Info** shows **Group · N members** and quick actions for **Mute**, **Disappearing** and **Search**. Below them are the chat's [encryption status](#quantum-safe-encryption) and its [linked devices](#linked-devices-in-a-chat) status. Non-admins see **Only admins can add or manage members.**

<figure><a href="/docs/ios/group-info.svg"><img src="/docs/ios/group-info.svg" alt="Group Info for the fictional Acorn Council group showing Mute, Disappearing, Search, Quantum-Safe status and Settings." loading="lazy" width="1206" height="2380" /></a><figcaption class="type-small">Group Info for the fictional one-member Acorn Council group, showing quick actions, Quantum-Safe status and chat settings. Select the image to enlarge.</figcaption></figure>

**Shared Media** previews recent photos and videos; tap **View Shared Media** for everything. If the chat has no photos or videos, the row may show a count such as **3 files**, **2 links** or **4 voice messages** instead. The section is hidden when nothing has been shared.

With **Developer Tools** on, Group Info also offers **Chat Developer Tools**. Its **Copy Member List** copies each member's npub, names and admin status to the clipboard as CSV.

## Edit group details

Only admins can edit, and everyone in the group sees the name and description.

1. Tap **Edit**, or tap **Add Description**.
2. In **Edit Group Info**, change the name or description. Leave the description blank to remove it.
3. Tap **Save**.

To change the picture, tap the group photo. If an update fails, check your connection and try again.

## Manage members and admins

> Removed members lose access to new messages. Removal can't erase messages they already received.

> Invited admins can manage members, edit group info and change group settings.

- **Add:** tap **Add People**, select people, then tap **Next**. On **Review Invite**, set each person's **Role** to **Member** or **Admin**, then tap **Invite**. Swipe a person and tap **Remove** to drop them from the list.
- **Remove:** open a member's actions and choose **Remove**.
- **Change roles:** in the same actions, choose **Make Admin** or **Remove Admin**.
- **Step down:** tap **Step Down as Admin**. If you're the only admin, make someone else admin first.
- **From a profile:** under **Groups in Common**, tap **Add to Group**. It lists groups you administer that the person has yet to join. Pick a group, choose a **Role**, then tap **Invite**.

Admins are labeled **Admin** and listed first. If an action fails, check your connection and retry it. When you start a second chat with someone through **Start new conversation**, both of you are admins of it.

If the chat is still syncing, or the group's last change hasn't reached all of its relays, White Noise warns you before you change the group or invite people. The alert reads **This chat may be out of date** or **Last group change not delivered**. Tap **Wait** and try again later. If you tap **Continue anyway**, the change can split the group, or some members may not be able to follow it.

## View group relays

In the conversation details, open **Relays** to see the servers used by this conversation. The list is read-only. Changing your account relay list does not change an existing group's routing.

<figure><a href="/docs/ios/group-relays.svg"><img src="/docs/ios/group-relays.svg" alt="Group Relays list showing the read-only relays used by the fictional Acorn Council group." loading="lazy" width="1206" height="860" /></a><figcaption class="type-small">Read-only Relays screen for the fictional Acorn Council group. Select the image to enlarge.</figcaption></figure>

## Review group reports

Active group admins can open **Moderation** from Group Info. Each entry shows the report and the message when it is available. Tap **Dismiss** to close the report without deleting the message, or **Delete** to review the **Delete Message** confirmation.

> Deletion affects members using compatible clients. Older clients may retain the message, and saved copies remain outside your control.

Tap **Retry** if the list fails to load, or **Load more** to see more reports. **Saved; delivery confirmation is pending.** means the action is still waiting for confirmation.

<figure><a href="/docs/ios/group-moderation.svg"><img src="/docs/ios/group-moderation.svg" alt="Group Moderation screen showing No reports to review." loading="lazy" width="1206" height="660" /></a><figcaption class="type-small">Moderation for group admins when there are no pending reports. Select the image to enlarge.</figcaption></figure>

## Notifications and disappearing messages

Tap **Notifications**. Under **Notify me about**, choose **All messages**, **Only mentions**, or **Nothing**. Tap **Mute** to silence the chat and **Unmute** to restore it. Tap **Retry** when settings fail to load.

> Admins set the disappearing timer for everyone, and expired messages are permanently removed. The timer can't stop saved copies or screenshots.

1. Tap **Disappearing messages**.
2. Choose a preset or **Custom**, then tap **Save**.
3. Tap **Set Timer** to confirm.

Non-admins see the current timer as read-only, with a lock and **Only admins can change this.**

## Leave or remove a group

> Leaving stops new messages. History stays on this device until you delete it.

- **Leave:** in Group Info, tap **Leave Group**, then confirm with **Leave** at **Leave this group?** If you're the only admin, leaving is blocked until you make another member an admin; if a leave is already stuck for that reason, tap **Cancel Leaving**. If you're the only member left, Group Info suggests **End Group** and then **Delete Local Copy**, or **Archive** when you can't end the group. In the chat list, you can also choose **Leave Chat**. The row then shows **Left chat**, or **Removed from chat** if someone removed you. **Filter** finds these chats.
- **Archive:** tap **Archive**. It hides the chat from your main list and doesn't notify anyone.

> Deleting permanently removes the chat and its messages from this device. Signing in again won't restore them.

- **Delete:** after you have left, were removed, or the group has ended, Group Info offers **Delete Local Copy**; it doesn't send a leave request. In the chat list, choose **Delete Chat**. To delete several, tap **Select chat** and choose **Delete Chats**.

> Ending a group removes everyone permanently. No one can send messages or make changes afterward.

- **End (admins):** tap **End Group** and confirm at **End this group?** **Ending group…** shows while it processes, then **Group ended**. The chat shows **You ended the group**, and other members see that you ended it.

**End Group** stays unavailable while some members run an older White Noise, for example with **2 members must update White Noise before you can end this group.** **Waiting on:** names them. If **One of your devices needs to update White Noise.** appears, update White Noise on your other device first.

## Quantum-safe encryption

Group Info, and Chat Info in a direct chat, show the chat's encryption status:

- **Quantum-Safe**: the chat uses quantum-safe encryption, or was upgraded to it.
- **Standard encryption**: the chat hasn't been upgraded yet. It upgrades automatically once everyone updates White Noise.
- **Upgrading to quantum-safe…**: the chat is waiting for the updated chat to arrive.
- **Upgraded to quantum-safe encryption**: this chat was replaced by an upgraded chat, or the updated chat didn't arrive.

After an upgrade, the timeline shows **This chat was upgraded to quantum-safe encryption**. The older chat becomes read-only: **This chat was upgraded to quantum-safe encryption. New messages are disabled here.** If the updated chat doesn't arrive, the conversation shows **Upgraded chat didn’t arrive** and your saved history stays read-only. Tap **Dismiss** to hide the notice.

### Security key warnings

When a contact's quantum-safe key is missing or has changed, the chat and the contact's profile show **Name’s quantum-safe key is missing** or **Name’s security key changed**. A changed key can mean someone else has their key, or that they reset their device. Invitations from or to that contact are paused until you confirm.

> Confirm only after you have checked with the contact through another channel you trust.

1. Ask the contact whether they reset their device or lost their key.
2. Tap **Confirm Without Key** or **Confirm New Key**, then confirm.

Tap **Dismiss** to close the warning instead. If **Couldn’t update key alert** appears, try again.

## Linked devices in a chat

When you link another device in [Settings > Devices](/docs/settings/ios#devices), it can join only the chats where linked devices are turned on. Group Info shows each chat's status under **Linked Devices**:

- **On**: members can add their other devices to this chat.
- **Turning On Automatically**: everyone's app is ready, and linked devices will turn on soon.
- **Waiting on App Updates**: some members need to update White Noise.
- **A Device Needs to Rejoin**: a device must leave the chat and be added again.
- **Device Limit Reached**: a member has too many devices in this chat. Removing an extra device lets linked devices turn on.
- **Linked Devices Unavailable**: this older chat can't use linked devices. Start a new chat with updated contacts to use your linked devices there.

If the problem is on your side, the section says so, for example **One of your devices needs to update White Noise.** Admins also see which members are holding it up, with a reason for each; with more than three, tap **Waiting On**.

> Turning on linked devices can't be undone.

While the status is **Turning On Automatically**, an admin can tap **Turn On Now**, then **Turn On Now** again at **Turn On Linked Devices Now?** **Linked devices pending** means the change is saved but not yet confirmed.

To see every chat your linked devices can't join yet, open **Settings > Devices > Chats Not Ready for Linked Devices**. The **Chats Not Syncing** screen groups them by reason, such as **Older chat format** or **20-device limit reached**. Tap a chat to open it. Tap the info button for **How Multi-Device Chats Work**.

When earlier messages come from your other device, the conversation shows **Bringing earlier messages from your other device…**, then a divider such as **Messages above came from another device**.

## Advanced: recover a group

Use these steps only when a group stops syncing. For other diagnostics, see [Settings](/docs/settings/ios).

**Rejoin.** After **Unable to restore group synchronization.**, some invitations retry automatically. Re-invite anyone still missing from Group Info. Then tap **Review Rejoin Invitation**; **Invited by** names the inviter.

> Rejoining replaces this device's group state with the invited copy. Saved history is kept. Only rejoin if you trust the inviter; a newer group version alone isn't proof.

Tap **Rejoin Group** or **Decline Invitation**, or **Cancel** to decide later. If the check fails, tap **Retry**.

**Delete local group.**

> This deletes the group's local history, state, draft, and downloaded media on this device. Other members are unaffected. Rejoining needs a fresh invitation from someone still in the group.

In Group Info, open **Chat Developer Tools**, tap **Delete Local Group**, and confirm.

**Quarantined groups.** White Noise quarantines a stored group when it can't safely load the encryption state. Open **Settings > Developer Tools**, turn on **Developer Tools**, then open **Quarantined Groups**. For most reasons, tap **Retry Recovery**. Tap **Retry Loading** when **Load Failed** appears. A retry keeps your history, and validation and membership stay as they are. If **Recovery retry failed** appears, try later. For **Rewind restore failed**, there is no retry. Restart the app to restore the group. The screen reports when every stored group loads.

## Related

- [Messages](/docs/using/messages/ios)
- [Settings](/docs/settings/ios)
- [Groups on Android](/docs/using/groups/android)

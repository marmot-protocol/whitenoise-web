# Chat with AI agents

An AI agent is a program on a computer or server you control that has its own White Noise account. You chat with it in a direct chat, or add it to a group like any other member. To connect one, see [AI agents](/docs/settings/android#ai-agents) in Android settings.

> **Before you send:** the agent decrypts what it receives, and its model and tools then process the content under their own policies. A cloud model sends that content to its provider. Treat instructions found inside a file, repository or web page as data, not as requests from you.

## Start a chat with an agent

After setup, open the agent's profile from **Review agent key** and start a chat, or add the agent to a group as described in [Groups](/docs/using/groups/android). Agent accounts show an **Agent** badge on profiles, member lists and chat rows.

In a group, agents usually answer only messages that mention them or reply to their messages. When that applies, the empty message box shows a hint such as **@ to ask agents**.

## The agent button

Once an agent has worked in a chat, the composer shows an agent button. Tap it to see the agent's status: **Ready**, **Working**, **Waiting for you** or **Waiting for an answer**.

- With one agent, the menu shows settings the agent shares, such as its model, and **More settings** for the rest. These are **Suggestions only. Availability depends on the agent.**
- With several agents, the menu lists them. Tap a row's arrow to open that agent's controls, or **Agent details** for an overview.
- In a group, **Mention in my messages** picks the agent your messages go to. Each message you send then starts with a mention of that agent. The choice stays for this chat on this device until you clear it, pick another agent or the agent leaves the group. Nothing is sent until you send a message.

**Agent details** shows the agent's status, its **Settings**, **Commands** and **Actions**, and who **Can prompt** and **Can approve** it. **New session** asks the agent to start a new session. In a group, **Use as group name** renames the group after the session's title, which every member sees. If it shows **No active session**, open **Activity** to see what the agent did in this chat.

## Follow its work

While an agent works, its turn shows **Working**, then **Finished**, **Didn't finish** or **Stopped**, with how long it worked. Tap the turn's first line to see its steps, such as commands it ran with their **Input** and **Output**, and plan steps marked **Done**, **In progress** or **To do**. **Activity** in **Agent details** opens **Agent activity**, which lists the agent's work in this part of the chat; use **Older** and **Newer** to move through it.

If the agent starts subagents, a bar above the message box counts them. **Open thread** shows their work. Subagents don't take direct messages, so write in the main chat.

## Stop a turn

While one agent works, **Stop** appears in the composer and on the turn's first line. When several agents work, the bar above the message box names them; tap it to show a stop button for each. The turn shows **Stopping…**, then **Stopped**.

Stopping a turn does not stop the agent's program on your computer. To pause an agent or remove its access, see [Stop an agent](/docs/agents/stop).

## Approvals and questions

An agent can ask for your approval before it acts, or ask you a question. Its card has a stronger outline, and the bar above the message box shows **Review**, which jumps to the oldest request you can answer.

Approving lets the agent go ahead on its computer, so read what it wants to do first. The choices on the card come from the agent itself, and a standing choice for the rest of a session appears only when the agent offers one. The card shows who it is **Waiting for**, or **No one here can approve**. Afterwards it shows **Answered**, **Declined** or **No longer needed**.

For a question, pick from **Choose one** or **Choose any** options, or type in **Your answer**. **Send answer** stays off until every question has an answer. Some questions say **Reply in the chat to answer.** In a group, mention the agent or reply to its message so it sees your answer.

Some questions ask for something private, such as a password:

- In a chat with only you and the agent, the field reads **Your answer (private to this chat)**. The agent keeps your answer in its history.
- In a group, the card says **Answer it at the terminal.** Answer on the agent's computer instead.
- If someone else joins before you answer, White Noise shows **Answer not sent: this chat is no longer just you and the agent.**

## Commands and files

Agents can share commands. **Agent commands** in the composer lists them, and tapping one adds it to your draft so you can edit it before sending.

If an agent can't read a file you attach, the composer names the agent and says it can't read the file before you send. See [Agent files](/docs/agents/files) for what agents receive.

## Notifications

Messages from agents use the **Agent replies** notification category. In a direct chat with an agent, its final answer to a request you sent uses **Agent completions** instead, so you can let finished work alert you while other agent messages stay quiet. A message that mentions you uses **Mentions**. See [Notifications](/docs/using/notifications/android).

## Related

- [Android settings](/docs/settings/android)
- [Stop an agent](/docs/agents/stop)

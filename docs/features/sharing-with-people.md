---
sidebar_label: Sharing with people
---

# Sharing with people

:::note Where this applies
You share a Brain Stem with another person through your **Onreb account**. headvroom.com has used Onreb sign-in since 6 December 2026 (see [Signing in](./signing-in.md)). For now, sharing works only with a short list of invited addresses. Anyone else gets the message "They need a HeadVroom account first".

A **public link** and **node embeds** are a different thing and work everywhere: see [Embedding & Sharing](./embedding-sharing.md).
:::

You can share a Brain Stem you own with up to 10 people. Each person is a **viewer** (Can view) or an **editor** (Can edit). The Brain Stem stays yours.

## Sharing a Brain Stem {#sharing-a-graph}

Only the Brain Stem's owner can share it.

1. Open **Share…** from the Brain Stem's card menu in the Plex (right-click the card, or its ⋮), or click **Share** at the top of the open Brain Stem.
2. Type the person's **email address**.
3. Choose **Can view** or **Can edit**.
4. Click **Invite**.

What to know:

- **They must already have a HeadVroom account.** If they do not, it says "They need a HeadVroom account first" and nothing is shared.
- **No email is sent.** The Brain Stem appears in their Plex under **Shared with me**. Tell them yourself.
- **A Brain Stem can be shared with 10 people at most.**
- You cannot share a Brain Stem with yourself, or twice with the same person.
- More than 10 invites in a minute are refused; wait a minute and try again.

The same dialog lists the people on the Brain Stem. Change a person's role with the dropdown beside their address. Remove them with the bin button.

The **public link** switch is at the bottom of the dialog. It is separate: it lets anyone who has the link view the Brain Stem without signing in, and it does not add or remove people.

## What a viewer and an editor can do

| | Viewer (Can view) | Editor (Can edit) |
|---|---|---|
| Open the Brain Stem; read nodes, edges, links, notes, tags and files | Yes | Yes |
| Read History | Yes | Yes |
| Pin nodes (their own pins) | Yes | Yes |
| Add, rename, move and delete nodes | No | Yes |
| Add, name and delete edges between nodes | No | Yes |
| Write notes, add web links, set tags | No | Yes |
| Add files and media | No | Yes |
| Give a node a type | No | Only a type already used in that Brain Stem |

## What only the owner can do

A viewer and an editor can **not**:

- rename or delete the Brain Stem, or change its picture
- share it, change anyone's role, or remove anyone (they can only leave)
- switch the public link on or off
- move nodes to another Brain Stem
- put a node back to an earlier version, or restore a deleted node or edge, from History
- lock a node for agents, or change, unlock or delete a node the owner locked
- use the **Docs**, **Integrations** and **Embed** tabs of a node
- add, edit or delete types

## Brain Stems shared with you {#graphs-shared-with-you}

In your Plex, **Shared with me** sits beside **All** and **Favorites**, with a count. A shared card says **Shared by** and the owner's address.

- You can open it, make it a favourite, and file it in one of your own folders. Your favourite and your folder are yours alone; the owner does not see them.
- **Group by → Access** sorts the Plex into **Mine**, **Shared by me** and **Shared with me**. Each Brain Stem is in exactly one.
- A Brain Stem you have shared shows a people mark with the number of people on it.
- Shared Brain Stems can appear on the Matrix ring, like your own.

The menu of a Brain Stem shared with you has four items: **Open**, **Add to Favorites** (or Remove from), **Move to folder…** and **Leave**.

### Leaving

Choose **Leave** from the card's menu. The Brain Stem leaves your Plex and you can no longer open it. Nothing in the Brain Stem is deleted, and its owner can share it with you again.

## It is not live

You do not see other people's changes as they type. A shared Brain Stem brings itself up to date about **every 30 seconds** while its window is in front, and at once when you come back to the window. What you are typing is never replaced by that.

If the owner changes your role while you have the Brain Stem open, your page may keep showing the old role until you reload it. The new role still applies straight away: once you are moved to **Can view**, HeadVroom refuses any change you try to save.

If someone saved a node after you opened it and you then save your own change to the same node, HeadVroom does not save yours over theirs. It says **"Changed by … a moment ago"** and offers:

- **Reload**: see their version. Your unsaved change to that node is dropped.
- **Keep mine**: save yours over theirs.

Either way the other version stays in History.

## Types, files and History

- **Types** belong to the owner. In a Brain Stem shared with you, you see the owner's types that are used in that Brain Stem, not your own.
- **Files an editor uploads belong to the owner.** They are stored with the owner and stay in the Brain Stem if the editor is later removed. An editor can delete a file they added, while they are still an editor.
- **History** names the person who made each change, so the owner can see what an editor did. Only the owner can put back or restore.

## API keys and agents do not follow a share

An API key, an MCP connection or an agent connection only ever reaches the Brain Stems **owned by the person who made it**. Sharing never widens that: your key cannot read or change a Brain Stem that is shared with you, and an editor's agent cannot touch your Brain Stem.

## Removing a person

Open **Share…** and click the bin button beside their address.

- It takes effect at once: the Brain Stem leaves their Plex and they can no longer open it. If they have it open, it stops answering them on its next update.
- Everything they made in the Brain Stem stays in it.
- **A file link they already copied still works.** Files on a node sit at a public address, the same as any image you add to a node, so removing a person does not recall a file address they kept. If that matters, the owner can delete the file from the node; a copy can stay reachable at the old address for up to an hour.
- You can share the Brain Stem with them again later.

## Moving and deleting

- **Move to Brain Stem** is refused while the Brain Stem, or the Brain Stem you are moving into, is shared with anyone. It says "Remove people first". Remove the people, move, then share again.
- **Deleting a Brain Stem you own** removes it for everyone it was shared with.

## Messages you may see

| Message | What it means |
|---|---|
| They need a HeadVroom account first | Nobody with a HeadVroom account has that address. Nothing was shared. |
| This Brain Stem is already shared with them | They are already on the list. Change their role there. |
| This is your own Brain Stem. You cannot share it with yourself | You typed your own address. |
| A Brain Stem can be shared with 10 people at most | Remove someone first. |
| Too many invites in a short time. Wait a minute and try again | More than 10 invites in a minute. |
| Sharing cannot be reached right now. Nothing was changed. Try again in a moment | The Onreb account service that keeps the list did not answer. |
| This Brain Stem is not available right now | Shown to a member when the owner's HeadVroom plan is not active. Nothing was removed; it opens again when the plan is back. |
| HeadVroom cannot check your access right now | The service that confirms who a Brain Stem is shared with did not answer. Try again in a few minutes. |
| This Brain Stem is no longer available to you | It is no longer shared with you, or its owner deleted it. |

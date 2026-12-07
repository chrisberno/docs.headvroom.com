---
sidebar_label: Connect an agent
sidebar_position: 2
title: Connect an agent
description: Give an AI agent its own door into the graphs you choose, read-only or read and change
---

# Connect an agent

HeadVroom has an MCP server on the web, so an AI agent can read and change your graphs (the agent calls them **brains**) without you copying anything across. Each agent gets its **own door**, limited to the brains you pick, and you can close any door at any time.

The server's address is:

```
https://headvroom.com/api/mcp
```

There are two kinds of door:

| Door | For | How you grant it |
|---|---|---|
| **API key** | Bots, command-line tools and agents that run on a computer: Claude Code, Codex, a Grok bot, your own scripts | **Settings → API Keys → Generate New Key**, then give the key to the agent |
| **Connected app** | Chat apps that sign in by themselves: ChatGPT, the Gemini web app | You add HeadVroom in the app, sign in, and approve it on HeadVroom's **Connect … to HeadVroom?** page |

Both doors use the same server and the same rules below.

## Give an agent an API key

1. Click your avatar to open **Settings**, then go to **API Keys**.
2. Click **Generate New Key** (or **Generate API Key** if you have none yet).
3. Give it a **Key Name** that says which agent holds it. History shows this name on every change the key makes.
4. Under **Brains**, choose **All brains**, or **Selected brains only** and tick the brains this agent needs. *A key for selected brains cannot see or change anything in the others, and cannot create a brain.*
5. Tick **Read-only** if the agent should only read. *A read-only key can read and cannot change anything.*
6. Click **Generate**. Copy the key from **API Key Generated**: *Save this key now. It cannot be retrieved again.*

**The brains and Read-only are fixed when you generate the key.** To change them, generate a new key and delete the old one.

Give the agent the server address and the key. An agent that runs on the web sends the key as a header:

```
Authorization: Bearer hv_…
```

For **Claude Code** on your own computer, the **API Key Generated** dialog shows a ready command under **Claude CLI Setup** (**Copy config**). That command installs the older local package (`@headvroom/mcp`), which has fewer tools than the web server: see the [Setup Guide](./setup.mdx).

Your keys are listed under **API Keys**, each with the brains it reaches and when it was last used. The bin button deletes a key; it stops working at once.

## Connect ChatGPT or Gemini

1. In the chat app, add a custom MCP server (a connector) with the address `https://headvroom.com/api/mcp`, and choose OAuth sign-in.
2. The app sends you to HeadVroom. Sign in if you are asked.
3. HeadVroom shows **Connect … to HeadVroom?**:
   - **Brains it may reach:** tick the brains this app may use. *Nothing is selected to begin with.* Every brain you leave unticked stays invisible to it.
   - **What it may do:** **Read only**, or **Read and change** (create, edit and delete in the selected brains).
4. Click **Allow**. You go back to the app.

Some apps, such as the Gemini web app, register themselves. Their page carries a warning: *The name is the app's own claim.* It also shows the address the app sends you back to. **Allow only if you started this connection yourself, just now, from that app.** HeadVroom accepts ChatGPT, and apps that register themselves from an approved return address, such as Google's. Others are refused.

### See and disconnect apps

**Settings → API Keys → Connected apps** lists every app with the brains it reaches, when it connected and when it was last used. The bin button (**Disconnect**) cuts it off at once; it must sign in again to come back.

An app that registered itself must reconnect after 180 days at most; the list shows the date.

## What an agent can do

What the agent sees depends on its door: a read-only door gets the read tools only.

**Read**
- See which brains it can reach, and who it is connected as
- Read a brain: its nodes and links, a page at a time, or a short summary
- Read one node in full: title, notes, files, links and its GitHub repository
- Search node titles and notes, in one brain or across all it can reach
- See what changed lately

**Change** (read-and-change doors only)
- Create, update and delete nodes; create and delete links; create a brain (not with a key limited to selected brains)
- Attach a file to a node (up to 3 MB directly, up to 50 MB through an upload), or remove a file
- Link a GitHub repository to a node, change its branch, or unlink it

**Google Drive** (only where you allow it: see below)
- List the files in a node's connected Drive folder, read a file, and save a file (up to 3 MB)

Every change an agent makes is recorded in [History](../../features/history.md) under the key's or app's name.

## The fences

- **Brains.** A door reaches only the brains you chose. Every other brain answers as if it did not exist.
- **Your graphs only.** A key or app reaches the graphs owned by the person who made it. A graph someone shared with you is never reachable through your key, and your shared graphs are never reachable through someone else's. See [Sharing with people](../../features/sharing-with-people.md).
- **Read-only.** A read-only door is refused every change.
- **Node lock.** On any node, **Lock from agents** in the Info Panel stops every key and app from changing, deleting, moving or adding to that node. Only a person can lock or unlock. See [Info Panel → Lock from agents](../../features/info-panel.md#lock-from-agents).
- **Google Drive.** An agent can use Drive only when you connected a Drive folder to a node in a brain it reaches **and** ticked **Let agents use this folder** on that node. It is off for every folder until you turn it on. Agents can read every file in that folder and add files; they cannot change or delete files you made, and there is no delete. See [Google Drive](../google-drive/index.md).
- **Files are public addresses.** A file an agent attaches sits at a public address, like any image you add to a node. Files uploaded through keys and apps are capped at **1 GB and 200 files per account**; the error says who to ask for more.
- **Deleting a node keeps its files.** When an agent deletes a node, its files stay in storage, so the node comes back whole if you restore it from History. Removing a file is the only delete that takes the file itself, and it is permanent.

## Signing out does not close a door

Keys and connected apps are not sessions. Signing out of HeadVroom leaves them working. To close a door, delete the key or disconnect the app.

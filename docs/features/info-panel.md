---
sidebar_label: Info Panel
---

# Info Panel

The Info Panel is the column on the right of a Brain Stem. It shows the node you are on: its title, type and tags, then its notes, links, files and more, one tab at a time.

## Open and close it

- The Info Panel is **open by default** when you open a Brain Stem.
- The **panel button** at the top right of the Brain Stem (**Show info panel** / **Hide info panel**) opens and closes it. So does the **`i`** key, as long as you are not typing in a field.
- **×** in the panel's top right corner, or **Esc**, closes it.
- The Map slides over to make room as the panel opens or closes, so the node you are on stays in view.

## Make it wider

- The **widen** button in the title row makes the panel 800 pixels wide. Press it again (**Narrow the panel**) to go back to the width it had before.
- Or drag the panel's left edge to any width you like.

## The title row

From left to right:

- The node's **icon** and **title**. Click the title to rename the node: **Enter** saves, **Esc** cancels.
- The **lock**: **Lock from agents** (see below). Only on Brain Stems you own.
- **Widen** / **Narrow the panel**.
- **Pin** / **Unpin**: puts the node in the pin row at the top of the Brain Stem. See [Pins](./pins.md).
- **×** closes the panel.

Under the title sit the node's **type** and **tags**. See [Types & Tags](./types-tags.md).

## The tabs

The tabs are icons. The tab you are on shows its name; point at any other tab to see its name.

| Tab | What it holds | Who sees it |
|---|---|---|
| **Notes** | The node's note. See [Notes](./notes.md). | Everyone who can open the Brain Stem |
| **Links** | Web links you saved on the node. See [Links](./links.md). | Everyone |
| **Docs** | A documentation page for the node (see below) | The Brain Stem's owner |
| **Integrations** | Google Drive, GitHub, Notion and BeaverDAM for this node. See [Google Drive](../integrations/google-drive/index.md). | The Brain Stem's owner |
| **Media** | Images, videos, audio, code, iframes and files. See [Media](./media.md). | Everyone |
| **Embed** | Put this node on another website. See [Embedding & Sharing](./embedding-sharing.md). | The Brain Stem's owner |
| **History** | Every change to the node and the Brain Stem. See [History](./history.md). | Everyone |

The panel **keeps the tab you picked** as you move from node to node. If you are on Media and click another node, you see that node's Media.

In a Brain Stem someone shared with you, you see only the tabs a viewer or an editor can use. See [Sharing with people](./sharing-with-people.md).

## Lock from agents

Agents that reach your Brain Stems through an API key or a connected app (for example ChatGPT, Gemini, Grok or Claude Code: see [Connect an agent](../integrations/mcp/connect-an-agent.md)) can change nodes. A lock stops them on the nodes you choose.

1. Click the **lock** icon in the title row. It is lit when the node is locked.
2. Tick **Lock from agents**: *Agents with a key cannot change, delete, move or add to this node. You still can.*
3. If the node has nodes under it, you can also choose **Lock this node and everything under it**, or **Unlock this node and everything under it**. HeadVroom asks first and says how many nodes will change.

What to know:

- Once a node is locked, no API key and no connected app can rename it, change its notes, delete it, attach a file to it, or add or remove an edge that touches it. They can still read it.
- **Only a person can lock or unlock a node**, from this panel. No agent can.
- Locking a branch locks the nodes that are under it **now**. A node added under it later is not locked until you lock it too.

## The Docs tab

The Docs tab shows a documentation page next to the node. Give the node a link titled **DevDocs** on the [Links](./links.md) tab, and Docs shows that page.

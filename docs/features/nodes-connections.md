---
sidebar_label: Nodes & Connections
sidebar_position: 1
---

# Nodes & Connections

The core building blocks of your knowledge graph.

## Nodes

Nodes are the fundamental units of your graph. Each node represents an idea, topic, resource, or concept.

### Creating nodes

Any of these makes a node:

- **From the search box:** type the new name in **Search/Create** and click **Create Child**. The node is made under the node you are on, named as you typed it. See [Navigation](./navigation.md#create-a-node).
- **From a node's menu:** right-click a node → **Add Child Node**. A child called *New Node* appears under it.
- **On empty canvas:** right-click an empty spot → **Add Node Here**. A node called *New Node* appears there.
- **By dragging from a gate:** drag from one of a node's gates (see below) and let go on empty canvas. A new node is made there and linked: from the **bottom** gate it is a **child**, from the **top** gate a **parent**, from a **side** gate a **lateral** (jump) link.

Rename *New Node* with **Rename** (below).

### Renaming

- Right-click the node → **Rename**, type, and press Enter.
- Or click the title at the top of the [Info Panel](./info-panel.md): **Enter** saves, **Esc** cancels.

### Icon and colour

A node's icon and colour come from its **type**. Give it a type in the Info Panel header; see [Types & Tags](./types-tags.md).

### Notes, links and files

Click a node and use the [Info Panel](./info-panel.md): [Notes](./notes.md), [Links](./links.md), [Media](./media.md) and more.

### Deleting nodes

1. Right-click the node
2. Choose **Delete Node**. There is no confirm.

Deleting a node also removes its links to other nodes; its children stay. For 10 seconds a bar at the bottom of the graph offers **Undo**, which brings the node back with its links. After that, restore it from [History](./history).

The Delete key does not delete nodes or links. Use the right-click menu.

### The node menu

Right-click a node for: **Rename**, **Add Child Node**, **Move to graph…** (see [Move to graph](./move-to-graph.md)), **Pin** / **Unpin** (see [Pins](./pins.md)) and **Delete Node**. In a graph shared with you, you see only what your role allows.

---

## Connections (links)

Links are the lines between nodes. There are two kinds:

- **Parent and child:** the child belongs under the parent. A node can have several parents.
- **Lateral (a jump):** two peers; neither owns the other.

### Gates

Each node has a small **gate** on each of its four sides. A gate is **filled** when a link uses it and **hollow** when not.

### Creating a link

Drag from a gate of one node and let go over another node. The gate you pressed decides the link:

| You drag from | The other node becomes |
|---|---|
| The **bottom** gate | Its **child** |
| The **top** gate | Its **parent** |
| A **side** gate | A **lateral** link |

You can let go anywhere over the other node; you do not have to hit its gate.

### Naming a link

Right-click a link to give it a name. A name field sits at the top of its menu; see [Types & Tags → Named links](./types-tags.md#named-links).

### Selecting a link

Click a link to select it. Its sibling links (the others into the same child) dim, so you can see which one you picked.

### Deleting links

1. Right-click the link
2. Choose **Delete Connection**. There is no confirm.

To bring it back, use **Restore link** in [History](./history).

---

## Moving around the Map

### The active node

Click any node to make it the **active node**:

- The Map **glides** to a new layout around it: parents above, children below, lateral links on the left, siblings on the right. Links stay attached to their nodes the whole way. See [Themes & Layouts → Layout](./themes-layouts.md#layout).
- A soft **spotlight** sits behind the active node, and only the active node is boxed.
- The [Info Panel](./info-panel.md) shows it.

The Map shows the active node and its relatives only. To see the whole graph at once, switch to **Tree**; see [Views](./views.md).

### Getting back

- **Trail:** the nodes you visited run along the bottom edge; click one to jump back
- **Back / Forward:** the arrows at the top left, or Alt+← / Alt+→ (see [Navigation](./navigation.md))
- **Pins:** the nodes you pinned, at the top of the graph (see [Pins](./pins.md))

### Canvas controls

| Action | How |
|--------|-----|
| Pan | Drag on empty canvas, or scroll |
| Zoom | Pinch, or the zoom controls |
| Zoom controls | Move the pointer to the bottom-left corner of the canvas |
| Node Radar (minimap) | Move the pointer to the bottom-right corner |
| Keep both shown | Press `M` (press it again to hide them) |

---

## Summary

| Operation | How |
|-----------|-----|
| **Create a node** | Search/Create → **Create Child**, right-click → **Add Child Node** / **Add Node Here**, or drag from a gate to empty canvas |
| **Rename** | Right-click → **Rename**, or click the title in the Info Panel |
| **Delete a node** | Right-click → **Delete Node** (Undo for 10 s) |
| **Create a link** | Drag from a gate onto another node |
| **Delete a link** | Right-click the link → **Delete Connection** |
| **Make a node active** | Click it |
| **Go back** | Trail chip, ← or Alt+← |

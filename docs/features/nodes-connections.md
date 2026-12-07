---
sidebar_label: Nodes & Edges
sidebar_position: 1
---

# Nodes & Edges

The core building blocks of your Brain Stem.

## Nodes

Nodes are the fundamental units of your Brain Stem. Each node represents an idea, topic, resource, or concept.

### Creating nodes

Any of these makes a node:

- **From the search box:** type the new name in **Search/Create** and click **Create Child**. The node is made under the node you are on, named as you typed it. See [Navigation](./navigation.md#create-a-node).
- **From a node's menu:** right-click a node → **Add Child Node**. A child called *New Node* appears under it.
- **On empty canvas:** right-click an empty spot → **Add Node Here**. A node called *New Node* appears there.
- **By dragging from a gate:** drag from one of a node's gates (see below) and let go on empty canvas. A new node is made there and joined by an edge: from the **bottom** gate it is a **child**, from the **top** gate a **parent**, from a **side** gate a **lateral** (jump) edge.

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

Deleting a node also removes its edges to other nodes; its children stay. For 10 seconds a bar at the bottom of the Brain Stem offers **Undo**, which brings the node back with its edges. After that, restore it from [History](./history).

The Delete key does not delete nodes or edges. Use the right-click menu.

### The node menu

Right-click a node for: **Rename**, **Add Child Node**, **Move to Brain Stem…** (see [Move to Brain Stem](./move-to-graph.md)), **Pin** / **Unpin** (see [Pins](./pins.md)) and **Delete Node**. In a Brain Stem shared with you, you see only what your role allows.

---

## Edges {#connections-links}

An edge is a relationship between nodes: the line between them on the Map. There are two kinds:

- **Parent and child:** the child belongs under the parent. A node can have several parents.
- **Lateral (a jump):** two peers; neither owns the other.

### Gates

Each node has a small **gate** on each of its four sides. A gate is **filled** when an edge uses it and **hollow** when not.

### Creating an edge {#creating-a-link}

Drag from a gate of one node and let go over another node. The gate you pressed decides the edge:

| You drag from | The other node becomes |
|---|---|
| The **bottom** gate | Its **child** |
| The **top** gate | Its **parent** |
| A **side** gate | A **lateral** edge |

You can let go anywhere over the other node; you do not have to hit its gate.

### Naming an edge {#naming-a-link}

Right-click an edge to give it a name. A **Name this edge** field sits at the top of its menu; see [Types & Tags → Named edges](./types-tags.md#named-links).

### Selecting an edge {#selecting-a-link}

Click an edge to select it. Its sibling edges (the others into the same child) dim, so you can see which one you picked.

### Deleting edges {#deleting-links}

1. Right-click the edge
2. Choose **Delete Edge**. There is no confirm.

To bring it back, use **Restore edge** in [History](./history).

---

## Moving around the Map

### The active node

Click any node to make it the **active node**:

- The Map **glides** to a new layout around it: parents above, children below, lateral nodes on the left, siblings on the right. Edges stay attached to their nodes the whole way. See [Themes & Layouts → Layout](./themes-layouts.md#layout).
- A soft **spotlight** sits behind the active node, and only the active node is boxed.
- The [Info Panel](./info-panel.md) shows it.

The Map shows the active node and its relatives only. To see the whole Brain Stem at once, switch to **Tree**; see [Views](./views.md).

### Getting back

- **Trail:** the nodes you visited run along the bottom edge; click one to jump back
- **Back / Forward:** the arrows at the top left, or Alt+← / Alt+→ (see [Navigation](./navigation.md))
- **Pins:** the nodes you pinned, at the top of the Brain Stem (see [Pins](./pins.md))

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
| **Create an edge** | Drag from a gate onto another node |
| **Delete an edge** | Right-click the edge → **Delete Edge** |
| **Make a node active** | Click it |
| **Go back** | Trail chip, ← or Alt+← |

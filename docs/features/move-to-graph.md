---
sidebar_label: Move to Brain Stem
sidebar_position: 4
---

# Move to Brain Stem

Put a branch, or a whole Brain Stem, under a node in another Brain Stem.

## How

- **A branch:** right-click a node on the canvas → **Move to Brain Stem…**. It moves that node and everything under it.
- **A whole Brain Stem:** right-click its card in the [Plex](library) → **Move to Brain Stem…**.

Then:

1. Pick the Brain Stem to move it to.
2. Pick the node to put it under (type to search by name or notes).
3. Read the summary and click **Move**.

It lands as a **child** of the node you picked. **Cancel**, **×**, **Esc** or a click outside closes it with nothing changed.

## What moves with it

- The nodes keep their **notes**, **files** and **GitHub links**, and the **links between them** move too. Nothing is copied: the nodes themselves move.
- **Links to nodes that stay behind** (including the link to its old parent) are removed. The summary lists every one of them before anything changes.
- Moving a **whole Brain Stem** deletes the emptied Brain Stem afterwards. The summary names it.
- **All or nothing:** if something changed in the meantime (say the target node was deleted), nothing moves and you are told why.

## When a move is refused

- A Brain Stem's **stem node** cannot be moved as a branch: move the whole Brain Stem from its card in the Plex instead.
- A branch cannot go under **one of its own nodes**.
- Your **Prime** cannot be moved (set another Brain Stem as the Prime first), and a Brain Stem cannot be moved **into itself**.

## Undo

Every change a move makes is kept in history, with who made it and when, so it can be restored. The screen to browse and restore history comes in a later release.

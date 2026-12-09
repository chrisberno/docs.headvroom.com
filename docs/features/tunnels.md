---
sidebar_label: Tunnels
---

# <img src="/img/tunnel.svg" alt="" width="32" height="32" style={{verticalAlign: 'middle', marginRight: '0.4rem'}} /> Tunnels

A tunnel links a node in one of your Brain Stems to a node in another of your Brain Stems. It is not an edge inside a Brain Stem: it never moves a node and never changes the Tree.

## See it in action

Click **Travel through the tunnel** to take the trip, or **Show how a tunnel is made** to watch one being dug. The Brain Stem and node names are made up. [Open it full size](pathname:///diagrams/tunnel-port.html).

<iframe src="/diagrams/tunnel-port.html" title="How a tunnel works: create, see, travel, arrive, come back" loading="lazy" style={{width: '100%', height: '920px', border: 0, borderRadius: '8px'}}></iframe>

## Dig a tunnel

1. Right-click a node and choose **Dig a tunnel**, or open the node's [Links](./links.md) tab and click **Dig a tunnel**.
2. Search node names across every Brain Stem you own. The Brain Stems you opened most recently come first. Nodes in the Brain Stem you are on are greyed out: use an edge for those.
3. Pick a node. The right side shows where the tunnel will come out.
4. Click **Dig tunnel**.

Two nodes have at most one tunnel.

## See them

- Every tunnel carries the tunnel mark: <img src="/img/tunnel.svg" alt="tunnel mark" width="18" height="18" style={{verticalAlign: 'middle'}} /> violet rings shrinking into the distance.
- The node you are on shows each tunnel as that mark at the end of a dotted line, named with the far node and its Brain Stem.
- Other nodes with tunnels show a small badge with the mark and a count.
- The [Info Panel](./info-panel.md) lists them under **Tunnels**.
- Hover or focus a ring to see the far Brain Stem, the far node and up to five of its neighbours.

## Travel

- Click a ring, or focus it and press **Enter**. The far Brain Stem opens on the far node.
- **Cmd-click** (Ctrl-click on Windows) opens it in a new tab.
- **Back** and **Forward** also cross between Brain Stems.
- Every node has an address, `/graph/{graph}?node={node}`, that you can copy and open.

## Tunnel Vision

A tunnel is a short visit to research or reference, then back to the work you left. After a trip you are in **Tunnel Vision**, so the visit looks like one:

- A faint violet fade comes in from every edge of the canvas, drawing your eye to the node you landed on, and a small **Tunnel Vision** label sits in the top-left corner.
- Under it, the **Original** box shows the Brain Stem you came from, centred on the node you left. Click it to go back.
- **Return to …** at the bottom of the canvas, and the chip in the header, also take you straight back to the node you left.
- **×** on the Original box ends the visit: you simply stay in this Brain Stem, and Back still works.
- Moving around the far Brain Stem, or switching between Map, Tree and Cards, keeps Tunnel Vision. Opening another Brain Stem from the Plex, a search or a link ends it. A trip from inside Tunnel Vision makes the Brain Stem you are in the new Original.
- On a phone the Original box is a small chip. Reloading the page ends Tunnel Vision.

## The trip

**Settings → Appearance → Tunnel trip**: **Full**, **Quick**, **Fade** (0.2 s) or **Off**. With reduced motion turned on in your system, Full and Quick play as the fade. Any key or click skips the trip.

## Remove a tunnel

In the Info Panel's **Tunnels** list, click **×** and confirm. The tunnel goes from both ends; both nodes stay.

Deleting a node removes its tunnels. Both show in [History](./history.md) under **This node**. Restoring a node does not bring its tunnels back.

## Who sees them

Only you, the owner of both Brain Stems.

- A tunnel never reaches a Brain Stem someone shared with you.
- People you share a Brain Stem with, as viewer or editor, see no ring, no badge and nothing about your other Brain Stem. See [Sharing with people](./sharing-with-people.md).
- Public pages and embeds never show a tunnel.

## Agents

Agents connected with a key or a connected app (see [Connect an agent](../integrations/mcp/connect-an-agent.md)) have two tools:

- `create_tunnel` (`node_a`, `node_b`, optional `label`)
- `delete_tunnel` (`tunnel_id`)

`get_node` lists a node's tunnels.

- A key limited to some Brain Stems needs **both** Brain Stems in its reach. Otherwise the nodes and the tunnel read as not found, and `get_node` shows no tunnels.
- A read-only key cannot make or remove a tunnel.
- No key touches a tunnel at a node locked from agents.

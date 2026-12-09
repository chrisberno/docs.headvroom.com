---
sidebar_label: What's new
sidebar_position: 2
description: What changed in HeadVroom, and when. Newest first.
---

# What's new

What changed in HeadVroom, and when. Newest first. Each date is the day the change reached headvroom.com.

---

## 2026-12-09 · Tunnel Vision; the Field Guide {#2026-12-09}

{/* Sprint HV-V (vocabulary and Tunnel Vision). Sprint doc: vault portfolio/headvroom/technical/dev-logs/261207-hv-V-vocabulary-tunnel-vision.md. */}

- After a tunnel trip you are in **Tunnel Vision**: a faint violet fade from every edge draws your eye to the node you landed on, a small **Original** box shows the Brain Stem you came from, and a **Return to …** button at the bottom takes you straight back. **×** on the Original box ends the visit and keeps you where you are. See [Tunnels](features/tunnels.md#tunnel-vision). It first shipped on 2026-12-07 as "Tunnel View".
- **The Field Guide:** six printable pages on the Plex, Brain Stems, nodes, tunnels and agents. <a href="/field-guide.pdf" target="_blank">Download it (PDF)</a>, or open it from the **?** menu in the app.

## 2026-12-07 · The Plex names itself; Prime gets a crown; faster tunnel trips {#2026-12-07-walk}

- The Plex shows its name at the top, so you always know where you are.
- **Set as prime** and the **Prime** badge wear a crown, so they no longer look like **Favorites** (which keep the star).
- The in-app FAQ answers "What is the Prime?" and "When should I use a tunnel?".
- Tunnel trips are faster: hovering a tunnel's ring loads the far Brain Stem, so a click lands almost at once. If the connection drops mid-trip you stay where you were, with a message.

## 2026-12-07 · New words: Plex, Brain Stem, Edge, Prime {#2026-12-07-new-words}

HeadVroom now uses its own words. Nothing else changed: **your links, shares, embeds and tunnels keep working; no address changed.** See the [Glossary](glossary.md).

| You used to see | Now you see |
|---|---|
| Library | **Plex** |
| graph, brain | **Brain Stem** |
| link, connection, named link (between two nodes) | **Edge** |
| the **Stem** badge, **Set as stem** | **Prime**, **Set as prime** |

- **Node** and **Tunnel** keep their names.
- **Link** keeps its name too, and now only means a web address on a node (the Links tab).
- Agents and the MCP tools keep their names (`list_brains`, `get_brain` and the rest), so a connected agent needs no change.

## 2026-12-07 · <img src="/img/tunnel.svg" alt="" width="22" height="22" style={{verticalAlign: 'middle'}} /> Tunnels between your graphs {#2026-12-07}

{/* Sprint HV-S8 Tunnels. Spec: the Tunnels PRD (CTO, 2026-12-03), vault portfolio/headvroom/product/tunnels/prd.md. Sprint doc: portfolio/headvroom/technical/dev-logs/261206-hv-S8-tunnels.md. */}

- **Dig a tunnel** from a node in one of your graphs to a node in another. Right-click a node, or use its Links tab, then search across all your graphs. See [Tunnels](features/tunnels.md).
- A tunnel shows beside the node with its own mark, <img src="/img/tunnel.svg" alt="tunnel mark" width="16" height="16" style={{verticalAlign: 'middle'}} />: violet rings shrinking into the distance. Hover it to see where it comes out; click it to travel there. A chip in the header and **Back** bring you home.
- **Every node has its own address** you can copy and open, and Back and Forward now cross between graphs.
- Choose how the trip looks in **Settings → Appearance → Tunnel trip**: Full, Quick, Fade or Off.
- Tunnels are yours alone: people you share a graph with, public pages and embeds never see them. Agents get `create_tunnel` and `delete_tunnel`.

## 2026-12-06 · Share a graph; sign in with your Onreb account {#2026-12-06}

- **Share a graph with another person** as **Can edit** or **Can view**, from one Share dialog. You can change their role or remove them at any time. See [Sharing with people](features/sharing-with-people.md).
- Graphs other people share with you appear under **Shared with me** in your Library. You can file them in your own folders, favourite them, or **Leave**.
- **Sign in with your Onreb account.** headvroom.com now sends you to the Onreb sign-in page, where you sign in with a code sent to your email, and brings you back to your own graphs. See [Signing in](features/signing-in.md).
- Your agent keys and your ChatGPT and Gemini connections keep working as before, and reach only graphs you own.

## 2026-12-05 · Library: folders, three views, pictures {#2026-12-05}

- **Folders.** Make a folder, put graphs in it, and group the Library by folder. Deleting a folder never deletes its graphs.
- **Three views:** Cards, List (a table) and Matrix, from one switch on the Library bar.
- **A picture on every graph:** upload one, or pick a colour and an icon.
- Your view, card size, sort and grouping are saved to your account and follow you to every computer. See [Library](features/library.md).

## 2026-11-30 · A tidier Info Panel {#2026-11-30}

- The Info Panel gives more room to the content: the lock, a **widen** button, the type and the tags all sit in the title area, and the tabs are icons that show their name on hover.
- The Docs tab puts its source, page, settings and Edit on one line.
- Behind the scenes: a security fix and a reliability fix for the private documentation sites the Docs tab can open.

## 2026-11-29 · Lock a node from agents; connect Gemini {#2026-11-29}

- **Lock a node** so no agent key or connected app can change it.
- **Connect the Gemini web app** to HeadVroom. As with ChatGPT, you sign in, approve it, and pick which graphs it can reach.

## 2026-11-28 · Google Drive for agents {#2026-11-28}

- Agents can list, read and save files in the Google Drive folder connected to a node, but only after you turn on **Let agents use this folder** for that node. Agents cannot delete Drive files.
- HeadVroom now asks Google for narrower access, so it can no longer change or delete files you made yourself.

## 2026-11-27 · Agents can reach HeadVroom over the web {#2026-11-27}

- Cloud agents can now connect to HeadVroom over the web (MCP), not only from a local computer. See [MCP Server](integrations/mcp/index.mdx).
- Agents can attach files to nodes, link GitHub repositories, and read and search your graphs.
- **Limit a key** to the graphs you choose, and make it read-only.
- **Connect ChatGPT** by signing in and approving it on a consent screen, where you pick its graphs.

## 2026-11-09 · Library home, Move to graph, types, tags, History and Pins {#2026-11-09}

- The **Library** is your home page, with Favorites, search, sort and grouping. **Move to graph…** moves a node and its branch to another graph and tells you first which links will be removed. See [Library](features/library.md) and [Move to graph](features/move-to-graph.md).
- **Types and tags** on nodes, a list of every node with a tag, a read-only **Markdown view** with Copy, and **named links**. See [Types & tags](features/types-tags.md).
- A **History** tab: see every change to a node or a graph, put a node back as it was, restore a deleted node with its links, and **Undo** a delete for 10 seconds. **Pin** nodes to keep them in reach. See [History](features/history.md) and [Pins](features/pins.md).
- Fixed: uploading images and files in the Media tab works again, including files over 4.5 MB.

## 2026-11-08 · Getting around, and three ways to view a graph {#2026-11-08}

- **Search/Create** box, **Back** and **Forward** (also Alt+← and Alt+→), and a trail at the bottom of the graph. Settings and Help open in one side panel. See [Navigation](features/navigation.md).
- **Map · Tree · Cards**: three ways to view the same graph, and a **Dot grid** setting under Settings → Appearance. See [Views](features/views.md).
- The Info Panel keeps the tab you picked when you move to another node.
- Behind the scenes: every change to a node, link or graph is now recorded with who made it, the groundwork for History.

## 2026-11-07 · A canvas that moves like TheBrain {#2026-11-07}

Rolled out over 5 to 7 November.

- Moving to a node glides: new nodes grow out of the one you came through, and the ones you leave slide away.
- Parents sit above, children below, jumps to the left and siblings to the right.
- Connection points on all four sides of a node, filled when a link uses them and hollow when not. Selecting a link dims the others.
- The Info Panel is open by default. Toggle it from the graph header or with the `i` key. The graph opens in Focus View only; Full Graph is no longer shown.
- Embedded graphs look the same as the app, in your theme.

## 2026-11-05 · Missing links are back {#2026-11-05}

- Fixed: many links between nodes had stopped showing on most graphs. They show again; no data was lost.

## 2026-07-04 · Share a whole graph read-only {#2026-07-04}

- A graph marked public can be opened by anyone at its share address as a full, read-only graph. See [Embedding & sharing](features/embedding-sharing.md).

## 2026-04-06 · Share, delete and inspect stored assets {#2026-04-06}

- Assets in the Media tab's asset library now have **Share** (direct link, Markdown, HTML and more, each with a copy button), **Delete**, and **Info** (name, type, size, dimensions, tags).

## 2026-04-05 · Sign in with an onreb.ai account; upload assets {#2026-04-05}

- Signing in moved to the onreb.ai account. Your existing graphs were matched to your new sign-in by email.
- Upload files straight into the asset library from a node. They attach to that node.

## 2026-04-04 · Asset library in the Media tab {#2026-04-04}

- Browse and search a shared asset library from a node and attach assets with one click. Attached assets show in the node's Media section. See [Media](features/media.md).

## 2026-03-07 · Docs tab {#2026-03-07}

- A **Docs** tab in the Info Panel shows a node's developer documentation page inside HeadVroom.

## 2026-01-24 · Notion pages in the Info Panel {#2026-01-24}

- Paste a published Notion page address and read it inside a node. See [Notion](integrations/notion/index.md).
- This change reached headvroom.com on 25 January.

## 2026-01-16 · FAQ, title editing, project preview {#2026-01-16}

- An in-app **FAQ** page, linked from the Help menu.
- Rename a node from its title in the Info Panel.
- Project nodes show a preview card with the project's picture.
- Fixed: the Info Panel sometimes did not open for a node.
- This change reached headvroom.com on 25 January.

## 2026-01-12 · Project nodes for agents {#2026-01-12}

- Mark a node as a project node; it shows the GitHub icon, and agents can read the linked repository's files through it.

## 2026-01-10 · Fix: opening a graph from the Matrix {#2026-01-10}

- Fixed: opening a graph from the Matrix could leave the view in the wrong place.

## 2026-01-09 · Dot background on the Matrix {#2026-01-09}

- The Matrix has a dot background.

## 2026-01-07 · Agents can write {#2026-01-07}

- Agents with an API key can create, change and delete nodes, links and graphs.
- Fixed: the graph now re-arranges when a link is added or removed.

## 2026-01-06 · New graph from the Matrix {#2026-01-06}

- A **New Graph** button in the Matrix's bottom bar.

## 2026-01-05 · Matrix is home; Help opens the docs {#2026-01-05}

- Signing in opens the Matrix. The graph list is still at its own address.
- The Help button opens docs.headvroom.com.

## 2026-01-04 · API keys for agents; one Settings panel {#2026-01-04}

- Create **API keys** so agents can read your graphs (MCP). See [MCP Server](integrations/mcp/index.mdx).
- Your avatar opens one **Settings** panel with your API keys and your connected integrations.

## 2026-01-03 · GitHub, and a new header {#2026-01-03}

- Connect GitHub and link a repository to a node, with its commits, issues and files.
- An **Integrations** tab holds Google Drive and GitHub.
- The avatar menu moved to the top right, with a Help icon beside it.

## 2026-01-02 · The Matrix {#2026-01-02}

- A **Matrix** page: you in the middle and your graphs around you, pinned ones first, with every graph in a bar below.

## 2026-01-01 · Click to focus, double-click to open {#2026-01-01}

- Click a node to focus on it; double-click to open its Info Panel.
- Rename a node from its right-click menu.
- Nodes have three connection points (top, bottom, left), as in TheBrain.
- A graph is centred when it first opens.

## 2025-12-31 · Focus View {#2025-12-31}

- **Focus View**, on by default: click a node to see only it and its direct connections, parents above, children below and siblings to the side. A toggle shows the full graph.
- Nodes move smoothly into place and no longer overlap.

## 2025-12-30 · Connect in four directions {#2025-12-30}

- Every node has four connection points: drag from the top for a parent, the bottom for a child, or a side for a sibling.
- The top node of a graph shows a brain icon.
- Behind the scenes: a security update to the web framework.

## 2025-11-30 · Easier graph building {#2025-11-30}

- A new graph starts with its first node, centred and ready.
- Drag from a node's handle to create a connected child node.
- Handles are easier to see, and the view no longer jumps around on every action.

## 2025-11-27 · Google Drive folders; better notes {#2025-11-27}

- Link a Google Drive folder to a node and see its files in the Google tab. Click a file to open it. See [Google Drive](integrations/google-drive/index.md).
- Notes: lists display properly, the toolbar is easier to see, and links open in a new tab.

## 2025-11-26 · Many graphs {#2025-11-26}

- Have more than one graph: create, switch between and delete graphs from a graph library. See [Nodes & connections](features/nodes-connections.md).
- The HeadVroom logo on the sign-in page and in the header.

## 2025-11-17 · Connected nodes {#2025-11-17}

- The Notes tab lists a node's connected nodes.

## 2025-11-15 · HeadVroom launches {#2025-11-15}

- A graph of nodes and links, with sign-in by email link.
- An Info Panel with rich-text notes, links, Google Workspace embeds and media (images, video, audio, code).
- Dark, Light and Outer Space themes, and several layouts. See [Themes & layouts](features/themes-layouts.md).
- Embed a node elsewhere with a share link. See [Embedding & sharing](features/embedding-sharing.md).

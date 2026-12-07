# docs.headvroom.com coverage audit, 2026-12-06

Scope: every user-visible feature HeadVroom shipped 2026-11-05 → 2026-12-06 (HV-S4 Stops 1–6 + media fix; the three Build rows of 11-27, 11-29, 11-30; HV-S5, HV-S6, HV-S7).
Sources: the dev-logs index and sprint docs in the Onreb vault (`portfolio/headvroom/technical/dev-logs/`), and the app's `main` (`app/`, `git log --since=2026-11-01`, component code for labels, `components/faq/faq-sections.ts`). Where a sprint doc and the code differ, the code wins.

This folder is outside `docs/`, so it is not in the site or the sidebar.

**Counts:** 17 covered · 9 fixed (stale) · 11 added (missing) · 4 open questions.

| # | Feature (shipped in) | Docs page | Status before | Done |
|---|---|---|---|---|
| 1 | TheBrain glide, plex layout around the active node (S4 Stop 1) | `features/themes-layouts.md` → Layout | covered | — |
| 2 | Gates on four sides, filled/hollow; drag from a gate to link or to make a linked node (S4 Stop 1) | `features/nodes-connections.md` | stale (described a removed toolbar: **+ Add Node**, **Connect**) | fixed: rewritten from `GraphCanvas.tsx` (menu labels, gate rules) |
| 3 | Spotlight on the active node; selecting a link dims its siblings (S4 Stop 1) | `features/nodes-connections.md` | missing | added |
| 4 | Info Panel open by default; header toggle (**Show/Hide info panel**) and `i` key (S4 Stop 1) | new `features/info-panel.md` | missing | added |
| 5 | Focus View only; Full Graph hidden (S4 Stop 1) | `features/themes-layouts.md` ("no layout chooser") | covered | — |
| 6 | Zoom controls and **Node Radar** minimap hidden until a bottom corner is hovered; `M` keeps them shown (S4 Stop 1) | `getting-started.md`, `features/nodes-connections.md` | stale ("minimap bottom-right") | fixed |
| 7 | Docs tab follows a vault; starting point, segment override, unlink, Create/Show nearest (S4 Stop 2) | `features/info-panel.md` → The Docs tab | missing | added (short; points to in-app FAQ; see open question A) |
| 8 | Journal tab (S4 Stop 2) | — | not documented | open question B |
| 9 | Info Panel keeps the picked tab across nodes (S4 Stop 2) | `features/info-panel.md` | missing | added |
| 10 | Search/Create and **Create Child** (S4 Stop 3a) | `features/navigation.md` | covered | — |
| 11 | Back/Forward, bottom trail (S4 Stop 3a) | `features/navigation.md` | covered | — |
| 12 | Help and Settings side panel, Settings search (S4 Stop 3a) | `features/navigation.md` | covered | — |
| 13 | Esc closes one layer at a time (S4 Stop 3a) | `features/navigation.md` | covered | — |
| 14 | Library home, Favorites (S4 Stop 3b) | `features/library.md` | covered | — |
| 15 | Move to graph (S4 Stop 3b) | `features/move-to-graph.md` | covered | — |
| 16 | Map · Tree · Cards (S4 Stop 4) | `features/views.md` | covered | — |
| 17 | Dot grid (S4 Stop 4) | `features/views.md` | covered | — |
| 18 | Node types with colour and icon (S4 Stop 5) | `features/types-tags.md` | covered | — |
| 19 | Tags and the tag list (S4 Stop 5) | `features/types-tags.md` | covered | — |
| 20 | Markdown view of a note (S4 Stop 5) | `features/types-tags.md` | covered | — |
| 21 | Named links (S4 Stop 5) | `features/types-tags.md` | covered | — |
| 22 | History tab, Put back, Restore, Restore link, 10 s Undo (S4 Stop 6) | `features/history.md` | covered | — |
| 23 | Pins (S4 Stop 6) | `features/pins.md` | covered | — |
| 24 | Notes page (touched by Stops 5/6: note stored per node, Markdown view, History) | `features/notes.md` | stale (an **Add Notes** button that does not exist; "Supabase") | fixed |
| 25 | Media upload works again; 50 MB; names tidied; allowed types; public addresses (media fix) | `features/media.md` | stale ("documents" allowed; no URL add for images; storage wording) | fixed from `lib/media-storage.ts` and `MediaSection.tsx` |
| 26 | Remote MCP endpoint `https://headvroom.com/api/mcp` (Build 11-27) | `integrations/mcp/index.mdx`; new `integrations/mcp/connect-an-agent.md` | stale (stdio only; "full read access") | fixed index + added page |
| 27 | Agents attach/remove files, link GitHub repos; 1 GB / 200-file cap; delete keeps files (Build 11-27) | `integrations/mcp/connect-an-agent.md` | missing | added |
| 28 | Scoped API keys: **All brains** / **Selected brains only**, **Read-only** (Build 11-27/29) | `integrations/mcp/connect-an-agent.md` | missing | added |
| 29 | ChatGPT sign-in (OAuth), consent page, **Connected apps** in Settings (Build 11-27/29) | `integrations/mcp/connect-an-agent.md` | missing | added |
| 30 | Gemini self-registration and its warning (Build 11-29) | `integrations/mcp/connect-an-agent.md` | missing | added |
| 31 | Read tools for agents (Build 11-28) | `integrations/mcp/connect-an-agent.md` | missing | added |
| 32 | Drive for agents: **Let agents use this folder**, **Test agent access**, **Reconnect Google Drive**; new Google scopes (Build 11-28) | `integrations/google-drive/index.md` | stale (no Integrations tab path, no agent switch, old scope) | fixed |
| 33 | **Lock from agents**, node and branch (Build 11-29, moved to title row 11-30) | `features/info-panel.md` | missing | added |
| 34 | Info Panel declutter: widen, type/tags in header, icon tabs, Docs on one line (Build 11-30) | `features/info-panel.md` | missing | added |
| 35 | Library folders, Cards/List/Matrix, pictures, saved choices (HV-S5) | `features/library.md` | covered, verified; one stale line (said there is no **Shared with me**) and **Share…** missing from the card-menu table | fixed those two lines only |
| 36 | Sign-in with the Onreb account (HV-S6) | `features/signing-in.md` (covered, verified); `getting-started.md` | stale (Getting Started still said Magic Link) | fixed Getting Started |
| 37 | Shared brains: Can view / Can edit, Shared with me, Leave (HV-S7) | `features/sharing-with-people.md` | covered, verified | — |
| 38 | Users Guide quick reference (all of the above) | `users/index.md` | stale (**+ Add Node**, **Connect**, layout dropdown, palette icon) | fixed |

Row 34's other half (vault sites hide their own header inside the panel) is a change to the vault sites, not to HeadVroom; nothing to document.

## Open questions

- **A. Docs tab vault sources.** The FAQ says vault pages "show only for the vault owner's own session"; the sources are three named vaults. Documented briefly as a one-account feature. Should the public docs describe it at all?
- **B. Journal tab.** Shows only for one account (owner session, `journalAllowed`). Left out of the public docs on purpose. Confirm.
- **C. Files picker vs server.** The Files tab's picker offers Word and Excel files (`MediaSection.tsx` `accept=`), but the server allows only PDF, text, Markdown, CSV, ZIP, audio and video (`ALLOWED_MEDIA_TYPES`), so a .docx is refused with *File type … is not allowed*. The docs follow the server. App defect for the CTO.
- **D. Older pages not re-verified line by line.** `links.md`, `embedding-sharing.md`, `themes-layouts.md`, `history.md`, `pins.md`, `views.md`, `types-tags.md`, `move-to-graph.md` and the MCP `setup` / `resources` / `troubleshooting` pages were spot-checked against labels, not rewritten. `resources.mdx` still lists resource URIs only, not the remote read tools.

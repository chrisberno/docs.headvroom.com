# What's new: back-test, 2026-12-06

Checks [`docs/whats-new.md`](../docs/whats-new.md) against the record. Not part of the site: `scaffolding/` sits outside `docs/`, so Docusaurus never builds it.

**Sources, read 2026-12-06:**
- Sprint log: `onreb-vault/portfolio/headvroom/technical/dev-logs/index.md`, every row, plus the [hotfix log](https://vault.onreb.ai/portfolio/headvroom/technical/dev-logs/hotfix-log) it points to.
- Code: `chrisberno/headvroom`, `git log origin/main --first-parent`, from the first commit (`b940d94`, 2025-11-13) to `9eef349` (2026-12-06). 221 commits.

**Rules used:**
- An entry's date is the day the change reached `main` (production deploys from `main`), as a New York date, the zone git records.
- A change built over several days (HV-S4 Stop 1 and Stop 2) is one entry, dated the day the stop was finished on `main`, as the sprint index dates it. Its earlier commits are marked *covered: piece of a stop*.
- Left out: internal work (tests, deploy triggers, refactors, host moves, developer notes). Work no user can see, but that changes what users get, is folded into a one-line *Behind the scenes* bullet.
- Left out as **owner-only**: the Journal tab and the vault sources of the Docs tab (HV-S4 Stop 2). Both open only for the account owner's own addresses; no other user can use them.

## Counts

| | Rows |
|---|---|
| **Checked** | 248 (22 sprint-log rows + 5 hotfix-log rows + 221 commits) |
| **Match** | 171 (sprint rows 18 · hotfix rows 4 · commits 85 · commits covered as pieces of a stop 64) |
| **Date differences, explained** | 3 (sprint rows HV-S5 and HV-S4 Stop 4; commit `ffb19c7`) |
| **Fixed** in the back-test | 4 commits (`728052f`, `21777b0`, `a8c0191`, `4cf32fd`): the first draft did not mention them; bullets added to the 2026-01-01 and 2026-11-07 entries |
| **Excluded as internal** | 54 (52 commits + sprint row HV-S1 + hotfix row 2026-01-25) |
| **Excluded as owner-only** | 15 commits (Journal tab, vault Docs sources) |
| **Excluded as never released** | 1 (sprint row HV-S3, parked) |
| **Missing** | **0** |

Entries on the page: 34.

## A. Sprint log and hotfix log rows

| Row | What it did | Record date | Entry | Result | Note |
|---|---|---|---|---|---|
| HV-S7 Shared brains | Share a graph as Can edit / Can view | 2026-12-06 | [2026-12-06](../docs/whats-new.md#2026-12-06) | match | PR 17, `9eef349` |
| HV-S6 Sign-in on WorkOS | Sign in through the Onreb Gateway | 2026-12-06 | [2026-12-06](../docs/whats-new.md#2026-12-06) | match | Same merge; production switched 19:10 UTC the same day |
| HV-S5 Library | Folders, Cards · List · Matrix, pictures, saved choices | 2026-12-06 | [2026-12-05](../docs/whats-new.md#2026-12-05) | date difference, explained | Merged `c8a4d6d` 2026-12-05 23:34 New York; the close summary says it "shipped the same day" as the QA pass (12-05). The index date is the close date |
| Build: Info Panel declutter | Lock, widen, type/tags in the header; icon tabs; Docs on one line | 2026-11-30 | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | `7560c49` |
| Build: Multi-agent workspace | Scoped keys, ChatGPT + Gemini sign-in, Drive tools, node lock | 2026-11-29 | [2026-11-27](../docs/whats-new.md#2026-11-27) · [11-28](../docs/whats-new.md#2026-11-28) · [11-29](../docs/whats-new.md#2026-11-29) | match | A record of PRs 10 to 15; each PR is on its own merge date |
| Build: Remote MCP + Grok access | Web MCP endpoint, file attach, repo linking, upload cap | 2026-11-27 | [2026-11-27](../docs/whats-new.md#2026-11-27) | match | PRs 7 to 9 |
| HV-S4 TheBrain Parity (parent) | Stops 1 to 6 | 2026-11-05 → 11-09 | 11-05 to 11-09 entries | match | One entry per date |
| ↳ Release (`hv-s4-release`) | Stops 3b, 5, 6 UI in one release | 2026-11-09 | [2026-11-09](../docs/whats-new.md#2026-11-09) | match | `fdff17e` |
| ↳ Stop 6 UI: History and Pins | History tab, revert, restore, Undo; Pins | 2026-11-09 | [2026-11-09](../docs/whats-new.md#2026-11-09) | match | |
| ↳ Stop 5: Types, tags, Markdown, named links | | 2026-11-09 | [2026-11-09](../docs/whats-new.md#2026-11-09) | match | |
| ↳ Stop 3b: Library and Move to graph | | 2026-11-09 | [2026-11-09](../docs/whats-new.md#2026-11-09) | match | |
| ↳ Stop 4: Views and Dot grid | Map · Tree · Cards; Dot grid | 2026-11-09 | [2026-11-08](../docs/whats-new.md#2026-11-08) | date difference, explained | Merged `c10abb8` 2026-11-08 23:21 New York (04:21 UTC on 11-09); the Stop 4 doc says "merged c10abb8 (2026-11-08, live before the release)" |
| ↳ Fix: Media upload | Uploads through a signed URL | 2026-11-09 | [2026-11-09](../docs/whats-new.md#2026-11-09) | match | `f3b798f` |
| ↳ Stop 6: History backend | Every write recorded with its actor | 2026-11-08 | [2026-11-08](../docs/whats-new.md#2026-11-08) | match | *Behind the scenes* line; no UI until Stop 6 UI |
| ↳ Stop 3a: Getting around | Search/Create, Back/Forward, trail, Settings + Help panel | 2026-11-08 | [2026-11-08](../docs/whats-new.md#2026-11-08) | match | `1ae294c` |
| ↳ Stop 2: Docs follow the vault + Journal tab | | 2026-11-08 | [2026-11-08](../docs/whats-new.md#2026-11-08) | match | The part every user gets (the Info Panel keeps your tab) is listed. The vault Docs sources and the Journal tab are owner-only and left out |
| ↳ Stop 1: Canvas parity | Glide, plex layout, Info Panel open; Full Graph hidden | 2026-11-07 | [2026-11-07](../docs/whats-new.md#2026-11-07) | match | `c0695a3`; rolled out 5 to 7 Nov, said on the page |
| HV-S3 Intake Surface Mockup | Capture mockup | 2026-05-09 | — | excluded: never released | Parked; never built |
| HV-S2 Asset Actions | Share, delete, info on stored assets | 2026-04-06 | [2026-04-06](../docs/whats-new.md#2026-04-06) | match | `6d7f1d3` |
| HV-S1 BeaverDAM SDK Upgrade | Library swap inside the asset code | 2026-04-06 | — | excluded: internal | `c316bfe`; nothing a user sees changed |
| ONR-S1b BeaverDAM Upload | Upload files into the asset library | 2026-04-05 | [2026-04-05](../docs/whats-new.md#2026-04-05) | match | `f7b6bf6` |
| ONR-S1 Auth0 Identity Wire | Auth0 replaces Supabase sign-in | 2026-04-05 | [2026-04-05](../docs/whats-new.md#2026-04-05) | match | `3be8bd3` |
| Hotfix 2026-11-30: Docs probe timeout | False "refused" on a slow vault | 2026-11-30 | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | `bccec9c`; *Behind the scenes* (owner-only surface) |
| Hotfix 2026-11-30: vault key | Security: fixed embed key retired | 2026-11-30 | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | `8df8220`; *Behind the scenes* |
| Hotfix 2026-11-30: `vault.chrisberno.dev` alias | Pasted URL refused | 2026-11-30 | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | `53d3e32`; *Behind the scenes* (owner-only surface) |
| Hotfix 2026-11-05: invisible links | 41% of links not drawn | 2026-11-05 | [2026-11-05](../docs/whats-new.md#2026-11-05) | match | `6c7abe1` |
| Hotfix 2026-01-25: deploy target | Deploys went to the wrong project | 2026-01-25 | — | excluded: internal | `3a31a5d`. Its effect on users is on the page: the 01-16 and 01-24 entries say they reached headvroom.com on 25 January |

## B. Every commit on app `main` (first parent, oldest first)

221 commits: `git log origin/main --first-parent` in `chrisberno/headvroom`, read 2026-12-06. Before PR merges began, work was committed straight to `main`, so every first-parent commit is a release candidate. Dates are New York dates, as in git.

| Commit | Date | Subject | Entry | Result | Note |
|---|---|---|---|---|---|
| `b940d94` | 2025-11-13 | Add project directories: components, lib, types with .gitkeep | — | excluded: internal | empty project folders |
| `c712063` | 2025-11-15 | Complete Headvroom MVP implementation | [2025-11-15](../docs/whats-new.md#2025-11-15) | match |  |
| `f7b1483` | 2025-11-15 | Add repository badges and quick start instructions | — | excluded: internal | README |
| `77c21cd` | 2025-11-16 | Streamline README and update gitignore | — | excluded: internal | README |
| `d2ebba2` | 2025-11-17 | Add Connected Nodes section and fix InfoPanel UX | [2025-11-17](../docs/whats-new.md#2025-11-17) | match |  |
| `583369f` | 2025-11-24 | Add verbose error logging to embed API for production debugging | — | excluded: internal | error logging |
| `9756289` | 2025-11-25 | docs: Add correct Vercel account info and fix wrong URLs | — | excluded: internal | developer notes |
| `aac1d6c` | 2025-11-26 | feat: Multi-graph architecture + Next.js 16 compatibility | [2025-11-26](../docs/whats-new.md#2025-11-26) | match |  |
| `3eda0bd` | 2025-11-26 | feat: Add deployment verification script | — | excluded: internal | deploy check script |
| `55fb0dd` | 2025-11-26 | feat: Add Headvroom logo to login page and header | [2025-11-26](../docs/whats-new.md#2025-11-26) | match |  |
| `41f9554` | 2025-11-27 | fix(notes): HV-001 through HV-004 - Notes editor improvements | [2025-11-27](../docs/whats-new.md#2025-11-27) | match |  |
| `f6460e0` | 2025-11-27 | chore: trigger Vercel deploy | — | excluded: internal | deploy trigger |
| `3d717b0` | 2025-11-27 | fix(notes): HV-004 enable link click to open in new tab | [2025-11-27](../docs/whats-new.md#2025-11-27) | match |  |
| `24949db` | 2025-11-27 | feat: Google Drive folder sync integration - OAuth flow with token persistence in Supabase - Folder picker for | [2025-11-27](../docs/whats-new.md#2025-11-27) | match |  |
| `1cc0981` | 2025-11-27 | chore: trigger redeploy with Google env vars | — | excluded: internal | deploy trigger |
| `5b4a374` | 2025-11-28 | fix: strongly type file source as 'url' \| 'upload' | — | excluded: internal | type fix |
| `36f7fc0` | 2025-11-30 | feat(ux): Major graph creation and node connection UX improvements | [2025-11-30](../docs/whats-new.md#2025-11-30) | match |  |
| `2d22cd4` | 2025-11-30 | chore: trigger vercel redeploy | — | excluded: internal | deploy trigger |
| `a4925ab` | 2025-11-30 | fix: correct Vercel project ID in documentation | — | excluded: internal | developer notes |
| `738023e` | 2025-11-30 | test: verify GitHub auto-deploy | — | excluded: internal | deploy test |
| `c680709` | 2025-12-01 | test: verify auto-deploy with root dir fix | — | excluded: internal | deploy test |
| `f32e680` | 2025-12-01 | test: verify fresh GitHub connection | — | excluded: internal | deploy test |
| `d743e1b` | 2025-12-01 | test: after GitHub reauth | — | excluded: internal | deploy test |
| `926834b` | 2025-12-01 | test: verify CLI git connect works | — | excluded: internal | deploy test |
| `95b6918` | 2025-12-01 | test: verify GitHub webhook -> Vercel deploy hook works | — | excluded: internal | deploy test |
| `c23dba2` | 2025-12-01 | fix: corrected Vercel root directory from 'app' to repo root | — | excluded: internal | deploy setting |
| `3189f06` | 2025-12-01 | test: verify GitHub auto-deploy after root dir fix | — | excluded: internal | deploy test |
| `a2c020c` | 2025-12-01 | feat: add version indicator to login page for deployment verification | — | excluded: internal | deploy-check label on sign-in page |
| `9bfcf38` | 2025-12-01 | fix: use verified GitHub email for auto-deploy | — | excluded: internal | deploy setting |
| `8daa46a` | 2025-12-01 | Update login page version indicator to red-test for deployment verification | — | excluded: internal | deploy-check label on sign-in page |
| `8e5e6e1` | 2025-12-30 | Add TheBrain-style 4-direction node connections | [2025-12-30](../docs/whats-new.md#2025-12-30) | match |  |
| `13693e6` | 2025-12-30 | Update Next.js 16.0.1 → 16.1.1 to fix CVE vulnerability | [2025-12-30](../docs/whats-new.md#2025-12-30) | match | Behind the scenes line |
| `b7c28d7` | 2025-12-31 | Add TheBrain-style plex mode (focus + filter view) | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `4dae67a` | 2025-12-31 | Add ELK layout engine and smooth node animations | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `5f9b55a` | 2025-12-31 | Fix ELK node overlap: increase dimensions and spacing | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `4d24653` | 2025-12-31 | Add collision resolution for full graph view | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `fe229be` | 2025-12-31 | Add collision resolution to hierarchical layout + diagnostics | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `e425f1b` | 2025-12-31 | Fix: Re-layout when switching between Focus/Full Graph views | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `ccffeb5` | 2025-12-31 | Fix: Always relayout on focus change (not just in plex mode) | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `0c18f84` | 2025-12-31 | Fix: Full Graph mode should have stable layout | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `81c3404` | 2025-12-31 | Aggressive overlap prevention | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `4c28aa6` | 2025-12-31 | Add detailed position logging at each layout step | — | excluded: internal | diagnostic logging |
| `88616b2` | 2025-12-31 | Add ELK categorization and position logging | — | excluded: internal | diagnostic logging |
| `f34dfd6` | 2025-12-31 | FIX: Prevent incremental sync from overwriting layout positions | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `eaef81e` | 2025-12-31 | Fix parent/child relationship detection in ELK layout | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `ed271b2` | 2025-12-31 | Complete rewrite: simplified layout with collision resolution | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `a997feb` | 2025-12-31 | Add single-click focus+center, improved layout effect | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `7388c11` | 2025-12-31 | Fix infinite render loop in layout effect | [2025-12-31](../docs/whats-new.md#2025-12-31) | match |  |
| `d8625db` | 2026-01-01 | Fix initial graph centering on page load | [2026-01-01](../docs/whats-new.md#2026-01-01) | match |  |
| `6a663d7` | 2026-01-01 | Complete interaction model and UX fixes | [2026-01-01](../docs/whats-new.md#2026-01-01) | match |  |
| `31634d6` | 2026-01-01 | Fix node rename visual update + logo left-alignment | [2026-01-01](../docs/whats-new.md#2026-01-01) | match |  |
| `728052f` | 2026-01-01 | Remove right handle - match TheBrain 3-handle model | [2026-01-01](../docs/whats-new.md#2026-01-01) | fixed | missing from the first draft; bullet added |
| `e9ac918` | 2026-01-01 | Decouple info panel state from focused node | [2026-01-01](../docs/whats-new.md#2026-01-01) | match |  |
| `4d0370f` | 2026-01-02 | Add Matrix page - plex-style graph dashboard | [2026-01-02](../docs/whats-new.md#2026-01-02) | match |  |
| `935c005` | 2026-01-03 | UI polish + GitHub integration | [2026-01-03](../docs/whats-new.md#2026-01-03) | match |  |
| `f0a0459` | 2026-01-03 | fix: include all repo types in GitHub repos list | [2026-01-03](../docs/whats-new.md#2026-01-03) | match |  |
| `438ec97` | 2026-01-03 | feat: paginate GitHub repos to fetch all (up to 500) | [2026-01-03](../docs/whats-new.md#2026-01-03) | match |  |
| `9b2347b` | 2026-01-03 | fix: wrap GitHub connection API responses correctly | [2026-01-03](../docs/whats-new.md#2026-01-03) | match |  |
| `34295bd` | 2026-01-03 | fix: return correct GitHubCommit structure from API | [2026-01-03](../docs/whats-new.md#2026-01-03) | match |  |
| `9d89d1e` | 2026-01-04 | feat: Add MCP server with API key authentication | [2026-01-04](../docs/whats-new.md#2026-01-04) | match |  |
| `6675581` | 2026-01-04 | fix: Update settings link to point to API keys page | [2026-01-04](../docs/whats-new.md#2026-01-04) | match |  |
| `dfc6163` | 2026-01-04 | refactor: MCP server thin client architecture | — | excluded: internal | refactor |
| `5fdf4f4` | 2026-01-04 | fix: Add MCP routes to public routes in middleware | [2026-01-04](../docs/whats-new.md#2026-01-04) | match |  |
| `1bc2629` | 2026-01-04 | feat: Unified Account Settings Panel | [2026-01-04](../docs/whats-new.md#2026-01-04) | match |  |
| `fbf3eac` | 2026-01-05 | feat: Matrix default landing + Docs modal | [2026-01-05](../docs/whats-new.md#2026-01-05) | match |  |
| `5e17a00` | 2026-01-05 | fix: help button opens docs in new tab (iframe blocked by GitHub Pages) | [2026-01-05](../docs/whats-new.md#2026-01-05) | match |  |
| `110bf9e` | 2026-01-06 | feat: Add "New Graph" button to Matrix dock | [2026-01-06](../docs/whats-new.md#2026-01-06) | match |  |
| `10a767a` | 2026-01-07 | fix: Trigger relayout when edges are added/removed | [2026-01-07](../docs/whats-new.md#2026-01-07) | match |  |
| `aaebc60` | 2026-01-07 | feat(mcp): Add write endpoint for agent CRUD operations | [2026-01-07](../docs/whats-new.md#2026-01-07) | match |  |
| `921bcb8` | 2026-01-09 | fix: React hook order in AvatarMenu, add dot background to Matrix | [2026-01-09](../docs/whats-new.md#2026-01-09) | match |  |
| `dca2bbb` | 2026-01-10 | fix: Pin supabase-js to 2.81.1 to fix type inference | — | excluded: internal | library version pin |
| `46ba59e` | 2026-01-10 | test: verify auto-deploy after GitHub reconnection | — | excluded: internal | deploy test |
| `cd96246` | 2026-01-10 | chore: remove deploy test file | — | excluded: internal | deploy test |
| `f14b79d` | 2026-01-10 | fix: Centralize viewport management to fix Matrix→graph navigation | [2026-01-10](../docs/whats-new.md#2026-01-10) | match |  |
| `bdab304` | 2026-01-12 | feat: Sprint 14 - GitHub MCP resources + project context nodes | [2026-01-12](../docs/whats-new.md#2026-01-12) | match |  |
| `46541f2` | 2026-01-16 | feat: Sprint 16 - FAQ page + InfoPanel upgrades | [2026-01-16](../docs/whats-new.md#2026-01-16) | match |  |
| `2461ddc` | 2026-01-16 | chore: Add notes folder to git for MCP agent access | — | excluded: internal | developer notes |
| `2b0b167` | 2026-01-20 | Add Content Graph Manifesto - Product vision and strategy | — | excluded: internal | product vision document |
| `cefe7af` | 2026-01-24 | feat(S17): Notion iframe integration for InfoPanel | [2026-01-24](../docs/whats-new.md#2026-01-24) | match |  |
| `3a31a5d` | 2026-01-25 | fix: Correct Vercel project.json linkage, restore auto-deploy | — | excluded: internal | deploy target fix (hotfix 2026-01-25); it put the 01-16 and 01-24 work live, noted on those entries |
| `406f489` | 2026-03-07 | feat: Add Docs tab to InfoPanel with embedded DevDocs viewer | [2026-03-07](../docs/whats-new.md#2026-03-07) | match |  |
| `0e4fa86` | 2026-03-08 | Add Claude settings and update tsbuildinfo | — | excluded: internal | developer settings |
| `82c98be` | 2026-03-08 | Fix deploy script: correct project name from app to headvroom | — | excluded: internal | deploy script |
| `ffb19c7` | 2026-03-08 | Add Obsidian DevDocs FAQ entry to Integrations section | [2026-03-07](../docs/whats-new.md#2026-03-07) | date-mismatch (explained) | one FAQ answer, folded into the Docs tab entry |
| `78325ae` | 2026-04-04 | feat: BeaverDAM integration — browse and attach assets to nodes | [2026-04-04](../docs/whats-new.md#2026-04-04) | match |  |
| `3d98c4a` | 2026-04-04 | fix: skip email ownership check for MVP (internal users only) | — | excluded: internal | internal check removed |
| `3be8bd3` | 2026-04-05 | feat(ONR-S1): Auth0 identity wire — replace Supabase auth with onreb.ai Auth0 | [2026-04-05](../docs/whats-new.md#2026-04-05) | match |  |
| `566cfce` | 2026-04-05 | fix: Auth0 SDK uses /auth/* routes, not /api/auth/* | [2026-04-05](../docs/whats-new.md#2026-04-05) | match |  |
| `f7b6bf6` | 2026-04-05 | feat(ONR-S1b): BeaverDAM file upload from HeadVRoom | [2026-04-05](../docs/whats-new.md#2026-04-05) | match |  |
| `f3a4d63` | 2026-04-05 | fix: BeaverDAM tenants route — server-side auth0_user_id filter | [2026-04-05](../docs/whats-new.md#2026-04-05) | match |  |
| `c316bfe` | 2026-04-06 | ONR-S1c: upgrade BeaverDAM integration to @directus/sdk | — | excluded: internal | HV-S1 SDK swap, no visible change |
| `961cf2f` | 2026-04-06 | feat: god-mode tenant access for admin/ceo roles | — | excluded: internal | operator-only (admin/ceo roles) |
| `257bd7e` | 2026-04-06 | debug: temporary session inspection endpoint | — | excluded: internal | temporary debug route |
| `5fae0fb` | 2026-04-06 | fix: include Auth0 app_metadata custom claims in session | — | excluded: internal | sign-in plumbing |
| `6cb12fc` | 2026-04-06 | fix: type cast idTokenClaims for custom claim access | — | excluded: internal | type fix |
| `7d8dbe0` | 2026-04-06 | fix: capture all onreb.ai namespace claims from ID token | — | excluded: internal | sign-in plumbing |
| `5205fb5` | 2026-04-06 | cleanup: remove debug session endpoint, Auth0 claims working | — | excluded: internal | debug route removed |
| `6d7f1d3` | 2026-04-06 | HV-S2: add share, delete, and info actions to BeaverDAM assets | [2026-04-06](../docs/whats-new.md#2026-04-06) | match |  |
| `0ace53b` | 2026-04-06 | fix: hardcode BeaverDAM token fallback — stop the madness | — | excluded: internal | config fallback |
| `4bd948c` | 2026-06-24 | Merge pull request #2 from chrisberno/codeboarding-import-v0 | — | excluded: internal | developer tool in tools/, not in the app |
| `d32ee3f` | 2026-06-24 | Add canonical-home header; reconcile casing to HeadVroom (closes HV-2) | — | excluded: internal | README |
| `48fe728` | 2026-07-04 | Public graph share: /share/<graphId> honors is_public (full-fidelity read-only view) (#3) | [2026-07-04](../docs/whats-new.md#2026-07-04) | match |  |
| `a543e64` | 2026-07-05 | chore: re-trigger production deploy under account-member author (unblocks PR #3 build) | — | excluded: internal | deploy trigger |
| `d525426` | 2026-07-05 | security: remove committed .env.vercel.check (live secrets) and gitignore it | — | excluded: internal | secret file removed from repo |
| `fc7c935` | 2026-07-05 | chore: trigger production deploy (associable committer) | — | excluded: internal | deploy trigger |
| `8120707` | 2026-10-20 | chore: redeploy for BEAVERDAM_DIRECTUS_URL -> dam.beaverdam.cc (BeaverDAM off-Fly cutover) | — | excluded: internal | host move (BeaverDAM) |
| `f2560b4` | 2026-10-20 | BeaverDAM: beaverdam.fly.dev → dam.beaverdam.cc (host migration 2026-10-20) | — | excluded: internal | host move (BeaverDAM) |
| `6c7abe1` | 2026-11-05 | hotfix: restore hidden right-source handle so lateral/untyped edges render | [2026-11-05](../docs/whats-new.md#2026-11-05) | match |  |
| `96d3015` | 2026-11-05 | HV-S4 Task 1: edges stay attached to nodes during the layout glide | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `2359621` | 2026-11-06 | HV-S4: stop the click-refocus wiggle | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `6c6b766` | 2026-11-06 | HV-S4 Task 2: text-label nodes, boxed active node, hollow gates | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `367717d` | 2026-11-06 | HV-S4 Task 3: thin neutral edges, merged trunk, midpoint direction mark | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `f2a246c` | 2026-11-06 | HV-S4 Task 4: spotlight background, hidden minimap and zoom controls | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `a8c0191` | 2026-11-06 | HV-S4 Task 5: sibling dimming on edge select | [2026-11-07](../docs/whats-new.md#2026-11-07) | fixed | missing from the first draft; bullet added |
| `4cf32fd` | 2026-11-06 | HV-S4 Task 6: embed canvas matches the app canvas; themes reach the canvas | [2026-11-07](../docs/whats-new.md#2026-11-07) | fixed | missing from the first draft; bullet added |
| `9dca632` | 2026-11-06 | HV-S4 fix: glide reaches its target exactly, with no settle snap | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `94e9ec5` | 2026-11-06 | HV-S4 fix: edges leave and enter through facing gates | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `9ae3a52` | 2026-11-06 | HV-S4 fix: gates hug the label on non-active nodes | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `40fd653` | 2026-11-06 | HV-S4 fix: a refocus re-renders only what changes | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `7edfb95` | 2026-11-06 | HV-S4 fix: no frame drops an edge whose two nodes are drawn | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `970defb` | 2026-11-06 | HV-S4 fix: share page resolves server-side, no console errors (T17) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `8936ec5` | 2026-11-06 | HV-S4 fix: entering Focus View returns the camera to zoom 1 | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `66a6c60` | 2026-11-06 | HV-S4 fix: force and organic layouts are frozen (T13) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `a65603a` | 2026-11-06 | HV-S4 fix: the outgoing active box drops its fill at once | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `56bd46a` | 2026-11-06 | HV-S4 fix: cut the work in the refocus frame (T9) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `a00192e` | 2026-11-06 | HV-S4 fix: each edge declares the gates it is drawn to (T1) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `352acca` | 2026-11-06 | HV-S4 fix: share page camera fits on open, centres on refocus | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `e499b06` | 2026-11-06 | HV-S4 fix: no flushSync from inside a React effect | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `70a700a` | 2026-11-06 | HV-S4 fix: mid-glide edges never leave their gate pointing away | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `99f2d25` | 2026-11-06 | HV-S4 fix: an interrupted share refocus settles where a clean one does | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `d059b36` | 2026-11-06 | HV-S4 fix: the glide lands decisively, no long tail | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `3a4de3e` | 2026-11-06 | HV-S4 fix: the first view sits where every refocus puts it | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `da89d57` | 2026-11-06 | HV-S4 fix: a Full Graph refocus glides the camera, the map stays put | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `15cb7c3` | 2026-11-06 | HV-S4 fix: one Full Graph map, however you got there | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `8d82ba6` | 2026-11-06 | HV-S4 fix: a new node set and its edges reach React Flow together (T2) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `83f5998` | 2026-11-06 | HV-S4 fix: a lateral refocus no longer slides two boxes through each other | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `f4ac84e` | 2026-11-06 | HV-S4 fix: nodes and edges fade out and glide in, nothing pops | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `2380ade` | 2026-11-06 | HV-S4 fix: no long frame on a refocus, the first one included (T9) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `7eaaa04` | 2026-11-06 | HV-S4 fix: the minimap shows wherever the pointer is over it | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `1585380` | 2026-11-06 | HV-S4 fix: Escape closes the edge and node context menus | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `b9c4bcc` | 2026-11-06 | HV-S4 fix: the glide takes TheBrain's 600 ms on easeOutQuad | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `5cf438a` | 2026-11-06 | HV-S4 fix: arriving nodes grow out of their parent, leaving ones slide away | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `e616e4f` | 2026-11-06 | HV-S4 fix: an interrupted refocus never drops an edge mid-fade | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `99f3789` | 2026-11-06 | HV-S4 fix: settled edges draw the same after an interrupted click | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `263d57a` | 2026-11-06 | HV-S4 fix: the active box ramps in and out instead of popping | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `27fb8e2` | 2026-11-06 | HV-S4 fix: Focus View frames the whole settled view, zoom on the glide | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `83dace0` | 2026-11-06 | HV-S4 fix: the camera never moves for a node's width | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `cbe068e` | 2026-11-06 | HV-S4 fix: a new node in Full Graph no longer refits the whole map | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `319e549` | 2026-11-06 | HV-S4 fix: becoming the active node is a ramp, not a one-frame jump | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `cb58953` | 2026-11-06 | HV-S4 fix: a Full Graph refocus does less work per node and per frame | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `509b128` | 2026-11-06 | HV-S4 fix: adding or removing a node never moves the Full Graph map | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `e484a96` | 2026-11-06 | HV-S4 fix: an edge's gates depend only on its two nodes' positions | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `6c79a6c` | 2026-11-06 | HV-S4 fix: a gate is easy to grab, and a near miss no longer pans | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `fffaf64` | 2026-11-06 | HV-S4 fix: one title per node, moved instead of cross-faded | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `40edebb` | 2026-11-06 | HV-S4 fix: a drag between two nodes stores the relationship it draws | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `b36f59e` | 2026-11-06 | HV-S4 fix: the first refocus after a load lays the page out once per node | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `fc076af` | 2026-11-06 | HV-S4 fix: a top-gate drop stores the new node as the parent | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `8ce1c68` | 2026-11-06 | HV-S4 fix: the right gate starts a connection like the left one | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `ee46110` | 2026-11-06 | HV-S4 fix: the title ramp moves and fades, it never re-shapes text | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `2c4d275` | 2026-11-06 | HV-S4 fix: a node dropped from a shown node's gate stays in Focus View | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `5e03f2b` | 2026-11-06 | HV-S4 fix: nodes arriving in a refocus read their labels in one layout | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `5609fad` | 2026-11-06 | HV-S4 fix: a link or dropped node is drawn the moment the mouse is released | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `b092865` | 2026-11-06 | HV-S4 fix: releasing a link anywhere over a node connects to it | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `ac15922` | 2026-11-06 | HV-S4 fix: a dropped node shows its title on its first frame | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `5f159c3` | 2026-11-06 | HV-S4 layout: Focus View lays out as TheBrain's plex | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `bb279cc` | 2026-11-06 | HV-S4 layout: Info Panel open by default; the camera follows it | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `3810690` | 2026-11-06 | HV-S4 layout: no two solid boxes overlap mid-glide in Focus View | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `741c297` | 2026-11-06 | HV-S4 layout: a node that would swing hops instead | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `248fd45` | 2026-11-06 | Info Panel toggle in the graph header | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `ac17e3f` | 2026-11-06 | Info Panel: opens without a jump, never steals focus or text | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `b960271` | 2026-11-06 | Info Panel: open at page load means in place, no slide-in | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `b62df6f` | 2026-11-06 | HV-S4 layout: Focus View refocus motion fixes (QA r13) | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `126522d` | 2026-11-06 | HV-S4 layout: one React render per glide frame | [2026-11-07](../docs/whats-new.md#2026-11-07) | covered: piece of a stop | HV-S4 Stop 1 rolled out 5–7 Nov; entry dated when the stop was finished on main (c0695a3), as the index does |
| `44b944b` | 2026-11-07 | HV-S4 layout: no link through the active node's label (QA r14 item B) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `3a945c1` | 2026-11-07 | HV-S4 layout: every visible node walks its path at the glide curve's speed (QA r14 item A) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `aa4f60b` | 2026-11-07 | HV-S4 layout: clear the active label sideways, not by stacking up (QA r15 item 2) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `6726401` | 2026-11-07 | HV-S4 layout: a link morphs between curve and bus (QA r15 item 1) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `0a1e361` | 2026-11-07 | HV-S4 layout: breadcrumb is an inset in the Focus View fit (QA r16 item 1) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `bdc0d0c` | 2026-11-07 | HV-S4 layout: an edge cut short in its fade-out fades back in from 0 (QA r16 item 2) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `21777b0` | 2026-11-07 | HV-S4 layout: gates filled when linked, hollow when unused (walk ruling 1) | [2026-11-07](../docs/whats-new.md#2026-11-07) | fixed | missing from the first draft; bullet added |
| `c0695a3` | 2026-11-07 | HV-S4 layout: Focus View only; Full Graph not reachable (walk ruling 2) | [2026-11-07](../docs/whats-new.md#2026-11-07) | match |  |
| `45c9fce` | 2026-11-07 | HV-S4 Stop 2 Task 1: vault source registry (Onreb, chrisberno.dev, Connie; edit/create URL builders) | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `8c5f085` | 2026-11-07 | HV-S4 Stop 2 Task 2: pure vault path resolver (start, override, unlink, oldest parent) + Vitest F1 tests | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `c3ae7f6` | 2026-11-07 | HV-S4 Stop 2 Task 3: owner-only vault pass and page-probe routes (server-side existence check, nearest page, e | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `dbad4be` | 2026-11-07 | HV-S4 Stop 2 Tasks 4+5: Docs tab vault sources (page, empty state with Create/Show nearest, not linked, owner- | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `a550298` | 2026-11-07 | HV-S4 Stop 2 Task 6: Info Panel keeps the picked tab across refocus (O7); every tab keyed per node; Notes flus | [2026-11-08](../docs/whats-new.md#2026-11-08) | covered: piece of a stop | HV-S4 Stop 2 pieces reached main 7 Nov; entry dated when the stop was finished (cf0d500), as the index does |
| `a9d9371` | 2026-11-07 | HV-S4 Stop 2 Task 7: owner-only journal route (server-side read door, 365 New York days, no-store, no text in  | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `f2a54a2` | 2026-11-07 | HV-S4 Stop 2 Tasks 8+9: Journal tab (owner-only, 365-day New York grid, 5 shades, newest-first list, click-to- | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `917fbb8` | 2026-11-07 | HV-S4 Stop 2 Task 11: in-app FAQ covers vault starting point, slug, override, unlink, source choice, empty sta | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `86cc788` | 2026-11-07 | HV-S4 Stop 2 fix (QA T10): click a day scrolls whichever ancestor scrolls the list, so the day's first entry r | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `b912ff0` | 2026-11-07 | HV-S4 Stop 2 fix (QA T23c): login redirect from the vault and journal routes carries Cache-Control: no-store ( | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `40767da` | 2026-11-07 | HV-S4 Stop 2 fix (QA intel, Connie root): a vault with no pass is 'existence unknown', so Create is never offe | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `d3b4755` | 2026-11-07 | HV-S4 Stop 2 fix (QA T22 intel): FAQ slug rule says other characters are dropped | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `3949a87` | 2026-11-07 | HV-S4 Stop 2 fix (QA A14): no-pass Edit opens a repo-scoped GitHub code search for <path>.md or <path>/index.m | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `f73d117` | 2026-11-08 | HV-S4 Stop 2 Task 12: Connie vault pass (CONNIE_VAULT_EMBED_SECRET, server only); real slugs and files from it | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `6e6d673` | 2026-11-08 | HV-S4 Stop 2 fix (CEO walk): vault paths are case-sensitive. Starting point and override accept capitals (stil | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `cf0d500` | 2026-11-08 | HV-S4 Stop 2 fix (QA run 5): Docs panel follows a starting point moved to another vault at once (page, pass, E | — | excluded: owner-only | Journal tab and vault Docs sources open only for the account owner |
| `1ae294c` | 2026-11-08 | Merge HV-S4 Stop 3a: getting around (Search/Create, Back/Forward, bottom trail, Settings + Help side panel) | [2026-11-08](../docs/whats-new.md#2026-11-08) | match |  |
| `655e613` | 2026-11-08 | Merge HV-S4 Stop 6: history backend (migration 014, actor on every write, restore) | [2026-11-08](../docs/whats-new.md#2026-11-08) | match | Behind the scenes line |
| `38741f4` | 2026-11-08 | Remove unused Breadcrumb component (HV-S4-3a-3: replaced by the Stop 3a trail, never mounted) | — | excluded: internal | unused component removed |
| `0de2681` | 2026-11-08 | Remove leftover diagnostics routes (debug-env, test-env leaked service-role key prefix) and unused GraphToolba | — | excluded: internal | leftover diagnostics removed |
| `c10abb8` | 2026-11-08 | Merge HV-S4 Stop 4: views (Map/Tree/Cards switcher, Dot grid) | [2026-11-08](../docs/whats-new.md#2026-11-08) | match |  |
| `bcb6ab3` | 2026-11-09 | Merge HV-S4 Stop 3b: library home + Move to graph (QA GREEN run 3) | [2026-11-09](../docs/whats-new.md#2026-11-09) | match |  |
| `f3b798f` | 2026-11-09 | Merge media upload fix: Media tab upload/delete via /api/media (Auth0 sub was used as the storage folder; QA G | [2026-11-09](../docs/whats-new.md#2026-11-09) | match |  |
| `fdff17e` | 2026-11-09 | Merge HV-S4 release: Stop 3b library + move, Stop 5 types/tags, Stop 6 UI history/pins (QA GREEN; production 0 | [2026-11-09](../docs/whats-new.md#2026-11-09) | match |  |
| `306b3a6` | 2026-11-26 | Merge pull request #5 from chrisberno/brand/head-mark | — | excluded: internal | brand files in repo, not in the app |
| `37b0d9c` | 2026-11-27 | Merge pull request #7 from chrisberno/spok/remote-mcp-endpoint | [2026-11-27](../docs/whats-new.md#2026-11-27) | match |  |
| `36bac53` | 2026-11-27 | Merge pull request #8 from chrisberno/spok/remote-mcp-expand | [2026-11-27](../docs/whats-new.md#2026-11-27) | match |  |
| `cf9a336` | 2026-11-27 | Merge pull request #9 from chrisberno/spok/mcp-fixes | [2026-11-27](../docs/whats-new.md#2026-11-27) | match |  |
| `9a19212` | 2026-11-27 | Merge pull request #10 from chrisberno/spok/scoped-keys | [2026-11-27](../docs/whats-new.md#2026-11-27) | match |  |
| `edd966e` | 2026-11-27 | Merge pull request #11 from chrisberno/spok/mcp-oauth | [2026-11-27](../docs/whats-new.md#2026-11-27) | match |  |
| `62fc071` | 2026-11-27 | Merge pull request #12 from chrisberno/spok/mcp-read-tools | [2026-11-27](../docs/whats-new.md#2026-11-27) | match |  |
| `768c83d` | 2026-11-28 | Merge pull request #13 from chrisberno/spok/mcp-drive-tools | [2026-11-28](../docs/whats-new.md#2026-11-28) | match |  |
| `7e18424` | 2026-11-29 | Merge pull request #14 from chrisberno/spok/mcp-node-lock | [2026-11-29](../docs/whats-new.md#2026-11-29) | match |  |
| `7109cb5` | 2026-11-29 | Merge pull request #15 from chrisberno/spok/mcp-oauth-dcr | [2026-11-29](../docs/whats-new.md#2026-11-29) | match |  |
| `53d3e32` | 2026-11-30 | HOTFIX: accept vault.chrisberno.dev as an alias of the chrisberno.dev vault | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | owner-only; Behind the scenes line |
| `7560c49` | 2026-11-30 | Info panel: less chrome above the content | [2026-11-30](../docs/whats-new.md#2026-11-30) | match |  |
| `8df8220` | 2026-11-30 | Vault: chrisberno.dev uses the short-lived hv_t pass; fixed embed key removed | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | owner-only; Behind the scenes line |
| `bccec9c` | 2026-11-30 | Vault probes: wait 8 s and retry a timed-out page check once | [2026-11-30](../docs/whats-new.md#2026-11-30) | match | owner-only; Behind the scenes line |
| `c8a4d6d` | 2026-12-05 | Merge pull request #16 from chrisberno/hv-s5-library | [2026-12-05](../docs/whats-new.md#2026-12-05) | match |  |
| `9eef349` | 2026-12-06 | Merge pull request #17 from chrisberno/hv-s7-sharing | [2026-12-06](../docs/whats-new.md#2026-12-06) | match |  |

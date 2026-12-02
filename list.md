# State platform: fixes and features

Scope: the signed-in product only (`app/(app)`, `components/app`, `lib`, `db`). The landing, auth and other static pages are out of scope. No integrations and no AI, as asked. Every item stays inside the rules in `AGENTS.md` (one owner plus throwaway demos, no gamification, deterministic metrics, white/black/accent).

This list comes from reading the code, not from running the app. Items marked **verify** are likely from the code but need a check in the browser before work starts.

**Priority:** P0 = wrong or broken today, P1 = big gain in daily use, P2 = polish or later.
**Size:** S = under half a day, M = one to two days, L = more.

Every new write follows the existing path: Zod schema in `lib/validation/index.ts`, mutation in `lib/mutations.ts` (with `assertWritable`), Server Action in `app/(app)/actions.ts`, and a case in `scripts/authz-check.ts`. The steps below do not repeat that each time.

---

## Part A. Errors to fix

### A1. Timezone is always UTC (P0, M)
`users.timezone` defaults to `"UTC"` and nothing in the app ever writes it. Settings shows it read-only. So "today", day boundaries, due dates (stored as 23:59 UTC), commit times and the commit-hours chart are wrong for anyone not in UTC. The October usability run reported this (F3) and it is still open.

1. Add `setTimezoneSchema` (`timezone: string`, accepted only if `new Intl.DateTimeFormat("en", { timeZone })` does not throw).
2. Add `setTimezone(actor, input)` in `lib/mutations.ts`. In the same transaction, move open tasks' `dueAt` so each keeps its calendar day: read the day in the old zone, write 23:59 of that day in the new zone. Do the same for objective deadlines.
3. Add `setTimezoneAction`.
4. In `settings/account/page.tsx`, replace the read-only row with a select of `Intl.supportedValuesOf("timeZone")` and a "Use this device: Asia/Kolkata" button.
5. Add a small client component in `components/app/shell.tsx` that compares the browser zone with the saved one. For a demo account, set it silently in `lib/demo/workspace.ts` at seed time (pass the zone from `demo-starter.tsx`). For the owner, show one notice: "Your device is on Asia/Kolkata. Switch?" with a Switch action.
6. Add the zone abbreviation next to times in `CommitLedger` day headers (one mono label per group, not per row).

### A2. Consistency counts days before the account existed (P0, S)
`calculateConsistency(m.activeDays, days)` in `metrics-view.tsx:133` divides by the whole period. A new account shows 3% on day one (usability finding F4). The same applies to the ticker's `Active x/7`, Activity's "Active days", the project table's `activeDays/days` and the zero-day statistics.

1. In `getMetrics`, also return `eligibleDays = min(days, days since the earlier of account creation and first commit, counted in the viewer's zone, today included)`.
2. Use `eligibleDays` as the denominator everywhere listed above.
3. Change the formula line to `12 ÷ 18 eligible days` so the number stays explainable.
4. Update `AGENTS.md` only if the wording of the Consistency formula needs it (it already says "Eligible Days").

### A3. Shortcut list is wrong (P0, S)
`settings/preferences/page.tsx:19` says `G P` opens Board. The handler in `shell.tsx:98` uses `G B`. Projects has no shortcut.

1. Create `lib/shortcuts.ts` with one list: keys, label, target.
2. Build the key handler, the palette hints and the Preferences table from that list.
3. Add `G P` (Projects) and `G S` (Settings).

### A4. No error or not-found pages (P0, S)
There is no `error.tsx`, `not-found.tsx` or `global-error.tsx` anywhere under `app/`. A thrown query error or a wrong project slug falls through to the framework default, outside the product look, with no next step.

1. Add `app/(app)/error.tsx` (client component): short title, "Try again" (calls `reset`), "Open Today" link.
2. Add `app/(app)/not-found.tsx` with the same layout and a link back to the parent list.
3. Add `app/global-error.tsx` for failures in the root layout.
4. Log the error digest to the console only; show no stack to the user.

### A5. A dead task or commit link shows nothing (P0, S)
`Drawers` in `components/app/drawers.tsx` returns `null` when `?task=` or `?commit=` points at a deleted or unknown id. The page loads with no feedback.

1. When an id is present but not found, render a `DetailDrawer` with an empty state: "Task not found" and a Close button.
2. Closing removes the param as it does now.

### A6. Closing a panel leaves a duplicate history entry (P1, S)
Opening a task pushes `?task=…`. Closing calls `router.replace` (`detail-drawer.tsx:56`). History is then `page → page`, so Back appears to do nothing once.

1. When opening from inside the app, mark it (for example `sessionStorage` key with the current history length).
2. On close, call `router.back()` if the mark matches; otherwise keep `replace` (deep link case).
3. Apply the same in `closePanel` in `task-actions.tsx`.

### A7. Panel links keep stale params (P1, S)
`withParam` in `task-row.tsx:53` copies every existing param. Opening a task while `?commit=` is set gives a URL with both; `capture=1` also rides along.

1. In `withParam`, drop `task`, `commit` and `capture` before setting the new key.

### A8. Drag on touch screens (P0, S, verify)
The board uses only `PointerSensor` with a 6 px distance (`kanban.tsx:133`) and cards do not set `touch-action`. On a phone the browser usually takes the gesture as a scroll and cancels the drag.

1. Replace `PointerSensor` with `MouseSensor` (distance 6) plus `TouchSensor` (`delay: 180, tolerance: 8`).
2. Keep page scroll working: long-press drags, a quick swipe scrolls.
3. Test on iOS Safari and Android Chrome with the stacked single-column layout.

### A9. Done column is in the wrong order (P1, S)
Done cards follow manual position. Cards moved by the menu or in a sorted view are appended, so the newest completion sits at the bottom.

1. Add `completedAt` to `BoardCard` in `board-view.tsx`.
2. In `Kanban`, always order the Done column by `completedAt` descending, whatever the sort bar says.
3. Disable in-column reorder for Done (use the existing `noReorder` strategy).

### A10. Two quick moves can flicker (P1, M, verify)
`React.useEffect(() => setCards(initial), [initial])` in `kanban.tsx:91` replaces local state on every server refresh. If a second move is still in flight when the first one's refresh lands, the second card can jump back and then forward.

1. Keep a map of pending moves (`taskId → { columnId, afterTaskId }`).
2. When `initial` changes, apply the pending moves on top of it before `setCards`.
3. Remove a move from the map when its action resolves.
4. Reproduce first: drag two cards within one second on a throttled network.

### A11. An execution objective's completion time changes on every load (P1, S)
`getObjectives` (`db/queries/index.ts:721`) returns `completedAt: new Date()` when the target is reached and nothing is stored.

1. When the sum reaches the target, find the commit that crossed it (running sum ordered by `createdAt`) and use its time.
2. Or simpler: on the first read that sees it complete, store `completedAt` once with an `update … where completed_at is null`.

### A12. Unknown `#project` in capture is dropped silently (P1, S)
`captureTask` removes the `#word` from the title and saves with no project when the slug does not match. The preview says "unknown project" but Enter still saves.

1. In `QuickCapture`, when the slug is unknown, show two inline buttons under the field: "Create project #word" and "Keep as text".
2. "Create" calls `createProjectAction` (name = the word, slug = the word), then captures.
3. "Keep as text" submits with the token escaped (`\#word`), which the parser already supports.

### A13. Capture help promises something that does not work (P0, S)
The Inbox hint says `@name to assign` (`inbox/page.tsx`). Only `@me` is accepted; any other name is rejected with an error.

1. Remove the `@name` part of the hint.
2. Decide whether to keep parsing `@` at all in a single-person product. Simplest: stop parsing it, so `@` stays in the title.

### A14. The date in the top bar goes stale overnight (P1, S)
`dateLabel` and the ticker are rendered on the server. A tab left open past midnight shows yesterday's date and yesterday's "Today +N" until something triggers a refresh.

1. In `AppShell`, set a timer for the next local midnight (viewer zone) and call `router.refresh()`.
2. Also refresh on `visibilitychange` when the tab has been hidden for more than five minutes.

### A15. Typed text is lost when "Log work" closes (P1, S)
`AGENTS.md` requires a warning on unsaved changes. The commit dialog in `shell.tsx` is uncontrolled and resets on close; Escape or a click on the scrim discards the message.

1. Hold the message, project and weight in state that survives close.
2. Reopening shows the draft; clear it only after a successful commit or an explicit "Discard".
3. Do the same for the capture field on Today (keep the draft in `sessionStorage`).

### A16. Lists without a limit (P1, S)
`AGENTS.md`: bound every list query. These are unbounded: `getToday` (active, overdue, completed), `getProjects`, the cycle query in `getMetrics`, tag lookups in `withTags` and `getCommitDetail`.

1. Add `limit` to each (Today lists 100, projects 200, cycles 5000, tags 50 per item).
2. Where a list is cut, show `100+` in the panel aside and link to the full view.

### A17. Project table and project page disagree (P1, S)
`getProjects` counts "7d" and "30d" with `now() - interval`. Every other number uses local-day windows (`localDayStart`). The same project can show different totals on the two screens.

1. Pass `tz` into `getProjects` and use `localDayStart(tz, 6)` and `localDayStart(tz, 29)`.

### A18. Every write re-renders everything (P1, M)
`run()` in `actions.ts` calls `revalidatePath("/", "layout")`. Changing a priority re-runs the layout queries (including the aggregated `getProjects`) and the whole page.

1. In the layout, replace `getProjects` with a light query (id, name, slug only).
2. Tag reads with `unstable_cache` tags or pass a `paths` list per action (`moveTask` → board, today; `editCommit` → history, activity).
3. Measure with the existing `scripts/bench.mjs` before and after; target under 500 ms per mutation.
4. Batch the per-objective sum in `getObjectives` into one grouped query (it runs one query per objective now).

### A19. Old work becomes unreachable (P1, M)
History stops at 250 commits with a `+` and no way to go further. The board hides Done cards after 14 days with no pointer to where they went.

1. History: cursor pagination (`?before=<commit time>`), "Older" link at the bottom. See C26 for filters.
2. Board Done column: add a footer row, "Older in History →", linking to History filtered to task commits.

### A20. Recurring task plus reopen leaves a duplicate (P2, S)
Completing a recurring task queues the next one. Reopening the first one leaves both open.

1. In `moveTask`, on reopen, find the child (`recurrenceParentId = task.id`). If it is untouched (still in a backlog column, never started, same title), soft-delete it in the same transaction.
2. Say so in the notice: "Reopened. Next occurrence removed."

### A21. Notices cut long titles and cannot be paused (P2, S)
`notice.tsx` truncates to one line, shows one notice at a time, and gives Undo eight seconds with no pause. The focus ring uses `#001A33`, a leftover colour.

1. Allow two lines (`line-clamp-2`), keep the full text in `title`.
2. Pause the timer while the pointer is over the notice or focus is inside it.
3. Replace `#001A33` with the standard focus ring.
4. Keep the last notice reachable: `Z` runs the most recent Undo while it is still valid.

### A22. Session expiry is a dead end (P1, S)
When the session ends, actions return "Your session has ended. Sign in again." as plain error text inside whatever form was open.

1. Add a `code` field to `ActionResult` failures.
2. In one shared client helper, on `unauthenticated`, redirect to `/login?next=<current URL>`.

### A23. A demo can vanish mid-session, and sign-out can fail silently (P2, S)
`pruneDemos` in `lib/demo/session.ts` deletes any demo account older than six hours whenever another visitor starts a demo. A visitor still working at that point loses everything with no warning; the banner only mentions sign-out and tab close. Separately, `SignOutButton` re-enables itself and says nothing when `signOutAction` fails.

1. Prune on last activity, not creation: compare against the newest `sessions.updatedAt` for the account.
2. Add the limit to the banner: "Sample data. Deleted on sign-out, tab close or after 6 hours idle."
3. In `sign-out-button.tsx`, show a notice on failure: "Could not sign out. Try again."

### A24. The Throughput tile mixes two counts (P1, S)
In `metrics-view.tsx` the Throughput and "Tasks done" values come from `m.tasksCompleted` (rows in `tasks` with `completedAt`), while their change arrows and sparklines come from `daily.tasks` (commits that carry a task id). Imported done tasks without a commit, and reopened tasks, make the two differ, so a tile can show a value and a change that do not belong together.

1. Choose one source. Recommended: `tasks.completedAt`, because Throughput is defined on tasks.
2. Add a per-day completed-tasks series to `getMetricSeries` (the `flow.completed` list already has it) and use it for the value, the arrow and the sparkline.
3. Velocity and Execution show the same arrow and the same sparkline; give Velocity the rolling 7-day mean instead.

### A25. Objective status is misleading at the edges (P2, S)
`objectivePosition` in `lib/metrics/index.ts` returns "on track" for an objective with no deadline, where there is nothing to be on track against, and "behind" for one whose deadline has passed.

1. Add two statuses: `open` (no deadline) and `overdue` (deadline passed, target not reached).
2. Show `open` as a neutral chip with the current velocity; show `overdue` with the days past.
3. Cover both in the unit tests (E1).

---

## Part B. Inconsistencies

### B1. A fourth colour is in use (P1, S)
`#B42318` (red) appears 18 times: field errors, Delete, overdue, critical priority. `AGENTS.md` allows only accent, black, white and greys.

Pick one and apply it everywhere:
- **Option 1 (recommended):** make it official. Add `--danger: #B42318` to `styles/tokens.css`, a `text-danger` utility, and one line in `AGENTS.md` limiting it to errors, destructive actions and overdue. Replace the 18 literals.
- **Option 2:** remove it. Errors become `#0A0A0A` with a warning glyph; overdue and critical use weight and glyph only.

### B2. Blur on some scrims (P2, S)
Five overlays use `backdrop-blur` (`shell.tsx` ×3, `objectives.tsx`, `project-dialog.tsx`); the drawer scrim does not. `AGENTS.md` bans `backdrop-filter` for scroll cost.

1. Create one `.app-scrim` class in `styles/product.css` (`bg-black/30`, no blur) and use it for every overlay.

### B3. Three date and number locales (P1, M)
Server formatting is fixed to `en-GB` dates and `en-IN` numbers (`lib/format.ts`). Client notices use the browser locale (`task-actions.tsx:64`, `quick-capture.tsx:102`). One screen can show two date styles.

1. Add a `locale` preference (default from `Accept-Language`, see C44).
2. Pass it through `getViewer` and into every `format*` function.
3. Send the same locale to client components as a prop; stop using `undefined`.

### B4. Three ways to edit inside one panel (P1, M)
In the task panel: the title needs a pencil, then Save or Cancel; selects save on change; the due date sits under "Actions" with its own Set button.

1. Move Due into Properties as a date field that saves on change, with a Clear control.
2. Make the title click-to-edit: Enter or blur saves, Escape cancels. Keep the pencil as a visible hint.
3. "Actions" then holds only Move and Delete.

### B5. Task tags and descriptions are visible but not editable (P1, M)
Tags show as chips and descriptions as text, but both can only arrive through import. Commit tags are editable.

1. See C15 (description) and C16 (tags).

### B6. Menus use two different surfaces (P2, S)
The card menu in `kanban.tsx` uses `.app-card`; the sort menu in `board-sort.tsx` uses `.app-overlay`.

1. Use `.app-overlay` for every menu. Fix the wording in `AGENTS.md`, which lists "menus" under both.

### B7. High and Critical look the same (P2, S)
`PriorityMark` draws three bars for both; only the colour and the word differ.

1. Give Critical its own glyph (three bars plus a mark above), so it does not rest on colour.

### B8. History filter uses ids, projects use slugs (P2, S)
`/platform/history?project=<uuid>` against `/platform/projects/<slug>`.

1. Switch the History param to the slug. Accept the old id form for one release and redirect.

### B9. Archived projects cannot be filtered in History (P2, S)
The filter row lists live projects only, but their commits are in the ledger.

1. Append archived projects after a divider, greyed.

### B10. Leftovers from the multi-user version (P1, S)
The product has one person per workspace, but the UI still shows people: "Owner" and "Created by" in the task panel, "Author" in the commit panel, `showAssignee` and `showPeople` props, the "view-only access" error. Comments still mention payment and plans (`lib/accounts/provision.ts`, `app/api/search/route.ts`, `app/api/export/route.ts`).

1. Remove the three rows from `details.tsx`.
2. Remove `showAssignee`, `showPeople`, `Avatar` use and the `assigneeName` field from card data.
3. Correct the stale comments.

### B11. Things that look clickable but are not (P1, M)
- The circle at the start of every `TaskRow` looks like a checkbox.
- A board card lifts on hover, but only the title text is a link.
- Execution graph cells can be read with arrow keys but do nothing.

1. Circle: make it the complete control (C2).
2. Card: make the whole face open the task (a stretched link under the menu button); drag still starts after 6 px.
3. Graph: C27.

### B12. Small hit targets on phones (P1, S)
Card menu button 28 px, sort bar icon buttons 32 px. The rule is 44 px on mobile.

1. Add `[@media(pointer:coarse)]:size-11` (or an invisible `::after` hit area) to both.

### B13. `N` leaves the page (P1, S)
`N` navigates to `/platform/inbox?capture=1`. The Inbox page ignores `capture` and always focuses the field.

1. See C11 (capture dialog in place). Then delete the `capture` param.

### B14. Repeated class strings and helpers (P2, S)
`selectClass` is defined in five files. The error paragraph is repeated in every form. `dayKey` (`lib/format.ts`) and `dayIn` (`lib/recurrence.ts`) are the same function.

1. Add `.app-select` to `styles/product.css`.
2. Add `<FieldError id>` to `primitives.tsx`.
3. Keep `dayKey`, re-export it where `dayIn` is used, delete `dayIn`.
4. The product computes velocity and throughput inline (`m.execution / days`) while `lib/metrics` has `calculateVelocity` and `calculateThroughput`, used only by the landing page. Use the library functions in `metrics-view.tsx` so there is one definition.

### B15. Metric wording that hides a rule (P2, S)
- "7D avg" on Today includes today, so it reads low every morning.
- Cycle time skips tasks that went straight from Queued to Done (no start time), without saying so.
- Completion counts only tasks created in the period and placed on the board.

1. 7D avg: use the seven complete days before today, label `prev 7d`.
2. Cycle: formula line `median of 14 of 22 tasks with a start`.
3. Completion: formula line `done ÷ planned, tasks created this period`.

### B16. Command palette semantics (P2, S)
`role="combobox"` with `aria-expanded="true"` fixed; results are one flat list with a repeated group word on each row.

1. Group results under headings (`role="group"` with `aria-label`).
2. Set `aria-expanded` from whether there are results.

### B17. Three focus styles on form controls (P1, S)
Text inputs (`.app-input`) turn their border to the accent. Selects in dialogs use `focus:border-black/40 focus:outline-none`. Inline selects in the task panel use `focus:border-accent`. The select variants also use `:focus`, not `:focus-visible`, and the grey border change is hard to see.

1. Put one rule in `styles/product.css`: `.app-input:focus-visible, .app-select:focus-visible { border-color: var(--app-line-focus); outline: 2px solid var(--accent-soft); }`.
2. Remove the per-component `focus:` classes (this pairs with the `.app-select` class in B14).

### B18. One skeleton for every page (P2, M)
Only the board has its own `loading.tsx`. Today, Inbox, Metrics, History, Activity and Projects all show the generic `PageSkeleton` (header, then two five-row panels), which does not match any of them, so content shifts when it arrives. `AGENTS.md`: skeletons mirror final content.

1. Add `loading.tsx` per route with a skeleton that matches its grid: Today (instrument plus capture, then two columns), Metrics (period control, eight tiles, chart), History (filter row, ledger), Projects (table).
2. Build them from the existing `HeaderSkeleton` and `PanelSkeleton` parts.

---

## Part C. Features

### Board

**C1. Add a task on the board (P0, M).** Today a task can only be created in the Inbox, then opened, then moved: three steps.
1. Extend `addBoardTaskSchema` with `columnId` (optional; default first backlog column) and accept capture tokens by running `parseQuickCapture` on the title.
2. In `Kanban`, add a `+` in each non-Done column header. It opens an inline field at the top of the column.
3. Enter adds the card optimistically and keeps the field open for the next one; Escape closes.
4. Shortcut `A` on the board focuses the first column's field.

**C2. Complete in one action (P0, M).** There is no way to finish a task except dragging it or using the card menu on the board.
1. Add `completeTask(actor, { taskId })`: for a board task, call the `moveTask` logic with the board's Done column; for an Inbox task, place and complete in one transaction.
2. Make the leading circle in `TaskRow` a button (`aria-label="Mark done"`), used on Today, Inbox and project pages.
3. Add the same control to board cards.
4. Notice: "Done. +2." with Undo (reopen through `moveTask` to the previous column).
5. No animation beyond the existing `mi-pop` and flash.

**C3. Status control in the task panel (P1, S).** A board task's panel cannot change its column.
1. Add a segmented control (Queued / Active / Done, from the board's columns) at the top of the panel, calling `moveTaskAction` with `afterTaskId: null`.

**C4. Board filters (P1, M).**
1. Add a filter bar next to the sort bar: project, priority, tag, due (overdue / today / this week / none), text.
2. Filter on the client like `sortCards`; keep state in the URL (`?project=&priority=&q=`) and a cookie.
3. Column counts and Σ follow the filter; show "filtered" in mono next to them.
4. `F` focuses the text filter.

**C5. More on the card (P1, S).** Cards carry `tags` but do not draw them.
1. Show up to two tag chips, a repeat glyph for recurring tasks, a note glyph when a description exists, and days in the current column (`3d`) once it passes two days.

**C6. Card menu and right-click (P1, M).** The menu only offers "Move to…".
1. Add: Open, Move to, Priority, Weight, Due (Today / Tomorrow / Next week / Clear), Delete.
2. Use the same items for a right-click menu. `@radix-ui/react-context-menu` is already installed and unused.

**C7. Work-in-progress limit (P2, M).**
1. Migration: `columns.wip_limit integer null`.
2. Column header shows `3/3`; over the limit the count turns black and bold with a `▲`. It warns; it never blocks.
3. Set it from a small column menu (C8).

**C8. Column management (P2, L).** Columns are fixed at Queued, Active, Done.
1. Add mutations: rename column, add a column (`active` or `review` type), reorder, delete (only when empty). Exactly one Done column always.
2. Column header menu: Rename…, Limit…, Add column right, Delete.
3. Update `importData`'s `columnFor` and the Today query, which already handle `review`.

**C9. Select several cards (P2, L).**
1. Shift-click or `X` selects; a bar appears at the bottom with Move, Priority, Project, Delete.
2. Add `bulkUpdateTasks` (max 100 ids, one transaction, one write-budget unit).
3. Reuse in the Inbox (C14).

**C10. Long columns (P2, M).** Up to 1000 cards are sent and all are mounted. The rule is to virtualize past 50.
1. Render the first 50 per column, then "Show 50 more". Simpler than windowing and safe with dnd-kit.

### Capture and Inbox

**C11. Capture from anywhere (P0, M).**
1. Add a `CaptureDialog` to `AppShell` beside `CommitDialog`, opened by `N`, the palette and a header button on small screens.
2. It reuses `QuickCapture`. Enter saves to Inbox and keeps the dialog open; `⌘ Enter` saves and closes; `Shift Enter` saves straight to Queued.
3. Pasting several lines offers "Add 6 tasks", one per line.

**C12. Token autocomplete (P1, M).**
1. Typing `#` opens a list of projects under the caret; `!` lists priorities. Arrow keys and Enter pick; Escape closes. Follow the APG combobox pattern.
2. Draw recognised tokens with a grey pill behind the input text (a mirrored overlay element), so the parse is visible while typing.

**C13. More capture tokens (P1, S).** All deterministic, added to `parseQuickCapture`:
1. `+1 +2 +4 +8` for weight.
2. `in 3d`, `next week`, `15 nov`, `eom` for dates.
3. `~daily ~weekdays ~weekly ~monthly` for repeat.
4. Add a unit test table for the parser (see E1).

**C14. Inbox triage (P1, M).** Sorting ten captures takes thirty clicks.
1. Row hover actions: Queue, Start, Done, Delete (each one call).
2. Keyboard: `J`/`K` move, `1` Queue, `2` Start, `D` due, `P` project, `E` rename, `Backspace` delete with Undo.
3. Show capture age on the right (`4d`) and sort oldest first by default, so nothing rots at the bottom.

### Tasks

**C15. Description (P1, M).**
1. Add `setTaskDescriptionSchema` (max 10 000) and mutation.
2. In `TaskDetail`, a textarea that grows, saves on blur and `⌘ Enter`, shows "Saved" in mono.
3. Lines starting with `- [ ]` render as checkboxes; ticking one rewrites the line. Show `2/5` on the card.

**C16. Task tags (P1, M).**
1. Add `setTaskTags` (same rules as commit tags, max 10).
2. Tag field in the panel with suggestions from existing tags.
3. Completing a task copies its tags to the commit, so History can filter on them.
4. Settings → Tags: rename, merge, delete.

**C17. Defer a task (P1, M).**
1. Migration: `tasks.defer_until timestamptz null`.
2. Panel field "Not before"; row action "Tomorrow".
3. Deferred tasks leave Today's Queued list and sit greyed at the bottom of their board column until the day arrives.

**C18. Custom repeat (P2, M).** Only five presets today.
1. Add "Every N days/weeks" (the `interval:<days>` rule already exists) and "On Mon, Wed, Fri" (new rule `days:1,3,5`; extend `RECURRENCE_RULES` and `step()`).
2. Add "Skip next" on a recurring task: moves its due date one step without a commit.

**C19. Duplicate, and "already did this" (P2, S).**
1. Duplicate: new task with the same fields in the same column.
2. "Log as done" on an Inbox task: completes it in one step (uses C2).

**C20. Trash and archive lists (P1, M).** Deleted tasks and archived objectives can only come back through an eight-second Undo. `tasks.archivedAt` exists but nothing sets it. No purge job exists for soft-deleted rows.
1. Settings → Data → "Deleted tasks (30 days)" with Restore.
2. Metrics → Objectives → "Archived" disclosure with Restore.
3. Purge: delete rows older than 30 days at the start of `importData`-style maintenance on sign-in (no cron or queue needed).

**C21. Task history in the panel (P2, M).** `audit_events` already records delete, restore and reopen.
1. Also record rename, move and field changes (one row each, small metadata).
2. Show the last ten under Timeline: `12 Nov 09:14 · moved to Active`.

**C22. Move between tasks without closing the panel (P2, S).**
1. Pass the ordered ids of the current list to the drawer.
2. `J`/`K` or ↑/↓ buttons in the header swap `?task=` with `replace`.

### Today

**C23. Row actions on Today (P1, S).** Each row gets Start (to Active), Done (C2) and Tomorrow (C17) on hover and by keyboard.

**C24. Plan the day (P2, M).** Today's lists are derived; nothing lets a person say "these three today".
1. Migration: `tasks.planned_for date null`.
2. "Plan" action on any row sets it to today. Today shows a "Planned" panel first: `Σ 10 planned · +4 done`.
3. Unfinished planned tasks from yesterday show with "Yesterday" and one button to move them to today or clear.
4. This is a plain sum, not a target or streak. Daily targets were removed on purpose (migration 0006); keep it that way.

**C25. Week review (P1, M).** New page `/platform/review?week=2026-W46`.
1. Shows the week's Σ, commits by day, split by project, created against done, and the full ledger.
2. "Copy as text" writes a plain-text summary to the clipboard.
3. Previous / next week links; everything from existing queries with a date range.

### History and Activity

**C26. History filters and totals (P1, M).**
1. Filters in the URL: project, source (task / manual / imported), tag, weight, date range, text.
2. Extend `getCommits` with these `where` clauses; add `tags` to `CommitRow`.
3. Header line for the filtered set: `86 commits · Σ 214`.
4. Pagination from A19.

**C27. Graph cells open their day (P1, S).** Also usability finding F26: today's cell is hard to find.
1. Each cell in `ExecutionGraph` links to `/platform/history?day=YYYY-MM-DD`.
2. Outline today's cell with a 1 px black ring.
3. Hover and focus show `Tue 12 Nov · +6 · 3 commits`.

**C28. Better "Log work" (P1, S).**
1. Add a tags field (reuse the commit editor's).
2. Remember the last project and weight.
3. Suggest recent messages as the person types (last 20 manual commits, client-side filter).

**C29. Withdraw a mistaken manual commit (P1, M, decision needed).** A wrong +8 logged by hand can never be removed; only task commits can be withdrawn (by reopening).
1. Allow the author to withdraw a **manual** commit: soft delete (`deletedAt`), audit event `commit.withdrawn`, Undo in the notice.
2. This does not edit time or value, so it fits the immutability rule, but add one sentence to `AGENTS.md` to make it explicit.
3. Optional limit: only within 24 hours of creation.

**C30. Log work for yesterday (P2, S, decision needed).** Not recommended by default: it weakens "timestamps are when it happened". If wanted, allow only "Yesterday" at creation, mark the row `backdated` in the ledger, never editable later.

### Metrics

**C31. Filter Metrics by project (P1, S).** `Scope.projectId` is already supported by every metrics query.
1. Add a project select next to the period control; put `?project=<slug>` in the URL.

**C32. Explain each number (P1, M).**
1. Each `Measure` becomes a link opening a panel (`?metric=velocity`): the formula with the real numbers filled in, and the commits or tasks that produced it.

**C33. Custom range and all time (P2, M).**
1. Add `All` and a from/to pair to the period control.
2. Replace `days` with `{ from, to }` in `getMetrics` and `getMetricSeries`; cap at five years.

**C34. Objectives: edit, restore, detail (P1, M).** Objectives can be created and archived, nothing else.
1. `updateObjective`: name, target, deadline, linked project.
2. `+1` button beside the manual count.
3. Archived list with Restore (C20).
4. Objective panel (`?objective=`): burn-up line (actual against the straight line to the deadline), required velocity, projected finish date, all from `objectivePosition`.
5. Show live objectives on Today as one compact row each.

**C35. Find your way on the Metrics page (P2, S).** The page has fifteen panels.
1. Add a sticky row of anchor links (Summary, Series, Flow, Cycle, Projects, Objectives) with `scroll-margin-top` on each section.
2. Each section collapses; remember the state in a cookie.

### Projects

**C36. Project page that can be worked from (P1, M).**
1. Capture field on the page that files straight into the project.
2. "Done" tab listing completed tasks (paginated).
3. "Open on board" link, which is the board with `?project=<slug>` (needs C4).
4. Group open tasks by column.

**C37. Projects in the sidebar (P1, S).** The shell already receives the project list and only uses it for the palette.
1. List active projects under "Work" (max eight, then "All projects").
2. Add `pinned` to projects later if order matters.

**C38. Project notes (P2, S).** The description is one line of 128 characters.
1. Add a `notes` text column (max 10 000), edited like C15.

### Navigation and shell

**C39. Phone navigation (P1, M).**
1. Bottom bar below `lg`: Today, Inbox, Board, History, and a centre `+` that opens a two-item sheet (Task, Commit).
2. Respect `env(safe-area-inset-bottom)`; hide while the keyboard is open.
3. Board on phones: one column at a time with a segmented control on top, instead of three stacked columns.

**C40. Command palette that acts (P1, M).**
1. Empty query: show recent tasks and commits (last ten opened, from `localStorage`).
2. With a task highlighted, `⌘ Enter` completes it and `Tab` shows its actions.
3. No match: offer `Create task "…"` and `Log work "…"`.
4. Search descriptions, tags and project names too (extend `searchWork`; add trigram indexes in a migration).
5. Prefix `>` limits to commands, `#` to projects.

**C41. Shortcut sheet (P1, S).** `?` opens a dialog built from `lib/shortcuts.ts` (A3).

**C42. Collapsible sidebar (P2, S).** `[` toggles an icon-only rail; state in a cookie so the server renders it right the first time.

**C43. Refresh across tabs (P2, S).**
1. After any successful action, post on a `BroadcastChannel("state")`.
2. Other tabs call `router.refresh()`.

**C44. Preferences that exist (P1, M).** The Preferences page is read-only.
1. Migration: `users.preferences jsonb not null default '{}'`, parsed by a Zod schema with defaults.
2. Fields: time zone (A1), week starts Monday or Sunday (calendar, weekday profile, weekly ledger), locale (B3), default weight, start page, Done window on the board (7 / 14 / 30 days), background motion on or off.
3. One `setPreferences` mutation; each control saves on change.

**C45. Saving state and retry (P2, M).**
1. A small mono label in the top bar: `saving…`, then `saved`, or `offline · 2 pending`.
2. On a network failure (not a validation error), keep the optimistic state and retry up to three times with backoff before rolling back.

**C46. First run ends on the graph (P1, S).** Usability findings F1 and F2.
1. After the first commit, show the execution graph with today's cell lit, and the button "Open Activity" beside "Open Today".
2. Add one mono line: `commit = finished work · weight = its size`.
3. Add "Run setup again" in Settings.

**C47. Import preview (P2, M).**
1. `POST /api/import?dry=1` validates and returns counts and the first ten row errors without writing.
2. The form shows "412 tasks, 1,030 commits, 3 projects, 12 already here" and an Import button.
3. After import, say how many done tasks came without a commit (they count for throughput, not execution).
4. Accept a plain `.txt` list: one task per line, parsed with the capture rules.

---

## Part D. Dead code to remove

Confirmed unused by search:

| What | Where |
|---|---|
| `formatMoney` | `lib/format.ts` |
| `taskSchema`, `commitSchema`, `commitUpdateSchema` | `lib/validation/index.ts` |
| `TASK_WEIGHTS`, `getExecutionIntensity`, `computeTotalExecution` (whole file) | `lib/execution/index.ts` |
| `getNotifications` and the `notifications` table | `db/queries/index.ts`, `db/schema/events.ts` |
| `metric_snapshots` table | `db/schema/metrics.ts` |
| `objective_tasks` table | `db/schema/objectives.ts` |
| `users.theme` column | `db/schema/users.ts` |
| `column.total` (computed in `getBoard`, never shown) | `db/queries/index.ts` |
| Packages: `recharts`, `date-fns`, `zustand`, `react-hook-form`, `@hookform/resolvers`, `@radix-ui/react-popover`, `-select`, `-tabs`, `-tooltip` | `package.json` |

Steps:
1. Delete the code and run `npm run typecheck` and `npm run lint`.
2. Uninstall the packages; run `npm run build`.
3. Drop the tables and column in one migration. Keep `@radix-ui/react-context-menu` if C6 is planned.
4. If C32 or a long-range chart later needs stored history, bring `metric_snapshots` back then.

---

## Part E. Safety net

**E1. Unit tests (P1, M).** The repo has no test runner; only `authz-check`, `security-check` and `bench` scripts.
1. Add `vitest`.
2. Table tests for the pure modules: `parseQuickCapture`, `lib/recurrence.ts`, `lib/position.ts`, `lib/board-sort.ts`, `lib/metrics`.
3. Run in `.github/workflows/ci.yml`.

**E2. One end-to-end path (P1, M).**
1. Playwright against a demo session: capture → move to board → Done → commit appears on Today, History and the graph → reopen → commit gone.
2. Run it at phone and desktop widths.

**E3. Accessibility pass on the board (P2, S).**
1. Supply dnd-kit `accessibility.announcements` in plain words: "Picked up Draft outline. Over Active, position 2 of 5."
2. Add the screen-reader instructions string for keyboard dragging.

---

## Suggested order

1. **Correctness first:** A1, A2, A3, A4, A5, A13, A8.
2. **Daily loop:** C1, C2, C11, C3, A9, B11, A15.
3. **Trust in the record:** A19 + C26, C27, C29, C20, A11, A17, A24.
4. **Editing depth:** B4, C15, C16, C14, C6, C4.
5. **Make it personal:** C44 (with B3), C39, C40, C41, C46.
6. **Clean up:** Part D, B1, B2, B10, B14, B17, A16, A18, E1, E2.
7. **Later:** everything else in Part C, plus A20–A23, A25, B6–B9, B12, B13, B15, B16, B18 and E3.

# Simulation report — state-power-user-fast (Power user)

**Task:** Read the landing page, decide State fits, sign up, use the Skip payment button on the subscribe screen to bypass payment, finish first-run setup, add a task, move it to Done, and see it on the graph.
**Result:** Goal reached
**Steps:** 9 · **Total estimated time:** 85 s

## Step-by-step walkthrough
| # | Screen | Action | Clarity | Doubt |
|---|--------|--------|---------|-------|
| 1 | Landing page | Skims hero, graph, metrics and ₹199 pricing, then hits the top Subscribe button | High | Yes |
| 2 | Create account | Fills name, email and password, then submits | High | Yes |
| 3 | Check your inbox | Switches to mail and opens the verification link | High | No |
| 4 | Pick a plan | Keeps Individual and Monthly, uses Skip payment | High | No |
| 5 | Set up (/platform/start) | Types a task title, keeps Normal 2, presses Enter | High | Yes |
| 6 | Set up, step 3 Finish it | Taps Move to Done | High | Yes |
| 7 | Set up complete | Sees +2 and the commit confirmation, hits Open Today to look for the graph | High | Yes |
| 8 | Today | Sees the task and +2, finds no year graph, clicks Activity in the sidebar | Medium | Yes |
| 9 | Activity | Finds today's cell, hovers it, matches it to the +2 task | High | No |

## Per-screen detail

### Step 1 — Landing page
- **Action & thinking:** I skim the hero, glance at the graph and the metric numbers, jump to the ₹199 pricing card, and hit the top Subscribe button to go to sign-up. "Execution, measured", the kanban board and the graph fit what I want, and Subscribe is the obvious next step. I read "Commits" as git commits and expect a repo connection, and nothing near the graph clearly says otherwise. There is also no free tier or trial, which I did not expect.
- **Clarity:** High · **Doubt:** Yes · **Time:** 25s
- **Emotional state:** I like this: real numbers, a board I can drag, no AI noise. "Paid from day one" stings a little, but ₹199 does not stop me.
- **Accumulated memory:** Kanban plus GitHub-style graph with formulas. No trial. Guessing commits come from my repos. Hitting Subscribe; had better be quick and keep up with the keyboard.

### Step 2 — Create account
- **Action & thinking:** I blow through the form with the test values: name, email, password, tab between fields, Enter or tap Create account. Three fields and one obvious button. The STEP 1/2 line says VERIFY EMAIL then PICK PLAN, so an email check is coming, and I am unsure how many steps are really left.
- **Clarity:** High · **Doubt:** Yes · **Time:** 15s
- **Emotional state:** Fine, no ceremony. VERIFY EMAIL gives a small groan; leaving for my inbox before seeing the product is a speed bump.
- **Accumulated memory:** Three fields, good. Hope verify is not a trip to my inbox and a wait; want the board. (Attention has moved from whether State fits to how fast I can reach the board.)

### Step 3 — Check your inbox
- **Action & thinking:** I catch "Check your inbox", switch to my mail, open the verification link and expect it to drop me straight on the plan screen. The next action is obvious and STEP 1/2 says a plan pick comes after. The only friction is leaving the flow for my inbox.
- **Clarity:** High · **Doubt:** No · **Time:** 6s
- **Emotional state:** Mild groan at the inbox detour; it says exactly what to do.
- **Accumulated memory:** Still assuming commits come from repos. Link better land on plan, not make me log in again. Haven't seen a board yet. (The git assumption is carried forward, and impatience about not seeing the product starts to build.)

### Step 4 — Pick a plan
- **Action & thinking:** I skim the headline and prices, leave Individual and Monthly as they are since ₹199 is what I expected, and go past the form to Skip payment instead of Continue to payment. The email link dropped me on the plan with no second login, the defaults are set, and Due today ₹199 matches. STEP 2/2 says this is the last gate. The only sting is no trial.
- **Clarity:** High · **Doubt:** No · **Time:** 7s
- **Emotional state:** Relief that the link landed on the plan; paying before touching a board grates a little.
- **Accumulated memory:** No second login. Assuming repos feed the graph. Next screen had better be the board or something quick. (The worry about logging in again is gone, and the demand for a payoff is sharper.)

### Step 5 — Set up (/platform/start)
- **Action & thinking:** I type "Ship auth fix for side project" in the title, leave Normal 2, and hit Enter. I don't touch Skip setup because the task needs a task on the board anyway. One field, weight already set, 3-step list. "done → commit, automatically" reads like something tied to git and there is no mention of connecting a repo, so I don't know what feeds the graph.
- **Clarity:** High · **Doubt:** Yes · **Time:** 8s
- **Emotional state:** Relief at one field; slight itch at the commit wording.
- **Accumulated memory:** Inside; zeros; three-step setup. Done turns into a commit, sounds like git but no repo asked. Want to see it show up. (The repo assumption stops being a confident guess and becomes an open question.)

### Step 6 — Set up, step 3 Finish it
- **Action & thinking:** I see the task saved with the checkmark, step 3 "Finish it" is current, and I tap "Move to Done" straight away. The next action is the most prominent thing on screen. My only doubt is "done → commit, automatically": nothing explains whether a commit is my task under another name or something tied to a repo.
- **Clarity:** High · **Doubt:** Yes · **Time:** 4s
- **Emotional state:** Quick relief; +2 and commit are a bit vague but do not slow me.
- **Accumulated memory:** Task +2 on done. Done becomes a commit, no repo connection anywhere. Want number at top to change and it to land on the graph, or I'll start doubting. (Trust is now conditional on visible proof.)

### Step 7 — Set up complete
- **Action & thinking:** I see the +2 at the top and "Your first commit has been recorded", but the year graph isn't on this screen, so the goal isn't reached yet. I hit Open Today, the only obvious next button, expecting the graph to be there. The confirmation is direct, but nothing says where the graph is. Activity, History and Metrics in the sidebar could all be where it lives.
- **Clarity:** High · **Doubt:** Yes · **Time:** 5s
- **Emotional state:** Good, the number moved and I got real confirmation; small letdown that it ends on +2 and not the graph.
- **Accumulated memory:** Commit here just means my finished task, not what I assumed. Signup and paying were the slog. If not in Today, try Activity or History. (The git reading is dropped here, six steps after it formed, and the focus moves to finding the graph.)

### Step 8 — Today
- **Action & thinking:** I glance at the +2 and my finished task in Completed Today and Today's Commits, see no year graph, and click Activity in the sidebar to find it. The task and +2 are clearly recorded, but no link here points to the graph. Activity is my best guess from the sidebar labels, with History and Metrics as fallbacks.
- **Clarity:** Medium · **Doubt:** Yes · **Time:** 5s
- **Emotional state:** Small hit of proof; a bit impatient; guessing between three sidebar links.
- **Accumulated memory:** Commit just means finished work, no repo. Open Today did not get me the graph. Trying Activity, then History or Metrics. (The hoped-for destination failed, so the plan becomes a ranked guess.)

### Step 9 — Activity
- **Action & thinking:** I look at the Execution graph, spot today's cell filled in, and hover it to see the value. It matches the +2 from "Ship auth fix for side project", listed under Today right below. My finished task landed on the graph, so the goal is reached. The numbers agree: Execution 2, 1 commit, 1/91 active days, my task named with +2. It defaults to 91 days rather than the year view from the landing page, but the 1Y link is right there.
- **Clarity:** High · **Doubt:** No · **Time:** 10s
- **Emotional state:** Relief: one filled square and my task underneath. Thin but honest; the proof I came for.
- **Accumulated memory:** Graph was under Activity; should have been where Open Today dropped me; hunt was short. Work recorded here, not repo. Signup and paying before seeing anything were the drag. (The doubt is closed, and what remains is a verdict on the order of the flow.)

## Synthesis
- **Highest friction point:** Today (step 8). It is the only screen rated Medium clarity. The first-run path's one button led here, but the graph was not on the screen and nothing pointed to it, so the user had to choose between Activity, History and Metrics. The cost was small: one guess and about 5 seconds.
- **Highest emotional friction point:** Pick a plan (step 4), together with the build-up across steps 1 to 4. No single moment was severe, but having to clear sign-up, email and a plan before touching a board is the complaint that lasted. It recurs in the memory at steps 7 and 9 ("Signup and paying before seeing anything were the drag"). This reaction came from reaching the payment gate only, because the user skipped payment.
- **Final decision:** Continues. The user completed the whole flow and reached the goal at step 9 on Activity, with no abandonment. The closing state is relief, described as "thin but honest".
- **Emotional summary:** I came in liking it: real numbers, a board, no AI noise. Having no trial stung, but ₹199 wasn't going to stop me. Then it was gate after gate, and I kept thinking I still hadn't seen a board. Setup was the first thing that felt my speed: one field, Enter, done. All along I thought commits meant my repos, and I kept waiting for a repo prompt that never came. When the +2 landed and it said my first commit was recorded, I got it: it's just my finished work. That was good, but it stopped on a number and not the graph I came for. Open Today didn't show it either, so for a moment I was guessing at the sidebar. Activity had it: one filled square with my task right below it. It's not much to look at, but it's true, and that's what I wanted.
- **Detected risks:**
  - *Perceived by the user:*
    - The word "Commit" misled this developer from the landing page through step 6. Nothing corrected it before the first commit was recorded, so someone who wants repo tracking could subscribe on a wrong assumption.
    - The expected free tier or trial does not exist. This user accepted that at ₹199, but the resentment of paying before touching the product lasted to the end of the run.
    - After the first commit, the path to the graph depends on a sidebar guess, which matters for a profile that abandons when the next action is not visible.
    - The first proof on the graph is a single filled cell in a 91-day view, not the year view shown on the landing page. It satisfied this user, but it is thin evidence for someone who judges a tool by visible output.
  - *Verified by the orchestrator, not perceived by the user:*
    - The landing page labels the year graph /platform/history, but the graph is at /platform/activity. This user found it on the first guess and listed History only as a fallback. A user who follows the landing label could go to the wrong page.
    - Commit times showed 04:45 when local time was about 10:15 IST, because new accounts default to UTC. A user outside UTC would see wrong times on their first commit, and this user did not comment on it.
  - *Limits of this run:*
    - Real payment is untested because Skip payment is a dev aid.
    - Email delivery and wait time are untested because the verification link was built locally. The 6 seconds at step 3 therefore understates a real inbox detour, and the 85-second total excludes both real delays.
    - The first sign-up call timed out in the automation tool, with no account created, and the retry worked. This is not a product issue.
- **Structural insight:** The first-run sequence works well until the moment of proof. Setup is fast, and its confirmation clears up what a commit is. However, the flow ends on a number while the promise made on the landing page is the graph. It teaches "finished work becomes a commit" but not "commits fill the graph", so the user has to complete the loop alone. The terminology gap has a similar shape: the correct meaning of "Commit" is only taught by doing the action, after the purchase decision has been made.
- **Fix this first:** On Set up complete, replace the "Open Today" button with "Open graph", linking to /platform/activity, so the first commit ends on the filled cell the user came to see.

## Potential improvements

| # | Screen / moment | Actionable change | Why it matters |
|---|-----------------|-------------------|----------------|
| 1 | Set up complete (step 7) | Replace the "Open Today" button with "Open graph", linking to /platform/activity. | It closes the loop at the moment of proof and removes the only Medium-clarity step from this run. |
| 2 | Landing page, next to the graph (step 1), and the setup step list (steps 5 and 6) | Add one mono line by the graph: "Commits = finished work. No repo needed." Change "done → commit, automatically" to "done → commit, no repo needed". | The git reading lasted six steps and was only corrected after the purchase decision. |
| 3 | Landing page, graph label (verified issue, not perceived) | Change the /platform/history label to /platform/activity. | The landing page currently names a different location from where the graph is. |
| 4 | Today, Today's Commits section (step 8) | Add a short "Graph" link in the section header that goes to /platform/activity. | Returning users also get a direct route from a commit to the graph, with no sidebar guess. |
| 5 | Account creation (verified issue, not perceived) | Set the account timezone from the browser at sign-up instead of defaulting to UTC. | A commit with the wrong time undermines trust in a product built on honest measurement. |

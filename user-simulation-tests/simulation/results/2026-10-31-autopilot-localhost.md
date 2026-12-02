# Autopilot report — localhost

> Multi-user synthetic simulation — **user-simulation · simulation-auto**.
> **App:** http://localhost:3000/ · **Date:** 2026-10-31 · **Runs:** 3

**Business:** State, by Ksan Relay, is a paid to-do list and kanban app that puts finished work on a GitHub-style execution graph, with metrics that show their formulas. It costs ₹199/month for Individual, has no free tier or trial, and takes payment at sign-up, so the first session is the sales argument.

## Runs

| User | Role | Pole | Task | Result | Steps | ~Time |
|------|------|------|------|--------|-------|-------|
| state-new-user-student | New user | — | Landing to graph (shared task) | Abandoned | 10 | 382 s |
| state-power-user-fast | Power user | fast | Landing to graph (shared task) | Goal reached | 9 | 85 s |
| state-power-user-skeptic | Power user | skeptic | Landing to graph (shared task) | Goal reached | 9 | 442 s |

Shared task: read the landing page, decide State fits, sign up, use Skip payment, finish first-run setup, add a task, move it to Done, and see it on the graph. No run was marked as a technical failure.

## Method

- **Evidence labels:** "Perceived" is what a synthetic user reported. "Verified" is what the orchestrator confirmed and the user did not necessarily notice. Times are simulated estimates, not measurements.
- **Real payment was untested.** Skip payment is a dev aid, so billing findings cover only what the Pick a plan screen says. No run shows that anyone would pay.
- **Email delivery was untested.** The dev server prints email to its terminal, so verification links were built locally. Inbox wait time is missing from every total.
- **Environment issue in run 1, excluded from findings:** the first sign-up attempt failed because the local database lacked migrations 0008-0013, which were applied mid-run. This is not a UX finding. Run 1's report says "early sign-up attempts" (plural), returned as HTTP 500. The generic "Could not create account." text is a small separate observation about error wording.
- **Automation noise in run 2, excluded:** the first sign-up call timed out in the tool with no account created, and the retry worked.
- **Sample size:** with one new user and two power users, role patterns are signals, not proof.

## Findings by convergence

### Hit every user (structural)

1. **First-run setup ends without the graph, and nothing points to it.**
   - **Perceived:** all three expected the graph at Set up complete (step 7), found only the +2 and a confirmation line, and tapped Open Today to look for it. Today (step 8) had no graph either, and no link to it. Today is rated Medium clarity in all three runs.
   - **Cost of the hunt after step 7 (estimated):** fast spent 5 s on one guess, skeptic spent 25 s on one guess, and the student spent 105 s across three screens and then quit.
   - **Verified:** the graph is at /platform/activity. The landing page labels it /platform/history, which renders only a ledger.
   - **Why it matters:** every user hit the same gap, and only the outcome varied. This gap is what separates the abandoned run from the two successes.

2. **"Commit" is not defined before the user commits to the product, and the three users ended with different meanings.**
   - **Perceived, student:** thought a commit was a promise (step 5), and was still asking "One thing or two?" on Today (step 8).
   - **Perceived, fast:** assumed git commits and expected a repo connection from step 1. This was dropped only at step 7, and the user had rated the landing page High clarity while holding that false assumption.
   - **Perceived, skeptic:** was unsure about a repo link at step 1, and closed on "Commit real, separate from task" (step 8). Fast closed on the opposite reading, "just my finished task".
   - **Why it matters:** the meaning is taught only by doing the action, after the purchase decision. A developer could subscribe expecting repo tracking.

3. **Weight and +2 have no stated rule or unit.**
   - **Perceived:** the student could not say what a 2 is measured in (steps 5-6). The skeptic said 1/2/4/8 feeds their numbers on a guess, and this stayed open through step 9. Fast found +2 "a bit vague" (step 6) and moved on, so this is mild for that user.
   - **Why it matters:** weight drives the headline number in a product whose pitch is explainable measurement.

4. **Paying before touching the product is felt by everyone.**
   - **Perceived:** the student set ₹199 against free paper lists (steps 1, 4, 10). Fast said it stung and recalled the drag at steps 7 and 9. The skeptic noted being asked to pay before any number traced to their work (step 4).
   - **Why it matters:** no trial is a deliberate business choice, not a defect. It does raise the stakes on finding 1, because the first session has to earn the price. All three reacted only to the gate, since nobody paid.

### Hit one role (segmented)

1. **New user: the wrong route ended in a dead end (Metrics, then History).**
   - **Perceived:** the student picked Metrics, then History, following the landing line "YOUR WORK HAS A HISTORY". History showed a one-line list, and the user stopped without opening Activity, Personal or Projects: "what paper does for free".
   - **Verified:** the landing path label also names History, so this guess followed the page's own language.
   - **Why the others were immune:** both power users tried Activity first. The reports do not say why. Inference: fast's read of the product as a GitHub-style graph may have helped.

2. **New user: Metrics reads as a grade on someone who joined today.**
   - **Perceived:** at step 9, the only Low clarity step in any run, the student saw CONSISTENCY 3% and ZERO DAYS 29 of 30 alongside SMA, R², OLS and autocorrelation, and felt "a bit judged".
   - **Why the others were immune:** neither power user opened Metrics, so this reflects no exposure, not proof they would be fine with it.

3. **New user: the same dense notation excludes one role and earns trust from the other.**
   - **Perceived:** "VEL 0.3/D" meant nothing to the student (step 8), while the skeptic checked it as 2 over 7 days and gained trust (step 7). The landing statistics felt "meant for someone else" to the student, while fast liked the "real numbers".
   - **Why it matters:** this undercuts the promise that study work belongs here, even though thesis tasks and the "Read chapter 7" example worked well.

4. **New user: setup asks the user to mark unfinished work as done.**
   - **Perceived:** the student felt this was "cheating" (step 6) and found it odd that an unread chapter counted (step 7).
   - **Why the others were immune:** neither power user raised it, and their reports do not suggest they treated their task titles as real pending work.

### Split a contrasted pair (pole-specific)

Pair: state-power-user-fast and state-power-user-skeptic. They differ on pace (0 vs 4) and trust (1 vs 4). Both reached the graph, so the split is about what convinces them, not whether they arrive.

1. **The commit timestamp: the skeptic suffered.**
   - **Perceived:** the skeptic saw 04:50 against a 10:21 clock with no timezone label at step 8, and said it cost "more trust than the matching numbers earned". This stayed unresolved at step 9. Neither fast nor the student commented.
   - **Verified:** the stamp is correct UTC, because new accounts default to UTC. All three runs showed the offset (04:35 vs about 10:05, 04:45 vs about 10:15, 04:50 vs 10:21 IST). Whether day buckets follow that timezone was not verified, so the skeptic's midnight question remains open.
   - **What it reveals:** the design assumes people accept the number without auditing it, yet the auditor is the user its "traceable numbers" pitch targets. For a mostly Indian audience, the offset would affect nearly everyone.

2. **Billing terms at Pick a plan: the skeptic suffered, and the student agreed.**
   - **Perceived:** fast rated step 4 High clarity with no doubt. The skeptic found no auto-renew or cancellation detail, called "Cancel anytime" and "Data stays yours" slogans, and would have opened Terms with real money. The student independently missed a next charge date (step 4, Medium clarity).
   - **Verified:** only the on-screen wording was assessed. The real billing terms and real payment were not tested.
   - **What it reveals:** the screen suits someone who has already decided. Skip payment may be hiding the real blocker for careful buyers.

3. **Formulas are explained, but their inputs are not: the skeptic suffered.**
   - **Perceived:** the skeptic's calculator checks passed, and +2 reconciling across cell, stats and ledger was the run's best moment. Weight rule, the 56 vs 51 gap, "planned", auto-renew and the "17+ execution" legend stayed open, ending on "Working, not proven". Fast closed with no doubt at step 9.
   - **Caveat:** 56 vs 51 may just be demo data. The undefined term "planned" is the real gap.
   - **What it reveals:** the proof depth is enough for a fast reader and just short of what an auditor needs.

4. **"Has been recorded" as proof: the skeptic suffered.**
   - **Perceived:** at step 7, fast took the line as "real confirmation". The skeptic called it "only a sentence" until a commit with a time appeared.
   - **What it reveals:** setup asserts the outcome before showing it.

5. **The gate sequence: the fast pole suffered.**
   - **Perceived:** the email detour drew a groan from fast (steps 2-3), and "Signup and paying before seeing anything were the drag" was the complaint that lasted. The skeptic spent 240 s reading the landing page and did not complain about time.
   - **Verified:** the 6 s inbox step understates a real detour, because email delivery was not tested.
   - **What it reveals:** the only pre-product gates are costliest for the user who wants the board now.

6. **"PICK PLAN" after a plan was already chosen: the skeptic suffered, partly because of entry path.**
   - **Perceived:** the skeptic had chosen Individual Monthly and worried for two screens that it was lost, until step 4 showed it was kept. Fast entered through the top Subscribe button and did not raise this. The student also tapped Subscribe to Individual, yet found the same label reassuring.
   - **What it reveals:** this is low severity and resolves itself, but it adds doubt just before the payment ask.

## Emotional arcs compared

All three arcs began alike: interest in the landing page (thesis tasks for the student, real numbers for fast, surviving formulas for the skeptic), then a sting at no trial, then relief at a short setup. They also shared a letdown at step 7, when +2 arrived without the graph. The split came at the next choice on Today (step 8). Fast and the skeptic clicked Activity and got their proof, while the student clicked Metrics and went from impatience to feeling judged, then to quitting on History with quiet resignation, not anger. The power users then split from each other: fast closed in relief at "thin but honest" proof with no doubt left, while the skeptic's trust rose on reconciled numbers, fell on 04:50, and ended only partly recovered at "Working, not proven". Only fast ended the run with no open doubt, and that user had also verified the least.

## Detected risks

- Users can complete every setup step and still never see the outcome that was sold, right when they judge the price.
- The product's vocabulary can sell the wrong thing: "Commit" suggests repo tracking to developers, and nothing corrects that before purchase.
- A correct but unlabelled timestamp reads as wrong data on the one record the product presents as immutable.
- Goal reached does not mean conversion. Payment was bypassed in every run, and two of three users flagged terms they would want answered first.
- Metrics counts days before sign-up in what a new user sees, so a first-day user can read honest maths as a poor grade.
- First proof can look thin. Activity defaults to 91 days, while the landing page shows 1Y and the student was looking for a year grid (verified). A single cell may not persuade someone who needs that picture.
- Verification recovery is unproven. The skeptic saw no resend button and found "sign in again" odd, and delivery itself was not tested.
- Passing findings may be understated, because power users never saw Metrics and the fast user rated High clarity while holding a false belief.

## Structural insight

State reliably records work but leaves the user to find the proof. Sign-up, setup and +2 worked in every run, and the numbers reconciled wherever anyone checked. The failures sit in what surrounds the numbers: where the graph lives, what a commit is, what a weight means, what time it is, and what renews. Two questions sort the users. Role decides whether they can find the proof, since prior familiarity seems to carry power users to Activity while a newcomer follows the landing page's own wording to History. The trust pole decides whether the proof convinces them. The design is therefore implicitly built for someone who already knows this kind of graph and takes the number at face value. A student and a skeptic are both in the stated audience, and they are the two users it did not fully win.

## Fix this first

On the Set up complete screen, show the execution graph with today's cell filled and make "Open graph" (to /platform/activity) the primary action ahead of Open Today. This rescues the student's abandoned run and removes the sidebar guess for both power users.

## Potential improvements

| # | Screen / moment | Actionable change | Why it matters | Who it affects |
|---|-----------------|-------------------|----------------|----------------|
| 1 | Set up complete | Show the graph with today's cell filled, and make "Open graph" to /platform/activity the primary action | All three looked for the graph here, and the search ended one run | All users; decisive for the new user |
| 2 | Landing graph label, History, Today's Commits | Change the label from /platform/history to /platform/activity, and add a graph link on History and in the Today's Commits header | The landing page names the wrong location, and neither page offers a route onward | All users; decisive for the new user |
| 3 | Sign-up, and commit rows on Today and Activity | Set the timezone from the browser at sign-up, show the zone on rows (for example "10:20 IST"), and verify that day buckets follow it | The offset affected all three runs and caused the skeptic's largest trust loss | All users; felt most by the skeptic pole |
| 4 | Landing next to the graph, setup step list, Today | Add one mono line such as "Commits = finished work. No repo needed.", and show how a Today task relates to its commit | The three users ended with different meanings, and one held a false repo assumption until after the pay gate | All users |
| 5 | Set up, weight selector | Add one mono line stating the scale and that weight is the user's own size estimate, not hours | Weight drives every number but has no stated rule | All users; felt most by the new user and skeptic pole |
| 6 | Pick a plan, fine print | Replace slogans with renewal cadence, next charge date, cancellation route, what happens to the paid period, and Yearly in rupees, matching the real billing terms | This is the likely real-money blocker, and Skip payment hid it | Skeptic pole and new user |
| 7 | Metrics | Count CONSISTENCY and ZERO DAYS from the account's first day, and move CALENDAR above the statistical panels | Pre-signup days read as a grade just before the decision to leave | New user |
| 8 | Create account and Check your inbox | When a plan is already chosen, show "Individual · Monthly · ₹199" and use "CONFIRM PLAN" instead of "PICK PLAN" | It stops a two-screen worry right before the payment ask | Skeptic pole |

# Heuristic evaluation report — localhost

> Nielsen heuristic evaluation with synthetic severity raters — **user-simulation · heuristic-test**.
> **Site:** http://localhost:3000/ · **Date:** 2026-10-31 · **Mode:** flow · **Scope:** Landing through sign up, verify email, pick plan, first-run setup, add a task, move it to Done and see it on the graph; no page cap applied; left out: kanban board at /platform/personal, Inbox (the app section, not the evaluated `inbox` sign-up screen), Projects, Settings, real payment step, verification email itself.
> **Pages inspected:** 10 — landing, register--error, inbox, plan, setup, setup--done, today, metrics, activity, history
> **Raters:** localhost-power · localhost-average · localhost-low-literacy

**Business:** State, by Ksan Relay, is a paid to-do list and kanban app that measures personal execution, at ₹199/month for Individual and ₹299 per member/month for Organisation, with no free tier or trial. With no trial, the first session is the sales argument: a user who does not reach the graph quickly leaves and does not pay.

## Coverage

| Heuristic | Status |
|---|---|
| 1. Visibility of system status | 5 findings — static states only; loading feedback on Create account and Continue to payment, and feedback timing generally, were not captured and not assessed. |
| 2. Match between system and the real world | 10 findings — per-chunk cap of 4 applied. The unpluralised "1 commits" on metrics was omitted. One chunk also left out the git term in "COMMIT" and "YOUR COMMITS" in favour of its four filed; F15 covers that term from another chunk. |
| 3. User control and freedom | 3 findings — the activity and history screens have no dialogs, destructive controls or applied filters; edit or undo on a commit was not assessable because the row link is truncated in the snapshot. |
| 4. Consistency and standards | 4 findings — digest evidence only. Violations beyond the cap of 4, not filed: 180D vs 6M period labels on Metrics and Activity; +2 vs 2 for execution; "1 commits" on Activity vs "1 commit, +2" on History; "Open Today" as a navigating button where nav destinations are links; Metrics commit hours labelled "local time" while Today and History times are described as UTC; page title "Subscribe" on a page headed PICK A PLAN. |
| 5. Error prevention | 1 finding — only the register error state was captured, so required markers and password hints before submission were not judged. Skip setup and the submit behaviour of Add task and Capture were not exercised. The dialog behind the COMMIT button was not assessed. |
| 6. Recognition rather than recall | 6 findings |
| 7. Flexibility and efficiency of use | Clean — swept on visible structure only. Keyboard hints are visible but shortcuts were not exercised, and long-list behaviour was not tested because the ledger holds one row. History shows no filter controls, which matters only once it has many rows. The missing structure on the long metrics page is filed as F21 under Aesthetic and minimalist design. |
| 8. Aesthetic and minimalist design | 6 findings — screenshots read for landing, register--error, activity and history. inbox, plan, setup and setup--done have none, so they got a density and redundancy check only; metrics.png shows only the first viewport. The repeated hero and graph in landing.png were treated as a full-page capture artifact and not reported. |
| 9. Help users recognize, diagnose, and recover from errors | Clean — judged on the register validation state only, where messages are inline, field-specific and constructive, and focus lands on the first invalid field. Expired-link, sign-in and payment-failure errors were not captured and are not judged; no error state was captured on any other screen. |
| 10. Help and documentation | 3 findings — no help content is in scope, so only the absence of help was judged, not its quality. The landing Questions section is truncated in the capture. |

## Findings by priority

| # | Description | Heuristic | Business | Usability | Priority | Convergence | Reason | Suggested fix |
|---|---|---|---|---|---|---|---|---|
| F26 | First commit barely stands out on the execution graph | Visibility of system status | 3 | 2.0 | 6.0 | 1/3 | Reaching the graph is the first-session argument; average says a dim square "feels like my ₹199 bought me nothing to see". | Outline today's cell in the execution graph and show its +2 value next to it without hover. |
| F13 | Metrics count days before the account existed as inactive | Match between system and the real world | 3 | 2.0 | 6.0 | 1/3 | The core measurement reports a first day as 3% consistency; average looks like they "failed before I even existed on the app". | Change the Consistency, Velocity and Throughput denominators to count days from account creation when the account is younger than the selected period. |
| F18 | First-run ends away from the graph, which is labelled Calendar | Recognition rather than recall | 3 | 2.0 | 6.0 | 1/3 | Users who miss the graph leave unpaid; for average, being sent elsewhere "could make me cancel". | Add a 'View graph' action beside Open Today on the setup completion panel and rename the CALENDAR heading to EXECUTION GRAPH. |
| F05 | Inbox screen has no resend or change-email control | User control and freedom | 3 | 1.7 | 5.1 | 1/3 | An email that never arrives blocks the plan step and payment; average says going off to sign-in "could make me give up". | Add Resend link and Change email buttons directly under the Check your inbox message. |
| F32 | Execution graph sits behind the unrelated Activity label | Recognition rather than recall | 3 | 1.7 | 5.1 | 1/3 | The label sends users away from the graph; average would have to click through Activity, History and Metrics to find it. | Rename the Activity nav item to Graph and change the landing demo's path label to /platform/activity. |
| F14 | Commit times labelled local actually show UTC | Match between system and the real world | 2 | 2.3 | 4.6 | 2/3 | Times are off by 5.5 hours for most customers; power calls the label "simply false, on every commit I make". | Render the Today's Commits time and the Commit Hours grid in the viewer's timezone. |
| F28 | Commit time shows unlabelled UTC instead of local time | Match between system and the real world | 2 | 2.3 | 4.6 | 2/3 | A wrong ledger time weakens trust and invites support contacts; power sees it as wrong "on every row I'd ever review". | Render the History row time in the viewer's local timezone. |
| F35 | Task creation changes name and controls between Setup and Today | Consistency and standards | 2 | 2.3 | 4.6 | 1/3 | Changed controls add friction to the selling session; power needs "a second trip into the card" for every weighted task. | Rename the Today '+ Capture' button and 'Capture a task' label to 'Add task' and add the Setup weight control to that form. |
| F12 | Cycle time stays blank after a task reached Done | Visibility of system status | 2 | 2.0 | 4.0 | 1/3 | An unexplained blank undermines metrics sold as explained; power says it "makes me distrust the number". | Replace the Cycle Time dash with a one-line reason stating why this done task was not counted. |
| F29 | Metrics count days before the account existed | Match between system and the real world | 2 | 2.0 | 4.0 | 1/3 | It lowers the first-session impression; average finds 1/91 on day one "deflating". | Start the ACTIVE DAYS and VEL denominators at the account's creation date. |
| F30 | Execution unit and +2 value are never explained | Match between system and the real world | 2 | 2.0 | 4.0 | 1/3 | Unexplained numbers add friction and support contacts; for low-literacy, disagreeing figures mean "I cannot trust the record". | Change the EXECUTION tile's line from 'Σ commits' to 'sum of task weights'. |
| F21 | Metrics page shows over 20 blocks for one commit | Aesthetic and minimalist design | 2 | 1.7 | 3.4 | 2/3 | Empty analytics obscure the result a new user came to see; low-literacy "could not find the few numbers that matter to me". | Hide the Statistics, Drawdown, Weekday Profile and Cycle Trend sections until the account has enough data for them. |
| F03 | Landing copy uses quant vocabulary for a general audience | Match between system and the real world | 2 | 1.7 | 3.4 | 1/3 | With no trial, the copy must convince non-technical visitors; average wonders if it is "meant for a student like me". | Rewrite the hero line under EXECUTION, MEASURED. in plain words, such as finish tasks and see your work on a graph. |
| F15 | Core action 'Commit' uses developer vocabulary for a mixed audience | Match between system and the real world | 2 | 1.7 | 3.4 | 1/3 | Non-developers must learn a borrowed term in first-run setup; low-literacy reads it as "promising to do something". | Add the plain definition 'a commit is finished work' to the setup line next to 'done → commit, automatically'. |
| F36 | Execution formula is written three different ways across screens | Consistency and standards | 2 | 1.7 | 3.4 | 1/3 | Conflicting formula lines weaken trust in paid measurement; power says it "makes me question what execution actually sums". | Replace the Execution formula line on Setup and Activity with the Metrics wording 'Σ task + manual weights'. |
| F25 | No help entry, and no guidance for choosing a weight | Help and documentation | 2 | 1.7 | 3.4 | 1/3 | Unaided setup choices add friction and support contacts; low-literacy has "nowhere to look it up". | Add a one-line weight guide under the Weight radios in setup, such as 'Small = under an hour, Milestone = a major finish'. |
| F11 | Funnel screens offer no help or support link | Help and documentation | 2 | 1.7 | 3.4 | 0/3 | No support route at verification or payment costs conversions; average would be "nervous about my money". | Add a Help link with a support email to the footer shared by the landing, inbox and plan screens. |
| F01 | Step indicator omits payment and ends before payment happens | Visibility of system status | 2 | 1.3 | 2.6 | 1/3 | Understated steps add friction before up-front payment; average feels the steps "hid the money part from me". | Change the indicator to three named steps: Verify email, Pick plan, Pay. |
| F16 | Metrics rely on statistics vocabulary the stated audience may not know | Match between system and the real world | 2 | 1.3 | 2.6 | 1/3 | Unreadable numbers reduce the value of paid measurement; low-literacy "cannot read the progress I paid to see". | Replace the Statistics gloss 'OLS slope, execution per day' and its sibling glosses with plain sentences such as 'average change per day'. |
| F37 | Velocity has different names, units and values across screens | Consistency and standards | 2 | 1.3 | 2.6 | 1/3 | Two unexplained values undermine confidence in the numbers; power has to "reconcile them by hand". | Rename the banner item 'VEL' to '7D VEL' and use it for the Today '7D AVG' tile as well. |
| F19 | Header VEL has no period and contradicts the Velocity card | Recognition rather than recall | 2 | 1.3 | 2.6 | 1/3 | Conflicting values weaken confidence in transparent metrics; power stops "to work out 2 ÷ 7". | Rename the banner label VEL to 'VEL 7D' so its period is stated. |
| F34 | No help entry despite product-specific vocabulary | Help and documentation | 2 | 1.3 | 2.6 | 1/3 | With no trial, stuck users have no self-serve route; low-literacy has "nowhere to find out what they mean". | Add a Help link above Settings in the sidebar that opens a page defining execution, commits and task weights. |
| F02 | Inbox state keeps the account-creation shell after submission | Visibility of system status | 2 | 1.3 | 2.6 | 0/3 | Mixed status adds doubt just before the user leaves for email; low-literacy wonders "if my account was really made". | Replace the CREATE ACCOUNT heading with Check your inbox and remove the consent line and Have an account? prompt from this state. |
| F07 | Single password field has no show-password control | Error prevention | 2 | 1.3 | 2.6 | 0/3 | A mistyped password causes sign-in failure and support contact; low-literacy would "have to get it reset". | Add a Show password toggle inside the Password field on the register form. |
| F08 | Weight values appear on landing before weight is defined | Recognition rather than recall | 2 | 1.3 | 2.6 | 0/3 | The core unit goes unexplained where it is shown; low-literacy says "A +16 with no label confuses me". | Add a one-line weight key, Small 1, Normal 2, Major 4, Milestone 8, under the execution graph. |
| F20 | Capture syntax is documented only in the placeholder | Recognition rather than recall | 2 | 1.3 | 2.6 | 0/3 | Forgotten syntax loses task data or forces extra edits; to low-literacy the tokens look "like code". | Add '#project !priority fri' to the permanent hint line under the Capture field. |
| F22 | Today repeats one result across five places | Aesthetic and minimalist design | 1 | 2.0 | 2.0 | 1/3 | The repetition blocks no named outcome; low-literacy "cannot tell if it was counted twice or just moved". | Merge the Completed Today and Today's Commits panels into one list that shows time and weight. |
| F06 | Plan screen offers Delete account but no Sign out | User control and freedom | 2 | 1.0 | 2.0 | 0/3 | An undecided user gets no neutral way out; all raters scored 1, and power would "never look for Sign out there". | Add a Sign out button beside Delete account… on the plan screen. |
| F38 | Same tier is called Personal and Individual along the purchase path | Consistency and standards | 2 | 1.0 | 2.0 | 0/3 | Naming doubt sits on the no-trial purchase path; all raters scored 1, and average says it "doesn't confuse me". | Rename the landing page tier toggle option 'Personal' to 'Individual' so it matches the pricing section and plan screen. |
| F27 | 90D range reports 91 days | Visibility of system status | 1 | 1.3 | 1.3 | 1/3 | A one-day mismatch is a small blemish on explainable metrics; power says it is "exactly the mismatch I catch". | Make the 90D range cover exactly 90 days so the header and ACTIVE DAYS denominator read 90. |
| F31 | Banner ticker uses unexplained abbreviations VEL and 7D | Match between system and the real world | 1 | 1.3 | 1.3 | 1/3 | The banner is secondary to graph and ledger; low-literacy says "the app feels not meant for me". | Rename the banner labels VEL and 7D to Velocity and Last 7 days. |
| F17 | Automatic first commit offers no visible undo | User control and freedom | 1 | 1.3 | 1.3 | 0/3 | A first-run sample task is low stakes; low-literacy "would not know how to correct it". | Add an Undo button beside 'Your first commit has been recorded.' on the setup completion panel. |
| F10 | Landing sections stack several taglines around each single idea | Aesthetic and minimalist design | 1 | 1.3 | 1.3 | 0/3 | Reading load rises but actions stay reachable; average says slogans make it "slower to find out what I actually get". | Remove the capitalised strapline from each landing section and keep the headline and one explanatory sentence. |
| F23 | Skip setup remains after setup is complete | Aesthetic and minimalist design | 1 | 1.3 | 1.3 | 0/3 | A small polish flaw, as Open Today still leads forward; low-literacy would wonder "which button is safe". | Remove the Skip setup button once all three setup steps are done. |
| F24 | Setup keeps the full app shell around one task form | Aesthetic and minimalist design | 1 | 1.3 | 1.3 | 0/3 | Surrounding controls add minor distraction; low-literacy says "it takes me time to see where to start". | Hide the banner stats and the COMMIT button on /platform/start until step 3 is done. |
| F04 | Zero change is shown with an upward arrow | Match between system and the real world | 1 | 1.0 | 1.0 | 0/3 | A small accuracy blemish unlikely to change a purchase; all raters scored 1, and power finds it "sloppy". | Render a neutral dash instead of an arrow on metric deltas when the change is 0.0 %. |
| F09 | Chosen plan is not echoed during sign-up | Recognition rather than recall | 1 | 1.0 | 1.0 | 0/3 | A minor memory burden, as the plan screen shows the amount due; all raters scored 1, and average has "nothing for me to remember". | Show the selected plan and price, such as Individual · ₹199/month, under the CREATE ACCOUNT heading when plan parameters are present. |
| F33 | EXECUTION repeats with four different meanings on Activity | Aesthetic and minimalist design | 1 | 1.0 | 1.0 | 0/3 | Noise that changes no named outcome; all raters scored 1, and low-literacy "would just treat it as a heading". | Remove the EXECUTION eyebrow above the ACTIVITY title. |

## Finding detail

### F26 — First commit barely stands out on the execution graph · Priority 6.0

- **Heuristic:** Visibility of system status (secondary: Aesthetic and minimalist design)
- **Screen(s):** activity
- **Evidence:**
  - > "`<button>Execution graph. Use arrow keys to read a day.</button>`" — activity
  - > "Hover a day · or ← → keys" — activity
  - > "activity.png: dark grey cell in the Sat row of the last column, with the legend '0 ... 17+ execution' below the grid" — activity
- **Business impact:** 3 — The summary names reaching the graph as the first-session argument, and a result that is hard to find there undercuts retention of new customers.
- **Ratings:** power 1 — "A faint cell on day one doesn't matter to me; my graph fills up within weeks and I read values with the arrow keys." · average 3 — "I want to watch my graph fill up, and if my first finished task is one barely visible dim square, it feels like my ₹199 bought me nothing to see." · low-literacy 2 — "I would look at the graph to check my work was kept, and one faint square with no number leaves me unsure until I find it."
- **Divergence:** Average scores 3 and alone calls it important while power scores 1, so this hurts the new buyer judging their first result, not the established user with a filled graph.
- **Confidence:** Medium — The snapshot exposes the graph only as a single button, so this rests on activity.png, and perceived contrast varies by display.
- **Suggested fix:** Outline today's cell in the execution graph and show its +2 value next to it without hover.

### F13 — Metrics count days before the account existed as inactive · Priority 6.0

- **Heuristic:** Match between system and the real world (secondary: Visibility of system status)
- **Screen(s):** metrics
- **Evidence:**
  - > "1 ÷ 30 days active" — metrics
  - > "3%" — metrics
  - > "2 ÷ 30 days" — metrics
  - > "ZERO DAYS 29 of 30 days" — metrics
  - > "1/30 active" — metrics
  - > "Fri, 2 Oct 2026 0.0 0.0 -0.1" — metrics
- **Business impact:** 3 — The first session is the sales argument, and here the core measurement reports a new user's first day as 3% consistency, risking trust and the sale.
- **Ratings:** power 2 — "A 3% Consistency on my active first day looks wrong and skews my first month, but the arithmetic checks out and it fades as history builds." · average 2 — "I just paid and did my first task, and seeing Consistency 3% with 29 zero days makes me look like I failed before I even existed on the app." · low-literacy 2 — "Being shown 29 zero days when I only joined today makes my record look wrong and discouraging, but I would know I had only just started."
- **Divergence:** All three score 2, but only average calls it important, which points at the just-paid user deciding whether the purchase was worth it.
- **Confidence:** High
- **Suggested fix:** Change the Consistency, Velocity and Throughput denominators to count days from account creation when the account is younger than the selected period.

### F18 — First-run ends away from the graph, which is labelled Calendar · Priority 6.0

- **Heuristic:** Recognition rather than recall (secondary: Visibility of system status; Match between system and the real world)
- **Screen(s):** setup--done, today, metrics
- **Evidence:**
  - > "button: Open Today [type=button]" — setup--done
  - > "## COMPLETED TODAY" — today
  - > "## CALENDAR" — metrics
  - > "Execution graph. Use arrow keys to read a day." — metrics
- **Business impact:** 3 — The summary states that a user who does not reach the graph quickly leaves and does not pay, and this is the moment the first task should land there.
- **Ratings:** power 1 — "I'd find the graph on my first day and go straight to it after that, whatever the heading says." · average 3 — "The graph is the whole reason I paid, so finishing my first task and being sent to a page without it, with the graph later hidden under Calendar, could make me cancel." · low-literacy 2 — "I want to see my progress, and a graph hidden far down under Calendar means I would have to hunt for it or miss it for a while."
- **Divergence:** Average scores 3 and alone calls it important while power scores 1, so this hurts the user who paid for the graph and has not yet learned where it lives.
- **Confidence:** Medium — Today and Metrics are confirmed from the snapshots, but the Activity page is not in this chunk and may also show the graph.
- **Suggested fix:** Add a 'View graph' action beside Open Today on the setup completion panel and rename the CALENDAR heading to EXECUTION GRAPH.

### F05 — Inbox screen has no resend or change-email control · Priority 5.1

- **Heuristic:** User control and freedom (secondary: Error prevention)
- **Screen(s):** inbox
- **Evidence:**
  - > "We sent a link to usersim-skeptic@state.test. Open it to verify your address and continue to your plan." — inbox
  - > "The link expires in 24 hours. Nothing there? Check spam, or sign in again to get a new one." — inbox
  - > "a: Sign in -> /login" — inbox
- **Business impact:** 3 — A user whose verification email does not arrive cannot reach the plan step, so sign-up and payment fail.
- **Ratings:** power 1 — "I paste my email correctly and I'd only see this screen once, so a missing resend never touches me." · average 2 — "Verification already breaks my momentum, and if I mistyped my email or the mail didn't come, going off to sign-in with no resend button could make me give up." · low-literacy 2 — "I type my email carefully, but if the mail did not come I would feel stuck with only a sign-in link, and would need a while to work it out."
- **Divergence:** Only average calls it important, which shows the risk is abandonment by a wavering buyer at a momentum break, not a problem for careful or expert users.
- **Confidence:** High
- **Suggested fix:** Add Resend link and Change email buttons directly under the Check your inbox message.

### F32 — Execution graph sits behind the unrelated Activity label · Priority 5.1

- **Heuristic:** Recognition rather than recall (secondary: Match between system and the real world; Consistency and standards)
- **Screen(s):** activity, history
- **Evidence:**
  - > "`<link>Activity</link>`" — activity
  - > "## EXECUTION GRAPH" — activity
  - > "`<link>History</link>`" — history
  - > "## YOUR COMMITS" — history
- **Business impact:** 3 — The summary says a user who does not reach the graph quickly leaves, and this label sends them to a page without it.
- **Ratings:** power 1 — "I learn on my first visit that Activity holds the graph, and from then on it's muscle memory." · average 2 — "The graph is what I'm here for, and with no menu item naming it I'd have to click through Activity, History and Metrics to find it." · low-literacy 2 — "Activity, History and Metrics all sound alike to me, so I would open each one until I found the graph, then remember it."
- **Divergence:** Only average calls it important, because the graph is their reason to pay; this is a first-visit cost that power and low-literacy expect to learn away.
- **Confidence:** Medium — The landing label comes from the evaluation brief because that screen is outside this chunk; whether users actually go to History first needs observation.
- **Suggested fix:** Rename the Activity nav item to Graph and change the landing demo's path label to /platform/activity.

### F14 — Commit times labelled local actually show UTC · Priority 4.6

- **Heuristic:** Match between system and the real world (secondary: Visibility of system status)
- **Screen(s):** metrics, today
- **Evidence:**
  - > "1 commits · local time" — metrics
  - > "Sat 04:00 1 commits 2 execution" — metrics
  - > "today.png, Today's Commits panel: row reads 04:50 beside Write CSV export for side project" — today
- **Business impact:** 2 — The audience is mostly Indian users, so timestamps in the commit ledger and metrics would be wrong by 5.5 hours for most customers, eroding trust in the data.
- **Ratings:** power 3 — "A label saying local over a UTC time is simply false, on every commit I make, and it corrupts the hours record I rely on." · average 2 — "If I study at 10 in the morning and it says 04:00 local time, I'd think the app is a bit broken, though my work is still counted." · low-literacy 2 — "I keep exact records, and a time marked local that does not match when I actually finished makes me doubt what else in this record is wrong."
- **Divergence:** Power and low-literacy call it important while average does not, so this hurts people who treat State as an exact record, not those who only need the work counted.
- **Confidence:** High
- **Suggested fix:** Render the Today's Commits time and the Commit Hours grid in the viewer's timezone.

### F28 — Commit time shows unlabelled UTC instead of local time · Priority 4.6

- **Heuristic:** Match between system and the real world
- **Screen(s):** history
- **Evidence:**
  - > "history.png: 04:50 | Write CSV export for side project +2" — history
  - > "### TODAY 1commit, +2" — history
- **Business impact:** 2 — A wrong time in the commit ledger weakens trust in the measurement State charges for and invites support contacts from its mostly Indian audience.
- **Ratings:** power 3 — "The ledger is my record of what got done and when, and a 04:50 stamp for morning work is wrong on every row I'd ever review." · average 2 — "Seeing 04:50 for a task I finished mid-morning makes me doubt the record, but the task is there so I'd keep going." · low-literacy 2 — "This is my record of finished work, and if it shows 04:50 for something I did at another hour, it feels as wrong as a false date in a ledger."
- **Divergence:** Power and low-literacy call it important while average does not, so this hurts users who review the ledger as a record; average keeps going because the task is there.
- **Confidence:** High — The row text is truncated in the snapshot, so it was read from history.png; the UTC and IST basis comes from the evaluation brief.
- **Suggested fix:** Render the History row time in the viewer's local timezone.

### F35 — Task creation changes name and controls between Setup and Today · Priority 4.6

- **Heuristic:** Consistency and standards (secondary: Recognition rather than recall)
- **Screen(s):** setup, today
- **Evidence:**
  - > "primary 'Add task' (type=submit, sentence case, labelled task, not capture)" — setup
  - > "label 'Weight' with radios Small 1, Normal 2, Major 4, Milestone 8" — setup
  - > "label 'Capture a task', placeholder 'Add a task… #project !high fri', disabled '+ Capture' button" — today
  - > "uses token syntax with no weight control, whereas setup uses a weight radio" — today
- **Business impact:** 2 — Task capture is a key workflow, and changing its label and controls right after first-run setup adds friction to the first session that has to sell the product.
- **Ratings:** power 3 — "With no weight in daily capture, every weighted task means a second trip into the card, every day, hundreds of times, and my execution numbers depend on it." · average 2 — "Setup taught me to pick a weight, so when Today has no weight option I'd wonder how my big exam topics get counted more than small ones." · low-literacy 2 — "Setup taught me to add a task and pick a weight, then Today says Capture with no weight, so I would wonder what weight my task gets."
- **Divergence:** Power scores highest and alone calls it important, which shows the lasting cost is repeated daily effort for high-volume users, while the others feel only initial confusion.
- **Confidence:** High
- **Suggested fix:** Rename the Today '+ Capture' button and 'Capture a task' label to 'Add task' and add the Setup weight control to that form.

### F12 — Cycle time stays blank after a task reached Done · Priority 4.0

- **Heuristic:** Visibility of system status
- **Screen(s):** metrics
- **Evidence:**
  - > "TASKS DONE" — metrics
  - > "reached Done" — metrics
  - > "CYCLE TIME" — metrics
  - > "median(done − started)" — metrics
  - > "0 tasks MEDIAN — AVERAGE — 75TH PCT —" — metrics
- **Business impact:** 2 — An unexplained blank in a named metric undermines the metrics workflow, whose selling point is that its numbers are explained.
- **Ratings:** power 3 — "I decide my next week off cycle time, so a Done task silently left out with a dash and no reason makes me distrust the number." · average 1 — "I don't care about cycle time; I'd skip a dash and check whether my graph has my work on it." · low-literacy 2 — "I marked a task finished, so a dash and 0 tasks makes me wonder if it was counted properly, even though I don't need that number."
- **Divergence:** Power scores 3 and alone calls it important while average scores 1, so this hurts users who plan from cycle time, not those who only watch the graph.
- **Confidence:** High
- **Suggested fix:** Replace the Cycle Time dash with a one-line reason stating why this done task was not counted.

### F29 — Metrics count days before the account existed · Priority 4.0

- **Heuristic:** Match between system and the real world (secondary: Visibility of system status)
- **Screen(s):** activity, history
- **Evidence:**
  - > "ACTIVE DAYS" — activity
  - > "1/91" — activity
  - > "days with ≥1 commit" — activity
  - > "DATE SAT 31 OCT TODAY +2 7D 2 VEL 0.3/D" — history
- **Business impact:** 2 — It lowers the first-session impression the summary calls the sales argument, though the graph and totals remain readable.
- **Ratings:** power 2 — "1/91 punishes me for days before I signed up, which muddies my early history, but it's checkable and it washes out over time." · average 2 — "On my very first day 1/91 active days makes my record look nearly empty, as if I'd missed months on an app I just joined, which is deflating when I'm judging whether to stay." · low-literacy 2 — "A 1/91 on my first day counts days before I joined as missed, which looks wrong, but I would realise it is because I am new."
- **Divergence:** All three score 2, but only average calls it important, because they are still judging whether to stay; the others read it as a temporary new-account effect.
- **Confidence:** High — The account's age comes from the evaluation brief; the 2/7 basis for 0.3/D is inferred from the displayed numbers.
- **Suggested fix:** Start the ACTIVE DAYS and VEL denominators at the account's creation date.

### F30 — Execution unit and +2 value are never explained · Priority 4.0

- **Heuristic:** Match between system and the real world (secondary: Recognition rather than recall; Help and documentation)
- **Screen(s):** activity, history
- **Evidence:**
  - > "Σ commits" — activity
  - > "tasks + manual" — activity
  - > "### TODAY 1commit, +2" — activity
  - > "### TODAY 1commit, +2" — history
- **Business impact:** 2 — Formula-backed metrics are a core product promise, and an unexplained number adds friction for non-technical users and invites support contacts.
- **Ratings:** power 2 — "I know +2 is a weight, but Σ commits showing 2 beside COMMITS 1 literally doesn't reconcile, and that makes me pause." · average 1 — "I just picked a weight of 2, so +2 makes enough sense, and I don't check whether the tiles add up." · low-literacy 3 — "I see 2 beside Σ commits and 1 beside COMMITS with an unexplained +2; as a bookkeeper, figures that disagree with no explanation mean I cannot trust the record."
- **Divergence:** Low-literacy scores 3 and alone calls it important while average scores 1, so this hurts users who expect figures to reconcile, not those who skim the tiles.
- **Confidence:** High
- **Suggested fix:** Change the EXECUTION tile's line from 'Σ commits' to 'sum of task weights'.

### F21 — Metrics page shows over 20 blocks for one commit · Priority 3.4

- **Heuristic:** Aesthetic and minimalist design (secondary: Flexibility and efficiency of use)
- **Screen(s):** metrics
- **Evidence:**
  - > "n = 30 days MEAN / DAY 0.07 Σ execution ÷ days MEDIAN / DAY 0.0 P50 of daily execution" — metrics
  - > "## DRAWDOWN" — metrics
  - > "max 0.0% · now 0.0%" — metrics
  - > "Ρ LAG 7 -0.01 autocorrelation, weekly rhythm" — metrics
  - > "## WEEKDAY PROFILE" — metrics
  - > "## CYCLE TREND" — metrics
- **Business impact:** 2 — Metrics are a key workflow, and a wall of empty analytics obscures the result a first-session user came to see.
- **Ratings:** power 1 — "I want every one of these statistics, and with my real history behind them the sections stop being empty." · average 2 — "With one task done, a page of over twenty charts feels like a tool for someone else and makes it harder for me to see if anything of mine is there." · low-literacy 2 — "After one finished task I would face a long dark page of small labels and charts, and I could not find the few numbers that matter to me."
- **Divergence:** Average and low-literacy call it important while power wants every statistic, so this hurts newcomers with little data and is a feature for users with history.
- **Confidence:** Medium — Section counts are exact up to the 15,000-character truncation, but metrics.png shows only the first viewport, so visual grouping lower on the page was not seen.
- **Suggested fix:** Hide the Statistics, Drawdown, Weekday Profile and Cycle Trend sections until the account has enough data for them.

### F03 — Landing copy uses quant vocabulary for a general audience · Priority 3.4

- **Heuristic:** Match between system and the real world
- **Screen(s):** landing
- **Evidence:**
  - > "Applying quantitative methods to human execution." — landing
  - > "EXECUTION IS A TIME SERIES." — landing
  - > "QUANTITATIVE INFRASTRUCTURE FOR GETTING WORK DONE." — landing
  - > "FROM TASKS TO TELEMETRY." — landing
  - > "median(done − started)" — landing
- **Business impact:** 2 — Landing evaluation is a key workflow, and with no trial the copy must convince non-technical visitors of what they are buying.
- **Ratings:** power 1 — "Time series and telemetry are words I use anyway, and I'm past the landing page once State is part of my day." · average 2 — "I came for a better to-do list for exams, and lines like quantitative infrastructure and time series make me wonder if this ₹199 product is meant for a student like me." · low-literacy 2 — "Words like time series and telemetry mean nothing to me, but my classmate already told me what this is for, so I would carry on with some doubt."
- **Divergence:** Only average calls it important, since the page alone must make their case; low-literacy arrives already referred and power already speaks the vocabulary.
- **Confidence:** High
- **Suggested fix:** Rewrite the hero line under EXECUTION, MEASURED. in plain words, such as finish tasks and see your work on a graph.

### F15 — Core action 'Commit' uses developer vocabulary for a mixed audience · Priority 3.4

- **Heuristic:** Match between system and the real world (secondary: Recognition rather than recall)
- **Screen(s):** setup, setup--done, today, metrics
- **Evidence:**
  - > "done → commit, automatically" — setup
  - > "Your first commit has been recorded." — setup--done
  - > "C commit · ⌘ K everything" — today
  - > "`<button>COMMIT</button>`" — metrics
- **Business impact:** 2 — Non-developer segments named in the summary must learn a borrowed term during first-run setup and task capture, adding friction to the first session.
- **Ratings:** power 1 — "Commit is my native vocabulary and I took in the Task vs Commit split on day one." · average 1 — "Commit is a strange word for studying, but once my finished task shows up as done I don't care what it's called." · low-literacy 3 — "Nobody tells me what a Commit is or how it relates to my task; to me the word means promising to do something, so I cannot trust I understand my own record."
- **Divergence:** Low-literacy scores 3 and alone calls it important while the others score 1, so this falls almost entirely on non-technical users, who read the word as a promise.
- **Confidence:** High
- **Suggested fix:** Add the plain definition 'a commit is finished work' to the setup line next to 'done → commit, automatically'.

### F36 — Execution formula is written three different ways across screens · Priority 3.4

- **Heuristic:** Consistency and standards
- **Screen(s):** setup--done, metrics, activity
- **Evidence:**
  - > "formula 'execution = Σ weights of done tasks'" — setup--done
  - > "EXECUTION / 30D 2 (no plus sign, unlike +2 elsewhere; formula 'Σ task + manual weights')" — metrics
  - > "EXECUTION 2 'Σ commits'; COMMITS 1 'tasks + manual'" — activity
- **Business impact:** 2 — Metrics that show their formulas are central to the product, so conflicting formula lines weaken trust in the measurement users are asked to pay for.
- **Ratings:** power 2 — "I log manual commits all the time, so a formula that drops them on one screen and says Σ commits on another makes me question what execution actually sums." · average 1 — "I don't read formula lines closely, so three wordings of the same one would pass me by." · low-literacy 2 — "I rarely read formula lines, but the Σ commits line showing 2 beside a COMMITS count of 1 does make me stop and doubt the figure."
- **Divergence:** Only power calls it important, because they log manual commits and read the formulas; average never reads these lines.
- **Confidence:** High
- **Suggested fix:** Replace the Execution formula line on Setup and Activity with the Metrics wording 'Σ task + manual weights'.

### F25 — No help entry, and no guidance for choosing a weight · Priority 3.4

- **Heuristic:** Help and documentation (secondary: Error prevention)
- **Screen(s):** setup, today, metrics
- **Evidence:**
  - > "Weight" — setup
  - > "Milestone" — setup
  - > "goes to your board · Queued" — setup
  - > "a: Settings -> /platform/settings" — setup
  - > "`<link>Settings</link>`" — today
  - > "`<link>Settings</link>`" — metrics
- **Business impact:** 2 — Unaided choices during first-run setup add friction and avoidable support contacts on the route to the graph.
- **Ratings:** power 1 — "I settle my own weight scale quickly and I don't reach for help docs in a tool like this." · average 2 — "I'd pause over whether a chapter revision is Normal or Major with nothing to guide me, but I'd pick one and carry on." · low-literacy 2 — "I am asked to pick Small, Normal, Major or Milestone with nothing saying how to choose or what it does, and there is nowhere to look it up."
- **Divergence:** Only low-literacy calls it important, because they want to be told how to choose; average picks one and carries on, and power sets their own scale.
- **Confidence:** High
- **Suggested fix:** Add a one-line weight guide under the Weight radios in setup, such as 'Small = under an hour, Milestone = a major finish'.

### F11 — Funnel screens offer no help or support link · Priority 3.4

- **Heuristic:** Help and documentation
- **Screen(s):** landing, inbox, plan
- **Evidence:**
  - > "Payments in India via Razorpay; elsewhere via Stripe. Prices in INR; Stripe charges the local equivalent." — plan
  - > "a: Disclaimer -> /legal/disclaimer" — plan
  - > "a: Disclaimer -> /legal/disclaimer" — inbox
  - > "Terms of service" — landing
- **Business impact:** 2 — Price-aware users who must pay before trying the product have no support route at verification or payment, which costs conversions and trust.
- **Ratings:** power 1 — "I'm unlikely to need support during a one-off sign-up, so I'd barely register that the link is missing." · average 2 — "If my UPI payment or the verification mail went wrong, I'd want someone to ask, and finding only legal links would make me nervous about my money." · low-literacy 2 — "If my payment or verification went wrong I would have nobody to ask, and that worries me, though with UPI I expect it will usually work."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Add a Help link with a support email to the footer shared by the landing, inbox and plan screens.

### F01 — Step indicator omits payment and ends before payment happens · Priority 2.6

- **Heuristic:** Visibility of system status
- **Screen(s):** register--error, plan
- **Evidence:**
  - > "STEP 1/2 · VERIFY EMAIL → PICK PLAN" — register--error
  - > "STEP 2/2 · CANCEL ANYTIME · DATA STAYS YOURS" — plan
  - > "button: Continue to payment [type=submit]" — plan
- **Business impact:** 2 — Understating the remaining steps adds friction to the paid sign-up funnel, where payment is taken up front with no trial.
- **Ratings:** power 1 — "I sign up once and I know a paid tool ends in payment, so a loose step count costs me nothing." · average 2 — "I'm counting every rupee, so reading STEP 2/2 and then landing on a payment step feels like the steps hid the money part from me." · low-literacy 1 — "I came knowing I must pay ₹199, so the button saying Continue to payment tells me enough even if the step count is off."
- **Divergence:** Only average calls it important, which shows this is a trust issue for price-sensitive buyers, not a comprehension issue for users who already expect to pay.
- **Confidence:** Medium — The payment step itself is outside this chunk, so how it presents progress is unknown.
- **Suggested fix:** Change the indicator to three named steps: Verify email, Pick plan, Pay.

### F16 — Metrics rely on statistics vocabulary the stated audience may not know · Priority 2.6

- **Heuristic:** Match between system and the real world (secondary: Help and documentation)
- **Screen(s):** metrics, setup--done
- **Evidence:**
  - > "TREND +0.01/d OLS slope, execution per day TREND R² 0.10 share of variance the trend explains Ρ LAG 1 -0.00 autocorrelation, day to next day" — metrics
  - > "CV 548% σ ÷ mean; lower = steadier" — metrics
  - > "Point Daily SMA 7D Trend" — metrics
  - > "execution = Σ weights of done tasks" — setup--done
- **Business impact:** 2 — Metrics are a key workflow, and numbers that non-statistical users cannot read reduce the value of a paid measurement product.
- **Ratings:** power 1 — "I read OLS slope, R² and SMA without a second look, so nothing here slows my review." · average 1 — "I don't know what R² or OLS slope mean and I don't need to; I read the headline number and move on." · low-literacy 2 — "OLS slope, R² and SMA mean nothing to me, and the explanations use more words I don't know, so I cannot read the progress I paid to see."
- **Divergence:** Only low-literacy calls it important, because they want to read these numbers; average also lacks the vocabulary but is content with the headline figure.
- **Confidence:** High
- **Suggested fix:** Replace the Statistics gloss 'OLS slope, execution per day' and its sibling glosses with plain sentences such as 'average change per day'.

### F37 — Velocity has different names, units and values across screens · Priority 2.6

- **Heuristic:** Consistency and standards (secondary: Match between system and the real world)
- **Screen(s):** today, metrics
- **Evidence:**
  - > "COMMITS 1, DONE 1, 7D AVG 0.3 (the same 0.3 value is called VEL in the banner)" — today
  - > "banner 'TODAY +2 7D 2 VEL 0.3/D'" — metrics
  - > "VELOCITY 0.07 / day (full word; banner says VEL)" — metrics
- **Business impact:** 2 — Velocity is a named product metric, and two unexplained values for it undermine confidence in the numbers that justify the subscription.
- **Ratings:** power 2 — "VEL, 7D AVG and VELOCITY with different values slow my weekly review because I have to reconcile them by hand before I trust the figure." · average 1 — "I'm not comparing velocity numbers across screens; I only care that the graph is filling up." · low-literacy 1 — "I would not connect VEL, 7D AVG and Velocity as one thing, so I would not notice they differ; I just ignore those numbers."
- **Divergence:** Only power calls it important, since this affects users who run a weekly review; the other two never compare these numbers.
- **Confidence:** High
- **Suggested fix:** Rename the banner item 'VEL' to '7D VEL' and use it for the Today '7D AVG' tile as well.

### F19 — Header VEL has no period and contradicts the Velocity card · Priority 2.6

- **Heuristic:** Recognition rather than recall (secondary: Consistency and standards)
- **Screen(s):** metrics, today
- **Evidence:**
  - > "DATE SAT 31 OCT TODAY +2 7D 2 VEL 0.3/D" — metrics
  - > "0.07 / day" — metrics
  - > "2 ÷ 30 days" — metrics
  - > "COMMITS 1 DONE 1 7D AVG 0.3" — today
- **Business impact:** 2 — Conflicting values for a named metric weaken confidence in the transparent metrics that the product is sold on.
- **Ratings:** power 2 — "I see VEL every session with no period beside it, and two velocities on one screen make me stop to work out 2 ÷ 7 before I trust either." · average 1 — "I'd never compare VEL in the header against the Velocity card, and those numbers mean little to me anyway." · low-literacy 1 — "I don't know VEL is velocity, so I would never compare 0.3 with 0.07; I just skip it, and the bigger trouble is the label itself."
- **Divergence:** Only power calls it important, because they read VEL every session and check the numbers; the others skip the banner figure entirely.
- **Confidence:** High
- **Suggested fix:** Rename the banner label VEL to 'VEL 7D' so its period is stated.

### F34 — No help entry despite product-specific vocabulary · Priority 2.6

- **Heuristic:** Help and documentation
- **Screen(s):** activity, history
- **Evidence:**
  - > "`<link>Settings</link>`" — activity
  - > "`<link>Settings</link>`" — history
  - > "LEDGER" — history
- **Business impact:** 2 — With no trial, a user stuck on the concepts has no self-serve route, which leads to avoidable support contacts or abandonment.
- **Ratings:** power 1 — "I understand these terms already and wouldn't open a help page if there were one." · average 1 — "I wouldn't go looking for docs in a to-do app; I'd just use what makes sense and skip the rest." · low-literacy 2 — "Execution, commits, ledger and VEL are all new to me, and with no Help anywhere I have nowhere to find out what they mean."
- **Divergence:** Only low-literacy calls it important; a Help entry serves the user who is new to the vocabulary and would look terms up, while the others would not open it.
- **Confidence:** Medium — Help could exist inside Settings or the search palette, neither of which is captured in this chunk.
- **Suggested fix:** Add a Help link above Settings in the sidebar that opens a page defining execution, commits and task weights.

### F02 — Inbox state keeps the account-creation shell after submission · Priority 2.6

- **Heuristic:** Visibility of system status (secondary: Aesthetic and minimalist design)
- **Screen(s):** inbox
- **Evidence:**
  - > "CREATE ACCOUNT" — inbox
  - > "You agree to the terms and privacy policy." — inbox
  - > "Have an account? Sign in" — inbox
- **Business impact:** 2 — Mixed status at email verification adds doubt on the sign-up path just before the user must leave the app for their inbox.
- **Ratings:** power 1 — "I see this screen one time, read Check your inbox and go; the leftover heading doesn't slow me." · average 1 — "I'd read Check your inbox and go to my mail; the leftover Create Account heading wouldn't stop me." · low-literacy 2 — "Seeing CREATE ACCOUNT still on top would make me wonder if my account was really made, though Check your inbox tells me what to do."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Replace the CREATE ACCOUNT heading with Check your inbox and remove the consent line and Have an account? prompt from this state.

### F07 — Single password field has no show-password control · Priority 2.6

- **Heuristic:** Error prevention
- **Screen(s):** register--error
- **Evidence:**
  - > "`<textbox invalid="true" value="•••••" placeholder="••••••••…">`" — register--error
  - > "Password" — register--error
- **Business impact:** 2 — A mistyped sign-up password causes avoidable sign-in failure and support contact right after registration, adjacent to the subscribe step.
- **Ratings:** power 1 — "My password manager fills this field, so a reveal toggle does nothing for me." · average 1 — "I use a saved password like on any other app, so a missing eye icon barely registers." · low-literacy 2 — "On my phone I can mistype a hidden password and only find out at next sign-in, then I would have to get it reset before reaching my record."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Add a Show password toggle inside the Password field on the register form.

### F08 — Weight values appear on landing before weight is defined · Priority 2.6

- **Heuristic:** Recognition rather than recall (secondary: Match between system and the real world)
- **Screen(s):** landing
- **Evidence:**
  - > "### YESTERDAY 4commits, +16" — landing
  - > "Σ task + manual weights" — landing
  - > "every task has a weight (Small 1, Normal 2, Major 4, Milestone 8)" — landing
- **Business impact:** 2 — The graph and metrics are the sales argument of the landing evaluation, and their core unit goes unexplained where it is shown.
- **Ratings:** power 1 — "A bare +16 reads fine to me without a caption, and I only pass through landing once." · average 1 — "On the landing page I'm looking at the graph filling up, not working out what +16 means." · low-literacy 2 — "A +16 with no label confuses me, but on the landing page I would scroll past it and not lose anything of mine."
- **Divergence:** Aligned across raters.
- **Confidence:** Medium — Several landing lists are truncated in the snapshot and the page screenshot is too reduced to read small labels, so a nearby definition could exist.
- **Suggested fix:** Add a one-line weight key, Small 1, Normal 2, Major 4, Milestone 8, under the execution graph.

### F20 — Capture syntax is documented only in the placeholder · Priority 2.6

- **Heuristic:** Recognition rather than recall (secondary: Help and documentation)
- **Screen(s):** today
- **Evidence:**
  - > "`<textbox placeholder="Add a task… #project !high fri">Capture a task</textbox>`" — today
  - > "C commit · ⌘ K everything" — today
- **Business impact:** 2 — Task capture is a key workflow, and forgotten syntax means lost project, priority and due-day data or extra edits.
- **Ratings:** power 1 — "I capture dozens of tasks a week, so the tokens are in my fingers after a couple of days." · average 1 — "I'd just type my task in plain words like Revise chapter 4, so losing the hint about tokens doesn't hold me up." · low-literacy 2 — "I would just type my study task, but #project !high fri looks like code and I would not know if I am supposed to use it."
- **Divergence:** Aligned across raters.
- **Confidence:** Medium — The snapshot shows only the empty field; placeholder disappearance and any live token feedback while typing were not captured.
- **Suggested fix:** Add '#project !priority fri' to the permanent hint line under the Capture field.

### F22 — Today repeats one result across five places · Priority 2.0

- **Heuristic:** Aesthetic and minimalist design
- **Screen(s):** today
- **Evidence:**
  - > "DATE SAT 31 OCT TODAY +2 7D 2 VEL 0.3/D" — today
  - > "SATURDAY 31 OCTOBER" — today
  - > "## EXECUTION TODAY" — today
  - > "## COMPLETED TODAY" — today
  - > "## TODAY’S COMMITS" — today
  - > "today.png: Write CSV export for side project is listed in both the Completed Today and Today's Commits panels, each with +2" — today
- **Business impact:** 1 — The repetition adds noise to the daily view but does not plausibly block any named outcome.
- **Ratings:** power 2 — "I'm on Today several times a day and the same row twice pushes my queue down, but I just scroll past it." · average 1 — "Seeing my +2 a few times on Today is a bit repetitive, but on a phone session it doesn't slow me down." · low-literacy 3 — "My one task shows in both Completed Today and Today's Commits with +2 each, so I cannot tell if it was counted twice or just moved, and that breaks my trust in the record."
- **Divergence:** Low-literacy scores 3 and alone calls it important while average scores 1, which shows the repetition is more than noise for a user who has not yet grasped the task and commit split: it reads as possible double counting.
- **Confidence:** High
- **Suggested fix:** Merge the Completed Today and Today's Commits panels into one list that shows time and weight.

### F06 — Plan screen offers Delete account but no Sign out · Priority 2.0

- **Heuristic:** User control and freedom (secondary: Error prevention; Aesthetic and minimalist design)
- **Screen(s):** plan
- **Evidence:**
  - > "YOUR DATA" — plan
  - > "button: Delete account… [type=button]" — plan
  - > "a: KSAN RELAY STATE -> /" — plan
- **Business impact:** 2 — A verified user undecided about paying gets no neutral way out, which puts an account deletion in the subscribe step and undermines return conversions.
- **Ratings:** power 1 — "The price is settled for me and I'm not hanging around the plan screen, so I'd never look for Sign out there." · average 1 — "If I'm not ready to pay I'd just close the tab; a Delete account button there is odd but doesn't affect me." · low-literacy 1 — "I came to pay, so I would not touch Delete account, and I would not be looking for Sign out on that page."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Add a Sign out button beside Delete account… on the plan screen.

### F38 — Same tier is called Personal and Individual along the purchase path · Priority 2.0

- **Heuristic:** Consistency and standards
- **Screen(s):** landing, plan, setup
- **Evidence:**
  - > "the tier toggle says Personal, pricing says Individual, and both say Organisation" — landing
  - > "Radio group Plan: Individual ₹199 / month, For one person measuring their own execution" — plan
  - > "Stepper: Workspace (done), value Personal" — setup
- **Business impact:** 2 — The mismatch sits on the evaluation-to-subscribe path, where there is no trial and doubt about which plan is which adds friction to a paid conversion.
- **Ratings:** power 1 — "Personal and Individual are obviously the same thing to me, and I buy once." · average 1 — "Personal or Individual, I can see it's the one-person ₹199 plan, so the name switch doesn't confuse me." · low-literacy 1 — "Personal and Individual both sound like one person to me, and I would not stop to compare plans anyway."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Rename the landing page tier toggle option 'Personal' to 'Individual' so it matches the pricing section and plan screen.

### F27 — 90D range reports 91 days · Priority 1.3

- **Heuristic:** Visibility of system status
- **Screen(s):** activity
- **Evidence:**
  - > "90D" — activity
  - > "91 days" — activity
  - > "1/91" — activity
- **Business impact:** 1 — A one-day mismatch does not plausibly move conversion, though it is a small blemish on the explainable metrics the product sells.
- **Ratings:** power 2 — "A 90D range with a 91 denominator is exactly the mismatch I catch, and it makes me wonder which period my other rates really use." · average 1 — "I'd never notice 91 days against a 90D label, and one day either way means nothing to me." · low-literacy 1 — "One day's difference between 90D and 91 days is not something I would chase on a screen like this; I look for my entries, not the count of days."
- **Divergence:** Only power calls it important, because a mismatch raises doubt about other rates for someone who checks the numbers; the others would not notice it.
- **Confidence:** Medium — The selected state of 90D is visible only in activity.png; the snapshot's range links carry no state.
- **Suggested fix:** Make the 90D range cover exactly 90 days so the header and ACTIVE DAYS denominator read 90.

### F31 — Banner ticker uses unexplained abbreviations VEL and 7D · Priority 1.3

- **Heuristic:** Match between system and the real world
- **Screen(s):** activity, history
- **Evidence:**
  - > "DATE SAT 31 OCT TODAY +2 7D 2 VEL 0.3/D" — activity
  - > "DATE SAT 31 OCT TODAY +2 7D 2 VEL 0.3/D" — history
- **Business impact:** 1 — The banner is secondary to the graph and ledger, so this is unlikely to affect conversion or retention on its own.
- **Ratings:** power 1 — "VEL and 7D read instantly to me; the abbreviations themselves are fine, it's only a missing period that bothers me." · average 1 — "I don't know what VEL means but I'd ignore the top strip and look at my tasks and graph." · low-literacy 2 — "VEL 0.3/D and 7D 2 sit at the top of every screen and tell me nothing, and I can't find out what they mean, so the app feels not meant for me."
- **Divergence:** Only low-literacy calls it important, because the labels sit on every screen and signal that the app is not for them; average simply ignores the strip.
- **Confidence:** High
- **Suggested fix:** Rename the banner labels VEL and 7D to Velocity and Last 7 days.

### F17 — Automatic first commit offers no visible undo · Priority 1.3

- **Heuristic:** User control and freedom
- **Screen(s):** setup--done
- **Evidence:**
  - > "Your first commit has been recorded." — setup--done
  - > "button: Skip setup [type=button]" — setup--done
  - > "button: Open Today [type=button]" — setup--done
- **Business impact:** 1 — The task is a first-run sample with low stakes, so a mistaken finish is unlikely to move conversion or retention.
- **Ratings:** power 1 — "I skip through setup and it's a single throwaway first task, so I don't need an undo at that moment." · average 1 — "It's only my first practice task, so I wouldn't lose anything by not being able to undo it." · low-literacy 2 — "If I marked the wrong task finished I would not know how to correct it, and in my notebook I can always correct an entry, but this is rare."
- **Divergence:** Aligned across raters.
- **Confidence:** Medium — The controls list proves no undo on this panel, but the captured Today rows have collapsed content, so a reopen path elsewhere cannot be excluded.
- **Suggested fix:** Add an Undo button beside 'Your first commit has been recorded.' on the setup completion panel.

### F10 — Landing sections stack several taglines around each single idea · Priority 1.3

- **Heuristic:** Aesthetic and minimalist design
- **Screen(s):** landing
- **Evidence:**
  - > "YOUR WORK HAS A HISTORY." — landing
  - > "EXECUTION IS A TIME SERIES." — landing
  - > "Every finished task lands on the graph." — landing
  - > "HUMAN EXECUTION, MEASURED LIKE A SYSTEM." — landing
  - > "WHERE EXECUTION BECOMES DATA." — landing
- **Business impact:** 1 — This adds reading load, but the Subscribe action and product demos remain reachable, so conversion is not plausibly moved much.
- **Ratings:** power 1 — "Marketing taglines are something I scroll past once and never see again in my daily use." · average 2 — "I pay on the strength of this page alone, and scrolling through slogan after slogan makes it slower to find out what I actually get." · low-literacy 1 — "Too many slogans on a long page tire me a little, but I would just skim to the price and sign-up."
- **Divergence:** Aligned across raters.
- **Confidence:** Medium — The landing screenshot is heavily reduced, so visual weight was judged at coarse level and text from the snapshot.
- **Suggested fix:** Remove the capitalised strapline from each landing section and keep the headline and one explanatory sentence.

### F23 — Skip setup remains after setup is complete · Priority 1.3

- **Heuristic:** Aesthetic and minimalist design (secondary: Visibility of system status)
- **Screen(s):** setup--done
- **Evidence:**
  - > "Your first commit has been recorded." — setup--done
  - > "button: Skip setup [type=button]" — setup--done
  - > "button: Open Today [type=button]" — setup--done
- **Business impact:** 1 — It is a small polish flaw at the end of first-run setup, and Open Today still gives a clear way forward.
- **Ratings:** power 1 — "I'd click whichever button is nearest once and never see this state again." · average 1 — "I'd click Open Today and never think about the leftover Skip setup button." · low-literacy 2 — "Everything is done yet Skip setup is still there, so I would pause and wonder which button is safe before pressing Open Today."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Remove the Skip setup button once all three setup steps are done.

### F24 — Setup keeps the full app shell around one task form · Priority 1.3

- **Heuristic:** Aesthetic and minimalist design
- **Screen(s):** setup
- **Evidence:**
  - > "a: Metrics -> /platform/metrics" — setup
  - > "button: Search… ⌘ K [type=button]" — setup
  - > "button: COMMIT [type=button]" — setup
  - > "button: Add task [type=submit]" — setup
- **Business impact:** 1 — The surrounding controls add only minor distraction to first-run setup, and no captured evidence shows them derailing it.
- **Ratings:** power 1 — "I rush through setup and the full shell is what I'm headed to anyway." · average 1 — "I'd focus on typing my task; the sidebar around it is just there." · low-literacy 2 — "On my very first screen I would have a menu, Search, a COMMIT button and zero numbers around one small form, so it takes me time to see where to start."
- **Divergence:** Aligned across raters.
- **Confidence:** Low — No screenshot exists for this screen, so this rests on control count alone and visual emphasis could not be judged.
- **Suggested fix:** Hide the banner stats and the COMMIT button on /platform/start until step 3 is done.

### F04 — Zero change is shown with an upward arrow · Priority 1.0

- **Heuristic:** Match between system and the real world
- **Screen(s):** landing
- **Evidence:**
  - > "▲ 0.0 % vs prior 30 d" — landing
- **Business impact:** 1 — This is a small accuracy blemish on the landing metrics that is unlikely to change a purchase decision.
- **Ratings:** power 1 — "I'd notice an up arrow on 0.0% and find it sloppy, but it's a landing tile and the number itself is plain to me." · average 1 — "I wouldn't look closely enough at a demo tile to care about an arrow beside 0.0%." · low-literacy 1 — "A small arrow beside 0.0 % on the landing page is not something I would stop on, as I have no record there yet."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Render a neutral dash instead of an arrow on metric deltas when the change is 0.0 %.

### F09 — Chosen plan is not echoed during sign-up · Priority 1.0

- **Heuristic:** Recognition rather than recall
- **Screen(s):** landing, inbox, plan
- **Evidence:**
  - > "Subscribe to Individual" — landing
  - > "STEP 1/2 · VERIFY EMAIL → PICK PLAN" — inbox
  - > "PICK A PLAN" — plan
- **Business impact:** 1 — The plan screen shows the amount due, so this is a minor memory burden and not a likely conversion loss.
- **Ratings:** power 1 — "I know I picked Individual; I don't need it repeated across a one-time flow." · average 1 — "I only want the ₹199 plan, and I'd see it again on the plan screen, so there's nothing for me to remember." · low-literacy 1 — "I only want the ₹199 plan and do not compare plans, so seeing it again on the plan screen is enough."
- **Divergence:** Aligned across raters.
- **Confidence:** Medium — Inbox and plan are visible-text captures, and the checked state of the plan radios is not recorded, though Due today ₹199 suggests a preselection.
- **Suggested fix:** Show the selected plan and price, such as Individual · ₹199/month, under the CREATE ACCOUNT heading when plan parameters are present.

### F33 — EXECUTION repeats with four different meanings on Activity · Priority 1.0

- **Heuristic:** Aesthetic and minimalist design (secondary: Match between system and the real world)
- **Screen(s):** activity
- **Evidence:**
  - > "`<paragraph>\n\tEXECUTION\n</paragraph>`" — activity
  - > "## EXECUTION GRAPH" — activity
  - > "activity.png: EXECUTION eyebrow directly above the ACTIVITY title, with the EXECUTION sidebar group to its left" — activity
- **Business impact:** 1 — This is visual and verbal noise that does not plausibly change any outcome in the summary.
- **Ratings:** power 1 — "A repeated word doesn't stop me reading the page or the number under it." · average 1 — "The word Execution repeating is just background for me; it doesn't stop me finding anything." · low-literacy 1 — "The word is repeated a lot, but I would just treat it as a heading and move on; the repetition itself does not stop me."
- **Divergence:** Aligned across raters.
- **Confidence:** High
- **Suggested fix:** Remove the EXECUTION eyebrow above the ACTIVITY title.

## Fix this first

**F26 — First commit barely stands out on the execution graph:** outline today's cell in the execution graph and show its +2 value next to it without hover, which rescues localhost-average, whose first paid result is a barely visible square, and also localhost-low-literacy, who checks the graph to confirm the work was kept.

## Method note

One expert agent worked under forced enumeration of the ten heuristics, then three synthetic personas rated usability impact independently (coverage 3/3). Priority = business impact × average usability impact. Findings are a lower bound (single-evaluator ceiling, per Nielsen & Molich 1990).

**Scope:** Mode was flow, with no page cap (`capHit`: false). Not evaluated: kanban board at /platform/personal, Inbox, Projects, Settings, real payment step, verification email itself. The Inbox entry refers to the app section, not the evaluated `inbox` sign-up confirmation screen. Error probing ran on the register form only; plan and payment forms were not probed.

**Capture notes:**
- The run used chunked mode, with 3 chunks plus a consistency pass.
- Heuristic 4 evidence is digest-based, so some evidence lines under Consistency and standards are descriptive digests of the screen, not raw UI text.
- inbox, plan, setup and setup--done are visible-text captures without screenshots, reused from simulation run 3.
- The metrics snapshot is truncated at 15,000 characters, and its screenshot shows the first viewport only.
- The Skip payment dev aid was excluded.
- Findings from separate chunks can overlap by topic. None were merged, because merging is a judgment the orchestrator does not make.

**Reading notes:**
- Overlapping findings include F13 and F29 (days before the account existed), F14 and F28 (UTC commit times), F19 and F37 (velocity labels and values), and F30 and F36 (the 'Σ commits' line).
- F26, F13 and F18 tie at Priority 6.0 with equal convergence and business impact; F26 is top only because the final tiebreak is heuristic number.
- Some suggested fixes are verbatim and conflict: F30 and F36 give different wording for the same Activity tile, and F19, F31 and F37 give different banner labels, so each set needs one decision.
- F13's and F29's denominator fixes change Velocity, which the project rules in AGENTS.md define as Execution ÷ Period in Days, so that fix needs a formula decision first.

**References:** Nielsen & Molich (1990), Proc. ACM CHI'90; Nielsen (1994), Proc. ACM CHI'94; Nielsen & Mack (1994), Usability Inspection Methods, Wiley; nngroup.com — "How to Conduct a Heuristic Evaluation" and "Severity Ratings for Usability Problems".

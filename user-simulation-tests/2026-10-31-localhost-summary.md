# 🧪 localhost — Flow: Landing to graph

> 2026-10-31 · Simulation + heuristic review · 🌐 webcmd (local Chrome)

**In one line:** Two of three reached the graph; the student quit hunting for it because setup ends without it and nothing points there.

**Not tested:** Real payment and email delivery. Skip payment bypassed the pay step, so no run shows anyone would pay.

## 🎯 What to do
| # | Action | Fixes | Seen by | Criticality |
|---|--------|-------|---------|-------------|
| 1 | Show graph and "Open graph" on Set up complete; fix landing label | F1 | U1 U2 U3 · 🔍 | 🔴 High |
| 2 | Add "Commits = finished work, no repo; weight = size" by landing graph | F2 | U1 U2 U3 · 🔍 | 🔴 High |
| 3 | Set timezone from browser at sign-up; show zone on commit rows | F3 | U3 · 🔍 | 🔴 High |
| 4 | Count Consistency and Zero Days from signup on Metrics | F4 | U1 · 🔍 | 🔴 High |

## 🔎 What we found
| ID | What happens | Where | Seen by | Criticality |
|----|--------------|-------|---------|-------------|
| F1 | Setup ends with no graph; landing label points to History | Set up complete → Today | U1 U2 U3 · 🔍 | 🔴 High |
| F2 | Nobody explains "commit" or "+2"; a developer expected repo tracking | Landing → Today | U1 U2 U3 · 🔍 | 🔴 High |
| F3 | Commit shows 04:50 against a 10:21 clock, no timezone label | Today, History, Activity | U3 · 🔍 | 🔴 High |
| F4 | Metrics shows 3% consistency on day one, counting pre-signup days | Metrics | U1 · 🔍 | 🔴 High |

The heuristic report's top pick differs: outline today's faint cell on the graph (its F26). It leads only on a tiebreak.

## 💭 How they felt
| User | Result | Start → end | Turning point | In their words |
|------|--------|-------------|---------------|----------------|
| U1 · New user (thesis student) | ⛔ Gave up (step 10) | 🙂 → 😞 | Step 9 · Metrics | "Not paying ₹199 to hunt for it" |
| U2 · Power user, fast | ✅ Done | 🙂 → 😌 | Step 9 · Activity | "Thin but honest; the proof I came for." |
| U3 · Power user, skeptic | ✅ Done | 🤨 → 😐 | Step 8 · Today | "Working, not proven." |

## 🧭 Friction map
| Screen | U1 | U2 | U3 |
|--------|----|----|----|
| Set up complete | 🟡 | 🟡 | 🟡 |
| Today | 🟡 | 🟡 | 🟡 |
| Metrics | 🔴 | — | — |
| History | ⛔ | — | — |
| Activity | — | 🟢 | 🟡 |

🟢 clear · 🟡 hesitated · 🔴 confused · ⛔ gave up · — didn't reach

## ✅ What works (don't touch)
| What | Seen by |
|------|---------|
| Short setup gets everyone to a recorded +2 | U1 U2 U3 |
| +2 matches across graph cell, stats and ledger | U2 U3 |
| Register errors appear inline and focus the first invalid field | 🔍 |

---
**👤 Users:** [U1 · New user (thesis student)](simulation/results/2026-10-31-state-new-user-student.md) · [U2 · Power user, fast](simulation/results/2026-10-31-state-power-user-fast.md) · [U3 · Power user, skeptic](simulation/results/2026-10-31-state-power-user-skeptic.md)
**📄 Reports:** [Consolidated](simulation/results/2026-10-31-autopilot-localhost.md) · [Heuristic](heuristic/results/2026-10-31-heuristic-localhost-flow-first-work.md) · [Profiles](simulation/profiles/)

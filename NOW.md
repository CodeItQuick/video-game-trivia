# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** E21, the agile bank to 400, filed 2026-09-11 with sixteen tickets (QUIZ-249 to QUIZ-264). Agile goes before Security because its ledger is already L4 with 60 keyable claims, so the gate is 37 claims away against the 68 DevOps needed. QUIZ-249 is the first ticket. Security follows E21. E20 finished on 2026-09-10 at 400 questions and 4.19 questions a claim, and left QUIZ-247 and QUIZ-248 open behind it. Five banks hold 400 and nine hold about 40.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`; the topic picker in both is now one component. QUIZ-226 is still open: an inserted question silently reassigns every later citation in its file, so every authoring round appends and never inserts. QUIZ-247 is the same class and larger: 47 cited stems are shared between banks, so questions display other banks' evidence; DevOps is clean and the rest are not. Until then every authoring round appends and never inserts, which `converting-a-bank-to-categories` now carries. QUIZ-086's expiring certification inherits an accepted consequence of E16: a practised learner has met the questions a re-test would draw. Testing, architecture and observability now hold 400 questions each against roughly 40 in the other eleven banks, so QUIZ-155 ties completion to a bank total that is not comparable across branches. A category may not be missing a tier: `CONTEXT.md` carries the entry-rung and top-rung test that decides a good line. Two banks may not own one subject either, and no script checks it: read every neighbouring `*-categories.ts` before drawing a line, and settle a tie on which ledger grades the claims (ADR 0003). Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

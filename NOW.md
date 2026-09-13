# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** convert Security, the last bank whose ledger is ready. E22 finished on 2026-09-13: databases went from 40 questions to 400 across six categories, its ledger from nothing to L4 with 111 keyable claims and 18 folklore rows, at 3.60 questions a claim and zero uncited by design. Seven banks now hold 400 and seven hold about 40. Indexes & Query Plans holds fourteen claims with nine at the ceiling, so a further pass there needs research first. QUIZ-247 and QUIZ-248 are still open.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`; the topic picker in both is now one component. QUIZ-226 is still open: an inserted question silently reassigns every later citation in its file, so every authoring round appends and never inserts. QUIZ-247 is the same class and larger: 47 cited stems are shared between banks, so questions display other banks' evidence; DevOps is clean and the rest are not. Until then every authoring round appends and never inserts, which `converting-a-bank-to-categories` now carries. QUIZ-086's expiring certification inherits an accepted consequence of E16: a practised learner has met the questions a re-test would draw. Seven banks now hold 400 questions each against roughly 40 in the other seven, so QUIZ-155 ties completion to a bank total that is not comparable across branches. A category may not be missing a tier: `CONTEXT.md` carries the entry-rung and top-rung test that decides a good line. Two banks may not own one subject either, and no script checks it: read every neighbouring `*-categories.ts` before drawing a line, and settle a tie on which ledger grades the claims (ADR 0003). Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

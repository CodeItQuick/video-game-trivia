# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** convert a third bank. Security is the candidate its ledger is ready for. E17 finished on 2026-09-08 and the six sittings it took are still undocumented, so QUIZ-207 shipped the `converting-a-bank-to-categories` skill first. E18, observability, is filed as the epic after Security: it is the first bank with no ledger at all, so it opens one from nothing.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`; the topic picker in both is now one component. `converting-a-bank-to-categories` is a draft until a run proves it; every decision it fails to cover is a Common Mistakes entry. QUIZ-086's expiring certification inherits an accepted consequence of E16: a practised learner has met the questions a re-test would draw. Testing and architecture now hold 400 questions each against roughly 40 in the other twelve banks, so QUIZ-155 ties completion to a bank total that is not comparable across branches. A category may not be missing a tier: `CONTEXT.md` carries the entry-rung and top-rung test that decides a good line. Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

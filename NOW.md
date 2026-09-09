# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** convert Security, the last bank whose ledger is ready. E19 finished on 2026-09-09: code quality went from an L2 ledger and 40 questions to L4 with 111 claims and 400 questions across five categories, at 4.46 questions a claim against a ceiling of five. Four banks now hold 400 and ten hold about 40. E19 left QUIZ-226 and QUIZ-227 open behind it.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`; the topic picker in both is now one component. QUIZ-226 must land before any bank with citations is grown again, because an inserted question silently reassigns every later citation in its file. Until then every authoring round appends and never inserts, which `converting-a-bank-to-categories` now carries. QUIZ-086's expiring certification inherits an accepted consequence of E16: a practised learner has met the questions a re-test would draw. Testing, architecture and observability now hold 400 questions each against roughly 40 in the other eleven banks, so QUIZ-155 ties completion to a bank total that is not comparable across branches. A category may not be missing a tier: `CONTEXT.md` carries the entry-rung and top-rung test that decides a good line. Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

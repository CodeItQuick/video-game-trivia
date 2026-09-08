# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** convert Security, the last bank whose ledger is ready. E18 finished on 2026-09-08: observability went from no ledger to L4 with 98 keyable claims and from 40 questions to 400, so three banks now hold 400 and eleven hold about 40.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`; the topic picker in both is now one component. `converting-a-bank-to-categories` was proven by E18 and owes three Common Mistakes entries: check answer form with `answer-length-stats.mjs` not `short-form-stats.mjs` on a prose bank, keep every stem unique because a `setup` does not disambiguate it, and aim research from the ledger when `claim-budget.mjs` cannot see it yet. QUIZ-086's expiring certification inherits an accepted consequence of E16: a practised learner has met the questions a re-test would draw. Testing, architecture and observability now hold 400 questions each against roughly 40 in the other eleven banks, so QUIZ-155 ties completion to a bank total that is not comparable across branches. A category may not be missing a tier: `CONTEXT.md` carries the entry-rung and top-rung test that decides a good line. Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** E16 Bank Depth, QUIZ-164 to QUIZ-177, taking Testing to 400 questions for a stranger practising. Depth leads breadth: Testing is the only bank with an L4 ledger and a category vocabulary, so it is the cheapest place to learn what 400 costs. QUIZ-177 comes first because Test Isolation cannot be filled as currently drawn, then QUIZ-165 sets the ceiling the rest is sized from.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`; the topic picker in both is now one component. Converting a bank to categories is six sittings and has no skill of its own yet, which the second run should fix. Converting Security to categories is now after E16, not before it. QUIZ-086's expiring certification inherits an accepted consequence of E16: a practised learner has met the questions a re-test would draw. Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

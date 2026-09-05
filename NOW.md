# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** run `npm run migrate` in `server/` against Neon. Every E13 ticket but two is done; QUIZ-150 and QUIZ-157 are open only because the code is on disk and the migration has not been applied, which is the exact shape of the failure QUIZ-142 was built to announce. Migration 009 drops `score_histogram`.

**Then:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110. QUIZ-145, QUIZ-147 and QUIZ-148 are the sleak findings still open.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18 and login works there. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`, so pull them forward the next time a card on either screen is touched.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

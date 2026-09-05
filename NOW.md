# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110.

**Then:** the sleak findings QUIZ-145, QUIZ-147 and QUIZ-148. E13 is done bar QUIZ-157, which is deliberately parked: dropping `score_histogram` is irreversible and the owner chose to leave it. `npm run migrate -- 009` when that changes.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to the Auth0 callback lists. QUIZ-145 and QUIZ-147 both need `GameLobby.vue` in the same diff as `RoleTrack.vue`. Run `npm run check:schema` in `server/` after any deploy that ships a migration.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

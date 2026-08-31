# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** redeploy and check login on the deployed site. The five Auth0 variables were set on Production and Preview on 2026-08-31, and `VITE_` values are read at build time, so only a build after that point carries them.

**Then:** QUIZ-086, the expiring certification, unblocked by QUIZ-110.

**On the radar:** preview deployments get a per-deployment URL that is not in the Auth0 callback list, so login there fails until it is added or accepted as production-only. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. QUIZ-142 is the reason results were silently lost; QUIZ-141 is why a 401 reads as a broken server.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

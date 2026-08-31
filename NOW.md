# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** set the five Auth0 variables in Vercel. Login works locally as of 2026-08-31, and the deployed site has none of them, so production is still anonymous-only. The three `VITE_` ones are needed at build time.

**Then:** QUIZ-086, the expiring certification, unblocked by QUIZ-110.

**On the radar:** QUIZ-138 deletes local rows but not the Auth0 user until an M2M application with `delete:users` exists. The role test (QUIZ-132) shows no citations though its branch banks carry them. QUIZ-130 still fails `npm run build` in `domain`, so every commit uses `npx tsc`.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

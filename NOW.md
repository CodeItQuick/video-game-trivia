# Now

**Goal:** finish `jira.md`, extracting a process skill whenever a task repeats a third time.

**Next:** QUIZ-142, the unapplied migration that lost every result silently. It is P1 because the failure mode is data loss that looks like a healthy app, and the same fallback will hide the next schema drift too.

**Then:** QUIZ-141, so a rejected session stops reading as a broken server. QUIZ-086, the expiring certification, is unblocked by QUIZ-110 whenever those two are done.

**After that:** E15, filed 2026-09-01, seven tickets that make the Backend Developer rating additive. Start at QUIZ-145 and QUIZ-146; QUIZ-147 needs QUIZ-148 for the bank size, and QUIZ-151 must ship with QUIZ-147 or the cohort chip lies. The reasoning is in the E15 header in `jira.md`.

**On the radar:** E14 shipped to production on 2026-08-31 via PR #18 and login works there. QUIZ-138 cannot delete the Auth0 user until an M2M application with `delete:users` exists. Every new preview branch needs its alias added to all three Auth0 lists — callback, logout and web origins. Missing the logout one lets login succeed and fails logout with Auth0's own "Oops" page.

**Not doing:** CI (QUIZ-044, skipped). A `users` table (QUIZ-139, decided against, with the conditions that would reopen it).

<!-- Keep this under ten lines. This file is the sequencing; there is no separate memo. -->

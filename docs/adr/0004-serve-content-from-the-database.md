# Serve content from the database, and keep the original in files outside the app

Questions, lessons and claims are TypeScript modules in `domain/src`. They compile
into 28 MB of committed output, and the server loads all of it at start. On
2026-12-21 the user decided that this data belongs in the database and not in the
application. Epics E82 to E85 in `docs/backlog/content-database.md` do the work.

## What was measured

On the developer machine, with no database, three runs on 2026-12-21:

- A start takes about 390 ms, and the load of all content is about 240 ms of it.
- `/api/lessons?area=prompting` takes about 140 ms on every request. The cause is
  a claim map that is built again for each lesson, not the storage.
- The track page and a lesson page take 1 to 11 ms.

A database removes the load at start. It does not make a warm page faster, and the
first read of a bank gains a network trip. QUIZ-1147 fixes the slow list in code,
and QUIZ-1148 repeats the measurements on Vercel before the app changes.

## Decision

- **The original is a file in `content/`.** The app does not compile or load it.
  Git keeps the history, and the tests, the ledgers and the skill scripts keep
  their checks.
- **Migrations make tables, and an idempotent seed loads rows.** The seed sends
  JSON as a parameter to upsert statements in `server/seeds/`.
- **The app reads the database only.** If it cannot, it answers 503 and the player
  can try again.
- **A question that leaves the files is retired, not deleted.** Its key stays
  valid for an open sitting and for player history.

## Considered options

**Put the content in migrations.** Rejected. The migration runner splits a file on
`;`, and the prose contains semicolons. Content also changes much more often than
the schema.

**Make the database the original.** Rejected. A content change no longer shows in
a git diff, and about 15 scripts and 28 bank tests need a database to run.

**Write the content as SQL files.** Rejected as the original format. Prose inside
SQL strings is hard to write and to review. The part of this option that the user
wanted, SQL scripts that can run again, is in the seed.

**Keep a bundled copy as a fallback.** Rejected. The deploy stays as large as it is
now, and two copies can differ.

## Consequences

**A quiz no longer plays when the database is down.** Today it does, because the
content is in the code. The user accepted this. A bank that is already in memory
still plays.

**A deploy gains a step.** The order is migrate, seed, check, deploy. A forgotten
seed serves old content, so QUIZ-1153 makes that visible.

**Previews need their own database.** They share one Neon database with production
today. A seed from a branch would change the live site, so QUIZ-1154 blocks E83.

**Local development and the tests still need no database.** They use an in-memory
store that reads the content files.

**The files are still TypeScript modules.** They are only outside the application.
A different format means that every authoring script changes, and a player gains
nothing from it.

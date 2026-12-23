# Backlog — Content Database

The move of questions, lessons and claims out of the application and into
Postgres. See `README.md` for the index of all theme files, and
`docs/adr/0004-serve-content-from-the-database.md` for the decision, the
measurements and the rejected options.

**Work the epics in order:** E82, E83, E84, E85. Each one is useful if the next
one never starts. The user decided on 2026-12-23 that the question epics (E75, E76
and E97 to E103) come before these four.

**Rules for all four epics:**

- A migration makes tables. The seed loads rows. Content never goes in a
  migration, because `server/scripts/migrate.mjs` splits a file on `;` and the
  prose contains semicolons.
- The seed is idempotent. A second run with the same content changes no rows.
- The files stay the original. Nobody edits a content row by hand, because the
  next seed overwrites it.
- Until QUIZ-1168, the compiled content is still in the build, so the rollback of
  a switch is a revert of its commit. After QUIZ-1168, the rollback is a revert
  and a new seed.

---

## E82 — Content In The Database

Filed on 2026-12-21, from the user's request to put all lessons and questions in
the database. The content is code today: 11,638 questions, 373 lessons, 3,583
cited claims and 12,051 citation links. It compiles into 28 MB of committed
output in `server/src/domain/dist`, and the server loads all of it at start.

This epic makes the content available to SQL. The app keeps its compiled copy
and does not change, except for QUIZ-1147.

| Table | Key | Holds |
|---|---|---|
| `bank` | `questioner_type` | area, kind, tier labels, categories in order |
| `question` | `questioner_type, question_key` | tier, position, stem, setup, six answers, mmr, tags, explanation, survey scoring, `retired_at` |
| `claim` | `claim_id` | area, claim text, grade, boundary |
| `source` | area and number | title, url, authors, year |
| `claim_source` | claim and source | which papers a claim rests on |
| `question_claim` | question and claim | role: key or distractor |
| `lesson_topic` | area and title | reading order |
| `lesson` | lesson id | area, title, topic, position, page body as `jsonb` |
| `lesson_claim` | lesson and claim | position |

`question_key` is the hash from `domain/src/question-key.ts`. The table
`answered_questions` already uses it, so player history joins to a question.

### QUIZ-1147 · Make the lesson list fast
**Type:** Bug | **Priority:** P1
**Discovered by:** the measurements for this epic on 2026-12-21.

`/api/lessons?area=prompting` takes 134 to 150 ms on every request, on the
developer machine with no database. The other pages take 1 to 11 ms.
`lessonSummaries` in `domain/src/lessons/lesson-view.ts` calls `buildLessonView`
for each lesson, and each call builds the claim map from all 12,051 links again.

**Value alone:** the lesson list is fast before any table exists, and the later
measurements have a fair baseline.

**Acceptance Criteria:**
- `lessonSummaries` builds the claim map and the question counts once per call
  or less often
- The response of `/api/lessons` is identical for each area that has lessons
- `/api/lessons?area=prompting` takes under 20 ms on the developer machine
- The ticket records the time before and after

---

### QUIZ-1148 · Measure the pages on Vercel, and one bank read from Neon
**Type:** Spike | **Priority:** P1
**Depends on:** QUIZ-1147
**Discovered by:** the measurements for this epic on 2026-12-21.

All measurements so far are local. The load of all content costs about 240 ms of
a 390 ms start. A database removes that cost and adds a network trip for content
that is not in memory yet. Nobody measured either one on Vercel.

**Value alone:** the user decides to continue with E83 and E84, or to stop after
E82, on numbers and not on a guess.

**Acceptance Criteria:**
- The ticket records a cold and a warm time for the track page, a lesson list, a
  lesson page and the first question of a quiz, on a Vercel deployment
- The ticket records the time to read one payload of about 600 KB from Neon,
  which is the approximate size of one bank with its citations
- The number of runs and the region of the function and the database are recorded
- The user's decision is recorded with its date

---

### QUIZ-1149 · Seed the Prompting bank with its claims and sources
**Type:** Feature | **Priority:** P1
**Discovered by:** the user's request on 2026-12-21.

One bank goes from the files to the tables, end to end. Prompting is first
because it has a bank, a ledger and lessons.

The seed sends the bank as one JSON parameter to a SQL file in `server/seeds/`.
Each file is an `INSERT ... SELECT ... FROM jsonb_to_recordset($1)` with
`ON CONFLICT DO UPDATE`. No prose is written inside SQL, so no quote or
semicolon needs an escape.

**Value alone:** a SQL query answers which Prompting questions rest on a claim,
a grade or a paper.

**Acceptance Criteria:**
- The next free migration makes `bank`, `question`, `claim`, `source`, `claim_source` and
  `question_claim`, and `schema-check.js` lists their columns
- `npm run seed -- prompting` in `server/` loads the bank in one transaction
- A second run changes no rows, and a test proves it
- A failed seed leaves the previous rows in place
- The question count, the keys, the tiers and the citation links equal those of
  the compiled bank
- That migration and the seed SQL run against a real Postgres in a test. The
  proposal is `@electric-sql/pglite` as a development dependency. This ticket
  confirms or replaces it
- The ticket holds one example query and its result

---

### QUIZ-1150 · Seed every other bank
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1149
**Discovered by:** the user's request on 2026-12-21.

There are 31 banks. Twenty-eight are tiered. MBTI, Work Style and Leadership are
surveys: they have no correct answer, and Work Style stores a factor and a
reversed score for each item.

**Value alone:** one query covers the whole product, for example each category
and tier with too few questions.

**Acceptance Criteria:**
- `npm run seed` with no argument loads all 31 banks
- The total is equal to the number of questions in the files, which was 11,638
  on 2026-12-21
- Each ledger claim is in `claim`, with the folklore claims that key no question
- The factor and the reversed score of each Work Style item are stored
- The ticket records the time of a full seed and the size of the tables

---

### QUIZ-1151 · Seed the lessons
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1149
**Discovered by:** the user's request on 2026-12-21.

The page body stays one `jsonb` value. Its games and graphics have many shapes,
and a page always reads all of them.

**Value alone:** one query lists the claims with no lesson, for each area.

**Acceptance Criteria:**
- The next free migration makes `lesson_topic`, `lesson` and `lesson_claim`, and
  `schema-check.js` lists their columns
- `npm run seed` loads all lessons, of which there were 373 on 2026-12-21
- The body of each lesson equals its source object
- The order of topics and lessons equals `readingOrder` for each area
- A query for claims with no lesson agrees with `npm run claims-without-lesson`
- A second run changes no rows

---

### QUIZ-1152 · Retire a question that leaves the files
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1149
**Discovered by:** the design of the seed on 2026-12-21.

A reworded question gets a new key, because the key is a hash of its text. An
upsert alone leaves the old row in place, and a quiz then draws both versions.
A delete breaks an open sitting that holds the old question.

**Value alone:** a reworded question does not appear twice, and the answers to
the old version still join to its text.

**Acceptance Criteria:**
- A question that is not in the files gets `retired_at` on the next seed
- A question that returns to the files has `retired_at` cleared
- A seed of one bank retires nothing in another bank
- An empty or unreadable bank stops the seed, and retires nothing
- The same rule covers a lesson that leaves the files, and lesson progress stays

---

### QUIZ-1153 · Say when the database content is behind the build
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1150, QUIZ-1151
**Discovered by:** QUIZ-142, where a forgotten migration lost data in silence.

After E83, a deploy with no seed serves old questions, and nothing reports it.
This is the failure of QUIZ-142 with content in place of columns.

**Value alone:** one command answers whether a database holds the content of
this build.

**Acceptance Criteria:**
- The build writes a hash of all content, and the seed stores the hash that it
  loaded
- `npm run check:content` in `server/` exits 1 when the two hashes differ, and
  names the command to run
- The server logs the difference once at start, and does not refuse to start
- An unreachable database is reported as unreachable, not as out of date

---

### QUIZ-1154 · Give previews their own database
**Type:** Infrastructure | **Priority:** P1
**Discovered by:** QUIZ-142, which records that every preview branch deploys
against the same Neon database as production.

This is safe today because the content is in the code. After E83, a seed from a
branch changes the questions on the live site. **E83 is blocked until this is
done.**

**Changed 2026-12-23.** Only `main` deploys now (`server/vercel.json`), so no new
preview exists. The old previews still run against the production database.

The person changes the Neon and Vercel settings. An agent does not.

**Value alone:** a preview cannot change player data on the live site, which is
possible today.

**Acceptance Criteria:**
- A preview deployment and production use different databases or Neon branches
- A seed against the preview database changes no row in production, and the
  ticket records the check
- `npm run seed` prints the host of the database before it writes, and never
  prints the password
- The ticket records what the free tier allows

---

## E83 — Quizzes From The Database

Filed on 2026-12-21. Each quiz reads its questions from the tables of E82.

**Shape.** A new `server/src/content-store.js` follows `results-repository.js`:
one interface, a Postgres store and an in-memory store. A route awaits the banks
that it needs. The domain code stays synchronous and receives a bank as an
argument. A loaded bank stays in memory until the process ends.

**With no `DATABASE_URL`,** local development, the tests and e2e use the
in-memory store, which reads the content files. Production never uses it. This
keeps the rule of QUIZ-026 that the test suite needs no database.

**When the database is down,** the app shows an error and a retry. This is the
user's decision of 2026-12-21. It replaces the present behavior, where a quiz
plays with no database.

**Before this epic starts:** QUIZ-1148 records a decision to continue, and
QUIZ-1154 is done.

### QUIZ-1155 · Play the Prompting quiz from the database
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1148, QUIZ-1149, QUIZ-1153, QUIZ-1154
**Discovered by:** the user's request on 2026-12-21.

One quiz goes through every layer first: the store, the questioner, the session
snapshot and the review with its citations. A snapshot holds question keys, and
`session-codec.js` finds each question in a fresh bank. That lookup must now wait
for the store.

**Value alone:** one real quiz proves the design, and the other quizzes carry no
risk.

**Acceptance Criteria:**
- A full Prompting sitting plays with the Postgres store and with the in-memory
  store
- Drafted topics, returning players and requeued questions work as before
- A sitting that starts in one process continues in another
- A sitting that holds a retired question continues
- The other quizzes still read the compiled content
- `npm run e2e` passes with no database

---

### QUIZ-1156 · Show an error and a retry when content cannot load
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1155
**Discovered by:** the user's decision on outages on 2026-12-21.

Neon suspends compute when the free tier runs out of hours, and `DATABASE_URL`
stays set. The other stores fall back to memory. Content has no fallback.

**Value alone:** a player sees what happened and what to do, not a blank quiz.

**Acceptance Criteria:**
- The API answers 503 with a message when a bank cannot load
- A bank that is already in memory still plays when the database is down
- A failed load is not kept, so the next request tries again
- The quiz page shows the message and a retry button, and the retry works
- The error log names the bank and never the connection string
- `interface-review` runs on the change

---

### QUIZ-1157 · Play the other tiered quizzes from the database
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1150, QUIZ-1155, QUIZ-1156
**Discovered by:** the user's request on 2026-12-21.

Each tiered bank has its own questioner class, which holds only imports, labels
and categories. The `bank` table holds the same facts, so one class is enough.

A session snapshot stores the class name. A snapshot from before the deploy names
a class that no longer exists, and `restoreValue` throws on it.

**Value alone:** every tiered quiz reads the database, and a new bank needs no
new class.

**Acceptance Criteria:**
- All 28 tiered quizzes play from the store
- One questioner class serves all of them
- A sitting that was open at the deploy continues or ends with the normal
  "session gone" screen. It never answers 500
- An unknown questioner type behaves as it does today
- `adding-a-quiz` describes the new steps, and its validator passes on a bank

---

### QUIZ-1158 · Play the three survey quizzes from the database
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1150, QUIZ-1155, QUIZ-1156
**Discovered by:** the user's request on 2026-12-21.

MBTI, Work Style and Leadership keep their own questioners, because each one
scores in its own way.

**Value alone:** the three surveys read the database, and no survey item is left
in the compiled app.

**Acceptance Criteria:**
- Each survey plays from the store
- The same answers give the same scores as before, and a test proves it for each
  survey
- Work Style still reverses the score of its reversed items

---

### QUIZ-1159 · Build Folklore and Grade the Claim from the claims table
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1150, QUIZ-1155, QUIZ-1156
**Discovered by:** the user's request on 2026-12-21.

Nobody writes the questions of these two quizzes. The code builds them from the
graded claims that a question cites.

**Value alone:** a regraded claim reaches both quizzes with a seed.

**Acceptance Criteria:**
- Both quizzes build their questions from the claims in the store
- They use the same set of claims as before. Claims that key no question do not
  enter by accident
- A sitting of either quiz continues in another process

---

### QUIZ-1160 · Play the role tests from the database
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1157
**Discovered by:** the user's request on 2026-12-21.

A role test draws ten questions across the branches of a track, so it needs up to
thirteen banks. This is the largest first load in the app.

**Value alone:** the three role tests read the database, at a known cost.

**Acceptance Criteria:**
- Each of the three role tests plays from the store
- Each answer is credited to the branch that its question came from
- The banks load in parallel
- The ticket records the first load time. If it is over one second, a ticket is
  filed to load only the questions that a sitting needs

---

### QUIZ-1161 · Read branch thresholds and topics without loading whole banks
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1157
**Discovered by:** the design of the store on 2026-12-21.

`/api/track` needs only the top MMR and the categories of each branch.
`topTierMmrFor` and `bankCategories` build a full questioner to find them. From
the database, that loads every bank of the track for one page.

**Value alone:** the track page reads a small summary, not thousands of
questions.

**Acceptance Criteria:**
- `/api/track` reads the top MMR and the categories in one query for all branches
- `/api/tags` counts the open questions of each topic in a query
- Both responses are identical to those before the change
- The track page loads no bank

---

## E84 — Lessons From The Database

Filed on 2026-12-21. The lesson pages read the tables of E82 through the store of
E83.

### QUIZ-1162 · Read a lesson page from the database
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1151, QUIZ-1156
**Discovered by:** the user's request on 2026-12-21.

A lesson page joins the body, its claims and papers, the count of its questions,
the boss fight questions and the next lesson.

**Value alone:** a player reads any lesson from the database.

**Acceptance Criteria:**
- The response of `/api/lessons/:id` is identical for every lesson
- The paid lock is checked before any content is sent
- An unknown lesson still answers 404, and a database failure answers 503
- The lesson page shows the error and the retry of QUIZ-1156
- The page needs one trip to the database for its content

---

### QUIZ-1163 · Read the lesson list and the track topics from the database
**Type:** Feature | **Priority:** P1
**Depends on:** QUIZ-1161, QUIZ-1162
**Discovered by:** the user's request on 2026-12-21.

**Value alone:** the list and the track page agree with the lesson pages on one
source.

**Acceptance Criteria:**
- The responses of `/api/lessons` and `/api/track` are identical for each area and
  each track
- Neither page loads a lesson body
- A topic with no lessons still appears
- Completed and started states are unchanged

---

### QUIZ-1164 · Read the lesson index, folklore list and progress checks from the database
**Type:** Feature | **Priority:** P2
**Depends on:** QUIZ-1163
**Discovered by:** a search of `server/src/app.js` for `allLessons` on 2026-12-21.

Four smaller readers are left: `/api/lesson-index`, `/api/folklore`, the check
that a lesson exists before its progress is saved, and the lesson count in
`/api/claim`.

**Value alone:** no route reads compiled content, so QUIZ-1168 can remove it.

**Acceptance Criteria:**
- No file in `server/src/` outside `domain/dist` imports a lesson, a bank or a
  citation file
- The class scan in `session-codec.js` loads no content. It loads every file in
  `domain/dist` today, so without this a start stays slow until QUIZ-1168
- The responses are identical
- A claim of guest history still moves and counts the lessons
- An account deletion works when the content cannot load

---

### QUIZ-1165 · Measure the pages again
**Type:** Spike | **Priority:** P1
**Depends on:** QUIZ-1160, QUIZ-1164
**Discovered by:** the user's goal on 2026-12-21, that pages load faster.

**Value alone:** the user knows whether the move reached its goal.

**Acceptance Criteria:**
- The measurements of QUIZ-1148 are repeated in the same way
- The ticket shows each page before and after, cold and warm
- Each page that became slower has its own ticket

---

## E85 — Content Outside The App

Filed on 2026-12-21. The original files move to `content/`, and the compiled copy
leaves the repository and the deploy. The files stay TypeScript modules. The app
never compiles or loads them.

QUIZ-226 stays open. The files stay the original and a ledger reference stays a
position in a file, so a question is still appended and never inserted.

### QUIZ-1166 · Move the question banks to `content/`
**Type:** Refactor | **Priority:** P1
**Depends on:** QUIZ-1158, QUIZ-1159, QUIZ-1160, QUIZ-1161, QUIZ-1164
**Discovered by:** the user's decision on 2026-12-21.

About 15 scripts in `.claude/skills/` and `domain/scripts/` read
`domain/src/*-questions/`. Each ledger names its files on a `Banks:` line. A move
that leaves them behind stops all work on questions.

**Value alone:** a person writes questions in a folder that holds only content,
with every check still in place.

**Acceptance Criteria:**
- The banks, their categories and their tests are in `content/`
- The citation generator, the ledgers and each skill script work from the new
  path, and the ticket lists each one that was run
- Every skill, rule and `CLAUDE.md` that names the old path names the new one
- `npm test` at the root runs the bank tests
- The seed reads `content/`, and a run after the move changes no rows

---

### QUIZ-1167 · Move the lessons to `content/`
**Type:** Refactor | **Priority:** P1
**Depends on:** QUIZ-1166
**Discovered by:** the user's decision on 2026-12-21.

**Value alone:** a person writes lessons beside the banks, with every check still
in place.

**Acceptance Criteria:**
- The lessons and their groups are in `content/`
- `check-lessons` and `claims-without-lesson` work from the new path, and a lesson
  that breaks a rule still fails a build
- `writing-a-lesson` and its rule name the new path
- The seed changes no rows after the move

---

### QUIZ-1168 · Remove compiled content from git and the deploy
**Type:** Tech Debt | **Priority:** P1
**Depends on:** QUIZ-1165, QUIZ-1167
**Discovered by:** the measurements for E82 on 2026-12-21.

`server/src/domain/dist` is 28 MB, and 16 MB of it is generated citations. It
also holds folders that no source makes, such as `book_questions` and
`mbti_questions`. After this ticket there is no compiled copy to go back to.

**Value alone:** a content change no longer adds compiled output to a commit or a
deploy.

**Acceptance Criteria:**
- `server/src/domain/dist` holds no bank, lesson or citation, and no file that
  has no source
- The generated citation files are not committed
- A production deployment that cannot reach its database answers 503
- The ticket records the size of the folder and the start time, before and after
- The root `CLAUDE.md`, the server `CLAUDE.md` and `NOW.md` give the deploy order:
  migrate, seed, check, deploy
- The rollback is written down, and one rollback is tried on a preview

---

### QUIZ-1169 · Link citations to a bank, not only to a stem
**Type:** Bug | **Priority:** P2
**Depends on:** QUIZ-1157, QUIZ-1168
**Discovered by:** QUIZ-247, where 47 cited stems were shared by two or more banks
on 2026-09-10.

The generated file finds citations by stem alone, so a question can show the
evidence of another bank. The earlier tickets keep that behavior, because each
one promises an identical response. The table `question_claim` has the bank in its
key, so the seed can link each claim to the correct question.

**Value alone:** a question shows only the evidence of its own bank.

**Acceptance Criteria:**
- The seed links a claim to a question by its ledger reference, not by its stem
- Two banks that share a stem each show their own evidence, and a test proves it
- The ticket lists the questions whose evidence changed
- QUIZ-247 is closed or updated with what is left

---

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1147 | Make the lesson list fast | E82 Content In The Database | P1 | No |
| QUIZ-1148 | Measure the pages on Vercel, and one bank read from Neon | E82 Content In The Database | P1 | No |
| QUIZ-1149 | Seed the Prompting bank with its claims and sources | E82 Content In The Database | P1 | No |
| QUIZ-1150 | Seed every other bank | E82 Content In The Database | P1 | No |
| QUIZ-1151 | Seed the lessons | E82 Content In The Database | P1 | No |
| QUIZ-1152 | Retire a question that leaves the files | E82 Content In The Database | P2 | No |
| QUIZ-1153 | Say when the database content is behind the build | E82 Content In The Database | P1 | No |
| QUIZ-1154 | Give previews their own database | E82 Content In The Database | P1 | No |
| QUIZ-1155 | Play the Prompting quiz from the database | E83 Quizzes From The Database | P1 | No |
| QUIZ-1156 | Show an error and a retry when content cannot load | E83 Quizzes From The Database | P1 | No |
| QUIZ-1157 | Play the other tiered quizzes from the database | E83 Quizzes From The Database | P1 | No |
| QUIZ-1158 | Play the three survey quizzes from the database | E83 Quizzes From The Database | P2 | No |
| QUIZ-1159 | Build Folklore and Grade the Claim from the claims table | E83 Quizzes From The Database | P2 | No |
| QUIZ-1160 | Play the role tests from the database | E83 Quizzes From The Database | P1 | No |
| QUIZ-1161 | Read branch thresholds and topics without loading whole banks | E83 Quizzes From The Database | P1 | No |
| QUIZ-1162 | Read a lesson page from the database | E84 Lessons From The Database | P1 | No |
| QUIZ-1163 | Read the lesson list and the track topics from the database | E84 Lessons From The Database | P1 | No |
| QUIZ-1164 | Read the lesson index, folklore list and progress checks from the database | E84 Lessons From The Database | P2 | No |
| QUIZ-1165 | Measure the pages again | E84 Lessons From The Database | P1 | No |
| QUIZ-1166 | Move the question banks to `content/` | E85 Content Outside The App | P1 | No |
| QUIZ-1167 | Move the lessons to `content/` | E85 Content Outside The App | P1 | No |
| QUIZ-1168 | Remove compiled content from git and the deploy | E85 Content Outside The App | P1 | No |
| QUIZ-1169 | Link citations to a bank, not only to a stem | E85 Content Outside The App | P2 | No |

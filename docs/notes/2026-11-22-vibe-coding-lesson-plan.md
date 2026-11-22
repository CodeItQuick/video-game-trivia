# Vibe Coding lesson plan

Written on 2026-11-22, for E55. The plan puts every Vibe Coding claim that
keys a question and has no lesson into one lesson. It copies the shape of
`docs/notes/2026-11-21-context-retrieval-lesson-plan.md`. The batches run from
QUIZ-783 to QUIZ-791.

## The measure

`claims-without-lesson.mjs vibe_coding` listed **84 claims** with no lesson on
2026-11-22. Vibe Coding has no lesson yet, and no lesson of another area cites
a `vibe_coding` claim.

**Nineteen rows are out before the list.** No lesson uses them as a finding:

- `-32` is contested. A myth must be folklore, so it cannot be the myth of a
  lesson. `-50` and `-10` key the maintenance side that it names.
- `-48`, `-55`, `-56`, `-57`, `-58`, `-60` and `-91` are retired as duplicates
  of rows in `agentic_coding`, `llm_fundamentals` and `ai_code_review`. A lesson
  teaches no retired claim.
- The 11 folklore rows key no question, so the script does not list them. Each
  one is the myth of one lesson, below.

All 84 listed claims go into a lesson. That gives **84 claims in 26 lessons**,
about 3.2 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the five categories, in the order of
`vibe-coding-categories.ts`. Each claim sits in the group of the questions
that it keys, by a read of the bank tags on 2026-11-22: each listed claim keys
questions of one category only. The number gives the reading order, so
`groups.ts` takes the lessons in table order. A folklore claim goes in as a
myth only if its boundary contradicts the lesson claims directly. Each of the
11 folklore rows is the myth of one lesson. Each batch reads every row again
before it writes, and it can move a claim to another lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value is in the claim text, by a read on 2026-11-22. "Ship"
is a ship-it with `hook: true`.

| # | Category | Id | Lesson | Claims | Myth | Games |
|---|---|---|---|---|---|---|
| 1 | Builders & Skills | `who-vibe-codes` | Who vibe codes | -01, -03, -39, -40 | | Gap (-40), Ship |
| 2 | Builders & Skills | `programming-knowledge-still-counts` | Programming knowledge still counts | -04, -95, -68 | -05 | Detective, Ship |
| 3 | Builders & Skills | `saying-what-you-want` | Saying what you want | -38, -87, -93, -69 | | Gap (-69), Ship |
| 4 | Builders & Skills | `what-predicts-skill-with-the-tools` | What predicts skill with the tools | -84, -85, -02 | | Detective, Ship |
| 5 | Builders & Skills | `who-leads-the-build` | Who leads the build | -29, -94, -70 | -30 | Lineup, Ship |
| 6 | Whole-App Generation | `a-whole-app-from-a-spec` | A whole app from a specification | -13, -41, -63 | | Gap (-13, -41), Ship |
| 7 | Whole-App Generation | `benchmark-scores-do-not-carry-over` | Benchmark scores do not carry over | -43, -62, -81 | -64 | Gap (-62, -81), Ship |
| 8 | Whole-App Generation | `a-frontend-over-an-empty-backend` | A frontend over an empty backend | -44, -37, -18, -42 | | Gap (-18), Ship |
| 9 | Whole-App Generation | `extending-code-versus-building-it` | Extending code versus building it | -15, -16, -17 | | Gap (-17), Ship |
| 10 | Whole-App Generation | `it-builds-but-does-it-do-the-job` | It builds, but does it do the job | -97, -98, -96, -99 | | Gap (-98), Ship |
| 11 | Whole-App Generation | `what-a-working-build-needs` | What a working build needs | -14, -65 | | Gap (-14, -65), Ship |
| 12 | Checking Unread Code | `checking-by-running-the-app` | Checking by running the app | -06, -53, -46 | | Detective, Ship |
| 13 | Checking Unread Code | `cannot-read-cannot-check` | Cannot read it, cannot check it | -21, -22, -45 | -54 | Gap (-22), Ship |
| 14 | Checking Unread Code | `silent-failures` | Silent failures | -19, -100, -74 | -20 | Gap (-74, -100), Ship |
| 15 | Checking Unread Code | `checking-without-reading-the-code` | Checking without reading the code | -75, -71, -101, -72 | | Gap (-75, -101), Ship |
| 16 | Checking Unread Code | `handing-the-check-to-a-tool` | Handing the check to a tool | -76, -73, -36 | | Gap (-36, -76), Ship |
| 17 | Iteration & Repair | `a-loop-not-one-prompt` | A loop, not one prompt | -33, -92, -86 | -34 | Gap (-92), Ship |
| 18 | Iteration & Repair | `when-re-prompting-stops-working` | When re-prompting stops working | -25, -90, -88 | -26 | Gap (-25, -90), Ship |
| 19 | Iteration & Repair | `explaining-the-error` | Explaining the error | -27, -83, -82, -47 | -28 | Detective, Ship |
| 20 | Iteration & Repair | `fixing-it-or-asking-again` | Fixing it or asking again | -89, -23, -61, -24 | -59 | Detective, Ship |
| 21 | Iteration & Repair | `where-the-waiting-sits` | Where the waiting sits | -07, -49 | | Gap (-07), Ship |
| 22 | Prototype to Production | `where-the-evidence-stops` | Where the evidence stops | -09, -51, -08 | | Detective, Ship |
| 23 | Prototype to Production | `the-production-readiness-cliff` | The production-readiness cliff | -12, -35, -52 | -11 | Gap (-35), Ship |
| 24 | Prototype to Production | `non-coders-past-the-prototype` | Non-coders past the prototype | -10, -31, -67, -50 | -66 | Gap (-50, -67), Ship |
| 25 | Prototype to Production | `what-fails-on-the-way-live` | What fails on the way live | -80, -79 | | Gap (-80), Ship |
| 26 | Prototype to Production | `accessibility-of-generated-apps` | Accessibility of generated apps | -77, -78, -102, -103 | | Gap (-77), Ship |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options. If a
lesson fails that test, it follows the no-`shipIt` rule of `writing-a-lesson`.

**The ids are new.** No lesson in another area uses one of the 26 ids, by a
read of `domain/src/lessons/` on 2026-11-22.

**The coverage check.** The script listed these 84 ids on 2026-11-22. Each one
is in the Claims column above exactly once:

- Builders & Skills, 17: `-01`, `-02`, `-03`, `-04`, `-29`, `-38`, `-39`,
  `-40`, `-68`, `-69`, `-70`, `-84`, `-85`, `-87`, `-93`, `-94`, `-95`.
- Whole-App Generation, 19: `-13`, `-14`, `-15`, `-16`, `-17`, `-18`, `-37`,
  `-41`, `-42`, `-43`, `-44`, `-62`, `-63`, `-65`, `-81`, `-96`, `-97`, `-98`,
  `-99`.
- Checking Unread Code, 16: `-06`, `-19`, `-21`, `-22`, `-36`, `-45`, `-46`,
  `-53`, `-71`, `-72`, `-73`, `-74`, `-75`, `-76`, `-100`, `-101`.
- Iteration & Repair, 16: `-07`, `-23`, `-24`, `-25`, `-27`, `-33`, `-47`,
  `-49`, `-61`, `-82`, `-83`, `-86`, `-88`, `-89`, `-90`, `-92`.
- Prototype to Production, 16: `-08`, `-09`, `-10`, `-12`, `-31`, `-35`,
  `-50`, `-51`, `-52`, `-67`, `-77`, `-78`, `-79`, `-80`, `-102`, `-103`.

The counts agree with the "Vibe Coding Ledger" table of the code knowledge
base: 17, 19, 16, 16 and 16. The 11 folklore rows are `-05`, `-11`, `-20`,
`-26`, `-28`, `-30`, `-34`, `-54`, `-59`, `-64` and `-66`, and each one is in
the Myth column once.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with who builds this way
and what skill they bring. Then it asks whether a model can build the whole
app, and how a builder who does not read the code can tell that it works. It
closes with the loop of prompting and repair, and with the step to
production.

Inside each group, the first lesson is the case that a developer meets first:

- Builders & Skills opens with who vibe codes and why. Then it shows that
  programming knowledge still predicts success, and that saying what you want
  is a skill of its own. It closes with what predicts skill with the tools,
  and with who leads a build, a person, an AI or a team.
- Whole-App Generation opens with the benchmark rates for a whole app from a
  specification. Then it asks why function-level scores do not carry over,
  where the backend goes missing, and whether extending code is easier than
  building it. It closes with builds that run but miss the task, and with
  what a working build needs.
- Checking Unread Code opens with the most common check, running the app.
  Then it shows that a person who cannot read code cannot check it, and that
  the worst defects are silent. It closes with checks that need no reading,
  and with what happens when a tool does the check.
- Iteration & Repair opens with the loop itself. Then it asks when
  re-prompting stops working, whether an explanation of an error helps, and
  when to fix the code by hand. It closes with where the waiting in a session
  sits.
- Prototype to Production opens with where the evidence for vibe coding
  stops. Then it shows the production-readiness cliff, and what happens to
  non-coders past the prototype. It closes with deployment and load, and
  with the accessibility of a generated app.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.
Batch 9 holds two lessons.

| Batch | Ticket | Lessons |
|---|---|---|
| 1 | QUIZ-783 | 1 Who vibe codes, 2 Programming knowledge still counts, 3 Saying what you want |
| 2 | QUIZ-784 | 4 What predicts skill with the tools, 5 Who leads the build, 6 A whole app from a specification |
| 3 | QUIZ-785 | 7 Benchmark scores do not carry over, 8 A frontend over an empty backend, 9 Extending code versus building it |
| 4 | QUIZ-786 | 10 It builds, but does it do the job, 11 What a working build needs, 12 Checking by running the app |
| 5 | QUIZ-787 | 13 Cannot read it, cannot check it, 14 Silent failures, 15 Checking without reading the code |
| 6 | QUIZ-788 | 16 Handing the check to a tool, 17 A loop, not one prompt, 18 When re-prompting stops working |
| 7 | QUIZ-789 | 19 Explaining the error, 20 Fixing it or asking again, 21 Where the waiting sits |
| 8 | QUIZ-790 | 22 Where the evidence stops, 23 The production-readiness cliff, 24 Non-coders past the prototype |
| 9 | QUIZ-791 | 25 What fails on the way live, 26 Accessibility of generated apps |

**Batch 1 opens the area.** It does this setup work in its own commit, before
any other batch starts (`writing-a-lesson`, step 1, log entry E52-3):

1. Add `domain/src/lessons/vibe_coding.ts`, with `area: 'vibe_coding'` on each
   lesson, and a marked section for each batch.
2. Import the batch array in `domain/src/lessons/index.ts`, and spread it into
   `allLessons`.
3. Add a `vibe_coding` entry to `lessonGroups` in `groups.ts`. Build it from
   `VIBE_CODING_CATEGORIES` in
   `domain/src/vibe_coding_questions/vibe-coding-categories.ts`, with a typed
   helper as the `context_retrieval` entry has. Add the plan path to the
   header comment. Each batch adds its lessons to their groups.
4. Add the four `vibe_coding` tiers to `lessonBanks` in `boss-fight.ts`.
5. Add the branch to the per-area count in `server/tests/role-track.test.js`,
   with the literal 3. Each later batch raises it by the size of the batch.
6. Update the count literals in `domain/tests/lessons.test.ts`, and the
   frontend snapshot, as step 7 of the skill says.

The branch already exists: `role-track.ts` declares the `vibe-coding` branch,
and `areaOf('vibe-coding')` gives `vibe_coding`. So the branch lists the
lessons with no change to the track.

**Batches that open a group.** Lessons 6, 12, 17 and 22 each open a group, in
batches 2, 4, 6 and 8. Each of these batches grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts` (QUIZ-754-1).

**After batch 1.** The bolt plan gives batch 1 a fresh agent read, and lands
it on `more-lessons-available` before any parallel batch branches from it.
Each later batch runs in its own worktree on `quiz-<n>-vibe-coding`. It merges
into `more-lessons-available` as soon as it is done, with a real merge commit,
and the claims script runs after each merge.

## Overlap with the lessons of other areas

No lesson in another area cites a `vibe_coding` claim. These lessons share a
subject, so the related lesson names the other in its boss fight with
`seeLessonId`, under the chain rules of `writing-a-lesson`:

- Lesson 7 and `what-a-benchmark-score-hides`. `-43`, `-62` and `-81` grade
  how benchmark scores carry over to whole apps, and `agentic_coding` grades
  benchmark validity.
- Lesson 16 and `checking-its-own-work`. `-76` grades a builder who hands the
  check to an AI testing agent, and its boundary gives model self-verification
  to `llm_fundamentals`.
- Lesson 20 and `checking-its-own-work`. The `-59` myth names blind
  iterative fixing, which the retired `-58` gave to `llm_fundamentals-31`.

## Rows that name no model

The ledger requires a model generation in each row. Each row names a year, by
one read of the claim and boundary columns on 2026-11-22. These rows name only
a year, a count of models or a tool, not a model, in their claim and boundary:

`-01`, `-02`, `-03`, `-04`, `-06`, `-07`, `-08`, `-09`, `-10`, `-12`, `-14`,
`-16`, `-17`, `-18`, `-19`, `-21`, `-22`, `-23`, `-24`, `-29`, `-33`, `-36`,
`-37`, `-39`, `-40`, `-43`, `-44`, `-46`, `-47`, `-49`, `-51`, `-52`, `-53`,
`-61`, `-65`, `-67`, `-70`, `-71`, `-73`, `-74`, `-76`, `-79`, `-80`, `-85`,
`-86`, `-92`, `-93`, `-94`, `-95`, `-101`, `-102` and `-103`.

These rows name a product, such as ChatGPT, Claude, Cursor or GitHub Copilot,
with no model version for the finding: `-25`, `-45`, `-68`, `-72`, `-78`,
`-84` and `-99`. A product name is not a model (QUIZ-757-3). Two rows grade no
model at all: `-08` grades what builders report, and `-09` grades where the
evidence exists. Each sentence keeps the year of its row and names no model
that the row does not name. Each batch reads its rows again, because E53
found that one read missed about 20 rows (QUIZ-756-2).

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Many rows grade a tool, a platform or a group of builders, not a model.**
  A finding on such a row names the tool or the builders of its row, and says
  which model the row does not name (QUIZ-757-3).
- **Two counts on disk are stale.** The header of `vibe-coding-categories.ts`
  says at line 16 that "the ledger holds 29 keyable claims". Pass 8 of the
  ledger research log says "40 of 40 questions key a strong or moderate
  claim". The ledger now holds 84 keyable claims, and the bank holds 400
  questions. No lesson repeats these counts. QUIZ-792 records them, because
  filing is not fixing.
- **Three lessons hold two claims.** Lessons 11, 21 and 25 each hold two. Each
  claim keys four or five questions, so each lesson can carry a boss fight.
- **Some claims fit two lessons.** A batch can move each one:
  - `-36` fits lesson 16 or lesson 13. It grades who checks a generated app.
  - `-45` fits lesson 13 or lesson 12. It grades novices who rarely verify.
  - `-47` fits lesson 19 or lesson 20. It grades fix requests to the model.
  - `-90` fits lesson 18 or lesson 20. It bounds the `-26` myth.
  - `-86` fits lesson 17 or lesson 21. It grades long sessions.
  - `-10` fits lesson 24 or lesson 22. It grades prototypes and deployment.
  - `-12` fits lesson 23 or lesson 8. It grades polished interfaces over
    broken backends, as `-44` does.
- **Rows point in opposite directions.** `-90` finds that rewording recovers
  most failures on small exercises, and `-25` finds that builders give up on
  a complex web task. Both sit in lesson 18, so the lesson draws neither as
  bars (log entry 253). `-47` finds fix requests helpful, and `-89` finds a
  loop of fix requests. They sit in lessons 19 and 20.
- **A gap guesser value can sit in the boundary only.** `-12` (6 percent),
  `-62` (12 percent), `-96` (49 percent), `-97` (55.6 percent), `-98` (12
  percent) and `-100` (0.553, 85 and 45 percent) carry these figures in the
  boundary, so the table lists no gap guesser for them. The `-95`
  correlations are written ".39" and ".29", and the check compares
  `String(0.39)`, so lesson 2 takes no gap guesser.
- **The reading order pin covers three areas.** QUIZ-782 pins the group order
  of `context_retrieval`, `llm_fundamentals` and `llm_evaluation` only.
  QUIZ-783 decides whether `vibe_coding` joins that test.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not. Ten
  myths share a source with a claim of their lesson. `-59` shares none with
  lesson 20, and its boundary contradicts the fix loop of `-89` and `-23`.

## Decisions for the user

None. Every listed claim has a lesson, and no claim is a duplicate of a claim
that a lesson of another area teaches.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-783-1. Does `vibe_coding` join the group reading-order test of
  QUIZ-782? Yes. That test holds every area that a lesson plan of E53 or E54
  opened, so the area opening added a `vibe_coding` case, and batch 1 fills
  its first group.
- QUIZ-783-2. Lesson 1 takes two gap guesser rounds on `-40`, 41 and 25
  percent. Both values are in the claim text. No other claim of the lesson
  gives a number, so `-40` carries the guesser alone.
- QUIZ-783-3. Lesson 2 drops the framing sentence of the `-05` myth. The myth
  adds no word beyond its own row (QUIZ-768-5), so it states the belief, the
  search and the four contradictions of the boundary.
- QUIZ-783-4. Lesson 2 gets no gap guesser, as the plan says, and its
  detective case is illustrative. Two invented clues rule out writing skill
  and AI experience, and the `-04`, `-95` and `-68` clues point to
  programming knowledge.
- QUIZ-783-5. Lesson 3 takes one gap guesser round on `-69`, "at least 13
  percent", with `low` and `high` set to 13 and "at least" kept in the
  question and the reveal (QUIZ-755-2).
- QUIZ-783-6. The `-87` boundary does not say which source gave the 120
  coders and which gave the 900 CS1 students. The finding names both sources
  together and maps no figure to a source (log entries 291 and 297).
- QUIZ-783-7. `-93` names GitHub Copilot, a product, and no model. The plan
  lists it with the rows that name no model. The finding says that the row
  names the product but no model (QUIZ-757-3).
- QUIZ-783-8. Lesson 3 has no `seeLessonId`. The next lesson of its group,
  `what-predicts-skill-with-the-tools`, is in QUIZ-784, so that batch adds the
  link (QUIZ-753-3).
- QUIZ-783-9. No claim moved between lessons. Each lesson keeps the claims,
  the myth and the games of the plan table.
- QUIZ-787-1. No claim moved. `-45` stays in lesson 13 and `-36` stays in
  lesson 16, as the plan table says. Each lesson keeps its myth and games.
- QUIZ-787-2. Lesson 13 puts the `-54` myth on the `-21` finding. The myth
  boundary states the warned business users of `-21`, and the two rows share
  source [20] (QUIZ-760-4). The gap guesser takes one round on `-22`, 32.5
  percent, which is in the claim text.
- QUIZ-787-3. Lesson 14 puts the `-20` myth on the `-19` finding, because
  both rows cite [21] and [22]. The gap guesser takes three rounds: `-100`
  "13 of 14" (slider 0 to 14), `-100` 90.1 percent, and `-74` 91 percent.
  The "1 of 80" figure gets no round, because it is the point of the finding
  and a slider from 0 to 80 for the value 1 is no guess.
- QUIZ-787-4. `-100` names Claude 3.5 Haiku, GPT-4o-mini and Gemini 2.5 Flash
  for the 450-script study only. The finding names them with that study and
  says that the row does not name the models of the other studies
  (QUIZ-756-2).
- QUIZ-787-5. Lesson 15 orders its findings `-72`, `-75`, `-71`, `-101`. The
  reader's own case is what people already check (`-72`), then the smallest
  change, outputs on chosen inputs, then visible steps, then the largest
  effect, how the query is shown. The `-101` round asks for 85 percent and
  gives 48 percent, the start value, in the question.
- QUIZ-787-6. Two badges failed the 8-word limit (`MAX_BADGE_WORDS`). The
  `-72` badge drops the sample counts, which stay in the finding text, and
  the `-71` badge writes "2023-2025".
- QUIZ-787-7. Lesson 15 has no `seeLessonId`. The next lesson of its group,
  `handing-the-check-to-a-tool`, is in QUIZ-788. Lesson 12, which opens the
  group and links to lesson 13, is in QUIZ-786. The conductor adds both links
  at the merge (QUIZ-753-3).
- QUIZ-787-8. The domain build failed only on "practice-citations.ts or
  folklore-claims.ts is stale" (QUIZ-548, CRLF). `npx tsc` and
  `node ../scripts/check-lessons.mjs` in `domain/` both passed.
- QUIZ-787-9. The fresh read found three overclaims in short strings. The
  `-45` badge and table cell said "CS1 students", but the 2025 Replit study
  is of "students", so both now say "Students". The `-72` badge and cell
  left out the 8 ChatGPT users, so both now say "Analysts and users". The
  `-71` check left out the years. It now says "from 2023 to 2025", and
  "than raw code" replaces "than a chat reply with raw code" to stay inside
  20 words.
- QUIZ-787-10. The `silent-failures` ship-it applied `-74`, which holds for
  domain-specific scientific code, to the reports of a scheduling tool. The
  scenario now has a generated script that analyzes lab results, and the
  `-74` option is about that analysis code. The `-100` round asks how often
  deliveries had unresponsive controls, as the row counts them. The `-101`
  round says "participants", not "non-experts", because the row found no
  significant gap by expertise.
- QUIZ-790-1. Lesson 22 opens Prototype to Production, so `groups.ts` takes
  the fifth category, and the group-title, reading-order and boss-count
  literals grow by this group only. Batches 2 to 7 open the three groups
  between, and the conductor joins the literals at merge.
- QUIZ-790-2. Lesson 22 has no figure to guess, so it takes the detective case
  and the ship-it of the plan. The case is illustrative: two invented clues
  rule out the screens and the team size, and the `-51` clue points to
  integration. The `-09` and `-08` clues add context and point to no suspect.
- QUIZ-790-3. `-09` says 124 users and `-51` says 85 surveyed users for what
  is likely the same 2026 study. Each finding keeps the count of its own row,
  and the lesson does not join them. QUIZ-793 read the source: a survey of 85
  users plus 31 hackathon and 8 practitioner interviews, 124 people in all.
  Row `-09` and lesson 22 now give the parts.
- QUIZ-790-4. Lesson 23 takes two gap guesser rounds on `-35`, 71.47 and
  88.99 percent, both in the claim text. The `-12` figure of 6 percent is in
  the boundary only, so it stays in the finding text, after the guesser.
- QUIZ-790-5. The `-11` myth goes on the `-12` finding. Its boundary states
  the readiness cliff of app builder platforms, and it shares source [11]
  with `-12`.
- QUIZ-790-6. Lesson 24 takes three gap guesser rounds: 33 percent on `-67`,
  and 77 and 39 percent on `-50`. The `-67` question gives the first step of
  67 percent, so that the reader guesses the second.
- QUIZ-790-7. The `-66` myth answers the `-10` and the `-67` findings, and
  shares a source with both. It goes on `-10`, because "a deployed product
  that the user maintains" is the direct negation of `-10` (log entry 98).
- QUIZ-790-8. `-31` names Claude Code on Claude Sonnet 4.6 for one of its
  case reports and does not say which. The finding says that one of the
  reports used it, and maps the model to neither tool (log entries 291 and
  297).
- QUIZ-790-9. Lesson 24 has no `seeLessonId`. The next lesson of its group,
  `what-fails-on-the-way-live`, is in QUIZ-791, so that batch adds the link
  (QUIZ-753-3). No claim moved between lessons.
- QUIZ-785-1. Lesson 7 takes two gap guesser rounds: the top of the `-62`
  range, 67.7 percent, and the `-81` figure, 34.2 percent. The `-62` range has
  two ends, so the round asks for the highest value and its reveal gives the
  lowest, 11.7 percent. Both values are in the claim text.
- QUIZ-785-2. The `-64` myth sits on the `-43` finding. Its boundary states
  the 45 percent figure of `-43`, and it shares source [40] with `-43`
  (QUIZ-760-4).
- QUIZ-785-3. Lesson 7 links to `what-a-benchmark-score-hides`, the Overlap
  lesson of the plan, not to lesson 8. An Overlap link wins over the chain
  (QUIZ-760-3). Lesson 8 links to lesson 9.
- QUIZ-785-4. Model names: `-62` names Gemini Pro and GPT-5 for the 2025
  study only, and not the 13 models of 2026. `-81` names Gemini 2.5 Pro among
  its models, and Claude Code, a product. `-42` names OpenAI o1 for its 62
  percent figure only. Each finding names these and says that the row does
  not name the rest (QUIZ-756-2, QUIZ-757-3, log entry 195).
- QUIZ-785-5. The Flask and Django detail is in the `-18` boundary, not in
  the `-42` boundary. The `-42` finding leaves it out, and the lesson 8
  ship-it scenario says "a convention-heavy framework" and names no framework.
- QUIZ-785-6. Lesson 9 orders its findings `-16`, `-15`, `-17`: the reader's
  choice to extend or rebuild, then code that the model wrote itself, then
  the limit of a feature request in a real repository. This is a reorder
  inside the lesson, not a move.
- QUIZ-785-7. The `-16` boundary says only "the same 2026 ViBench study as
  `-15`". The `-16` finding does not borrow the model names of `-15`, and
  says that the row does not name the models.
- QUIZ-785-8. Lesson 9 has no `seeLessonId`. The next lesson of its group,
  `it-builds-but-does-it-do-the-job`, is in QUIZ-786 (QUIZ-753-3).
- QUIZ-785-9. Lesson 6, which opens Whole-App Generation, is in QUIZ-784 and
  not in this worktree. This batch adds the group with its three lessons, and
  grows the group-title and boss-count literals. The merge resolves the
  overlap.
- QUIZ-785-10. No claim moved between lessons. Each lesson keeps the claims,
  the myth and the games of the plan table.
- QUIZ-785-11. The fresh read failed lesson 7 on two short strings. The `-81`
  badge and the alt text gave the 2024 to 2026 range to both sources, but it
  belongs to DomainCodeBench only, and KOCO-BENCH, with the Claude Code 34.2
  percent, is 2026. The alt text now dates each source, and the check says "a
  benchmark", not "benchmarks". The suggested badge "Ten LLMs 2024 to 2026,
  Gemini 2.5 Pro 2026" has 9 words, over the limit of 8, so the badge drops
  "Ten": "LLMs 2024 to 2026, Gemini 2.5 Pro 2026".
- QUIZ-785-12. This reverses QUIZ-785-7. The `-16` boundary names the same
  2026 ViBench study as `-15`, whose boundary names Claude Opus 4.6 and
  GPT-5.2. The fresh read takes those names as the models of `-16`, so the
  `-16` alt text, table cell, badge and finding name them, and the alt text no
  longer says both "models not named" and the names.
- QUIZ-785-13. The lesson 9 takeaway now says "expect most requests to fail
  on the first try", which matches the 29.94 percent of `-17` more closely
  than "need more rounds".
- QUIZ-786-1. Lesson 10 takes two gap guesser rounds on `-98`: 18.8 percent,
  and 48 to 58 percent as a range. Both values are in the claim text. The
  boundary names GPT-5 as the best of the 12 LLMs, so the 18.8 figure carries
  GPT-5. The eight OpenHarmony LLMs are not named, and the finding says so.
- QUIZ-786-2. Lesson 10 leaves out the Boardwalk figure of `-97` (55.6
  percent, Claude 3.7 Sonnet). The finding reads whole without it, and a sixth
  sentence breaks the paragraph rule. The SWE-Bench Mobile figures of `-98`
  (best 12 percent, up to a sixfold gap from agent design) go in an aside.
- QUIZ-786-3. The `-99` boundary says "with inconsistent models" for the 2026
  GPT study. The phrase does not say what was inconsistent, so the finding
  names the study and leaves the phrase out.
- QUIZ-786-4. Lesson 11 states the limit of `-14`: the boundary says
  "Correlational", so the finding says that it does not show that self-tests
  make an app work (log entry 18).
- QUIZ-786-5. `-65` names three coding agents but no agent or model. The
  finding says so. The Java rate of 44 percent is in the boundary only, so it
  goes in an aside and in no game.
- QUIZ-786-6. Lesson 12's detective case is illustrative, with four suspects.
  The `-46` clue supports the wrong suspect "A check handed to the AI", and an
  invented chat-log clue rules it out (QUIZ-762-2).
- QUIZ-786-7. Chain: lesson 10 links lesson 11, and lesson 11, the last of
  Whole-App Generation, links lesson 12, the first of Checking Unread Code.
  Lesson 12 has no `seeLessonId`, because lesson 13 is in QUIZ-787. The link
  from lesson 9 to lesson 10 is the conductor's at merge.
- QUIZ-786-8. The worktree has no Whole-App Generation lessons from QUIZ-784
  and QUIZ-785, so this batch adds both group titles and grows the group and
  boss-count literals for both groups. The conductor resolves the overlap at
  merge.
- QUIZ-786-9. No claim moved between lessons. Each lesson keeps the claims and
  the games of the plan table.
- QUIZ-786-10. The fresh read found that the `-99` cell, badge and alt named
  WorkstreamBench alone, while the row has three sources. They now name all
  three: 18 agents and GPT models in 2026, and ChatGPT in 2025.
- QUIZ-786-11. The fresh read found that the `-96` badge gave 2024 models to
  2025 studies that name none, and that the alt gave all four models to both
  2024 studies. The badge now says "2024 and 2025 studies", and the alt gives
  the four models to Design2Code and GPT-4o alone to the second 2024 study.
- QUIZ-786-12. Minor fixes from the same read in `what-a-working-build-needs`:
  the Java aside and the round 2 reveal carry the year 2026, and the idea says
  "some generated apps", not "a working app", to keep the hedge of `-65`.
- QUIZ-788-1. No claim moved between lessons. `-36` stays in lesson 16 and
  `-90` and `-86` stay in lessons 18 and 17, because each one serves the
  mechanism of the lesson that the plan gives it.
- QUIZ-788-2. Lesson 16 takes two gap guesser rounds: `-36` at 99 percent and
  `-76` at 85 percent. Both values are in the claim text. The `-36` range of
  31.8 to 93.6 percent stays in the finding and the reveal, not in a round.
- QUIZ-788-3. The first `-76` round asked "What share of its bug reports were
  false positives?", and the stem check failed it, because a bank question
  has that stem. The round now asks for the percent of reports that flagged
  no real bug.
- QUIZ-788-4. Lesson 16 links to lesson 17, not to the plan Overlap lesson
  `checking-its-own-work`. The brief for this batch sets 16 to 17, under the
  rule that the last lesson of a group links to the first lesson of the next
  group. The `-76` finding names the subject of self-verification in one
  sentence, with no link. The conductor decides the Overlap link at merge.
- QUIZ-788-5. The `-34` myth goes on the `-33` finding, and the `-26` myth
  goes on the `-25` finding. The `-26` boundary states abandonment, the claim
  of `-25`, and shares source [28] with it. `-90` also bounds `-26`, but it
  shares no source with the myth.
- QUIZ-788-6. Lesson 18 takes two gap guesser rounds: `-90` at 97.3 percent
  and `-25` at 17 of 26 participants. The `-90` and `-25` rows point in
  opposite directions, so the recap is a table, not bars (log entry 253).
- QUIZ-788-7. The `-88` boundary does not map "beginners kept extending a
  failing prompt" to one source. The finding names both sources together, as
  QUIZ-783-6 did for `-87`.
- QUIZ-788-8. `-25`, `-73`, `-86` and `-90` name products (ChatGPT, Claude,
  Cursor, GitHub Copilot, Codex-based Copilot) and no model version. Each
  finding says so. `-36` says "frontier models" and `-76` says "mainstream
  vision-language models", and the findings say that the row does not name
  them.
- QUIZ-788-9. Lesson 18 has no `seeLessonId`. The next lesson of its group,
  `explaining-the-error`, is in QUIZ-789, so the conductor adds the link at
  merge (QUIZ-753-3).
- QUIZ-788-10. The fresh read failed four short strings on their years. The
  `-33` check, badge and table cell said "2025" for a review whose sources
  run to October 2025 and whose source [12] is dated 2026. They now say "to
  October 2025". The `-92` badge and cell dated only the Replit study, so
  they now give the IDE sessions as 2025 to 2026. The `-88` badge and cell
  now give GPT-4o mini its year, 2026. Each badge stays within 8 words.
- QUIZ-788-11. Two minor fixes from the same read. The lesson 17 alt text now
  dates both IDE session clauses 2025 to 2026. The first lesson 16 gap round
  now asks for the percent agreement with human experts, in the words of the
  `-36` row, not a share of verdicts.
- QUIZ-789-1. Lesson 19 puts the `-28` myth on the `-27` finding. The myth
  is the direct negation of `-27`, and both rows cite sources [30] and [31].
- QUIZ-789-2. Lesson 19 gets no gap guesser, as the plan says, and its
  detective case is illustrative. Two invented clues rule out a newer model
  and help that felt clearer, and the `-27` and `-83` clues point to
  expert-shaped help.
- QUIZ-789-3. `-82` names the GPT-3.5 era for the 2023 semester and ChatGPT,
  a product, for the 2025 lab study. The finding names the era and says that
  the ChatGPT study names no model version (QUIZ-757-3).
- QUIZ-789-4. Lesson 20 keeps the `-59` myth, although it shares no source
  with a claim of the lesson. Its row is the direct negation of the "roll of
  the dice" in `-23`, and its boundary contradicts the fix loop of `-89`
  (log entry 98). It sits on the `-23` finding, because that finding asks
  whether asking again is reliable, the question that the myth answers.
- QUIZ-789-5. Lesson 20 links to `checking-its-own-work` in
  `llm_fundamentals`, the plan Overlap lesson, in place of the chain to
  lesson 21 (QUIZ-760-3). Lesson 19 links to lesson 20.
- QUIZ-789-6. Lesson 21 takes two gap guesser rounds on `-07`, "over 20
  percent" and "nearly 40 percent", with `low` and `high` equal and "over"
  and "nearly" kept in the question and the reveal (QUIZ-755-2).
- QUIZ-789-7. `-49` names GitHub Copilot, Claude Code and Codex, products,
  and no model. The finding says so, and it names the baseline of each row:
  2025 streamed chat sessions for `-07` and 2026 agent workloads for `-49`
  (QUIZ-754-3).
- QUIZ-789-8. Lesson 21 has no `seeLessonId`. The next lesson,
  `where-the-evidence-stops`, is in QUIZ-790, and the link from lesson 18 to
  lesson 19 crosses from QUIZ-788. The conductor adds both at merge
  (QUIZ-753-3).
- QUIZ-789-9. The batch worktree has no lesson from QUIZ-784 to QUIZ-788, so
  the group-title literal of `domain/tests/lessons.test.ts` lists only
  Builders & Skills and Iteration & Repair, and the per-area count in
  `server/tests/role-track.test.js` is 6. The merge resolves the overlap.
- QUIZ-789-10. No claim moved between lessons. Each lesson keeps the claims,
  the myth and the games of the plan table.
- QUIZ-789-11. The fresh read failed four short strings, and each one dropped
  a model or a year of its row. The `-83` table cell ties the preference to
  the 2025 students. The `-27` detective clue and solution name GPT-4 for
  2024 and no model for 2026, and the solution names GPT-4 and GPT-4o for
  `-83`.
- QUIZ-789-12. `-89` has two 2025 sources: one with ChatGPT, and one of
  MATLAB engineering students with no model named. The alt, the table cell,
  the badge, the detective clue, the solution and the finding paragraph now
  name all three sources. The badge reads "GPT-4o 2024, ChatGPT 2025, one
  unnamed 2025", inside 8 words.
- QUIZ-789-13. The `-82` table cell scopes "rarely refined" to the 2025
  ChatGPT users, and the `-83` aside reads "In these studies".
- QUIZ-789-14. Each check, clue, gap question, badge and cell that dropped
  the "models not named" note of its row now carries it. The `-89` check
  keeps its years and no model note, because the note takes it past 20
  words (QUIZ-776-6).
- QUIZ-791-1. Lesson 25 takes two gap guesser rounds on `-80`, as ranges:
  20.8 to 30.2 percent and 52.9 to 75 percent. Both ranges are in the claim
  text, and the row names no model, so the rounds name only the counts.
- QUIZ-791-2. Lesson 25 orders `-80` before `-79`. The deployment files are
  the first step of going live, and sustained load comes after the service is
  up. The `-79` finding keeps the boundary limit that human-written code aged
  the same way, so it states that functional tests miss it.
- QUIZ-791-3. Lesson 26 orders its findings `-77`, `-102`, `-78`, `-103`. The
  `-102` boundary calls it a cause for `-77`, so it follows `-77`. The prompt
  fix of `-78` comes next, and the Android screens of `-103` close.
- QUIZ-791-4. Lesson 26 leaves out the `-103` boundary finding that explicit
  requests often added problems. The `-78` finding already rules out the
  prompt fix, and a second figure on it adds no new choice to the ship-it.
- QUIZ-791-5. Lesson 26 is the last lesson of the area, and the plan names no
  Overlap lesson for it. No lesson of another area covers accessibility or
  deployment, so it has no `seeLessonId`. Its `notCovered` names the
  vulnerability rate, which the ledger header gives to `security`.
- QUIZ-791-6. The batch opens the Prototype to Production group in its
  worktree, with the two lessons only. Lessons 22 to 24 of QUIZ-790 go before
  them, and the conductor merges the group and the test literals.
- QUIZ-791-7. No claim moved between lessons. Neither lesson has a myth, as
  the plan table says.
- QUIZ-791-8. The fresh read found that the `-77` table cell and badge dated
  the design tools and website builders to 2026. The row dates them to 2025
  and 2024, and only the sites of 20 professional developers to 2026. The cell
  now gives each year, and the badge says "other studies to 2026".
- QUIZ-791-9. Only the 2026 study of `-79` compared generated and
  human-written code. The check, the alt text and the table row now give that
  comparison to the 2026 study.
- QUIZ-791-10. The `-103` finding now carries its boundary caveat that
  explicit accessibility requests often added problems, as a fifth sentence.
  This replaces QUIZ-791-4. The ship-it takeaway already recommends a test,
  not a prompt line, so it stays.
- QUIZ-784-1. The batch worktree started at `main` (d59f4fc8), not at
  eeaf54f6. The tree was clean, so `git checkout -B quiz-784-vibe-coding
  eeaf54f6` put the branch on the right base before any edit.
- QUIZ-784-2. Lesson 4 takes an illustrative detective case. The culprit is
  how deliberately the students planned and used the assistant, which joins
  "used them most deliberately" of `-84` and the planning of `-85`. Two
  invented clues rule out AI literacy and the self-rating, and the `-02` clue
  shows that a self-rating does not track the capacity to verify.
- QUIZ-784-3. Lesson 5 takes the lineup bins "The first side was higher" and
  "The second side was higher", with the measure first in each card label
  (QUIZ-761-2). `-70` measures use, not performance, so "did better" does not
  fit it. Its card reads "women, against men", so each bin gets a card. The
  `-94` card takes its first clause, team structure against computational
  expertise (QUIZ-758-1).
- QUIZ-784-4. Lesson 5 has no gap guesser and no roulette, as the plan says,
  so it has no predict page. The `-30` myth sits on the `-29` finding, whose
  claim its boundary states and whose source it shares (QUIZ-760-4).
- QUIZ-784-5. Lesson 6 takes one gap guesser round on each plan claim: 27.8
  percent on `-41` and 61.8 percent on `-13`. The `-41` boundary names Bolt.diy
  on DeepSeek-R1 as the WebGen-Bench pairing, so the finding gives it the
  test-case figure. The `-13` round names no benchmark for the best of 16.
- QUIZ-784-6. Lesson 6 puts `-41` before `-13`: the 2025 website is the
  reader's own case, the 2026 frontier rates come next, and `-63` is the limit,
  a precise specification and a large budget. The ship-it scenario states a
  loose brief and one day, because `-63` refutes the option only under that
  condition (QUIZ-756-3).
- QUIZ-784-7. Model names, by a read of each row: `-84` names ChatGPT and `-02`
  names Replit, products and not models. `-85` and `-94` mostly name no model,
  and `-29` and `-70` name none. `-13`, `-41` and `-63` name their models. Each
  badge of a row with no model says "models not named".
- QUIZ-784-8. Lesson 6 has no `seeLessonId`. The next lesson,
  `benchmark-scores-do-not-carry-over`, is in QUIZ-785, and the link from
  `saying-what-you-want` to lesson 4 is a cross-batch link too. The conductor
  adds both at merge time. Lesson 6 names the writing of a specification in
  `notCovered`, because the `-63` boundary gives it to `agent_specs`.
- QUIZ-784-9. No claim moved between lessons. Each lesson keeps the claims,
  the myth and the games of the plan table.
- QUIZ-784-10. The page look drew the gap guesser value as "50percent",
  because the unit `percent` has no leading space. 107 rounds in other areas
  use `%`, so lesson 6 takes `%`. Lessons 1 and 3 of QUIZ-783 keep `percent`
  and show the same slip. This batch leaves them as they are.
- QUIZ-784-11. The fresh read failed two short strings of lesson 6. The `-13`
  sources cell gave Opus 4.6 and GPT-5.2 to all four benchmarks, and the row
  ties them to ViBench only, so the cell now reads "Opus 4.6 and GPT-5.2
  leading in one". The `-63` result cell now uses the words of the row, "the
  best reimplemented programs from behavior alone at 56 percent".
- QUIZ-784-12. QUIZ-784-5 read too much into the `-41` boundary. It names
  Bolt.diy on DeepSeek-R1 as the pairing that WebGen-Bench tested, not as the
  best one. The finding, the alt text and the reveal now say "the best agent
  and model", and the finding says that WebGen-Bench tested Bolt.diy on
  DeepSeek-R1.
- QUIZ-784-13. The fresh read also changed three strings of lesson 4. The
  `-85` badge reads "Students and novices, 2023 to 2026". With "models mostly
  not named" it has 9 words, over the badge limit of 8, so the finding text
  alone carries the model note. The detective solution names high-resilience
  students for the planning and students strong in computational thinking for
  the use of the assistant, as `-85` does. The `-02` clue names non-coders,
  novices and professional developers, the groups of its row.
- E55-merge-1. The nine batches merged into `more-lessons-available` in the
  order that their reads passed. A merge script joined the batch sections of
  `vibe_coding.ts` in ticket order, and rebuilt the group lists in
  `groups.ts`, the imports in `index.ts` and the test literals from the plan
  table. The claims script prints 0 after the last merge.
- E55-merge-2. The conductor added the eight links that cross a batch: lesson
  3 to 4, 6 to 7, 9 to 10, 12 to 13, 15 to 16, 18 to 19, 21 to 22 and 24 to
  25. Each `notCovered` sentence already named the subject of the next lesson.
- E55-merge-3. Lesson 16 now links to `checking-its-own-work`, the plan
  Overlap lesson, in place of lesson 17. An Overlap link wins over the chain
  (`writing-a-lesson`). This replaces QUIZ-788-4. Its `notCovered` sentence
  now names self-verification.
- E55-area-read-1. The fresh read of the whole area (Step 9) found two
  slips in lesson 18. The `-88` check dated the studies by the 2023 model,
  so it now says "With a 2023 code model and GPT-4o mini 2026". Its boss
  fight said that lesson 19 covers whether an explanation helps the model,
  but lesson 19 is about the novice, so it now says "helps a novice fix it".
- E55-area-read-2. Smaller fixes from the same read: the `-47` strings say
  "models not compared", the row's words; the `-42` strings say that o1 was
  best, not the only model; the lesson 24 alt dates `-10` by its three
  sources and gives `-50` its comparison; lesson 6 no longer names
  specification writing, which no linked lesson covers; and one alt gets a
  missing space.

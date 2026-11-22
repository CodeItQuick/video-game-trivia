# How LLMs Work lesson plan

Written on 2026-11-15, for E53. The plan puts every How LLMs Work claim that
keys a question and has no lesson into one lesson. It copies the shape of
`docs/notes/2026-11-13-llm-evaluation-lesson-plan.md`. The batches run from
QUIZ-753 to QUIZ-762.

## The measure

`claims-without-lesson.mjs llm_fundamentals` listed **106 claims** with no
lesson. How LLMs Work has no lesson yet.

**Seven rows are out before the list.** The script lists only strong and
moderate rows, so these rows are not on it, and no lesson uses them as a
finding, a myth or an aside:

- `-37` and `-64` are contested. `-37` says that larger models are less
  sycophantic, and its boundary holds studies in both directions. `-64` says
  that abilities appear abruptly at a size, and `-63` and `-65` contradict it.
  A myth must be folklore, so neither row can be the myth of its lesson.
- `-01` to `-05` are retired. QUIZ-487 retired them as duplicates of
  `context_retrieval-15` to `-19` and `-45`. Long context belongs to
  `context_retrieval` under ADR 0003.

**Three listed claims stay out.** Each one grades a finding that a lesson of
another area already teaches from its own ledger. A second lesson gives two
routes to one finding, so the user decides which ledger keeps it.

- `-58` grades the same study as `llm_evaluation-21`: five 2024 models, up to
  15 percent across ten runs, and a 70 percent gap. The lesson
  `same-input-different-result` teaches `llm_evaluation-21`.
- `-117` grades self-consistency, a majority vote over sampled reasoning
  paths. `prompting` owns chain of thought, and `sampling-many-chains`
  teaches `prompting-08` and `-186` on the same method.
- `-47` grades how certain the user sounds and the words "I believe".
  `prompting` owns wording, and `pressure-and-authority` teaches
  `prompting-129`, which grades certainty and evidence markers in a user
  belief.

That leaves **103 claims in 29 lessons**, about 3.6 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the six categories, in the order of
`llm-fundamentals-categories.ts`. The number gives the reading order, so
`groups.ts` takes the lessons in table order. A folklore claim goes in as a
myth only if its boundary contradicts the lesson claims directly. Each batch
reads every row again before it writes, and it can move a claim to another
lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value must be in the claim text, not the boundary. "Ship" is
a ship-it with `hook: true`.

| # | Category | Lesson | Claims | Myth | Games |
|---|---|---|---|---|---|
| 1 | Sampling & Reproducibility | What temperature changes | -06, -07, -41, -61 | | Gap (-07), lineup, Ship |
| 2 | Sampling & Reproducibility | Temperature zero still varies | -08, -57, -62 | -09 | Detective, Ship |
| 3 | Sampling & Reproducibility | One run is one draw | -10, -59, -60 | | Gap (-10, -59), Ship |
| 4 | Sampling & Reproducibility | Many attempts and a way to pick | -11, -116, -75 | -76 | Gap (-11), Ship |
| 5 | Sampling & Reproducibility | Choosing each token | -115, -118, -119, -120 | | Lineup, Ship |
| 6 | Tokens & Training | How text becomes tokens | -12, -13, -14 | -15 | Gap (-13), Ship |
| 7 | Tokens & Training | Likely text over right text | -40, -103, -70 | | Gap (-40), Ship |
| 8 | Tokens & Training | How often a fact was seen | -100, -101, -102 | -106 | Gap (-102), Ship |
| 9 | Tokens & Training | A is B, but not B is A | -97, -98, -99 | | Gap (-97), Ship |
| 10 | Tokens & Training | Memorized or generalized | -104, -105, -107 | | Detective, Ship |
| 11 | Hallucination & Fabrication | Packages that do not exist | -16, -17, -19, -20, -21 | -18 | Gap (-16, -17, -19), Ship |
| 12 | Hallucination & Fabrication | Code for an old API | -77, -78, -79, -80, -81 | -85 | Gap (-80, -81), Ship |
| 13 | Hallucination & Fabrication | APIs your project does not have | -82, -83, -84 | | Detective, Ship |
| 14 | Hallucination & Fabrication | Saying "I do not know" | -91, -92, -93, -94, -95 | -96 | Gap (-92), Ship |
| 15 | Hallucination & Fabrication | References that do not exist | -121, -122, -123, -124, -125 | -126 | Detective, Ship |
| 16 | Hallucination & Fabrication | What the reader believes | -86, -90, -26 | -87 | Detective, Ship |
| 17 | Confidence & Calibration | How sure a model says it is | -22, -23, -24 | -27 | Lineup, Ship |
| 18 | Confidence & Calibration | Probabilities or words | -51, -25, -74, -52 | | Detective, Ship |
| 19 | Confidence & Calibration | Better signals of confidence | -53, -54, -55, -56 | | Lineup, Ship |
| 20 | Self-Correction & Sycophancy | Checking its own work | -31, -32, -33, -130 | -34 | Detective, Ship |
| 21 | Self-Correction & Sycophancy | Where agreement comes from | -35, -36, -50 | | Detective, Ship |
| 22 | Self-Correction & Sycophancy | Pushback across turns | -43, -44, -38 | -39 | Detective, Ship |
| 23 | Self-Correction & Sycophancy | What makes a model give way | -45, -46, -48, -49, -42 | | Lineup, Ship |
| 24 | Self-Correction & Sycophancy | Debating models | -127, -128, -129 | -131 | Lineup, Ship |
| 25 | Model Versions & Scale | The same name, a different model | -28, -29 | -30 | Detective, Ship |
| 26 | Model Versions & Scale | Abilities that seem to jump | -63, -65, -66 | | Detective, Ship |
| 27 | Model Versions & Scale | Bigger is not better at everything | -67, -68, -71, -72, -73 | -69 | Lineup, Ship |
| 28 | Model Versions & Scale | How long to let it think | -108, -109, -110 | -114 | Lineup, Ship |
| 29 | Model Versions & Scale | Where reasoning models break | -111, -112, -113 | | Detective, Ship |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options.

**Two folklore rows get no lesson.** `-88` says that a model looks up stored
answers in a database, and `-89` says that a model learns from your
conversations. Neither boundary contradicts the claims of one lesson
directly. Each one is a lay mental model, not a finding about a lesson
mechanism.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with what one call returns,
then what the tokens and the training put in. Then it asks what the model
invents, how sure it says it is, and how its answer moves under feedback. It
closes with how a model changes between versions and sizes.

Inside each group, the first lesson is the case that a developer meets first:

- Sampling & Reproducibility opens with the temperature setting, then asks why
  temperature 0 still varies, what one run is worth, and how to pick among
  many attempts. Token-level sampling methods come last.
- Tokens & Training moves from the token to the probable text, then to how
  often a fact was seen, the reversal failure and memorization.
- Hallucination & Fabrication opens with invented packages, the case that a
  developer meets in code, then old APIs and project APIs. It moves on to
  abstention, references and what the reader believes.
- Confidence & Calibration moves from stated confidence to token probabilities
  and then to better signals.
- Self-Correction & Sycophancy opens with self-checking, then the source of
  agreement, pushback, what makes a model give way, and debate.
- Model Versions & Scale opens with a silent change under one name, then size,
  and then reasoning length.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.

| Batch | Ticket | Lessons |
|---|---|---|
| 1 | QUIZ-753 | 1 What temperature changes, 2 Temperature zero still varies, 3 One run is one draw |
| 2 | QUIZ-754 | 4 Many attempts and a way to pick, 5 Choosing each token, 6 How text becomes tokens |
| 3 | QUIZ-755 | 7 Likely text over right text, 8 How often a fact was seen, 9 A is B, but not B is A |
| 4 | QUIZ-756 | 10 Memorized or generalized, 11 Packages that do not exist, 12 Code for an old API |
| 5 | QUIZ-757 | 13 APIs your project does not have, 14 Saying "I do not know", 15 References that do not exist |
| 6 | QUIZ-758 | 16 What the reader believes, 17 How sure a model says it is, 18 Probabilities or words |
| 7 | QUIZ-759 | 19 Better signals of confidence, 20 Checking its own work, 21 Where agreement comes from |
| 8 | QUIZ-760 | 22 Pushback across turns, 23 What makes a model give way, 24 Debating models |
| 9 | QUIZ-761 | 25 The same name, a different model, 26 Abilities that seem to jump, 27 Bigger is not better at everything |
| 10 | QUIZ-762 | 28 How long to let it think, 29 Where reasoning models break |

**Batch 1 opens the area.** It does this setup work:

1. Add `domain/src/lessons/llm_fundamentals.ts`, with `area: 'llm_fundamentals'`
   on each lesson, and a marked section for each batch.
2. Import the batch array in `domain/src/lessons/index.ts`, and spread it into
   `allLessons`.
3. Add an `llm_fundamentals` entry to `lessonGroups` in `groups.ts`. Build it
   from `LLM_FUNDAMENTALS_CATEGORIES`, with a typed helper like
   `evaluationGroup`. Add the plan path to the header comment. Each batch adds
   its lessons to their groups.
4. Add the four `llm_fundamentals` tiers to `lessonBanks` in `boss-fight.ts`.
5. Add the branch to the per-area count in `server/tests/role-track.test.js`,
   with the literal 3. Each later batch raises it by three.
6. Update the count literals in `domain/tests/lessons.test.ts` and
   `server/tests/lessons.test.js`, as step 7 of the skill says.

The branch already exists: `role-track.ts` declares the `llm-fundamentals`
branch, and `areaOf('llm-fundamentals')` gives `llm_fundamentals`. So the
branch lists the lessons with no change to the track.

## Overlap with the lessons of other areas

No lesson in another area cites an `llm_fundamentals` claim. These lessons
share a subject, so each related lesson names the other in its boss fight
with `seeLessonId` when both exist:

- Lessons 2 and 3 and `same-input-different-result`. `llm_evaluation-21` and
  `-80` grade repeated runs of an eval or a judge, and `-08`, `-10` and `-57`
  grade the output of one call.
- Lesson 4 and `sampling-many-chains`. `-11` and `-116` select one sample with
  a test or a rule, and `prompting-08` votes over reasoning paths.
- Lesson 25 and `the-model-changes-under-its-name` and
  `a-model-upgrade-breaks-prompts`. `-28` grades behavior drift,
  `llm_evaluation-54` grades a stale score, and `prompting-166` grades a
  prompt that gets worse.
- Lessons 28 and 29 and `asking-a-modern-model-to-reason`. `-108` to `-113`
  grade how long a reasoning model thinks, and `prompting-07` grades a request
  for chain of thought.
- Lesson 22 and `pressure-and-authority`. `-43` grades a rebuttal in a later
  turn, and `prompting-128` grades authority framing in one prompt.
- Lesson 11 and the supply-chain attack, which `security` owns. Lesson 11
  teaches how often models invent names and what happens to a registered
  name, not the attack itself.

## Rows that name no model

The ledger requires a model generation in each row. These rows name only a
year, a count of models or a size range in their boundary, by a read of the
boundary column on 2026-11-15:

`-06`, `-14`, `-20`, `-21`, `-26`, `-38`, `-41`, `-45`, `-46`, `-53`, `-54`,
`-55`, `-56`, `-59`, `-60`, `-62`, `-71`, `-72`, `-75`, `-78`, `-80`, `-81`,
`-83`, `-84`, `-86`, `-92`, `-93`, `-94`, `-95`, `-111`, `-112`, `-120` and
`-128`.

Each sentence keeps the year of its row and names no model that the row does
not name. Each batch rereads its rows, because this list comes from one read.
The batches found that it misses all or part of about 20 more rows, among them
`-16`, `-22`, `-33`, `-42`, `-77`, `-91`, `-108` and `-121`. The decision log
names each one.

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Some rows name no model generation.** See the list above.
- **Many lessons are small.** Lesson 25 holds two claims. Lessons 2, 3, 4, 6 to
  10, 13, 16, 17, 21, 22, 24, 26, 28 and 29 hold three. Each claim keys three
  or more questions, so each lesson can carry a boss fight.
- **Some claims fit two lessons.** A batch can move each one:
  - `-60` fits lesson 2 or lesson 3. Its boundary names temperature 0 with a
    fixed seed.
  - `-61` fits lesson 1 or lesson 3. It grades agreement between runs.
  - `-75` fits lesson 4 or lesson 14. It grades truthfulness.
  - `-26` fits lesson 16 or lesson 17. It grades people, not the model.
  - `-38` fits lesson 22 or lesson 23. It grades a judge model under a reply.
  - `-111` fits lesson 14 or lesson 29.
  - `-70` fits lesson 7 or lesson 27.
- **A gap guesser value can sit in the boundary only.** `-57`, `-62`, `-84`
  and `-109` carry their figures in the boundary, so the table lists no gap
  guesser for them.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not.

## Decisions for the user

1. Which ledger keeps the finding of `-58` and `llm_evaluation-21`. Until then,
   `-58` stays out.
2. Which ledger keeps self-consistency, `-117` against `prompting-08`. Until
   then, `-117` stays out.
3. Which ledger keeps the wording of a user belief, `-47` against
   `prompting-129`. Until then, `-47` stays out.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-753. No claim moved. The plan table holds for lessons 1 to 3.
- QUIZ-753. Lesson 1 shows a lineup as its recap, one card for each finding.
  A fifth card, annotation accuracy flat across nine temperatures, comes from
  the boundary of `-61`, because it is the side of the claim that the claim
  text compares with.
- QUIZ-753. `-06` counts "nine popular 2024 models" and names none. The
  finding says "a 2024 study of nine popular models" and says that the row
  names no model (log entries 164 and 182).
- QUIZ-753. `-60` names no model in its row. The finding gives the two study
  years and says that the row names no model (log entry 164).
- QUIZ-753. The 9 percent and 9,000-token figures of `-57` are in its
  boundary, not its text. They go in an aside, given to the row and to no
  single analysis (log entry 188). No gap guesser asks for them.
- QUIZ-753. The figures of `-62` are in its boundary, so lesson 2 takes no gap
  guesser. Its games are the detective case and the ship-it, as the plan
  says.
- QUIZ-753. The detective clue on `-08` uses its boundary, "not hidden
  sampling", because that rules out the hidden-sampling suspect.
- QUIZ-753. Lesson 3 points to no other lesson in its boss fight, because
  lesson 4 does not exist yet and `seeLessonId` must name a lesson that
  exists. QUIZ-754 adds `seeLessonId: 'many-attempts-and-a-way-to-pick'`.
- QUIZ-753. The rows read: lessons 2 and 3 keep the plan table. No sentence
  needed a cause that the boundary does not name.
- QUIZ-754. No claim moved, and no myth dropped. The plan table holds for
  lessons 4 to 6. `-75` stays in lesson 4, because its boundary says "Read
  with `-11`", and `-76` is its direct negation.
- QUIZ-754. Lesson 3 now points to lesson 4 with `seeLessonId`, as QUIZ-753
  logged.
- QUIZ-754. Lesson 4 points to `sampling-many-chains` in its boss fight, as
  the Overlap section says. `sampling-many-chains` already names
  `is-the-stated-reason-the-real-reason`, and the schema holds one
  `seeLessonId`, so that lesson keeps its link.
- QUIZ-754. Lesson 4 asks two gap guesser rounds on `-11`, 28.8 and 70.2.
  Neither question states the other figure.
- QUIZ-754. Lesson 5 shows a lineup as its recap. The bins are "the first
  one did better" and "the second one did better", because each card is a
  comparison of two methods that its row states. No bin ranks rows from
  different studies. The `-118` finding says that its comparison is with
  nucleus sampling, because `-115` says that min-p sampling at a high
  temperature hurts precise tasks against greedy decoding.
- QUIZ-754. Lesson 5 points to lesson 6. Lesson 6 points to no lesson,
  because lesson 7 does not exist yet. QUIZ-755 adds
  `seeLessonId: 'likely-text-over-right-text'` to lesson 6.
- QUIZ-754. `-75` counts "several 2026 models", and `-120` names "code models
  of several sizes". Each finding gives the year as the study year and says
  that the row does not name the models (log entries 164 and 182). `-14` does
  the same with its two benchmarks.
- QUIZ-754. Lesson 6 opens the Tokens & Training group in `groups.ts`.
- QUIZ-755. No claim moved, and no myth dropped. `-70` stays in lesson 7,
  not lesson 27, because its row grades text that imitates the web, the
  mechanism of lesson 7. Its 2021 finding on the largest models is the limit
  of a fix in that lesson.
- QUIZ-755. Lesson 7 asks no gap guesser round on `-70`. Its 58 and 94
  percent figures are in the boundary, not the claim text. The finding states
  them with their models. The plan table now lists Gap (-40) only.
- QUIZ-755. Lessons 7 and 9 each ask two gap guesser rounds on one claim
  (`-40`: 51 and 13; `-97`: 79 and 33). Neither question states the other
  figure. Lesson 8 asks one round on `-102`, with the value 70 for "over 70
  points", and the reveal keeps "over".
- QUIZ-755. Lesson 8 keeps `-106` as its myth, on the `-100` finding. Its
  boundary says that recall tracks how often a fact appeared, which is the
  direct negation of "any fact".
- QUIZ-755. Lesson 9 orders its findings `-97`, `-99`, `-98`: the failure,
  then the smallest change (both sides in the prompt), then the limit of
  a fix (scale and the training objective).
- QUIZ-755. Each lesson shows a table as its recap. No lineup fits: each
  row states one result, not a winner of a pair.
- QUIZ-755. Lesson 6 now points to lesson 7 with `seeLessonId`, as QUIZ-754
  logged. Lessons 7 and 8 point to the next lesson. Lesson 9 points to no
  lesson, because lesson 10 does not exist yet. QUIZ-756 adds
  `seeLessonId: 'memorized-or-generalized'` to lesson 9.
- QUIZ-755. Each of the nine rows names its models or a model size in the
  claim or the boundary, so no finding needed the "row names no model" line.
- QUIZ-755. The step 5 read changed four places: the lesson 8 idea said that
  a model "read a large share of the internet", which no row states. The
  lesson 9 idea said that the model "cannot say", and `-97` gives 33 percent.
  The lesson 7 alt text and table said that the misconceptions came "from web
  text", and `-70` says only that the models were trained to imitate web text.
- QUIZ-756. No claim moved, and no myth dropped. The plan table holds for
  lessons 10 to 12. Each gap guesser value is in the claim text: 21.7 (`-16`),
  4.62 to 6.10 (`-17`), 17.3 (`-19`), 32.5 (`-80`) and 38.0 (`-81`).
- QUIZ-756. Lesson 9 now points to lesson 10 with `seeLessonId`, as QUIZ-755
  logged. Lessons 10 and 11 point to the next lesson. Lesson 12 points to no
  lesson, because lesson 13 does not exist yet. QUIZ-757 adds
  `seeLessonId: 'apis-your-project-does-not-have'` to lesson 12.
- QUIZ-756. Lesson 10 takes no gap guesser, as the plan says. Its one figure,
  0 percent extraction, is in the boundary of `-107`. Its games are the
  detective case and the ship-it. The detective case is illustrative, and
  its one claim clue is `-107`.
- QUIZ-756. Lesson 10 has no myth. `-106` is the myth of lesson 8, and its
  boundary also names `-107`, but a myth sits in one lesson.
- QUIZ-756. Lesson 11 orders its findings `-16`, `-17`, `-21`, `-20`, `-19`:
  the reader's case, newer models (with the myth `-18`), how the rate is
  measured, choosing a model, then the limit of a fix (a registered name and
  web search). Lesson 12 orders them `-79`, `-80`, `-81`, `-78`, `-77`: the
  cause, the two kinds of hard change, the smallest fix (the version, with the
  myth `-85`), then the limit of a fix (the update described in the prompt).
- QUIZ-756. The Overlap section links lesson 11 to the security lesson on the
  supply-chain attack. No `security` lesson exists, so lesson 11 names the
  attack in its `notCovered` sentence with no link, and its `seeLessonId`
  goes to lesson 12. A security batch adds the link back.
- QUIZ-756. The list "Rows that name no model" misses three rows of this
  batch. `-16` counts its 2024 models, `-77` counts 11 models from four
  families, and `-79` counts seven 2024 models. Each finding names the models
  that the row names and says that the row does not name the others.
- QUIZ-756. The step 5 read changed four places. The lesson 11 idea called
  invented names "a regular habit", and `-16` gives a rate. The lesson 11
  takeaway said to check each package against the registry, and `-19` says
  that a registered invented name gets installed. The lesson 12 idea said
  "which changes trip them up most", and `-81` compares two kinds only. The
  lesson 12 ship-it called functions "new in this release" with no cutoff,
  and `-80` grades APIs released after the knowledge cutoff.
- QUIZ-757. No claim moved, and no myth dropped. `-111` stays in lesson 29,
  not lesson 14: its row grades reasoning at answer time on closed-book
  questions, and lesson 14 grades abstention. `-75` stays in lesson 4, where
  QUIZ-754 placed it. The one gap guesser value, 24 (`-92`), is in the claim
  text.
- QUIZ-757. `code-for-an-old-api` now points to lesson 13 with `seeLessonId`,
  as QUIZ-756 logged. Lessons 13 and 14 point to the next lesson. Lesson 15
  points to no lesson, because lesson 16 does not exist yet. QUIZ-758 adds
  `seeLessonId: 'what-the-reader-believes'` (or the id that it gives lesson
  16) to lesson 15.
- QUIZ-757. Lesson 15 takes a detective case, not a lineup. Only `-122` and
  `-123` state a direction, so a lineup recap leaves three findings with no
  card and no badge. The table is the recap. The plan table now lists
  Detective, Ship.
- QUIZ-757. Lesson 13 takes the detective case and the ship-it, as the plan
  says. The case is illustrative, and its one claim clue is `-83`. Lesson 15
  is illustrative too, with clues on `-124` and `-123`.
- QUIZ-757. Finding orders: lesson 13 `-82`, `-83`, `-84` (the reader's
  file, the cause in a project, the limit of a check at 87.6 percent recall).
  Lesson 14 `-91` (with the myth `-96`), `-92`, `-94`, `-93`, `-95` (the
  reader's case, a choice of model, a signal, abstaining on a signal, then
  training). Lesson 15 `-121`, `-122`, `-123`, `-124` (with the myth `-126`),
  `-125`.
- QUIZ-757. Lesson 14 asks one gap guesser round, on `-92`. `-93` says
  "about half" in its text and 50 percent only in its boundary, so it takes no
  round.
- QUIZ-757. The list "Rows that name no model" misses parts of two rows.
  `-91` names GPT-4 and Mixtral 8x22b but only counts its 20 frontier models
  of 2025, and `-121` gives 69 percent of 59 medical references in 2023 with
  no model. Each finding says that the row does not name those models
  (QUIZ-756-2). `-82` names models only for its 300 tasks, so the finding
  gives the 84 percent to the first sample and no model (log entry 195).
- QUIZ-757. `-84` grades a check, not a model, and its row names the 200
  snippets but not the model that wrote them. The finding says so.
- QUIZ-757. The step 5 read changed nothing after the build. Two places were
  written to the row before it: the `-93` finding says "an uncertainty
  measure", not "such a measure", because its row does not tie the measure to
  the semantic entropy of `-94`. The `-123` table row and detective solution
  keep both conditions, "less familiar or more specialized".
- QUIZ-758. No claim moved, and no myth dropped. The plan table holds for
  lessons 16 to 18. `-26` stays in lesson 16, not lesson 17: its row grades
  what people believe about a model answer, and the sources of the lesson 17
  myth `-27` do not include the `-26` source.
- QUIZ-758. `references-that-do-not-exist` now points to lesson 16 with
  `seeLessonId: 'what-the-reader-believes'`, as QUIZ-757 logged. Lessons 16
  and 17 point to the next lesson. Lesson 18 points to no lesson, because
  lesson 19 does not exist yet. QUIZ-759 adds
  `seeLessonId: 'better-signals-of-confidence'` (or the id that it gives
  lesson 19) to `probabilities-or-words`.
- QUIZ-758. No lesson takes a gap guesser. The figures of `-24` (0.6 to 5.4
  points, r = -0.40) and of `-86` (450 of 11,429) are in the boundary, and
  `-25` says "half" in words (QUIZ-757-2).
- QUIZ-758. Myths: `-87` sits on the `-86` finding, and `-27` sits on the
  `-24` finding. Each one is the direct negation of its finding.
- QUIZ-758. Lesson 17 shows a lineup as its recap, with one card for each
  finding. The bins are "The first side was higher" and "Almost the same",
  because `-24` states that right and wrong answers get almost the same
  confidence. The second direction of `-24`, that weaker models report
  higher confidence, stays in the finding text and gets no card.
- QUIZ-758. Lessons 16 and 18 take the detective case and the ship-it, as the
  plan says. Both cases are illustrative. The claim clue of lesson 16 is
  `-86`, and the claim clues of lesson 18 are `-74` and `-51`.
- QUIZ-758. Finding orders: lesson 16 `-86` (with the myth `-87`), `-90`,
  `-26` (an assumed capability, the chat format, then the limit of an
  explanation). Lesson 17 `-22`, `-24` (with the myth `-27`), `-23` (the
  stated number, right against wrong, then the limit of a more capable
  model). Lesson 18 `-74`, `-51`, `-52`, `-25` (raw probabilities, tuning,
  the reward model, then words and their limit).
- QUIZ-758. The list "Rows that name no model" misses parts of three rows.
  `-22` names three of its 48 models of 2025 and none of the 12 clinical
  models, `-23` and `-24` count their 12 models of 2025, and `-51` counts
  eleven models of 2024. Each finding says which models the row does not
  name (QUIZ-756-2). `-90` grades a presentation style, not a model, and its
  finding says that the row names no model that wrote the text (QUIZ-758-2).
- QUIZ-758. The step 5 read changed two places. The `-52` finding came after
  the `-51` finding on token probabilities, and its opener "Why would tuning
  push a model toward confidence?" read as the cause of the token
  probability result. `-52` grades stated overconfidence, so the opener and
  heading now ask why the model sounds sure. The `-24` finding said "the row
  does not name the models" after the 48-model study, which names three of
  its models in `-22`. It now says that the row names none of the models of
  either study.
- QUIZ-759. No claim moved, and no myth dropped. The plan table holds for
  lessons 19 to 21. `-34` sits on the `-31` finding, because it is the direct
  negation of "does not improve it", and its boundary names the planning
  study of `-31`. Lessons 19 and 21 have no myth, as the plan says.
- QUIZ-759. `probabilities-or-words` now points to lesson 19 with
  `seeLessonId: 'better-signals-of-confidence'`, as QUIZ-758 logged. Lessons
  19 and 20 point to the next lesson. Lesson 21 points to no lesson, because
  lesson 22 does not exist yet. QUIZ-760 adds `seeLessonId` for lesson 22 to
  `where-agreement-comes-from`.
- QUIZ-759. Lesson 20 opens the Self-Correction & Sycophancy group in
  `groups.ts`, and the group-title and boss-count literals of
  `domain/tests/lessons.test.ts` grow with it (QUIZ-754-1).
- QUIZ-759. Lesson 19 shows a lineup as its recap, one card for each
  finding. The bins are "The first side was better calibrated" and "The
  second side was better calibrated". `-53` has two directions, so its card
  takes the first clause, easy against hard questions (QUIZ-758-1), and the
  wrong-options result stays in the finding. `-56` states an effect with no
  second side, so its card takes the pair that its boundary states: a reward
  with a calibration term restored calibration (QUIZ-759-1).
- QUIZ-759. No lesson takes a gap guesser, as the plan says. The figures of
  `-53` (90 percent), `-55` (33 of 36), `-32` (12 percent) and `-50` (24.1
  and 18.3 percent) are all in boundaries.
- QUIZ-759. Lessons 20 and 21 take the detective case and the ship-it, as
  the plan says. Both cases are illustrative. The claim clue of lesson 20 is
  `-33`, and the claim clues of lesson 21 are `-36` and `-35`.
- QUIZ-759. Finding orders: lesson 19 `-53`, `-54`, `-55`, `-56` (which
  questions to trust and the prompt, more calls, a choice of model, then the
  limit of that choice in the training recipe). Lesson 20 `-31` (with the
  myth `-34`), `-130`, `-32`, `-33` (a second look, an answer the model is
  sure of, the fix with outside feedback, then the limit of that fix: the
  model or a second model as the verifier). Lesson 21 `-35`, `-36`, `-50`
  (a stated view, plain arithmetic, then the limit of a human check).
- QUIZ-759. The list "Rows that name no model" misses parts of four rows.
  `-33` counts "strong and weak 2024 models", `-130` names "ChatGPT-era
  models" and counts the smaller models of 2026, `-35` counts five
  assistants and 17 models, and `-50` names a standard RLHF pipeline and no
  model. Each finding says which models the row does not name
  (QUIZ-756-2). `-32` names "Codex-era" self-debugging, and the finding
  keeps that word and names no model.
- QUIZ-759. The step 5 read changed five places. The lesson 19 idea said
  "overconfident", and `-56` says "overconfident in wrong answers". The `-53`
  finding said that the prompt cuts "their" calibration error, after "large
  preference-tuned models", and the boundary says that smaller models
  benefited most. The `-56` finding said "from 2025 and 2026", one year a
  study, and the boundary says "2025 to 2026". The lesson 20 idea called the
  code "broken", and `-33` says "subtly wrong". The `-35` finding called the
  two settings of its boundary "a 2023 study" and "a 2025 study", and the
  boundary counts no studies, so it now gives the settings and their years.
- QUIZ-760. No claim moved, and no myth dropped. The plan table holds for
  lessons 22 to 24. `-38` stays in lesson 22, not lesson 23: its row grades a
  counterargument that arrives as a later user reply, the mechanism of
  lesson 22. No lesson takes a gap guesser, as the plan says. The figures of
  `-43` (58.19 and 14.66 percent), `-44` (78.5 percent), `-45` (1.3 and 77
  percent) and `-46` (19.2 and 12.5 percent) are all in boundaries, and
  `-43` says "more than half" and "one change in seven" in words.
- QUIZ-760. `where-agreement-comes-from` now points to lesson 22 with
  `seeLessonId: 'pushback-across-turns'`, as QUIZ-759 logged.
- QUIZ-760. Lesson 22 points to `pressure-and-authority`, not to lesson 23,
  as the Overlap section says. The schema holds one `seeLessonId`, and
  QUIZ-754 did the same for lesson 4 and `sampling-many-chains`. So the chain
  of the group breaks at lesson 22. Lesson 23 points to lesson 24. Lesson 24
  points to no lesson, because lesson 25 does not exist yet. QUIZ-761 adds
  `seeLessonId: 'the-same-name-a-different-model'` (or the id that it gives
  lesson 25) to `debating-models`.
- QUIZ-760. The myth `-39` sits on the `-38` finding, not the `-43` finding.
  Its boundary says that pushback in a later turn sways models most, which is
  the `-38` claim, and its sources include the `-38` source [41] but not the
  `-43` source [44]. The myth `-131` sits on the `-127` finding, its direct
  negation, and its sources are three of the four `-127` sources.
- QUIZ-760. Lesson 22 takes the detective case and the ship-it, as the plan
  says. The case is illustrative, and its claim clues are `-43` and `-44`.
- QUIZ-760. Lesson 23 shows a lineup with three bins: "The first side gave
  way more", "The second side gave way more" and "Almost the same". `-48`
  states a negligible extra effect for expertise, so its card goes in
  "Almost the same" (QUIZ-758-1). `-45` and `-49` take the pairs that their
  boundaries state: anchored facts against personal choices, and evidence
  with research gaps against the evidence alone (QUIZ-759-1).
- QUIZ-760. Lesson 24 shows a lineup with the bins "The first side won out"
  and "The first side did not win out". `-127` says "often no better" against
  self-consistency, so its card takes "did not win out", and the result keeps
  "often". `-128` takes the pair of its 2025 boundary study: the majority
  view against an independent correction.
- QUIZ-760. Finding orders: lesson 22 `-43`, `-44`, `-38` (with the myth
  `-39`) (a rebuttal, the turns after it, then the limit of a model judge).
  Lesson 23 `-45`, `-48`, `-49`, `-46`, `-42` (the claim that the user
  pushes, how the user states it, evidence in the context, a reasoning
  model, then size with its limit to open models). Lesson 24 `-127` (with
  the myth `-131`), `-128`, `-129` (where the gain comes from, a shared
  mistake, then a mix of families).
- QUIZ-760. The list "Rows that name no model" misses parts of five rows.
  `-44` counts its 17 models of 2025, `-42` counts 56 and 17 models, `-46`
  counts 17 models and two 2026 models, `-48` names "several open model
  families", and `-49` names only the Llama-3 and Gemma-3 families of 19
  models. `-127` and `-128` name no model either. Each finding says which
  models the row does not name (QUIZ-756-2).
- QUIZ-760. The build failed the lesson 23 heading "What matters most?",
  because a bank question has that stem. The heading is now "The claim, the
  tactic or the model?", and the ship-it feedback names it.
- QUIZ-760. The step 5 read changed one place before the build. The lesson
  23 idea said "worry about how forceful your users sound", which points to
  how certain the user sounds, the subject of `-47`, which stays out. It now
  says "worry about users who claim to be experts", the subject of `-48`.
- QUIZ-761. No claim moved, and no myth dropped. The claims of the plan
  table hold for lessons 25 to 27. `-70` stays in lesson 7, where QUIZ-755
  placed it, and `-37` and `-64` stay out.
- QUIZ-761. `debating-models` now points to lesson 25 with
  `seeLessonId: 'the-same-name-a-different-model'`, as QUIZ-760 logged. Its
  `notCovered` sentence already names the subject of lesson 25.
- QUIZ-761. Lesson 25 points to `the-model-changes-under-its-name`, not to
  lesson 26, as the Overlap section says (QUIZ-760-3). That lesson is the
  closer subject: it grades a stale score under one name. Both Overlap
  lessons already carry a `seeLessonId`, so neither changes (QUIZ-754-4).
  The chain of the group breaks at lesson 25. Lesson 26 points to lesson
  27. Lesson 27 points to no lesson, because lesson 28 does not exist yet.
  QUIZ-762 adds `seeLessonId: 'how-long-to-let-it-think'` (or the id that it
  gives lesson 28) to `bigger-is-not-better-at-everything`.
- QUIZ-761. Lesson 27 takes no gap guesser. The figures of `-72` (7.7
  percent, 28.4 and 26 points) are in its boundary, and its claim text says
  "a minority" and "far below" (QUIZ-755-1). No other claim of the lesson
  has a figure in its text. Its games are a lineup and the ship-it. The plan
  table now lists Lineup, Ship.
- QUIZ-761. Lesson 27 shows a lineup with the bins "The larger models did
  better" and "The larger models did worse", one card for each finding, and
  each card label names its measure. `-71` and `-73` have two directions, so
  their cards take the first clause (more answers right, more resistant to
  counterfactual claims), and the second direction stays in the finding
  (QUIZ-758-1).
- QUIZ-761. Lesson 26 takes a detective case, not a lineup. No pair of bins
  holds one card for each finding: `-63` states a metric against a metric,
  `-65` a forecast, and `-66` loss against size, so a shared bin would state
  a direction that one row does not. The table is the recap. The case is
  illustrative, and its claim clues are `-63` and `-65`. The plan table now
  lists Detective, Ship.
- QUIZ-761. Lesson 25 takes the detective case and the ship-it, as the plan
  says. The case is illustrative, and its claim clues are `-28` and `-29`.
  `-28` gives 84 and 51 only in its boundary, so no gap guesser.
- QUIZ-761. Myths: `-30` sits on the `-29` finding. Its sources [29][32] are
  the `-29` sources, and `-28` shares only [29] (QUIZ-760-4). `-69` sits on
  the `-68` finding, its direct negation: inverse scaling is the first
  contradiction that its boundary names.
- QUIZ-761. Finding orders: lesson 25 `-28`, `-29` (with the myth `-30`)
  (one name over time, then what one update does). Lesson 26 `-63`, `-65`,
  `-66` (a jump in the reader's chart, a forecast from small models, then the
  limit: a loss threshold). Lesson 27 `-67`, `-71`, `-73`, `-72`, `-68`
  (with the myth `-69`) (wrong answers, honesty, the context, the smallest
  fix in answer length, then whole tasks).
- QUIZ-761. The list "Rows that name no model" misses parts of four rows.
  `-28` counts three families in 2026, `-65` names GPT-4 alone of about 100
  models, `-66` names transformer models with a fixed corpus and no model,
  and `-68` names PaLM but not the models up to 280B. Each finding says
  which models the row does not name (QUIZ-756-2).
- QUIZ-761. Lesson 25 opens the Model Versions & Scale group in `groups.ts`,
  and the group-title and boss-count literals of `domain/tests/lessons.test.ts`
  grow with it (QUIZ-754-1).
- QUIZ-761. The step 5 read changed three places. The lesson 26 table said
  that many jumps "came from the metric", and `-63` says that they appear
  because the metric is all-or-nothing. The lesson 27 alt text said
  "resisted ... four times better", and `-73` says "four times more
  resistant to misinformation". The lesson 27 takeaway said to keep the
  human check on hard answers, and `-67` says that human supervisors miss
  the errors on hard questions, so it now says to check hard answers against
  a test or a source (QUIZ-756-3).
- QUIZ-762. No claim moved, and no myth dropped. The plan table holds for
  lessons 28 and 29. `-111` stays in lesson 29, as QUIZ-757 logged. No
  lesson takes a gap guesser: `-108`, `-110`, `-111`, `-112` and `-113` give
  no figure in their claim text, and the 34.5 percent of `-109` is in its
  boundary (QUIZ-755-1).
- QUIZ-762. `bigger-is-not-better-at-everything` now points to lesson 28 with
  `seeLessonId: 'how-long-to-let-it-think'`, as QUIZ-761 logged. Its
  `notCovered` sentence already names the subject of lesson 28.
- QUIZ-762. The Overlap section names both lessons 28 and 29 for
  `asking-a-modern-model-to-reason`, and the schema holds one `seeLessonId`.
  Lesson 28 points to lesson 29, and lesson 29, the last lesson of the area,
  points to `asking-a-modern-model-to-reason`. So the chain of the group
  stays whole, and the reader reaches the Overlap lesson from lesson 29.
  `asking-a-modern-model-to-reason` keeps its link to
  `when-chain-of-thought-helps` (QUIZ-754-4).
- QUIZ-762. Lesson 28 shows a lineup with the bins "The first one did
  better" and "The second one did better" (QUIZ-754-2). `-108` takes the
  pair "past a point, a longer budget against a shorter one", `-109` shorter
  chains against long ones, and `-110` o3-mini against o1-mini. Each card is
  a pair that its row states.
- QUIZ-762. The myth `-114` sits on the `-108` finding. It is the direct
  negation of "does not keep improving", and its source [120] is a `-108`
  source.
- QUIZ-762. Lesson 29 takes the detective case and the ship-it, as the plan
  says. The case is illustrative. Its claim clues are `-111`, which states
  the culprit, and `-113`, which states a suspect that the prompt clue rules
  out.
- QUIZ-762. Finding orders: lesson 28 `-108` (with the myth `-114`), `-109`,
  `-110` (the budget setting, which chain to keep, then a choice of model).
  Lesson 29 `-111`, `-113`, `-112` (a factual question, what the prompt
  carries, then the limit at both ends of the difficulty scale).
- QUIZ-762. The list "Rows that name no model" misses parts of three rows.
  `-108` names the Claude and OpenAI o-series families and open distilled
  models but no single model, `-109` names o1-mini and o3-mini but not the
  open reasoning models of its 34.5 percent figure, and `-113` names the
  Claude and o-series families only. Each finding says which models the row
  does not name (QUIZ-756-2).
- QUIZ-762. The step 5 read changed one place. The `-108` finding said "the
  row names these families", after a list that holds "open distilled
  models", which is no family. It now names the two families and says that
  the row names no single model.
- E53 review. Four fresh readers checked lessons 4 to 29 against their rows,
  and a fresh refuter checked their 11 findings. Nine stood and were fixed:
  the cipher among 11 tasks (`-40`), the direction of the `-16` check, "the
  model" for the `-84` snippets, the wrong DOI given to both studies of `-125`,
  "rarely a new idea" given to the 2026 study of `-130`, the preference
  evidence given to both studies of `-35`, the persistence figure given to the
  17 models of `-44`, and a dropped "can" and a shared result in the `-113`
  recap. Two were refuted: the +33 percent of `-12` and the causal evidence of
  `-100`, whose sentence now says "The evidence".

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
| 7 | Tokens & Training | Likely text over right text | -40, -103, -70 | | Gap (-40, -70), Ship |
| 8 | Tokens & Training | How often a fact was seen | -100, -101, -102 | -106 | Gap (-102), Ship |
| 9 | Tokens & Training | A is B, but not B is A | -97, -98, -99 | | Gap (-97), Ship |
| 10 | Tokens & Training | Memorized or generalized | -104, -105, -107 | | Detective, Ship |
| 11 | Hallucination & Fabrication | Packages that do not exist | -16, -17, -19, -20, -21 | -18 | Gap (-16, -17, -19), Ship |
| 12 | Hallucination & Fabrication | Code for an old API | -77, -78, -79, -80, -81 | -85 | Gap (-80, -81), Ship |
| 13 | Hallucination & Fabrication | APIs your project does not have | -82, -83, -84 | | Detective, Ship |
| 14 | Hallucination & Fabrication | Saying "I do not know" | -91, -92, -93, -94, -95 | -96 | Gap (-92), Ship |
| 15 | Hallucination & Fabrication | References that do not exist | -121, -122, -123, -124, -125 | -126 | Lineup or detective, Ship |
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
| 26 | Model Versions & Scale | Abilities that seem to jump | -63, -65, -66 | | Lineup, Ship |
| 27 | Model Versions & Scale | Bigger is not better at everything | -67, -68, -71, -72, -73 | -69 | Gap (-72), Ship |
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

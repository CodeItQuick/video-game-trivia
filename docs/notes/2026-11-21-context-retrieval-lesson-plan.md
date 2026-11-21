# Context & Retrieval lesson plan

Written on 2026-11-21, for E54. The plan puts every Context & Retrieval claim
that keys a question and has no lesson into one lesson. It copies the shape of
`docs/notes/2026-11-15-llm-fundamentals-lesson-plan.md`. The batches run from
QUIZ-766 to QUIZ-778.

## The measure

`claims-without-lesson.mjs context_retrieval` listed **119 claims** with no
lesson on 2026-11-21. Context & Retrieval has no lesson yet, and no lesson of
another area cites a `context_retrieval` claim.

**Six rows are out before the list.** No lesson uses them as a finding, a myth
or an aside:

- `-53`, `-87` and `-116` are contested. A myth must be folklore, so none of
  them can be the myth of its lesson. `-57` keys the token-window side of
  `-53`, and `-36` keys the character-window side.
- `-54` is unsupported. No study compares graph retrieval with vector
  retrieval on developer documentation.
- `-145` and `-146` moved here from `prompting-53` and `-54` under QUIZ-487.
  They key no question, so the script does not list them.

All 119 listed claims go into a lesson. That gives **119 claims in 37
lessons**, about 3.2 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the six categories, in the order of
`context-retrieval-categories.ts`. The number gives the reading order, so
`groups.ts` takes the lessons in table order. A folklore claim goes in as a
myth only if its boundary contradicts the lesson claims directly. Each of the
21 folklore rows is the myth of one lesson, and each boundary names a claim of
that lesson with "See". Each batch reads every row again before it writes, and
it can move a claim to another lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value is in the claim text, by a read on 2026-11-21. "Ship"
is a ship-it with `hook: true`.

| # | Category | Id | Lesson | Claims | Myth | Games |
|---|---|---|---|---|---|---|
| 1 | Grounding in Sources | `what-retrieval-buys` | What retrieval buys | -01, -02, -66, -67 | -108 | Gap (-02, -66), Ship |
| 2 | Grounding in Sources | `fewer-made-up-answers-not-none` | Fewer made-up answers, not none | -03, -04, -05, -71 | -44 | Gap (-03, -04, -71), Ship |
| 3 | Grounding in Sources | `when-retrieval-makes-it-worse` | When retrieval makes it worse | -06, -07, -12 | -49 | Gap (-07), Ship |
| 4 | Grounding in Sources | `when-the-sources-cannot-answer` | When the sources cannot answer | -11, -70, -142 | | Gap (-142), Ship |
| 5 | Grounding in Sources | `citations-that-do-not-back-the-answer` | Citations that do not back the answer | -137, -138, -139 | -143 | Detective, Ship |
| 6 | Grounding in Sources | `checking-the-citations` | Checking the citations | -140, -141, -69 | | Gap (-141), Ship |
| 7 | Grounding in Sources | `how-to-judge-a-retrieval-system` | How to judge a retrieval system | -41, -42, -105 | | Detective, Ship |
| 8 | Search & Ranking | `keyword-search-as-the-baseline` | Keyword search as the baseline | -27, -28, -29 | -48 | Gap (-28), Ship |
| 9 | Search & Ranking | `keyword-and-dense-together` | Keyword and dense together | -30, -31, -76 | | Lineup, Ship |
| 10 | Search & Ranking | `where-retrieval-effort-pays` | Where retrieval effort pays | -08, -73, -74, -75 | -113 | Lineup, Ship |
| 11 | Search & Ranking | `what-an-embedding-misses` | What an embedding misses | -33, -34 | -51 | Gap (-34), Ship |
| 12 | Search & Ranking | `the-limit-of-one-vector` | The limit of one vector | -32, -96 | -95 | Detective, Ship |
| 13 | Search & Ranking | `the-index-sets-speed-not-quality` | The index sets speed, not quality | -09, -72, -94 | -93 | Detective, Ship |
| 14 | Search & Ranking | `reading-a-vector-search-benchmark` | Reading a vector search benchmark | -98, -99 | -97 | Gap (-99), Ship |
| 15 | Chunking & Document Preparation | `preparation-before-the-chunker` | Preparation before the chunker | -129, -106, -130 | -107 | Detective, Ship |
| 16 | Chunking & Document Preparation | `no-best-chunk-size` | No best chunk size | -35, -62, -64 | | Lineup, Ship |
| 17 | Chunking & Document Preparation | `chunking-moves-the-score` | Chunking moves the score | -56, -61, -65 | | Detective, Ship |
| 18 | Chunking & Document Preparation | `splits-that-follow-structure` | Splits that follow structure | -36, -133, -59, -58 | | Lineup, Ship |
| 19 | Chunking & Document Preparation | `is-semantic-chunking-worth-it` | Is semantic chunking worth it | -57, -55, -134 | -111 | Lineup, Ship |
| 20 | Chunking & Document Preparation | `what-each-chunk-carries` | What each chunk carries | -60, -131, -63, -132 | | Lineup, Ship |
| 21 | Context Selection | `more-passages-then-worse-answers` | More passages, then worse answers | -13, -14, -136 | -46 | Gap (-14, -136), Ship |
| 22 | Context Selection | `near-misses-hurt-most` | Near misses hurt most | -10, -80, -78 | | Gap (-80), Ship |
| 23 | Context Selection | `fewer-tokens-better-answers` | Fewer tokens, better answers | -22, -26, -77 | -109 | Lineup, Ship |
| 24 | Context Selection | `compressing-what-you-retrieved` | Compressing what you retrieved | -79, -81, -82, -83 | | Gap (-81), Ship |
| 25 | Context Selection | `duplicates-and-diversity` | Duplicates and diversity | -125, -126, -127 | | Gap (-125), Ship |
| 26 | Context Selection | `retrieve-less-attach-less` | Retrieve less, attach less | -68, -128, -135 | | Detective, Ship |
| 27 | Long Context & Placement | `lost-in-the-middle` | Lost in the middle | -15, -16, -86, -119 | | Lineup, Ship |
| 28 | Long Context & Placement | `the-advertised-window-and-the-real-one` | The advertised window and the real one | -17, -19 | -45 | Gap (-19), Ship |
| 29 | Long Context & Placement | `placement-in-a-real-pipeline` | Placement in a real pipeline | -84, -85, -43, -144 | -110 | Gap (-43), Ship |
| 30 | Long Context & Placement | `what-a-needle-test-misses` | What a needle test misses | -18, -20, -21 | -50 | Detective, Ship |
| 31 | Long Context & Placement | `long-context-or-retrieval` | Long context or retrieval | -23, -24, -25, -118 | -47 | Lineup, Ship |
| 32 | Long Context & Placement | `what-long-context-costs` | What long context costs | -114, -115, -117 | | Detective, Ship |
| 33 | Code & Repository Context | `context-from-the-rest-of-the-repository` | Context from the rest of the repository | -38, -103, -104, -90 | | Gap (-104), Ship |
| 34 | Code & Repository Context | `the-whole-repository-is-too-much` | The whole repository is too much | -101, -102, -39 | -100 | Gap (-39), Ship |
| 35 | Code & Repository Context | `structure-over-similar-code` | Structure over similar code | -88, -89, -124, -40 | -112 | Gap (-88), Lineup, Ship |
| 36 | Code & Repository Context | `cutting-and-ordering-code-context` | Cutting and ordering code context | -37, -92, -91 | -52 | Gap (-37, -91), Ship |
| 37 | Code & Repository Context | `documentation-for-an-unfamiliar-library` | Documentation for an unfamiliar library | -120, -121, -122, -123 | | Detective, Ship |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options. If a
lesson fails that test, it follows the no-`shipIt` rule of `writing-a-lesson`.

**The ids are new.** No lesson in another area uses one of the 37 ids, by a
read of `domain/src/lessons/` on 2026-11-21.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with whether an answer
rests on a source. Then it asks how the passages are found, how the documents
are cut up and which passages go in. It closes with how a long input is laid
out and what context a code task gets.

Inside each group, the first lesson is the case that a developer meets first:

- Grounding in Sources opens with what retrieval adds to a model, then the
  made-up answers that stay, the cases where retrieval hurts and the sources
  that cannot answer. Citations and their checks come next, and the group
  closes with how teams judge a system.
- Search & Ranking opens with keyword search as the baseline, then the mix of
  keyword and dense search, and where extra retrieval effort pays. Then it
  asks what an embedding misses and where one vector stops. It closes with
  the index and the benchmark, which decide speed more than quality.
- Chunking & Document Preparation opens with parsing, the step before any
  chunk exists. It moves to chunk size, the size of the effect, structure,
  semantic chunking and what each chunk carries.
- Context Selection opens with the number of passages, then near misses, then
  fewer tokens. It moves on to compression and duplicates, and closes with
  what to leave out of the retrieval altogether.
- Long Context & Placement opens with lost in the middle, then the effective
  window, placement in a real pipeline and the needle test. It closes with
  the choice between long context and retrieval, and its cost.
- Code & Repository Context opens with cross-file context, then the whole
  repository, structure over similarity, and how code context is cut and
  ordered. It closes with documentation for a library that the model did not
  learn.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.
Batches 12 and 13 hold two lessons each, so that no batch holds one.

| Batch | Ticket | Lessons |
|---|---|---|
| 1 | QUIZ-766 | 1 What retrieval buys, 2 Fewer made-up answers, not none, 3 When retrieval makes it worse |
| 2 | QUIZ-767 | 4 When the sources cannot answer, 5 Citations that do not back the answer, 6 Checking the citations |
| 3 | QUIZ-768 | 7 How to judge a retrieval system, 8 Keyword search as the baseline, 9 Keyword and dense together |
| 4 | QUIZ-769 | 10 Where retrieval effort pays, 11 What an embedding misses, 12 The limit of one vector |
| 5 | QUIZ-770 | 13 The index sets speed, not quality, 14 Reading a vector search benchmark, 15 Preparation before the chunker |
| 6 | QUIZ-771 | 16 No best chunk size, 17 Chunking moves the score, 18 Splits that follow structure |
| 7 | QUIZ-772 | 19 Is semantic chunking worth it, 20 What each chunk carries, 21 More passages, then worse answers |
| 8 | QUIZ-773 | 22 Near misses hurt most, 23 Fewer tokens, better answers, 24 Compressing what you retrieved |
| 9 | QUIZ-774 | 25 Duplicates and diversity, 26 Retrieve less, attach less, 27 Lost in the middle |
| 10 | QUIZ-775 | 28 The advertised window and the real one, 29 Placement in a real pipeline, 30 What a needle test misses |
| 11 | QUIZ-776 | 31 Long context or retrieval, 32 What long context costs, 33 Context from the rest of the repository |
| 12 | QUIZ-777 | 34 The whole repository is too much, 35 Structure over similar code |
| 13 | QUIZ-778 | 36 Cutting and ordering code context, 37 Documentation for an unfamiliar library |

**Batch 1 opens the area.** It does this setup work in its own commit, before
any other batch starts (`writing-a-lesson`, step 1, log entry E52-3):

1. Add `domain/src/lessons/context_retrieval.ts`, with
   `area: 'context_retrieval'` on each lesson, and a marked section for each
   batch.
2. Import the batch array in `domain/src/lessons/index.ts`, and spread it into
   `allLessons`.
3. Add a `context_retrieval` entry to `lessonGroups` in `groups.ts`. Build it
   from `CONTEXT_RETRIEVAL_CATEGORIES`, with a typed helper as the
   `llm_fundamentals` entry has. Add the plan path to the header comment. Each
   batch adds its lessons to their groups.
4. Add the four `context_retrieval` tiers to `lessonBanks` in `boss-fight.ts`.
5. Add the branch to the per-area count in `server/tests/role-track.test.js`,
   with the literal 3. Each later batch raises it by the size of the batch.
6. Update the count literals in `domain/tests/lessons.test.ts`, and the
   frontend snapshot, as step 7 of the skill says.

The branch already exists: `role-track.ts` declares the `context-retrieval`
branch, and `areaOf('context-retrieval')` gives `context_retrieval`. So the
branch lists the lessons with no change to the track.

**Batches that open a group.** Lessons 8, 15, 21, 27 and 33 each open a group,
in batches 3, 5, 7, 9 and 11. Each of these batches grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts` (QUIZ-754-1).

**After batch 1.** The bolt plan gives batch 1 a fresh agent read, and merges
it into `aws-dlc-workflow` before any parallel batch branches from it. Each
parallel batch merges as soon as it is done, with a real merge commit, and the
claims script runs after each merge.

## Overlap with the lessons of other areas

No lesson in another area cites a `context_retrieval` claim. These lessons
share a subject, so the related lesson names the other in its boss fight with
`seeLessonId`, under the chain rules of `writing-a-lesson`:

- Lesson 4 and `saying-i-do-not-know`. `-11` and `-70` grade retrieved
  context that cannot answer, and `llm_fundamentals-91` to `-95` grade
  abstention as a model property.
- Lesson 5 and `references-that-do-not-exist`. `-137` to `-139` grade cited
  answers from search, and `llm_fundamentals-121` to `-125` grade invented
  references.
- Lesson 7 and `how-teams-evaluate-today`. `-105` grades how teams judge a
  retrieval system, and `llm_evaluation` grades how teams evaluate in general.
- Lesson 30 and `sampling-many-chains`. `-21` grades self-consistency on long
  inputs, and `prompting-08` grades it on reasoning.
- Lesson 32 and `what-agent-memory-keeps`. `-115` grades the cost of a memory
  store against long context, and `agentic_coding` grades agent memory.
- Lesson 35 and `apis-your-project-does-not-have`. `-124` grades retrieval of
  internal API information, and `llm_fundamentals-82` to `-84` grade invented
  project APIs.
- Lesson 37 and `code-for-an-old-api`. `-123` grades documentation of an API
  change, and `llm_fundamentals-77` to `-81` grade code for an old API.

## Rows that name no model

The ledger requires a model generation in each row. These rows name only a
year, a count of models, a model size or a retriever in their claim and
boundary, by one read of the boundary column on 2026-11-21:

`-07`, `-09`, `-10`, `-13`, `-14`, `-16`, `-17`, `-20`, `-21`, `-26`, `-30`,
`-31`, `-32`, `-33`, `-36`, `-37`, `-39`, `-40`, `-55`, `-57`, `-58`, `-59`,
`-60`, `-61`, `-62`, `-67`, `-68`, `-69`, `-70`, `-72`, `-75`, `-76`, `-77`,
`-78`, `-79`, `-81`, `-83`, `-84`, `-85`, `-86`, `-88`, `-91`, `-92`, `-96`,
`-98`, `-99`, `-102`, `-106`, `-117`, `-119`, `-121`, `-122`, `-123`, `-124`,
`-125`, `-126`, `-129`, `-130`, `-131`, `-133`, `-135`, `-140` and `-144`.

Three rows grade no model at all: `-41` grades the evidence base, and `-42`
and `-105` grade how teams build and judge a system. Each sentence keeps the
year of its row and names no model that the row does not name. Each batch
reads its rows again, because E53 found that one read missed about 20 rows
(QUIZ-756-2).

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Many rows grade a retriever or a chunker, not a model.** A finding on such
  a row names the retriever or the embedding model of its row, and says which
  generator the row does not name (QUIZ-757-3).
- **Four lessons hold two claims.** Lessons 11, 12, 14 and 28 each hold two.
  Each pair keys three or more questions, so each lesson can carry a boss
  fight. `-17` and `-18` key one question each under ADR 0003, so lessons 28
  and 30 rely on `-19`, `-20` and `-21` for their boss questions.
- **Some claims fit two lessons.** A batch can move each one:
  - `-08` fits lesson 10 or lesson 3. It grades where failures start.
  - `-142` fits lesson 4 or lesson 5. It grades hedging language after search.
  - `-68` fits lesson 26 or lesson 34. Its boundary holds a code completion
    study, the same source as `-39`.
  - `-135` fits lesson 26 or lesson 20. It grades metadata on a passage.
  - `-119` fits lesson 27 or lesson 31. It grades a fix for lost in the
    middle.
  - `-118` fits lesson 31 or lesson 28. It grades a long input that is all
    relevant.
  - `-90` fits lesson 33 or lesson 35. It shares a source with `-103`.
  - `-59` fits lesson 18 or lesson 20. Its sentence splitting uses overlap,
    and `-132` grades overlap.
- **Two rows point in opposite directions.** `-59` finds sentence splitting
  with overlap best, and `-132` finds overlap of little benefit. They sit in
  lessons 18 and 20, so neither lesson draws both as bars (log entry 253).
- **A gap guesser value can sit in the boundary only.** `-05`, `-06`, `-18`,
  `-56`, `-101`, `-114`, `-115`, `-123`, `-130` and `-138` carry their figures
  in the boundary, so the table lists no gap guesser for them.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not.

## Decisions for the user

None. Every listed claim has a lesson, and no claim is a duplicate of a claim
that a lesson of another area teaches.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-766-1. Question: can the area setup commit build and pass alone, with no lesson? Choice: yes, with an empty `quiz766Lessons`, an empty Grounding in Sources group and a lesson count of 0. Reason: an empty group lists nothing, and `groupProblems` skips an area with no lesson. E53 put its setup in the batch commit.
- QUIZ-766-2. Question: does `-66` name a model? Choice: no, the row gives only sizes (7B to 72B) and a count of five open models, so the finding says that the row does not name them. Reason: the plan list of rows that name no model leaves `-66` out, the same miss as QUIZ-756-2.
- QUIZ-766-3. Question: which year goes with which `-02` result? Choice: the finding gives "2022 and 2024 models" for both results, and says that the row does not name the 540B model. Reason: the boundary does not map each result to a year (log entry 291).
- QUIZ-766-4. Question: which finding carries each myth? Choice: `-108` sits on the `-66` finding, and `-49` on the `-07` finding. Reason: `-108` names `-66` and `-07`, and only `-66` is in lesson 1. `-49` names `-19` and `-07`, and only `-07` is in lesson 3.
- QUIZ-766-5. Question: where does the clinical preprint of `-06` go? Choice: in the aside of its finding. Reason: the paragraph reads whole without it.
- QUIZ-766-6. Question: what does lesson 3 link to? Choice: no `seeLessonId`. Reason: lesson 4, `when-the-sources-cannot-answer`, is in QUIZ-767, so that batch adds the link (log entry QUIZ-753-3).
- QUIZ-766-7. Question: does each lesson keep the table recap? Choice: yes, all three. Reason: the plan names no lineup for lessons 1 to 3, and the rows of each lesson measure different things.

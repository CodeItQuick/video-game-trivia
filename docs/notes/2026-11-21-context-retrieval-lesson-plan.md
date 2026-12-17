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
| 21 | Context Selection | `more-passages-then-worse-answers` | More passages, then worse answers | -13, -14, -136 | -46 | Gap (-14), Ship |
| 22 | Context Selection | `near-misses-hurt-most` | Near misses hurt more | -10, -80, -78 | | Gap (-80), Ship |
| 23 | Context Selection | `fewer-tokens-better-answers` | Fewer tokens can mean better answers | -22, -26, -77 | -109 | Lineup, Ship |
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
| 8 | QUIZ-773 | 22 Near misses hurt more, 23 Fewer tokens can mean better answers, 24 Compressing what you retrieved |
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
- QUIZ-767-1. Question: what do lessons 4 and 5 link to? Choice: the plan's links to other areas, `saying-i-do-not-know` and `references-that-do-not-exist`. Reason: these links win over the chain. So no lesson of the batch links to the next lesson of its own group.
- QUIZ-767-2. Question: what does lesson 6 link to? Choice: no `seeLessonId`. Reason: lesson 7 is in QUIZ-768, so the conductor adds the link (log entry QUIZ-753-3).
- QUIZ-767-3. Question: how do the -142 sentences name the models? Choice: name the systems the row gives (Search GPT, Perplexity, Google AI Overviews) and say that the row does not name the models behind them. Reason: a product name is not a model (QUIZ-757-3).
- QUIZ-767-4. Question: does -137 name a model? Choice: name the GPT-4.5 and GPT-5 era for the deep research audit, and say that the row names no model for the other audits or for the 2023 engines. Reason: QUIZ-756-2. The plan list of rows that name no model leaves out -137, -138, -139 and -142.
- QUIZ-767-5. Question: which games does lesson 5 carry? Choice: a detective case, marked illustrative. -138 rules out a wrong source and -139 points to invented specifics, so the culprit is "The answers add specifics that their cited pages do not hold". Reason: the plan names a detective case for lesson 5.
- QUIZ-767-6. Question: how many sentences does the -141 finding get? Choice: three, the floor. Reason: a fourth sentence ("the checker leaves a share of calls wrong") stated more than the row, so I cut it.
- QUIZ-767-7. Question: does each lesson keep the table recap? Choice: yes, all three. Reason: the plan names no lineup for lessons 4 to 6.
- QUIZ-768-1. Question: does lesson 7 chain to lesson 8 or link to `how-teams-evaluate-today`? Choice: the Overlap link. Reason: a plan Overlap link wins over the chain (log entry QUIZ-760-3).
- QUIZ-768-2. Question: what does lesson 9 link to? Choice: no `seeLessonId`. Reason: lesson 10, `where-retrieval-effort-pays`, is in QUIZ-769 (log entry QUIZ-753-3).
- QUIZ-768-3. Question: which lineup bins does lesson 9 use? Choice: "The first one did better" and "The first one did not win out". Reason: -76 states no measurable advantage, and the second-side bin would get no card (log entry QUIZ-760-2).
- QUIZ-768-4. Question: in what order do the lesson 7 findings go? Choice: -41, then -105, then -42. Reason: the order goes from a design taken from the research, to what teams do, to when a judgment holds.
- QUIZ-768-5. Question: which words does the -48 myth use? Choice: only its own row's words ("contradicted out of domain and outside English"), with no figure from -27. Reason: brief rule 4. The final short-string read changed "It fails" to these words.
- QUIZ-768-6. Question: does lesson 7 get a predict page? Choice: no. Reason: no lesson 7 claim carries a figure in its claim text.
- QUIZ-768-7. Question: is the build order kept in lesson 8? Choice: yes. Reason: the gap guesser on -28 comes before the finding page that shows 9 to 19.
- QUIZ-769-1. Question: which finding carries the `-51` myth? Choice: the `-33` finding. Reason: the myth denies "including negation", which `-33` states, and it shares sources [54] and [56] with `-33`. It shares only [57] with `-34`.
- QUIZ-769-2. Question: which finding carries the `-95` myth? Choice: the `-96` finding. Reason: the boundary says "See `-96`", the myth shares [52] and [116] with it, and "better training data removes them" is the direct negation of "fine-tuning closes little of the gap".
- QUIZ-769-3. Question: can lesson 10 use a lineup when `-08` states a share of failures, not a winner? Choice: yes. The bin is "The first side counted for more", and `-74` gets "did not win out" (QUIZ-758-1). Reason: each row states a direction for its pair.
- QUIZ-769-4. Question: does `-08` name a model? Choice: only GPT-4o, for the 2025 evaluation. The finding says that the row does not name the models of the legal benchmark or the pipeline study. Reason: the plan list of rows that name no model leaves out `-08`, which is the QUIZ-756-2 miss again.
- QUIZ-769-5. Question: what does lesson 12 link to? Choice: no `seeLessonId`. Reason: lesson 13, `the-index-sets-speed-not-quality`, is in QUIZ-770 (QUIZ-753-3).
- QUIZ-769-6. Question: does the lesson 11 ship-it hold with two findings? Choice: yes. Reason: each finding rules out one option, and the takeaway is the third option.
- QUIZ-770-1. Question: where does each myth go? Choice: `-93` on the `-94` finding, `-97` on `-98`, and `-107` on `-106`. Reason: each myth boundary says "See" for that claim.
- QUIZ-770-2. Question: how many gap guesser rounds does lesson 14 get? Choice: one round, on the 12 points of `-99`. Reason: the claim gives "three places" as a word, not a digit, and one round passes the build (log entry QUIZ-757-2).
- QUIZ-770-3. Question: does the 47 percent of `-129` go in? Choice: no. Reason: the boundary does not name the parser that the structure-aware parser beat (brief rule 5).
- QUIZ-770-4. Question: what does lesson 14 link to at the end of its group? Choice: lesson 15. Reason: the `llm_fundamentals` chain links across a group boundary.
- QUIZ-770-5. Question: what does lesson 15 link to? Choice: no `seeLessonId`. Reason: lesson 16 is in QUIZ-771 (log entry QUIZ-753-3).
- QUIZ-770-6. Question: do the lessons keep the table recap? Choice: yes, for all three. Reason: the plan names no lineup for lessons 13 to 15.
- QUIZ-770-7. Question: which short strings failed the read before the commit? Choice: I changed four.
- QUIZ-771-1. Question: which commit line? Choice: `! C Add the chunk size and chunk structure lessons`, in the shape of batch 1 (971a86ca). Reason: the QUIZ-771 ticket in `docs/backlog/` has no `**Commit:**` line.
- QUIZ-771-2. Question: how can the lineup of lesson 16 bin -35, a row with two directions? Choice: a third bin, "No size was best". Reason: the first clause of the row is "No chunk size is best".
- QUIZ-771-3. Question: where does the 17.9 percent chunk-boundary figure of -35 go? Choice: in the aside of its finding. Reason: it is a figure from the boundary that the paragraph reads whole without.
- QUIZ-771-4. Question: -35 ties small chunks to precision, and -64 ties single propositions to recall. Does the lesson show a contradiction? Choice: an aside on the -64 finding says that the two rows measure different setups. Reason: a reader can see the two findings as opposite results.
- QUIZ-771-5. Question: with four "first one did better" pairs, the second bin of lesson 18 has no card. Choice: flip the labels of -59 and -133 to the form "B, against A". Reason: the build fails a bin with no card, and the flipped label states the same direction.
- QUIZ-771-6. Question: what does lesson 18 link to? Choice: no `seeLessonId`. Reason: `is-semantic-chunking-worth-it` is in QUIZ-772 (log entry QUIZ-753-3).
- QUIZ-771-7. Question: does lesson 17 keep a table recap? Choice: yes. Reason: the plan picks a detective, and -65 states no direction between two chunkings (QUIZ-757-1).
- QUIZ-771-8. Question: which model goes in the -56 badge? Choice: no model, only "Chunking alone, 2025 and 2026 studies". Reason: the row names Gemini 1.0 Pro only for the clinical figure (log entry 195).
- QUIZ-772-1. Question: what bins can a lineup for lesson 19 have, when all three rows say that the costlier method did not win? Choice: the bins "It matched or beat the second" and "No consistent gain for its cost". The -55 card takes its first clause, with structure-based splitting as the first side. Reason: the build fails a bin with no card, and each bin is a phrase of its row.
- QUIZ-772-2. Question: -63's first clause, "a measurable failure", states no direction. Which clause takes its lineup card? Choice: the second clause. The card compares a hit expanded to its neighboring chunks against the hit alone, with the bin "did better". Reason: the first clause has no pair to sort.
- QUIZ-772-3. Question: can -136 take a gap guesser round, as the plan says? Choice: no. -14 has the only round. Reason: the check compares `String(2500)` with the claim text, and the text writes "2,500", so the round fails. Please update the plan games column for lesson 21 to "Gap (-14), Ship".
- QUIZ-772-4. Question: does lesson 20 link to anything? Choice: it links to `more-passages-then-worse-answers`, the first lesson of the next group. Reason: lesson 20 is the last lesson of its group.
- QUIZ-772-5. Question: what does lesson 21 link to? Choice: no `seeLessonId`. Reason: lesson 22 is in QUIZ-773, so that batch adds the link (log entry QUIZ-753-3).
- QUIZ-772-6. Question: does lesson 21 keep the table recap? Choice: yes. Reason: the plan names no lineup for lesson 21.
- QUIZ-773-1. Question: where does the -80 figure go? Choice: the "over 60 percent" goes to the row, and the GPT-4o expert evaluation keeps its own 22 percent. Reason: the boundary lists two 2025 studies and does not say which study gave 60 percent (brief rule 3).
- QUIZ-773-2. Question: lineup or table for lesson 23? Choice: a lineup with the bins "The leaner side did better" and "The leaner side matched or beat it". Reason: the first clause of -77 has no second side, so its card takes the pair that its boundary measures, the pruning step (QUIZ-759-1).
- QUIZ-773-3. Question: which finding carries -109? Choice: the -77 finding. Reason: the boundary of -109 says "See `-77`".
- QUIZ-773-4. Question: what does lesson 24 link to? Choice: no `seeLessonId`. Reason: lesson 25, `duplicates-and-diversity`, is in QUIZ-774, so the conductor adds the link. Lesson 22 links to 23, and 23 links to 24.
- QUIZ-773-5. Question: does each lesson carry a ship-it? Choice: yes, all three. Reason: each finding rules out one option.
- QUIZ-774-1. Question: which finding order does lesson 25 use? Choice: `-125`, then `-127` (remove exact copies), then `-126` (diversify only on redundant pools). Reason: build order goes from the smallest fix to the limit of a fix.
- QUIZ-774-2. Question: `-125` (diverse genres helped) and `-126` (diversifying harmed clean pools) can read as a contradiction. Choice: an aside on the `-126` finding says that the two rows measure different setups. Reason: QUIZ-754-3.
- QUIZ-774-3. Question: can lesson 27 keep the plan's lineup, when `-86` states no direction ("mask or exaggerate")? Choice: yes, with three bins that the rows state: "The middle lost out", "Less of the effect remained" and "The effect can be masked or exaggerated". `-16` and `-119` share the second bin. Reason: each bin quotes its row, and one card goes to each finding (QUIZ-760-5 allows three bins).
- QUIZ-774-4. Question: what does the takeaway of lesson 27 say about placement? Choice: "move the key passages away from the middle", not "put them at the start or end". Reason: by `-16`, only a bias toward the end remains past half the window.
- QUIZ-774-5. Question: does the `-16` count of five commercial and six open models go to the whole row? Choice: no, I gave it to "one of them", and the badge reads "2024 and 2025 models". Reason: the boundary has two sources and puts the count on one study (log entries 188 and 195).
- QUIZ-775-1. Question: what does lesson 30 link to? Choice: `sampling-many-chains`. Reason: the plan Overlap link wins over the chain to lesson 31, which is in another batch.
- QUIZ-775-2. Question: how does the -43 gap guesser use the pair "up to 15 and 24 points"? Choice: one round on the larger gain, 24 points. The question and the reveal do not say which fix gave which figure. Reason: the boundary does not map either figure to a method (brief rule 5).
- QUIZ-775-3. Question: which model goes with the -18 finding? Choice: GPT-4o only with the 99.3 to 69.7 figure, and the badge and table say "2024 and 2025 benchmarks". Reason: the row names GPT-4o only for its figure, and it does not say which of the two benchmarks gave that figure.
- QUIZ-775-4. Question: does a myth hold figures from another row? Choice: no. The -45 and -50 myths use only their own boundary words. The -45 framing leaves out "128K", because that figure is in the -17 row. Reason: brief rule 4.
- QUIZ-775-5. Question: where does "reciting the evidence recovered up to 4 percent" from -19 go? Choice: in the aside of the -19 finding. Reason: the paragraph reads whole without it.
- QUIZ-775-6. Question: is "up to 24" a fair answer for the gap guesser? Choice: yes. Reason: 24 is the larger of the two figures in the claim text, and the build accepts it.
- QUIZ-776-1. Question: does lesson 31 take a lineup or a table? Choice: a lineup with three bins ("The first one did better", "The second one did better", "Neither won in general"). Reason: each row states a direction or no general winner. The -23 card is written "Retrieval, against long context", so that each bin holds a card.
- QUIZ-776-2. Question: what does lesson 32 link to? Choice: `what-agent-memory-keeps`, and lesson 31 links to `what-long-context-costs`. Reason: the plan Overlap link wins over the chain, and lesson 32 closes its group.
- QUIZ-776-3. Question: what does lesson 33 link to? Choice: no `seeLessonId`. Reason: lesson 34 is in QUIZ-777, so the conductor adds the link (log entry QUIZ-753-3).
- QUIZ-776-4. Question: lesson 32 has no figure in a claim text, so which games does it take? Choice: the plan Detective and Ship, with a detective that uses -115 and -114 as clues. Reason: the figures of -114 and -115 are in the boundary only.
- QUIZ-776-5. Question: -90 and -103 share the 1.1B and text-davinci-003 study, so where does it go? Choice: each finding gives that study as its own row states it. -90 adds "in Java", and -103 has the static-analysis guidance. Reason: a result goes to the row that gives it.
- QUIZ-776-6. Question: does each check state the year? Choice: yes, after the second read. Reason: brief rule 1. This met the 20-word statement limit, so three checks dropped the model or the bug count and kept the year and "one study".
- QUIZ-777-1. Question: which finding of lesson 35 carries the `-112` myth? Choice: `-88`. Reason: the boundary of `-112` names `-88` and `-89`, and both share a source with it. The myth is the direct negation of `-88`, which is that similar code adds noise (log entry 98).
- QUIZ-777-2. Question: which lineup bins fit lesson 35? Choice: "The first one did better" and "The second one did better" (QUIZ-754-2). The `-88` card is "Retrieved similar code, against in-file context and API information" and goes in the second bin. The `-40` card names its measure first: "Cost-effectiveness: file-level dependencies, against retrieval augmentation". Reason: without the `-88` card in the second bin, all four cards go in one bin, and the check fails a bin with no card. The `-40` row gives a direction only for cost-effectiveness.
- QUIZ-777-3. Question: does the `-124` result go to both of its studies? Choice: no. The beat over similar code and the 22.72 percent go to the first 2025 study, and the second study gets only "similar code added noise", in the finding, the lineup card and the alt text. Reason: brief rule 2.
- QUIZ-777-4. Question: how does `-101` name its models? Choice: GPT-5 goes only with the 37.57 percent figure, and the general finding says "frontier models". The text says that the row does not name the seven models (log entry 195).
- QUIZ-777-5. Question: what does lesson 35 link to? Choice: `apis-your-project-does-not-have`, not lesson 36. Reason: an Overlap link in the plan wins over the chain.
- QUIZ-778-1. Question: which lesson gets the `-52` myth finding? Choice: the `-37` finding. Reason: the `-52` boundary says "See `-37`", and the two rows share source [64]. The myth uses only words from its own row and carries no figure from `-37`.
- QUIZ-778-2. Question: which games for lesson 37? Choice: a detective case and a ship-it, with no gap guesser. Reason: none of the four claim texts holds a number, and the `-123` figures are only in its boundary.
- QUIZ-778-3. Question: which `seeLessonId` goes on lesson 37? Choice: `code-for-an-old-api`, from the plan Overlap list. Reason: lesson 37 is the last lesson of the area, so the chain has no next lesson.
- QUIZ-778-4. Question: which study gets the `-121` result? Choice: the finding says "The row rests on two 2026 studies" and names no model. Reason: the boundary does not say which study compared example code with descriptions and parameter lists.
- QUIZ-778-5. Question: how to give the `-120` gains? Choice: "Across the three studies, the gains ranged from 52 percent ... to 83 to 220 percent". Reason: the headline figure belongs to the row, and the boundary does not tie each value to a study.
- E54-1. Question: which links between batches does the close add? Choice: nine `seeLessonId` links, from the last lesson of each batch to the next lesson in plan order (commit `68ca9aea`). Reason: each batch could link only inside its own slot (log entry QUIZ-753-3). All 37 lessons now carry a link.

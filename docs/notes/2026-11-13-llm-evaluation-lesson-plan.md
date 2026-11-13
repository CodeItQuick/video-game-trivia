# Evaluating LLM Output lesson plan

Written on 2026-11-13, after E51. The plan puts every Evaluating LLM Output
claim that keys a question and has no lesson into one lesson. It copies the
shape of `docs/notes/2026-11-08-prompting-lesson-plan.md`. No ticket carries
the batches yet.

## The measure

`claims-without-lesson.mjs llm_evaluation` listed **108 claims** with no
lesson. Evaluating LLM Output has no lesson yet.

**Three claims stay out.**

- `-20` and `-22` are on the repeatability seam. `llm-evaluation-categories.ts`
  says that they duplicate `llm_fundamentals-08` and `-57` under ADR 0003. They
  keep their questions and key no new one. A lesson on either one can teach a
  claim that a later ticket retires from this ledger.
- `-98` grades the same finding as `prompting-164` and `-167`. Its boundary
  cites the GPT-4o missing-imports regression that `prompting-167` states. The
  lesson `a-model-upgrade-breaks-prompts` already teaches both. A second lesson
  gives two routes to one finding, so the user decides which ledger keeps it.

The other two seams in the categories file take no claim from this list. No
listed claim grades a single-prompt score as a prompting effect, an agent
benchmark, or the adequacy of the tests inside a code benchmark. `-31`, `-89`
and `-93` use code benchmarks, but each one grades contamination or rewritten
items, not test adequacy.

That leaves **105 claims in 24 lessons**, about 4.4 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the six categories, in the order of
`llm-evaluation-categories.ts`. The number gives the reading order inside each
group, so `groups.ts` takes the lessons in table order. A folklore claim goes
in as a myth only if its boundary contradicts the lesson claims directly. Each
batch reads every row again before it writes, and it can move a claim to
another lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value must be in the claim text, not the boundary. "Roulette"
needs two values. "Ship" is a ship-it with `hook: true`.

| # | Category | Lesson | Claims | Myth | Games |
|---|---|---|---|---|---|
| 1 | Judge Bias & Mitigation | Order, template and baseline | -04, -65, -64, -85 | | Gap (-85), Ship |
| 2 | Judge Bias & Mitigation | Surface over substance | -06, -07, -08, -82, -84 | -83 | Gap (-06), lineup (-07), Ship |
| 3 | Judge Bias & Mitigation | What a judge knows about the author | -05, -66, -67 | | Ship, detective |
| 4 | Judge Bias & Mitigation | Fixes for judge bias | -13, -14, -19, -68, -69 | -47 | Roulette (-14), Ship |
| 5 | Judge Validation | A judge or an overlap metric | -15, -106, -107, -108 | -110 | Roulette (-15), Ship |
| 6 | Judge Validation | A judge against human labels | -02, -03, -125, -17, -16 | -43 | Gap (-03, -125), Ship |
| 7 | Judge Validation | Can a judge grade correctness | -09, -10, -11, -12, -105 | -46 | Gap (-10, -105), Ship |
| 8 | Judge Validation | When judges agree with each other | -70, -78, -81, -126, -63 | -79 | Gap (-78, -81), Ship |
| 9 | Repeatability | Same input, different result | -21, -23, -80, -50 | | Gap (-21, -23, -80, -50), Ship |
| 10 | Repeatability | What a pass rate counts | -24, -25, -52, -114, -115 | -48 | Gap (-24), Ship |
| 11 | Repeatability | How to rank close models | -49, -51, -53, -113 | -96 | Gap (-49), Ship |
| 12 | Repeatability | The model changes under its name | -54, -99 | -100 | Ship, detective |
| 13 | Benchmark Contamination | How test items leak into training | -26, -29, -93, -116, -119 | -44 | Ship, lineup or detective |
| 14 | Benchmark Contamination | What contamination does to a score | -27, -28, -92 | | Gap (-28), roulette (-27, illustrative), Ship |
| 15 | Benchmark Contamination | How to detect a leak in a trained model | -30, -86, -87, -117, -118 | -88 | Gap (-30), Ship |
| 16 | Benchmark Contamination | Fresh and rewritten test items | -31, -89, -90, -91, -120 | | Gap (-31), Ship |
| 17 | Benchmark Validity | What a benchmark measures | -56, -37, -36, -57 | -45 | Ship, lineup |
| 18 | Benchmark Validity | What a reported gap says | -34, -35, -121, -122 | | Gap (-34, -35), Ship |
| 19 | Benchmark Validity | Errors in the answer key | -101, -102, -103, -104 | | Gap (-101), Ship |
| 20 | Benchmark Validity | Arena leaderboards | -58, -59, -60, -61, -62 | -94 | Gap (-58, -59), Ship |
| 21 | Building Eval Sets | How teams evaluate today | -38, -39, -40, -109, -123 | | Gap (-40, -109), Ship |
| 22 | Building Eval Sets | Criteria and reference labels | -74, -111, -124, -127, -128 | -97 | Gap (-127), Ship |
| 23 | Building Eval Sets | Where the items come from | -75, -76, -77, -73, -41 | -95 | Gap (-73), Ship |
| 24 | Building Eval Sets | How many items, and how sure | -33, -55, -72, -112 | | Gap (-55), Ship |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options.

**Four lessons have no guess game.** Lessons 3, 12, 13 and 17 have no number
in a claim text, so they get no gap guesser and no sourced roulette. Each one
takes a ship-it and a detective case or a lineup, and the hook is its only
question before the findings.

**Two folklore rows get no lesson.** `-42` is on the repeatability seam, so it
stays out with `-20` and `-22`. It contradicts `-21` directly, so lesson 9 can
take it if the seam rows return. `-129` contradicts `-128`, but lesson 22
holds `-97` against `-74`, and the schema holds one myth a lesson.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with a model grader, what
skews it and how far it agrees with people. Then it asks whether a result
repeats, whether the model saw the test, and what a benchmark says. It closes
with an eval set of your own.

Inside each group, the first lesson is the case that a developer meets first:

- Judge Bias & Mitigation opens with position bias, the bias that a pairwise
  judge shows first, and closes with the fixes.
- Judge Validation opens with the choice between a judge and BLEU or ROUGE,
  because that choice comes before any check of the judge.
- Repeatability opens with one input and two results, then asks what a pass
  rate counts, how to rank close models, and what a silent update does.
- Benchmark Contamination follows a leak from the training data to the score,
  then to detection, then to fresh items.
- Benchmark Validity moves from what a benchmark measures to a reported gap,
  the answer key, and then arena leaderboards.
- Building Eval Sets moves from current practice to criteria, items and size.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.

| Batch | Lessons |
|---|---|
| 1 | 1 Order, template and baseline, 2 Surface over substance, 3 What a judge knows about the author |
| 2 | 4 Fixes for judge bias, 5 A judge or an overlap metric, 6 A judge against human labels |
| 3 | 7 Can a judge grade correctness, 8 When judges agree with each other, 9 Same input, different result |
| 4 | 10 What a pass rate counts, 11 How to rank close models, 12 The model changes under its name |
| 5 | 13 How test items leak into training, 14 What contamination does to a score, 15 How to detect a leak in a trained model |
| 6 | 16 Fresh and rewritten test items, 17 What a benchmark measures, 18 What a reported gap says |
| 7 | 19 Errors in the answer key, 20 Arena leaderboards, 21 How teams evaluate today |
| 8 | 22 Criteria and reference labels, 23 Where the items come from, 24 How many items, and how sure |

**Batch 1 opens a new area file.** It does this setup work:

1. Add `domain/src/lessons/llm_evaluation.ts`, with `area: 'llm_evaluation'` on
   each lesson.
2. Import the lessons in `domain/src/lessons/index.ts`, and add them to
   `allLessons`.
3. Add an `llm_evaluation` entry to `lessonGroups` in `groups.ts`. Build it
   from `LLM_EVALUATION_CATEGORIES`, with a typed helper like `agenticGroup`.
   Add the plan path to the header comment.
4. Add the branch to the per-area count in `server/tests/role-track.test.js`,
   with the literal 3. Each later batch raises it by three.
5. Update the count literals in `domain/tests/lessons.test.ts` and
   `server/tests/lessons.test.js`, as step 7 of the skill says.

The branch already exists: `role-track.ts` declares
`branch('llm-evaluation', 'Evaluating LLM Output', ...)`. The built
`areaOf('llm-evaluation')` gives `llm_evaluation`, so the branch lists the
lessons with no change to the track.

## Overlap with the lessons of other areas

No lesson in `prompting.ts` or `agentic_coding.ts` cites an `llm_evaluation`
claim. Five lessons share a subject, so each related lesson names them in its
boss fight with `seeLessonId`.

- Lesson 12 and `a-model-upgrade-breaks-prompts`. `-54` grades a stale score,
  and `prompting-166` grades a prompt that gets worse.
- Lesson 18 and `what-sensitivity-does-to-a-score`. `-35` grades answer-choice
  order and scoring method, which the ledger header keeps out of `prompting`.
- Lesson 11 and `sampling-many-chains`. `-51` scores several generations to
  measure a model, and `prompting-08` samples chains to answer a question.
- Lesson 7 and `how-agents-game-their-verifier`. `-12` optimizes a policy
  against a judge, and `agentic_coding-42` grades agents that edit their tests.
- Lessons 13 to 16 and `what-a-benchmark-score-hides`. `agentic_coding-112`
  grades memory of SWE-bench repositories, which is contamination of an agent
  benchmark.

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Some rows name no model generation.** The ledger requires one, but these
  rows name only a year or a count of models: `-33`, `-36`, `-37`, `-38`,
  `-39`, `-56`, `-62`, `-74`, `-75`, `-109`, `-113`, `-117`, `-118`, `-121`,
  `-123` and `-124`. Most are audits of practice, not of a model. Each sentence
  keeps the year of its row and names no model that the row does not name.
- **Three lessons are thin.** Lesson 12 holds two claims, and lessons 3 and 14
  hold three. If the user returns `-98` to this area, lesson 12 takes it. A
  batch can also merge lesson 12 into lesson 9.
- **Some claims fit two lessons.** A batch can move each one:
  - `-12` keys two Judge Validation questions and one Judge Bias question.
  - `-16`, `-23` and `-80` grade repeated judge runs. They fit lesson 6, 8 or 9.
  - `-19` and `-68` fit lesson 4 or lesson 9.
  - `-81` fits lesson 8 or lesson 10, beside `-52`.
  - `-29` and `-119` fit lesson 13 or lesson 15.
  - `-63` fits lesson 8 or lesson 20.
  - `-73` and `-41` fit lesson 23 or lesson 24.
- **A gap guesser value can sit in the boundary only.** `-65`, `-08` and `-75`
  carry their figures in the boundary, so the table lists no gap guesser for
  them. A roulette on such a value is `illustrative: true`.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not.

## Decisions for the user

1. Which ledger keeps the finding of `-98`, `prompting-164` and `-167`. Until
   then, `-98` stays out.
2. Whether the seam rows `-20`, `-22` and `-42` stay out of the lessons for
   good, or return when a ticket settles the seam with `llm_fundamentals`.

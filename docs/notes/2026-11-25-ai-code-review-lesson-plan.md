# Reviewing AI-Generated Code lesson plan

Written on 2026-11-25, for E59. The plan puts every Reviewing AI-Generated
Code claim that keys a question and has no lesson into one lesson. It copies
the shape of `docs/notes/2026-11-24-ai-workflow-lesson-plan.md`. The batches
run from QUIZ-844 to QUIZ-855. QUIZ-856 records the stale counts.

## The measure

`claims-without-lesson.mjs ai_code_review` lists **97 claims** with no lesson.
Reviewing AI-Generated Code has no lesson yet. No lesson of another area names
an `ai_code_review` claim, by a search of `domain/src/lessons/` on 2026-11-25.

The ledger `docs/research/practice/ai_code_review.md` holds 118 rows: 9 strong,
88 moderate, 13 folklore, 7 contested and 1 retired. **Twenty-one rows are out
before the list.** No lesson in this plan uses them as a finding:

- The seven contested rows `-28`, `-37`, `-42`, `-56`, `-65`, `-77` and `-89`.
  A myth must be folklore, so a contested row cannot be the myth of a lesson.
  `-42`, `-77` and `-89` key distractors. The other four key no question.
- The retired row `-24`. QUIZ-493 gave its finding to `ai_workflow-08` under
  ADR 0003. It keys no question.
- The thirteen folklore rows. Each one keys a distractor, so each one is the
  myth of one lesson, below. The script lists no folklore row.

All 97 listed claims go into a lesson. That gives **97 claims in 35 lessons**,
about 2.8 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the six categories, in the order of
`ai-code-review-categories.ts`. Each claim sits in the group of the questions
that it keys. A read of the four banks on 2026-11-25 found that each keyable
claim keys questions of one category only. The number gives the reading order,
so `groups.ts` takes the lessons in table order. A folklore claim goes in as a
myth only if its boundary contradicts the lesson claims directly. Each batch
reads every row again before it writes, and it can move a claim to another
lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value is in the claim text, by a read on 2026-11-25. "Ship"
is a ship-it with `hook: true`. "Lineup" is a lineup graphic in `show`.
"Detective" is a detective case. "Boss" is the count of bank questions that
the boss fight picks for the lesson, with the count of distinct keyed
questions in brackets, from the `Questions` column of the ledger. Each
question keys one claim, so the distinct count is the sum of the key
references of the lesson claims. The order column names one of the three page
orders below.

| # | Category | Id | Lesson | Claims | Myth | Games | Order | Boss |
|---|---|---|---|---|---|---|---|---|
| 1 | Generated Code Defects | `recurring-bug-patterns` | Recurring bug patterns | -01, -111 | | Gap (-111), Ship | G | 5 (9) |
| 2 | Generated Code Defects | `invented-and-misused-apis` | Invented and misused APIs | -02, -112, -04 | | Gap (-112), Ship | G | 5 (13) |
| 3 | Generated Code Defects | `wrong-answers-that-run` | Wrong answers that run | -03, -63 | | Gap (-63), Ship | G | 5 (8) |
| 4 | Generated Code Defects | `a-different-defect-profile` | A different defect profile | -05, -06 | | Gap (-06), Ship | G | 5 (8) |
| 5 | Generated Code Defects | `harder-and-wider-tasks` | Harder and wider tasks | -62, -86, -64, -87 | | Gap (-62, -86), Ship | G | 5 (16) |
| 6 | Generated Code Defects | `passing-but-slow` | Passing but slow | -88, -90, -91 | | Gap (-88), Ship | G | 5 (12) |
| 7 | Verification & Tests | `passing-tests-are-not-proof` | Passing tests are not proof | -08, -104 | -39 | Gap (-08), Ship | G | 5 (8) |
| 8 | Verification & Tests | `tests-that-inherit-the-bug` | Tests that inherit the bug | -09, -69, -73 | | Gap (-69), Ship | G | 5 (13) |
| 9 | Verification & Tests | `asking-it-to-check-its-own-code` | Asking it to check its own code | -10, -14, -12 | -40 | Gap (-12), Ship | G | 5 (13) |
| 10 | Verification & Tests | `feedback-that-fixes` | Feedback that fixes | -11, -66, -105 | | Gap (-66), Ship | G | 5 (12) |
| 11 | Verification & Tests | `coverage-is-not-strength` | Coverage is not strength | -67, -70, -72 | -68 | Gap (-67), Ship | G | 5 (13) |
| 12 | Verification & Tests | `generated-tests-that-do-not-run` | Generated tests that do not run | -71, -106 | | Gap (-71, -106), Ship | G | 5 (8) |
| 13 | Human Review | `how-closely-reviewers-look` | How closely reviewers look | -16, -92 | -41 | Detective, Ship | D | 5 (10) |
| 14 | Human Review | `what-sways-a-reviewer` | What sways a reviewer | -17, -18 | | Lineup, Ship | L | 5 (10) |
| 15 | Human Review | `judging-generated-code` | Judging generated code | -19, -93 | | Gap (-19), Ship | G | 5 (9) |
| 16 | Human Review | `reviewing-agent-pull-requests` | Reviewing agent pull requests | -07, -30, -116 | -78 | Gap (-30), Ship | G | 5 (14) |
| 17 | Human Review | `repeat-reviewers-and-ownership` | Repeat reviewers and ownership | -58, -59 | -79 | Detective, Ship | D | 5 (8) |
| 18 | Human Review | `who-stays-accountable` | Who stays accountable | -51, -118, -94, -117 | -80 | Gap (-118, -94), Ship | G | 5 (16) |
| 19 | Trust & Acceptance | `what-acceptance-measures` | What acceptance measures | -21, -107, -108, -22 | -44 | Gap (-107), Ship | G | 5 (14) |
| 20 | Trust & Acceptance | `explanations-and-summaries` | Explanations and summaries | -20, -76, -109 | -43 | Lineup, Ship | L | 5 (13) |
| 21 | Trust & Acceptance | `cheaper-to-check` | Cheaper to check | -23, -82, -74 | -75 | Lineup, Ship | L | 5 (14) |
| 22 | Trust & Acceptance | `when-a-suggestion-gets-used` | When a suggestion gets used | -25, -84, -83 | | Gap (-25, -84), Ship | G | 5 (13) |
| 23 | Trust & Acceptance | `setting-up-the-reviewer` | Setting up the reviewer | -38, -81, -85 | | Lineup, Ship | L | 5 (13) |
| 24 | AI Reviewers | `starting-from-an-ai-review` | Starting from an AI review | -15, -61, -27 | -45 | Gap (-61, -27), Ship | G | 5 (11) |
| 25 | AI Reviewers | `models-judging-code` | Models judging code | -110, -13, -48 | | Lineup, Ship | L | 5 (11) |
| 26 | AI Reviewers | `ai-reviewers-on-real-pull-requests` | AI reviewers on real pull requests | -114, -115 | | Gap (-114, -115), Ship | G | 5 (8) |
| 27 | AI Reviewers | `false-alarms-and-filters` | False alarms and filters | -49, -97, -96 | | Gap (-97, -96), Ship | G | 5 (11) |
| 28 | AI Reviewers | `comments-that-lead-to-change` | Comments that lead to change | -26, -95, -113, -98 | | Gap (-95), Ship | G | 5 (14) |
| 29 | AI Reviewers | `ai-suggestions-against-human-ones` | AI suggestions against human ones | -29, -31, -50 | -46 | Gap (-31), Ship | G | 5 (12) |
| 30 | Pull Request Outcomes | `who-reviews-agent-pull-requests` | Who reviews agent pull requests | -32, -60 | | Detective, Ship | D | 5 (9) |
| 31 | Pull Request Outcomes | `why-agent-pull-requests-merge` | Why agent pull requests merge | -33, -35, -36, -54 | | Lineup, Ship | L | 5 (15) |
| 32 | Pull Request Outcomes | `merged-is-not-correct` | Merged is not correct | -34, -52 | -47 | Gap (-34, -52), Ship | G | 5 (8) |
| 33 | Pull Request Outcomes | `pull-requests-that-stall` | Pull requests that stall | -53, -55, -57 | | Gap (-57), Ship | G | 5 (13) |
| 34 | Pull Request Outcomes | `reverts-and-follow-up-fixes` | Reverts and follow-up fixes | -99, -100, -101 | | Gap (-99, -100), Ship | G | 5 (13) |
| 35 | Pull Request Outcomes | `the-cost-after-merge` | The cost after merge | -102, -103 | | Gap (-103), Ship | G | 5 (8) |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options. If a
lesson fails that test, it follows the no-`shipIt` rule of `writing-a-lesson`.

**Every lesson fills a boss fight.** `bossQuestions` picks up to five
questions, one for each claim before any claim gets a second.
`domain/tests/boss-fight.test.ts` fails a boss fight with fewer than three.
Of the 97 listed claims, 2 key one question, 5 key three, 67 key four and 23
key five. Each lesson keys eight questions or more. The lowest count is 8, for
lessons 3, 4, 7, 12, 17, 26, 32 and 35. The distinct counts of the six groups
are 66, 67, 67, 67, 67 and 66, and they add up to 400, the size of the bank.
Each lesson takes `bossFight`, with `headings.close` set to "Boss fight".

**The page order.** Each lesson sets `order` from its games, as step 4 of
`writing-a-lesson` says:

- G, a lesson with a gap guesser: `['idea', 'gapGuesser', 'findings', 'show',
  'shipIt', 'close', 'sources']`.
- D, a lesson with a detective case: `['idea', 'findings', 'detective',
  'show', 'shipIt', 'close', 'sources']`.
- L, a lesson with a lineup: `['idea', 'findings', 'show', 'shipIt', 'close',
  'sources']`, with the lineup as its `show` graphic.

**The ids are new.** No lesson file in `domain/src/lessons/` uses one of the
35 ids, by a search for `id: '` on 2026-11-25.

**The coverage check.** These 97 ids are in the Claims column above exactly
once:

- Generated Code Defects, 16: `-01` to `-06`, `-62` to `-64`, `-86` to `-88`,
  `-90`, `-91`, `-111` and `-112`.
- Verification & Tests, 16: `-08` to `-12`, `-14`, `-66`, `-67`, `-69` to
  `-73` and `-104` to `-106`.
- Human Review, 15: `-07`, `-16` to `-19`, `-30`, `-51`, `-58`, `-59`, `-92`
  to `-94` and `-116` to `-118`.
- Trust & Acceptance, 16: `-20` to `-23`, `-25`, `-38`, `-74`, `-76`, `-81` to
  `-85` and `-107` to `-109`.
- AI Reviewers, 18: `-13`, `-15`, `-26`, `-27`, `-29`, `-31`, `-48` to `-50`,
  `-61`, `-95` to `-98`, `-110` and `-113` to `-115`.
- Pull Request Outcomes, 16: `-32` to `-36`, `-52` to `-55`, `-57`, `-60`,
  `-99` to `-103`.

**The myths.** The 13 folklore rows are `-39`, `-40`, `-41`, `-43`, `-44`,
`-45`, `-46`, `-47`, `-68`, `-75`, `-78`, `-79` and `-80`. Each one keys one
distractor or more, by its Questions column on 2026-11-25, so the build can
read it as a myth (QUIZ-826). Each one is in the Myth column once, on a lesson
of its own category, beside the claim that its distractors sit beside:

- `-39` distracts `junior.ts#4` and `mid.ts#16`, which key `-08` and `-104`
  (lesson 7).
- `-40` distracts `junior.ts#6` and `mid.ts#4`, which key `-10` and `-14`
  (lesson 9).
- `-68` distracts the five questions that key `-67` (lesson 11).
- `-41` distracts `junior.ts#7` and four more questions that key `-16`
  (lesson 13).
- `-78` distracts `staff.ts#19`, `mid.ts#53`, `junior.ts#72` and
  `senior.ts#91`, which key `-07` (lesson 16). It also distracts questions of
  `-59` and `-102`.
- `-79` distracts the four questions that key `-58` (lesson 17).
- `-80` distracts the four questions that key `-118` (lesson 18).
- `-44` distracts `staff.ts#1` and `staff.ts#20`, which key `-21` and `-107`
  (lesson 19).
- `-43` distracts `mid.ts#8` and `mid.ts#20`, which key `-20` and `-76`
  (lesson 20).
- `-75` distracts the three questions of `-74` that it shares (lesson 21).
- `-45` distracts `mid.ts#5`, `junior.ts#59` and `staff.ts#79`, which key
  `-15` (lesson 24).
- `-46` distracts `senior.ts#7` and `senior.ts#9`, which key `-29` and `-31`
  (lesson 29). Three of its fourteen distractors sit in Human Review.
- `-47` distracts `junior.ts#26` and `senior.ts#44`, which key `-52` and `-34`
  (lesson 32).

No folklore row is left out. Generated Code Defects has no folklore row, so
lessons 1 to 6 have no myth. The ledger Open gaps say why: the belief that AI
code carries fewer defects came back mixed, so `-65` is contested.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with what is wrong in
generated code and how a check finds it. Then it asks how a person reads the
code, and how far trust and acceptance track its quality. It closes with what
an AI reviewer adds, and with what happens to the pull request.

Inside each group, the first lesson is the case that a reviewer meets first:

- Generated Code Defects opens with the recurring bug patterns. Then it shows
  invented and misused APIs, and wrong answers that run. It continues with the
  defect profile, and with harder and wider tasks. It closes with code that
  passes and runs slow.
- Verification & Tests opens with passing tests that prove little. Then it
  shows tests that inherit the bug, and a model that checks its own code. It
  continues with feedback that fixes, and with coverage against strength. It
  closes with generated tests that do not run.
- Human Review opens with how closely reviewers look. Then it shows what
  sways a reviewer, and how well people judge generated code. It continues
  with the review of agent pull requests, and with repeat reviewers. It
  closes with who stays accountable.
- Trust & Acceptance opens with what acceptance measures. Then it shows
  explanations and summaries, and checks that cost less. It continues with
  when a suggestion gets used. It closes with how a review is set up.
- AI Reviewers opens with a review that starts from an AI review. Then it
  shows models that judge code, and AI reviewers on real pull requests. It
  continues with false alarms, and with comments that lead to a change. It
  closes with AI suggestions against human ones.
- Pull Request Outcomes opens with who reviews agent pull requests. Then it
  shows why they merge, and why a merge is not a proof. It continues with
  pull requests that stall, and with reverts and fixes. It closes with the
  cost after merge.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.
Batch 12 holds two lessons. The close of the epic runs after the last batch.

| Batch | Ticket | Title | Lessons |
|---|---|---|---|
| 1 | QUIZ-844 | Open the area, and write the bug pattern, API and wrong answer lessons | 1 Recurring bug patterns, 2 Invented and misused APIs, 3 Wrong answers that run |
| 2 | QUIZ-845 | Write the defect profile, task size and efficiency lessons | 4 A different defect profile, 5 Harder and wider tasks, 6 Passing but slow |
| 3 | QUIZ-846 | Write the test proof, inherited bug and self-check lessons | 7 Passing tests are not proof, 8 Tests that inherit the bug, 9 Asking it to check its own code |
| 4 | QUIZ-847 | Write the feedback, coverage and broken test lessons | 10 Feedback that fixes, 11 Coverage is not strength, 12 Generated tests that do not run |
| 5 | QUIZ-848 | Write the attention, reviewer bias and judgment lessons | 13 How closely reviewers look, 14 What sways a reviewer, 15 Judging generated code |
| 6 | QUIZ-849 | Write the agent review, repeat reviewer and accountability lessons | 16 Reviewing agent pull requests, 17 Repeat reviewers and ownership, 18 Who stays accountable |
| 7 | QUIZ-850 | Write the acceptance, explanation and verification cost lessons | 19 What acceptance measures, 20 Explanations and summaries, 21 Cheaper to check |
| 8 | QUIZ-851 | Write the suggestion use, review setup and AI-first review lessons | 22 When a suggestion gets used, 23 Setting up the reviewer, 24 Starting from an AI review |
| 9 | QUIZ-852 | Write the model judge, real pull request and false alarm lessons | 25 Models judging code, 26 AI reviewers on real pull requests, 27 False alarms and filters |
| 10 | QUIZ-853 | Write the review comment, AI suggestion and reviewer coverage lessons | 28 Comments that lead to change, 29 AI suggestions against human ones, 30 Who reviews agent pull requests |
| 11 | QUIZ-854 | Write the merge, merge proof and stalled pull request lessons | 31 Why agent pull requests merge, 32 Merged is not correct, 33 Pull requests that stall |
| 12 | QUIZ-855 | Write the revert and post-merge cost lessons | 34 Reverts and follow-up fixes, 35 The cost after merge |

**Batch 1 opens the area.** It does this setup work in its own commit, before
any other batch starts (`writing-a-lesson`, step 1, log entry E52-3). The line
numbers come from a read on 2026-11-25:

1. Add `domain/src/lessons/ai_code_review.ts`, with `area: 'ai_code_review'`
   on each lesson, a header that names E59 and this plan, and a marked section
   for each batch (`// ---- QUIZ-NNN: lessons X to Y, <category>. ----`).
2. Import the batch array in `domain/src/lessons/index.ts` (the import block
   near line 31), and spread it into `allLessons` before its closing `];`.
3. Add an `ai_code_review` entry to `lessonGroups` in `groups.ts`. Import
   `AI_CODE_REVIEW_CATEGORIES` and `AICodeReviewCategory` from
   `domain/src/ai_code_review_questions/ai-code-review-categories.ts`, add a
   typed helper and a destructure as the `ai_workflow` entry has (lines 9 and
   61), and add the entry last, after the `ai_workflow` entry (line 409) and
   before `};` (line 456). Add the plan path to the header comment (after line
   25). Each batch adds its lessons to their groups.
4. Add the four `ai_code_review` tier imports and the `lessonBanks` entry in
   `boss-fight.ts` (after lines 36 to 39 and line 63). Without this entry, each
   boss fight of the area finds no question (log entry E52-1).
5. Add `review: counts['ai-code-review']` to the per-area count in
   `server/tests/role-track.test.js` (lines 85 and 86), with the literal 0 in
   the setup commit and 3 after batch 1. Each later batch raises it by the
   size of the batch.
6. Update the literals in `domain/tests/lessons.test.ts`: the ordered id list
   (line 15), an `ai_code_review` row in the group reading-order table (line
   22), and a new per-area block after the `ai_workflow` block (line 179), with
   the ids, the boss counts, the group titles, `areaOf('ai-code-review')` and a
   bank length of 400. Update the frontend snapshot, as step 7 of the skill
   says.

The branch already exists: `role-track.ts:74` declares the `ai-code-review`
branch, and `areaOf('ai-code-review')` gives `ai_code_review`
(`lesson-view.ts:36-38`). So the branch lists the lessons with no change to
the track.

**Batches that open a group.** Lessons 7, 13, 19, 24 and 30 each open a group,
in batches 3, 5, 7, 8 and 10. Each of these batches grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts` (QUIZ-754-1). Batch 1
opens the first group, Generated Code Defects.

**After batch 1.** Batch 1 gets a fresh agent read, and lands on
`more-lessons-available` before any parallel batch branches from it. Each
later batch runs in its own worktree on `quiz-<n>-ai-code-review`. It merges
into `more-lessons-available` as soon as it is done, with a real merge commit,
and the claims script runs after each merge. E56 and E58 found that a new
worktree started from `main`. So each batch checks its base commit before its
first edit.

## The links between lessons

The schema holds one `seeLessonId`. Each lesson links to the next lesson of
its group, under the chain rules of `writing-a-lesson`:

- The last lesson of a group links to the first lesson of the next group:
  6 to 7, 12 to 13, 18 to 19, 23 to 24 and 29 to 30.
- Lesson 9 takes the Overlap link `checking-its-own-work`, below, which wins
  over the chain. So lesson 9 does not link to lesson 10.
- Lesson 15 takes the Overlap link `cannot-read-cannot-check`, below, which
  wins over the chain. So lesson 15 does not link to lesson 16.
- Lesson 35 is the last lesson of the area, and it has no Overlap link. So it
  sets no `seeLessonId`.
- A batch whose next lesson is on another branch leaves the link out, and the
  merge of the next batch adds it (QUIZ-753-3).
- The links do not replace the `seeLessonId` of an older lesson in another
  area (QUIZ-754-4).

## Overlap with the lessons of other areas

The ledger header gives other subjects to other ledgers (ADR 0003). A lesson
states no finding on these subjects:

- **`security`** keeps every claim whose outcome is a vulnerability
  (`security-40`, `-48`, `-68`, `-69`, `-75`, `-135`). `-53` grades the review
  and the merge of security-related pull requests, not a vulnerability.
  `-111` grades robustness and `-112` grades API misuse, not a vulnerability
  count. Lessons 1, 2 and 33 keep to that outcome. `security` has no lessons,
  so a lesson names the subject in `notCovered`, with no link (QUIZ-756-1).
- **`code_quality`** keeps the defect density and complexity of AI-assisted
  work (`code_quality-29`, `-84`, `-104`). Lesson 4 (`-05`, `-06`) grades the
  kind of defect, not how many a team ships per line. `-29` names added
  complexity, and `-101` and `-102` name maintenance after merge. Each lesson
  gives the review or merge finding of its row only. `code_quality` has no
  lessons.
- **`prompting`** keeps the repository quality costs of agents
  (`prompting-26`, `-27`) and test cases in the prompt (`prompting-30`).
  QUIZ-590 settles `prompting-73` to `-76` against `-06` and `-56` here.
  Lessons 4 and 35 state no finding on agent quality costs, and lessons 7 to
  12 state none on tests in the prompt.
- **`ai_workflow`** owns where developer time goes. `-24` here is retired as a
  duplicate of `ai_workflow-08`, which the lesson `where-the-time-goes`
  teaches. This ledger owns suggestion acceptance (`-22`) and pull request
  outcomes (`-33`), so `ai_workflow-31` and `-22` are retired. `ai_workflow-16`
  and `-29` grade trust while authoring, in the lesson
  `trust-in-the-assistant`. Lessons 19 to 23 grade trust as a review decision
  only, and no lesson states a time saving.
- **`llm_fundamentals`**: the ledger Open gaps say that `-10` duplicates
  `llm_fundamentals-32`, which the lesson `checking-its-own-work` teaches.
  Both grade self-correction that works only with outside feedback. Lesson 9
  teaches `-10` for generated code, and takes
  `seeLessonId: 'checking-its-own-work'`.
- **`vibe_coding`**: `-93` grades 32 CS1 students who understood generated
  code on 32.5 percent of tasks. `vibe_coding-22` grades the same 32 students
  and the same figure, and the lesson `cannot-read-cannot-check` teaches it.
  This plan found the pair on 2026-11-25, and the ledgers do not name it.
  Lesson 15 teaches `-93` as a review judgment, and takes
  `seeLessonId: 'cannot-read-cannot-check'`.
- **`software_testing`**: the `-67` boundary says that `software_testing-50`
  grades the same coverage gap for pre-LLM generators. Lesson 11 states no
  finding on pre-LLM tools.

## Rows that name a model

The ledger header says that each claim names the model generation it was
measured on, in the claim or in the boundary. A finding keeps that model and
its year. A claim about Codex in 2022 says nothing certain about a 2026 agent.

These keyable rows name a model version, and the lesson must keep it: `-01`
(Codex, CodeGen and PanGu-Coder), `-02` (StarCoder-7B, Qwen2.5-Coder-7B),
`-04` (Codex, 2022), `-05` (DeepSeek-Coder, Qwen-Coder), `-08` (GPT-4, 2023),
`-10` (GPT-3.5 and GPT-4 in 2023, and Llama 3 and 4, Qwen3 and Gemini 2.5 in
2025), `-11` (GPT-3.5 and GPT-4, 2023), `-50` (ChatGPT-4o), `-61` (fine-tuned Llama models), `-62`
(GPT-3.5), `-66` (GPT-4o), `-71` (GPT-3.5, GPT-4, Mistral 7B, Mixtral 8x7B),
`-76` (GPT-4 and GPT-5.2), `-86` (GPT-4 and GPT-5), `-87` (CodeGPT, CodeT5,
CodeLlama), `-88` (GPT-4, Qwen3), `-104` and `-105` (Claude Opus 4.8), `-110`
(GPT-4o, Gemini 2.0 Flash), `-112` (GPT-4) and `-115` (Claude Sonnet 4.6 and
GPT-5.4 mini).

Most other rows name a product, an agent, a count of models or an era, with a
year: for example Copilot in 2022 (`-16`) or 2023 (`-21`), "2025 agents" on
the AIDev dataset (`-07`, `-29` to `-36`, `-52` to `-60`, `-94`, `-99` to
`-103`, `-116` to `-118`), "several 2025 models" (`-13`) or "eight frontier
models" (`-114`). A product such as Copilot, Claude Code or RevMate is not a
model (QUIZ-757-3). Such a finding gives the product and the year, and says
that the row does not name the model.

These rows name no tool and no model, only a year, a count or a population:
`-17`, `-18`, `-19`, `-20`, `-38`, `-51`, `-81`, `-82`, `-83`, `-85`, `-98`,
`-108`, `-109` and `-113`. Each batch reads its rows again, because E53 found
that one read missed about 20 rows (QUIZ-756-2).

If a row names a model only for its figure, the model goes with the figure and
not with the general finding (log entry 195). If a row names a model but no
year, the finding gives the year that its source was published (log entry
304).

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **A lesson drops the model generation of its claim.** The ledger header
  requires a model on each claim. Several rows set an old model against a new
  one: `-76` gives GPT-4 at 49.3 percent and GPT-5.2 at 85.3 percent, and
  `-86` gives GPT-4 and GPT-5. A lesson keeps each figure with its model, and
  never applies a 2022 or 2023 result to a current tool.
- **Student studies are not professional studies.** A lesson sentence never
  applies such a finding to professional reviewers. `-93` measures CS1
  students and beginners, and its boundary says "Students, not professional
  reviewers". `-108` measures students. `-38`, `-81`, `-82` and `-85` measure
  non-code tasks (annotation, decision, maze and prediction tasks), and their
  boundaries say so. `-17` takes its systematic review from outside software.
- **Contested and retired rows are in no lesson.** `-28`, `-37`, `-42`, `-56`,
  `-65`, `-77` and `-89` are contested, and `-24` is retired. The build refuses
  a retired claim, and a contested row is not folklore, so none of them can be
  a finding or a myth. `-42`, `-77` and `-89` key distractors beside lessons
  14, 25 and 6, and `-28`, `-37`, `-56` and `-65` bear on lessons 24, 14, 34
  and 4. A lesson that needs such a subject names it in `notCovered` and
  states no direction.
- **The overlap under ADR 0003.** See the section above. The ledger header
  gives the vulnerability outcome to `security`, defect density to
  `code_quality`, agent quality costs and tests in the prompt to `prompting`,
  and developer time to `ai_workflow`. A boundary that names one of these
  keeps it out of the lesson.
- **`-10` duplicates `llm_fundamentals-32`.** The lesson
  `checking-its-own-work` teaches `llm_fundamentals-32`. Lesson 9 teaches `-10`
  for generated code, links to that lesson, and does not repeat its figures.
  The Open gaps say that the coordinator settles the pair. This plan files no
  ticket, because two areas can each teach their own claim.
- **`-93` duplicates `vibe_coding-22`.** Both rows grade the same 32 CS1
  students and the same 32.5 percent. Lesson 15 links to
  `cannot-read-cannot-check`. The stale-count ticket QUIZ-856 also records
  this pair, because no ledger names it.
- **`-24` is retired, and `ai_workflow-08` replaced it.** The lesson
  `where-the-time-goes` teaches `ai_workflow-08`. No lesson here states that
  review takes more of a developer's time. `junior.ts#9`, the old question of
  `-24`, now keys `-92` (lesson 13).
- **Two claims are thin.** `-22` and `-33` each key one question. Lesson 19
  holds `-22` with three claims that key 13 more, and lesson 31 holds `-33`
  with three claims that key 14 more. `bossQuestions` picks one question for
  each claim first, so each thin claim gets its one question.
- **Three counts in the ledger Open gaps are stale.** They say "the 98
  keyable claims", "Twenty-two claims carry the ceiling of five" and "Human
  Review 16". The rows give 97 keyable claims, 23 claims at five keys and 15
  Human Review claims. The cause is the same in each case: QUIZ-493 retired
  `-24`, and it rewrote `junior.ts#9` to key `-92`, so `-92` reached five keys.
  The research log pass 9 says "40 of 40 questions" and "62 keyable claims
  uncovered", which is history with a date of its own. No lesson repeats a
  stale count. QUIZ-856 records them, because filing is not fixing.
- **Some claims fit two lessons.** A batch can move each one:
  - `-04` fits lesson 2 or lesson 1. It grades a familiar wrong line, which is
    a recurring pattern and not an API.
  - `-63` fits lesson 3 or lesson 5. Its sample is ChatGPT on LeetCode tasks,
    which `-62` also grades.
  - `-108` fits lesson 19 or lesson 22. It grades fast acceptance and
    critical engagement.
  - `-83` fits lesson 22 or lesson 20. It grades AI comments on a suggestion,
    which raise adoption.
  - `-49` fits lesson 27 or lesson 26. It grades false alarms on real projects.
  - `-60` fits lesson 30 or lesson 33. It grades review load under a mandate.
  - `-54` fits lesson 31 or lesson 33. It grades merge prediction and review
    effort.
- **Rows point in opposite directions.** `-01` and `-111` find recurring
  defects, and `-65`, which finds fewer defects, is contested. `-96` and `-97`
  find high precision in industrial filters, and `-49` and `-114` find many
  false alarms and few issues found. `-23` and `-82` find that explanations
  help only when they cut the cost of a check, and `-20` finds no benefit.
  Each lineup with such rows takes bins that each row states (QUIZ-758-1).
- **A gap guesser value can sit in the boundary only.** `-08` gives 28.9 in
  the claim, but 18 to 23 percent sit in the boundary. `-58` (30.1 and 36.8
  percent), `-76` (49.3, 17.3 and 85.3 percent), `-110` (68.5 and 63.9
  percent) and `-69` (100 to 66 percent) carry figures in the boundary. The
  table lists no gap guesser round on those figures.
- **The myth column is a read of the Questions column.** Each myth needs a
  boundary that contradicts the lesson claims directly, and a batch drops a
  myth that does not. `-39` shares [11] and [13] with `-08`, and [14] and [15] with `-09`.
  `-41` shares [25] and [26] with `-16`. `-79` shares [79] with `-58`. `-75`
  shares [91] with `-74`. `-46` shares [46] and [48] with `-29` and `-31`.
- **QUIZ-810 is open.** `lesson-check.test.ts` can pass its 5 second timeout
  under the load of parallel batches. A batch reruns it with
  `--testTimeout=60000` and logs the rerun. It does not change the test.

## The verification

A node script read this note and the ledger on 2026-11-25. Each of the 97
keyable ids is in the Claims column exactly once. Each of the 13 folklore ids
is in the Myth column exactly once. No contested or retired id is in either
column. Each lesson keys 8 questions or more, against the floor of 5. The
lesson count is 35, and each Boss bracket equals the key sum of its row.
Result: `lessons 35, keyable 97, folklore 13, min keys 8` and `PASS`.

## Decisions for the user

None. Every listed claim has a lesson, and every folklore row is a myth. Two
claims duplicate a claim of another area, `-10` and `-93`. Each one stays in
this plan, because the build checks for one lesson a claim inside one area
only.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-844-1. How many groups does the area opening add to `groups.ts`? All
  six, in the categories order, five of them empty. The dispatch brief asked
  for six, and an empty group lists no row. So the group-title literal is
  whole now, and the later batches add ids only, not titles.
- QUIZ-844-2. Which figure of `-111` takes the gap guesser? 35.2 percent, the
  single value in the claim. "Over 90 percent" is a lower bound of a subset,
  so it stays in the finding text.
- QUIZ-844-3. Does `-111` give its figures to one study? No. The boundary lists
  three samples, so the lesson gives the figures to the row and says that the
  row does not name the models.
- QUIZ-844-4. How does the lesson name Copilot in `-02`? As "the Copilot
  product", because a product is not a model (QUIZ-757-3).
- QUIZ-844-5. Does `-02` keep the 2022 era of its hallucinated-object source?
  No. The `-02` boundary names that source by number only, and its models are
  in the `-01` boundary. The lesson says "an earlier study".
- QUIZ-844-6. `-63` takes two gap rounds, 1,082 and 177, on a slider in
  programs, not in percent, because the claim gives counts.
- QUIZ-844-7. `wrong-answers-that-run` sets no `seeLessonId`. Its next
  lesson, `a-different-defect-profile`, is in QUIZ-845, and that merge adds
  the link (QUIZ-753-3).
- QUIZ-845-1. Which figure of `-06` takes the gap guesser? 22.7 percent, the
  single value in the claim. "More than 15 percent" is a lower bound, so it
  stays in the finding text.
- QUIZ-845-2. How does the lesson name the five assistants of `-06`? It says
  that the row does not name the assistants or their models, because the
  boundary only counts them.
- QUIZ-845-3. Which figures of lesson 5 take the gap guesser? 43.4 percent of
  `-62` (hard problems) and 20.73 percent of `-86` (GPT-4 on EvoCodeBench).
  89.3 percent goes in the reveal. The `-86` boundary does not map its three
  figures to its three sources, so the finding lists the sources without a
  year for each figure, and the GPT-4 round gives no year.
- QUIZ-845-4. `-87` does not map its 500 annotated failures to one source. The
  check and the badge give the row years, 2024 to 2026, not one study.
- QUIZ-845-5. `-88` takes two gap rounds: 3.12 times, on a slider from 0 to 10
  in times, and about 62 percent, with "about" kept in the question and the
  reveal. The most efficient model is not named in the row.
- QUIZ-845-6. The contested rows `-65` (lesson 4) and `-89` (lesson 6) go in
  `notCovered` as contested, with no direction.
- QUIZ-845-7. Each of the three lessons keeps its ship-it: each finding rules
  out one option, and the takeaway answers every finding.
- QUIZ-845-8. `passing-but-slow` sets no `seeLessonId`. Its next lesson,
  `passing-tests-are-not-proof`, is in QUIZ-846, and that merge adds the link
  (QUIZ-753-3).
- QUIZ-846-1. Which finding of `passing-tests-are-not-proof` carries the
  myth `-39`? `-08`. The myth boundary states its benchmark and property test
  results, and it shares [11] and [13] with `-08`.
- QUIZ-846-2. Which figure of `-08` takes the gap guesser? 28.9 percent, the
  single value in the claim, as an upper bound ("up to"). The 18 to 23 percent
  of the boundary stays in the finding text, with StarCoder and CodeLlama.
- QUIZ-846-3. The `-69` round takes "over 99 percent" as 99, with "over" kept
  in the question and the reveal (QUIZ-755-2). The 100 to 66 percent pass
  rates sit in the boundary, so they stay in the finding text.
- QUIZ-846-4. `-09` names no model for [15] and [16], and the Claude Code
  product for [14]. The lesson says that the row does not name the models, and
  gives "2025 to 2026" only to the [14] suites, as the boundary does.
- QUIZ-846-5. Which finding of `asking-it-to-check-its-own-code` carries the
  myth `-40`? `-14`. Its boundary says that the detection result bears on
  self-review, and the myth shares [20] with it. The finding order starts with
  `-14`, the reader's own case of a review of its own code.
- QUIZ-846-6. `-12` names "seven 2025 models" but not their names. The `-10`
  boundary names the models of the same source [21], but the lesson does not
  borrow them for `-12` (QUIZ-844-5, QUIZ-756-2).
- QUIZ-846-7. `asking-it-to-check-its-own-code` takes the Overlap link
  `checking-its-own-work`, and does not repeat the figures of
  `llm_fundamentals-32`. `tests-that-inherit-the-bug` links to it inside the
  batch.
- QUIZ-846-8. Each lesson takes a ship-it. Each finding rules out one option,
  and lesson 8 states "the code may already hold a bug" in the scenario, the
  condition of `-73` (QUIZ-756-4).
- QUIZ-847-1. Which figure of `-66` takes the gap guesser? 11 percent, the
  GPT-4o readability result after ten rounds. The question gives "over 80
  percent" as the start, because the round asks for the end value only.
- QUIZ-847-2. Does `-11` give its figures to one study? No. The general
  finding goes with GPT-3.5 and GPT-4 in 2023, and the bias of
  self-generated tests goes with the 2025 study, whose models the row does
  not name.
- QUIZ-847-3. `-66` keeps its boundary "analyzer findings, not confirmed
  failures" in an aside, and the aside says that PythonSecurityEval names a
  benchmark and that the row counts warnings, not vulnerabilities (ADR 0003).
- QUIZ-847-4. `-68` is the myth of `coverage-is-not-strength`, on the `-67`
  finding. Its boundary states the `-67` measure (high coverage, low mutation
  score), and both rows cite [95], [96] and [97].
- QUIZ-847-5. `-67` takes two gap rounds, about 35 and 4 percent. Both values
  are in the claim text. The finding text defines a mutation score in one
  sentence, which reports no finding.
- QUIZ-847-6. `-71` gives its 86 percent to the row, not to one source,
  because the boundary does not map the figure to [100] or [101]. [100] names
  its models but no year, so the lesson gives 2026, the year that the source
  was published (log entry 304).
- QUIZ-847-7. `-106` names the TestGen-LLM tool, not a model. The lesson says
  that the row does not name the model (QUIZ-757-3). Its 73 percent and the
  73 percent of `-72` come from different Meta deployments, so no sentence
  joins them.
- QUIZ-847-8. `generated-tests-that-do-not-run` sets no `seeLessonId`. Its
  next lesson, `how-closely-reviewers-look`, is in QUIZ-848, and that merge
  adds the link (QUIZ-753-3). The link from `asking-it-to-check-its-own-code`
  goes to `checking-its-own-work`, so no merge adds a link into lesson 10.
- QUIZ-848-1. Which claims give clues to the detective case of
  `how-closely-reviewers-look`? `-16` only. A `-92` clue on the label works
  against the culprit, because the label raised attention. Invented clues
  rule out the skill of the reviewer and the size of the change, so the case
  is illustrative.
- QUIZ-848-2. Where does the myth `-41` sit? On the `-16` finding. Its
  boundary states the `-16` result, and it shares [25] and [26]. The myth
  text gives no year, because the years come from the `-16` row, not from
  the `-41` boundary (QUIZ-768-5).
- QUIZ-848-3. Which bins does the lineup of `what-sways-a-reviewer` take?
  "The first one was accepted more" and "Acceptance did not change". `-18`
  states no change, so it takes a bin of its own (QUIZ-758-1).
- QUIZ-848-4. The gap guesser of `judging-generated-code` takes two rounds on
  `-19`, 49 and 74 percent. The claim gives both values and names the side of
  each.
- QUIZ-848-5. `-17`, `-18` and `-19` name no model, and `-93` names only "a
  2023 model" for one of its two sources. Each finding says that the row does
  not name the model. The plan already lists these rows, so no ticket is
  filed.
- QUIZ-848-6. The contested rows `-37` and `-42` bear on the label finding
  `-18`. `what-sways-a-reviewer` names the subject in `notCovered`, says that
  the ledger keeps it contested, and states no direction.
- QUIZ-848-7. The links: lesson 13 to 14, 14 to 15, and 15 to
  `cannot-read-cannot-check`, the plan Overlap link. The link from lesson 12
  to lesson 13 is added at merge (QUIZ-753-3).
- QUIZ-849-1. Which finding of `who-stays-accountable` carries the `-80` myth?
  `-51`. The myth answers the question of `-51` (how reviewers judge an
  AI-authored change) and of `-118` (why agent pull requests get rejected).
  The skill then takes the finding whose source the myth shares, and `-80`
  shares [72] with `-51` only (QUIZ-760-4).
- QUIZ-849-2. What baseline does the 11.8 percent of `-30` take? None. The row
  says "11.8 percent more rounds when reviewing AI-generated code" and names no
  baseline, so the gap round, the finding and the table keep the row words.
- QUIZ-849-3. Which ship-it option does `-116` rule out? An "expect" option,
  "Run the review as for a human pull request, and expect the same social talk
  and the same share of bot comments". The row is descriptive and states no
  action (log entries 174 and 196).
- QUIZ-849-4. The `repeat-reviewers-and-ownership` detective case is
  illustrative. Its clues on pull request size and bugs after merge are
  invented, and they rule out the two wrong suspects. The culprit uses the
  `-58` words "as they gain experience", not "habituation" from the `-79`
  folklore boundary.
- QUIZ-849-5. `who-stays-accountable` takes two gap rounds, 28.3 (`-94`) and
  84.2 (`-118`). The 80.0 percent and the 3.5 times stay in the finding text,
  so a page before the guesser shows neither figure.
- QUIZ-849-6. The three myths give the year that their sources were published
  (2026). The `-78`, `-79` and `-80` boundaries name no agent, so a myth adds
  no "2025 agents" from another row (QUIZ-768-5).
- QUIZ-849-7. `who-stays-accountable` sets no `seeLessonId`. Its next lesson,
  `what-acceptance-measures`, is in QUIZ-850, and that merge adds the link
  (QUIZ-753-3).
- QUIZ-850-1. Which figure of `-107` takes the gap guesser? 34.2 percent,
  with 18.4 percent named in the question as the start. The claim gives the
  pair with its sides, before and after the filter. The row lists three
  samples, so the lesson gives the figure to the row, not to one study (log
  entry 188).
- QUIZ-850-2. Where does `-108` stay? In lesson 19, as the plan puts it. It
  grades fast acceptance, which is a reading of the acceptance rate. The
  finding and the ship-it feedback say that it measured students, with an
  association only.
- QUIZ-850-3. Which bins does the lesson 20 lineup take? Three: "The first one
  did better", "The second one did better" and "The first one gave no overall
  gain". `-20` states no benefit, so it gets a bin of its own (QUIZ-758-1).
  The `-76` card takes the form "simpler, against more complex" so that the
  first bin has a card (QUIZ-771-2).
- QUIZ-850-4. What baseline does the `-109` card name? "Without one". The row
  says that an incorrect summary "worsens" bug detection and names no other
  side. This is the closest reading of "worsens", and the fresh read can
  change it.
- QUIZ-850-5. Which order do the lesson 21 findings take? `-74`, `-23`, `-82`:
  a highlight is the smallest change, a check by execution is larger, and
  `-82` states the general rule on the cost of a check. `-82` is maze tasks,
  not code, so it comes last and says so.
- QUIZ-850-6. Every row of lesson 21 favors one aid, so the `-74` card takes
  the form "no highlight, against a highlight of likely edits" (QUIZ-771-2).
  The card compares against no highlight, not against the least-sure
  highlight, because the row states each against no benefit, not against the
  other.
- QUIZ-850-7. `cheaper-to-check` sets no `seeLessonId`. Its next lesson,
  `when-a-suggestion-gets-used`, is in QUIZ-851, and that merge adds the link
  (QUIZ-753-3). Lesson 19 names the AI workflow trust lessons in `notCovered`
  with no link, because the plan gives it no Overlap link.
- QUIZ-850-8. The domain build reported the generated citations as stale on
  this Windows worktree. `node scripts/generate-citations.mjs` gave no content
  change under `git diff --ignore-cr-at-eol`, so the batch commits neither
  file (log entries 341 and E52-4).
- QUIZ-851-1. Which figures of `-84` take the gap guesser? 52 and 62, in two
  rounds. The claim maps each figure to its side, so the rounds keep that
  mapping. `-25` takes one round on "over 75", with "over" kept in the
  question and the reveal (QUIZ-755-2).
- QUIZ-851-2. Which source of `-84` gives each clause? The boundary does not
  map them. The lesson gives the 52 and 62 percent figures to the row, with
  both sources named, and to neither source alone. A fresh read found that
  the first draft gave them to the 2026 IDE study only.
- QUIZ-851-3. How does the lineup of `setting-up-the-reviewer` take `-85`,
  which has no second side? Its card sets the two outcomes that the claim
  names, "calibrated it" against "lowered it across the board", under the
  bins "The first side" and "The second side". `-38` takes its first clause
  (QUIZ-758-1), and `-81` takes the form "B, against A", so each bin gets a
  card (QUIZ-771-2).
- QUIZ-851-4. Does each sentence of `setting-up-the-reviewer` say that the
  rows measured non-code tasks? Each finding, the alt text, each badge and
  the takeaway feedback say so, because the plan Risks name `-38`, `-81` and
  `-85` as non-code.
- QUIZ-851-5. Where does `-45` sit in `starting-from-an-ai-review`? On the
  `-15` finding, because the myth boundary states the `-15` result ("no more
  high-severity issues") and shares its source [24].
- QUIZ-851-6. How does `starting-from-an-ai-review` treat the contested `-28`
  (an AI reviewer shortens review)? Each finding gives the time result of its
  own row only, and `notCovered` says that the studies point both ways. The
  lesson states no general direction.
- QUIZ-851-7. `starting-from-an-ai-review` sets no `seeLessonId`. Its next
  lesson, `models-judging-code`, is in QUIZ-852, and that merge adds the link
  (QUIZ-753-3). `setting-up-the-reviewer` links to
  `starting-from-an-ai-review`, the first lesson of the next group.
- QUIZ-852-1. Which bins does the `models-judging-code` lineup take? Three:
  the two sides and "Not significantly better", because `-48` states "not
  significantly better" (QUIZ-758-1). `-110` and `-13` both favor the side
  that the row names first, so the `-110` card takes the form "B, against A"
  and each bin gets a card (QUIZ-771-2).
- QUIZ-852-2. Does `models-judging-code` give the 68.5 and 63.9 percent of
  `-110`? Yes, in the finding and the lineup result, each with its model. The
  figures are in the boundary only, so no gap guesser asks for them, and the
  lesson keeps the L order of the plan.
- QUIZ-852-3. What does `models-judging-code` say about the contested `-77`?
  Only its subject, in `notCovered`, with no direction. `-48` gives its own
  finding, and the lesson uses no figure from the `-77` boundary.
- QUIZ-852-4. Which figure of `-115` takes the second gap round? 0.043, the F1
  on diffs over 150 lines, on a slider from 0 to 1 with no unit. The F1 is not
  a percentage. The injected and real pair stays in the finding text.
- QUIZ-852-5. Where does the near-zero recall on performance bugs of `-115`
  go? In an aside, because the finding paragraph reads whole without it.
- QUIZ-852-6. Does `-49` stay in `false-alarms-and-filters`, or move to
  `ai-reviewers-on-real-pull-requests`? It stays. The lesson mechanism is raw
  reports against filtered ones, and `-49` is the raw side.
- QUIZ-852-7. Does `-96` keep "reported by the teams that built them"? Yes, in
  the finding, the badge, the check and the gap reveal, because the boundary
  states it.
- QUIZ-852-8. `false-alarms-and-filters` sets no `seeLessonId`. Its next
  lesson, `comments-that-lead-to-change`, is in QUIZ-853, and that merge adds
  the link (QUIZ-753-3). The link from `starting-from-an-ai-review` to
  `models-judging-code` also comes at merge time.
- QUIZ-853-1. Does `-95` give its two overall rates, 8.1 and 7.2 percent?
  No. The boundary does not say which company gave which rate, so the lesson
  says only that few generated comments were accepted overall (log entries
  291 and 297). The gap guesser takes two rounds, 18 and 5, which are in the
  claim text.
- QUIZ-853-2. How does the lesson name RevMate in `-95`? As "the RevMate
  tool", with "the row does not name the model", because a product is not a
  model (QUIZ-757-3).
- QUIZ-853-3. Does `-98` state the LLM judge agreement of 0.44 to 0.62? No.
  The figure grades automated judges, a tangent to the resolution rate, and
  the paragraph reads whole without it.
- QUIZ-853-4. Does `-29` keep "adopted ones add more complexity and size"?
  Yes, as the row states it and no more. The plan gives the complexity
  outcome to `code_quality`, so the lesson adds no figure or cause to it.
- QUIZ-853-5. Which finding takes the myth `-46`? The `-31` finding. The
  `-46` boundary states the 23-point lower merge rate of `-31` and shares its
  source [48] (QUIZ-760-4). The myth sits after the gap guesser, so it shows
  no figure before the guess.
- QUIZ-853-6. Where does the non-random selection of `-31` go? In an aside
  on the `-31` finding, because the paragraph reads whole without it.
- QUIZ-853-7. Lesson 29 links to lesson 30, the last lesson of AI Reviewers
  to the first lesson of Pull Request Outcomes. Lesson 30 sets no
  `seeLessonId`. Its next lesson, `why-agent-pull-requests-merge`, is in
  QUIZ-854, and that merge adds the link (QUIZ-753-3).
- QUIZ-853-8. The detective case of lesson 30 is illustrative. Three of its
  clues state `-60` and one states `-32`. The `-60` clues rule out the two
  wrong suspects: merged pull requests doubled, and merge and revert rates
  held steady.
- QUIZ-853-9. The group-title literal did not change. QUIZ-844-1 already
  declared all six groups, so lesson 30 adds an id to Pull Request Outcomes
  only.
- QUIZ-854-1. Which bins does the lineup of `why-agent-pull-requests-merge`
  take? "The first side came out ahead" and "The second side came out ahead",
  with the measure first in each card label (QUIZ-761-2). The four rows
  measure different things (merge rate, rejection reasons, odds of a merge, a
  forecast), so "did better" does not fit each card.
- QUIZ-854-2. `-35` and `-54` state no second side in the claim. `-35` takes
  "against other reasons" from its own "mostly". `-54` takes the pair that its
  boundary measures, repository context against agent identity (QUIZ-759-1).
- QUIZ-854-3. The AIDev caveat of `-33` and `-36` (one enterprise outside
  AIDev, trends that flip under analysis choices) goes in one aside on the
  `-33` finding, because both boundaries carry the same words.
- QUIZ-854-4. The `[138]` part of the `-54` boundary (82 percent accuracy,
  repository context the strongest signal) goes in an aside, not in the
  finding text, because the finding reads whole without it.
- QUIZ-854-5. `-34` gives three figures to three sources that the boundary
  does not map. The lesson gives each figure to the row (log entry 188), and
  the gap round takes 35.7, the first value.
- QUIZ-854-6. `-52` names Claude Code, a product. The lesson says that the row
  does not name the models (QUIZ-757-3). "567 Claude Code pull requests" is
  the sample, so no sentence says that all 567 merged.
- QUIZ-854-7. The myth `-47` sits on the `-34` finding with `withMyth`. Its
  boundary shares [55] and [56] with `-34`, and it states the same question
  (QUIZ-760-4).
- QUIZ-854-8. `pull-requests-that-stall` orders its findings `-55`, `-57`,
  `-53`, from the reader's case (a stuck review) to who opened it and what it
  touches. The gap guesser takes two rounds on `-57`, 4.52 and 5.16 times,
  on a slider from 0 to 10. 31 percent stays in the finding text.
- QUIZ-854-9. `-53` grades the review and the merge of security-related pull
  requests, not a vulnerability. An aside says so, and `notCovered` names the
  security subject with no link (QUIZ-756-1).
- QUIZ-854-10. `pull-requests-that-stall` sets no `seeLessonId`. Its next
  lesson, `reverts-and-follow-up-fixes`, is in QUIZ-855, and that merge adds
  the link (QUIZ-753-3). The link from lesson 30 to lesson 31 is added at the
  QUIZ-853 merge.
- QUIZ-854-11. The domain build reported the generated citations as stale on
  this Windows worktree. `node scripts/generate-citations.mjs` ran, and
  `git diff --ignore-cr-at-eol` showed no content change, so neither file is
  committed (log entries 341 and E52-4).
- QUIZ-855-1. Which figure of `-100` takes the gap round? 22.3 percent, asked
  as the largest share of reasons, not as the share for side effects. The
  claim lists three reasons and three figures, but it does not pair them, so
  the lesson does not pair them either.
- QUIZ-855-2. To whom does the lesson give the 0.7 and 7.6 percent of `-99`?
  To the row. The boundary names two studies and does not say which one gave
  each figure. The lesson keeps "The two studies count reverts differently".
  A fresh read found that the rounds said "in a 2025 study", which put the
  agent year on the study and named one study. The rounds now say "in the
  row's studies of 2025 agents".
- QUIZ-855-3. Does the lesson name a model for `-99` to `-103`? No. Codex,
  Copilot and Devin are agent products (QUIZ-757-3), so each finding says
  that the row does not name the models.
- QUIZ-855-4. Where does the contested `-56` (churn over time) go? In the
  `notCovered` of `reverts-and-follow-up-fixes`, with no direction, as the
  plan Risks say.
- QUIZ-855-5. What order do the findings of `the-cost-after-merge` take?
  `-103` first, then `-102`: the merge comes before the maintenance after it.
  `claimIds` follow the finding order, as batch 1 does.
- QUIZ-855-6. `the-cost-after-merge` sets no `seeLessonId`. It is the last
  lesson of the area, and the plan gives it no Overlap link.

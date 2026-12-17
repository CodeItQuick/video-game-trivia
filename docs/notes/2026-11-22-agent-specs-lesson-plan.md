# Agent Specs & Planning lesson plan

Written on 2026-11-22, for E56. The plan puts every Agent Specs & Planning
claim that keys a question and has no lesson into one lesson. It copies the
shape of `docs/notes/2026-11-22-vibe-coding-lesson-plan.md`. The batches run
from QUIZ-797 to QUIZ-808, and QUIZ-809 records a stale count.

## The measure

`claims-without-lesson.mjs agent_specs` listed **111 claims** with no lesson
on 2026-11-22. Agent Specs & Planning has no lesson yet, and no lesson of
another area cites an `agent_specs` claim.

**Seventeen rows are out before the list.** No lesson uses them as a finding:

- `-10`, `-48` and `-83` are contested. A myth must be folklore, so none of
  them can be the myth of a lesson. `-51` keys the remedy of `-10`, and
  `-81` keys the defect type of `-83`.
- The 14 folklore rows key no question, so the script does not list them.
  Each one is the myth of one lesson, below.

The ledger holds 128 rows: 6 strong, 105 moderate, 14 folklore and 3
contested. All 111 listed claims go into a lesson. That gives **111 claims in
35 lessons**, about 3.2 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the six categories, in the order of
`agent-specs-categories.ts`. Each claim sits in the group of the questions
that it keys. A read of `tags[0]` in the four tier files on 2026-11-22 showed
that each listed claim keys questions of one category only. The number gives
the reading order, so `groups.ts` takes the lessons in table order. A folklore
claim goes in as a myth only if its boundary contradicts the lesson claims
directly. Each batch reads every row again before it writes, and it can move
a claim to another lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value is in the claim text, by a read on 2026-11-22. "Ship"
is a ship-it with `hook: true`. "Boss" is the count of bank questions that
the boss fight picks for the lesson, from `bossQuestions` in `boss-fight.ts`,
with the count of distinct keyed questions in brackets.

| # | Category | Id | Lesson | Claims | Myth | Games | Boss |
|---|---|---|---|---|---|---|---|
| 1 | Spec Content & Structure | `what-an-issue-needs-for-an-agent` | What an issue needs for an agent | -05, -06, -124 | | Gap (-124), Ship | 5 (12) |
| 2 | Spec Content & Structure | `the-shape-of-a-spec` | The shape of a spec | -01, -02, -07, -09 | -79 | Lineup, Ship | 5 (14) |
| 3 | Spec Content & Structure | `the-right-detail-not-more-detail` | The right detail, not more detail | -110, -111, -125 | -08 | Gap (-110, -111, -125), Ship | 5 (11) |
| 4 | Spec Content & Structure | `generic-and-specific-quality-instructions` | Generic and specific quality instructions | -105, -106, -126 | | Lineup, Ship | 5 (10) |
| 5 | Spec Content & Structure | `security-starts-with-a-clear-task` | Security starts with a clear task | -107, -108 | | Detective, Ship | 5 (7) |
| 6 | Spec Content & Structure | `constraints-a-spec-can-carry` | Constraints a spec can carry | -127, -128, -109, -13 | | Gap (-13, -127), Ship | 5 (12) |
| 7 | Gaps & Clarification | `agents-rarely-ask` | Agents rarely ask | -14, -15, -20 | -21 | Gap (-15), Ship | 5 (11) |
| 8 | Gaps & Clarification | `a-gap-becomes-a-silent-guess` | A gap becomes a silent guess | -16, -89, -92 | -22 | Gap (-16, -89), Ship | 5 (11) |
| 9 | Gaps & Clarification | `consistent-output-is-not-a-clear-task` | Consistent output is not a clear task | -84, -81, -82 | -85 | Detective, Ship | 5 (12) |
| 10 | Gaps & Clarification | `when-asking-pays-off` | When asking pays off | -17, -18, -93 | | Gap (-17), Ship | 5 (11) |
| 11 | Gaps & Clarification | `which-questions-to-ask` | Which questions to ask | -19, -86, -87 | | Gap (-19, -87), Ship | 5 (12) |
| 12 | Gaps & Clarification | `from-questions-to-a-requirements-document` | From questions to a requirements document | -88, -90, -91 | | Lineup, Ship | 5 (10) |
| 13 | Plans & Decomposition | `planning-before-the-code` | Planning before the code | -29, -94, -95, -102 | | Gap (-94, -95, -102), Ship | 5 (16) |
| 14 | Plans & Decomposition | `a-plan-the-agent-does-not-follow` | A plan the agent does not follow | -32, -99, -36 | -33 | Gap (-32, -36), Ship | 5 (11) |
| 15 | Plans & Decomposition | `a-bad-plan-is-worse-than-none` | A bad plan is worse than none | -96, -97, -103 | -104 | Lineup, Ship | 5 (12) |
| 16 | Plans & Decomposition | `fixed-plans-and-plans-that-adapt` | Fixed plans and plans that adapt | -34, -100, -101 | -35 | Gap (-34, -100, -101), Ship | 5 (12) |
| 17 | Plans & Decomposition | `planning-a-whole-repository` | Planning a whole repository | -98, -30, -31, -37 | | Gap (-98, -30, -31), Ship | 5 (16) |
| 18 | Acceptance Criteria & Tests | `tests-written-apart-from-the-code` | Tests written apart from the code | -38, -120, -115 | | Gap (-38, -120), Ship | 5 (11) |
| 19 | Acceptance Criteria & Tests | `telling-the-agent-to-write-tests` | Telling the agent to write tests | -40, -114, -121 | -41 | Detective, Ship | 5 (11) |
| 20 | Acceptance Criteria & Tests | `the-regression-suite-as-done` | The regression suite as the definition of done | -122, -42, -28 | -123 | Gap (-122), Ship | 5 (12) |
| 21 | Acceptance Criteria & Tests | `tests-as-the-specification` | Tests as the specification | -39, -112, -113 | | Gap (-112), Ship | 5 (12) |
| 22 | Acceptance Criteria & Tests | `formal-contracts-in-the-spec` | Formal contracts in the spec | -24, -116, -117, -43 | | Gap (-24, -43), Ship | 5 (14) |
| 23 | Acceptance Criteria & Tests | `gherkin-scenarios-as-acceptance-criteria` | Gherkin scenarios as acceptance criteria | -118, -119 | | Gap (-118), Ship | 5 (7) |
| 24 | Drafting & Reviewing Specs | `a-model-writing-its-own-spec` | A model writing its own spec | -23, -25, -76 | -26 | Gap (-23), Ship | 5 (10) |
| 25 | Drafting & Reviewing Specs | `reviewing-a-requirements-document` | Reviewing a requirements document | -64, -65, -27, -67 | -80 | Gap (-27), Ship | 5 (13) |
| 26 | Drafting & Reviewing Specs | `checking-user-stories` | Checking user stories | -61, -66, -68 | | Gap (-68), Ship | 5 (9) |
| 27 | Drafting & Reviewing Specs | `drafting-requirements-with-a-model` | Drafting requirements with a model | -62, -63, -72, -78 | | Gap (-72, -78), Ship | 5 (13) |
| 28 | Drafting & Reviewing Specs | `eliciting-requirements-with-a-model` | Eliciting requirements with a model | -69, -70, -71 | | Gap (-70), Ship | 5 (10) |
| 29 | Drafting & Reviewing Specs | `from-requirements-to-formal-logic` | From requirements to formal logic | -73, -74, -75, -77 | | Gap (-73, -74), Ship | 5 (12) |
| 30 | Spec-Driven Workflow | `how-experienced-developers-use-specs` | How experienced developers use specs | -44, -55, -56 | | Detective, Ship | 5 (12) |
| 31 | Spec-Driven Workflow | `spec-first-moves-the-effort` | Spec-first work moves the effort | -58, -59 | -60 | Gap (-59), Ship | 5 (8) |
| 32 | Spec-Driven Workflow | `the-model-behind-the-spec` | The model behind the spec | -46, -47, -49, -50 | -45 | Gap (-46, -47), Ship | 5 (15) |
| 33 | Spec-Driven Workflow | `one-spec-two-agents` | One spec, two agents | -03, -04, -51 | | Gap (-03, -04), Ship | 5 (9) |
| 34 | Spec-Driven Workflow | `when-the-spec-and-the-code-drift` | When the spec and the code drift | -52, -53, -54 | | Gap (-54), Ship | 5 (12) |
| 35 | Spec-Driven Workflow | `what-spec-driven-tools-deliver` | What spec-driven tools deliver | -11, -12, -57 | | Gap (-11, -12), Ship | 5 (10) |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options. If a
lesson fails that test, it follows the no-`shipIt` rule of `writing-a-lesson`.

**Every lesson fills a boss fight.** `bossQuestions` picks up to five
questions, one for each claim before any claim gets a second.
`domain/tests/boss-fight.test.ts` fails a boss fight with fewer than three.
Each lesson above gets five, and the lowest distinct count is 7, for lessons
5 and 23. So each lesson takes `bossFight`, with `headings.close` set to
"Boss fight".

**The page order.** Each lesson sets `order` from its games, as step 4 of
`writing-a-lesson` says:

- A lesson with a gap guesser takes `['idea', 'gapGuesser', 'findings',
  'show', 'shipIt', 'close', 'sources']`.
- A lesson with a detective case takes `['idea', 'findings', 'detective',
  'show', 'shipIt', 'close', 'sources']`.
- A lesson with a lineup takes `['idea', 'findings', 'show', 'shipIt',
  'close', 'sources']`, with the lineup as its `show` graphic.

**The ids are new.** No lesson in another area uses one of the 35 ids, by a
read of `domain/src/lessons/` on 2026-11-22.

**The coverage check.** The script listed these 111 ids on 2026-11-22. Each
one is in the Claims column above exactly once:

- Spec Content & Structure, 19: `-01`, `-02`, `-05`, `-06`, `-07`, `-09`,
  `-13`, `-105`, `-106`, `-107`, `-108`, `-109`, `-110`, `-111`, `-124`,
  `-125`, `-126`, `-127`, `-128`.
- Gaps & Clarification, 18: `-14`, `-15`, `-16`, `-17`, `-18`, `-19`, `-20`,
  `-81`, `-82`, `-84`, `-86`, `-87`, `-88`, `-89`, `-90`, `-91`, `-92`,
  `-93`.
- Plans & Decomposition, 17: `-29`, `-30`, `-31`, `-32`, `-34`, `-36`, `-37`,
  `-94`, `-95`, `-96`, `-97`, `-98`, `-99`, `-100`, `-101`, `-102`, `-103`.
- Acceptance Criteria & Tests, 18: `-24`, `-28`, `-38`, `-39`, `-40`, `-42`,
  `-43`, `-112`, `-113`, `-114`, `-115`, `-116`, `-117`, `-118`, `-119`,
  `-120`, `-121`, `-122`.
- Drafting & Reviewing Specs, 21: `-23`, `-25`, `-27`, `-61`, `-62`, `-63`,
  `-64`, `-65`, `-66`, `-67`, `-68`, `-69`, `-70`, `-71`, `-72`, `-73`,
  `-74`, `-75`, `-76`, `-77`, `-78`.
- Spec-Driven Workflow, 18: `-03`, `-04`, `-11`, `-12`, `-44`, `-46`, `-47`,
  `-49`, `-50`, `-51`, `-52`, `-53`, `-54`, `-55`, `-56`, `-57`, `-58`,
  `-59`.

The 14 folklore rows are `-08`, `-21`, `-22`, `-26`, `-33`, `-35`, `-41`,
`-45`, `-60`, `-79`, `-80`, `-85`, `-104` and `-123`, and each one is in the
Myth column once.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with what a specification
says and how it is laid out. Then it asks what the specification leaves out,
and how the plan and the tests are made. It closes with who drafts and
reviews the document, and with how a team runs spec-first work.

Inside each group, the first lesson is the case that a developer meets first:

- Spec Content & Structure opens with the fields of an issue. Then it shows
  the shape of a specification and the detail that counts. It closes with
  quality and security instructions, and with the constraints that a
  specification carries alone.
- Gaps & Clarification opens with the agent that does not ask. Then it shows
  how a gap turns into a guess, and why consistent output does not prove a
  clear task. It closes with when asking pays, which questions to ask, and
  what the questions produce.
- Plans & Decomposition opens with a plan before the code. Then it shows the
  plan that the agent does not follow, and the bad plan. It closes with
  plans that adapt, and with a plan for a whole repository.
- Acceptance Criteria & Tests opens with tests written apart from the code.
  Then it asks whether an instruction to write tests helps, and what the
  regression suite does. It closes with tests and formal contracts as the
  specification, and with Gherkin scenarios.
- Drafting & Reviewing Specs opens with a model that writes its own
  specification. Then it shows reviews of documents and user stories, and
  drafts from a model. It closes with elicitation, and with translation into
  formal logic.
- Spec-Driven Workflow opens with how experienced developers use
  specifications. Then it shows where the effort moves, which model takes
  the specification, and a specification that passes between agents. It
  closes with drift, and with what the tools deliver.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.
Batch 12 holds two lessons. QUIZ-809 follows the last batch.

| Batch | Ticket | Title | Lessons |
|---|---|---|---|
| 1 | QUIZ-797 | Open the area, and write the issue, spec shape and detail lessons | 1 What an issue needs for an agent, 2 The shape of a spec, 3 The right detail, not more detail |
| 2 | QUIZ-798 | Write the quality instruction, task security and constraint lessons | 4 Generic and specific quality instructions, 5 Security starts with a clear task, 6 Constraints a spec can carry |
| 3 | QUIZ-799 | Write the asking, silent guess and consistent output lessons | 7 Agents rarely ask, 8 A gap becomes a silent guess, 9 Consistent output is not a clear task |
| 4 | QUIZ-800 | Write the asking payoff, question choice and requirements document lessons | 10 When asking pays off, 11 Which questions to ask, 12 From questions to a requirements document |
| 5 | QUIZ-801 | Write the planning, unfollowed plan and bad plan lessons | 13 Planning before the code, 14 A plan the agent does not follow, 15 A bad plan is worse than none |
| 6 | QUIZ-802 | Write the adaptive plan, repository plan and independent test lessons | 16 Fixed plans and plans that adapt, 17 Planning a whole repository, 18 Tests written apart from the code |
| 7 | QUIZ-803 | Write the test instruction, regression suite and tests-as-spec lessons | 19 Telling the agent to write tests, 20 The regression suite as the definition of done, 21 Tests as the specification |
| 8 | QUIZ-804 | Write the formal contract, Gherkin and self-written spec lessons | 22 Formal contracts in the spec, 23 Gherkin scenarios as acceptance criteria, 24 A model writing its own spec |
| 9 | QUIZ-805 | Write the document review, user story and model draft lessons | 25 Reviewing a requirements document, 26 Checking user stories, 27 Drafting requirements with a model |
| 10 | QUIZ-806 | Write the elicitation, formal logic and practitioner lessons | 28 Eliciting requirements with a model, 29 From requirements to formal logic, 30 How experienced developers use specs |
| 11 | QUIZ-807 | Write the upstream effort, model choice and spec transfer lessons | 31 Spec-first work moves the effort, 32 The model behind the spec, 33 One spec, two agents |
| 12 | QUIZ-808 | Write the spec drift and spec tool lessons | 34 When the spec and the code drift, 35 What spec-driven tools deliver |

**Batch 1 opens the area.** It does this setup work in its own commit, before
any other batch starts (`writing-a-lesson`, step 1, log entry E52-3):

1. Add `domain/src/lessons/agent_specs.ts`, with `area: 'agent_specs'` on each
   lesson, a header that names E56 and this plan, and a marked section for
   each batch.
2. Import the batch array in `domain/src/lessons/index.ts`, and spread it into
   `allLessons`.
3. Add an `agent_specs` entry to `lessonGroups` in `groups.ts`. Build it from
   `AGENT_SPECS_CATEGORIES` in
   `domain/src/agent_specs_questions/agent-specs-categories.ts`, with a typed
   helper as the `vibe_coding` entry has. Add the plan path to the header
   comment. Each batch adds its lessons to their groups.
4. Add the four `agent_specs` tiers to `lessonBanks` in `boss-fight.ts`.
   Without this entry, each boss fight of the area finds no question (log
   entry E52-1).
5. Add the branch to the per-area count in `server/tests/role-track.test.js`,
   with the literal 3. Each later batch raises it by the size of the batch.
6. Update the count literals in `domain/tests/lessons.test.ts`, and the
   frontend snapshot, as step 7 of the skill says. Add an `agent_specs` case
   to the group reading-order test, as QUIZ-783-1 did for `vibe_coding`.

The branch already exists: `role-track.ts` declares the `agent-specs` branch,
and `areaOf('agent-specs')` gives `agent_specs`. So the branch lists the
lessons with no change to the track.

**Batches that open a group.** Lessons 7, 13, 18, 24 and 30 each open a group,
in batches 3, 5, 6, 8 and 10. Each of these batches grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts` (QUIZ-754-1).

**After batch 1.** The bolt plan gives batch 1 a fresh agent read, and lands
it on `more-lessons-available` before any parallel batch branches from it.
Each later batch runs in its own worktree on `quiz-<n>-agent-specs`. It merges
into `more-lessons-available` as soon as it is done, with a real merge commit,
and the claims script runs after each merge.

## Overlap with the lessons of other areas

No lesson in another area cites an `agent_specs` claim. These lessons share a
subject, so the related lesson names the other in its boss fight with
`seeLessonId`, under the chain rules of `writing-a-lesson`:

- Lesson 3 and `specific-is-not-the-same-as-long` in `prompting`. The `-08`
  boundary gives the same belief for one prompt to `prompting-77`.
- Lesson 14 and `checking-a-plan-and-stepping-in` in `agentic_coding`. The
  `-32` boundary gives plan reminders during the run to `agentic_coding`.
- Lesson 15 and `checking-a-plan-and-stepping-in`. The `-103` boundary gives
  trust in an approved plan to `agentic_coding-79` and `-81`. Lesson 14 links
  to lesson 15, so lesson 15 takes the Overlap link (QUIZ-760-3).

## Rows that name no model

The ledger requires a model generation in each row. Each listed row names a
year, by one read of the claim and boundary columns on 2026-11-22. The oldest
is `-115`, from 2018. These rows name only a year, a count of models or a
tool, not a model, in their claim and boundary:

`-11`, `-12`, `-18`, `-28`, `-32`, `-37`, `-38`, `-43`, `-44`, `-46`, `-52`,
`-53`, `-54`, `-55`, `-56`, `-59`, `-69`, `-72`, `-77`, `-78`, `-81`,
`-82`, `-91`, `-95`, `-96`, `-97`, `-99`, `-101`, `-103`, `-105`, `-107`,
`-108`, `-109`, `-110`, `-112`, `-113`, `-114`, `-116`, `-117`, `-118`,
`-120`, `-121`, `-124`, `-126` and `-127`.

These rows name some models and only count or describe the rest: `-14`,
`-20`, `-34`, `-42`, `-76`, `-90`, `-92` and `-94`. The finding names the named
models and says that the row does not name the rest (QUIZ-756-2).

These rows name a product or a tool, with no model version for the finding:
`-15` (ChatGPT 3.5), `-16` (Claude Code, Codex and OpenCode), `-51` (Amazon
Kiro, Google Gemini and GitHub Copilot), `-57` (17 named tools and Kiro),
`-58` (Claude Code era tools), `-86` (Claude Code and OpenHands), `-88`
(ChatGPT, Claude and Grok) and `-115` (Nopol, a repair tool from before
LLMs). A product name is not a model (QUIZ-757-3). These rows name a model
family with no version: `-03` and `-04` (Claude Sonnet and Haiku), and `-05`,
`-06` and `-07` (Qwen and Gemma). Each sentence keeps the year of its row and
names no model that the row does not name. Each batch reads its rows again,
because E53 found that one read missed about 20 rows (QUIZ-756-2).

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Many rows name no model.** The lists above give 45 rows with no model, 8
  with some models, 8 with only a product or a tool, and 5 with only a model
  family. A finding
  on such a row says which model the row does not name (QUIZ-757-3).
- **Forty-one claims are thin.** They key fewer than four questions each:
  `-02`, `-04`, `-63`, `-65`, `-73` and `-128` key two. The other 35 key
  three: `-11`, `-12`,
  `-13`, `-15`, `-25`, `-36`, `-47`, `-51`, `-52`, `-56`, `-59`, `-61`,
  `-62`, `-66`, `-67`, `-68`, `-70`, `-71`, `-75`, `-76`, `-77`, `-90`,
  `-91`, `-92`, `-93`, `-105`, `-108`, `-109`, `-111`, `-115`, `-116`,
  `-117`, `-118`, `-121` and `-126`. Each lesson joins a thin claim
  with others, so each boss fight still gets five questions. A batch that
  moves a claim must count the boss questions again with `bossQuestions`.
- **Three lessons hold two claims.** Lessons 5, 23 and 31 each hold two. Each
  pair keys 7 or 8 distinct questions, so each lesson can carry a full boss
  fight.
- **One count on disk is stale.** Pass 10 of the ledger research log says "40
  of 40 questions key a strong or moderate claim, 73 keyable claims
  uncovered". The bank now holds 400 questions, and the script lists 111
  keyable claims. No lesson repeats this count. QUIZ-809 records it, because
  filing is not fixing.
- **Some claims fit two lessons.** A batch can move each one:
  - `-13` fits lesson 6 or lesson 2. It grades a citation on each line, a
    rule in the structure of the specification.
  - `-109` fits lesson 6 or lesson 17. Its boundary gives the plan half of
    the study to Plans & Decomposition.
  - `-88` fits lesson 12 or lesson 10. It grades a checklist against a
    clarifying question.
  - `-102` fits lesson 13 or lesson 16. It grades a search over
    model-written plans.
  - `-37` fits lesson 17 or lesson 13. It grades end-to-end agents whose
    success depended on the decomposition.
  - `-67` fits lesson 25 or lesson 24. It grades models that review or write
    specifications.
  - `-57` fits lesson 35 or lesson 30. It grades the spread of spec files in
    public repositories.
- **Rows point in opposite directions.** `-96` finds that a standard plan
  helped and that a subpar plan hurt, and `-103` finds similar outcomes with
  a plan mode. Lesson 15 sorts them in a lineup with an "almost the same"
  bin (QUIZ-758-1). `-81` puts the defect type above model size, and `-82`
  finds that redundancy absorbs a gap. Lesson 9 draws neither as bars (log
  entry 253).
- **A lineup can have one empty bin.** In lesson 2, every row finds that more
  structure did better. One card then takes the form "B, against A", or the
  bins state each row (QUIZ-771-2).
- **A gap guesser value can sit in the boundary only.** `-09` (20 percent),
  `-49` (33 to 100 percent), `-64` (47 percent), `-77` (55.4 to 98.5 percent), `-84` (68 and 80
  percent), `-106` (57.6 percent) and `-107` (56 percent) carry their figures
  in the boundary. So the table lists no gap guesser for them.
- **The myth column is a guess.** Each myth needs a boundary that contradicts
  the lesson claims directly, and a batch drops a myth that does not.
  Thirteen myths share a source with a claim of their lesson. `-79` shares none with
  lesson 2, but its questions are the `-09` questions, and its boundary
  contradicts the rewrite of `-09`. `-104` shares source [122] with `-96` and
  `-97`, and source [132] with `-103`.

## Decisions for the user

None. Every listed claim has a lesson, and no claim is a duplicate of a claim
that a lesson of another area teaches.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-797-1. Does the area opener get its own commit? Yes. The build
  accepts an empty `quiz797Lessons` array, so the opener landed alone, before
  the lessons, as `cc40468` did for Vibe Coding.
- QUIZ-797-2. Lesson 1 takes one gap guesser round, on the 6.4 points of
  `-124`. The 88 and 7 percent are in the boundary only, so they go in an
  aside of the `-124` finding, not in a round (QUIZ-755-1).
- QUIZ-797-3. Lesson 1 orders its findings `-124`, `-05`, `-06`. The short
  real request is the case of the reader. The parts that predict success come
  next, and the habits that do not help come last.
- QUIZ-797-4. The `-06` boundary says "The same 2026 study agrees". Its
  sources are [3] and [161], and [161] is the controlled study of `-05`. So the
  finding calls it "a second 2026 study".
- QUIZ-797-5. In the lesson 2 lineup, every row finds that more structure did
  better. So the `-07` card takes the form "B, against A" and goes in the
  second bin (QUIZ-771-2).
- QUIZ-797-6. The lesson 2 myth `-79` goes on the `-09` finding. It shares no
  source with a lesson claim, but the plan says that its boundary contradicts
  the rewrite of `-09`. The myth keeps "decomposed", the word of its row.
- QUIZ-797-7. The `-09` row names models only for the 4.09-point figure. The
  finding gives GPT-4o and DeepSeek-V3 with that figure only (log entry 195).
  The first badge had 9 words, so it became "Four studies, 2025 to 2026,
  models mostly unnamed".
- QUIZ-797-8. The lesson 3 myth `-08` goes on the `-110` finding. The myth
  boundary states the figures of `-110`, `-111` and `-125`. It shares source
  [145] with `-110`, and `-110` is the finding on a more complete
  specification, the belief of the myth.
- QUIZ-797-9. The `-110` correctness range and failure types go in an aside.
  The finding reads whole without them, and the gap guesser shows the guess on
  that finding page.
- QUIZ-797-10. Lesson 3 takes the Overlap link `specific-is-not-the-same-as-long`
  as its `seeLessonId`, which wins over the chain. So lesson 3 does not link
  to lesson 4. Batch 2 does not change it.
- QUIZ-797-11. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` and `lineup` graphics, which other
  areas draw. Plan Step 9 looks at every lesson of the area at both widths.
- QUIZ-797-12. The fresh read found no overclaim and nine minor slips. The
  fix changes these strings. The `-124` and `-110` reveals and checks now say
  that the row does not name the models. The `-124` table row says that the
  model ranking can change. The lesson 1 idea and the `-06` table row say
  "predict agent success", the words of `-05`. The lesson 2 idea and ship-it
  scenario say "a model or agent", and the scenario is now an issue, the
  sample of `-07` and `-09`. The lesson 3 takeaway says "the model or agent".
- QUIZ-798-1. The worktree started at `d59f4fc8`, not at `0349e4a2`. The tree
  was clean and the branch held no work, so the branch moved to `0349e4a2`
  before the first edit.
- QUIZ-798-2. Lesson 4 takes the bins "The first one did better" and "The
  first one did not win out". The `-105` row states no significant drop, so
  its card takes the second bin (QUIZ-758-1). The `-126` row has two
  directions, so its card takes the first clause, static quality proxies.
- QUIZ-798-3. Lesson 4 orders its findings `-105`, `-106`, `-126`. The generic
  line is the case of the reader. Guidance for the task comes next, and the
  limit of rich quality content comes last.
- QUIZ-798-4. The `-106` row names gpt-5, claude-4.5 and gemini-2.5 for the
  2026 figures only. The finding gives the models with those figures, and the
  badge says "models partly named".
- QUIZ-798-5. The lesson 5 detective case is illustrative. The `-108` clue
  supports a wrong suspect, the model, and the clue that both teams use the
  same model rules it out (QUIZ-762-2). The recap is a table of two rows.
- QUIZ-798-6. The lesson 6 round on `-127` takes the lower bound 99, with
  "at the least" in the question and "or more" in the reveal (QUIZ-755-2).
  The range 10 to 100 covers almost all of the slider, so it is no guess. The
  `-13` round takes 86.4 to 88.0 as one range and maps no value to a model.
- QUIZ-798-7. `-13` and `-109` stay in lesson 6. `-13` grades a rule that the
  specification carries, and the plan half of `-109` is not taught. Lesson 6
  orders its findings `-127`, `-128`, `-109`, `-13`.
- QUIZ-798-8. The `-128` row names Llama 3.1 70B only as the baseline. The
  badge says "Llama 3.1 70B baseline, direction only", because the row keys
  the direction, not a size.
- QUIZ-798-9. Lesson 6 has no `seeLessonId`. The chain names
  `agents-rarely-ask`, which QUIZ-799 writes on another branch, and the build
  fails a `seeLessonId` that names no lesson. The merge of QUIZ-799 adds the
  link (QUIZ-753-3).
- QUIZ-798-10. The read of each sentence against its row found two slips. The
  `-126` aside now says "defensive coding against tests", the words of the
  row. The `-128` finding now names the 2024 methods as "in-context and
  refinement methods".
- QUIZ-798-11. Gap: in the full domain run, `lesson-check.test.ts`, "have no
  problems", failed on the 5000 ms time limit. Alone, with a longer limit, it
  passed in 11.4 s and found no problem. In two full runs,
  `folklore-questioner.test.ts`, "builds one question per folklore claim that
  has supported company", also failed on the limit, and alone it passed in
  1.6 s. The batch did not change the limit.
  No ticket went into `docs/backlog/`, because this batch does not own that file.
- QUIZ-798-12. Gap: the batch did not look at each page at 1280 px and 375 px.
  The lessons use the `table`, `lineup` and detective pages, which other areas
  draw. Plan Step 9 looks at every lesson of the area at both widths.
- QUIZ-798-13. A fresh read found two slips, and the fix changes these
  strings. The lesson 4 `show.alt` now gives the null result to the 2026
  study of five models, and the instability to the second 2026 study of three
  models. The lesson 5 `-107` aside now names the setting, eight models on
  ambiguous or under-specified tasks. It also says that this study is not the
  2026 study of five models in lesson 4. The `-105` finding already said "five
  LLMs", so it did not change.
- QUIZ-799-1. The worktree started at `d59f4fc8` on `main`, not at
  `0349e4a2`. The tree was clean and the branch had no commits, so the batch
  moved `quiz-799-agent-specs` to `0349e4a2` before any edit.
- QUIZ-799-2. Lesson 7 takes one gap guesser round, on "more than 60 percent"
  of `-15`. The value is a lower bound, so `low` and `high` are 60, and the
  question and the reveal keep "more than" (QUIZ-755-2). The 35 to 52 percent
  drop stays in the finding text.
- QUIZ-799-3. Lesson 7 orders its findings `-15`, `-14`, `-20`. The unclear
  ticket is the case of the reader. Whether the agent can tell that a task is
  unclear comes next, and whether a stronger model fixes it comes last.
- QUIZ-799-4. The lesson 7 myth `-21` goes on the `-14` finding. The myth
  boundary states the figures of `-15` and `-14`, but it shares three sources
  ([12], [13], [14]) with `-14` and one with `-15`. The belief "will ask" is
  the decision to ask, which `-14` measures.
- QUIZ-799-5. The `-15` row names ChatGPT 3.5 only. The finding and the badge
  say "ChatGPT 3.5 among them" and that the row names no other model. The
  `-14` and `-20` rows name only GPT-5-Coder, so the findings name it and say
  that the rows do not name the rest (QUIZ-756-2).
- QUIZ-799-6. The lesson 8 myth `-22` goes on the `-16` finding. It shares
  source [17] with `-16`, and its boundary states the silent, plausible
  commitments of the DevOps tasks of `-16`.
- QUIZ-799-7. The `-16` row names Claude Code, Codex and OpenCode, which are
  tools. The finding and the badge say that the row does not name the models
  (QUIZ-757-3). The `-89` row names two of six backends, so the finding names
  Claude-Sonnet-5 and GPT-5.6-Terra and says that the row names no other.
- QUIZ-799-8. The `-92` figure of 53.60 percent belongs to "external factors,
  mainly unclear requirements and missing context". The finding and the table
  keep that whole label, and do not give the figure to unclear requirements
  alone.
- QUIZ-799-9. Lesson 9 takes a detective case, as the plan says, and a table
  recap. `-81` and `-82` point in opposite directions, so the lesson draws
  neither as bars (log entry 253). The case is illustrative. Three invented
  clues rule out random variation and model size, and three claim clues
  support the gap.
- QUIZ-799-10. The lesson 9 myth `-85` goes on the `-84` finding. It shares
  both sources ([102], [118]) with `-84`, and it is the direct negation of
  `-84`.
- QUIZ-799-11. The `-81` finding states the limit of the row. In the 2025
  mutation study, larger models resisted the flaws better, so model size is
  not irrelevant (log entry 18).
- QUIZ-799-12. Lesson 9 sets no `seeLessonId`. The next lesson of the group,
  `when-asking-pays-off`, comes in QUIZ-800, and the build fails a link to a
  lesson that does not exist (QUIZ-753-3). QUIZ-800 adds the link.
- QUIZ-799-13. The own read found two overclaims. The `-15` finding said
  "writes code" in the present tense for a 2024 result, and it now says "Code
  models wrote code". The `-81` finding said "minor flaws" for the larger
  models, and it now keeps the words of the boundary.
- QUIZ-799-14. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` graphic and a detective case,
  which other areas draw. Plan Step 9 looks at every lesson of the area at
  both widths.
- QUIZ-799-15. Gap: while other batches ran on the same machine, the first
  test of some domain and server files failed with "Test timed out in
  5000ms". With `--testTimeout=60000`, the domain, server and frontend suites
  passed in full. The batch changed no timeout and no test setup.
- QUIZ-799-16. The fresh read found three slips, and each one held against
  its row. The `-14` finding gave GPT-5-Coder to the recognition study. Now
  it goes with the separate eleven-agent study. The `-82` alt text gave the
  10 models and the near-zero result to both studies. Now the second study
  keeps only its own result, that LiveCodeBench was more resilient to
  defects. The `-82` finding text had the same slip, and the batch fixed it
  too. The `-82` detective clue now names one 2026 study, because only the
  first study names the restatement.
- QUIZ-800-1. The worktree started at `d59f4fc8` on `main`, not at `0349e4a2`.
  The tree was clean and the new branch had no commits. So
  `git checkout -B quiz-800-agent-specs 0349e4a2` moved the branch to batch 1.
- QUIZ-800-2. The worktree has no Gaps & Clarification group, because QUIZ-799
  runs in parallel. So `groups.ts` adds the group with lessons 10 to 12 only.
  At the merge, lessons 7 to 9 go before lesson 10 in the one group, and the
  test literals take both batches.
- QUIZ-800-3. Lesson 10 takes one gap guesser round, on the 74 percent of
  `-17`, with `low` and `high` at 74. The question and the reveal keep "up
  to". The GPT-4 figures of the boundary go in an aside, because the row
  names a model only for them (log entry 195).
- QUIZ-800-4. Lesson 10 orders its findings `-17`, `-18`, `-93`. The chance
  to ask is the case of the reader. The instruction that tells the agent when
  to ask comes next, and `-93`, the remedy for `-18`, comes last.
- QUIZ-800-5. Lesson 11 orders its findings `-86`, `-19`, `-87`: the kind of
  question, then which gaps matter, then how many questions. The `-87` round
  uses 1.5 to 2.7 with the unit " times", and the reveal gives the 2025
  tool-calling study with no model. The tau-Bench and NLP studies go in an
  aside, because they are not code.
- QUIZ-800-6. In the lesson 12 lineup, the `-91` and `-90` rows state "no
  better". A bin "The second one did better" then gets no card. So the bins
  are "The first one did better" and "The first one did not win out"
  (QUIZ-760-2).
- QUIZ-800-7. `-88` stays in lesson 12, not lesson 10. It compares a
  checklist with clarifying questions as two inputs to the document. Lesson
  12 orders its findings `-91`, `-90`, `-88`, so the step before the run that
  did better comes last.
- QUIZ-800-8. Lesson 12 has no `seeLessonId`. The next lesson,
  `planning-before-the-code`, is not in this worktree, and the build fails a
  link to no lesson. Batch 5 (QUIZ-801) adds the link (QUIZ-753-3).
- QUIZ-800-9. Gap: the batch did not look at each page at 1280 px and 375 px.
  The lessons use only the `table` and `lineup` graphics, which other areas
  draw. Plan Step 9 looks at every lesson of the area at both widths.
- QUIZ-800-10. Gap: the test suites failed on time, not on content. About 60
  node processes ran on the machine. The domain test "have no problems" took
  12 seconds against the 5-second default, and the server suite timed out in
  other files. With `--testTimeout=60000`, the server and frontend suites
  passed. The domain suite then failed one random game test, a different one
  on each run, and no lesson test. The batch did not change a timeout or a
  game test.
- QUIZ-800-11. A fresh read found four slips, and each one held against its
  row. The lesson 10 alt now says that both F1 gains came from the one
  ALFWorld study. The lesson 11 alt and the `-87` table row now give the 1.5
  to 2.7 times figure to the 2025 tool-calling agents only. The `-90` badge
  of lesson 12 now says "Two 2026 studies, models not named", because the
  count of six models is true of the benchmark only.
- QUIZ-801-1. The worktree started at `d59f4fc8`, not at `0349e4a2`. The tree
  was clean and the new branch had no commits, so `git switch -C` put the
  branch on `0349e4a2` before any edit.
- QUIZ-801-2. Lesson 13 orders its findings `-29`, `-102`, `-94`, `-95`. A
  plan or no plan is the case of the reader. Several plans and the author of
  the plan come next. The link between plan quality and the result, with its
  low pass rate, is the limit and comes last.
- QUIZ-801-3. Lesson 13 takes three gap guesser rounds, on 77.0 percent
  (`-102`), about 18 points (`-94`) and 29.84 percent (`-95`). Each value is
  in the claim text. The `-94` round takes the 18 points, not the relative
  figures, because a relative gain is not the same unit as the other rounds.
- QUIZ-801-4. The `-29` row is strong and names 2023 models without names,
  GPT-4o for 2024 and GPT-4 for 2023. The 2026 architecture-document case
  study goes in an aside, because the finding reads whole without it.
- QUIZ-801-5. The `-94` ground-truth plans are an upper bound. So the
  lesson 13 ship-it scenario states that the team already knows how the
  feature must be built, the condition under which `-94` refutes its option
  (QUIZ-756-4).
- QUIZ-801-6. Lesson 14 orders its findings `-36`, `-32`, `-99`, and the myth
  `-33` goes on the `-32` finding. The myth is the direct negation of `-32`,
  and it shares source [31] with `-32` (QUIZ-760-4).
- QUIZ-801-7. In lesson 14, the `-32` plan reminders and the 2025 figure of
  18.5 percent go in an aside of the `-32` finding. The plan reminders belong
  to `agentic_coding`, by the `-32` boundary, so the aside names that lesson
  topic with no link (log entry 61).
- QUIZ-801-8. The `-99` boundary gives two 2026 sources, and neither names a
  model. The finding says so, and it says that only the second source is on
  code.
- QUIZ-801-9. The lesson 15 lineup takes three bins, with "Almost the same"
  for `-103` (QUIZ-758-1). The `-96` card takes the form "No plan, against a
  subpar plan" in the first bin, so that no bin is empty (QUIZ-771-2). The
  `-97` card goes in the second bin.
- QUIZ-801-10. The lineup graphic has no `claimIds` field in `lesson.ts`, so
  the lesson 15 recap carries no claim list. The batch 1 lineup has none too.
- QUIZ-801-11. The lesson 15 myth `-104` goes on the `-96` finding. The myth
  is the direct negation of `-96`, and it shares source [122] with it.
- QUIZ-801-12. The `-103` ship-it option holds only for end users. So the
  lesson 15 scenario gives the plan mode to a group of end users who build
  spreadsheets (QUIZ-756-4).
- QUIZ-801-13. The chain: lesson 13 links to lesson 14, and lesson 14 links to
  lesson 15. Lesson 15 takes the Overlap link `checking-a-plan-and-stepping-in`,
  as the plan says (QUIZ-760-3).
- QUIZ-801-14. In the worktree, the Gaps & Clarification group does not exist
  yet, because batches 3 and 4 run in parallel. So the group-title literal
  reads `['Spec Content & Structure', 'Plans & Decomposition']`, and the
  reading-order literal holds two groups. The merge must put the Gaps &
  Clarification group between them.
- QUIZ-801-15. Gap: `the shipped lessons > have no problems` in
  `domain/tests/lesson-check.test.ts` failed on its 5000 ms timeout. It took
  16 s alone. The build ran the same check and printed no problem. The batch
  did not change the test or its timeout. This needs a ticket in `docs/backlog/`,
  which another piece of work owns in this folder, so the batch did not file
  it.
- QUIZ-801-16. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` and `lineup` graphics, which other
  areas draw. Plan Step 9 looks at every lesson of the area at both widths.
- QUIZ-801-17. A fresh read found four slips, and each one held against its
  row. The `-29` table cell and badge now say "models partly named", because
  the self-planning line names only "2023 models". The `-97` lineup card label
  now carries the condition of the row, "that do not match the model's own
  problem-solving strategy". The lesson 13 takeaway now says "search over
  several plans rather than resample the code", because `-102` is a search,
  not a retry after a failure. `checking-a-plan-and-stepping-in` covers plan
  approval and stepping in, not periodic plan reminders, and no lesson covers
  the reminders. So the `-32` aside lost its pointer sentence. This replaces
  the pointer in QUIZ-801-7.
- QUIZ-802-1. The worktree started at `d59f4fc8` on `main`, not at
  `0349e4a2`. The new branch had no commits and the tree was clean, so
  `git reset --keep 0349e4a2` moved the branch to batch 1 before any edit.
- QUIZ-802-2. The worktree has only the Spec Content & Structure group.
  This batch adds the Plans & Decomposition group, which QUIZ-801 also opens,
  and the Acceptance Criteria & Tests group. The destructure in `groups.ts`
  skips Gaps & Clarification, which QUIZ-798 to QUIZ-800 add. The group-title
  literal has three titles in this worktree, so the merge must join it with
  the QUIZ-801 literal.
- QUIZ-802-3. The `-34` row gives two sets of figures, and the boundary
  lists the 2023 GPT-3.5-era models before the 2025 code study, in the order
  of the claim. Lesson 16 maps 28.3, 27 and 33 points to the 2023 tasks and
  27.69 percent to the 12 open LLMs on code in 2025. The gap guesser round
  uses 27.69 percent only.
- QUIZ-802-4. The lesson 16 myth `-35` goes on the `-34` finding. Its
  boundary states the `-34` result, and it shares sources [33] and [34] with
  `-34`.
- QUIZ-802-5. Lesson 16 orders its findings `-34`, `-100`, `-101`. The
  full split up front is the case of the reader. A plan that changes during
  the run comes next, and the fixed human workflow that can still win is the
  limit. The 2023 ALFWorld and MiniWoB++ figures of `-100` go in an aside.
- QUIZ-802-6. Lesson 17 orders its findings `-30`, `-31`, `-98`, `-37`:
  edits to an existing repository, the plan as a small hand-off, a plan for a
  new repository, then the limit of about half of the requirements. The four
  groups of `-98` go in an aside. The 27.3 and 35.8 points go to the row, not
  to one study, because the boundary maps no figure to one group.
- QUIZ-802-7. The `-31` round is a bound, "under 5 percent", so `low` and
  `high` are 5 and the question and the reveal keep "under" (QUIZ-755-2).
  The `-120` round is the same case, "below 60 percent".
- QUIZ-802-8. The `-38` text gives no cause. So lesson 18 states "Faults in
  the code were replicated in its tests" as its own sentence, not as a
  "because" clause.
- QUIZ-802-9. Lesson 18 has no `seeLessonId`. Its next lesson,
  `telling-the-agent-to-write-tests`, is in QUIZ-803, and the build fails a
  `seeLessonId` that names no lesson (QUIZ-753-3). QUIZ-803 adds the link.
- QUIZ-802-10. The fresh read of the short strings changed six checks. Each
  one now keeps the model of its row, or "model not named", or the tool.
- QUIZ-802-11. Gap: `lesson-check.test.ts` "have no problems" failed on its
  5000 ms timeout in the full domain run. It took 9.5 s. It passed with
  `--testTimeout=60000`, and the domain build runs the same check and passes.
  Two `role-test-crediting.test.js` tests failed in the full server run and
  passed alone. The batch changed neither test, so it did not fix them.
- QUIZ-802-12. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` graphic. Plan Step 9 looks at
  every lesson of the area at both widths.
- QUIZ-802-13. A fresh read found four slips, and each one held against its
  row. The `-98` boundary gives the 27.3 and 35.8 points only to RPG, or
  ZeroRepo, against Claude Code in 2025. So the finding, the alt text, the
  table row and the reveal now give the figures to that study, and "four
  studies" keeps the direction only. This replaces the figure part of
  QUIZ-802-6. The `-31` reveal now names GPT-4o and Qwen 2.5 Coder 32B and
  72B. The `-120` alt text and the lesson 16 alt text now keep the limit of
  the abstract, in the words of each row.
- QUIZ-803-1. The worktree started at `d59f4fc8` on `main`, not at `0349e4a2`.
  The tree was clean, so the batch branch was moved to `0349e4a2` before any
  edit.
- QUIZ-803-2. The worktree has no Acceptance Criteria & Tests group, because
  QUIZ-802 opens it in parallel. This batch adds the group in `groups.ts` with
  its own three lessons, and grows the group-title literal in
  `domain/tests/lessons.test.ts`. The merge with QUIZ-802 must join the two
  group entries, with lesson 18 first.
- QUIZ-803-3. The lesson 19 myth `-41` goes on the `-40` finding. The myth is
  the direct negation of `-40`, and the two rows share source [40].
- QUIZ-803-4. Lesson 19 orders its findings `-40`, `-114`, `-121`. The one
  line in the prompt is the case of the reader. The enforced test-first loop
  comes next, and the limit of tests generated once comes last.
- QUIZ-803-5. The lesson 19 detective case is illustrative. Two invented
  clues rule out the model and the test count, and the `-40` and `-114` clues
  name the culprit. `-121` stays out of the case, because the case needs no
  clue on regenerated tests.
- QUIZ-803-6. The lesson 20 myth `-123` goes on the `-122` finding. The two
  rows share source [158], and the myth boundary states the 6.08 and 1.82
  percent of `-122`.
- QUIZ-803-7. The `-122` row does not map the two figures to the two Qwen
  models. The finding names both models and does not say which model gave
  which figure. The `-123` row gives the 6.08 percent as the result with no
  intervention, so the finding heading names that baseline.
- QUIZ-803-8. Lesson 20 takes one gap guesser round, on the 70 percent of
  `-122`. A second round on the 32 percent adds no new mechanism.
- QUIZ-803-9. Lesson 21 takes one gap guesser round, on the 12 to 26 points
  of `-112`, with `low` 12 and `high` 26.
- QUIZ-803-10. Lesson 21 has no `seeLessonId`. The next lesson of the group,
  `formal-contracts-in-the-spec`, comes in QUIZ-804, and the build fails a
  link to a lesson that does not exist (QUIZ-753-3). QUIZ-804 or the merge
  adds the link.
- QUIZ-803-11. The sentence read changed two strings. The `-114` check said
  "one study", and its boundary does not. The `-122` heading said "no test
  context", which is the `-123` wording for TDD instructions, not the baseline
  of `-122`.
- QUIZ-803-12. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` graphic and a detective case, which
  other areas draw. Plan Step 9 looks at every lesson of the area at both
  widths.
- QUIZ-803-13. Gap: the server suite failed one to four tests in each full
  run, a different set each time, with times of 5 to 11 seconds. Each failed
  file passed alone. The cause is load from parallel batches on the machine,
  not the lesson data. The batch did not change a server test for it. After
  the last rebuild, `lesson-check.test.ts` in `domain/` also timed out at
  5000 ms. With `--testTimeout=60000` on the command line, all 827 domain
  tests passed.
- QUIZ-803-14. A fresh read found three slips, and each one held against its
  row. The lesson 21 opener lost the clause on stale tests, because no row
  states it. The `-121` finding, badge and table cell now say "small", the
  word of the row. The first lesson 20 ship-it option now names the myth
  `-123` beside the `-122` finding, because the myth rules out its TDD half.
- QUIZ-804-1. The worktree started at `d59f4fc8`, not at `0349e4a2`. The new
  branch had no commits and the tree was clean, so a fast-forward merge moved
  it to `0349e4a2` before any edit.
- QUIZ-804-2. The worktree has no Acceptance Criteria & Tests group, because
  QUIZ-802 opens it in parallel. This batch adds that group with lessons 22
  and 23, and the Drafting & Reviewing Specs group with lesson 24. The merge
  must keep lessons 18 to 21 before lesson 22 in the group.
- QUIZ-804-3. Lesson 22 orders its findings `-117`, `-43`, `-24`, `-116`.
  Conditions in the specification are the smallest change. A full formal
  specification has the largest effect, and `-116` gives the limit of prose
  on top of a formal specification.
- QUIZ-804-4. Lesson 22 takes two gap guesser rounds, on the 9.8 points of
  `-43` and the 95 percent of `-24`. Both values are in the claim text. The
  2021 figure of `-24` and the language figures of `-116` are in the boundary
  only, so they go in asides.
- QUIZ-804-5. The `-24` row says "on real issues", not "resolved". The step 5
  read changed the table cell and the gap guesser question to the words of
  the row.
- QUIZ-804-6. Lesson 24 orders its findings `-25`, `-23`, `-76`. The agent
  that writes its own specification is the case of the reader. The general
  difficulty comes next, and the shape of the failure comes last.
- QUIZ-804-7. The lesson 24 myth `-26` goes on the `-25` finding. The myth
  boundary states the result of `-25`, and the two rows share source [24].
- QUIZ-804-8. `-23` names a model only for a boundary figure, Gemini 3.1 Pro
  on Verus. The finding says that the row does not name the 15 models, and
  the aside gives Gemini 3.1 Pro with its figure only (log entry 195). `-76`
  names GPT-4-era models only for the 2023 study, so the finding says that
  the row does not name the five 2026 models.
- QUIZ-804-9. Lesson 24 has no `seeLessonId`. The next lesson,
  `reviewing-a-requirements-document`, is in QUIZ-805, and the build fails a
  link to a lesson that does not exist (QUIZ-753-3). The merge of QUIZ-805
  adds the link.
- QUIZ-804-10. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` graphic, which other areas draw.
  Plan Step 9 looks at every lesson of the area at both widths.
- QUIZ-804-11. Gap: under the load of the parallel batches, the domain and
  server suites timed out at the default limits of 5 and 10 seconds. A rerun
  with `--testTimeout 60000`, and `--hookTimeout 60000` for the server,
  passed every test. No test changed for this.
- QUIZ-804-12. The fresh read found no overclaim. The `-23` table cell in
  lesson 24 said "repository-level specification tasks", and the row says
  "repository-level executable specification tasks". The cell now keeps the
  term of the row.
- QUIZ-805-1. The worktree started at `d59f4fc8` on `main`, not at
  `0349e4a2`. The tree was clean, so `git reset --keep 0349e4a2` moved the
  new branch `quiz-805-agent-specs` to the base that the brief names.
- QUIZ-805-2. The worktree has no Drafting & Reviewing Specs group, because
  QUIZ-804 opens it in parallel. This batch adds the group in `groups.ts`, as
  the fifth category of `AGENT_SPECS_CATEGORIES`, and adds its title to the
  group-title literal in `domain/tests/lessons.test.ts`. The merge must keep
  one group, with the QUIZ-804 lesson 24 before lesson 25.
- QUIZ-805-3. Lesson 25 keeps `-67`, as the plan says. Its row grades review
  and writing together, and its first result is on requirement review, the
  subject of lesson 25.
- QUIZ-805-4. The lesson 25 myth `-80` goes on the `-64` finding. The myth
  boundary states the 47 percent of `-64`, and it shares source [65] with it.
- QUIZ-805-5. The 0.39 and 0.43 precision values of `-64` go in an aside. The
  finding reads whole without them.
- QUIZ-805-6. The lesson 25 gap guesser round on 44.4 percent of `-27` comes
  before the `-64` finding, which states the 47 percent of its own row. The
  guess page comes first, so no figure shows before the guess.
- QUIZ-805-7. Lesson 26 takes one gap guesser round on the rank correlations
  of `-68`, 0.53 to 0.65, with an empty unit, as `agentic_coding-107` has.
- QUIZ-805-8. Lesson 27 takes two rounds: 70 percent of `-72`, and the 1.6 to
  3.2 percent of misleading arguments of `-78`. The `-78` recall and
  precision values stay in the finding. The `-72` boundary does not map the
  70 percent to one of its two studies, so the reveal gives it to "2026
  expert review", the words of the row.
- QUIZ-805-9. The `-62` finding leaves out the 2023 ChatGPT result, for
  length. The badge and the idea keep the 2023 start of the row.
- QUIZ-805-10. The `-72` acceptance-criteria figure, 86.7 percent, goes in an
  aside, because it is a second measure of the same pipeline.
- QUIZ-805-11. Lesson 27 has no `seeLessonId`. The next lesson,
  `eliciting-requirements-with-a-model`, is in QUIZ-806, and the build fails a
  link to a lesson that does not exist (QUIZ-753-3). The merge of QUIZ-806
  adds the link. Lesson 24 of QUIZ-804 links to lesson 25.
- QUIZ-805-12. Gap: the batch did not look at each page at 1280 px and 375 px,
  as QUIZ-797-11 also did not. The lessons use only the `table` graphic. Plan
  Step 9 looks at every lesson of the area at both widths.
- QUIZ-805-13. The first domain and server test runs failed three tests on
  the 5000 ms timeout (`lesson-check.test.ts`, `folklore-questioner.test.ts`
  and `role-test-crediting.test.js`). With `--testTimeout=120000`, all tests
  passed. The cause is load on the machine from parallel batches, not this
  change.
- QUIZ-805-14. A fresh read gave three findings, and a read of each row
  confirmed all three. The `-72` boundary says "model not named in the
  abstract" for the first study only, and it names no model for the second.
  So the alt text, the finding text, the badge, the table cell, the check and
  the reveal now say only what the row says. The `-65` table cell now reads
  "GPT-4, and ten OpenAI and Anthropic models". The `-65` badge stays as it
  is, because the longer text has 10 words, over the badge limit of 8. The
  `-27` table cell now repeats its badge, "One benchmark, 2026, GPT-5.4 best".
- QUIZ-806-1. The worktree started at `d59f4fc8`, not at `0349e4a2`. The
  tree was clean and the new branch had no commits, so `git switch -C` moved
  the branch to `0349e4a2` before any edit.
- QUIZ-806-2. The worktree has no Drafting & Reviewing Specs group, because
  QUIZ-804 opens it in parallel. This batch adds the group with lessons 28 and
  29, and the Spec-Driven Workflow group with lesson 30. The group-title
  literal grows to three titles. The merge with QUIZ-804 and QUIZ-805 must put
  lessons 24 to 27 before lesson 28 in that group.
- QUIZ-806-3. Lesson 28 orders its findings `-69`, `-71`, `-70`. The model
  that runs the interview is the case of the reader. The follow-up questions
  are the smaller role, and the extraction from a transcript comes last.
- QUIZ-806-4. Lesson 28 takes two gap guesser rounds on `-70`, one for
  ChatGPT-5 (67 percent) and one for DeepSeek-V3 (62 percent). Both values are
  in the claim text. Each question gives the start value, because the claim
  states the rise from that value.
- QUIZ-806-5. The `-70` baseline study of 2025 goes in an aside. The finding
  reads whole without it, and the gap guesser shows the guess on that page.
- QUIZ-806-6. Lesson 29 orders its findings `-73`, `-75`, `-74`, `-77`. The
  direct translation by a general model is the case of the reader. A smaller
  fine-tuned model and a person who checks small pieces come next. The
  one-way ambiguity signal of `-77` is the limit, so it comes last.
- QUIZ-806-7. The `-73` finding leaves out the 2 percent of few-shot
  GPT-3.5, because the `-75` finding states it. One figure on two pages is a
  finding stated twice.
- QUIZ-806-8. The `-73` gap guesser round uses 8.6 percent, an upper bound.
  So `low` and `high` are 8.6, and the question and the reveal keep "at most"
  (QUIZ-755-2).
- QUIZ-806-9. The `-74` boundary lists three studies with no statement about
  which study gives the 1.57 and 10.83 figures. So the finding gives the
  figures to the row, not to one study (log entry 188).
- QUIZ-806-10. Lesson 30 has three descriptive rows. The detective case uses
  illustrative clues to rule out the two wrong suspects, and the claim clues
  state the `-56` practice and its decay hedge. The decay keeps the "may" of
  the authors, as the `-56` boundary says.
- QUIZ-806-11. Lesson 30 has no `seeLessonId`. Lesson 31, the next lesson of
  its group, comes from QUIZ-807 and is not in this worktree. The build fails
  a `seeLessonId` that names no lesson, so the merge of QUIZ-807 adds
  `spec-first-moves-the-effort` (QUIZ-753-3).
- QUIZ-806-12. Lesson 29 is the last lesson of Drafting & Reviewing Specs, so
  it links to lesson 30, the first lesson of Spec-Driven Workflow
  (QUIZ-770-4). Lesson 28 links to lesson 29.
- QUIZ-806-13. The step 5 read found two strings that stated more than
  `-70`. The check said "an analogous system", and the row says the artifacts
  of an analogous system. The finding named Claude Sonnet 4.6 among four
  models and did not say that the row leaves some models unnamed. Both
  strings now follow the row.
- QUIZ-806-14. The first full server test run had 7 failures, and the second
  run had 1. Each one was a 5000 ms timeout in a route test, not an assertion
  of lesson data. The failed file passed alone, with `role-track.test.js`.
- QUIZ-806-15. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` graphic and a detective case,
  which other areas draw. Plan Step 9 looks at every lesson of the area at
  both widths.
- QUIZ-806-16. A fresh read found six slips, and each one held against its
  row. The lesson 30 alt now says "the row names no model". The `-55` and
  `-56` clues name one interview and repository study. Each label keeps a
  suffix, because `DetectiveCase.vue` uses the label as its key. The lesson
  30 takeaway now adds a check during each change, so that it answers the
  `-56` finding. The `-70` aside names the transcript-only method as the 2025
  part, and says that 37 and 33 percent are the 2026 results. The `-70` table
  cell now equals its badge. The `-77` check names 2026 studies, because the
  boundary gives the agreement limit to 2026 code models, not to the
  hemodialysis study.
- QUIZ-807-1. The worktree started at `d59f4fc8` on `main`, not at `0349e4a2`.
  The tree was clean, so `git checkout -B quiz-807-agent-specs 0349e4a2` put
  the new branch on the stated base before any edit.
- QUIZ-807-2. The worktree has no Spec-Driven Workflow group, because
  QUIZ-806 opens it in parallel. This batch adds the group with lessons 31 to
  33 only. The merge must put lesson 30 first in the group, and must grow the
  group-title and reading-order literals of `domain/tests/lessons.test.ts`
  once.
- QUIZ-807-3. Lesson 31 takes one gap guesser round, on the 58 percent of
  `-59`. The 92 percent is the other side of the same pair, and the question
  names first versions as the baseline without the figure.
- QUIZ-807-4. The lesson 31 myth `-60` goes on the `-58` finding. Its boundary
  states the 41 turns and the planning and review costs of the `-58` sources
  [52] and [53]. The `-58` finding leaves out the 41 turns, so the figure
  appears once, in the myth.
- QUIZ-807-5. Lesson 32 orders its findings `-46`, `-50`, `-49`, `-47`. The
  effort setting is the smallest change to the case of the reader. A cheaper
  model comes next, then the format that helps a weaker model, and the limit
  for frontier agents comes last.
- QUIZ-807-6. The lesson 32 myth `-45` goes on the `-49` finding. The myth
  boundary names the study of `-49` as the contradiction, and it shares
  source [48] with `-49`. The myth leaves out the 19 of 22 tasks, because the
  `-47` finding states them.
- QUIZ-807-7. The `-49` row names Sonnet 4.6, GPT-5 and Gemini Flash among six
  models. The finding names these three and says that the row does not name
  the other three (QUIZ-756-2). The `-50` row says "Sonnet" with no version,
  so the `-50` strings keep "Sonnet".
- QUIZ-807-8. The lesson 32 gap guesser takes the 89 percent of `-46` and the
  1,000 to 10,000 lines of `-47`. Both are in the claim text.
- QUIZ-807-9. The `-03` row names the model families Claude Sonnet and Haiku
  with no version. The finding names the families and says that the row names
  no model version.
- QUIZ-807-10. The `-51` remedy refers to "the loss" of the transfer that the
  contested row `-10` grades. The finding keeps the words "much of the loss"
  and gives no size for the loss, because `-10` is not a lesson claim.
- QUIZ-807-11. Lesson 33 has no `seeLessonId`. Its next lesson,
  `when-the-spec-and-the-code-drift`, comes in QUIZ-808, and the build fails a
  `seeLessonId` that names no lesson (QUIZ-753-3). QUIZ-808 or the merge adds
  the link.
- QUIZ-807-12. The sentence read changed three short strings. The `-50`
  table cell now names Sonnet and Gemini Flash with the self-validation
  figures. The `-04` table cell now says "single-agent ceiling", the words of
  the row. The `-45` myth now says "A 2026 controlled study contradicts it",
  the words of its boundary.
- QUIZ-807-13. Gap: the batch did not look at each page at 1280 px and 375 px.
  The lessons use only the `table` graphic, which other areas draw. Plan Step 9
  looks at every lesson of the area at both widths.
- QUIZ-808-1. The worktree started at `d59f4fc8` on `main`, not at
  `0349e4a2`. The tree was clean, so the batch branch moved to `0349e4a2`
  with `git checkout -B` before any edit.
- QUIZ-808-2. The worktree had no Spec-Driven Workflow group. The batch adds
  it to `groups.ts` with lessons 34 and 35 only, and adds its title to the
  group-title literal. QUIZ-806 opens the same group in parallel, so the merge
  joins the two lists in plan order.
- QUIZ-808-3. Lesson 34 takes two gap guesser rounds, both on `-54`: 67 to 94
  percent and 21 to 43 points. Both ranges are in the claim text.
- QUIZ-808-4. Lesson 34 orders its findings `-52`, `-53`, `-54`. The old
  document is the case of the reader. The pull toward the old design comes
  next, and the limit of a model check on drift comes last.
- QUIZ-808-5. The `-52` boundary agrees with "a 2026 study". Its sources are
  [49] and [50], and [50] is the `-53` study. So the finding calls it "a 2026
  study" and names no model, as both rows name none.
- QUIZ-808-6. Lesson 35 orders its findings `-57`, `-12`, `-11`. The spread of
  the practice is the case of the reader. The correlation with bug fixes comes
  next, and the small gain of an extra pipeline step comes last.
- QUIZ-808-7. Lesson 35 takes one round on `-12` (11.8 percent) and one round
  on `-11` (0.15 points on the 1 to 5 score). The round on `-11` uses the
  points, not the 3.0 percent, so that the guess is on the score scale.
- QUIZ-808-8. The `-12` boundary gives r=0.61 from a second 2026 report. The
  paragraph reads whole without it, so it goes in an aside of the `-12`
  finding.
- QUIZ-808-9. The `-57` row names 17 tools and Kiro, not a model. Its badge
  and table row say "models not named" (QUIZ-757-3).
- QUIZ-808-10. Lesson 35 has no `seeLessonId`. It is the last lesson of the
  area, and the plan gives it no Overlap link. Its `notCovered` names the
  subject of lesson 30, which is not in this worktree.
- QUIZ-808-11. The batch read of each string against its row changed two
  strings. The `-57` table row said "mostly drafted by an AI tool", and now
  keeps "more often drafted by an AI tool and then curated than written by
  hand". The `-54` aside now limits its confidence sentence to six of the
  seven models.
- QUIZ-808-12. Gap: the batch did not look at each page at 1280 px and
  375 px. The lessons use only the `table` graphic. Plan Step 9 looks at
  every lesson of the area at both widths.
- QUIZ-808-13. Under load from the parallel batches, four tests timed out at
  5 seconds in `domain/` and `server/`. They passed with `--testTimeout=60000`.
  The batch changed no timeout in a test file.
- QUIZ-808-14. The fresh read found no overclaim and three small fixes. The
  `-12` table cell now has the badge text, with "correlational". The `-11`
  badge and table cell both say "One 2026 study, 128 runs, model not named".
  The `-52` finding now says "consistent with a 2026 study", the words of its
  row.

- E56-read-1. The whole-area read listed 16 findings. Each boundary confirmed
  its finding, so all 16 are fixed. The `-46`, `-117`, `-59`, `-03` and `-11`
  boundaries never say "one study", so "One 2026 study" became "A 2026 study"
  in the text, check, alt and reveal. The badges lead with the year and a
  count from the boundary: "2026, 90 runs", "2025, one system", "2026, 24
  trials", "2026, Claude Sonnet and Haiku" and "2026, 128 runs".
- E56-read-2. The `-108` boundary says "One study", so that finding keeps
  "One 2025 study". The fix moves the sentence on the guidance after that
  sentence and opens it with "In that 2025 study", so that it does not read
  against the 2026 study of `-105` in lesson 4.
- E56-read-3. The `-70` claim text pairs 37 with ChatGPT-5 and 33 with
  DeepSeek-V3, but no row says that these are 2026 results. The aside sentence
  went, as the read asked, and the finding text keeps the pairs of the claim.
- E56-read-4. The `-56` detective clue "only when a change was finished" stays.
  It is a fact of the illustrative case, not of the row. The suspect and the
  solution now say "mainly", the word of the row.
- E56-read-5. The `-98` and `-94` table badges differed from their finding
  badges before this read. Both table badges now copy the finding badge,
  because the fix touched those rows.
- E56-read-6. The `-124` text now says "reproduction steps written in prose".
  The `-06` boundary gives that wording for the same source [161].
- E56-read-7. Not fixed, because the read did not list it: the `-124` finding
  badge "One study, 2026, seven models not named" differs from its table badge
  "One 2026 study, seven models not named".

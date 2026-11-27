# AI-Assisted Workflow lesson plan

Written on 2026-11-24, for E58. The plan puts every AI-Assisted Workflow
claim that keys a question and has no lesson into one lesson. It copies the
shape of `docs/notes/2026-11-22-llm-apis-lesson-plan.md`. The batches run
from QUIZ-828 to QUIZ-839. QUIZ-840 closes the epic, and QUIZ-841 records the
stale counts.

## The measure

`claims-without-lesson.mjs ai_workflow` listed **113 claims** with no lesson
on 2026-11-24. AI-Assisted Workflow has no lesson yet. No lesson of another
area names an `ai_workflow` claim.

The ledger `docs/research/practice/ai_workflow.md` holds 128 rows: 3 strong,
110 moderate, 9 folklore, 4 contested and 2 retired. **Fifteen rows are out
before the list.** No lesson in this plan uses them as a finding:

- The four contested rows `-05`, `-13`, `-21` and `-35`. A myth must be
  folklore, so a contested row cannot be the myth of a lesson. They key no
  question.
- The two retired rows `-22` and `-31`. QUIZ-493 gave both findings to
  `ai_code_review` under ADR 0003. They key no question.
- The nine folklore rows. Each one keys a distractor, so each one is the myth
  of one lesson, below. The script lists no folklore row.

All 113 listed claims go into a lesson. That gives **113 claims in 35
lessons**, about 3.2 claims a lesson.

## The lessons

One mechanism a lesson, grouped by the five categories, in the order of
`ai-workflow-categories.ts`. Each claim sits in the group of the questions
that it keys. The developer scan of 2026-11-24 found that each keyable claim
keys questions of one category only. The number gives the reading order, so
`groups.ts` takes the lessons in table order. A folklore claim goes in as a
myth only if its boundary contradicts the lesson claims directly. Each batch
reads every row again before it writes, and it can move a claim to another
lesson of the plan.

The games column names the games that the claims can carry. "Gap" is a gap
guesser, and its value is in the claim text, by a read on 2026-11-24. "Ship"
is a ship-it with `hook: true`. "Lineup" is a lineup graphic in `show`.
"Detective" is a detective case. "Boss" is the count of bank questions that
the boss fight picks for the lesson, with the count of distinct keyed
questions in brackets, from the `Questions` column of the ledger. Each
question keys one claim, so the distinct count is the sum of the key
references of the lesson claims.

| # | Category | Id | Lesson | Claims | Myth | Games | Boss |
|---|---|---|---|---|---|---|---|
| 1 | Productivity & Measurement | `the-size-of-the-speed-gain` | The size of the speed gain | -01, -02, -49 | | Gap (-01, -49), Ship | 5 (12) |
| 2 | Productivity & Measurement | `what-developers-think-they-gained` | What developers think they gained | -06, -26, -64 | -07 | Gap (-06), Ship | 5 (12) |
| 3 | Productivity & Measurement | `from-task-gains-to-shipped-work` | From task gains to shipped work | -30, -32, -86 | -28 | Gap (-30, -32), Ship | 5 (11) |
| 4 | Productivity & Measurement | `counting-output-in-telemetry` | Counting output in telemetry | -87, -100, -81 | | Gap (-87, -81), Ship | 5 (11) |
| 5 | Productivity & Measurement | `why-one-measure-is-not-enough` | Why one measure is not enough | -46, -83, -102 | | Detective, Ship | 5 (11) |
| 6 | Productivity & Measurement | `the-team-decides-the-value` | The team decides the value | -47, -85, -82 | -27 | Detective, Ship | 5 (10) |
| 7 | Productivity & Measurement | `who-adopts-the-tool-and-why` | Who adopts the tool, and why | -84, -99, -101, -103 | | Gap (-101), Ship | 5 (13) |
| 8 | Task & Setting Fit | `experts-on-code-they-know` | Experts on code they know | -03, -04, -48 | | Gap (-03), Ship | 5 (12) |
| 9 | Task & Setting Fit | `when-the-task-gets-harder` | When the task gets harder | -23, -80, -109 | | Lineup, Ship | 5 (11) |
| 10 | Task & Setting Fit | `the-tasks-developers-hand-over` | The tasks developers hand over | -24, -66, -107, -98 | | Lineup, Ship | 5 (13) |
| 11 | Task & Setting Fit | `completion-or-chat` | Completion or chat | -25, -50, -105 | | Lineup, Ship | 5 (10) |
| 12 | Task & Setting Fit | `faster-at-what-you-already-know` | Faster at what you already know | -67, -71, -104 | | Lineup, Ship | 5 (11) |
| 13 | Task & Setting Fit | `what-developers-want-to-delegate` | What developers want to delegate | -51, -108, -97 | | Detective, Ship | 5 (10) |
| 14 | Task & Setting Fit | `niche-languages-and-other-work` | Niche languages and other work | -68, -110, -69, -106 | | Lineup, Ship | 5 (13) |
| 15 | Learning & Skill Formation | `higher-scores-without-more-learning` | Higher scores without more learning | -10, -11, -116 | -15 | Lineup, Ship | 5 (10) |
| 16 | Learning & Skill Formation | `what-students-keep-afterwards` | What students keep afterwards | -33, -92, -112, -93 | | Lineup, Ship | 5 (12) |
| 17 | Learning & Skill Formation | `the-assistant-learners-like-best` | The assistant learners like best | -34, -94, -37 | -54 | Detective, Ship | 5 (9) |
| 18 | Learning & Skill Formation | `how-the-assistant-is-used` | How the assistant is used | -14, -113, -115, -111 | | Lineup, Ship | 5 (14) |
| 19 | Learning & Skill Formation | `structure-around-the-tool` | Structure around the tool | -36, -89, -91, -38 | | Lineup, Ship | 5 (14) |
| 20 | Learning & Skill Formation | `what-learners-think-they-learned` | What learners think they learned | -53, -90, -114 | -52 | Detective, Ship | 5 (11) |
| 21 | Learning & Skill Formation | `a-human-partner-or-an-ai-partner` | A human partner or an AI partner | -57, -58, -55 | -56 | Lineup, Ship | 5 (10) |
| 22 | Comprehension & Onboarding | `fast-work-in-code-you-do-not-know` | Fast work in code you do not know | -12, -17, -78 | | Gap (-12), Ship | 5 (11) |
| 23 | Comprehension & Onboarding | `ai-explanations-as-onboarding` | AI explanations as onboarding | -18, -74, -122, -79 | | Lineup, Ship | 5 (16) |
| 24 | Comprehension & Onboarding | `explanations-that-do-more` | Explanations that do more | -43, -44, -75, -121 | | Gap (-75, -121), Ship | 5 (14) |
| 25 | Comprehension & Onboarding | `tools-for-a-new-codebase` | Tools for a new codebase | -76, -117, -118 | | Detective, Ship | 5 (10) |
| 26 | Comprehension & Onboarding | `where-novices-look-with-ai-help` | Where novices look with AI help | -45, -119, -120 | | Detective, Ship | 5 (11) |
| 27 | Comprehension & Onboarding | `asking-the-ai-instead-of-a-teammate` | Asking the AI instead of a teammate | -42, -73, -72 | | Detective, Ship | 5 (11) |
| 28 | Comprehension & Onboarding | `newcomers-juniors-and-agents` | Newcomers, juniors and agents | -19, -77 | -20 | Lineup, Ship | 5 (7) |
| 29 | Workload & Reliance | `where-the-time-goes` | Where the time goes | -08, -65, -88 | | Gap (-65), Ship | 5 (12) |
| 30 | Workload & Reliance | `the-verification-load` | The verification load | -09, -40, -41 | | Detective, Ship | 5 (12) |
| 31 | Workload & Reliance | `what-adds-to-the-load` | What adds to the load | -39, -95, -96 | | Gap (-39, -96), Ship | 5 (11) |
| 32 | Workload & Reliance | `trust-in-the-assistant` | Trust in the assistant | -16, -29, -124, -123 | | Lineup, Ship | 5 (14) |
| 33 | Workload & Reliance | `how-ai-code-gets-checked` | How AI code gets checked | -62, -63, -59 | -61 | Detective, Ship | 5 (11) |
| 34 | Workload & Reliance | `handing-the-thinking-to-the-ai` | Handing the thinking to the AI | -70, -125, -126 | | Lineup, Ship | 5 (10) |
| 35 | Workload & Reliance | `confidence-and-critical-thinking` | Confidence and critical thinking | -127, -128, -60 | | Lineup, Ship | 5 (10) |

**Every lesson can carry a ship-it.** In each lesson, each finding rules out
one tempting choice. The batch confirms this when it writes the options. If a
lesson fails that test, it follows the no-`shipIt` rule of `writing-a-lesson`.

**Every lesson fills a boss fight.** `bossQuestions` picks up to five
questions, one for each claim before any claim gets a second.
`domain/tests/boss-fight.test.ts` fails a boss fight with fewer than three.
52 listed claims key three questions and 61 key four, and each lesson holds
two claims or more. So each lesson keys seven questions or more. The lowest
count is 7, for lesson 28. The distinct counts of each group add up to 80,
the size of each category in the bank. Each lesson takes `bossFight`, with
`headings.close` set to "Boss fight".

**The page order.** Each lesson sets `order` from its games, as step 4 of
`writing-a-lesson` says:

- A lesson with a gap guesser takes `['idea', 'gapGuesser', 'findings',
  'show', 'shipIt', 'close', 'sources']`.
- A lesson with a detective case takes `['idea', 'findings', 'detective',
  'show', 'shipIt', 'close', 'sources']`.
- A lesson with a lineup takes `['idea', 'findings', 'show', 'shipIt',
  'close', 'sources']`, with the lineup as its `show` graphic.

**The ids are new.** No lesson in another area uses one of the 35 ids, by a
search of `domain/src/lessons/` on 2026-11-24.

**The coverage check.** The script listed these 113 ids on 2026-11-24. Each
one is in the Claims column above exactly once:

- Productivity & Measurement, 22: `-01`, `-02`, `-06`, `-26`, `-30`, `-32`,
  `-46`, `-47`, `-49`, `-64`, `-81` to `-87` and `-99` to `-103`.
- Task & Setting Fit, 23: `-03`, `-04`, `-23` to `-25`, `-48`, `-50`, `-51`,
  `-66` to `-69`, `-71`, `-80`, `-97`, `-98` and `-104` to `-110`.
- Learning & Skill Formation, 24: `-10`, `-11`, `-14`, `-33`, `-34`, `-36` to
  `-38`, `-53`, `-55`, `-57`, `-58`, `-89` to `-94` and `-111` to `-116`.
- Comprehension & Onboarding, 22: `-12`, `-17` to `-19`, `-42` to `-45`,
  `-72` to `-79` and `-117` to `-122`.
- Workload & Reliance, 22: `-08`, `-09`, `-16`, `-29`, `-39` to `-41`, `-59`,
  `-60`, `-62`, `-63`, `-65`, `-70`, `-88`, `-95`, `-96` and `-123` to
  `-128`.

**The myths.** The 9 folklore rows are `-07`, `-15`, `-20`, `-27`, `-28`,
`-52`, `-54`, `-56` and `-61`. Each one keys one distractor or more, by its
Questions column on 2026-11-24, so the build can read it as a myth (QUIZ-826).
Each one is in the Myth column once, on the lesson whose claim its
distractors sit beside:

- `-07` distracts `junior.ts#1` and `staff.ts#2`, which key `-06` (lesson 2).
- `-28` distracts `staff.ts#3`, which keys `-30` (lesson 3).
- `-27` distracts `mid.ts#13` and `staff.ts#47`, which key `-47` (lesson 6).
- `-15` distracts `mid.ts#7` and `staff.ts#5`, which key `-11` (lesson 15).
- `-54` distracts `junior.ts#19`, which keys `-34` (lesson 17).
- `-52` distracts `mid.ts#17`, `staff.ts#72` and `senior.ts#91`, which key
  `-53` (lesson 20).
- `-56` distracts `staff.ts#55` and `staff.ts#92`, which key `-58` and `-57`
  (lesson 21).
- `-20` distracts the four questions that key `-19` (lesson 28).
- `-61` distracts `staff.ts#80`, which keys `-63` (lesson 33).

No folklore row is left out. Task & Setting Fit has no folklore row, so
lessons 8 to 14 have no myth.

## The reading order of the groups

The groups follow the order of the categories file, which its header calls the
order that a player reads them in. The path starts with the size of the gain
and how a team measures it. Then it asks which tasks and settings gain, and
what happens to learning. It closes with the understanding of the code and of
newcomers, and with where the time and the reliance go.

Inside each group, the first lesson is the case that a developer meets first:

- Productivity & Measurement opens with the size of the speed gain in trials.
  Then it shows what developers think they gained, and how the task gain
  shrinks on the way to shipped work. It continues with output in telemetry
  and with why one measure is not enough. It closes with the team that
  decides the value, and with who adopts the tool.
- Task & Setting Fit opens with experts who worked on code they knew. Then it
  shows harder tasks, and the tasks that developers hand over. It continues
  with completion against chat, and with speed on known work. It closes with
  what developers want to delegate, and with niche languages and other work.
- Learning & Skill Formation opens with higher scores and no more learning.
  Then it shows what students keep afterwards, and the assistant that
  learners like best. It continues with how the assistant is used, and with
  the structure around the tool. It closes with what learners think they
  learned, and with a human partner against an AI partner.
- Comprehension & Onboarding opens with fast work in unfamiliar code. Then it
  shows AI explanations as onboarding, explanations that do more, and tools
  for a new codebase. It continues with where novices look with AI help. It
  closes with questions that go to the AI and not to a teammate, and with
  newcomers, juniors and agents.
- Workload & Reliance opens with where the time goes. Then it shows the
  verification load, and what adds to the load. It continues with trust in
  the assistant, and with how AI code gets checked. It closes with the
  thinking that goes to the AI, and with confidence and critical thinking.

## The batches

Three lessons a batch, the upper limit that the skill sets, in plan order.
Batch 12 holds two lessons. QUIZ-840 closes the epic after the last batch.

| Batch | Ticket | Title | Lessons |
|---|---|---|---|
| 1 | QUIZ-828 | Open the area, and write the gain size, self-estimate and production chain lessons | 1 The size of the speed gain, 2 What developers think they gained, 3 From task gains to shipped work |
| 2 | QUIZ-829 | Write the telemetry, measurement and team value lessons | 4 Counting output in telemetry, 5 Why one measure is not enough, 6 The team decides the value |
| 3 | QUIZ-830 | Write the adoption, expert slowdown and harder task lessons | 7 Who adopts the tool, and why, 8 Experts on code they know, 9 When the task gets harder |
| 4 | QUIZ-831 | Write the handed-over task, interaction mode and known work lessons | 10 The tasks developers hand over, 11 Completion or chat, 12 Faster at what you already know |
| 5 | QUIZ-832 | Write the delegation, niche setting and learning gap lessons | 13 What developers want to delegate, 14 Niche languages and other work, 15 Higher scores without more learning |
| 6 | QUIZ-833 | Write the retention, preferred assistant and usage pattern lessons | 16 What students keep afterwards, 17 The assistant learners like best, 18 How the assistant is used |
| 7 | QUIZ-834 | Write the teaching structure, self-assessment and pair partner lessons | 19 Structure around the tool, 20 What learners think they learned, 21 A human partner or an AI partner |
| 8 | QUIZ-835 | Write the unfamiliar code, onboarding explanation and richer explanation lessons | 22 Fast work in code you do not know, 23 AI explanations as onboarding, 24 Explanations that do more |
| 9 | QUIZ-836 | Write the codebase tool, novice reading and teammate question lessons | 25 Tools for a new codebase, 26 Where novices look with AI help, 27 Asking the AI instead of a teammate |
| 10 | QUIZ-837 | Write the newcomer, time shift and verification load lessons | 28 Newcomers, juniors and agents, 29 Where the time goes, 30 The verification load |
| 11 | QUIZ-838 | Write the added load, trust and code check lessons | 31 What adds to the load, 32 Trust in the assistant, 33 How AI code gets checked |
| 12 | QUIZ-839 | Write the offloaded thinking and critical thinking lessons | 34 Handing the thinking to the AI, 35 Confidence and critical thinking |

**Batch 1 opens the area.** It does this setup work in its own commit, before
any other batch starts (`writing-a-lesson`, step 1, log entry E52-3). The line
numbers come from the developer scan of 2026-11-24:

1. Add `domain/src/lessons/ai_workflow.ts`, with `area: 'ai_workflow'` on
   each lesson, a header that names E58 and this plan, and a marked section
   for each batch (`// ---- QUIZ-NNN: lessons X to Y, <category>. ----`).
2. Import the batch array in `domain/src/lessons/index.ts` (the import block
   near line 30), and spread it into `allLessons` before its closing `];`.
3. Add an `ai_workflow` entry to `lessonGroups` in `groups.ts`. Import
   `AI_WORKFLOW_CATEGORIES` and `AIWorkflowCategory` from
   `domain/src/ai_workflow_questions/ai-workflow-categories.ts`, add a typed
   helper and a destructure as the `llm_apis` entry has (lines 8, 53 and 55),
   and add the entry last, before `};`. Add the plan path to the header
   comment (line 23). Each batch adds its lessons to their groups.
4. Add the four `ai_workflow` tier imports and the `lessonBanks` entry in
   `boss-fight.ts` (lines 32 to 35 and 58). Without this entry, each boss
   fight of the area finds no question (log entry E52-1).
5. Add `workflow: counts['ai-workflow']` to the per-area count in
   `server/tests/role-track.test.js` (lines 78 and 79), with the literal 0
   in the setup commit and 3 after batch 1. Each later batch raises it by the
   size of the batch.
6. Update the literals in `domain/tests/lessons.test.ts`: the ordered id list
   (line 15), an `ai_workflow` row in the group reading-order table (line 22),
   and a new per-area block after the `llm_apis` block (after line 175), with
   the ids, the boss counts, the group titles, `areaOf('ai-workflow')` and a
   bank length of 400. Update the frontend snapshot, as step 7 of the skill
   says.

The branch already exists: `role-track.ts` declares the `ai-workflow` branch
on the AI-Assisted Developer track, and `areaOf('ai-workflow')` gives
`ai_workflow` (`lesson-view.ts:36-38`). So the branch lists the lessons with
no change to the track.

**Batches that open a group.** Lessons 8, 15, 22 and 29 each open a group, in
batches 3, 5, 8 and 10. Each of these batches grows the group-title and
boss-count literals of `domain/tests/lessons.test.ts` (QUIZ-754-1). Batch 1
opens the first group, Productivity & Measurement.

**After batch 1.** Batch 1 gets a fresh agent read, and lands on
`more-lessons-available` before any parallel batch branches from it. Each
later batch runs in its own worktree on `quiz-<n>-ai-workflow`. It merges
into `more-lessons-available` as soon as it is done, with a real merge commit,
and the claims script runs after each merge. E56 found that a new worktree
started from `main`. So each batch checks its base commit before its first
edit.

## The links between lessons

The schema holds one `seeLessonId`. Each lesson links to the next lesson of
its group, under the chain rules of `writing-a-lesson`:

- The last lesson of a group links to the first lesson of the next group:
  7 to 8, 14 to 15, 21 to 22 and 28 to 29.
- Lesson 22 takes the Overlap link `cannot-read-cannot-check`, below, which
  wins over the chain. So lesson 22 does not link to lesson 23.
- Lesson 35 is the last lesson of the area, and it has no Overlap link. So it
  sets no `seeLessonId`.
- A batch whose next lesson is on another branch leaves the link out, and the
  merge of the next batch adds it (QUIZ-753-3).

## Overlap with the lessons of other areas

The ledger header gives other subjects to other ledgers (ADR 0003). A lesson
states no finding on these subjects:

- **`code_quality`** keeps the quality of AI-written code: defect density,
  complexity, smells and maintainability (`code_quality-29`, `-84`, `-104`).
  `-39`, `-47` and `-85` each name a quality finding in their boundary that
  stays there, and `-49` gives its maintainability result to `prompting-27`.
  The lesson gives only the time, output or adoption finding of the row. `code_quality` has no lessons, so a lesson
  names the subject in `notCovered`, with no link (QUIZ-756-1).
- **`security`** keeps the security of generated code and the overconfidence
  of assistant users about it (`security-48`, `-68`, `-75`, `-135`). `-47` and
  `-98` name a security subject in their boundary that stays there.
  `security` has no lessons.
- **`ai_code_review`** keeps the review of AI output as a review task,
  suggestion acceptance and pull request outcomes, and trust as a review
  decision. `-22` and `-31` are retired for it. This ledger keeps reliance
  while authoring (`-16`, `-29`, `-59`). `-64` says that the meaning of
  acceptance stays with `ai_code_review`. `ai_code_review` has no lessons.
- **`vibe_coding`** gives productivity, time saved and skill atrophy to this
  ledger (`vibe_coding.md:32`). `vibe_coding-22` grades novices who
  understood generated code in 32.5 percent of task instances, and the lesson
  `cannot-read-cannot-check` in `vibe_coding.ts` teaches it. Its boundary says
  that comprehension of one's own AI-assisted code belongs here. Lesson 22
  (`-12`, `-17`, `-78`) is the closest subject. So lesson 22 takes
  `seeLessonId: 'cannot-read-cannot-check'`. The link does not replace the
  `seeLessonId` of `cannot-read-cannot-check` (QUIZ-754-4). Lesson 22 does not
  state the 32.5 percent.
- **`prompting`** keeps prompt wording. `prompting-20` to `-23`, `-25`, `-28`
  and `-31` are retired as duplicates of rows here, and `prompting-24` moved
  here as `-32`. Lessons 18 and 19 grade guidance and prompts that a course
  gives to learners (`-89`, `-113`, `-115`). They state no finding on prompt
  wording.
- **`agentic_coding`** keeps agent loops, guardrails and delegation, by the
  categories file. `-19` keeps the effect of agent adoption on newcomers, and
  `-101` keeps adoption and output only. Lessons 7 and 28 state no finding on
  agent behavior.
- **`agent_specs`** keeps the plans and constraints that developers write for
  the AI (`-70` boundary). Lesson 34 states no finding on them.

## Rows that name no model

The ledger header says that each claim names its model generation, in the
claim or in the boundary. A read of the claim and boundary columns of all 128
rows on 2026-11-24 sorts them into three sets. A "model" here is a named model
with a version, such as GPT-4o or Claude 3.7 Sonnet. A product such as
Copilot, ChatGPT or Cursor is not a model (QUIZ-757-3).

These keyable rows name a model version: `-03` (Claude 3.5 and 3.7 Sonnet in
Cursor), `-14` (a GPT-4 tutor), `-33` (ChatGPT-4.5), `-43` (GPT-3.5-turbo),
`-50` (a GPT-3 chat interface), `-57` (GPT-3.5 Turbo and Claude 3 Opus), `-74`
(GPT-3), `-116` (ChatGPT that defaults to GPT-4o) and `-122` (GPT-3). The
folklore row `-56` also names GPT-3.5 Turbo and Claude 3 Opus.

Most other rows name only a product, a vendor tool, a family or an era, with
a year: for example 2022 Copilot (`-01`, `-04`, `-78`), 2024 Google internal
tools (`-01`, `-04`, `-48`), watsonx Code Assistant (`-103`), Claude Code and
GitHub Copilot CLI (`-101`), "ChatGPT-era" (`-73`, `-83`, `-84`, `-90`) or
"GPT-era" (`-110`, `-115`). Such a finding gives the product and the year, and
says that the row does not name the model.

These 58 rows name no tool and no model at all. Each one names a year, a
count or a population:

`-06`, `-07`, `-09`, `-18`, `-20`, `-22`, `-26`, `-27`, `-28`, `-29`, `-30`,
`-31`, `-32`, `-36`, `-37`, `-38`, `-40`, `-41`, `-44`, `-45`, `-46`, `-47`,
`-48`, `-51`, `-52`, `-53`, `-55`, `-60`, `-61`, `-62`, `-63`, `-69`, `-72`,
`-76`, `-77`, `-82`, `-85`, `-88`, `-91`, `-94`, `-95`, `-96`, `-97`, `-98`,
`-99`, `-102`, `-106`, `-107`, `-108`, `-117`, `-118`, `-120`, `-121`, `-123`,
`-125`, `-126`, `-127` and `-128`.

The developer scan counted 59 rows that name no model by name. This read
counts 58. `-48` is in the list above because its boundary says "2024
internal tools", and `-01` names the same trial with Google. The scan and this
read can sort one row of a family or a vendor differently. Each batch reads
its rows again, because E53 found that one read missed about 20 rows
(QUIZ-756-2).

A finding on such a row says that the row does not name the model, and keeps
the year of its row. If a row names a model only for its figure, the model
goes with the figure and not with the general finding (log entry 195). If a
row names a model but no year, the finding gives the year that its source was
published (log entry 304).

**One folklore row names no model and no year:** `-28`. It cites one
practitioner article for the claim that developers spend about 14 percent of
their time on code. A myth adds no word beyond its own row, so the myth text
of lesson 3 gives no year and no model.

## Risks

- **A lesson states more than its row.** No script finds it. Each batch reads
  every sentence against its row and boundary.
- **Student and education studies are not professional studies.** Many rows
  measure students, novices or learners, and their boundaries say so. A
  lesson sentence never applies such a finding to professional developers.
  These keyable rows measure students, novices, learners or a mixed sample:
  `-10`, `-11`, `-12`, `-16`, `-17`, `-33`, `-34`, `-36`, `-37`, `-43`,
  `-45`, `-53`, `-55`, `-57`, `-58`, `-63`, `-74`, `-89`, `-90`, `-91`,
  `-92`, `-93`, `-94`, `-109`, `-111` to `-116`, `-119` to `-125` and
  `-128`. `-62` measures researchers who code, `-64` scientists who program,
  and `-127` knowledge workers in general. Most rows of Learning & Skill
  Formation measure learners. `-38` measures early-career engineers
  at work, so lesson 19 keeps its population apart from the course rows. The
  `-10` boundary says that on-the-job skill growth is inferred. The `-38`
  boundary says "Do not key a number from it", so no game asks for its 25 or
  41 percent.
- **Many rows name no model.** The lists above give 58 rows with no tool and
  no model, and many more that name only a product or an era. A finding on
  such a row says that the row does not name the model (QUIZ-757-3).
- **One folklore row has no model and no year.** `-28` breaks the rule of its
  own ledger header and rests on one article with one citation. The myth text
  of lesson 3 keeps the words of its row only. This plan files no ticket for
  it, because a folklore row keys a distractor only and the myth text adds no
  year.
- **Contested and retired rows are in no lesson.** `-05`, `-13`, `-21` and
  `-35` are contested, and `-22` and `-31` are retired. The build refuses a
  retired claim, and a contested row is not folklore, so none of them can be a
  finding or a myth. `-35` bears on lesson 20 (`-114` agrees with it), and
  `-13` on lesson 16. A lesson that needs either subject names it in
  `notCovered` and states no direction.
- **The overlap under ADR 0003.** See the section above. A boundary that names
  a quality, security, review or agent finding keeps it out of the lesson.
- **Two counts on disk are stale.** `ai-workflow-categories.ts:16-17` says
  "Five and not six, because the ledger holds 22 keyable claims". The ledger
  now holds 113 keyable claims. The ledger Open gaps say "The 30 new rows key
  no question yet. Round 2 is where they first key", and "All 40 questions
  key a `strong` or `moderate` claim". The bank holds 400 questions, and all
  113 keyable claims key them. Research log pass 7 says "40 of 40 questions"
  and "61 keyable claims uncovered", which is history with no date of its
  own. No lesson repeats a stale count. QUIZ-841 records them, because filing
  is not fixing.
- **Some claims fit two lessons.** A batch can move each one:
  - `-48` fits lesson 8 or lesson 1. It grades the enterprise trial that gives
    the 21 percent of `-01`, and hours of code work as a moderator.
  - `-81` fits lesson 4 or lesson 3. It grades output and coordination in
    open-source projects.
  - `-101` fits lesson 7 or lesson 4. It grades adoption and merged pull
    requests.
  - `-93` fits lesson 16 or lesson 15. It grades exam losses after ChatGPT.
  - `-79` fits lesson 23 or lesson 27. It grades shared ChatGPT conversations
    in issue threads.
  - `-59` fits lesson 33 or lesson 21. It grades scrutiny of an AI pair
    against a human pair, and it keys Workload & Reliance questions.
  - `-60` fits lesson 35 or lesson 21. It grades a human peer added to a
    human-AI pair.
- **Rows point in opposite directions.** `-03` finds experienced developers
  19 percent slower, and `-01` and `-49` find gains. The `-03` boundary calls
  its setting the opposite of the greenfield tasks, so lesson 8 names the
  setting and lesson 1 states no slowdown. `-12` and `-17` find faster work
  with no better understanding, and `-43` and `-119` find better
  understanding with AI help. Each lineup with such rows takes bins that each
  row states (QUIZ-758-1).
- **A gap guesser value can sit in the boundary only.** `-04` (55.8 and 21
  percent), `-09` (22 percent), `-17` (34.9 percent), `-18` (83 and 57
  percent), `-23` (89.3 and 43.4 percent), `-33` (89 and 69 percent), `-38`
  (25 and 41 percent), `-44` (79 percent) and `-66` (50 and 70 percent) carry
  figures in the boundary. The table lists no gap guesser round on those
  figures.
- **A lineup can have one empty bin.** In lessons 15, 16 and 32, the rows can
  point the same way. One card then takes the form "B, against A", or the
  bins state each row (QUIZ-771-2).
- **The myth column is a read of the Questions column.** Each myth needs a
  boundary that contradicts the lesson claims directly, and a batch drops a
  myth that does not. `-15` shares sources [11], [12] and [14] with `-10` and
  `-11`. `-54` shares [12] with `-34`. `-20` shares [17] with `-19`. `-61`
  shares [80] and [81] with `-62` and `-63`.
- **QUIZ-810 is open.** `lesson-check.test.ts` can pass its 5 second timeout
  under the load of parallel batches. A batch reruns it with
  `--testTimeout=60000` and logs the rerun. It does not change the test.

## Decisions for the user

None. Every listed claim has a lesson, every folklore row is a myth, and no
claim is a duplicate of a claim that a lesson of another area teaches.

## Decision log

The batches log each decision here, with the ticket id first.

- QUIZ-828-1. Which commit opens the area? The wiring alone, as
  `! f Open the AI-Assisted Workflow lesson area` (`0151f061`), because the
  build and the tests pass with an empty `quiz828Lessons` array, as QUIZ-811 did.
- QUIZ-828-2. What does the `show` page of lessons 1 to 3 draw? A table recap,
  one row a finding with its badge. The plan names gap guessers and a ship-it
  for each, and no lineup, and each lesson compares different kinds of pairs.
- QUIZ-828-3. Which rounds does lesson 2 ask on `-06`? The forecast (24) and
  the self-report afterwards (20), not the measured 19 percent slower. The
  finding then shows the measured figure, so the gap between the guess and the
  measure is the point of the page. Both values are in the claim text.
- QUIZ-828-4. Where do the `-01` boundary trials go (55.8 percent with 2022
  Copilot, about 21 percent with Google internal tools in 2024)? In an aside of
  the `-01` finding, each figure with its tool and year. No game asks for them.
- QUIZ-828-5. Which finding carries each myth? `-07` goes on `-06` and `-28` on
  `-30`, as the plan names. `-07` states the sign error of the `-06` trial, and
  `-28` (no model, no year) keeps the words of its row only.
- QUIZ-828-6. Where does lesson 3 link? Nowhere yet. Lesson 4
  (`counting-output-in-telemetry`) is in QUIZ-829, so that merge adds the
  `seeLessonId` (QUIZ-753-3). `notCovered` names lines of code as a measure,
  which `code_quality-84` keeps.
- QUIZ-828-7. The `-32` finding says that "the row calls this consistent with
  human review as the binding constraint", because the boundary states it as
  "consistent with", not as a measured cause.
- QUIZ-828-8. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both at
  the close.
- QUIZ-829-1. What does the `show` page of lessons 4 to 6 draw? A table recap,
  one row a finding with its badge. The plan names no lineup, and the rows of
  each lesson compare different kinds of pairs.
- QUIZ-829-2. Which rounds does lesson 4 ask? About 40 percent more pull
  requests (`-87`) and the 5.9 percent rise in code contributions (`-81`). Both
  values are in the claim text. The 8 percent rise in coordination time stays
  on the finding page, so the finding shows the cost beside the guessed gain.
- QUIZ-829-3. In what order do the findings of lesson 4 run? `-87`, `-81`,
  `-100`: the reader's own case (pull requests per engineer), then the cost
  that the output count leaves out, then the limit of hours and surveys as a
  measure of throughput. The claimIds follow that order.
- QUIZ-829-4. The `-87` finding says that the study is observational, a
  preprint from the parent company of the vendor, and that a pull request is
  only a proxy for output, because the boundary says all three. The engineer
  fixed effects and the seven robustness tests stay out, because the paragraph
  reads whole without them.
- QUIZ-829-5. The detective case of lesson 5 is illustrative. Two invented
  clues (almost every developer answered, every team uses the same assistant)
  rule out the two wrong suspects, and the `-46` and `-83` clues point to the
  culprit. `-102` stays out of the case and carries a ship-it option.
- QUIZ-829-6. The `-102` finding states the reported quality gains as a report
  of practitioners only, as the row does. It states no quality finding of its
  own, so the `code_quality` overlap holds.
- QUIZ-829-7. Which finding carries the `-27` myth? The `-47` finding, because
  the `-27` boundary names the Microsoft survey and the survey of 412
  professionals of `-47`, and the two rows share sources [52] and [63]. The
  myth text keeps the words of its own row.
- QUIZ-829-8. In what order do the findings of lesson 6 run? `-82`, `-47`,
  `-85`: two developers in one team, then the team and the organization, then
  the capabilities of the firm. The claimIds follow that order.
- QUIZ-829-9. Where do the lessons link? Lesson 4 to lesson 5, and lesson 5 to
  lesson 6, in the chain of the group. Lesson 6 sets no `seeLessonId`, because
  lesson 7 (`who-adopts-the-tool-and-why`) is in QUIZ-830, and that merge adds
  it (QUIZ-753-3). Lesson 3 gets no link from this batch, because the
  conductor adds the cross-batch link at the merge.
- QUIZ-829-10. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both at
  the close.
- QUIZ-829-11. A fresh read found seven overclaims, each fixed inside its row:
  the `-87` check ("kept growing" became "grew at the same rate", shortened to
  19 words for `MAX_STATEMENT_WORDS`), the `-102` table cell (a time order
  became "institutionalized tool access more than"), the `-82` opener ("every
  day" and "drops it" became "often" and "rarely"), the `-27` myth heading
  ("pays for itself" added a return on cost) and close ("the contradiction
  holds" became "the sources cover"), the `-100` opener ("happier" became
  "more motivated"), and `-47` in the finding, the check, the detective clue
  and the solution, which now give the finding to the row and name both of
  its sources, the 2025 Microsoft study and the 2026 survey of 412
  professionals.
- QUIZ-829-12. A second read, approved by the user, made four changes: the
  `-87` badge names 2025 to 2026 Copilot, the `-81` opener asks what else rose
  with the extra output (the row states no cost), the `-83` ship-it option and
  scenario plan no measurement work (the row states no timing), and the `-82`
  and `-47` badges and table cells say that the row does not name the tools.
- QUIZ-830-1. Which base did the batch start from? The worktree started on
  `main` (`a3e9106b`), so the branch `quiz-830-ai-workflow` was cut from
  `e4493b61`, as E56 warned.
- QUIZ-830-2. In which order do the findings of lesson 7 go? `-84` (what
  starts early adoption), `-99` (trust to intention and use), `-101` (how use
  spreads, and the 24 percent), then `-103` (not every user gains) as the
  limit. The show page is a table recap, because the rows compare different
  kinds of pairs.
- QUIZ-830-3. How many gap guesser rounds does lesson 7 take? One, on the
  "about 24 percent" of `-101`, with "about" kept in the question and the
  reveal. No other row of the lesson carries a figure in its claim text.
- QUIZ-830-4. In which order do the findings of lesson 8 go? `-03` first,
  because the expert on a known codebase is the reader's case. Then `-04`,
  which gives the 55.8 and 21 percent from its boundary with their tools, and
  `-48` last. No game asks for a boundary figure. The `-03` finding gives
  its boundary note that the setting is the opposite of the greenfield trials.
- QUIZ-830-5. The `-03` gap guesser asks "how many percent slower", which
  gives the direction away. The slider holds no negative value that matches
  the claim text, so the round asks for the size only.
- QUIZ-830-6. What does the lineup of lesson 9 hold? Bins "The first one did
  better" and "The second one did better", one card a finding. Every row
  favors its first side, so the `-23` card takes the form "hard tasks,
  against easy tasks" in bin 1 (QUIZ-771-2). The `-109` card takes its first
  clause, better code on algorithmic and library tasks (QUIZ-758-1).
- QUIZ-830-7. In which order do the findings of lesson 9 go? `-80` (a chat
  assistant on a real project, the reader's case), `-23` (how far accuracy
  falls), then `-109` (a student study where the old route did better on
  debugging). The `-109` finding says that it measured students, as the
  Risks section requires.
- QUIZ-830-8. Where do the lessons link? 7 to 8 and 8 to 9, inside the
  batch. Lesson 9 sets no `seeLessonId`, because lesson 10
  (`the-tasks-developers-hand-over`) is in QUIZ-831 (QUIZ-753-3). Lesson 7
  sits after lesson 3 in `groups.ts` here, and the merge of QUIZ-829 puts
  lessons 4 to 6 between them. Lesson 3 links to nothing yet, and the
  QUIZ-829 merge adds its link.
- QUIZ-830-9. The build reported `practice-citations.ts` and
  `folklore-claims.ts` as stale. `generate-citations.mjs` rewrote both with
  CRLF-only changes, so neither file is in the commit (log entry E52-4).
- QUIZ-830-10. Skipped in this batch: step 8 of the skill and the draw check
  at 375 px and 1280 px. The conductor runs both.
- QUIZ-830-11. A fresh read found six overclaims, all in short strings. The
  lesson 8 ship-it aimed `-03` at an enterprise codebase, so the scenario and
  option 1 now name a mature open-source project. The lesson 9 ship-it option
  on `-109` now names the small 2023 student study. The lesson 7 `-101` opener
  and show heading stated what adoption gave, so they now ask what adopters
  merged. The `-99` opener says "predict", not "decide". The lesson 8 alt
  keeps "a cross-study comparison" and "with a wide interval" from `-04`. The
  `-101` reveal names its tools and the preprint.
- QUIZ-830-12. A second read found that the lesson 7 ship-it aimed `-101` at
  licence allocation, which the row does not measure. The scenario and the
  option now state retention by demographics and first use by memo. The `-99`
  table cell adds "tools not named", and the lesson 7 alt adds "a preprint"
  to `-101`. The lesson 8 `-48` opener asks who gains more speed from AI, not
  the most. The lesson 8 alt adds that the two `-04` designs differ in more
  than task type.
- QUIZ-831-1. Which base does the batch start from? The worktree started at
  `a3e9106b` on `main`, so the branch `quiz-831-ai-workflow` was cut from
  `e4493b61`, the QUIZ-828 commit, as the plan says (E56).
- QUIZ-831-2. Does this batch open Task & Setting Fit in `groups.ts`? Yes. Lesson
  8 opens the group in QUIZ-830 on another branch, so this batch adds the group
  with its title and grows the group-title and boss-count literals. The
  conductor resolves the overlap at the merge (E57 QUIZ-816-1).
- QUIZ-831-3. How do the lineups get a card in each bin? Every row of the three
  lessons points one way when each card is "A, against B". One card in each
  lesson takes the form "B, against A" (`-66` and `-98` in lesson 10, `-25` in
  lesson 11, `-71` in lesson 12), which states the same direction (QUIZ-771-2).
- QUIZ-831-4. Which clause of `-25` gets the card? The first clause, inline
  completion on simple work, in the form "Benefit on simple work: chat, against
  inline completion" (QUIZ-758-1). The mixing clause stays in the finding text.
- QUIZ-831-5. What are the lineup bins? Lesson 10 uses "The first kind of work"
  and "The second kind of work", and each card label names its measure first
  (reported value, reported time savings, rated reliability, reliance), because
  all four rows are self-report on different measures (QUIZ-761-2). Lesson 11
  uses "came out ahead", because `-105` states a share and not a better result.
  Lesson 12 asks which use developers reported more often, which each row states.
- QUIZ-831-6. Lesson 12 holds `-67` (a code assistant used to go faster on known
  work) and `-71` (ChatGPT used for guidance more than ready code). A reader can
  see a contradiction, so the `-71` finding names the tool of each row
  (QUIZ-754-3).
- QUIZ-831-7. Where do the descriptive rows point in the ship-it? `-67`, `-71`,
  `-98` and `-104` state what developers do, not what works. Their options say
  "Expect ...", not an action that the row does not name (log entries 174 and
  196).
- QUIZ-831-8. Where does lesson 12 link? Nowhere yet. Lesson 13
  (`what-developers-want-to-delegate`) is in QUIZ-832, so that merge adds the
  `seeLessonId` (QUIZ-753-3). Lessons 10 and 11 link to 11 and 12.
- QUIZ-831-9. The domain build reported `practice-citations.ts` and
  `folklore-claims.ts` stale. `node scripts/generate-citations.mjs` fixed it, and
  `git diff --ignore-cr-at-eol` showed no content change, so neither file is in
  the commit (log entries 341 and E52-4).
- QUIZ-831-10. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both at
  the close.
- QUIZ-831-11. A fresh read found seven strings that stated more than their
  row, and each one now keeps the words of its row. The `-24` text and check
  give the finding to both sources, and the `-107` card names both ratings. The
  `-66` card names GitHub Copilot, and the `-25` check and badge name the
  Copilot field study. The `-105` option and takeaway apply only to chats that
  developers share. The `-71` text drops "one study". The `-104` option says
  "rarely discard", which "often discarded" refutes.
- QUIZ-831-12. A second read found more short strings that dropped a year, a
  tool or a condition of their row, and the user approved eight fixes. The
  `-25` and `-66` badges and the `-50` and `-25` checks now give the years and
  the tools of their rows. The `-66` option and scenario now say "report",
  because the row grades reported savings. The `-104` card and check name
  ChatGPT-era tools. The `-107` and `-98` checks say "tools not named". The
  `-98` part of the takeaway now names the practice as the interviewed
  developers did it (log entry 133).
- QUIZ-832-1. Which groups does this worktree open? Task & Setting Fit (lessons
  13 and 14) and Learning & Skill Formation (lesson 15). Lesson 8 opens Task &
  Setting Fit in QUIZ-830, so the conductor resolves the overlap in
  `groups.ts` and the group-title and boss-count literals at merge.
- QUIZ-832-2. What does the detective case of lesson 13 accuse? Missing
  project context, from `-51` and `-108`. Clues rule out the other two
  suspects (a dislike of all AI help, and company policy). Trust is no suspect,
  because no clue rules it out. The case is illustrative.
- QUIZ-832-3. Which bins does the lesson 14 lineup take? "The first side did
  better" and "The second side did better". Every row favors one side, so the
  `-110` card takes the form "novices, against experts" (QUIZ-771-2).
- QUIZ-832-4. Which clause does each lesson 15 lineup card take? The first
  clause of its row (QUIZ-758-1): exercise scores (`-10`), understanding of a
  new library (`-11`) and problems finished (`-116`). Each result also gives
  the learning side, so the lineup does not read as a win for AI help.
- QUIZ-832-5. Which finding carries the `-15` myth? `-10`. The myth boundary
  states the `-10` findings (exercise scores with 2024 to 2025 ChatGPT, the
  2025 Copilot study) and shares sources [12] and [14] with it (QUIZ-760-4).
- QUIZ-832-6. Where does each lesson link? Lesson 13 to lesson 14, and lesson
  14 to lesson 15 (the last lesson of a group links to the first lesson of the
  next group). Lesson 15 sets no `seeLessonId`, because lesson 16 is in
  QUIZ-833, so that merge adds it (QUIZ-753-3).
- QUIZ-832-7. The step 5 read found one sentence that states more than its
  row: the `-10` finding said "inferred, not measured", and the row says only
  "inferred". The finding now says "the row infers skill growth on the job".
- QUIZ-832-8. The domain build said that `practice-citations.ts` was stale.
  `generate-citations.mjs` made a CRLF-only change, so neither generated file
  is in the commit. Of the dist files, only `lessons/ai_workflow.js`,
  `groups.js` and `index.js` have a real change.
- QUIZ-832-9. Skipped in this batch: step 8 of the skill and the draw check at
  375 px and 1280 px. The conductor runs both.
- QUIZ-832-10. The fresh read found seven overclaims in short strings, and
  each one is fixed. Two ship-it options stated a measured gain where the row
  grades a preference or a perceived benefit (`-51`, `-108`, `-110`), and the
  idea of lesson 13 stated a time saving that no row states. The `-11` option
  applied a study of developers to students, so its feedback now names the
  developers. Model notes ("not named") and populations (German developers,
  one company, one rural university, "on 2023 assistants") were missing from
  the `-68`, `-10`, `-51`, `-106` and `-116` badges, checks, alt text, table
  cells and lineup results.
- QUIZ-832-11. The second read found two more short strings to fix. The `-68`
  lineup card and the lesson 14 alt text put the 2024 Copilot evaluation into
  the 2025 model experiment, so each one now gives the experiment and the
  evaluation in two sentences, with the C and C++ lag of the evaluation. The
  lesson 13 detective solution now names its population, German software
  engineers.
- QUIZ-833-1. Which bins do the lineups of lessons 16 and 18 take? Lesson 16
  takes "The first one was higher", "The second one was higher" and "No
  significant difference", because `-92` states no significant difference and
  `-93` states a rise in plagiarism, which "did better" does not fit. Lesson
  18 takes "did better" bins. In each lesson every row points the same way, so
  one card takes the form "B, against A" (`-33` in lesson 16, `-115` in lesson
  18, QUIZ-771-2).
- QUIZ-833-2. Which clause does a card of a row with two directions take? The
  first clause (QUIZ-758-1): task scores for `-33`, motivation and engagement
  for `-112`, plagiarism for `-93`, knowledge for `-111`. The finding text
  carries the second clause.
- QUIZ-833-3. What is the second side of the `-111` and `-115` cards? The rows
  name none. `-111` is a quasi-experiment, so its card says "against the
  comparison group". `-115` says "cut", so its card says "students with no
  guidance". Both cards state no figure.
- QUIZ-833-4. The `-14` boundary names a 2026 field study on code quality and
  effort. The lesson leaves it out, because `code_quality` keeps the quality of
  AI-written code. The GPT-4 tutor goes with its own result only (log entry
  195), and the general finding says that the row does not name the models.
- QUIZ-833-5. Where does the contested `-13` go? Lesson 16 names its subject
  in `notCovered` as one that the research contests, with no direction, as the
  plan Risks say.
- QUIZ-833-6. The detective case of lesson 17 is illustrative. The exam and
  usage clues are invented, `-94` rules out more use, and `-34` gives the
  culprit. `-37` stays out of the case and carries its own finding.
- QUIZ-833-7. Where do the lessons link? 16 to 17 and 17 to 18. Lesson 19
  (`structure-around-the-tool`) is in QUIZ-834, so lesson 18 sets no
  `seeLessonId`, and that merge adds it (QUIZ-753-3). Lesson 15 is in
  QUIZ-832, so the conductor adds the 15 to 16 link at merge.
- QUIZ-833-8. This worktree adds the Learning & Skill Formation group with
  lessons 16 to 18 only. QUIZ-832 adds lesson 15 to the same group in another
  worktree, and the conductor resolves the overlap at merge.
- QUIZ-833-9. `npm --prefix domain run build` first failed on a stale
  `practice-citations.ts`. `node scripts/generate-citations.mjs` gave no
  content change (CRLF only), so neither generated file is committed.
- QUIZ-833-10. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both.
- QUIZ-833-11. A fresh read found seven strings that stated more than their
  rows, and each one now keeps to its row. `-115`: the card names
  "students without structured guidance", the badge names the GPT-era models,
  and the finding heading sets guidance and direct answers side by side, not
  against each other. `-14`: the GPT-4 tutor result has no year, because the
  row dates only the three-of-six result to late 2025. `-93`: the ship-it
  option, the scenario, the alt text and the check compare semesters, not
  ChatGPT code against answer-site code, and the date is "the semesters during
  2023".
- QUIZ-833-12. A second read, approved by the user, found ten more strings.
  Each `show.alt` sentence now carries the model note of its row (`-93`,
  `-112`, `-94`, `-37`, `-14`). The `-34` badge and table cell read "One
  trial, 2024 to 2025, ChatGPT". The `-115` text says that the row draws on
  the two studies. The `-94` check, ship-it option and detective solution say
  "reported" use. The `-93` check, scenario and option compare each unit of
  copying in the 2023 semesters with earlier semesters.
- QUIZ-834-1. This worktree opens Learning & Skill Formation in `groups.ts`,
  with the destructure `[productivityMeasurement, , learningSkillFormation]`.
  QUIZ-832 opens the same group with lesson 15, and the conductor resolves the
  overlap at merge, as E57 QUIZ-816-1 did.
- QUIZ-834-2. Which card of lesson 19 fills the second bin? `-38`, on its
  first clause (without mentorship, against the pre-AI baseline), because the
  three course rows all favor the first side (QUIZ-758-1, QUIZ-771-2). The
  `-38` finding states no 25 or 41 percent, because its boundary says "Do not
  key a number from it" and calls the effect sizes preliminary.
- QUIZ-834-3. The `-36` finding gives Hedges g 0.80 and 0.36 to the row, not
  to the 2026 study alone, because the boundary puts the figures after both
  studies (log entry 188).
- QUIZ-834-4. The lesson 20 detective case is illustrative. Its culprit is
  prior knowledge of the language and AI literacy (`-114`). `-90` rules out
  self-regulation, and an invented clue gives both students the same intention,
  which `-114` rules out. `-53` explains the high rating of student A, not the
  result.
- QUIZ-834-5. Which finding of lesson 21 carries the myth `-56`? `-57`, because
  the myth boundary states its finding first (human pairs gave the most
  collaboration) and shares two of its sources, [75] and [78] (QUIZ-760-4).
- QUIZ-834-6. Where does lesson 21 link? Nowhere yet. Lesson 22
  (`fast-work-in-code-you-do-not-know`) is in QUIZ-835, so that merge adds the
  `seeLessonId` (QUIZ-753-3). Lessons 19 and 20 chain inside the batch. The
  link from lesson 18 to lesson 19 belongs to QUIZ-833.
- QUIZ-834-7. Lesson 20 names the contested row `-35` subject (prior knowledge
  and what learners keep) in `notCovered` with no direction, as the Risks
  section asks. Lesson 21 names the subjects of `-59` and `-60` in
  `notCovered`, because they key Workload & Reliance questions.
- QUIZ-834-8. The `-57` badge writes "2023–2024" as one token, because "2023
  to 2024" with both model names runs to 9 words, over `MAX_BADGE_WORDS`.
  QUIZ-795 is the open ticket on that limit.
- QUIZ-834-9. The sentence read changed five short strings: the `-53` check
  and detective clue said "rated" where the row says "self-perceived", the
  detective solution said "no guide" where the row says "overestimate", the
  `-57` lineup result gave the semester study a solo comparison that it does
  not make, and the lesson 21 idea called the `-58` novices students.
- QUIZ-834-10. Skipped in this batch: step 8 of the skill and the draw check at
  375 px and 1280 px. The conductor runs both.
- QUIZ-834-11. A fresh read found seven places that stated more than a row
  or left out its tool. The `-53` and `-57` findings now give the finding to
  the row and list the studies that support it, and the `-57` check and card
  name both student studies. The `-36` and `-89` badges, the `-89` card and
  the `-91` alt name the tools or say that the models are not named. The `-53`
  alt and table cell name the observed lab sessions, and the detective
  solution keeps the "depended on" of `-114`.
- QUIZ-834-12. A second read, approved by the user, gave the years 2023 and
  2024 to the 234-undergraduate study only, in the `-57` card, check and
  badge, and removed the repeated semester study clause from the `-57`
  finding. The `-90` ship-it option no longer adds "push them to use it
  more". The alt texts of lessons 19 and 20 name the tools of `-89`, `-53` and
  `-114`, and the `-52` myth closes on "The research covers", as the `-56`
  myth does.
- QUIZ-835-1. How many gap rounds does lesson 22 take? One, on the 12.5
  percent of `-12`. The 34.9 percent of `-17` is in the boundary only, and
  "more than doubled" is no value for a slider (QUIZ-757-2).
- QUIZ-835-2. Does the `-18` finding give 83 against 57 percent? No. The
  boundary does not say which side scored which, so the finding says only that
  the study measured comprehension with quizzes (log entries 291 and 297).
- QUIZ-835-3. Which bins does the lesson 23 lineup take? "Readers rated it
  well" and "It fell short on the outcome". `-122` has no second side, and
  `-74` and `-122` grade ratings while `-18` and `-79` grade outcomes, so the
  bins split ratings from outcomes, which each row states (QUIZ-758-1).
- QUIZ-835-4. What order do the lesson 24 findings take? `-43` (the reader's
  own case, a tool against web search), then `-121` (the smallest change, more
  explanations), `-75` (expert context) and `-44` (the largest change, a map
  of the code). The gap rounds keep "about" for 7.7 and "up to" for 13 in the
  question and the reveal.
- QUIZ-835-5. The lesson 24 ship-it names first-year computing students and
  new hires in its scenario, and the `-121` option names the students, because
  `-121` is a study of first-year students (QUIZ-756-3).
- QUIZ-835-6. Links: lesson 22 takes `cannot-read-cannot-check`, lesson 23
  links to lesson 24, and lesson 24 sets none, because lesson 25 is in
  QUIZ-836 (QUIZ-753-3). The link from lesson 21 to lesson 22 is a cross-batch
  link, so the conductor adds it at the merge.
- QUIZ-835-7. `groups.ts` destructures the categories with two holes
  (`[productivityMeasurement, , , comprehensionOnboarding]`), so that the
  batches that open Task & Setting Fit and Learning & Skill Formation fill
  their own names. The conductor resolves the overlap at the merge.
- QUIZ-835-8. The first build said that `practice-citations.ts` and
  `folklore-claims.ts` were stale. `generate-citations.mjs` gave a CRLF-only
  change, so the commit holds neither file (log entry E52-4).
  `lesson-check.test.ts` ran with `--testTimeout=60000` and passed in 3.7
  seconds (QUIZ-810).
- QUIZ-835-9. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both.
- QUIZ-835-10. A fresh read found five places that state more than the row
  or leave out a limit. The `-75` heading and table cell now give the plain
  ChatGPT side to the preference only, not to the 13 percent. The `-121`
  round asks for open-ended comprehension accuracy and names the preprint and
  the unnamed model. The `-44` badge and cell say "models not named". The
  `-122` ship-it feedback says that the finding measured ratings, not
  comprehension, because the row shows no gap between the two. The `-43` alt
  text says "on short tasks".
- QUIZ-835-11. A second read, approved by the user. `-122` does not refute
  "a helpful rating is proof of understanding", so its ship-it option now
  expects the same use for every snippet, which the row refutes (use varied
  with code complexity, snippet length and explanation type). Its heading is
  now "Helpfulness ratings against use across snippets", and the scenario sets
  up the new option. The lesson 24 scenario drops "large" and names short
  code-understanding tasks, the condition of `-43`. The `-18` badge is
  "Industrial study, 2025 to 2026, models not named", because the asked
  wording "Industrial study and review, ..." counts 10 words against the
  limit of 8. The finding text keeps the review. The `-18` lineup card says
  that the row does not name the models. The `-12` and `-79` checks now give
  their years.
- QUIZ-836-1. Which group does this worktree open? Comprehension & Onboarding,
  with lessons 25 to 27 only. Lesson 22 opens the group in QUIZ-835, so the
  conductor merges the two group entries and the group-title literal
  (QUIZ-816-1).
- QUIZ-836-2. What does the `show` page of lesson 25 draw? A table recap, not
  a lineup. The `-117` boundary names no group without the tool, so its card
  has no stated pair, and a lineup recap needs a card for each finding
  (QUIZ-757-1). The lesson then needs a second game, so it takes a detective
  case on `-76` with two illustrative clues, and the plan table now says
  "Detective, Ship" for lesson 25.
- QUIZ-836-3. Are the detective cases of lessons 26 and 27 illustrative? Yes.
  Each case adds two invented clues that rule out the wrong suspects. In lesson
  27, the claim clue `-72` (choice by checkability, more than by deadline)
  helps to rule out the deadline suspect.
- QUIZ-836-4. Which model does each finding name? None of the nine rows names a
  model version. `-119` names ChatGPT, so its finding says that the row names
  no model version. `-42` and `-73` name ChatGPT and Copilot as products, so
  the findings say that the row does not name the models (QUIZ-757-3).
- QUIZ-836-5. Step 5 read: the `-45` table cell "looked at other parts of the
  code" stated more than "changes where novices look", and the `-42` source
  cell named ChatGPT and Copilot for all three samples, where the row names
  them for the interviews only. Both cells now keep the words of the row.
- QUIZ-836-6. The `-42` badge says "Developer studies", not a count: the
  boundary gives two samples and 13 interviews, and a sum of 161 developers is
  a figure that no row states.
- QUIZ-836-7. Where does each lesson link? 25 to 26 and 26 to 27, inside the
  batch. Lesson 27 sets no `seeLessonId`, because lesson 28 is in QUIZ-837, so
  that merge adds it (QUIZ-753-3). The link from lesson 24 to lesson 25 is a
  cross-batch link for the conductor.
- QUIZ-836-8. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both.
  `lesson-check.test.ts` passed on the first run with `--testTimeout=60000`, so
  no rerun was needed (QUIZ-810).
- QUIZ-836-9. Fixes after the fresh read. The `-73` ship-it scenario and option
  now speak of a reported loss, because the row grades perceptions only. The
  `-117` recap cell names the case study and the experiment, and its check says
  "one 2025 study with 10 developers". The lesson 25 idea, scenario and option
  name an open-source project, the population of `-117`. The `-120` detective
  solution says what the students did when the grader graded, not that it led
  them to it.
- QUIZ-836-10. Fixes after the second read. The lesson 25 detective asks for
  the aid that a study found slower than a flow-tracing agent, and its solution
  says that `-76` compared two AI tools, not AI against none. The `-117` check
  names the case study and the experiment. The `-42` strings date the samples
  2025 to 2026 and the interview tools 2023, where the old strings said 2023 to
  2026. The lesson 26 idea names novice programmers and students.
- QUIZ-837-1. What does the lineup of lesson 28 sort? Two cards, one a
  finding, under bins that each row states: "No significant decline" for
  `-19` and "Described as a loss for juniors" for `-77`. The two rows measure
  different kinds of outcome, a causal study of projects and the perceptions
  of juniors and seniors, so no bin pair of the form "A did better" fits
  (QUIZ-758-1). The plan names a lineup, so the lesson keeps it.
- QUIZ-837-2. Which finding of lesson 28 carries the myth `-20`? The `-19`
  finding, because `-20` names `-19` as the study that contradicts it and
  shares source [17].
- QUIZ-837-3. Which rounds does lesson 29 ask on `-65`? The share of time
  spent coding (about 3) and cycle time (8). Both values are in the claim
  text. The 17 percent of one company is in the boundary only, so it goes in
  an aside of the `-65` finding, with no game.
- QUIZ-837-4. Where do the figures of the `-08` and `-09` boundaries go? In
  their findings (82 percent of 95 engineers, 22 percent less time), with no
  game, as the plan names. The rows name no model, and each finding says so.
- QUIZ-837-5. What does the detective case of lesson 30 find? The load of
  checking AI output, against longer tasks and a change in collaboration.
  Two invented team clues rule out the wrong suspects, `-09` and `-40` point
  to the culprit, and the case is marked illustrative. `-41` stays in its
  finding and the table, because no clue needs it.
- QUIZ-837-6. In what order do the findings of lesson 30 go? `-40` (what
  frequent users report), then `-09` (the controlled study of the load),
  then `-41` (burnout and what buffers it), by build and not by plan order.
  `claimIds` follows the finding order.
- QUIZ-837-7. Where do the lessons link? Lesson 28 to lesson 29 (the last of
  its group to the first of the next) and lesson 29 to lesson 30. Lesson 30
  links nowhere yet. Lesson 31 is in QUIZ-838, so that merge adds the
  `seeLessonId` (QUIZ-753-3).
- QUIZ-837-8. Which groups does this batch open? Comprehension & Onboarding,
  with lesson 28 only, and Workload & Reliance. Lessons 22 to 27 of the first
  group are in QUIZ-835 and QUIZ-836, so the merge resolves the group lists
  and the destructure of `AI_WORKFLOW_CATEGORIES` in `groups.ts`.
- QUIZ-837-9. A first build said that `practice-citations.ts` and
  `folklore-claims.ts` were stale. `generate-citations.mjs` rewrote them with
  CRLF changes only, so the commit carries neither file (log entry 341).
- QUIZ-837-10. Three badges lost the year or the model note in the first
  draft. The read put them back within 8 words: `-19` keeps Cursor and Claude
  Code, `-77` says that the assistants are not named, and `-09` keeps 2025 to
  2026 and drops the sample count, which the finding text keeps.
- QUIZ-837-11. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both at
  the close.
- QUIZ-837-12. A fresh read found six faults, and all six are fixed. `-40`
  and `-41` now give the claim to the row and its two 2025 sources, not to
  one survey. For `-09`, the alt text, the table cell and the badge give the
  claim to the row, and the controlled study keeps only its mediated stress,
  not the fatigue. The `-77` ship-it states the perception in the scenario,
  and its feedback reports what juniors and seniors describe, because a
  perception cannot rule out a staffing choice. `-65` varied by company, so
  the `where-the-time-goes` ship-it says "every company". The `-19` badge
  takes "others" as "One study, 2025 to 2026, Cursor and others". The
  wording asked for has 9 words, and the build fails a badge over 8. So the
  badge drops Claude Code, and the finding text keeps it. The `-40`
  text puts "self-report" and "the row does not name the tools" in the
  sources sentence, so the paragraph keeps 5 sentences.
- QUIZ-837-13. A second read found five faults, and the user approved the
  fixes. The `-40` and `-41` checks now name both 2025 sources. The `-88`
  ship-it states the reported overheads in the scenario, and its feedback
  reports what the 21 interviews say, because a qualitative report cannot
  rule out a plan. The `-08` badge, table cell and alt text say that the
  models are not named. The `-09` badge and table cell date only the
  controlled study and name the survey. The badge asked for has 9 words, so
  it reads "Controlled study 2025 to 2026, survey, model unnamed", and the
  table cell keeps "model not named".
- QUIZ-838-1. Which group does this batch add? Workload & Reliance, with its
  title in `groups.ts` and in the group-title literal, because lesson 29 opens
  the group in QUIZ-837 on another branch. The merge resolves the overlap, as
  E57 QUIZ-816-1 did.
- QUIZ-838-2. Which rounds does lesson 31 ask? `-39` on the 19 percent fall in
  original code output, with the 6.5 percent in the question, and `-96` on the
  43 percent. Both values are in the claim text. The `show` page is a table
  recap, because the plan names a gap guesser and no lineup.
- QUIZ-838-3. What bins does the lesson 32 lineup take? "The first side scored
  higher", "The second side scored higher" and "Neither side scored higher".
  Each card names its measure first (QUIZ-761-2). `-29` ("does not change")
  and `-123` ("did not predict", its first clause) take the third bin
  (QUIZ-758-1, QUIZ-760-5).
- QUIZ-838-4. In what order do the lesson 32 findings run? `-16` (more trust),
  then `-124` (students over ten days), then `-29` (one company over three
  weeks), then `-123`. The `-29` finding names both baselines, so the rise in
  `-124` and the no change in `-29` do not read as a contradiction
  (QUIZ-754-3). The `-124` boundary itself names `-29`.
- QUIZ-838-5. Which finding carries the `-61` myth? `-63`. The myth boundary
  states both `-62` and `-63` and shares their sources [80] and [81]. The plan
  places the `-61` distractor beside the `-63` question (`staff.ts#80`), and
  the myth's self-report point answers the `-63` finding question.
- QUIZ-838-6. What does the lesson 33 detective case blame? The belief that
  further checking is unnecessary. A task-count clue and the `-63` clue rule
  out the number of tasks, and an early-finish clue rules out the deadline.
  The case is illustrative, and the solution keeps "cross-sectional and
  self-reported".
- QUIZ-838-7. Where do the lessons link? 31 to 32 and 32 to 33. Lesson 33
  sets no `seeLessonId`, because lesson 34 is in QUIZ-839, so that merge adds
  it (QUIZ-753-3). The link from lesson 30 to 31 is cross-batch, so the
  conductor adds it at the merge. `notCovered` names the quality of
  AI-written code (lesson 31), trust as a review decision (lesson 32), and
  review as a review task and security (lesson 33), each with no link.
- QUIZ-838-8. `-59` stays in lesson 33, as the plan places it. Its finding
  says that the row measured reliance while authoring, not a review task, to
  keep the ADR 0003 boundary with `ai_code_review`.
- QUIZ-838-9. `server/tests/role-track.test.js` failed once with "Hook timed
  out in 10000ms" on the first `beforeEach`, which loads the app cold under
  the load of parallel batches. It passed 9 of 9 on one rerun with
  `--hookTimeout=60000`. This is the same class as QUIZ-810, and the test is
  unchanged. `lesson-check.test.ts` passed on the first run with
  `--testTimeout=60000`.
- QUIZ-838-10. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both.
- QUIZ-838-11. A fresh read found four faults, and the batch fixed them all.
  The `-16` finding, badge, check, lineup card and `alt` gave the trust link
  to the 432 undergraduates, but the boundary names two sources and does not
  say which one measured it. So the text now gives the link to the row. The
  `-16` ship-it option "coach the interns to trust more" was not refuted by a
  correlational row. It now reads "take their high trust as a sign that they
  judge well", and the idea and the scenario match it. The `-61` myth said
  "the contradiction holds across 2025 to 2026 assistants", which states more
  than the row. It now says "The studies used 2025 to 2026 assistants". The
  `-29` heading and card said "against before", which the row does not state.
  They now say "over three weeks of use".
- QUIZ-838-12. A second read found four more faults, and the user approved
  the fixes. The `-123` ship-it scenario had no deadline, and the row holds
  only under time pressure, so the scenario and the check now name it. The
  `-62`, `-63`, `-123` and `-96` short strings left out that the row does not
  name the tools, so the badges, table cells, card result, `alt` and reveal
  now say it. The detective case asked what "went wrong", which states a
  cause that a cross-sectional row does not give, so it now asks what "went
  with the weaker checking". The `-39` opener said "an AI tool", and the row
  names GitHub Copilot, so it now names Copilot.
- QUIZ-839-1. Which bins does the lineup of lesson 34 take? "The first side
  handed more to the AI" and "The second side handed more to the AI". All
  three rows point the same way, so the `-125` card takes the form "B, against
  A" (QUIZ-771-2). The `-126` card takes its first clause, offloading, and the
  job satisfaction result stays in the finding text (QUIZ-758-1).
- QUIZ-839-2. Which bins does the lineup of lesson 35 take? "The first side
  was higher" and "The second side was higher", with each card label naming
  its measure first (QUIZ-761-2). `-127` and `-128` point to the second side,
  and `-60` (reliance, a human-AI pair against a pair with a peer) to the
  first, so neither bin is empty.
- QUIZ-839-3. What population does each finding keep? `-70` stays 899
  developers in public repositories, `-125` undergraduates ("students, not
  professionals"), `-126` working developers with under four years of
  experience, `-127` knowledge workers ("not developers only"), `-128` STEM
  students, and `-60` "20 participants", because its boundary names no
  population. The ship-it scenarios name the same populations: undergraduates
  on a course project in lesson 34, STEM students on a company course in
  lesson 35.
- QUIZ-839-4. Which rows name a model? None of the six. `-70` names Cursor and
  GitHub Copilot as products, so its finding says that the row does not name
  the models (QUIZ-757-3). The other five say "tools not named" or "model not
  named", with their year.
- QUIZ-839-5. Does the `-126` finding state a direction for AI literacy? No.
  The row says that AI literacy "strengthened the link" between offloading and
  critical thinking, and it does not give the sign of that link. So the
  takeaway of lesson 34 does not advise AI literacy training.
- QUIZ-839-6. Where do the lessons link? Lesson 34 links to lesson 35 (the
  chain). Lesson 35 is the last lesson of the area with no Overlap link, so it
  sets no `seeLessonId`. Its `notCovered` names the `security` and
  `ai_code_review` subjects, which have no lessons (QUIZ-756-1). Lesson 34
  names the plans and constraints that `agent_specs` keeps (`-70` boundary),
  with no link, because the chain to lesson 35 wins.
- QUIZ-839-7. This batch opens the Workload & Reliance group in `groups.ts`
  with lessons 34 and 35 only. Lesson 29 opens the same group in another
  worktree, so the merge puts lessons 29 to 33 before them.
- QUIZ-839-8. The domain build reported `practice-citations.ts` and
  `folklore-claims.ts` as stale. `generate-citations.mjs` changed CRLF only, so
  neither file is committed (log entry 341). Of `server/src/domain/dist`, only
  `lessons/ai_workflow.js`, `lessons/groups.js` and `lessons/index.js` carry a
  change under `--ignore-cr-at-eol`.
- QUIZ-839-9. `role-track.test.js` failed once on its first run, which took
  13 seconds under load, and passed on two reruns in about 2 seconds. The
  failing case did not print, so the cause is not confirmed. No test changed.
- QUIZ-839-10. Skipped in this batch: step 8 of the skill (the user reads the
  batch) and the draw check at 375 px and 1280 px. The conductor runs both.
- QUIZ-839-11. A fresh read found five places that stated more than their
  rows. The `-126` ship-it option now states offloading that rises with use,
  which the row refutes, because "no significant direct effect on job
  satisfaction" does not refute watching satisfaction. The lesson 34 takeaway,
  scenario and finding opener now speak of job satisfaction as the row does.
  The lesson 35 takeaway names each of `-127`, `-128` and `-60`, and its
  opener and scenario use "confidence" and "think critically", the terms of
  `-127`. The lesson 34 `alt` text now keeps "models not named" and
  "assistants not named".
- QUIZ-839-12. A second read, approved by the user, found five more places.
  The `-70` check now names one study and its tools. Lesson 34 says that
  confidence "relates to" critical thinking, because `-127` is a
  self-report study and states no cause. Its takeaway and scenario treat job satisfaction as no
  direct measure of offloading, with no "harm" that `-126` does not state.
  Lesson 35 limits the dropped pairing to AI-assisted coding, the setting of
  `-60`. The lesson 34 `alt` text gets a missing space.

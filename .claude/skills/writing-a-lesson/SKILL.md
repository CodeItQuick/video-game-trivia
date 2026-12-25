---
name: writing-a-lesson
description: Use when a bank needs its next batch of lessons in domain/src/lessons/<area>.ts (kebab-case, so llm-apis.ts for llm_apis), or when a QUIZ- ticket asks for a lesson batch. Also use when domain/scripts/check-lessons.ts reports claims with no lesson. Also use when the domain build fails a lesson on its word count, a paragraph or an apply step. Also use when a reviewer finds lesson text that states more than its ledger row.
---

# Writing a Lesson

## Overview

A lesson is a game of step pages, with at most 900 words of prose, that teaches
one mechanism from graded ledger claims (QUIZ-620). The first batch (QUIZ-542) and its rewrite (QUIZ-550) are the
evidence for this skill. The run record is
`docs/notes/2026-11-07-lesson-decision-log.md`, and each rule below names its line.

Two failures happened in that run, and both passed every script:

- Lesson text stated more than its claim row or boundary. The QUIZ-542 task
  reviewer found 4 sentences (log entry 27). The QUIZ-550 task reviewer found 13
  more (log entry 41).
- The QUIZ-542 lessons read as stacked one- and two-sentence fragments under no
  headings. The user read the batch and filed QUIZ-550 for a rewrite in the blog
  voice.

The build now catches the second failure. No script catches the first failure,
so step 5 is a read of each sentence against its row.

**Confirmed baseline:** on 2026-11-08,
`npm run claims-without-lesson -- agentic_coding` in `domain/`
listed 34 claims with no lesson, and `llm_apis` listed 116. `domain/scripts/check-lessons.ts`
prints a count only for an area that already has a lesson. So it prints nothing
for the next bank, and the ids come from `npm run claims-without-lesson` in `domain/` (log entry 1).

The schema is `domain/src/lessons/lesson.ts`. The design note is
`docs/notes/2026-11-07-lesson-format.md`. It holds the slots, the graphic kinds and
the rules for graphics. Read it before the first lesson of a batch.

The lesson process maps to the bank process. This table is from "Building lessons
through a skill" in the design note:

| Bank process | Lesson process |
|--------------|----------------|
| The ledger grades the claims | The same ledger, with no new research unless a lesson needs it |
| `claim-budget.mjs` chooses claims for each tier | A script lists the claims in each bank that have no lesson |
| Only `strong` and `moderate` claims key an answer | The same rule for what a lesson teaches as fact |
| `generate-citations.mjs --check` fails the build | `domain/scripts/check-lessons.ts` checks each lesson against the rules in **Invariants** below |
| `sharpening-quiz-questions` sets the style | The skill sets the style and the word limit |
| One ticket for each round, with a stop and a commit | One ticket for each batch of lessons, with a stop and a commit |

## When to Use

- "Write the next lessons for Agents & Tool Use"
- "Add a lesson batch for `llm_apis`"
- `domain/scripts/check-lessons.ts` prints `<area>: <n> claims have no lesson`
- The domain build prints `<id>: <n> words`, a paragraph message or an apply step message
- A reviewer says that a lesson sentence is not in its ledger row

Not for: changes to the lesson page itself. The centered column (`a0536b2`), the
"Back to the lessons" link (`ca487c5`) and the removed Folklore link (`94f1923`)
were feature commits in `frontend/`, not lesson steps. Not for research either:
a claim that the ledger does not grade goes to `evidence-based-practice-questions`.

## Scope

**In:** one batch of lessons for one area, in `domain/src/lessons/<area>.ts` (kebab-case: `llm-apis.ts` for `llm_apis`) and
`domain/src/lessons/index.ts`, with the built `server/src/domain/dist` output.

**Out:** `LessonPage.vue`, the track page and the lesson routes. These are
feature tickets with their own tests. One exception is in: a defect in a graphic
component that stops a graphic from drawing. Fix it inside the batch, in its own
`! B` commit, as `8e38014` did (log entries 21 and 22).

**Deferred:** a sixth graphic `kind`, until a third lesson needs it. The design
note sets this rule. The fifth kind, `lineup`, shipped on one lesson because the
user asked for it (QUIZ-601). Claims that key no question are also deferred, because a
lesson then has no question link (design note, question 4, and log entry 2).

## Invariants

Check with `npm run check-lessons` in `domain/`. The domain build runs it last, so
`npm run build` in `domain/` fails on each breach.

- **A lesson has at most 900 words of prose.** That is a read of 4 minutes or
  less. The count reads the paragraphs and the `apply` steps, not headings, `alt`
  text or graphics (log entry 31). The floor of 600 went away with QUIZ-620,
  because the games carry the teaching.
- **Every lesson has the core and two picked games (QUIZ-607, QUIZ-620).** It
  needs findings, each with a check and a badge, headlines on its graded apply
  steps, a takeaway step, a boss fight, and two of these: a roulette, a lineup, a gap
  guesser, a detective case, and ship it. The build prints
  `<id>: game lesson has ...` for each missing part.
- **Each prose paragraph has 3 to 5 sentences.** A paragraph of one or two
  sentences reads as a note, and the user rejected that in the QUIZ-542 read.
  `sentenceCount` in `domain/scripts/checks/lesson-check.ts` states the sentence rule.
- **Each `apply` step is one sentence.** A step of two sentences is a paragraph in
  a list (log entry 48).
- **The `order` names each page of the lesson once.** The page shows its steps
  in that order and in no other. `orderProblems` prints
  `<id>: order leaves out <page>` and `<id>: order names <page>, ...`.
- **Each claim in `claimIds` is in a ledger.** The build prints
  `<id>: unknown claim <claimId>`. The page gets each source and grade from the
  claim, so an unknown id shows nothing.
- **No claim in `claimIds` is `retired` or `unsupported`.** The build prints
  `<id>: claim <claimId> is <grade>`. A lesson teaches only graded findings.
- **A claim in a graphic, a myth or an `apply` step is in `claimIds`.** The build
  prints `<id>: <claimId> is used but not in claimIds`. The page lists sources from
  `claimIds` only, so the claim has no source on the page.
- **A `myth` claim is `folklore`, and no other claim in `claimIds` is.** Folklore
  taught as fact reverses the ledger.
- **A `bars` value is in the text of its claim.** A value from the boundary fails
  this check, so it goes in the text or a `table` (log entry 12).
- **No string in a lesson contains a question stem.** A lesson never shows question
  text, so a player cannot read the answer before a sitting.
- **A claim is in one lesson of its area.** Two lessons on one claim give two
  routes to the same question.

## Process

Work **one batch for one area at a time**. A batch is two or three lessons:
QUIZ-542 wrote two, and the design note asks for three in the first run. The user
reads each batch before it ships (design note, "The conflict with E38").

### 1. List the candidates

The script reads `domain/src` directly, so it needs no build first. Run the
script for the area, and open the ledger:

```bash
cd domain && npm run claims-without-lesson -- <area> && cd ..
```

If the script exits 1, the area has no claim without a lesson. Check the area
name against the ledger file name before you conclude that the bank is done.

The ledger is `docs/research/practice/<area>.md`. The script lists only `strong`
and `moderate` claims with a `key` role, so it removes claims that key no question.

If the area has no lesson yet, the first batch adds four things: a new
`domain/src/lessons/<area>.ts` (kebab-case, so `llm-apis.ts` for `llm_apis`) with `area: '<area>'` on each lesson, its import
and entries in `domain/src/lessons/index.ts`, the four banks of the area in
`lessonBanks` in `domain/src/lessons/boss-fight.ts`, and the per-area count
literal in `server/tests/role-track.test.js`. Without the `lessonBanks` entry,
each boss fight of the area finds no question (log entry E52-1). Check that
`areaOf` of the branch id gives the area, so that the branch lists its lessons
(log entry 161).

Each later batch exports its own array and adds it to `index.ts`. A batch that
opens a new category of the area also grows two literals in
`domain/tests/lessons.test.ts`: the list of group titles and the list of
boss-fight counts (log entry QUIZ-754-1).

If batches of one area run in parallel, add the area in its own commit first.
Give each batch its own marked section of the area file. Each batch starts its
decision log entries with its ticket id, not a number (log entry E52-3).

### 2. Choose one mechanism for each lesson

Group the claims that explain one mechanism. Leave out a claim that answers a
different question, even when its topic is close (log entry 5). Then choose the
graphic that shows the mechanism:

- Use a `flow` for a claim that is a procedure with a branch (log entry 3).
- Use a `table` for setups with different baselines (log entry 4).
- Do not put values from different studies on one axis.
- Do not draw a graphic that only repeats the text (log entries 17 and 34).
- Do not use `bars` for a claim whose values are ranges or bounds, such as
  "70 to 80" or "under 20". One bar misstates a range (log entry 55).
- Draw one graphic a lesson, in `show`. QUIZ-553 used one for each lesson, and
  the build accepts no evidence graphic (log entry 53).
- If the claims of a lesson share no one mechanism, draw the claim that has a
  mechanism. Keep the other claims in the prose (log entry 57). If the claims
  with a mechanism have no value or structure to draw, a descriptive claim can
  carry the graphic (log entry 115). A claim with valid `bars` values that is not
  the lesson mechanism stays in the prose or a table row (log entry 239). If two
  claims with `bars` values point in opposite directions, draw neither as bars,
  because one bar chart makes one side the mechanism (log entry 253).

A `myth` is optional. Use a `folklore` claim only if its boundary contradicts the
lesson claims directly (log entries 6 and 7). The schema holds one myth. If the
plan names two, use the one whose boundary names a study of the lesson claims,
and log the other one as dropped (log entry 50). If both boundaries do, use the
myth that is the direct negation of a lesson claim (log entry 98). A folklore
row is free for a myth if the plan gives it to no lesson (log entry 215). A
myth must key a distractor. The build reads its known claims from the
question citations, so a folklore row that keys no question fails as
`unknown claim`. Check the row's Questions column before the plan names it
(QUIZ-826).

Move a claim to another lesson of the plan instead of a drop when the move lets
it serve that lesson's mechanism or myth. Log the move, and update the plan
table (log entry 73). If a lesson title states more than a claim row, such as
"machine-written" for a row that names no machine, move the claim to the lesson
that its row fits (log entry 324).

To point to another lesson, write one sentence that names its topic. Add no
link and no claim of the other lesson (log entry 61).

### 3. Read each claim row and its boundary

Read the row and the boundary before you write a sentence. Then write to these
rules from the log:

- Use the words of the row. Write "model" if the boundary says models, not agents
  (log entry 8). Keep the term of the claim (log entry 19).
- Keep each hedge of the row, such as "often" (log entry 15). Add no hedge that
  the row does not carry. The QUIZ-550 voice never makes a claim weaker or
  stronger than its row.
- Give a cause only where the boundary names one (log entries 16 and 45).
- Add no step, edge or retry that the row does not state (log entries 10 and 44).
- Give a number from the boundary with its model name. Do not compute a gain (log
  lines 11 and 35). Leave out a pair of values whose sides the boundary does not
  name (log entries 291 and 297).
- State the limit of a claim if a reader can apply it too widely (log entry 18).
- Say "one study" only where the boundary says so. The Sources column counts
  sources, not studies of one finding, so a source count is no study count
  (log entries 148 and 156).
- If the ledger requires a model generation and a row names none, date the
  finding by the year that its source was published ("a study published in
  2024"), never as "a 2024 model". Say in the finding paragraph that the row
  names no model, and file the row as a ledger defect (log entry 164). If the
  boundary gives a study year but no model, or counts the models without names,
  give that year as the study year ("a 2025 study") (log entry 182). If the
  row names a model only for its figure, give the model with the figure and no
  model with the general finding (log entry 195). If the row names a model but
  no year, give the model and the year that the source was published (log
  entry 304).
- If the boundary lists several studies, give the headline figure of the row to
  the row, not to each study, unless the boundary does (log entries 188 and 195).
- Read each boundary for model names yourself. A plan list of rows that name no
  model comes from one read, and E53 found about 20 rows that it missed. If a
  row names some models and only counts others, name the named ones and say
  that the row does not name the rest (log entry QUIZ-756-2).
- If a row grades a check, a tool or a presentation style, say which model made
  the sample, or that the row does not name it. A product name in a style label,
  such as "ChatGPT-style", is not a model (log entries QUIZ-757-3 and QUIZ-758-2).
- Write each finding opener and heading for the measure of its own row. A "why"
  after another finding reads as the cause of that finding (log entry
  QUIZ-758-3). If two rows compare against different baselines, name the
  baseline, or the reader sees a contradiction (log entry QUIZ-754-3).

### 4. Write the lesson in the blog voice

The lesson prose follows the voice in the QUIZ-550 ticket in `docs/backlog/lesson-system-and-ui.md`, not
ASD-STE100. The voice has these features:

- The author writes as "we" to peers, and asks "you" a direct question to open a point.
- The tone is practical and plain, with light humor.
- The opening names a problem in plain terms.
- The close sums up the idea, and says what the lesson does not cover.
- Each section has a stored heading in title case.

Put humor only in openings and framing, never in a finding (log entry 39). Give an `apply` step a `claimId` only if that claim supports the step.
The page shows a step with no claim as the takeaway, in a box headed "So what do
you do?" and labeled as our conclusion, not a study (log entries 13 and 20,
QUIZ-597). So write the ungraded step as the action that the graded steps lead
to, and give a lesson one of them.
A descriptive row, such as an interview study, supports a step only when the step
names the practice as observed ("as experienced developers did"), not as one that
works best (log entry 133). A row that states no action, such as a variance or a
rate, gives an "Expect ..." step, never an action that the row does not name
(log entries 174 and 196). An action that the boundary measures, such as
"choosing the order gained 6 to 10.5 points", can give an action step with its
figure and model (log entries 227 and 228).

**Write every lesson in the build order (E50).** The old order gave the answer
before the question: the `show` table stated every finding on step 2, a gap
guesser then asked for a number that the table had shown, and each finding
appeared three times (table, `why`, `apply`). The comparison with Josh Comeau's
*A Friendly Introduction to SVG* is in
`docs/notes/2026-11-13-comeau-lesson-ordering.md`.
`how-much-format-moves-a-model` is the worked example. Write a lesson to these
rules:

- **Hook first.** Give `shipIt` the field `hook: true`. The idea page then poses
  the scenario with no options, and the ship-it page near the end answers it.
- **Predict before any number.** A `gapGuesser` or a roulette `game` comes before
  every page that shows its figure. A gap guesser round whose claim a finding
  states shows the guess on that finding page (QUIZ-728). So write its `reveal`
  without the caveat that the finding's aside carries.
- **One finding a page.** Put each finding in `findings`, with a heading, one
  paragraph, its `claimId`, one `check` and a `badge`. Leave out `apply` and
  `applyIntro`, except in a lesson with no `shipIt` (below).
- **Order the findings by build, not by size.** Start with the reader's own
  case, then go from the smallest change to the largest effect, then to the
  limits of a fix. Open each paragraph with the reader's question ("How small
  can the change be?").
- **Put the myth on its finding.** Set `withMyth: true` on the finding whose
  question the myth answers. If it answers two, take the finding whose claim
  the myth's boundary states and whose source the myth shares (log entry
  QUIZ-760-4).
- **Name the sides in a finding heading.** The stem check reads every string,
  and a short generic question such as "What matters most?" can equal a bank
  stem (log entry QUIZ-760-1).
- **Put a tangent in an aside.** A caveat that the paragraph reads whole
  without, such as "near the worst case" or a token cost, goes in `aside`. An
  aside counts toward the 900 words and has at most five sentences. It is an
  object, `{ heading, text }`, not a string: the type check fails a string.
- **A worked example goes in an aside.** Work one small case through to its
  takeaway, as `silent-failures` does (QUIZ-1331). To join it to a scored
  question on a different situation, use "Join a lesson to a fresh question"
  in `designing-learning-objectives`.
- **The table is the recap.** Put `show` after the findings, with its rows in
  the finding order. Give the table `claimIds`, one for each row, so that each
  row carries its badge.
- **Ship-it feedback points back.** Each wrong option names the finding that
  rules it out ("The finding "Is there a best format?" rules this out.") and
  does not restate the figure.

Two cases need their own rule. Decided on 2026-11-13, and run in QUIZ-731 and QUIZ-735:

- A lesson with no `shipIt` (10 of 61) gets one only if each finding rules out
  one choice. If not, the idea page ends on the reader's question, and the
  lesson has no hook page. Keep `apply` with only the ungraded takeaway step,
  and an `applyIntro`, and put `apply` after `show`. With no `shipIt` and no
  takeaway step, the build prints `<id>: game lesson has no takeaway step`.
  `reading-a-models-reasoning` is the worked example (QUIZ-735). Its findings
  split across two scenarios, a trace shown to users and a monitor, and two
  findings rule out the same choice, so it got no ship-it.
- A lesson with no `gapGuesser` and no `game` (17 of 61) has no predict page.
  Do not add a guesser in the conversion, even for a claim that gives a number:
  a new game is new content, not a reorder. The hook is then the only question
  before the findings. QUIZ-731 ran this on two lessons (log entry 333).
  `asking-a-modern-model-to-reason` is a worked example (QUIZ-735).

Log the first run of each case in the decision log, and change these rules if
the run contradicts them.

A paragraph with no claim, such as a paragraph on what the findings share, has
no finding. Put it in the `aside` of the finding that it follows (log entry
335). The same holds for a second paragraph on a claim that a gap guesser round
asks about. A second finding on that claim shows the guess
again, beside a paragraph that does not state the figure. Put the paragraph in
the aside of the first finding (log entry 349). A paragraph with no claim
that comes before the first finding, such as the definition of a term, goes
in the `aside` of the first finding (log entry 343).

Set `order` on the lesson: `['idea', 'gapGuesser', 'findings', 'show',
'shipIt', 'close', 'sources']`, with `game` after `idea` and `detective` after
`findings` when the lesson has them. `orderProblems` in
`domain/scripts/checks/lesson-check.ts` fails an order that leaves out a page or
names a page that the lesson does not have.

**The core (QUIZ-607).** Give each lesson these parts besides its findings:

- a `headline` on each graded apply step, and one ungraded takeaway step
- a `bossFight` in place of `close`, with `headings.close` set to "Boss fight",
  the value that 107 of 113 lessons use

Then pick at least two games from the claims of the lesson:

| The claims give | Pick |
|---|---|
| A number for each of two options, such as two wordings | `game` (the roulette) |
| One number or a range that a reader can guess | `gapGuesser` |
| A direction for each of several comparisons | a `lineup` graphic in `show` |
| A cause that other facts rule in, such as a score drop | `detective` |
| One action that the findings leave standing | `shipIt` |

If the plan names a game that the claim text cannot carry, pick another game
from this table, and change the plan table to match. For example, a roulette
needs two values in each of three rounds, and a gap guesser value must be in
the claim text (log entry E52-2).

A lesson has no word floor, so cut a paragraph that only repeats a game. Keep
the 3-to-5-sentence rule on each paragraph that stays. If the bank gives fewer than three boss
questions, keep `close`: `domain/tests/boss-fight.test.ts` fails a game lesson
with a close whose bank can fill a boss fight. `tool-selection` is that case.

A lesson can carry an optional `game` (QUIZ-595): three rounds in which the reader
picks the option with the higher value, then a `finding`. The page draws it after
the idea. `same-request-different-words` is the worked example. Set
`illustrative: true` unless every value is in the text of the game's claim, and
`domain/scripts/check-lessons.ts` fails a sourced value that is not. Write the `finding`
from the claim row, as you write an apply step. A skill for games alone is
deferred until three lessons carry one.

An apply step can carry an optional `headline` of 10 words or fewer. The page
shows the headline, and the full step opens under it. Give a headline to every
graded step, and never to the ungraded step, which is the takeaway. The check
fails a long headline, a long statement or badge on a finding, and a graded
step with no headline.
`same-request-different-words` is the worked example.

Use a `lineup` graphic in place of a table when each row is a finding with a
direction (QUIZ-601). The reader sorts each card into a bin, then sees its
result. Name each card with its comparison, for example "Clinical models,
against general-purpose ones". Choose bins that each row states, never one line
from worst to best across rows from different studies: that line is a ranking
no study measured. The check fails a card with no such bin and a bin with no
card. These bins worked in E53:

- Pairs from different studies: "The first one did better" and "The second one
  did better", with each card label in the form "A, against B" (log entry
  QUIZ-754-2).
- One pair on several measures: bins that name the side ("The larger models did
  better"), and a card label that names its measure first (log entry
  QUIZ-761-2).
- A row that states "almost the same" gets that bin, and a row that states "no
  better" gets "did not win out", not "the second side did better". A lineup
  can hold three bins (log entries QUIZ-758-1, QUIZ-760-2 and QUIZ-760-5).
- A row with two directions gets one card, for its first clause. A row with no
  second side takes the pair that its boundary measures (log entries QUIZ-758-1
  and QUIZ-759-1).
- If every row points the same way, one bin gets no card and the check fails.
  Write one card in the form "B, against A", which states the same direction,
  or take bins that each row states, such as "No size was best" or "No
  consistent gain for its cost" (log entries QUIZ-771-2, QUIZ-771-5, QUIZ-772-1
  and QUIZ-776-1).

A lineup recap needs one card for each finding, or a finding loses its badge in
the recap. If some rows state no direction, or the rows compare different kinds
of pairs, take a detective case and a table recap (log entries QUIZ-757-1 and
QUIZ-761-1).

A lesson can carry a `bossFight` in place of `close` (QUIZ-600). The server
sends up to five bank questions whose citation keys a claim of the lesson, and
the reader answers them with three hearts. Write only the `notCovered` sentence,
and set `seeLessonId` when another lesson covers that subject. Set
`headings.close` to "Boss fight". Give a boss fight only to a lesson whose claims
key at least three questions: `domain/tests/boss-fight.test.ts` fails a shipped
boss fight with fewer.

The schema holds one `seeLessonId`. Chain each lesson to the next lesson of its
group, with these exceptions from E53:

- A plan Overlap link to another area wins over the chain. If two lessons of a
  group share the Overlap lesson, give the link to the last one, so the chain
  stays whole (log entries QUIZ-760-3 and QUIZ-762-1).
- If the plan names two Overlap lessons, link the closer subject, when it
  already links to the other (log entry QUIZ-761-3).
- Do not replace the `seeLessonId` of an older lesson in another area (log
  entry QUIZ-754-4).
- If the Overlap area has no lessons, name its subject in `notCovered` and link
  the next lesson (log entry QUIZ-756-1).
- The last lesson of a group links to the first lesson of the next group, and
  the last lesson of the area takes its Overlap link (log entries QUIZ-770-4,
  QUIZ-772-4 and QUIZ-778-3).

A lesson can carry a `gapGuesser` (QUIZ-604): rounds where the reader sets a
slider, then sees the answer and a score. Each round names its claim, and its
`low` and `high` must be in the claim text, as a bars value is. Set `low` and
`high` equal when the row gives one number. The slider steps as finely as the answer,
so a decimal value from the claim works. Each lesson shows one page per
step, with Back and Next (QUIZ-603).

Read the claim text before you trust a plan's "Gap (-n)". E53's plan named
rounds on `-70` and `-72`, whose figures are only in the boundary (log entry
QUIZ-755-1). One round passes the build, so do not turn "about half" into a
value to get a second round (log entry QUIZ-757-2). For a lower bound such as
"over 70", set `low` and `high` to 70, and keep "over" in the question and the
reveal (log entry QUIZ-755-2). The check accepts a value in the claim text with
or without a thousands comma, so 2500 matches "2,500" (QUIZ-780, log entry
QUIZ-772-3). If the
claim gives a pair that its boundary does not map to a method, take one round
on the larger value, and do not say which method gave it (log entry QUIZ-775-2).

A lesson can carry a `detective` case (QUIZ-605): a case, clue cards, suspects,
and the index of the culprit. A clue that states a finding names its claim. Give
the other clues the facts that rule out each wrong suspect, so the case is
solvable from the clues alone. Mark a case with invented numbers illustrative.
A claim can support a wrong suspect if another clue rules that suspect out
(log entry QUIZ-762-2).

A lesson can carry a `shipIt` game (QUIZ-606): a scenario and options. Exactly
one option has no claim, and it is the takeaway. Every other option is a
tempting choice, with the claim that refutes it and one sentence of feedback.
Use it when each finding of the lesson rules out one choice.

No check compares the takeaway with the claims, so read it against each finding,
and change it when a finding defeats it. If a claim refutes an option only under
a condition, such as "after the knowledge cutoff", state the condition in the
scenario (log entries QUIZ-756-3 and QUIZ-756-4).

### 5. Check each sentence against its row

Read each sentence beside its claim row and its boundary. List each sentence that
states more: a mechanism, a direction, a cause or a model that no row states.
Change it to the words of the row. Show the user a sentence that explains a term
and reports no finding, and let the user decide (log entry 28).

In E54, 6 of 12 batches failed their first fresh read, and each overclaim was in
a short string, not in the finding text. Read these against the row once more:

- Each `alt` text, table cell, badge, check, reveal, boss-fight item and ship-it
  item keeps the modal, "tested" or "in one study", the task, the model and the
  year. Where the row names no model, the short string keeps "the row does not
  name the models".
- A check statement holds at most 20 words (`MAX_STATEMENT_WORDS`). If the
  boundary does not fit, drop the model or a count, and keep the year and "one
  study" (log entry QUIZ-776-6).
- A finding badge holds at most 8 words (`MAX_BADGE_WORDS` in
  `domain/scripts/checks/lesson-check.ts`). If the badge does not fit, drop a
  sample count first, because the finding text keeps it. Keep the year and the
  model, or "models not named". In E55, five batches wrote a badge over the
  limit, and a read fix pushed two more over (log entries QUIZ-787-6 and
  QUIZ-785-11, filed as QUIZ-795).
- A myth adds no word beyond its own row, not even a framing word. A figure from
  another row is the common slip (log entries QUIZ-768-5 and QUIZ-775-4).

### 6. Log each decision

Append one line to the decision log each time you stop to decide. Give the
question, the choice and the reason. Do not tidy the log (QUIZ-542, step 4). The
next extraction uses it as evidence.

### 7. Build and look at each page

```bash
cd domain && npm run build
```

If the build says that `practice-citations.ts` or `folklore-claims.ts` is stale
on a Windows checkout, run `node domain/scripts/generate-citations.mjs` from the root.
If git then shows no content change, commit neither file. The cause is CRLF
line ends (log entries 341 and E52-4). The same build marks about 200 files in
`server/src/domain/dist/` as changed. Stage only the files that
`git diff --ignore-cr-at-eol --numstat` shows with a change (E54).

Update the test literals that count lessons, and change nothing else in those
tests (log entry 23). In `9cb5535` these were the files:

- `domain/tests/lessons.test.ts`
- `server/tests/lessons.test.js`
- `server/tests/role-track.test.js`

The frontend snapshot `frontend/test/features/lessons/__snapshots__/lesson-steps.test.ts.snap`
holds the step keys of every lesson, so a new lesson fails it. Update it with
`npx vitest run --environment jsdom test/features/lessons/lesson-steps.test.ts -u`
in `frontend/`, and check that the diff only adds the new lessons (log entry
QUIZ-753-1). `server/tests/lessons.test.js` counts only `agentic_coding`, so a
batch of another area leaves it as it is (log entry QUIZ-753-2).

The last lesson of a batch can have no next lesson for `seeLessonId`, because
the build fails a `seeLessonId` that names no lesson. Leave it out, and log
that the next batch adds it (log entry QUIZ-753-3).

Start the app, and look at each lesson at desktop width and at 375 px. Make sure
that no page scrolls sideways. Save the screenshots with the installed
`playwright` and a tall viewport (log entry 26).

Start the API as `node ./src/app.js` in `server/`, with no `--env-file` flag
and no `DATABASE_URL` in the shell. A page visit posts lesson progress, and
`server/.env` names a hosted database (log entry QUIZ-753-4).

If a server that you did not start already runs on port 3000, do not stop it.
It can serve an old build. Start `server/src/app.js` on another port from a
script, and send the Playwright calls for port 3000 to that port (log entry 64).
`app.js` loads the domain build once at start, so restart that server after each
rebuild (log entry 81).

If no frontend runs on 5173, start Vite on another port. The server allows only
the 5173 origin, so the Playwright route must rewrite the CORS header of each
API response (log entry 172).

`BarsGraphic` wraps a bar label at 15 characters, so a long label draws whole at
375 px. Before QUIZ-562 it clipped on the left (log entry 80).

`FlowGraphic` draws a flow top down and scales it to its column (QUIZ-564). Two
nodes side by side keep 15.2 px text at 375 px, and three drop it to 9.9 px. So
put at most two nodes side by side in a flow (log entry 103).

If the look finds a defect, sort it:

- If a graphic component stops a graphic from drawing, fix it in this batch.
  Put the fix in its own `! B` commit, as `8e38014` did (log entries 21 and 22).
- If the defect is any other frontend defect, file a ticket. Do not fix it in
  the batch.

### 8. Stop

Report the lessons and the screenshots. **Do not mark the ticket done.** The user
reads the batch, and only the user says that it can ship.

### 9. Apply the user's changes (only after the read)

Apply each change, and log each one. Build `domain/` again, and commit the source
with the built output. A lesson batch takes `! C`.

## Common Mistakes

- **A figure on screen before the reader guesses it.** The old order showed 76
  and 40 in the `show` table one page before the gap guesser asked for them
  (E50). Check each page before the guesser for its figures.
- **A finding stated three times.** The table, the `why` paragraph and the
  `apply` step each restated the same claim. In the build order, a finding has
  its page and one table row, and nothing else.
- **A sentence that states more than its row.** The longer text of QUIZ-550 made
  this easier, and the reviewer found 13 places. The build passes such a sentence,
  so only step 5 finds it.
- **Short paragraphs under no headings.** Notes are fast to write, but the user
  stopped at the QUIZ-542 read and asked for a rewrite. The build now fails them.
- **A graphic that repeats the text.** A table of the bar values looks like a
  second graphic and adds no fact (log entry 34).
- **A retry edge in a flow.** It completes the picture, but no row states it. The
  edge went in twice and came out twice (log entries 10 and 44).
- **A fix for a test that the batch did not break.** `role-track.test.js` failed
  on a QUIZ-492 field. Report it, and do not fix it here (log entry 24).
- **Trust in a test for a drawn graphic.** No test saw white text on white flow
  nodes, or text at 6.7 px at 375 px (log entries 21 and 22). Only a look at the page
  found them.
- **A full-page screenshot.** It resized the page and left the `bars` canvas blank
  in the PNG (log entry 26).

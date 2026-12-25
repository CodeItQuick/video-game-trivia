---
name: sharpening-quiz-questions
description: "Use when revising or authoring multiple-choice question banks in domain/src/*-questions/*.ts (RawQuestion format: a, b, c, e are displayed, c is the only correct answer, no partial credit). Use it especially when the correct answer is guessable from length, phrasing, or tone rather than reasoning, when a key needs a study result that the setup does not give, when questions read like a textbook quiz instead of a conversational self-assessment, or when distractors are all equally easy/hard to eliminate."
---

# Sharpening Quiz Questions

## Overview

Multiple-choice question banks written in one pass tend to leak the answer through *form* rather than content: the correct answer is longer, more hedged, more complete-sounding; the "wrong" answers are uniformly implausible. A test-taker who has never seen the material can still score well by pattern-matching on style. This skill is a multi-pass revise loop that measures those tells objectively where possible, diagnoses which ones dominate a given file, and fixes only those, rather than doing a uniform rewrite that just relocates the tell somewhere else.

**What a good question is:** a small puzzle with a decisive clue. A player who thinks about the setup reaches the key, and learns something for the next project. Reaching the key by sound reasoning, with no other knowledge, is a success and not a tell. A key that depends on a study result which the setup hides is a defect. `references/drafting-a-puzzle.md` says how to write one.

**On the length threshold:** deviation is a ratio, so it bites hardest where options are shortest. Against a 7.7-word average, a two-word gap is already +26% and trips a flat 25% threshold, even though no reader would notice two words across four short options. The gate therefore relaxes to 35% once the wrong-answer average drops below 10 words. Tune with `--threshold`, `--short-threshold` and `--short-cutoff` if a bank's options run consistently longer or shorter than these.

Take a flag near the boundary as a prompt to look, not a verdict. If `c` cannot be trimmed inside the shape the other options use (see Option Parallelism), leave the length alone and sharpen a distractor instead, or accept the flag. Contorting `c` to satisfy this gate is what breaks the other two.

**Confirmed baseline:** running `scripts/answer-length-stats.mjs` against this repo's own `software-testing-questions/*.ts` files showed `c` averaging 2x the word count of the wrong answers, with every question flagged. This is the default failure mode, so assume it's present until measured otherwise.

**Answer format:** a question carries exactly four answers: `a`, `b`, `c` and `e`, shuffled before display. `c` is the only correct one. There is no partial credit. The slots `d` and `f` do not exist: `RawQuestion` in `domain/src/questioners/tiered-questioner.ts` has no such field, so the build rejects them.

- Valid: `a: 'Runner bug'   b: 'Timing jitter'   c: 'Leftover data'   e: 'Duplicate coverage'`
- Invalid: the same four with `d: 'Overlapping assertions'` and `f: 'Missing dependency'` added. The app never shows them.

**Explanation field:** write an `explanation` for each question that you write or change: one short paragraph that says why `c` is correct and why the other three are not. The app shows it after the player answers, right or wrong. An old question without one still works, so the type does not require it. Rule QQ031 of `npm run check-questions -- --since main` fails a new or changed question with no explanation, or with one that no review approved for the present words and evidence claims. The explanation review of `reviewing-question-clarity` gives that approval, after the blind review. When you write or revise an explanation, the two Hard Constraints below apply to it as they do to any other text, and keep it out of the length comparison: it is prose, not an option.

## Scope

**In:** the `RawQuestion` text in `domain/src/*-questions/*.ts`. That is the
stem, the options, the `explanation`, and `tags` when a tag is wrong.

**Out:** everything else. This skill does not add or delete a question, does not
reorder a bank, and does not touch `domain/src/*-questioner.ts`,
`docs/research/practice/` (except a `Questions` cell of a claim that the question
uses), the quiz registry, or any test. A ledger reference is
`file#index`, so a reorder silently re-points a citation at another question.

**Out of scope, and owned elsewhere:** wiring a bank into a quiz belongs to
`adding-a-quiz`. The evidence a question rests on belongs to
`keying-a-bank-to-its-ledger`.

**One file per invocation.** Process step 5 says to repeat for the next
dimension set, and that repetition stays inside the file you started on. To
revise a second file, prompt first and start again. A run that walks a directory
produces a diff nobody can review.

## Place in the question workflow

`docs/question-quality/workflow.md` shows the whole route from a research claim
to a reviewed question. This skill is step 4.

- **Owns:** the words of a question and its answers.
- **Input:** one bank file, and for a new question the objective and the situation that `designing-learning-objectives` planned.
  The claim behind a question supports its principle or limits it. `keying-a-bank-to-its-ledger` owns that link.
- **Output:** the revised `RawQuestion` text of that file, and the gate counts before and after.
- **Next:** the checks of step 5 on that page. After them comes the blind review of
  `reviewing-question-clarity`, which reads each new or changed question with no key.

**`docs/question-quality/rubric.md` shows a poor, an acceptable and an excellent example
of each quality.** The review scores the question on it, so read it before you write.

**When two rules conflict, `docs/question-quality/precedence.md` decides.** The
order is: factual correctness, exactly one defensible answer, sufficient
information, comprehension, practical relevance, distractor quality, resistance
to guesses, brevity, consistent style. A lower requirement never overrides a
higher one. A useful clue is sufficient information, so it wins over brevity, symmetry
and resistance to guesses. Report a conflict that you cannot resolve. Do not pick silently.

Three edits are never allowed, whatever a gate reports:

- Do not remove the decisive clue or other necessary context to reach a word count. Use a wider format, or
  report the flag.
- Do not change a fact to make a sentence easier to read. Split the sentence.
- Do not write a defective distractor to reach an answer length. Filler, a
  changed meaning, and an answer that is also true are all defects.

## Hard Constraints

These are not dimensions to trade off against each other. Every question must satisfy both, on every pass.

**1. No em dashes, and no colon-gloss in a lone option.** Not in a stem, not in an answer. An em dash (`—`) is a tell in itself: it is how the correct answer gets its extra explanatory clause, so it clusters in `c` and marks it. En dashes (`–`) are out too. Check with `grep -n "—\|–" <file>` and expect zero hits.

The colon is the same tell wearing a different hat, and banning only the em dash just moves the habit: `Snapshot testing: saving output and flagging later changes` sitting beside three options of the form `X testing, since it <verb>` marks itself without being read. A colon is fine when every option uses one. It is a leak when only `c` does, so `scripts/option-parallelism.mjs` checks for it directly.

- Valid: `c: 'Snapshot testing, since it saves output and flags later changes'`, beside three options of the same form.
- Invalid: `c: 'Snapshot testing: saving output and flagging later changes'` or `c: 'Snapshot testing — it saves output'`, beside the same three.

**2. Explain the technical terms a candidate needs in order to understand the question.** The quiz measures judgement, not vocabulary recall. A candidate who knows the practice but not your name for it should still be able to answer.

- Gloss the term inline, in the fewest words that carry it: "a mock, a scripted stand-in object", "the build server that runs the suite on every change", "a race condition, where the result depends on which operation lands first".
- Put the gloss in the stem when the term appears there. A gloss inside `c` lengthens the correct answer and re-creates the length tell.
- **Never gloss the term the question is testing.** If the stem describes snapshot testing and asks what it is called, defining it in the stem hands over the answer. Same for "What is a test fixture?" Gloss the *supporting* terms only.
- **Do not gloss a term inside a distractor if the gloss makes it self-evidently wrong.** That converts a real distractor into a free elimination. Gloss it once in the stem, then let all four options use it bare.
- Product and tool names that carry no load (Postgres, `new Date()`) need no gloss. Terms load-bearing for the reasoning do.
- Valid: `setup: 'Your suite uses a mock, a scripted stand-in object, for the payment service.'` The question then tests what the team does with it.
- Invalid: `question: 'What is a mock?'` with the gloss `a scripted stand-in object` in the setup. The gloss is the answer.

## Option Parallelism

The four displayed options are read as a set, so they are compared against each other before they are understood. An option that breaks the grammatical shape the other three share is visible without being read, exactly the way a length outlier is.

This is the failure that trimming for length tends to cause. Shortening `c` to hit a word count pushes it into passive voice, a different subject, or a different connector, and trades a length tell for a shape tell:

```
a: 'Snapshot testing,       since it compares against expected output'
b: 'Parameterized testing,  since it runs the same test with different inputs'
c: 'Property-based testing, since the rule is checked against generated inputs'   <- passive, subject changed
e: 'Mutation testing,       since it modifies inputs automatically'
```

Three rules, and each one is a preference. If a match makes an answer less clear or less natural, keep the clear answer and report the advice:

1. **Match the connector.** If the other options justify themselves with `since`, `c` uses `since` too. Not `so`, not a colon, not a bare phrase.
2. **Match the voice.** If the others are active, `c` is active. Passive voice in one option is almost always the scar of a length edit.
3. **Match the opening.** All four should open the same way: all bare verbs, or all `A/An <noun>`, or all full clauses. Mixing one in is the tell.

The block above is the invalid example for rule 2. A `c` that says `so` where the others say `since` is the invalid example for rule 1, and a `c` that opens with a bare verb is the one for rule 3. The valid `c` for that block keeps the connector, the voice and the opening of the other three:

```
c: 'Property-based testing, since it checks rules against generated inputs'
```

`scripts/option-parallelism.mjs` measures all three, plus the colon rule from Hard Constraint 1. Only the lone colon is a flag. The connector, the voice and the opening are advice, and the command exits 0 on them. Two narrowings keep it from firing on everything, and both matter:

- It reports only the **odd one out**, so three options must agree and one must not. Four different shapes are fine. Variety is not a tell; a lone deviation is.
- It reports only when the odd one out is **`c`**. A wrong answer that stands out does not show the key. Only the correct answer differing from all three wrong ones lets a candidate pick it without reading it.

Without the second narrowing the gate reports 30/40 on this repo and is useless. With it, 7/40, all real.

Pass `--all` to see deviations in `a`, `b` and `e` too. They are context.

## Stem Rules

Answer-length parity pushes every gloss, qualifier and hedge out of `c` and into the stem. Left unmeasured, the stem absorbs all of it and becomes a 40-word single sentence the candidate has to hold open in one breath. That fails a candidate for reading load, not for judgement, which is the same defect as testing vocabulary by accident.

Four rules, drawn from the ASD-STE100 style this repo uses elsewhere. `stem-stats.mjs` gives advice and fails nothing. Rules 2, 3 and 4, and its counts of commas and clauses, are advice: a short sentence that a colleague says aloud can break them and be clear.

1. **Split the setup from the question.** Scenario sentences first, the interrogative last and alone. Never fold the question into the same sentence as the facts it depends on.
   - Valid: `setup: 'You rename a private helper method. A test breaks.'` then `question: 'What does the break tell you?'`
   - Invalid: `What does it tell you when a test breaks after you rename a private helper method?`
2. **25 words maximum per sentence.** A `setup` has no cap on sentence count, so split rather than compress. Three 12-word sentences beat one 36-word sentence. The `question` stays one sentence, and `short-form-stats.mjs` flags a second one in each format.
   - Valid: `setup: 'Your team ships once a month. Each release takes two days of manual checks.'` then `question: 'Which change shortens the release most?'`
   - Invalid: the same facts in one sentence of 30 words that ends with the question.
3. **One subordinate clause per sentence, and no appositives.**
   - Valid: `setup: 'You rename a private helper method. Nothing outside the class calls it. A test breaks, and the feature behaves the same.'`
   - Invalid: `A test breaks after you rename a private helper method, one nothing outside the class calls, even though the feature behaves the same.` It carries three ideas at once.
4. **Condition before action.** The reader should never have to revise a picture already built.
   - Valid: `After the rename, a test breaks.`
   - Invalid: `A test breaks after the rename.`

A gloss required by Hard Constraint 2 still belongs in the stem. Give it its own sentence rather than bolting it onto the scenario.

## Language, Structure and Context

Eight reference files hold the rules for what a question says and what an edit
keeps. **Read all eight before you write or reword a question.** Start with
`drafting-a-puzzle.md`. Each rule in them
has an example that is valid and one that is not.

**A new question names its assessment type in `intent.assessmentType`.** Pick the type
before you write the setup, because each type needs different facts there. The type is the
thinking that the player does. The `format` and the look of the setup are a separate choice.
State also `needsSoftwareKnowledge` and `reasoning`, as `docs/question-quality/difficulty.md` says.

**Before you write new questions for a bank, read which types it lacks.** Run
`node domain/scripts/question-types.mjs domain/src/<area>-questions` from the repository
root, and write the types of its line `Write first` first. The target is a guide and not a
gate. If the claim or the objective does not fit a short type, use the type that fits. Factual
correctness and the coverage of the objectives always come before the target. Do not change
the type or the objective of an old question to reach it.

| File | Read it for | The rules, in short |
|---|---|---|
| `references/drafting-a-puzzle.md` | A new question, before the study details | Start from the objective, the constraints and the misconception. Give one decisive clue, and record it in `intent.essentialContext`. Say what each wrong choice misunderstands. A changed fact changes the answer. Harder means a trade-off or constraints that interact, and not an obscure fact. `examples/decisive-clue.ts` has a prediction, a diagnosis, a release decision with its pair, and a series of three levels. |
| `references/assessment-types.md` | The kind of thinking that the question tests | One type for each question: an action, a cause, a limit of an idea, a result, a conclusion or a size. The setup supplies each study result that the key needs. What the setup of each type must give, and how each type fails. `examples/assessment-types.ts` has three complete questions for each type. |
| `references/language-rules.md` | The sentences | Complete sentences. No fragment made by compression, no double negative, no pronoun with two possible referents, no abbreviation that the audience does not know. One term for one thing. Each answer reads naturally after the question. A definition does not reveal the key. Behavior that a person can observe, and not an abstract noun. No lesson is necessary. Conversational words come first, and a rule on style is advice when it hides the meaning. |
| `references/structure-rules.md` | What the question asks | The circumstances come first. One task and one objective. The question names the decision, prediction, diagnosis or measurement that it wants. It states the constraints that matter, and holds no second problem. It is clear with the answers hidden. Each sentence of a setup adds a fact. |
| `references/scenario-and-calibration-rules.md` | A situation at work, or a measured result | The role knows the situation, and it has a real problem and constraints. The answer changes when you hide the setup, or the question fails rule QQ022. A practical question asks for no date, name or exact statistic. Sound reasoning from the setup is enough to reach the key. A scored calibration question gives the measured result with its study, population, outcome and time. Its answers differ by an amount that changes a decision. |
| `references/distractor-rules.md` | The wrong answers | Each wrong answer fits the scenario and answers the question. Two or more are credible to a player who misses the clue. None is absurd, a joke or a term from another subject, and an easier one still relates to the objective. The four answers share grammar, detail and units. The key is not the only answer of its kind. No padding. Each of `a`, `b` and `e` has a rationale in `intent.distractors`. |
| `references/intent-and-identity.md` | What an edit keeps | Read the `intent` of the question first, and write one from the old words if there is none. Keep the objective, the necessary context, the assessment type and the tier, or report the new value and the reason. Call each edit cosmetic or material. Before a cosmetic edit of the question or an answer, pin the key in an `id`. A material edit removes the `id`, or writes a new one when only the setup changes, and asks for a new evidence check or review. |
| `references/context-checklist.md` | The facts that the answer needs | The dates for a time order. The training cutoff for what a model knows. The version of an API, or the conditions of a system. What was recorded. The baseline, the measure or the objective. Answerable alone. No necessary fact first in the explanation. |

No gate measures these rules. `It improves, imperfectly` passes each script and
fails rule 2 of the language rules. When one of these rules and a word count
conflict, the rule wins: keep the words, and write the reason as Three Formats says.

## Three Formats

A question has one of three formats. Pick the format that the objective needs
before you write. The gates then measure the question against that format.

| Format | Use it when | Target for each answer |
|---|---|---|
| Short form | The answer is one action or one magnitude | 1 to 5 words |
| Standard | An answer needs a clause to mean one thing | 5 to 10 words |
| Scenario | The answer depends on several facts of a workplace case | 5 to 10 words |

The length of the whole question is the same for each format (E106):

| Part | Target | Limit |
|---|---|---|
| Setup | 25 to 40 words | 60 |
| Each answer | See above | 15 |
| Setup, question and answers together | 60 to 85 words | 100 |

A length is always a warning, and no command exits 1 for it. A question past a target
needs a second look. A question past a limit needs one of two things: cut what changes no
reasoning, or write the reason in the `exceptions` list of `scripts/word-budgets.json`.
An exception with no reason stops the command. A text below a target is fine. If you cut a
necessary fact, the warning goes away and the question is broken, so the review of the old
words no longer counts (QQ035).

`word-budgets.json` holds every number of these tables. The total leaves out the
explanation, the citations and the intent. Code, a log or a table has its own count and adds
nothing to these, so a block is never too long because of prose limits. Put it between two
lines of three backticks, or start each line of a table with `|`. The screens do not show a
block yet (QUIZ-1344), so do not use one in a bank before that.

State the format in the question: `format: 'standard'` or `format: 'scenario'`.
A question with no `format` is measured as short form when each answer has three
words or fewer, and as standard if not.

**Do not pick the short form to make a question short.** `It improves,
imperfectly` has three words and no clear meaning. If an answer needs 12 words to
mean one thing, use the standard format and write the 12 words.

```
format:   'standard',
setup:    'A flaky test passes and fails on the same code. Tonight you can check
           only 50 tests for that. Each test that existed last week passed its
           last 300 runs.'
question: 'Which tests do you check first?'
a: 'The tests that take the longest to run'
b: 'The tests that cover the most code'
c: 'The tests that changed or arrived this week'
e: 'The tests that protect the payment page'
```

`examples/formats.ts` holds this example, a scenario example and the three
short-form shots, in a form that the gates read. No gate flags them. The scenario example
is past the limit of 100 words, and QUIZ-1339 shortens the examples. The gates of each format: Short form: `short-form-stats.mjs` and `question-friction.mjs`. Standard
and scenario: those two, and `answer-length-stats.mjs`, `option-parallelism.mjs`
and `stem-stats.mjs`.

## Short-Form Rules

In the short form, **`setup` carries the scenario, `question` is one sentence, and every answer is one to five words.** Without `format: 'short'`, the gates read a question as short form only when each answer has three words or fewer. `domain/src/software-testing-questions/junior-tester.ts` is the reference. Gate it with `scripts/short-form-stats.mjs`; the three prose gates above do not apply, because at three words voice, connector and length deviation stop existing.

The failure mode this form actually has is **two options that mean the same thing**, so the question has no single answer. Five rules:

1. **Two answer shapes only.** *Next move* — the answer is an action of 1 to 5 words. *Calibration* — the answer is a magnitude that the player works out from the setup. Neither asks what a study found.
   - Valid: `Quarantine the test` (next move), `About a quarter` (calibration).
   - Invalid: `It depends on context`, which is not an action and not a magnitude.
2. **Never a pure vocabulary item.** "Which term is this?" is what the short form degrades into if unwatched. Symptom-to-cause is allowed only when all four cause names are genuinely disjoint.
   - Valid: `What is the most likely cause?` with `Leftover data`, `Runner bug`, `Timing jitter`, `Duplicate coverage`.
   - Invalid: `Which term names this?`, or a cause list that holds both `Shared state` and `Order dependence`.
3. **All four options share a shape.** All actions, or all magnitudes. The script reads the first word only, so its report of a mixed shape or an uneven length is advice.
   - Valid: `About half`, `About a quarter`, `Almost none`, `Nearly all`.
   - Invalid: `About half`, `About a quarter`, `Almost none`, `Rerun the survey`.
4. **No two options collapse.** A shared head noun is fine and wanted. What is banned is two options whose *differing* words are synonyms.
   - Valid: `False positive` beside `False negative`. The words that differ are opposites.
   - Invalid: `Flaky test` beside `Intermittent test`. The words that differ mean the same thing.
5. **The scenario lives in `setup`, never in the stem.** A stem of eight words or fewer with no `setup` has no referent at all, and `short-form-stats.mjs` flags it.
   - Valid: `setup: 'Your test passes alone and fails in the suite.'` with `question: 'What is the most likely cause?'`
   - Invalid: `question: 'What is the most likely cause?'` with no `setup`.

The nuance the long distractors used to carry now lives in `explanation`. It matters more in this form, not less.

## Short-Form Conversion

The rules above say what the form *is*. This says how to get an existing prose
tier there. Run it **one tier file at a time**, prompting between files.

### 1. Start from the objective, then read the claim

Write the objective, the situation and the misconception first
(`references/drafting-a-puzzle.md`, section 1). Then read the area's ledger
(`docs/research/practice/<area>.md`) for a `strong` or `moderate` claim that supports
the principle, and for its limits. Do not bend a question toward a claim that it
does not test.

Where no claim genuinely fits a question, leave it uncited and say so under the
ledger's `## Open gaps`. An honest gap beats a contrived reference.

### 2. Split each question

Scenario into `setup`, one sentence into `question`. The stem must be **distinct
from every other stem in the area**: `domain/scripts/generate-citations.mjs` throws when
two questions share a byte-identical stem, and short generic stems collide easily.

### 3. Rewrite all four options

1 to 5 words, in one of the two shapes from Rule 1.

### 4. Rewrite `explanation` from the clue

Start with the decisive clue and the principle, and then say what the evidence found, if
a claim supports it. Do not cite paper numbers: the ledger holds the citation. Do not
state a fact there that the player needed for the answer.

### 5. Record the reference

Add `<file>#<index>:<role>` to the claim's `Questions` column. Use the role `key`
or `distractor`. Only `strong` and `moderate` may key, and a question may have
exactly one keyed claim. Some ledgers hold a third role, `d`, from the time when
a question had a `d` answer. `validate-ledger.mjs` still reads it. Do not write
it on a new reference, because no question has that answer now.

**Never reorder or drop a question.** Ledger references are `file#index`, so a
moved question silently re-points at someone else's claim.

### 6. Gate it

`<area-kebab>` is the area with hyphens (`software-testing`). The ledger name
keeps underscores (`software_testing`).

```bash
node .claude/skills/sharpening-quiz-questions/scripts/short-form-stats.mjs domain/src/<area-kebab>-questions
node .claude/skills/sharpening-quiz-questions/scripts/question-friction.mjs domain/src/<area-kebab>-questions
node domain/scripts/question-rules.mjs domain/src/<area-kebab>-questions
node .claude/skills/evidence-based-practice-questions/scripts/validate-ledger.mjs docs/research/practice/<area>.md
npm run generate:citations
cd domain && npm test -- --run && npm run build && npm run lint
```

From the repository root, `npm run questions:lint -- <bank>` runs `question-rules.mjs`,
`npm run questions:validate-evidence -- <bank>` runs `validate-ledger.mjs` on the ledger of the
bank, and `npm run questions:check -- <bank>` runs each check that can block.
`docs/question-quality/commands.md` lists the commands and their exit codes.

`npm run build` runs the citation generator with `--check`, so it fails if the
generated file is stale or a reference stopped resolving. That is the tripwire
for a question having moved.

### Worked example

`junior-tester.ts#3`, before:

```
question: 'Your test passes when you run it alone. In the suite it runs right
           after test_create_user, and there it fails. What does that tell you?'
c:        'The tests aren\'t independent, because one leaves behind data the other picks up'
```

After:

```
setup:    'Your test passes when you run it alone. In the suite it runs right
           after test_create_user, and there it fails.'
question: 'What is the most likely cause?'
a:        'Runner bug'           b: 'Timing jitter'
c:        'Leftover data'        e: 'Duplicate coverage'
```

`c` is "Leftover data" rather than "Shared state" on purpose: "Shared state" and
"Order dependence" are near-synonyms at two words, and Rule 4 bans the pair.

## Friction Budget

The rules above make a question *fair*. This makes it *fast*. A question the
player has to read twice measures reading stamina, not judgement, and a bank of
them makes every answer expensive to give.

Gate it with `scripts/question-friction.mjs`. It measures the half of the
question `short-form-stats.mjs` ignores: the words read before an option means
anything.

| Field | Budget of the short form |
|---|---|
| `setup` | 2 sentences recommended. The words of Three Formats |
| `question` | one sentence, 10 words recommended |
| each answer | 1 to 5 words recommended. A band spread of 1 is recommended (`short-form-stats.mjs`) |

Every number is in `scripts/word-budgets.json`. The two scripts read that file
and hold no word budget of their own.

The user's criteria of 2026-12-25 (E106) gave the targets and the limits. They replace the
numbers of QUIZ-1203. The budget for the question sentence is older.
`junior-tester.ts` and `mid-tester.ts` are examples of the short form that fit them.

`explanation` is exempt and always will be. It is shown after the player answers,
so it costs no answering time, and it is where the nuance a three-word option
cannot hold now lives.

**The flag that matters most is `no setup, stem carries the scenario`.** That is
not a length complaint. It is the signature of a prose question nobody converted:
the scenario, its qualifiers and the interrogative are all still inside one
sentence, and no amount of trimming fixes the shape.

## Triage: Keep, Reword, Replace

Read the question cold, once, at the speed a player reads it. Then give it one of
three verdicts. Decide all ten for a file before editing any of them, so the
budget is spent on the questions worth saving.

**Keep** — inside budget already. Touch nothing. A question that passes is not an
invitation to improve it.

**Reword** — the scenario fits the setup budget of a format, and the answer is
still one thing at the answer length of that format. Split into `setup` plus a
one-sentence stem, then rewrite all four options. If the scenario needs its
qualifiers, or an answer needs a clause, use the standard or the scenario format.
Do not cut a fact that the answer needs.

**Replace** — overwrite the index with a new question. Any one of these is enough:

- The setup is past 60 words, and you can write no reason for the words that stay.
- Two options stay defensible at the answer length of the format. `short-form-stats.mjs` catches the
  synonym pairs it knows; a pair it does not know still ruins the question.
- The stem asks two things at once, so no single short answer is right.
- The key needs a study result that the setup does not give, and the result does not fit into the setup.
- The question practices no decision that helps on the next project.

Replace is the right call more often than it feels. A question that took effort to
write is not thereby worth keeping, and a bent rewrite is worse than a clean
replacement because it looks finished.

**Never delete an index.** Ledger references are `file#index`, so removing a
question silently re-points every reference below it at somebody else's claim.
Replacement means a new question at the *same* position. Clear the `Questions`
cell of the claim the old question keyed, and add the reference to the new one.

## Three-Shot Exemplars

Prompt every rewrite with all three. A reader finds each key from its setup. Shot 1 is
quoted from the bank.

**Shot 1 — symptom to cause.** `junior-tester.ts#3`, keys `software_testing-14`.
The cause is named in two words, and the reader diagnoses rather than recalls.

```
setup:    'Your test passes when you run it alone. In the suite it runs right
           after test_create_user, and there it fails.'
question: 'What is the most likely cause?'
a: 'Runner bug'            b: 'Timing jitter'
c: 'Leftover data'         e: 'Duplicate coverage'
```

**Shot 2 — a wrong belief against a clue.** The belief goes in the `setup`, said by a
teammate, and never inside `c`. The clue is the failure rate: this test passed 19 of
20 runs before the fix too. The options are degrees of one judgement, so none of them
can be eliminated on shape.

```
setup:    'A test failed in one of 20 runs. After a fix it passes once, and a
           teammate calls it repaired.'
question: 'What does the passing run give you?'
a: 'Certain proof'         b: 'Strong evidence'
c: 'Weak evidence'         e: 'Contrary evidence'
```

**Shot 3 — a size from the facts.** Four magnitudes on one scale. The setup gives the
numbers, and the clue is that each of the ten engineers loses the hour. A player who
misses it picks `After one year`.

```
setup:    'A fix for flaky tests takes 40 hours. Without it, each of your ten
           engineers loses one hour a week.'
question: 'When does the fix pay for itself?'
a: 'After one day'         b: 'After one week'
c: 'After one month'       e: 'After one year'
```

Each shot fixes one thing the prose form kept breaking: Shot 1 that a cause needs
two words, Shot 2 that the wrong belief belongs to a character in the setup, Shot 3
that four points on one scale beat four paraphrases of one idea.

## When to Use

- User says a quiz "feels gameable," "too easy to guess," or "like a math quiz not a self-assessment"
- You're about to write a new `RawQuestion[]` tier file, or revise an existing one
- Spot-checking reveals the correct answer is always the most detailed/hedged option

Not for: single one-off questions (just write them carefully), or files that already pass the length-stats check with a good format mix.

## The seam with `keying-a-bank-to-its-ledger`

| This skill | `keying-a-bank-to-its-ledger` |
|---|---|
| Can the answer be guessed from form? | Is the evidence reaching the player? |
| One bank's `RawQuestion` text | The whole cycle: ledger, grading, four tiers |
| Reads the claim that a question keys, and never grades a claim | Owns `ENABLED_AREAS` and the `Questions` column |
| `short-form-stats.mjs` and four more | `validate-citation-wiring.mjs` |

Short-Form Conversion above is step 5 of that skill. Two things it does not tell
you and that skill does: converting a bank straight after an L1 research pass
gives you no `folklore` claims to draw distractors from, and the gate loop moves
flags rather than clearing them — trimming an option to the word cap regularly
turns `c` into a shape outlier, so re-run after every fix instead of batching. A shape report is advice.

## The seam with `adding-a-quiz`

| This skill | `adding-a-quiz` |
|---|---|
| Can the answer be guessed from form? | Is the quiz wired end to end? |
| The `RawQuestion` text in one bank | The registry, the factory, the views, the build |
| Rewrites stems and options | Counts questions, tiers and tags; never rewords |
| `scripts/option-parallelism.mjs` and four more | `.claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` |

A bank this skill passes can still be unreachable, because nothing registered it.

## Dimensions Checklist

Each pass, pick 2-3 dimensions with the worst signal in the file. Don't try to fix everything at once: it produces shallow edits everywhere instead of real fixes anywhere.

| Dimension | Tell it produces | How to check |
|---|---|---|
| **Answer length parity** | The correct answer is conspicuously longer or more hedged | `scripts/answer-length-stats.mjs <file>`, which flags >25% deviation from the a/b/e average, relaxing to 35% when that average is under 10 words |
| **Distractor quality** | A player removes the wrong answers without thought | `references/distractor-rules.md`. For each of a, b and e, write the misconception and why it is plausible. Two or more must be credible to a player who misses the clue, and the third must still relate to the objective |
| **Lexical hedging bias** | Words like "usually/often/can/typically" cluster in correct answers; "always/never/only/completely" cluster in wrong ones | `node domain/scripts/question-rules.mjs --rule QQ005,QQ006 <file>` from the repository root. `npm run questions:lint -- <file>` runs each rule. It also reports the rate of each kind for the keys and for the wrong answers |
| **Format monotony** | Every stem is "What is X?" / "What does X mean?" | Track format per question; aim for a mix (see below), and keep pure recall well under half the file |
| **Conversational tone** | Stems read like textbook definitions, not something you'd ask a person | Rewrite stems as scenario/reaction/judgment prompts where the topic supports it |
| **Option parallelism** | One option breaks the grammatical shape the other three share: passive voice, a different connector, a colon-gloss | `scripts/option-parallelism.mjs <dir>`, which reports only a lone deviant `c`, and fails only on the colon. See Option Parallelism below |
| **Stem readability** | The stem is one long sentence carrying the scenario, its qualifiers and the question at once | `scripts/stem-stats.mjs <dir>`, which gives advice on a sentence over 25 words, 2+ commas, 2+ subordinate clauses, or an appositive. See Stem Rules below |

**Question format variety** (mix across a 10-question tier, don't force every question into a novel format):
- **Knowledge-recall**: "What is X?" (keep some, since self-assessments still need a factual floor)
- **Scenario/situational**: "You inherit a PR with zero tests and a tight deadline. What's your first move?"
- **Diagnostic/spot-the-flaw**: describe a test or approach, ask what's wrong with it
- **Trade-off/dilemma**: "You can only add one of these safeguards before ship. Which matters most here?"
- **Reaction**: "A teammate says '90% coverage means we're solid.' How do you respond?"
- **What-would-you-ask-first**: probes triage/investigation instinct rather than a fact

## Process

1. **Diagnose.** For a short-form file, run `short-form-stats.mjs` and `question-friction.mjs` (Three Formats lists the gates of each format). For a standard or scenario file, run those two and the three prose gates: `node scripts/answer-length-stats.mjs <file>` on the target file, then `node scripts/stem-stats.mjs <dir>` and `node scripts/option-parallelism.mjs <dir>` on its directory. The three measure the answers' length, the stems, and the answers' shape. A file can pass one and fail another badly, and fixing one gate is the usual way to break the next. Read 3-4 questions cold, asking: *does the form show the answer, or do I have to think about the setup?* Note which dimensions above are failing.
2. **Pick this pass's focus.** 2-3 dimensions, based on what's actually broken, not the full checklist every time.
3. **Revise.** Read the eight files of Language, Structure and Context first. Draft a new question in the order of `references/drafting-a-puzzle.md`, section 1. For each question, read its `intent` before you change a word, or write one from the old words (`references/intent-and-identity.md`). Rewrite only what the chosen dimensions require, and keep each revised question inside those rules. Keep `mmr` and `tags` and the underlying topic/difficulty intent unless they're wrong. Keep `c` as the correct slot: the schema is fixed, the *content* isn't. Answer order is shuffled before display, so slot position itself isn't a leak; length and phrasing are.
4. **Verify.** Re-run the length-stats script; confirm the flagged count dropped. Cold-read a sample again. For each question that you wrote or reworded, do two checks that no script does: cover the answers and say what the question asks (`references/structure-rules.md`, rule 5), and find in the setup each fact that the key needs (`references/context-checklist.md`). For a new question, also do the four steps of `references/drafting-a-puzzle.md`, section 8. For each question that you wrote or changed, write a rationale for each of `a`, `b` and `e` in `intent.distractors`, also for an answer that you did not change (`references/distractor-rules.md`, rule 9). Then compare the result with the intent, say for each changed question if the edit is cosmetic or material, and run `npm run check-questions -- --since main` in `domain/`. A QQ031 problem that asks for a review stays until the explanation review, so report it and do not try to fix it here. From the repository root, run `node domain/scripts/question-rules.mjs --since main`, and fix each Error.
5. **Repeat** for the next dimension set or move to the next file. Two to three passes per file is normal, since one giant pass tends to under-fix everything.
6. If a question carries an `explanation`, re-read it against the revised answers. A rewrite that changes what `c` says leaves a stale explanation behind, which is worse than none.
7. After all files in a directory are done, run this repo's standard domain check: `cd domain && npm test -- --run && npm run build && npm run lint` to confirm nothing broke the `RawQuestion` shape (`a`, `b`, `c`, `e`, `mmr`, and `tags.length >= 2`).
8. **Stop.** Report the gate counts before and after, and the dimensions you fixed. Report any question you judged unfixable inside its current shape, and why, rather than contorting it to pass a gate. **Do not open a second bank file.** The default outcome of this skill is one revised file with its gates re-run, and nothing else.

## Common Mistakes

- **Fixing length by padding the wrong answers instead of trimming c.** Padding a/b/e with filler is the lazier fix but reads as artificial ("why does this wrong answer ramble"). Prefer tightening `c` to be *precise*, not just short.
- **Asking what a study found.** No reasoning reaches a hidden result. Put the result in the setup, and ask what the player does with it.
- **Cutting the clue because the question looks easy.** An easy question with a real clue is fair. A hard question with no clue is a guess.
- **Writing a wrong answer that nobody believes.** A term from another subject or a silly action leaves the player with fewer real choices. Replace it with a mistake that a real person makes (`references/distractor-rules.md`).
- **Writing a wrong answer that is also correct.** Credible is not the same as defensible. A person who knows the subject must be able to say why each wrong answer is wrong, from the facts of the setup.
- **Cutting an answer down to a fragment.** `It improves, imperfectly` reaches the short form and means nothing alone. An answer that needs a clause gets the standard format and its words.
- **Rewriting the whole file in one pass.** Produces surface-level fixes on every dimension instead of real fixes on the 2-3 that mattered most.
- **Forgetting the schema constraint.** `c` must stay the fully-correct answer for `TieredQuestioner.answer()` scoring to keep working. Vary content and tone, never the slot roles.
- **Reaching for an em dash while rewriting.** It is the natural way to bolt a clarifying clause onto an answer, which is exactly why it ends up marking the correct one. Rewrite the sentence instead.
- **Trimming `c` into a different grammatical shape.** Cutting words to hit a length target is what produces `since the rule is checked` next to three options saying `since it <verb>`. Hit the target within the shape the others use, or leave the length flag and fix a distractor instead.
- **Fixing the answers into the stem.** Trimming `c` by moving its qualifying clause up into the stem passes the length gate and fails the stem gate. Run both before declaring a file done.
- **Testing vocabulary by accident.** A candidate who cannot parse "seam", "contract testing" or "consumer-driven" answers wrong for a reason the quiz was never meant to measure. Gloss the supporting term, keep the tested one bare.
- **Writing a near-miss answer expecting partial credit.** Nothing but `c` scores. An answer that is defensibly true punishes the candidate who picks it, so every one of `a`, `b`, `e` must be clearly wrong.
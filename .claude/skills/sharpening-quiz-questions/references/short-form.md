# Short form

Read this file before you write or convert a question with answers of one to five words.

## Short-Form Rules

In the short form, **`setup` carries the scenario, `question` is one sentence, and every answer is one to five words.** Without `format: 'short'`, the gates read a question as short form only when each answer has three words or fewer. `domain/src/software-testing-questions/junior-tester.ts` is the reference. Gate it with `scripts/short-form-stats.mjs`; the prose gates do not apply, because at three words voice, connector and length deviation stop existing.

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

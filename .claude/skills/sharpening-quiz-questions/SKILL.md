---
name: sharpening-quiz-questions
description: Use when revising or authoring multiple-choice question banks in domain/src/*_questions/*.ts (RawQuestion format: a, b, c, e are displayed, c is the only correct answer, no partial credit). Use it especially when the correct answer is guessable from length, phrasing, or tone rather than knowledge, when questions read like a textbook quiz instead of a conversational self-assessment, or when distractors are all equally easy/hard to eliminate.
---

# Sharpening Quiz Questions

## Overview

Multiple-choice question banks written in one pass tend to leak the answer through *form* rather than content: the correct answer is longer, more hedged, more complete-sounding; the "wrong" answers are uniformly implausible. A test-taker who has never seen the material can still score well by pattern-matching on style. This skill is a multi-pass revise loop that measures those tells objectively where possible, diagnoses which ones dominate a given file, and fixes only those, rather than doing a uniform rewrite that just relocates the tell somewhere else.

**On the length threshold:** deviation is a ratio, so it bites hardest where options are shortest. Against a 7.7-word average, a two-word gap is already +26% and trips a flat 25% threshold, even though no reader would notice two words across four short options. The gate therefore relaxes to 35% once the wrong-answer average drops below 10 words. Tune with `--threshold`, `--short-threshold` and `--short-cutoff` if a bank's options run consistently longer or shorter than these.

Take a flag near the boundary as a prompt to look, not a verdict. If `c` cannot be trimmed inside the shape the other options use (see Option Parallelism), leave the length alone and sharpen a distractor instead, or accept the flag. Contorting `c` to satisfy this gate is what breaks the other two.

**Confirmed baseline:** running `scripts/answer-length-stats.mjs` against this repo's own `software_testing_questions/*.ts` files showed `c` and `d` averaging 2x the word count of the wrong answers, with every question flagged. This is the default failure mode, so assume it's present until measured otherwise.

**Answer format:** a question offers exactly four answers: `a`, `b`, `c` and `e`, shuffled. `c` is the only correct one. There is no partial credit. Fields `d` and `f` are still present in the bank files but are never displayed or scored; they are pending deletion, so do not spend effort on them.

**Explanation field:** a question may also carry an optional `explanation`, one short paragraph saying why `c` is correct and why the other three are not. It is shown after the player answers, right or wrong. It is optional per question, so a bank without it behaves exactly as before. When you write or revise one, the two Hard Constraints below apply to it as they do to any other text, and keep it out of the length comparison: it is prose, not an option.

## Hard Constraints

These are not dimensions to trade off against each other. Every question must satisfy both, on every pass.

**1. No em dashes, and no colon-gloss in a lone option.** Not in a stem, not in an answer. An em dash (`—`) is a tell in itself: it is how the correct answer gets its extra explanatory clause, so it clusters in `c` and marks it. En dashes (`–`) are out too. Check with `grep -n "—\|–" <file>` and expect zero hits.

The colon is the same tell wearing a different hat, and banning only the em dash just moves the habit: `Snapshot testing: saving output and flagging later changes` sitting beside three options of the form `X testing, since it <verb>` marks itself without being read. A colon is fine when every option uses one. It is a leak when only `c` does, so `scripts/option-parallelism.mjs` checks for it directly.

**2. Explain the technical terms a candidate needs in order to understand the question.** The quiz measures judgement, not vocabulary recall. A candidate who knows the practice but not your name for it should still be able to answer.

- Gloss the term inline, in the fewest words that carry it: "a mock, a scripted stand-in object", "the build server that runs the suite on every change", "a race condition, where the result depends on which operation lands first".
- Put the gloss in the stem when the term appears there. A gloss inside `c` lengthens the correct answer and re-creates the length tell.
- **Never gloss the term the question is testing.** If the stem describes snapshot testing and asks what it is called, defining it in the stem hands over the answer. Same for "What is a test fixture?" Gloss the *supporting* terms only.
- **Do not gloss a term inside a distractor if the gloss makes it self-evidently wrong.** That converts a real distractor into a free elimination. Gloss it once in the stem, then let all four options use it bare.
- Product and tool names that carry no load (Postgres, `new Date()`) need no gloss. Terms load-bearing for the reasoning do.

## Option Parallelism

The four displayed options are read as a set, so they are compared against each other before they are understood. An option that breaks the grammatical shape the other three share is visible without being read, exactly the way a length outlier is.

This is the failure that trimming for length tends to cause. Shortening `c` to hit a word count pushes it into passive voice, a different subject, or a different connector, and trades a length tell for a shape tell:

```
a: 'Snapshot testing,       since it compares against expected output'
b: 'Parameterized testing,  since it runs the same test with different inputs'
c: 'Property-based testing, since the rule is checked against generated inputs'   <- passive, subject changed
e: 'Mutation testing,       since it modifies inputs automatically'
```

Three rules:

1. **Match the connector.** If the other options justify themselves with `since`, `c` uses `since` too. Not `so`, not a colon, not a bare phrase.
2. **Match the voice.** If the others are active, `c` is active. Passive voice in one option is almost always the scar of a length edit.
3. **Match the opening.** All four should open the same way: all bare verbs, or all `A/An <noun>`, or all full clauses. Mixing one in is the tell.

`scripts/option-parallelism.mjs` measures all three, plus the colon rule from Hard Constraint 1. Two narrowings keep it from firing on everything, and both matter:

- It flags only the **odd one out**, so three options must agree and one must not. Four different shapes are fine. Variety is not a tell; a lone deviation is.
- It flags only when the odd one out is **`c`**. A wrong answer that stands out gives nothing away, and a clean category error is often supposed to look different. Only the correct answer differing from all three wrong ones lets a candidate pick it without reading it.

Without the second narrowing the gate reports 30/40 on this repo and is useless. With it, 7/40, all real.

Pass `--all` to see deviations in `a`, `b` and `e` too. They are context, never flags.

## Stem Rules

Answer-length parity pushes every gloss, qualifier and hedge out of `c` and into the stem. Left unmeasured, the stem absorbs all of it and becomes a 40-word single sentence the candidate has to hold open in one breath. That fails a candidate for reading load, not for judgement, which is the same defect as testing vocabulary by accident.

Four rules, drawn from the ASD-STE100 style this repo uses elsewhere:

1. **Split the setup from the question.** Scenario sentences first, the interrogative last and alone. Never fold the question into the same sentence as the facts it depends on.
2. **25 words maximum per sentence.** There is no cap on sentence count, so split rather than compress. Three 12-word sentences beat one 36-word sentence.
3. **One subordinate clause per sentence, and no appositives.** `A test breaks after you rename a private helper method, one nothing outside the class calls, even though the feature behaves the same.` carries three ideas at once. Give each its own sentence.
4. **Condition before action.** "After the rename, a test breaks", not "A test breaks after the rename". The reader should never have to revise a picture already built.

A gloss required by Hard Constraint 2 still belongs in the stem. Give it its own sentence rather than bolting it onto the scenario.

## When to Use

- User says a quiz "feels gameable," "too easy to guess," or "like a math quiz not a self-assessment"
- You're about to write a new `RawQuestion[]` tier file, or revise an existing one
- Spot-checking reveals the correct answer is always the most detailed/hedged option

Not for: single one-off questions (just write them carefully), or files that already pass the length-stats check with a good format mix.

## Dimensions Checklist

Each pass, pick 2-3 dimensions with the worst signal in the file. Don't try to fix everything at once: it produces shallow edits everywhere instead of real fixes anywhere.

| Dimension | Tell it produces | How to check |
|---|---|---|
| **Answer length parity** | The correct answer is conspicuously longer or more hedged | `scripts/answer-length-stats.mjs <file>`, which flags >25% deviation from the a/b/e average, relaxing to 35% when that average is under 10 words |
| **Distractor plausibility split** | All 3 wrong answers (a, b, e) are equally silly, or equally tempting | Read each wrong answer cold: 2 should be clean category errors (obviously wrong to anyone with basic exposure); 1 should be a real misconception or half-truth someone with partial knowledge would pick |
| **Lexical hedging bias** | Words like "usually/often/can/typically" cluster in correct answers; "always/never/only/completely" cluster in wrong ones | Skim a/b/e vs c for absolute-language clustering |
| **Format monotony** | Every stem is "What is X?" / "What does X mean?" | Track format per question; aim for a mix (see below), and keep pure recall well under half the file |
| **Conversational tone** | Stems read like textbook definitions, not something you'd ask a person | Rewrite stems as scenario/reaction/judgment prompts where the topic supports it |
| **Option parallelism** | One option breaks the grammatical shape the other three share: passive voice, a different connector, a colon-gloss | `scripts/option-parallelism.mjs <dir>`, which flags only a lone deviant `c`. See Option Parallelism below |
| **Stem readability** | The stem is one long sentence carrying the scenario, its qualifiers and the question at once | `scripts/stem-stats.mjs <dir>`, which flags a sentence over 25 words, 2+ commas, or 3+ subordinate clauses. See Stem Rules below |

**Question format variety** (mix across a 10-question tier, don't force every question into a novel format):
- **Knowledge-recall**: "What is X?" (keep some, since self-assessments still need a factual floor)
- **Scenario/situational**: "You inherit a PR with zero tests and a tight deadline. What's your first move?"
- **Diagnostic/spot-the-flaw**: describe a test or approach, ask what's wrong with it
- **Trade-off/dilemma**: "You can only add one of these safeguards before ship. Which matters most here?"
- **Reaction**: "A teammate says '90% coverage means we're solid.' How do you respond?"
- **What-would-you-ask-first**: probes triage/investigation instinct rather than a fact

## Process

1. **Diagnose.** Run all three gates: `node scripts/answer-length-stats.mjs <file>` on the target file, then `node scripts/stem-stats.mjs <dir>` and `node scripts/option-parallelism.mjs <dir>` on its directory. They measure the answers' length, the stems, and the answers' shape. A file can pass one and fail another badly, and fixing one gate is the usual way to break the next. Read 3-4 questions cold, asking: *could I guess the answer without knowing the material?* Note which dimensions above are failing.
2. **Pick this pass's focus.** 2-3 dimensions, based on what's actually broken, not the full checklist every time.
3. **Revise.** Rewrite only what the chosen dimensions require. Keep `mmr` and `tags` and the underlying topic/difficulty intent unless they're wrong. Keep `c` as the correct slot: the schema is fixed, the *content* isn't. Answer order is shuffled before display, so slot position itself isn't a leak; length and phrasing are.
4. **Verify.** Re-run the length-stats script; confirm the flagged count dropped. Cold-read a sample again.
5. **Repeat** for the next dimension set or move to the next file. Two to three passes per file is normal, since one giant pass tends to under-fix everything.
6. If a question carries an `explanation`, re-read it against the revised answers. A rewrite that changes what `c` says leaves a stale explanation behind, which is worse than none.
7. After all files in a directory are done, run this repo's standard domain check: `cd domain && npm test -- --run && npm run build && npm run lint` to confirm nothing broke the `RawQuestion` shape (still needs `a`, `b`, `c`, `e`, `mmr`, and `tags.length >= 2`; `d` and `f` are optional).

## Common Mistakes

- **Fixing length by padding the wrong answers instead of trimming c.** Padding a/b/e with filler is the lazier fix but reads as artificial ("why does this wrong answer ramble"). Prefer tightening `c` to be *precise*, not just short.
- **Making every wrong answer equally plausible.** A self-assessment still needs an answer a knowledgeable person eliminates instantly. Total ambiguity across all 4 options isn't "hard," it's just noisy.
- **Rewriting the whole file in one pass.** Produces surface-level fixes on every dimension instead of real fixes on the 2-3 that mattered most.
- **Forgetting the schema constraint.** `c` must stay the fully-correct answer for `TieredQuestioner.answer()` scoring to keep working. Vary content and tone, never the slot roles.
- **Reaching for an em dash while rewriting.** It is the natural way to bolt a clarifying clause onto an answer, which is exactly why it ends up marking the correct one. Rewrite the sentence instead.
- **Trimming `c` into a different grammatical shape.** Cutting words to hit a length target is what produces `since the rule is checked` next to three options saying `since it <verb>`. Hit the target within the shape the others use, or leave the length flag and fix a distractor instead.
- **Fixing the answers into the stem.** Trimming `c` by moving its qualifying clause up into the stem passes the length gate and fails the stem gate. Run both before declaring a file done.
- **Testing vocabulary by accident.** A candidate who cannot parse "seam", "contract testing" or "consumer-driven" answers wrong for a reason the quiz was never meant to measure. Gloss the supporting term, keep the tested one bare.
- **Writing a near-miss answer expecting partial credit.** Nothing but `c` scores. An answer that is defensibly true punishes the candidate who picks it, so every one of `a`, `b`, `e` must be clearly wrong.
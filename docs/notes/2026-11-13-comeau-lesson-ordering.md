# Lesson ordering against Josh Comeau's SVG introduction

Source: https://www.joshwcomeau.com/svg/friendly-introduction-to-svg/
Lesson: `how-much-format-moves-a-model` (`domain/src/lessons/prompting.ts:797`)
Step order: `frontend/src/features/lessons/lesson-steps.ts:7`

## What Comeau does

1. **The payoff comes first.** The article opens with a montage of finished work. The reader sees why the topic matters before any fact.
2. **The familiar comes before the new.** He starts with `<img src="x.svg">`, which the reader knows. Then he shows one surprise: SVG inline in HTML.
3. **The demo comes before the name.** Each concept starts as a live example. The explanation follows the example. The term comes last.
4. **One idea per section, from small to large.** The shapes go line, rect, circle, ellipse, polygon. Each shape adds one attribute to the previous shape.
5. **The pain comes before the tool.** He shows the bad way first (recompute every coordinate in JavaScript). Then `viewBox` arrives as the relief.
6. **Tangents go into asides.** "Presentational attributes" and "An infinite field" sit in boxes. The main line does not stop for them.
7. **Each fact appears once.** No section repeats an earlier section. No summary table restates the article.
8. **The end names the gap.** The last aside says that `<path>` is not covered and links to it.

## What the lesson does now

The ten steps are: idea, show (table), gap guesser, why (five paragraphs and a true-or-false check), evidence badges, myth, apply, ship it, boss fight, sources.

1. **The answer comes before the question.** Step 2 is a table of all five findings. The reader has the conclusion before any finding is explained.
2. **The prediction comes after the answer.** The gap guesser asks for 76 and 40 on step 3. The table on step 2 already showed both numbers. A guess after the reveal teaches nothing.
3. **Each fact appears three times.** The table, the why paragraphs and the apply steps say the same five things. Comeau says each thing once.
4. **The checks come in a batch.** The true-or-false check runs after all five paragraphs. Comeau puts the demo next to the idea it tests.
5. **The myth is far from its question.** "Is there a best format?" is why paragraph 4. The myth that answers it is three steps later.
6. **The hook is never paid off.** The idea step opens on a Markdown conversion. The ship-it game asks the same question, but eight steps later, and the reader does not connect the two.
7. **The order is by size, not by build.** The why paragraphs go 76 points, trailing space, whole format, best format, bigger model. The reader's own case (a Markdown conversion) is third.

## Proposed order for this lesson

Each step holds one finding with its own check, in the order that the reader's question grows.

1. **Hook.** Pose the ship-it scenario and do not answer it: "A teammate wants to convert every prompt to Markdown. Hold your answer."
2. **Predict.** Gap guesser: how far can a format change move a model? No numbers are on screen yet.
3. **Your case.** Markdown, JSON or YAML for the same content moved GPT-3.5-turbo by up to 40 percent. One true-or-false item.
4. **How small?** A trailing space flipped an answer. One true-or-false item.
5. **How large?** Up to 76 points, near the worst case. Reveal the guess from step 2 against it.
6. **Is there a best format?** The 2026 study, with the myth on the same step.
7. **Does a bigger model fix it?** No, and one "Partly" item.
8. **Recap.** The current table, now as a summary, with the evidence badges on its rows.
9. **Back to the hook.** The ship-it game, answered with what the reader now knows. This replaces the apply list.
10. **Boss fight, gap and sources.** Keep the current "not covered" link, as Comeau does with `<path>`.

## What this costs

`lessonSteps` builds one fixed order for all 61 lessons. The proposed order needs a step per finding, so the lesson data needs a list of findings, each with its paragraph, its check item and its badge. That is a schema change in `domain/src/lessons/` and a renderer change in `LessonPage.vue`.

A cheaper first pass changes only `lesson-steps.ts`:

- Move `gapGuesser` before `show`.
- Move `myth` directly after `why`.

These two moves fix problems 1, 2 and 5 above for every lesson, with no data change. Problem 6 needs `ShipItGame.vue` to show its scenario on the first step and its options near the end. Problems 3, 4 and 7 need the schema change.

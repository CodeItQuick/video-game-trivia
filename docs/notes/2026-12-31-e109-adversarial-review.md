# Adversarial review of E109

Reviewed on 2026-12-31: QUIZ-1407 to QUIZ-1420, on the branch `quiz-1421-next-lessons-note`. The range is
`a0586d61..e1e709f1`. Nine fresh agents looked for defects, each in one part, on medium effort. Seven other
fresh agents then tried to refute their 17 claims.

16 claims stand and one was refuted. There is no blocker, and one finding is major. 15 are fixed on
`e109-review-fixes`, and one is kept as it is.

The checks after the fixes: domain tests 1663 of 1663, server 680 of 680, frontend 2070 of 2070, the builds pass
and the linters give 0 errors. The browser tests of the lessons and the contrast pass, 14 of 14, against the built
app on another port, because port 3000 was in use. The rest of `npm run e2e` did not run.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `server/src/learning-routes.js`, `app.js` | Six lessons went from 9, 10 or 11 pages to 5, and a saved step is only a number. A player who was partway through an old one came back to the wrong screen. From step 5, the lesson counted as complete without being played | Fixed in `8813ed0e`: they start at the bet |
| minor | `StopTheRunToy.vue` | A press that slid off "Stop" set the step for a later stop with Enter | Fixed in `16ff605f` |
| minor | `StopTheRunToy.vue` | Holding Space moved the stop to a later step | Fixed in `16ff605f` |
| minor | `StopTheRunToy.vue` | Going Back in the middle of a run starts that run again | Kept. The code and its test do this on purpose, and it costs at most 17 seconds |
| minor | `FindTheTargetToy.vue` | A click on the field took the focus off the marker, so the arrow keys did nothing | Fixed in `65d3e374` |
| minor | `FindTheTargetToy.vue` | Alt, Ctrl or Cmd with an arrow moved the marker in place of the browser's shortcut | Fixed in `65d3e374` |
| minor | `MoveTheLensToy.vue` | "Show me the answer" could leave seven looks in a toy that allows five | Fixed in `6a526f94` |
| minor | `MoveTheLensToy.vue` | At widths near 740 px, the glass covered part of "You looked here" | Fixed in `6a526f94` |
| minor | `DrawYourGuessToy.vue` | On a phone, the stopwatch caption covered part of a guess of 20% or 25% slower | Fixed in `eb4ebc06` |
| minor | `ShieldToy.vue` | On a phone, "Show me the answer" scrolled the verdict off the screen | Fixed in `203ee839` |
| minor | `ShieldToy.vue` | A double-click skipped the second result, and holding Enter ran through the whole toy | Fixed in `203ee839` |
| minor | `DecideScreen.vue` | A screen reader did not say the result of the right call | Fixed in `32093666` |
| minor | `lesson-page.test.ts` | No test covered a kept bet, or a browser that keeps none | Added in `10f997ef` |
| minor | `lesson-check.ts` | A lesson with half of the new fields crashed the check in place of being reported | Fixed in `5212bbbf` |
| minor | `lesson-check.ts` | A toy with no bet passed the check | Fixed in `5212bbbf` |
| minor | `validate-objectives.mjs` | A mapping that names a played lesson crashed the script | Fixed in `5212bbbf` |

Refuted: the check accepts the pages of a played lesson in any order. No ticket asks for a fixed order, and all
seven lessons have the right one.

## Limits

- The hunters and the refuters use the same model as the author, and nobody reviewed the fixes.
- Most parts were larger than the 150 lines of the skill. A toy with its tests is up to 1,100 lines.
- Mutation tests did not run.
- An old link or an open tab with `&step=5` in its address still opens the last screen of a lesson.
- Not reviewed here: the words of the lessons, the documents and the compiled output.

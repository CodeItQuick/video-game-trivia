# Adversarial review of E115

Reviewed on 2027-01-01: QUIZ-1486 to QUIZ-1514, on the branch `e115-rest-of-prompting`, commit `6928081d`. Three fresh agents looked for defects, one for two
or three toys each, and one of them compared the 29 bosses with their stories. No agent tried to refute the findings. The author checked each one
in the code instead, which is weaker.

There is no blocker. The user hasn't played the lessons yet.

The checks: domain tests, server tests and frontend tests all pass, the builds pass, and the linters give 0 errors. Of the browser files, the ones for phone toys and
large fonts ran, 23 of 23. They ran as a copy against another port, because port 3000 was taken.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `stop-the-run.ts` | In `how-many-examples` a late stop said "It went on falling." right after the score had gone up | Fixed |
| minor | `stop-the-run.ts` | In `feedback-topics-and-stale-requirements` a stop at message 1 said "Your correction still held.", before there was one | Fixed |
| minor | `stop-the-run.ts` | In `wording-and-structure-that-help` versions 5 and 6 had lost "oldest first", and version 3 had lost the hours, while the verdict said that everything was there | Fixed |
| minor | `pull-a-page.ts` | In `when-a-persona-hurts` the bot still said "See you soon!" with that instruction pulled out | Fixed |
| minor | `shield.ts` | Two labels touched the dashed line of the gate | Fixed, both are shorter |
| minor | `temperature.ts` | In `what-examples-teach` a row name broke over two lines on a computer | Fixed |
| minor | `temperature.ts` | In two lessons the slider moved after a run at 320 px | Fixed |
| minor | `temperature.ts` | The table keeps four runs and the dial has five stops, so the first run can drop out. Older than this epic | Filed as QUIZ-1517 |
| minor | Tests of two toys | Bar heights, slider steps, the lines under the headline and the drawing in words had no test | Tests added |

## Left as it is

- A player who draws the exact answer reads "That's close." It's true, and the older lessons with this toy say it too.
- "Show me the answer" on an untouched slider says "You drew 55%." An earlier story asks for that.
- In `asking-a-modern-model-to-reason` two row names still break over two lines on a computer, as in the older lesson about roles.

## Limits

- No mutation tests ran.
- Nobody played a whole boss fight or pressed the wrong calls in Decide on a screen.
- Not reviewed here: the lessons themselves, which a fresh agent compared with the research before, and the built output, the snapshots and the documents.

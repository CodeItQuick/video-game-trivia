# Adversarial review of E110

Reviewed on 2026-12-31: QUIZ-1427 to QUIZ-1432, on the branch `lesson-formats-mockup`. The range is
`08225c1b..59646318`, and the last four parts were read at `1d661495`, after the first fixes. Ten fresh agents
looked for defects, each in one part. An eleventh did the interface review. A last fresh agent tried to refute
the three claims that no test or script had settled.

There is no blocker, and one finding is major. Everything that stands is fixed, filed, or waits for the user.

The checks after the fixes: domain tests 1676 of 1676, server 680 of 680, the domain build passes, and the linters
give 0 errors. The browser tests of the lessons and the contrast pass, 15 of 15, on other ports. In the frontend
2160 of 2162 pass. The two that fail, and two type errors, are in files that this epic didn't change, and they
fail without it too. CI passes them, and the packages installed here are older than `package.json` asks for.

## Findings that stand

| Severity | Place | Finding | Result |
|---|---|---|---|
| major | `boss/fight.ts` | A last hit bigger than what the belief had left won the fight, and the screen said "It won't go down before the last question." | Fixed in `89164c9b` |
| minor | `ForceMarks.vue`, `FightEnd.vue`, `BeliefFight.vue` | In high contrast mode the marks of a hit were gone, the heading covered the belief, its strike was gone, and the tail was a black square | Fixed in `912877f3` and `14dfa85d` |
| minor | `BeliefFight.vue` | On a wide screen the tail of a short line pointed beside the face. The mockup does this too | Fixed in `2c6f1896` |
| minor | `agent-specs-questions/junior.ts` | The new order of the options made "the tests in the last answer" point at the right answer | Fixed in `1d661495` |
| minor | `fight.test.ts`, `belief-fight.test.ts`, `lesson-page.test.ts` | Nine gaps. No test noticed when a way out, the boss's moves or the scroll to the top broke | Tests added in `5a67896f`. 18 deliberate breaks each fail one now |
| minor | `LessonPage.vue` | A note that links to a lesson of another subject doesn't name it. Older than this epic | QUIZ-1434 |

## For the user to decide

- After a hit the focus goes to `Next round`, as QUIZ-1428 asks. That button is often below the screen, so a player
  with a keyboard can skip the explanation unread. The other choice is the heading of the result.
- The boss breathes as long as a question is open, as the design asks. WCAG 2.2.2 wants a way to stop motion that
  runs for more than 5 seconds. Reduced motion stops it. The other choice is to stop after two breaths.

## Limits

- The agents use the same model as the author, and no agent reviewed the fixes as a whole.
- Three agents read 300 to 480 lines each, in parts, where the skill asks for 150.
- Mutation tests can't start in the domain (QUIZ-1435).
- Nobody tried a real screen reader, a real phone, Firefox or Safari.
- `npm run e2e` didn't run as a whole, because port 3000 was in use.
- Not reviewed here: the words of the lessons, the documents and the compiled output.

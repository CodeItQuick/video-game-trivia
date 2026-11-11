  # Lesson UX audit

Date: 2026-11-11. Scope: `frontend/src/features/lessons/` and the links into it. Method: Krug and Nielsen heuristics, with a walk through `?lessons=prompting` and `same-request-different-words` in the browser.

## Score: 4/10

The Quick Diagnostic fails five rows: the main action, navigation, system status, error messages, and labels. No task is blocked, so the score sits in the 3-5 band. The content and the games are good. The problems are in the frame around them: the steps, the end of a lesson, and the list.

## Issues, worst first

| # | Sev | Where | Problem | Fix |
|---|-----|-------|---------|-----|
| 1 | 3 | `LessonPage.vue:276-280` | Each step is a full page load (`<a href="?step=n">`). A learner who goes Back loses the game score, the truth-check picks, and the boss fight. Each step also fetches the lesson again and flashes "Loading the lesson…". | Keep the step in component state. Update the URL with `history.pushState` and listen for `popstate`. One fetch for each lesson. |
| 2 | 3 | Last step | The lesson ends on a list of sources and a bare "15 questions". No primary action follows. The learner must choose between "Back to the lessons" and "Back to the track". | Put the boss fight or the close last. Then give one primary button: "Next lesson: <title>". Put the sources behind a `<details>` or a link on the close step. |
| 3 | 3 | `LessonPage.vue:279` | "Next →" is the primary button while a game is not finished. The learner can skip a game by accident, and the game state is gone (issue 1). | Keep Next, but style it as secondary until the game on the step finishes. Do not block it. |
| 4 | 2 | `LessonPage.vue:166` | "Step 2 of 11" gives no names. The learner cannot see what is ahead or jump to a step. Only the last step links out of the lesson. | Show a row of step dots or a short list with the titles from `lessonSteps()`. Add "All lessons" near the title on every step. |
| 5 | 2 | `LessonList.vue` | The list has no "done" mark. With 61 lessons, the learner must remember what they read. | Store finished lesson ids in `localStorage` at the last step. Show a check on the card and "3 of 12 read" under each group heading. |
| 6 | 2 | `LessonList.vue:59` | The heading says "Lessons" with no area name. The lesson page has no breadcrumb back to its group. This fails the Trunk Test. | Use "Prompting lessons" as the heading. Add "Prompting › Prompt Format & Wording" above the lesson title. |
| 7 | 2 | Card and last step | "17 questions" does not say what the questions are or how to start them. | Write "Practice: 17 quiz questions" and link it to the branch quiz, or delete it. |
| 8 | 2 | `LessonGame.vue`, `TruthCheckView.vue`, `DetectiveCase.vue` | Only the boss fight has a retry. The other games lock after one pick. | Add "Play again" to the end state of each game. |
| 9 | 1 | `LessonGame.vue:371` | "Gap: 4 points." The learner does not know what the points measure. | Use the unit: "The gap was 4 points of accuracy." |
| 10 | 1 | Sources step, `EvidenceBadges.vue` | Grade words such as "moderate" and "contested" have no key. | Add one line, or a tooltip that also opens on tap: "moderate: some good studies agree." |
| 11 | 1 | Error banners | "Failed to load the lesson." gives no reason or next step beyond the button. | "Could not reach the server. Check your connection, then try again." |
| 12 | 1 | `TruthCheckView.vue:643` | The True/False/Partly buttons are about 28 px tall. | Use `py-2` or a 44 px minimum on touch screens. |
| 13 | 1 | `DetectiveCase.vue:703` | "Tap to open" shows on desktop too. | "Open clue". |

## What to do first

1. Issue 1. It is the cause of most of the frustration, and it also fixes the loading flash.
2. Issue 2 and issue 5 together. "Next lesson" and a done mark turn the list into a course.
3. Issues 4 and 6. They answer "where am I" on every step.

After these three, the expected score is 8/10. Issues 7 to 13 take it to 10/10.

## Not checked

- No test with real users. This is a heuristic review only.
- Mobile width was not checked in the browser. Issue 12 comes from the code.
- Screen-reader behavior was read from the code, not tested.

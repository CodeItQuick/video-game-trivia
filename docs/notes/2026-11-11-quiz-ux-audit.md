# Quiz UX audit

Date: 2026-11-11. Scope: the quiz flow from the track page to the results. Files: `features/role-track/RoleTrack.vue`, `components/TopicPicker.vue`, `features/gameplay/GamePlay.vue`, `features/game-over/`, `quizzes/<topic>/GameOver.vue` and `quizzes/<topic>/Statistics.vue`. Method: Krug and Nielsen heuristics, and one Prompting branch sitting in the browser on `?track=ai-assisted-developer`. The companion audit for lessons is `2026-11-11-lesson-ux-audit.md`.

## Score: 4/10

The Quick Diagnostic fails six rows: page identity, the main action, system status, back and exit, labels, and "huh?". No task is blocked, so the score sits in the 3-5 band. The question screen is clean and fast, about 360 ms from a click to the next question. The problems are on the results screen and in the words that the app uses for its numbers.

## Issues, worst first

| # | Sev | Where | Problem | Fix |
|---|-----|-------|---------|-----|
| 1 | 3 | `quizzes/<topic>/GameOver.vue` | The results screen does not say how many answers were right. It shows "Your Final MMR: 1250" and "Aspiring Prompt Writer" in red. The player got 2 of 10, and that number is only inside the statistics dialog. | Lead with "2 of 10 right". Put the rank and the branch progress under it. |
| 2 | 3 | Results and statistics | One sitting shows three different MMR numbers: "Final MMR 1250", "Total MMR Change -750" and "Worth on this branch -1700". The track card shows a fourth, "progress / threshold". "MMR" is a game term that most players do not know. | Show one number for the branch: "Branch progress: 0 / 3000". Remove the others from the player view, or name each one for what it measures. |
| 3 | 3 | `GamePage.vue` | A sitting has no exit, and the URL does not change. A refresh loses the sitting. The browser Back button leaves the track. | Add "Quit" with a short note that the answers so far count. Put the session id in the URL so that a refresh can resume. **Quit shipped in QUIZ-625. Resume on refresh is open.** |
| 4 | 2 | `quizzes/<topic>/Statistics.vue` | "Questions Answered: 2/10" shows the right answers, not the answered questions. | "Right answers: 2 of 10". |
| 5 | 2 | Statistics | "Your Strongest Topics" and "Areas for Improvement" list the same three topics. A topic at 0% shows as a strong topic. | Show strongest topics only above 50%. Show the same topic in one list only. Hide both lists when the sitting has fewer than 2 questions for each topic. **Fixed in QUIZ-626: above 50% is strong, 50% or below is weak, and the 2-question minimum already existed.** |
| 6 | 2 | Statistics, results, track | Rank names mean three things. "Junior Prompt Writer" is a difficulty level in the statistics, a result in `GameOver.vue`, and a rung on the track card with a different scale. | Use "Easy, Medium, Hard, Expert" for difficulty. Keep the rank names for the branch rung only. **Fixed in QUIZ-627.** |
| 7 | 2 | Whole flow | One thing has five names: "test", "branch", "quiz", "assessment" and "sitting". The button "Start another assessment" goes back to the track, not to a new quiz. | Pick "quiz". Rename the button "Back to the track", and add "Play this branch again". **Fixed in QUIZ-628.** |
| 8 | 2 | Results | The results lead nowhere specific. The lesson links are inside each answer in the review dialog only. | Add "Read the lessons for your weakest topic" below the score, with a link to that lesson group. **Fixed in QUIZ-629.** |
| 9 | 2 | `GamePlay.vue` | The question screen does not name the quiz or the topic. A player who comes back to the tab does not know what they are playing. | Show "Prompting · Question 3 of 10" in the progress bar row. **Fixed in QUIZ-630.** |
| 10 | 2 | `TopicPicker.vue` | The chips are about 22 px tall with 0.72rem text. The reason for a struck-out chip is in a `title`, so it shows on hover only. | Use a 44 px minimum on touch screens. Show the reason as a line of text under the chips. **Fixed in QUIZ-631.** |
| 11 | 2 | `features/game-over/Statistics.vue` | The statistics dialog is dark navy with cyan headings and emoji. The rest of the app is light. It reads as another product. | Use the app tokens (`bg-surface`, `text-text-primary`, `text-sage`) and drop the emoji from the headings. **Fixed in QUIZ-632.** |
| 12 | 1 | `quizzes/<topic>/GameOver.vue` | "answering 10 questions!" is hard-coded in each quiz. Today every count matches the registry, but a change to `totalQuestions` will not update the text. | Use `totalQuestions` from the quiz definition. |
| 13 | 1 | `TagMasteryMap.vue` | "0 of 6 topics not asked yet." makes the reader decode a negative. | "You saw all 6 topics." or "2 of 6 topics not seen yet." |
| 14 | 1 | `GamePlay.vue:269` | "Failed to submit answer. Please try again." gives no reason. | "Could not reach the server. Pick your answer again." |

Not an issue: the quiz gives no feedback after each answer. `GamePlay.vue:263` records that this is a decision, and the review dialog covers it.

## What to do first

1. Issues 1, 2 and 4. They are one change to the results screen and the statistics labels, and they remove most of the confusion.
2. Issues 7 and 8. They give the results screen a next step.
3. Issue 3. A quit button is small. Resume on refresh is larger and can wait.

After these, the expected score is 8/10. Issues 9 to 14 take it to 10/10.

## Other findings

- The 25 `quizzes/<topic>/Statistics.vue` files are copies of one file with different difficulty labels. A fix for issues 4, 5 and 11 must touch all 25, or first move the labels into the quiz registry.

## Not checked

- No test with real users. This is a heuristic review only.
- One quiz only: Prompting. The Likert quizzes (work style, MBTI, leadership) have their own results screens, and I did not play them.
- Phone width and screen readers were not tested.

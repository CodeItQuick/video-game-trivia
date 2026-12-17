# Prompting lessons: UX skill passes

Nine read-only passes on 2026-11-12, one subagent per skill, over `?lessons=prompting` and the step pages of `?lesson=how-much-format-moves-a-model`. E48 in `docs/backlog/` files the merged findings. Each pass got the brief below.


---

## Brief for every UX skill pass on the Prompting lessons

Repo: C:\Users\evano\WebstormProjects\trivia-dota-2 (Vue 3 + Tailwind v4 frontend, Fastify server, no router: screens are query params).
This is an HR quiz and lesson app for developer skill evaluation.

## Pages under review

- Lesson list: http://localhost:5173/?lessons=prompting  -> frontend/src/features/lessons/LessonList.vue (uses components/SimpleCard.vue)
- One lesson, as step pages: http://localhost:5173/?lesson=how-much-format-moves-a-model&step=N (N = 1..10)
  -> frontend/src/features/lessons/LessonPage.vue, lesson-steps.ts, lesson-types.ts, and the game components in the same folder:
  LessonGame.vue, GapGuesser.vue, TruthCheckView.vue, EvidenceBadges.vue, DetectiveCase.vue, ShipItGame.vue, BossFight.vue, graphics/*.vue
- Shared styles: frontend/src/ (look for the CSS / Tailwind theme file that defines `sage`, `rose`, `border-control`, `error-banner`).

Data: the server runs on http://localhost:3000. `curl "http://localhost:3000/api/lessons?area=prompting&player_id=x"` gives the list,
`curl "http://localhost:3000/api/lessons/how-much-format-moves-a-model?player_id=x"` gives one lesson. Other lessons in the list carry other games; check two or three.
The dev server on 5173 is running. If you have a browser tool, use it; otherwise read the source and the API JSON.

## Already seen (do not re-report as new; add to it if your skill says more)

- The list h1 says "Lessons", not which branch ("Prompting"). The only way back is a link at the very bottom of 34 cards in 6 groups.
- The list has no "continue here" or progress summary; status shows only per card.
- Some card openings refer to a previous lesson ("The last three lessons measured..."), which reads oddly on a card.
- Only the card title is a link, not the card.
- A lesson step has no link back to the list or the track until the last step. Each step is a full page load (`<a href>`), and step 4 showed "Loading the lesson…" with a blank page while it loaded.
- The step counter is "STEP 1 OF 10" text only: no step names, no progress bar.

## Rules for your pass

- Do NOT edit any file in the repo. Read only. Do not commit.
- Load your skill with the Skill tool first and apply it to these two pages only.
- Report only findings that your skill is responsible for. Skip anything that belongs to a different pass (flow, hierarchy, layout, writing, type, color, accessibility, polish, motion).
- Each finding must cite evidence: file:line, a URL + step, or a measured value (contrast ratio, px size, word count).

## Output

Write your findings to this folder as `ux-pass-<skill>.md`, then return the same list as your final message, under 500 words. Per finding:

- **Title** (imperative, under 10 words)
- **Where:** page + file:line
- **Problem and cost to the learner:** one or two sentences
- **Fix:** one or two sentences
- **Severity:** high / medium / low
- **Check:** one testable acceptance criterion

Rank most severe first. At most 8 findings. If your skill finds nothing worth a ticket, say so.

---

## UX pass: ux-heuristics (flow and navigation)

Score: 5/10. Failed diagnostic rows: system status, back and undo, and one "huh?" moment per game step. Source read and API checked. No browser session.

1. **Stop the step button from skipping a game**
   - **Where:** step pages with a game (format lesson steps 3, 8, 9). LessonPage.vue:219, GapGuesser.vue:82, BossFight.vue:225
   - **Problem and cost to the learner:** Each game step has two forward controls. The solid "Next →" button leaves the page. The small "Next round" link continues the game. The learner presses the strong button and skips the rest of the game and its finding.
   - **Fix:** Until the game is finished, hide the step "Next →" or give it a different label, for example "Skip the game".
   - **Severity:** high
   - **Check:** On step 3 before the last round, only one control says "Next".

2. **Keep game progress across Back and Next**
   - **Where:** LessonPage.vue:217-219 (`<a href>`), BossFight.vue:151-154, LessonGame.vue:306-309
   - **Problem and cost to the learner:** Game state lives in component refs. A step change is a full page load. If the learner goes back one step to reread and then returns, the boss fight starts again with 3 hearts.
   - **Fix:** Switch steps on the client and keep the game state, or store it per lesson.
   - **Severity:** medium
   - **Check:** Answer 2 boss questions, press Back, press Next. The bar still shows 2 hits.

3. **Mark the lesson complete after the boss fight**
   - **Where:** LessonPage.vue:47, lesson-steps.ts:19
   - **Problem and cost to the learner:** Completion is recorded only when the Sources step loads. A learner who finishes the boss fight and leaves sees "Started" on the card forever.
   - **Fix:** Record completion on the close step, or when the boss fight ends.
   - **Severity:** medium
   - **Check:** Load step 9 of 10 and leave. The list card shows "✓ Completed".

4. **Resume a started lesson at its last step**
   - **Where:** LessonList.vue:119, LessonPage.vue:66
   - **Problem and cost to the learner:** The card link has no step, and the progress write sends only `completed`. A "Started" lesson always reopens at step 1, so the learner must remember the step and click through.
   - **Fix:** Store the last step with the progress and link the card to it.
   - **Severity:** medium
   - **Check:** Leave a lesson on step 6. The card link opens step 6.

5. **End the branch instead of looping to lesson 1**
   - **Where:** last step of `what-makes-someone-good-at-prompting`. The API returns `nextLesson: how-much-format-moves-a-model`. LessonPage.vue:221-225
   - **Problem and cost to the learner:** The last of 35 lessons offers "Next lesson" back to the first. The learner gets no sign that the branch is finished.
   - **Fix:** On the last lesson in list order, make "Back to the track" the primary action and say that the branch is finished.
   - **Severity:** medium
   - **Check:** The last step of lesson 35 shows no "Next lesson" link.

6. **Keep the boss-fight "Read that lesson" link inside the flow**
   - **Where:** LessonPage.vue:176, close step of the format lesson
   - **Problem and cost to the learner:** The link leaves before the Sources step. Because of finding 3, the current lesson then never completes. For this lesson, the link also goes to the same target as "Next lesson".
   - **Fix:** Move the pointer to the last step, or remove it when it equals `nextLesson`.
   - **Severity:** low
   - **Check:** The close step has no link that leaves the lesson.

7. **Give dead-end states a way back to the list**
   - **Where:** LessonPage.vue:94-102
   - **Problem and cost to the learner:** "Lesson not found" sends the learner to `/`, not to the lesson list. The load error has only "Try again" and no exit.
   - **Fix:** Add "Back to the lessons" to both states.
   - **Severity:** low
   - **Check:** `?lesson=nope` shows a link to `?lessons=<area>` or to the track.

---

## UX pass: sleak (hierarchy and primary action)

Measured at 375x812 in the running app, lesson `how-much-format-moves-a-model`.

## 1. Give each game step one filled button

- **Where:** step pages 3, 4, 8, 9. LessonPage.vue:219, GapGuesser.vue:28 and :38, LessonGame.vue:317, BossFight.vue:37 and :55, TruthCheckView.vue:26, ShipItGame.vue:10.
- **Problem and cost to the learner:** Step 3 shows two filled sage buttons, "Lock it in" and page "Next →". After a pick, the in-game advance ("Next round", "Next question", "Try again") is a text link, and the page "Next →" stays the strongest control. The learner is pulled out of the game before it ends.
- **Fix:** While the game on a step is unfinished, render page "Next →" as the outline style of "← Back". Give the in-game advance the filled `bg-sage` style. Promote page "Next →" when the game emits that it finished.
- **Severity:** high
- **Check:** On steps 3, 8 and 9, at every game state, exactly one `bg-sage` filled control is visible.

## 2. Give the list one primary action

- **Where:** `?lessons=prompting`. LessonList.vue:87-97.
- **Problem and cost to the learner:** 35 card titles carry the same accent (16px, 600, rgb(74,124,107), underlined). No element says where to start, so the learner must scan 7127px of page. This adds to the known "no continue here" item.
- **Fix:** Put one filled button under the h1: "Continue: <title>" for the first started or unread lesson, or "Start: <first title>". Make card titles text color, not accent.
- **Severity:** high
- **Check:** The list page has exactly one `bg-sage` element, above the first group.

## 3. Make the card title outrank the card body

- **Where:** list cards. LessonList.vue:97-98, :105.
- **Problem and cost to the learner:** The title and the opening are both 16px. Only weight and color separate them. A completed card has the same weight as an unread card, so read and unread do not separate at a glance.
- **Fix:** Set the title to `text-lg` and the opening to `text-sm` in the muted text color. Mute the whole completed card.
- **Severity:** medium
- **Check:** Computed title font size is at least 18px and larger than the opening font size.

## 4. Lead the last step with the finish

- **Where:** step 10. LessonPage.vue:182-225.
- **Problem and cost to the learner:** The step opens with six source claims. "Next lesson" starts at 1739px, under three accent links of equal weight ("Back to the lessons", "Back to the track", and "← Back"). The end of the lesson has no focal point.
- **Fix:** Open step 10 with one line that marks the lesson complete and the "Next lesson" button. Put the sources under it. Show the two back links in text color.
- **Severity:** medium
- **Check:** At 375x812, the top of `.lesson-next-lesson` is above 812px.

## 5. Make the step heading the focal heading

- **Where:** every step. LessonPage.vue:105-108, :111.
- **Problem and cost to the learner:** The lesson title (24px) repeats as the top element on all ten steps, and it wraps to two lines on mobile. The step heading (20px) sits 195px down. The largest text on each page tells the learner nothing new.
- **Fix:** Show the lesson title as a small context line next to the step counter. Give the step heading the largest size. Keep one `h1` for screen readers.
- **Severity:** medium
- **Check:** On every step, the step heading font size is larger than the lesson title font size.

## 6. Put the Boss Fight heading inside its frame

- **Where:** step 9. LessonPage.vue:171 against LessonGame.vue:292, GapGuesser.vue:3, ShipItGame.vue:3.
- **Problem and cost to the learner:** Every other game puts its h2 inside its bordered box. The Boss Fight puts it outside, so the boxed game reads as a different kind of element.
- **Fix:** Move the heading into `BossFight.vue`, inside the border.
- **Severity:** low
- **Check:** On every game step, the h2 is a descendant of the bordered game element.

---

## UX pass: better-layout

I measured the pages in the browser at 375x812 and 1280x900 with getBoundingClientRect. No page has horizontal overflow at 375px. Not verified: 200% zoom and the RTL mirror.

1. **Give the last-step buttons a gap and wrap**
   - **Where:** lesson step 10, LessonPage.vue:216-225
   - **Problem and cost to the learner:** At 375px, "← Back" ends at x=102 and "Next lesson: Same request, different words →" starts at x=102. The gap is 0px. "Back" shrinks to 86px, its arrow wraps onto its own line, and both buttons grow to 92px tall. Two text links ("Back to the lessons", "Back to the track") sit in a separate row 55px above, so this step has four exits in two zones.
   - **Fix:** Add `flex-wrap gap-3` to the nav. Let the next-lesson button take the full width on its own row below 640px. Move the two text links into the same nav zone.
   - **Severity:** medium
   - **Check:** At 375px on step 10, every pair of buttons has a gap of 12px or more, and "← Back" renders on one line.

2. **Keep the step navigation in one stable place**
   - **Where:** all steps, LessonPage.vue:216
   - **Problem and cost to the learner:** At 375px the Next button top moves from step to step: 479, 1471, 505, 915, 963, 527, 913, 835, 731, 1789px. On 6 of 10 steps it is below the 812px fold. The learner must hunt for it on every page.
   - **Fix:** Make `.lesson-steps` sticky at the bottom (`sticky bottom-0`) with a page-colored background and `padding-bottom: env(safe-area-inset-bottom)`.
   - **Severity:** medium
   - **Check:** On steps 1 to 10 at 375x812, the Next button is visible without a scroll, at the same y position.

3. **Stop opened cards from stretching their neighbor**
   - **Where:** step 5, EvidenceBadges.vue:2; DetectiveCase.vue:7 (same grid)
   - **Problem and cost to the learner:** At 1280px, opening the first "Why this grade" grows that card from 106px to 178px. Its closed neighbor also grows to 178px, with 72px of empty bordered box. The empty box reads as missing content.
   - **Fix:** Add `items-start` to both `sm:grid-cols-2` grids.
   - **Severity:** medium
   - **Check:** At 1280px, open one badge. The neighbor badge in the same row stays 106px tall.

4. **Widen the gap between lesson groups**
   - **Where:** lesson list, LessonList.vue:91-92
   - **Problem and cost to the learner:** The gap between cards in a group is 16px. The gap from the last card of a group to the next group heading is 24px, because `mb-4` and `mt-6` collapse. The ratio is 1.5:1, not 2:1, so the 6 groups blur into one 35-card list.
   - **Fix:** Change the `h2` to `mt-10` (40px), or put the margin on `.lesson-group` so that it does not collapse.
   - **Severity:** medium
   - **Check:** The last card of each group ends 32px or more above the next group heading.

5. **Halve the card padding at phone width**
   - **Where:** lesson list, SimpleCard.vue:61, 85
   - **Problem and cost to the learner:** The card has 32px inline padding inside a 16px page gutter. At 375px the text column is 279px wide, so cards are 148-224px tall and the list is 7127px (8.8 screens). Top inset is 24px (`py-4` plus `mt-2`), bottom inset is 16px, so the card is unbalanced.
   - **Fix:** Use `px-4 sm:px-8`. Remove `mt-2` when the header is hidden.
   - **Severity:** medium
   - **Check:** At 375px, the card text column is 311px wide or more, and top and bottom insets are equal.

6. **Put the sort bins beside the card tray**
   - **Where:** same-request-different-words step 3, how-many-examples step 2; LineupGraphic.vue:5, 20
   - **Problem and cost to the learner:** At 375px the tray of 5 cards is 348px tall (y 315-663), and the bins stack below it to y=991. The third bin is under the fold. The learner scrolls down and up again for each of the 5 cards. At 1280px, 2 bins sit in a 3-column grid, so a 248px column stays empty.
   - **Fix:** Make the tray `sticky top-0` on narrow screens, or set the column count from the bin count (`grid-template-columns: repeat(auto-fit, minmax(10rem, 1fr))`).
   - **Severity:** medium
   - **Check:** At 375x812, a selected card and every bin are visible at the same time. At 1280px, 2 bins fill the row.

7. **Align the card meta line across a row**
   - **Where:** lesson list at 1280px, LessonList.vue:95-106
   - **Problem and cost to the learner:** Cards in a row have equal height, but the "N questions · N min read" line follows the opening text. In the first row the two meta lines are 24px apart vertically.
   - **Fix:** Make the card content a flex column and give the meta line `mt-auto`.
   - **Severity:** low
   - **Check:** At 1280px, meta lines in the same row have the same top value.

8. **Use logical properties for direction-dependent spacing**
   - **Where:** LessonPage.vue:152-153 (`pl-5`, `-ml-5`), 210 (`mr-6`); TruthCheckView.vue:8 (`ml-auto`), 12 (`border-l-4 pl-4`); ShipItGame.vue:10, 21; LineupGraphic.vue:34
   - **Problem and cost to the learner:** Physical left and right put indents and rules on the wrong side in an RTL layout.
   - **Fix:** Use `ps-*`, `-ms-*`, `me-*`, `ms-auto`, `border-s-4` and `text-start`.
   - **Severity:** low
   - **Check:** A grep of frontend/src/features/lessons for `pl-|ml-|mr-|border-l-|text-left` returns no hits.

Verdict: Approve (no HIGH). Findings 1 to 6 are work to do.

---

## UX pass: better-writing (interface copy)

Scope: LessonList.vue, LessonPage.vue and the game components, plus the copy in the API JSON for four lessons (format, what-examples-teach, is-the-stated-reason, prompts-for-code). Lesson body prose is out of scope.

1. **Say what "17 questions" counts**
   - **Where:** list card, LessonList.vue:73,100. Last step, LessonPage.vue:75-77,209. Source: domain/src/lessons/lesson-view.ts:50.
   - **Problem and cost to the learner:** The number counts quiz-bank questions that cite the lesson's claims. The lesson itself asks 5 (format lesson: `questionCount` 17, `questions.length` 5). The learner expects 17 questions inside the lesson, and on step 10 the bare "17 questions" line has no subject.
   - **Fix:** Write "Backs 17 quiz questions" on the card and on step 10, or remove the count.
   - **Severity:** high
   - **Check:** No card or step shows a question count that differs from the questions that the lesson asks, unless the label names the quiz.

2. **Use one capitalization policy for headings**
   - **Where:** step h2s from the API (`headings`: "Same Content, New Clothes", "How Firm This Is", "Boss Fight", "Gap Guesser"), group h2s ("Prompt Format & Wording"), against sentence case in the lesson titles, "So what do you do?" (LessonPage.vue:162) and "Sources" (LessonPage.vue:184).
   - **Problem and cost to the learner:** On one page, the h1 is in sentence case and the h2 is in title case. The mix looks unfinished.
   - **Fix:** Use sentence case for every heading, including the group titles. Write "and" in place of "&".
   - **Severity:** medium
   - **Check:** Every h1, h2 and h3 on both pages is in sentence case.

3. **Give "Back" one meaning on the last step**
   - **Where:** LessonPage.vue:210,211,217.
   - **Problem and cost to the learner:** Step 10 shows "← Back" (the previous step), "Back to the lessons" and "Back to the track". Three "Back" links go to three different places.
   - **Fix:** Rename the step link to "← Previous step". Name the destinations: "All prompting lessons" and "Back to Prompting".
   - **Severity:** medium
   - **Check:** No two links on one step start with "Back".

4. **Use one vocabulary for the game controls**
   - **Where:** LessonGame.vue:45,67. GapGuesser.vue:51,75,83. BossFight.vue:86. TruthCheckView.vue:39.
   - **Problem and cost to the learner:** The same action has six labels: "Next round", "See the finding", "See your total", "Next question", "Finish the fight" and "Lock it in". The running score is "Score:", then "Total:", then "N of M right". The learner must learn each game's words again.
   - **Fix:** Use "Check answer", "Next round" and "See result" in every game. Use "Score: N of M" for every tally.
   - **Severity:** medium
   - **Check:** A grep for button labels in the game components gives one label for each action.

5. **Replace idioms in the feedback text**
   - **Where:** TruthCheckView.vue:65 ("You called it."). GapGuesser.vue:75 ("Lock it in"). ShipItGame.vue:49 ("wrong calls"). LessonGame.vue:64 ("Not this time.").
   - **Problem and cost to the learner:** Idioms are slow for a non-native reader. "You said False." does not state the right verdict in words.
   - **Fix:** Write "Correct." and "Incorrect. The answer is Partly." Write "Submit guess" and "after 2 wrong picks".
   - **Severity:** low
   - **Check:** The result text in every game says correct or incorrect and gives the right answer.

6. **Name the destination of "Read that lesson"**
   - **Where:** LessonPage.vue:176.
   - **Problem and cost to the learner:** Out of context, the link text does not say where it goes. The next-lesson link on the same step names its title (LessonPage.vue:225).
   - **Fix:** Write "Read 'Same request, different words'", from the linked lesson's title.
   - **Severity:** medium
   - **Check:** Every lesson link text contains the title of the lesson it links to.

7. **Remove ledger jargon from the interface copy**
   - **Where:** EvidenceBadges.vue:32 ("The ledger records no boundary"). The `applyIntro` template in all four lessons ("The rows measured other models", "restate a graded claim").
   - **Problem and cost to the learner:** "Ledger" and "rows" are author terms. The learner did not see them anywhere before.
   - **Fix:** Write "No limits recorded for this grade" and "The studies measured other models".
   - **Severity:** medium
   - **Check:** The words "ledger" and "rows" do not occur in the text of any lesson step.

8. **Make errors and the empty state point forward**
   - **Where:** LessonList.vue:34,88. LessonPage.vue:49,95-96. DetectiveCase.vue:44.
   - **Problem and cost to the learner:** "Failed to load the lessons." gives no cause and no fix. "No lessons yet" is a dead end. "Lesson not found" links to the start, not to the list. "Tap to open" is wrong on a pointer device.
   - **Fix:** Write "Unable to load lessons. Check your connection and try again." Link the not-found page to "All lessons". Write "Open clue".
   - **Severity:** low
   - **Check:** Every error state says what to do next and has a link or button for it.

Verdict: Block (finding 1 is high). Verification: source plus API JSON. No browser check.

---

## UX pass: better-typography

Measured in the browser at 1024px width, lesson `how-much-format-moves-a-model` steps 1–10, the prompting list, and step 2 of `choosing-few-shot-examples` and `sampling-many-chains`. Not verified: mobile widths, macOS rendering.

1. **Stop the browser from faking bold DM Sans**
   - Where: all lesson steps. `index.html:11` loads DM Sans 400/500/600 only. `font-bold` (700) at `GapGuesser.vue:57`, `EvidenceBadges.vue:25`, `LessonPage.vue:187`, `TruthCheckView.vue:48`, and the default bold `<th>` at `graphics/TableGraphic.vue:12`.
   - Problem: `document.fonts` shows only DM Sans 400 and 600 loaded, so every 700 is synthesized. The grade badges (12px) and table headers smear.
   - Fix: Change these to `font-semibold`, or add `700` to the Google Fonts URL.
   - Severity: medium
   - Check: No element in the lesson pages computes `font-weight` 700 with DM Sans unless DM Sans 700 is in `document.fonts`.

2. **Cap the lesson text measure near 70 characters**
   - Where: `LessonPage.vue:91` (`max-w-3xl`, 768px).
   - Problem: Body paragraphs run 84–99 characters per line (steps 1, 6, 7). The 14px source lines on step 10 reach 107. The eye loses the next line.
   - Fix: Put `max-w-[65ch]` on the prose `p`/`li`, not the whole article, so games and tables keep 768px.
   - Severity: medium
   - Check: Every lesson paragraph measures 75 characters per line or fewer at 1280px.

3. **Use the heading font token for lesson headings**
   - Where: `LessonPage.vue:105`, `:111`, `LessonList.vue:87`, `:91`.
   - Problem: `--font-heading` (Libre Baskerville) is loaded and used on GameOver and Statistics. The lesson h1 (24px) and h2 (20px) use DM Sans 600, only one 1.2 step apart. Only the truth statement (`TruthCheckView.vue:45`) uses the serif, so the lesson pages read as a different product.
   - Fix: Add `font-heading` to the lesson and list h1/h2.
   - Severity: medium
   - Check: The computed `font-family` of the lesson h1 and h2 starts with "Libre Baskerville".

4. **Make live numbers tabular**
   - Where: `GapGuesser.vue:49`, `:51`, `:57`. `TruthCheckView.vue:39`. `BossFight.vue:66`. `LessonPage.vue:106`.
   - Problem: The 30px guess redraws as the slider moves, and proportional digits shift the unit and the layout on each change. The counters jitter the same way.
   - Fix: Add `tabular-nums` to these elements.
   - Severity: low
   - Check: The `.gap-guess` width stays constant while the slider moves across two-digit values.

5. **Give the evidence table text a table style**
   - Where: `graphics/TableGraphic.vue:9`, `:17`.
   - Problem: Cells are 16px prose that wraps to 3–4 lines (step 2 of `choosing-few-shot-examples` and `sampling-many-chains`). The default `vertical-align: middle` lets the first lines of short cells float away from their row.
   - Fix: Add `text-sm align-top` to the cells.
   - Severity: low
   - Check: In each row, the top edge of the first text line is the same in every cell.

6. **Separate the step counter from content labels**
   - Where: `LessonPage.vue:106`, compare `:119`, `TruthCheckView.vue:35`, `DetectiveCase.vue:32`, `:48`.
   - Problem: "STEP 1 OF 10" uses the same treatment (14px, 600, uppercase, 0.025em) as "EXAMPLE", "CLUES" and "TRUE OR FALSE?". The counter reads as one more content label.
   - Fix: Set the counter in natural case, `text-sm font-medium tabular-nums`. Keep uppercase for content labels.
   - Severity: low
   - Check: The computed counter style differs from `.lesson-show` "Example" in `text-transform` or `font-weight`.

7. **Balance headings and pretty-wrap card openings**
   - Where: `LessonList.vue:97`, `:98`, and all lesson h1/h2.
   - Problem: `text-wrap` is `wrap` everywhere. 11 card titles and openings in the list end on a last line under 60px wide.
   - Fix: Add `text-balance` to headings and card titles, `text-pretty` to `.lesson-list-opening`.
   - Severity: low
   - Check: No card opening ends on a last line under 60px at 1024px.

8. **Antialias text on the root**
   - Where: `style.css:32`.
   - Problem: `-webkit-font-smoothing` computes `auto`, so text renders heavier on macOS.
   - Fix: Add `antialiased` to the root layout once.
   - Severity: low
   - Check: `body` computes `-webkit-font-smoothing: antialiased`.

Verdict: Approve. No HIGH finding.

---

## better-colors pass: Prompting lesson list and lesson steps

Contrast values are computed from the declared tokens (WCAG formula). Rendered pages were not checked in a browser: Not verified.

1. **Remove the Navbar dark variants or add a dark theme**
   - Where: both pages, `components/Navbar.vue:57, 68-69, 85, 93`. `style.css` has no dark block and no `@custom-variant dark`.
   - Problem and cost to the learner: In Tailwind v4, `dark:` follows the OS setting. With OS dark mode on, the nav text turns `gray-300` on the white `bg-surface` (1.47:1), and the active item turns `gray-200` (1.24:1). The learner cannot read the navigation.
   - Fix: Delete the `dark:` classes, because the app has no dark theme. If a dark theme is wanted, define dark tokens with one switching mechanism.
   - Severity: high
   - Check: With `prefers-color-scheme: dark` emulated, the nav colors are the same as in light mode.

2. **Add text-strength steps for sage and rose**
   - Where: lesson steps, `LessonPage.vue:176, 210, 211`, `LessonGame.vue:34-35, 66`, `BossFight.vue:44-45, 52, 85, 97`, `GapGuesser.vue:78, 82`, `TruthCheckView.vue:11-12`, `ShipItGame.vue:35-36`.
   - Problem and cost to the learner: Each hue has one step, which serves as fill, border and text. On `--color-bg` the sage text measures 4.35:1 and the rose text 3.13:1. Feedback words ("wrong", links, "Try again") are faint.
   - Fix: Add `--color-sage-text` and `--color-rose-text`, with the same hue and lower lightness. Use them for text only. Compliance itself belongs to the accessibility pass.
   - Severity: medium
   - Check: Both text tokens measure 4.5:1 or more on `--color-bg`.

3. **Split "correct" from "clickable" in sage**
   - Where: links and Next buttons (`LessonPage.vue:210-224`), correct options (`LessonGame.vue:34`, `BossFight.vue:44`, `DetectiveCase.vue:22`, `ShipItGame.vue:36`), `EvidenceBadges.vue:22`, `LessonList.vue:97, 105`.
   - Problem and cost to the learner: Sage means "interactive" and also "correct" and "completed". An answered, inert option looks like a link or a selected button.
   - Fix: Add `--color-correct` and `--color-incorrect` role tokens. Show the correct state as a tinted fill, not as accent text.
   - Severity: medium
   - Check: No answered option uses the same class as a link.

4. **Keep amber for hedged meanings only**
   - Where: `style.css:16` ("Partly"), `DetectiveCase.vue:28, 42` (frame and clue labels), `components/grade-class.ts:9` (contested, hue 36° against 39°).
   - Problem and cost to the learner: One hue carries three meanings. The detective frame reads as "partly true".
   - Fix: Give the detective frame and the clue labels `border-control` and `text-primary`.
   - Severity: medium
   - Check: `amber` occurs only in `TruthCheckView.vue` and `grade-class.ts`.

5. **Use one warm hover token for every game option**
   - Where: `LessonGame.vue:33`, `DetectiveCase.vue:21`, `ShipItGame.vue:37` (`hover:bg-gray-50`), `TruthCheckView.vue:57` (`hover:bg-surface`).
   - Problem and cost to the learner: `gray-50` is a cool hue (210°) on a warm page (45°) and measures 1.05:1. The hover state is almost invisible and is different in each game.
   - Fix: Add `--color-hover`, one step darker than `--color-bg` with the same hue. Use it in all four places.
   - Severity: medium
   - Check: `grep hover:bg-gray-50 features/lessons` returns nothing.

6. **Make the grade badges role tokens**
   - Where: `components/grade-class.ts:7-12`, `EvidenceBadges.vue:25`.
   - Problem and cost to the learner: The badges use raw Tailwind primitives at 30% alpha, so the parent changes the color. Folklore, unsupported and retired share one gray. This lesson shows folklore.
   - Fix: Declare opaque `--color-grade-*` tokens in `style.css`.
   - Severity: low
   - Check: `grade-class.ts` has no Tailwind palette names.

7. **Use tokens only in their role**
   - Where: `LessonList.vue:105` (`text-sage-hover` as static text), `BossFight.vue:52` (hearts in rose), `SimpleCard.vue:61, 66, 102` (`bg-white`, `gray-*`).
   - Problem and cost to the learner: A hover token, a "wrong" color on remaining lives, and raw grays on the cards. These drift when the palette changes.
   - Fix: Use `bg-surface`, a status text token, and a neutral heart color.
   - Severity: low
   - Check: The lesson cards and lesson files use no `gray-*` class and no `-hover` token outside `hover:`.

Verdict: Block (one high).

---

## UX pass: better-accessibility

Verdict: Block. Two HIGH findings remain.

1. **Keep focus on the game after each action**
   - Where: lesson steps 3, 4, 8, 9. GapGuesser.vue:69-83, TruthCheckView.vue:52-61, BossFight.vue:69-87, LessonGame.vue:51-68, ShipItGame.vue:39.
   - Problem: The control that the learner activated disappears or becomes disabled. Measured in the browser: `document.activeElement` is BODY after "Lock it in", "Next round" and "Next question". A screen reader user loses the place in the game.
   - Fix: After each state change, use `nextTick` to move focus to the new result text (`tabindex="-1"`) or to the next control.
   - Severity: high
   - Check: Press Enter on "Lock it in". `document.activeElement` is the result or the "Next round" button, not BODY.

2. **Darken the sage and rose text on the page background**
   - Where: all steps. Sage text: LessonPage.vue:176, 210, 211; GapGuesser.vue:78, 82; LessonGame.vue:34, 66; BossFight.vue:44, 85, 97, 103; TruthCheckView.vue:11; EvidenceBadges.vue:22. Rose text: GapGuesser.vue:78; LessonGame.vue:35; BossFight.vue:45; ShipItGame.vue:35; TruthCheckView.vue:12.
   - Problem: Measured `#4A7C6B` on `#F5F4F1` is 4.35:1, and `#C4756A` on `#F5F4F1` is 3.13:1. Body text needs 4.5:1 (WCAG 1.4.3). On the white list cards, sage is 4.79:1 and passes.
   - Fix: For text, use `text-sage-hover` (`#3A6357`) and a darker rose token. Give the color choice to `better-colors`.
   - Severity: high
   - Check: Every sage or rose text pair on `--color-bg` measures 4.5:1 or more.

3. **Name the picked and correct answers in text**
   - Where: steps 2 and 9 in other lessons. LessonGame.vue:32-36, 57. BossFight.vue:42-46, 75. DetectiveCase.vue:20-24, 55.
   - Problem: The correct option shows only as a green border and bold text. `aria-pressed` marks a one-shot answer as a toggle, and the option stays enabled but does nothing.
   - Fix: Remove `aria-pressed`. Add visible or `sr-only` text "Your answer" and "Correct answer" to the options.
   - Severity: medium
   - Check: With the color removed, the learner can find the correct option after a wrong pick.

4. **Give the GapGuesser slider a value with its unit**
   - Where: step 3. GapGuesser.vue:55-67.
   - Problem: The slider has no `aria-valuetext`, so it announces "50", not "50 points" or "50%". The question at line 55 is not linked to the slider.
   - Fix: Add `:aria-valuetext="`${guess}${round.unit}`"` and `aria-describedby` that points to the question.
   - Severity: medium
   - Check: The accessibility tree shows the slider value as "50%" in round 2.

5. **Expose the boss hearts and the boss bar**
   - Where: step 9. BossFight.vue:52-62.
   - Problem: `aria-label` is on a plain `span`. The tree shows a generic "2 of 3 hearts", and ARIA does not name the generic role. Screen readers can read three heart glyphs instead.
   - Fix: Put the count in `sr-only` text and set `aria-hidden="true"` on the glyphs and segments.
   - Severity: medium
   - Check: A screen reader reads "2 of 3 hearts" after one wrong answer.

6. **Use one stable live region per game**
   - Where: GapGuesser.vue:77, LessonGame.vue:63, BossFight.vue:81, 91, 100, TruthCheckView.vue:64, ShipItGame.vue:44-48, DetectiveCase.vue:61.
   - Problem: Each `role="status"` element is inserted together with its text, so announcements are not reliable. TruthCheck adds one region for each statement. ShipIt wrong-pick feedback (line 44) has no live region.
   - Fix: Render one empty `role="status"` element per game at mount, then update its text.
   - Severity: medium
   - Check: A wrong ShipIt pick is announced.

7. **Set the document title for each lesson step**
   - Where: all steps. LessonPage.vue:104-108.
   - Problem: Each step is a full page load, and the title is "Developer Quizzes" on every step (measured). The title is the first thing a screen reader announces.
   - Fix: Set `document.title` to "Step N of M: <lesson> · Developer Quizzes", as RoleTrack.vue:222 does.
   - Severity: medium
   - Check: Step 3 has a title that contains the lesson name and "Step 3".

8. **Label the step nav and its links**
   - Where: LessonPage.vue:176, 195-200, 216-219.
   - Problem: Two `nav` landmarks have no name (measured). "← Back" and "Read that lesson" make no sense out of context. Source links open a new tab without a warning.
   - Fix: Add `aria-label="Lesson steps"`. Name the target step in the link, and add "(opens in a new tab)" as `sr-only` text.
   - Severity: low
   - Check: The landmark list shows "Lesson steps".

Not verified: real NVDA or VoiceOver output, forced-colors mode, and 200% zoom. Passed: native buttons in all games, the default focus ring on step links, and the skip link.

---

## better-ui pass: Prompting lesson list and lesson steps

Source read only. Browser walk and 10% motion replay: Not verified.

## 1. Give every game panel one frame treatment
- **Where:** lesson steps. `BossFight.vue:50` (`border-2 border-text-primary`), `DetectiveCase.vue:28` (`border-2 border-dashed border-amber`), `LessonGame.vue:40`, `GapGuesser.vue:46`, `ShipItGame.vue:25` (`border border-border-control`), `LessonPage.vue:161` (`border-2 border-sage`). The list cards use `rounded-lg shadow-md` with no border (`SimpleCard.vue:61`).
- **Problem and cost to the learner:** Four border styles and two surface languages (shadow on the list, border on the step) make each game look like a different app. The learner cannot read "this is an interactive panel" from the frame.
- **Fix:** Use one panel recipe for all games: `bg-surface`, one radius, one 1px `border-border` or a layered shadow. Keep color only for state (sage takeaway is acceptable as an accent).
- **Severity:** medium
- **Check:** All six panels share the same border width, radius and background class.

## 2. Use one hover tint for answer options
- **Where:** `LessonGame.vue:33`, `DetectiveCase.vue:21`, `ShipItGame.vue:37` use `hover:bg-gray-50`. `BossFight.vue:43`, `TruthCheckView.vue:57` use `hover:bg-surface`.
- **Problem and cost to the learner:** `gray-50` is a cool Tailwind gray outside the warm token set (`--color-bg #F5F4F1`). The same control gives a different hover in each game.
- **Fix:** Use `hover:bg-surface` everywhere.
- **Severity:** medium
- **Check:** `grep hover:bg-gray-50 features/lessons` returns nothing.

## 3. Add transitions and press feedback to lesson buttons
- **Where:** `LessonPage.vue:217,219,224`, `GapGuesser.vue:72`, every option button (`LessonGame.vue:55`, `BossFight.vue:73`, `DetectiveCase.vue:38,53`, `ShipItGame.vue:33`, `TruthCheckView.vue:57`). Compare `ButtonGroup.vue:74`.
- **Problem and cost to the learner:** Hover and the right/wrong color change snap with no transition, and a press gives no tactile cue. The quiz buttons elsewhere in the app do animate, so the lessons feel unfinished.
- **Fix:** Add `transition-[color,background-color,border-color,scale] duration-150 motion-safe:active:scale-[0.96]`.
- **Severity:** medium
- **Check:** Each listed button has a named-property transition of 150ms or less and `active:scale-[0.96]`.

## 4. Make game "next" and "retry" actions real buttons
- **Where:** `LessonGame.vue:66`, `GapGuesser.vue:82`, `BossFight.vue:85,97,103` (`text-sage underline`). The same game uses a filled button for "Lock it in" (`GapGuesser.vue:72`).
- **Problem and cost to the learner:** The main action of a round looks like an inline link, so the learner hunts for how to continue.
- **Fix:** Use the filled sage button recipe for the next-round and retry actions.
- **Severity:** medium
- **Check:** No `<button>` in the games uses `underline` as its only treatment.

## 5. Style the loading and not-found states
- **Where:** `LessonPage.vue:92` and `LessonList.vue:79` (bare `<p>Loading…</p>`). `LessonPage.vue:94` uses `class="card"`, which no stylesheet defines.
- **Problem and cost to the learner:** Loading is plain text at the top of an empty page, and "Lesson not found" renders unstyled. Both look broken next to the styled error banner.
- **Fix:** Give loading a reserved-height skeleton or panel, and give not-found the shared panel recipe from finding 1.
- **Severity:** low
- **Check:** `grep -r "\.card" src` finds a definition, or the class is replaced.

## 6. Make panel and option radii concentric
- **Where:** panels `rounded` with `p-4` (for example `LessonGame.vue:40`) hold options `rounded` (`LessonGame.vue:55`).
- **Problem and cost to the learner:** A 4px outer curve around a 4px inner curve at a 16px inset looks pinched.
- **Fix:** Outer = inner + padding: options `rounded-md` (6px), panel `rounded-[22px]`, or make both radii independent of the padding by design.
- **Severity:** low
- **Check:** Panel radius equals option radius + 16px.

Verdict: Approve (no HIGH).

---

## UX pass: motion

Skill: `find-animation-opportunities`. The `review-animations` skill did not load (disable-model-invocation), so this pass reviews the existing motion by hand under the same gate.

## 1. Turn off the Chart.js bar animation

- **Where:** `?lesson=instructions-fade-over-turns` (also `is-the-stated-reason-the-real-reason`), `graphics/bar-chart-config.ts:25-34`, `graphics/BarsGraphic.vue:39`
- **Problem and cost to the learner:** Chart.js grows the bars from zero for 1000ms (its default) on data that the reader must read. JavaScript drives it, so the reduced-motion guard at `style.css:74` does not stop it.
- **Fix:** Add `animation: false` to `options`.
- **Severity:** high
- **Check:** With reduced motion on and off, the bars show their final length on the first frame.

## 2. Fade each new round in place

- **Where:** step 4 (`GapGuesser.vue:54-86`), `LessonGame.vue:48-69`, `BossFight.vue:65-89`
- **Problem and cost to the learner:** "Next round" replaces the question and options under a cursor that did not move. The learner cannot see that the round changed. `GamePlay.vue:160-163` solves this hazard (QUIZ-053).
- **Fix:** Wrap the round in `<Transition name="question" mode="out-in">`, keyed on the round index. Move `.question-*` from `GamePlay.vue:199-214` to `style.css`: enter `opacity 160ms var(--ease-out)`, leave `opacity 80ms` with `pointer-events: none`. The 120ms exception at `style.css:87-92` then covers reduced motion.
- **Severity:** medium
- **Check:** A click during the 80ms leave does not answer the new round.

## 3. Give the game options press feedback

- **Where:** `LessonGame.vue:55`, `BossFight.vue:73`, `DetectiveCase.vue:53`, `ShipItGame.vue:33`, `TruthCheckView.vue:57`, `GapGuesser.vue:72`
- **Problem and cost to the learner:** The options have no `:active` state, and the sage and rose verdict borders snap on.
- **Fix:** Copy `ButtonGroup.vue:74`: `transition-[color,background-color,border-color,scale] duration-200 motion-safe:active:scale-[0.97]`. Use `scale-[0.99]` on full-width rows, because 0.97 of 700px moves 21px.
- **Severity:** low
- **Check:** `:active` gives scale 0.99 with motion allowed, and 1 with reduced motion.

## 4. Fade the boss bar and the hearts on a hit

- **Where:** step 9, `BossFight.vue:53` and `:59`
- **Problem and cost to the learner:** A hit or a lost heart changes above the options, outside the learner's view, with no transition.
- **Fix:** Add `transition: opacity 200ms var(--ease-out)` to each heart and `transition: background-color 200ms var(--ease-out)` to each segment.
- **Severity:** low
- **Check:** A wrong answer fades one heart to `opacity-25` over 200ms.

## 5. Press the verdict stamp in

- **Where:** step 5, `TruthCheckView.vue:46-50`
- **Problem and cost to the learner:** The stamp is the delight beat of the game, but it appears flat.
- **Fix:** Use `@starting-style { opacity: 0; scale: 1.15 }` and `transition: opacity 160ms var(--ease-out), scale 200ms var(--ease-out)`. Animate `scale`, not `transform`, because Tailwind v4 `-rotate-6` sets `rotate`. With reduced motion, animate opacity only.
- **Severity:** low
- **Check:** The stamp settles at `scale: 1` within 200ms and keeps its -6deg tilt.

## Rejected

- Card stagger on the list (`LessonList.vue:94`). The learner returns often and scans 34 cards. Frequency and function kill it.
- View transition between steps (`LessonPage.vue:217-225`). A crossfade into "Loading the lesson…" (`LessonPage.vue:92`) hides the reload. The flow pass owns that fix.
- Height animation on `<details>` and clues (`EvidenceBadges.vue:19`, `LessonPage.vue:154`, `DetectiveCase.vue:43`). The learner opens reference text to read it, and height is a layout property.
- Fade on result text (`LessonGame.vue:63`, `GapGuesser.vue:77`). The text appears at the click, and the color change already gives the feedback.
- Shake on a wrong answer or a lost heart. It has no purpose, and it is a vestibular risk.

## Verdict

These pages need little motion. The one existing CSS motion, the chevron at `EvidenceBadges.vue:23`, passes: transform only, 150ms, and the global guard covers it. Finding 1 has the most leverage: a one-line deletion of motion that breaks the budget and ignores reduced motion. To turn a row into a plan, run `improve-animations plan <finding>`.

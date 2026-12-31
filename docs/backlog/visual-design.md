# Backlog — Visual Design

How the whole app looks, across the track page, the quiz and the lessons. See
`README.md` for the index of all theme files.

## E108 — The Catalogue Design

Filed on 2026-12-31. The user asked for a site that is "more beautiful, engaging,
and easier to understand", looked at six designs, and chose the one named F,
"Catalogue". [`docs/design/catalogue.md`](../design/catalogue.md) holds its exact
values and its pictures.

**What is wrong today.** The track page of a new player is about 4,700 px long on a
computer, and all twelve subjects look the same. Each card repeats six topic rows, so
nothing says where to start. The green text on the page background measures 4.35:1 on
four of seven pages, where 4.5:1 is the least that is readable for everyone.

**The measure.** On the track page a player sees one open subject with one filled
button, and finds any of the twelve subjects by its cover on a page under 2,600 px
long. No text on any page is under 4.5:1.

**A trial on 2026-12-31** put the new colors and font over the running app with no
other change. Ten screens on a computer, the track page on a phone, and all 56 steps of
six lessons on a phone had no text under 4.5:1 and no sideways scroll. The
rename of QUIZ-1391 ran on a copy, and all 1,743 frontend tests passed.

**Decisions (2026-12-31).** The chosen picture settles these:
- The bar for each lesson and the quiz button for each topic leave the track page.
  The chapter page of the subject keeps both facts: each lesson with its state, and a
  quiz button for each topic.
- The dashboard, the score, the four counts, the study settings and the subscription
  stay. The picture leaves them out, and nobody decided to remove them.
- The lesson, Mistakes, Reviews, Practice and Progress pages have no picture. They get
  the colors, the font, the buttons and the header, and no new layout.
- Backend Developer and Forward Deployment Engineer are hidden tracks. They get the
  plain cover and one shelf. Draw their covers when a track is listed again.

### How to work a story of this epic

The stories are written so that a model on low effort can finish one alone. QUIZ-1396
and QUIZ-1401 are the two largest. Take one story at a time, in number order.

1. Start a branch from `main`. One story is one branch and one pull request. Do not
   push unless the user asks.
2. Read the story, then `docs/design/catalogue.md`. Change what the story names, and
   nothing else. File a ticket for anything else that you find.
3. Load the `writing-tests` skill before you edit a test.
4. In `frontend/`, run `npm test`, `npm run lint` and `npm run check:tokens`. From the
   root, run `npm run e2e`. All four must pass, with no new warning from
   `check:tokens`. `npm run e2e` needs ports 3000 and 5173. If another program holds
   port 3000, tell the user, and do not stop it.
5. Open the changed screen at 1280 px and at 390 px, and compare it with the picture.
6. Run the `interface-review` skill, and fix what it finds in your change.
7. Update the part of `docs/design-system.md` that describes what you changed.
8. In `frontend/`, run `npm run build`. It writes `server/public/`, which is committed.
9. Mark the story done here, in its heading and in the table, with a `**Shipped:**`
   note. Update `NOW.md` in the same change.

Three rules hold in every story. Write a color as a token, never as a hex value in a
`.vue` file. Keep one filled button on a page. Say each state in words, never by color
only.

The epic closes after QUIZ-1391 to QUIZ-1404 are done or skipped, and after an
`adversarial-pr-review` of its whole diff.

The review of QUIZ-1391 to QUIZ-1404 ran on 2026-12-31, with one more pass for QUIZ-1401. The
defects are fixed, and the user decided the three details of QUIZ-1405. The epic is complete.

### QUIZ-1391 · Give every screen the Catalogue colors and font
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Shipped:** 2026-12-31. The nine color values, Schibsted Grotesk, no card shadow and the renamed `accent` token in `style.css`. `e2e/contrast.spec.ts` reads seven pages, and four of its new tests fail on the old colors.
**Discovered by:** the design review on 2026-12-31. The green text measures 4.35:1 on
the chapter page, the lesson page, the progress page and the "Track not found" page.

**Value alone:** every screen gets the new look at once, and all text is readable.

**Work, commit 1, the rename.** A token named `sage` cannot hold a navy value. In Git
Bash, from the root:

```bash
git grep -lw sage -- frontend/src frontend/test e2e docs/design-system.md | xargs sed -i 's/\bsage\b/accent/g'
```

- Then find each `Sage` with a capital in the same places, and reword it by hand
- Change no value in this commit. Its type is `r`

**Work, commit 2, the values:**
- In `frontend/src/style.css`, set the nine values of the "Colors" table in
  `docs/design/catalogue.md`
- Also set `--shadow-card: none` and `--corner-lg: 14px`
- Set `--font-heading` and `--font-body` to
  `'Schibsted Grotesk', 'Segoe UI', system-ui, sans-serif`
- Add `@layer base { h1, h2 { letter-spacing: -0.02em; } }`
- In `frontend/index.html`, replace the link that loads Libre Baskerville and DM Sans
  with `https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap`.
  Leave the Plus Jakarta Sans link and the `.tabular-nums` rule alone
- Correct each comment that names an old ratio or an old font. They are in `style.css`,
  `AppButton.vue`, `RoleTrack.vue`, `LessonPage.vue`, `LessonList.vue`, `GapGuesser.vue` and
  `quizzes/statistics-types.ts`
- Move the check into place:
  `git mv docs/design/catalogue/screen-faults.ts e2e/support/screen-faults.ts`
- In `e2e/contrast.spec.ts`, add one test for each of these seven addresses, at
  390 × 844: `/?track=T`, `/?lessons=llm_fundamentals&track=T`,
  `/?lesson=what-temperature-changes&track=T`,
  `/?progress=llm_fundamentals&track=T`, `/?mistakes`, `/?reviews&track=T` and
  `/?track=astronaut`, where `T` is `ai-assisted-developer`. Wait for `main h1`,
  and on the lesson for `.lesson-step-count`, because "Lesson not found" has an `h1` too. Then
  expect `screenFaults(page)` to equal `{ lowContrast: [], sideways: 0 }`

**Out of scope:** the shape of a button, the header, and any layout.

**Acceptance Criteria:**
- `git grep -iw sage -- frontend/src frontend/test e2e docs/design-system.md` prints nothing
- `git grep -n "DM Sans\|Baskerville" -- frontend docs/design-system.md` prints nothing
- The body of each page computes to `rgb(255, 255, 255)`, and its `h1` to Schibsted Grotesk
- The seven new tests pass. Before commit 2, four of them fail on 4.35:1
- No existing test changes, except a class name that held the old word

### QUIZ-1392 · Give every button the pill shape and one focus ring
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1391
**Shipped:** 2026-12-31. `AppButton.vue` has the pill, the two heights and the 3 px ring. The results screen and the role test result use it.
**Discovered by:** the design review on 2026-12-31. The results screen has four
buttons with their own class strings, and none of them has a focus style.

**Value alone:** a player sees at once which button matters, and a keyboard user always
sees where they are.

**Work:**
- In `frontend/src/components/AppButton.vue`, inside the same `:where()` rules:
  - Primary: `border-radius: var(--corner-full)`, `min-height: 50px`,
    `padding: 10px 26px`
  - Secondary: `border-radius: var(--corner-full)`, `min-height: 48px`,
    `padding: 10px 20px`, `background-color: transparent`, and
    `border: 1.5px solid var(--color-accent)`. On hover, a `--color-surface` ground
  - Focus, all variants: `outline: 3px solid var(--color-accent-hover)` with
    `outline-offset: 3px`
- In `style.css`, give `.text-link:focus-visible` and `.error-dismiss:focus-visible` the
  same ring
- In `features/game-over/GameOver.vue`, replace the four `<button>` elements with
  `AppButton`. "Review your answers" is primary, and the other three are secondary. Keep
  each text, each click and the id `play-again`
- In `components/RoleTestGameOver.vue`, replace `#keep-result` with a secondary
  `AppButton`, and `#decline-account` with a text one. Delete the CSS that nothing uses
- In `RoleTrack.vue`, delete the `border-radius`, `padding` and `font-size` of
  `.track-test__start`

**Tests that change:** `game-over.test.ts` uses `shallowMount`, which turns `AppButton` into
an empty tag. In its `mountFor`, add `global: { stubs: { AppButton: false } }`.

**Out of scope:** the buttons inside a lesson game, and the answer options.

**Acceptance Criteria:**
- A new test in `game-over.test.ts` finds one `.app-button--primary` on the results
  screen, and its text is `Review your answers`
- `GameOver.vue` and `RoleTestGameOver.vue` hold no `<button`
- In the browser, `#start-role-test` is 48 px high or more, and its ends are round
- At 390 px, the Start button of a chapter with a long lesson title has space above and below
  its two lines
- After the Tab key reaches a button on the track page, the results screen and the
  chapter page, a 3 px ring shows around it, apart from its edge

### QUIZ-1393 · Put the site name and the links in one plain header
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1391
**Shipped:** 2026-12-31. `TheNavbar.vue` has the site name at the left and the links at the right, two rows on a phone. A logged-in header takes three or four rows on a phone, so linked headings keep 192 px clear there.
**Discovered by:** the design review on 2026-12-31. No page names the site. The header
is three centered links, and one of them looks like a title.

**Value alone:** a visitor who arrives on a shared link sees what site it is, and has a
way to its start.

**Work, in `frontend/src/components/TheNavbar.vue`:**
- At the left, add a link to `/` with the text of `SITE_TITLE` from `page-title.ts`, at
  1.125rem and 700. It never carries `aria-current`
- At the right, keep the track buttons, Mistakes, the account name, "Delete account",
  "Log out" and "Log in", in today's order, with a 28 px gap
- Set the ground to `--color-bg`. Keep the thin line below, and keep the header at the
  top while the page scrolls
- Hold the content to 1208 px, with 24 px of padding at each side
- Remove the `capitalize` class
- On a narrow screen, let the links go to a second row under the name

**Out of scope:** what each link does, and which tracks are listed.

**Acceptance Criteria:**
- `e2e/role-track.spec.ts` and the landmark test in `e2e/accessibility.spec.ts` pass with
  no change
- A new test in `navbar-account.test.ts` finds one link named `Developer Quizzes` with
  the `href` `/`
- At 390 px, logged out, the header is two rows or fewer and nothing scrolls sideways
- Every link and button in the header is 44 px high or more

### QUIZ-1394 · Give each subject its own cover
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1391
**Shipped:** 2026-12-31. `subject-covers.ts` and `SubjectCover.vue`, with twelve drawings and a plain cover.
**Discovered by:** the design review on 2026-12-31. The twelve cards differ only in
their text, so a player reads each one again on every visit.

**Value alone:** a player finds a subject again by its picture.

**Work:**
- `git mv docs/design/catalogue/subject-covers.ts frontend/src/subject-covers.ts`. The
  drawings are final, so do not edit them
- In `style.css`, add the ten tokens of the "Cover colors" table
- Add `frontend/src/components/SubjectCover.vue`, with one prop, `subject: string`. It
  draws one `<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">`
  with one `<path>` for each shape of `coverFor(subject)`:
  - A shape with a `lineWidth` gets `fill="none"`, a stroke in its tone, and that width
  - A shape without one gets a fill in its tone
- In `style.css`, add three classes: `.cover-navy`, `.cover-teal` and `.cover-wine`. Each
  sets four variables from the tokens: `--cover-base`, `--cover-mid`, `--cover-light` and
  `--cover-highlight`. Write each token name in full, because Tailwind drops a token whose
  name it cannot find
- The `<svg>` carries the class of its family, and its ground is `var(--cover-base)`. The
  shapes hold no ground of their own. QUIZ-1397 and QUIZ-1400 put the same class on a card
  and on a panel, to use the four variables there
- In `RoleTrack.vue`, put the cover at the top of each `.branch__top`, at full width, with
  `border-radius: var(--corner-md)`

**Out of scope:** the layout of the cards. QUIZ-1397 replaces it.

**Acceptance Criteria:**
- A new `frontend/test/subject-covers.test.ts` shows that each of the twelve branch ids
  of the AI-Assisted Developer track has a cover, that no two of the twelve are the same,
  and that `databases` gets the plain cover
- The twelve covers look like the ones in `track-1280.png`
- A screen reader says nothing for a cover
- `npm run check:tokens` reports no new hex color

### QUIZ-1395 · Open the track page with its name, one line and the test
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1391
**Shipped:** 2026-12-31. The name, one line and the role test open `RoleTrack.vue`. The score and the counts moved to the end, and a new player does not see them.
**Discovered by:** the design review on 2026-12-31. A returning player sees a score, a
formula and four counts before anything that they can do.

**Value alone:** the first screen says what the track is, how large it is and how to
start, and a player still finds the score below.

**Work, in `frontend/src/features/role-track/RoleTrack.vue`:**
- Hold the page to 1208 px, with 24 px of padding at each side. Remove the 896 px limits
  inside it
- Align the page head to the left. Delete `.track-title-bar`. Give the track name the
  "Track name" values of the "Type" table, from a new token `--type-display`
- Replace both versions of `.track-subtitle` with one line:
  - With lessons: `12 subjects and 322 short lessons. Read one, take a quiz on it, then come back for the next.`
  - With no lessons: `11 subjects. Take a quiz on one, then come back for the next.`
  - The first number counts every branch, also one with no quiz. The second adds up
    `lessonCount`. Use `countOf` from `learning.ts`, so that one reads `1 subject`
- Put `#start-role-test`, its note and its latest score at the right of the head, and
  under the line on a narrow screen. Its variant is always `secondary`. Delete
  `hasDashboard`, `isRoleTestSecondary` and `.track-test__start--secondary`, and the
  `ready` event of the dashboard, which only they used
- Move the score, its formula and the four counts into a last section, under the cards,
  with the `h2` `Your progress`. It still shows only for a player who started

**Out of scope:** the dashboard, the cards and the billing block.

**Tests that change:** `tells a new player what the page is for` and
`says what a branch is to a player who started` get the new line. Delete
`leaves the accent to the dashboard once that has an activity`, and the class checks on
`#start-role-test` in the "next step" tests. In `e2e/learning.spec.ts`, two tests
expect `Read a short lesson` in the subtitle. Both expect `short lessons` now.

**Acceptance Criteria:**
- With twelve branches and 322 lessons, `.track-subtitle` reads exactly the first line
  above
- With no lessons, it holds neither the word "lessons" nor a zero
- `#start-role-test` is secondary for a new player and for a returning one
- `.track-score` comes after `.track-list` in the page, and a new player has none
- At 1280 × 720, the name, the line and the test show without a scroll

### QUIZ-1396 · Show the next subject open, with one filled button
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1394, QUIZ-1395
**Shipped:** 2026-12-31. `FeaturedSubject.vue`, `track-branch.ts`, `subjectStatus` and `topicNote`. The review added two states to the table in `docs/design/catalogue.md`: a subject with no lessons says `Quiz taken` or `Complete`.
**Discovered by:** the design review on 2026-12-31. Twelve equal cards with about
eighty quiz buttons do not say where to start.

**Value alone:** a player sees their next subject, its topics and the next lesson, and
goes on with one click.

**Work, the panel:**
- Add `frontend/src/features/role-track/FeaturedSubject.vue`: a `<section id="featured">`
  with `SubjectCover` at the left and the details at the right. On a narrow screen the
  cover goes on top. Use `--color-surface` and a new token `--corner-xl: 20px`
- Show it between the page head and the dashboard. Its subject is the one of `nextStepId`,
  or the first with a quiz when there is none
- From top to bottom, the details are:
  1. A small line: `Next step · ` when the subject is the one of `nextStepId`, then its
     status
  2. An `h2` that links to the chapter, with the class `featured__chapter`
  3. What the subject covers, from `measures(branch)`
  4. `After How LLMs Work`, when it builds on other subjects
  5. `Subscribers only`, when it is locked
  6. The topics, in two columns when there is room. Each is one link to its part of the
     chapter (`topicHref`), 54 px high or more, with its name and its note
  7. One primary button, then `Next: <lesson title>`
  8. The whole-branch quiz as a text button, and its latest score when there is one
- The primary button opens `nextLesson`, and says `Continue`, or `Start` when no lesson
  is read. Its link needs no step: a half-read lesson opens where the player left it
- With no next lesson, the primary button starts the whole-branch quiz, with the text of
  `branchQuizLabel`. Item 8 then shows only the score
- With no lesson and no quiz (`built` is false), there is no primary button and no item 8
- A locked subject keeps the same button. The lesson page already says that it needs a
  subscription
- Each topic link keeps the full sentence of `topicSpoken` as its `aria-label`, and the
  note is `aria-hidden`
- Move `Topic`, `TrackBranch` and what both files use out of `RoleTrack.vue`, into
  `frontend/src/features/role-track/track-branch.ts`

**Work, the words.** Add `subjectStatus(branch)` and `topicNote(topic)` to
`frontend/src/progress.ts`. The two tables under "The words of a status" in
`docs/design/catalogue.md` are the rules, and the first row that fits wins.

**Work, the dashboard,** in `features/learning/LearningDashboard.vue`:
- Make `.learning-next__go` secondary, and give its box the 1 px `--color-border` edge
- Add a prop `namedLessonId`, the lesson that the panel names. Draw nothing when the
  player is new (`isNew`) and the activity is that same lesson at its first step.
  Otherwise a first visit shows two buttons for one lesson

**Out of scope:** the cards below, which stay as they are, and opening another subject.

**Tests that change:** in `role-track.test.ts`, `Next step` and the next lesson now show
twice, in the panel and on the card. Both leave the card in QUIZ-1397, so change no test
for that here. In `e2e/learning.spec.ts`, the first click of the new player is on
`.featured__go`, the primary button. The second one stays on `.learning-next__go`, because
the lesson is then at step 2.

**Acceptance Criteria:**
- `progress.test.ts` has one case for each row of both tables, with literal text, and one
  for `1 lesson`
- A new `featured-subject.test.ts` shows that a subject with 8 of 35 lessons read says
  `Continue`, a subject with none read says `Start`, and a subject with every lesson read
  offers the quiz
- A new player sees the first subject of the track, and a player who read a lesson in it
  still does
- The page has one `.app-button--primary`, before and after the dashboard loads
- A new player sees no `.learning-next`. A player with an open mistake does
- At 1280 px the panel looks like the one in `track-1280.png`

### QUIZ-1397 · Put the subjects on named shelves
**Type:** Feature | **Priority:** P1 | **Status:** ✅ Done
**Depends on:** QUIZ-1396
**Shipped:** 2026-12-31. `SubjectCard.vue` and `shelves.ts`. The page is 1,847 px long for a new player at 1280 px, and `RoleTrack.vue` is about 600 lines.
**Discovered by:** the design review on 2026-12-31. The list of cards is about 4,000 px
long, and its order explains nothing.

**Value alone:** a player sees all twelve subjects on one or two screens, in three groups
that say what each group is for.

**Work:**
- Add `frontend/src/features/role-track/shelves.ts`: the three shelves of
  `docs/design/catalogue.md`, under the track id, and
  `shelvesOf(trackId, branches): { title: string; branches: TrackBranch[] }[]`. A subject
  on no shelf goes on a last shelf, `More subjects`. A track with no shelves gets one,
  `Subjects`, with every subject in the order of the server. An empty shelf is left out
- Add `SubjectCard.vue`: the cover with `--corner-lg`, an `h3`, the text of
  `subjectStatus` in a `.branch__status`, `Subscribers only` in a `.chip` when it is
  locked, and the progress bar. The bar is
  4 px high, in `--cover-base` on `--color-border`, and shows only when a lesson is read.
  It is `aria-hidden`, because the status says the same
- The whole card is one link with the class `branch__link`, to the chapter. Its `<li>`
  keeps the class `branch`, the id `branch-<id>`, the classes `branch--unbuilt`,
  `branch--complete` and `branch--next`, and gets the class of its cover's family
- In `RoleTrack.vue`, replace the `ol.track-list` with one `<section>` a shelf: an `h2`,
  then a `<ul>` of cards. Four columns from 768 px, and two below. The gap is 28 px down
  and 24 px across
- Delete the topic rows, the lesson bars, the other chips and the card footer from
  `RoleTrack.vue`, with their CSS and their functions
- The question is an `h3` too, so in `e2e/support/candidate.ts` make `questionHeading`
  find `#question`, and give the `h3` in `GamePlay.vue` that id

**Tests that change:**
- In `role-track.test.ts`, delete these, because what they test left the page:
  `draws one bar a lesson…`, `names each lesson bar…`, `links each lesson bar…`,
  `shows the lesson count, the latest score…`, `starts a topic quiz from its card row…`,
  `says the state of each topic in a word` and `counts the lessons and the topic quizzes apart`
- Move these to `featured-subject.test.ts`, because the panel shows it now:
  `names a topic row in full…`, `links each topic to its own section…`,
  `draws no topic rows…`, `offers the whole-branch quiz as one button…`,
  `names the branch in each whole-branch quiz button…`, `names the next lesson…`,
  `names what a branch comes after…`, `states both parents…` and
  `says what a built branch measures…`
- `marks a next step once…` and `marks the first built branch not complete…` read `Next step`
  and the next lesson in the panel, not on the card
- `says lessons are coming soon on a branch with none` expects `Quizzes only for now`
- Replace `lists the branches in one ordered list…` with a test of the shelves
- `e2e/contrast.spec.ts` reads `.branch__status`, not `.branch__measures`
- `e2e/progress.spec.ts` reads `1 of 5` in the first `.featured__topic-note`, not `1/5`
- `e2e/role-track.spec.ts` looks for the whole-branch quiz on the chapter page only

**Out of scope:** what a click on a card does. QUIZ-1398 changes it.

**Acceptance Criteria:**
- `shelves.test.ts` shows that each of the twelve branches is on one shelf, in the order
  of the table, that an unknown branch goes to `More subjects`, and that the Backend
  Developer track gets one shelf with its eleven branches
- `RoleTrack.vue` is under 650 lines. It has 1,052 today
- At 1280 px the track page of a new player is under 2,600 px high. At 390 px a shelf has
  two cards in a row, and nothing scrolls sideways
- `e2e/billing.spec.ts` passes with no change
- In grayscale, a complete, a started and an untouched subject still differ in words

### QUIZ-1398 · Open any subject from its card
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1397
**Shipped:** 2026-12-31. A card opened its subject in the panel. The user changed this on the same day: a card links to the page of its subject (QUIZ-1405).
**Discovered by:** the design review on 2026-12-31. The panel shows the next subject
only, so a player leaves the page to see the topics of any other.

**Value alone:** a player compares subjects without leaving the track page.

**Work:**
- In `RoleTrack.vue`, keep the id of the open subject in a `ref`. It starts empty, and
  then the panel shows the same subject as today
- A card links to `#featured`. A click also sets the open subject, and moves the focus to
  the `h2` of the panel, which gets `tabindex="-1"`
- Give the panel `scroll-margin-top: 96px`, so that the header does not cover it
- Mark the open card with `aria-current="true"` and a 3 px `--color-accent` line around its
  cover, 3 px away
- On hover, the cover of a card rises 4 px over 260 ms with `--ease-out`. Put the rule inside
  `@media (prefers-reduced-motion: no-preference)`. The global rule only makes a move instant
- In `e2e/support/candidate.ts` and `e2e/journeys.spec.ts`, open a chapter by a click on
  the card and then on `.featured__chapter`

**Tests that change:** three tests in `role-track.test.ts` read the `href` of
`a.branch__link`: `links the heading of the card…`, `writes the area of a branch…` and
`names its own track…`. They read `.featured__chapter` now.

**Out of scope:** keeping the open subject after a reload, or in the address.

**Acceptance Criteria:**
- A test clicks the Vibe Coding card, and the `h2` of the panel reads `Vibe Coding`
- After that click, the `h2` has the focus, and it is not under the header
- One card at most has `aria-current`
- With the keyboard alone, a player opens a subject and reaches its first topic with two
  Tabs. The first Tab is the link to the chapter
- With reduced motion on, the cover does not move

### QUIZ-1399 · Set the question and its options in one column
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1391
**Shipped:** 2026-12-31. `ButtonGroup.vue` draws one column, and the `grid` direction is gone. The question takes `--type-question`.
**Discovered by:** the design review on 2026-12-31. The options are centered text in two
columns, so the eye jumps between four starting points.

**Value alone:** a player compares the four answers line by line, in every quiz and in
every practice.

**Work:**
- In `components/ButtonGroup.vue`, align an option to the left, with `min-height: 60px`,
  10 px by 22 px of padding, `--corner-lg` and weight 500. Keep its
  `--color-border-control` edge, its hover and its press
- In `GamePlay.vue` and `PracticePage.vue`, pass `direction="vertical"` with a 10 px gap,
  and hold the question and its options to 720 px. Then delete the `grid` direction, which
  nothing uses
- Give the question the "The question" values of the "Type" table, from a new token
  `--type-question`, with `text-wrap: balance`
- On these two screens only, set the setup to `1.1875rem` in `--color-text-secondary`. The
  reviews use the same `.question-setup` class, and they do not change. A code block or a
  table inside a setup does not change

**Out of scope:** what happens after an answer, and the progress row.

**Acceptance Criteria:**
- `e2e/accessibility.spec.ts` (the 3:1 edge) and `e2e/motion.spec.ts` (the press) pass with
  no change
- At 1280 px the four options have the same left edge and the same width
- At 390 px an option with two lines of text is not cut
- `ButtonGroup.vue` does not contain the word `grid`

### QUIZ-1400 · Show the subject's cover beside the question
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1394, QUIZ-1399
**Shipped:** 2026-12-31. `CoverPanel.vue` and `quiz-cover.ts`. A topic quiz from the track keeps its topic, so "Play again" repeats it.
**Discovered by:** the design review on 2026-12-31. The quiz names its subject in 14 px
text, and never its topic.

**Value alone:** a player always sees which subject and which topic they are in, and how
far they are.

**Work:**
- Add `frontend/src/components/CoverPanel.vue`. Its props are `subject`, `title` and an
  optional `eyebrow`, and it has one slot. It shows the eyebrow (1rem, in the light color
  of the cover), the title (1.875rem, 700, white), the slot, and the drawing at the bottom
- In `GamePlay.vue`, add an optional prop `topic`, and pass it from `GamePage.vue`, which
  already holds it. With a topic, the title is the topic in `sentenceCase` and the eyebrow
  is the quiz name. Without one, the title is the quiz name, and there is no eyebrow. A Likert
  quiz has `Personality Assessment` as its eyebrow
- A topic quiz that starts from the dashboard loses its topic today. In `RoleTrack.vue`, send
  the topic as the fourth value of `gameCreated`, and in `GamePage.vue` keep it, both as
  `LessonList.vue` does. "Play again" then repeats that topic, not the whole subject
- Put `Question 3 of 10` and the progress bar in the slot. The bar is 4 px high, in
  `--cover-highlight` on `--cover-mid`
- From 1024 px, two columns: 340 px for the panel, with `--corner-xl`, and the rest for
  the question. Below that, the panel goes on top with no drawing, and is 170 px high or
  less
- Put "Quit to the track" at the top right of the question
- The subject of the cover is the `questionerType`

**Out of scope:** the results screen, and the practice page.

**Tests that change:** `names the quiz beside the question count` looks in the panel.
`starts the topic quiz that the dashboard asks for` expects the topic as a fourth value.

**Acceptance Criteria:**
- A topic quiz of "Hallucination & Fabrication" shows `Hallucination & fabrication` under
  `How LLMs Work`
- A whole-branch quiz shows `How LLMs Work` once
- `Question 1 of 10` is still one readable text, and the helpers in `e2e/support` pass with
  no change
- The 10-question test, which has no cover of its own, shows the plain one
- At 390 × 844, the first option of a question with a three-line setup shows without a scroll

### QUIZ-1401 · Say right or wrong after each answer
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Depends on:** QUIZ-1399
**Shipped:** 2026-12-31. The user said yes on the same day. `GamePlay.vue` shows the verdict, the reason and one button after each answer, with the reply of the Practice page. After the last answer the only way on is the results, so "Quit to the track" is not there.
**Discovered by:** the chosen design. Its question screen shows `Correct`, the reason and
a "Next question" button. Today a quiz goes on at once, and a player learns which answers
were wrong only at the end.

**Decision needed.** The quiz UX audit of 2026-11-11 recorded that no feedback between
questions is on purpose, and this story reverses that. Do not start it before the user
says yes. If the user says no, mark it skipped, and the rest of the epic does not change.

**Value alone:** a player learns from each question while they still remember it.

**Work, in `GamePlay.vue`:**
- For a multiple-choice quiz, do not ask for the next question after an answer. Keep the
  `questionReview` of the reply, and show it in place of the question: a verdict, then
  `QuestionReview` with `why-after-answers`, then a primary `Next question` button.
  `PracticePage.vue` already does this. Copy its reply block, with `lesson-index` and
  `host-address`, and move the focus to the verdict in the same way
- The verdict is `Right` when `userAnswerIndex` equals `correctAnswerIndex`, `Partly right`
  when `partialCredit` is more than 0 on another answer, and `Wrong` otherwise
- "Question 3 of 10" and the bar stay on the question that was answered. They move when the
  next question loads
- On the last answer the button says `See your results`, and only then does the component
  emit `gameOver`
- Send `/api/end-turn` right after the answer, and not after the last one, as today
- A Likert quiz has no right answer, so it still goes on at once
- `QuestionReview` has its own feedback control, so remove `QuestionReport` from this screen

**Out of scope:** the server. Its reply already holds the right answer, the reason and the
sources.

**Tests that change:**
- `e2e/support/candidate.ts`: `answerOne` also clicks the button that the reply shows,
  `/^(Next question|See your results)$/`. `doubleClickFirstOption` waits for the verdict
- `e2e/motion.spec.ts`: the crossfade test clicks `Next question` before it looks
- `e2e/accessibility.spec.ts`: after a failed end-turn, `Next question` shows, not an option
- `e2e/feedback.spec.ts`: the first test opens "Give feedback on this question" in the reply,
  sends it, and still sees the verdict. Then `Next question` opens question 2
- `game-play.test.ts`: a test that expects a second `ask-question` call presses
  `Next question` first, and a test of `gameOver` presses `See your results` first. Of the
  four feedback tests, keep the first. The second counts one `.question-report` after an
  answer. Delete the other two, because the quiz no longer moves on under the form

**Acceptance Criteria:**
- A right answer shows `Right`, and a wrong one shows `Wrong` with both options marked in
  words
- `ask-question` is not called again before `Next question` is pressed
- The score at the end is the same as today for the same ten answers
- Two fast clicks on an option still send one answer
- A test in `game-play.test.ts` shows that a Likert quiz asks its next question with no
  extra click. No track holds one today, so the browser cannot show it

### QUIZ-1402 · Give the results the same cover and a clear order
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1392, QUIZ-1400
**Shipped:** 2026-12-31. The results stand beside the cover, left-aligned, with one filled button.
**Discovered by:** the design review on 2026-12-31. The results are centered text and a
stack of four wide buttons, and they do not look like the end of the quiz that the player
just took.

**Value alone:** a player sees the score, what to do next and what went wrong, in that
order.

**Work:**
- In `GameOver.vue`, use the two columns of QUIZ-1400: `CoverPanel` with the same title and
  eyebrow, and the results beside it, aligned to the left
- Put the four buttons in one row that wraps, not in a 448 px column
- Remove `mx-auto` from the rating box. It is in `components/RankedGameOver.vue`,
  `components/RoleTestGameOver.vue`, and the `GameOver.vue` of `quizzes/developer`,
  `quizzes/folklore` and `quizzes/grade-the-claim`
- Keep the four `.enter-step` parts and their order. The panel is not one of them

**Out of scope:** the text of each quiz's results, the rating, and the two dialogs.

**Acceptance Criteria:**
- `e2e/motion.spec.ts` (three staged parts) and `e2e/journeys.spec.ts` pass with no change
- "Review your answers" is the only filled button
- At 1280 × 720, after a whole-branch quiz, the score and "Review your answers" show without
  a scroll
- `resolves-its-own-views.test.ts` passes with no change, so every other quiz still finds
  its own results

### QUIZ-1403 · Open each chapter with its cover
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1394
**Shipped:** 2026-12-31. `LessonList.vue` opens with the cover, 120 px high on a phone.
**Discovered by:** the design review on 2026-12-31. A card and the page that it leads to
have nothing in common, so a click feels like leaving.

**Value alone:** a player sees that they arrived at the subject that they picked.

**Work, in `features/lessons/LessonList.vue`:**
- Above the first topic, put `SubjectCover` beside the title, the counts, "See your
  progress" and the buttons. The cover is 280 px wide, with `--corner-lg`. Below 640 px it
  goes on top, 120 px high
- The subject of the cover is `branch.id`. A page with no branch has no cover
- Give the title `--type-2xl` from 640 px, and `--type-xl` below
- Draw a block of the same size while the page loads, so that nothing jumps (QUIZ-709)

**Out of scope:** the topic sections, the lesson rows and the lesson page.

**Acceptance Criteria:**
- `/?lessons=llm_fundamentals` shows the cover of How LLMs Work
- `lesson-list.test.ts` passes with no change to a test that exists
- "Back to the track" is still the first link of the page
- At 390 px, the title and the Start button show without a scroll

### QUIZ-1404 · Say "subject" in place of "branch"
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1397
**Shipped:** 2026-12-31. A player reads "subject" everywhere. `e2e/words.spec.ts` reads five pages and finds no "branch".
**Discovered by:** the design review on 2026-12-31. The new page says "12 subjects", and
other pages call the same thing a "branch". A developer can read that as a Git branch.

**Value alone:** a player meets one word for one thing.

**Work:**
- Change what a player reads. Do not rename a type, a class, an id, a function or an API
  field
- `Take the whole-branch quiz` becomes `Take the subject quiz`, `Retake the whole-branch
  quiz` becomes `Retake the subject quiz`, `Whole-branch quiz` becomes `Subject quiz`, and
  `Branch progress` becomes `Subject progress`
- In every other sentence, "branch" becomes "subject"
- The text is in `RoleTrack.vue`, `FeaturedSubject.vue`, `LearningDashboard.vue`,
  `AnswerAccuracy.vue`, `SubjectFilter.vue`, `LessonList.vue`, `LessonPage.vue`,
  `ProgressPage.vue`, `QuizStatistics.vue`, `progress.ts`, `billing.ts` and `domain/src/recommendation.ts`
- After the change in the domain, run its build. It writes `server/src/domain/dist`, which
  is committed. Never edit that folder by hand
- In `CONTEXT.md`, add to **Branch** that a player reads "subject"

**Out of scope:** the word "track", and the text of lessons and questions.

**Acceptance Criteria:**
- A new e2e test opens the track, the chapter of How LLMs Work, its progress page, Mistakes
  and Reviews, and finds no "branch" in the text of `main`, in any case
- `e2e/billing.spec.ts` expects `This subject needs a subscription.`
- The tests of the root, the domain, the server and the frontend pass, with new text only

### QUIZ-1405 · Decide the details that the E108 review questioned
**Type:** Design | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** QUIZ-1398, QUIZ-1403
**Shipped:** 2026-12-31. The user decided all three. A subject card links to the page of its subject. The name and the topics of the open subject end with a "›". The chapter cover stays 120 px high on a phone, because the drawing is decoration and the lessons matter more.
**Discovered by:** the interface review of E108 on 2026-12-31. The stories asked for each of
these, so the build followed them.

**Value alone:** each detail is settled, or changed in a few lines.

**Decided on 2026-12-31:** a click on a subject card opens the page of that subject, and not
the panel. The card is a plain link now, so Ctrl-click opens a new tab. The panel always
shows the next subject of the player.

**Work:** decide each one that is left, and change it if the answer is yes:
- The subject name and the topic rows of the open subject underline only on hover, so on a
  phone nothing says that they are links. An `aria-hidden` "›" after each would say it
- At 390 px the 120 px chapter cover crops its drawing. How LLMs Work shows three of its
  seven bars. An 8:5 cover would show all of it, about 100 px higher

**Acceptance Criteria:**
- Each detail has a decision here, and the code and `docs/design/catalogue.md` agree with it

### QUIZ-1406 · Give the question screen a main heading
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Depends on:** none
**Shipped:** 2026-12-31. The question is the `h1` in `GamePlay.vue`, and the verdict is the `h1` of the reply that takes its place. An answer option has the 3 px ring.
**Discovered by:** the interface review of E108 on 2026-12-31. It is older than E108. The
question in `GamePlay.vue` is an `h3`, and the screen has no `h1` or `h2`, so a screen reader
that jumps by heading finds no title of the page. The answer options also keep a 2 px focus
ring, where every other control has the 3 px ring of QUIZ-1392.

**Value alone:** a player with a screen reader or a keyboard finds the question as easily
as any other page.

**Acceptance Criteria:**
- The question is the `h1` of the screen, and it looks the same
- `ButtonGroup.vue` uses the ring of `AppButton.vue`

## Summary Table

| ID | Title | Epic | Priority | Complete? |
|----|-------|------|----------|-----------|
| QUIZ-1391 | Give every screen the Catalogue colors and font | E108 The Catalogue Design | P1 | Yes |
| QUIZ-1392 | Give every button the pill shape and one focus ring | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1393 | Put the site name and the links in one plain header | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1394 | Give each subject its own cover | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1395 | Open the track page with its name, one line and the test | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1396 | Show the next subject open, with one filled button | E108 The Catalogue Design | P1 | Yes |
| QUIZ-1397 | Put the subjects on named shelves | E108 The Catalogue Design | P1 | Yes |
| QUIZ-1398 | Open any subject from its card | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1399 | Set the question and its options in one column | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1400 | Show the subject's cover beside the question | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1401 | Say right or wrong after each answer | E108 The Catalogue Design | P2 | Yes |
| QUIZ-1402 | Give the results the same cover and a clear order | E108 The Catalogue Design | P3 | Yes |
| QUIZ-1403 | Open each chapter with its cover | E108 The Catalogue Design | P3 | Yes |
| QUIZ-1404 | Say "subject" in place of "branch" | E108 The Catalogue Design | P3 | Yes |
| QUIZ-1405 | Decide the details that the E108 review questioned | E108 The Catalogue Design | P3 | Yes |
| QUIZ-1406 | Give the question screen a main heading | E108 The Catalogue Design | P3 | Yes |

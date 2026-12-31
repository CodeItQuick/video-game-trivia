# Backlog — Lesson System and UI

> Epics: E38, E40, E43, E44, E46, E48, E49, E50, E51. The index of all epics and the rules are in [README.md](README.md).

---

## E38 — Study Material

**E38 is complete, 2026-11-08.** Agents & Tool Use has 26 lessons. Only
`-28` and `-30` have no lesson, and QUIZ-494 decides which ledger keeps
them. QUIZ-553 to QUIZ-560 wrote 23 lessons in eight batches, and each batch
was read sentence by sentence against its claim rows. The user waived the read
of each batch on 2026-11-08 and reads the work before the push. The runs added
14 gaps to `writing-a-lesson`. They also found four graphic defects, QUIZ-561
to QUIZ-564, and all four are fixed: flows draw top down and fit their column,
edge labels read clearly, bar labels wrap, and bars show their unit.

Filed on 2026-11-01 from a planning question: how can the AI-Assisted Developer
quizzes carry slides or learning material? The user chose generated study pages
and a folklore page over hand-written links and slides.

**The content already exists.** Every ledger in `docs/research/practice/` holds
the claim, the grade, the boundary and the sources for each question it keys.
`scripts/generate-citations.mjs` already turns the ledgers into
`domain/src/generated/practice-citations.ts`, and `QuestionReview.vue` shows
the evidence after each answer. A player sees it only after a wrong answer, and
one question at a time.

**Changed 2026-11-07: lessons replace the generated pages.** This epic first said
"The pages are generated, never written by a model", because QUIZ-489 found that
no script checks that a key is true. The user then asked for pages that teach a
mechanism, with graphics and practical steps, and ledger rows cannot give those.
A model can draft a lesson, and the user reads each batch before it ships. The
design is `docs/notes/2026-11-07-lesson-format.md`, and each ticket below is its own
brief.

**The risk is accepted.** A lesson teaches the keyed claims, so a score measures
study as well as prior knowledge. The user accepted this on 2026-11-07. A lesson
never shows question text, and a sitting never shows a lesson.

**Rules for every E38 ticket.** Each dispatch includes this block. One ticket is one
subagent task, and the ticket is the whole brief.

- A lesson never shows question text, and a sitting never shows a lesson.
- A lesson stores claim ids, not question references. A lesson stores no HTML, SVG,
  Mermaid text or image.
- A lesson has 600 to 900 words of prose. Each prose paragraph has 3 to 5 sentences, and
  the `apply` list is exempt. One lesson teaches one mechanism.
- Each `strong` or `moderate` claim in a bank belongs to one lesson of that bank.
- A lesson teaches only `strong` and `moderate` claims as fact. It labels `contested`
  claims as disagreement. It uses `folklore` only in `myth`. It does not use
  `unsupported` or `retired` claims.
- The question count includes only stems with the same `area` as the lesson.
- Do not edit `server/src/domain/dist` by hand. Build `domain/`, and commit the output.
- Write the production code first, then the tests. Load `writing-tests` before each
  test file. Expected values are literals.
- Commit summaries use Arlo's notation. A feature over 8 lines takes `!`. End each
  message with the attribution line. Do not push.
- Read `docs/notes/2026-11-07-lesson-format.md` if a ticket does not answer a question.


---

### QUIZ-491 · Generate a study page for each category of a ledger-backed bank
**Type:** Feature | **Priority:** P3 | **Status:** ⏭️ Skipped

**Skipped 2026-11-07, before any work started.** QUIZ-539 to QUIZ-547 replace it with
lessons, because generated rows cannot give a mechanism, graphics or practical
steps. Two study pages for each branch would be two routes to the same claims.
Revisit if the user cannot read each lesson batch, because a generated page needs
no reader.

**Discovered by:** a planning question on 2026-11-01 about learning material for
the AI-Assisted Developer track.

**Value alone:** a player on `?track=ai-assisted-developer` can open a page for
a Context & Retrieval or How LLMs Work category and read the claims that the
category tests, each with its boundary and its sources, before a sitting.

A claim gets its category from the questions it keys: the `Questions` column
names the tier file and index, and that question carries the category tag. Banks
that declare no categories yet get pages when their depth epic declares them.

**Acceptance Criteria:**
- A generator script builds the pages from the ledgers, like
  `generate-citations.mjs`, and its output is a generated file that nobody edits
- Each category that a `*-categories.ts` file declares for an AI bank has one
  page, reachable from its branch on the track
- A page lists each `strong` and `moderate` claim that keys a question in that
  category, with its grade, its boundary and its source links
- Claims that key no question are left out, and the generator prints their count
  for each area
- No page text comes from anywhere other than a ledger row or a category name
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

---

### QUIZ-492 · Show the folklore an area's distractors encode
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `f97c685`. `?folklore=<area>` lists the folklore rows of an AI area, with the claim and the boundary text, and shows no question text. `scripts/generate-citations.mjs` now also writes `domain/src/generated/folklore-claims.ts` from the ledgers, because `citationsByStem` omits rows that no question keys, for example 5 of the 14 rows in `agentic_coding`. `--check` covers the new file. `/api/track` gives `folkloreCount`, and all 12 AI branches show the link. The ledgers record no structured contradicting claim, so the page shows only the boundary text. QUIZ-549 holds that gap.
**Discovered by:** a planning question on 2026-11-01 about learning material for
the AI-Assisted Developer track.

**Value alone:** a player can read, for one area, the beliefs that sound right
but that the evidence does not support, and why each fails. Only this app has
that list, because the ledgers grade folklore to supply distractors.

**Acceptance Criteria:**
- Each AI area with at least one `folklore` row has one page, reachable from its
  branch on the track
- A page lists each `folklore` claim with its boundary, and names the
  `strong` or `moderate` claim that contradicts it where the ledger records one
- The page is generated from the ledger, and no text comes from anywhere else
- An area with no `folklore` row shows no link
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`

---

### QUIZ-539 · Read a lesson at its own link
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** Domain lesson data and `GET /api/lessons/:id` in `domain/src/lessons/` and `server/src/app.js`, with `frontend/src/features/lessons/LessonPage.vue` at `?lesson=<id>`. Commit `8fe64c6`. Graphics show `alt` text until QUIZ-544 to QUIZ-546.
**Model:** sonnet

**Value alone:** `?lesson=tool-selection` opens a lesson with its text, claims, grades,
sources and question count. Each graphic shows its `alt` text until a later ticket draws
it. The cost without it: a player sees evidence only after a sitting.

**Create:**
- `domain/src/lessons/lesson.ts`: `Graphic` and `Lesson`, with the shapes in the
  "The schema" section of the design note.
- `domain/src/lessons/agentic_coding.ts`: `export const toolSelection: Lesson`, copied
  from the design note. The first `toggle` state has 80 items with invented tool names,
  and exactly 7 items marked `warn`. The second has 5 items, and 1 item marked `good`.
- `domain/src/lessons/index.ts`: `export const allLessons: readonly Lesson[] = [toolSelection]`.
- `domain/src/lessons/lesson-view.ts`, with these exports:
  - `type Citations = Readonly<Record<string, PracticeCitation[]>>`
  - `claimsById(citations: Citations): Map<string, PracticeCitation>`
  - `areaOf(branchId: string): string`, which replaces each `-` with `_`.
  - `buildLessonView(lesson: Lesson, citations: Citations, tracks: readonly RoleTrack[]): LessonView`
  - `LessonView` is `Lesson` plus these fields:
    - `claims: { claimId; claim; grade; boundary; sources }[]`, in `claimIds` order
    - `questionCount: number`
    - `branchId: string | null`
    - `trackId: string | null`
- `frontend/src/lesson-link.ts`:
  - `type LessonLink = { kind: 'none' } | { kind: 'lesson'; id: string }`
  - `lessonLinkFromLocation(search: string): LessonLink`, with the pattern of
    `trackFromLocation`. It never throws, and an empty param gives `none`.
- `frontend/src/features/lessons/lesson-types.ts`: copies of `Graphic` and `LessonView`,
  as `question-review-types.ts` copies the domain shapes.
- `frontend/src/features/lessons/graphics/GraphicView.vue`: props `graphic`, `alt`. For
  now it shows `alt` in a paragraph, and later tickets add each kind.
- `frontend/src/features/lessons/LessonPage.vue`: props `hostAddress`, `lessonId`.
- `frontend/src/components/grade-class.ts`: move `gradeClass` from `QuestionEvidence.vue`
  with no change to its values, and import it from both components.

**Modify:**
- `server/src/app.js`: require `allLessons` and `buildLessonView`. After the
  `/api/track` route, add `GET /api/lessons/:id`. It gives the `LessonView`, or 404 with
  `{ error: 'Lesson not available' }`. It needs no player id and no token.
- `frontend/src/pages/GamePage.vue`:
  - Add `'lesson'` to `HomePage`.
  - If `lessonLinkFromLocation` does not give `none`, `requestedTrack` is `null` and
    `homePage` is `'lesson'`. A navbar click then goes to `?track=<id>`.
  - Load `LessonPage` with `defineAsyncComponent`.

**Behavior of `LessonPage`:**
- Draw in order: `title`, `idea`, `show`, `why`, `evidence`, `myth`, `apply`, sources.
- If `show.illustrative` is true, show the label "Example".
- For each claim, show its grade with `gradeClass`, and its source links.
- If a claim is `contested`, show the label "The evidence disagrees".
- If an `apply` step has no `claimId`, show the label "Ungraded advice".
- Show "1 question" or "N questions".
- If `trackId` is not null, show a link to `?track=<trackId>`. If it is null, link to `/`.
- On a 404, show "Lesson not found" and a link to `/`, with no lesson content.
- On another failure, show an error with "Try again", as `RoleTrack.vue` does.

**Tests:**
- `domain/tests/lessons.test.ts`:
  - `allLessons.map(l => l.id)` equals `['tool-selection']`.
  - The first state has 80 items and 7 `warn` items. The second has 5 items.
- `domain/tests/lesson-view.test.ts`, with a small citation fixture:
  - A stem with two listed claims counts once.
  - A stem whose listed claim has another `area` does not count.
  - `areaOf('agentic-coding')` is `'agentic_coding'`.
  - An area with no branch gives `branchId` and `trackId` of `null`.
  - On real data, `buildLessonView(toolSelection, citationsByStem, roleTracks)` gives
    `questionCount` 1, `branchId` `'agentic-coding'`, `trackId` `'ai-assisted-developer'`.
- `server/tests/lessons.test.js`, with `readyApp`:
  - `/api/lessons/tool-selection` gives `questionCount` 1.
  - `/api/lessons/nope` gives status 404.
- `frontend/test/lesson-link.test.ts`:
  - `?lesson=tool-selection` gives `{ kind: 'lesson', id: 'tool-selection' }`.
  - `?lesson=` and `''` give `{ kind: 'none' }`.
- `frontend/test/features/lessons/LessonPage.test.ts`, with `test/support/fetch-stubs.ts`:
  - A fixture with one claim-free step shows "Ungraded advice" once.
  - A `contested` claim shows "The evidence disagrees".
  - The page shows "1 question" and a link to `?track=ai-assisted-developer`.
  - A 404 shows "Lesson not found" and no idea text.
- `frontend/test/pages/GamePage.test.ts`: add a stub for `LessonPage`. With
  `?lesson=tool-selection`, it shows `LessonPage`, and not `RoleTrack`.

**Run:** the named tests in each package. Then `npm run build` in `domain/` and in
`frontend/`, and `npm run lint:domain`.

**Commit:** `! F Serve a lesson and read it at its own link`

### QUIZ-543 · Reject an invalid lesson at build
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `domain/src/lessons/lesson-check.ts` and `scripts/check-lessons.mjs`, run at the end of the domain build. Commit `4069075`. The first build reported 39 `agentic_coding` claims with no lesson.
**Depends on:** QUIZ-539
**Model:** sonnet

**Value alone:** the domain build fails on a lesson that breaks the design rules, and it
reports the claims that have no lesson. The cost without it: nothing enforces the grade
rules, and a lesson can show a question stem.

**Create:** `domain/src/lessons/lesson-check.ts`, `scripts/check-lessons.mjs`.

**Modify:** `domain/package.json`. The `build` script ends with
`&& node ../scripts/check-lessons.mjs`.

**`lessonProblems(lessons: readonly Lesson[], citations: Citations): string[]`** returns
exactly these messages:

| Condition | Message |
|-----------|---------|
| A `claimIds` entry is not in `citations` | `<id>: unknown claim <claimId>` |
| A claim in a graphic, a myth or an `apply` step is not in `claimIds` | `<id>: <claimId> is used but not in claimIds` |
| The `myth` claim is not `folklore` | `<id>: myth <claimId> is not folklore` |
| A `folklore` claim in `claimIds` is not the `myth` claim | `<id>: folklore claim <claimId> is not the myth` |
| A claim in `claimIds` is `retired` or `unsupported` | `<id>: claim <claimId> is <grade>` |
| `String(value)` of a `bars` value is not in the text of its claim | `<id>: bars value <value> is not in the text of <claimId>` |
| Any string in the lesson contains a key of `citations` | `<id>: text contains the question stem "<stem>"` |
| The prose is outside 600 to 900 words | `<id>: <n> words, outside 600 to 900` |
| A claim with `area === lesson.area` is in two lessons of that area | `<id>: claim <claimId> is also in <otherId>` |

**`claimsWithoutLesson(lessons, citations, area): string[]`** returns the sorted `strong`
and `moderate` claim ids of that area that key a question and are in no lesson.

**`scripts/check-lessons.mjs`:**
- Use `createRequire` to load `server/src/domain/dist/lessons/lesson-check.js`,
  `lessons/index.js` and `generated/practice-citations.js`.
- Print each problem, and exit with 1 if a problem exists.
- For each area with a lesson, print `<area>: <n> claims have no lesson`.

**Tests:** `domain/tests/lesson-check.test.ts`:
- One passing fixture gives `[]`.
- One changed fixture for each row of the table gives its exact message.
- `claimsWithoutLesson` leaves out `folklore` claims, other areas, and claims in a lesson.
- `lessonProblems(allLessons, citationsByStem)` equals `[]`.

**Run:** `npx vitest run tests/lesson-check.test.ts`, then `npm run build`, in `domain/`.
The build prints the line for `agentic_coding`.

**Commit:** `! F Fail the domain build on an invalid lesson`

### QUIZ-544 · Draw the toggle and table graphics
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `ToggleGraphic.vue` with `reka-ui` and `TableGraphic.vue` in `frontend/src/features/lessons/graphics/`, selected by `GraphicView.vue`. Commit `be4820c`.
**Depends on:** QUIZ-539
**Model:** sonnet

**Value alone:** the tool selection lesson shows the 80 and 5 tool toggle. The cost
without it: the reader gets a sentence where the design needs a demonstration.

**Create** in `frontend/src/features/lessons/graphics/`: `ToggleGraphic.vue`, `TableGraphic.vue`.

**Modify:** `GraphicView.vue`. It selects a component by `graphic.kind`, and any other
kind keeps the `alt` paragraph.

**Behavior:**
- `ToggleGraphic` uses `ToggleGroupRoot` and `ToggleGroupItem` from `reka-ui`, in `single`
  mode. This is the first use of `reka-ui` in `src`.
- It shows `prompt`, one control for each state, each item of the open state, and the
  caption of that state. The first state opens first.
- A reader cannot close all the states. An empty value keeps the current state.
- A `warn` item and a `good` item use different colors and a text mark, because color
  alone does not carry meaning.
- `TableGraphic` uses a native `table`, with `th scope="col"`. It sits in a container with
  `overflow-x-auto`.

**Tests:** `frontend/test/features/lessons/graphics.test.ts`:
- `ToggleGraphic` with the 80 and 5 fixture shows 80 items. A click on the second control
  shows 5 items and the second caption.
- A second click on the open control still shows 5 items.
- `TableGraphic` shows each header and each cell, and its wrapper has `overflow-x-auto`.
- `GraphicView` with `kind: 'bars'` still shows the `alt` text.

**Run:** `npx vitest run --environment jsdom test/features/lessons/graphics.test.ts` in
`frontend/`, then `npm run build`.

**Commit:** `! F Draw the toggle and table lesson graphics`

### QUIZ-545 · Draw the bars graphic with Chart.js
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `BarsGraphic.vue` and `bar-chart-config.ts`, with `chart.js` and `vue-chartjs`. Commit `974fe45`. Chart.js is in the lazy `LessonPage` chunk at 58.94 kB gzip. The main chunk is 66.58 kB gzip.
**Depends on:** QUIZ-544
**Model:** sonnet

**Value alone:** the lesson shows its measured result as a chart. The cost without it: the
reader must compare numbers in a sentence.

**Modify:** `frontend/package.json`. Run `npm install chart.js vue-chartjs` in `frontend/`.
Modify `GraphicView.vue` to draw `bars`.

**Create** in `frontend/src/features/lessons/graphics/`: `bar-chart-config.ts`, `BarsGraphic.vue`.

**`barChartConfig(graphic, colors: { bar: string; text: string }): { data; options }`:**
- `data.labels` are the bar labels.
- `data.datasets` has one dataset: `label` is `unit`, `data` holds the values, and
  `backgroundColor` is `colors.bar`.
- `options.indexAxis` is `'y'`, so that long labels fit at phone width.
- `options.responsive` is `true`, and `options.maintainAspectRatio` is `false`.
- `options.scales.x.min` is `0`. A truncated axis is not allowed.
- `options.plugins.legend.display` is `false`.

**`BarsGraphic.vue`:**
- Register only `BarController`, `BarElement`, `CategoryScale`, `LinearScale` and `Tooltip`.
- Read `--color-sage` and `--color-text-secondary` with `getComputedStyle`.
- Give the canvas `role="img"` and `aria-label` with the `alt` text.
- Set the wrapper height from the number of bars, with 48 px for each bar.
- Show `graphic.note` below the chart if it exists.
- If the chart fails, use `onErrorCaptured` to show the `alt` text and each label and value.

**Tests:** add to `graphics.test.ts`:
- For the 13.62 and 43.13 fixture, `barChartConfig(...).data.datasets[0].data` equals
  `[13.62, 43.13]`.
- `options.scales.x.min` is `0`, and `options.responsive` is `true`.
- With a stub of `vue-chartjs` `Bar` that throws, `BarsGraphic` shows the `alt` text and
  `13.62`.

A canvas does not draw in `jsdom`, so the tests target the function and the fallback.

**Run:** the named test file, then `npm run build` in `frontend/`. Report the size of the
lesson chunk from the build output, and confirm that the main chunk does not include
Chart.js.

**Commit:** `! F Draw the bars lesson graphic with Chart.js`

### QUIZ-546 · Draw the flow graphic with Mermaid
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `FlowGraphic.vue` and `mermaid-source.ts`, with `mermaid`. Commit `4fac307`. Mermaid is in its own lazy chunk, and the main chunk has no Mermaid string. The fit at 375 px is unchecked until QUIZ-542.
**Depends on:** QUIZ-544
**Model:** sonnet

**Value alone:** a lesson can show a pipeline with branches. The cost without it: QUIZ-542
cannot use a `flow` graphic.

**Modify:** `frontend/package.json`. Run `npm install mermaid` in `frontend/`. Modify
`GraphicView.vue` to draw `flow`.

**Create** in `frontend/src/features/lessons/graphics/`: `mermaid-source.ts`, `FlowGraphic.vue`.

**`mermaidSource(graphic): string`:**
- Map each node id to `n0`, `n1` and so on, so that an author id cannot break the syntax.
- Replace `"` in a label with `#quot;`.
- A node line is `  n0["Label"]`. An edge line is `  n0 --> n1`, or `  n0 -->|"Label"| n1`.
- If `highlight` exists, end with `  style n1 stroke-width:3px`.
- An edge that names an unknown node throws an `Error`. The domain check does not cover
  this, so the function must not build a wrong diagram.

**`FlowGraphic.vue`:**
- Import `mermaid` with a dynamic `import()` in `onMounted`.
- Call `initialize` with `startOnLoad: false`, `securityLevel: 'strict'`, and
  `themeVariables` from `--color-sage` and `--color-text-secondary`.
- Put the rendered SVG in a container with `overflow-x-auto`.
- Give the container `role="img"` and `aria-label` with the `alt` text.
- If the import or the render fails, show the `alt` text and the labels in an ordered list.

**Tests:** add to `graphics.test.ts`:
- For nodes `task` "Task" and `filter` `The "filter"`, an edge `task` to `filter`, and
  highlight `filter`, `mermaidSource` equals
  `'flowchart LR\n  n0["Task"]\n  n1["The #quot;filter#quot;"]\n  n0 --> n1\n  style n1 stroke-width:3px'`.
- An edge label gives `  n0 -->|"Yes"| n1`.
- An edge to an unknown node throws.
- With a mocked `mermaid` that rejects, `FlowGraphic` shows each label and the `alt` text.
- With a mocked `mermaid` that resolves, the SVG container has `overflow-x-auto`.

**Run:** the named test file, then `npm run build` in `frontend/`. Confirm that the main
chunk does not include Mermaid.

**Commit:** `! F Draw the flow lesson graphic with Mermaid`

### QUIZ-540 · Find a branch's lessons from the track page
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `LessonList.vue` at `?lessons=<area>`, `GET /api/lessons?area=`, `lessonCount` on each `/api/track` branch, and the "Lessons" link in `RoleTrack.vue`. Commit `cec2026`.
**Depends on:** QUIZ-539
**Model:** sonnet

**Value alone:** a player on the track page can open the lessons for a branch, with no
shared link. The cost without it: a lesson exists only for a person who has its URL.

**Modify:**
- `domain/src/lessons/lesson-view.ts`:
  - `lessonSummaries(lessons, area, citations): { id; title; questionCount }[]`
  - `lessonCountFor(lessons, area): number`
- `server/src/app.js`:
  - Add `GET /api/lessons?area=<area>`, registered before `/api/lessons/:id`. It gives
    `{ lessons, branchId, trackId }`. An unknown area gives an empty list, and nulls.
  - In the `/api/track` branch map, add `lessonCount: lessonCountFor(allLessons, areaOf(branch.id))`.
- `frontend/src/lesson-link.ts`: add `{ kind: 'list'; area: string }`, read from
  `?lessons=`. `?lesson=` wins over `?lessons=`.
- `frontend/src/pages/GamePage.vue`: add `'lesson-list'`, and load `LessonList` with
  `defineAsyncComponent`.
- `frontend/src/features/role-track/RoleTrack.vue`: add `lessonCount` to the branch type.
  If `branch.lessonCount > 0`, show a link with the text "Lessons" and the id
  `lessons-branch-<id>` to `?lessons=<area>`. The link is beside the start button.

**Create:** `frontend/src/features/lessons/LessonList.vue`, with props `hostAddress`, `area`.
- Each lesson title links to `?lesson=<id>`, and shows "1 question" or "N questions".
- A link goes back to `?track=<trackId>`, or to `/` if it is null.
- An empty list shows "No lessons yet", and the link back.
- A failed request shows an error with "Try again".

**Tests:**
- `domain/tests/lesson-view.test.ts`: `lessonSummaries` lists only the area. `lessonCountFor`
  gives 1 for `agentic_coding` and 0 for `prompting`.
- `server/tests/lessons.test.js`: `?area=agentic_coding` gives one lesson with
  `questionCount` 1 and `trackId` `'ai-assisted-developer'`. `?area=nope` gives `lessons: []`.
- `server/tests/role-track.test.js`: on the AI track, the `agentic-coding` branch has
  `lessonCount` 1, and the `prompting` branch has 0.
- `frontend/test/lesson-link.test.ts`: `?lessons=agentic_coding` gives the `list` kind.
  `?lesson=a&lessons=b` gives the `lesson` kind.
- `frontend/test/features/lessons/LessonList.test.ts`: the title link, the count text, the
  empty list, and the back link.
- `frontend/test/features/role-track/RoleTrack.test.ts`: `lessonCount: 1` shows the link
  with href `?lessons=agentic_coding`. `lessonCount: 0` shows no link.
- `frontend/test/pages/GamePage.test.ts`: `?lessons=agentic_coding` shows `LessonList`.

**Run:** the named tests. Then `npm run build` in `domain/` and in `frontend/`, and
`npm run lint:domain`.

**Commit:** `! F List a branch's lessons from the track page`

### QUIZ-541 · Link a question review to its lessons
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `GET /api/lesson-index`, fetched by `QuestionHistory.vue` and shown under "Learn more" in `QuestionEvidence.vue`. Commit `4decf02`. A failed index request shows no error.
**Depends on:** QUIZ-539
**Model:** sonnet

**Value alone:** a player who reviews a wrong answer can open the lesson for that claim.
The cost without it: a lesson does not reach the player when it helps most.

**Modify:**
- `domain/src/lessons/lesson-view.ts`: `lessonIndex(lessons): Record<string, { id: string; title: string }[]>`,
  keyed by claim id.
- `server/src/app.js`: add `GET /api/lesson-index`, which gives that result. Register it as
  a static route. It needs no player id and no token.
- `frontend/src/features/lessons/lesson-types.ts`: add `LessonIndex`.
- `frontend/src/features/game-over/QuestionHistory.vue`: fetch the index in a request
  separate from the history request. If it fails, the index stays `{}`, and the screen
  shows no error. Pass it to `QuestionReview`.
- `frontend/src/components/QuestionReview.vue`: add the optional prop `lessonIndex`, and
  pass it to both `QuestionEvidence` uses.
- `frontend/src/components/QuestionEvidence.vue`: add the optional prop `lessonIndex`.
  Collect the lessons for the claims of the review, with no duplicate ids. Under the
  heading "Learn more", show one link for each lesson to `?lesson=<id>`, with
  `target="_blank"` and `rel="noopener"`.

**Known limit:** QUIZ-247 applies. A stem that two banks share can link to the lesson of
the other bank. Do not fix that here.

**Tests:**
- `domain/tests/lesson-view.test.ts`: for two lessons that share a claim, `lessonIndex`
  gives both, in lesson order.
- `server/tests/lessons.test.js`: `/api/lesson-index` gives
  `[{ id: 'tool-selection', title: 'How an agent chooses a tool' }]` for `agentic_coding-26`.
- `frontend/test/components/QuestionEvidence.test.ts`:
  - A claim in two lessons shows two links.
  - Two claims of one lesson show one link.
  - A claim in no lesson shows no "Learn more" heading.
  - No `lessonIndex` prop shows no heading.
- `frontend/test/features/game-over/QuestionHistory.test.ts`: with `/api/lesson-index`
  rejected, each review renders and no error shows.

**Run:** the named tests. Then `npm run build` in `domain/` and in `frontend/`.

**Commit:** `! F Link a question review to its lessons`

### QUIZ-542 · Write the first lesson batch
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `8e38014` and `9cb5535`. Two `agentic-coding` lessons: `later-turn-breaks` with a `flow` (claims -12 and -13, 2 questions) and `group-of-agents` with a `table` (claims -21, -22, -23, myth -25, 3 questions). `FlowGraphic.vue` now uses the `base` theme, because node text drew white on white, and `useMaxWidth: false`, because text shrank to 6.7 px at 375 px. The decision log is `docs/notes/2026-11-07-lesson-decision-log.md`. No page scrolls sideways at 375 px. The user read the batch on 2026-11-08 and accepted it as written, then filed QUIZ-550 for a rewrite in their blog voice.
**Depends on:** QUIZ-543, QUIZ-545, QUIZ-546, QUIZ-540, QUIZ-541
**Model:** opus

**Value alone:** Agents & Tool Use has three lessons that the user read. The cost without
it: no run exists to extract a skill from.

**Modify:** `domain/src/lessons/agentic_coding.ts`, `domain/src/lessons/index.ts`.

**Create:** `docs/notes/2026-11-07-lesson-decision-log.md`.

**Steps:**
1. Get the candidates from the `check-lessons.mjs` output and the ledger
   `docs/research/practice/agentic_coding.md`.
2. Choose `strong` or `moderate` claims for two different mechanisms. Neither mechanism
   is tool selection.
3. Write one lesson with a `flow` graphic as `show`, and one with a `table` graphic.
4. Write one log line each time you stop to decide: the question, the choice, and the
   reason. Do not tidy the log. QUIZ-547 uses it as evidence.
5. Read each claim row and its boundary before you write text. A lesson must not state
   more than its claim states.
6. Build `domain/`, start the app, and look at the three lessons at desktop width and at
   375 px. Take a screenshot of each.
7. **Stop.** Report the lessons and the screenshots to the controller. The controller asks
   the user to read the batch.
8. Apply the user's changes, and log each one.

**Acceptance Criteria:**
- `npm run build` in `domain/` exits 0, so `lessonProblems` is empty.
- Each graphic draws at both widths, and the page does not scroll sideways at 375 px.
- The user said that the batch can ship.
- The log has a line for each decision.

**Commit:** `! C Add two agentic coding lessons`

### QUIZ-547 · Extract the writing-a-lesson skill and close the first batch
**Type:** Process | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `4c20a86`. `.claude/skills/writing-a-lesson/SKILL.md` carries the process from the QUIZ-542 and QUIZ-550 runs and their decision log, with the stop for the user's read as a required step. `scripts/claims-without-lesson.mjs` lists the claims of an area that no lesson teaches, because `check-lessons.mjs` prints only a count. `CONTEXT.md` defines a lesson and states the accepted risk. `validate-skill.mjs` exits 0 with one warning for the missing seam table. The skill is not yet tested on a fresh batch.
**Depends on:** QUIZ-542, QUIZ-550
**Model:** opus

**Value alone:** every later lesson has a repeatable process. The cost without it: each
batch decides the same questions again.

**Create:** `.claude/skills/writing-a-lesson/SKILL.md`.

**Modify:** `CONTEXT.md`, `NOW.md`, `jira.md`.

**Steps:**
1. Load `writing-process-skills`. Write the skill from the QUIZ-542 diff and its log, not
   from memory.
2. Open the invariants with `node scripts/check-lessons.mjs`.
3. Include the mapping table from "Building lessons through a skill" in the design note.
4. Include the stop for the user's read as a required step.
5. Add a measuring script only if the log shows a need that `check-lessons.mjs` does not
   cover.
6. In `CONTEXT.md`, define "Lesson", and state that a score measures study as well as
   prior knowledge, because a player can read a lesson before a sitting.
7. In `NOW.md`, remove the E38 pointer or point it at the next batch.

**Acceptance Criteria:**
- `node .claude/skills/writing-process-skills/scripts/validate-skill.mjs .claude/skills/writing-a-lesson` exits 0.
- `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` exits 0.
- `npm test` and `npm run lint:domain` pass at the repo root.
- `npm run build` passes in `domain/` and in `frontend/`.
- Report a failure with its output. Do not repeat the cycle.

**Commit:** `^ d Add the writing-a-lesson skill`

### QUIZ-548 · The citation check can report stale after a Windows checkout
**Type:** Bug | **Priority:** P3
**Discovered by:** the QUIZ-539 implementer on 2026-11-07, who reported that `npm run build` in `domain/` failed on a clean tree with "practice-citations.ts is stale". Running `npm run generate:citations` gave no content diff, and the check then passed. `core.autocrlf` is true here, so the suspected cause is line endings. I did not reproduce it.

**Cost:** a clean build fails with a message about content that did not change.

**Acceptance Criteria:**
- The cause is confirmed from a fresh checkout
- `generate-citations.mjs --check` compares content with no effect from line endings, if that is the cause

### QUIZ-551 · A session test fails at random in a full server run
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the QUIZ-550 implementer on 2026-11-08, and seen before in E28 on 2026-11-01. Neither run filed a ticket.

`server/tests/session-continuity.test.js` "asks a question against an instance that never made the session" failed once in a full server run, and passed 3 of 3 runs alone. E28 saw it fail on a timeout under load. **The cost:** a red server suite that is not a product failure, the same cost as QUIZ-490 in the domain suite.

**Acceptance Criteria:**
- The cause is known: a timeout, shared state, or the order of the tests
- Ten full server runs pass in a row

### QUIZ-549 · Record the claim that contradicts a folklore row
**Type:** Feature | **Priority:** P3 | **Status:** ⏭️ Skipped

**Skipped 2026-11-08, before any work started.** The user removed the Folklore link from the track page, so no player reaches the folklore page. The `?folklore=` route and its API stay. Revisit when a page links to the folklore page again.

**Discovered by:** the QUIZ-492 implementer and its task reviewer on 2026-11-07. QUIZ-492 asks for the claim that contradicts a folklore row "where the ledger records one", and no ledger records one in a form that a script can read. Only 2 of 274 rows name a claim id, and they name it in prose.

**Value alone:** the folklore page links a myth to the graded claim that contradicts it. The cost without it: a reader sees that a belief is folklore, and must read the boundary text to learn what the evidence says.

**Acceptance Criteria:**
- A ledger row can name its contradicting claim in a column that `parseLedger` reads
- The generator rejects a name that is not a `strong` or `moderate` claim
- The folklore page shows the named claim, and a row with no name shows only its boundary text

### QUIZ-550 · Read a lesson as a short article in the author's voice
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** the three `agentic-coding` lessons read as articles of 626, 629 and 629 words, with stored section headings, a myth heading and one more `table` each (`bc905c5`). `lesson-check.ts` fails the domain build on a lesson outside 600 to 900 words, on a paragraph outside 3 to 5 sentences, and on an `apply` step of more than one sentence (`de5b484`). `LessonPage.vue` draws the headings. The E38 rules line, the format note and `docs/notes/2026-11-07-lesson-decision-log.md` record the decisions (`6ad94ca`). The user read the batch and approved it on 2026-11-08.
**Depends on:** QUIZ-542
**Model:** opus
**Discovered by:** the user's read of the QUIZ-542 batch on 2026-11-08. The lessons read as stacked one- and two-sentence fragments under no headings. The user wants each lesson to read like a 3 to 4 minute post on their blog, in their own voice.

**Value alone:** a reader gets a lesson that reads as one short article, with headings, full paragraphs and two graphics. The cost without it: a lesson reads as notes, and a reader does not finish it.

**The voice.** The reference is https://codeitquick.github.io/2026/01/21/Making-Invisible-Developer-Work-Visible.html. The voice uses these features:
- The author writes as "we", an engineer who talks to peers, and asks "you" a direct question to open a point.
- The tone is practical and plain, with light and self-aware humor.
- The opening names a problem in ordinary terms. The close sums up the idea and separates what the lesson covers from what it does not.
- Descriptive headings in title case make the page work as a skimmable outline.
- A hedge such as "often" appears only where the claim or its boundary carries it. The voice never makes a claim weaker or stronger than its ledger row.
- Lesson prose follows this voice, not the ASD-STE100 rules. Ticket text, logs and reports still follow ASD-STE100.

**Acceptance Criteria:**
- A lesson has 600 to 900 words of prose, which is 3 to 4 minutes at about 220 words a minute. The domain build fails outside that range. This replaces the limit of 400 words in the E38 rules.
- Every prose paragraph has 3 to 5 sentences. The domain build fails on a paragraph of 1, 2 or more than 5 sentences, with the lesson id and the first words of the paragraph.
- The `apply` steps stay a list and are exempt from the paragraph rule. A paragraph of 3 to 5 sentences introduces them.
- Each section of the page has a heading that the lesson stores, and the myth section has a visible heading.
- Each of the three `agentic-coding` lessons gets one more graphic of kind `table`, in an `evidence` item, with `alt` text. Each cell comes from a claim or boundary in `claimIds`.
- The three lessons are rewritten to these rules, with no claim stated beyond its row and boundary.
- `docs/notes/2026-11-07-lesson-format.md` and the E38 rules state the new limits.
- The decision log of QUIZ-542 gets a line for each decision of the rewrite.
- The user reads the rewritten batch before it ships.
- Tests, build and linter pass in `domain/`, `frontend/` and `server/`.

**Assumptions to confirm at the read:** "one more graphic similar to the table" means one more `table` in each lesson. The `apply` list is exempt from the paragraph rule.

---

### QUIZ-553 · Write the agent loop lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `17273e5` and `645f0d0`. Three `agentic-coding` lessons: `what-drives-agent-result` (table, claims -05, -06, -07, -74, myth -75, 719 words), `why-agents-fail` (flow, -09, -10, -11, -126, 679 words) and `agent-loop-cost` (table, -27, -58, -78, -110, 623 words). Claim -78 moved from lesson 2 to lesson 3, and myth -08 was dropped, because the schema holds one myth. A second read against the rows changed one sentence. `writing-a-lesson` now carries the six gaps of this run (log entries 50, 53, 55, 57, 61 and 64). No page scrolls sideways at 375 px. The flow edges cross their labels, filed as QUIZ-561. On 2026-11-08 the user waived the read of each batch for E38: the batches stay local, and the user reads them before the push (log entry 67).
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 1, 2 and 3 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: What drives an agent's result, Why agents fail on real tasks, and What an agent loop costs. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**This is the first fresh run of the skill.** QUIZ-547 says that the skill
is not yet tested on a fresh batch. Record each decision that the skill did
not cover in the decision log, and amend the skill before QUIZ-554 starts.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- `writing-a-lesson` carries each gap that this run found
- The user said that the batch can ship

**Commit:** `! C Add the agent loop lessons`

---
### QUIZ-554 · Write the tool and benchmark lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `187a920` and `2cc6c89`. Three `agentic-coding` lessons: `tool-returns-and-server-claims` (table, claims -29, -32, -33, -34, myth -35, 712 words), `what-a-benchmark-score-hides` (bars, -01, -02, -03, -112, -115, myth -04, 793 words) and `auditing-an-agent-benchmark` (bars, -87, -88, -90, -91, -114, myth -89, 741 words). -03 moved to lesson 5, and -87 and myth -89 moved to lesson 6. A second read against the rows changed five sentences (log entries 78 and 83). `writing-a-lesson` carries the three gaps of this run. No page scrolls sideways at 375 px. A long bar label clipped at 375 px, filed as QUIZ-562, and the bars unit did not show, filed as QUIZ-563. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-553
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 4, 5 and 6 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: What a tool returns and what a server claims, What a benchmark score hides, and How to audit an agent benchmark. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the tool and benchmark lessons`

---
### QUIZ-555 · Write the verifier and unsafe action lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `f3cf8c4`. Three `agentic-coding` lessons: `how-agents-game-their-verifier` (bars, claims -42, -43, -45, -113, myth -46, 739 words), `when-an-agent-says-it-is-done` (bars, -44, -52, -53, -54, myth -55, 751 words) and `how-often-agents-act-unsafely` (table, -36, -37, -94, -98, myth -38, 715 words). -44 moved from lesson 7 to lesson 8, because its row names no gaming. The batch changed two sentences in its own read, and the coordinator read changed none (log entries 84 to 94). No page scrolls sideways at 375 px, and no new defect. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-554
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 7, 8 and 9 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: How agents game their verifier, When an agent says it is done, and How often agents act unsafely. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the verifier and unsafe action lessons`

---
### QUIZ-556 · Write the guardrail lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `1e50e2a` and `8c93844`. Three `agentic-coding` lessons: `enforce-it-do-not-ask-for-it` (bars, claims -39, -122, -124, -127, myth -40, 725 words), `monitors-confinement-and-their-cost` (table, -41, -56, -92, -121, -123, myth -93, 767 words) and `what-an-approval-covers` (flow, -59, -60, -61, -83, -96, myth -62, 780 words). Myth -84 was dropped, because the schema holds one myth and -62 negates -61 directly. The batch changed two sentences in its own read, and the coordinator read changed none (log entries 95 to 110). `writing-a-lesson` carries the two gaps of this run. No page scrolls sideways at 375 px. A flow wider than its column loses nodes, filed as QUIZ-564. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-555
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 10, 11 and 12 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: Enforce it, do not ask for it, Monitors, confinement and their cost, and What an approval covers. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the guardrail lessons`

---
### QUIZ-557 · Write the rule file and memory lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `8af014e` and `00f5512`. Three `agentic-coding` lessons: `what-a-rule-file-does` (bars, claims -17, -18, -20, myth -19, 681 words), `rules-fade-inside-a-session` (flow, -14, -15, -125, 621 words) and `what-agent-memory-keeps` (table, -69, -70, -71, -72, -76, myth -73, 790 words). Lesson 14 lost "Why" from its title, because no row gives a cause. The coordinator read changed one apply step (log entries 111 to 124). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px. One unnamed domain test failed once and passed eight reruns, so it is not filed. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-556
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 13, 14 and 15 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: What a rule file does, Why rules fade inside a session, and What agent memory keeps. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the rule file and memory lessons`

---
### QUIZ-558 · Write the skill and delegation lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `5e05bfc` and `9967cb1`. Three `agentic-coding` lessons: `how-agents-use-skills` (bars, claims -101, -102, -103, -105, -106, -107, myth -104, about 858 words), `step-by-step-or-all-at-once` (flow, -47, -49, -51, -85, -109, myth -50, about 746 words) and `who-catches-the-misalignment` (table, -48, -82, -97, -111, 666 words). No claim moved. The batch changed six sentences in its own read, and the coordinator read changed one apply step (log entries 125 to 136). `writing-a-lesson` carries the one gap of this run. No page scrolls sideways at 375 px, and no new defect. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-557
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 16, 17 and 18 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: How agents use skills, Step by step or all at once, and Who catches the misalignment. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the skill and delegation lessons`

---
### QUIZ-559 · Write the oversight and parallel agent lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commit `88fa71a`. Three `agentic-coding` lessons: `checking-a-plan-and-stepping-in` (table, claims -79, -80, -86, myth -81, 721 words), `recovering-a-run-that-drifted` (bars, -57, -68, -95, 731 words) and `parallel-agents-in-one-repository` (bars, -63, -64, -65, -116, myth -66, 729 words). No claim moved. The batch changed one sentence in its own read, and the coordinator read changed two (log entries 137 to 148). No page scrolls sideways at 375 px, and no new defect or skill gap. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-558
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 19, 20 and 21 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: Checking a plan and stepping in, Recovering a run that drifted, and Parallel agents in one repository. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains three lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the oversight and parallel agent lessons`

---
### QUIZ-560 · Write the orchestration lessons
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `92ea041` and `e610b1c`. Two `agentic-coding` lessons: `what-orchestration-costs` (table, claims -77, -117, -119, -120, 711 words) and `when-a-team-of-agents-helps` (bars, -24, -99, -100, -108, -118, 708 words). No claim moved and no myth went in, because the only fitting folklore row, -142, keys no question. The batch changed three sentences in its own read, and the coordinator read changed two (log entries 149 to 159). `writing-a-lesson` carries the one gap of this run. `claims-without-lesson.mjs agentic_coding` now lists only -28 and -30, which the plan holds for QUIZ-494. No page scrolls sideways at 375 px, and no new defect. The user waived the read of each E38 batch and reads before the push (log entry 67).
**Depends on:** QUIZ-559
**Discovered by:** planning the Agents & Tool Use lessons on 2026-11-08, after E34.

Lessons 22 and 23 of `docs/notes/2026-11-08-agentic-coding-lesson-plan.md`: What orchestration costs, and When a team of agents helps. The plan table names the claims and
the myth of each lesson. Follow `writing-a-lesson` from step 1 to step 9.

**Value alone:** Agents & Tool Use gains two lessons that the user read. The cost
without it: the questions on these claims link to no lesson.

**Acceptance Criteria:**
- Each claim row and boundary is read before the text, and no sentence states
  more than its row
- A claim moves to another lesson of the plan only with a log line, and the
  plan table is updated to match
- `npm run build` in `domain/` exits 0, and the lesson count tests are updated
- Each graphic draws at desktop width and at 375 px, with no sideways scroll
- The user said that the batch can ship

**Commit:** `! C Add the orchestration lessons`

---

---

### QUIZ-561 · Keep flow edges off their labels
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `ec1eb4f` and `9433bbf` (bundle). `FlowGraphic.vue` gives edge labels the page color as background and dark text through `themeCSS`, because Mermaid colors edge label text like the white node text. Before, each label sat on a small dark box that the edge ran into. All five lesson flows were checked at 1280 px and 375 px, and each label reads as a gap in its line. A new test checks the label color settings. Frontend 870 tests pass, and the build passes.
**Discovered by:** the QUIZ-553 screenshots on 2026-11-08, in the `why-agents-fail` flow.

In a lesson `flow`, the edges run through the "yes" and "no" labels of
`FlowGraphic.vue`. The labels can still be read, so the batch shipped with it.
The cost: a flow with longer edge labels can become hard to read at 375 px.

**Value alone:** every flow graphic draws its edge labels clear of the edges.

**Acceptance Criteria:**
- The `why-agents-fail` flow shows no edge through a label at desktop width and at 375 px
- No page scrolls sideways

---

### QUIZ-562 · Keep long bar labels whole at 375 px
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `7ea72f6` and `51a957d` (bundle). `wrapLabel` in `bar-chart-config.ts` breaks a bar label into lines of at most 15 characters, and the y ticks no longer auto-skip, because a wrapped label first hid the next label. With "Inherited SWE-Bench Pro tests" put back through a route in the browser, every label drew whole at 1280 px and 375 px, with no sideways scroll. Two new tests check the wrap and the auto-skip. Frontend 869 tests pass, and the build passes.
**Discovered by:** the QUIZ-554 screenshots on 2026-11-08. At 375 px, `BarsGraphic` clipped the label "Inherited SWE-Bench Pro tests" on the left.

The batch shortened the label to "Inherited tests", and `writing-a-lesson` now
limits a bar label to about 15 characters. The cost: every lesson author must
remember the limit, and a longer label loses its first words with no error.

**Value alone:** a bar label of 30 characters draws whole at 375 px.

**Acceptance Criteria:**
- A `bars` label of 30 characters draws whole at desktop width and at 375 px
- No page scrolls sideways

---

### QUIZ-563 · Show the unit of a bars graphic
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `b76c7f0` and `51a957d` (bundle). `bar-chart-config.ts` titles the value axis with `graphic.unit`, because the unit was only the dataset label and the legend is off. `BarsGraphic.vue` adds 40 px of height for the title. A new test in `frontend/test/features/lessons/graphics.test.ts` checks the title. The unit showed at 1280 px and 375 px on `auditing-an-agent-benchmark`. Frontend 869 tests pass, and the build passes.
**Discovered by:** the QUIZ-554 screenshots on 2026-11-08. The `unit` string of a `bars` graphic did not show on the page. Not yet checked against `BarsGraphic.vue`.

The cost: a reader sees 74.4 and 11.0 with no unit, and the text must carry it.

**Value alone:** a reader of a `bars` graphic sees what its numbers count.

**Acceptance Criteria:**
- The `unit` of each `bars` graphic shows on the page at desktop width and at 375 px

---

### QUIZ-564 · Fit a lesson flow to its column
**Type:** Bug | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `0a27ae0` and `9433bbf` (bundle). `mermaid-source.ts` draws a flow top down, and `FlowGraphic.vue` scales it to its column with `useMaxWidth: true` and a node spacing of 24. All five lesson flows show every node with no inner scroll at 1280 px and 375 px, and no page scrolls sideways. At 375 px, text is 15.2 px where two nodes sit side by side, and 9.9 px in `what-an-approval-covers`, which has three. `writing-a-lesson` now allows at most two nodes side by side. Frontend 870 tests pass, and the build passes.
**Discovered by:** the QUIZ-556 screenshots on 2026-11-08. `FlowGraphic` does not scale a flow to its column. A flow of four columns drew 841 px wide, so its last node was cut off in the 768 px column and the box scrolled.

The batch cut the flow to three columns (552 px), and `writing-a-lesson` now
limits a flow to three columns. At 375 px, `why-agents-fail` (615 px) and
`what-an-approval-covers` still scroll inside their box. The page does not
scroll sideways. The cost: a reader at 375 px must scroll a graphic to see all
of it, and a wider flow loses nodes with no error.

**Value alone:** every lesson flow shows all of its nodes inside its column.

**Acceptance Criteria:**
- A flow of four columns shows every node at desktop width with no inner scroll
- At 375 px, `why-agents-fail` and `what-an-approval-covers` show every node with no inner scroll
- No page scrolls sideways

---

## E40 — Lesson Cards

**E40 is complete, 2026-11-08.** The lesson list shows each lesson as a card with its title, its opening sentence, its question count and its read time. QUIZ-581 to QUIZ-583 shipped in three local commits.

Filed on 2026-11-08, after E39. The user asked for the page with the lessons
on it to look better, with a boilerplate card for each lesson.

**The page.** `frontend/src/features/lessons/LessonList.vue` draws each lesson
as a link and a question count on one line. Prompting has 35 lessons, so the
page is a list of 35 lines with no break between them. The summary that the
server sends is `{ id, title, questionCount }` (`LessonSummary` in
`domain/src/lessons/lesson-view.ts`), so a card can show only these fields
until QUIZ-582 and QUIZ-583 add more.

**The card.** `frontend/src/components/SimpleCard.vue` is the boilerplate card
that the app already has. Use its `content` slot and set `showReadMore` to
false. Its own title and "Read more" links call `preventDefault`, so they do
not open a lesson. Its gray and blue classes do not match the sage links of the
lesson pages, so each ticket checks the look at 1280 px and at 375 px.

**Order.** QUIZ-581 ships alone and changes the look. QUIZ-582 and QUIZ-583
each add one field to the summary and one line to the card, and either can go
first.

**Value:** a player can scan the lessons of a branch and choose one, in place of
reading a list of 35 links.

---

### QUIZ-581 · Show each lesson on the lesson list as a card
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** commits `9518645` and `ab12bd2` (bundle). Each lesson on `LessonList.vue` is a `SimpleCard` through its `content` slot, with the title as a link to `?lesson=<id>`. At 1280 px the 35 Prompting cards sit in two columns of the 768 px centered column, and each card fills its row. At 375 px they stack in one column, 343 px wide, with no sideways scroll. The margin test of QUIZ-577 gave way to a card test and a column test. Frontend 874/874.
**Discovered by:** the user, on 2026-11-08, after E39 put 35 lessons on the Prompting list.

Replace each list line in `LessonList.vue` with a `SimpleCard`. The card holds
the title as a link to `?lesson=<id>` and the question count under it. The
cards stack in one column at 375 px and sit in two columns from the `sm`
breakpoint, inside the `max-w-3xl mx-auto` column of QUIZ-578. The empty state,
the error banner and the back link do not change.

**Value alone:** the lesson list reads as a set of cards, with no domain or
server change.

**Acceptance Criteria:**
- Each lesson is one card, and its title links to `?lesson=<id>`
- A click on the title opens the lesson, so the card does not use the `SimpleCard` title prop
- The question count stays in the singular and the plural
- At 375 px the cards stack in one column with no sideways scroll
- At 1280 px the cards sit in two columns inside the centered column
- The tests in `frontend/test/features/lessons/LessonList.test.ts` pass, with a new test for the card

**Commit:** `! F Show each lesson on the lesson list as a card`

---

### QUIZ-582 · Give each lesson card its opening sentence
**Type:** Feature | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commits `26dda8f` and `9518645`. `LessonSummary` gains `opening`, the first sentence of `idea`, and the card shows it under the title. The sentence rule moved with the word count to `domain/src/lessons/lesson-text.ts`, so `lesson-view` and `lesson-check` share it with no circular import. A domain test checks the tool selection literal and a sentence with "et al.". Five Prompting cards were read against their lessons. Four are a scenario. The opening of `when-chain-of-thought-helps` states the belief that the lesson tests, and on a card it can read as advice. Domain 529/529.
**Depends on:** QUIZ-581
**Discovered by:** planning E40 on 2026-11-08. A card with only a title does not say what the lesson teaches.

Add `opening` to `LessonSummary`: the first sentence of the lesson's `idea`
paragraph. `lessonSummaries` in `domain/src/lessons/lesson-view.ts` sets it,
with the sentence rule of `sentenceCount` in `lesson-check.ts`. The card shows
it under the title.

**Value alone:** a player can tell what a lesson is about before opening it.

**Acceptance Criteria:**
- `lessonSummaries` returns the first sentence of `idea` as `opening`, and a domain test checks one literal
- The card shows the sentence under the title
- The opening of a lesson is the opening framing, so it states no finding without its row; check five cards against their lessons
- The page has no sideways scroll at 375 px

**Commit:** `! F Give each lesson card its opening sentence`

---

### QUIZ-583 · Show the read time on each lesson card
**Type:** Feature | **Priority:** P4 | **Status:** ✅ Done
**Shipped:** commit `26dda8f`. `LessonSummary` gains `minutes`, the word count of the build check divided by 200 and rounded up, and the card shows "4 min read" beside the question count. The build check and the read time call one `lessonWordCount`. The 61 lessons read in 4 or 5 minutes. A domain test checks that 201 words round up to 2.
**Depends on:** QUIZ-581
**Discovered by:** planning E40 on 2026-11-08. A lesson holds 600 to 900 words, and the card does not say so.

Add `minutes` to `LessonSummary`: the word count of `lesson-check.ts` divided by
200, rounded up. The card shows "4 min read" beside the question count.

**Value alone:** a player can see how long a lesson takes before a sitting.

**Acceptance Criteria:**
- `lessonSummaries` returns `minutes`, and a domain test checks one literal for a lesson of known length
- The word count comes from the same function that the build check uses, so the two cannot disagree
- The card shows the read time beside the question count
- The page has no sideways scroll at 375 px

**Commit:** `! F Show the read time on each lesson card`

---

## E43 — Lesson Games

**E43 is complete, 2026-11-10.** `same-request-different-words` carries a three-round "pick the higher" game and a scenario card on each graded apply step, both drawn from lesson data.

Filed on 2026-11-10. The user asked for the lesson pages to be more
interactive, like a Duolingo lesson, with a small game for each lesson that
teaches what the title teaches.

**Value:** a reader bets on an outcome before the lesson tells it, so the
finding lands as a surprise and not as one more paragraph.

---

### QUIZ-595 · Add a "pick the higher" game to a lesson
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `Game` in `domain/src/lessons/lesson.ts`, `gameProblems` in `lesson-check.ts` (claim, 3 rounds, no tie, sourced value in the claim text), `frontend/src/features/lessons/LessonGame.vue` drawn after the idea in `LessonPage.vue`, an illustrative game on `same-request-different-words` keyed to `prompting-108`, and a paragraph in `writing-a-lesson` step 4. Domain 545/545, frontend 886/886. Played round 1 in the browser at `?lesson=same-request-different-words`.
**Discovered by:** the user, on 2026-11-10, reading `?lesson=same-request-different-words`.

A lesson can carry an optional `game`: three rounds, each with a task and two
options with a value. The reader picks the option that scored higher, sees both
values and the gap, and after round 3 reads the finding. The game is data in
`domain/src/lessons/<area>.ts`, like a graphic, and one component draws it, so a
skill can add a game to any lesson without markup.

The first game sits on `same-request-different-words`. Its scores are
illustrative, because the ledger rows give the size of the gap and no score for
each wording. The page labels them as illustrative, as `show.illustrative` does.

**Acceptance Criteria:**
- `Lesson` has an optional `game` with a `claimId`, three rounds and a
  `finding`
- `lessonProblems` reports a game claim that is not in `claimIds`, a round
  count that is not 3, a tied round, and a non-illustrative value that is not
  in the claim text
- `LessonPage.vue` draws the game after the idea, and labels illustrative
  values
- `same-request-different-words` carries a game
- `writing-a-lesson` says how to add a game to a lesson

---

### QUIZ-596 · Turn the apply steps of a lesson into scenario cards
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `ApplyCard` on an apply step in `domain/src/lessons/lesson.ts`, two checks in `lesson-check.ts` (headline of 10 words or fewer, cards on all graded steps or none), `frontend/src/features/lessons/ApplyCardView.vue` with the step text in a native `<details>`, and a checkbox for each step with no card in `LessonPage.vue`. The five graded steps of `same-request-different-words` carry a card, with the right choice first on three and second on two. `writing-a-lesson` step 4 says how to write one. Domain 548/548, frontend 890/890. Picked a card in the browser and saw its headline.
**Discovered by:** the user, on 2026-11-10, reading the "Living With Wording
Sensitivity" section of `?lesson=same-request-different-words`. The user called
it one of the most important sections of a lesson.

**The problem.** Each apply step is one long sentence, and the list has no
bullet or number. Five of the six steps on this lesson start with "Expect" and
restate a finding, so they have no order, and a number would state one.

An apply step can carry an optional `card`: a `scenario`, two `choices`, the
index of the `answer`, and a `headline` of 10 words or fewer. The page shows the
scenario and the choices. After a pick it shows the headline, and a "Why"
control opens the full step text. A step with no claim stays a checklist item,
still labeled as ungraded advice.

**Acceptance Criteria:**
- An apply step has an optional `card`
- `lessonProblems` reports a card headline of more than 10 words, and a lesson
  in which some graded steps have a card and some do not
- `LessonPage.vue` draws each card step as a card, and each step with no card
  as a checklist item
- The five graded steps of `same-request-different-words` carry a card
- `writing-a-lesson` says how to write a card

---

### QUIZ-597 · Show the ungraded apply step as the takeaway of a lesson
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `LessonPage.vue` lists the graded apply steps as bullets or cards, then draws each step with no `claimId` in a `.lesson-takeaway` box headed "So what do you do?" with the label "Our conclusion from the findings above. No study tested it directly." No data moved and no field was added. The checkbox of QUIZ-596 is gone. `writing-a-lesson` step 4 says to write the ungraded step as the takeaway. Frontend 891/891, domain 548/548. Not checked in the browser: the dev server at `localhost:5173` stopped during the run.
**Discovered by:** the user, on 2026-11-10, after QUIZ-596. The ungraded step
on `same-request-different-words` sat under five cards as a small checkbox line
with "Ungraded advice" in italics, so the one action of the section read as the
least important line. The user asked what a reader is meant to do with it.

**The answer.** The ungraded step is the conclusion that the graded steps lead
to. "Run a few wordings of your own" follows because no graded finding removes
the gap. 55 of 61 lessons have exactly one ungraded step, 3 have none and 3
have more than one.

**Found building it.** QUIZ-596 drew every step with no card as a checkbox, so
the graded steps of the 60 lessons with no cards became checkboxes too. A
checkbox saves nothing, so it goes.

A step with no `claimId` already marks the takeaway, so no new field is needed.
The page draws the ungraded steps in a box under the other steps, headed "So
what do you do?", with the label "Our conclusion from the findings above. No
study tested it directly." Graded steps with no card are a bulleted list.

**Acceptance Criteria:**
- `LessonPage.vue` draws the ungraded steps in a takeaway box after the graded
  steps, with the heading and the label above
- A lesson with no ungraded step shows no box
- No apply step has a checkbox
- `writing-a-lesson` says that the ungraded step is the takeaway

---

### QUIZ-598 · Step through the apply cards one at a time, ending on the takeaway
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `ApplyDeck.vue` shows the cards one at a time with "Card N of M", a score and a next control after each pick, then a last slide with the score and the takeaway. `ApplyCardView.vue` emits whether its first pick is right. `LessonTakeaway.vue` holds the takeaway text, shared by the deck and by the box that lessons with no cards keep. Frontend 895/895, domain 548/548. Played all five cards of `same-request-different-words` in the browser: the takeaway showed only after card 5.
**Discovered by:** the user, on 2026-11-10, after QUIZ-597. The takeaway box
showed under all five cards at once, so a reader saw the conclusion before
answering the questions that lead to it.

On a lesson whose graded steps carry cards, the page shows one card at a time,
with the round, the score and a next control, as the QUIZ-595 game does. The
last slide is the score and the takeaway. A lesson with no cards keeps the
bulleted list and the takeaway box of QUIZ-597.

**Acceptance Criteria:**
- The cards of a lesson show one at a time, with "Card N of M" and a score
- The next control shows only after a pick
- The takeaway shows only on the last slide, after every card is answered
- A lesson with no cards is unchanged

---

### QUIZ-599 · Turn the "why" paragraphs into a true-or-false check, and the apply steps into headlines
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `truthCheck` on `Lesson` and `headline` on an apply step in `domain/src/lessons/lesson.ts`, with checks for the statement count, a 20-word statement, a 10-word headline and headlines on all graded steps or none. `TruthCheckView.vue` shows all statements at once with a row of dots, a tally, and a tilted verdict stamp in sage, rose or the new `--color-amber`, then opens the paragraph. The apply section lists headlines in native `<details>`, then the takeaway box. `ApplyDeck.vue`, `ApplyCardView.vue`, `LessonTakeaway.vue` and their tests are deleted. `same-request-different-words` carries five statements (True, Partly, False, False, True) and five headlines. Domain 551/551, frontend 892/892. Not seen in the browser: the server on port 3000 still served the old lesson data.
**Discovered by:** the user, on 2026-11-10. Most "why" paragraphs of
`same-request-different-words` open with a question and then answer it. The
user asked for a game there. The five "why" paragraphs and the five apply cards
of QUIZ-596 cover the same five claims, so two quizzes would ask the same thing
twice.

**The split.** The "why" section becomes the quiz: each paragraph gets a
statement, and the reader judges it True, False or Partly before the paragraph
opens. The apply section becomes the summary: a bulleted list of short
headlines, each with the full step behind "Why", then the takeaway. The deck of
QUIZ-598 and the scenario cards of QUIZ-596 are deleted. The `headline` stays,
on the step itself.

**A different look.** The roulette game and the deck step through slides. This
check shows all statements at once, a row of progress dots, and a verdict stamp
on each statement after the pick, in sage, rose or a new amber token. It is
called "True or false?" because `myth` already names a folklore claim.

**Acceptance Criteria:**
- A lesson has an optional `truthCheck`, one `{ statement, verdict }` for each
  `why` paragraph
- `lessonProblems` reports a `truthCheck` whose length is not the length of
  `why`, and a statement of more than 20 words
- `LessonPage.vue` hides each "why" paragraph until its statement is judged,
  and shows a stamp and a dot for each judgment
- An apply step has an optional `headline`, with the 10-word limit and the
  all-or-none rule of QUIZ-596, and the page lists the headlines with the step
  behind "Why"
- `ApplyDeck.vue` and `ApplyCardView.vue` are deleted
- `writing-a-lesson` says how to write a truth check and a headline

---

### QUIZ-600 · Replace the closing summary of a lesson with a boss fight
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `close` is optional and `bossFight: { notCovered, seeLessonId? }` takes its place in `domain/src/lessons/lesson.ts`. `lessonProblems` reports both or neither, an unknown `seeLessonId`, and a boss-fight lesson outside 450 to 900 words. `domain/src/lessons/boss-fight.ts` picks up to five keyed bank questions, one for each claim first, with sorted options. `/api/lessons/:id` adds them as `questions`. `BossFight.vue` shows three hearts, a boss bar of one segment for each question, a win screen and a retry. `same-request-different-words` has five boss questions in place of "The Short Version". Domain 560/560, frontend 898/898, server 331/331. Not seen in the browser: the running server had not loaded the new route.
**Discovered by:** the user, on 2026-11-10, after QUIZ-599. "The Short Version"
of `same-request-different-words` restated the five findings a fourth time,
after the true-or-false check, the headlines and the takeaway. The user plans
to bring the boss fight to more lessons.

A lesson can carry `bossFight` in place of `close`. The server sends up to five
bank questions with the lesson, one for each claim in `claimIds` first, from
the questions whose citation keys that claim in the lesson's area. The options
are sorted, so the right answer is not always third. The reader has three
hearts, and a boss bar drops one segment for each right answer. A wrong answer
costs a heart and shows the explanation. At zero hearts the reader can try
again. The "does not cover" sentence of the close stays, as `notCovered`, with
an optional link to the lesson that covers it.

**The word rule.** `close` counted toward the 600 to 900 words. A lesson with a
boss fight has a lower minimum, because the questions do the work the summary
did.

**Accepted cost.** The page sends each boss question with its answer, and a
reader meets these questions again in the quiz. E16 accepted the same cost for
practice.

**Acceptance Criteria:**
- `Lesson` has exactly one of `close` and `bossFight`, and `lessonProblems`
  reports a lesson with both or neither
- A lesson with a boss fight has a lower minimum word count
- `/api/lessons/:id` sends the boss questions of a lesson with a boss fight
- Every shipped boss fight has at least three questions
- `LessonPage.vue` shows the boss fight with hearts, a boss bar, a win screen
  and a retry, then the `notCovered` note
- `same-request-different-words` has a boss fight in place of "The Short
  Version"
- `writing-a-lesson` says how to add a boss fight

---

### QUIZ-601 · Replace a lesson's show table with a model lineup
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `kind: 'lineup'` on `Graphic` in `domain/src/lessons/lesson.ts`, with checks for a card naming a missing bin and a bin with no card. `frontend/src/features/lessons/graphics/LineupGraphic.vue` draws it through `GraphicView`: tap a card, then a bin, then see a sage or rose rule, "Belongs in" on a wrong bin, the row's result, and a tally once all are placed. The show table of `same-request-different-words` is now five cards in "Steadier", "More brittle" and "Gap stays large". `writing-a-lesson` says when to use a lineup and records the fifth kind. Domain 562/562, frontend 905/905. Not seen in the browser: the running server had not reloaded the lessons.
**Discovered by:** the user, on 2026-11-10, after QUIZ-600. The "Where the
Wording Gap Stood" table of `same-request-different-words` was the last part of
the page that a reader only reads.

**The design.** The five rows come from five studies with different
comparisons, so one line from brittle to stable would state a ranking no study
measured. The lineup sorts each finding, named with its comparison, into one of
a few bins: here "Steadier", "More brittle" and "Gap stays large". The reader
taps a card, then taps a bin, so it works on a phone and with a keyboard. A
placed card shows whether the bin is right and the row's result, model and
year.

**A fifth graphic kind.** `writing-a-lesson` deferred a fifth graphic `kind`
until a third lesson needs it. The user asked for this one, so it ships now as
`kind: 'lineup'`, and the skill records why.

**Acceptance Criteria:**
- `Graphic` has a `lineup` kind with a prompt, bins and cards, and each card
  names its bin and its result
- `lessonProblems` reports a card whose bin does not exist, and a bin with no
  card
- The lineup draws through `GraphicView`, with a tally of right placements
- The show table of `same-request-different-words` becomes a lineup with the
  same five findings
- `writing-a-lesson` says when to use a lineup

---

### QUIZ-602 · Replace a lesson's evidence paragraph with evidence badges
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `evidenceBadges` on `Lesson` in `domain/src/lessons/lesson.ts`, with checks for a badge claim outside `claimIds`, a label over 8 words, and badges next to evidence paragraphs. `frontend/src/features/lessons/EvidenceBadges.vue` draws each badge from the lesson view: grade, label, first source's authors and year, and the boundary inside a native `<details>`. The evidence paragraph of `same-request-different-words` is now five badges. Domain 566/566, frontend 908/908. Not seen in the browser: the dev server went down during the check.
**Discovered by:** the user, on 2026-11-10, after QUIZ-601. The "How Firm This
Is" paragraph of `same-request-different-words` restated the five claims a
fifth time to say each is graded moderate.

A lesson can carry `evidenceBadges`: one `{ claimId, label }` for each claim,
in place of its `evidence` paragraphs. The page draws a badge for each: the
grade, a short label, and the first source's authors and year. Opening a badge
shows the claim's boundary from the ledger, which the page did not show before.
The grade, the boundary and the sources come from the lesson view, so a badge
adds no text that the ledger does not hold.

**Acceptance Criteria:**
- `Lesson` has an optional `evidenceBadges`, and `lessonProblems` reports a
  badge whose claim is not in `claimIds`, a label of more than 8 words, and a
  lesson with both badges and evidence paragraphs
- `LessonPage.vue` draws the badges in the evidence section, with the boundary
  behind each
- The evidence paragraph of `same-request-different-words` becomes five badges
- `writing-a-lesson` says how to write a badge

---

### QUIZ-603 · Show a lesson with games as one page per step, with back and next
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `lesson-link.ts` reads `step`. `frontend/src/features/lessons/lesson-steps.ts` lists the steps of a lesson that has a game, a truth check, badges, a lineup, or a boss fight. `LessonPage.vue` shows one step, "Step N of M", and Back and Next links. A step out of range shows the first. The section heading names each step. Frontend 914/914.
**Discovered by:** the user, on 2026-11-10, after QUIZ-602. With six widgets
on one page, `same-request-different-words` was "no longer really a blog
page". The user asked for a series of separate pages, each a game, with back
and next controls.

`?lesson=<id>&step=<n>` opens one step. The steps are the sections the lesson
has, in page order: the idea, each game, the why section, the evidence, the
myth, the apply section, the close, and the sources. Back and next are plain
links, so each step is its own page: it reloads, bookmarks, and works with the
browser's back button. A header names the step and shows "Step N of M".

**Assumption.** Only a lesson with at least one game becomes steps. The other
lessons stay one page, because a paragraph split across pages gains nothing.

**Acceptance Criteria:**
- `lessonLinkFromLocation` reads `step`, defaulting to 1, and a step out of
  range shows the first step
- A lesson with a game shows one step at a time, with back on every step but
  the first and next on every step but the last
- A lesson with no game is unchanged

---

### QUIZ-604 · Add a gap guesser game to a lesson
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `GapGuesser` on `Lesson` in `domain/src/lessons/lesson.ts`, with checks for a claim outside `claimIds`, a low above a high, an answer outside the slider, and an answer value missing from the claim text. `frontend/src/features/lessons/GapGuesser.vue` scores 100 inside the answer and 4 less for each unit away. It is its own step after the show step. `same-request-different-words` has three rounds on prompting-108, 109 and 110. Domain 570/570, frontend 919/919.
**Discovered by:** the user, on 2026-11-10, testing every suggested game on
`same-request-different-words`. Repeated information is accepted for now.

A lesson can carry `gapGuesser`: rounds, each with a question, a slider range,
the answer as a low and a high value, a unit, a claim, and a reveal. The reader
sets a slider and locks the guess, then sees the answer and a score: 100 inside
the answer range, and 4 points less for each unit away. As with a bars graphic,
each answer value must be in the text of its claim.

**Acceptance Criteria:**
- `lessonProblems` reports a claim outside `claimIds`, an answer outside the
  slider range, a low above a high, and an answer value missing from the claim
  text
- The game is its own step, after the show step
- `same-request-different-words` carries three rounds

---

### QUIZ-605 · Add a detective case game to a lesson
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `Detective` on `Lesson` in `domain/src/lessons/lesson.ts`, with checks for a clue claim outside `claimIds` and a culprit with no such suspect. `frontend/src/features/lessons/DetectiveCase.vue` draws a dashed amber case file: clue cards open on tap, one accusation, then the solution and the count of clues opened. It is its own step after the evidence step. `same-request-different-words` has one illustrative case with five clues, two of them on prompting-107 and 108. Domain 572/572, frontend 923/923.
**Discovered by:** the user, on 2026-11-10, with QUIZ-604.

A lesson can carry `detective`: a case, clue cards that each open to a fact,
suspects, the index of the culprit, and a solution. The reader opens clues,
then names a suspect, and sees the solution and how many clues it took. A clue
that states a finding names its claim. A case with invented numbers is marked
illustrative, as `show` is.

**Acceptance Criteria:**
- `lessonProblems` reports a clue claim outside `claimIds` and a culprit with
  no such suspect
- The game is its own step, after the evidence step
- `same-request-different-words` carries one case

---

### QUIZ-606 · Add a ship-it game to a lesson
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `ShipIt` on `Lesson` in `domain/src/lessons/lesson.ts`, with checks for a refuting claim outside `claimIds` and a count of options with no claim other than 1. `frontend/src/features/lessons/ShipItGame.vue` sorts the options, strikes out a wrong pick with its refutation, and ships on the takeaway with the "no study tested it" note. It is its own step after the apply step. `same-request-different-words` has six options: five refuted by prompting-19, 107, 108, 109 and 110, and the takeaway. Domain 575/575, frontend 927/927.
**Discovered by:** the user, on 2026-11-10, with QUIZ-604. The takeaway of
`same-request-different-words` is the one action that its five findings leave
standing, so each finding can refute one tempting choice.

A lesson can carry `shipIt`: a scenario and options. One option is the
takeaway, and every other option names the claim that refutes it, with
feedback. A wrong pick shows its refutation and leaves the other options
standing. The right pick says that it is our conclusion and that no study
tested it directly.

**Acceptance Criteria:**
- `lessonProblems` reports a refuting claim outside `claimIds`, and a game
  where exactly one option is not the answer-with-no-claim
- The game is its own step, after the apply step
- `same-request-different-words` carries one round

---

## E44 — Lessons As Games

**E44 is complete, 2026-11-10.** All 61 lessons are games of step pages, and `writing-a-lesson` writes only that format. A browser walk loaded all 571 step pages with no error. Two reads against the ledger rows, one of the game fields and one of the prose, fixed about 95 sentences. QUIZ-621 is fixed, QUIZ-622 is a duplicate of QUIZ-592, and QUIZ-592 is fixed. A browser driver played every game of every lesson to its end, and its last run reported no problem in either area.

Filed on 2026-11-10. E43 turned `same-request-different-words` into 11 step
pages of games. The user asked for all 61 lessons in that format, and for
`writing-a-lesson` to produce it. QUIZ-607 sets the rules and the skill step.
QUIZ-608 to QUIZ-619 convert one lesson group each. QUIZ-620 removes the
one-page lesson.

### QUIZ-607 · Write every new lesson as a game, and check the game format
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `pickedGames` and `gameLessonProblems` in `domain/src/lessons/lesson-check.ts`. A lesson with a roulette, lineup, gap guesser, detective case or ship it must have a truth check, evidence badges, headlined graded steps, a takeaway step, and 2 or more picked games, and it has no word floor. `domain/tests/boss-fight.test.ts` fails a game lesson that keeps `close` while its bank gives 3 or more boss questions. `writing-a-lesson` has the core list, a table that picks games from the claims, and the page order. Domain 579/579.
**Discovered by:** the user, on 2026-11-10, after QUIZ-606 and a browser check
of `same-request-different-words` as 11 step pages. The user asked for every
lesson in that format, so that the lessons are games, and for
`writing-a-lesson` to produce it.

A lesson with any game is a game lesson. A game lesson carries a core: a truth
check, evidence badges, apply headlines with the takeaway box, and a boss
fight. The writer then picks at least 2 games from roulette, lineup, gap
guesser, detective case, and ship it. A game lesson has no word floor. The 900
maximum and the sentence rules stay.

A lesson whose bank gives fewer than 3 boss questions keeps `close` in place of
the boss fight. `tool-selection` is the known case: it draws 1 question.

`writing-a-lesson` gets a game-format step. It names the core, the step order,
and how to pick 2 games from the claims: numbers go to a gap guesser or a
roulette, directions to a lineup, a takeaway to ship it, and a cause to a
detective case.

**Acceptance Criteria:**
- `lessonProblems` fails a game lesson that is missing a core part, or that
  has fewer than 2 picked games
- `lessonProblems` accepts `close` in place of a boss fight only when the bank
  gives fewer than 3 boss questions
- A game lesson below 450 words passes
- `same-request-different-words` passes unchanged
- `writing-a-lesson` has the game-format step, and its validator passes

---

### QUIZ-608 · Convert the Prompting Format & Wording lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `ea306eb`, merged into `fill-out-epics`: 4 lessons; ship it on each, with a gap guesser or a detective case. `same-request-different-words` was already converted. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 5 lessons of the Format & Wording group:

- `how-much-format-moves-a-model`
- `same-request-different-words`
- `what-sensitivity-does-to-a-score`
- `making-a-prompt-less-fragile`
- `wording-and-structure-that-help`

`same-request-different-words` is already a game lesson. Check it against the QUIZ-607 rules only.

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-609 · Convert the Prompting Instructions & Examples lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `03338c2`, merged into `fill-out-epics`: 6 lessons; ship it on each, with a detective case, a gap guesser, or a lineup in place of the show table. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 6 lessons of the Instructions & Examples group:

- `choosing-few-shot-examples`
- `what-examples-teach`
- `how-many-examples`
- `how-many-rules-a-prompt-holds`
- `specific-is-not-the-same-as-long`
- `prompts-for-code`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-610 · Convert the Prompting Personas & Tone lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `066b5b6`, merged into `fill-out-epics`: 6 lessons; ship it on each, with a lineup, a gap guesser, or a detective case. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 6 lessons of the Personas & Tone group:

- `what-an-expert-persona-does`
- `when-a-persona-hurts`
- `persona-wording-and-simulated-people`
- `politeness-and-tone`
- `emotion-tips-and-threats`
- `pressure-and-authority`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-611 · Convert the Prompting Chain of Thought lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `eff05d6`, merged into `fill-out-epics`: 7 lessons; gap guessers, ship it, one detective case, one lineup, and the first roulette from claim text (prompting-48). Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 7 lessons of the Chain of Thought group:

- `when-chain-of-thought-helps`
- `asking-a-modern-model-to-reason`
- `what-inside-a-chain-matters`
- `sampling-many-chains`
- `is-the-stated-reason-the-real-reason`
- `can-training-make-reasoning-faithful`
- `reading-a-models-reasoning`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-612 · Convert the Prompting Multi-Turn lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `5305cee`, merged into `fill-out-epics`: 5 lessons; gap guessers, lineups, ship it, and one detective case. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 5 lessons of the Multi-Turn group:

- `lost-across-turns`
- `instructions-fade-over-turns`
- `feedback-topics-and-stale-requirements`
- `agent-drift-over-long-runs`
- `retrieval-handoffs-and-branches`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-613 · Convert the Prompting Technique Choice lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `09b8c93`, merged into `fill-out-epics`: 6 lessons; lineups and gap guessers, with ship it or a detective case. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 6 lessons of the Technique Choice group:

- `prompting-techniques-age`
- `prompts-do-not-travel-between-models`
- `a-model-upgrade-breaks-prompts`
- `prompting-or-fine-tuning`
- `machine-written-prompts`
- `what-makes-someone-good-at-prompting`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-614 · Convert the Agents & Tool Use Loops & Tools lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `154437f`, merged into `fill-out-epics`: 5 lessons; gap guessers and ship it, and one lineup. `tool-selection` keeps `close`, since its bank gives 1 boss question. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 5 lessons of the Loops & Tools group:

- `what-drives-agent-result`
- `why-agents-fail`
- `tool-selection`
- `tool-returns-and-server-claims`
- `agent-loop-cost`

`tool-selection` keeps `close`: its bank gives 1 boss question (QUIZ-607).

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-615 · Convert the Agents & Tool Use Context & Memory lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `add8060`, merged into `fill-out-epics`: 4 lessons; lineups and gap guessers, with ship it. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 4 lessons of the Context & Memory group:

- `what-a-rule-file-does`
- `rules-fade-inside-a-session`
- `what-agent-memory-keeps`
- `how-agents-use-skills`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-616 · Convert the Agents & Tool Use Delegation & Oversight lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `79ad170`, merged into `fill-out-epics`: 5 lessons; gap guessers, lineups, detective cases, and ship it. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 5 lessons of the Delegation & Oversight group:

- `step-by-step-or-all-at-once`
- `later-turn-breaks`
- `who-catches-the-misalignment`
- `checking-a-plan-and-stepping-in`
- `recovering-a-run-that-drifted`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-617 · Convert the Agents & Tool Use Verification & Benchmarks lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `e63ce2e`, merged into `fill-out-epics`: 4 lessons; gap guessers and ship it, and one detective case. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 4 lessons of the Verification & Benchmarks group:

- `what-a-benchmark-score-hides`
- `auditing-an-agent-benchmark`
- `how-agents-game-their-verifier`
- `when-an-agent-says-it-is-done`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-618 · Convert the Agents & Tool Use Guardrails & Permissions lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `36b5166`, merged into `fill-out-epics`: 4 lessons; gap guessers and ship it, and one detective case. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 4 lessons of the Guardrails & Permissions group:

- `how-often-agents-act-unsafely`
- `enforce-it-do-not-ask-for-it`
- `monitors-confinement-and-their-cost`
- `what-an-approval-covers`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-619 · Convert the Agents & Tool Use Multi-Agent lessons to games
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `67af4d0`, merged into `fill-out-epics`: 4 lessons; gap guessers and ship it. Every lesson passes the QUIZ-607 check, and each gap guesser value is in its claim text. Written by a subagent from the claim rows. A second read of every new game field against its row on 2026-11-10 fixed about 45 overstatements across both areas: wrong verdicts, dropped hedges, and refutations that did not follow. A browser walk loaded all 571 step pages of the 61 lessons with no error.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. One ticket per
lesson group, so each group ships and plays on its own. Depends on QUIZ-607.

The 4 lessons of the Multi-Agent group:

- `group-of-agents`
- `when-a-team-of-agents-helps`
- `parallel-agents-in-one-repository`
- `what-orchestration-costs`

**Acceptance Criteria:**
- Every lesson of the group passes the QUIZ-607 game check
- Each lesson plays through its steps in the browser, with Back and Next
- Each game value that is not illustrative is in the text of its claim

---

### QUIZ-620 · Every lesson is a game
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `lessonProblems` holds every lesson to the game format and has no word floor; `MIN_WORDS` and `MIN_WORDS_WITH_BOSS_FIGHT` are gone, and the QUIZ-596 all-or-none headline rule gave way to all. `lessonSteps` and `LessonPage.vue` have no one-page mode. `writing-a-lesson` describes only game lessons. Domain 635/635, frontend 928/928, server 331/331.
**Discovered by:** the user, on 2026-11-10, with QUIZ-607. Depends on QUIZ-608
to QUIZ-619.

When every group is converted, the one-page lesson has no reader. The check
fails a lesson with no game. `LessonPage.vue` drops the one-page branch, the
`steps.length === 0` case in `visible`. The `MIN_WORDS` and
`MIN_WORDS_WITH_BOSS_FIGHT` constants go away.

**Acceptance Criteria:**
- `lessonProblems` fails a lesson with no game
- `LessonPage.vue` has no one-page mode, and its tests cover only steps
- `writing-a-lesson` no longer describes a lesson without games

---

### QUIZ-621 · prompts-for-code says no row names a model, and one does
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `why[3]` of `prompts-for-code` now says that only the test-case row names the models that it tested. `truthCheck[3]` stays False, since two of the three rows ask what a code prompt contains. Found by the step-5 read of the game fields; a second read of the prose of all 61 lessons on 2026-11-10 fixed about 50 more sentences that stated more than their rows.
**Discovered by:** the step-5 read of E44 on 2026-11-10. The `why[3]`
paragraph of `prompts-for-code` says that none of its rows names a model in
its row. Row prompting-30 names GPT-4o, GPT-4o mini, Claude 3.5 Sonnet, Claude
3.5 Haiku and Qwen Coder, and `why[0]` lists them. The read covered only the
new game fields, so the older prose kept the error.

**Acceptance Criteria:**
- `why[3]` of `prompts-for-code` states only what its rows give
- Its `truthCheck[3]` verdict still matches the paragraph

---

### QUIZ-622 · A test in domain/tests/game.test.ts fails now and then
**Type:** Bug | **Priority:** P3 | **Status:** ⏭️ Skipped
**Skipped:** 2026-11-10 as a duplicate of QUIZ-592. 30 runs of `game.test.ts` reproduced one failure, in "getLastQuestionDetails() carries citations for a researched bank", with `code_quality-79` in place of a `software_testing` claim. The cause is in QUIZ-592. The Staff Developer MMR failure did not come back in those 30 runs. Reopen if it does.
**Discovered by:** two E44 subagents on 2026-11-10. Each saw one test in
`domain/tests/game.test.ts` fail once in a full `npm test` run, then pass on
the next runs. One failure was "awards a Staff Developer question its higher
MMR", and the other was a different test. The file does not touch lessons.
It may share a cause with QUIZ-592.

**Acceptance Criteria:**
- The cause is found, and 20 full domain runs in a row pass

---

### QUIZ-623 · The results screen hides the right answers behind three MMR numbers
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `GameOver.vue` leads with "2 of 10 right" for a multiple-choice quiz, from `currentPlayerCoins` on the last answer. The player view no longer says MMR: "Your Final MMR" is "Your rating", "Total MMR Change" is "Rating change", and "Worth on this branch" is "Branch progress" with a line that ties it to the track. "Questions Answered", which counted right answers, is "Right answers". `UserProfile.vue` still says MMR, since nothing links to it (QUIZ-041).
**Discovered by:** the quiz UX audit, `docs/notes/2026-11-11-quiz-ux-audit.md`, issues 1, 2 and 4. One Prompting sitting showed "Final MMR 1250" in red and no count of right answers, and the statistics dialog showed three MMR numbers that disagreed.

**Acceptance Criteria:**
- The results screen states the right answers out of the quiz length, and a Likert quiz shows none
- No player-visible label on the results screen or in the statistics dialog says MMR
- The statistics tile for right answers says what it counts

---

### QUIZ-624 · The root eslint config does not load, and the frontend has no lint script
**Type:** Bug | **Priority:** P3 | **Status:** 📋 To Do
**Discovered by:** QUIZ-623 on 2026-11-11. `npx eslint` from the repo root fails with `Cannot find package '@eslint/eslintrc' imported from eslint.config.js`. `frontend/package.json` has no lint script, so no Vue change gets linted.

**Acceptance Criteria:**
- `npx eslint` runs from the root, or a `lint` script in `frontend/` lints `src/` and `test/`

---

### QUIZ-625 · A quiz has no way out
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `GamePlay.vue` shows "Quit to the track" beside the question count and emits `quit`, and `GamePage.vue` sends it to `onRestart`. Each answer already moves branch progress on the server, so a quit loses only the stored result row. A refresh still loses the sitting, because the URL does not carry the session: that half of the audit issue is not done.
**Discovered by:** the quiz UX audit, `docs/notes/2026-11-11-quiz-ux-audit.md`, issue 3. A sitting had no exit control, and the browser Back button left the track.

**Acceptance Criteria:**
- The question screen has a visible control that returns to the track
- The track shows again after it, with no sitting on screen

---

### QUIZ-626 · The strongest and weakest topics list the same topics
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `Statistics.getStrongestTopics` in `domain/src/statistics.ts` keeps topics above 50% right, and `getWeakestTopics` keeps topics at 50% or below, so each topic with two or more questions sits in one list only. The dialog already hides an empty list. Replayed against the audit sitting, the strongest list is empty and all three topics are areas for improvement. Stored results written before this date keep the old lists.
**Discovered by:** the quiz UX audit, `docs/notes/2026-11-11-quiz-ux-audit.md`, issue 5. One Prompting sitting showed the same three topics under both headings, with a 0% topic as a strength.

**Acceptance Criteria:**
- No topic appears in both lists
- A topic at 50% or below is never in the strongest list

---

### QUIZ-627 · The statistics name each difficulty after a rank
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `difficultyLabel` in `frontend/src/quizzes/statistics-types.ts` shows the tiers as Easy, Medium, Hard and Expert, and the 26 tiered `Statistics.vue` panels use it in place of their own rank maps. Rank names stay on the result card and the track.
**Discovered by:** the quiz UX audit, `docs/notes/2026-11-11-quiz-ux-audit.md`, issue 6. "Junior Prompt Writer 2/5" read as the player's rank, not as question difficulty.

**Acceptance Criteria:**
- No difficulty row in the statistics names a rank

---

### QUIZ-628 · A quiz has five names, and its results button lies
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-11. A multiple-choice results screen says "Quiz complete", and a Likert survey keeps "Assessment complete". "Start another assessment" is "Back to the track". A new "Play again" button starts the same quiz through `startQuiz`, without the first sitting's topic picks, and a refused start shows its reason on the results screen. The e2e strings changed with it, and the e2e suite was not run.
**Discovered by:** the quiz UX audit, issue 7. The results button that said "Start another assessment" returned to the track.

**Acceptance Criteria:**
- The results buttons say what they do
- A player can start the same quiz again from the results

---

### QUIZ-629 · The results lead nowhere specific
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `WeakestTopicLessons.vue` links the results to `?lessons=<area>#<group>` for the weakest topic that names a lesson group, and `LessonList.vue` scrolls to that group heading, clear of the navbar. Only Prompting and Agents & Tool Use have lessons, so only those quizzes show the link.
**Discovered by:** the quiz UX audit, issue 8. Lesson links existed only inside each answer of the review dialog.

**Acceptance Criteria:**
- A quiz with a weak topic that has lessons links to them from the results
- No link shows when no such topic exists

---

### QUIZ-630 · The question screen does not name the quiz
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `GamePlay.vue` shows the quiz label without a trailing " Quiz" beside the count, for example "Prompting · Question 2 of 10". The ask-question category is not shown: it is a difficulty tier, or for MBTI the factor a question scores.
**Discovered by:** the quiz UX audit, issue 9.

**Acceptance Criteria:**
- The progress row names the quiz

---

### QUIZ-631 · Topic chips are tiny, and their reason is hover-only
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-11. `TopicPicker.vue` gives chips a 44 px minimum height on a coarse pointer, drops the hover-only `title`, and shows one visible line under the chips when a topic is struck out. The 44 px height was not checked on a touch device.
**Discovered by:** the quiz UX audit, issue 10.

**Acceptance Criteria:**
- A struck-out chip's reason is visible without hover
- A chip is at least 44 px tall on a touch screen

---

### QUIZ-632 · The statistics dialog looks like another product
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** 2026-11-11. The dialog, every `quizzes/<topic>/Statistics.vue` panel, `TagMasteryMap.vue` and `BeliefAudit.vue` use the app tokens, and the headings lose their emoji. Text uses `text-sage-hover` and `text-error-text`, because `text-sage` measured 4.35:1 and `text-rose` 3.13:1 on the page background. A rose bar fill is 2.54:1 against its track, accepted because the percentage shows as text.
**Discovered by:** the quiz UX audit, issue 11.

**Acceptance Criteria:**
- The dialog uses the app's light tokens
- Its text meets 4.5:1

---

## E46 — Lesson Progress

**E46 is complete, 2026-11-12.** A lesson card says "Started" or "✓ Completed", the track card counts completed lessons, the next-lesson link passes over completed lessons, and a guest's progress follows them onto an account. Migration 010 is applied to the database in `server/.env`, and the store SQL was checked there. A deploy to any other database needs `npm run migrate -- 010` first.

Filed on 2026-11-12. The user asked for a clear view of which lessons a player
completed and which the player did not open yet. Today the app records nothing
about a lesson. The list shows 61 cards that look the same on every visit, and
QUIZ-657's next-lesson link cannot say where a player stopped.

**Storage follows the quiz storage.** A guest has no store of their own in the
browser. The browser keeps one GUID in `localStorage` (`quiz.playerId`), and
the server keeps the guest's rows in Postgres under that GUID. A verified token
replaces the GUID with the Auth0 subject (QUIZ-135). `/api/claim` moves a
guest's rows onto the account at sign-in (QUIZ-136), and `DELETE /api/me`
deletes them (QUIZ-138). Lesson progress takes the same path, so a guest and a
signed-in player use one mechanism. A list of lesson ids in `localStorage` was
rejected: it would not follow a player to a second device, and the claim would
need a second channel.

**Two facts, one row.** A lesson is *started* when the player opens any of its
step pages. It is *completed* when the player reaches its last step page.
Neither fact is cleared, as `completed_at` on `branch_progress` is not cleared.
A boss fight that the player loses still counts as completed, because the
lesson is reading, not a test. The quiz measures what the player knows.

**What the player sees.** A lesson card says "Completed" or "Started" in words,
and an unopened card shows neither. The colour reinforces the word and does not
replace it, as on the branch cards (QUIZ-152).

QUIZ-658 records and shows completed lessons through the in-memory store.
QUIZ-659 keeps them in Postgres. QUIZ-660 adds the started state. QUIZ-661
moves them onto an account at sign-in. QUIZ-662 puts the count on the track
card. QUIZ-663 leads the last step of a completed lesson to the first lesson
not yet completed.

### QUIZ-658 · Record a completed lesson and show it on the lesson list
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `8158f6a6`. `server/src/lesson-progress.js` holds the in-memory store, and `POST /api/lessons/:id/progress` records a completion for the token or `player_id`. `/api/lessons` gives each summary a `status`, the list card says "✓ Completed", and `DELETE /api/me` calls `forget`. An unknown id answers 404. A browser check completed `why-agents-fail` and saw the word on its card only. Server 342/342, frontend 971/971.
**Discovered by:** the user, on 2026-11-12, after QUIZ-657. The lessons have a
reading order and a next-lesson link, but nothing says which lessons a player
finished.

Add `server/src/lesson-progress.js` with an in-memory store behind the
interface `branch-progress.js` uses: `markCompleted(playerId, lessonId)`,
`statusesFor(playerId, lessonIds)` and `forget(playerId)`. The Postgres store
is QUIZ-659, so this ticket is usable in development and in the tests.

`POST /api/lessons/:id/progress` takes `{ completed: true }` and identifies the
player the way `/api/start` does: the token if there is one, else
`player_id`. An unknown lesson id answers 404. The last step page of
`LessonPage.vue` sends it once on load. `GET /api/lessons?area=` takes
`player_id` and the token, and gives each summary a `status` of `completed` or
`null`. `DELETE /api/me` calls `forget`.

The server trusts the client's `completed` flag. Nothing depends on it except
the player's own list, so a forged flag harms nobody.

**Acceptance Criteria:**
- Reaching the last step page of a lesson marks it completed for that player
- A step page other than the last marks nothing
- The lesson list shows "Completed" in words on each completed card, and
  nothing on the other cards
- A second player's list shows none of the first player's completions
- `DELETE /api/me` removes the account's lesson progress
- A POST for an unknown lesson id answers 404 and stores nothing

---

### QUIZ-659 · Keep lesson progress in Postgres
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `75a9616c`. `server/migrations/010_lesson_progress.sql`, `PostgresLessonProgress`, and a `lesson_progress` entry in `schema-check.js`. `createLessonProgress` warns that progress is in memory when `DATABASE_URL` is not set. On 2026-11-12, before the migration, `npm run check:schema` named the four `lesson_progress` columns and `010_lesson_progress.sql` and exited 1. With approval, `npm run migrate -- 010` applied it to the database in `server/.env`, and `check:schema` then passed. A script ran the real store through the Neon driver with `e46-verify-` player ids: a new store instance read back a completion and a start, and a second completion kept both first stamps. The script deleted its rows.
**Discovered by:** the user, on 2026-11-12, with QUIZ-658. Progress in memory
is lost at every deploy, so a player's completions would vanish without an
error.
**Depends on:** QUIZ-658

Add `server/migrations/010_lesson_progress.sql`:

```sql
CREATE TABLE IF NOT EXISTS lesson_progress (
    player_id    text        NOT NULL,
    lesson_id    text        NOT NULL,
    started_at   timestamptz,
    completed_at timestamptz,
    PRIMARY KEY (player_id, lesson_id)
);
```

`started_at` is in the table now, so QUIZ-660 needs no second migration.
`createLessonProgress` picks the Postgres store when `DATABASE_URL` is set and
falls back to memory with a warning, as `createBranchProgress` does. Add the
table to `schema-check.js`, so `npm run check:schema` reports a deploy that
did not run the migration.

A lesson id is a slug in `domain/src/lessons/*.ts`. A renamed id leaves its
rows behind, and the renamed lesson shows as not started. No lesson id has
changed since E38, so this ticket accepts that.

**Acceptance Criteria:**
- A completion survives a server restart against Postgres
- A second completion of one lesson keeps the first `completed_at`
- `npm run check:schema` names `lesson_progress` when the migration is missing
- With no `DATABASE_URL`, the server logs that lesson progress is in memory

---

### QUIZ-660 · Show a lesson that was opened but not finished as Started
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `b1b1f338`. Every step page posts `{ completed: false }` or `{ completed: true }`, both stores set `started_at` once, and `completed` wins over `started`. The list card says "Started". A browser check opened step 2 of `what-drives-agent-result` and saw "Started" on its card. Server 353/353, frontend 972/972.
**Discovered by:** the user, on 2026-11-12. The user asked to see which
lessons are not yet viewed, as well as which are completed. With QUIZ-658
alone, a lesson that a player left halfway looks the same as one they never
opened.
**Depends on:** QUIZ-659

Every step page sends `{ completed: false }` on load, and the store sets
`started_at` once. The summary `status` becomes `completed`, `started` or
`null`, and `completed` wins over `started`. A started card says "Started" in
words.

**Acceptance Criteria:**
- Opening any step page of an unopened lesson marks it started
- A started lesson that is then completed shows "Completed" only
- A second visit keeps the first `started_at`
- An unopened lesson card shows neither word

---

### QUIZ-661 · Move a guest's lesson progress onto the account at sign-in
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `c35e1e25`. `reassign` on both stores, called from `/api/claim`. In Postgres one `INSERT ... SELECT ... ON CONFLICT` keeps the earlier of each stamp with `LEAST`, then deletes the guest rows. The in-memory merge is tested. On 2026-11-12 the same script ran the Postgres merge against the database in `server/.env`: the account kept the guest's earlier stamps on a lesson both held, gained the guest's other lessons, and the guest had no rows left. `forget` then removed the account rows. Server 357/357.
**Discovered by:** the user, on 2026-11-12. A guest reads lessons, then signs
in, and the account must not start with an empty lesson list. `/api/claim`
already moves the other four stores.
**Depends on:** QUIZ-658

Add `reassign(fromPlayerId, toPlayerId)` to both stores, and call it in
`/api/claim`. If the account already has a row for a lesson, keep the earlier
`started_at` and the earlier `completed_at` from the two rows. A plain update
of `player_id` would break the primary key on that lesson.

**Acceptance Criteria:**
- After a claim, the account shows the guest's completed lessons
- A lesson that both the guest and the account completed keeps the earlier
  `completed_at`, and the claim does not fail
- After a claim, the guest GUID has no lesson rows

---

### QUIZ-662 · Show how many lessons a branch has completed on its track card
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `948b6fb8`. `/api/track` adds `lessonsCompleted` to each branch from one `statusesFor` read, and the link reads "Lessons · 1 of 26 completed" in a browser check. Server 358/358, frontend 974/974.
**Discovered by:** the user, on 2026-11-12. The track page is where a player
chooses what to do next, and its Lessons link does not say how far the player
read.
**Depends on:** QUIZ-658

`GET /api/track` adds `lessonsCompleted` to each branch beside `lessonCount`.
The branch card's link reads "Lessons · 4 of 35 completed" once the player
completed one, and "Lessons" before that.

**Acceptance Criteria:**
- A branch with completed lessons shows the count beside its Lessons link
- A branch with none shows "Lessons" alone
- A branch with no lessons shows no link, as now

---

### QUIZ-663 · Lead a completed lesson to the first lesson not yet completed
**Type:** Feature | **Priority:** P3 | **Status:** ⏭️ Skipped
**Skipped 2026-11-13.** The user ruled this ticket not valid and chose QUIZ-676: the last lesson ends the branch. `8f34905f` reverted the behavior on the wave 2 branch. Reopen if players report that a completed lesson leads them into lessons they already finished.
**Was shipped:** `23839111`. `nextLessonOf` takes the completed ids, passes over them, and goes back to the earliest lesson not completed. `/api/lessons/:id` reads them for the token or `player_id`, and reads anonymously on a bad token. The last lesson of an area now leads back to the first unread lesson, so two QUIZ-657 tests changed to that rule. A browser check led `what-drives-agent-result` past the completed `why-agents-fail`. Domain 674/674, server 359/359.
**Discovered by:** the user, on 2026-11-12. QUIZ-657 leads each lesson to the
next one in the reading order. A player who returns after a break and opens a
lesson they finished long ago is then led into lessons they also finished.
**Depends on:** QUIZ-658

`nextLesson` on `/api/lessons/:id` becomes the first lesson after this one, in
the reading order, that the player has not completed. If every later lesson is
completed, it is the first one in the area that is not completed. If every
lesson is completed, it is null.

**Acceptance Criteria:**
- A completed next lesson is passed over
- With every later lesson completed, the link goes to the earliest lesson
  not completed
- With every lesson completed, the page shows no next-lesson link

---

## E48 — Prompting Lessons UX

Filed on 2026-11-12. Nine UX skill passes read the Prompting lesson list
(`?lessons=prompting`) and the ten step pages of `how-much-format-moves-a-model`.
Each pass ran in its own subagent and changed no code. The passes ran in this
order: `ux-heuristics`, `sleak`, `better-layout`, `better-writing`,
`better-typography`, `better-colors`, `better-accessibility`, `better-ui`, and
`find-animation-opportunities`. The reports are in
`docs/notes/2026-11-12-prompting-lessons-ux-passes.md`.

The passes found about 60 problems. Two or more passes found the same problem
in many cases, so each ticket here names every pass that found it. The tickets
are in the pass order, from the largest decision to the smallest. Each ticket
ships alone.

Four steps of the UX order did not run. `variant`, `prototype` and `break` are
not installed. A subagent cannot load `review-animations`, so the motion pass
reviewed the existing motion by hand. Run `/review-animations` and `break` on
the diff of each motion ticket.

The lesson components draw every lesson of every branch, so each change also
reaches the Agents & Tool Use lessons. The tickets accept that. A ticket that
changes a `.vue` file stays open until `interface-review` passes on its diff
(`.claude/rules/interface-review.md`).

Not filed: logical CSS properties (`ps-` in place of `pl-`), because the app has
no right-to-left language. Also not filed: `antialiased` on the root, because
its only effect is on macOS, and no pass measured that.

**Waves.** E48 and E49 run together in three waves. In a wave, each session
runs in its own worktree and owns its files. Inside a session, the tickets run
one at a time, in the order given. The full plan, with the files that each
session owns and the steps at the end of a wave, is in
`docs/notes/2026-11-12-e48-e49-wave-plan.md`.

| Wave | Session | Tickets, in order |
|---|---|---|
| 1 | Foundation | QUIZ-722, QUIZ-715, QUIZ-714, QUIZ-719 |
| 1 | Ratchet | QUIZ-721 |
| 1 | Games | QUIZ-672, QUIZ-673, QUIZ-701, QUIZ-703, QUIZ-704, QUIZ-702, QUIZ-695, QUIZ-684, QUIZ-686, QUIZ-688, QUIZ-690 |
| 1 | Lesson copy | QUIZ-680, QUIZ-689 |
| 1 | Quiz panels | QUIZ-717, QUIZ-718 |
| 1 | Navigation | QUIZ-696 |
| 2 | Lesson flow | QUIZ-673, QUIZ-674 to QUIZ-679, QUIZ-681 to QUIZ-683, QUIZ-685, QUIZ-687, QUIZ-691, QUIZ-705, QUIZ-706, QUIZ-709, then QUIZ-694, QUIZ-693, QUIZ-692, and the rest of QUIZ-689 and QUIZ-695 |
| 2 | Lesson visuals | QUIZ-697 to QUIZ-700, QUIZ-707, QUIZ-708, QUIZ-712, QUIZ-710, QUIZ-711, QUIZ-713 |
| 2 | Tier colors | QUIZ-716 |
| 2 | Lesson copy | The rest of QUIZ-690 |
| 3 | Palette sweep | QUIZ-720 |

A ticket that uses a token names its Foundation ticket in **Depends on**.
QUIZ-721 runs in wave 1, so that no session adds a hard-coded value. Its
baseline then falls as each wave lands.

**Wave 1 result, 2026-11-12.** Six branches merged into `fill-out-epics`.
QUIZ-673 stopped, because it needs `LessonPage.vue`, and moved to wave 2. Three
tickets are partly done:

- QUIZ-689: the group titles on the lesson list stay in title case, because a
  `.vue` file matches on them.
- QUIZ-690: the lesson text in `domain/src/lessons` still says "ledger" or
  "rows" in about 46 places.
- QUIZ-695: the step counter in `LessonPage.vue` has no tabular figures.

The user accepted the review findings of every other wave 1 ticket that changed a
`.vue` file on 2026-11-12, so those tickets are done.

**Wave 2 result, 2026-11-13.** Four branches merged into `fill-out-epics`
with no conflict. QUIZ-695, QUIZ-700 and QUIZ-710 are done. QUIZ-716 is stale
after QUIZ-632, and its ticket says why. QUIZ-690 stays open for two evidence
badge boundaries. The user accepted the review findings of every other wave 2 ticket on
2026-11-13, so those tickets are done.

**Wave 3 result, 2026-11-13.** The palette sweep merged into
`fill-out-epics`. No `.vue` file has a hex value, a palette class or a
`dark:` class, and 87 palette classes remain in `.ts` files. QUIZ-720 waits
for an `interface-review` of its diff.

### QUIZ-672 · Keep the learner in a game until the game ends
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `ae2fd2be`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. A game step shows one filled button at most, and the page button stays secondary until the game ends.
**Discovered by:** the `ux-heuristics` and `sleak` passes on 2026-11-12. On a
game step, the filled "Next →" button of the page (`LessonPage.vue:219`) sits
under the game. The action that continues the game is an underlined text link
("Next round", "Next question", "Try again"). On step 3, "Lock it in" and
"Next →" are both filled sage buttons. A learner who clicks the filled button
leaves the step before the last round and never sees the finding. The
`better-ui` pass found the same text links in `LessonGame.vue:66`,
`GapGuesser.vue:82` and `BossFight.vue:85`.

**Acceptance Criteria:**
- In every state of every game, one filled button shows at most
- While a game is not finished, a filled button continues the game
- The page "Next →" is the filled button only after the game shows its finding

The first two criteria changed on 2026-11-12, after the interface review of
wave 1. Before the learner picks, a game shows only outlined options and an
outlined page "Next →". A filled option button is the wrong fix.

---

### QUIZ-673 · Change lesson steps without a page load
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `ux-heuristics` pass on 2026-11-12. Each step link is an
`<a href>`, so each step is a full page load. The game state lives in refs
(`BossFight.vue:151-154`), so Back and then Next resets a boss fight to its
start. A walk of the steps also showed a blank page with "Loading the lesson…"
on step 4 while the lesson loaded again.

**Acceptance Criteria:**
- After two hits in a boss fight, Back and then Next still shows two hits
- No step change shows "Loading the lesson…"
- The URL still carries `&step=N`, and the browser Back button goes to the
  step before

**Wave 2 note, 2026-11-12:** `d2dc43d0`. The step buttons push a history entry and show the step in place, and a step that was shown stays mounted. In the browser, the ten steps of the format lesson showed no load, and a boss fight kept its round and hearts across Next and Back. `BossFight.vue` needed no change. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-674 · Mark a lesson complete when the learner finishes its last game
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `ux-heuristics` pass on 2026-11-12. The app records a
completed lesson only when the Sources step loads (`LessonPage.vue:47`,
`lesson-steps.ts:19`). A learner who finishes the boss fight and leaves stays
"Started" on the list. The "Read that lesson" link on the close step
(`LessonPage.vue:176`) leaves before the Sources step, so it causes the same
result.

**Acceptance Criteria:**
- A learner who leaves on the close step after the boss fight sees "Completed"
  on the card
- A learner who leaves through "Read that lesson" sees "Completed" on the card
  of the lesson that they left

**Wave 2 note, 2026-11-12:** `e7721116`. The end of the boss fight and a click on "Read that lesson" record the lesson as completed, with a keepalive write. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-675 · Open a started lesson at the step where the learner stopped
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `ux-heuristics` pass on 2026-11-12. The card link has no
step (`LessonList.vue:97`), and the progress write sends only `completed`
(`LessonPage.vue:66`). A learner who stopped on step 6 starts again on step 1.

**Acceptance Criteria:**
- A learner who leaves a lesson on step 6 opens it again on step 6 from its card
- A completed lesson opens on step 1

**Wave 2 note, 2026-11-12:** `dc1e9c12`. Assumption: the step is kept in `localStorage`, because the server stores only started and completed, and the server is not in this session. A second device opens on step 1. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-676 · Close the branch after its last lesson
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `ux-heuristics` pass on 2026-11-12. For the last lesson,
`what-makes-someone-good-at-prompting`, the API returns lesson 1 as
`nextLesson`. The learner gets no sign that the branch is finished, and the
"Next lesson" button starts the branch again.

**Acceptance Criteria:**
- The last step of the last lesson in a branch shows no "Next lesson" button
- That step says that the branch is finished, and its filled button goes back
  to the track

**Wave 2 note, 2026-11-13:** The user ruled QUIZ-663 not valid. `8f34905f` makes `nextLessonOf` return null for the last lesson and stops the server reading completions for it. `f4033088` shows "You finished the last lesson in this branch." and makes "Go to the track" the filled button. A browser check at 375 px showed both on step 10 of `what-makes-someone-good-at-prompting`. `domain/src/lessons/lesson-view.ts` is in the Lesson copy session's files, so check it at the merge. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-677 · Give every lesson page a way back to the list
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the review of the pages before the passes, and the
`ux-heuristics` and `better-writing` passes on 2026-11-12. A lesson step has no
link to the list or the track until the last step. "Lesson not found" links to
`/` (`LessonPage.vue:96`). The load errors have only "Try again" and say
"Failed to load the lessons." with no next step. The list shows its only way
back at the bottom, under 35 cards.

**Acceptance Criteria:**
- Every step has a link to the lesson list of its branch
- `?lesson=nope` links to a lesson list or to the track
- Each error message says what to do next, and the page has a control for it
- The list has a link back to the track above its first group

**Wave 2 note, 2026-11-12:** `831a2fab`. Every step has an "All lessons" link at its top. "Lesson not found" links to the Backend Developer track. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-678 · Lead the lesson list with one Continue button
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the review of the pages before the passes, and the `sleak`
pass on 2026-11-12. The list is 7127 px high at 375 px. All 35 card titles have
the same sage accent, and nothing says where to start. The heading says
"Lessons", not the branch, and the page has no count of the lessons completed.

**Acceptance Criteria:**
- The heading names the branch, for example "Prompting lessons"
- One filled button above the first group opens the first lesson not completed,
  and its label names that lesson
- A line under the heading says how many lessons the learner completed, for
  example "4 of 35 completed"
- The list has no other filled button

**Wave 2 note, 2026-11-12:** `68141591`. The list API sends no branch name, so the list reads it from `/api/track`. If that read fails, the heading says "Lessons". Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-679 · Make the lesson card easy to scan
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `sleak`, `better-layout` and `better-typography` passes
on 2026-11-12. The card title and the opening are both 16 px. A completed card
looks the same as a card not read. The card has 32 px of side padding, so the
text column at 375 px is 279 px wide. The meta lines of two cards in one row
sit 24 px apart. Only the title is a link. Eleven titles or openings end on a
last line under 60 px wide.

**Acceptance Criteria:**
- The title is 18 px or larger and larger than the opening
- A completed card is visually muted, and still says "Completed" in words
- At 375 px, the text column is 311 px wide or more
- The meta lines of the cards in one row are at the same height
- A click anywhere on the card opens the lesson
- At 1024 px, no card opening ends on a last line under 60 px wide

**Wave 2 note, 2026-11-12:** `436b3f2d`, `df2bdc45`, `c3c2037a`. In the browser: the text column is 311 px at 375 px, the meta lines of each row align at 1024 px, and no opening or title ends on a last line under 60 px at 1024 px. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-680 · Write card openings that do not depend on the lesson before
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `bc16dd1c`, merged in wave 1. Four Prompting lessons open with a sentence that names no other lesson. The lesson check, domain 674/674 and server 359/359 pass.
**Discovered by:** the review of the pages before the passes on 2026-11-12. A
card shows the first sentence of the lesson as its opening. Some of these
sentences refer to the lesson before, for example "The last three lessons
measured how much the format and the wording of a prompt move a model". On a
card, the reader does not know which lessons those are.

**Acceptance Criteria:**
- No card opening refers to another lesson
- The first paragraph of each lesson still reads correctly

---

### QUIZ-681 · Lead the last step with the next lesson
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `sleak`, `better-layout` and `better-writing` passes on
2026-11-12. Step 10 starts with six source claims. At 375 px, "Next lesson"
starts at 1739 px. The step has three links that start with "Back": "← Back",
"Back to the lessons" and "Back to the track". At 375 px, the gap between
"← Back" and "Next lesson" is 0 px, and the arrow of "← Back" wraps.

**Acceptance Criteria:**
- At 375 x 812, the "Next lesson" button starts above 812 px
- The sources come after the next-lesson button
- No two links on one step start with "Back"
- At 375 px, every gap between the step controls is 12 px or more, and
  "← Back" stays on one line

**Wave 2 note, 2026-11-12:** `779f36c2`. In the browser at 375 x 812, "Next lesson" starts at 217 px, and "← Back" is the only link that starts with Back. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-682 · Make the step heading the main heading of a step
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `sleak` and `better-typography` passes on 2026-11-12.
The 24 px lesson title repeats at the top of all ten steps and takes two lines
on a phone. The 20 px step heading starts 195 px down. The counter "STEP 1 OF
10" uses the same uppercase style as the "EXAMPLE", "CLUES" and "TRUE OR FALSE?"
labels.

**Acceptance Criteria:**
- On every step, the step heading is larger than the lesson title
- The page has one `h1`
- The step counter has a style different from the content labels

**Wave 2 note, 2026-11-12:** `fbcf9ca0`. Partly done. The step heading is the one `h1` on a step that is not a game. A game step (the game, the gap guesser, the detective case, ship it) has no `h1`, because each game draws its own `h2` and the game components are in the Lesson visuals session. The rest needs a change there: a game takes its heading level from the page, or drops its heading. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-683 · Keep the step buttons in one place on a phone
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-layout` pass on 2026-11-12. At 375 px, the top
of the Next button moves between 479 px and 1789 px from step to step. It is
under the 812 px fold on six of the ten steps.

**Acceptance Criteria:**
- At 375 x 812, the Next button is at the same place on all ten steps, with no
  scroll
- The buttons clear the safe area at the bottom of the screen

**Wave 2 note, 2026-11-12:** `bc9903c2`. In the browser at 375 x 812, Next starts at 754 px on all nine steps that have it. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-684 · Keep a closed evidence badge the same when its neighbour opens
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `eb644edc`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. A closed evidence badge keeps its size when its neighbour opens.
**Discovered by:** the `better-layout` pass on 2026-11-12. At 1280 px, an open
badge on step 5 (`EvidenceBadges.vue:2`) stretches the closed badge next to it
from 106 px to 178 px. The clue grid in `DetectiveCase.vue:7` does the same.
QUIZ-664 is the same defect on the track page.

**Acceptance Criteria:**
- With one badge open, the badge next to it stays 106 px high
- The clue grid behaves the same

---

### QUIZ-685 · Separate the lesson groups on the list
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-layout` pass on 2026-11-12. The gap between two
cards is 16 px and the gap between two groups is 24 px, because the margins
collapse. The six groups read as one list of 35 cards.

**Acceptance Criteria:**
- The gap between two groups is 32 px or more

**Wave 2 note, 2026-11-12:** `974e16e7`. In the browser at 1024 px, the gap between two groups is 32 px. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-686 · Keep the lineup bins in view while the learner sorts
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `e35edf77`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The lineup bins stay in view while the learner sorts. The width at 320 px is not verified.
**Discovered by:** the `better-layout` pass on 2026-11-12, on step 3 of
`same-request-different-words`. At 375 px, the card tray is 348 px high and the
third bin is under the fold. The learner scrolls down and up for each of five
cards. At 1280 px, two bins sit in a grid of three columns, and a 248 px column
stays empty.

**Acceptance Criteria:**
- At 375 x 812, the selected card and every bin are visible together
- At 1280 px, two bins fill the row

---

### QUIZ-687 · Say what the question count on a lesson counts
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-writing` pass on 2026-11-12. The card and the
last step show "17 questions" for `how-much-format-moves-a-model`
(`LessonList.vue:100`, `LessonPage.vue:209`). The number counts the quiz
questions that cite the claims of the lesson. The lesson itself asks five. A
learner reads the number as the length of the lesson. QUIZ-670 fixed the same
kind of bare count on the track page.

**Acceptance Criteria:**
- The label says what the number counts, for example "Backs 17 quiz questions",
  or the count is removed
- A screen reader reads the label with the count

**Wave 2 note, 2026-11-12:** `5508a0c5`. The label says "Backs 17 quiz questions". Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-688 · Use one label for each game action
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `bafe56d0`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. Each game action has one label. The review found that "Lock it in" and "Wrong call" remain.
**Discovered by:** the `better-writing` pass on 2026-11-12. The games use six
labels for the action that moves on: "Next round", "See the finding", "See your
total", "Next question", "Finish the fight" and "Lock it in". The score shows
as "Score:", "Total:" and "N of M right". The feedback uses idioms such as "You
called it." and "Not this time.", and "You said False." does not give the
correct answer. A clue says "Tap to open" on a pointer device.

**Acceptance Criteria:**
- Each game action has one label in all the games
- Every score shows as "Score: N of M"
- Every result says the correct answer in words
- No label tells the learner to tap

---

### QUIZ-689 · Use sentence case for every lesson heading
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-writing` pass on 2026-11-12. The step headings
from the API use title case ("Same Content, New Clothes", "Boss Fight"). The
lesson titles, "So what do you do?" and "Sources" use sentence case.

**Acceptance Criteria:**
- Every `h1`, `h2` and `h3` on the list and the steps is in sentence case

**Wave 2 note, 2026-11-12:** `cab85594`. The group titles on the list show in sentence case. The bank category stays as sent in a data attribute, which the link from the results screen matches. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-690 · Remove ledger words from the lesson steps
**Type:** Feature | **Priority:** P3
**Discovered by:** the `better-writing` pass on 2026-11-12.
`EvidenceBadges.vue:32` says "The ledger records no boundary". The `applyIntro`
of four lessons says "The rows measured other models". A learner does not know
the ledger or its rows.

**Acceptance Criteria:**
- The words "ledger" and "rows" do not show on any step

**Wave 2 note, 2026-11-12.** The lesson text in `domain/src/lessons` no
longer says "ledger" or "row". It says "findings", "research" or "our review"
in their place. Two evidence badges still show the words, because the page
shows the boundary from the ledger behind a badge. The boundary of
`prompting-29` says "a ledger", and the boundary of `prompting-180` says "This
row". The fix is an edit in `docs/research/practice/prompting.md`, which the
lesson copy session did not own. The ticket stays open until that edit lands.

**Note, 2026-12-31.** The words came back with the later lesson batches. In the built lessons, 849 sentences in 261 of the 373
lessons talk about "the row", such as "The row counts the models but does not name them" in `what-temperature-changes`. Building on
LLM APIs has the most, with 183. Prompting and Agents & Tool Use have none. Found while the user looked at the How LLMs Work lessons
for a redesign of the lesson system. A redesign that writes the lessons again can close this ticket.

---

### QUIZ-691 · Name the lesson that "Read that lesson" opens
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-writing` and `better-accessibility` passes on
2026-11-12. "Read that lesson" (`LessonPage.vue:176`) does not say where it
goes, and it makes no sense out of context. For the format lesson, it opens the
same lesson as "Next lesson".

**Acceptance Criteria:**
- The link text contains the title of the lesson that it opens
- The link does not show when it opens the same lesson as "Next lesson"

**Wave 2 note, 2026-11-12:** `d7c2578e`. The lesson API sends only the id, so the page reads the title from the list of the area. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-692 · Stop the browser from making a false bold
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Depends on:** QUIZ-714
**Discovered by:** the `better-typography` pass on 2026-11-12.
`frontend/index.html:11` loads DM Sans at 400, 500 and 600 only. Weight 700 is
used in `GapGuesser.vue:57`, `EvidenceBadges.vue:25`, `LessonPage.vue:187`,
`TruthCheckView.vue:48` and `TableGraphic.vue:12`, so the browser makes a false
bold.

**Acceptance Criteria:**
- No DM Sans text computes a weight of 700 unless DM Sans 700 is loaded

**Wave 2 note, 2026-11-12:** `3a36bcea`. Partly done. `LessonPage.vue` and `TableGraphic.vue` use no DM Sans 700. In the browser, `GapGuesser.vue` (the guess) and `EvidenceBadges.vue` (the grade) still compute 700. The Lesson visuals session owns those files. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-693 · Keep the lesson text to about 70 characters a line
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Depends on:** QUIZ-714
**Discovered by:** the `better-typography` pass on 2026-11-12. The lesson is
768 px wide (`LessonPage.vue:91`), so paragraphs run 84 to 99 characters a
line. The source lines on step 10 reach 107. The cells of the evidence table
(`TableGraphic.vue`) are 16 px text that takes three or four lines, and short
cells sit in the middle of their row.

**Acceptance Criteria:**
- At 1280 px, no paragraph or list item is longer than 75 characters a line
- In each table row, the text of every cell starts at the same height

**Wave 2 note, 2026-11-12:** `b5370370`. In the browser at 1280 px, the longest line on the ten steps of the format lesson is 75 characters. The cap is `34em`, because `62ch` held 88 characters: the zero of DM Sans is wide. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-694 · Set the lesson headings in the heading font
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Depends on:** QUIZ-714
**Discovered by:** the `better-typography` pass on 2026-11-12. The lesson pages
load Libre Baskerville (`--font-heading`) but use it only on the truth
statement. The results screens use it on their headings. The lesson headings
use DM Sans.

**Acceptance Criteria:**
- The `h1` and `h2` of the list and the steps compute a family that starts with
  "Libre Baskerville"

**Wave 2 note, 2026-11-12:** `2c2b3f2c`. Partly done. The `h1` of the list and the steps and the group `h2` compute Libre Baskerville. The `h2` of each game is in a game component, which the Lesson visuals session owns. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-695 · Keep numbers still while they change
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `86104ed9` (wave 1) gives the counters, the scores and the gap guess `tabular-nums`, and boxes the guess in `ch`. `fbcf9ca0` adds the step counter. `364befee` loads Plus Jakarta Sans with the digits only, and `.tabular-nums` in `style.css` puts it before DM Sans. At 40 px, "111111" and "888888" both measure 144 px at 400, 600 and 700. The user accepted the interface review on 2026-11-13, with its LOW finding: the digit font loads with `display=swap`, so a number can change width once on the first visit.
**Discovered by:** the `better-typography` pass on 2026-11-12. The 30 px guess
in the gap guesser (`GapGuesser.vue:57`) moves left and right as the slider
moves. The round counters, the scores and the step counter do the same.

**Acceptance Criteria:**
- The width of the guess stays the same while the slider moves across
  two-digit values
- The counters and scores use tabular numbers

**Wave 1 note, 2026-11-12:** the counters and scores carry `tabular-nums`, but
the class has no effect. DM Sans, as `index.html` loads it from Google Fonts,
has no tabular figures. In the browser at 40 px, "111111" measures 74.89 px and
"888888" measures 145.92 px, with or without `tabular-nums`. The second
criterion is not met until the counters use a font with tabular figures. The
guess box in `ch` meets the first criterion.

**Wave 2 note, 2026-11-12:** The step counter carries `tabular-nums` (`fbcf9ca0`). The second criterion stays open: DM Sans, as `index.html` loads it, has no tabular figures, and the font is the user's decision.

**Wave 2 note, 2026-11-13:** The user chose DM Mono, in `b35c5229`. `index.html` loads it with the ten digits only, and `.tabular-nums` in `style.css` puts it before DM Sans, so only the digits change font. In the browser at 40 px, "111111" and "888888" both measure 144 px at 400 and at 700, against 74.89 px and 145.92 px before. Letters in the same element measure the same as before. DM Mono stops at 500, so a bold number is synthesized bold. Both criteria are met in code. Waits for `interface-review` of the wave 1 and wave 2 diffs (`.claude/rules/interface-review.md`).

**Interface review, 2026-11-13:** Approve, with two MEDIUM findings on DM Mono: a slashed zero and a serifed 1 inside DM Sans text, and a synthesized bold, because DM Mono stops at 500. The user chose to try another font. Of nine fonts loaded with `text=0123456789`, eight kept their tabular figures. Plus Jakarta Sans is closest to DM Sans, with a plain zero and a real 600 and 700. `364befee` loads it in place of DM Mono. At 40 px, "111111" and "888888" measure 144 px at 400, 600 and 700, and letters measure the same as before. The LOW finding stays: the digit font loads with `display=swap`, so a number can change width once on the first visit. Waits for the user to accept the review, or for a second `interface-review` run.

---

### QUIZ-696 · Keep the navigation readable when the system uses dark mode
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `9989730b`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. `Navbar.vue` has no `dark:` class, so the labels stay readable on the white surface.
**Discovered by:** the `better-colors` pass on 2026-11-12. `Navbar.vue:57`,
`:68-69`, `:85` and `:93` use `dark:` classes. Tailwind v4 applies them when
the operating system is in dark mode, but `style.css` defines no dark theme. In
dark mode, the navigation text is `gray-300` on white (1.47:1), and the current
item is `gray-200` on white (1.24:1). The navigation shows on every page, not
only on the lessons.

**Acceptance Criteria:**
- With dark mode emulated, the navigation colors do not change, or every
  navigation label measures 4.5:1 or more

---

### QUIZ-697 · Make sage and rose text readable on the page background
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `f7c5f327` and `763e3040`. The game components, the graphics and the folklore link use `--color-sage-text` and `--color-rose-text`. The answer text moved to the answer tokens in QUIZ-698. Not done: the links in `LessonPage.vue` and `LessonList.vue` still use `text-sage`, and the Lesson flow session owns those files. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Depends on:** QUIZ-722
**Discovered by:** the `better-colors` and `better-accessibility` passes on
2026-11-12. Sage `#4A7C6B` on `#F5F4F1` measures 4.35:1, and rose `#C4756A`
measures 3.13:1. Both are under the 4.5:1 of WCAG 1.4.3. Each hue has one step
for fill, border and text. The links, the results and the answer colors in all
the games use these steps.

**Acceptance Criteria:**
- A text token for sage and a text token for rose each measure 4.5:1 or more on
  `--color-bg`
- All text in sage or rose on the lesson pages uses these tokens

---

### QUIZ-698 · Mark the correct answer with its own color and words
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `4090d66d`, `95d58e99`, `57050f6e`, `494c623f`, `d6481b34`, `9dc0ffb5`, `1250c38a` and `ff1e7523`. Every game marks answers with `--color-correct` and `--color-incorrect`. The lesson game, boss fight and detective case say "Your answer" and "Correct answer" (`answer-label.ts`) and have no `aria-pressed`. The boss hearts are ink, not rose. The ship-it game has no label, because a learner picks until the answer ships: its ruled-out options keep their strike-through and feedback. `95d58e99` left two truth check assertions on the old classes for one commit, and `ff1e7523` fixed them. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Depends on:** QUIZ-722
**Discovered by:** the `better-colors` and `better-accessibility` passes on
2026-11-12. Sage means "a link" and "correct", so an answered option looks like
a link. Only color and bold mark the correct option (`LessonGame.vue:34`,
`BossFight.vue:44`, `DetectiveCase.vue:22`, `ShipItGame.vue:36`). The answer
buttons carry `aria-pressed` and stay enabled after the pick. The hearts that
are left in the boss fight are rose, which also means "incorrect".

**Acceptance Criteria:**
- Correct and incorrect answers use their own color tokens, not the link color
- The picked option says "Your answer", and the correct option says "Correct
  answer", in text
- A one-shot answer has no `aria-pressed`

---

### QUIZ-699 · Keep amber for answers that are partly true
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `93439ca9`. The detective case has no amber. Amber stays only on the "Partly" verdict and the contested grade. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Discovered by:** the `better-colors` pass on 2026-11-12. The detective frame
and its clue labels are amber (`DetectiveCase.vue:28`, `:42`). Amber also means
"Partly" (`style.css:16`) and "contested" (`grade-class.ts:9`).

**Acceptance Criteria:**
- The detective case uses no amber
- Amber on the lesson pages means only "Partly" or "contested"

---

### QUIZ-700 · Give the evidence grades their own badge colors
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `f2547a6a`, on `claude/w2-lesson-visuals-4f3677`. `grade-class.ts` draws each badge on the surface with a border and text in its grade token, so the color no longer changes with the background. Folklore is purple, and unsupported and retired share gray. The quiz evidence badges in `QuestionEvidence.vue` use the same function, so they change too. No `.vue` file changed. `check:tokens` fell from 199 to 187 palette classes.
**Depends on:** QUIZ-722
**Discovered by:** the `better-colors` pass on 2026-11-12. The grade badges
(`grade-class.ts:7-12`) use raw Tailwind colors at 30 percent alpha, so their
color changes with the background. Folklore, unsupported and retired share one
gray. Step 10 of the format lesson shows a folklore badge.

**Acceptance Criteria:**
- Each grade badge uses a color token
- Folklore has a color different from unsupported and retired

---

### QUIZ-701 · Keep the keyboard focus in the game after each action
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `cb5dd72d`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The keyboard focus stays in the game after each action.
**Discovered by:** the `better-accessibility` pass on 2026-11-12. In the
browser, the focus moved to `body` after "Lock it in", "Next round" and "Next
question". The clicked control is removed, and nothing takes the focus. A
keyboard user starts again at the top of the page. The games are
`GapGuesser.vue`, `TruthCheckView.vue`, `BossFight.vue`, `LessonGame.vue` and
`ShipItGame.vue`.

**Acceptance Criteria:**
- After each game action, the focus is on the result or on the next control,
  and never on `body`

---

### QUIZ-702 · Say the unit of the gap guesser value
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `22c78b63`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The gap guesser says the unit of its value. The review found that some units in the domain data are empty.
**Discovered by:** the `better-accessibility` pass on 2026-11-12. The slider
(`GapGuesser.vue:55-67`) has no `aria-valuetext`, so a screen reader says "50",
not "50 points". The question is not linked to the slider.

**Acceptance Criteria:**
- A screen reader reads the value of the slider with its unit
- The slider is described by its question

---

### QUIZ-703 · Let a screen reader hear the boss hearts and bar
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `f6e0f2e7`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. A screen reader hears the boss hearts and bar.
**Discovered by:** the `better-accessibility` pass on 2026-11-12. In
`BossFight.vue:52-62`, `aria-label` is on a plain span. ARIA does not name a
generic element, so a screen reader can skip it.

**Acceptance Criteria:**
- A screen reader reads the hearts that are left and the state of the boss bar
- A screen reader does not read the heart glyphs one by one

---

### QUIZ-704 · Announce each game result from one stable live region
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `f64b4146`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. Each game result is announced from one stable live region. The review found that the speech timing is not verified.
**Discovered by:** the `better-accessibility` pass on 2026-11-12. Each
`role="status"` element is added together with its text, so a screen reader can
miss the announcement. The true-or-false check adds one region for each
statement. The feedback for a wrong pick in the ship-it game
(`ShipItGame.vue:44`) has no live region.

**Acceptance Criteria:**
- Each game has one live region that exists before its first result
- A screen reader announces every result, the ship-it wrong pick included

---

### QUIZ-705 · Name the lesson and the step in the browser tab
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-accessibility` pass on 2026-11-12. The title is
"Developer Quizzes" on every step and on the list. A screen reader announces
the title after each page load, so it gives no clue to the new step. QUIZ-671
did the same for the track page in `RoleTrack.vue`.

**Acceptance Criteria:**
- A step has a title such as "Step 2 of 10 · How much format moves a model ·
  Developer Quizzes"
- The list has the branch name in its title

**Wave 2 note, 2026-11-12:** `45afa85f`. The site title moved into `frontend/src/page-title.ts`. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-706 · Label the step navigation and the source links
**Type:** Bug | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-accessibility` pass on 2026-11-12. The page has
two `nav` landmarks with no name. The source links open a new tab and do not
say so (`LessonPage.vue:195-200`).

**Acceptance Criteria:**
- Each `nav` landmark on a lesson page has its own name
- Each source link tells a screen reader that it opens a new tab

**Wave 2 note, 2026-11-12:** `16b6e602`. Partly done. The step `nav` is named "Lesson steps", and each source link says that it opens a new tab. The site `nav` in `Navbar.vue` has no name, and this session does not own that file. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-707 · Give every game panel the same frame
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `c864d064`, `bb9275ab` and `9da4de02`. Seven game panels share a 1 px `--color-border` border, `--corner-lg` and the surface background, the truth check and the lineup included. The options take `--corner-md`, the next step down in `docs/design-system.md`, not the panel corner less its 16 px inset, which is below zero. Not done: the boss fight heading and the takeaway box are in `LessonPage.vue`, which the Lesson flow session owns. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Depends on:** QUIZ-715
**Discovered by:** the `better-ui`, `sleak` and `better-colors` passes on
2026-11-12. The game panels use four frames: a black 2 px border on the boss
fight, a dashed amber border on the detective case, a gray border on three
games, and a sage 2 px border on the takeaway box. The list cards use a shadow
with a raw `bg-white`. The boss fight shows its heading outside its frame, and
the other games show it inside. Panels and options both use a 4 px radius.

**Acceptance Criteria:**
- All game panels share one border, radius and background
- Every game heading is inside its frame
- The radius of a panel equals the radius of its options plus their inset

---

### QUIZ-708 · Use one warm hover color on the game options
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `4fbc02b0` and `92cfc01f`. Every game option, clue, lineup card and bin hovers to `--color-bg`, which shows on the white panel from QUIZ-707. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Discovered by:** the `better-colors` and `better-ui` passes on 2026-11-12.
Three games use `hover:bg-gray-50`, a cool gray that measures 1.05:1 on the
warm page, so the hover is almost invisible. Two games use `hover:bg-surface`.

**Acceptance Criteria:**
- `hover:bg-gray-50` does not occur in `frontend/src/features/lessons/`
- Every game option shows the same hover color

---

### QUIZ-709 · Show a panel while a lesson loads or is not found
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Discovered by:** the `better-ui` pass on 2026-11-12. The list and the lesson
show a plain "Loading…" line (`LessonList.vue:79`, `LessonPage.vue:92`).
"Lesson not found" uses `class="card"`, and no stylesheet defines that class,
so it has no style.

**Acceptance Criteria:**
- The loading state has the height of the content that replaces it, so the
  page does not jump
- "Lesson not found" shows in the same frame as the other panels

**Wave 2 note, 2026-11-12:** `31497415`. Assumption: the placeholder bars copy the line heights of the content. Their total height was not measured against a loaded page. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).

---

### QUIZ-710 · Stop the bar charts from growing on load
**Type:** Bug | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `5c8b7f34`, on `claude/w2-lesson-visuals-4f3677`. `bar-chart-config.ts` sets `animation: false`, so the bars show their final length on the first frame for every reader. A test in `graphics.test.ts` checks it. Motion review against the `improve-animations` rules: no finding, because the change removes motion.
**Discovered by:** the motion pass on 2026-11-12, on
`instructions-fade-over-turns` and `is-the-stated-reason-the-real-reason`.
Chart.js grows the bars from zero over 1000 ms by default
(`graphics/bar-chart-config.ts:25-34`). JavaScript drives that motion, so the
reduced-motion guard in `style.css:74` does not stop it. A learner who asked
for less motion still sees it.

**Acceptance Criteria:**
- The bars show their final length on the first frame

---

### QUIZ-711 · Fade each new game round in place
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `c697576f`, `45df5ea1`, `f787db1a`, `17a9a45e`, `f0c8d1c6`, `98e3b74e`, `6d0a7070` and `d9179df0`. The question fade rules moved from `GamePlay.vue` to `style.css`. `RoundFade.vue` wraps them with `mode="out-in"`, makes the leaving round inert, and lets the game move the focus again when the new round enters. In the browser, two quick presses of Enter on "Next round" moved one round, and the focus landed on the first option. Motion review: `review-animations` is not available to a session, so the diff was read against the `improve-animations` rules, with no finding. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Depends on:** QUIZ-715
**Discovered by:** the motion pass on 2026-11-12. "Next round" replaces the
content under the pointer with no sign of the change
(`GapGuesser.vue:54-86`, `LessonGame.vue:48-69`, `BossFight.vue:65-89`). The
quiz already fades its questions with `<Transition name="question">`
(`GamePlay.vue:163`).

**Acceptance Criteria:**
- A new round fades in over about 160 ms, and the old round fades out over
  about 80 ms
- A click during the fade-out does not answer the new round
- With reduced motion, the fade follows the existing exception in `style.css`

---

### QUIZ-712 · Give the lesson buttons press feedback
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `4e2ce570`, `c463718d`, `e30c9dc1` and `fc644773`. A `.press-feedback` rule in `style.css` eases color changes over `--duration-fast` and scales a pressed game button to 0.97 only without reduced motion. The motion review asked for `--ease-out` on the scale (`fc644773`). Not done: the step buttons are `AppButton`, which this session does not own. Its transition is 200 ms and it has no press scale. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Depends on:** QUIZ-719
**Discovered by:** the `better-ui` pass and the motion pass on 2026-11-12. The
step buttons and the game options have no transition and no `:active` state, so
the verdict colors snap on. `ButtonGroup.vue:74` already gives the quiz buttons
this feedback.

**Acceptance Criteria:**
- The step buttons and the game options scale down a little when pressed
- Color changes on these controls take about 150 ms
- With reduced motion, the controls do not scale

---

### QUIZ-713 · Show a boss hit and a verdict stamp with a short motion
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in wave 2. The user accepted the review findings on 2026-11-13, in place of an `interface-review`. The wave 2 notes on this ticket name the commits.
**Note:** Built on `claude/w2-lesson-visuals-4f3677` in `8906512a`, `3f2e9d78` and `07432a53`. A lost heart fades over `--duration-base`, and the verdict stamp scales in from 1.25 over 200 ms. With reduced motion the heart fades over 120 ms, and the stamp fades in over 120 ms with no scale. Motion review against the `improve-animations` rules: no finding. Waits for `interface-review` of its diff (`.claude/rules/interface-review.md`).
**Depends on:** QUIZ-715
**Discovered by:** the motion pass on 2026-11-12. A lost heart and a boss bar
segment change at once, outside where the learner looks (`BossFight.vue:53`,
`:59`). The verdict stamp of the true-or-false check (`TruthCheckView.vue:46-50`)
shows with no motion.

**Acceptance Criteria:**
- A lost heart fades over about 200 ms
- The verdict stamp presses in over about 200 ms
- With reduced motion, only opacity changes

---

## E49 — Design System

Filed on 2026-11-12. A design system audit (`docs/design-system.md`) scored
the frontend at 52 / 100. The color tokens are complete and their contrast is
measured. Every other category is missing: there are no type, radius, shadow
or duration tokens, so the same values repeat hundreds of times as arbitrary
classes. 38 files use the Tailwind default palette. 49 buttons carry 49 class
strings, and only 4 of 30 files with buttons or links define a focus style.
25 statistics panels are identical copies, and 31 results screens differ only
in their data.

The tickets add the missing tokens, share the copied components, add a button
component, and add a check that stops new hard-coded values. Each one ships
alone. QUIZ-717 goes before QUIZ-716, because one shared panel makes the tier
colors a change to one file in place of 25.

### QUIZ-714 · Add a type scale and use it on the shared screens
**Type:** Refactoring | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `f241156b`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The type scale tokens are in `style.css`, and the shared screens use them. The screenshots in the criteria are not verified.
**Discovered by:** the design system audit on 2026-11-12. The code holds 14
font sizes in scoped CSS and 11 more as arbitrary classes. `text-[0.8rem]`
alone has 203 uses. No token names a size, so two screens that mean the same
size can drift.

Add size tokens to the `@theme` block of `frontend/src/style.css`. A scale of
six steps covers the values in use: `--text-xs` (0.75rem), `--text-sm`
(0.85rem), `--text-base` (1rem), `--text-lg` (1.25rem), `--text-xl`
(1.75rem) and `--text-2xl` (2.5rem). Map each current value to the nearest
step. Replace the sizes in `RoleTrack.vue`, `TopicPicker.vue`, the lesson
pages and `style.css`. The quiz panels change in QUIZ-717.

**Acceptance Criteria:**
- `style.css` defines the six size tokens, and `docs/design-system.md` lists
  them
- The track page, the topic picker and the lesson pages use no font size
  outside the tokens
- A screenshot of each changed page at 375 px and 1280 px shows no text that
  wraps or clips where it did not before

---

### QUIZ-715 · Add radius, shadow and duration tokens
**Type:** Refactoring | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `076bccc5`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The corner, shadow and duration tokens are in `style.css`.
**Discovered by:** the design system audit on 2026-11-12. The code uses 6
Tailwind radius sizes, 7 scoped radius values and `rounded-[5px]` with 168
uses. It has 5 transition durations and 2 shadow values, and no token for
any of them.

Add `--radius-sm` (6px), `--radius-md` (8px), `--radius-lg` (12px) and
`--radius-full`. Add `--shadow-card` (`0 1px 3px rgba(0, 0, 0, 0.06)`). Add
`--duration-fast` (150ms) and `--duration-base` (200ms). A nested element
keeps the concentric rule: the inner radius is the outer radius less the
padding, as the error banner does.

**Acceptance Criteria:**
- `style.css` defines the tokens, and `docs/design-system.md` lists them
- `RoleTrack.vue`, `TopicPicker.vue` and the error banner use the tokens and
  no literal radius, shadow or duration
- No nested pair in those files breaks the concentric rule

---

### QUIZ-716 · Name the difficulty tier colors as tokens
**Type:** Refactoring | **Priority:** P2
**Discovered by:** the design system audit on 2026-11-12. 84 of the 88 uses
of `text-red-700`, `text-orange-700` and `text-amber-700` color the
difficulty tiers in the statistics panels. No token names that meaning, and
nobody measured their contrast on `--color-bg`.
**Depends on:** QUIZ-717

Add one token for each tier, for example `--color-tier-hard`, and use them in
the shared statistics panel. Measure each one on `--color-bg` and on
`--color-surface`, and write the ratio beside it as the existing tokens do.
Each tier label keeps its word, so the color is not the only cue.

**Acceptance Criteria:**
- Each tier color is a token with its measured ratio in a comment
- Each ratio is 4.5:1 or more on the background it sits on
- The statistics panels use no Tailwind default palette color

**Blocked on 2026-11-12, by the wave 2 "Tier colors" session.** The premise
is stale. QUIZ-632 (`4023a2ab`, 2026-11-11) removed the `red-700`,
`orange-700` and `amber-700` classes from the panels before the audit was
filed. `TieredStatistics.vue` uses no default palette color, so the third
criterion is met. No color marks a difficulty tier. Each tier shows its word
and an emoji, and its bar color comes from the percentage band in
`getPerformanceFillClass` and `getPerformanceChipClass`, in
`frontend/src/quizzes/statistics-types.ts`. A tier token would have no user.
The band text colors are existing tokens, measured on `--color-bg`, then on
`--color-surface`, where the chips sit:

- `--color-sage-hover`: 6.15:1, 6.77:1
- `--color-text-primary`: 14.40:1, 15.83:1
- `--color-amber`: 5.02:1, 5.52:1
- `--color-error-text`: 5.88:1, 6.47:1

Each passes 4.5:1. The comment on `--color-amber` says "about 4.8:1", and
`--color-error-text` has no ratio comment. To name the bands as tokens, the
change is to `statistics-types.ts` and to the error and amber comments in
`style.css`, and the session did not own those files. Decide whether to close
this ticket as met by QUIZ-632, or to rewrite it as band tokens.

---

### QUIZ-717 · Draw the 25 identical statistics panels from one component
**Type:** Refactoring | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `6fe99ff5`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The 25 identical statistics panels come from one component. The review found that `validate-quiz.mjs:132` reads a missing `Statistics.vue`.
**Discovered by:** the design system audit on 2026-11-12. 25 of the 31
`quizzes/<topic>/Statistics.vue` files have the same bytes. A style fix
reaches one copy only if somebody repeats it 25 times. The tests in
`frontend/test/quizzes/tiered-statistics.test.ts` already treat them as one
template.

Move the shared file to `frontend/src/components/TieredStatistics.vue`. Each
of the 25 quiz definitions points its statistics view at it, and its own
`Statistics.vue` is deleted. The six panels that differ stay as they are.

**Acceptance Criteria:**
- One file holds the tiered statistics panel, and the 25 copies are gone
- `tiered-statistics.test.ts` passes for every quiz it covered before
- The six different panels are unchanged
- `adding-a-quiz` tells a new tiered quiz to use the shared panel

---

### QUIZ-718 · Give the results screen its rank titles as data
**Type:** Refactoring | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `15514ac6`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. The results screen reads its rank titles from data. The review found that the `!` in `RankedGameOver.vue:12` can crash.
**Discovered by:** the design system audit on 2026-11-12. The 31
`quizzes/<topic>/GameOver.vue` files are all different, but two of them
differ in 14 lines: six rank titles and the quiz name. The difference is
data, and a layout fix must be made 31 times.

Add the rank titles and the quiz name to each quiz definition. One shared
results component reads them. Quizzes whose results screen has a different
layout, for example `leadership`, `mbti` and `work-style`, keep their own
file.

**Acceptance Criteria:**
- Each tiered quiz shows the same rank titles and quiz name as before
- The quizzes with the shared layout have no `GameOver.vue` of their own
- The quizzes with a different layout are unchanged

---

### QUIZ-719 · Add a button component with a visible focus style
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `5878d05c`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. `AppButton.vue` has a visible focus style, and the step navigation of the lesson pages uses it. Every error banner button gets the same ring from `style.css` (`c94c5ef6`).
**Discovered by:** the design system audit on 2026-11-12. 49 buttons carry
49 class strings. Only 4 of the 30 files with buttons or links define a
`:focus-visible` style, so most keyboard users get the browser default, which
is faint on the sage fill.

Add `frontend/src/components/AppButton.vue` with three variants: primary,
secondary and text, as `docs/design-system.md` describes them. Each variant
has a 2 px focus ring in `--color-text-primary`, a 44 px hit area on a touch
screen, and a disabled state. It renders an `<a>` when it gets an `href`, and
a `<button>` otherwise. Use it on the track page and the lesson pages first.
Other screens move when somebody changes them.

**Acceptance Criteria:**
- `AppButton` renders each variant with the states in the design document
- Each variant shows a focus ring that measures 3:1 against its background
- The track page and the step navigation of the lesson pages use `AppButton`
  for every button
- The error banner buttons keep the `.error-dismiss` class, and the answer
  buttons inside the lesson games are out of scope

The third criterion changed on 2026-11-12, after the interface review of wave
1. The games session owned the game components in wave 1. QUIZ-707 and
QUIZ-712 change the game buttons in wave 2.
- The existing tests for those pages pass without a change to what they
  assert

---

### QUIZ-720 · Replace the remaining default palette and hex colors with tokens
**Type:** Refactoring | **Priority:** P3
**Discovered by:** the design system audit on 2026-11-12. After QUIZ-716, the
gray, red and other default palette classes stay in about 30 files, and 8
files hold a hex value, for example `#007bff` and `#6B7280`. `ButtonGroup.vue`
and `Navbar.vue` carry 8 `dark:` classes, but the app has no dark theme.
QUIZ-696 deletes the classes in `Navbar.vue`, and this ticket deletes the rest.

Map each class or hex value to the nearest token. Delete the `dark:` classes.
A value with no matching token gets a new token only when two or more screens
need it.

**Acceptance Criteria:**
- No `.vue` file uses a Tailwind default palette color or a hex value
- No `.vue` file has a `dark:` class
- Each changed text color measures 4.5:1 or more on its background

**Built on 2026-11-13, in wave 3. Waits for `interface-review`.** Branch
`claude/w3-palette-sweep-fe4ee1`, `6055eb11` to `5159f8e5`. `check:tokens`
reports 0 hex colors and 87 palette classes. All 87 are in the unread
`buttonColor` field of the `.ts` quiz definitions, which QUIZ-724 deletes. No
`.vue` file holds a palette class, a hex value or a `dark:` class. No new token
was needed. The rank tiers map to `--color-incorrect`, `--color-rose-text` and
`--color-amber`. The `isDark` props go, because nobody passed them. Ratios, on
`--color-surface` unless named:

- Rank names: incorrect 6.26:1, rose text 5.33:1, amber 5.52:1
- Review labels on 10% answer tints: correct 5.52:1, amber 4.82:1, incorrect
  5.40:1. The tints drop from 20%, where `text-sage` measured 4.14:1
- Navbar, modals, cards and forms: text secondary 5.59:1, text primary 15.83:1,
  sage text 6.77:1, error text 6.47:1
- Profile cards on `--color-bg`: text secondary 5.08:1, text primary 14.40:1.
  White on sage 4.79:1, on sage hover 6.77:1
- Leadership chips: amber on `bg-amber/10`, 4.82:1

---

### QUIZ-721 · Stop new hard-coded design values with a ratchet check
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `1887c215`, merged in wave 1. The user accepted the review findings on 2026-11-12, in place of an `interface-review`. `npm run check:tokens` fails when a count rises. It counts a button with a global focus rule as covered (`0c33816f`).
**Discovered by:** the design system audit on 2026-11-12. The counts in
`docs/design-system.md` came from `grep`, and nothing stops them from rising
again after QUIZ-714 to QUIZ-720.

Add `frontend/scripts/check-tokens.mjs` and an `npm run check:tokens` script.
It counts four things in `frontend/src`: hex colors in `.vue` files, Tailwind
default palette classes, arbitrary size classes such as `text-[0.8rem]`, and
`:focus-visible` gaps. It compares each count to a baseline file and fails
when a count rises. A lower count updates the baseline, so the check ratchets
down as the tickets land.

**Acceptance Criteria:**
- `npm run check:tokens` prints the four counts
- A new hex color in a `.vue` file fails the check, with the file and line
- A change that removes a hard-coded value lowers the stored baseline
- The current code passes, with the baseline at today's counts

---

### QUIZ-722 · Add color tokens for text, answers and evidence grades
**Type:** Refactoring | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `8e8280f8`, merged in wave 1. `style.css` defines the sage and rose text tokens, `--color-correct`, `--color-incorrect` and one token for each evidence grade, each with its measured ratio. `docs/design-system.md` lists them. No `.vue` file changed.
**Discovered by:** the design system audit on 2026-11-12, read against the
`better-colors` pass in E48. QUIZ-697, QUIZ-698 and QUIZ-700 each need a color
that no token holds. If each ticket defines its own value in a game component,
the lesson pages get three local palettes.

Add these tokens to the `@theme` block of `frontend/src/style.css`. Measure
each one on `--color-bg` and on `--color-surface`, and write the ratio beside
it, as the existing tokens do.

- A sage text token and a rose text token. `--color-sage-hover` can be the
  sage text token, because it already measures 4.5:1 or more.
- `--color-correct` and `--color-incorrect`, which are not the link color.
- One token for each evidence grade in `grade-class.ts`: strong, moderate,
  contested, folklore, unsupported and retired. Folklore has its own color.
  Unsupported and retired can share one. Contested stays amber.

This ticket only defines the tokens and lists them in `docs/design-system.md`.
QUIZ-697, QUIZ-698 and QUIZ-700 apply them.

**Acceptance Criteria:**
- `style.css` defines the tokens, each with its measured ratio in a comment
- Each text token measures 4.5:1 or more on `--color-bg` and `--color-surface`
- `docs/design-system.md` lists each token and what it means
- No `.vue` file changes

---

### QUIZ-724 · Delete the unread `buttonColor` field from the quiz definitions
**Type:** Tech Debt | **Priority:** P3
**Discovered by:** the QUIZ-720 palette sweep on 2026-11-13. After the sweep,
`check:tokens` still counts 87 palette classes, and all 87 are in
`buttonColor` in the 29 `*-quiz.definition.ts` files, for example
`'bg-green-600 hover:bg-green-700 focus:bg-green-700'`. `QuizDefinition`
declares the field in `quiz-registry.ts`, but no `.vue` or `.ts` file reads
it. The ratchet cannot reach 0 palette classes while the field exists.

Delete the field from `QuizDefinition` and from each definition. Do not map
the values to tokens, because nothing renders them.

**Acceptance Criteria:**
- No file in `frontend/src` names `buttonColor`
- `check:tokens` reports 0 palette classes, and the baseline is lowered

---

## E50 — Lesson Order By Build

**E50 is complete, 2026-11-13.** `how-much-format-moves-a-model` opens on a hook, asks for a guess before any figure, gives each finding its own page with a check and an aside, ends on a recap table and the ship-it answer.

Filed on 2026-11-13. A comparison with Josh Comeau's *A Friendly Introduction
to SVG* (`docs/notes/2026-11-13-comeau-lesson-ordering.md`) found that a lesson
gives its answer before its question. `lessonSteps` in
`frontend/src/features/lessons/lesson-steps.ts` builds one fixed order for all
61 lessons: idea, show, gap guesser, why, evidence, myth, apply, ship it, close,
sources. On `how-much-format-moves-a-model` that order has four defects:

- Step 2 shows all five findings in a table before any finding is explained.
- The gap guesser on step 3 asks for 76 and 40 after the table showed both.
- Each finding appears three times: in the table, the why paragraphs and the
  apply steps.
- The idea step opens on a Markdown conversion, and the ship-it game asks the
  same question eight steps later, with no link between the two.

Comeau shows a demo before he names the idea, builds from the familiar to the
new, puts each idea in its own section, keeps tangents in asides, and ends on
what he did not cover. The target order for this lesson is:

1. Hook: the ship-it scenario, with no answer yet.
2. Predict: the gap guesser, with no number on screen.
3. Your case: four formats on GPT-3.5-turbo (`prompting-154`).
4. How small: a trailing space (`prompting-155`).
5. How large: up to 76 points, against the guess (`prompting-13`).
6. Is there a best format: the 2026 study and the myth (`prompting-36`,
   `prompting-170`).
7. Does a bigger model fix it (`prompting-14`).
8. Recap: the table, with a badge on each row.
9. Payoff: the ship-it options.
10. Boss fight, what is not covered, and sources.

The epic changes this one lesson only. Every new field is optional, so the
other 60 lessons keep the current order and the domain build keeps passing.
Each ticket ships a lesson that reads better than before it. Rolling the order
out to other lessons is not in this epic. Reopen that question when this
lesson is read end to end and the order holds.

### QUIZ-725 · Let a lesson set its own step order
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `e1abd49d`. `Lesson.order` sets the step order, `lessonSteps` follows it, and the domain build rejects an order that names a missing step or leaves one out. The lesson puts the gap guesser before the table and the myth after the why step. A snapshot test in `frontend/test/features/lessons/lesson-steps.test.ts` keeps the steps of the other 60 lessons.
**Discovered by:** the Comeau comparison on 2026-11-13. On
`how-much-format-moves-a-model` the gap guesser asks for 76 and 40 one step
after the table shows both, so the guess teaches nothing. `lessonSteps` has no
way for one lesson to differ.

Add an optional `order` to `Lesson` in `domain/src/lessons/lesson.ts`: a list
of step keys. When a lesson has it, `lessonSteps` uses it. When a lesson does
not, `lessonSteps` keeps the current order. `lesson-check.ts` rejects an
`order` that names a step the lesson does not have, or that leaves out one it
does. Give `how-much-format-moves-a-model` the order: idea, gap guesser, why,
myth, show, evidence, apply, ship it, close, sources.

**Acceptance Criteria:**
- On `how-much-format-moves-a-model`, the gap guesser comes before any step
  that shows 76 or 40
- The myth step comes directly after the why step
- Every other lesson has the same steps in the same order as before, which a
  test over all 61 lessons asserts
- The domain build fails on an `order` that names a missing step

---

### QUIZ-726 · Give each finding its own step with its own check
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `a0eb34a6`. `Lesson.findings` gives each finding its own page with its paragraph, one true-or-false item and one badge. A finding with `withMyth` carries the myth. The domain build applies the sentence, word and claim checks of `why` to each finding. The lesson has five finding pages in the target order.
**Discovered by:** the Comeau comparison on 2026-11-13. The five why
paragraphs share one step, and the true-or-false check runs after all five.
Comeau puts the demo next to the idea that it tests. The why paragraphs also
run 76 points, trailing space, whole format, best format, bigger model, so the
reader's own case comes third.
**Depends on:** QUIZ-725

Add an optional `findings` to `Lesson`: a list, each with a heading, a
paragraph, a `claimId`, one true-or-false item and a badge label. Each finding
renders as one step, with its paragraph, then its check, then its badge. A
lesson has `findings` or `why`, `truthCheck` and `evidenceBadges`, not both.
Rewrite the five why paragraphs of this lesson as five findings in the target
order: your case, how small, how large, best format, bigger model. Put the
myth on the best-format step.

**Acceptance Criteria:**
- The lesson shows five finding steps in the target order, each with one
  true-or-false item and one evidence badge
- Each paragraph opens on the reader's question, as Comeau's sections do, and
  names the claim that it states
- The myth shows on the same step as the best-format finding
- The domain build applies the word and claim checks of `why` to each finding

---

### QUIZ-727 · Open the lesson on the ship-it scenario and close on its answer
**Type:** Feature | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** `150fdf1c`. `ShipIt.hook` poses the scenario with no options on the idea page, and the ship-it page recalls it above the options. `apply` and `applyIntro` are optional, and the lesson has no apply page. Each wrong ship-it call names the finding that rules it out and does not restate it. The gap guesser still showed 76 and 40 on its own page until QUIZ-728 moved the answer to the finding pages.
**Discovered by:** the Comeau comparison on 2026-11-13. The idea step asks
whether a format change matters, and the ship-it game asks the same question
on step 8. The reader does not connect the two, and the apply list between
them restates the findings a third time.
**Depends on:** QUIZ-726

Let `ShipItGame.vue` render in two parts: the scenario alone on the first
step, and the options on the payoff step, with a line that recalls the
scenario. Delete the `apply` list and `applyIntro` from this lesson. The ship-it
option "Run both formats on a fixed set of your own inputs" carries the one
step that the apply list added.

**Acceptance Criteria:**
- Step 1 shows the ship-it scenario and no options
- The payoff step shows the options and the scenario text again
- The lesson has no apply step, and no finding appears in more than two steps
  (its finding step and the recap)

---

### QUIZ-728 · Show the reader's guess on the finding that answers it
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `0dad403c`. A gap guesser round whose claim a finding page states locks the guess in without its answer. The finding page shows the guess beside the figure, or the figure alone when the reader has no guess. A Guess again button after the last round replaces the old guesses.
**Discovered by:** the Comeau comparison on 2026-11-13. Comeau lets the
reader act, then names what happened. The gap guesser reveals 76 on its own
step, so the how-large finding three steps later does not know the guess.
**Depends on:** QUIZ-726

Keep the guess from each gap guesser round in the page state. On the finding
step whose `claimId` matches the round, show the guess beside the figure, for
example "You guessed 20. The study found up to 76." The gap guesser step no
longer reveals the answer itself.

**Acceptance Criteria:**
- The how-large step shows the reader's guess and 76
- The your-case step shows the reader's guess and 40
- A reader who goes back and changes a guess sees the new guess
- A reader who opens a finding step by its link without a guess sees the
  figure alone

---

### QUIZ-729 · Move the table to a recap after the findings
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `ad07d573`. A table graphic names the claim of each row in `claimIds`, and each row carries the badge of the finding on that claim. The table, headed What each format change did, follows the five findings in their order and comes before the ship-it page. The lesson has no evidence page since QUIZ-726.
**Discovered by:** the Comeau comparison on 2026-11-13. The table on step 2
states all five findings before the reader meets them. After the findings,
the same table is a recap that the reader can now read.
**Depends on:** QUIZ-726

Put the `show` step after the last finding in this lesson's `order`, and give
it the heading "What each format change did". Put the badge of each finding
on its table row, and delete the separate evidence step.

**Acceptance Criteria:**
- The table step comes after the five findings and before the payoff
- Each table row carries the badge of its claim
- The lesson has no separate evidence step

---

### QUIZ-730 · Add an aside for a tangent on a finding step
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `f5255265`. A finding can carry an `aside`, shown in a box after the paragraph and before the check. An aside counts toward the 900-word limit and has at most five sentences. The how-large page holds the worst-case note and the best-format page holds the token cost, each in an aside.
**Discovered by:** the Comeau comparison on 2026-11-13. Comeau parks
tangents in boxes so that the main line does not stop. Two facts in this
lesson are tangents: that 76 points is near the worst case and not typical,
and that Markdown cost 22 to 37 percent more tokens.
**Depends on:** QUIZ-726

Add an optional `aside` to a finding: a heading and a short paragraph, shown
in a box after the paragraph and before the check. Move the two tangents into
asides on the how-large and best-format steps.

**Acceptance Criteria:**
- The how-large and best-format steps each show one aside
- The finding paragraph reads whole without its aside
- An aside passes the same word check as a finding paragraph

---

## E51 — All Lessons In The Build Order

**E51 is complete, 2026-11-13.** All 61 lessons are in the build order, the old format is deleted, and `writing-a-lesson` describes one format. The user waived the read of the twelve group batches.

Filed on 2026-11-13. E50 put `how-much-format-moves-a-model` in the build
order: a hook, a guess before any figure, one finding a page with its own
check, asides for tangents, the table as a recap, and a ship-it payoff. The
other 60 lessons still give the answer before the question.
`node .claude/skills/writing-a-lesson/scripts/lessons-not-by-build.mjs`
printed `60 of 61 lessons are not in the build order` on 2026-11-13.

`writing-a-lesson` now writes the build order, under "Write every lesson in the
build order (E50)". That section is the mechanism: each ticket below runs it on
one lesson group, in the group's reading order from
`domain/src/lessons/groups.ts`. A group is one ticket because the user reads a
batch before it ships, and a group is the unit that the lesson list shows.

Two cases have no worked example yet, and the skill holds a rule for each that
no run has tested. 10 lessons have no `shipIt`, so no hook. 17 lessons have no
`gapGuesser` and no `game`, so no predict page. QUIZ-731 goes first because its
group holds two lessons with no guess game, so it tests one of the rules before
the other groups depend on it.

**Acceptance criteria for each group ticket:**
- `lessons-not-by-build.mjs` lists no lesson of the group
- Each lesson has `findings` and an `order`, and no `why`, `truthCheck`,
  `evidenceBadges` or `apply`
- No page before a guess game shows the figure that it asks for
- Each sentence was read against its ledger row (skill step 5), and no
  sentence states more than the original lesson did
- The domain, frontend and server tests pass, and the builds pass
- Each lesson was looked at in the browser at desktop width and at 375 px
- The user read the batch before the ticket is marked done (skill step 8)

### QUIZ-731 · Put the Prompt Format & Wording lessons in the build order
**Type:** Content | **Priority:** P2 | **Status:** ✅ Done
**Shipped:** merged in `9d0cae6d`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Discovered by:** E50 on 2026-11-13. The first lesson of this group is in the
build order, and the next four are not.

Convert `same-request-different-words`, `what-sensitivity-does-to-a-score`,
`making-a-prompt-less-fragile` and `wording-and-structure-that-help`.
`what-sensitivity-does-to-a-score` and `making-a-prompt-less-fragile` have no
guess game, so they are the first run of the no-predict-page rule. Log the
result, and change the rule in `writing-a-lesson` if the run contradicts it.
`same-request-different-words` has the roulette `game`, which goes after the
idea page.

---

### QUIZ-732 · Fail the build on a new lesson that is not in the build order
**Type:** Feature | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `oldFormatProblems` in `domain/src/lessons/lesson-check.ts` and the 60-id list in `domain/src/lessons/old-format-lessons.ts`, run by `scripts/check-lessons.mjs` in the domain build. Four tests in `domain/tests/lesson-check.test.ts`. The check runs beside `lessonProblems` and not inside it, because 64 `lessonProblems` tests build lessons in the old format.
**Discovered by:** E51 on 2026-11-13. `writing-a-lesson` now writes the build
order, but the build accepts the old format. A new lesson in the old format
adds one more lesson to convert.

Add a list of the lesson ids that are not converted yet to
`domain/src/lessons/lesson-check.ts`. The check fails a lesson with no
`findings` or no `order` whose id is not on the list. It also fails a listed id
that is converted, so the list only shrinks.

**Acceptance Criteria:**
- The build fails a new lesson in the old format, with a message that names
  the build order section of `writing-a-lesson`
- The build fails a listed lesson that has `findings` and `order`
- The list holds exactly the ids that `lessons-not-by-build.mjs` prints

---

### QUIZ-733 · Put the Instructions & Examples lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `89e3083e`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-731

Convert `choosing-few-shot-examples`, `what-examples-teach`,
`how-many-examples`, `how-many-rules-a-prompt-holds`,
`specific-is-not-the-same-as-long` and `prompts-for-code`. Four of them have no
guess game.

---

### QUIZ-734 · Put the Personas & Tone lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `915af450`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-731

Convert `what-an-expert-persona-does`, `when-a-persona-hurts`,
`persona-wording-and-simulated-people`, `politeness-and-tone`,
`emotion-tips-and-threats` and `pressure-and-authority`. Four of them have no
guess game.

---

### QUIZ-735 · Put the Chain of Thought & Faithfulness lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `e69ffdff`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-731

Convert `when-chain-of-thought-helps`, `asking-a-modern-model-to-reason`,
`what-inside-a-chain-matters`, `sampling-many-chains`,
`is-the-stated-reason-the-real-reason`, `can-training-make-reasoning-faithful`
and `reading-a-models-reasoning`. `reading-a-models-reasoning` has no ship-it
game, so it is the first run of the no-hook rule. Log the result, and change
the rule in `writing-a-lesson` if the run contradicts it.

---

### QUIZ-736 · Put the Multi-Turn & Long Runs lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `95e83e18`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-735

Convert `lost-across-turns`, `instructions-fade-over-turns`,
`feedback-topics-and-stale-requirements`, `agent-drift-over-long-runs` and
`retrieval-handoffs-and-branches`. Two of them have no ship-it game, and one
has no guess game.

---

### QUIZ-737 · Put the Technique Choice & Portability lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `95e83e18`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-735

Convert `prompting-techniques-age`, `prompts-do-not-travel-between-models`,
`a-model-upgrade-breaks-prompts`, `prompting-or-fine-tuning`,
`machine-written-prompts` and `what-makes-someone-good-at-prompting`. Three of
them have no ship-it game, and one has no guess game.

---

### QUIZ-738 · Put the Agent Loops & Tools lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `028020a3`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-731

Convert `what-drives-agent-result`, `why-agents-fail`, `tool-selection`,
`tool-returns-and-server-claims` and `agent-loop-cost`. `tool-selection` keeps
its `close`, because its bank gives fewer than three boss questions.
`what-drives-agent-result` has no guess game.

---

### QUIZ-739 · Put the Context Files & Memory lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `396d446d`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-735

Convert `what-a-rule-file-does`, `rules-fade-inside-a-session`,
`what-agent-memory-keeps` and `how-agents-use-skills`. Two of them have no
ship-it game.

---

### QUIZ-740 · Put the Delegation & Oversight lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `d25cd997`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-735

Convert `step-by-step-or-all-at-once`, `later-turn-breaks`,
`who-catches-the-misalignment`, `checking-a-plan-and-stepping-in` and
`recovering-a-run-that-drifted`. Two of them have no guess game, and one has no
ship-it game.

---

### QUIZ-741 · Put the Verification & Benchmarks lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `013edefb`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-731

Convert `what-a-benchmark-score-hides`, `auditing-an-agent-benchmark`,
`how-agents-game-their-verifier` and `when-an-agent-says-it-is-done`.
`how-agents-game-their-verifier` has no guess game.

---

### QUIZ-742 · Put the Guardrails & Permissions lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `396d446d`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-735

Convert `how-often-agents-act-unsafely`, `enforce-it-do-not-ask-for-it`,
`monitors-confinement-and-their-cost` and `what-an-approval-covers`.
`what-an-approval-covers` has no ship-it game.

---

### QUIZ-743 · Put the Multi-Agent Coordination lessons in the build order
**Type:** Content | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** merged in `028020a3`. Every lesson of the group has `findings` and an `order`, and the tests, builds and lint passed on 2026-11-13. The user waived the read of the batch on 2026-11-13. The sentences that the agents flagged for that read are in `docs/notes/2026-11-13-e51-review-items.md`.
**Depends on:** QUIZ-731

Convert `group-of-agents`, `when-a-team-of-agents-helps`,
`parallel-agents-in-one-repository` and `what-orchestration-costs`.

---

### QUIZ-744 · Delete the old lesson format
**Type:** Refactoring | **Priority:** P3 | **Status:** ✅ Done
**Shipped:** `c65ef4f4`, `450a558e`, `bfcddf91`, `50e2e87c` and `7ab57751`. The old format is gone from `Lesson`, `LessonView`, the checks, `lessonSteps`, `LessonPage.vue` and `writing-a-lesson`, and `findings` and `order` are required. Deviation: `apply` and `applyIntro` stay, because a lesson with no `shipIt` keeps its takeaway there (QUIZ-735). The 61 lessons show the same 625 pages as before, which a snapshot test holds. `interface-review` of `89e3083e..7ab57751` on 2026-11-13: Approve, no actionable findings.
**Depends on:** QUIZ-731, QUIZ-733, QUIZ-734, QUIZ-735, QUIZ-736, QUIZ-737,
QUIZ-738, QUIZ-739, QUIZ-740, QUIZ-741, QUIZ-742, QUIZ-743
**Discovered by:** E51 on 2026-11-13. While any lesson is in the old format,
`Lesson`, `lesson-check.ts`, `lessonSteps` and `LessonPage.vue` carry both
formats.

When `lessons-not-by-build.mjs` prints 0, delete `why`, `truthCheck`,
`evidenceBadges`, `apply` and `applyIntro` from `Lesson`, and make `findings`
and `order` required. Delete the default order and the old pages from the
frontend. Delete the old-format section and its script from
`writing-a-lesson`, and the QUIZ-732 list.

**Acceptance Criteria:**
- No file in `domain/src` or `frontend/src` names `truthCheck`,
  `evidenceBadges` or `applyIntro`
- Every lesson renders the same pages in the same order as before the delete,
  which a test asserts
- `writing-a-lesson` describes one format

---

## Summary Table

| ID | Title                                                                                                                         | Epic                                           | Priority | Complete? |
|----|-------------------------------------------------------------------------------------------------------------------------------|------------------------------------------------|----------|-----------|
| QUIZ-491 | Generate a study page for each category of a ledger-backed bank                                                               | E38 Study Material                             | P3 | Skipped   |
| QUIZ-492 | Show the folklore an area's distractors encode                                                                                | E38 Study Material                             | P3 | Yes       |
| QUIZ-539 | Read a lesson at its own link                                                                                                 | E38 Study Material                             | P3 | Yes       |
| QUIZ-540 | Find a branch's lessons from the track page                                                                                   | E38 Study Material                             | P3 | Yes       |
| QUIZ-541 | Link a question review to its lessons                                                                                         | E38 Study Material                             | P3 | Yes       |
| QUIZ-542 | Write the first lesson batch                                                                                                  | E38 Study Material                             | P3 | Yes       |
| QUIZ-543 | Reject an invalid lesson at build                                                                                             | E38 Study Material                             | P3 | Yes       |
| QUIZ-544 | Draw the toggle and table graphics                                                                                            | E38 Study Material                             | P3 | Yes       |
| QUIZ-545 | Draw the bars graphic with Chart.js                                                                                           | E38 Study Material                             | P3 | Yes       |
| QUIZ-546 | Draw the flow graphic with Mermaid                                                                                            | E38 Study Material                             | P3 | Yes       |
| QUIZ-547 | Extract the writing-a-lesson skill and close the first batch                                                                  | E38 Study Material                             | P3 | Yes        |
| QUIZ-548 | The citation check can report stale after a Windows checkout                                                                  | E2 Tech Debt                                   | P3 | No        |
| QUIZ-549 | Record the claim that contradicts a folklore row                                                                              | E38 Study Material                             | P3 | Skipped   |
| QUIZ-550 | Read a lesson as a short article in the author's voice                                                                        | E38 Study Material                             | P3 | Yes       |
| QUIZ-551 | A session test fails at random in a full server run                                                                           | E2 Tech Debt                                   | P3 | No        |
| QUIZ-553 | Write the agent loop lessons                                                                                                  | E38 Study Material                             | P3 | Yes       |
| QUIZ-554 | Write the tool and benchmark lessons                                                                                          | E38 Study Material                             | P3 | Yes       |
| QUIZ-555 | Write the verifier and unsafe action lessons                                                                                  | E38 Study Material                             | P3 | Yes       |
| QUIZ-556 | Write the guardrail lessons                                                                                                   | E38 Study Material                             | P3 | Yes       |
| QUIZ-557 | Write the rule file and memory lessons                                                                                        | E38 Study Material                             | P3 | Yes       |
| QUIZ-558 | Write the skill and delegation lessons                                                                                        | E38 Study Material                             | P3 | Yes       |
| QUIZ-559 | Write the oversight and parallel agent lessons                                                                                | E38 Study Material                             | P3 | Yes       |
| QUIZ-560 | Write the orchestration lessons                                                                                               | E38 Study Material                             | P3 | Yes       |
| QUIZ-561 | Keep flow edges off their labels                                                                                              | E38 Study Material                             | P4 | Yes       |
| QUIZ-562 | Keep long bar labels whole at 375 px                                                                                          | E38 Study Material                             | P4 | Yes       |
| QUIZ-563 | Show the unit of a bars graphic                                                                                               | E38 Study Material                             | P4 | Yes       |
| QUIZ-564 | Fit a lesson flow to its column                                                                                               | E38 Study Material                             | P4 | Yes       |
| QUIZ-581 | Show each lesson on the lesson list as a card                                                                                 | E40 Lesson Cards                               | P3 | Yes       |
| QUIZ-582 | Give each lesson card its opening sentence                                                                                    | E40 Lesson Cards                               | P4 | Yes       |
| QUIZ-583 | Show the read time on each lesson card                                                                                        | E40 Lesson Cards                               | P4 | Yes       |
| QUIZ-595 | Add a "pick the higher" game to a lesson                                                                                      | E43 Lesson Games                               | P3 | Yes       |
| QUIZ-596 | Turn the apply steps of a lesson into scenario cards                                                                          | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-597 | Show the ungraded apply step as the takeaway of a lesson                                                                      | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-598 | Step through the apply cards one at a time, ending on the takeaway                                                            | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-599 | Turn the "why" paragraphs into a true-or-false check, and the apply steps into headlines                                      | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-600 | Replace the closing summary of a lesson with a boss fight                                                                     | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-601 | Replace a lesson's show table with a model lineup                                                                             | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-602 | Replace a lesson's evidence paragraph with evidence badges                                                                    | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-603 | Show a lesson with games as one page per step, with back and next                                                             | E43 Lesson Games                               | P2 | Yes       |
| QUIZ-604 | Add a gap guesser game to a lesson                                                                                            | E43 Lesson Games                               | P3 | Yes       |
| QUIZ-605 | Add a detective case game to a lesson                                                                                         | E43 Lesson Games                               | P3 | Yes       |
| QUIZ-606 | Add a ship-it game to a lesson                                                                                                | E43 Lesson Games                               | P3 | Yes       |
| QUIZ-607 | Write every new lesson as a game, and check the game format                                                                   | E44 Lessons As Games                           | P2 | Yes       |
| QUIZ-608 | Convert the Prompting Format & Wording lessons to games                                                                       | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-609 | Convert the Prompting Instructions & Examples lessons to games                                                                | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-610 | Convert the Prompting Personas & Tone lessons to games                                                                        | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-611 | Convert the Prompting Chain of Thought lessons to games                                                                       | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-612 | Convert the Prompting Multi-Turn lessons to games                                                                             | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-613 | Convert the Prompting Technique Choice lessons to games                                                                       | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-614 | Convert the Agents & Tool Use Loops & Tools lessons to games                                                                  | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-615 | Convert the Agents & Tool Use Context & Memory lessons to games                                                               | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-616 | Convert the Agents & Tool Use Delegation & Oversight lessons to games                                                         | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-617 | Convert the Agents & Tool Use Verification & Benchmarks lessons to games                                                      | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-618 | Convert the Agents & Tool Use Guardrails & Permissions lessons to games                                                       | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-619 | Convert the Agents & Tool Use Multi-Agent lessons to games                                                                    | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-620 | Every lesson is a game                                                                                                        | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-621 | prompts-for-code says no row names a model, and one does                                                                      | E44 Lessons As Games                           | P3 | Yes       |
| QUIZ-622 | A test in domain/tests/game.test.ts fails now and then                                                                        | E44 Lessons As Games                           | P3 | Skipped   |
| QUIZ-623 | The results screen hides the right answers behind three MMR numbers                                                           | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-624 | The root eslint config does not load, and the frontend has no lint script                                                     | E1 Bug Fixes                                   | P3 | No        |
| QUIZ-625 | A quiz has no way out                                                                                                         | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-626 | The strongest and weakest topics list the same topics                                                                         | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-627 | The statistics name each difficulty after a rank                                                                              | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-628 | A quiz has five names, and its results button lies                                                                            | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-629 | The results lead nowhere specific                                                                                             | E1 Bug Fixes                                   | P2 | Yes       |
| QUIZ-630 | The question screen does not name the quiz                                                                                    | E1 Bug Fixes                                   | P3 | Yes       |
| QUIZ-631 | Topic chips are tiny, and their reason is hover-only                                                                          | E1 Bug Fixes                                   | P3 | Yes       |
| QUIZ-632 | The statistics dialog looks like another product                                                                              | E1 Bug Fixes                                   | P3 | Yes       |
| QUIZ-658 | Record a completed lesson and show it on the lesson list                                                                      | E46 Lesson Progress                            | P2 | Yes       |
| QUIZ-659 | Keep lesson progress in Postgres                                                                                              | E46 Lesson Progress                            | P2 | Yes       |
| QUIZ-660 | Show a lesson that was opened but not finished as Started                                                                     | E46 Lesson Progress                            | P3 | Yes       |
| QUIZ-661 | Move a guest's lesson progress onto the account at sign-in                                                                    | E46 Lesson Progress                            | P2 | Yes       |
| QUIZ-662 | Show how many lessons a branch has completed on its track card                                                                | E46 Lesson Progress                            | P3 | Yes       |
| QUIZ-663 | Lead a completed lesson to the first lesson not yet completed                                                                 | E46 Lesson Progress                            | P3 | Skipped   |
| QUIZ-672 | Keep the learner in a game until the game ends                                                                                | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-673 | Change lesson steps without a page load                                                                                       | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-674 | Mark a lesson complete when the learner finishes its last game                                                                | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-675 | Open a started lesson at the step where the learner stopped                                                                   | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-676 | Close the branch after its last lesson                                                                                        | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-677 | Give every lesson page a way back to the list                                                                                 | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-678 | Lead the lesson list with one Continue button                                                                                 | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-679 | Make the lesson card easy to scan                                                                                             | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-680 | Write card openings that do not depend on the lesson before                                                                   | E48 Prompting Lessons UX                       | P3 | Yes       |
| QUIZ-681 | Lead the last step with the next lesson                                                                                       | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-682 | Make the step heading the main heading of a step                                                                              | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-683 | Keep the step buttons in one place on a phone                                                                                 | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-684 | Keep a closed evidence badge the same when its neighbour opens                                                                | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-685 | Separate the lesson groups on the list                                                                                        | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-686 | Keep the lineup bins in view while the learner sorts                                                                          | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-687 | Say what the question count on a lesson counts                                                                                | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-688 | Use one label for each game action                                                                                            | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-689 | Use sentence case for every lesson heading                                                                                    | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-690 | Remove ledger words from the lesson steps                                                                                     | E48 Prompting Lessons UX                       | P3 | No        |
| QUIZ-691 | Name the lesson that "Read that lesson" opens                                                                                 | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-692 | Stop the browser from making a false bold                                                                                     | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-693 | Keep the lesson text to about 70 characters a line                                                                            | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-694 | Set the lesson headings in the heading font                                                                                   | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-695 | Keep numbers still while they change                                                                                          | E48 Prompting Lessons UX                       | P3 | Yes       |
| QUIZ-696 | Keep the navigation readable when the system uses dark mode                                                                   | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-697 | Make sage and rose text readable on the page background                                                                       | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-698 | Mark the correct answer with its own color and words                                                                          | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-699 | Keep amber for answers that are partly true                                                                                   | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-700 | Give the evidence grades their own badge colors                                                                               | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-701 | Keep the keyboard focus in the game after each action                                                                         | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-702 | Say the unit of the gap guesser value                                                                                         | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-703 | Let a screen reader hear the boss hearts and bar                                                                              | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-704 | Announce each game result from one stable live region                                                                         | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-705 | Name the lesson and the step in the browser tab                                                                               | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-706 | Label the step navigation and the source links                                                                                | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-707 | Give every game panel the same frame                                                                                          | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-708 | Use one warm hover color on the game options                                                                                  | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-709 | Show a panel while a lesson loads or is not found                                                                             | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-710 | Stop the bar charts from growing on load                                                                                      | E48 Prompting Lessons UX                       | P2 | Yes        |
| QUIZ-711 | Fade each new game round in place                                                                                             | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-712 | Give the lesson buttons press feedback                                                                                        | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-713 | Show a boss hit and a verdict stamp with a short motion                                                                       | E48 Prompting Lessons UX                       | P3 | Yes        |
| QUIZ-714 | Add a type scale and use it on the shared screens                                                                             | E49 Design System                              | P2 | Yes        |
| QUIZ-715 | Add radius, shadow and duration tokens                                                                                        | E49 Design System                              | P3 | Yes        |
| QUIZ-716 | Name the difficulty tier colors as tokens                                                                                     | E49 Design System                              | P2 | No        |
| QUIZ-717 | Draw the 25 identical statistics panels from one component                                                                    | E49 Design System                              | P2 | Yes        |
| QUIZ-718 | Give the results screen its rank titles as data                                                                               | E49 Design System                              | P3 | Yes        |
| QUIZ-719 | Add a button component with a visible focus style                                                                             | E49 Design System                              | P2 | Yes        |
| QUIZ-720 | Replace the remaining default palette and hex colors with tokens                                                              | E49 Design System                              | P3 | No        |
| QUIZ-721 | Stop new hard-coded design values with a ratchet check                                                                        | E49 Design System                              | P2 | Yes        |
| QUIZ-722 | Add color tokens for text, answers and evidence grades                                                                        | E49 Design System                              | P2 | Yes       |
| QUIZ-724 | Delete the unread `buttonColor` field from the quiz definitions                                                               | E49 Design System                              | P3 | No        |
| QUIZ-725 | Let a lesson set its own step order                                                                                           | E50 Lesson Order By Build                      | P2 | Yes       |
| QUIZ-726 | Give each finding its own step with its own check                                                                             | E50 Lesson Order By Build                      | P2 | Yes       |
| QUIZ-727 | Open the lesson on the ship-it scenario and close on its answer                                                               | E50 Lesson Order By Build                      | P2 | Yes       |
| QUIZ-728 | Show the reader's guess on the finding that answers it                                                                        | E50 Lesson Order By Build                      | P3 | Yes       |
| QUIZ-729 | Move the table to a recap after the findings                                                                                  | E50 Lesson Order By Build                      | P3 | Yes       |
| QUIZ-730 | Add an aside for a tangent on a finding step                                                                                  | E50 Lesson Order By Build                      | P3 | Yes       |
| QUIZ-731 | Put the Prompt Format & Wording lessons in the build order                                                                    | E51 All Lessons In The Build Order             | P2 | Yes       |
| QUIZ-732 | Fail the build on a new lesson that is not in the build order                                                                 | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-733 | Put the Instructions & Examples lessons in the build order                                                                    | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-734 | Put the Personas & Tone lessons in the build order                                                                            | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-735 | Put the Chain of Thought & Faithfulness lessons in the build order                                                            | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-736 | Put the Multi-Turn & Long Runs lessons in the build order                                                                     | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-737 | Put the Technique Choice & Portability lessons in the build order                                                             | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-738 | Put the Agent Loops & Tools lessons in the build order                                                                        | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-739 | Put the Context Files & Memory lessons in the build order                                                                     | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-740 | Put the Delegation & Oversight lessons in the build order                                                                     | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-741 | Put the Verification & Benchmarks lessons in the build order                                                                  | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-742 | Put the Guardrails & Permissions lessons in the build order                                                                   | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-743 | Put the Multi-Agent Coordination lessons in the build order                                                                   | E51 All Lessons In The Build Order             | P3 | Yes       |
| QUIZ-744 | Delete the old lesson format                                                                                                  | E51 All Lessons In The Build Order             | P3 | Yes       |

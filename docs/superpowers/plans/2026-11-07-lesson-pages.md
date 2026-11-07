# Lesson Pages Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Serve study lessons, based on ledger claims, on their own pages, and link each lesson to its questions through its claims.

**Architecture:** Lessons are typed data in `domain/src/lessons/`. Pure domain functions resolve claims and question counts from `citationsByStem`, and a build step rejects bad lessons. Fastify serves the data, and a Vue screen draws each graphic kind from that data.

**Tech Stack:** TypeScript, Fastify, Vue 3, Tailwind v4, Reka UI, Chart.js with `vue-chartjs`, Mermaid, Vitest.

**Spec:** `docs/notes/2026-11-07-lesson-format.md`

## Global Constraints

- A lesson never shows question text, and a sitting never shows a lesson.
- A lesson stores claim ids, not question references. A lesson stores no HTML, SVG, Mermaid text or image.
- The limit is 400 words for each lesson. One lesson teaches one mechanism.
- Each `strong` or `moderate` claim in a bank belongs to one lesson of that bank.
- A lesson teaches only `strong` and `moderate` claims as fact. It labels `contested` claims as disagreement. It uses `folklore` only in `myth`. It does not use `unsupported` or `retired` claims.
- The question count includes only stems with the same `area` as the lesson.
- An `apply` step with no `claimId` shows the label "Ungraded advice".
- Do not edit `server/src/domain/dist` by hand. Build `domain/` to change it, and commit the output.
- Project order for a feature: write the production code first, then the tests. This overrides the test-first order of the plan template.
- Load `writing-tests` before each test file. Write literal expected values.
- Commit summaries use Arlo's notation. A feature over 8 lines takes `!`, or splits. End each message with the attribution line for this session. Do not push.

## Review Focus

- Phone width: a wide Mermaid diagram scrolls inside its own container, and the page does not scroll sideways. Test in Task 6.
- A failed load of Chart.js or Mermaid: the reader still gets the `alt` text and the labels. Test in Task 6.
- A failed `/api/lesson-index` request: the game-over review still renders, with no lesson links. Test in Task 8.
- A mistyped `?lesson=` link: the page shows not found, not another screen. Test in Task 7.
- A claim in several lessons, or in no lesson: the review shows a link for each lesson, or no link. Test in Task 8.

---

### Task 1: Lesson types and the example lesson

**Files:**
- Create: `domain/src/lessons/lesson.ts`
- Create: `domain/src/lessons/agentic_coding.ts`
- Create: `domain/src/lessons/index.ts`
- Test: `domain/tests/lessons.test.ts`

**Interfaces:**
- Produces: `Graphic`, `Lesson` from `lesson.ts`, with the shapes in the "The schema" section of the spec. `toolSelection: Lesson` from `agentic_coding.ts`. `allLessons: readonly Lesson[]` from `index.ts`.

- [ ] **Step 1: Write the types and `toolSelection`**

Copy the schema and the example from the spec. The `toggle` graphic has two states: the first has 80 items, with invented tool names and exactly 7 items marked `warn`. The second has 5 items, with one item marked `good`.

- [ ] **Step 2: Write the tests**

```ts
expect(allLessons.map(lesson => lesson.id)).toEqual(['tool-selection']);
expect(states[0].items).toHaveLength(80);
expect(states[0].items.filter(item => item.mark === 'warn')).toHaveLength(7);
expect(states[1].items).toHaveLength(5);
```

- [ ] **Step 3: Run the tests**

Run: `npx vitest run tests/lessons.test.ts` in `domain/`
Expected: PASS

- [ ] **Step 4: Commit**

Message: `! F Add the lesson types and the tool selection lesson`

### Task 2: Resolve claims and question counts

**Files:**
- Create: `domain/src/lessons/lesson-view.ts`
- Test: `domain/tests/lesson-view.test.ts`

**Interfaces:**
- Consumes: `Lesson`, `PracticeCitation`, `RoleTrack`.
- Produces:
  - `areaOf(branchId: string): string`, which replaces `-` with `_`.
  - `buildLessonView(lesson: Lesson, citations: Citations, tracks: readonly RoleTrack[]): LessonView`. `LessonView` is `Lesson` plus `claims: { claimId, claim, grade, sources }[]`, `questionCount: number`, `branchId: string | null` and `trackId: string | null`.
  - `lessonSummaries(lessons, area, citations): { id, title, questionCount }[]`
  - `lessonIndex(lessons): Record<string, { id: string; title: string }[]>`, keyed by claim id.
  - `lessonCountFor(lessons, area): number`
  - `Citations` is `Readonly<Record<string, PracticeCitation[]>>`.

- [ ] **Step 1: Implement the functions**

Pass `citations` and `tracks` as parameters, so that tests can use small fixtures. Count a stem once if one of its citations has a listed claim and has `area === lesson.area`.

- [ ] **Step 2: Write the tests with a small citation fixture**

```ts
// A stem with two listed claims counts once.
// A stem whose listed claim has another area does not count.
expect(buildLessonView(lesson, citations, tracks).questionCount).toBe(1);
expect(areaOf('agentic-coding')).toBe('agentic_coding');
expect(lessonIndex([first, second])['shared-1']).toEqual([
    { id: 'first', title: 'First' },
    { id: 'second', title: 'Second' },
]);
```

Add one test on the real data: `buildLessonView(toolSelection, citationsByStem, roleTracks)` gives `questionCount` 1, `branchId` `'agentic-coding'` and `trackId` `'ai-assisted-developer'`.

- [ ] **Step 3: Run the tests**

Run: `npx vitest run tests/lesson-view.test.ts` in `domain/`
Expected: PASS

- [ ] **Step 4: Commit**

Message: `! F Resolve a lesson's claims and question count`

### Task 3: The build check

**Files:**
- Create: `domain/src/lessons/lesson-check.ts`
- Create: `scripts/check-lessons.mjs`
- Modify: `domain/package.json` (the `build` script)
- Test: `domain/tests/lesson-check.test.ts`

**Interfaces:**
- Produces: `lessonProblems(lessons, citations): string[]` and `claimsWithoutLesson(lessons, citations, area): string[]`.

- [ ] **Step 1: Implement `lessonProblems`**

Return one message, which names the lesson id, for each condition:

- A `claimId` is not in `citations`. This also enforces decision 4, because a claim that keys no question has no citation.
- A `claimId` in a graphic, a myth or an `apply` step is not in `claimIds`.
- A `myth` claim is not `folklore`, or a `folklore` claim in `claimIds` is not the `myth` claim.
- A claim in `claimIds` is `retired` or `unsupported`.
- A `bars` value does not appear in the text of its claim. Compare with `String(value)`.
- A text field of a lesson contains a key of `citations`.
- The words in `idea`, `why`, `evidence` text, `myth` text and `apply` text exceed 400.
- A claim with `area === lesson.area` is in two lessons of that area.

- [ ] **Step 2: Implement `claimsWithoutLesson`**

Return the sorted `strong` and `moderate` claim ids of that area that key a question and are in no lesson.

- [ ] **Step 3: Write `scripts/check-lessons.mjs`**

Use `createRequire` to load `server/src/domain/dist/lessons/lesson-check.js`, `lessons/index.js` and `generated/practice-citations.js`. Print each problem and exit with 1 if a problem exists. For each area with a lesson, print the count from `claimsWithoutLesson`. Change the domain `build` script to end with `&& node ../scripts/check-lessons.mjs`.

- [ ] **Step 4: Write the tests**

Write one test for each condition: a passing lesson gives `[]`, and each changed lesson gives its exact message. Add one test that `lessonProblems(allLessons, citationsByStem)` equals `[]`.

- [ ] **Step 5: Run the tests and the build**

Run: `npx vitest run tests/lesson-check.test.ts`, then `npm run build`, in `domain/`
Expected: PASS, and the script prints `agentic_coding` with a count of claims with no lesson.

- [ ] **Step 6: Commit**

Message: `! F Fail the domain build on an invalid lesson`

### Task 4: Server routes

**Files:**
- Modify: `server/src/app.js` (requires near line 32, new routes after `/api/track`, and the branch map at line 531)
- Test: `server/tests/lessons.test.js`, `server/tests/role-track.test.js`

**Interfaces:**
- Consumes: the functions from Task 2.
- Produces:
  - `GET /api/lessons?area=<area>` gives `{ lessons: [{ id, title, questionCount }], branchId, trackId }`. An unknown area gives an empty list.
  - `GET /api/lessons/:id` gives a `LessonView`, or 404 with `{ error: 'Lesson not available' }`.
  - `GET /api/lesson-index` gives the `lessonIndex` result.
  - Each branch in `GET /api/track` also has `lessonCount: number`.

- [ ] **Step 1: Add the routes and the `lessonCount` field**

The routes need no player id, and they do not resolve a token. The track page also opens with no sign-in.

- [ ] **Step 2: Build the domain**

Run: `npm run build` in `domain/`
Expected: exit 0

- [ ] **Step 3: Write the tests with `readyApp`**

```js
expect(body.questionCount).toBe(1);
expect(body.trackId).toBe('ai-assisted-developer');
expect((await get('/api/lessons/nope')).statusCode).toBe(404);
expect(index['agentic_coding-26']).toEqual([{ id: 'tool-selection', title: 'How an agent chooses a tool' }]);
expect(agenticBranch.lessonCount).toBe(1);
```

- [ ] **Step 4: Run the tests**

Run: `npx vitest run tests/lessons.test.js tests/role-track.test.js` in `server/`
Expected: PASS

- [ ] **Step 5: Commit**

Message: `! F Serve lessons from the API`

### Task 5: The lesson link and frontend types

**Files:**
- Create: `frontend/src/lesson-link.ts`
- Create: `frontend/src/features/lessons/lesson-types.ts`
- Test: `frontend/test/lesson-link.test.ts`

**Interfaces:**
- Produces:
  - `LessonLink = { kind: 'none' } | { kind: 'lesson'; id: string } | { kind: 'list'; area: string }`
  - `lessonLinkFromLocation(search: string): LessonLink`. It reads `?lesson=` first, then `?lessons=`. It never throws.
  - `Graphic`, `LessonView`, `LessonSummary` and `LessonIndex` types in `lesson-types.ts`. These copy the domain shapes, as `question-review-types.ts` does.

- [ ] **Step 1: Implement both files**
- [ ] **Step 2: Write the tests**

```ts
expect(lessonLinkFromLocation('?lesson=tool-selection')).toEqual({ kind: 'lesson', id: 'tool-selection' });
expect(lessonLinkFromLocation('?lessons=agentic_coding')).toEqual({ kind: 'list', area: 'agentic_coding' });
expect(lessonLinkFromLocation('?lesson=')).toEqual({ kind: 'none' });
expect(lessonLinkFromLocation('')).toEqual({ kind: 'none' });
```

- [ ] **Step 3: Run the tests**

Run: `npx vitest run --environment jsdom test/lesson-link.test.ts` in `frontend/`
Expected: PASS

- [ ] **Step 4: Commit**

Message: `! F Read a lesson link from the URL`

### Task 6: The four graphics

**Files:**
- Modify: `frontend/package.json` (add `chart.js`, `vue-chartjs`, `mermaid`)
- Create in `frontend/src/features/lessons/graphics/`: `bar-chart-config.ts`, `mermaid-source.ts`, `BarsGraphic.vue`, `FlowGraphic.vue`, `ToggleGraphic.vue`, `TableGraphic.vue`, `GraphicView.vue`
- Test: `frontend/test/features/lessons/graphics.test.ts`

**Interfaces:**
- Consumes: `Graphic`.
- Produces:
  - `barChartConfig(graphic, colors: { bar: string; text: string }): { data; options }`, with `options.responsive` true and a value axis that starts at 0.
  - `mermaidSource(graphic): string`
  - `GraphicView.vue` with props `graphic: Graphic` and `alt: string`.

- [ ] **Step 1: Install the libraries**

Run: `npm install chart.js vue-chartjs mermaid` in `frontend/`

- [ ] **Step 2: Implement `barChartConfig` and `BarsGraphic.vue`**

Register only `BarController`, `BarElement`, `CategoryScale`, `LinearScale` and `Tooltip`. Read `--color-sage` and `--color-text-secondary` with `getComputedStyle`. Give the canvas `aria-label` with the `alt` text. Show `graphic.note` and the `alt` text below the chart if the chart fails.

- [ ] **Step 3: Implement `mermaidSource` and `FlowGraphic.vue`**

Map node ids to `n0`, `n1` and so on, so that an author id cannot break the syntax. Replace `"` in a label with `#quot;`. Import `mermaid` in `onMounted`. Set `securityLevel: 'strict'` and set `themeVariables` from the same tokens. Put the SVG in a container with `overflow-x-auto`. If the import or the render fails, show the labels as an ordered list and the `alt` text.

- [ ] **Step 4: Implement `ToggleGraphic.vue`, `TableGraphic.vue` and `GraphicView.vue`**

`ToggleGraphic.vue` uses `ToggleGroupRoot` and `ToggleGroupItem` from `reka-ui`. This is the first use of `reka-ui` in `src`. `GraphicView.vue` selects a component by `graphic.kind`.

- [ ] **Step 5: Write the tests**

```ts
expect(mermaidSource(flow)).toBe('flowchart LR\n  n0["Task"]\n  n1["The #quot;filter#quot;"]\n  n0 --> n1\n  style n1 stroke-width:3px');
expect(barChartConfig(bars, colors).data.datasets[0].data).toEqual([13.62, 43.13]);
expect(barChartConfig(bars, colors).options.responsive).toBe(true);
```

Add these component tests:
- With a mocked `mermaid` that rejects, `FlowGraphic` shows each label and the `alt` text.
- `FlowGraphic` has a container with the class `overflow-x-auto`.
- `ToggleGraphic` shows 80 items, and a click on the second state shows 5 items.

- [ ] **Step 6: Run the tests**

Run: `npx vitest run --environment jsdom test/features/lessons/graphics.test.ts` in `frontend/`
Expected: PASS

- [ ] **Step 7: Commit**

Message: `! F Draw the four lesson graphics`

### Task 7: The lesson screens

**Files:**
- Create: `frontend/src/features/lessons/LessonPage.vue`, `frontend/src/features/lessons/LessonList.vue`
- Modify: `frontend/src/pages/GamePage.vue`, `frontend/src/features/role-track/RoleTrack.vue`
- Test: `frontend/test/features/lessons/LessonPage.test.ts`, `frontend/test/pages/GamePage.test.ts`, `frontend/test/features/role-track/RoleTrack.test.ts`

**Interfaces:**
- Consumes: `lessonLinkFromLocation`, `GraphicView`, the routes from Task 4.
- Produces: `LessonPage` with props `hostAddress`, `lessonId`. `LessonList` with props `hostAddress`, `area`.

- [ ] **Step 1: Implement `LessonPage.vue`**

Draw these items in order: `idea`, `show`, `why`, `evidence`, `myth`, `apply`.
- If `show.illustrative` is true, show the label "Example".
- Show the claims with their grades and sources. Reuse the grade classes from `QuestionEvidence.vue`.
- If a claim is `contested`, show the label "The evidence disagrees".
- If an `apply` step has no `claimId`, show the label "Ungraded advice".
- Show the text "1 question" or "N questions", and a link to `?track=<trackId>`.
- Show a not-found message for a 404. Show an error with "Try again" for other failures.

- [ ] **Step 2: Implement `LessonList.vue`**

List each lesson title as a link to `?lesson=<id>`, with its question count, and a link back to `?track=<trackId>`.

- [ ] **Step 3: Wire `GamePage.vue`**

Add `'lesson' | 'lesson-list'` to the page values, and load both screens with `defineAsyncComponent`. A lesson link wins over `?track=`. On a lesson screen, `requestedTrack` is `null`, so that a navbar click goes to `?track=<id>`.

- [ ] **Step 4: Add the link to `RoleTrack.vue`**

If `branch.lessonCount > 0`, show a link to `?lessons=<branch.id with - replaced by _>` with the text "Lessons". Add `lessonCount` to the branch type.

- [ ] **Step 5: Write the tests**

- `LessonPage` shows "Ungraded advice" once for a fixture with one such step.
- `LessonPage` shows "1 question" and a link to `?track=ai-assisted-developer`.
- `LessonPage` shows the not-found message on a 404, and no lesson content.
- `GamePage` with `?lesson=tool-selection` shows `LessonPage`, and not `RoleTrack`.
- `RoleTrack` shows the link for `lessonCount: 1`, and no link for `lessonCount: 0`.

- [ ] **Step 6: Run the tests**

Run: `npx vitest run --environment jsdom test/features/lessons test/pages/GamePage.test.ts test/features/role-track/RoleTrack.test.ts` in `frontend/`
Expected: PASS

- [ ] **Step 7: Commit**

Message: `! F Add the lesson and lesson list screens`

### Task 8: The link from the review to the lesson

**Files:**
- Modify: `frontend/src/features/game-over/QuestionHistory.vue`, `frontend/src/components/QuestionReview.vue`, `frontend/src/components/QuestionEvidence.vue`
- Test: `frontend/test/components/QuestionEvidence.test.ts`, `frontend/test/features/game-over/QuestionHistory.test.ts`

**Interfaces:**
- Consumes: `GET /api/lesson-index`, `LessonIndex`.
- Produces: an optional prop `lessonIndex?: LessonIndex` on `QuestionReview` and `QuestionEvidence`.

- [ ] **Step 1: Fetch the index in `QuestionHistory.vue`, and pass it down**

The request is separate from the history request. If it fails, the index stays empty and the screen shows no error.

- [ ] **Step 2: Show the links in `QuestionEvidence.vue`**

Collect the lessons for the claims of the review, with no duplicate ids. Each link goes to `?lesson=<id>` with `target="_blank"` and `rel="noopener"`, so that the results screen stays open.

- [ ] **Step 3: Write the tests**

- A claim in two lessons shows two links.
- A claim in no lesson shows no link.
- Two claims of one lesson show one link.
- With `/api/lesson-index` rejected, `QuestionHistory` still renders each review and shows no error.

- [ ] **Step 4: Run the tests**

Run: `npx vitest run --environment jsdom test/components test/features/game-over` in `frontend/`
Expected: PASS

- [ ] **Step 5: Commit**

Message: `! F Link a question review to its lessons`

### Task 9: Two more lessons, with a decision log

**Files:**
- Modify: `domain/src/lessons/agentic_coding.ts`, `domain/src/lessons/index.ts`
- Create: `docs/notes/2026-11-07-lesson-decision-log.md`

**Interfaces:**
- Consumes: the check from Task 3.

- [ ] **Step 1: Choose the claims**

Use the `claimsWithoutLesson` output for `agentic_coding`. Choose `strong` or `moderate` claims for two different mechanisms. One lesson uses a `flow` graphic, and the other uses a `table` graphic.

- [ ] **Step 2: Write the lessons, and log each decision**

Write one log line each time you stop to decide. The line says what the question was, what you chose, and why. The log is the evidence for Task 10, so do not tidy it.

- [ ] **Step 3: Build, and view the three lessons in the browser**

Run: `npm run build` in `domain/`, then start the app.
Expected: the build exits 0, and each graphic draws at desktop width and at 375 px.

- [ ] **Step 4: Stop for the user to read the batch**

Do not continue until the user has read the three lessons and answered. Apply their changes, and log each one.

- [ ] **Step 5: Commit**

Message: `! C Add two agentic coding lessons`

### Task 10: Extract the skill, and close the work

**Files:**
- Create: `.claude/skills/writing-a-lesson/SKILL.md`
- Modify: `CONTEXT.md`, `jira.md`, `NOW.md`

- [ ] **Step 1: Load `writing-process-skills`, and write the skill from the Task 9 diff and log**

The skill includes the invariants that open with `node scripts/check-lessons.mjs`, the mapping table from the spec, and the stop for the user's read. Add a measuring script only if the log shows a need that `check-lessons.mjs` does not cover.

- [ ] **Step 2: Validate the skill**

Run: `node .claude/skills/writing-process-skills/scripts/validate-skill.mjs .claude/skills/writing-a-lesson`
Expected: exit 0

- [ ] **Step 3: Update `CONTEXT.md`**

Define "Lesson". State that a player can read a lesson before a sitting, so a score measures study as well as prior knowledge.

- [ ] **Step 4: Mark the tickets done, and update `NOW.md`**

Run: `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`
Expected: exit 0

- [ ] **Step 5: Run all the checks**

Run: `npm test`, then `npm run lint:domain`, at the repo root. Run `npm run build` in `domain/` and in `frontend/`.
Expected: all pass. Report a failure with its output. Do not repeat the cycle.

- [ ] **Step 6: Commit**

Message: `^ d Add the writing-a-lesson skill and close the first lesson batch`

# Draft: the format of a lesson page

Status: approved on 2026-11-07. Built in E38, QUIZ-539 to QUIZ-547. A line that says "you decided" or
"Decided" records a direct answer. The rest are proposals that you approved with the
whole document.

## What you decided

- Lessons are separate pages, outside the scored sitting.
- A lesson is based on claims, and one lesson covers several claims.
- Sittings do not show lessons. The app has no rated or unrated mode, so this rule
  applies to every sitting and needs no new code.

## The link to claims and questions

A lesson stores claim ids only. It does not store question references.

The ledger already maps each claim to its questions in its `Questions` column.
`scripts/generate-citations.mjs` already reads that column and fails the build on
a reference that does not resolve. A second copy of that map in each lesson
will drift. QUIZ-226 also shows that positional question references are fragile.

You decided that a lesson does not show question text.

The link between a lesson and its questions goes through the claim, and it has
two directions:

| Direction | Where it shows | What it shows |
|-----------|----------------|---------------|
| Question to lesson | `QuestionEvidence.vue`, on the game-over review | A link to each lesson that lists a claim on that question |
| Lesson to questions | The lesson page | The number of linked questions, and a link to the branch |

The question to lesson link needs no new question data. Each review already has
`citations`, and each citation has a `claimId`. A map from claim id to lesson id
gives the link. The review appears after the sitting, so this link cannot help a
player during a rated sitting.

The question count comes from `citationsByStem`. Count a stem once if one of its
citations has a claim that the lesson lists. You decided to count only the stems
with the same `area` as the lesson, because the branch link goes only to that
bank.

The tool selection lesson lists three claims, and these claims key four questions.
The current citations give one question in `agentic_coding` and three in
`llm_apis`. The lesson page shows "1 question" and links to `agentic-coding`.

The build can also report a claim that keys questions but has no lesson. This
report shows the remaining lesson work for each bank.

QUIZ-247 affects this link. A shared stem can show the evidence of another bank,
so it can also link to the lesson of another bank.

A lesson can cross ledgers. The tool selection lesson uses `agentic_coding-26`
and `llm_apis-01`, because both ledgers grade the same finding. The `area` field
sets only the branch where the lesson appears.

## Storage

Use typed TypeScript objects in `domain/src/lessons/<area>.ts`, as the question
banks do. The objects are plain data, so they serialize to JSON unchanged. The
compiler checks each graphic against its type, and a raw JSON file does not get
that check.

Do not store HTML, SVG or image files in a lesson. A graphic is data, and one Vue
component draws each `kind`. This gives four results:

- Each graphic follows the app theme, including dark mode.
- A fix to one component repairs every lesson.
- The page uses `v-html` only for the SVG that Mermaid renders, with `securityLevel: 'strict'`.
- A script can read each number and each label.

## The fixed page

Every lesson has the same six slots, in the same order, and only `myth` is
optional. A fixed page gives the author fewer decisions, and a script can check
it.

| Slot | Content | Required |
|------|---------|----------|
| `idea` | The problem and the mechanism, in one paragraph | Yes |
| `show` | One graphic that shows the mechanism | Yes |
| `why` | The cause, in paragraphs | Yes |
| `evidence` | The measured result, with the grade from the ledger | Yes |
| `myth` | A folklore claim that the evidence contradicts | No |
| `apply` | A paragraph, then steps that the reader can do at work | Yes |
| `close` | The idea in sum, and what the lesson does not cover | Yes |

Sources and grades do not go in the lesson. The page gets them from the claim ids.

QUIZ-550 changed the size of a lesson. A lesson has 600 to 900 words of prose,
which is 3 to 4 minutes at about 220 words a minute. Each prose paragraph has 3 to
5 sentences. The `apply` steps are a list, so the paragraph rule does not apply to
them. The word count includes the paragraphs and the `apply` steps. It does not
include headings, `alt` text or graphics. Each section has a heading that the
lesson stores, and the page adds a fixed "Sources" heading. The domain build fails
a lesson that breaks one of these rules. `sentenceCount` in
`domain/src/lessons/lesson-check.ts` states the rule for a sentence.

## The boilerplate graphics

Start with four. Add a fifth `kind` only when a third lesson needs it, which is
the repo rule for a repeated task.

| Kind | Use it for | Example in the tool selection lesson |
|------|-----------|--------------------------------------|
| `bars` | Measured values from one study | 13.62 against 43.13 percent |
| `flow` | Steps in a pipeline, with one step marked | Task, registry, filter, short list, model |
| `toggle` | One scenario in two states | 80 tools against 5 tools |
| `table` | A decision, or a comparison of options | When to merge, filter or rewrite |

## Rules for graphics

Allowed:

- A graphic that shows a mechanism.
- A graphic that shows a value from a claim that the lesson lists.
- An example with invented names, if `illustrative` is true and the page says so.

Not allowed:

- A curve or a trend line that no study measured. The ledgers give points, not
  curves, so a drawn curve invents data.
- Values from different studies on one axis, because their setups differ.
- A truncated axis.
- A graphic that only decorates, or that only repeats the text.
- Stock art or generated images.
- Interaction other than a toggle between states.

Every graphic must have `alt` text that states its result. Each `bars` graphic
must name the `claimId` that holds its values.

## The schema

```ts
export type Graphic =
    | { kind: 'bars'; claimId: string; unit: string; bars: { label: string; value: number }[]; note?: string }
    | { kind: 'flow'; nodes: { id: string; label: string }[]; edges: { from: string; to: string; label?: string }[]; highlight?: string }
    | { kind: 'toggle'; prompt: string; states: { label: string; items: { name: string; mark?: 'warn' | 'good' }[]; caption: string }[] }
    | { kind: 'table'; columns: string[]; rows: string[][] };

export type Lesson = {
    id: string;
    area: string;
    title: string;
    claimIds: string[];
    headings: { idea: string; show: string; why: string; evidence: string; apply: string; close: string };
    idea: string;
    show: { graphic: Graphic; alt: string; illustrative: boolean };
    why: string[];
    evidence: { graphic?: Graphic; alt?: string; text: string }[];
    myth?: { claimId: string; heading: string; text: string };
    applyIntro: string;
    apply: { text: string; claimId?: string }[];
    close: string;
};
```

QUIZ-550 added `headings`, `myth.heading`, `applyIntro` and `close`. The myth
heading is on `myth`, so the compiler requires a heading for each myth. The
example below shows the shape before QUIZ-550.

You decided that an `apply` step can have no graded claim. If a step has no
`claimId`, the page labels that step as ungraded advice. Use a `claimId` only if
the text of that claim supports the step.

The tool selection lesson as data, with the tool lists shortened:

```ts
export const toolSelection: Lesson = {
    id: 'tool-selection',
    area: 'agentic_coding',
    title: 'How an agent chooses a tool',
    claimIds: ['agentic_coding-26', 'agentic_coding-31', 'llm_apis-01'],
    idea: 'At each step, an agent reads the name and description of every tool that it can see. Then it picks one.',
    show: {
        illustrative: true,
        alt: 'With 80 tools visible, 7 tools search code. With 5 tools visible, 1 tool searches code.',
        graphic: {
            kind: 'toggle',
            prompt: 'Find where the session timeout is set.',
            states: [
                {
                    label: '80 tools visible',
                    caption: 'The 7 marked tools all search code.',
                    items: [{ name: 'search_code', mark: 'warn' }, { name: 'grep_repo', mark: 'warn' }, { name: 'deploy_app' }],
                },
                {
                    label: '5 tools visible',
                    caption: 'One search tool remains.',
                    items: [{ name: 'grep_repo', mark: 'good' }, { name: 'read_file' }],
                },
            ],
        },
    },
    why: ['Many tools do almost the same job. The model must separate them with only their descriptions.'],
    evidence: [
        {
            alt: 'Correct tool selected: 13.62 percent with all MCP tools, 43.13 percent with a retrieved shortlist.',
            text: 'Four independent studies from 2025 to 2026 found the same direction.',
            graphic: {
                kind: 'bars',
                claimId: 'llm_apis-01',
                unit: 'percent correct',
                bars: [{ label: 'All MCP tools shown', value: 13.62 }, { label: 'Retrieved shortlist shown', value: 43.13 }],
            },
        },
    ],
    myth: { claimId: 'agentic_coding-31', text: 'Giving an agent every tool does not help it pick the right one.' },
    apply: [
        { text: 'Merge tools that do the same job.', claimId: 'agentic_coding-31' },
        { text: 'Search the registry with the task text, and show only the closest matches.', claimId: 'llm_apis-01' },
        { text: 'Rewrite each description so that it says when to use that tool.' },
        { text: 'Log wrong tool calls, and compare the rate before and after each change.' },
    ],
};
```

## Rendering each graphic

Checked on 2026-11-07. You decided to use Chart.js and Mermaid from the start.

| Kind | Renderer |
|------|----------|
| `bars` | Chart.js with `vue-chartjs` |
| `flow` | Mermaid |
| `toggle` | `ToggleGroup` from `reka-ui`, already installed |
| `table` | A native `table` element |

A `flow` graphic stores nodes and edges, not Mermaid text. A plain function builds
the Mermaid text from that data. This keeps the rule that a lesson stores no
markup, and a script can still read each label.

Mermaid has these requirements:

- Load Mermaid on demand. It is 155 kB gzip.
- Set `securityLevel` to `strict`.
- Escape each label in the function that builds the Mermaid text.
- Set the Mermaid theme variables from the app theme.
- Test the function that builds the text. I did not check that Mermaid draws in
  `jsdom`.

The `Graphic` data does not name a library. A component can change its renderer,
and the lessons do not change.

Chart.js has these requirements:

- Load the lesson page on demand. Chart.js is 68 kB gzip, and the build in
  `frontend/dist` has a main script of 40 kB gzip.
- Register only the bar controller, the scales and the tooltip, so that tree
  shaking can remove the rest.
- Give the canvas the `alt` text as its accessible name, because canvas text is
  not in the page text.
- Read the chart colors from the app theme, because a canvas does not get CSS
  colors.
- Put the option builder in a plain function, and test that function. A canvas
  does not draw in `jsdom`.

| Library | GitHub stars | npm downloads a month | Size, gzip | License |
|---------|--------------|-----------------------|------------|---------|
| D3 | 113,877 | 106,742,780 | 91 kB | ISC |
| Mermaid | 91,029 | 84,013,139 | 155 kB | MIT |
| Chart.js | 67,777 | 56,959,088 | 68 kB | MIT |
| ECharts | 67,691 | 31,096,458 | 359 kB | Apache-2.0 |
| Plotly | 18,376 | 2,378,923 | 1,376 kB | MIT |
| ApexCharts | 15,187 | 9,291,433 | 266 kB | Not stated by GitHub |
| AntV Infographic | 7,075 | 146,410 | 265 kB | MIT |
| Observable Plot | 5,419 | 4,645,738 | 124 kB | ISC |
| Unovis | 2,866 | 1,174,985 | 194 kB | Apache-2.0 |

The sizes are for the full package, from Bundlephobia. Tree shaking can reduce
some of them. Downloads include installs by other packages, so they overstate
direct use. The build in `frontend/dist` has a main script of 40 kB gzip, and that
build can be out of date.

Reasons against the other libraries:

- D3 is a toolkit, so the team must still write the chart.
- ECharts, Plotly and ApexCharts are large for a few bars.
- AntV Infographic is at version 0.2.20 and has its own template syntax.

## What a script can check

The build can fail on these conditions:

- A `claimId` is not in a ledger.
- A `claimId` in a graphic, a myth or an `apply` step is not in `claimIds`.
- A `myth` claim does not have the grade `folklore`.
- A claim in `claimIds` has the grade `retired`.
- A number in a `bars` graphic is not in the text of its claim.
- A lesson contains the exact text of a question stem.

No script can check that a lesson teaches its claim correctly. A person must read
each lesson, as with a question key.

## Building lessons through a skill

You decided that a skill builds lessons, as skills build the question banks.

`writing-process-skills` sets the order for this repo: complete a run, then write
the rule. A skill written before a run records an imagined process. So the
sequence is:

1. Write three lessons for `agentic-coding` by hand, with three different
   graphics. Log each point where you stop to decide.
2. Extract `writing-a-lesson` from that diff and that log.
3. Write every later lesson through the skill.

The parts of the skill map to the bank process:

| Bank process | Lesson process |
|--------------|----------------|
| The ledger grades the claims | The same ledger, with no new research unless a lesson needs it |
| `claim-budget.mjs` chooses claims for each tier | A script lists the claims in each bank that have no lesson |
| Only `strong` and `moderate` claims key an answer | The same rule for what a lesson teaches as fact |
| `generate-citations.mjs --check` fails the build | The same script checks each lesson, as in the list above |
| `sharpening-quiz-questions` sets the style | The skill sets the style and the word limit |
| One ticket for each round, with a stop and a commit | One ticket for each batch of lessons, with a stop and a commit |

## Screens and links

This section is my call:

- The branch link on the track page opens a list of the lessons for that branch.
- `?lesson=<id>` opens one lesson.
- The lesson page links back to the track page. It does not start a sitting.
- The server gives the list and each lesson through the same data path.

## The conflict with E38

`docs/backlog/` already has E38 Study Material, filed on 2026-11-01. This design conflicts
with E38:

- E38 says "The pages are generated, never written by a model". The reason is that
  no script checks that a key is true, and model prose adds a second layer that
  nothing checks.
- QUIZ-491 requires that all page text comes from a ledger row or a category name.
  Lessons have authored text, graphics and `apply` steps.
- QUIZ-492 generates a folklore page for each area. It does not conflict, but the
  `myth` slot overlaps with it.

The decision on the E38 open risk is now made: question 1 below accepts it.

You decided that lessons replace QUIZ-491. QUIZ-492 does not change. `docs/backlog/` does
not show this decision yet. It changes when the new tickets are filed.

E38's objection remains true for authored text. A model can draft a lesson through
the skill, and you decided that you read each batch before it ships.

## Questions before the first draft

These questions change what gets built. The order is most important first, and
each has my recommendation.

1. **Rated scores. Decided.** Any player can read a lesson and then take a rated
   sitting. The score then measures study as well as prior knowledge. You accepted
   this. State it in `CONTEXT.md` when lessons ship.
2. **Lesson size. Decided.** One lesson teaches one mechanism, with 600 to 900
   words of prose (QUIZ-550 replaced the first limit of 400 words). Each `strong` or `moderate` claim in a bank belongs to one lesson of that
   bank. A lesson can also cite claims from other banks as evidence.
3. **Claim grades. Decided.** A lesson teaches only `strong` and `moderate` claims
   as fact. It labels a `contested` claim as disagreement in the evidence, and it
   uses `folklore` only in `myth`. It does not use `unsupported` claims.
4. **Claims with no questions. Decided.** The 21 claims that E25 added to the
   agentic coding ledger key no questions. The first draft uses only claims that
   key a question, so that each lesson has a real link.
5. **Entry point. Decided.** A link for each branch on the track page, and the link
   on the review from above. `GamePage.vue` gets one more screen.
6. **Sign-in. Decided.** A lesson page has the same access as the track page.
7. **Data path. Decided.** A server route, because the claims and sources are in the
   domain build on the server.
8. **Read tracking. Decided.** None. `results` has no player id, and QUIZ-139
   decided against a `users` table.
9. **Success. Open.** What result shows that a lesson works? I do not have a
   recommendation yet. The first draft has no measurement unless you ask for it.

## Open items

- Closed: the route is `?lesson=`, read by `frontend/src/lesson-link.ts`. The data
  path is `GET /api/lessons/:id` (QUIZ-539).

# Skill usage rules

A suggested rule for each skill in `.claude/skills/`, written on 2026-11-01. Each rule is a file in `.claude/rules/` with a `paths:` glob, unless the rule says "unscoped". The `writing-tests` rule shipped in `7ad43c2`.

Many UI skills share the glob `frontend/src/**/*.vue`. Put those rules in one file, `frontend-ui.md`, so that a `.vue` edit loads one rule and not ten.

## Project skills

| Skill | What it does | Why it exists | Purpose | Rule suggestion |
|---|---|---|---|---|
| `adding-a-quiz` | It lists every file that a new quiz touches, from the domain bank to the registry. | The quizzes `CLAUDE.md` named four steps, and the real commits touched more files. | A new quiz plays the right questions on the first attempt. | `frontend/src/quizzes/**`, `frontend/src/quiz-registry/**`, `domain/src/questioners/**`, `domain/src/role-track.ts`: "Before you add or register a quiz, load `adding-a-quiz`." |
| `converting-a-bank-to-categories` | It adds a categories file to a bank, retags the questions and turns on the topic picker. | Two earlier conversions got the order right only after they failed first. | A player can draft a sitting by subcategory. | `domain/src/*_questions/*-categories.ts`, `server/tests/drafted-topics.test.js`: "Before you edit a categories file, load `converting-a-bank-to-categories`." |
| `evidence-based-practice-questions` | It researches one area through Consensus and keeps a graded claims ledger. | The technical banks tested tool vocabulary, not what the research supports. | Questions measure beliefs against empirical findings. | `docs/research/practice/**`: "Before you edit a ledger, load `evidence-based-practice-questions`." |
| `keying-a-bank-to-its-ledger` | It takes an area from no evidence to a bank keyed to ledger claims. | The two halves of the job lived in two skills, and neither did the handoff. | Each question cites the claim that makes its key true. | `domain/src/*_questions/*.ts`: "Before you add or change a citation or a key, load `keying-a-bank-to-its-ledger`." |
| `sharpening-quiz-questions` | It rewrites distractors so that the answer cannot be guessed from its form. | Banks written in one pass leak the answer through length and tone. | A score measures knowledge, not test-taking skill. | `domain/src/*_questions/*.ts`: "Before you write or revise a question, load `sharpening-quiz-questions`." |
| `research-backed-questions` | It checks one work-style factor against research and writes a cited note. | The nine factors were workplace labels authored on intuition. | Each Likert item measures the factor that it claims. | `domain/src/work_style_questions/**`, `docs/research/work-style/**`: "Before you edit a work-style item or note, load `research-backed-questions`." |
| `maintaining-the-backlog` | It reconciles `docs/backlog/` statuses with the code and files new tickets. | Four tickets were marked open after they were fully shipped. | `docs/backlog/` tells the truth about what is owed. | `docs/backlog/`, `NOW.md`: "Before you edit this file, load `maintaining-the-backlog`." |
| `verifying-tests` | It runs coverage or mutation testing and writes tests for the gaps. | Green suites shipped bugs, and coverage did not show why. | You know if a test notices a changed line. | Unscoped: "Before you change a module and trust its suite, load `verifying-tests`." |
| `anthropic-skills:skill-creator` | It drafts a skill, runs evals with and without it, and improves it from the results. | `writing-process-skills` was deleted on 2026-11-14. The user prefers skill-creator. | A skill is measured against a baseline before it is trusted. | Shipped in `.claude/rules/skill-creator.md`. |
| `writing-tests` | It keeps branches, loops and try/catch out of tests. | A test with a branch asserts different things on different runs. | Every assertion runs on every pass. | Shipped in `.claude/rules/writing-tests.md`. |
| `writing-a-lesson` | It writes a batch of lessons as games of step pages, each keyed to a ledger row. | Lesson text drifted past its ledger row, and reviews fixed about 95 sentences. | A lesson teaches only what its claim supports. | Shipped in `.claude/rules/writing-a-lesson.md`. |

## Vendored skills that fit this stack (Vue, Tailwind, Auth0)

| Skill | What it does | Why it exists | Purpose | Rule suggestion |
|---|---|---|---|---|
| `auth0` | It routes an auth task to the correct Auth0 SDK reference. | Auth0 has many SDKs and features, and the wrong one is easy to pick. | Sign-in and API protection work the Auth0 way. | `frontend/src/auth*.ts`, `frontend/src/delete-account.ts`, `server/**/auth*`: "Before you change sign-in or token code, load `auth0`." |
| `better-accessibility` | It fixes keyboard, focus and screen-reader problems. | Custom controls lose the accessibility that native elements give free. | Every flow completes without a mouse. | `frontend-ui.md`: "Before you add an interactive control, load `better-accessibility`." |
| `better-colors` | It builds color ramps and measures contrast. | Most color bugs come from values picked one at a time. | Colors come from one measured system. | `frontend/src/style.css`, `**/tailwind.config.*`: "Before you change a color, load `better-colors`." |
| `better-layout` | It sets spacing, alignment and reading order. | Layout carries hierarchy before a word is read. | A page holds its structure when resized. | `frontend/src/pages/**`: "Before you change a page layout, load `better-layout`." |
| `better-typography` | It sets type scale, spacing and wrapping. | Bad wrapping and truncation show only at real content lengths. | Text reads well in every context. | `frontend-ui.md`: "Before you change font size, weight or spacing, load `better-typography`." |
| `better-ui` | It adds polish details such as radius, depth and hit areas. | Polish comes from many small details that compound. | The interface feels finished. | `frontend/src/components/**`: "Before you style a component, load `better-ui`." |
| `better-writing` | It improves product copy and error messages. | Inconsistent copy confuses the user. | Copy is clear, brief and consistent. | `frontend-ui.md`: "Before you write user-visible text, load `better-writing`." |
| `better-interface` | It runs all `better-*` skills as one review. | One ranked verdict is easier to act on than six reviews. | One review covers every UI discipline. | Unscoped: "Before you commit a frontend change, load `better-interface`." |
| `sleak` | It guides UI hierarchy and the primary action of a screen. | Screens assembled from defaults look generic. | Each screen has one clear primary action. | `frontend/src/pages/**`: "Before you add or redesign a page, load `sleak`." |
| `animate` | It builds an animation in the order that makes it feel right. | Motion added without decisions feels wrong. | New motion passes review the first time. | `frontend-ui.md`: "Before you add a `<Transition>` or a CSS animation, load `animate`." |
| `emil-design-eng` | It applies Emil Kowalski's UI polish philosophy. | The motion and polish skills share one design bar. | Decisions follow one consistent taste. | None: the other skills already carry its rules. |
| `apple-design` | It applies Apple's fluid-motion rules to the web. | Gesture and spring UI needs physical rules. | Motion feels physical and interruptible. | None: this app has no gesture UI. |
| `find-animation-opportunities` | It finds places that need motion and rejects the rest. | Most motion suggestions add noise. | A short list of high-value motion. | None: it runs only on request. |
| `improve-animations` | It audits all motion code and writes fix plans. | Judgment and execution belong to different models. | A ranked plan of motion fixes. | None: it runs only on request. |
| `animation-vocabulary` | It names a motion effect from a vague description. | A user cannot ask for an effect without its name. | The user gets the exact term. | None: it runs only on request. |

## Skills that a rule cannot load

These skills set `disable-model-invocation: true`, so Claude cannot load them. Run each one with its slash command.

| Skill | What it does | Why it exists | Purpose | Rule suggestion |
|---|---|---|---|---|
| `break` | It renders one component in every state on a temporary page. | Components built for one happy path break on real content. | You see every break side by side. | None: run `/break`. |
| `explain-interface` | It explains how a web interface was built. | Copying a design needs its layers understood. | You learn the technique, not a verdict. | None: run `/explain-interface`. |
| `interface-review` | It reviews a UI diff and hands it to `better-interface`. | A change needs a review scoped to what it touched. | Only changed surfaces get reviewed. | None: run `/interface-review`. |
| `review-animations` | It reviews motion code against a strict bar. | Motion that runs can still feel wrong. | Motion regressions get caught. | None: run `/review-animations`. |
| `variant` | It builds three different versions of a component behind a picker. | Choices are easier to make side by side. | You pick the best version live. | None: run `/variant`. |
| `prototype` | It builds several divergent UI versions behind a picker. | Three tints of one idea teach nothing. | You explore real design directions. | None: run `/prototype`. |
| `pick-ui-library` | It recommends a library from a curated list. | Library picks are taste decisions. | You get one library, not a survey. | None: run `/pick-ui-library`. The list targets React, so it fits this Vue app poorly. |

## Skills that do not fit this repo

| Skill | What it does | Why it exists | Purpose | Rule suggestion |
|---|---|---|---|---|
| `animate-expo` | It builds React Native and Expo animations. | Mobile motion has no hover and runs on device. | Motion survives a real device. | None: delete it, because the repo has no Expo code. |
| `ask-sonner` | It guides the Sonner React toast library. | Sonner toasts fail in a few known ways. | Toasts render once and look right. | None: delete it, because the app uses Vue and not Sonner. |
| `write-swift` | It guides modern Swift 6 code. | Agents do not know the newest Swift features. | Swift code is safe and current. | None: delete it, because the repo has no Swift files. |

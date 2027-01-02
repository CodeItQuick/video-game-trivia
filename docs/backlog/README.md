# Backlog — HR Assessment Platform

> **Product Vision:** Evidence-graded question banks, licensed to vendors, with a
> public site that shows them off. The banks are the product; the authoring
> pipeline in `.claude/skills/` is the thing that makes them cheap to produce and
> expensive to copy, so it is kept rather than sold.
>
> **Revised 2026-08-30.** This previously read "a self-serve quiz platform for HR
> teams to assess candidates". A grilling session on the project's purpose
> replaced it: selling an assessment *service* requires durable persistence and
> per-person records, which are deliberately not being built (see E11). What is
> left is selling *content*, which needs neither. The HR-shaped tickets in E6, E7
> and E8 are kept — a licensing buyer may well be building exactly that — but
> they are no longer what this project is for.
>
> **Revised 2026-12-19.** Players can also pay for the site itself (E68). The
> first branch of each track stays free, and a 9 CAD monthly subscription opens
> the other branches. Vendor licensing (E12) stays a second way to sell the
> same banks.

The backlog is split by theme. Each theme file holds the sections of its epics,
then a summary table for the tickets in that file. This file is the index.

---

## Files

| File | Holds | Epics |
|------|-------|-------|
| [fixes-and-tech-debt.md](fixes-and-tech-debt.md) | Bug fixes, tech debt and refactors of the domain | E1, E2, E61, E62 |
| [quizzes-and-banks.md](quizzes-and-banks.md) | The first question banks, the quizzes, bank licensing and topic selection | E3, E4, E12, E15 |
| [platform-and-accounts.md](platform-and-accounts.md) | Persistence, candidate and HR features, security, profile, infrastructure, replayability, accounts and dependency updates | E5, E6, E7, E8, E9, E10, E11, E14, E104 |
| [role-tracks.md](role-tracks.md) | Role tracks, the AI-Assisted Developer track and the track page | E13, E24, E25, E45, E47, E63, E69, E78, E79, E80, E81 |
| [bank-depth-backend.md](bank-depth-backend.md) | The backend banks at 400 questions each. All epics are complete | E16, E17, E18, E19, E20, E21, E22, E23 |
| [bank-depth-ai.md](bank-depth-ai.md) | The twelve AI banks at 400 questions each. All epics are complete | E26, E27, E28, E29, E30, E31, E32, E33, E34, E35, E36, E37 |
| [lesson-system-and-ui.md](lesson-system-and-ui.md) | The lesson format, games, progress and order, and the design system | E38, E40, E43, E44, E46, E48, E49, E50, E51 |
| [lesson-content.md](lesson-content.md) | The lesson batches for each area, and their reading order | E39, E41, E42, E52, E53, E54, E55, E56, E57, E58, E59 |
| [lint-and-machine-checks.md](lint-and-machine-checks.md) | Lint error and warning fixes, and machine checks for agent code | E60, E64, E65, E66, E67 |
| [billing.md](billing.md) | Payments through Stripe | E68 |
| [bank-depth-remaining.md](bank-depth-remaining.md) | The last seven 40-question banks, taken to 400 each | E70, E71, E72, E73, E74, E75, E76 |
| [lesson-content-fde.md](lesson-content-fde.md) | The lesson batches for the FDE banks after bank depth | E77 |
| [content-database.md](content-database.md) | The move of questions, lessons and claims out of the app and into Postgres | E82, E83, E84, E85 |
| [learning-loop.md](learning-loop.md) | Mistake review, spaced repetition and a personal next step | E86, E87, E88 |
| [question-quality.md](question-quality.md) | The skills, scripts and reviews that decide whether a question is clear, fair and true to its evidence | E89, E90, E91, E92, E93, E94, E95, E96, E97, E98, E99, E100, E101, E102, E103, E105, E106, E107 |
| [visual-design.md](visual-design.md) | How the whole app looks: the track page, the quiz and the lessons | E108 |
| [interactive-lessons.md](interactive-lessons.md) | Lessons that a player plays: a bet, a toy, a decision and three questions, and the boss fight at the end | E109, E110, E111, E112, E113, E114, E115, E116, E117 |

---

## Initiatives

An initiative is a group of open epics with one purpose. The **Initiative** field on
the Dev Drills project shows it. The sync script does not set that field, so set it
by hand when an epic is filed. E84 only moves the lessons, and E109 changes what they are.

| Initiative | Epics |
|------------|-------|
| Content in the database | E82, E83, E84, E85 |
| Better questions | E75, E76, E97, E98, E99, E100, E101, E102, E103, E105, E106, E107 |
| Automated maintenance | E104 |
| Catalogue design | E108 |
| Lessons you play | E109, E110, E111, E112, E113, E114, E115, E116, E117 |

---

## Epics

| ID | Epic | Description | File |
|----|------|-------------|------|
| E1 | Bug Fixes | Correct broken or inconsistent behaviour in the existing codebase | [fixes-and-tech-debt.md](fixes-and-tech-debt.md) |
| E2 | Tech Debt | Clean up leftover code, dead code, and structural inconsistencies | [fixes-and-tech-debt.md](fixes-and-tech-debt.md) |
| E3 | Question Banks | Author and load questions for all planned quizzes | [quizzes-and-banks.md](quizzes-and-banks.md) |
| E4 | New Quizzes | Build domain + frontend for the remaining 8 quiz types | [quizzes-and-banks.md](quizzes-and-banks.md) |
| E5 | Persistence & Backend | Store results beyond the in-memory session | [platform-and-accounts.md](platform-and-accounts.md) |
| E6 | Candidate Experience | Improve the flow a candidate goes through during assessment | [platform-and-accounts.md](platform-and-accounts.md) |
| E7 | HR Dashboard | Give hiring managers a way to view, compare, and act on results | [platform-and-accounts.md](platform-and-accounts.md) |
| E8 | Security & Anti-Cheat | Protect assessment integrity | [platform-and-accounts.md](platform-and-accounts.md) |
| E9 | User Profile & History | Per-user historical scores and trends over time | [platform-and-accounts.md](platform-and-accounts.md) |
| E10 | Infrastructure | Deployment, scalability, environment management | [platform-and-accounts.md](platform-and-accounts.md) |
| E11 | Replayability | Give a returning player a reason to come back, without a durable store | [platform-and-accounts.md](platform-and-accounts.md) |
| E12 | Bank Licensing | Deliver the question banks to a paying vendor | [quizzes-and-banks.md](quizzes-and-banks.md) |
| E13 | Role Tracks | Group the banks under a job title and rate each branch from the tier a player reached | [role-tracks.md](role-tracks.md) |
| E14 | Accounts | Give a player an identity that survives a cleared browser, without taking the anonymous path away | [platform-and-accounts.md](platform-and-accounts.md) |
| E15 | Topic Selection | Let a player choose what a sitting covers, from subcategories worth choosing between | [quizzes-and-banks.md](quizzes-and-banks.md) |
| E16 | Bank Depth | Grow a converted bank until a player can sit it many times without meeting the same question | [bank-depth-backend.md](bank-depth-backend.md) |
| E17 | Architecture Bank Depth | Convert the architecture bank to categories, then take it to 400 the way E16 took Testing | [bank-depth-backend.md](bank-depth-backend.md) |
| E18 | Observability Bank Depth | Open the observability ledger, convert the bank to categories, then take it to 400. Complete 2026-09-08 | [bank-depth-backend.md](bank-depth-backend.md) |
| E19 | Code Quality Bank Depth | Convert the code quality bank to five categories, take its L2 ledger to L4, then take the bank to 400. Complete 2026-09-09 | [bank-depth-backend.md](bank-depth-backend.md) |
| E20 | DevOps Bank Depth | Convert the DevOps bank to five categories, take its L2 ledger to L4, then take the bank to 400. Rewritten on 2026-09-10 after a grilling session found a category the observability bank already owned. Complete 2026-09-10 | [bank-depth-backend.md](bank-depth-backend.md) |
| E21 | Agile Bank Depth | Convert the agile bank to six categories, take its L4 ledger to the gate, then take the bank to 400. Complete 2026-09-11 | [bank-depth-backend.md](bank-depth-backend.md) |
| E22 | Databases Bank Depth | Open a databases ledger, convert the bank to six categories, then take it to 400. Complete 2026-09-13 | [bank-depth-backend.md](bank-depth-backend.md) |
| E23 | Security Bank Depth | Convert the security bank to six categories, take its L2 ledger to the gate, then take the bank to 400. Complete 2026-09-15 | [bank-depth-backend.md](bank-depth-backend.md) |
| E24 | AI-Assisted Developer Track | Open a second role track with ten branches on AI prompting and development, each with its own ledger and bank. Complete 2026-10-31 | [role-tracks.md](role-tracks.md) |
| E25 | Vibe and Agentic Coding | Widen the AI-Assisted Developer track with a Vibe Coding branch and an Agent Specs & Planning branch, and take the agentic coding ledger to L3. Complete 2026-11-01 | [role-tracks.md](role-tracks.md) |
| E26 | Prompting Bank Depth | Take the Prompting bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-01 | [bank-depth-ai.md](bank-depth-ai.md) |
| E27 | How LLMs Work Bank Depth | Take the How LLMs Work bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-01 | [bank-depth-ai.md](bank-depth-ai.md) |
| E28 | Context & Retrieval Bank Depth | Take the Context & Retrieval bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-01 | [bank-depth-ai.md](bank-depth-ai.md) |
| E29 | Evaluating LLM Output Bank Depth | Take the Evaluating LLM Output bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-01 | [bank-depth-ai.md](bank-depth-ai.md) |
| E30 | Building on LLM APIs Bank Depth | Take the Building on LLM APIs bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-01 | [bank-depth-ai.md](bank-depth-ai.md) |
| E31 | Reviewing AI-Generated Code Bank Depth | Take the Reviewing AI-Generated Code bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-01 | [bank-depth-ai.md](bank-depth-ai.md) |
| E32 | AI-Assisted Workflow Bank Depth | Take the AI-Assisted Workflow bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-09 | [bank-depth-ai.md](bank-depth-ai.md) |
| E33 | Responsible AI Bank Depth | Take the Responsible AI bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-11 | [bank-depth-ai.md](bank-depth-ai.md) |
| E34 | Agents & Tool Use Bank Depth | Take the Agents & Tool Use bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-08 | [bank-depth-ai.md](bank-depth-ai.md) |
| E35 | AI Security Bank Depth | Take the AI Security bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-11 | [bank-depth-ai.md](bank-depth-ai.md) |
| E36 | Vibe Coding Bank Depth | Take the Vibe Coding bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-12 | [bank-depth-ai.md](bank-depth-ai.md) |
| E37 | Agent Specs & Planning Bank Depth | Take the Agent Specs & Planning bank from 40 questions to 400 across declared categories, on an L4 ledger, as E23 did for security. Complete 2026-11-11 | [bank-depth-ai.md](bank-depth-ai.md) |
| E38 | Study Material | Give a player something to learn from before a sitting, in lessons based on the ledgers that key the questions. Complete 2026-11-08 | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E39 | Prompting Lessons | Write a lesson for each Prompting claim that keys a question, in batches of three, as E38 did for Agents & Tool Use. Complete 2026-11-08 | [lesson-content.md](lesson-content.md) |
| E40 | Lesson Cards | Show the lessons of a branch as cards that say what each lesson teaches and how long it takes. Complete 2026-11-08 | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E41 | Prompting Lesson Order | Group the Prompting lessons under their six categories, then put them in a reading order. Complete 2026-11-09 | [lesson-content.md](lesson-content.md) |
| E42 | Agents & Tool Use Lesson Order | Group the Agents & Tool Use lessons under their six categories, then put them in a reading order, as E41 did for Prompting. Complete 2026-11-09 | [lesson-content.md](lesson-content.md) |
| E43 | Lesson Games |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E44 | Lessons As Games |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E45 | Track Page Order |  | [role-tracks.md](role-tracks.md) |
| E46 | Lesson Progress |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E47 | Track Page Polish |  | [role-tracks.md](role-tracks.md) |
| E48 | Prompting Lessons UX |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E49 | Design System |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E50 | Lesson Order By Build |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E51 | All Lessons In The Build Order |  | [lesson-system-and-ui.md](lesson-system-and-ui.md) |
| E52 | Evaluating LLM Output Lessons |  | [lesson-content.md](lesson-content.md) |
| E53 | How LLMs Work Lessons |  | [lesson-content.md](lesson-content.md) |
| E54 | Context & Retrieval Lessons |  | [lesson-content.md](lesson-content.md) |
| E55 | Vibe Coding Lessons | Write a lesson for each Vibe Coding claim that keys a question, 84 claims in 26 lessons under five groups, as E54 did for Context & Retrieval. | [lesson-content.md](lesson-content.md) |
| E56 | Agent Specs & Planning Lessons | Write a lesson for each Agent Specs & Planning claim that keys a question, 111 claims in 35 lessons under six groups, as E55 did for Vibe Coding. | [lesson-content.md](lesson-content.md) |
| E57 | Building on LLM APIs Lessons | Write a lesson for each Building on LLM APIs claim that keys a question, 116 claims in 40 lessons under six groups, as E56 did for Agent Specs & Planning. | [lesson-content.md](lesson-content.md) |
| E58 | AI-Assisted Workflow Lessons | Write a lesson for each AI-Assisted Workflow claim that keys a question, 113 claims in 35 lessons under five groups, as E57 did for Building on LLM APIs. | [lesson-content.md](lesson-content.md) |
| E59 | Reviewing AI-Generated Code Lessons | Write a lesson for each Reviewing AI-Generated Code claim that keys a question, 97 claims in 35 lessons under six groups, as E58 did for AI-Assisted Workflow. | [lesson-content.md](lesson-content.md) |
| E60 | Lint Error Fixes | Fix the 1,337 errors that the SonarJS and Unicorn recommended rules report in the domain, server and frontend lint, with no rule off and no behavior change. | [lint-and-machine-checks.md](lint-and-machine-checks.md) |
| E61 | Domain Scripts |  | [fixes-and-tech-debt.md](fixes-and-tech-debt.md) |
| E62 | Player Questioner In Domain |  | [fixes-and-tech-debt.md](fixes-and-tech-debt.md) |
| E63 | Lessons First Track Page |  | [role-tracks.md](role-tracks.md) |
| E64 | Readability Warning Fixes | Fix the 1,022 warnings that the two readability rules of `eslint-plugin-ai-feedback` report in the domain, server and frontend lint, with no behavior change. | [lint-and-machine-checks.md](lint-and-machine-checks.md) |
| E65 | Name Before Use Warning Fixes | Fix the 2,803 warnings that `eslint-plugin-ai-feedback` 1.3.0 reports in the domain, server and frontend lint, with no behavior change. | [lint-and-machine-checks.md](lint-and-machine-checks.md) |
| E66 | Server and Frontend Lint Warning Fixes |  | [lint-and-machine-checks.md](lint-and-machine-checks.md) |
| E67 | Machine Checks for Agent Code | Add one machine check per story, in one package first, so that a defect class in agent code fails a command and not only a prose rule. | [lint-and-machine-checks.md](lint-and-machine-checks.md) |
| E68 | Stripe Payments | Let a signed-in player pay through Stripe for the content that QUIZ-951 names, with an entitlement for each Auth0 `sub`. | [billing.md](billing.md) |
| E69 | Forward Deployment Engineer Track | Open a third role track for the Forward Deployment Engineer, with seven reused banks and four new banks on L2 ledgers. | [role-tracks.md](role-tracks.md) |
| E70 | Customer Discovery Bank Depth | Take the Customer Discovery bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E71 | Solution Scoping Bank Depth | Take the Solution Scoping bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E72 | Systems Integration Bank Depth | Take the Systems Integration bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E73 | Pilots & Handover Bank Depth | Take the Pilots & Handover bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E74 | APIs & HTTP Bank Depth | Take the APIs & HTTP bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E75 | Concurrency Bank Depth | Take the Concurrency bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E76 | Frontend Bank Depth | Take the Frontend bank from 40 questions to 400 across declared categories, on an L4 ledger, as E26 did for Prompting. | [bank-depth-remaining.md](bank-depth-remaining.md) |
| E77 | Customer Discovery Lessons | Write lessons for the 101 Customer Discovery claims that E70 keyed, and put all the lessons in five groups. | [lesson-content-fde.md](lesson-content-fde.md) |
| E78 | Progress You Can See | Record every finished quiz, and show lesson completion, quiz completion and quiz score apart on the track page and the chapter. | [role-tracks.md](role-tracks.md) |
| E79 | The Progress Page | Give each branch a progress page, opened from its chapter, that shows each measure with a label and says how it is calculated. | [role-tracks.md](role-tracks.md) |
| E80 | Progress That Stays | Prove that progress survives a reload and a new session, say where it is saved, and show what moves to the account at sign-in. | [role-tracks.md](role-tracks.md) |
| E81 | Progress Everyone Can Read | Make every progress state readable without color, by a screen reader and on a phone. | [role-tracks.md](role-tracks.md) |
| E82 | Content In The Database | Seed every question, lesson and claim into Postgres with an idempotent script, while the app keeps its compiled copy. | [content-database.md](content-database.md) |
| E83 | Quizzes From The Database | Read the questions of every quiz from the database, with an error and a retry when it is down. | [content-database.md](content-database.md) |
| E84 | Lessons From The Database | Read the lesson pages, lists and topics from the database, then measure the pages again. | [content-database.md](content-database.md) |
| E85 | Content Outside The App | Move the original files to `content/`, and remove the compiled content from git and the deploy. | [content-database.md](content-database.md) |
| E86 | Personalized Learning | Show a returning player one next activity, and say why it was chosen. | [learning-loop.md](learning-loop.md) |
| E87 | Incorrect Answer Review | Keep every answer, and let a player read and practice what they got wrong. | [learning-loop.md](learning-loop.md) |
| E88 | Spaced Repetition | Bring each answered claim back at a growing interval, and show what the player retains. | [learning-loop.md](learning-loop.md) |
| E89 | Question Authoring Skill Maintenance | Check the question skill files with a command, and remove the examples and rules that disagree. | [question-quality.md](question-quality.md) |
| E90 | Improve Question Readability and Natural Language | Give a question one of three word budgets, and write it in natural language. | [question-quality.md](question-quality.md) |
| E91 | Learning Objectives and Question Intent | Give each question a written objective, so a rewrite keeps what the question tests. | [question-quality.md](question-quality.md) |
| E92 | Sufficient Context and Unambiguous Questions | Give a player each fact that the answer depends on. | [question-quality.md](question-quality.md) |
| E93 | Improve Distractor Quality | Make each wrong answer a mistake that a real person makes, with a written rationale. | [question-quality.md](question-quality.md) |
| E94 | Automated Question Quality Analysis | Find with a script the defects that a script can find, each with a rule id. | [question-quality.md](question-quality.md) |
| E95 | Independent Question Clarity Review | Review each new question in a fresh agent that does not know the key. | [question-quality.md](question-quality.md) |
| E96 | Evidence and Scenario Alignment | Check that a question says no more than its ledger row found. | [question-quality.md](question-quality.md) |
| E97 | Question Diversity and Practical Application | Name six assessment types, report the mix of a bank, and draw a mix in a role test. | [question-quality.md](question-quality.md) |
| E98 | Question Quality Scoring and Revision | Score a reviewed question on one rubric, give a verdict, and revise it three times at most. | [question-quality.md](question-quality.md) |
| E99 | Answer Leakage and Guessability Evaluation | Measure how often a guess from the form of the answers finds the key. | [question-quality.md](question-quality.md) |
| E100 | Learner Feedback and Question Analytics | Let a player report a confusing question, and find defective questions from the answers. | [question-quality.md](question-quality.md) |
| E101 | Question Quality Regression Suite | Keep a fixed set of good and bad questions, and measure each tool change against it. | [question-quality.md](question-quality.md) |
| E102 | Question Generation Pipeline and CI Integration | Run each question check from one npm command, and fail the domain build on a blocking defect. | [question-quality.md](question-quality.md) |
| E103 | Existing Question Bank Remediation | Measure every bank, rank its questions, and fix one bank as the pilot. | [question-quality.md](question-quality.md) |
| E104 | Automated Dependency Updates | Test and merge small Dependabot updates without work by hand, and decide on the major ones. | [platform-and-accounts.md](platform-and-accounts.md) |
| E105 | Teach Transferable Concepts in Developer Quizzes | Ask questions that a player can reason out, and apply each lesson in a different situation. | [question-quality.md](question-quality.md) |
| E106 | Reduce Reading Effort and Increase Technical Depth | Make a question quick to understand and difficult to answer, and test that with developers. | [question-quality.md](question-quality.md) |
| E107 | Improve Developer Authenticity, Question Variety and Technical Reasoning | Skipped on 2026-12-26. Make each question a problem that a developer recognizes, and each quiz a varied one. | [question-quality.md](question-quality.md) |
| E108 | The Catalogue Design | Give each subject its own cover, put the subjects on named shelves, and open the track page on the next one. | [visual-design.md](visual-design.md) |
| E109 | Lessons You Play | Take one wrong belief for each lesson, let the player bet on it, break it with a toy and use it on a job. | [interactive-lessons.md](interactive-lessons.md) |
| E110 | A Boss Worth Fighting | Make the wrong belief the boss of the last game, with a face, a voice and hits that say how sure the player is, in the first five lessons of How LLMs Work. | [interactive-lessons.md](interactive-lessons.md) |
| E111 | Six More Lessons You Play | Turn six old lessons of How LLMs Work into ones that a player plays, and use six toys a second time. | [interactive-lessons.md](interactive-lessons.md) |
| E112 | Six Prompting Lessons You Play | Turn six old lessons of Prompting into ones that a player plays, one in each group, with bosses drawn from lines of text. | [interactive-lessons.md](interactive-lessons.md) |
| E113 | Four Sampling Lessons You Play | Turn the other four lessons of Sampling & Reproducibility into ones that a player plays, so the first group of How LLMs Work is played from start to end. | [interactive-lessons.md](interactive-lessons.md) |
| E114 | The Rest Of How LLMs Work You Play | Turn the last 18 old lessons of How LLMs Work into ones that a player plays, so the whole subject is played from start to end. | [interactive-lessons.md](interactive-lessons.md) |
| E115 | The Rest Of Prompting You Play | Turn the last 29 old lessons of Prompting into ones that a player plays, so the whole subject is played from start to end. | [interactive-lessons.md](interactive-lessons.md) |
| E116 | The Rest Of Retrieval And Evaluation You Play | Turn the last 59 old lessons of Context & Retrieval and Evaluating LLM Output into ones that a player plays, and give both subjects their bosses. | [interactive-lessons.md](interactive-lessons.md) |
| E117 | Building On LLM APIs You Play | Turn the 40 old lessons of Building on LLM APIs into ones that a player plays, and give the subject its bosses. | [interactive-lessons.md](interactive-lessons.md) |

---

## How tickets are split

Split by **value, not by activity**. Before filing, answer: what is usable,
testable, or decided once *this ticket alone* is done? If the answer is "nothing
until the next one lands", it is half a story.

Use **SPIDR** to find the seam — Spike (answer a question), Path (one route
through a workflow), Interface (one way in), Data (a subset), Rules (simplest
case first). Aim for a thin vertical slice, not a component: slices should look
iterative, not like puzzle pieces.

The ten bank-then-quiz pairs in E3/E4 (QUIZ-010 with QUIZ-018, and so on) are a
layer split. A bank with no quiz is unreachable and a quiz with no bank has
nothing to serve, so neither half could be reviewed until both landed. They are
kept as history, not as a template.

See `.claude/skills/maintaining-the-backlog`, which carries the full rule and a
validator that warns on the detectable shape.

---

## How to add a ticket

1. Run `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs` from the repository root. Use the id on its `Next free id` line.
2. Find the epic in the Epics table. Open its file.
3. Write the ticket in the section of its epic.
4. Add the summary row to the table at the end of the same file.
5. Run the validator again.

## How to add an epic

1. Use the next free epic number.
2. Put the `## E<n> — <name>` section in the theme file that fits, before `## Summary Table`.
3. If no file fits, make a new theme file. Do the same if each epic in the file that fits is complete. Give the new file a `## Summary Table` section and a row in the Files table.
4. Add a row to the Epics table that names the file. The validator fails if the row is missing.

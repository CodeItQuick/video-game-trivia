# Project-Level Rules

> Project-specific specialisation and corrections. Loaded after `org.md` and
> `team.md` as strict-additive guidance.
> Populated by practices-discovery and the self-learning loop.
>
> Use sparingly: most teams don't need a project layer. Reach for it
> only when this specific project needs stable, durable guidance beyond the
> team practice (for example, package-specific release checks or an additional
> regression suite for a legacy component).

## Way of Working

<!-- Project-specific specialisation. Example: -->
<!-- This monorepo requires package-scoped branch names and a package owner -->
<!-- review in addition to the team's normal merge policy. -->
<!-- A project that merges into another branch than team.md names says so on its own line, read before team.md's: -->
<!-- - **Integration branch**: develop -->

## Walking Skeleton

<!-- Project-specific specialisation. Example: -->
<!-- The walking skeleton must exercise the legacy service adapter as well -->
<!-- as the new service boundary. -->

## Testing Posture

<!-- Project-specific specialisation. -->

## Guard Policy

<!-- Project-specific. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

<!-- Project-specific specialisation. -->

## Code Style

<!-- Project-specific specialisation. -->

## Tech Stack

<!-- Technology choices locked for this project. -->

## Decided

<!-- Decisions made in earlier stages that should not be re-asked. -->
<!-- Format: DECIDED: [decision] (Stage [slug], [date]) -->

## Scope Overrides

<!-- Custom scope rules for this project. -->

## Forbidden

<!-- Populated by practices-discovery affirmation gate. -->
<!-- Format: - NEVER [behavior] (affirmed [date]) -->
<!-- Example: - NEVER throw exceptions across service layer boundaries (affirmed 2026-05-17) -->

- NEVER push to a remote; the person pushes and deploys. [interview Q5] (affirmed 2026-11-21)

- NEVER claim the `.` or `^` risk level for a feature, bugfix or lesson content (`C`) commit that touches more than 8 lines, tests included. [root `CLAUDE.md`, the 8-line rule; interview Q6] (affirmed 2026-11-21)

- NEVER edit the compiled domain output in `server/src/domain/dist` directly. Edit `domain/src` and run the TypeScript build. [root `CLAUDE.md`, rule 7] (affirmed 2026-11-21)

- NEVER fix a bug before the person approves the proposed fix, except while a `/goal` is set. Then fix a bug that blocks the goal in its own commit, and report its cause and fix. [root `CLAUDE.md`, Bug Fixing Tasks] (affirmed 2026-11-21, `/goal` exception 2026-12-16)

- NEVER fix an existing bug found during feature work, except while a `/goal` is set. Then fix a bug that blocks the goal in its own commit, and report its cause and fix. [root `CLAUDE.md`, Feature Building Tasks] (affirmed 2026-11-21, `/goal` exception 2026-12-16)

- NEVER fix linter warnings. Fix only linter errors. [root `CLAUDE.md`, Linting Tasks] (affirmed 2026-11-21)

- NEVER insert a question into an existing bank file. Append it, because an insert reassigns every later citation in the file (QUIZ-226). [`NOW.md`, On the radar] (affirmed 2026-11-21)

## Mandated

<!-- Populated by practices-discovery affirmation gate. -->
<!-- Format: - ALWAYS [behavior] (affirmed [date]) -->
<!-- Example: - ALWAYS use Result<T,E> for fallible operations in service layer (affirmed 2026-05-17) -->

- ALWAYS start a commit summary with Arlo's Commit Notation: a risk level, a space, a change type, a space, then the summary. [root `CLAUDE.md`, `.gitmessage`, `scripts/hooks/commit-msg`] (affirmed 2026-11-21)

- ALWAYS run the tests, the TypeScript build and the linter (`npm run lint:domain`) after a task. [root `CLAUDE.md`, General Guidelines rule 4] (affirmed 2026-11-21)

- ALWAYS update `NOW.md` and mark the ticket done in `docs/backlog/` in the same change when a step finishes. [root `CLAUDE.md`, NOW.md section] (affirmed 2026-11-21)

- ALWAYS file a ticket in `docs/backlog/` at the moment a defect or a missing capability is found mid-task. [root `CLAUDE.md`, NOW.md section] (affirmed 2026-11-21)

- ALWAYS run the `adversarial-pr-review` skill on the epic diff before an epic is marked complete. [`.claude/rules/adversarial-pr-review.md`] (affirmed 2026-11-21)

- ALWAYS run the `interface-review` skill on a change to `frontend/src/` before the change is finished. [`.claude/rules/interface-review.md`] (affirmed 2026-11-21)

- ALWAYS load the `writing-a-lesson` skill before a lesson in `domain/src/lessons/` is written or revised. [`.claude/rules/writing-a-lesson.md`] (affirmed 2026-11-21)

- ALWAYS load the `writing-tests` skill before a file in `domain/tests/`, `frontend/test/`, `server/tests/` or `e2e/` is edited. [`.claude/rules/writing-tests.md`] (affirmed 2026-11-21)

- ALWAYS load the `maintaining-the-backlog` skill before `docs/backlog/` is edited. [`.claude/rules/maintaining-the-backlog.md`] (affirmed 2026-11-21)

## Corrections

<!-- Project-specific corrections from human feedback. -->
<!-- Format: NEVER/ALWAYS [behavior] (learned [date]) -->

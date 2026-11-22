# Discovered Rules

> Each rule is a hard constraint that the person stated, in a project instruction file or at the interview. The source is in brackets. The person confirms each rule at the affirmation gate.

## Mandated

- ALWAYS start a commit summary with Arlo's Commit Notation: a risk level, a space, a change type, a space, then the summary. [root `CLAUDE.md`, `.gitmessage`, `scripts/hooks/commit-msg`]
- ALWAYS run the tests, the TypeScript build and the linter (`npm run lint:domain`) after a task. [root `CLAUDE.md`, General Guidelines rule 4]
- ALWAYS update `NOW.md` and mark the ticket done in `jira.md` in the same change when a step finishes. [root `CLAUDE.md`, NOW.md section]
- ALWAYS file a ticket in `jira.md` at the moment a defect or a missing capability is found mid-task. [root `CLAUDE.md`, NOW.md section]
- ALWAYS run the `adversarial-pr-review` skill on the epic diff before an epic is marked complete. [`.claude/rules/adversarial-pr-review.md`]
- ALWAYS run the `interface-review` skill on a change to `frontend/src/` before the change is finished. [`.claude/rules/interface-review.md`]
- ALWAYS load the `writing-a-lesson` skill before a lesson in `domain/src/lessons/` is written or revised. [`.claude/rules/writing-a-lesson.md`]
- ALWAYS load the `writing-tests` skill before a file in `domain/tests/`, `frontend/test/`, `server/tests/` or `e2e/` is edited. [`.claude/rules/writing-tests.md`]
- ALWAYS load the `maintaining-the-backlog` skill before `jira.md` is edited. [`.claude/rules/maintaining-the-backlog.md`]

## Forbidden

- NEVER push to a remote; the person pushes and deploys. [interview Q5]
- NEVER claim the `.` or `^` risk level for a feature, bugfix or lesson content (`C`) commit that touches more than 8 lines, tests included. [root `CLAUDE.md`, the 8-line rule; interview Q6]
- NEVER edit the compiled domain output in `server/src/domain/dist` directly. Edit `domain/src` and run the TypeScript build. [root `CLAUDE.md`, rule 7]
- NEVER fix a bug before the person approves the proposed fix. [root `CLAUDE.md`, Bug Fixing Tasks]
- NEVER fix an existing bug found during feature work. [root `CLAUDE.md`, Feature Building Tasks]
- NEVER fix linter warnings. Fix only linter errors. [root `CLAUDE.md`, Linting Tasks]
- NEVER insert a question into an existing bank file. Append it, because an insert reassigns every later citation in the file (QUIZ-226). [`NOW.md`, On the radar]

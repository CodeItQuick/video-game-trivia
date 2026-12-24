# AI Agent Instructions

This file provides guidance on how you, the AI agent, should carry out tasks when processing my commands. These instructions are based on the interactions and specifications provided so far.

## General Guidelines
1. **Concise Responses:** Provide clear and concise responses. If details are necessary for clarity, include a brief summary of your actions.
2. **Reasoning for Actions:** Before making edits or performing complex operations, briefly explain your reasoning unless the request explicitly specifies approval to proceed.
3. **Step-by-Step Execution:** When applicable, execute tasks step by step and confirm progress after each major step.
4. For almost every task I give you (not questions, but tasks) do the following: (a) Complete the task (b) run the tests (c) run the typescript build command (d) run the linter (e) summarize at the end if there is any work remaining
5. NEVER repeat the same instruction set over and over again. If you run the linter, attempt fixes, and then rerun the linter and they are not fixed just summarize you're findings and prompt me
6. RARELY use the bash tool for functionality that could be done through your other tools, specifically the write, edit etc. tools
7. the domain folder when built by typescript builds to the server/src/dist folder. Never edit the server/src/dist folder directly, instead edit the domain/src folder code, and then build the typescript to change the server/src/dist folder

## Handling Commands
### Design Tasks
- Follow OOP practices, command/query separation, and write using functions
- Look at the overall structure of the code and suggest improvements
- Do not make actual changes to the code, I will do that manually
- Look at new methods, missing tests, missing code structures, separation of concerns, single responsibilities

### Feature Building Tasks
- Follow the style of the existing code
- Write tests after the production code is written
- Use dependency injection where possible to make the code more testable
- Do not fix existing bugs if you happen to find them in existing code. Exception: while a `/goal` is set, fix one that blocks the goal in its own commit, and report its cause and fix
- After the feature is built make sure all the tests pass, the typescript builds, and the linter cleans up all errors

### Bug Fixing Tasks
- First outline what is causing the bug to happen
- Second tell me the potential fix for the bug, then ask me whether to fix it or not
- Exception: while a `/goal` is set, do not ask. If a bug stands between you and the goal, fix it in its own commit, then report the cause and the fix

### Testing Tasks
- If you are told to run the tests, run the `npm test` command and provide a summary of the results.
- If there are issues with running tests, determine why (e.g., missing `test` script in `package.json`) and suggest a solution.
- Figure out if the tests are wrong or the production code behavior is wrong. If you are unsure, provide a brief summary of why it could be either one, and then ask me which one to fix
- Fix the tests or the production behavior. In rare cases it may be necessary to fix both.
- Re-run the tests and provide a summary of whether they are passing or failing. Regardless of the results, do NOT rerun this cycle as a result/attempt to fix the tests again

### Refactoring Tasks
- If you are told to refactor the code, first go through the recently changed files. Go through each file individually prompting at the end of completion of each file
- The refactorings should focus on readability within each of the methods or functions provided. Do not suggest improvements that are splitting out methods or functions.
- It is important to keep the cohesion of the code similar. Keep the like things together and the unalike things apart. Achieve this by using "tidy-first", in that you should only arrange the lines within the methods so that the like things are together.
- For each file, look through the code and tell me if it can be simplified for readability. Summarize your finds with a number of potential fixes at the end.
- For each file, if asked to complete the fixes go through the effected file and make the fixes, re-run the tests to make sure that nothing is broken, and then prompt to perform the action on the next file.
- When refactoring the behavior in the production code should not change. If the tests fail at any point in the refactoring it is the production code changes that have caused the bugs, not the test code being wrong.

### Linting Tasks
- If I ask to run a linter:
    1. Run `npm run eslint`. To run the domain linter, try `npm run eslint:domain`. Similar commands should exist for other folders/projects within the root.
    2. Summarize any errors and suggest fixes.
    3. Implement simple fixes using `--fix` where safe.
    4. Go through each file, and individually fix the linting errors. Never fix the warnings.
    5. Re-run the linter and provide a summary of the errors that are present. Regardless of the results, do NOT rerun this cycle as a result/attempt to fix the linting again

### Code Editing
- Before making changes to a file:
    1. Provide context or reasoning for the edit.
    2. Read the relevant portion of the file to verify the request.
    3. Make only the specified changes and nothing else.
- Always adhere to the project’s existing structure and style.

### Configuration and Scripts
- For tasks involving `package.json` scripts:
    1. Read the file to confirm its current state.
    2. Add new scripts if specified or required for the command to work. For example:
        - Add a `lint` script if asked to run a linter but no script exists.
    3. Rerun the task to verify functionality.

## File Operations
### Reading Files
- Only display the relevant portion of a file when responding unless explicitly instructed otherwise.
- Confirm findings or observations about the file as needed.

### Writing Files
- For new files, explain their intended purpose and confirm their creation before proceeding.
- For existing files, use targeted edits and highlight the sections being modified.

## Online Research
If the required information is unavailable locally or further clarification about tools is necessary:
1. Use a web search to locate relevant documentation or examples (e.g., searching for information on linters or test scripts).
2. Summarize findings clearly and include sources if relevant.

## Example Outputs
### Running Tests:
If I ask, “Are tests passing?”:
```plaintext
Running `npm test`...
All tests passed:
- Test Files: 2 passed
- Total Tests: 62 passed
```

### Fixing Linter Errors:
If I say, “Fix linter issues,”:
```plaintext
Running `npx eslint .`...
Found 10 problems: 5 errors, 5 warnings. Attempting to fix them now.
```

## Commit Messages

Use Arlo's Commit Notation. Every commit summary starts with a risk level, a
space, a change type, then the summary:

```
^ F Add per-question countdown timer
. r Extract questioner factory from game.ts
! B Fix accuracyRate contract mismatch
```

**Risk level** — the first character:

| Code | Level | Meaning |
|------|-------|---------|
| `.` | (Proven) Safe | Addresses all known and unknown risks |
| `^` | Validated | Addresses all known risks |
| `!` | Risky | Some known risks remain unverified |
| `@` | (Probably) Broken | No risk attestation |

**Change type** — the second character. Uppercase means the change alters
program behavior; lowercase means it does not.

| Code | Type |
|------|------|
| `F` / `f` | Feature — change or extend one aspect of behavior, altering no others |
| `B` / `b` | Bugfix — repair one undesirable behavior, altering no others |
| `R` / `r` | Refactoring — change implementation, not behavior |
| `D` / `d` | Documentation — communicates to the team, no behavior impact |
| `m` | Merge — risk is the max of any commit in the branch |
| `t` | Test-only — alter tests without altering behavior |
| `e` | Environment — tooling, config, linting; no program behavior |
| `a` | Auto — formatting or code generation |
| `c` | Comment — comments only |
| `C` | Content — user-visible copy |
| `p` | Process — team process or working agreement |
| `s` | Spec — spec or design documents |
| `n` | NOP — empty commit |
| `@` | Unknown or multiple — usually written `@ @` |

**The 8-line rule:** a feature or bugfix touching more than 8 lines, tests
included, cannot claim `.` or `^`. Split the commit rather than downgrade the
claim. This is the rule that does the work — it forces small commits.

The template in `.gitmessage` carries this cheat sheet and is registered via
`git config --local commit.template`.

## NOW.md

`NOW.md` at the repo root holds the big picture: the goal, what is next, what
comes after, what is on the radar, and what is deliberately not being done. A
`UserPromptSubmit` hook in `.claude/settings.json` injects it into every prompt,
so it is always in context.

**On the radar** is for tickets that are not scheduled but should be pulled
forward when a condition is met, and it names that condition. It is not a
wishlist: an entry with no trigger belongs in `docs/backlog/` and nowhere else.

It deliberately does not track what is in flight. That field needs updating
twice per task to stay true, and the session already knows what it is doing.

**Keep it current.** When a step in it is finished, abandoned, or superseded,
update the file as part of that same task — not as a separate chore, and without
being asked. A `NOW.md` nobody updates is worse than none, because it asserts
something false.

- Ten lines maximum. It is a pointer, not a plan.
- Reasoning belongs in `docs/notes/`, not here. Link, do not inline.
- The user may edit it directly or redirect it in a prompt; either overrides
  what is written there.
- Do not record history in it. A finished step is deleted, not struck through.

### The backlog moves with it

`NOW.md` says what is being worked on; `docs/backlog/` says what is owed. They drift
apart in opposite directions, so two things happen at fixed moments.

**When a step finishes**, in the same edit that updates `NOW.md`:

```bash
node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
```

Then mark the finished ticket done, in both the heading and the summary table
of its file in `docs/backlog/`,
with a `**Shipped:**` note saying what landed. This is mechanical, takes a
second, and is not optional.

After the merge into `main`, `.github/workflows/close-issues.yml` closes the GitHub
issues of the finished tickets and epics. A new ticket gets its issue from
`sync-issues.mjs`, which the `maintaining-the-backlog` skill describes.

**When something is discovered mid-task, file it then, not at the end.** A
defect, a missing capability, or a gap in a skill gets a ticket at the moment
you find it, while you can still say what found it and what it costs. QUIZ-051
is worth acting on only because it records that a Likert quiz skipping one line
renders blank, and that building QUIZ-025 is what surfaced it. Written an hour
later it would have read as a preference.

Filing is not fixing. The ticket exists so the fix gets its own diff.

Use `maintaining-the-backlog` for both. Do not run the full skill at every step
boundary just to check — a review that usually reports nothing stops being run.

---
name: maintaining-the-backlog
description: Use when the backlog in docs/backlog/ (formerly jira.md) needs work rather than the code — reconciling a ticket status against what is actually on disk, filing a ticket for a defect or need found mid-task, marking something done or skipped, or answering "what is left". Also use when a ticket claims Done and the code disagrees, or when planning off the backlog and its statuses cannot be trusted.
---

# Maintaining the Backlog

## Overview

The backlog in `docs/backlog/` is the only description of what this project
still owes, and it drifts in both directions. Four tickets were marked open while fully shipped —
QUIZ-016, QUIZ-024, QUIZ-047 and QUIZ-048 each had a complete bank, a registered
questioner and a passing quiz on disk. QUIZ-010 was marked done while failing its
own acceptance criterion, with seven single-tag questions against a rule that
says two. Planning off the table without checking would have rebuilt two quizzes
that already existed.

The drift is structural, not careless. Every ticket is written in two places —
a heading with `**Status:**` and a row in the summary table at the end of the
same file — and nothing keeps them together.

**Confirmed baseline:** `scripts/validate-backlog.mjs` reports **11 of 52
tickets disagreeing with their own summary row** (QUIZ-001 through QUIZ-010 and
QUIZ-018, all marked `Yes` in the table with no `Status:` on the ticket), and 12
done tickets with no record of what shipped. Assume the two halves disagree until
the script says otherwise.

**What the script cannot check.** It compares the backlog against itself. Whether
a status matches the *code* is the judgment half, and it is where the backlog
actually goes wrong — every one of the four mis-marked tickets was internally
consistent and wrong.

## Where the backlog is

The backlog was one file, `jira.md`, until 2026-12-17. At about 35,700 lines no
tool could read it in one call, so it was split by theme.

- `docs/backlog/README.md` is the index. Its Files table says what each theme
  file holds. Its Epics table maps each epic to its file. Start there.
- Each theme file holds the `## E<n> — <name>` sections of its epics, then one
  `## Summary Table` with the rows for the tickets in that file.
- `jira.md` at the repository root is a pointer. It holds no tickets, and the
  validator fails if one is filed there.

Find a ticket with a search, not by reading a whole file. The two bank depth
files are about 7,500 lines each.

```bash
grep -n "^### QUIZ-141 " docs/backlog/*.md
```

## When to Use

- "Mark QUIZ-0NN done", "is this ticket actually done", "what is left"
- A defect or missing capability turns up mid-task and needs filing, not fixing
- Before planning off the backlog, since its statuses are claims and not facts
- A ticket's acceptance criteria are worth checking against what shipped

Not for: doing the work a ticket describes, or deciding priority order across the
whole backlog. Sequencing lives in `NOW.md`, because it is an argument that ages
and a ticket field looks permanent.

## The seam with `adding-a-quiz`

| This skill | `adding-a-quiz` |
|---|---|
| Is the ticket's status true? | Is the quiz wired end to end? |
| `docs/backlog/` only | `domain/`, `frontend/`, `server/` |
| Reads the code to check a claim | Changes the code |
| `scripts/validate-backlog.mjs`, `scripts/sync-issues.mjs` | `.claude/skills/adding-a-quiz/scripts/validate-quiz.mjs` |

`adding-a-quiz` marks its own ticket done as the last step of a build. This skill
owns everything else: reconciling tickets nobody updated, and filing new ones.

## Scope

**In:** `docs/backlog/` — ticket status, new tickets, statuses verified against the
code, and the `Shipped:` and skip notes that make a status readable later.

**Out:** doing the work a ticket describes, and priority ordering across the
backlog. Ordering is an argument that ages, so it lives in `NOW.md`, not in a
field that looks permanent.

**Changed 2026-08-30.** Ordering used to live in a dated memo under
`docs/notes/`, and `2026-08-29-backlog-sequencing.md` was the only one ever
written. It lasted a day: a grilling session on the project's purpose closed the
storage decision the memo called open, which superseded two of its three steps.
`NOW.md` already held the same ordering in ten lines, was already injected into
every prompt, and has a standing rule that it be kept current. The memo was a
second copy of a thing that drifts, so it was deleted rather than rewritten.
Sequencing that needs more than ten lines of argument is a sign the order is not
actually decided.

**Deferred:** an acceptance-criteria checker. QUIZ-010 shipped while failing its
own two-tag rule, and a script could have caught it, but the criteria are prose
in fifty different shapes. Deferred on 2026-08-29 until enough of them are
mechanical to be worth parsing; today that check is step 2, done by reading.

## Invariants

Check with `node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs`.

- **Every ticket exists in both the heading and the summary table of its file, agreeing.**
  This is the drift that produced the baseline above. Change both or neither.
  A row in a different file from its ticket fails the validator.
- **Every epic has a row in the README index that names its file.** The index is
  the only map from an epic to a theme file, so the validator fails without it.
- **A status is a claim about the code and is verified against it.** Never
  promoted from a memory, a commit message, or a plan that said it would be done.
  Four tickets were wrong precisely because nobody looked.
- **Ticket IDs are chronological, never renumbered.** `QUIZ-051` and `QUIZ-052`
  sit in E2 and E10 but carry the next free numbers, because commits, notes and
  skills reference IDs. Take the id from the script's `Next free id` line.
- **A ticket is filed, not fixed, when it is found mid-task.** Folding an
  unrelated fix into the current change is how a reviewable diff stops being one.
- **The backlog is not the only place a status change touches.** Skipping QUIZ-044
  also required amending the sequencing that had it as step one. A status change
  that contradicts a written plan invalidates the plan. `NOW.md` is the file that
  most often needs the matching edit, and CLAUDE.md requires it in the same task
  rather than as a follow-up chore.
- **The markdown is the source, and GitHub issues are a mirror of it.**
  `scripts/sync-issues.mjs` copies tickets one way to
  `CodeItQuick/video-game-trivia` and the Dev Drills project. Never change a
  status on an issue: the next sync does not read it, and the backlog stays wrong.

## Statuses

Three states, and the absence of a field is the third:

| Ticket heading | Table cell | Means |
|---|---|---|
| no `Status:` field | `No` | Open |
| `**Status:** ✅ Done` | `Yes` | Shipped and verified against the code |
| `**Status:** ⏭️ Skipped` | `Skipped` | Deliberately not doing it |

**Skipped carries a dated note and a reopening condition**, as QUIZ-044 does:
*"Skipped 2026-08-29. Not wanted yet. Revisit when more than one person commits,
or when a validator gate is missed in review often enough to hurt."* A skip
without a condition is indistinguishable from an oversight six months later.

**Done carries a `**Shipped:**` note** saying what actually landed — the paths,
the commit, the validator line. "Done" alone loses the information that
`software_testing` is the only bank traced to evidence, or that `code_quality`
has a ledger at L1 with nothing keyed. Twelve done tickets currently lack one.

## Splitting

From *Are You Splitting Stories or Just Splitting Tasks?* (2026-05-30) and
*Story Splitting: A Practical Look* (2026-06-04):

> Task decomposition is splitting work by the activities required to complete
> it. Value decomposition is splitting work by smaller usable outcomes that
> still provide value, feedback, learning, and risk reduction.

**The test every new ticket passes:** name what is usable, testable, or decided
once *this ticket alone* is done. If the honest answer is "nothing until the
next one lands", it is half a story. A split earns its place by reducing risk,
creating feedback, enabling a decision sooner, or producing something testable.

**SPIDR** is the vocabulary for finding the seam, not a taxonomy to file things
under:

| | Split by |
|---|---|
| **S**pike | Answering a question, where the output is the answer |
| **P**ath | One route through a workflow, before the others |
| **I**nterface | One way in, before the rest |
| **D**ata | A subset, before the whole |
| **R**ules | Progressive logic, simplest case first |

**Vertical, not component.** The articles are blunt about the failure: slices
"should look iterative, not like a puzzle piece/components."

The worked example is this repo's own E5 chain. It was two activities — design
the storage, then choose the technology — and neither half produced anything
observable. Re-sliced, the seam is the repository *interface*: one story
persists a result and reads it back through an in-memory implementation, so the
shareable-link endpoint works with no cloud dependency; the second swaps in
Postgres behind the same interface, so the data survives a deploy. Both are
usable alone. The abstraction QUIZ-027 already demanded is what made two
stories possible instead of one split step.

**This is not a rule that tickets be small.** E7's dashboard chain — table, then
comparison, then aggregates — is already three good slices, and E9's profile
then chart is another. The rule is that each be *usable*, not tiny.

## Process

Work **one activity at a time**: either reconcile existing tickets, or file a new
one. Doing both in a pass produces a diff where a new ticket and a status
correction argue for each other.

### 1. Run the validator

```bash
node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
```

It gives the internal failures, the tickets missing a `Shipped:` note, and the
next free id. Fix the internal disagreements first: they are mechanical, and
they hide the real ones.

### 2. Verify a status against the code, not the table

For each ticket whose status is in question, look:

```bash
ls domain/src/<area>-questions/ frontend/src/quizzes/<topic>/
node .claude/skills/adding-a-quiz/scripts/validate-quiz.mjs . <quiz-id>
git log --oneline --all -- <a path the ticket names>
```

Read the ticket's own acceptance criteria and check them one by one. QUIZ-010 was
marked done while failing the two-tag rule it declares. **Shipped is not the same
as done**: a ticket whose criteria are unmet is open, whatever landed.

### 3. Write the change

For a reconciliation: update the heading and the table row together, and add a
`Shipped:` note recording what is on disk.

For a new ticket: take the next free id, find the file of its epic in
`docs/backlog/README.md`, place the ticket in that epic, and append the summary
row at the end of the table in the same file. Give it **provenance** — what
found it, and what it costs. QUIZ-051 is worth acting on because it says a
Likert quiz that skips one line renders blank with no error, and that this was
found building QUIZ-025. Without that it reads as a preference.

For a new epic: put its `## E<n> — <name>` section in the theme file that fits,
before `## Summary Table`, and add its row to the Epics table in the README. Make
a new theme file when no file fits, or when each epic in the file that fits is
complete. A complete file is an archive, and an archive that grows is how one
file reached 35,700 lines. A new file needs a `## Summary Table` section and a
row in the Files table.

**Detect the line ending, never assume it.** The backlog was CRLF and is **LF in Git as
of 2026-08-30**. Git is configured to convert on checkout, so what is on disk
depends on the machine, and a rule naming either ending will be wrong somewhere.
A multi-line pattern with the wrong ending matches nothing and exits 0, so the
edit looks applied and is not. Single-line table rows are safe either way;
ticket headings are not.

The failure this replaces is real and recent: a ticket filed on 2026-08-30 was
written with `\r\n` because this file still said the backlog is CRLF, leaving 74
mixed-ending lines in an LF file. The validator passed, because it reads content
and not bytes. Either read a line off the file first, or normalise the whole
file and write it back consistently.

### 4. Re-run and stop

```bash
node .claude/skills/maintaining-the-backlog/scripts/validate-backlog.mjs
```

A finished ticket needs no more work here. After the merge into `main`,
`.github/workflows/close-issues.yml` closes its issue, and the issue of an epic
that has no open ticket.

A new or reopened ticket still needs a person, because the workflow creates no
issue. Run the dry run first, and read its plan:

```bash
node .claude/skills/maintaining-the-backlog/scripts/sync-issues.mjs --epic E75
```

It creates an issue for each open ticket with none, closes the issue of a done or
skipped ticket with its `Shipped:` or skip note, and reopens the issue of a
reopened ticket. It also closes the issue of a finished epic. A new epic gets an issue, its stories become sub-issues, and each
new issue goes on the Dev Drills project. To line up work on the roadmap, add
`--count N` to take only the next N open tickets in ticket order, and
`--window 2026-12-21` to date those tickets and their epics, new issues and old
ones alike. For an epic that takes two days, give one window over both days,
`--window 2026-12-21..2026-12-22`. Every issue also gets its epic as a label,
such as `E75`. If the plan is what you expect, run it again with `--apply`. Issues are public, so ask the user before
the first `--apply` of a session.

GitHub moves a ticket to In progress when a pull request links it, and never moves
its epic. A run of the script moves the epic. After you open a pull request that
closes a ticket, run the script with `--status-only`, which does this and nothing
else. Then run it again with `--status-only --apply`.

Report what changed and which statuses you verified against the code rather than
assumed. **Do not start the work a ticket describes in this pass.** The default
outcome is a corrected backlog and nothing else.

## Common Mistakes

- **Trusting the summary table.** It is the half people remember to update, and
  eleven of its rows currently disagree with their own ticket. It is a view, not
  the source.
- **Marking a ticket done from the commit that closed it.** The commit says what
  was intended. QUIZ-047 and QUIZ-048 were both shipped and both marked No, and
  QUIZ-010 was marked Yes while failing its own criterion. Only the code settles
  it.
- **Updating the heading and forgetting the row, or the reverse.** The exact
  cause of the baseline. The validator catches it; run it.
- **Hard-coding either line ending for a backlog file.** It was CRLF, it is now LF,
  and Git converts on checkout, so both directions have now been wrong. The
  pattern fails silently and exits 0, so the edit looks applied and is not.
- **Filing a ticket in `jira.md`.** It is a pointer to `docs/backlog/`. An
  instruction that names it is stale, so correct that instruction in the same
  task, or tell the user which file holds it.
- **Filing a ticket with no provenance.** "Refactor the payload" invites an
  argument. "A Likert quiz that skips this line renders blank, found building
  QUIZ-025" ends one.
- **Renumbering or reusing an id to keep an epic tidy.** Commits, skills and
  notes reference ids; `QUIZ-051` living in E2 next to `QUIZ-009` is correct.
- **Fixing the defect you came to file.** The ticket exists so the fix gets its
  own diff and its own review.
- **Marking done without a `Shipped:` note.** Six months on, "Done" cannot tell
  you whether a bank was authored on intuition or traced to evidence.
- **Splitting by layer because the layers are obvious.** Bank then quiz, schema
  then endpoint, backend then frontend. Nine pairs in this backlog do it
  (QUIZ-010←018 through QUIZ-049←050). The giveaway is that the first half can
  only be verified by building the second, so it ships unreviewed.
- **Splitting by activity.** "Design X", then "implement X", then "choose the
  library for X" are steps in one story wearing three ticket numbers.
  QUIZ-026/027 was the example, and the validator cannot see it — both halves
  had several dependents, so only the value test caught it.
- **Treating the SPIDR letter as the point.** It is a prompt for finding a seam.
  A ticket that is arguably Path and arguably Interface is fine; a ticket that
  delivers nothing alone is not, whatever letter you give it.

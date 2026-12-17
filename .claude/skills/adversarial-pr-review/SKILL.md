---
name: adversarial-pr-review
description: Use when an epic is about to be marked complete in the backlog (docs/backlog/) or NOW.md, or when the user asks for an adversarial, hostile or skeptical review of a pull request, a branch or an epic diff. Runs a review in fresh agents that hunt for defects in small chunks, then makes a second set of fresh agents try to refute each finding, and reports only the findings that survive. Also use when a change was written by an agent and the only check so far is a green test suite, a merged pull request or the author's own summary.
---

# Adversarial PR Review

This skill reviews a change on the assumption that it is wrong. It does not
approve. It gives the owner a short list of defects that survived an attempt to
refute them, with the evidence for each one.

Each rule below comes from a graded claim in
`docs/research/practice/ai_code_review.md`. The claim ID follows the rule, so a
reader can check the evidence and its boundary.

## Why the review is built this way

- **The author cannot review its own change.** Prompted self-review without
  external feedback does not find the errors of the model that wrote the code
  (`-10`, `-14`, folklore `-40`). A fresh session of the same model does as well
  as a reviewer from another family (`-48`). A weaker reviewer lowered the pass
  rate of a stronger author (`-48`). Run every reviewer in a fresh agent on the
  same model as the author or a stronger one. Do not use a smaller model.
- **Execution beats opinion.** Self-repair works when the feedback is a test
  result or an analyzer report (`-10`, `-66`). Run the suites before the hunt,
  and give their output to the hunters.
- **A green suite is not a verdict.** Passing tests do not show that generated
  code is correct (folklore `-39`, `-08`). Tests that an agent writes for faulty
  code inherit the fault (`-09`), and tests for changed code keep the old
  behavior (`-69`). Coverage does not measure test strength (folklore `-68`,
  `-67`). Verification beyond the tests finds errors that the tests passed
  (`-104`).
- **AI reviewers raise many false alarms.** About half of the bugs that one AI
  reviewer raised were real, and an adversarial pipeline discarded about 80
  percent of proposed defects (`-49`). Industrial reviewers that filtered their
  own comments reached about 75 percent precision (`-96`). The refute stage
  exists for this reason.
- **Review quality collapses on large diffs.** F1 fell from 0.657 on diffs under
  10 lines to 0.043 on diffs over 150 lines (`-115`). More repository context
  made reviewers worse (`-114`). Give each hunter one chunk of 150 lines or
  fewer, plus only the files that the chunk calls.
- **Expectations come before the author's story.** An AI review anchors the
  reader on the locations it flags (`-15`). A commitment to one's own judgment
  before the AI answer reduces overreliance (`-81`). Explanations and summaries
  do not help a reviewer judge correctness, and a wrong summary hides bugs
  (`-20`, `-76`, `-109`, folklore `-43`). Write the expected behavior from the
  ticket before anyone reads the commit messages or the author's summary.
- **The spec is part of the input.** LLM reviewers judge correctness worse
  without the problem description (`-110`). A spec that the author wrote for
  itself added nothing (`-105`). Use the ticket text, not the author's plan.
- **Few, short, concrete comments get acted on.** Concise comments with an
  inline code suggestion lead to changes, and long ones do not (`-26`). More
  bot comments on a pull request went with lower relevance and slower
  resolution (`-113`). Report at most ten findings.
- **A human stays accountable.** Reviewers judge an AI change by whether a
  human owns it (`-51`). Review agents cannot handle most pull requests alone
  (folklore `-46`, `-31`). The report goes to the user, who decides.

## Step 1: Resolve the scope

Resolve the diff in this order. Stop at the first match.

1. The user names a target: a pull request, a branch, a range or an epic ID.
2. An epic ID, for example `E36`. Find its merge commit with
   `git log --oneline --grep="Merge E36"`. If one exists, the scope is
   `<merge>^1...<merge>^2`, with three dots. The three dots start the diff at
   the merge base. Two dots compare against main at merge time, so the work of
   epics that merged in between shows up as deletions. If none exists, the scope is
   `$(git merge-base main HEAD)..HEAD` plus uncommitted changes.
3. No target. Use `$(git merge-base main HEAD)..HEAD` plus uncommitted changes.

If the scope is empty, stop. State the facts that you found and ask the user
for a target. Do not fall back to `HEAD~1`.

Exclude these paths from the hunt, and name each exclusion in the report:

- `server/src/domain/dist/**`, `domain/src/generated/**` and built frontend
  bundles. These are generated. `npm run build` in `domain/` checks that the
  citations file is up to date.
- Lockfiles and snapshots.
- `domain/src/*-questions/*.ts` and `domain/src/lessons/**`. Their keys and
  claims have their own reviews in `keying-a-bank-to-its-ledger` and
  `writing-a-lesson`. Name them once in the report and move on.
- `docs/research/**` and `docs/backlog/**`. These are documents, not code.

If only excluded paths remain, report that the epic has no code to review and
stop.

## Step 2: Write the expectations

Read the epic heading and its tickets in `docs/backlog/`. `docs/backlog/README.md`
names the file of each epic. Do not read the diff, the
commit messages or the author's summary yet.

Write a short list of behaviors that the change must show, and of behaviors
that it must not break. This list is the spec for every later agent.

Then read the commit messages and the closing note of the epic. List each claim
that they make about the change ("adds a guard", "every question cites a
claim"). Agent descriptions sometimes claim changes that the diff does not
contain (`-94`). Each claim becomes one item for a hunter to confirm in the
diff.

## Step 3: Run the checks

Run these from the repository root, in the background if they are slow:

```bash
npm test
```

```bash
cd domain && npm run build
```

```bash
npm run lint:domain
```

Record each failure verbatim. A failure that the change caused is a finding
already. It needs no refute stage.

If the change touches a module with logic in `domain/src`, run
`npm run mutate -- <changed file>` in `domain/` on the changed files only. A surviving mutant in
changed code is evidence for a hunter, not a finding by itself.

## Step 4: Hunt in fresh agents

Split the in-scope diff into chunks of 150 changed lines or fewer. Keep a chunk
inside one file, or inside one feature when a feature spans a few small files.

For each chunk, spawn one fresh hunter agent with the brief in
[references/briefs.md](references/briefs.md#hunter). Spawn the hunters in one
message, so they run in parallel. Each hunter receives:

- the expectations list from Step 2,
- the claims to confirm that touch its chunk,
- the check output from Step 3,
- its chunk, and the paths of the files that the chunk calls.

Do not give a hunter the author's summary, the reasoning of the session that
wrote the code, or the findings of another hunter.

## Step 5: Refute in fresh agents

Collect every hunter finding. Merge duplicates. Then spawn one fresh refuter
agent per finding, with the brief in
[references/briefs.md](references/briefs.md#refuter). The refuter does not see
the hunter's reasoning, only the claim, the location and the evidence.

Keep a finding only if the refuter returns `stands`. Drop `refuted`. Keep
`unclear` only for a blocker, and mark it unverified.

## Step 6: Report

Write the report to the user in chat. Use this structure:

```
Scope: <range>, <n> commits, <n> files in scope, <n> excluded (<which>)
Checks: npm test <pass|fail>, build <pass|fail>, lint <pass|fail>
Hunted: <n> chunks. Proposed: <n>. Survived refutation: <n>.

1. [blocker|major|minor] <path>:<line> — <one-sentence defect>
   Evidence: <failing command, quoted output, or the lines that show it>
   Fix: <a code suggestion of a few lines>
2. ...

Unverified claims: <author claims that no hunter found in the diff>
Not reviewed: <excluded paths and the skill that owns each>
```

Rank the findings blocker first. Report at most ten. If more than ten survive,
give the count of the rest in one line.

Do not write "approve" or "LGTM". If nothing survives, write "No finding
survived refutation" and list what the review did not cover.

## After the report

The user decides what to fix. If the user asks for fixes, make each fix in its
own commit, and run the checks in Step 3 again. Do not run the review again on
your own fixes in the same session. That is self-review (`-40`).

File each finding that the user defers as a ticket with the
`maintaining-the-backlog` skill.

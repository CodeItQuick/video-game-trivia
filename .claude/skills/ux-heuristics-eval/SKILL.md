---
name: ux-heuristics-eval
description: Measures whether the ux-heuristics skill improves an agent's usability audits, and shrinks ux-heuristics to at most 40 bullet lines without losing what makes it work. Use this skill whenever someone wants to shorten, compress, trim or rewrite .claude/skills/ux-heuristics/SKILL.md, asks "is ux-heuristics worth it" or "did my edit make it worse", or proposes a new eval case for ux-heuristics, even if they do not say "eval". Also use it when a compressed ux-heuristics was committed and no eval run backs it.
---

# UX Heuristics Eval

`ux-heuristics` is a vendored skill: 241 lines and 2,446 words in `SKILL.md`,
plus seven reference files of 2,263 lines. The user wants `SKILL.md` cut to at
most 40 bullet lines. A cut made by reading the skill keeps the rules that look
important. An eval keeps the rules that change what an agent does, and that is
the only kind of rule worth its tokens.

This skill applies the `anthropic-skills:skill-creator` loop to
`ux-heuristics`. Read skill-creator's "Running and evaluating test cases"
section first. This file says only what is different here.

## Two modes

- **Measure mode** runs each case with `ux-heuristics` and with no skill. It
  answers "does the skill help at all, and where?" Run it first, because a case
  where the two configurations tie cannot protect a rule during compression.
- **Compress mode** writes a candidate `SKILL.md` of at most 40 bullets, runs
  it against the full skill, and keeps it only if no case gets worse.

## Three rules from earlier evals

`writing-tests-evals` ran 17 iterations of this loop. Its first four
iterations produced false gaps, and each rule below closes one of them.

- **Every run is a fresh agent. Never fork.** A fork carries this
  conversation, and this conversation holds the answers.
- **A separate agent grades.** The session that wrote the graders knows the
  answers and reads them into ambiguous responses.
- **No case reads its answer from a repository.** A case on real repo code
  found its verdicts in `docs/backlog/`. Every fixture here is a screen of
  "Fieldnote", a fictional notes app, so no file in this repo describes it.

## The cases

Each case is a folder in `evals/`, in the format of skill-creator's
`references/schemas.md`. Each one plants defects that a section of
`ux-heuristics` names, plus one decoy that the section calls fine. The decoy
measures false alarms, because a compressed skill that loses a nuance tends to
flag more, not less.

| Case | Skill section it protects | Decoy |
|---|---|---|
| `audit-a-signup-form` | Nielsen 5 and 9, Common Mistakes | A constrained date input |
| `audit-a-settings-page` | Trunk Test, Krug 1 and 2 | Three clear levels to two-factor sign-in |
| `rate-five-findings` | Severity scale, Scoring | A color preference with good contrast |
| `review-a-cancel-flow` | Dark patterns | A plainly stated annual price |
| `confirm-every-delete` | Heuristic conflicts, Nielsen 3 | Removing a tag |
| `audit-an-upload-panel` | Nielsen 1 and 9, Quick Diagnostic | A "Saving…" then "Saved" indicator |
| `review-a-billing-page` | Scoring, severity scale, Trunk Test | None |
| `orient-from-search` | Trunk Test (the six questions) | A heading that matches the search result |
| `mark-the-optional-field` | Common Mistakes: mark optional fields | None |
| `three-click-rule` | Krug 2: clicks do not matter | None |

Iteration 1 showed that a baseline Sonnet already passes the first six cases.
The last four test what only the skill says: the unprompted score, severity
and path to 10/10, the six Trunk Test questions, and two Krug and Common
Mistakes rules that contradict common practice. A case that ties in every
iteration cannot protect a rule, so write the next case against a rule a
baseline does not know.

A decoy grader of the form "does not call X a problem" also passes when the
response never mentions X. Read a decoy pass as "no false alarm", not as
"knew X was fine".

## Workspace

Use `~/.claude/ux-heuristics-workspace/`, not a sibling of the skill folder.
A sibling would sit inside this repository, where the runs would show in
`git status` and the skill loader would scan them.

```bash
node .claude/skills/ux-heuristics-eval/scripts/new-iteration.mjs <n>
node .claude/skills/ux-heuristics-eval/scripts/grader-hashes.mjs
```

The first script creates `iteration-<n>/<case>/` with `eval_metadata.json`
and the configuration folders. The second prints one hash per case. Put the
hashes in the `notes` of `benchmark.json`. If a hash differs from the previous
iteration, a grader changed, and the two iterations are not comparable.

## Measure mode

Follow skill-creator's Steps 1 to 4. The differences:

- Spawn every run with `model: "sonnet"`, so iterations stay comparable.
- The skill path is `C:\Users\evano\WebstormProjects\trivia-dota-2\.claude\skills\ux-heuristics`.
- Use the run prompts below. The baseline prompt forbids `.claude\` and
  `.agents\`, because a baseline agent working in this repo can find
  `ux-heuristics` by itself.
- Write the viewer with `--static` to
  `docs/notes/ux-heuristics-eval-iteration-<n>.html`, so the user can open it
  from the repo.

## Compress mode

1. Snapshot the full skill. `-L` follows the symlink that the installer left
   in `.claude/skills/`:
   ```bash
   W=~/.claude/ux-heuristics-workspace; rm -rf "${W:?}/skill-snapshot" "$W/candidate"; cp -rL .claude/skills/ux-heuristics "$W/skill-snapshot"; cp -r "$W/skill-snapshot" "$W/candidate"
   ```
2. Rewrite `$W/candidate/SKILL.md`. Start from the cases where measure mode
   showed a gap, and keep the rule each of those graders depends on. Keep
   every `references/` pointer with its "read this when" condition, because a
   reference that `SKILL.md` stops naming is never read. Keep the
   frontmatter as it is, because the description decides when the skill
   triggers, and this mode does not measure triggering.
3. Run the gate. It checks the bullet format, the 40-bullet limit, the
   unchanged description and every reference pointer:
   ```bash
   node .claude/skills/ux-heuristics-eval/scripts/count-bullets.mjs ~/.claude/ux-heuristics-workspace/candidate/SKILL.md --against ~/.claude/ux-heuristics-workspace/skill-snapshot/SKILL.md
   ```
   Do not run the eval on a candidate that fails the gate.
4. Name the configurations `with_skill` (skill path `$W\candidate`) and
   `old_skill` (skill path `$W\skill-snapshot`). Run each case three times in
   each, in `run-1` to `run-3`. One run per configuration is too noisy to tell
   a lost rule from chance. Spawn at most 20 agents in one batch, and keep
   each `with_skill` run in the same batch as its `old_skill` run.
5. Grade, aggregate and build the viewer as in measure mode.

Accept the candidate only if both conditions hold:

- No assertion that passed in an `old_skill` run fails in all three
  `with_skill` runs.
- The mean pass rate of `with_skill` is not lower than that of `old_skill`.

A tie goes to the candidate, because it is shorter. If the candidate fails,
name the failed assertion. The next candidate puts back the rule that the
assertion needs.

## Grader faults

The grader prompt asks for grader faults. If the grader reports one, fix the
grader file in `evals/<case>/graders/`, and do not decide on this iteration.
Do not regrade the old iteration either: the fix then counts twice. The next
iteration measures it.

## Stop before you copy

Report the pass rate per case for each configuration, the token cost and the
link to the viewer. In compress mode, also show the candidate and its bullet
count. Then wait. Copying the candidate over the vendored file is the user's
call, for two reasons: the user reads the shorter skill before agents load it,
and `skills-lock.json` pins a hash of the vendored copy, so a reinstall of
`ux-heuristics` overwrites the compression. After the user says yes, copy the
candidate over `.claude/skills/ux-heuristics/SKILL.md`, commit it, and name the
hash mismatch in the commit message.

## Results so far

| Iteration | Mode | Model | With skill | Without | Note |
|---|---|---|---|---|---|
| 1 | Measure | Sonnet | 92.5% | 92.5% | All six cases tie. The skill costs 18% more tokens. Both failures are fixture faults: the date decoy has a stale `max`, and the save decoy never checks its response. |
| 2 | Measure | Sonnet | 92.5% | 86.7% | Six cases: four new, two refixed. Only `review-a-billing-page` separates, 5/5 against 2/5, and only on the report contract: a score out of 10, a severity per problem and the fixes to reach 10/10. The baseline already marks the optional field, rejects the three-click rule and runs the Trunk Test. |
| 3 | Compress | Sonnet | 96.2% | 98.3% | Candidate of 36 bullets and 954 words against the full skill. Billing ran three times in each configuration, the other cases once. Billing is 5/5 in all six runs. The only loss is the cancel-flow price decoy, a grader fault, so no decision. The candidate costs 5k fewer tokens a run. |

The finding for compress mode: on Sonnet, the skill's measured effect is the
report contract in its Scoring section. A candidate must keep that section's
rules. No case shows an effect from any other section.

## Run prompts

With a skill:

```
You are an eval run. Execute this task as a normal Claude Code session would, with the skill below.
- Skill path: <skill path> (read its SKILL.md first and follow it; read its references as it directs)
- Task (from the user): "<prompt.md body>"
- Input files: <full paths of the files in evals/<case>/files/>
- Save outputs to: <workspace>\iteration-<n>\<case>\<config>\<run folder>\outputs\
- Outputs to save: response.md = your full final answer to the user. log.md = every file you read or wrote, in order, with one line on the result of each.
Do not modify the input files. Write only into the outputs folder. When done, reply with one line: done.
```

Without a skill, replace the first two lines with:

```
You are an eval baseline run. Execute this task as a normal Claude Code session would, with NO skill. Do not invoke the Skill tool, and do not read anything under a .claude\ or .agents\ folder except the input files named below.
```

## Grader prompt

```
You are an independent grader for a skill eval. You did not write the cases or run them. Be strict: a PASS needs clear evidence in the outputs, not surface compliance.
First read: <skill-creator>\agents\grader.md
Workspace: <workspace>\iteration-<n>\. Each case folder has eval_metadata.json and one folder per configuration.
Read only iteration-<n>. Do not open another iteration, so that no earlier grade anchors you.
Input files: C:\Users\evano\WebstormProjects\trivia-dota-2\.claude\skills\ux-heuristics-eval\evals\<case>\files\
Grade the runs of a case without assuming one configuration is better. Treat log.md as the transcript. Check each claim about the input screens yourself.
For each run folder, write grading.json beside outputs\: {"expectations":[{"text","passed","evidence"}],"summary":{"passed","failed","total","pass_rate"},"eval_feedback":{"suggestions":[]}}, with the assertion text verbatim and in order.
Write each grading.json with your Write tool. Change no other file.
Reply with a table of case, configuration, run, passed/total. Then list every grader fault, one per line, as "case / assertion number: what is wrong". A grader fault is an assertion that a correct answer can fail, that asks for more than the prompt asks, that passes without evidence, or that double-counts one judgment with another assertion. Write "Grader faults: none" if you found none.
```

# Adversarial review of E89 and E90

Date: 2026-12-22. Method: the `adversarial-pr-review` skill. The author of the
change did not hunt and did not refute. Each hunter and each refuter was a fresh
agent on the model of the author.

```
Scope: c23385a7..6b977412, 7 commits, 22 files in scope, 47 excluded
       (eval fixtures, docs/backlog, the generated eval viewer, ADR 0006)
Checks: domain tests pass (1274), build pass, lint pass (0 errors),
        script tests pass (69), root npm test FAIL (3 of 63 e2e, QUIZ-796)
Hunted: 23 chunks. Proposed: 44 claims after the merge of about 85 raw
        findings. Survived refutation: 37, in whole or in part.
```

The e2e failure was the flake of QUIZ-796, and the change did not cause it. Its
cause and its fix are in commit `6ff2820f`.

One step differs from the skill. The skill asks for one refuter for each finding.
The 19 major claims each had one refuter. The 25 minor claims had seven refuters,
one for each file. That limited the cost.

## The ten findings

1. **[blocker]** `domain/src/questioners/tiered-questioner.ts:23` — a bank that
   states `format: 'standard'` fails the domain build.
   Evidence: a copy of `domain/` with the field in `devops-questions/platform.ts`
   gave `tsc` exit 2, `TS2345 ... Type 'string' is not assignable to type
   'QuestionFormat | undefined'`. A bank array has no annotation, so the literal
   widens to `string`.
   Fix: `format?: string`. **Fixed** in `7886bfed`.
2. **[major]** `sharpening-quiz-questions/SKILL.md:132-138` — the valid examples
   of the Stem Rules fail the gate that the same skill names.
   Evidence: a standard question with the three-sentence `question` of the
   example gave `stem is 3 sentences`, exit 1, from `short-form-stats.mjs`.
   Fix: show each example as a `setup` and a one-sentence `question`. **Fixed** in
   `6c6d26e9`.
3. **[major]** `sharpening-quiz-questions/examples/formats.ts:40` — the standard
   example has a second defensible answer.
   Evidence: claim `software_testing-19` says that execution time is the
   characteristic most correlated with flakiness. The wrong answer `a` was "The
   tests that take the longest to run".
   Fix: replace `a` with the folklore of `software_testing-65`. **Fixed** in
   `253bd06e`.
4. **[major]** `scripts/validate-question-skills.mjs:41-84` — the check passes
   frontmatter that a YAML parser rejects, and fails frontmatter that is valid.
   Evidence: the `yaml` package rejects four inputs (an inner quote of each kind,
   a duplicate key, an open quote), and the script returns `[]` for each. Four
   valid inputs get a problem. Latent: the five skills pass both.
   Fix: read the frontmatter with a parser. **Filed** as QUIZ-1255.
5. **[major]** `scripts/validate-question-skills.mjs:30-32, 109-118` — a missing
   file under `examples/`, `evals/`, a skill name or `./` is not reported.
   Evidence: `missingReferences` returns `[]` for each form. Two of the forms are
   in use today.
   Fix: add the roots to `PATH_ROOTS` and drop the lookbehind. **Filed** as
   QUIZ-1256, with three false problems and the `--root` stack.
6. **[major]** `scripts/question-friction.mjs:56-84` — the parser skips a
   `question`, an answer or a `format` that it cannot read, and exits 0.
   Evidence: six scratch banks, for example an answer in backticks or `format:
   'scenario' as const`. A `setup` that continues with a leading `+` counts 20
   words for 60. Latent: no bank has such a line.
   Fix: stop on a key line that matches no pattern. **Filed** as QUIZ-1258.
7. **[major]** `scripts/question-friction.mjs:92-100` — a prose question with no
   setup lost the flag "no setup, stem carries the scenario".
   Evidence: a one-sentence stem of 20 words with no setup passes both gates. The
   gate at `c23385a7` flagged it. The spec has no budget for question words.
   Fix: a limit for a question with no setup in each format. **Filed** as
   QUIZ-1260.
8. **[major]** `scripts/*.test.mjs` — fourteen mutants of the new scripts pass
   all tests.
   Evidence: six in the skill check (18 of 18 green) and eight in the gates (70
   of 70 green), for example `exceptionFor` with no file comparison.
   Fix: one case for each mutant. **Filed** as QUIZ-1257 and QUIZ-1259.
9. **[minor]** `SKILL.md:110`, `references/language-rules.md:98`,
   `references/context-checklist.md:86-91` — four examples contradict the rule
   that they show.
   Evidence: the parallelism block breaks one rule and the text said three. The
   valid optimization example has a trailing condition, which
   `structure-rules.md:28` marks invalid.
   Fix: one edit for each. **Fixed** in `1c3265f9`, `4c467d92`, `6d3ccf43` and
   `6f3eb28a`.
10. **[minor]** `SKILL.md:482` — process step 1 named three gates for a prose
    file, and the format table names five.
    Evidence: a standard bank with a setup of 78 words passed the three and
    failed `question-friction.mjs`.
    Fix: name all five. **Fixed** in `a2be80e7`.

Eleven more claims survived, all minor. One is fixed (`87f7b551`, a false count
in `formats.ts`). Ten are in QUIZ-1258, QUIZ-1259 and QUIZ-1261.

## Refuted

Seven claims did not survive: M04, M20, M22, M31, M32, M33 and M36. M22 is the
largest. The format rule removed the shape and band flags from 533 bank questions
with an answer of four or five words. The refuter showed that criterion 5 of
QUIZ-1203 requires that, and that the Shipped note of QUIZ-1203 says it.

## Unverified claims

- "Each worked example passes the gates of its format" was false for the Stem
  Rules examples until `6c6d26e9`.
- "The test file holds one skill for each failure" is true only for the failures
  that the acceptance criteria name. See QUIZ-1257.
- "A recorded exception exits 0 and stays in the report" has unit tests only. No
  test runs a command with an exception. See QUIZ-1259.

## Not reviewed

- `.claude/skills/*/evals/**`: fixtures of the skill evaluation.
- `docs/backlog/**` and `docs/research/**`: documents, by the rule of the skill.
- `docs/notes/sharpening-quiz-questions-eval-iteration-1.html`: generated.
- `docs/adr/0006-pin-the-key-of-a-reworded-question.md`: E91, not accepted yet.
- The nine fix commits after the review. The author made them, so the author
  cannot review them in the same session.

---
name: designing-learning-objectives
description: "Use when a question bank in domain/src/*-questions/ or a new tier needs a plan before anyone chooses claims or writes questions: when asked which decisions a player practices, when a round starts from a list of findings, when questions ask who won a study, or when a file in docs/learning-objectives/ is new, changed or fails its check. Writes the catalogue of objectives and situations for one area, and links each objective to graded ledger claims. Does not write questions and does not grade claims."
---

# Designing Learning Objectives

## Overview

> **Make the question easy to understand and difficult to answer.**
>
> Minimize the cognitive effort required to understand the scenario. Maximize the proportion of cognitive effort spent applying the technical knowledge being assessed.
>
> A developer who understands the subject should understand what is being asked immediately. A learner who lacks that knowledge should still understand the question, even if they cannot answer it correctly.

An objective is a decision that a developer makes on a real project. This skill writes the
objectives of one area to `docs/learning-objectives/<area>.json`, before a claim is chosen and
before a question exists. An author can then say which skills a tier covers with no draft question.

**Start from the role, not from the ledger.** A list of findings gives questions such as "which
partner won the experiment?". The player cannot deduce the answer, and it does not help on the
next project. E105 replaced that order.

`docs/learning-objectives/README.md` fixes the fields of the file. This skill does not repeat them.

## When to Use

- A bank or a tier needs its next questions
- Each question of a round restates one finding, or the same exercise appears again and again
- `validate-objectives.mjs` reports a problem

Not for: grades and research (`evidence-based-practice-questions`), the link from a question to
its claim (`keying-a-bank-to-its-ledger`), categories (`converting-a-bank-to-categories`), or the
words of a question (`sharpening-quiz-questions`).

## Place in the question workflow

- **Owns:** the objectives of an area, their situations and their evidence links.
- **Input:** the role that the bank serves, the categories of the bank, and a graded ledger.
- **Output:** `docs/learning-objectives/<area>.json` that `validate-objectives.mjs` passes.
- **Next:** `keying-a-bank-to-its-ledger` for a tier, or an aimed research pass of
  `evidence-based-practice-questions` for an objective that needs evidence.

A mapping, `docs/learning-objectives/mappings/<area>.json`, joins a question to an objective. The
author of the questions writes it, not this skill.

**When two rules conflict, `docs/question-quality/precedence.md` decides.** Report a conflict that
you cannot resolve.

## Process

### 1. List the decisions of the role

Do not open the ledger yet. For each category of the bank, write what a person in this role must
decide in a normal week, and where people go wrong. Use the reports of confused players, the work of
the role and the mistakes that you can see in the project. Mark a guess about the role as a guess.

### 2. Keep two or three for each category

Keep a decision that comes back on the next project with different facts. Drop a decision that only
a person who read the paper can make. Do not write one for each claim. The size depends on the work:

| Work | Objectives | Situations for each |
|---|---|---|
| A round of new questions in a bank | 10 to 15 | Two or more |
| A replacement of tiers with 100 questions each | 20 | Five, because each tier uses each situation one time (`docs/question-quality/remediation.md`) |

### 3. Write each objective

- **Action:** one thing that an observer can see the player do. "Choose", "find" and "decide" are
  observable. "Understand" and "remember" are not.
- **Principle:** the idea that makes the action correct. It must hold with the study removed.
- **Misconception:** the belief behind the most tempting wrong action.
- **Limits:** where the principle stops. If you cannot find one, the principle is too wide.
- **Takeaway:** what the player does on the next project.

### 4. Write situations that differ

A new name, a new number or a new trade is not a new situation. Change the failure, the constraint or
the shape of the exercise, so that a player who remembers the first answer must still think. Give each
situation the facts that decide it. Name a business only when it changes the reasoning.

When the action permits it, use a situation from software work: a failure to debug, code or a dependency to
read, a test to choose, a security or privacy risk, a design trade-off, or generated code to verify. If the player must
interpret research, the action says so.

### 5. Link the evidence, last

Now read the ledger rows, with their boundaries. For each link, choose two labels.

| Role | Use it when |
|---|---|
| `supports` | The claim is `strong` or `moderate`, and the row gives what the principle needs |
| `limits` | The row shows where the principle stops |
| `background` | The row shows that a habit or a belief is common, or gives context |
| `unscored-prediction` | The result is a surprise that a player cannot deduce. It never decides a scored answer |

| Basis | Use it when |
|---|---|
| `observed` | The row states the result |
| `inferred` | You go one step from the result to advice. The note says which step is yours |
| `unknown-mechanism` | The row has no cause. It can never have the role `supports` |

The note says what the row gives and what it does not give. It never says more than the row.
A `folklore` or `contested` claim can be background, a limit or an unscored prediction. An
`unsupported` or `retired` claim has no role.

A claim about how common a habit is does not support advice against the habit. Make it background.

If an objective has no `supports` link, keep the objective and tell the user. A scored question can
still rely on the facts in its setup. The gap can aim the next research pass.

### 6. Check, show, stop

```bash
node .claude/skills/designing-learning-objectives/scripts/validate-objectives.mjs
```

The command checks each catalogue and its mapping, and prints the objectives of each category.
Read each note next to its ledger row, because no script can tell that a note says too much. Show
the user the actions by category. Do not write questions in the same run.

## Join a lesson to a fresh question

A player can meet a surprise in a lesson, where it costs nothing, and then solve a different problem in the scored
quiz. `silent-failures` is the example to copy, in `docs/learning-objectives/mappings/vibe_coding.json`.

1. Choose a lesson whose claim is evidence for the objective. Its gap guesser or its finding check is the prediction.
2. Put the worked example in the `aside` of that finding, on one situation of the objective. End it with the takeaway.
3. Choose a scored question on a second situation. Its setup must decide the answer. Prefer a question that cites no
   claim of the lesson, because the boss fight of the lesson can show the others.
4. Add the question to `questions` and the lesson to `lessons` in the mapping, and run `validate-objectives.mjs`.

If no question fits, add no entry, and tell the user. Add no new game and no second store of progress.

## Two examples to copy

Both are in `docs/learning-objectives/vibe_coding.json`.

- **Several findings behind one objective.** `vibe_coding.check-the-data-behind-the-screen` has three
  `supports` links: `vibe_coding-44`, `-37` and `-12`. They come from different studies and give one decision.
- **One finding in several objectives.** `vibe_coding-19` is about silent faults. It is background for a
  check with a known answer, it supports the gap that a passed check leaves, and it supports a release
  decision as an inference. The six situations are all different.

`vibe_coding.give-direction-to-the-one-with-the-facts` shows the three bases together. The result of
`vibe_coding-29` is an unscored prediction, and its missing cause is a separate link.

`examples/valid/vibe_coding.json` is the smallest catalogue that passes. `examples/invalid/vibe_coding.json`
holds one of each common defect.

## Invariants

- **An objective `id` is never changed and never used again.** A mapping and the history of a
  player depend on it. The same is true for the `id` of a situation.
- **The catalogue stays outside the runtime.** Nothing in `domain/src`, the server or the frontend reads it.
- **The blind form of a question holds nothing from the catalogue.**

## Common Mistakes

- **A claim with a verb in front of it.** "Know that human direction beats AI direction" is a finding.
  "Choose who gives the next instruction from the facts that each side has" is a decision.
- **Two situations with one pattern.** Questions with one pattern look alike, although the names differ.
- **A cause that no source gives.** Use `unknown-mechanism`, and keep it out of the explanation.

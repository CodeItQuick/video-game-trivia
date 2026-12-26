# Intent and identity

Read this file before you reword or replace a question. QUIZ-1207, QUIZ-1208 and
ADR 0006 (`docs/adr/0006-pin-the-key-of-a-reworded-question.md`) wrote it.

A rewrite can make a question clearer and also make it test a different thing.
Nobody sees that change, because the new question still passes each gate. The
intent is the record of what the question is meant to test. Read it first, and
compare your result with it last.

## Contents

1. The intent of a question
2. Before the edit: read the intent, or write it
3. What a rewrite keeps
4. Cosmetic edit or material edit
5. The `id` that keeps the key
6. A replacement
7. The report
8. The check

## 1. The intent of a question

The intent is a field of the question in the bank file. No player receives it.
`domain/src/question-intent.ts` holds its fields and the list of assessment types.

```
setup:    'Your test passes when you run it alone. In the suite it runs right
           after test_create_user, and there it fails.'
question: 'What is the most likely cause?'
a: 'Runner bug'
b: 'Timing jitter'
c: 'Leftover data'
e: 'Duplicate coverage'
intent: {
    learningObjective: 'Diagnose a test that fails only after another test as shared state.',
    assessmentType: 'diagnosis',
    intendedAudience: 'a junior tester',
    requiredKnowledge: ['what a test suite is'],
    essentialContext: ['the test passes alone', 'it fails right after one other test'],
    misconceptionTested: 'a failure that appears only in the suite is a fault of the runner',
    evidenceClaimIds: ['software_testing-14'],
    distractors: [ /* one entry for each of a, b and e: distractor-rules.md, rule 9 */ ],
    needsSoftwareKnowledge: true,
    reasoning: 'analyze',
}
```

| Field | What to write |
|---|---|
| `learningObjective` | One sentence: what a player who answers correctly can do. Start with a verb. |
| `assessmentType` | One type of `references/assessment-types.md`, which says how to pick it. |
| `intendedAudience` | The tier, in words: `a junior tester`. |
| `requiredKnowledge` | What the player must know before the question, and that the question does not teach. Never the result of a study. |
| `essentialContext` | Each fact in the setup or the question that the key depends on. For a new question, the first entry starts with `Decisive clue:` (`references/drafting-a-puzzle.md`, section 2). `references/context-checklist.md` finds them. |
| `misconceptionTested` | Optional. The wrong belief that the strongest wrong answer states. |
| `evidenceClaimIds` | The claim ids that the question keys, from the ledger of the area. An empty list when the area has no ledger. |
| `distractors` | One entry for each of `a`, `b` and `e`: the misconception, why it is plausible, why it is incorrect, and its claim id or `isInvented: true`. `references/distractor-rules.md`, rule 9, has the fields and an example. |
| `needsSoftwareKnowledge` | `true` when the player needs the knowledge or the experience of a developer, and then `requiredKnowledge` names it. |
| `reasoning` | `recall`, `apply`, `analyze` or `evaluate`: the hardest step to the key. `docs/question-quality/difficulty.md` has the rubric of the four levels. |
| `hasSyntaxErrorOnPurpose` | Optional. `true` when a block of the setup has a syntax error that the question is about. The section "Write a block, a table or a list" of `SKILL.md` says more. |
| `depthException` | Optional. Why an introductory or nontechnical objective needs only recall or no software knowledge. |

- Valid objective: `'Diagnose a test that fails only after another test as shared state.'`
- Invalid objective: `'Flaky tests.'` It names a topic, and not what the player does.

## 2. Before the edit: read the intent, or write it

**Read the intent before you change a word.** It tells you which facts and which
task must be the same after the edit.

**If the question has no intent, write one first, from the old words.** Almost
every question in the banks has none today. Write it before you reword, because
after the rewrite you cannot see what the old question tested. Take the claim ids
from the `Questions` column of the ledger: a reference such as
`junior-tester.ts#3:key` names the file and the position of the question.

Do not improve the question in the intent. If the old question tests a weak
objective, write that weak objective. A better objective is a material edit
(section 4), and it goes in the report.

## 3. What a rewrite keeps

A rewrite keeps these four. If one changes, write the new value in the intent or
the question, and write the old value and the reason in the report.

| Kept | Where it is |
|---|---|
| The objective | `intent.learningObjective` |
| The necessary context | `intent.essentialContext`: each entry is still a sentence of the setup or the question |
| The assessment type | `intent.assessmentType` |
| The tier | the `mmr` and the bank file |

A rewrite also keeps `needsSoftwareKnowledge` and `reasoning` when the intent has them. If it has not, write
both from the old words. The two fields alone change no approval and no `id`.

- Valid: the setup changes from `'fifteen lines of setup tangled with the actual check'` to `'fifteen lines of setup mixed with the check'`. Each entry of `essentialContext` is still there.
- Invalid: the rewrite cuts `'it fails right after one other test'` to fit a word budget. The key now depends on a fact that the player does not have.

## 4. Cosmetic edit or material edit

Decide the kind of each edit before you save it. An edit is **material** when it
changes one of these:

1. Which answer is correct, or what the correct answer says.
2. The claim that the question keys.
3. A fact in the setup or the question that a player needs to choose the answer.
   An added fact, a removed fact and a changed fact all count.
4. What a wrong answer asserts, which is the misconception that it tests.
5. The learning objective or the assessment type of the intent.

Each other edit is **cosmetic**: spelling, grammar, word order, one term for one
thing, an abbreviation in full words, a fragment made into a full sentence with
the same meaning, a wider format, and a deleted sentence that carried no fact.

**If you are not sure, the edit is material.** A wrong "cosmetic" gives a player a
history with a question that the player did not answer. A wrong "material" loses
one link.

- Cosmetic: `c: 'Leftover data'` becomes `c: 'Data that the earlier test left behind'`. It asserts the same thing.
- Material: `a: 'Defects prevented'` becomes `a: 'Branches executed'`. The wrong answer now tests a different misconception.

A material edit asks for more checks. Write each one in the report, and do not
do it silently:

| The edit changes | Ask for |
|---|---|
| The correct answer, or the claim | A new evidence check: `keying-a-bank-to-its-ledger` reads the claim against the new key |
| The objective or the assessment type | A new review of the question |
| A fact in the setup or the question | A new evidence check of the key against the new facts, and a new review of the question. If only the setup changed, also the new `id` of section 5 |
| A wrong answer | A new entry for it in `intent.distractors`, an entry for each other wrong answer that has none, and a check of each `:distractor` reference to that position in the ledger |

Each material edit also asks for a check of each ledger reference to the position, in
each role: `key`, `distractor` and the old `d`. Find them from the root of the repository:

```
grep -n "junior-tester.ts#3:" docs/research/practice/software_testing.md
```

Remove or change each reference that is no longer true of the new words.

## 5. The `id` that keeps the key

The key of a question is a hash of its question and its answers. Player history
is stored by that key. A cosmetic edit of those words changes the hash, so the
author pins the old key in an `id`.

**Cosmetic edit.** Before you edit, print the keys of the file, and copy the key
of the question into an `id`:

```
cd domain
npm run check-questions -- --keys src/software-testing-questions/junior-tester.ts
```

```
#3  Ejt4I3JOPmor  What is the most likely cause?
```

```
id: 'Ejt4I3JOPmor',
c: 'Data that the earlier test left behind',
```

If the question has an `id` already, leave it. If you edited before you printed
the keys, write the committed version to a temporary file. Give that file to `--keys`, and then
delete it. The `./` makes the path start at `domain/`:

```
git show HEAD:./src/software-testing-questions/junior-tester.ts > old.ts
npm run check-questions -- --keys old.ts
```

A setup is not in the hash, so a cosmetic edit of the setup alone needs no `id`.

**Material edit of the question or an answer.** Remove the `id` if the question has
one, and add none. The question gets the hash of its new words, and it is a new
question to each player.

**Material edit that leaves the question and the four answers the same.** A changed
fact in the setup is the usual case. The hash stays the same, so the question keeps
the history of the old one unless you give it a new `id`:

1. Print the keys of the file, as above.
2. If the key has no number at its end, write the key with `-2` after it as the `id`.
3. If the key ends with such a number, write the same key with the next number.

Do not remove the `id` in this case. The question can then get back a key that it had
before. In question 3 of `junior-tester.ts`, the setup loses `test_create_user` and
gets a wider condition:

```
id:    'Ejt4I3JOPmor-2',
setup: 'Your test passes when you run it alone. In the suite it fails after each
        test that writes to the database.'
```

Run `--keys` again. It must print the new key:

```
#3  Ejt4I3JOPmor-2  What is the most likely cause?
```

- Valid: a grammar fix of answer `c`, with `id: '<the key before the edit>'`.
- Invalid: a new correct answer, with the `id` of the old question kept. The history of one question now joins to a different question.
- Invalid: a new fact in the setup, with no new `id`. The same thing happens, and no check finds it.

## 6. A replacement

A replacement is a material edit of the whole question. Write the new question
over the same position, as the section "Revise a file" of `SKILL.md` says. Then:

- Write a new intent for the new question.
- Give it no `id`, and remove the old one.
- In the ledger, find each reference to the position with the `grep` of section 4. Clear
  the `key` reference of the old question. Clear each `distractor` and `d` reference
  that is not true of a wrong answer of the new question.
- Add the reference to the claim that the new question keys.

## 7. The report

For each question that you changed, the report says:

- The kind: cosmetic, material or replacement.
- The `id`: written, kept, removed or not necessary. For a material edit of the setup
  alone, the old key and the new `id`.
- The intent: read, or written from the old words.
- Each of the four kept values that changed, with the old value and the reason.
- Each check that the edit asks for: an evidence check, a review, a ledger
  reference.

## 8. The check

```
cd domain
npm run check-questions -- --since main
```

The command fails a new or changed question with no learning objective, and a
question whose objective was deleted (rule QQ027). Rule QQ028 does the same for the
rationale of each wrong answer. It also fails a wrong answer that changed while its
rationale kept the same words. For a typing correction, pin the old key in `id`
(section 5), and the rationale can stay. Rule QQ031 does the same for the `explanation`, which also
needs an approved review of the present words and evidence claims. A cosmetic edit also counts as a change. The command
also fails an intent that is not valid, a rationale that is not complete, a claim id
that is not in the ledger of the area, an `id` that two questions of one bank share,
and an `id` that has not the shape of a key. It compares with the commit where your
branch left `main`, so it does not see a rationale that your branch wrote and then left
behind. Rule QQ037 fails a new or changed question that does not state `needsSoftwareKnowledge` and `reasoning`. It also fails a recall question in
the senior or staff tier, with or without `--since`. Run the command with `--since HEAD` too, before each commit. A wrong `id` of the correct shape passes, so copy the key and do
not type it.

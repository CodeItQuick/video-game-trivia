# Pin the key of a question when its words change and its meaning does not

**Status:** accepted by the user on 2026-12-22. QUIZ-1206 proposed it. The user accepted
the rule for a material edit that leaves the hash the same on the same day (QUIZ-1266).
On 2026-12-25 the user kept this decision for the rewrites of E106 (QUIZ-1347). Criterion 13.5 of
[E106](../question-quality/e106-acceptance-criteria.md) keeps the identifier while the objective stays the same.
This page wins: a rewrite that changes a fact or an answer is material, so it gets a new key also with the same objective.
The results of the old and the new version then stay apart, and the past answers stay in `answer_event`.

The key of a question is a hash of its stem and its answers
(`domain/src/question-key.ts`). Each edit of those words gives a new key. The
specification of 2026-12-21 asks that a cosmetic edit keeps the identifier, and
that a material edit gets a new one. E90 and E92 make cosmetic edits common,
because they reword a question until a player understands it.

## What the key holds today

- `answered_questions` uses it to leave out a question that a player met.
- `answer_event` stores it beside the text that the player saw (ADR 0005).
- `question_report` stores it for a report from a player.
- A session stores each of its questions as a key (`session-codec.js`).
- The practice page finds the question of a mistake by its key, when the question
  cites no claim (`question-catalog.js`).

A ledger reference does not use the key. It is a file name and a position, such
as `junior-tester.ts#21:key`.

## Decision

**A question can carry an authored `id`. The key of a question is its `id` when
it has one, and the hash of its text when it has none.**

- No existing question changes. Each one keeps the hash as its key.
- Before the first cosmetic edit of a question, the author writes
  `id: '<the key before the edit>'` into the question. The key then stays the
  same through that edit and each later cosmetic edit.
- A material edit of the question or an answer removes the `id`, or never adds one.
  The question gets the hash of its new text.
- A material edit that leaves the question and the four answers the same, such as a
  changed fact in the setup, does not change the hash. The author writes a new `id`:
  the present key with `-2` after it. If the present key ends with such a number, the
  author adds one to it.
- An `id` is unique in its bank. It is never equal to the hash of a different
  question in that bank. A check fails the build on each case.
- `loadQuestions` reads the `id` for the key only. The question payload and the
  answer route do not send it as a separate field.

## A cosmetic edit and a material edit

An edit is **material** when it changes one of these:

1. Which answer is correct, or what the correct answer says.
2. The claim that the question keys.
3. A fact in the setup or the question that a player needs to choose the answer.
   An added fact, a removed fact and a changed fact all count.
4. What a wrong answer asserts, which is the misconception that it tests.
5. The learning objective or the assessment type of the intent (QUIZ-1207).

Each other edit is **cosmetic**: spelling, grammar, word order, one term for one
thing, an abbreviation in full words, a fragment made into a full sentence with
the same meaning, a wider format, and a deleted sentence that carried no fact.

If the author is not sure, the edit is material. A wrong "cosmetic" gives a
player a history with a question that the player did not answer. A wrong
"material" loses one link, and the review date of the claim survives (ADR 0005).

### Two cosmetic examples

`software-testing-questions/junior-tester.ts`, question 1. Only the setup
changes. The four answers and the key `'Phase boundaries'` stay.

- Before: `'A teammate\'s test has fifteen lines of setup tangled with the actual check. What is being verified is not obvious.'`
- After: `'A teammate\'s test has fifteen lines of setup mixed with the check. A reader cannot see what the test verifies.'`

`junior-tester.ts`, question 3, the test that fails after `test_create_user`. An
answer changes from a fragment to full words. It asserts the same thing.

- Before: `c: 'Leftover data'`
- After: `c: 'Data that the earlier test left behind'`

### Three material examples

`junior-tester.ts`, question 2. The setup changes a fact, and the key changes
with it.

- Before: the test `'starts a real database, calls three internal services and takes four seconds'`, and the key is `'Integration test'`.
- After: the test `'opens the product in a browser and signs in as a customer'`, and the key is `'End-to-end test'`.

`junior-tester.ts`, question 4, on 95% line coverage. The key stays
`'Lines executed'`, and one wrong answer changes its misconception. The ledger
records this question as a distractor for claim `software_testing-41`, the 80%
coverage gate, so the author checks that reference in the same commit.

- Before: `a: 'Defects prevented'`
- After: `a: 'Branches executed'`

`junior-tester.ts`, question 3. Only the setup changes. The answers and the key
`'Leftover data'` stay, so the hash stays, and the author writes a new `id`.

- Before: `'Your test passes when you run it alone. In the suite it runs right after test_create_user, and there it fails.'`, with the key `Ejt4I3JOPmor`.
- After: `'Your test passes when you run it alone. In the suite it fails after each test that writes to the database.'`, with `id: 'Ejt4I3JOPmor-2'`.

## What each kind of edit does

| | Cosmetic edit | Material edit |
|---|---|---|
| `question_key` | The same. The `id` holds it. | New. It is the hash of the new text, or a new `id` when the hash stays. |
| `retired_at` | Not set. The seed updates the row in place. | The seed sets it on the old row (QUIZ-1152), and adds a new row. |
| Ledger reference | The same. The author writes the question over its own position. | The position holds the new question. The author checks each reference to that position in the same commit, and removes or changes each one that is no longer true. |
| Review approval | The approval of the answer and of the evidence stays. The clarity review runs again, because it read the old words. | Each approval is removed. |
| Progress of a player | The same. The question is still one that the player met, and a mistake on it stays open or corrected. | The new question is one that the player did not meet. The old answers stay in `answer_event`. A review date follows the claim, so it stays when the claim is the same. |

QUIZ-1241 decides how an approval is stored. This decision asks one thing of it:
the record holds the key and a hash of the text that was reviewed. The key alone
cannot show a cosmetic edit.

## A retired question in an old result

The result shows the setup, the question, the chosen answer and the correct
answer that `answer_event` stored. Those are the words that the player saw. The
result gives no link to play the retired question again. If the question keyed a
claim, practice offers a current question of that claim. If it keyed no claim,
its mistake stays in the history, and no question can correct it.

## What three open tickets still owe

- **QUIZ-226** owes all of its work. A reference is still a position, so an
  inserted question still moves each later reference. The rule "append or write
  over, never insert" stays. An `id` on each question lets a reference name the
  `id` and not the position. That is the full stamp below, and QUIZ-226 can ask
  for it.
- **QUIZ-247** owes all of its work. A stem that two banks share still shows the
  evidence of one bank. An `id` is unique in one bank only, so it does not help.
- **QUIZ-1169** owes all of its work. It gains one thing: a cosmetic edit of a
  stem no longer breaks a link by reference, because the position does not move.

## Cost for the existing questions

The ticket counts 11,638 questions. A count of `question:` lines in
`domain/src/*-questions/` on 2026-12-22 gives 11,540.

- **This decision: zero.** No key changes, no row changes, no file changes, and
  no player loses history. Each later cosmetic edit adds one line to one question.
- **A full stamp, which this decision does not ask for:** one script writes the
  current hash as the `id` of each question. That is about 11,600 added lines in
  about 120 files, and one rebuild of `server/src/domain/dist`. No key changes,
  so no row changes.

The code change is small: one optional field on `RawQuestion`, one branch in
`questionKey`, one uniqueness check, and their tests.

## Considered options

**Keep the hash only.** Rejected. Each clarity edit of E90 and E92 then costs each
player their history with that question, and it retires a row for a changed
comma.

**Give each question an authored identifier now.** Rejected for now. The stamp is
the large diff above, and no reader needs it until QUIZ-226 moves the references.
The decision here does not block it: the stamp writes the same values.

**Keep a table of old key to new key.** Rejected. It is a second record that can
disagree with the files, and each reader of a key must follow the chain.

**Put the setup in the hash.** Rejected by the user in QUIZ-1266. A changed setup then
always gives a new key, and no author can forget it. But the key of each question that
has a setup changes one time, and each player loses the history with it.

**Take the position in the file as the identifier.** Rejected. QUIZ-226 shows
what an insert does to a position.

## Consequences

**The author decides the kind of each edit, and a tool cannot prove it.**
QUIZ-1208 makes the rewrite skill write the `id` and report the kind. The review
of E95 reads a changed question whose key did not change.

**A forgotten `id` on a cosmetic edit is safe.** The question gets a new key, as it does
today.

**A forgotten `id` on a material edit of the setup alone is not safe.** The old answers
of a player join to the new question, and no check finds it. The report of the rewrite
skill names the `id` of each such edit, and a reviewer reads it there.

**A kept `id` on a material edit is the dangerous case.** The history of one
question then joins to another. The rule "not sure means material" and the
review are the two guards.

**A cosmetic edit reaches an open sitting.** The key resolves to the new words,
so a player can see the new text in the middle of a sitting.

**`answer_event` continues to store text.** After a cosmetic edit, one key has
two texts in the history, and the page shows the text that the player saw.

# Question quality precedence

Two rules for a question can ask for opposite edits. This page says which rule
wins. Each question skill links to it. QUIZ-1197 wrote it on 2026-12-22.

| Priority | Requirement | What it means |
|---|---|---|
| 1 | Factual correctness | The key is true, and it says what the evidence says. |
| 2 | Exactly one defensible answer | A person who knows the subject can defend the key and no other answer. |
| 3 | Sufficient information | The setup and the question give each fact that the answer needs. |
| 4 | Comprehension | A player understands the question on the first read. |
| 5 | Practical relevance | The question asks for a decision that a person makes at work. |
| 6 | Distractor quality | Each wrong answer is a belief that a real person holds. |
| 7 | Resistance to guesses | The form of the answers does not show the key. |
| 8 | Brevity | The question has no word that it can lose. |
| 9 | Consistent style | The question reads like the other questions of its bank. |

## The rule

A lower requirement never overrides a higher one. If an edit for requirement 8
breaks requirement 3, do not make the edit.

A script measures only some of the requirements. The word budgets measure
brevity, which is requirement 8. A flag from a word budget is never a reason to
break requirements 1 to 7. The answer length and the band spread compare the four
answers with each other, so they measure requirement 7. A flag from one of them is
never a reason to break requirements 1 to 6.

## A useful clue wins over form

The clue that decides a question is requirement 3. So it is above resistance to guesses,
brevity and consistent style, which are requirements 7, 8 and 9. Symmetry between the four answers is
only a part of requirement 7. A player who reasons from the clue to the key did not guess.

A setup says "The page makes a new copy of the prices every ten minutes. The last copy is from
9:00. You change a price at 9:02." The question asks which customer sees the new price first. A
reviewer says that a careful person with no software knowledge can work it out, and that the setup is
longer than its budget recommends.

- Wrong: delete the ten minutes, so that the question is shorter and harder. The customer at 9:03
  and the customer at 9:11 are then both defensible.
- Right: keep the two facts. If the question is too easy for its tier, add a constraint or a
  trade-off, or make a wrong answer more tempting.

A clue is not the answer in other words. "Customers see the new price only after 9:10" is a leak,
and requirement 7 removes it. Requirement 3 loses nothing, because the ten minutes say the same to a
player who thinks.

A rule on style, such as the number of clauses or the same grammar in four answers, is advice when
it makes a sentence less clear. Clarity is requirement 4.

## Three edits that are never allowed

- Do not remove a clue or other necessary context to reach a word count. If the context does not
  fit the limit, keep it and write the reason in the `exceptions` list of `word-budgets.json`.
- Do not change a fact to make a sentence easier to read. If the true sentence
  is hard to read, split it into two sentences.
- Do not write a defective distractor to reach an answer length. Filler, a
  changed meaning, and an answer that is also true are all defects.

## One example for each neighbor pair

Each example gives the conflict, the edit that the lower requirement asks for,
and the edit to make.

### 1 over 2: correctness against one defensible answer

The ledger says that code review finds a defect "in most studies of small
changes". The key says "Usually, for small changes". A reviewer can also defend
the answer "It depends on change size".

- Wrong: change the key to "Always". Then only one answer is defensible, and
  that answer is false.
- Right: put the change size in the setup, or replace the second answer. The key
  keeps the limit that the evidence has.

### 2 over 3: one defensible answer against sufficient information

A question asks for the first step after a failed deploy. The author adds "The
team has no staging environment" as context. Now the wrong answer "Add a staging
environment" is defensible.

- Wrong: keep the added fact because more context looks safer.
- Right: remove the fact if the key does not need it. If the key needs it,
  replace the answer that it makes defensible.

### 3 over 4: sufficient information against comprehension

A question asks why a model gives the old signature of an API. The answer needs
the training cutoff and the release date. The two dates make the setup longer.

- Wrong: delete the dates to get a setup that reads faster.
- Right: keep the two dates, and give each one its own short sentence.

### 4 over 5: comprehension against practical relevance

A scenario names three teammates, two tools and a deadline, as a real incident
does. The player must read it two times to find who did what.

- Wrong: keep each detail because the scenario is realistic.
- Right: keep the details that the answer needs, and delete the others. The
  scenario is less realistic, and the player understands it.

### 5 over 6: practical relevance against distractor quality

A question asks what to do when a flaky test blocks a release. The most tempting
wrong answer is a second name for the same defect. That answer tests a term, not
the decision.

- Wrong: use the term because more players pick it.
- Right: keep four actions that a team can take. One of them can be a weaker
  distractor.

### 6 over 7: distractor quality against resistance to guesses

Three answers start with a verb. The fourth is a real misconception, and it
reads naturally only as a noun phrase. The shape check flags it.

- Wrong: replace the misconception with a filler answer that starts with a verb.
- Right: write all four in a shape that the misconception fits. If no shape
  fits, keep the misconception and report the flag.

### 7 over 8: resistance to guesses against brevity

The key needs a limit, so it has six words. Each wrong answer has two words. The
key is the only long answer, and a player can pick it by its length.

- Wrong: keep the two-word answers because they are short.
- Right: give each wrong answer the detail that its belief has, so that the four
  answers have a similar length. Do not add filler.

### 8 over 9: brevity against consistent style

Each question of a bank ends with "What is the most likely cause of this
behavior?". For one question, "What causes this?" asks the same thing.

- Wrong: use the long sentence because the other questions use it.
- Right: use the short sentence.

## A conflict that you cannot resolve

Some conflicts have no edit that keeps the higher requirement. Do not pick one
side silently. Stop the edit of that question, and report these four items:

1. The file and the index of the question.
2. The two requirements, by number.
3. The edit that each requirement asks for.
4. What a person must decide.

Leave the question as it was. Continue with the other questions of the file.

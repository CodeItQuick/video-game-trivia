---
name: humanizing-question-wording
description: "Make quiz questions sound like a person wrote them. Use as the last step each time questions are added to or reworded in domain/src/*-questions/*.ts, after the other question skills have finished: short, direct sentences, contractions, active voice, no AI buzzwords, no em dashes. Also use when a player or the user says that questions sound robotic, stiff, corporate or written by AI."
---

# Humanizing Question Wording

The other question skills decide what a question tests and whether it is fair. This one
makes it sound like a colleague asking you something at work. Run it one time, after
`sharpening-quiz-questions` and any review with `reviewing-question-clarity`, because a
later rewrite brings the stiff wording back. Work only on the questions that this round
added or changed, or that the user names.

**Read `references/writing-style.md` first.** It is the user's style guide, word for
word. This file says how the guide applies to a quiz question.

## Keep the meaning

Change how a question sounds, not what it says. Keep the facts, the numbers, which answer
is correct, and what each wrong answer claims. If a line sounds human only with a changed
fact, leave the line and report it. When you split a sentence that has two readings, you
pick one. Check the ledger row in `docs/research/practice/` first, and keep the old
sentence if the row does not settle it.

The guide was written for general text, so a few of its rules bend here:

| The guide says | In a question |
|---|---|
| Avoid "can", "may", "could", "maybe", "probably" | Keep the word when it carries the limit of the evidence. "May reduce defects" and "reduces defects" are different claims. Cut it when it is filler. |
| Avoid "it" and "that" | Keep the word when the sentence needs it. Repeat the noun when "it" has two possible meanings. |
| Avoid buzzwords such as "harness" or "landscape" | Keep a real technical term, such as "test harness". |
| No warnings, notes or disclaimers | Keep a limit that the evidence has, and the line between a finding and our own conclusion. |
| Support claims with data, use personal experience | Use only facts that the question or its ledger row already has. Never invent a number or a story. |
| 200 to 300 words, bullet points | Do not apply. Keep the length close to the old one. |
| Use contractions | Yes. In the answers, use them across all four or in none. |

## What to change

Read each question aloud. Fix what you would not say to a colleague. Judge each field
alone: a field that already sounds natural gets no edit.

- **Setup:** talk to the player as "you". Use active voice and one idea in each sentence.
- **Question:** ask it the way a person asks it. Keep it one sentence.
- **Answers:** edit them as a set of four. A natural `c` beside three stiff answers shows
  the player the key. If you cannot fix all four, leave all four.
- **Explanation:** most stiff wording is here. Keep the order and the content, and add
  nothing. Drop openers such as "In summary" and "It is important to note".

Example of an explanation:

- Before: `'It is important to note that leftover data is a pivotal cause of order-dependent failures; furthermore, isolation may be utilized to mitigate this.'`
- After: `'Leftover data is a major cause of tests that fail only in a certain order. Giving each test its own data may prevent this.'`

The "may" stays, because the source does not say that isolation always works.

## Process

1. If a question is already on `main` and you will change its question or answers, pin its
   key first, so that players keep their history (ADR 0006). In `domain/`, run
   `npm run check-questions -- --keys <bank file>` and copy the key into an `id`. If it has
   an `id`, leave it. A setup or an explanation is not part of the key.
2. Rewrite. Leave the other fields and the order of the questions alone.
3. Compare each question with its old words. Same facts, same key, same four claims? If
   not, restore the old words.
4. Search the file, and read each hit in your questions. Remove each dash. Any other hit is
   a prompt to look. The search leaves out common words of the guide, such as "can" and
   "it", because they hit almost every line. Look for those as you read.

   ```bash
   grep -nE "—|–" <bank file>
   grep -niwE "delve|pivotal|intricate|utili[sz]e|utili[sz]ing|furthermore|moreover|hence|however|remarkable|crucial|landscape|realm|harness|boost|powerful|unlock|very|really|basically|actually|in summary|in conclusion" <bank file>
   ```

5. Read the four answers without the question. If one now stands out, fix it or restore
   the old words.
6. If the text of a `question` changed, run `npm run generate:citations` at the repository
   root. Citations are found by that text, so without this step the build stops with "The
   generated citations are stale", and a lesson can lose the question from its boss fight.
7. In `domain/`, run `npm run check-questions -- --since main` and
   `npm test -- --run && npm run build && npm run lint`.

Then tell the user which questions changed, with the old and new words, and which lines
stayed stiff to keep a fact.

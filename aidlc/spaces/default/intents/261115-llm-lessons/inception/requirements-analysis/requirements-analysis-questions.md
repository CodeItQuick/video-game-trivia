# Requirements Analysis Questions — How LLMs Work Lessons

The How LLMs Work bank (`llm_fundamentals`) has 400 questions on an L4 ledger with 106 keyable claims, and no lessons. Evaluating LLM Output (epic E52) is the nearest precedent: a plan note in `docs/notes/`, then batches of three lessons, one ticket a batch.

## Q1. [Product owner] How must this work be tracked in `jira.md`?

The last epic is E52 and the last ticket is QUIZ-752.

A. A new epic E53 with one ticket a batch of three lessons and a plan note in `docs/notes/`, the same as E52
B. A new epic E53 with one ticket for all the lessons
C. Track it only in this workflow's record, with no `jira.md` entry
X. Other (please specify)

[Answer]: A

## Q2. [Product owner] How much of the work must this workflow build?

About 106 claims at about four claims a lesson gives roughly 26 lessons, or about 9 batches.

A. The plan note, the epic and its tickets, and the first batch of three lessons (the batch that opens the area)
B. The plan note, the epic and its tickets only, with no lessons yet
C. Every lesson in the plan, batch by batch
X. Other (please specify)

[Answer]: A

## Q3. [Content author] What happens to the two contested ledger rows?

`llm_fundamentals-37` (larger models are less sycophantic) and `-64` (abilities appear abruptly at a size threshold) are contested and key no question. The lesson build does not reject a contested claim, so nothing stops a lesson from teaching one as fact.

A. Leave them out of every lesson
B. Use each one only as a myth or aside that says the evidence is split, next to the keyable claim that settles part of it (`-42`, `-63`, `-65`)
C. Leave them out, and also file a ticket for the build to reject a contested claim used as a finding
X. Other (please specify)

[Answer]: A

## Q4. [Product owner] Must you read each batch before its ticket is marked done?

`writing-a-lesson` step 8 asks for a user read. For E52 you waived it.

A. Yes, I read each batch before its ticket is done
B. No, waive the read, as for E52, and list flagged sentences in a review note
X. Other (please specify)

[Answer]: A

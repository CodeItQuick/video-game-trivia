# Intent Capture Questions

## Sources

- [desc] Initial description: "I want to build the @jira.md plan for Context & Retrieval Lessons, then code the solution once complete"
- [scope] Workflow-selected scope: `mvp`.

## Q1. [Product owner] What problem do the Context & Retrieval lessons solve?

The Context & Retrieval bank has 400 questions, and 119 of its ledger claims have no lesson. Prompting, Agents & Tool Use and How LLMs Work already have lessons.

A. A Context & Retrieval player has nothing to read before a sitting, and a question on a claim links to no lesson
B. The AI-Assisted Developer track is uneven: some branches teach, and this one only tests
C. Both A and B
D. Not yet defined
X. Other (please specify)

[Answer]: A

## Q2. [Product owner] Who is the reader of these lessons?

A. A developer who plays the Context & Retrieval branch of the AI-Assisted Developer track
B. A hiring manager or HR reviewer who reads lessons to judge what the quiz measures
C. Both A and B
D. Not identified
X. Other (please specify)

[Answer]: A

## Q3. [Product owner] What tells you that this work succeeded?

The earlier lesson epics used a claim measure: `claims-without-lesson.mjs` lists each ledger claim with no lesson. It lists 119 claims for Context & Retrieval today.

A. Every claim that the plan keeps has a lesson, so the script lists only the claims that the plan leaves out on purpose
B. A lesson for each of the six categories, with no target on the claim count
C. A and also the lessons sit in groups in a reading order, as E41, E42 and E53 did
D. Not yet defined
X. Other (please specify)

[Answer]: C

## Q4. [Product owner] Why do this work now?

A. It is the next area in the lesson series after E53 How LLMs Work
B. Players asked for it, or a reviewer found the gap
C. It supports the goal in `NOW.md` to finish `jira.md`
D. Not identified
X. Other (please specify)

[Answer]: A

## Q5. [Product owner] Who decides what goes into each lesson, and who reads each batch before it is marked done?

In E53 the user read each batch before its ticket was marked done.

A. You decide the plan and read each batch, as in E53
B. You decide the plan, and a fresh agent read against the ledger rows is enough before a batch is done
C. You decide the plan, and you read only the finished epic
D. Not yet defined
X. Other (please specify)

[Answer]: B

## Q6. [Product owner] What must this first version leave out?

This workflow runs on the mvp plan, which you chose. This question asks only about the lessons.

A. Changes to the lesson format or the lesson games: the lessons use the format that `writing-a-lesson` writes today
B. Claims that ADR 0003 gives to another bank's ledger: they stay out until you decide which ledger keeps each one
C. Both A and B
D. None
X. Other (please specify)

[Answer]: D

## Q7. [Product owner] How must progress be reported to you?

A. Each ticket in `jira.md` gets a `**Shipped:**` note when its batch lands, and `NOW.md` points at the epic
B. A and also a short note in chat at the end of each batch
C. Only at the end of the epic
D. Not applicable
X. Other (please specify)

[Answer]: C

## Consolidated Summary Confirmation

Does this all look correct before I generate the artifact?

- Looks correct
- Request changes

[Answer]: Looks correct
